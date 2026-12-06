---
{
  "module": "OAI/Yamabe/Uhlenbeck/Extension.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/Extension.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/Extension.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Extending monopole data from a dense open set. 

 ## Packing and repacking slices (raw bundle data) 

### `replace_bundle`

 Replace one slice of a bundle by new data. 

### `replace_field`

 Replace one slice of a field by new data. 

### `pack_bundle`

 Pack bundle data, respecting projection and the prescribed slices. 

 ## Augmented systems 

### `extend_cloud_aug`

 Extend bundle and solution across the limit leaf wherever
limiting frames exist locally. 

### `extend_punct`

 Extend across isolated punctures. 

 ## Non-augmented systems and relative gauges 

### `extend_cloud`

 Extend across the limit leaf, non-augmented version. 

### `frame_of_iso`

 To exhibit a limiting frame, one can transform to any smooth bundle locally. 

### `extend_iso_cloud`

 Gauges relating smoothly extending configurations themselves extend. 

 ## Packing and editing slices 

### `pack`

 Pack the individual bundles and fields, retaining the exact rotation
projection and solving on the open subset of the finite leaves. 

### `repack`

 Replace ∞ slice by new data, if it agrees on the solution domain. 
