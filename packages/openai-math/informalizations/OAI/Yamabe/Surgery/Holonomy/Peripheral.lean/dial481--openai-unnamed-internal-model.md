---
{
  "module": "OAI/Yamabe/Surgery/Holonomy/Peripheral.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/Peripheral.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/Peripheral.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Peripheral relations from the exterior path presentation

The new slopes, read by a flat system extending across the new tubes,
give the peripheral word relations in the exterior path presentation.

* `Join.arc_relation`: arc relation, walking along meridian and longitude.
* `Quarter.corner_relation`: corner relation, walking around three times
  (per turn we cross the two sectors).



## Meridional and longitudinal comparison for the arc surgery

This is the bookkeeping part of the arc-word calculation, assuming the
frames on four coordinate segments. The geometric input from the exterior
path presentation and collars is plugged in later.

Compare a frame `K` horizontal on a lift of the new tube with each segment
frame on its segment; their ratio is constant. At a junction where segment
frame H equals g * H' the ratio changes by multiplying by g on the right.

With coordinates `(p,t),(u,0)` and diamond radius d, use:

* upper meridional slice u=d−|p|, through t=1/4,
* lower slice u=−(d−|p|),
* longitude B segment at u=d,p=0 (t from 1/4 to 3/4),
* longitude A segment (t to 1+1/4).

In the lift of the new tube, use t−wind on top and t on bottom.
Thus to close the lift after walking around the diamond positively
(top p increasing), insert one positive longitude.


### `relation`

 Horizontal walk around the lifted polygon forces the word. 


## The arc relation from the exterior path presentation

The horizontal walk uses four frames as in `ArcWalk`:

* `north` along the top of the meridian diamond at the join;
* `south` along the bottom;
* `longA`, `longB` along Ear 0 in each of the two blocks.

The latter two use the path presentation's front+cuff or cuff+front frames; near the
joins the comparison to the double-cuff frames (with the correct real
angle lifts on front) reads off the transition. Between north and south
we compare across the slit, on one side using near 1/2 and on the other
near −1/2.

`arc_relation` deduces the arc word from flatness over the twisted tube.


### `hor`

 Replot a path presentation frame over a path of old tube coordinates, supplying
the exterior membership from puncturedness. 

 ### Crossing the slit 

 ### Crossing at the joins 


## The exceptional-corner relation from the path presentation

The meridian of the new cap spells the corner word.

Use angle `t/3` along this meridian; after twist and coordinate change
its lifts are
`(normal angle = t/2, c angle = 4t/3, f angle = −t/2)`.
For `t = k + x` we use the half-deck to replace `t` by `x` in those
normal and f angles. Now `x` from 0 to 1 goes through just two sectors
and then turns the corner back into the first sector with matching
lifted angles (`k` updated by one).

Ratio comparison as in the arc calculation gives the word.
The assumption on the twisted tube is exactly as there: the
flat system pulls back as a flat system across the axis.


### `disk`

 The twisted tube at angle coordinates zero. 
