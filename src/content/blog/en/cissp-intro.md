---
title: "Security Isn't a List of Controls: What the Eight CISSP Domains Are Asking"
date: 2027-01-02
category: tech
description: "The opener for a new series, reading the CISSP official study guide, 10th edition. The eight domains look like eight piles of terms to memorise. Rearranged, they come down to three questions: what are you protecting, how do you stop it, and who finds out when that fails? I run one real control through them — who could see cost on a live-commerce platform — and the third box comes up empty."
tags:
  - cissp
  - security
  - book-notes
series: "CISSP — Reading Notes"
seriesOrder: 1
comments: true
draft: false
translationOf: cissp-intro
---
I want to sit the CISSP. In the AI era, I think security certifications matter more than they used to, for three reasons:

- **Writing code got cheap.** What's worth money now is judging whether it should be done that way at all.
- **Attacking got cheap too**, so people who understand defence are in even shorter supply.
- **AI can give you the answer, but someone has to answer for it when things go wrong.** A certification is how you show you can carry that.

This series is the reading notes from that preparation. The book is the *ISC2 CISSP Certified Information Systems Security Professional Official Study Guide*, 10th edition. This isn't an exam guide: no lists of what's likely to come up, no practice questions. What it's meant to keep is something else — once a backend engineer has read this book, which extra questions do they ask about the systems they already run?

CISSP splits its scope into eight domains, from law and cryptography all the way down to the door lock on the server room. Read it in table-of-contents order and it easily turns into eight piles of terms, and you walk away with one long list of controls: encrypt things, turn on multi-factor authentication, scan for vulnerabilities, keep logs. Every item on that list is right. It just can't tell you which one to do first tomorrow morning.

So this first post states the whole series' claim up front:

**Security is a chain of decisions: do we stop this risk, how far do we go, and who carries what's left?** Controls are what comes out after the decision.

## Which properties is security protecting?

Start by taking the word "security" apart. Most people know the three letters CIA; the exam outline adds two more after them:

| Property | What it asks | What broken looks like |
|---|---|---|
| **Confidentiality** | Can someone see it who shouldn't? | Supplier cost leaks out |
| **Integrity** | Can someone quietly change it? | An order total was altered and the books don't add up |
| **Availability** | Is it there when you need it? | The live stream has started and nobody can get in |
| **Authenticity** | Did it really come from who it says? | Someone poses as the bank and sends a "paid" notification |
| **Non-repudiation** | Can whoever did it deny it later? | The refund went through, and everyone says it wasn't them |

The reason to split them into five is that **they pull against each other**:

- Encrypt every disk, and confidentiality goes up. The day you lose the key, the data is gone for good — that's an availability incident.
- Keep two more backups, and availability goes up. So does the number of places the data can leak from: two more.
- Lock the account after three wrong passwords, and you stop the person guessing. The person who wants to take you down only has to guess wrong three times on every account.

A control that scores on one property often loses points on another. So "is this secure?" is a question with no answer. The one to ask is "which kind of broken does this data fear most?" Accounting data fears being changed, health data fears being seen, and stock in the middle of a live stream fears not being there when you look. Different fears, different first steps.

## Eight domains, three questions

The official order runs from 1 to 8. Here's another way to arrange them — three layers:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 480 560" role="img" aria-label="The eight CISSP domains rearranged into three layers. Layer one asks what you are protecting and from whom: domain 1, security and risk management, decides which risks to handle; domain 2, asset security, takes stock of what you have and how much it matters. An arrow leads down to layer two, which asks how you stop it: domain 3, security architecture and engineering, designs fewer holes in; domain 4, communication and network security, decides who can reach whom; domain 5, identity and access management, decides who can do what; domain 8, software development security, keeps your own code from opening a door. An arrow leads down to layer three, which asks who finds out when it fails: domain 6, security assessment and testing, goes looking for the gaps; domain 7, security operations, detects, responds and recovers. On the right, a dashed line runs from layer three back to layer one: what you find changes what you decide." style="width:100%;max-width:560px;height:auto;margin:0 auto;">
    <defs><marker id="cissp1a" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker><marker id="cissp1b" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#e05a7d"/></marker></defs>
    <rect x="10" y="10" width="420" height="124" rx="10" fill="#1f2330" stroke="#d6a45c" stroke-width="1.4"/>
    <text x="26" y="36" fill="#d6a45c" font-size="15" font-weight="bold">① Protecting what, from whom?</text>
    <rect x="24" y="50" width="190" height="70" rx="7" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="119" y="78" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">1 Risk management</text>
    <text x="119" y="102" fill="#9aa4b2" font-size="12" text-anchor="middle">which risks to handle</text>
    <rect x="226" y="50" width="190" height="70" rx="7" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="321" y="78" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">2 Asset security</text>
    <text x="321" y="102" fill="#9aa4b2" font-size="12" text-anchor="middle">what you have, its worth</text>
    <line x1="220" y1="136" x2="220" y2="164" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp1a)"/>
    <rect x="10" y="170" width="420" height="206" rx="10" fill="#1f2330" stroke="#4f6df5" stroke-width="1.4"/>
    <text x="26" y="196" fill="#4f6df5" font-size="15" font-weight="bold">② How do you stop it?</text>
    <rect x="24" y="210" width="190" height="70" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.2"/>
    <text x="119" y="238" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">3 Architecture</text>
    <text x="119" y="262" fill="#9aa4b2" font-size="12" text-anchor="middle">design in fewer holes</text>
    <rect x="226" y="210" width="190" height="70" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.2"/>
    <text x="321" y="238" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">4 Network security</text>
    <text x="321" y="262" fill="#9aa4b2" font-size="12" text-anchor="middle">who can reach whom</text>
    <rect x="24" y="292" width="190" height="70" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.2"/>
    <text x="119" y="320" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">5 Identity and access</text>
    <text x="119" y="344" fill="#9aa4b2" font-size="12" text-anchor="middle">who can do what</text>
    <rect x="226" y="292" width="190" height="70" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.2"/>
    <text x="321" y="320" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">8 Software security</text>
    <text x="321" y="344" fill="#9aa4b2" font-size="12" text-anchor="middle">code that opens no doors</text>
    <line x1="220" y1="378" x2="220" y2="406" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp1a)"/>
    <rect x="10" y="412" width="420" height="124" rx="10" fill="#1f2330" stroke="#e05a7d" stroke-width="1.4"/>
    <text x="26" y="438" fill="#e05a7d" font-size="15" font-weight="bold">③ When it fails, who finds out?</text>
    <rect x="24" y="452" width="190" height="70" rx="7" fill="#262b3a" stroke="#e05a7d" stroke-width="1.2"/>
    <text x="119" y="480" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">6 Assessment, testing</text>
    <text x="119" y="504" fill="#9aa4b2" font-size="12" text-anchor="middle">go looking for the gaps</text>
    <rect x="226" y="452" width="190" height="70" rx="7" fill="#262b3a" stroke="#e05a7d" stroke-width="1.2"/>
    <text x="321" y="480" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">7 Security operations</text>
    <text x="321" y="504" fill="#9aa4b2" font-size="12" text-anchor="middle">detect, respond, recover</text>
    <path d="M430,474 L450,474 L450,72 L436,72" fill="none" stroke="#e05a7d" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#cissp1b)"/>
    <text x="463" y="273" fill="#e05a7d" font-size="12.5" text-anchor="middle" transform="rotate(90 463 273)">what you find changes what you decide</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">The numbers are official (names shortened to fit); the layers are this series' own arrangement. Most security talk jumps straight to layer two. Skip layer one and you don't know who you're stopping; skip layer three and you don't know whether you stopped them</figcaption>
</figure>

The layers are a memory aid, and the borders aren't that clean. Logging has to be designed in from the start, and permissions need going back over regularly. What the layers are good for is this: take any control at all, and you can ask it one question from each.

**What does it protect, who does it stop, and who finds out when it fails?** Every post after this one comes back to those three.

## Which boxes this site already stands in

Nearly every security topic on this blog came in through some particular tool. Put them back on the map and the spread is lopsided:

- **① Protecting what, from whom**: [[fode-10|data as both asset and liability]] covers the data half, and [[rezero-risk|risk control for live streams]] covers people placing malicious orders. A full risk assessment hasn't been written yet.
- **② How do you stop it**: the crowded layer. [[k8s-rbac|RBAC]], [[k8s-networkpolicy-cni|NetworkPolicy]], [[jenkins-credentials|credential management]] and [[k8s-config-secret|Secrets that are only base64]] all live here.
- **③ When it fails, who finds out**: mostly borrowed. [[sre-incident-response|Incident response]] and [[sre-data-pipelines|restore drills]] are about systems breaking on their own. Someone breaking them on purpose, and still hiding inside, hasn't been written yet.

A crowded second layer with thin ends on both sides is probably what a lot of engineering teams look like too. Layer two has tools you can install, and once they're installed you can see them. Layer one takes meetings and decisions; layer three takes someone who keeps looking.

## Where a decision gets written down: five kinds of document

Once a decision is made it needs somewhere to live, or nobody remembers it three months later. CISSP is careful about telling these documents apart. Five are common, and writing one line in each about "secrets don't go in git" makes the difference clear:

- **Policy**: the company's position, and why. "A leaked secret hurts our customers directly, so secrets must be kept in one managed place."
- **Standard**: a specific requirement you have to meet. "All secrets live in the designated secret manager and must not be written into code."
- **Baseline**: the minimum configuration; anything below it doesn't pass. "Every repo has secret scanning turned on."
- **Guideline**: the recommended way, exceptions allowed. "Prefer short-lived tokens."
- **Procedure**: steps to follow. "On a leak: rotate the key first, then check where it was used, then clean up what's left."

Of the five, only the guideline is a **should**. The other four are a **must**. The usual trouble comes from mixing the two: a document where every line says "should", and an argument after the incident about whether that line was ever a rule.

## Three questions for one control

Try it on a control that really existed. In [[rezero-permission|the permission system of a live-commerce platform]], the most sensitive data was **cost** — what the company paid its suppliers. Who could see cost was managed on its own, separate from job function.

- **What does it protect?** The confidentiality of supplier cost. This box had a clear answer back then: it was the most expensive information in the whole system.
- **Who does it stop?** Internal staff whose work doesn't need cost, plus contractors. Contractors could see the code, but couldn't touch Production or the data.
- **Who finds out when it fails?** Back then we had no answer. We kept no record of who had viewed cost. It took that post's rebuild section to add the item: keep an audit trail on sensitive data, so you can look up who viewed cost and when.

The first two boxes have answers; the third only got one in the rebuild. Permissions stop the people who shouldn't look from looking. They don't stop the people who can look from carrying it out — and if that ever happened, without a record nobody would know.

That's how the three questions work. They won't tell you whether a control is good. They point at **which box is empty**.

## What a small team does first

Doing all eight domains takes a department. When there aren't many of you, the first step can shrink to a single table with three columns:

1. List your **three most expensive things**. Leaked, altered or gone — which would hurt the company most?
2. Next to each, write **who can touch it today**, including service accounts, contractors and people who have left.
3. Then write **who would notice if something went wrong, and how long it would take**. "A customer would phone us" counts. Write it down.

The table takes an afternoon and you don't have to buy anything. Once it's filled in, the row that's most expensive and that nobody would notice is what you do tomorrow morning.

Vulnerability scanning, Zero Trust and SIEM can all wait a little. Each is useful, but until this table exists, nobody knows where to point them.

## Where this series goes

The order follows usefulness to an engineer, not the book's chapters:

1. **A shared language**: risk, threat modeling, data classification.
2. **What you touch every day**: authentication, access control, cryptography, key management.
3. **Design**: secure design principles, network segmentation, shared responsibility in the cloud.
4. **Assume it will fail**: assessment, day-to-day operations, incidents, redundancy.
5. **The people who write the code, and the organisation**: the development lifecycle, injection attacks, supply chain, people, law.

A word on versions. The 10th edition matches the 2024 exam outline. ISC2 has already published a new one, effective 15 April 2027, with adjusted weights and added topics such as adversarial AI and post-quantum cryptography. These posts follow the 10th edition, and anything the book doesn't cover will name its source.

## Reflections

### What's missing is eyes

Put the rebuild sections of two chapters from the live-commerce series side by side and they say the same thing. In the [[rezero-permission|permissions]] chapter, what the rebuild adds is an access record. In the [[rezero-risk|risk control]] chapter, the section is literally titled "give risk control eyes". Both controls were stopping people back then, and both were missing the part that looks back.

That fits the habits of building a product. "Stop them" is a feature, and you can demo it when it's done. Nobody files a ticket for "can we see whether it stopped them". Then one day someone asks whether cost was ever seen by someone who shouldn't have seen it, and a system with no record can only answer "probably not".

### Fence the most expensive thing first — that order still holds

I made one call in the permissions chapter: fence the most expensive data in the dumbest possible way first, then improve the model's elegance at leisure. In this post's language, that means do layer one first, and layer two is allowed to be ugly. The permission model was reworked three times and nothing went wrong, because the most expensive thing had someone looking after it from day one.

In the language of the three questions, that sentence needs one more after it: **once the fence is up, someone has to be able to see it.** The only difference between a fence nobody watches and no fence at all is that you feel better.

---

*This post covers Ch. 1 of the 10th edition, and objectives 1.2, 1.3 and 1.6 in the 2027 outline.*
