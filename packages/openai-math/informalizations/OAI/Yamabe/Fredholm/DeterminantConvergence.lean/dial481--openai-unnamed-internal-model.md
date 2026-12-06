---
{
  "module": "OAI/Yamabe/Fredholm/DeterminantConvergence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/DeterminantConvergence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/DeterminantConvergence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Orientation convergence

For real Fredholm maps from E to F, define convergence of orientations
by adding columns at the limiting operator. This also defines parallel
transport along paths in the space of Fredholm operators.

Definitions. The interface (proofs of invariance under all choices,
continuity of operations, etc.) assumes Banach spaces.


### `frameOrientation`

 Read in a chart: columns stabilize to surjective operator; rows identify kernel
with a fixed space. 

### `determinantBundle`

 The sign local system on Fredholm operators. 

### `DeterminantLimit`

 Convergence of determinant orientations. Requires
limiting and eventually all operators Fredholm; convergence of operators
is in norm. 

### `pathTransport`

 Orientation transport along a path. 

### `segmentTransport`

 Orientation transport along a straight segment. 
