---
{
  "module": "OAI/Yamabe/Continuation/PerturbedCompactness.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PerturbedCompactness.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/PerturbedCompactness.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Compactness for finitely perturbed monopoles

Implementation of `Yamabe.Continuation.PerturbedEquations.FinitePerturbation.compact`.

## Idea

The perturbations use resolvents (inverses of covariant Helmholtz operators).
So they are nonlocal. To pass to a Uhlenbeck limit we turn the problem into
a *local system* first. The additional fields in that system will be covered
by our compactness theory for augmented monopoles (`OAI.Yamabe.Uhlenbeck.Augmented`). In particular,
a bounded field in that system persists through the limit, through gauge
fixing and through removal of singularities. We need not argue separately here
that resolvents converge on bubbling families.

## Equations

Fix a combined structure B and monopole data q. The finitely perturbed
monopole equation on c=(A,v), written `perturb g q w B c = 0`, is

  (F⁺ - rx(v), Dv) = - ∑ l, w(l) • g(l)(c).

Each source g(l) depends pointwise on the spinor and on auxiliary fields
indexed by finitely many probes s. Bring in the variables for all sources,
including those needed to evaluate the probes (close the finite set under
`IteratedProbe.tail`; see `Covers`). The new unknown y holds all these auxiliary
fields y[s]. We call its canonical value, obtained by evaluating the probes on
a configuration, `values`.

Given *pointwise* (v,y), we can read off local expressions

  f = weighted sum of sources evaluated at (v,y)        (`force`),
  d = (rx(v) - f.fst, v)                                  (`data`),
  r[s] = ε⁻¹ • (y[s] - s.rhs(d, y[s.tail])).

Here ε = s.scale. We take augmentation term (-f,r) (`aug`), so the local system is

  (F⁺ - rx(v), Dv) = - f,
  lap y = r.

These are all clean semilinear couplings. In particular note the trick to
remove the explicit curvature dependence of the source's probes: d is
pointwise order zero, but the main two equations imply d=(F⁺,v), which is the
probe input.

## Equivalence

The auxiliary space `ProbeTuple` is the Hilbert product of the probe fibers with
diagonal representation. Projecting its covariant Laplacian to each
coordinate, and using d=(F⁺,v), the auxiliary equation is precisely the
system of probe Helmholtz equations

  (1 - ε • lap) y[s] = s.rhs((F⁺,v), y[s.tail]).

These uniquely specify y (`IteratedProbe.eval_unique`; dependency order is triangular
since `s.rhs` does not use the tail field in the initial probe case).
Thus smooth solutions of the local system are precisely smooth perturbed
solutions equipped with the canonical iterated probe fields (`solves_iff`).

## Compactness

The local coefficients depend smoothly on the parameters. The sources vanish
when the spinor is large; hence by the maximum principle hypothesis
(`UniformMaximumBound`) we have a uniform spinor bound. Iterated probe fields are uniformly
bounded by their own theory (`IteratedProbe.bdd_eval`).

Take a family (indexed by an ultrafilter) with parameters converging,
structures possibly varying, under the appropriate topological hypotheses on
charges. Gather the parameters over the limit cloud, invoke
`Compactness.solution_compact` on the smooth augmented solutions, and transfer
the limiting solution back to the perturbed problem.


### `Covers`

 The variables needed by all the probes are accounted for in S. 

### `values`

 The canonical probe field on a configuration. 

### `cut`

 Keep just the coordinates needed by source l. 

### `force`

 Total forcing, given auxiliary field values. 

### `data`

 Input to probes. The perturbed monopole equation is used to eliminate
curvature from the RHS of the Laplace equation. 

### `rhs`

 Laplace prescription given probe input and auxiliary field values.
Equivalently, the resolvent Helmholtz equations for all probe variables. 

### `pack`

 Joint augmented equation over parameter family; restricts by definition to `aug`. 

 ### Raw identities 

 ### Validity of coefficients 

 ### Equivalence of systems 

### `solves_iff`

 Smooth solutions of the augmented system are perturbed monopoles equipped
with the canonical tuple of probe values. 

 ### Uniform bounds 

### `values_bound`

 The value bound for each individual probe implies a bound on the tuple. 

### `spinor_bound`

 At large spinor all the sources vanish and the unperturbed equation applies. 

 ### Compactness 


# Uhlenbeck compactness for the perturbed monopole problem

Proof via conversion to the augmented equations.


### `compact`

 Compactness with charge drop for smooth monopoles perturbed by probe sources. 
