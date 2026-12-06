---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/ColumnLexBideterminant.lean"
declarations: ["Formalism.GradedWeylDivisibility.columnLexBideterminant_of_initialMinor"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bf9faf4e01ed9117140e6ed53ddc005190d5318f5af1594c01f8f65e23bfa4a6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a noncomputable section inside the namespace `Formalism.GradedWeylDivisibility`. It has `open MvPolynomial` and `open scoped MonomialOrder`. There are no ambient variables, typeclass assumptions, or local notations declared once for all declarations. The module contains only the theorem described below, so there are no definitions or instances in this module.

The theorem is an implication between two propositions, `Formalism.GradedWeylDivisibility.ColLexInitMinor` and `Formalism.GradedWeylDivisibility.ColumnLexBideterminant`, both from the reference material. The theorem itself has no universe parameters. When its conclusion `ColumnLexBideterminant` is unfolded, the quantified ring `R` is a type in `Type` (the default universe `Type 0`), not a type in an arbitrary universe; it is equipped with `CommRing R` and `Nontrivial R`.

## D1. `Formalism.GradedWeylDivisibility.columnLexBideterminant_of_initialMinor`

This theorem has one explicit hypothesis `h : Formalism.GradedWeylDivisibility.ColLexInitMinor` and concludes `Formalism.GradedWeylDivisibility.ColumnLexBideterminant`. Thus its exact statement is the implication

$$
\texttt{ColLexInitMinor} \longrightarrow \texttt{ColumnLexBideterminant}.
$$

There are no other explicit or implicit parameters.

**Proof.** Assume `ColLexInitMinor`. To prove `ColumnLexBideterminant`, fix a type $R$ in `Type` with commutative ring and nontrivial instances, natural numbers $r,n,K$, a size function $sz : \mathrm{Fin}\,K \to \mathbb{N}$, a proof $hsz$ that $sz(k) \le n$ for every $k$, a family of row maps $I_k : \mathrm{Fin}(sz(k)) \to \mathrm{Fin}\,r$, and a proof that every $I_k$ is strictly monotone.

For each $k$, apply the hypothesis `h` to the initial minor determined by $I_k$ and $hsz(k)$. The second conjunct of `h` gives that the `colLex r n` leading coefficient of this initial minor is $1$. Therefore each such leading coefficient is regular, using `isRegular_one` after rewriting it to $1$. This produces the regularity hypothesis needed for products.

The proof then establishes the two conjuncts of `ColumnLexBideterminant`.

1. For the degree statement, expand `bideterminant` as the product over $k$ of the initial minors, and expand `bidetExp` as the corresponding sum of the individual exponents. Since all leading coefficients of the factors are regular, apply `MonomialOrder.degree_prod_of_regular` to rewrite the degree of the product as the sum of the degrees of the factors. The first conjunct of `h` identifies each factor’s degree with the corresponding summand in `bidetExp`. A finite sum congruence over all $k$ then proves the required equality.

2. For the leading-coefficient statement, use the same regularity result together with `MonomialOrder.leadingCoeff_prod_of_regular` to rewrite the leading coefficient of the product as the product of the leading coefficients of the factors. Each factor has leading coefficient $1$, so the finite product is $1$ by `Finset.prod_eq_one`.

Combining these two equalities proves `ColumnLexBideterminant`.
