---
{
  "module": "OAI/Yamabe/Degree/PerturbationLift.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/PerturbationLift.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/PerturbationLift.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Lifting a perturbation along a quasi-isomorphism

Starting with equations `f` and `g` compared by `F` and `A` with
`g∘F = A·f`, we're given an arbitrary perturbation of `g` and want
a compatible perturbation of both `f` and `F`. As the linearized
comparison is a quasi-isomorphism, the cone splits; thus we can
near the isolated solution set choose smooth equivariant directions in which
to correct `f` and `F`, so as to maintain commutation.

But since we need globally equivariant data, we want a definite
procedure for solving for the correction. We use Newton iteration
started at zero, and zero output in case the iteration does
not converge. Near the isolated solution set it does converge, giving a smooth
correction as desired.



A canonical implicit-function construction, equivariant under any linear changes of variables.
No uniform choice of norm is needed, not even at different points of a compact zero-set.


### `newton`

 Newton iteration with constant identity preconditioner, initial point zero.
On non-convergence it returns zero. 

 A flexible smooth inverse theorem with neighborhood differentiability. 


## Equivariant smooth right inverse on an isolated solution set

A patching argument. Gluing is by multiplication of residual errors:
we can combine any two candidates so as to succeed wherever either did.



## Lift a perturbation by equivariant correction


### `Solver`

 Preconditions on an auxiliary operator `r` solving the linearized correction. 

### `error`

 Error in commutation under a trial correction. Formulated to
vanish at zero whenever the parameter is zero (so the chosen
perturbation through the source datum will really hit it exactly,
not just germwise). 
