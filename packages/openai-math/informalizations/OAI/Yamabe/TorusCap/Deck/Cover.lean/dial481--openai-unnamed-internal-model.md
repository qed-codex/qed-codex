---
{
  "module": "OAI/Yamabe/TorusCap/Deck/Cover.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Deck/Cover.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Deck/Cover.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Deck parity by an explicit symbol square root

 The only public result here is
`Yamabe.TorusCap.Deck.Witness.pattern_sq`.


 ## Covariance of the formula 

### `rootOp`

 Candidate square root for the involution h: identity on h-positive, and
the compression of J on h-negative. 

 ## The adjoint block

Here and in the matter block, we construct the constant endomorphism,
show that it commutes with the splitting action, then compute the action
of `base` in coordinates to verify the root identity there. 

### `jA`

 Rotate the B, C summands (zero elsewhere). 

 ## The matter block 

### `jM`

 On the trilinear summand: cyclic rotation minus its inverse.
On the charged summand: infinitesimal D-action. 

### `sum_rot`

 Rotate three nested sums. 

 ## Assembly over the base 

### `Witness.pattern_sq`

 SymbolAction-square certificate for a deck gauge in the initial filling.

Consequently the gauge contributes no orientation sign (via symbol sign theory). 
