---
{
  "module": "OAI/Yamabe/Sobolev/SobolevEmbedding.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/SobolevEmbedding.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/SobolevEmbedding.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sobolev embedding with derivatives, and smooth functions

* `Modes.hasFDerivAt_eval`: identification of the Fourier multiplier
  with the actual derivative
* `Modes.contDiff_evalAt`, `Modes.contDiff_eval_joint`: regularity with
  parameters
* `weightedSquareSummable_hartleyCoefficient_of_contDiff`, `weightedSquareSummable_hartleyCoefficient_of_contDiff_infty`: a smooth
  function is Sobolev


### `spatial`

 Whole spatial gradient. 

### `continuous_evalAt`

 Continuity in operator norm, via compact embedding to a slightly lower order. 
