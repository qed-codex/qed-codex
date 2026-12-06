---
{
  "module": "OAI/Yamabe/Surgery/CoframeExteriorDerivative.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CoframeExteriorDerivative.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CoframeExteriorDerivative.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Exterior derivative of complex wedge operations

Also `dy` registrations (to use the tactic import `OAI.Yamabe.Manifolds.Differentiate.Rules` as well).
`open scoped Yamabe.Surgery.TopJet` here gives `jet` high priority rules to
try for `SmoothSectionWithin ⊤` when asking for `SmoothSectionWithin 1` or `SmoothSectionWithin 2` (common `dy`
side goals).

