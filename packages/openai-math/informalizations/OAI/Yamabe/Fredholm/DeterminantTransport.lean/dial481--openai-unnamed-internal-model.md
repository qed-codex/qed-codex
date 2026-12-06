---
{
  "module": "OAI/Yamabe/Fredholm/DeterminantTransport.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/DeterminantTransport.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/DeterminantTransport.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Transport by quasi-isomorphisms

No Fredholm assumptions needed here. Some properties (`kernelOrientation_map`, `map_plus`) valid even
without assuming a quasi-isomorphism due to the way `LinearOrientation.fmap` is totalized.


### `map_pair'`

 Pair formula using equivalences induced by a quasi-isomorphism.
See also `map_pair`. 

### `map_comp`

 Composition. 

### `map_congr`

 Only the induced maps on kernel and cokernel matter. 

### `map_congr'`

 Pointwise version. 

### `map_homotopic`

 Invariance by chain homotopy. 

### `map_symm`

 Inverses. 

### `kernelOrientation_map`

 A quasi-isomorphism respects kernel-orientation identification on surjective operators. 

### `kernelOrientation_map'`

 Equivalence version. 

### `map_plus`

 In particular, between invertible operators the positive orientations match. 
