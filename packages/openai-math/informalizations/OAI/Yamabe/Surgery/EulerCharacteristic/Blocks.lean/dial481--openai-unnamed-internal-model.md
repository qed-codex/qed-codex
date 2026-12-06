---
{
  "module": "OAI/Yamabe/Surgery/EulerCharacteristic/Blocks.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/EulerCharacteristic/Blocks.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/EulerCharacteristic/Blocks.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Computing the Euler characteristic by attaching quotient strata

The closed-block images need not be embedded. Instead compute `EulerValuation` of:
* the corner strata, each individually presented by a torus (exceptional
  one by torus modulo half translation);
* the union of open seam strata, taking each pair's first-factor side;
* the block interiors (pants product).

The fiber theorems let us check the separation required for attachments. In
particular `EulerValuation.image` permits precisely the behavior we have along frontiers.


 ## Attaching the corners 

 ## Seams 

 ## The remaining interiors 
