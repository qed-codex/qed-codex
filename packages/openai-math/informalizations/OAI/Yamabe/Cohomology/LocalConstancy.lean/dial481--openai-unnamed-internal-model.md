---
{
  "module": "OAI/Yamabe/Cohomology/LocalConstancy.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/LocalConstancy.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/LocalConstancy.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Constancy of cohomology on windows. Eventually we detect quasi-isomorphisms
on global sections under constancy conditions. We work with sections not
only on actual opens, but also on a larger lattice of subsets (the opens of
a finer topology). This lets us use e.g. a neighbourhood basis of contractible
subspaces without assuming they are themselves open.


### `LocalBasis`

 A neighbourhood basis (allowing membership in a larger lattice of
opens); `shadow` can typically be taken as interior. 

### `CompatibleClasses`

 A compatible family of classes on windows. 

### `Spreads`

 Every class on a window extends to a compatible family. 

### `Separating`

 Classes restrict injectively along window inclusions. 

### `cone_localBasis_zero`

 Under constancy conditions, any nonzero cone cohomology
on a window forces existence of a nonzero section. 

### `section_zero`

 If the cohomology functor in degree n on actual opens has descent and
no global sections, and window restrictions are injective, then any
compatible family on windows must vanish. 

### `LocalDescent`

 Hypotheses for global detection of window quasi-isomorphism. 

### `Map.iso_localBasis`

 Detection of window quasi-isomorphism on global sections. 
