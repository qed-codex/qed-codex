---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LeadComp.lean"
declarations: ["Formalism.GradedWeylDivisibility.leadingComponent"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3d19d5ca1f639775a3d5b0c40e17c728ef8ac96802ac125a82937336c255dcb1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial` and the scoped notation `MonomialOrder`. It is a `noncomputable section`. There are no ambient variables or assumptions stated once for all declarations. The only declaration in the module is a theorem; its proof uses classical logic.

## D1. `Formalism.GradedWeylDivisibility.leadingComponent`

The theorem has no explicit parameters. Its statement is the closed proposition `Formalism.GradedWeylDivisibility.LeadComp`.

Unfolded, the theorem asserts the following. For every type $R$ lying in `Type` with a commutative ring structure, for all natural numbers $r,n$, for every type $M$ lying in `Type` with an additive commutative monoid structure, for every function

$$
w : \operatorname{Fin} r \times \operatorname{Fin} n \to M,
$$

and for every polynomial

$$
f \in \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n, R),
$$

let

$$
d = (colLex\ r\ n).degree(f)
$$

be the degree of $f$ with respect to the monomial order `colLex r n`. Then

$$
(colLex\ r\ n).degree\!\left(
  \operatorname{weightedHomogeneousComponent}
    \bigl(w,\ \operatorname{Finsupp.weight} w\, d,\ f\bigr)
\right)
=
d.
$$

Here `weightedHomogeneousComponent w (Finsupp.weight w d) f` is the weighted homogeneous component of $f$ cut out by the weight function $w$ and by the total weight $\operatorname{Finsupp.weight} w\, d$ of the exponent vector $d$. Thus the assertion is that taking the weighted homogeneous component of $f$ at the weight of the leading colLex exponent does not change the colLex degree.

The proof proceeds by introducing the arbitrary ring, natural numbers, monoid, weight function, and polynomial, and then arguing by cases on whether $f=0$. If $f=0$, the equality is immediate by simplification.

Assume now $f\neq 0$, and put $d=(colLex\ r\ n).degree(f)$. The proof first shows that $d$ belongs to the support of the weighted homogeneous component of $f$ at weight $\operatorname{Finsupp.weight} w\, d$. Indeed, the coefficient of this component at $d$ is the coefficient of $f$ at $d$, because the defining weight condition holds reflexively. Since $d$ is the colLex degree of a nonzero polynomial, its coefficient in $f$ is nonzero. Therefore the weighted homogeneous component is nonzero.

Let

$$
e=(colLex\ r\ n).degree\!\left(
  \operatorname{weightedHomogeneousComponent}
    \bigl(w,\ \operatorname{Finsupp.weight} w\, d,\ f\bigr)
\right).
$$

From $d$ lying in the support of the component, the order lemma `le_degree` gives $d\le e$ in the colLex order.

For the reverse inequality, the proof uses that the component is nonzero, so its degree $e$ lies in its own support by `degree_mem_support`. Expanding the coefficient of the component at $e$ using `coeff_weightedHomogeneousComponent`, one sees that the coefficient cannot come from the zero branch of the weight condition; hence the weight condition holds and the coefficient of the original polynomial $f$ at $e$ is nonzero. Thus $e$ lies in the support of $f$. Applying `le_degree` to $f$ gives $e\le d$ in the colLex order.

Finally, $d\le e$ and $e\le d$ imply equality after applying the order embedding `toSyn`; injectivity of `toSyn` then gives

$$
e=d,
$$

which is exactly the desired equality of colLex degrees.
