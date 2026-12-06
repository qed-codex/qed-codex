---
{
  "module": "OAI/AlgebraicTopology/SingularChains/Complex.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SingularChains/Complex.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/SingularChains/Complex.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Linear language for singular chains

Unnormalized singular chains will be in nonnegative degrees. We use elementwise homological
algebra because subsequent calculations in the homology theory of the 4-manifold will directly
manipulate cycles, also away from sets in coordinate charts.


### `Z`

 Kernel of degree -1 differential. 

### `boundariesInCycles`

 quotient relation `z₁-z₂=∂w`. 

### `class_eq_iff`

 Construction of maps on homology will be entirely by these classes. 

### `IsQuasiIso`

 quasi-isomorphism. 

### `ShortExact`

 degreewise ShortExact. Snake lemma in elements; exactness also at zero end. 
