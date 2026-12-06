---
{
  "module": "OAI/Yamabe/Elliptic/LargeMass.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/LargeMass.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/LargeMass.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


## Putting the massive parametrix together

For a parameter-elliptic pair:

* Frozen coefficients on torus: apply `fourier_uniform`.
* General case near a point: zoom to torus. Uniform solvability of the frozen problem
  persists at small scales; via `transfer` obtain local solver.
* Global: combine local solvers with a partition of unity. The cutoff commutators
  drop order, so on local solutions they are o(1).


### `synH`

 Fourier synthesis in global Sobolev. 

### `sobolev_mode`

 Action on a single Hartley mode. The first-order operator flips the frequency. 

### `frozen`

 The second-order composition acts diagonally; use the symbol bound. 

### `local_solve`

 From the frozen problem, via small perturbation and transfer. 

### `comm`

 Commutator of a first-order operator with a cutoff is of order zero: factors
through `lower`. 

### `comm_second`

 The commutator drops order. 

### `patch`

 Global solvability, by patching with cutoffs. 

### `main`

 On a closed manifold the parameter-elliptic pencil `t + D'D` is surjective
`H^{m+2} → H^m` for large positive `t`. 

### `transplant`

 If D has injective symbol at an interior point, we can identify it near that point
with (a nonzero scalar times) an operator with injective symbol on a torus. 


# Large mass surjectivity

For a parameter-elliptic pencil `t + D'D` on a closed manifold we prove surjectivity
for large positive `t`, at high Sobolev regularity. This is the main parametrix input
for elliptic theory on closed bases in this project. We also export the
transplant-to-torus construction used in the proof, to allow reducing local interior
regularity to closed manifold results.

### Proof strategy

Use the parameter not just to invert the frozen symbol but to make all errors small
enough to get *exact* surjectivity. There are two parts:

1. For constant coefficients on a torus, invert by Fourier analysis. Localize this
   result at each point of our manifold by a rescaling trick. In this way we can
   solve locally, with a family of solution operators tending to zero in a slightly
   weaker norm as the mass goes to infinity.
2. Patch these local solution operators using a partition of unity. The cutoff
   errors tend to zero by the smallness just mentioned.

Here is more detail on (1):

* In a neighborhood of a point, use coordinates y and local frames of both bundles,
  with y = 0 at the point. D is then of the form

      D u(y) = A(y) du(y) + B(y) u(y),

  with A, B smooth near 0.
* Transplant D to an operator Dᵣ on the torus:

      Dᵣ u(z) = A(r Z(z)) du(z) + r B(r Z(z)) u(z).

  Here Z is a smooth function giving standard flat coordinates near zero; r is a
  small parameter about zero. For r ≠ 0, Dᵣ then corresponds to r D near zero,
  with y = r z. For r = 0, D₀ is the frozen operator. Importantly this family
  is smooth through r = 0, so the induced maps on Sobolev spaces depend
  continuously on r. Likewise D'ᵣ.
* t + D'₀D₀ acts diagonally on the real Fourier modes (Hartley, cos+sin).
  At frequency k it is given by t − σ'₀(2π k) σ₀(2π k). This has inverse
  bounded by C (1+|k|)⁻² uniformly for t ≥ 1 by parameter ellipticity.
  Hence we have right inverses between Sobolev levels m and m+2, uniformly
  bounded in t.
* The condition of having uniformly bounded right inverses for large t is open.
  Thus we can now fix a small r > 0 such that we have it also for t + D'ᵣDᵣ,
  or equivalently for t + r⁻² D'ᵣDᵣ. As t → ∞ these right inverses into level
  m+2 must even converge to zero if viewed as taking values in level m+1
  (by compact embedding).
* Using coordinate pullbacks and cutoffs, transfer to a local solver
  (operators on our manifold solving near the given point).

All of this works with abstract first-order operators; no metric, weak adjoint or
low Sobolev space is needed here. Further, mass surjectivity will suffice for
downstream mass bijectivity by applying also to the formal adjoint.


### `mass_surjective`

 On a closed manifold the parameter-elliptic pencil `t + D'D` is surjective
`H^{m+2} → H^m` for large positive `t`. 

### `FirstOrder.transplant`

 If D has injective symbol at an interior point, we can identify it near that point
with (a nonzero scalar times) an operator with injective symbol on a torus. 
