---
{
  "module": "OAI/Yamabe/Continuation/StableLift.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StableLift.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StableLift.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Stable lifting

The aim is to lift a compact parameter family in the space of configurations to
regular perturbed solutions of the equation, after some finite stabilization,
agreeing on the subset where the family was already a solution. Here we set up
an abstract analytic `LiftProblem` and prove `LiftProblem.lift` to that effect.

Strategies:

* First lift to solutions of an infinite stabilization, using rough scalar
  coefficients, the spanning hypothesis and partition of unity.
* Along that lift add finitely many extra stabilizers giving surjective linearization
  in config + extra params.
* Near the family, retract to solutions without altering rough params, via
  implicit functions then cut-and-paste of the deformation retractions.
* Approximate the rough params by finitely many stabilizers and apply retraction.




## Split surjectivity and local corrections


### `local_correct`

 Local continuous correction along prescribed directions. 


## A Banach equation with scalar-spanning stabilizers

Fix the following notation:

* `f : X → Y` the equation, interested in its zeros. In the intended use `X`
  already includes finite parameters from a path/stabilization.
* `Q` the configuration space modulo gauge. We need almost none of the usual
  assumptions (properness, freeness, smooth quotient etc.). We use that
  `proj : X → Q` has continuous local sections at the points of interest,
  and that the equation and perturbations transform linearly on each fiber.
* `U ⊆ X` the open locus we're working on, where we have the scalar span condition.
* `p i : X → Y` the allowable perturbations ("probes"). One can introduce
  finitely many at will, each with a new real parameter.
* `R` the rough scalar space, a Banach space with a bounded bilinear action `a` on
  `Y`. Probe stabilization by `R` coefficients is only used as an intermediate
  step; the final stabilization must only involve real parameters. To get back
  to the finite case we assume that probes are closed, as functions on `U`, under
  multiplying by scalars from a dense subset `D` of `R`.


### `LiftProblem.stabilize`

 Surjective finite completion, supplied by Fredholm theory.
  (The locally available probes automatically satisfy the density clause.) 


## The intermediate infinite scalar stabilization

Here and below, finite lists such as `l` are modeled as functions on finite types,
and we can adjoin more entries (even duplicates). We now show, given any compact
Hausdorff family `K` in the quotient configuration space `Q` (within `proj '' U`),
how to find a finite list `l` of probes so the family lifts to solutions stabilized
with that list and rough scalar parameters (`lift_rough`).

* At each point, stabilization is an *affine* equation in the new parameters;
  `send` is the linear part. From the `span` assumption we can make this split onto by
  using enough probes. Split surjectivity persists at nearby points and for bigger
  lists. Hence, by compactness, we can arrange split surjectivity along the family.
* Now we can always solve for the stabilizing parameters. And we can solve locally
  continuously since a bounded right inverse of a fixed bounded linear map extends
  continuously to nearby maps by Neumann series. Thus we can also ensure the parameters
  vanish wherever the unstabilized equation was already satisfied.
* To be precise about these arguments: we use local sections to move between X and Q,
  and don't mind checking split surjectivity at some point in a fiber instead of all.
  If parameters work at one representative, they work for all by equivariance.
* Patch local lifts by partition of unity on K: at each point the working parameters
  form a convex set.



## Regularizing near the intermediate lift

Next we add another list `m` of probes, this time with real coefficients, so as
to have *regular* solutions in the following sense. The derivative of the stabilized
equation should be split onto in the directions of X and new real params (ignoring the
rough params). At any one point such a list exists by the `stabilize` assumption,
since derivatives of the rough-stabilizing terms are compact in X directions.
Therefore, once again, by persistence of split surjectivity and compactness, we can
attain regularity all along the rough-lifted family (`regular_cover`).



## Patching local retractions near a compact family

Topological lemma: suppose we're given a family `s` of points in some space Z
and, locally in Z near each such point, we can deform a neighborhood into "good"
points (fixing good points, preserving some projection). We paste such deformation
retractions together to get a continuous retraction near the graph of the family.

First form partial solutions. Near each `k₀` in K, pick a cutoff function, supported
on the set of k such that `s k` lies in the neighborhood on which we can use the
deformation for `s k₀`. Use that deformation with time depending on k according
to the cutoff, otherwise the identity. This is a mapping depending on k which satisfies
everything near the whole graph except it needn't retract into good points everywhere.
It does so near `(k₀, s k₀)`, where cutoff = 1.

Then compose such mappings for enough choices of `k₀` (we're using compactness).
This works because we're fixing good points. In particular the graph is fixed (so the
mapping's output stays in an allowed neighborhood for the next mapping, as long as
we're close enough to the graph).


### `patch_near`

 Assemble local deformations preserving `proj` and fixing `good`.
They need not commute on overlaps. We use cutoffs only on the compact
parameter space. 


## Localizing retractions at regular solutions

"HasRegularLift" = has a lift (choice of representative in X) which is in U, solves the equation
(with both kinds of stabilization), and is regular. At every good point we can supply
the local deformation retraction required by the topological lemma: choose continuous
local representatives, then use regularity and the implicit function theorem.



## Finite approximation of vectors in a normed space



## Finite correction near the scalar lift

Combine:

* `lift_rough` produces a lift of the family to rough-stabilized solutions;
  `v k` is its vector of rough scalar parameters at `k : K`.
* `regular_cover` lets us add real stabilization parameters (initially equal to 0) so
  that we have a family in good points, `z`.
* `patch_near` gives `h`, a continuous retraction near the graph of `z`.
* We uniformly approximate `v` by a finite linear combination of fixed scalar vectors
  (in D) with continuous real coefficients, the coefficients being zero wherever v is
  zero. Replace v by this approximation (in z), then apply h. Thus we have a family
  of solutions whose rough parameters have the desired finite form.



## Compact filling in finite stabilizations

Finally, probes are closed (on U) under multiplication by D, so the solutions
from `compact_fill` can be rewritten using more probes but only real parameters.
Regularity is preserved since it did not require directions coming from varying the
rough parameters (`split_fin`).


### `lift`

 Fill a compact family by regular zeros of a finite stabilization,
agreeing on the solutions of the original equation. 
