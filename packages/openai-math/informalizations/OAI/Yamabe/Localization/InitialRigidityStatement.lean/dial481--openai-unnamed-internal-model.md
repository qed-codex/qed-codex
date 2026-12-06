---
{
  "module": "OAI/Yamabe/Localization/InitialRigidityStatement.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/InitialRigidityStatement.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/InitialRigidityStatement.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Statements for uniqueness and infinitesimal exactness

`Rigidity X` — uniqueness when spinor is parallel and regular.
`LinearRigidity X` — smooth linearized exactness at such a solution of a
globally calibrated equation, on a closed manifold.


### `Calibrated`

 A globally calibrated equation with ramp-range torsion; volume, charge.
Only the `some 1` component of charge is needed but we ask for target.
Smoothness and bundle validity included. 

### `LinearRigidity`

 Under the hypotheses on `X` (closed), smooth infinitesimal exactness at any
solution as in rigidity, for globally calibrated data. 
