---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockWeightOrth.lean"
declarations: ["Formalism.GradedWeylDivisibility.fischerInnerWeightOrthogonal_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4be8f92c6aac815ce8f5920223e4f8c9a2ac5b7bae47306264bc9a1392d10f78", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable section`, in the namespace `Formalism.GradedWeylDivisibility`, and it opens `MvPolynomial`. No ambient variables or assumptions are declared at the top level, and no new notation is introduced. The only declaration is the theorem below.

The proposition `Formalism.GradedWeylDivisibility.FockWeightOrth` quantifies over types `σ` and `M` in Lean’s `Type` (i.e. `Type 0`), with an `AddCommMonoid` instance on `M`. The polynomial coefficients are complex numbers. The theorem itself has no explicit parameters; its declared type is the proposition `FockWeightOrth`.

## D1. `Formalism.GradedWeylDivisibility.fischerInnerWeightOrthogonal_holds`

This theorem has declared type

$$
\texttt{Formalism.GradedWeylDivisibility.FockWeightOrth}.
$$

Spelled out, it asserts the following. For every type `σ`, every type `M` with an `AddCommMonoid` structure, every weight map $w : \sigma \to M$, every pair $\mu,\mu' : M$, and every pair of polynomials $f,g : \mathrm{MvPolynomial}(\sigma,\mathbb{C})$, if

1. $\mu \ne \mu'$,
2. $f$ is weighted homogeneous of weight $\mu$ with respect to $w$,
3. $g$ is weighted homogeneous of weight $\mu'$ with respect to $w$,

then

$$
\operatorname{fockF}(f,g)=0.
$$

Here `fockF` is `Formalism.REAL.fockF`, the Fock inner product defined by the finite sum over the support of $f$:

$$
\operatorname{fockF}(f,g)
=
\sum_{m \in \operatorname{supp} f}
f_m \,\overline{g_m}\,
\left(\prod_{k \in \operatorname{supp} m} (m_k)!\right),
$$

where the factorial product is regarded as a complex number.

The proof proceeds as follows. First it introduces the quantified data $\sigma,M,w,\mu,\mu',f,g$ and the assumptions $\mu\ne\mu'$, weighted homogeneity of $f$, and weighted homogeneity of $g$. It then unfolds `Formalism.REAL.fockF`, so the goal becomes a finite sum over $m\in\operatorname{supp} f$ equal to zero.

Using `Finset.sum_eq_zero`, it suffices to prove that each summand is zero. Fix $m\in\operatorname{supp} f$. The proof shows that $g$ has zero coefficient at $m$. Suppose instead that $g_m\ne0$. Since $m\in\operatorname{supp} f$, the support lemma `mem_support_iff` gives $f_m\ne0$. Applying the weighted-homogeneity hypothesis for $f$ to this nonzero coefficient shows that the weighted degree of the monomial $m$ is $\mu$. Applying the weighted-homogeneity hypothesis for $g$ to $g_m\ne0$ shows that the same weighted degree is $\mu'$. Hence $\mu=\mu'$, contradicting the hypothesis $\mu\ne\mu'$. Therefore $g_m=0$.

With $g_m=0$, the corresponding summand is zero: its complex conjugate is zero by `star_zero`, and the product vanishes by `mul_zero` and `zero_mul`. Since every summand over the support of $f$ is zero, the whole Fock inner product is zero. This proves `Formalism.GradedWeylDivisibility.FockWeightOrth`, and hence the theorem.
