---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylSat.lean"
declarations: ["Formalism.GradedWeylDivisibility.dualWeylModuleSaturated"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4b45a60e17e50bf8a18ef8bdcd1947b50fffbf67ef8bb34da7d9cbd2e5aab290", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a `noncomputable` section. It opens the namespace `MvPolynomial` and works inside the namespace `Formalism.GradedWeylDivisibility`.

There are no ambient variables or hypotheses declared once for all declarations. The single theorem below is a closed proof of the proposition `Formalism.GradedWeylDivisibility.DualWeylSat`; all of its quantifiers are internal to that proposition. In particular, the ring variable in `DualWeylSat` is required to be a type in `Type` (the base universe), not a type in an arbitrary universe.

---

## D1. `Formalism.GradedWeylDivisibility.dualWeylModuleSaturated`

This theorem has no explicit parameters. Its statement is exactly

$$
\texttt{DualWeylSat}.
$$

Unfolding `DualWeylSat`, the theorem states the following.

Let $R$ be a commutative ring which is a domain, with $R$ lying in the base universe `Type`. Let $r,n$ be natural numbers, let $\nu:\operatorname{Fin} n\to\mathbb N$ be a weight vector, let $c\in R$, and let

$$
f\in R[x_{a,s}\mid a\in\operatorname{Fin} r,\ s\in\operatorname{Fin} n]
=
\operatorname{MvPolynomial}(\operatorname{Fin} r\times\operatorname{Fin} n,R).
$$

If $c\ne 0$ and $c\cdot f$ belongs to the submodule

$$
\texttt{dualWeyl}\ R\ r\ n\ \nu,
$$

then $f$ itself belongs to $\texttt{dualWeyl}\ R\ r\ n\ \nu$.

Equivalently, the theorem says that for every domain $R$, every weight vector $\nu$, and every nonzero scalar $c\in R$, the submodule `dualWeyl R r n ν` is saturated with respect to multiplication by $c$: if $c f$ lies in it, then $f$ lies in it.

### Proof description

The proof introduces $R$, its commutative-ring and domain structures, $r,n,\nu,c,f$, the hypothesis $h_c:c\ne0$, and the hypothesis

$$
h_{cf}: c\cdot f\in \texttt{dualWeyl}\ R\ r\ n\ \nu.
$$

It then rewrites both $h_{cf}$ and the goal using the characterization `Formalism.GradedWeylDivisibility.lsat_mem_dualWeyl`. According to that characterization, membership in `dualWeyl R r n ν` is equivalent to the conjunction of two conditions:

1. the polynomial is weighted homogeneous with respect to the column weight function `colW r n` and total weight $\nu$;
2. for every pair $l,j:\operatorname{Fin} n$ with $l<j$, the algebra homomorphism `colAddGen R l j` fixes the polynomial after applying the variable map `some`, i.e.
   

$$
\texttt{colAddGen}\ R\ l\ j\ f
   =
   \texttt{rename some}\ f.
$$

From $h_{cf}$, the proof obtains the weighted-homogeneity condition for $c\cdot f$ and the column-invariance condition for $c\cdot f$.

For weighted homogeneity of $f$, consider any exponent vector $d$. If the coefficient of $f$ at $d$ is nonzero, then the corresponding coefficient of $c\cdot f$ is $c$ times that coefficient, hence is nonzero because $c\ne0$ and the original coefficient is nonzero. Applying the weighted-homogeneity of $c\cdot f$ to this nonzero coefficient gives the required weighted-degree condition for $d$. Thus $f$ is weighted homogeneous with weight $\nu$.

For the column condition, fix $l,j:\operatorname{Fin} n$ with $l<j$. The hypothesis gives

$$
\texttt{colAddGen}\ R\ l\ j\ (c\cdot f)
=
\texttt{rename some}\ (c\cdot f).
$$

The proof rewrites $c\cdot f$ as $C(c)\cdot f$, where $C(c)$ is the constant polynomial. Since both `colAddGen R l j` and `rename some` are $R$-algebra homomorphisms, applying them to the product gives

$$
C(c)\cdot \texttt{colAddGen}\ R\ l\ j\ f
=
C(c)\cdot \texttt{rename some}\ f.
$$

Because $R$ is a domain, the polynomial ring over $R$ has no zero divisors. Also $C(c)\ne0$ since $c\ne0$. Cancelling the nonzero left factor $C(c)$ yields

$$
\texttt{colAddGen}\ R\ l\ j\ f
=
\texttt{rename some}\ f.
$$

Thus the second condition holds for $f$.

Combining the weighted-homogeneity condition and the column-invariance condition, and applying `lsat_mem_dualWeyl` again, gives

$$
f\in \texttt{dualWeyl}\ R\ r\ n\ \nu.
$$

This completes the proof that `DualWeylSat` holds.
