---
{
  "module": "OAI/Yamabe/Cohomology/CochainComplex.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CochainComplex.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CochainComplex.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Rational cochain complexes.

`p n` are pairwise orthogonal projectors. Their images form a cochain
complex in the usual sense. They need not jointly span, nor jointly
separate points. We care chiefly about the homogeneous parts; packaging
all degrees in a single type lets us do linear algebra unencumbered
by indices.

`cl` and `r`: projection onto total cohomology and representative,
as linear maps. `cl` is arbitrarily extended from cocycles to all cochains.


### `H`

 Total cohomology. 

### `HasDegree`

 Homogeneous cochain. 

### `ClassHasDegree`

 Homogeneous cohomology class. 

### `Vanishes`

 Vanishing of cohomology in degree `n`. 

### `BoundedBelow`

 Cohomology bounded below. 

### `Hom`

 Degree-preserving cochain map. 

### `QuasiIso`

 Isomorphism on cohomology in every degree. 
