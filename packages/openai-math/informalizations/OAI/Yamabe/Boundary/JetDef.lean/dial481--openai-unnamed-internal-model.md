---
{
  "module": "OAI/Yamabe/Boundary/JetDef.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/JetDef.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/JetDef.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sobolev germs and normal jets on the half-cylinder

Normal trace is defined mode-by-mode: take the tangential Hartley coefficient of
each slice, then the classical iterated derivative at 0 (one-sided on a half-cylinder).
This gives a single definition uniform in the Sobolev exponent even at the top order.
Agreement to order k means equality of the first k jets (index < k).


### `TangentialSpectrum`

 Tangential spectrum (sequences indexed by tangential frequencies). 

### `coeff`

 The normal jet of index `i` on the seam, in Hartley coefficients. 

### `SobolevGerm`

 Near the seam the field is a restriction of a full (periodic) H^m field. 

### `Agrees`

 Agreement through index `k - 1`. 

### `MatchingJets`

 Agreement to order k, with H^m regularity on both sides. 
