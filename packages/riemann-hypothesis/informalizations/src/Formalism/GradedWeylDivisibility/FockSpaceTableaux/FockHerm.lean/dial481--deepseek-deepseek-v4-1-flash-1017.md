---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockHerm.lean"
declarations: ["Formalism.GradedWeylDivisibility.fischerInnerConjSymm_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "867455056e2cb068558f809ca7f11beb7a1d99efec751f982f6ef825baef82e8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable section`. It opens the `MvPolynomial` namespace, and all declarations are placed in the namespace `Formalism.GradedWeylDivisibility`.

There are no ambient variables, no global hypotheses, and no additional notation introduced by this module. The only declaration is a theorem with no explicit parameters.

The proposition used in the theorem, `Formalism.GradedWeylDivisibility.FockHerm`, involves types $\sigma$ lying in `Type` (universe $0$), complex multivariate polynomials $MvPolynomial\,\sigma\,\mathbb{C}$, and the complex-valued pairing `Formalism.REAL.fockF`.

## D1. `Formalism.GradedWeylDivisibility.fischerInnerConjSymm_holds`

This theorem has no explicit hypotheses and proves the proposition

$$
\texttt{Formalism.GradedWeylDivisibility.FockHerm}.
$$

Equivalently, unfolding the referenced definition of `FockHerm`, the theorem states that for every type $\sigma$ in `Type`, and for every pair of complex multivariate polynomials

$$
f,g \in MvPolynomial\,\sigma\,\mathbb{C},
$$

one has

$$
\operatorname{fockF}(g,f)
=
\operatorname{star}\bigl(\operatorname{fockF}(f,g)\bigr),
$$

where `star` is complex conjugation on $\mathbb{C}$.

In the proof, one introduces arbitrary $\sigma$, $f$, and $g$, and then applies the earlier theorem
`Formalism.REAL.fischerInner_eq_star` to the ordered pair $(g,f)$. That result gives

$$
\operatorname{fockF}(g,f)
=
\operatorname{star}\bigl(\operatorname{fockF}(f,g)\bigr),
$$

which is exactly the goal. No other results are used.
