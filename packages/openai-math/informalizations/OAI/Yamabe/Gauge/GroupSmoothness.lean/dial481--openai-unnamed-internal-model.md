---
{
  "module": "OAI/Yamabe/Gauge/GroupSmoothness.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/GroupSmoothness.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/GroupSmoothness.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smoothness criterion and topology

The mixed regularity of a gauge-valued family, computed in bundle frames,
is equivalent to that of the corresponding matrix family. This is proved
using a fiberwise tube (assumed here, constructed separately). By the global
Sobolev theory for vector bundles, this characterizes smoothness into the gauge group.

The matrix embedding also gives us topological properties, in particular
second countability.



# Lie structure

We verify all laws of `LieGroupLaws` for the gauge group under the necessary hypotheses.
The group operations and exponential follow easily from the mixed regularity criterion,
while the argument for a local logarithm also needs uniformity over the base via compactness.


### `unitGauge`

 Stand-in for the identity (not yet constructed). 

### `small_gauge`

 A small gauge is uniformly close to the identity in all fibers,
even though we use arbitrary reference frames. 
