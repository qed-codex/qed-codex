---
{
  "module": "OAI/Yamabe/Surgery/BlockLabels.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockLabels.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockLabels.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Pants block labels

Block `false`: `P012 × P345`.
Block `true`: `P9ℓk × P867` (factors swapped vs manuscript).

Seams are polarized, first-factor cuff to second-factor cuff.
Thus every corner circuit word in the manuscript goes forwards.
This reverses manuscript face-pair crossings `49 5k 8ℓ`.

Source first-factor cuff `e`, second-factor cuff `j`.
Target first-factor cuff `e.perm j`, second-factor cuff `e.dst`.
Let σ=`e.sign`, D=`e.twist j`, δ=`e.shift j`.
In coordinates (momentum p, angle a) in first factor and
(momentum q, angle b) in second, period 1, the seam identification is

  p' = q − Dp, a' = σ b,
  q' = −p,     b' = −σ(a + D b) + δ.

The +1/2 translation is at k→5, across cuff 7. In the developed
coordinates p,q at sector (2,5), the positive (CCW) half-turn first
crosses 2→7, then k→5, and `τ` closes it by a *negative* half-turn
in the cuff-5 angle.


### `Seam`

 A block and a cuff index; as seam, always based at the first factor. 

### `Sector`

 One of the 18 corners in the two blocks before gluings. 

### `six`

 Table in source cuff labels order: 0,1,2; 9,ℓ,k. 

### `dst`

 From the first-factor cuff to the matched second-factor cuff. 

### `perm`

 Matching of the transverse pants cuffs. 
