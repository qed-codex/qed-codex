---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylRowStable.lean"
declarations: ["Formalism.GradedWeylDivisibility.dualWeylModuleRowActionStable"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "83cb9c7bd9d91791d1d3dd01282b1fb5dc9beaee982ed7c90665064c8dff2ab2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens `MvPolynomial`, is placed inside a `noncomputable section`, and works in the namespace `Formalism.GradedWeylDivisibility`. It declares no ambient variables, assumptions, local notation, or universe parameters. The sole declaration is a theorem with no explicit arguments. The coefficient ring occurring when the statement is unfolded is required to be a type in `Type`, not in an arbitrary universe; this is exactly as specified by the reference proposition `DualWeylRowStable`. The noncomputable section does not affect the statement of the theorem.

## D1. `Formalism.GradedWeylDivisibility.dualWeylModuleRowActionStable`

The theorem `Formalism.GradedWeylDivisibility.dualWeylModuleRowActionStable` has no explicit parameters and no hypotheses. Its conclusion is the proposition

$$
\texttt{DualWeylRowStable}.
$$

It is a theorem, not an instance.

For the proof, unfold the universal statement of `DualWeylRowStable`. Introduce an arbitrary coefficient ring $R$ of type `Type` with a commutative ring structure, natural numbers $r,n$, a weight function $\nu : \mathrm{Fin}\,n \to \mathbb{N}$, a matrix $g : \mathrm{Matrix}\,(\mathrm{Fin}\,r)\,(\mathrm{Fin}\,r)\,R$, a polynomial $f$ in $r n$ variables over $R$, and the hypothesis that $f$ belongs to `dualWeyl R r n ν`.

First rewrite the membership hypothesis and the membership goal using `rowst_mem_dualWeyl_iff`. This converts the hypothesis on $f$ into two pieces:

1. $f$ is weighted homogeneous with respect to `colW r n` and weight $\nu$;
2. for every pair $l,j : \mathrm{Fin}\,n$ with $l < j$, the transformation `colAddGen R l j` fixes $f$ in the sense that it equals the renaming by `some`.

The goal becomes the corresponding two assertions for `rowAct R g f`.

For the weighted-homogeneity part, apply `isWH_algHom` to the algebra homomorphism `rowAct R g`, using source and target weights both equal to `colW r n`. The required pointwise weighted-homogeneity condition for the images of the variables is supplied by `rowAct_X_isWH g`. Combined with the weighted-homogeneity hypothesis for $f$, this proves that `rowAct R g f` is weighted homogeneous with the same weight $\nu$.

For the invariance part, fix $l,j : \mathrm{Fin}\,n$ with $l < j$. One must prove

$$
\texttt{colAddGen R l j}\,(\texttt{rowAct R g f})
=
\texttt{rename some}\,(\texttt{rowAct R g f}).
$$

Use `colAddGen_rowAct` to move `colAddGen R l j` past `rowAct R g` on the left-hand side, producing

$$
\texttt{rowActO R g}\,(\texttt{colAddGen R l j f}).
$$

Use `rename_rowAct` to move `rename some` past `rowAct R g` on the right-hand side, producing

$$
\texttt{rowActO R g}\,(\texttt{rename some f}).
$$

Finally use the previously extracted invariance hypothesis for $f$, namely that `colAddGen R l j f = rename some f` for $l<j$, to identify the two sides.

Combining the weighted-homogeneity assertion and the invariance assertion gives membership of `rowAct R g f` in `dualWeyl R r n ν`, which is exactly the required conclusion.
