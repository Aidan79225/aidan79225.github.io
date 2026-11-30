---
title: "A Domain Model Is Not a Database Table, and Not a Class Diagram"
date: 2026-11-30
category: tech
description: "Should a venue be a string field on the meal, or a concept of its own? That isn't a question about table design — it's domain modelling. One spec from SportRecorder to pull apart three pictures that look almost alike — the domain model, the data model, the software classes — and what each one answers; plus one assumption, that a venue's name is the venue, which thirteen days later sent the bill to the tables, the matching rules and the backup format all at once."
tags:
  - ooad
  - domain-modeling
  - kotlin
series: "OOAD: I Thought I Knew It"
seriesOrder: 3
comments: true
draft: false
translationOf: ooad-domain-model
---
[[ooad-use-case|The previous post]] used use cases to list which things there are to rule on. A few nouns kept turning up in those sentences: meal, venue, location. This post asks the question before that one: **what is each of those nouns — which are concepts, and which are just a field on something else?**

SportRecorder met a very clean version of it in October 2026. A meal back then stored a time, coordinates, a note and photos; "where I ate" could only go in the note, so it was retyped every time and could never be counted. There were two ways to add a venue:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 640 290" role="img" aria-label="Two candidate designs side by side. On the left, option one: the venue is a string on the meal. Three meals each carry a string field, and all three hold the same misspelt name; fixing that typo means editing every meal, and there is nowhere to put the venue's position. On the right, option two: the venue is a concept of its own. The same three meals each point at one shared venue, which has its own name, position and address. Fix the name once and every meal follows; the position can be corrected later." style="width:100%;max-width:640px;height:auto;margin:0 auto;">
    <defs><marker id="ooad3a" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker></defs>
    <text x="158" y="24" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">Option 1: a string on the meal</text>
    <rect x="16" y="38" width="284" height="214" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="32" y="54" width="252" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="46" y="75" fill="#e6e6e6" font-size="10.5" font-weight="bold">Meal</text>
    <text x="270" y="75" fill="#9aa4b2" font-size="9.5" text-anchor="end">Nov 3, 12:10</text>
    <text x="46" y="94" fill="#d6a45c" font-size="10">venue = "McDonlad's"</text>
    <rect x="32" y="118" width="252" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="46" y="139" fill="#e6e6e6" font-size="10.5" font-weight="bold">Meal</text>
    <text x="270" y="139" fill="#9aa4b2" font-size="9.5" text-anchor="end">Nov 9, 18:40</text>
    <text x="46" y="158" fill="#d6a45c" font-size="10">venue = "McDonlad's"</text>
    <rect x="32" y="182" width="252" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="46" y="203" fill="#e6e6e6" font-size="10.5" font-weight="bold">Meal</text>
    <text x="270" y="203" fill="#9aa4b2" font-size="9.5" text-anchor="end">Nov 15, 12:05</text>
    <text x="46" y="222" fill="#d6a45c" font-size="10">venue = "McDonlad's"</text>
    <text x="158" y="272" fill="#9aa4b2" font-size="9.5" text-anchor="middle">One typo: edit every meal. No home for a position</text>
    <text x="482" y="24" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">Option 2: the venue is a concept</text>
    <rect x="340" y="38" width="284" height="214" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="356" y="54" width="112" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="412" y="75" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">Meal</text>
    <text x="412" y="94" fill="#9aa4b2" font-size="9.5" text-anchor="middle">Nov 3, 12:10</text>
    <rect x="356" y="118" width="112" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="412" y="139" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">Meal</text>
    <text x="412" y="158" fill="#9aa4b2" font-size="9.5" text-anchor="middle">Nov 9, 18:40</text>
    <rect x="356" y="182" width="112" height="52" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="412" y="203" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">Meal</text>
    <text x="412" y="222" fill="#9aa4b2" font-size="9.5" text-anchor="middle">Nov 15, 12:05</text>
    <line x1="468" y1="80" x2="500" y2="122" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3a)"/>
    <line x1="468" y1="144" x2="500" y2="144" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3a)"/>
    <line x1="468" y1="208" x2="500" y2="166" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3a)"/>
    <rect x="504" y="92" width="104" height="104" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.8"/>
    <text x="556" y="114" fill="#e6e6e6" font-size="11" text-anchor="middle" font-weight="bold">Venue</text>
    <text x="556" y="136" fill="#d6a45c" font-size="9" text-anchor="middle">name: McDonald's</text>
    <text x="556" y="156" fill="#9aa4b2" font-size="9.5" text-anchor="middle">position</text>
    <text x="556" y="176" fill="#9aa4b2" font-size="9.5" text-anchor="middle">address</text>
    <text x="482" y="272" fill="#9aa4b2" font-size="9.5" text-anchor="middle">Fix once, every meal follows. Position fixable later</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">Two ways to meet the same requirement. The left is cheap: one more field and it's done. The right is expensive: one more concept, and with it a table, a migration and a backup format</figcaption>
</figure>

[The spec](https://github.com/Aidan79225/SportRecorder/blob/e304515e65aade244641dc27b96e859ff9e03715/docs/superpowers/specs/2026-10-05-venue-design.md) is honest about this fork: the cheaper option delivers the picker and the name on the map, and **it was the one that** *was recommended*. I'm the one who chose the right-hand side. The spec records three reasons: a rename propagates to every past record; a venue owns a position, which can be corrected later; and the coordinates parsed out of a Google Maps link would need somewhere to go. It records the cost too, paid in full up front: a new table, a migration, a DAO, more repository surface, and the backup shape.

My own reason was much shorter: a venue actually is an entity — it has a lot of information that comes along with it.

The decision looks like a choice about table design. It isn't. It answers "which concepts are in the problem", and that activity has a name: the **domain model**.

## An attribute, or another concept

Craig Larman's definition in *Applying UML and Patterns* (third edition, chapter 9) is that a domain model is *a visual representation of conceptual classes or real-situation objects in a domain*. A conceptual class is an idea, a thing, an object; it belongs to **the problem's side**, and it isn't code yet.

"Is this an attribute, or another concept?" is where domain modelling gets stuck most often. Larman's test is one sentence:

> If we do not think of some conceptual class X as a number or text in the real world, X is probably a conceptual class, not an attribute.

His example happens to be a store — nobody thinks of a store as a piece of text; it's an organization, and something that occupies space.

"It has a lot of information that comes along with it" is the same test said another way: a piece of text doesn't have its own position or its own address, and it doesn't move. Run that test over the other things on a meal:

| On the meal | In the real world it is | Ruling |
|---|---|---|
| Time | A point in time | Attribute |
| Note | A piece of text | Attribute |
| Meal duration | A number | Attribute |
| Venue | A place with a name and a position, which can move | **Another concept** |

There's one more practical way to ask it, and the rest of this post keeps coming back to it: **whose change does this piece of information follow?** When a venue's position is corrected, what should change isn't any particular meal, it's that venue — so the position is the venue's, not the meal's.

## Three pictures that look almost alike

The easiest way to misread a domain model is that it looks nearly identical to two other pictures: a few boxes, a few lines. Here is the same small piece — a meal and a venue — drawn all three ways:

<figure style="margin:1.5rem 0;text-align:center;">
  <svg viewBox="0 0 640 336" role="img" aria-label="Three pictures of the same small piece, a meal and a venue, in three columns from left to right. The first column is the domain model, which answers what concepts are in the problem: a box for the meal, noting where you were, above a box for the venue, noting where the food came from, joined by an arrow labelled food came from. There are no types and no ids. The second column is the data model, which answers how it is stored: the table eat_time with the columns id, time, lat, lng, note and venue_id, above the table venue with the columns id, name, lat, lng and address, joined by an arrow labelled foreign key. The third column is the software classes, which answers what the code looks like: EatRecord with a location of type nullable GeoPoint and a venue of type nullable Venue, above Venue with a name and a position, joined by an arrow labelled object reference. The bottom row shows what the sentence this meal's food came from this venue becomes on each picture: a named association in the domain model, an integer in the data model, and an object reference in the software classes." style="width:100%;max-width:640px;height:auto;margin:0 auto;">
    <defs><marker id="ooad3b" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#9aa4b2"/></marker></defs>
    <text x="114" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">Domain model</text>
    <text x="114" y="40" fill="#9aa4b2" font-size="9.5" text-anchor="middle">What's in the problem?</text>
    <rect x="16" y="52" width="196" height="212" rx="10" fill="#1f2330" stroke="#4f6df5" stroke-width="1.6"/>
    <rect x="40" y="68" width="148" height="60" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="114" y="92" fill="#e6e6e6" font-size="11" text-anchor="middle" font-weight="bold">Meal</text>
    <text x="114" y="112" fill="#9aa4b2" font-size="9.5" text-anchor="middle">where you were</text>
    <line x1="114" y1="128" x2="114" y2="184" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3b)"/>
    <text x="122" y="160" fill="#d6a45c" font-size="10">food came from</text>
    <rect x="40" y="188" width="148" height="60" rx="7" fill="#26324a" stroke="#4f6df5" stroke-width="1.3"/>
    <text x="114" y="212" fill="#e6e6e6" font-size="11" text-anchor="middle" font-weight="bold">Venue</text>
    <text x="114" y="232" fill="#9aa4b2" font-size="9.5" text-anchor="middle">where the venue is</text>
    <text x="320" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">Data model</text>
    <text x="320" y="40" fill="#9aa4b2" font-size="9.5" text-anchor="middle">How is it stored?</text>
    <rect x="222" y="52" width="196" height="212" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="246" y="68" width="148" height="76" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="320" y="87" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">eat_time</text>
    <text x="320" y="105" fill="#9aa4b2" font-size="9.5" text-anchor="middle">id, time, lat, lng, note</text>
    <text x="320" y="124" fill="#d6a45c" font-size="10" text-anchor="middle">venue_id</text>
    <line x1="320" y1="144" x2="320" y2="184" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3b)"/>
    <text x="328" y="168" fill="#9aa4b2" font-size="9.5">foreign key</text>
    <rect x="246" y="188" width="148" height="60" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="320" y="210" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">venue</text>
    <text x="320" y="230" fill="#9aa4b2" font-size="9.5" text-anchor="middle">id, name, lat, lng, address</text>
    <text x="526" y="22" fill="#e6e6e6" font-size="12.5" text-anchor="middle" font-weight="bold">Software classes</text>
    <text x="526" y="40" fill="#9aa4b2" font-size="9.5" text-anchor="middle">What does the code look like?</text>
    <rect x="428" y="52" width="196" height="212" rx="10" fill="#1f2330" stroke="#3a4154" stroke-width="1.4"/>
    <rect x="452" y="68" width="148" height="76" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="526" y="87" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">EatRecord</text>
    <text x="526" y="105" fill="#9aa4b2" font-size="9.5" text-anchor="middle">location: GeoPoint?</text>
    <text x="526" y="124" fill="#d6a45c" font-size="10" text-anchor="middle">venue: Venue?</text>
    <line x1="526" y1="144" x2="526" y2="184" stroke="#9aa4b2" stroke-width="1.3" marker-end="url(#ooad3b)"/>
    <text x="534" y="168" fill="#9aa4b2" font-size="9.5">object reference</text>
    <rect x="452" y="188" width="148" height="60" rx="7" fill="#262b3a" stroke="#3a4154" stroke-width="1.3"/>
    <text x="526" y="210" fill="#e6e6e6" font-size="10.5" text-anchor="middle" font-weight="bold">Venue</text>
    <text x="526" y="230" fill="#9aa4b2" font-size="9.5" text-anchor="middle">name, position: GeoPoint?</text>
    <text x="320" y="288" fill="#e6e6e6" font-size="10.5" text-anchor="middle">"This meal's food came from this venue" becomes:</text>
    <text x="114" y="312" fill="#d6a45c" font-size="10.5" text-anchor="middle" font-weight="bold">a named association</text>
    <text x="320" y="312" fill="#d6a45c" font-size="10.5" text-anchor="middle" font-weight="bold">an integer</text>
    <text x="526" y="312" fill="#d6a45c" font-size="10.5" text-anchor="middle" font-weight="bold">an object reference</text>
  </svg>
  <figcaption style="font-size:.85rem;color:#9aa4b2;margin-top:.4rem;">All three are two boxes and a line, and they answer different questions. The one on the left has no types, no ids and no methods — what it draws isn't software yet</figcaption>
</figure>

| | The question it answers | What doesn't belong on it |
|---|---|---|
| **Domain model** | Which concepts are in the problem, and how they relate | Types, ids, methods, tables, screens |
| **Data model** | How these things are stored and queried | Behaviour |
| **Software classes** | What the types in the code look like, and who can reach whom | — |

Larman is firm about the first one: a domain model shows real-situation concepts, *not of software objects*; software artifacts such as a window or a database don't belong on it, and neither do responsibilities or methods. He's just as direct about the second — *A domain model is not a data model*: a data model by definition shows data to be stored, so "the requirements don't say we need to remember anything about it" may be a reason to leave a table out of a data model, but it's no reason to leave a concept out of a domain model.

In SportRecorder these three are three real sets of code, with something in between doing the translating. [The translation](https://github.com/Aidan79225/SportRecorder/blob/e304515e65aade244641dc27b96e859ff9e03715/shared/src/commonMain/kotlin/com/crazystudio/sportrecorder/data/mapper/EatRecordMappers.kt) is short:

```kotlin
// EatRecordMappers.kt
fun EatRecord.toEntity(id: Int = this.id): EatTime = EatTime(
    id = id,
    time = time,
    lat = location?.lat,
    lng = location?.lng,
    note = note,
    venueId = venue?.id,
    durationMinutes = durationMinutes,
    tasteRating = tasteRating,
)
```

The software class's way of saying it — a location, a venue — is on the right of each `=`; the table's way — two numbers, an integer — is on the left. And there's a fourth shape: the backup file. Room hands out fresh ids on a restore, so a meal in a backup doesn't carry a `venue_id`; it carries the venue's name and a key that only means something inside that one backup. **One association, three ways of storing it; the only thing that hasn't changed is the sentence on the left-hand picture.**

The 2021 version had no translation step, because there was only one class:

```kotlin
// FoodRecord.kt, August 2021 (commit 41611d0, excerpt)
@Entity(tableName = FoodRecord.tableName)
data class FoodRecord(
    @PrimaryKey(autoGenerate = true) @ColumnInfo(name = "id") val id: Int = 0,
    @ColumnInfo(name = "eat_time_id") val eatTimeId: Int,
    @ColumnInfo(name = "name") val name: String,
    @ColumnInfo(name = "carbohydrate") val carbohydrate: Float,
    @ColumnInfo(name = "protein") val protein: Float,
    @ColumnInfo(name = "fat") val fat: Float,
) {
    fun getCalories(): Float {
        return carbohydrate * 4.0f + protein * 4.0f + fat * 9.0f
    }
}
```

A row in a table, the "food" in the domain, and the thing the screen displayed were one and the same class — three pictures stacked into one. At the time that was entirely enough. The bill for stacking them arrived later: the June 2026 spec that brought in layering opens by listing the state of things, and what it lists is Room's `@Entity` leaking straight into screen state, so a change to a table moved the screen with it. `EatRecord` only appeared the next day (`773ddb1`), separate from the table's `EatTime`.

## A model is something you arrive at by changing it

Lay out which concepts this app has had over five years:

| When | What changed in the model | Evidence |
|---|---|---|
| 2021-03 | A **meal** is a point in time | `EatTime(id, time)` |
| 2021-08 | **Food** arrives: a name and three macronutrients, and it computes calories | `41611d0` |
| 2026-06-10 | The food concept is **removed**; a meal gains photos and a location | `c039c71` |
| 2026-10-05 | The **venue** goes from a bit of text in the note to a concept; venue names must be unique | `751961d`, `3f79efc` |
| 2026-10-18 | Two venues may share a name; a venue gains an address | `f8297d2` |
| 2026-11-07 | A meal has a duration | `ac68cf3` |

Things added, removed and changed. The two October rows are the ones to look at, because they're only thirteen days apart.

In its first version, the venue table said `name TEXT NOT NULL UNIQUE`. That line looks like a data-model detail. It's really a sentence in the domain model: **a venue's name is the venue** — same name, same place. It's a claim about the real world.

Then real-world data came in. [The spec written thirteen days later](https://github.com/Aidan79225/SportRecorder/blob/e304515e65aade244641dc27b96e859ff9e03715/docs/superpowers/specs/2026-10-18-venue-branches-design.md) opens with it: *Chain stores share a name but are different stores* — two McDonald's are two places. The sentence was wrong. The bill for changing it:

- **The table**: the unique index on the name dropped, an address column added, one migration (`f8297d2`, 13 files).
- **The matching rules**: everywhere that used to find "the venue called X" now has to say which one — the three-way "is it another branch?" dialog from [[ooad-use-case|the previous post]] comes from here.
- **The backup format**: the first spec spent a whole section arguing that the backup's schema version did **not** need to change. Thirteen days later it changed anyway (`8ad3b80`), because the backup had been re-attaching meals to venues by name, and a name could no longer tell two venues apart.

Three places changed, and in none of them was the code wrong. What was wrong was one sentence in the model, and the table, the rules and the file format had all grown out of that sentence. **The domain model sits furthest upstream, so when it's wrong, everything downstream pays together.**

Larman says to make a domain model the way a mapmaker works: use the names already in use in the territory, leave out what's irrelevant, and *do not add things that are not there*. "Venue names never repeat" was a thing that wasn't there.

## Three things I thought I knew

| I thought a domain model was | Actually |
|---|---|
| The table design (an ER diagram) | A data model answers "how is it stored". Create the tables first and let the ORM grow classes out of them, and what you've done is a data model — nobody has answered "what's in the problem" yet. Normalization, relational versus document, is [[ddia-data-models|a different subject]] |
| Circle the nouns in the requirements, one class per noun | Larman lists finding nouns as one of the methods and warns right after it: *a mechanical noun-to-class mapping isn't possible*. "Location" is one noun and two things (see below); "food" was a noun, had a class, and was later removed entirely |
| The design-phase class diagram: draw it first, then code to it | It's a product of analysis, and there are no methods on it. Nor is it drawn once and settled — the table above has six rows, and every one is something that was only learned later |

The reverse of the second row holds too: not every concept becomes a class, and not every class is a concept. `EatRecordMappers` and `VenueDao` don't exist in the problem at all; they were made up to join the three pictures together.

## What is it called: one concept, three strata

Of the three questions from [[ooad-intro|the first post]], this one again exercises **what is it called**. What Larman wants from a domain model is a *low representational gap*: name the software classes after the domain model, so that someone reading the code doesn't have to translate as they go.

`Venue` manages it — the spec's title is "店家 · Venue", the app calls it a venue, the code calls it `Venue`, the table is `venue`. The meal is not so tidy. One concept has three names on `master`:

| Name | From | Where it is now |
|---|---|---|
| `EatTime` | 2021 | The `eat_time` table, the Room entity, `EatTimeEditorViewModel` (6 file names carry it) |
| `EatRecord` | 2026-06 | The domain class, the repository, the use cases (8) |
| `Meal` | 2026-10 onwards | `QuickRecordMealUseCase`, `MealDuration`, the backup file's `BackupMeal` (2 file names, plus the backup) |

Three names, three strata. `EatTime` was **right** in 2021: a meal really was nothing more than a point in time. Then it grew a location, photos, a venue and a duration, and the name didn't keep up; meanwhile the word the user sees has always been "meal", so everything added recently is naturally called `Meal`.

Which stratum is hardest to rename depends on where its name has been written. Renaming a class is one refactoring; the change from `CreateEatTime*` to `EatTimeEditor*` (`c14a301`) touched 5 files. A table's name is written into every database already sitting on somebody's phone, and a backup field's name into every backup already sitting in somebody's cloud storage. So if you're going to close the representational gap, close it in the domain layer first — it's the cheapest, and it's the layer people reading the code see most.

The outermost name is no different: the app is called SportRecorder and there is no sport in it. The [PR](https://github.com/Aidan79225/SportRecorder/pull/87) that changes the name users see is still open, and its description makes a point of listing what it leaves alone: the `applicationId`, the package, the storage file names — for exactly the reason in the paragraph above.

## Who Owns This?

**The thing to rule on**: once a venue is chosen, what happens to the coordinates the meal already had? They look like the same thing — both are a latitude and a longitude, and both say "where this meal was".

| Candidate | What it does | Consequence |
|---|---|---|
| The meal (one copy only) | Choosing a venue overwrites the meal's coordinates with the venue's | For takeaway eaten at home, the fact "I was at home" is gone, and it can't be put back afterwards |
| The venue (one copy only) | All coordinates belong to venues; a meal no longer keeps its own | Meals with no venue — the ones cooked at home — vanish from the map |
| **Each has its own** | The meal records where you were; the venue records where the food came from | Two sets of coordinates and two names, and somebody has to keep them from being merged |

The first row isn't hypothetical. It was an earlier draft of that same spec.

**The ruling: the third row.** The heading of that section of the spec is the ruling: *Two different facts, not two copies of one*. Takeaway eaten at home is "at home + that restaurant"; both are true and neither overwrites the other. They don't even share when they can be fixed: where you were can only be captured in the moment, and it's gone if it wasn't; where the venue is can be corrected at any time, and correcting it puts every past record right at once.

**The evidence**: `EatRecord.location` and `Venue.position` are two fields with two names; the second paragraph of [the comment on `Venue`](https://github.com/Aidan79225/SportRecorder/blob/e304515e65aade244641dc27b96e859ff9e03715/shared/src/commonMain/kotlin/com/crazystudio/sportrecorder/domain/model/Venue.kt) says it outright — *A venue is NOT where the user was*; and the map's rule is "a venue with a position gets the venue's marker; everything else gets the meal's own point", so no record disappears from the map.

Looked at from the tables, this one is easy to get wrong: two pairs of `lat`/`lng`, the same types, often even the same values — it looks like duplication that ought to be normalized away. **Whether it's duplication can't be read off the tables; you have to go back to the domain model and ask: are they the same fact?** The test is still that one sentence — whose change does it follow. When the person walks away, the meal's location doesn't change; when the venue moves, the venue's position has to.

There's a backend version of the same question that I still regret. [[rezero-fulfillment|The live-commerce system]] hung shipping information on the order, but goods get split and shipped early, and they also get packed into one box across several orders — the thing shipping information follows is the order item, not the order. The first move in that post's rebuild is to devolve the unit of fulfilment to the order item. Information hung on the wrong concept needs special-case logic for every exception.

## When Not to Use It

1. **When it really is just a piece of text.** That recommended string field wasn't bad advice. The note is still a string today, and the meal duration is a number — nothing comes along with them, they don't get renamed, and nobody wants to go back and count by them. Promote every field to a concept and you pay the price in item 3 below and get nothing for it.
2. **When there are one or two concepts, and they're all in one person's head.** The 2021 `EatTime(id, time)` had nothing to model: the table was the model, and that wasn't wrong. The signals came later — one word starting to mean two things, or one thing acquiring two names.
3. **Keeping the three pictures apart costs money.** One attribute, "a meal has a duration", and the commit that added it (`ac68cf3`) touched 12 files: the domain class, the table's entity, the mapper, the migration, the schema, the backup, and the tests. In a system where the three pictures are stacked into one, that's a change in one place — and while the system is small enough, stacked is the right way to have it.
4. **Don't try to draw it all at once.** Draw the concepts this round's use cases need. The table of how the model evolved is the reason — however hard you'd thought on October 5, you couldn't have drawn what was only learned on October 18.

## Reflections

### The cheap one was the one recommended

Looking back at that spec, the interesting part isn't which option I chose. It's that the spec wrote down that the other one was recommended.

The cheap option was right as far as it could see: the requirement said "record where I ate, without retyping it", and a string field plus a picker does that. What it couldn't see was the half the requirement didn't say — that a venue has a lot of information that comes along with it. That sentence isn't in any document. It's a judgment about the real world.

How to write the class, how to write the migration — all of that can be handed off now. "Which concepts are in the problem" can't, because the answer isn't in the repo. And when that one is answered wrong, every later step, however neatly done, is built on the wrong sentence — those thirteen days of "a venue's name is the venue" are a small demonstration.

### The one I regret most was hung on the wrong concept

In the live-commerce system, the part I think was designed worse isn't any stretch of code; it's that shipping information wasn't kept per line item. Goods could in fact ship split — whatever arrived first went out first; and a customer might have checked out a great many orders, with some of their items packed together and sent as one box. So shipping information should have followed the order item.

This kind of mistake has a signature: you can't see it at the time. An order ships when it's fully allocated, one order to a box — on that premise, hanging shipping information on the order makes the code short and correct. It only starts to cost once the premise loosens, and by then the tables, the API and the habits of the operations team have all grown into that shape.

### One more layer of exactly the same thing

Put `EatRecord` next to `EatTime` and the fields are nearly identical. I once blocked a PR in review that looked a lot like this, on the grounds that one more layer of exactly the same thing was pointless ([[btl-7|the story is here]]); I probably wouldn't block that PR today. How that sum gets redone is left for the post later in this series on when not to use object orientation.

Back to the spine of this series — good object design gives the next change one obvious place to go. What a domain model supplies is the list of those places: with a venue concept, "the venue's address" has somewhere to go; without one, it can only squeeze into the meal, or into the note.

One verdict to close on: **the tables answer how it's stored and the classes answer how it's written; what is actually in the problem has to be answered first — and that answer will change.**
