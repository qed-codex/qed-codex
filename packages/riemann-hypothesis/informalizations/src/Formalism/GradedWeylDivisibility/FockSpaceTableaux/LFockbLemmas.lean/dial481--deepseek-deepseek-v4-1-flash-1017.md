---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LFockbLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.LFockb_fockF_self"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b5ec09cf1f04f14a2264d69a46d09044fa0863efca70b19a163a5f40ff3d6f39", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works in a noncomputable section. It opens the multivariate polynomial namespace `MvPolynomial`, works inside the namespace `Formalism.GradedWeylDivisibility`, and makes available the function `Formalism.REAL.fockF`.

The only ambient type parameter occurring in the declaration is an arbitrary universe-polymorphic type $\sigma$; it is not restricted to lie in `Type`. The coefficient field is $\mathbb C$. For a type $\sigma$, the polynomials considered are multivariate polynomials $\operatorname{MvPolynomial} \sigma \mathbb C$, with variables indexed by $\sigma$ and coefficients in $\mathbb C$.

No global hypotheses or variables other than those appearing in the declaration are introduced.

---

## D1. `Formalism.GradedWeylDivisibility.LFockb_fockF_self`

This is a theorem (a lemma). Its parameters are:

- an implicit type parameter $\sigma$, of universe-polymorphic type `Type*`;
- an explicit polynomial parameter $f : \operatorname{MvPolynomial} \sigma \mathbb C$.

There are no additional assumptions.

The theorem states that

$$
\operatorname{fockF}(f,f)
=
\left(
\sum_{m\in \operatorname{supp}(f)}
\operatorname{normSq}(f_m)\,
\left(\prod_{k\in \operatorname{supp}(m)} (m(k))!\right)
\right)_{\mathbb C},
$$

where:

- $f_m$ is the coefficient of $f$ at the exponent vector $m : \sigma \to \mathbb N$ with finite support;
- $\operatorname{supp}(f)$ is the finite set of exponent vectors with nonzero coefficient;
- $\operatorname{normSq} : \mathbb C \to \mathbb R$ is the real-valued squared norm;
- $m(k)$ is the natural-number exponent of the variable $k$;
- the product $\prod_{k\in \operatorname{supp}(m)} (m(k))!$ is computed in $\mathbb N$ and then regarded as a real number;
- the sum is computed in $\mathbb R$;
- the final notation $(\,\cdot\,)_{\mathbb C}$ is the coercion from $\mathbb R$ to $\mathbb C$.

Equivalently, the right-hand side is the complex number obtained by coercing to $\mathbb C$ the real number

$$
\sum_{m\in \operatorname{supp}(f)}
\operatorname{normSq}(f_m)
\left(\prod_{k\in \operatorname{supp}(m)} (m(k))!\right).
$$

The proof proceeds as follows. First it unfolds the definition of `Formalism.REAL.fockF`, so that the left-hand side becomes the finite sum over $m\in\operatorname{supp}(f)$ of

$$
f_m \,\overline{f_m}\,
\left(\prod_{k\in\operatorname{supp}(m)} (m(k))!\right)
$$

regarded as a complex number. Then it rewrites the coercion of the real sum on the right-hand side using `Complex.ofReal_sum`, moving the real-to-complex coercion inside the finite sum. It applies `Finset.sum_congr` with the identity on the index set, reducing the equality to a termwise equality for each $m\in\operatorname{supp}(f)$.

For each term, the proof rewrites the coercion of the real product using `Complex.ofReal_mul`. It identifies the complex coercion of `Complex.normSq(f.coeff m)` with the product of the coefficient and its complex conjugate, using `Complex.normSq_eq_conj_mul_self`. It then uses commutativity of complex multiplication to place the coefficient and its conjugate in the order appearing in `Formalism.REAL.fockF`. Finally, it normalizes the natural-number casts with `push_cast`, after which the two sides are definitionally equal and the proof finishes by reflexivity.
