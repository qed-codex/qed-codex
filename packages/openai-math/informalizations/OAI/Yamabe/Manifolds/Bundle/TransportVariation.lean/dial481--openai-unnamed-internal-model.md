---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/TransportVariation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/TransportVariation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/TransportVariation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Variation of parallel transport. 

### `SmoothConnectionOn.variation`

 Variation of transport. Let `u` be parallelTransport along paths `γ x`, regarded as a
gauge from the initial to the final endpoint pullback bundle. The difference
between connections (compared via `u`) is the time integral of the curvature
transported to the starting fiber (`forcedTransport`). 

### `SmoothConnectionOn.potentialWithin_parallelTransport`

 Variation with fixed start gives the potential in the parallelTransport frame. 
