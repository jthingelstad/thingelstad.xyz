## Wood (1.13.5; the scenes' colours 1.13.7; the stake, the lines and the names 1.13.8)

The pieces as 3D models (core/wood.lua; Jamie, 2026-12-04: "the models themselves should be
in the engine"). No session is needed and a job in flight does not refuse them.

- `kubbCall("wood.piece", { kind, set, look, team })` -> `{ kind, size, mesh, paint }`.
  `kind` is `kubb`, `king`, `baton` or `stake` (since 1.13.8). `size` is the piece as the
  engine plays it with the tune in force: `{ w, h, bevel }` for a block, `{ length, r, rim }`
  for a baton or a stake. A stake is the part above the ground: core/pitch's radius, the
  world's `stakeHeight` tall, its rims eased `wood.stakeRim` (2 mm); stand it with its middle
  at half its length. Its paint is the scene's stake tones (`look` names the scene).
- `mesh`: one piece of wood in the engine's local frame (z the long axis, centred), as flat
  arrays: `positions` and `normals` (x, y, z each), `uvs` (u, v), `indices` (0-based, three
  per triangle, counter-clockwise from outside) and `parts` (per triangle: 0 the sides, 1
  the top end, 2 the foot). A block is the octagonal prism of the engine's chamfer with its
  two ends' edges eased 1.5 mm (drawn only); a baton is turned, its flat ends' rims rounded
  by the engine's `batonRim`. The king's top is carved into its crown (since 1.13.6): two V
  grooves sawn across it each way, `wood.crownCut` (0.073 since 1.13.8, 0.11 before) of its height deep, so it has
  points at its corners, the middle of each side and the centre; its sides' top edges rise
  and fall to match (drawn only: the engine plays it as its flat-topped box, which the
  points reach). On a block's sides u runs once round it (the faces and
  chamfers at their true widths) and v from the foot (0) to the top (1); on each end u, v
  are x, y across it. On a baton u runs round it and v from one end to the other.
- `paint`: `{ light, roughness, sides, top, foot }` (a baton's has `sides` only). `light` is
  `lit` (shade it with the scene) or `unlit` (its colours as they are: Camping, Black &
  White, Techno). Each part is `{ base, rects }`, each rect `[u0, u1, v0, v1, rgb]` painted in
  order over the base; colours are 0xrrggbb integers. What it paints: a set's bands (the
  head band over the top), the king's carved crown in the crown's colour (its sides from the
  notches' bottom up, and its carved top), Techno's and Black & White's line down each chamfer, the baton's rings.
- `kubbCall("wood.sets")` -> `{ sets, order, names }`: each painted set's `bands` (`[from,
  to, rgb]`, of the height from the foot), `head`, and the `detail` and `emblem` a flat
  client draws; `order` every set id, classic (plain wood) first, and `names` each one's
  name to show (since 1.13.8).
- `kubbCall("wood.field", { advantageY, kidY })` -> core/field's `describe` (1.13.8): the
  pitch's painted lines as `lines` (`[x0, y0, x1, y1]`, each along an axis, `lineWidth` m
  wide: the sidelines, the baselines, the centre line's dashes, then the advantage line's
  and a Kid match's when given), the `stakes` (`{ x, y }`), and `halfWidth`, `length`,
  `center`, `stakeRadius` and `stakeHeight`, in world metres (y from Team A's baseline).
- `kubbCall("wood.palette", { scene })` -> `{ scene, palette }` (1.13.7, core/palette.lua):
  what the scene paints, the web's values. An id the catalogue does not have answers Park's
  (`scene` says which). With no scene, `{ scenes }`, every scene's. A palette is
  `{ ground, wood, stake, ink, kingMark }` (Black & White adds `batonShade`): `ground`'s
  `pitch`, `rough`, `speck`, `sky`, `haze`, `line` and a scene's own (`stripe`, `edge`,
  `rim`, `glow`, `floor`, `grid`, `sheen`, with `gridEvery` in m, `gridAlpha`, `reflect`,
  and the flags `noSpeck` and `mono`); `wood` and `stake` are a flat renderer's tones (`top`,
  `light`, `shade`, `end`, `endShade`, `grain`, `grainShade`, `ring`, `bevel`, and `halo` for
  a glowing piece). Every colour is an 0xrrggbb integer; a key ending in `Alpha` is that
  colour's opacity, present only where it is not opaque. The 3D pieces' own paint stays
  `wood.piece`'s.

