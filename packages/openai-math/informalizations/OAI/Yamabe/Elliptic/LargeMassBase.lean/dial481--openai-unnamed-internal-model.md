---
{
  "module": "OAI/Yamabe/Elliptic/LargeMassBase.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/LargeMassBase.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/LargeMassBase.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Functional analytic tools for the massive parametrix

At high Sobolev levels X = H^(m+2) and Y = H^m, consider a second-order operator
L : X → Y and the inclusion j : X → Y. The Uniform hypothesis says that L + t j
has uniformly bounded right inverses for t → ∞; Approx asks only for approximate
right inverses on the range of a given target map.

Uniform will hold for a frozen-coefficient elliptic operator on the torus by its
Fourier expansion. Then Uniform.stable handles variable coefficients. Uniform.solver
gives smallness even in the intermediate norm H^(m+1), by compactness. This makes
cutoff errors [L,χ] (of order only 1) small when patching to produce the global
approximate right inverse.


### `Uniform`

 The family `t • j + L` has uniformly bounded right inverses for large `t`. 

### `Uniform.stable`

 The uniform right inverse property is open in `L`. 

### `SolvesOn`

 A family of right inverses, but solving only locally. The relation `A` is to express
equality on an open set. The smallness in the intermediate norm means we can easily
cut off to that set and produce a global approximate right inverse. 

### `Uniform.solver`

 Uniformity forces norm convergence to zero at any intermediate compact level. 

### `Approx`

 An asymptotic right-lift of a given operator, as the mass goes to infinity. 

### `Uniform.rescale`

 Positive rescaling of `L` preserves uniformity. 

### `SolvesOn.transfer`

 Transplant an exact solver across a local chart type correspondence. 

### `SolvesOn.cutoff`

 Cut off a local solver to obtain an asymptotic lift. The crucial hypothesis is
that the commutator with the cutoff drops order (`Z`, not `X`). 


# The multiplier bound for a parameter-elliptic symbol


### `symbol_inverse`

 Uniform multiplier estimate for the large mass resolvent. The sign is set up for
a second-order operator with real principal symbol `q` (without Fourier factor i²).


### `injective_open`

 The condition "injective at every nonzero covector" is open. 

### `principal`

 Principal symbol map, from coefficient to its symbol. 
