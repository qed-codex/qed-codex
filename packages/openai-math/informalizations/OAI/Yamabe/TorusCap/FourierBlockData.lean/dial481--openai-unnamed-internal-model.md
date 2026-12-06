---
{
  "module": "OAI/Yamabe/TorusCap/FourierBlockData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FourierBlockData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FourierBlockData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 On a pair of Hartley coefficients at frequencies `k` and `-k`,
directional derivative has symbol `freq k direction` times the
quarter-turn `CoefficientPair.J`. We work on the whole pair space even at
`k = 0`, where actual coefficients lie on the diagonal.

Symbols are finite-dimensional and have no rate normalization here.


### `hessianBlock`

 Physical boundary Hessian at the reference on one frequency pair. 

### `hessianBlock`

 Augmented boundary Hessian on one frequency pair. 

### `tangentialPotential`

 Zeroth-order shift in the physical Hessian as the reference moves. 

 ## Normal and tangential parts on coefficient pairs 
