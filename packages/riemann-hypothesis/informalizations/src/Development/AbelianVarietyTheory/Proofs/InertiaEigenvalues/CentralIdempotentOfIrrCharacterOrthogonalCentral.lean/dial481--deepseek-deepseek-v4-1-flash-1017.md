---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CentralIdempotentOfIrrCharacterOrthogonalCentral.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview
Let $G$ be a finite group. The main result is an orthogonality theorem for the central idempotents $Z_\chi$ in the complex group algebra $\mathbb{C}[G]$ of irreducible characters $\chi$ of $G$. For an irreducible character $\chi$, define the group-algebra element
$$Z_\chi=\sum_{g\in G}\frac{\chi(e_G)}{|G|}\chi(g^{-1})u_g,$$
where $u_g$ is the standard basis element corresponding to $g$. The theorem states that $Z_\chi$ is a central idempotent, that distinct irreducible characters give orthogonal idempotents, and that the normalized character pairing is orthonormal. The central idea is the usual Fourier decomposition of the finite group algebra over $\mathbb{C}$ into character idempotents.

## Definitions and notation
Let $G$ be a finite group, let $e_G$ be its identity, and put $N=|G|$. Let $\mathbb{C}[G]$ be the complex group algebra with basis elements $u_g$ for $g\in G$ and multiplication $u_g u_h=u_{gh}$.

For a function $f:G\to\mathbb{C}$, define
$$A(f)=\sum_{g\in G} f(g)u_g.$$
For any function $\chi:G\to\mathbb{C}$, define
$$\eta_\chi(g)=\frac{\chi(e_G)}{N}\chi(g^{-1}),\qquad Z_\chi=A(\eta_\chi)=\sum_{g\in G}\frac{\chi(e_G)}{N}\chi(g^{-1})u_g.$$
For functions $\alpha,\beta:G\to\mathbb{C}$, define
$$\langle \alpha,\beta\rangle=\frac1N\sum_{g\in G}\alpha(g)\beta(g^{-1}).$$
For characters, this agrees with the usual normalized Hermitian character inner product because $\beta(g^{-1})=\overline{\beta(g)}$.

A finite-dimensional complex representation $V$ of $G$ has character $\chi_V(g)=\operatorname{tr}(V(g))$. A function $\chi:G\to\mathbb{C}$ is called an irreducible character if there exists a simple finite-dimensional complex representation $V$ of $G$ such that $\chi_V=\chi$.

## Lemma 1 (Coincidence of the two constructions)
<!-- lean: GlobalTheory.GLq.ZOrth.zOf_eq_alg -->
For every function $\chi:G\to\mathbb{C}$,
$$Z_\chi=A(\eta_\chi).$$
Indeed, both sides have the same coefficient $\frac{\chi(e_G)}{N}\chi(g^{-1})$ at each basis element $u_g$.

## Lemma 2 (Orthonormality for simple representations)
<!-- lean: GlobalTheory.GLq.ZOrth.ip_simple -->
Let $V$ and $W$ be simple finite-dimensional complex representations of $G$, with characters $\chi$ and $\psi$. Then
$$\langle \chi,\psi\rangle=\begin{cases}1,&\chi=\psi,\\0,&\chi\ne\psi.\end{cases}$$

Proof. Since $G$ is finite, $N\ne0$ in $\mathbb{C}$, so the normalization is defined. We use the standard character-orthonormality theorem for finite groups over $\mathbb{C}$: for simple finite-dimensional complex representations $V$ and $W$ with characters $\chi$ and $\psi$, the normalized sum $\frac1N\sum_{g\in G}\chi(g)\psi(g^{-1})$ equals $1$ if $V\cong W$ and equals $0$ otherwise.

If $V\cong W$, then $\chi=\psi$, so the desired value is $1$. If $V\not\cong W$ and $\chi\ne\psi$, the desired value is $0$. It remains to rule out the possibility that $V\not\cong W$ while $\chi=\psi$. In that case, character orthonormality applied to $V$ and $V$ gives $\langle \chi,\chi\rangle=1$, while applied to $V$ and $W$ gives $\langle \chi,\psi\rangle=0$. Since $\chi=\psi$, these two values contradict each other. Hence the displayed formula holds.

## Lemma 3 (Central idempotent calculation)
Let $V$ be a simple finite-dimensional complex representation of $G$ with character $\chi$, and let $W$ be a simple finite-dimensional complex representation with character $\psi$. Then
$$Z_\chi Z_\psi=\begin{cases}Z_\chi,&\chi=\psi,\\0,&\chi\ne\psi.\end{cases}$$
Moreover, $Z_\chi$ is central: for every $r\in\mathbb{C}[G]$,
$$Z_\chi r=r Z_\chi.$$

Proof. Write $n_\chi=\chi(e_G)$ and $n_\psi=\psi(e_G)$. Expanding in the basis $u_g$, the coefficient of $u_g$ in $Z_\chi Z_\psi$ is

$$
c_g=\sum_{x\in G}\eta_\chi(x)\eta_\psi(x^{-1}g)
=\frac{n_\chi n_\psi}{N^2}\sum_{x\in G}\chi(x^{-1})\psi(g^{-1}x).
$$

By the standard character-orthogonality relation, for irreducible characters $\chi$ and $\psi$,

$$
\sum_{x\in G}\chi(x^{-1})\psi(g^{-1}x)=
\begin{cases}
\frac{N}{n_\chi}\psi(g^{-1}),&\chi=\psi,\\
0,&\chi\ne\psi.
\end{cases}
$$

If $\chi\ne\psi$, then $c_g=0$ for every $g$, so $Z_\chi Z_\psi=0$. If $\chi=\psi$, then $n_\psi=n_\chi$ and

$$
c_g=\frac{n_\chi^2}{N^2}\cdot \frac{N}{n_\chi}\chi(g^{-1})
=\frac{n_\chi}{N}\chi(g^{-1})=\eta_\chi(g),
$$

so $Z_\chi Z_\chi=Z_\chi$. Thus the product formula holds.

For centrality, the coefficient function $\eta_\chi$ is constant on conjugacy classes because $\chi$ is a character. Comparing the coefficient of $u_g$ in $Z_\chi u_h$ and in $u_h Z_\chi$ gives respectively $\eta_\chi(gh^{-1})$ and $\eta_\chi(h^{-1}g)$. These are equal since $h^{-1}g$ is conjugate to $gh^{-1}$. Therefore $Z_\chi u_h=u_h Z_\chi$ for every basis element $u_h$, and by linearity $Z_\chi r=rZ_\chi$ for every $r\in\mathbb{C}[G]$.

## Theorem (Orthogonality of irreducible-character idempotents)
<!-- lean: GlobalTheory.GLq.ZOrth.zorth -->
Let $\chi$ and $\psi$ be irreducible characters of the finite group $G$. Then
$$Z_\chi Z_\psi=\begin{cases}Z_\chi,&\chi=\psi,\\0,&\chi\ne\psi,\end{cases}$$
the element $Z_\chi$ is central in $\mathbb{C}[G]$, and
$$\langle \chi,\psi\rangle=\begin{cases}1,&\chi=\psi,\\0,&\chi\ne\psi.\end{cases}$$

Proof. By definition of irreducible character, choose simple finite-dimensional complex representations $V$ and $W$ with characters $\chi$ and $\psi$, respectively. Lemma 3 applied to $V$ and $W$ gives the product formula, and applied to $V$ alone gives centrality of $Z_\chi$. Lemma 2 gives the character-pairing formula. These are precisely the three assertions.
