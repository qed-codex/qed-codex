---
{
  "module": "OAI/Yamabe/Gauge/Slice.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/Slice.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/Slice.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Slices for the affine gauge action

At a free configuration we construct a slice with prescribed projection onto the
infinitesimal orbit. The implicit function theorem gives a local gauge. Properness
and freeness give local equivariance even for gauge transformations not initially
assumed small. Thus the gauge glues on an invariant open neighborhood.


### `implicit_gauge`

 Implicit function theorem for gauges, possibly using only a
subspace of the Lie algebra. No freeness hypothesis. 

### `Free.eventually_connecting`

 Upgrade an eventual statement on small gauges to one on gauges connecting
points near a free configuration. 
