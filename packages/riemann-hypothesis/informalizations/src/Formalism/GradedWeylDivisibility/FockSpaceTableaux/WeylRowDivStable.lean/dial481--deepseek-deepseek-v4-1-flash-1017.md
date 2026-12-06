---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/WeylRowDivStable.lean"
declarations: ["Formalism.GradedWeylDivisibility.weylModuleRowDividedPowerStable"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5cb30797615c249c299481e8edea7f78638504f3602e970d3ac63c20b2a48bfc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a `noncomputable section` in the namespace `Formalism.GradedWeylDivisibility`, and it opens `MvPolynomial`. No global variables, assumptions, or notation are introduced outside the listed declaration. The only listed declaration is a theorem whose type is the proposition `Formalism.GradedWeylDivisibility.WeylRowDivStable`.

The proposition `WeylRowDivStable` quantifies over a commutative ring whose carrier is a type in `Type` (universe level 0), not an arbitrary universe `Type u`. All other quantified data are natural numbers, functions into natural numbers, finite index types, and multivariate polynomials over that ring.

## D1. `Formalism.GradedWeylDivisibility.weylModuleRowDividedPowerStable`

This theorem has no explicit parameters. Its statement is exactly that the proposition `Formalism.GradedWeylDivisibility.WeylRowDivStable` holds.

Expanded, the theorem says: for every commutative ring `R` with carrier in `Type`, every natural numbers `r n`, every proof `hn : n ≤ r`, every weight `ν : Fin n → ℕ`, every row indices `a b : Fin r`, every natural number `k`, and every polynomial

$$
f \in \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n, R),
$$

if $f$ belongs to the Weyl module `weyl R r n hn ν`, then the row-divided power `rowDiv R a b k f` also belongs to `weyl R r n hn ν`.

There is no hypothesis `a < b` and no hypothesis `1 ≤ k`; the theorem is unconditional with respect to those inequalities. The terms `weyl`, `rowDiv`, `hw`, and `applyWord` are the corresponding definitions from the reference material.

Proof. The proof first uses two private auxiliary facts. For fixed `a b k`, `rowDiv R a b k` is additive:

$$
\operatorname{rowDiv}(f+g)=\operatorname{rowDiv}(f)+\operatorname{rowDiv}(g),
$$

and it is compatible with scalar multiplication:

$$
\operatorname{rowDiv}(c \cdot f)=c\cdot \operatorname{rowDiv}(f)
$$

for $c : R$. These two facts are obtained by unfolding the definition of `rowDiv` and using that `rowGen` is an algebra homomorphism, so it preserves addition and scalar multiplication, together with the corresponding additivity and scalar compatibility of `Polynomial.coeff`.

Using these two auxiliary facts, the proof forms the $R$-linear endomorphism

$$
L : \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n, R)
  \to \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n, R)
$$

whose underlying function is `rowDiv R a b k`.

The key step is to show that `weyl R r n hn ν` is contained in the preimage of itself under `L`. Since `weyl` is defined as the $R$-span of the range of `applyWord` applied to `hw R hn ν`, it suffices by `Submodule.span_le` to check the spanning generators. For a list `w` of triples in `Fin r × Fin r × ℕ`, the generator is `applyWord w (hw R hn ν)`. Its image under `L` is

$$
\operatorname{rowDiv} a b k \bigl(\operatorname{applyWord} w (\operatorname{hw})\bigr)
=
\operatorname{applyWord} \bigl((a,b,k)::w\bigr) (\operatorname{hw}),
$$

because `applyWord` folds `rowDiv` over the list from right to left. The right-hand side is again one of the spanning generators of the same Weyl module. Hence every generator maps into `weyl R r n hn ν`, and therefore the whole Weyl module is mapped into itself by `L`.

Finally, given $f \in \text{weyl}$, the containment just proved gives `rowDiv R a b k f ∈ weyl R r n hn ν`, which is the desired conclusion.
