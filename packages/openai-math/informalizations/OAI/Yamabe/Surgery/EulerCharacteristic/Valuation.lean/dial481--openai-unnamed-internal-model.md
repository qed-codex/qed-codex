---
{
  "module": "OAI/Yamabe/Surgery/EulerCharacteristic/Valuation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/EulerCharacteristic/Valuation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/EulerCharacteristic/Valuation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `Cell`

 Characteristic map for an attachment: continuous on the closed unit disk,
interior fibers singleton within that disk. 

### `EulerValuation`

 Finite attachment predicate. In applications we are given closed subsets
`A ⊆ B` with `s = B ∖ A`; `EulerValuation s e` says the extension attaches cells with
alternating count `e`. At a union node the first set is attached first; the
separation from its closure ensures the intermediate stage is closed. At a
cell leaf the closure is exactly the image of the closed disk (in a Hausdorff
target), so boundary points land in the prior stage.

Defining the certificate independently of the prior stage is useful when
forming products and transporting to a quotient. 

### `image`

 Transport while allowing new identifications on the outside. 

### `prod`

 Product of costs, via product cells with the sup norm. 

### `iUnion`

 For simultaneous attachments. 

 ## Costs of convex bodies, intervals, tori; the exceptional torus quotient 

### `quotient_range`

 Compact range parametrized through a quotient model with known cost. 

### `exceptional`

 Exceptional corner torus, factoring through doubling of the second coordinate. 
