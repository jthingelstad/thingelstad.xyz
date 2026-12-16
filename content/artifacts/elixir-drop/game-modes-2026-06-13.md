## 4. Game Modes

A small set of games share one engine. v1 ships **three**: a gentle practice
mode, the flagship speed mode, and a relative-intuition mode. Two more are
specced as v1.5 stretch.

### 4.1 Practice (untimed — build first as the loop)
A card appears; player picks its cost. No clock, no pressure. Used to learn the
loop, onboard beginners, and grind the SRS weak-card list.

- **Input:** 4-button multiple choice **or** the 1–10 pip keypad (config).
- **Distractors are adjacent costs**, never random. A 4-cost offers {3,4,5,6}
  shuffled. 1-cost shifts up (1/2/3/4); high cards shift down. Forces real
  discrimination and mirrors the in-game ±1-elixir decision space.
- Immediate right/wrong with the elixir-drop animation; Elixir reacts.
- Logs per-card accuracy for weighted sampling (§5).
- **Build this first** — prove the core interaction is fun before timing it.

### 4.2 Surge (the flagship — speed / time attack)
Card shown → global timer running → answer as fast as possible. Produces **one
honest, shareable number.** This is the share + recruit engine.

- **Input: the 1–10 pip keypad, not multiple choice.** At speed, MC gets mashed
  and rewards luck. Tapping the real number tests genuine recall — the point.
- **Format:** a Sprint of **15 cards** (tunable constant `SURGE_SPRINT_LEN`).
  Weighted sampling still biases the 15 toward the player's weak cards. **Preload
  all 15 images before the clock starts.**
- **Flow:**
  - Card appears, timer running (`performance.now()`).
  - **Correct** → elixir-drop animation, instant next card.
  - **Wrong** → red flash, **+2.0s penalty** (`SURGE_PENALTY_MS`), and the card
    **stays** until answered correctly. Penalty compounds naturally on repeated
    misses — self-correcting, anti-mash, no separate "reveal" state.
- **Score = total elapsed (real time + penalties). Lower is better (golf).**
  Headline: `15 cards · 28.6s`.
- **Records:** store `surgeBest` (lowest time). A new PB → Elixir `record` line →
  recruit moment → Tinylytics `record.new`.
- **Summary uses per-card split times:** the insight layer can say
  *"you bleed time on 5–6 cost cards"* — more actionable than accuracy alone.
- **Share line:** *"Surge: 15 cards in 28.6s — drop.poapkings.com."*
- **Reduced motion:** keep the timer; drop the flashy FX (gate like the site does).

**Blitz variant (cheap, optional):** same engine, a 60s count-up — "how many
correct can you clear?" Gives a higher-is-better number too. One flag
(`SURGE_MODE = 'sprint' | 'blitz'`); ship Sprint first.

### 4.3 Higher / Lower
Two cards side by side; pick which costs **more**, or "Equal." Trains relative
intuition — the skill that actually wins elixir trades. Cheap, high pedagogical value.

### 4.4 v1.5 stretch (spec now, build later)
- **Survival** — endless timed Quick answers; one wrong ends the run. A
  sudden-death cousin of Surge for the streak-chasers.
- **Deck Budget** — given a target average elixir (e.g. "build a 3.2 deck"), pick
  8 cards; scored on closeness. Teaches deck construction directly.
- **Focus** — drill a subset: spells only, buildings only, or a weak cost band.

---
