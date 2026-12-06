---
{
  "module": "OAI/Yamabe/Monopole/DefectIdentity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/DefectIdentity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/DefectIdentity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Exterior derivative calculation of the two currents.

For any equivariant 1-form B on matter space (real or complex), put
Y = B(v)U with U the covariant derivative. Its twisted derivative is

  ∇Y = dB_v(U) ∧ U + B(v)(curvature⋅v).

Taking the product with ω or β gives the self-dual curvature components.

