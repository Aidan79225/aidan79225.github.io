---
title: "Invariants and Contracts: Write Down What the System Guarantees First"
date: 2026-12-12
category: tech
description: "Validation is not adding ifs everywhere. One rule from SportRecorder — a venue's address follows its position — makes three things clear: an operation contract describes the world after the operation, an invariant is the sentence that has to hold on every path, and what Meyer's Design by Contract is really asking is who does the checking. Only one party can guard a rule."
tags:
  - ooad
  - design-by-contract
  - kotlin
series: "OOAD: I Thought I Knew It"
seriesOrder: 4
comments: true
draft: false
translationOf: ooad-contracts
---
[[ooad-use-case|The second post]] used use cases to list every "what if", and [[ooad-domain-model|the previous one]] asked which concepts are in the problem. This post sits between the two: **once the user has taken a step, what does the system have to guarantee is true?**

Start with two commits in SportRecorder, on the same day, two minutes apart:

```text
f8297d2  10-18 21:20  feat(venue): allow same-name venues and give venues an address
1271c0f  10-18 21:22  fix(venue): a merge that moves the survivor clears its address
```

The first gave venues an address, and a rule came with it: **the address describes where the venue is now, so when the position changes, the old address has to go with it.** There are three paths that change a venue's position, and the first commit took care of two. The third is a merge — two venues become one, and if the one that stays has no position, it takes the other's. That path forgot to clear the address, so you could end up with a venue whose position is at A and whose address says B. The second commit is the fix for exactly that.

It was caught before that PR was merged, so nothing broke. What's worth looking at is why it slipped: **the rule doesn't live anywhere. Each path remembers it on its own.**

## From use case to system operation

A use case is a passage of text. What the code receives isn't text — it's one request after another. Craig Larman, in *Applying UML and Patterns* (3rd edition, chapter 10), draws this layer as a **system sequence diagram** (SSD):

> A system sequence diagram is a picture that shows, for one particular scenario of a use case, the events that external actors generate, their order, and inter-system events.

There are only two parties on it: the actor and the whole system, and the system is a black box — *All systems are treated as a black box*. Each step the actor takes sends a **system event**, which a **system operation** picks up. The piece of use case "paste a Google Maps link to fix a venue's position" comes down, on an SSD, to a single operation:

```kotlin
venues.setPosition(venueId, lat, lng, address)
```

The value of this layer is that it shrinks the question. How the screen is laid out, where the button is — leave all that aside and ask only **what the world looks like once this operation is done.**

## Operation contracts: describing the world afterwards

Larman gives that question a fixed form, the **operation contract**. Four sections:

| Section | Larman's definition | The `setPosition` version |
|---|---|---|
| Operation | Name of operation, and parameters | `setPosition(venueId, lat, lng, address)` |
| Cross References | Use cases this operation can occur within | Edit a venue; paste a Maps link to fix its position |
| **Preconditions** | Noteworthy assumptions about the state of the system or objects in the Domain Model before execution of the operation | A venue with id `venueId` exists |
| **Postconditions** | The state of objects in the Domain Model after completion of the operation | The venue's position **was** set to the new one; if the position really changed, its address **was** set to the one brought along, or to none if none was; if the position didn't change, nothing was written |

He calls the postconditions *the most important section*, and he makes a demand of them that's easy to skip past:

> Postconditions are not actions to be performed during the operation; rather, they are observations about the domain model objects that are true when the operation has finished—after the smoke has cleared.

A postcondition isn't a step. It's **a fact you can see once the smoke has cleared**. He even asks for them in the past tense (*was ...*), precisely so nobody writes "look up the venue, then update the coordinates, then set the address to null" — that's a design, not a contract. The three "was"es in that last column all describe outcomes.

SportRecorder's repository interface already has this contract. It's just written as a comment:

```kotlin
// VenueRepository.kt
/**
 * Moves the venue, and the old address goes with the old position: it becomes [address] — the one a
 * Maps link gives with its pin, stored trimmed — or none, to be looked up again. Re-applying the same
 * position is not a move: nothing is written and the address stays.
 */
suspend fun setPosition(venueId: Int, lat: Double?, lng: Double?, address: String? = null)
```

Every sentence is a postcondition: the old address goes with the old position, the new address is the one the link brought, and the same position again is not a move.

Larman also says not every operation needs a contract: *If developers can comfortably understand what to do without them, then avoid writing contracts.* His advice is to write them only for *the most complex and subtle system operations*. `touch` (bump the last-used time) doesn't need one. `setPosition` does, because "if the position didn't change, write nothing" isn't something you could work out from the use case.

## Invariants: the sentence that holds on every path

A postcondition belongs to one operation. But the rule from the opening doesn't belong to any operation — however a venue's position changes, it has to hold. A sentence like that is an **invariant**.

Larman deliberately leaves it out of that chapter (*Invariants have not been used in this chapter for the sake of simplicity*), so you have to go back to where it comes from: Bertrand Meyer's Design by Contract. His 1992 article, "Applying 'Design by Contract'", defines it like this:

> The invariant must be preserved by every exported routine of the class... Any such routine must guarantee that the invariant is satisfied on exit if it was satisfied on entry.

**Every** operation exposed to the outside: true on the way in, true on the way out. Written as an invariant, the opening rule is one sentence: **a venue's address describes its current position.** Then count the operations that change the position:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 640 330" role="img" aria-label="Two panels showing where one invariant — a venue's address describes its current position — lives. On the left, how it is now: three paths change the position — a move (setPosition), getting a first position (findOrCreate), and a merge that adopts a position (merge) — and each carries its own copy of 'replace or clear the address'. The merge path is marked in red: the first version missed it, and 1271c0f added it two minutes later. Below that, the six places the rule is written: the comments on Venue and on VenueRepository, VenueRepositoryImpl, VenueDao's SQL, and two FakeVenueRepository copies. On the right, the ruling, not built yet: all three paths go through one place, Venue.moveTo, which decides the new position and the new address; the repository only reads, computes and writes in one transaction, and the fakes no longer need their own copy of the rule." style="width:100%;max-width:640px;height:auto;margin:0 auto;">
    <defs><marker id="ooad4a" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker></defs>
    <text x="158" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">Now: each path remembers</text>
    <rect x="16" y="36" width="284" height="276" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="30" y="52" width="122" height="40" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="91" y="69" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">Move</text>
    <text x="91" y="84" fill="#9aa4b2" font-size="9" text-anchor="middle">setPosition</text>
    <line x1="152" y1="72" x2="174" y2="72" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="178" y="56" width="108" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="232" y="76" fill="#d6a45c" font-size="9.5" text-anchor="middle">replaces address</text>
    <rect x="30" y="104" width="122" height="40" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="91" y="121" fill="#e6e6e6" font-size="10" text-anchor="middle" font-weight="bold">First position</text>
    <text x="91" y="136" fill="#9aa4b2" font-size="9" text-anchor="middle">findOrCreate</text>
    <line x1="152" y1="124" x2="174" y2="124" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="178" y="108" width="108" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="232" y="128" fill="#d6a45c" font-size="9.5" text-anchor="middle">replaces address</text>
    <rect x="30" y="156" width="122" height="40" rx="7" fill="#262b3a" stroke="#e05a7d" stroke-width="1.3"/>
    <text x="91" y="173" fill="#e6e6e6" font-size="10" text-anchor="middle" font-weight="bold">Merge takes one</text>
    <text x="91" y="188" fill="#9aa4b2" font-size="9" text-anchor="middle">merge</text>
    <line x1="152" y1="176" x2="174" y2="176" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="178" y="160" width="108" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.2"/>
    <text x="232" y="180" fill="#d6a45c" font-size="9.5" text-anchor="middle">clears address</text>
    <text x="158" y="210" fill="#fca5a5" font-size="9.5" text-anchor="middle">Missed in the first version —</text>
    <text x="158" y="224" fill="#fca5a5" font-size="9.5" text-anchor="middle">1271c0f added it two minutes later</text>
    <line x1="30" y1="236" x2="286" y2="236" stroke="#3a4154" stroke-width="1"/>
    <text x="158" y="254" fill="#9aa4b2" font-size="9.5" text-anchor="middle">The same rule, written in six places:</text>
    <text x="158" y="272" fill="#9aa4b2" font-size="9.5" text-anchor="middle">comments on Venue and VenueRepository,</text>
    <text x="158" y="290" fill="#9aa4b2" font-size="9" text-anchor="middle">VenueRepositoryImpl, VenueDao's SQL, two fakes</text>
    <text x="482" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">Ruling: one guard (not built yet)</text>
    <rect x="340" y="36" width="284" height="276" rx="10" fill="#1f2330" stroke="#4f6df5" stroke-width="1.6"/>
    <rect x="352" y="52" width="80" height="34" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="392" y="73" fill="#e6e6e6" font-size="10" text-anchor="middle">Move</text>
    <rect x="442" y="52" width="80" height="34" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="482" y="73" fill="#e6e6e6" font-size="9.5" text-anchor="middle">First position</text>
    <rect x="532" y="52" width="80" height="34" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="572" y="73" fill="#e6e6e6" font-size="10" text-anchor="middle">Merge</text>
    <line x1="392" y1="86" x2="452" y2="118" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <line x1="482" y1="86" x2="482" y2="118" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <line x1="572" y1="86" x2="512" y2="118" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="384" y="122" width="196" height="66" rx="8" fill="#26324a" stroke="#4f6df5" stroke-width="1.8"/>
    <text x="482" y="143" fill="#e6e6e6" font-size="10" text-anchor="middle" font-weight="bold">Venue.moveTo(position, address)</text>
    <text x="482" y="162" fill="#d6a45c" font-size="9.5" text-anchor="middle">Same position isn't a move</text>
    <text x="482" y="178" fill="#d6a45c" font-size="9.5" text-anchor="middle">Moved: new address, or none</text>
    <line x1="482" y1="188" x2="482" y2="216" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4a)"/>
    <rect x="384" y="220" width="196" height="44" rx="8" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="482" y="238" fill="#e6e6e6" font-size="10" text-anchor="middle">repository</text>
    <text x="482" y="254" fill="#9aa4b2" font-size="9" text-anchor="middle">one transaction: read, compute, write</text>
    <text x="482" y="288" fill="#9aa4b2" font-size="9.5" text-anchor="middle">Fakes just store — no copy of the rule</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">Two ways for one invariant to live. On the left, every new path that changes the position needs someone to remember to copy the rule again; on the right, a new path can only go through that one place</figcaption>
</figure>

Three paths, three copies. [The commit that added the missing one](https://github.com/Aidan79225/SportRecorder/commit/1271c0f) is the third copy:

```kotlin
// VenueRepositoryImpl.kt, part of merge (1271c0f)
-            val survivor = if (into.lat == null) {
-                into.copy(lat = from.lat, lng = from.lng, lastUsedAt = now)
+            // Adopting a position is a position change, so the survivor's address goes with it.
+            val survivor = if (into.lat == null && from.lat != null) {
+                into.copy(lat = from.lat, lng = from.lng, address = null, lastUsedAt = now)
```

That comment is the invariant itself, written down in the middle of one path. The last sentence of the commit message is worth a look too: *both fakes mirror it*. The two fake repositories used in tests each carry their own copy of the rule, so one fix means changing the implementation and both fakes. The code that enforces the rule is spread across `VenueRepositoryImpl`, `VenueDao`'s SQL and the two fakes, and the text describing it is written once in the comment on `Venue` and again in the one on `VenueRepository`. The [debt list](https://github.com/Aidan79225/SportRecorder/blob/a20fd0be7564cf4bfee6cb300a4da70d2a8cc0f4/docs/DEVELOPMENT.md) records this one: **it should have a single owner.**

## Who does the checking

Meyer's Design by Contract tends to be remembered as three nouns: precondition, postcondition, invariant. But what his article is actually about is **the two parties to a contract**:

| | Obligation | Benefit |
|---|---|---|
| **Client** (the caller) | Satisfy the precondition | Get the result the postcondition promises |
| **Supplier** (the one called) | Deliver the postcondition | **No need to handle** the case where the precondition doesn't hold |

*What is an obligation for one party is usually a benefit for the other.* The point is in the last cell: the supplier can assume the precondition holds and not check it again. Meyer states this as a rule with no exceptions:

> Either you have the condition in the Require, or you have it in an If instruction in the body of the routine, but never in both.

And he names what it's the opposite of — defensive programming. Checks added "just in case" only add complexity, *the single worst obstacle to software quality*.

So the myth this post sets out to break is: **validation means adding ifs everywhere.** In a system with ifs everywhere, no layer is sure whether the one above checked, so it checks again; and when the rule has to change, nobody knows how many places to change. A contract does something else — it decides **who guards this rule**, and only one party can guard it.

Take two rules in SportRecorder. Each has exactly one guard:

| Rule | Guarded in | The path around it |
|---|---|---|
| No meals in the future | `SaveEatRecordUseCase`: `if (record.time > now) return false` | Restoring a backup, which writes straight into the repository |
| No duplicate custom fasting types | `CreateCustomFastingTypeUseCase`: ask `exists`, then `add` | Restoring again; and the table has no unique index |

One guard each — that part is right. But both stand at the use case layer, and the use case isn't the only way in. Restoring comes through a different door, and it relies on an assumption nobody wrote down: **whatever is in the backup was checked when it was first saved.**

You can tell from downstream that this assumption isn't entirely trusted. The insights code has a comment that reads *a record dated in the future is left for the calendar to show, quietly*. A meal in the future shouldn't exist, yet the stats side has still prepared for one. When upstream doesn't commit to the rule, downstream has to defend against it. That's how ifs everywhere begin.

Meyer doesn't give a standard answer for which side should hold the guard. He frames it as a spectrum: *"demanding" ones where the precondition is strong (putting the responsibility on clients) to "tolerant" ones where it is weak*. A strict precondition puts the responsibility on the caller; a loose one puts the burden on the routine itself. The criterion is whatever keeps the whole simplest. Which way those two rules should move is a question for Who Owns This?. First, a precondition the caller **can't** guard at all.

## Checked — and the world has already changed

The precondition in the `setPosition` contract is "a venue with id `venueId` exists". In Meyer's division of labour, that's the caller's obligation: make sure it's there before calling.

That's what SportRecorder did at first. Before merging two venues, the editor asked "is it still there?" and wrote only if it was. The trouble is that there's another writer when the app starts: `GluedVenueRepair`, which fixes up old data in the background and sometimes merges a venue away. [The commit that fixed this](https://github.com/Aidan79225/SportRecorder/commit/10d8567) puts it plainly:

> The repair at app start could commit its merge between them and the write, and VenueRepositoryImpl's error("venue ... is gone") then crashed the app from viewModelScope.

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 640 300" role="img" aria-label="Two timelines, one above the other. Above, before the fix: the editor first asks whether the venue is still there and gets yes; then the startup repair merges that venue away in the background; then the editor writes, the venue is gone, the repository throws, and the app crashes. Marked: asking and writing are two separate steps, and something can cut in between. Below, after the fix: the editor calls edit or merge directly, and the repository asks whether the venue is there and writes in the same transaction; the repair's merge can only land before or after that transaction; if the venue is gone it returns null and writes nothing, and the screen carries on." style="width:100%;max-width:640px;height:auto;margin:0 auto;">
    <defs><marker id="ooad4b" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker></defs>
    <text x="16" y="22" fill="#e6e6e6" font-size="12" font-weight="bold">Before: ask, then write</text>
    <text x="624" y="22" fill="#fca5a5" font-size="9.5" text-anchor="end">Two separate steps — room to cut in</text>
    <text x="16" y="62" fill="#9aa4b2" font-size="9.5">Editor</text>
    <text x="16" y="112" fill="#9aa4b2" font-size="9.5">Startup repair</text>
    <line x1="96" y1="58" x2="620" y2="58" stroke="#3a4154" stroke-width="1"/>
    <line x1="96" y1="108" x2="620" y2="108" stroke="#3a4154" stroke-width="1"/>
    <rect x="110" y="42" width="130" height="32" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="175" y="62" fill="#e6e6e6" font-size="10" text-anchor="middle">Still there? → yes</text>
    <rect x="262" y="92" width="130" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.3"/>
    <text x="327" y="112" fill="#d6a45c" font-size="10" text-anchor="middle">Merge venue away</text>
    <rect x="414" y="42" width="90" height="32" rx="6" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="459" y="62" fill="#e6e6e6" font-size="10" text-anchor="middle">Write</text>
    <line x1="504" y1="58" x2="522" y2="58" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4b)"/>
    <rect x="526" y="42" width="94" height="32" rx="6" fill="#1f2330" stroke="#e05a7d" stroke-width="1.4"/>
    <text x="573" y="62" fill="#fca5a5" font-size="10" text-anchor="middle">Gone → crash</text>
    <line x1="16" y1="146" x2="624" y2="146" stroke="#3a4154" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="16" y="174" fill="#e6e6e6" font-size="12" font-weight="bold">After: ask and write in one transaction</text>
    <text x="624" y="174" fill="#54b890" font-size="9.5" text-anchor="end">A cut-in lands before or after it all</text>
    <text x="16" y="214" fill="#9aa4b2" font-size="9.5">Editor</text>
    <text x="16" y="264" fill="#9aa4b2" font-size="9.5">Startup repair</text>
    <line x1="96" y1="210" x2="620" y2="210" stroke="#3a4154" stroke-width="1"/>
    <line x1="96" y1="260" x2="620" y2="260" stroke="#3a4154" stroke-width="1"/>
    <rect x="110" y="244" width="130" height="32" rx="6" fill="#2e2a20" stroke="#d6a45c" stroke-width="1.3"/>
    <text x="175" y="264" fill="#d6a45c" font-size="10" text-anchor="middle">Merge venue away</text>
    <rect x="262" y="190" width="242" height="40" rx="7" fill="#223528" stroke="#54b890" stroke-width="1.4"/>
    <text x="383" y="207" fill="#e6e6e6" font-size="10" text-anchor="middle">One transaction: write only if it's there</text>
    <text x="383" y="222" fill="#9aa4b2" font-size="9" text-anchor="middle">edit / merge</text>
    <line x1="504" y1="210" x2="522" y2="210" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad4b)"/>
    <rect x="526" y="194" width="94" height="32" rx="6" fill="#1f2330" stroke="#54b890" stroke-width="1.4"/>
    <text x="573" y="214" fill="#e6e6e6" font-size="10" text-anchor="middle">Returns null</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">A check made by the caller can go stale the moment it leaves the transaction. Move the same check into the supplier, into the same transaction as the write, and it actually holds</figcaption>
</figure>

This is **check-then-act**: there's a gap between the check and the action, and someone else can change what you just checked inside that gap. The fix moves the precondition from the caller into the supplier — `edit` and `merge` now ask "is it still there?" in the same transaction as the write, and if it isn't, they return `null` and write nothing. In Meyer's terms, those two operations went from demanding to tolerant. That isn't forgetting Meyer's principle. When someone else is writing too, the caller **simply can't** guarantee that precondition, so the obligation has to go to the only party that can.

The same commit also deleted the checks the editor used to make beforehand. Once the guard had changed hands, the old copy had no business staying — that's "only one party guards it", too.

`GluedVenueRepair` still has one left of its own. Fixing a single venue takes four repository calls — rename, set the position, merge, fill in the address — and each is its own transaction. Its comment is careful: the address lookup happens before any write, and the venue is read again before the rename, so a change the user just made is never overwritten. But nothing wraps the four calls in one transaction. If the app happens to be killed after the rename and before the merge, the name is no longer glued at the next start, the repair no longer recognises it, and that merge never happens. The debt list's wording: "make it one transactional repository operation".

How to hold an invariant under concurrency is outside this post. What transactions can and can't guarantee is in [[ddia-transactions]] and [[sql-transactions]]; writing the invariant down before the code is in [[rezero-inventory]]; turning it into a daily self-reconciliation is in [[rezero-reconciliation]].

## Three things I thought I knew

| I thought | Actually |
|---|---|
| Validation means adding ifs everywhere | Every extra layer of checks is one more "this rule has a copy here too". A contract decides who guards; everyone else can safely not |
| A postcondition is the steps the function takes | It's the facts you can see once it's done. Larman asks for the past tense precisely to block "look it up, change it, save it" |
| An invariant is a database constraint | That's one way to guard it. "The address describes the current position" can't be written as a `CHECK`; it's a sentence in the domain model, and some object has to be responsible for it |

One more that's easy to blur: Larman writes operation contracts for the operations of **the whole system**, as an output of analysis; Meyer writes contracts on the methods of **each class**, as an output of design. Larman spells out the difference himself (*In DBC, contracts are written for operations of fine-grained software class operations, not specifically the public operations of the overall "system."*). Same word, two altitudes.

## Who Owns This?

**The thing to rule on**: who is responsible for the invariant "a venue's address describes its current position"?

| Candidate | What it does | Consequence |
|---|---|---|
| Every path that changes the position (today) | Each repository method, the DAO's SQL and both fakes keep their own copy | When a fourth path appears, someone has to remember to copy it again; `1271c0f` has already shown what forgetting looks like |
| The database | A trigger: when `lat`/`lng` change, clear `address` | One place guards it and nobody gets around it; but the trigger doesn't know "the new address is the one the link brought", so the rule is split in two and lives in two places — and both fakes still have to copy it |
| **The venue itself** | `Venue` has a `moveTo(position, address)` that returns the moved venue; the repository only reads it, calls it and writes it back, in one transaction | One copy of the rule, sitting on the concept itself; the fakes no longer need to understand it. The cost: the `WHERE` in today's SQL has to move out |

**The ruling: the third row.** Ask the previous post's question — whose change does it follow? The address changes with the venue's position, so the rule belongs on the venue. It's also the GRASP principle called Information Expert: whoever has the information takes the responsibility.

The cost of the third row needs to be stated plainly. Today, `setPosition` in `VenueDao` is this one SQL statement:

```sql
UPDATE venue SET lat = :lat, lng = :lng, address = :address
WHERE id = :id AND (lat IS NOT :lat OR lng IS NOT :lng)
```

"The same position isn't a move" lives in the `WHERE`, decided atomically in one statement. Move it onto `Venue`, and the decision becomes "read it, compare in memory, write it back" — check-then-act all over again. That's why the second half of the ruling matters: **the repository has to read, compute and write in the same transaction.** Nothing new there — `edit` and `merge` have worked that way since `10d8567`. The rule goes to `Venue`, atomicity goes to the repository: one guard per job.

**The evidence**: the debt list's entry reads, translated in full, "the rule that the address follows the position is spread across `VenueRepositoryImpl`, the `VenueDao` SQL and the two fakes; it should have a single owner (the `Venue` aggregate or `VenueAddress`)". A tidy-up of the same kind has already been done once: `f6ac601` gathered "trim the address, and blank means none" from five places into a single `VenueAddress.clean`, and the reason in the commit message is *so the fakes cannot drift from the real rule*. This one hasn't been done yet; like the table above, for now it's only a ruling.

## When Not to Use It

1. **Not every operation needs a contract.** Larman's line is quoted above: if the use case makes it obvious, don't write one. Putting `touch` or `delete` into a four-section table is just copying the code out.
2. **At the system's edge, what you check is input, not a precondition.** Text the user types, a Maps link they paste, a backup from another phone — none of those is your caller, and none of them signed a contract. Checking them is a [[ooad-use-case|use case extension]] — "what if the link can't be read" — which needs handling, and needs to tell the user why. Contracts govern who trusts whom *inside* the system.
3. **A rule that spans many rows, with many writers at once, is beyond what an object can guard.** "Only one record per custom fasting type" involves the whole table, and no single object sees all of it; if two writers each run `exists` then `add` at the same moment, both can succeed. That kind of rule is cheapest as a unique index in the database — which is what was really being argued about when [[ooad-domain-model|the previous post]]'s `UNIQUE` came out.
4. **Don't turn every precondition into an exception.** Neither demanding nor tolerant is the correct one. `edit` returns `null` because the caller truly can't guard it; for a condition the caller *can* guard, throwing — letting the wrong call blow up early — is usually easier to debug than quietly returning `null`.

## Reflections

### If you can write the comment, you have a contract

The thing in this repo that looks most like a contract isn't any framework — it's the comments. Almost every passage of English above a `VenueRepository` method is a postcondition: what's true once it's done, what wasn't written, when it returns `null`. The 2026 code was implemented by AI from specs; how those specs are written and how the work is accepted is in [[ai-spec-craft]]. From this post's angle, those comments are the other face of the same thing — **only if you can state "the world afterwards" in a paragraph is there anything to accept against.**

But the comments also give the problem away: the same invariant is written twice, in two comments. When something can be written down twice, there's usually no single place it calls home.

### The two-minute commit

The fix in `1271c0f` is only a few lines. The real message is in the timestamps: the rule was added and missed within the same batch of changes, and the check before merging caught it. This time it was caught. For the next path that changes a position — placing a venue from where a photo was taken, say — whether the author knows to clear the address depends on whether they happened to read one of those six places.

Review can catch the copy that was missed; structure can make that copy unnecessary in the first place. One doesn't replace the other, but only the second doesn't need luck every time.

### Where the next change should go

Back to the spine of this series — good object design gives the next change one obvious place to go. An invariant asks the flip side of the same question: **is there a place the next change can't avoid going through?** If the rule lives on `Venue`, a new path can only call `moveTo`; even an author who's never heard of the rule can't get around it.

One verdict to close on: **validation isn't counted in ifs — it's deciding who guards. Write down the world after the operation, find the sentence that has to hold on every path, and let it live in exactly one place.**
