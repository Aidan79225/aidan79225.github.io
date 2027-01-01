import { useEffect, useRef, useState } from 'react';

// Colour nodes by series; standalone posts fall back to grey. Keep this the
// single source of truth — the legend below reads the same map.
//
// Colours are named hues, not literals: the DOM legend can use `var(--hue-*)`
// directly, while <canvas> (which understands no custom properties) resolves
// them once per theme through readPalette() below.
const SERIES = [
  ['Fundamentals of Data Engineering 讀書筆記', 'blue', 'FoDE'],
  ['SQL 我以為我懂', 'cyan', 'SQL'],
  ['Designing Data-Intensive Applications 讀書筆記', 'indigo', 'DDIA'],
  ["Competitive Programmer's Handbook 讀書筆記", 'green', 'CPHB'],
  // 與 SQL 我以為我懂 共用 cyan:同一個「我以為我懂」家族,靠標籤區分
  ['OOAD 我以為我懂', 'cyan', 'OOAD'],
  ['Spark 學習筆記', 'orange', 'Spark'],
  ['Kafka 學習筆記', 'purple', 'Kafka'],
  ['Airflow 學習筆記', 'green', 'Airflow'],
  ['Kubernetes 學習筆記', 'amber', 'K8s'],
  ['Redis 學習筆記', 'red', 'Redis'],
  ['從 Infra 角度看資料工具', 'teal', 'Infra'],
  ['Google SRE 讀書筆記', 'rose', 'SRE'],
  // 與 Google SRE 共用 rose:同一層(橫切)的兩本書,靠標籤區分
  ['CISSP 讀書筆記', 'rose', 'CISSP'],
  ['Grafana LGTM 可觀測性', 'magenta', 'LGTM'],
  ['Re:從零開始做直播代購電商平台', 'lime', 'Re:0'],
  ['成為 Tech Leader 讀書筆記', 'pink', 'Tech Leader'],
  // 與 Tech Leader 共用 pink:同一層(技術領導)的兩個系列,靠標籤區分
  ['An Elegant Puzzle 讀書筆記', 'pink', 'Puzzle'],
];
const HUE = Object.fromEntries(SERIES.map(([s, h]) => [s, h]));
const OTHER = 'grey';
const hueFor = (n) => (n.series && HUE[n.series]) || OTHER;

// Tokens come back as hex — and the CSS minifier is free to write #ffffff as
// #fff, so the translucent variants have to be parsed, not string-concatenated.
function rgba(hex, a) {
  let h = hex.replace('#', '');
  if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

// Snapshot of the current skin for the canvas, which understands no custom
// properties: resolve every colour once here and again on each theme switch.
function readPalette() {
  const cs = getComputedStyle(document.documentElement);
  const v = (name) => cs.getPropertyValue(name).trim();
  const ink = v('--color-ink');
  const muted = v('--color-muted');
  const base = v('--color-base');
  const node = {};
  for (const [, hue] of SERIES) node[hue] = v(`--hue-${hue}`);
  node[OTHER] = v(`--hue-${OTHER}`);
  return {
    node,
    ink,
    muted,
    edgeOn: rgba(ink, 0.5),
    edgeIdle: rgba(muted, 0.16),
    edgeDim: rgba(muted, 0.07),
    labelBg: rgba(base, 0.82),
  };
}

export default function Graph() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const S = useRef({ nodes: [], edges: [], adj: new Map(), view: { x: 0, y: 0, scale: 1 }, hoverId: null, activeTag: null, paint: null });
  const [ready, setReady] = useState(false);
  const [tags, setTags] = useState([]);
  const [activeTag, setActiveTag] = useState(null);

  // Tags filter (don't change edge meaning): highlight posts with the tag, dim
  // the rest. Selection lives on both React state (chip styling) and the ref
  // (read by the canvas draw loop).
  const pick = (t) => {
    const next = S.current.activeTag === t ? null : t;
    S.current.activeTag = next;
    setActiveTag(next);
  };

  useEffect(() => {
    let raf, canceled = false;
    fetch('/graph.json')
      .then((r) => r.json())
      .then((data) => {
        if (canceled) return;
        init(data);
        const freq = {};
        for (const nd of data.nodes) for (const t of nd.tags || []) freq[t] = (freq[t] || 0) + 1;
        setTags(
          Object.entries(freq)
            .filter(([, c]) => c >= 2)
            .sort((a, b) => b[1] - a[1])
            .map(([t]) => t),
        );
        setReady(true);
      })
      .catch(() => {});

    function init(data) {
      const wrap = wrapRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const st = S.current;
      st.paint = readPalette();

      // Seed positions on a ring so the layout unfolds instead of exploding.
      const n = data.nodes.length;
      st.nodes = data.nodes.map((d, i) => ({
        ...d,
        x: Math.cos((i / n) * Math.PI * 2) * 160,
        y: Math.sin((i / n) * Math.PI * 2) * 160,
        vx: 0,
        vy: 0,
      }));
      // At rest, label only a handful of top hubs — enough to orient without
      // cluttering; every other node labels on hover / tag filter. A fixed
      // degree threshold got noisy as the graph grew, so cap by count instead.
      st.hubIds = new Set(
        [...st.nodes]
          .sort((a, b) => (b.degree || 0) - (a.degree || 0))
          .slice(0, 6)
          .map((nd) => nd.id),
      );
      const idx = new Map(st.nodes.map((nd, i) => [nd.id, i]));
      st.edges = data.edges
        .map((e) => ({ s: idx.get(e.source), t: idx.get(e.target) }))
        .filter((e) => e.s != null && e.t != null);
      st.adj = new Map(st.nodes.map((nd) => [nd.id, new Set()]));
      for (const e of data.edges) {
        st.adj.get(e.source)?.add(e.target);
        st.adj.get(e.target)?.add(e.source);
      }

      let W = 0, H = 0, dpr = 1;
      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = wrap.clientWidth;
        H = wrap.clientHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        canvas.style.width = W + 'px';
        canvas.style.height = H + 'px';
        if (!st.userMoved) fit();
      };
      // Frame the whole layout into the canvas with padding; min-scale keeps
      // nodes big enough to see/click even if the graph is large.
      const fit = () => {
        if (!st.nodes.length || !W) return;
        const xs = st.nodes.map((n) => n.x), ys = st.nodes.map((n) => n.y);
        const minX = Math.min(...xs), maxX = Math.max(...xs);
        const minY = Math.min(...ys), maxY = Math.max(...ys);
        const w = maxX - minX || 1, h = maxY - minY || 1;
        const pad = 70;
        const scale = Math.min(Math.max(Math.min((W - pad * 2) / w, (H - pad * 2) / h), 0.4), 1.6);
        st.view.scale = scale;
        st.view.x = W / 2 - ((minX + maxX) / 2) * scale;
        st.view.y = H / 2 - ((minY + maxY) / 2) * scale;
      };
      st.userMoved = false;
      st.ticks = 0;
      resize();
      window.addEventListener('resize', resize);

      const K = 95; // ideal edge length
      const MAXV = 26; // per-node velocity cap — the hard guard against blow-up
      let alpha = 1;
      const step = () => {
        const N = st.nodes;
        for (let i = 0; i < N.length; i++) {
          const a = N[i];
          for (let j = i + 1; j < N.length; j++) {
            const b = N[j];
            let dx = a.x - b.x, dy = a.y - b.y;
            let d = Math.sqrt(dx * dx + dy * dy);
            if (d < 0.01) { // exact overlap: nudge apart along a deterministic axis so they don't lock together
              const ang = (i * 12.9898 + j * 78.233);
              dx = Math.cos(ang) * 0.5; dy = Math.sin(ang) * 0.5; d = 0.5;
            }
            if (d > 240) continue; // local repulsion only — keeps the graph compact
            // Clamp the distance used for the force so two nodes that pile up
            // (d → 0) can't produce an exploding 1/d push. Inverse-linear and
            // bounded — the old (K*K)/d² term blew up when nodes overlapped.
            const dc = Math.max(d, 24);
            const rep = (K * K) / dc * 0.3;
            const fx = (dx / d) * rep, fy = (dy / d) * rep;
            a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
          }
        }
        for (const e of st.edges) {
          const a = N[e.s], b = N[e.t];
          let dx = b.x - a.x, dy = b.y - a.y;
          let d = Math.sqrt(dx * dx + dy * dy) || 0.01;
          const f = (d - K) * 0.06;
          const fx = (dx / d) * f, fy = (dy / d) * f;
          a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
        }
        for (const nd of N) {
          nd.vx += -nd.x * 0.012; // gentle centering (was 0.06 — too strong, piled nodes up)
          nd.vy += -nd.y * 0.012;
          nd.vx *= 0.85;
          nd.vy *= 0.85;
          // Cap speed so no single step can fling a node off-screen, even if
          // forces momentarily spike. This is what makes the sim can't-explode.
          const sp = Math.sqrt(nd.vx * nd.vx + nd.vy * nd.vy);
          if (sp > MAXV) { nd.vx = (nd.vx / sp) * MAXV; nd.vy = (nd.vy / sp) * MAXV; }
          if (st.dragNode === nd) continue;
          nd.x += nd.vx * alpha;
          nd.y += nd.vy * alpha;
        }
        if (alpha > 0.04) alpha *= 0.99; // cool toward a settled layout (with a floor); drag reheats it
      };

      const toScreen = (nd) => ({ x: st.view.x + nd.x * st.view.scale, y: st.view.y + nd.y * st.view.scale });
      const radius = (nd) => 4 + Math.sqrt(nd.degree || 0) * 2.4;

      const draw = () => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const hoverId = st.hoverId;
        const nb = hoverId ? st.adj.get(hoverId) : null;
        const at = st.activeTag;
        const matches = at ? new Set(st.nodes.filter((n) => (n.tags || []).includes(at)).map((n) => n.id)) : null;
        const anyFocus = hoverId || matches;
        const inFocus = (nd) => (hoverId ? nd.id === hoverId || (nb && nb.has(nd.id)) : matches ? matches.has(nd.id) : true);
        ctx.save();
        ctx.translate(st.view.x, st.view.y);
        ctx.scale(st.view.scale, st.view.scale);
        ctx.lineWidth = 1 / st.view.scale;
        for (const e of st.edges) {
          const a = st.nodes[e.s], b = st.nodes[e.t];
          const on = hoverId ? a.id === hoverId || b.id === hoverId : matches ? matches.has(a.id) && matches.has(b.id) : false;
          ctx.strokeStyle = on ? st.paint.edgeOn : anyFocus ? st.paint.edgeDim : st.paint.edgeIdle;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        for (const nd of st.nodes) {
          const dim = anyFocus && !inFocus(nd);
          ctx.globalAlpha = dim ? 0.2 : 1;
          ctx.fillStyle = st.paint.node[hueFor(nd)];
          ctx.beginPath();
          ctx.arc(nd.x, nd.y, radius(nd), 0, Math.PI * 2);
          ctx.fill();
          if (matches && matches.has(nd.id)) {
            ctx.strokeStyle = st.paint.ink;
            ctx.lineWidth = 2 / st.view.scale;
            ctx.beginPath();
            ctx.arc(nd.x, nd.y, radius(nd) + 3 / st.view.scale, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
        ctx.restore();
        // Labels in screen space: hovered node + neighbours, or hubs when idle.
        ctx.font = '12px system-ui, sans-serif';
        ctx.textBaseline = 'middle';
        for (const nd of st.nodes) {
          const show = hoverId ? nd.id === hoverId || (nb && nb.has(nd.id)) : matches ? matches.has(nd.id) : st.hubIds.has(nd.id);
          if (!show) continue;
          const p = toScreen(nd);
          const label = nd.title.length > 16 ? nd.title.slice(0, 16) + '…' : nd.title;
          const tx = p.x + radius(nd) * st.view.scale + 4;
          const w = ctx.measureText(label).width;
          ctx.fillStyle = st.paint.labelBg;
          ctx.fillRect(tx - 2, p.y - 8, w + 4, 16);
          ctx.fillStyle = nd.id === hoverId ? st.paint.ink : st.paint.muted;
          ctx.fillText(label, tx, p.y);
        }
      };

      const loop = () => {
        step();
        // Keep the whole graph framed at all times, unless the user has taken
        // manual control (pan/zoom). Pause only while actively dragging a node,
        // so the view doesn't jump under the cursor; it reframes on release.
        if (!st.userMoved && !st.dragNode) fit();
        st.ticks++;
        draw();
        raf = requestAnimationFrame(loop);
      };
      loop();

      // ---- interaction ----
      const worldAt = (ev) => {
        const rect = canvas.getBoundingClientRect();
        const sx = ev.clientX - rect.left, sy = ev.clientY - rect.top;
        return { x: (sx - st.view.x) / st.view.scale, y: (sy - st.view.y) / st.view.scale, sx, sy };
      };
      const nodeAt = (w) => {
        let best = null, bestD = Infinity;
        for (const nd of st.nodes) {
          const dx = nd.x - w.x, dy = nd.y - w.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const r = radius(nd) + 6 / st.view.scale;
          if (d < r && d < bestD) { best = nd; bestD = d; }
        }
        return best;
      };

      let down = null;
      const onDown = (ev) => {
        canvas.setPointerCapture?.(ev.pointerId);
        const w = worldAt(ev);
        const hit = nodeAt(w);
        down = { sx: w.sx, sy: w.sy, moved: false, node: hit };
        if (hit) { st.dragNode = hit; alpha = Math.max(alpha, 0.3); }
      };
      const onMove = (ev) => {
        const w = worldAt(ev);
        if (down) {
          const dist = Math.hypot(w.sx - down.sx, w.sy - down.sy);
          if (dist > 4) down.moved = true;
          if (st.dragNode) {
            st.dragNode.x = w.x; st.dragNode.y = w.y; st.dragNode.vx = 0; st.dragNode.vy = 0;
          } else if (down.moved) {
            st.userMoved = true; // only a background pan hands control to the user
            st.view.x += ev.movementX; st.view.y += ev.movementY;
          }
        } else {
          const hit = nodeAt(w);
          st.hoverId = hit ? hit.id : null;
          canvas.style.cursor = hit ? 'pointer' : 'grab';
        }
      };
      const onUp = (ev) => {
        if (down && !down.moved && down.node) window.location.href = down.node.url;
        st.dragNode = null;
        down = null;
      };
      const onWheel = (ev) => {
        ev.preventDefault();
        st.userMoved = true;
        const w = worldAt(ev);
        const factor = Math.exp(-ev.deltaY * 0.0012);
        const ns = Math.min(3, Math.max(0.3, st.view.scale * factor));
        st.view.x = w.sx - w.x * ns;
        st.view.y = w.sy - w.y * ns;
        st.view.scale = ns;
      };
      // The canvas caches resolved colours, so it has to be told when the
      // reader flips the theme (ThemeToggle fires this).
      const repaint = () => { st.paint = readPalette(); };
      window.addEventListener('themechange', repaint);

      canvas.addEventListener('pointerdown', onDown);
      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerup', onUp);
      canvas.addEventListener('pointerleave', () => { st.hoverId = null; });
      canvas.addEventListener('wheel', onWheel, { passive: false });

      S.cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', resize);
        window.removeEventListener('themechange', repaint);
        canvas.removeEventListener('pointerdown', onDown);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerup', onUp);
        canvas.removeEventListener('wheel', onWheel);
      };
    }

    return () => {
      canceled = true;
      cancelAnimationFrame(raf);
      S.cleanup?.();
    };
  }, []);

  return (
    <div>
      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <span className="text-xs text-muted mr-1">依標籤篩選:</span>
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => pick(t)}
              className={`text-xs rounded px-2 py-0.5 border transition-colors ${
                activeTag === t
                  ? 'bg-accent text-white border-accent'
                  : 'bg-surface text-muted border-line hover:text-accent'
              }`}
            >
              #{t}
            </button>
          ))}
          {activeTag && (
            <button onClick={() => pick(activeTag)} className="text-xs rounded px-2 py-0.5 text-muted hover:text-accent">
              ✕ 清除
            </button>
          )}
        </div>
      )}
      <div ref={wrapRef} className="relative w-full h-[72vh] min-h-[420px] bg-base border border-line rounded-lg overflow-hidden touch-none">
        <canvas ref={canvasRef} className="block" style={{ cursor: 'grab' }} />
        <div className="absolute top-3 left-3 flex flex-col gap-1 text-xs bg-surface/80 border border-line rounded p-2 backdrop-blur">
          {SERIES.map(([s, hue, label]) => (
            <span key={s} className="flex items-center gap-2 text-muted">
              <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: `var(--hue-${hue})` }} />
              {label}
            </span>
          ))}
          <span className="flex items-center gap-2 text-muted">
            <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: `var(--hue-${OTHER})` }} />
            單篇
          </span>
        </div>
        {!ready && <p className="absolute inset-0 flex items-center justify-center text-muted text-sm">載入關係圖…</p>}
        <p className="absolute bottom-2 right-3 text-[11px] text-muted">拖曳移動 · 滾輪縮放 · 點節點看文章</p>
      </div>
    </div>
  );
}
