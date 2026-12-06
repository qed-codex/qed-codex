---
{
  "module": "OAI/Yamabe/Continuation/PartnerEquation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PartnerEquation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PartnerEquation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Isolating the fixed stratum

A `EquationLayer` is meant to describe a stratum of the configuration space over one
bundle. When stabilizers occur outside the stratum, we construct an auxiliary
layer (`FixedStratum`) describing the complementary stratum of non-free points.


### `FixedStratum`

 A second layer describing the stratum left over inside a larger open set. 

### `CircleStabilizer`

 Conditions to produce a partner by taking fixed configurations and
equations for a circle group K (with j its order-two element). 
