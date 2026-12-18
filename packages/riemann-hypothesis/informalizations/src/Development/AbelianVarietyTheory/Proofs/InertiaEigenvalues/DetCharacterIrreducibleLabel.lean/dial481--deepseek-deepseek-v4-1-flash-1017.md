---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/DetCharacterIrreducibleLabel.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $g$ be a prime natural number, let $k=\mathbb F_g$ be the field with $g$ elements, and let $K=\overline{k}$ be an algebraic closure of $k$. The main results in this development are the factorization of determinants of block upper triangular matrices over $k$, the irreducibility of one-dimensional complex characters of finite groups, and a description of the level-one generator in a label datum together with its theta kernel values $\Theta_L(1,x,\alpha_1^m)$. The central idea is to reduce determinant computations to block decompositions and to use the elementary simplicity of one-dimensional representations.

## Label data and the level-one generator

A label datum $L$ over $g$ consists of a multiplicative map

$$
\tau:K\to \mathbb C,
$$

whose restriction to $K^\times$ is injective, together with a sequence $(\alpha_d)_{d\ge 0}$ in $K$. For every positive integer $d$, the element $\alpha_d$ has multiplicative order $g^d-1$. For all positive $d,e$,

$$
\alpha_{de}^{(g^{de}-1)/(g^d-1)}=\alpha_d.
$$

<!-- lean: GlobalTheory.GLq.LabelDet.level_pos -->
We call $\alpha_1$ the level-one generator. Since $g$ is prime, $g>1$, and therefore

$$
g^1-1=g-1>0.
$$

This is the positivity statement recorded separately in the development.

For any natural number $d$, any $x,z\in K$, define $\Theta_L(d,x,z)$ as follows: if there exists a natural number $m$ with $z=\alpha_d^m$, choose such an $m$ and set $\Theta_L(d,x,z)=\tau(x)^m$; otherwise set $\Theta_L(d,x,z)=0$. The value depends on the chosen exponent in the definition, but the theorem below shows that on the relevant root-of-unity locus the displayed value is independent of that choice.

<!-- lean: GlobalTheory.GLq.LabelDet.gen_one_mem -->
**Lemma.** For every label datum $L$, there is a unit $u\in k^\times$ such that the image of $u$ under the embedding $k\hookrightarrow K$ is $\alpha_1$.

*Proof.* By the label-datum axioms, $\alpha_1$ has order $g-1$, so $\alpha_1^{g-1}=1$. The polynomial $X^{g-1}-1$ has at most $g-1$ roots in the field $K$. The $g-1$ nonzero elements of $k$ are distinct roots of this polynomial, so they are exactly all of its roots in $K$. Hence $\alpha_1\in k^\times$. Choosing $u$ to be the corresponding unit of $k$ gives the claim. This uses primality of $g$, which makes $k$ a field with $g$ elements. $\square$

<!-- lean: GlobalTheory.GLq.LabelDet.theta_gen_pow -->
**Lemma.** Let $L$ be a label datum, let $x\in K$ satisfy $x^{g-1}=1$, and let $m$ be a natural number. Then

$$
\Theta_L(1,x,\alpha_1^m)=\tau(x)^m.
$$

*Proof.* Since $\alpha_1$ has order $g-1$, any exponent $r$ with $\alpha_1^r=\alpha_1^m$ satisfies $r\equiv m\pmod{g-1}$. The hypothesis $x^{g-1}=1$ and multiplicativity of $\tau$ give

$$
\tau(x)^{g-1}=\tau(x^{g-1})=1.
$$

Therefore $\tau(x)^r=\tau(x)^m$. By the definition of $\Theta_L$, the chosen exponent for $\alpha_1^m$ gives exactly $\tau(x)^m$. This uses $g-1>0$, so that the congruence modulo $g-1$ is meaningful. $\square$

## Irreducible one-dimensional characters

Let $G$ be a finite group. A finite-dimensional complex representation is simple if it has no nonzero proper invariant subspace. Its character is the trace of each group element. The following result states that every homomorphism from $G$ to the nonzero complex numbers gives an irreducible character.

<!-- lean: GlobalTheory.GLq.LabelDet.isIrr_hom -->
**Lemma.** Let $\varphi:G\to\mathbb C^\times$ be a group homomorphism. Then the function $s\mapsto \varphi(s)$, with $\varphi(s)$ regarded as a complex number, is the character of a simple finite-dimensional complex representation of $G$.

*Proof.* Let $G$ act on the one-dimensional complex vector space by $s\cdot v=\varphi(s)v$. This is a finite-dimensional complex representation. A one-dimensional vector space has no nonzero proper subspaces, so the representation is simple. Its character at $s$ is the trace of multiplication by $\varphi(s)$ on a one-dimensional space, namely $\varphi(s)$. $\square$

## Matrix blocks and determinants

Let $M$ be an $n\times n$ matrix over $k$, using zero-based indices. For a natural number $a$, define the top-left block $T_a(M)$ to be the $a\times a$ matrix whose $(i,j)$-entry is $M_{ij}$ when $i,j<n$, and $0$ otherwise. For natural numbers $a,b$, define the bottom-right block $B_{a,b}(M)$ to be the $b\times b$ matrix whose $(i,j)$-entry is $M_{a+i,a+j}$ when both indices are $<n$, and $0$ otherwise. In the determinant applications below the ambient size is $a+b$, so no truncation occurs and these are the usual top-left and bottom-right blocks.

A matrix $M$ of size $n$ has the $a$-lower-left zero property if $M_{ij}=0$ whenever $j<a\le i$. For an $n\times n$ matrix $M$, let $\iota(M)\in GL_n(k)$ be the element of the general linear group represented by $M$ when $M$ is invertible, and let $\iota(M)$ be the identity otherwise. The determinant on $GL_n(k)$ is the usual determinant homomorphism to $k^\times$.

_Lemma._ For fixed prime $g$, the bottom-right block operation is compatible with equality of its data: if $a=a'$, $M=M'$ are $n\times n$ matrices, and $i=i'$, $j=j'$ are indices in $\{0,\dots,b-1\}$, then

$$
(B_{a,b}(M))_{ij}=(B_{a',b}(M'))_{i'j'}.
$$

*Proof.* Substituting the equalities into the defining formula for the bottom-right block gives the same entry. $\square$

<!-- lean: GlobalTheory.GLq.LabelDet.inPar_one -->
**Lemma.** For every $a,b,n$, the identity matrix $I_n$ has the $a$-lower-left zero property.

*Proof.* An entry of $I_n$ is nonzero only when its row and column indices agree. If $j<a\le i$, then $i\ne j$, so the entry is zero. $\square$

<!-- lean: GlobalTheory.GLq.LabelDet.tl_one -->
**Lemma.** $T_a(I_{a+b})=I_a$.

*Proof.* For $i,j<a$, the $(i,j)$-entry of $T_a(I_{a+b})$ is the $(i,j)$-entry of $I_{a+b}$, which is $1$ exactly when $i=j$. Hence the block is $I_a$. $\square$

<!-- lean: GlobalTheory.GLq.LabelDet.br_one -->
**Lemma.** $B_{a,b}(I_{a+b})=I_b$.

*Proof.* For $i,j<b$, the $(i,j)$-entry of $B_{a,b}(I_{a+b})$ is the $(a+i,a+j)$-entry of $I_{a+b}$, which is $1$ exactly when $i=j$. Hence the block is $I_b$. $\square$

<!-- lean: GlobalTheory.GLq.LabelDet.toG_one -->
**Lemma.** $\iota(I_n)=I_n$.

*Proof.* The identity matrix is invertible, so $\iota(I_n)$ is the general linear group element corresponding to $I_n$, namely $I_n$. $\square$

<!-- lean: GlobalTheory.GLq.LabelDet.det_inPar -->
**Lemma.** Let $M$ be an $(a+b)\times(a+b)$ matrix over $k$. Suppose $M$ has the $a$-lower-left zero property. Let $M_{11}=T_a(M)$ and $M_{22}=B_{a,b}(M)$. Then

$$
\det M=\det M_{11}\,\det M_{22}.
$$

*Proof.* Grouping the first $a$ indices and the last $b$ indices writes $M$ as a block upper triangular matrix whose diagonal blocks are $M_{11}$ and $M_{22}$. The determinant of a block upper triangular matrix is the product of the determinants of its diagonal blocks. Reordering rows and columns by the same permutation does not change the determinant, since the permutation sign appears twice. The lower-left zero property is exactly the vanishing of the bottom-left block. $\square$

<!-- lean: GlobalTheory.GLq.LabelDet.det_toG -->
**Lemma.** Let $M$ be an $n\times n$ matrix over $k$ with $\det M\ne0$. Then the determinant of $\iota(M)$, viewed in $k$ via the natural inclusion $k^\times\hookrightarrow k$, equals $\det M$.

*Proof.* Since $k$ is a field and $\det M\ne0$, the matrix $M$ is invertible. Therefore $\iota(M)$ is the general linear group element represented by $M$. Its determinant in $k^\times$ is the determinant of $M$, and its image in $k$ is again $\det M$. This uses primality of $g$, which makes $k$ a field. $\square$

<!-- lean: GlobalTheory.GLq.LabelDet.det_par -->
**Lemma.** Let $P\in GL_{a+b}(k)$, and let $M$ be its underlying matrix. Suppose $M$ has the $a$-lower-left zero property. Then

$$
\det P=\det(\iota(T_a(M)))\,\det(\iota(B_{a,b}(M)))
$$

as elements of $k^\times$.

*Proof.* By the block determinant lemma,

$$
\det M=\det T_a(M)\,\det B_{a,b}(M).
$$

Since $P$ is invertible, $\det M\ne0$, so both block determinants on the right are nonzero. Applying the preceding determinant lemma for $\iota$ to each block gives that the determinants of $\iota(T_a(M))$ and $\iota(B_{a,b}(M))$ are exactly these two block determinants in $k^\times$. Multiplying the two equalities and using the block determinant identity gives the claim. This uses both the lower-left zero hypothesis and invertibility of $P$. $\square$

## Positive determinant-multiple functions

<!-- lean: GlobalTheory.GLq.LabelDet.PosMul -->
Let $\eta:k^\times\to\mathbb C^\times$ be a multiplicative character. For a natural number $n$, let $F:GL_n(k)\to\mathbb C$ be a complex-valued function on the general linear group. We say that $F$ has the positive determinant-multiple property with respect to $\eta$ if there exists a function $r:GL_n(k)\to\mathbb C$ such that $r(X)$ is a nonnegative real number for every $X\in GL_n(k)$, $r(I_n)>0$, and for every $X\in GL_n(k)$,

$$
F(X)=r(X)\,\eta(\det X),
$$

where $\eta(\det X)\in\mathbb C^\times$ is regarded as a complex number. Thus $F$ is pointwise a positive multiple of the determinant character, with the multiplier nonnegative everywhere and strictly positive at the identity.
