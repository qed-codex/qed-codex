---
{
  "module": "OAI/Yamabe/Fredholm/ColumnAugmentation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/ColumnAugmentation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Fredholm/ColumnAugmentation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Naturality and splitting-independence of finite-column augmentation

Also, augmentation preserves the kernel orientation rule (`kernelOrientation_augment`), and the degenerate
case of adding no columns does nothing (`augment_dim_zero`).


 ### Triangular comparisons of split short exact sequences 

### `CompatibleSplittings`

 The equivalence `h` in charts `s`, `t` is upper-triangular with diagonal `f`, `g`. 

 ### Triangular comparisons for augmentation 

### `compare`

 A quasi-isomorphism extends over augmentation, giving compatible triangular
isomorphisms on the three split short exact sequences. 

### `exists_repr`

 Present orientations for use with `DetOrientation.augment_pair`. 

 ### Naturality 

### `augment_eq`

 Independence of splitting. 

### `augment_pair`

 Kernel/cokernel presentation. 

### `map_augment_column`

 Compatibility with quasi-isomorphisms. See `IsQuasiIso.coprodColumn`. 

### `map_augment`

 Compatibility with quasi-isomorphisms, block-diagonal case. 

 ### Simplifications when columns land in the range 

### `augment_pair_same_cok`

 Pair formula when columns don't change the cokernel. 

### `kernelOrientation_aug'`

 If `L` is surjective, the enlarged kernel is oriented as kernel then parameter. 

### `kernelOrientation_augment`

 If `L` is surjective, the enlarged kernel is oriented as kernel then parameter.
See also `kernelOrientation_aug'` which computes this via a given splitting. 

### `augment_dim_zero`

 Adding no columns does nothing. 
