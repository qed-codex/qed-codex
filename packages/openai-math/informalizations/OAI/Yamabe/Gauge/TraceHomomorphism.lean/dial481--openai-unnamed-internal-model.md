---
{
  "module": "OAI/Yamabe/Gauge/TraceHomomorphism.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/TraceHomomorphism.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/TraceHomomorphism.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Gauge trace: definition

Given a collar/tube in a compact manifold and a bundle framed there, restriction of
gauge transformations to the middle of the tube gives a homomorphism
`SobolevGaugeGroup B.p m →G GaugeTrace m`. The definition is totalized (junk outside validity
hypotheses). See `OAI.Yamabe.Gauge.FramedTrace` for its specification.


### `gaugeTrace`

 Gauge trace along the seam of a tube, expressed in a trivialization. 
