---
{
  "module": "OAI/Yamabe/Manifolds/Gram/Forms.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Gram/Forms.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Gram/Forms.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Fiberwise metric algebra: definitions

We use unbundled fields of `Gram`s (curried continuous bilinear maps), with
a separate positivity predicate, to describe (Euclidean) metrics on fibers.
Operations are total, without finite-dimensionality or positivity
arguments; their mathematical properties can require both.


### `Gram`

 Candidate Euclidean metric on a single fiber. 

### `Gram.std`

 Standard metric in an inner product space. 

### `IsGram`

 Positive-definiteness and symmetry. 

### `IsGramIso`

 Invertible isometry; does not assume positivity. 

### `pull`

 Pullback form. 

### `length`

 Length. 

### `cross`

 Orthogonal product. 

### `adj`

 Metric adjoint of linear maps. 

### `trace`

 Metric trace (contracts both arguments). 

### `hom`

 Hilbert-Schmidt metric. 

### `dual`

 Dual metric. 

### `transport`

 Positive isometry taking `g` to `h`. 
