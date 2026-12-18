---
module: "src/Development/AbelianVarietyTheory/Proofs/FoundationProofs/CentralIdempotentIrreducibleCharacterProps.lean"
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

This module develops the elementary algebra of the character idempotents $Z_{\chi_V}$ and $E_V$ of finite-dimensional complex representations of a finite group. The central objects are the convolution algebra of complex-valued functions on the group and the operators obtained by summing a function against a representation. The main results are:

- the inverse-character formula $\chi_V(g^{-1})=\overline{\chi_V(g)}$;
- the identity $T_\rho(a\star b)=T_\rho(a)T_\rho(b)$, identifying convolution with composition of the corresponding operators;
- a rank–trace formula for convolution-idempotent functions;
- the identification of the character idempotent with its group-algebra action;
- the projection, centrality, orthogonality, and trace-evaluation properties of the character idempotent $\zeta_V = Z_{\chi_V}$ of an irreducible representation $V$.

The guiding idea is that for an irreducible complex representation $V$, the function

$$
Z_{\chi_V}(g)=\frac{\dim V}{|G|}\chi_V(g^{-1})
$$

behaves like a central idempotent in the convolution algebra, selecting the $V$-isotypic component.

## Notation and basic definitions

Let $G$ be a finite group. For a complex representation $\rho$ of $G$ on a complex vector space $M$, and for a function $a:G\to\mathbb C$, define

$$
T_\rho(a)=\sum_{g\in G} a(g)\rho(g)\in \operatorname{End}_{\mathbb C}(M).
$$

For a finite-dimensional complex representation $V$, write $\rho_V(g)$ (or simply $V(g)$) for the operator by which $g$ acts on $V$, abbreviate $T_{\rho_V}$ and $\Phi_{\rho_V}$ as $T_V$ and $\Phi_V$, and define its character by

$$
\chi_V(g)=\operatorname{tr}(\rho_V(g)).
$$

Thus $\chi_V(1)=\dim_{\mathbb C}V$.

For a complex-valued function $\eta:G\to\mathbb C$, define

$$
Z_\eta(g)=\frac{\eta(1)}{|G|}\eta(g^{-1}).
$$

In particular, for the character of $V$, set

$$
\zeta_V=Z_{\chi_V}.
$$

Define convolution of two functions $a,b:G\to\mathbb C$ by

$$
(a\star b)(x)=\sum_{y\in G} a(y)b(y^{-1}x).
$$

For a representation $\rho$ on a finite-dimensional complex vector space $M$, define

$$
\operatorname{rank}_\rho(e)=\dim_{\mathbb C}\operatorname{im}T_\rho(e).
$$

We say that a function $e:G\to\mathbb C$ is a projection if

$$
e\star e=e
\qquad\text{and}\qquad
e(g^{-1})=\overline{e(g)}
\ \text{for all }g\in G.
$$

For a finite-dimensional complex representation $V$, let $E_V$ be the element of the complex group algebra $\mathbb C[G]$ given by

$$
E_V=\sum_{g\in G}\frac{\dim V}{|G|}\chi_V(g^{-1})u_g,
$$

where $u_g$ denotes the basis element of $\mathbb C[G]$ corresponding to $g$. For a representation $\sigma$ of $G$ on a complex vector space $N$, let $\Phi_\sigma:\mathbb C[G]\to\operatorname{End}_{\mathbb C}(N)$ be the algebra homomorphism induced by $\sigma$, so that

$$
\Phi_\sigma(E_V)=\sum_{g\in G}\frac{\dim V}{|G|}\chi_V(g^{-1})\sigma(g).
$$

## Lemma: trace of a finite-order matrix

Let $A\in M_n(\mathbb C)$ and let $N\ge 1$ satisfy $A^N=I$. Then

$$
\operatorname{tr}(A^{-1})=\overline{\operatorname{tr}(A)}.
$$

Indeed, $A$ is diagonalizable over $\mathbb C$ because its minimal polynomial divides $X^N-1$, which has distinct roots. If its eigenvalues are $\omega_1,\dots,\omega_n$, then each satisfies $\omega_i^N=1$, hence $\omega_i^{-1}=\overline{\omega_i}$. The eigenvalues of $A^{-1}$ are $\omega_i^{-1}$, so

$$
\operatorname{tr}(A^{-1})=\sum_i \omega_i^{-1}
=\sum_i \overline{\omega_i}
=\overline{\operatorname{tr}(A)}.
$$

## Theorem: character at the inverse

<!-- lean: GlobalTheory.BadShare.ZCalc.character_inv -->
Let $V$ be a finite-dimensional complex representation of the finite group $G$. For every $t\in G$,

$$
\chi_V(t^{-1})=\overline{\chi_V(t)}.
$$

Choose a complex basis of $V$, and let $A_t$ be the matrix of $\rho_V(t)$ in this basis. Since $G$ is finite, $t^{|G|}=1$, hence $A_t^{|G|}=I$. The preceding lemma gives

$$
\chi_V(t^{-1})
=\operatorname{tr}(A_{t^{-1}})
=\operatorname{tr}(A_t^{-1})
=\overline{\operatorname{tr}(A_t)}
=\overline{\chi_V(t)}.
$$

Here finite-dimensionality of $V$ is used to speak about the trace, and finiteness of $G$ is used to ensure that $t$ has finite order dividing $|G|$.

## Lemma: convolution and composition of operators

<!-- lean: GlobalTheory.BadShare.ZCalc.op_conv_eq -->
Let $\rho$ be a complex representation of $G$ on a complex vector space $M$, not necessarily finite-dimensional. For all functions $a,b:G\to\mathbb C$,

$$
T_\rho(a\star b)=T_\rho(a)T_\rho(b),
$$

where the product on the right is composition of endomorphisms, with the second factor applied first.

Indeed,

$$
T_\rho(a\star b)
=\sum_{x\in G}\left(\sum_{y\in G}a(y)b(y^{-1}x)\right)\rho(x).
$$

For each fixed $y$, reindex by $z=y^{-1}x$, so $x=yz$. Since translation is a bijection of $G$,

$$
T_\rho(a\star b)
=\sum_{y,z\in G} a(y)b(z)\rho(yz)
=\sum_{y,z\in G} a(y)b(z)\rho(y)\rho(z).
$$

Because all sums are finite, this factors as

$$
\left(\sum_{y\in G}a(y)\rho(y)\right)
\left(\sum_{z\in G}b(z)\rho(z)\right)
=T_\rho(a)T_\rho(b).
$$

The order matches the convention that $T_\rho(a)T_\rho(b)$ means $T_\rho(a)\circ T_\rho(b)$, so $T_\rho(b)$ is applied first.

## Lemma: trace of an idempotent endomorphism

Let $P$ be an idempotent endomorphism of a finite-dimensional complex vector space $M$. Then

$$
\operatorname{tr}(P)=\dim_{\mathbb C}\operatorname{im}(P).
$$

Indeed, $P^2=P$ gives the direct-sum decomposition

$$
M=\ker(P)\oplus\operatorname{im}(P).
$$

On $\ker(P)$, the operator $P$ is zero; on $\operatorname{im}(P)$, it is the identity. Therefore its trace is the dimension of its image.

## Theorem: rank–trace formula

<!-- lean: GlobalTheory.BadShare.ZCalc.rk_eq_trace -->
Let $M$ be a finite-dimensional complex vector space, let $\rho$ be a complex representation of $G$ on $M$, and let $e:G\to\mathbb C$ satisfy $e\star e=e$. Then

$$
(\operatorname{rank}_\rho(e):\mathbb C)
=
\sum_{\gamma\in G} e(\gamma)\operatorname{tr}(\rho(\gamma)).
$$

By the convolution–composition lemma,

$$
T_\rho(e)^2=T_\rho(e\star e)=T_\rho(e).
$$

Thus $T_\rho(e)$ is an idempotent endomorphism. By the idempotent trace lemma,

$$
\operatorname{rank}_\rho(e)
=
\dim_{\mathbb C}\operatorname{im}T_\rho(e)
=
\operatorname{tr}(T_\rho(e)).
$$

Using linearity of the trace,

$$
\operatorname{tr}(T_\rho(e))
=
\operatorname{tr}\left(\sum_{\gamma\in G}e(\gamma)\rho(\gamma)\right)
=
\sum_{\gamma\in G}e(\gamma)\operatorname{tr}(\rho(\gamma)).
$$

Finite-dimensionality of $M$ is used both for the rank and for the trace.

## Theorem: identification with the group-algebra idempotent

<!-- lean: GlobalTheory.BadShare.ZCalc.op_zc -->
Let $V$ and $W$ be finite-dimensional complex representations of $G$. Then

$$
T_W(Z_{\chi_V})=\Phi_W(E_V).
$$

Indeed,

$$
T_W(Z_{\chi_V})
=
\sum_{g\in G}\frac{\chi_V(1)}{|G|}\chi_V(g^{-1})W(g),
$$

while

$$
\Phi_W(E_V)
=
\sum_{g\in G}\frac{\dim V}{|G|}\chi_V(g^{-1})W(g).
$$

Since $\chi_V(1)=\dim V$, the two expressions are equal.

## Lemma: scalar action of the character idempotent

Let $V$ and $W$ be irreducible finite-dimensional complex representations of $G$. Then

$$
T_W(Z_{\chi_V})=
\begin{cases}
I_W, & V\cong W,\\
0, & V\ncong W.
\end{cases}
$$

This is the standard scalar-action lemma for irreducible characters. The element $E_V\in\mathbb C[G]$ is central because its coefficients are constant on conjugacy classes. By Schur’s lemma, a central element of the group algebra acts on the irreducible representation $W$ by a scalar. Taking traces gives

$$
\lambda\dim W
=
\frac{\dim V}{|G|}
\sum_{g\in G}\chi_V(g^{-1})\chi_W(g),
$$

where $\lambda$ is that scalar. Character orthogonality gives

$$
\frac1{|G|}\sum_{g\in G}\chi_V(g^{-1})\chi_W(g)
=
\begin{cases}
1, & V\cong W,\\
0, & V\ncong W.
\end{cases}
$$

Since $W$ is irreducible, $\dim W>0$, and when $V\cong W$ we have $\dim V=\dim W$. Thus $\lambda=1$ when $V\cong W$, and $\lambda=0$ otherwise. Using the preceding identification $T_W(Z_{\chi_V})=\Phi_W(E_V)$, the stated formula follows.

## Theorem: convolution against a scalar action

<!-- lean: GlobalTheory.BadShare.ZCalc.conv_zc_of_scalar -->
Let $\eta:G\to\mathbb C$, let $W$ be a finite-dimensional complex representation of $G$, and let $c\in\mathbb C$. Suppose

$$
T_W(Z_\eta)=cI_W.
$$

Then for every $x\in G$,

$$
(Z_\eta\star Z_{\chi_W})(x)=c\,Z_{\chi_W}(x).
$$

Fix $x\in G$. Taking the trace of $T_W(Z_\eta)W(x^{-1})$ gives

$$
\operatorname{tr}(T_W(Z_\eta)W(x^{-1}))
=
c\operatorname{tr}(W(x^{-1}))
=
c\chi_W(x^{-1}).
$$

On the other hand, expanding $T_W(Z_\eta)$,

$$
T_W(Z_\eta)W(x^{-1})
=
\sum_{y\in G}Z_\eta(y)W(y)W(x^{-1})
=
\sum_{y\in G}Z_\eta(y)W(yx^{-1}),
$$

so taking traces yields

$$
\sum_{y\in G}Z_\eta(y)\chi_W(yx^{-1})
=
c\chi_W(x^{-1}).
$$

Now compute

$$
(Z_\eta\star Z_{\chi_W})(x)
=
\sum_{y\in G}Z_\eta(y)Z_{\chi_W}(y^{-1}x).
$$

Since

$$
Z_{\chi_W}(y^{-1}x)
=
\frac{\dim W}{|G|}\chi_W((y^{-1}x)^{-1})
=
\frac{\dim W}{|G|}\chi_W(x^{-1}y),
$$

and $\chi_W$ is a class function, $\chi_W(x^{-1}y)=\chi_W(yx^{-1})$. Therefore

$$
(Z_\eta\star Z_{\chi_W})(x)
=
\frac{\dim W}{|G|}
\sum_{y\in G}Z_\eta(y)\chi_W(yx^{-1})
=
\frac{\dim W}{|G|}c\chi_W(x^{-1})
=
c\,Z_{\chi_W}(x).
$$

Finite-dimensionality of $W$ is used here to take traces.

## Theorem: properties of the irreducible character idempotent

<!-- lean: GlobalTheory.BadShare.ZCalc.zc_calc -->
Let $V$ be an irreducible finite-dimensional complex representation of $G$, and let $\zeta_V=Z_{\chi_V}$. Then:

1. $\zeta_V\star\zeta_V=\zeta_V$, and $\zeta_V(g^{-1})=\overline{\zeta_V(g)}$ for every $g\in G$.

2. For every $a:G\to\mathbb C$,

$$
\zeta_V\star a=a\star\zeta_V.
$$

3. If $W$ is irreducible and $\chi_V\neq\chi_W$, then

$$
\zeta_V\star\zeta_W=0.
$$

4. For every $e:G\to\mathbb C$ with $e\star e=e$,

$$
(\zeta_V\star e)(1)
=
\frac{\dim V}{|G|}\operatorname{rank}_{\rho_V}(e).
$$

### Proof

By the scalar-action lemma applied to $V$ itself,

$$
T_V(\zeta_V)=I_V.
$$

Applying the scalar-action convolution theorem with $\eta=\chi_V$, $W=V$, and $c=1$ gives

$$
\zeta_V\star\zeta_V=\zeta_V.
$$

Thus the first part of the projection condition holds.

For the conjugation condition, compute

$$
\zeta_V(g^{-1})
=
\frac{\chi_V(1)}{|G|}\chi_V(g)
=
\frac{\dim V}{|G|}\chi_V(g).
$$

On the other hand,

$$
\overline{\zeta_V(g)}
=
\frac{\overline{\chi_V(1)}}{|G|}
\overline{\chi_V(g^{-1})}.
$$

Since $\chi_V(1)=\dim V$ is real and, by the inverse-character formula,

$$
\overline{\chi_V(g^{-1})}=\chi_V(g),
$$

we get

$$
\overline{\zeta_V(g)}
=
\frac{\dim V}{|G|}\chi_V(g)
=
\zeta_V(g^{-1}).
$$

Hence $\zeta_V$ is a projection.

For centrality, fix $a:G\to\mathbb C$ and $x\in G$. Then

$$
(\zeta_V\star a)(x)
=
\sum_{y\in G}\zeta_V(y)a(y^{-1}x).
$$

Reindex by $z=y^{-1}x$, so $y=xz^{-1}$. This gives

$$
(\zeta_V\star a)(x)
=
\sum_{z\in G}\zeta_V(xz^{-1})a(z).
$$

The function $\zeta_V$ is a class function because $\chi_V$ is, and $xz^{-1}$ is conjugate to $z^{-1}x$. Thus

$$
\zeta_V(xz^{-1})=\zeta_V(z^{-1}x),
$$

so

$$
(\zeta_V\star a)(x)
=
\sum_{z\in G}a(z)\zeta_V(z^{-1}x)
=
(a\star\zeta_V)(x).
$$

Therefore $\zeta_V\star a=a\star\zeta_V$.

For orthogonality, suppose $W$ is irreducible and $\chi_V\neq\chi_W$. If $V\cong W$, then their characters would be equal, so $V\ncong W$. By the scalar-action lemma,

$$
T_W(Z_{\chi_V})=0.
$$

Applying the scalar-action convolution theorem with $c=0$ gives

$$
\zeta_V\star Z_{\chi_W}=0,
$$

that is, $\zeta_V\star\zeta_W=0$.

Finally, let $e:G\to\mathbb C$ satisfy $e\star e=e$. By the rank–trace formula applied to $V$,

$$
\operatorname{rank}_{\rho_V}(e)
=
\sum_{\gamma\in G}e(\gamma)\chi_V(\gamma)
$$

as complex numbers. Now

$$
(\zeta_V\star e)(1)
=
\sum_{y\in G}\zeta_V(y)e(y^{-1})
=
\frac{\dim V}{|G|}
\sum_{y\in G}\chi_V(y^{-1})e(y^{-1}).
$$

Reindex $y\mapsto y^{-1}$:

$$
(\zeta_V\star e)(1)
=
\frac{\dim V}{|G|}
\sum_{y\in G}\chi_V(y)e(y)
=
\frac{\dim V}{|G|}
\operatorname{rank}_{\rho_V}(e).
$$

This completes the proof of all four properties.
