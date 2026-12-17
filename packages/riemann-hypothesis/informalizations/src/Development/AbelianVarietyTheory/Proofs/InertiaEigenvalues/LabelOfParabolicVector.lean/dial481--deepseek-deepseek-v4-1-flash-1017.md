---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/LabelOfParabolicVector.lean"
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

The module develops two layers of finite-group algebra together with a representation-theoretic basis-action lemma. The abstract layer studies the complex group algebra of a finite group: basis expansion, averaging idempotents attached to subgroups, induced maps along group homomorphisms, trace pairings with characters, and a vanishing criterion for idempotents. Its main result is a nonvanishing theorem for a triple character sum, obtained from orthogonality of irreducible characters and the idempotent-vanishing lemma.

The concrete layer treats the general linear group of block size \(r+s\) over the finite field \(\mathbb{F}_g\), where \(g\) is prime. It introduces the block-reindexing map, the top-left and bottom-right block projections, the lower-left vanishing condition, the block-diagonal embedding, the parabolic-over relation, the unipotent radical, the Levi embedding, and a restriction formula expressing a parabolic average as an average over the radical.

The final representation-theoretic statement identifies the action of a group-algebra basis element on a complex representation: on a single basis element it is just the scalar multiple of the lifted group element.

Throughout, for a finite group \(G\), let \(\mathbb{C}[G]\) be its complex group algebra. Write an element \(E\in\mathbb{C}[G]\) as \(E=\sum_{h\in G} E_h h\), where \(E_h\in\mathbb{C}\) is the coefficient at \(h\). The identity element is denoted \(1\). For a function \(\chi:G\to\mathbb{C}\), define the trace pairing
\[
\operatorname{tr}(E,\chi)=\sum_{h\in G} E_h\,\chi(h),
\]
and the central idempotent candidate
\[
z(\chi)=\sum_{h\in G}\frac{\chi(1)}{|G|}\,\chi(h^{-1})\,h.
\]
A function \(\chi:G\to\mathbb{C}\) is called irreducible if it is the character of a simple finite-dimensional complex representation of \(G\). For irreducible \(\chi\), \(z(\chi)\) is a central idempotent, and distinct irreducible characters give orthogonal central idempotents; these are the standard orthogonality relations used below.

## 1. Abstract group-algebra lemmas

Unless otherwise stated, \(G\) is a finite group in this section. In §1.3, the pushforward definition applies to any homomorphism \(\varphi:A\to G\) from a finite group \(A\) to an arbitrary group \(G\), while the subsequent multiplicativity and trace results take \(G\) to be finite as well.

**Lemma (basis expansion).** Every element \(E\in\mathbb{C}[G]\) equals the finite sum of its single-element terms:
\[
E=\sum_{h\in G} E_h\,h.
\]

**Proof.** For any \(y\in G\), the coefficient of the right-hand side at \(y\) is \(\sum_{h\in G} E_h\,\delta_{h,y}=E_y\). Since elements of \(\mathbb{C}[G]\) are determined by their coefficients, the equality holds. \(\square\)

### 1.1 Idempotent vanishing

**Lemma (idempotent vanishing).** Let \(D\in\mathbb{C}[G]\) satisfy \(D^2=D\). If the coefficient \(D_1\) of the identity is zero, then \(D=0\).

**Proof.** Left multiplication by \(D\), written \(L_D:\mathbb{C}[G]\to\mathbb{C}[G]\), is a linear endomorphism of a finite-dimensional complex vector space. Since \(D^2=D\), the operator \(L_D\) is idempotent. In the group basis, the diagonal entry of the matrix of \(L_D\) at a basis element \(h\) is the coefficient of \(h\) in \(D\cdot h\), which is \(D_1\). Hence
\[
\operatorname{trace}(L_D)=|G|\,D_1.
\]
The hypothesis \(D_1=0\) therefore gives trace zero. Over the complex numbers, an idempotent endomorphism with trace zero is zero, since its eigenvalues are only \(0\) and \(1\). Thus \(L_D=0\), and applying it to the identity gives \(D=L_D(1)=0\). \(\square\)

### 1.2 Averaging over a subgroup

**Definition (mean).** For a subgroup \(U\le G\), define
\[
\mu_U=\frac{1}{|U|}\sum_{u\in U}u\in\mathbb{C}[G].
\]
Here \(U\) is finite because \(G\) is finite.

**Lemma (mean idempotent).** For every subgroup \(U\le G\),
\[
\mu_U^2=\mu_U.
\]

**Proof.** Expand the product and use that left multiplication by a fixed \(u\in U\) permutes \(U\). Thus \(u\mu_U=\mu_U\) for every \(u\in U\). Summing over the \(|U|\) elements of \(U\) and multiplying by \(|U|^{-1}\) gives \(\mu_U^2=\mu_U\). \(\square\)

**Lemma (normalizer commutation).** Let \(h\in G\) and \(c\in\mathbb{C}\). Suppose \(h\) normalizes \(U\), meaning \(huh^{-1}\in U\) for every \(u\in U\). Then the basis element \(c\,h\) commutes with \(\mu_U\).

**Proof.** Conjugation by \(h\) is a bijection from \(U\) to itself. Comparing coefficients in
\[
(c\,h)\mu_U=c\sum_{u\in U}\frac1{|U|}\,hu
\]
and
\[
\mu_U(c\,h)=c\sum_{u\in U}\frac1{|U|}\,uh
\]
reduces the assertion to the fact that \(hu=u'h\) with \(u'=huh^{-1}\in U\), and \(u\mapsto u'\) is a permutation of \(U\). \(\square\)

### 1.3 Pushforward and trace

**Definition (pushforward).** Let \(A\) be a finite group, let \(G\) be a group, and let \(\varphi:A\to G\) be a homomorphism. For \(E\in\mathbb{C}[A]\), define
\[
\varphi_*(E)=\sum_{a\in A}E_a\,\varphi(a)\in\mathbb{C}[G].
\]

**Lemma (pushforward multiplicative).** With \(G\) finite, for \(E,E'\in\mathbb{C}[A]\),
\[
\varphi_*(EE')=\varphi_*(E)\,\varphi_*(E').
\]
Thus \(\varphi_*\) is an algebra homomorphism.

**Proof.** Every element \(E\in\mathbb{C}[A]\) expands in the group basis as \(E=\sum_{a\in A} E_a\,a\). Since the algebra homomorphism \(\tilde\varphi:\mathbb{C}[A]\to\mathbb{C}[G]\) induced by the group homomorphism \(\varphi\) sends each basis element \(E_a\,a\) to \(E_a\,\varphi(a)\) and preserves finite sums, it agrees with \(\varphi_*\) on every \(E\in\mathbb{C}[A]\). Multiplicativity of \(\varphi_*\) therefore follows from multiplicativity of \(\tilde\varphi\). \(\square\)

**Lemma (trace additivity).** For any finite set \(I\), elements \(E_i\in\mathbb{C}[G]\), and \(\chi:G\to\mathbb{C}\),
\[
\operatorname{tr}\Bigl(\sum_{i\in I}E_i,\chi\Bigr)=\sum_{i\in I}\operatorname{tr}(E_i,\chi).
\]

**Lemma (trace on basis elements).** For \(h\in G\), \(c\in\mathbb{C}\), and \(\chi:G\to\mathbb{C}\),
\[
\operatorname{tr}(c\,h,\chi)=c\,\chi(h).
\]

**Lemma (coefficient of \(z(\chi)\)).** For \(\chi:G\to\mathbb{C}\) and \(h\in G\),
\[
z(\chi)_h=\frac{\chi(1)}{|G|}\,\chi(h^{-1}).
\]

These three statements follow directly by expanding the defining sums.

### 1.4 The key nonvanishing theorem

**Theorem (key nonvanishing).** Let \(A,B,G\) be finite groups, and let \(i:A\to G\) and \(j:B\to G\) be group homomorphisms. Assume that
\[
i(a)j(b)=j(b)i(a)
\]
for all \(a\in A\) and \(b\in B\). Let \(U\le G\) be a subgroup normalized by both \(i(A)\) and \(j(B)\), so that
\[
i(a)Ui(a)^{-1}\subseteq U,\qquad j(b)Uj(b)^{-1}\subseteq U
\]
for all \(a\in A\), \(b\in B\). Let \(\alpha:A\to\mathbb{C}\), \(\beta:B\to\mathbb{C}\), and \(\theta:G\to\mathbb{C}\) be irreducible characters. If
\[
z(\theta)\Bigl(i_*(z(\alpha))\bigl(j_*(z(\beta))\,\mu_U\bigr)\Bigr)\ne 0
\]
in \(\mathbb{C}[G]\), then
\[
\sum_{(a,b)\in A\times B}
\left(\sum_{u\in U}\theta\bigl(i(a)j(b)u\bigr)\right)
\alpha(a^{-1})\beta(b^{-1})\ne 0.
\]

**Proof.** Assume the displayed double sum is zero. Let
\[
E=z(\theta)\Bigl(i_*(z(\alpha))\bigl(j_*(z(\beta))\,\mu_U\bigr)\Bigr).
\]
By irreducibility, \(z(\alpha)\), \(z(\beta)\), and \(z(\theta)\) are idempotent; \(z(\theta)\) is central. The pushforwards of \(z(\alpha)\) and \(z(\beta)\) are idempotent by multiplicativity of pushforward. The commutation hypothesis makes \(i_*(z(\alpha))\) commute with \(j_*(z(\beta))\). The normalization hypotheses make both commute with \(\mu_U\) by the normalizer-commutation lemma. Hence all factors commute, so \(E\) is idempotent.

We compute the coefficient of \(E\) at the identity. For irreducible \(\theta\) and any \(Y\in\mathbb{C}[G]\),
\[
(z(\theta)Y)_1=\frac{\theta(1)}{|G|}\operatorname{tr}(Y,\theta).
\]
Applying this to \(Y=i_*(z(\alpha))(j_*(z(\beta))\mu_U)\) and expanding using the coefficient formula for \(z(\alpha)\), \(z(\beta)\), and \(\mu_U\), the trace becomes a nonzero scalar multiple of
\[
\sum_{(a,b)\in A\times B}
\left(\sum_{u\in U}\theta\bigl(i(a)j(b)u\bigr)\right)
\alpha(a^{-1})\beta(b^{-1}).
\]
By the assumption that this sum is zero, the coefficient of \(E\) at the identity is zero. The idempotent-vanishing lemma then gives \(E=0\), contradicting the hypothesis that \(E\ne 0\). Therefore the double sum is nonzero. \(\square\)

## 2. Block decomposition

Fix nonnegative integers \(r,s\), and put \(N=r+s\). For any \(g\in\mathbb{N}\), write \(M_N=\mathrm{Mat}_N(\mathbb{Z}/g\mathbb{Z})\) and \(GL_N=\mathrm{GL}_N(\mathbb{Z}/g\mathbb{Z})\); when \(g\) is prime, \(\mathbb{Z}/g\mathbb{Z}=\mathbb{F}_g\) is a finite field.

### 2.1 The block-reindexing map

**Definition (block reindexing).** For arbitrary \(g\in\mathbb{N}\) and \(X\in M_N\), let \(\sigma(X)\) be the same matrix under the standard identification
\[
\{0,\dots,N-1\}\cong \{0,\dots,r-1\}\sqcup \{0,\dots,s-1\}.
\]
Thus \(\sigma(X)\) is a matrix indexed by the disjoint union of the first \(r\) and the last \(s\) indices. In block form,
\[
\sigma(X)=
\begin{pmatrix}
X_{11} & X_{12}\\
X_{21} & X_{22}
\end{pmatrix},
\]
where \(X_{11}\) is \(r\times r\), \(X_{12}\) is \(r\times s\), \(X_{21}\) is \(s\times r\), and \(X_{22}\) is \(s\times s\).

From here on, assume \(g\) is prime, so that \(\mathbb{Z}/g\mathbb{Z}=\mathbb{F}_g\) is a finite field.

**Lemma (multiplicativity).** For \(X,Y\in M_N\),
\[
\sigma(XY)=\sigma(X)\sigma(Y).
\]

**Lemma (identity).** \(\sigma(1_N)=1_N\).

**Lemma (injectivity).** If \(\sigma(X)=\sigma(Y)\), then \(X=Y\).

These follow because \(\sigma\) is just a simultaneous permutation of rows and columns. Hence \(\sigma\) is an injective ring homomorphism; since the index sets have the same cardinality, it is in fact a ring isomorphism onto all matrices indexed by the disjoint union.

### 2.2 Top-left, bottom-right, and lower-left blocks

**Definition (top-left block).** For \(X\in M_N\), let \(\operatorname{TL}_r(X)\in M_r\) be the \(r\times r\) top-left submatrix:
\[
(\operatorname{TL}_r(X))_{i,j}=X_{i,j},\qquad 0\le i,j<r.
\]

**Definition (bottom-right block).** Let \(\operatorname{BR}_{r,s}(X)\in M_s\) be the \(s\times s\) bottom-right submatrix:
\[
(\operatorname{BR}_{r,s}(X))_{i,j}=X_{r+i,r+j},\qquad 0\le i,j<s.
\]

**Lemma (top-left is the \((1,1)\)-block).** For \(X\in M_N\),
\[
\operatorname{TL}_r(X)=(\sigma(X))_{11}.
\]

**Lemma (bottom-right is the \((2,2)\)-block).** For \(X\in M_N\),
\[
\operatorname{BR}_{r,s}(X)=(\sigma(X))_{22}.
\]

Both are immediate from the definitions of \(\sigma\), \(\operatorname{TL}_r\), and \(\operatorname{BR}_{r,s}\).

**Definition (parabolic position).** Say that \(X\in M_N\) is in parabolic position if its lower-left block vanishes:
\[
X_{i,j}=0\qquad\text{whenever }j<r\le i.
\]
Equivalently, the bottom-left block \(X_{21}\) is zero.

**Lemma (parabolic position iff bottom-left block vanishes).** For \(X\in M_N\), \(X\) is in parabolic position if and only if
\[
(\sigma(X))_{21}=0.
\]
The proof is a direct entrywise comparison of the definitions.

### 2.3 Block-diagonal embedding

**Definition (block diagonal).** For \(X\in GL_r\) and \(Y\in GL_s\), let
\[
\Delta_{r,s}(X,Y)\in GL_N
\]
be the block-diagonal matrix
\[
\begin{pmatrix}
X & 0\\
0 & Y
\end{pmatrix}.
\]
It is invertible because \(X\) and \(Y\) are invertible.

**Lemma (reindexing a block diagonal).** The underlying matrix of \(\Delta_{r,s}(X,Y)\) satisfies
\[
\sigma(\Delta_{r,s}(X,Y))=
\begin{pmatrix}
X & 0\\
0 & Y
\end{pmatrix}.
\]

**Lemma (multiplicativity of block diagonal).** For \(X,X'\in GL_r\) and \(Y,Y'\in GL_s\),
\[
\Delta_{r,s}(XX',YY')=\Delta_{r,s}(X,Y)\Delta_{r,s}(X',Y').
\]

**Lemma (identity of block diagonal).** 
\[
\Delta_{r,s}(1_r,1_s)=1_N.
\]

The multiplicativity follows by applying the injective map \(\sigma\) and using ordinary block multiplication. The identity follows similarly from \(\sigma(1_N)=1_N\).

### 2.4 The parabolic-over relation

**Definition (parabolic-over relation).** For \(P\in GL_N\), \(X\in GL_r\), and \(Y\in GL_s\), say that \(P\) is over \((X,Y)\) if \(P\) has block upper-triangular form
\[
\begin{pmatrix}
X & Z\\
0 & Y
\end{pmatrix}
\]
for some \(r\times s\) matrix \(Z\). Equivalently, \(P\) is in parabolic position, its top-left block is \(X\), and its bottom-right block is \(Y\).

**Lemma (over iff existence of an upper-right block).** For \(P\in GL_N\), \(X\in GL_r\), and \(Y\in GL_s\), \(P\) is over \((X,Y)\) if and only if there exists \(Z\in \mathrm{Mat}_{r\times s}(\mathbb{F}_g)\) such that
\[
\sigma(P)=
\begin{pmatrix}
X & Z\\
0 & Y
\end{pmatrix}.
\]
This follows from the characterization of parabolic position and the identifications of the top-left and bottom-right blocks.

**Lemma (block diagonals are over their entries).** For every \(X\in GL_r\) and \(Y\in GL_s\), the block diagonal \(\Delta_{r,s}(X,Y)\) is over \((X,Y)\); one takes \(Z=0\).

**Lemma (closure under multiplication).** If \(P\) is over \((X,Y)\) and \(Q\) is over \((X',Y')\), then \(PQ\) is over \((XX',YY')\).

**Proof.** Write
\[
P=\begin{pmatrix}X&Z\\0&Y\end{pmatrix},
\qquad
Q=\begin{pmatrix}X'&Z'\\0&Y'\end{pmatrix}.
\]
Then
\[
PQ=
\begin{pmatrix}
XX' & XZ'+ZY'\\
0 & YY'
\end{pmatrix},
\]
which is again in the required block upper-triangular form. \(\square\)

### 2.5 Radical and Levi subgroup

**Definition (unipotent radical).** Let
\[
\mathfrak{R}_{g,r,s}\le GL_N
\]
be the subgroup of all matrices over \((1_r,1_s)\). Equivalently,
\[
\mathfrak{R}_{g,r,s}=
\left\{
\begin{pmatrix}
1_r & Z\\
0 & 1_s
\end{pmatrix}
: Z\in \mathrm{Mat}_{r\times s}(\mathbb{F}_g)
\right\}.
\]
This is a subgroup: the identity is \(\Delta_{r,s}(1_r,1_s)\) (corresponding to \(Z=0\)), closure under multiplication follows from closure of the parabolic-over relation under multiplication, and closure under inverses follows because \(GL_N\) is finite, so every \(u\in \mathfrak{R}_{g,r,s}\) has finite order and \(u^{-1}=u^{\operatorname{ord}(u)-1}\) is again over \((1_r,1_s)\) by induction. Because \(\mathbb{F}_g\) is a finite field, the radical has \(g^{rs}\) elements.

**Definition (Levi embedding).** Define
\[
\Lambda_{g,r,s}:GL_r\times GL_s\to GL_N
\]
by
\[
\Lambda_{g,r,s}(X,Y)=\Delta_{r,s}(X,Y).
\]
By the multiplicativity and identity lemmas for block diagonals, this is a group homomorphism.

### 2.6 Restriction formula

For a function \(\Theta:GL_N\to\mathbb{C}\), \(X\in GL_r\), and \(Y\in GL_s\), define the parabolic restriction
\[
\operatorname{Res}_{r,s}(\Theta;X,Y)
=
\frac{1}{g^{rs}}
\sum_{\substack{P\in GL_N\\ P\text{ is over }(X,Y)}}\Theta(P).
\]
Equivalently, this is the average of \(\Theta\) over all matrices of block upper-triangular form with diagonal blocks \(X\) and \(Y\).

**Theorem (restriction as an average over the radical).** For every function \(\Theta:GL_N\to\mathbb{C}\), every \(X\in GL_r\), and every \(Y\in GL_s\),
\[
\operatorname{Res}_{r,s}(\Theta;X,Y)
=
\frac{1}{g^{rs}}
\sum_{H\in\mathfrak{R}_{g,r,s}}
\Theta\bigl(\Lambda_{g,r,s}(X,Y)\,H\bigr).
\]

**Proof.** The map
\[
H\longmapsto \Lambda_{g,r,s}(X,Y)\,H
\]
is a bijection from \(\mathfrak{R}_{g,r,s}\) to the set of matrices \(P\in GL_N\) that are over \((X,Y)\). Indeed, \(\Lambda_{g,r,s}(X,Y)\) is over \((X,Y)\), and multiplying it by an element of the radical, which is over \((1_r,1_s)\), gives another matrix over \((X,Y)\) by closure under multiplication. Conversely, if \(P\) is over \((X,Y)\), then
\[
H=\Lambda_{g,r,s}(X,Y)^{-1}P
\]
is over \((1_r,1_s)\), hence lies in the radical. The two sums therefore coincide. The factor \(g^{-rs}\) is exactly \(|\mathfrak{R}_{g,r,s}|^{-1}\), since the radical consists of all \(r\times s\) matrices over \(\mathbb{F}_g\). \(\square\)

## 3. Action on a group-algebra basis element

Assume \(g\) is prime. Let \(\pi\) be a complex representation of \(\operatorname{GL}_n(\mathbb{Q}_g)\) on a complex vector space \(V\), where \(\mathbb{Q}_g\) denotes the field of \(g\)-adic numbers. Let \(L:GL_n(\mathbb{F}_g)\to \operatorname{GL}_n(\mathbb{Q}_g)\) be the fixed section lifting each invertible matrix over \(\mathbb{F}_g\) to an invertible \(g\)-adic matrix reducing to it modulo \(g\). For \(E\in\mathbb{C}[GL_n(\mathbb{F}_g)]\), define the complex-linear endomorphism
\[
A_\pi(E)=\sum_{W\in GL_n(\mathbb{F}_g)} E_W\,\pi(L(W))\in \operatorname{End}_{\mathbb{C}}(V).
\]
This is the group-algebra action obtained by pushing the basis elements through the lift and then applying the representation.

**Theorem (action on a single basis element).** For \(W\in GL_n(\mathbb{F}_g)\) and \(c\in\mathbb{C}\),
\[
A_\pi(c\,W)=c\,\pi(L(W)).
\]

**Proof.** In the defining sum, all coefficients of the group-algebra element \(c\,W\) vanish except the coefficient of \(W\), which is \(c\). Hence the sum collapses to the single term \(c\,\pi(L(W))\). \(\square\)
