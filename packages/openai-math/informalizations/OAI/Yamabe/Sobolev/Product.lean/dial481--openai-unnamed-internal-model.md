---
{
  "module": "OAI/Yamabe/Sobolev/Product.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/Product.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/Product.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Flat Sobolev products: estimate in coefficient space

We estimate convolution of two sequences in weighted ℓ², including
convolutions with some indices sign-reversed. The resulting Hartley
convolution operation `Modes.bilin` represents pointwise product with
any bounded bilinear map (see `Product`).


### `bilin`

 Sobolev product induced by a bounded bilinear map. 


# Flat Sobolev products

`Modes.bilin` represents pointwise bilinear products. This also works
when the right argument has order below the embedding threshold but a
continuous representative is given.

