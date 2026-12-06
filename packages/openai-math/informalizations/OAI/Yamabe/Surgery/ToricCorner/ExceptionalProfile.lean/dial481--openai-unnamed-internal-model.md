---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/ExceptionalProfile.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ExceptionalProfile.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ExceptionalProfile.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A universal pin-lattice profile

One invariant transverse function used for all toric geometry pins. A neck
of width `s` in collar momentum `x` has metric `U s x` in the `dx²` direction.
Any such profile gives torsion-free **weighted** pins via the Hamiltonian
partner `V s x`. We use a pinned function *exactly* cuspidal beyond `|x|≥s`.
Its momentum primitive is also used for fan potentials.


### `j`

 Universal radial profile, used as the radial coefficient of a pinned metric.
It has a flat core for cap geometry. 

### `v`

 Hamiltonian partner, satisfies v' = z j. 

### `pinchedProfile_static_tail`

 Logarithmic variation of the rescaled pin disappears on the cusp. 
