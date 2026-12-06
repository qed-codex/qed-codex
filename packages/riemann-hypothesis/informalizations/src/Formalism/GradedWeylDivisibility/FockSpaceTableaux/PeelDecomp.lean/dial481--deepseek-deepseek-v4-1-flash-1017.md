---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/PeelDecomp.lean"
declarations: ["Formalism.GradedWeylDivisibility.peelDecomposition"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0113aecc5092dee26560ce807a9747d4b04e8dd1f9181dca1ce35c02f5179eca", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the multivariate-polynomial namespace, is placed in a `noncomputable section`, and works inside the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or hypotheses declared once for the whole module. The only declaration is a theorem, and it has no universe parameters of its own. The proposition it proves quantifies over a commutative ring whose carrier lies in Lean’s `Type` (not an arbitrary universe). The theorem is not an instance.

## D1. `Formalism.GradedWeylDivisibility.peelDecomposition`

The theorem has type exactly `Formalism.GradedWeylDivisibility.PeelDecomp`. Unfolded, it states the following.

Let $B$ be a commutative ring whose underlying type lies in `Type`. Let $r,n$ be natural numbers, let $l,j$ be elements of $\operatorname{Fin} n$, and assume $l \ne j$. Let $a_0$ be an element of $\operatorname{Fin} r$. Let $\omega$ be a finitely supported function from $\operatorname{Fin} r \times \operatorname{Fin} n$ to $\mathbb{N}$. Let $g$ be a multivariate polynomial over $B$ in variables indexed by $\operatorname{Fin} r \times \operatorname{Fin} n$. Assume that $g$ is weighted homogeneous for the weight map `Formalism.GradedWeylDivisibility.pairW l j` with weight $\omega$, i.e. it satisfies `MvPolynomial.IsWeightedHomogeneous` for that weight map and weight. Then, in the polynomial ring,

$$
g
=
\sum_{k=0}^{\omega(a_0,l)}
X_{(a_0,l)}^{\,k}\,
X_{(a_0,j)}^{\,\omega(a_0,l)-k}\,
\operatorname{peel}(l,j,a_0,k,g).
$$

Here the sum is over the natural numbers $k$ in the finite range $0,\ldots,\omega(a_0,l)$, the exponent subtraction is natural-number subtraction (and inside the range it is the ordinary difference), and $\operatorname{peel}$ is the reference definition `Formalism.GradedWeylDivisibility.peel`.

### Proof

The proof introduces the commutative ring $B$, the natural numbers $r,n$, the indices $l,j$, the inequality $l\ne j$, the index $a_0$, the weight $\omega$, the polynomial $g$, and the weighted-homogeneity hypothesis for $g$.

First, it establishes that for every monomial $m$ occurring in the support of $g$,

$$
m(a_0,l)+m(a_0,j)=\omega(a_0,l).
$$

Indeed, a monomial in the support has nonzero coefficient. Weighted homogeneity therefore says that the weight of that monomial under `Formalism.GradedWeylDivisibility.pairW l j` equals $\omega$. Evaluating this equality at the coordinate $(a_0,l)$ and using the reference lemma `Formalism.GradedWeylDivisibility.lcpeel_weight_apply` with $l\ne j$ gives exactly the displayed sum identity.

Second, for each natural number $k$, the proof shows the termwise identity

$$
X_{(a_0,l)}^{\,k}\,
X_{(a_0,j)}^{\,\omega(a_0,l)-k}\,
\operatorname{peel}(l,j,a_0,k,g)
=
\sum_{\substack{m\in \operatorname{supp}(g)\\ m(a_0,l)=k}}
\operatorname{monomial}\bigl(m,\operatorname{coeff}_m(g)\bigr).
$$

To prove this, it unfolds the definition of `peel`, distributes multiplication over the finite sum using `Finset.mul_sum`, and multiplies the monomials using `MvPolynomial.X_pow_eq_monomial`, `MvPolynomial.monomial_mul`, and `one_mul`. For each monomial $m$ in the filtered support, the filter gives $m(a_0,l)=k$, and the first identity gives $m(a_0,j)=\omega(a_0,l)-k$. A coordinatewise case check on $\operatorname{Fin} r\times \operatorname{Fin} n$ then shows that the exponent vector of the product is exactly $m$. The cases are: the first coordinate equals $a_0$ or not; and, when it equals $a_0$, the second coordinate equals $l$, equals $j$, or equals neither. The hypothesis $l\ne j$ separates the $l$- and $j$-cases.

Third, the proof rewrites the desired sum over $k$ using this termwise identity, producing a double sum over $k$ and over the monomials in the support with $m(a_0,l)=k$. It then observes that the map sending a monomial $m$ to $m(a_0,l)$ sends the support of $g$ into the finite range $0,\ldots,\omega(a_0,l)$, because the first identity implies $m(a_0,l)\le \omega(a_0,l)$. Applying `Finset.sum_fiberwise_of_maps_to` to this map and to the monomial terms identifies the double sum with the single sum over the support of $g$.

Finally, the standard identity `MvPolynomial.as_sum` expresses $g$ as the sum over its support of its monomial terms. Combining the fiberwise-sum identity with that expression gives exactly

$$
g
=
\sum_{k=0}^{\omega(a_0,l)}
X_{(a_0,l)}^{\,k}\,
X_{(a_0,j)}^{\,\omega(a_0,l)-k}\,
\operatorname{peel}(l,j,a_0,k,g),
$$

which is the conclusion.
