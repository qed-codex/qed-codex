---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/GroupAlgebraTraceIdempotentAndIrreducibleDegree.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The central result packages three facts about the complex group algebra of a finite group. First, the pairing of an idempotent group-algebra element against the character of a finite-dimensional complex representation is always a nonnegative integer. Second, an irreducible character takes a positive integer value at the identity, namely the dimension of a simple representation affording it. Third, the coefficient of the identity in the product of a group-algebra element with a certain explicitly defined convolution element is given by a simple scalar multiple of the same character pairing. The main idea is to evaluate the group-algebra element in a representation: an idempotent algebra element acts as an idempotent linear endomorphism, whose trace is the dimension of its image. The coefficient identity is a direct convolution computation.

Throughout, $G$ is a finite group, $1_G$ is its identity, and $\mathbb C[G]$ is its complex group algebra with basis $u_g$ for $g\in G$, so that $u_xu_y=u_{xy}$. Write an element $X\in\mathbb C[G]$ as $X=\sum_{g\in G}X_g u_g$. For a complex-valued function $f:G\to\mathbb C$, define

$$
Z_f=\frac{f(1_G)}{|G|}\sum_{g\in G} f(g^{-1})u_g
$$

and

$$
\mathcal T_f(X)=\sum_{g\in G} X_g f(g).
$$

We identify a natural number with its image in $\mathbb C$ whenever it occurs as a complex value.

For a finite-dimensional complex representation $V$ of a group, let $\rho_V$ denote its action and let

$$
\chi_V(g)=\operatorname{tr}_V(\rho_V(g))
$$

be its character. The representation extends to an algebra homomorphism, also denoted $\rho_V$, from the group algebra to $\operatorname{End}_{\mathbb C}(V)$. A complex-valued function $\theta$ on a group is called a character if it is equal to $\chi_V$ for some finite-dimensional complex representation $V$. It is called an irreducible character if such a representation can be chosen simple, meaning nonzero with no proper nonzero invariant subspace.

<!-- lean: GlobalTheory.GLq.TrIdem.zOf_coeff -->
**Lemma 1.** Let $f:G\to\mathbb C$ and $y\in G$. The coefficient of $u_y$ in $Z_f$ is

$$
\frac{f(1_G)}{|G|}\,f(y^{-1}).
$$

Indeed, $Z_f$ is the finite sum $\sum_{g\in G}\frac{f(1_G)}{|G|}f(g^{-1})u_g$, so the coefficient of the basis element $u_y$ is the term with $g=y$.

<!-- lean: GlobalTheory.GLq.TrIdem.coeff_mul_zOf_one -->
**Lemma 2.** Let $B\in\mathbb C[G]$ and $f:G\to\mathbb C$. The coefficient of $u_{1_G}$ in $BZ_f$ is

$$
\frac{f(1_G)}{|G|}\,\mathcal T_f(B).
$$

Write $B=\sum_{x\in G}B_xu_x$. Since $u_xu_z=u_{xz}$, the product $u_xu_z$ contributes to the identity coefficient exactly when $xz=1_G$, that is, when $z=x^{-1}$. By Lemma 1, the coefficient of $u_{x^{-1}}$ in $Z_f$ is $\frac{f(1_G)}{|G|}f((x^{-1})^{-1})=\frac{f(1_G)}{|G|}f(x)$. Summing over $x$ gives

$$
\sum_{x\in G}B_x\frac{f(1_G)}{|G|}f(x)
=\frac{f(1_G)}{|G|}\sum_{x\in G}B_xf(x)
=\frac{f(1_G)}{|G|}\mathcal T_f(B).
$$

<!-- lean: GlobalTheory.GLq.TrIdem.trace_asAlgebraHom -->
**Lemma 3.** Let $U$ be a finite-dimensional complex representation of $G$ with character $\chi_U$, and let $C\in\mathbb C[G]$. Then

$$
\operatorname{tr}_U(\rho_U(C))=\mathcal T_{\chi_U}(C).
$$

Write $C=\sum_{g\in G}C_gu_g$. Since $\rho_U$ is an algebra homomorphism,

$$
\rho_U(C)=\sum_{g\in G}C_g\rho_U(g).
$$

By linearity of the trace,

$$
\operatorname{tr}_U(\rho_U(C))
=\sum_{g\in G}C_g\operatorname{tr}_U(\rho_U(g))
=\sum_{g\in G}C_g\chi_U(g)
=\mathcal T_{\chi_U}(C).
$$

<!-- lean: GlobalTheory.GLq.TrIdem.tr_idem_nat -->
**Lemma 4.** Let $A\in\mathbb C[G]$ satisfy $A^2=A$, and let $\chi$ be a character of $G$. Then there exists a natural number $m$ such that

$$
\mathcal T_\chi(A)=m.
$$

Choose a finite-dimensional complex representation $V$ of $G$ with character $\chi$, and set $F=\rho_V(A)$. Since $A^2=A$ and $\rho_V$ is an algebra homomorphism, $F^2=F$. For an idempotent endomorphism $F$, one has the direct-sum decomposition

$$
V=\operatorname{im}F\oplus\ker F,
$$

with $F$ acting as the identity on $\operatorname{im}F$ and as zero on $\ker F$. Hence

$$
\operatorname{tr}_V(F)=\dim\operatorname{im}F,
$$

which is a nonnegative integer. By Lemma 3,

$$
\mathcal T_\chi(A)=\operatorname{tr}_V(\rho_V(A))=\operatorname{tr}_V(F)=\dim\operatorname{im}F.
$$

Thus $m=\dim\operatorname{im}F$ works.

<!-- lean: GlobalTheory.GLq.TrIdem.irr_one_pos -->
**Lemma 5.** Let $H$ be a group, and let $\psi$ be an irreducible character of $H$. Then there exists a positive integer $d$ such that

$$
\psi(1_H)=d.
$$

Choose a simple finite-dimensional complex representation $W$ of $H$ with character $\psi$. At the identity, $\rho_W(1_H)$ is the identity map on $W$, so

$$
\psi(1_H)=\operatorname{tr}_W(\mathrm{id}_W)=\dim W.
$$

A simple representation is nonzero, so the zero-dimensional representation is excluded; therefore $\dim W>0$. Taking $d=\dim W$ gives the claim.

<!-- lean: GlobalTheory.GLq.trIdem -->
**Theorem.** Let $G$ be a finite group, let $D\in\mathbb C[G]$, and let $\phi:G\to\mathbb C$. Then:

1. If $D^2=D$ and $\phi$ is a character, then there exists a natural number $q$ such that
   

$$
\mathcal T_\phi(D)=q.
$$

2. If $\phi$ is an irreducible character, then there exists a positive integer $d$ such that
   

$$
\phi(1_G)=d.
$$

3. The coefficient of $u_{1_G}$ in $DZ_\phi$ is
   

$$
\frac{\phi(1_G)}{|G|}\,\mathcal T_\phi(D).
$$

The first assertion is Lemma 4 applied to $D$ and $\phi$. The second assertion is the finite-group case of Lemma 5 applied to $\phi$. The third assertion is Lemma 2 applied to $B=D$ and $f=\phi$.
