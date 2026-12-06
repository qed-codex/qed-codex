---
{
  "module": "OAI/Yamabe/Monopole/EquationRegular.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/EquationRegular.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/EquationRegular.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Regularity of the monopole operator

Work in families first, taking constant parameters as a special case.
Use the parameter regularity of covariant derivatives and curvature,
and fiberwise tensorial contractions from the representation package,
to get regularity of the nonlinear operator. For its linearization we
can exploit the polynomial dependence on the connection: difference
formulas reduce to already-handled cases. Finally, after decomposing off
the principal part, the remainder is smooth as a nonlinear bundle map;
test it on tautological families with extra parameters.


 ## Two pointwise identities 

 ## Operators 

 ## The zeroth-order part as a bundle map 

### `zero_eval`

 The zeroth-order part applied to a varying section. This loses a
derivative here, but testing on smooth enough sections suffices. 

### `no_of_test`

 Test smoothness of a fiberwise map on families with arbitrary further parameters.
Works even if we lose one derivative in applying the map. 

 ## Single equations 
