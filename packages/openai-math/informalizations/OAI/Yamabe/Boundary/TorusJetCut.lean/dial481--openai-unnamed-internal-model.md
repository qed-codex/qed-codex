---
{
  "module": "OAI/Yamabe/Boundary/TorusJetCut.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TorusJetCut.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TorusJetCut.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# A step cutoff for splicing

Take a cutoff `q` on the normal circle, equal to 1 just to the left of 0
(and at 0), equal to 0 just to the right. Its distributional derivative
is a smooth function minus a unit delta at 0. We work with smooth
approximants to justify this statement on fields vanishing on the seam,
where the delta drops out.


### `q`

 The step multiplier. 

### `slope`

 Smooth part of ∂ᵢ q. 

### `continuous_cut`

 Multiplying by the step still gives a continuous field if trace value is zero. 

 ## Dominated convergence 

 ## Bounded multiplication on level zero 

 ## Differentiating the splice 
