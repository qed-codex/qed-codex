---
{
  "module": "OAI/Yamabe/Surgery/FillingMarking.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/FillingMarking.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/FillingMarking.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The two attaching maps for X(3,4,0)

`DoubleFilling` identifies the exterior of the two core tori with that in
`blockManifold`. The attaching formulas hold throughout the overlap of the
old and new tubes. They preserve the normal radius. Angles are in turns.

* On the arc torus, the meridian μ crosses the upper half of the normal
  disk from negative to positive first coordinate. The longitude λ increases
  the long angle by one at fixed short angle. In `attach_arc` the shift of
  the long angle winds once around the meridian, giving slope μ + λ.
* At the exceptional corner, `exceptionalChart.raw` identifies
  `(z,c,f)` with `(-z,c,f+1/2)`. Write τ for a half-turn in z and minus
  a half-turn in f. The old meridian has slope 2τ + f. With the new torus
  angles fixed, `attach_corner` sends one turn of the new meridian to
  3/2 turns in z, 4 turns in c and −3/2 turns in f, giving slope 3τ + 4c.

`doubleFilling_of_surgery` verifies both formulas for the filling used
in `OAI.Yamabe.ExoticSphere`.


### `DoubleFilling`

 Description as both torus fillings with the prescribed slopes.
The marking only needs to be diffeomorphic off the core tori. 

### `DoubleFilling.old_arc`

 The original tubes: arc and corner. 

### `DoubleFilling.mark`

 Identification with $M_0$, used even to match points on core tori. 

### `DoubleFilling.arc`

 New arc tube. 

### `DoubleFilling.corner`

 New corner tube. 

### `doubleFilling_of_surgery`

 Both filling identifications on the witness. 
