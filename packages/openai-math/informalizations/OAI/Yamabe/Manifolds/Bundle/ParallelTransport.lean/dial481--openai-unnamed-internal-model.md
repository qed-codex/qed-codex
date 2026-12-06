---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/ParallelTransport.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/ParallelTransport.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/ParallelTransport.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Parallel transport: definitions

`P.parallelTransport A γ` is transport from `γ 0` to `γ 1`, `P.parallelTransportAlong A γ a b` from
`γ a` to `γ b`. Transport is represented by a single group element
in pointwise frames (as in the definition of Bundle); it acts by left
multiplication in the fiber. Thus for sequential transport, the later
element is on the left.

Transport requires a C¹ path on the closed interval. Use products to
express transport along piecewise C¹ paths.


### `Parallel`

 A parallel frame for a connection. Use on UniqueDiffOnLeaves domains. 

### `Horizontal`

 A parallel frame along a curve. 

### `parallelTransportAlong`

 Parallel transport between any two times (junk off regular inputs). 

### `parallelTransport`

 Parallel transport from time 0 to time 1. 

### `AdmissiblePath`

 Standard hypotheses for parallel transport on an interval. 

### `radial`

 Radial gauge based at `c` (in a vector space). 
