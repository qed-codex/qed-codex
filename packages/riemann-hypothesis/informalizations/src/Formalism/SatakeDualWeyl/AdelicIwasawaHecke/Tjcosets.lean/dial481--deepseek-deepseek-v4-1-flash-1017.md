---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Tjcosets.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a double-coset counting theorem for the general linear group over a nonarchimedean completion of a number field. The central object is the indicator of the double coset of a diagonal unit with the first $j$ diagonal entries equal to a uniformizer. The theorem counts, in the quotient by the integral general linear group, the cosets on which this indicator is nonzero, and proves the product identity
\[
\lvert\mathcal C_{n,j,v}\rvert\prod_{i=0}^{j-1}\bigl(q_v^{i+1}-1\bigr)
=
\prod_{i=0}^{j-1}\bigl(q_v^{n-i}-1\bigr),
\]
where $q_v$ is the absolute norm of the place $v$. The proof combines an elementary double-coset criterion with the standard identification of the relevant double cosets with $(n-j)$-dimensional subspaces of $\kappa_v^n$ (equivalently, by duality, $j$-dimensional subspaces), together with three arithmetic product identities.

We use the following notation. Let $\mathbb M$ be the ordered monoid obtained by adjoining a least element $0$ to the multiplicative copy of $\mathbb Z$; its identity is $1$, and $\tau\in\mathbb M$ denotes the element corresponding to $-1\in\mathbb Z$. For a number field $F$ and a height-one prime $v$ of its ring of integers, let $F_v$ be the $v$-adic completion, let $w_v\colon F_v\to\mathbb M$ be the normalized $v$-adic valuation, and let
\[
O_v=\{x\in F_v: w_v(x)\le 1\}
\]
be the subring of $v$-adic integers. Let $\mathfrak m_v$ be the maximal ideal of $O_v$, let $\kappa_v=O_v/\mathfrak m_v$ be the residue field, and let $\operatorname{res}_v\colon O_v\to\kappa_v$ be the residue map. Let $q_v$ be the absolute norm of the prime ideal $v$. An element $\omega\in F_v$ is a uniformizer if $w_v(\omega)=\tau$.

For a field $L$, a natural number $d$, and a subring $O\subseteq L$, let $\Gamma_{O,d}$ be the image of $GL_d(O)$ in $GL_d(L)$ under entrywise inclusion. For nonzero $\rho\in L$ and natural $k$, let $\Delta_{d,k}(\rho)\in GL_d(L)$ be the diagonal unit whose first $k$ diagonal entries are $\rho$ and whose remaining diagonal entries are $1$; if $k>d$, all diagonal entries are $\rho$. Let
\[
T_{O,d,k,\rho}\colon GL_d(L)\to\mathbb Z
\]
be the indicator of the double coset $\Gamma_{O,d}\Delta_{d,k}(\rho)\Gamma_{O,d}$.

<!-- lean: Formalism.UG.P.tjcosets_prod_shift -->
**Lemma 1 (Product shift identity).** For every integer $Q$ and natural numbers $J,M$,
\[
\left(\prod_{i=0}^{J-1}(Q^{i+1}-1)\right)
\left(\prod_{i=0}^{M-1}(Q^{J+M-i}-1)\right)
=
\prod_{i=0}^{J+M-1}(Q^{i+1}-1).
\]

*Proof.* Induct on $M$. For $M=0$, the second product is empty and the identity reduces to the definition of the right-hand product. For the induction step, split off the last factor on the right and use the induction hypothesis; after reindexing, the remaining factor is exactly $Q^{J+M+1}-1$. ∎

<!-- lean: Formalism.UG.P.tjcosets_cast_gl -->
**Lemma 2 (Factoring a Gaussian product).** Let $q,N,m$ be natural numbers with $1\le q$ and $m\le N$. Then, as integers,
\[
\prod_{i=0}^{m-1}\bigl(q^{N}-q^i\bigr)
=
q^{\sum_{i=0}^{m-1} i}
\prod_{i=0}^{m-1}\bigl(q^{N-i}-1\bigr).
\]

*Proof.* Since $m\le N$ and $q\ge1$, each difference $q^{N}-q^i$ is nonnegative and factors as $q^i(q^{N-i}-1)$. Multiplying these factorizations over $i=0,\dots,m-1$ and collecting the powers of $q$ gives the displayed identity. ∎

<!-- lean: Formalism.UG.P.tjcosets_arith -->
**Lemma 3 (Arithmetic consequence of the frame count).** Let $q,n,j,C$ be natural numbers with $q\ge2$ and $j\le n$. Assume
\[
C\prod_{i=0}^{n-j-1}\bigl(q^{n-j}-q^i\bigr)
=
\prod_{i=0}^{n-j-1}\bigl(q^{n}-q^i\bigr).
\]
Then, in $\mathbb Z$,
\[
C\prod_{i=0}^{j-1}\bigl(q^{i+1}-1\bigr)
=
\prod_{i=0}^{j-1}\bigl(q^{n-i}-1\bigr).
\]

*Proof.* Write $n=j+m$. Apply Lemma 2 to the two products appearing in the hypothesis, with $N=m$ in the first and $N=j+m$ in the second. Since $q\ge2$, the common factor $q^{\sum_{i=0}^{m-1}i}$ is nonzero and may be cancelled. This gives
\[
C\prod_{i=0}^{m-1}\bigl(q^{m-i}-1\bigr)
=
\prod_{i=0}^{m-1}\bigl(q^{j+m-i}-1\bigr).
\]
By Lemma 1 with $J=0$, the left-hand product $\prod_{i=0}^{m-1}(q^{m-i}-1)$ equals $\prod_{i=0}^{m-1}(q^{i+1}-1)$. Now multiply the desired identity by the nonzero product $\prod_{i=0}^{m-1}(q^{i+1}-1)$ and use the two instances of Lemma 1 with parameters $(j,m)$ and $(m,j)$; the resulting equality is exactly the one just obtained. Cancelling the nonzero product yields the claim. ∎

We now fix a number field $F$ and a height-one prime $v$ of its ring of integers.

<!-- lean: Formalism.UG.P.tjcosets_isLocalRing -->
**Theorem 4 (The completion integers form a local ring).** The ring $O_v$ is a local ring.

*Proof.* The completion $F_v$ is a complete discretely valued field, and $O_v$ is its valuation ring. The valuation ring of a discretely valued field is local, with maximal ideal $\{x\in O_v: w_v(x)<1\}$. ∎

<!-- lean: Formalism.UG.P.tjcosets_finite -->
**Theorem 5 (Finiteness of the residue field).** The residue field $\kappa_v$ is finite.

*Proof.* Since $F$ is a number field, the residue field of the completion at the height-one prime $v$ is a finite extension of the finite residue field of the prime $v$. Hence $\kappa_v$ is finite. ∎

<!-- lean: Formalism.UG.P.tjcosets_lt_one_iff -->
**Lemma 6 (Order description of the value monoid).** For every $\xi\in\mathbb M$,
\[
\xi<1 \quad\Longleftrightarrow\quad \xi\le\tau.
\]

*Proof.* If $\xi=0$, both sides are true. If $\xi\ne 0$, write it as the image of $r\in\mathbb Z$. Then $\xi<1$ means $r<0$, and $\xi\le\tau$ means $r\le -1$. These are equivalent. ∎

<!-- lean: Formalism.UG.P.tjcosets_mem_max -->
**Lemma 7 (Residue zero and small valuation).** For every $u\in O_v$,
\[
\operatorname{res}_v(u)=0
\quad\Longleftrightarrow\quad
w_v(u)<1.
\]

*Proof.* The residue map is the quotient map by the maximal ideal $\mathfrak m_v$. In the valuation ring $O_v$, the maximal ideal is exactly the set of elements whose valuation is $<1$. ∎

<!-- lean: Formalism.UG.P.tjcosets_ne_zero -->
**Lemma 8 (A uniformizer is nonzero).** If $\omega\in F_v$ satisfies $w_v(\omega)=\tau$, then $\omega\ne0$.

*Proof.* The valuation of $0$ is $0\in\mathbb M$, while $\tau\ne0$. Hence an element of valuation $\tau$ cannot be zero. ∎

<!-- lean: Formalism.UG.P.tjcosets_hmax -->
**Lemma 9 (Uniformizer translation and the maximal ideal).** Let $\eta\in F_v$ be a uniformizer, so $w_v(\eta)=\tau$. For every $y\in O_v$,
\[
\eta^{-1}y\in O_v
\quad\Longleftrightarrow\quad
\operatorname{res}_v(y)=0.
\]

*Proof.* By Lemma 7, $\operatorname{res}_v(y)=0$ is equivalent to $w_v(y)<1$. By Lemma 6, this is equivalent to $w_v(y)\le\tau$. Since $w_v(\eta)=\tau$, this is equivalent to
\[
w_v(\eta^{-1}y)=\tau^{-1}w_v(y)\le1,
\]
which is exactly the condition $\eta^{-1}y\in O_v$. ∎

<!-- lean: Formalism.UG.P.tjcosets_card_residue -->
**Theorem 10 (Cardinality of the residue field).** The residue field $\kappa_v$ has cardinality $q_v$:
\[
\lvert\kappa_v\rvert=q_v.
\]

*Proof.* The residue map $O_v\to\kappa_v$ has kernel $\mathfrak m_v$. Composing with the natural map from the ring of integers of $F$ to $O_v$ gives a surjective ring homomorphism
\[
\mathcal O_F\longrightarrow \kappa_v
\]
whose kernel is the prime ideal $v$. Surjectivity follows from the standard approximation of $v$-adic integers modulo $\mathfrak m_v$ by algebraic integers. Hence $\kappa_v\simeq \mathcal O_F/v$, and therefore $\lvert\kappa_v\rvert$ equals the absolute norm of $v$, namely $q_v$. ∎

<!-- lean: Formalism.UG.P.tjcosets_tj_ne_zero -->
**Theorem 11 (Double-coset criterion for nonzero indicator).** Let $L$ be a field, $O\subseteq L$ a subring, and $d,k$ natural numbers. Let $\rho\in L$ be nonzero and let $G\in GL_d(L)$. Then
\[
T_{O,d,k,\rho}(G)\ne0
\quad\Longleftrightarrow\quad
G=\alpha\,\Delta_{d,k}(\rho)\,\beta
\]
for some $\alpha,\beta\in\Gamma_{O,d}$.

*Proof.* By definition, $T_{O,d,k,\rho}$ is the indicator of the double coset $\Gamma_{O,d}\Delta_{d,k}(\rho)\Gamma_{O,d}$. Since it takes only the values $0$ and $1$, being nonzero is exactly membership in that double coset. The condition $G=\alpha\Delta_{d,k}(\rho)\beta$ with $\alpha,\beta\in\Gamma_{O,d}$ is precisely membership in the double coset. ∎

<!-- lean: Formalism.UG.P.Tj_double_coset_decomposition -->
**Theorem 12 (Double-coset decomposition and counting).** Let $F$ be a number field, let $v$ be a height-one prime of its ring of integers, let $n$ be a natural number, and let $\varpi\in O_v$ be a uniformizer. For every $j\le n$, let $\mathcal C_{n,j,v}$ be the set of cosets in $GL_n(F_v)/\Gamma_{O_v,n}$ represented by a matrix $G$ such that $T_{O_v,n,j,\varpi}(G)\ne0$. Then
\[
\lvert\mathcal C_{n,j,v}\rvert
\prod_{i=0}^{j-1}\bigl(q_v^{i+1}-1\bigr)
=
\prod_{i=0}^{j-1}\bigl(q_v^{n-i}-1\bigr),
\]
with the equality taken in $\mathbb Z$.

*Proof.* By Theorem 11, the set $\mathcal C_{n,j,v}$ consists exactly of the cosets meeting the double coset
\[
\Gamma_{O_v,n}\,\Delta_{n,j}(\varpi)\,\Gamma_{O_v,n}.
\]
The standard local double-coset description identifies these cosets with $GL_n(\kappa_v)/P_{n,j}$, where $P_{n,j}$ is the parabolic subgroup of matrices whose upper-right $j\times (n-j)$ block vanishes, and hence with the $(n-j)$-dimensional subspaces of $\kappa_v^n$ (equivalently, by duality, with the $j$-dimensional subspaces). If $C=\lvert\mathcal C_{n,j,v}\rvert$, then counting ordered linearly independent $(n-j)$-tuples in $\kappa_v^n$ by their $(n-j)$-dimensional span gives
\[
C\prod_{i=0}^{n-j-1}\bigl(q_v^{n-j}-q_v^i\bigr)
=
\prod_{i=0}^{n-j-1}\bigl(q_v^n-q_v^i\bigr).
\]
The residue field is finite of cardinality $q_v$ by Theorems 5 and 10, so $q_v\ge2$. Applying Lemma 3 with $q=q_v$, $n$, $j$, and $C$ yields the desired identity. ∎
