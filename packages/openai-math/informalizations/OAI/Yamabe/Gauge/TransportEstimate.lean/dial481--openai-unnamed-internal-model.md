---
{
  "module": "OAI/Yamabe/Gauge/TransportEstimate.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/TransportEstimate.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/TransportEstimate.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Homogeneous bootstrap criterion

A compactness lemma for families of solutions `u` to first-order equations whose
coefficients depend affinely on parameters `p`. Input: when `u` and its right hand
side are controlled in a low norm, `u` can be lifted continuously in a higher norm.
Concretely we require the scaled solutions' graph admits a continuous lift as specified
in `Estimate.recover`. Suppose also that a separating supply of seminorms is uniformly
bounded on solutions (in our application, solutions come from a compact group's
representation, so are pointwise bounded).

Then bounded parameters imply bounded solutions in high norm; and converging parameters
give subconvergence of solutions in high norm.


 # A left parametrix criterion 

### `left_parametrix`

 A left parametrix exists for a map to a Hilbertizable Banach space provided
every bounded sequence mapped to a null sequence has a convergent subsequence. 

### `velocity_split`

 Left parametrix for the velocity of a proper orbit with a local exponential.
Used for smooth affine actions; `origin` is the orbit through zero. 

 ## Affine gauge action 
