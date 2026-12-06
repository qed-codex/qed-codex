---
{
  "module": "OAI/Yamabe/Degree/GaugeDegree.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/GaugeDegree.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/GaugeDegree.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Fredholm degree on free affine gauge quotients

`degree a b f K o` is the oriented Fredholm degree of a compact isolated solution set in a
free quotient. Here `a`, `b` are the affine domain and linear target actions,
`f` is the equivariant equation, `K` is an invariant relatively open subset
of its zeros which is compact mod G, and `o` is a choice of orientation,
required continuous and equivariant near K. Degree is defined and invariant
under `OrientedEquation`. At surjective (transverse) isolated solution sets the degree reduces to
counting signed orbits.

`absoluteDegree` is the absolute degree for everywhere orientable problems.


### `RegularZero`

 Transverse at every member. 

### `IsolatedFamilyAt`

 Compact-continuity of isolated solution sets at a parameter. For a family, require this
at every parameter (or throughout a neighborhood). 

### `OrientedFamilyAt`

 CompactDerivative properties at a parameter. For a family, require at every parameter. 

### `weight`

 Signed weight at an orbit representative. For transverse isolated solution sets. 

### `signedCount`

 Signed count, meant for transverse isolated solution sets. 

### `SmoothPath`

 Conditions for smooth path of problems, restricting to the unit interval. 

### `degree`

 Degree, characterized by invariance under links and value on transverse
isolated solution sets. Equivalently a transverse signed count after sufficiently small
smooth equivariant perturbation. 

### `FredholmEquation`

 Conditions beyond a germ. Does not require orientability. 

### `absoluteDegree`

 Absolute degree, meant for global orientable problems. 
