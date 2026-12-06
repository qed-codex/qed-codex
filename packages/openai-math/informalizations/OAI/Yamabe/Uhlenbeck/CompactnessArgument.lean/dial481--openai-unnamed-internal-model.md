---
{
  "module": "OAI/Yamabe/Uhlenbeck/CompactnessArgument.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/CompactnessArgument.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/CompactnessArgument.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Extending bundles and fields from a dense set

We have a bundle over an old set u, extending in local frames:
on overlaps the transitions extend (`Engine`), or there is a
connection whose local representatives extend (`GlueConn`).
This latter version requires that relative gauges extend away from
isolated points; this is the hypothesis `CanGlue`.


 ## Extending the bundle 

### `Atlas`

 Frames at the new points. Near x (in `d x`), `k x` are coordinates on
the old bundle over u, projecting to the given coordinates for an already
regular H-bundle. `d` and `k` outside s are arbitrary. 

### `extension`

 The new local frames, retaining all old values elsewhere. 

### `projection`

 Projected frame ratios have known limits, enforcing strict projection. 

### `smooth`

 Cancellation identities ensure extended frame ratios are smooth. 

### `IsExtension`

 Extended bundle compatible with the given limiting frames. 

### `extend_bundle_of_ratios`

 Extension of principal bundle data. 

### `extend_field`

 If local regularity gives uniqueness of extension, local
extensions suffice. Used for gauges, configurations and sections.
Application supplies density via `sep`. 

 ## Hypothesis on automatic extension of relative gauges 

### `Fillable`

 Relative gauges of smooth connection germs extend smoothly. 

### `CanGlue`

 Around any missing point, `Fillable` off the point itself.
Includes isolated punctures automatically, and is enough for
glueing local extensions. 

 ## Extension via a connection 

### `through_frame`

 Composition with the frame a. 

 ## Dense uniqueness and pasting of sections 

### `extend_va`

 Extend sections by pasting extensions in frame coordinates. 
