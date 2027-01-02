---
title: "Risk Isn't \"Will It Go Wrong\", It's \"Who Decided to Accept It\""
date: 2027-01-03
category: tech
description: "It takes an asset, a threat and a vulnerability together to make a risk, and there are only four things to do about one: avoid, mitigate, transfer, accept. There's also a fake one — do nothing, then call it acceptance. This post walks malicious orders on a live-commerce platform through all four, then asks what the formula is still good for when you can't estimate the odds."
tags:
  - cissp
  - security
  - book-notes
  - risk
series: "CISSP — Reading Notes"
seriesOrder: 2
comments: true
draft: true
translationOf: cissp-risk
---
"Is there a risk in doing it this way?"

Someone asks that in a meeting, and the answer is always "yes". Everybody nods. Next item. Three months later it really does go wrong, and when you dig through the notes, someone did bring it up in that meeting. What was decided about it, nobody remembers, because nothing was.

[[cissp-intro|The previous post]] said security is a chain of decisions: do we stop this, how far do we go, who carries what's left. This one is about how to make that kind of decision. The conclusion first:

**Not dealing with it isn't the same as accepting it. Acceptance needs a signature.**

## Four words, kept apart

In everyday talk, "threat", "vulnerability" and "risk" get used interchangeably. Pull them apart and each has its own job:

- **Asset**: something that hurts when it breaks. Data, systems and reputation all count.
- **Threat**: a person or event that could break it. An outside attacker, a colleague with a slip of the hand, a flooded server room.
- **Vulnerability**: the crack that lets the threat in. An unpatched package, an account nobody reclaimed, a log nobody reads.
- **Risk**: what you get once those three meet — **how likely it is, and how much it hurts when it happens**.

Take away any one of the three and there's no risk. A vulnerability with nothing behind it worth stealing can wait. Someone circling with no crack to get in through can wait too.

Where this pays off is reading a vulnerability scan. What the report lists is **vulnerabilities**, not risks. Two holes both marked "critical" — one on a public-facing payment service, one on a test machine that's only reachable internally and holds no data — are nowhere near the same risk. Fixing from the top of the severity list down hands your priorities to a tool that doesn't know what assets you have.

Of the four, the one you can usually move is the vulnerability. Whether an attacker shows up isn't up to you; the asset is the business itself, and you mostly can't throw it away. So what most controls do is make the crack smaller.

## Four responses, and one pretence

Once you can see the risk clearly, there are only four things you can do:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="-18 0 516 566" role="img" aria-label="A flowchart of risk responses. Asset, threat and vulnerability combine into a risk, which is likelihood times impact. Three responses lead down from it: avoid, don't do it; mitigate, add controls; transfer, share the loss through insurance or contracts. Mitigate and transfer both leave residual risk. On the right, a dashed line labelled do nothing drops straight from risk to residual risk without getting any smaller. Residual risk then has to pass one question: has someone with authority signed? If yes, it is acceptance, recording who, why and until when. If no, nobody is minding it, and you find out the day it breaks. From acceptance a line on the left returns to risk: when it expires or things change, look again." style="width:100%;max-width:580px;height:auto;margin:0 auto;">
    <defs><marker id="cissp2ena" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker><marker id="cissp2enb" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#e05a7d"/></marker><marker id="cissp2enc" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#54b890"/></marker></defs>
    <rect x="40" y="10" width="124" height="62" rx="7" fill="#1f2330" stroke="#9aa4b2" stroke-width="1.2"/>
    <text x="102" y="36" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">Asset</text>
    <text x="102" y="58" fill="#9aa4b2" font-size="12" text-anchor="middle">hurts if it breaks</text>
    <rect x="178" y="10" width="124" height="62" rx="7" fill="#1f2330" stroke="#9aa4b2" stroke-width="1.2"/>
    <text x="240" y="36" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">Threat</text>
    <text x="240" y="58" fill="#9aa4b2" font-size="12" text-anchor="middle">who could break it</text>
    <rect x="316" y="10" width="124" height="62" rx="7" fill="#1f2330" stroke="#9aa4b2" stroke-width="1.2"/>
    <text x="378" y="36" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">Vulnerability</text>
    <text x="378" y="58" fill="#9aa4b2" font-size="12" text-anchor="middle">the way in</text>
    <path d="M102,72 V88 H378 V72" fill="none" stroke="#9aa4b2" stroke-width="1.5"/>
    <line x1="240" y1="72" x2="240" y2="106" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2ena)"/>
    <rect x="150" y="110" width="180" height="54" rx="8" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.6"/>
    <text x="240" y="133" fill="#d6a45c" font-size="15" text-anchor="middle" font-weight="bold">Risk</text>
    <text x="240" y="153" fill="#9aa4b2" font-size="12" text-anchor="middle">likelihood × impact</text>
    <path d="M240,164 V182 M102,182 H378" fill="none" stroke="#9aa4b2" stroke-width="1.5"/>
    <line x1="102" y1="182" x2="102" y2="200" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2ena)"/>
    <line x1="240" y1="182" x2="240" y2="200" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2ena)"/>
    <line x1="378" y1="182" x2="378" y2="200" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2ena)"/>
    <rect x="40" y="204" width="124" height="66" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="102" y="231" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">Avoid</text>
    <text x="102" y="254" fill="#9aa4b2" font-size="12" text-anchor="middle">don't do it</text>
    <rect x="178" y="204" width="124" height="66" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="240" y="231" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">Mitigate</text>
    <text x="240" y="254" fill="#9aa4b2" font-size="12" text-anchor="middle">add controls</text>
    <rect x="316" y="204" width="124" height="66" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="378" y="231" fill="#e6e6e6" font-size="14" text-anchor="middle" font-weight="bold">Transfer</text>
    <text x="378" y="254" fill="#9aa4b2" font-size="12" text-anchor="middle">share the loss</text>
    <path d="M378,270 V288 H240" fill="none" stroke="#9aa4b2" stroke-width="1.5"/>
    <line x1="240" y1="270" x2="240" y2="308" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2ena)"/>
    <rect x="150" y="312" width="180" height="54" rx="8" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.6"/>
    <text x="240" y="335" fill="#d6a45c" font-size="15" text-anchor="middle" font-weight="bold">Residual risk</text>
    <text x="240" y="355" fill="#9aa4b2" font-size="12" text-anchor="middle">what controls don't stop</text>
    <path d="M330,137 H460 V339 H337" fill="none" stroke="#e05a7d" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#cissp2enb)"/>
    <text x="474" y="238" fill="#e05a7d" font-size="12.5" text-anchor="middle" transform="rotate(90 474 238)">Do nothing: no smaller at all</text>
    <line x1="240" y1="366" x2="240" y2="388" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#cissp2ena)"/>
    <rect x="100" y="392" width="280" height="46" rx="23" fill="#262b3a" stroke="#e6e6e6" stroke-width="1.4"/>
    <text x="240" y="420" fill="#e6e6e6" font-size="13.5" text-anchor="middle" font-weight="bold">Has someone with authority signed?</text>
    <line x1="134" y1="438" x2="134" y2="474" stroke="#54b890" stroke-width="1.6" marker-end="url(#cissp2enc)"/>
    <text x="146" y="461" fill="#54b890" font-size="12.5">Yes</text>
    <line x1="346" y1="438" x2="346" y2="474" stroke="#e05a7d" stroke-width="1.6" marker-end="url(#cissp2enb)"/>
    <text x="358" y="461" fill="#e05a7d" font-size="12.5">No</text>
    <rect x="40" y="478" width="188" height="70" rx="8" fill="#2e4a40" stroke="#54b890" stroke-width="1.6"/>
    <text x="134" y="506" fill="#e6e6e6" font-size="14.5" text-anchor="middle" font-weight="bold">Accepted</text>
    <text x="134" y="530" fill="#b8c0d0" font-size="12" text-anchor="middle">who, why, until when</text>
    <rect x="252" y="478" width="188" height="70" rx="8" fill="#331f22" stroke="#e05a7d" stroke-width="1.6" stroke-dasharray="5 4"/>
    <text x="346" y="506" fill="#e6e6e6" font-size="14.5" text-anchor="middle" font-weight="bold">Nobody minding it</text>
    <text x="346" y="530" fill="#b8c0d0" font-size="12" text-anchor="middle">found out the day it breaks</text>
    <path d="M40,513 H16 V137 H143" fill="none" stroke="#54b890" stroke-width="1.5" marker-end="url(#cissp2enc)"/>
    <text x="2" y="325" fill="#54b890" font-size="12.5" text-anchor="middle" transform="rotate(-90 2 325)">Expired, or things changed: look again</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">"Accepted" and "nobody minding it" look identical in the system: in both, nothing more was done. The only difference is whether someone signed</figcaption>
</figure>

- **Avoid**: don't do the thing that brings the risk. Never store card numbers and you'll never leak card numbers. The price is that the feature goes too.
- **Mitigate**: add controls, so it's less likely to happen or hurts less when it does. It's the one engineers know best, and the one most easily mistaken for the only one.
- **Transfer**: get someone else to share the loss — buy insurance, write the terms into a contract.
- **Accept**: know it's there, know how much it hurts, and decide not to do more.

Transfer has a trap in it: **you can move the money, you can't move the responsibility.** Insurance will pay for the clean-up, but your customers won't take their complaints to the insurer. I drew the same line in [[ai-responsibility-premium|The Responsibility Premium]]: paying for it can be outsourced, owning it can't.

Mitigation never gets you to zero either. What's left after the controls is called **residual risk**, and its next stop is still acceptance. So nearly every path in the diagram ends up at that question: has anyone signed? Even avoidance needs someone to make the call, because cutting a feature costs something.

## Walking malicious orders through it

Live commerce has a risk ready to hand. [[rezero-risk|The risk control chapter]] described it: calling an order in the comments holds stock on the spot, while payment waits until the end of the round. Someone calls it, holds it, doesn't pay, and the stock sits squatted for up to a full week.

Fill in the four words first. The asset is **stock**, the threat is **people who never meant to pay**, and the vulnerability is the rule itself: **hold now, pay later**. The impact is that customers who really want it can't get it, and the goods are stuck with phantom orders.

Then the four responses:

- **Avoid**: nobody gets goods without paying first. The risk drops to zero, and so does calling orders in a live stream. Back then ordinary customers were never put on this path, but banned users were: they couldn't call orders, but could still pay by card on the storefront. **One risk, different responses for different people.**
- **Mitigate**: four graduated sanctions, from one confirmation button to a permanent ban.
- **Transfer**: a hypothetical version would be negotiating with suppliers so that whatever doesn't sell by the end of the round can go back. Then part of the loss from stuck goods isn't yours.
- **Accept**: someone who comes back with a brand-new account sometimes simply can't be stopped. Risk control can raise the cost; it can't abolish anonymity.

That last item is the residual risk. The people you can't stop are always there, and the only question left is whether anyone ever said "this is fine, this is as far as we carry it".

One more thing in this example is worth a look. The vulnerability is "hold now, pay later", and that's also the selling point of the business. **Plenty of vulnerabilities aren't bugs. They're the other side of a benefit somebody chose**, so the person who can decide whether to close one usually isn't an engineer.

## The part you can calculate: SLE × ARO = ALE

To rank risks you have to compare their size, and there are two ways to do it.

**Qualitative**: sort them into high, medium and low. It's fast — one meeting and you're done. The drawback is that everyone's "high" is different, and by the end everything is "medium".

**Quantitative**: turn it into money. The formula is two lines:

- **Single loss expectancy (SLE)** = asset value × the fraction lost each time
- **Annualized loss expectancy (ALE)** = SLE × **annualized rate of occurrence (ARO)**

An example, with every number made up. A table of supplier costs is worth NT$6 million, and one leak loses about half of that, so the SLE is NT$3 million. If it happens once every ten years on average, the ARO is 0.1 and the ALE is NT$300,000 a year. Now someone proposes an access log that costs NT$120,000 a year. Suppose it stops the leak completely: you save 300,000 a year and spend 120,000. Worth it.

There's nothing wrong with the formula. The problem is where that 0.1 came from. You've never been robbed, or you have and don't know it. Multiply a guess by three million and it looks just like something you worked out.

### When you can't estimate the odds, run it backwards

As I understand it, the most useful direction for quantitative analysis is backwards: **don't ask "how often does this happen", ask "how often would it have to happen for this money to be worth spending".**

Same example: 120,000 ÷ 3 million = 0.04, or once in 25 years. The question in the meeting changes from "what do you think the odds are?" to "do you believe this will happen at least once in the next 25 years?" Nobody can answer the first. Most people already have an answer to the second.

Be more conservative and suppose the log only stops half of it. The threshold becomes 0.08, about once every 12 and a half years. Plenty of people will still nod. **When the conclusion isn't sensitive to the number you guessed, you can make the decision** — no need to wait for someone to get the odds right.

Running it backwards also tells you when to stop. If the threshold comes out as "it would have to happen every month to be worth it", then [[pain-before-power|the pain isn't there yet, so leave the heavy weapons alone]].

## Why you can't just copy the error budget

Say "accept a certain amount of failure" to a backend engineer and they'll probably think of the [[sre-intro|error budget]]. The two are close in spirit: 100% isn't the goal in either, and you agree on how much is enough before deciding how much to put in.

One premise is different, though. **Reliability failures mostly carry no malice. Security failures have an opponent.**

- A disk won't switch to failing in zone B because you added a replica in zone A. An attacker will. Shut one door and they go and push the next.
- An [[sre-slo|SLI]] measures what has already happened, and the last 28 days' success rate tells you something about next month. "We haven't been breached in three years" tells you far less, and it has a second reading: you were breached, and nobody noticed.
- 99.9% of requests succeeding is a good score. Closing 999 entrances out of 1,000 means, to someone whose job is finding entrances, that there's one left.

So ARO isn't a constant you measure once and leave alone. Change the system, make the news, sign one more valuable customer, and it moves. That's what the line on the left of the diagram is for: **acceptance has an expiry date.**

## What goes in an acceptance

One of NIST's definitions of risk response opens with the words *intentional and informed decision*. By that standard, "nobody brought it up" and "it came up but nothing was settled" both fail.

Writing down an acceptance doesn't take a forms system. The repo's `docs/` or a ticket will do, and five lines are enough:

- **What we're accepting**: we can't stop someone who comes back on a new account to place malicious orders.
- **The worst that happens**: a popular product is squatted for a full week and that round sells less.
- **Why we're not doing more**: anything stricter means paying first, which hurts the whole calling-orders format.
- **Who decided**: one name — someone who can afford the loss and has the power to change the decision.
- **When we look again**: in six months, or when phantom orders pass 5% in a single round.

(This is a sample, not a document from back then, and the 5% is made up too.)

The fourth line is the easiest to get wrong. An engineer found the problem, so the engineer's name goes in. But **the person who finds a risk and the person entitled to accept it usually aren't the same one**. When stock is squatted and sales are lost, the business side takes the hit, and it's also the business side that can change the payment rule. The engineer's job is to write the first three lines so the other side can understand them, then leave the fourth for the right person.

It works the other way round too. When a manager says "ship it, we'll fix it later", that's an acceptance. Write the sentence down with the name and the date. That isn't for passing the blame; it's because a "later" with no date never comes.

## Reflections

### Only after walking all four do you see which ones you skipped

Of the four responses, an engineer's hand goes to "mitigate" first: add validation, add rate limiting, add monitoring. Yet the best cut in the malicious-orders example is an **avoid**, and one applied only to a small group: banned users can't call orders, but can pay by card. It doesn't need sharper detection, because those people no longer hold any credit to abuse.

That design grew out of business instinct back then. Now that I have these four words, before I add a control I'll ask about the other three first.

### That empty box: was it acceptance?

In [[cissp-intro|the previous post]], the third box came up empty: back then we kept no record of who had viewed supplier cost. Ask again by this post's standard — was that acceptance, or was nobody minding it?

Nobody was minding it. No one ever suggested keeping a record, because our heads were stuck on the question before it: who exactly can see this, and who can change it? We thought about that one constantly and never got it straight. Even the people making the request couldn't tell the permissions apart.

So that box wasn't empty because someone had weighed it up and decided to leave it. It was empty because **the question before it had used up everyone's attention**.

Looking back, the signature is the more awkward part. Even if someone had written this risk down and taken it to the requesters to sign, what came back wouldn't have been acceptance. Acceptance has to be informed, and they couldn't yet say how "can see it" differs from "can change it". That name would just have been sitting on a page its owner couldn't read.

It makes me add one condition to "acceptance needs a signature": **before they sign, they have to be able to say, in their own words, what the worst case is.** If they can't, the problem is still on my side. I haven't translated it into something they can follow.

### One I signed myself

When you build things alone there's no manager to sign, and the risk is still there. In [[ai-responsibility-premium|The Responsibility Premium]] I drew my own retention limit: a blog post is wrong — fix it, add a line to the changelog, affordable; [[travel-split|the travel-split tool]] breaks — friends complain, affordable; touching other people's money or other people's data is more than I can underwrite.

I was using the language of insurance then. Looking at it now, it's a risk acceptance: it says what I accept, what the worst case is, and where it stops. It's still missing one line, **when to look again**. The tool keeps getting more capable, and friends may pass it on to their friends. Leave an acceptance undated for long enough and it turns back into something nobody's minding.

---

*This post covers Ch. 2 of the 10th edition, and objective 1.9 in the 2027 outline. The definition of risk response is quoted from [the NIST CSRC glossary entry](https://csrc.nist.gov/glossary/term/risk_response) (source: SP 800-161 Rev. 1).*
