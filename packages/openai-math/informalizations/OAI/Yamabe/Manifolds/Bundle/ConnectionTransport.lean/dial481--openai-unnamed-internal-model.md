---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/ConnectionTransport.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/ConnectionTransport.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/ConnectionTransport.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Transport along a vector bundle isomorphism

We compare possibly different fiber models. Preservation of covariant
derivative is conveniently expressed by ∇u = 0 in the Hom bundle.
`transportWithin` is the unique connection on the target satisfying this
condition (`transportWithin_eq_iff`). It coincides with gauge action when
the fiber models agree (`transportWithin_eq_gaugeWithin`). We also compute the
covariant derivative of an inverse Hom section.


### `covariantDerivativeWithin_of_cle`

 Defect of connection preservation, applied to a vector. 

### `covariantDerivativeWithin_inverse`

 Covariant derivative of an inverse, for sections of a Hom bundle. 
