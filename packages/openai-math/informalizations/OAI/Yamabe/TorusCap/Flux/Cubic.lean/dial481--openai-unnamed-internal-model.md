---
{
  "module": "OAI/Yamabe/TorusCap/Flux/Cubic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/Cubic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Flux/Cubic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Elementary transmission estimate on cubic remainders

For a real trilinear form T, compare the cubic T(w,w,w) evaluated at two functions
w = s + d and w' = s' + d'. The s variables will represent soft modes, d hard modes.
Assume d = p + h n and d' = h p + n, h in [0,1], and s' - s is controlled by 1-h too.
After subtracting the soft and linear terms, remainders are cubic with at least two hard
factors each. Their difference is bounded by a small coefficient times
(1-h)(|p|²+|n|²), provided s,s',w,w' are pointwise small (not p,n individually).

The final lemma `transmission_integral_le` integrates this estimate, assuming the linear
term integrates to 0 (orthogonality condition), and soft cubic inequality.
Thus cubic errors are controlled by a small multiple of (1-h) times squared L² norms of
p,n, suitable for absorption into quadratic energy differences.


### `lin`

 Term linear in the perturbation. 

### `rem`

 Remainder at least quadratic in the perturbation. 

### `transmission_rem_le`

 Difference of cubic remainders in transmission form.
    Note that smallness of d,d' is required, but not of p,n individually. 

### `grad`

 Riesz representative of the linear term. 

### `transmission_integral_le`

 Transmission estimate after integration. 
