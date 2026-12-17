---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockSubAdj.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $\sigma$ be a finite index set, and let $\mathbb C[X_i:i\in\sigma]$ be the polynomial ring in the variables $X_i$. For a multi-index $\alpha:\sigma\to\mathbb N$, write $X^\alpha=\prod_i X_i^{\alpha_i}$ and $\alpha!=\prod_i \alpha_i!$. If $f=\sum_\alpha f_\alpha X^\alpha$, the Fock pairing is
\[
\langle f,g\rangle_{\mathrm F}
=
\sum_{\alpha} f_\alpha\,\overline{g_\alpha}\,\alpha! .
\]
It is complex-linear in the first argument and conjugate-linear in the second.

For a complex matrix $U=(U_{ij})_{i,j\in\sigma}$, let $S_U$ be the algebra endomorphism of $\mathbb C[X_i:i\in\sigma]$ determined by
\[
S_U(X_i)=\sum_{j\in\sigma} U_{ij}X_j .
\]
Thus $S_U(f)$ is the polynomial obtained by substituting the linear forms $\sum_j U_{ij}X_j$ for the variables $X_i$. Let $U^\dagger$ denote the conjugate transpose of $U$, so $(U^\dagger)_{ij}=\overline{U_{ji}}$. Also let $\partial_i$ be the formal partial derivative with respect to $X_i$.

The central idea is that, with respect to the Fock pairing, multiplication by $X_i$ is adjoint to $\partial_i$: for all polynomials $h$ and $g$,
\[
\langle X_i h,g\rangle_{\mathrm F}
=
\langle h,\partial_i g\rangle_{\mathrm F}.
\]
Indeed, the coefficient of $X^\alpha$ in $\partial_i g$ is $(\alpha_i+1)g_{\alpha+e_i}$, so the factorial weights make the two sides equal. The main theorem extends this one-variable adjointness to the whole substitution $S_U$.

<!-- lean: Formalism.GradedWeylDivisibility.LFocks_subAdj -->
**Theorem 1 (Adjointness of substitution).** Let $\sigma$ be a finite set, let $U$ be a complex matrix indexed by $\sigma$, and let $f,g\in\mathbb C[X_i:i\in\sigma]$. Then
\[
\langle S_U f,g\rangle_{\mathrm F}
=
\langle f,S_{U^\dagger}g\rangle_{\mathrm F}.
\]
Equivalently, the adjoint of $S_U$ with respect to the Fock pairing is $S_{U^\dagger}$.

*Proof.* We prove the identity by induction on $f$, with $g$ arbitrary throughout.

For the base case, let $f=c$ be a constant polynomial. Then $S_U(c)=c$, and the constant term of $S_{U^\dagger}g$ equals the constant term $g_0$ of $g$, because every substituted variable has zero constant term. Hence
\[
\langle S_U c,g\rangle_{\mathrm F}
=
c\,\overline{g_0}
=
\langle c,S_{U^\dagger}g\rangle_{\mathrm F}.
\]

For the additive step, suppose the identity holds for $p$ and for $q$. Using complex-linearity in the first argument,
\[
\langle S_U(p+q),g\rangle_{\mathrm F}
=
\langle S_U p,g\rangle_{\mathrm F}
+
\langle S_U q,g\rangle_{\mathrm F}
=
\langle p,S_{U^\dagger}g\rangle_{\mathrm F}
+
\langle q,S_{U^\dagger}g\rangle_{\mathrm F}
=
\langle p+q,S_{U^\dagger}g\rangle_{\mathrm F}.
\]

For the multiplicative step, assume the identity holds for $p$ and every second argument. Fix $i\in\sigma$ and test $f=pX_i$. For arbitrary $h$, we use
\[
\partial_i(S_{U^\dagger}h)
=
\sum_{j\in\sigma}\overline{U_{ij}}\,S_{U^\dagger}(\partial_j h),
\]
which follows from the chain rule and the entries of $U^\dagger$. On one hand,
\[
\begin{aligned}
\langle S_U(pX_i),h\rangle_{\mathrm F}
&=
\sum_{j\in\sigma} U_{ij}\,
\langle X_j S_U p,h\rangle_{\mathrm F} \\
&=
\sum_{j\in\sigma} U_{ij}\,
\langle S_U p,\partial_j h\rangle_{\mathrm F} \\
&=
\sum_{j\in\sigma} U_{ij}\,
\langle p,S_{U^\dagger}(\partial_j h)\rangle_{\mathrm F},
\end{aligned}
\]
where the last equality is the induction hypothesis applied to $p$ with second argument $\partial_j h$. On the other hand,
\[
\begin{aligned}
\langle pX_i,S_{U^\dagger}h\rangle_{\mathrm F}
&=
\langle p,\partial_i(S_{U^\dagger}h)\rangle_{\mathrm F} \\
&=
\sum_{j\in\sigma}
\overline{\overline{U_{ij}}}\,
\langle p,S_{U^\dagger}(\partial_j h)\rangle_{\mathrm F} \\
&=
\sum_{j\in\sigma}
U_{ij}\,
\langle p,S_{U^\dagger}(\partial_j h)\rangle_{\mathrm F},
\end{aligned}
\]
using conjugate-linearity in the second argument. The two expressions are equal. Since constants, sums, and products by variables generate the polynomial ring, induction proves the identity for all $f,g$. $\square$

<!-- lean: Formalism.GradedWeylDivisibility.fischerInnerSubstitutionAdjoint -->
**Theorem 2 (Universal adjointness property).** For every finite index set $\sigma$, every complex matrix $U$ indexed by $\sigma$, and all polynomials $f,g\in\mathbb C[X_i:i\in\sigma]$, one has
\[
\langle S_U f,g\rangle_{\mathrm F}
=
\langle f,S_{U^\dagger}g\rangle_{\mathrm F}.
\]
Thus substitution by $U$ and substitution by the conjugate transpose $U^\dagger$ are adjoint with respect to the Fock pairing.

This is exactly the quantified form of Theorem 1.
