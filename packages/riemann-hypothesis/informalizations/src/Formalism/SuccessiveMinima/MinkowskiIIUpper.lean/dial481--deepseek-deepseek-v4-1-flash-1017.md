---
module: "src/Formalism/SuccessiveMinima/MinkowskiIIUpper.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the upper half of Minkowski’s second theorem for a lattice in a finite-dimensional real normed vector space. The main result compares the Haar measure of a compact convex symmetric body, the product of its successive minima with respect to a discrete lattice, and the covolume of that lattice. The proof invokes an auxiliary upper-bound criterion together with a Minkowski core statement, the existence of vectors realizing the successive minima, and the existence of an adapted basis.

Let $E$ be a finite-dimensional real normed vector space equipped with a Borel measurable structure, let $\mu$ be an additive Haar measure on $E$, and let $L$ be a discrete full $\mathbb Z$-lattice in $E$, meaning a $\mathbb Z$-submodule of $E$ whose induced topology is discrete and whose $\mathbb R$-span is all of $E$. Put $d=\dim_{\mathbb R}E$. For a set $K\subseteq E$ and $i\in\mathbb N$, define
\[
\lambda_i(L,K)=\inf\{t\ge 0 : i\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap tK)\},
\]
where $tK=\{ty:y\in K\}$. This is the $i$-th successive minimum of $K$ with respect to $L$. Let $\mu_{\mathbb R}(K)$ denote the real-valued measure of $K$ determined by $\mu$, and let $\operatorname{covolume}_\mu(L)$ denote the covolume of $L$ with respect to $\mu$.

<!-- lean: Formalism.FN.minkowskiIIUpper -->
**Theorem 1 (Minkowski’s second theorem, upper bound).** Let $E$ be a finite-dimensional real normed vector space equipped with a Borel measurable structure, let $\mu$ be an additive Haar measure on $E$, and let $L$ be a discrete full $\mathbb Z$-lattice in $E$ (that is, a discrete $\mathbb Z$-submodule of $E$ with $\operatorname{span}_{\mathbb R}(L)=E$). Let $K\subseteq E$ be compact, convex over $\mathbb R$, symmetric in the sense that $x\in K$ implies $-x\in K$, and suppose that $0$ lies in the interior of $K$. Then
\[
\mu_{\mathbb R}(K)\prod_{i=1}^{d}\lambda_i(L,K)\le 2^d\operatorname{covolume}_\mu(L),
\]
where $d=\dim_{\mathbb R}E$.

Proof. First, the Minkowski core volume bound is established by applying the Minkowski core reduction to two previously proved box-lattice volume estimates: the level-monotonicity inequality and the scaling inequality. The proof then applies the auxiliary upper-bound criterion for Minkowski’s second theorem to three inputs: this Minkowski core volume bound, the existence of vectors realizing the successive minima, and the existence of an adapted lattice basis. The compactness, convexity, symmetry, and interior-point hypotheses are the geometric hypotheses under which the criterion is applied. The Borel structure makes the compact set $K$ measurable for the Haar measure, while the finite-dimensional real structure defines the dimension $d$ and the real spans occurring in the successive minima. The additive Haar measure and the discrete full $\mathbb Z$-lattice $L$ provide the measure and covolume data appearing in the inequality. Applying the criterion yields the displayed bound.
