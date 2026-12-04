---
module: "src/Formalism/HermitianLattices/ThetaLEuclid.lean"
declarations: ["Formalism.HermitianLatticesTheory.ThetaLEuclid"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5c66803ab693fb75005e7c5c52415eb41daa34d5b6006a2535d4c7765133cc38", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 1, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable section`, opens the `Module` namespace, and all declarations live in the namespace `Formalism.HermitianLatticesTheory`. There are no ambient variables or hypotheses stated outside the declarations.

All type quantifiers in this module are written with `Type`, not with an explicit universe variable or `Type*`. Thus the types $K$ and $V$ in both declarations range over Lean’s `Type` (universe 0). In the proposition bodies, the binders for $K,V,h,N,\iota,L,\gamma,\tau$ are explicit universal binders; the bracketed class assumptions are instance-implicit typeclass binders. The arrow hypotheses, such as positivity, inner-product preservation, and $0<\tau.\mathrm{im}$, are explicit hypotheses.

The two declarations are definitions of closed propositions. There are no theorems or instances in this module.

---

## D1. `Formalism.HermitianLatticesTheory.ThetaLEuclid`

`ThetaLEuclid` is defined as the following proposition.

For every type $K$ and every type $V$ in `Type` (universe 0), with the following assumptions in order:

- `[Field K]`
- `[NumberField K]`
- `[StarRing K]`
- `[AddCommGroup V]`
- `[Module K V]`
- `[Module (NumberField.RingOfIntegers K) V]`
- `[IsScalarTower (NumberField.RingOfIntegers K) K V]`

and for every star-linear map

$$
h : V \longrightarrow^\star_K (V \longrightarrow_K K),
$$

if

$$
\forall x\in V,\quad x\neq 0 \implies 0 < \operatorname{Tr}_{\mathbb Q}^{K}(h x x),
$$

where the trace is rational, then for every natural number $N$, every additive homomorphism

$$
\iota : V \to \mathbb R^N
$$

(where $\mathbb R^N$ is `EuclideanSpace ℝ (Fin N)`), if

$$
\forall x,y\in V,\qquad
\langle \iota x,\iota y\rangle_{\mathbb R}
=
\operatorname{Tr}_{\mathbb Q}^{K}(h x y)
$$

with the rational trace cast to a real number, then for every $\mathcal O_K$-submodule

$$
L \subseteq V
$$

(where $\mathcal O_K$ is `NumberField.RingOfIntegers K`), every $\gamma\in V$, and every $\tau\in\mathbb C$, the following equality holds:

$$
\operatorname{thetaL}(h,L,\gamma,\tau)
=
\operatorname{thetaE}\bigl(\operatorname{zmap}(\iota,L),\iota(\gamma),\tau\bigr).
$$

Here `thetaL`, `thetaE`, and `zmap` are the referenced notions. In particular, no symmetry hypothesis on $h$ and no finite-dimensionality hypothesis on $V$ are assumed.

This declaration is a definition, not a theorem; it has no proof.

---

## D2. `Formalism.HermitianLatticesTheory.ThetaLSLaw`

`ThetaLSLaw` is defined as the following proposition.

For every type $K$ and every type $V$ in `Type` (universe 0), with the following assumptions in order:

- `[Field K]`
- `[NumberField K]`
- `[StarRing K]`
- `[AddCommGroup V]`
- `[Module K V]`
- `[FiniteDimensional K V]`
- `[Module (NumberField.RingOfIntegers K) V]`
- `[IsScalarTower (NumberField.RingOfIntegers K) K V]`

and for every star-linear map

$$
h : V \longrightarrow^\star_K (V \longrightarrow_K K),
$$

if $h$ satisfies the symmetry predicate `h.IsSymm`, and if

$$
\forall x\in V,\quad x\neq 0 \implies 0 < \operatorname{Tr}_{\mathbb Q}^{K}(h x x),
$$

where the trace is rational, then for every natural number $N$, every additive homomorphism

$$
\iota : V \to \mathbb R^N
$$

(where $\mathbb R^N$ is `EuclideanSpace ℝ (Fin N)`), if

$$
\forall x,y\in V,\qquad
\langle \iota x,\iota y\rangle_{\mathbb R}
=
\operatorname{Tr}_{\mathbb Q}^{K}(h x y)
$$

with the rational trace cast to a real number, then for every $\mathcal O_K$-submodule

$$
L \subseteq V,
$$

with the two instance assumptions

$$
[\mathrm{DiscreteTopology}(\operatorname{zmap}(\iota,L))]
$$

and

$$
[\mathrm{IsZLattice}_{\mathbb R}(\operatorname{zmap}(\iota,L))],
$$

and for every $\gamma\in V$, every $\tau\in\mathbb C$, and the hypothesis

$$
0 < \operatorname{Im}(\tau),
$$

the following equality holds:

$$
\operatorname{thetaL}\bigl(h,L,\gamma,-\tau^{-1}\bigr)
=
\frac{(-i\tau)^{N/2}}{\operatorname{covol}\bigl(\operatorname{zmap}(\iota,L)\bigr)}
\sum_{\mu\in\operatorname{tdualSub}(h,L)}
\exp\!\left(2\pi i\,\operatorname{Tr}_{\mathbb Q}^{K}(h\gamma\mu)\right)
\exp\!\left(\pi i\tau\,\operatorname{Tr}_{\mathbb Q}^{K}(h\mu\mu)\right).
$$

In this formula:

- the exponent $N/2$ is regarded as a complex number;
- the covolume $\operatorname{covol}(\operatorname{zmap}(\iota,L))$ is a real number, cast to a complex number;
- the sum is an infinite sum over all elements $\mu$ of the referenced submodule `tdualSub h L`;
- every trace value $\operatorname{Tr}_{\mathbb Q}^{K}(h\gamma\mu)$ and $\operatorname{Tr}_{\mathbb Q}^{K}(h\mu\mu)$ is rational and is cast to a complex number.

This declaration is a definition, not a theorem; it has no proof.
