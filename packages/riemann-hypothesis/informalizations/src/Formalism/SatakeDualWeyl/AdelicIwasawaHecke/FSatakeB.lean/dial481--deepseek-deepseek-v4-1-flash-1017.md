---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FSatakeB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $L$ be a field equipped with a valuation taking values in the monoid obtained from the multiplicative integers by adjoining a zero. Let $\sigma:L\to L$ be a ring endomorphism, and let $n$ be a natural number. Write $M_n(L)$ for the ring of $n\times n$ matrices over $L$, indexed by $\{0,\dots,n-1\}$, and $GL_n(L)$ for its group of invertible elements. For $i\in\{0,\dots,n-1\}$, let $\operatorname{rev}(i)=n-1-i$. Let $J_n$ be the anti-identity matrix, whose $(i,j)$-entry is $1$ if $i+j+1=n$ and $0$ otherwise. For $A\in M_n(L)$, let $\Theta_\sigma(A)$ be the $\sigma$-twisted transpose defined by $(\Theta_\sigma(A))_{i,j}=\sigma(A_{j,i})$. Define
$$
G_\sigma=\{\,g\in GL_n(L): \Theta_\sigma(g)J_ng=J_n\,\}.
$$
This is a subgroup of $GL_n(L)$. For $b\in G_\sigma$ we write $b_{i,j}$ for the $(i,j)$-entry of its underlying matrix. An element $b\in G_\sigma$, or a matrix, is upper triangular if $b_{i,j}=0$ whenever $j<i$.

The central idea is that the anti-diagonal matrix $J_n$ pairs indices with their reversals, and the defining relation for $G_\sigma$ forces a $\sigma$-twisted inverse relation between diagonal entries at reversed indices. The main results are the diagonal compatibility relation forced by the anti-diagonal relation and the construction of diagonal elements of $G_\sigma$ from sequences satisfying that relation.

<!-- lean: Formalism.UG.P.fSatake_borel_iff -->
**Lemma 1 (Upper triangular criterion).** For $b\in G_\sigma$, $b$ is upper triangular if and only if its underlying matrix satisfies the usual upper-triangular condition $b_{i,j}=0$ whenever $j<i$.

*Proof.* This is exactly the definition of the upper-triangular predicate on $G_\sigma$ compared with the usual matrix condition.

<!-- lean: Formalism.UG.P.fSatake_borel_mul -->
**Lemma 2 (Closure under multiplication).** If $b,b'\in G_\sigma$ are upper triangular, then $bb'$ is upper triangular.

*Proof.* The underlying matrix of $bb'$ is the product of the underlying matrices of $b$ and $b'$. For $j<i$, the $(i,j)$-entry of this product is $\sum_k b_{i,k}b'_{k,j}$. If $k<i$, then $b_{i,k}=0$ because $b$ is upper triangular. If $k\ge i$, then $j<i\le k$, so $b'_{k,j}=0$ because $b'$ is upper triangular. Hence every summand vanishes, so $(bb')_{i,j}=0$ whenever $j<i$.

<!-- lean: Formalism.UG.P.fSatake_borel_inv -->
**Lemma 3 (Closure under inverse).** If $b\in G_\sigma$ is upper triangular, then $b^{-1}$ is upper triangular.

*Proof.* The underlying matrix of $b$ is invertible and upper triangular. The inverse of an invertible upper triangular matrix is upper triangular, by the usual back-substitution formula. Hence the underlying matrix of $b^{-1}$ is upper triangular.

<!-- lean: Formalism.UG.P.fSatake_diag_mul -->
**Lemma 4 (Diagonal of a product of upper triangular matrices).** If $A,B\in M_n(L)$ are upper triangular, then for every $i$,
$$
(AB)_{i,i}=A_{i,i}B_{i,i}.
$$

*Proof.* We have $(AB)_{i,i}=\sum_k A_{i,k}B_{k,i}$. If $k<i$, then $A_{i,k}=0$ because $A$ is upper triangular. If $k>i$, then $B_{k,i}=0$ because $B$ is upper triangular. Thus only the term $k=i$ survives, giving the claimed formula.

<!-- lean: Formalism.UG.P.fSatake_borel_diag_mul -->
**Lemma 5 (Diagonal of a product in the group).** If $b,b'\in G_\sigma$ are upper triangular, then for every $i$,
$$
(bb')_{i,i}=b_{i,i}b'_{i,i}.
$$

*Proof.* By Lemma 1, the underlying matrices of $b$ and $b'$ are upper triangular. The underlying matrix of $bb'$ is their matrix product. Applying Lemma 4 gives the result.

<!-- lean: Formalism.UG.P.fSatake_borel_diag_inv -->
**Lemma 6 (Diagonal of an inverse).** If $b\in G_\sigma$ is upper triangular, then for every $i$,
$$
(b^{-1})_{i,i}b_{i,i}=1.
$$

*Proof.* By Lemma 3, $b^{-1}$ is upper triangular. Applying Lemma 5 to $b^{-1}$ and $b$ gives
$$
(b^{-1}b)_{i,i}=(b^{-1})_{i,i}b_{i,i}.
$$
Since $b^{-1}b$ is the identity, its diagonal entry is $1$. Hence $(b^{-1})_{i,i}b_{i,i}=1$.

<!-- lean: Formalism.UG.P.fSatake_rev_iff -->
**Lemma 7 (Reversal index identity).** For $k,l\in\{0,\dots,n-1\}$,
$$
k+l+1=n \quad\Longleftrightarrow\quad k=\operatorname{rev}(l).
$$

*Proof.* The equation $k+l+1=n$ is equivalent to $k=n-1-l$, and $n-1-l=\operatorname{rev}(l)$.

<!-- lean: Formalism.UG.P.fSatake_cTJ -->
**Lemma 8 (Twisted transpose times the anti-identity).** For every $A\in M_n(L)$ and all $i,l$,
$$
(\Theta_\sigma(A)J_n)_{i,l}=\sigma(A_{\operatorname{rev}(l),i}).
$$

*Proof.* By definition of matrix multiplication,
$$
(\Theta_\sigma(A)J_n)_{i,l}=\sum_j \Theta_\sigma(A)_{i,j}(J_n)_{j,l}
=\sum_j \sigma(A_{j,i})(J_n)_{j,l}.
$$
The entry $(J_n)_{j,l}$ is $1$ exactly when $j+l+1=n$, which by Lemma 7 is equivalent to $j=\operatorname{rev}(l)$, and is $0$ otherwise. Hence only the term $j=\operatorname{rev}(l)$ survives, giving $\sigma(A_{\operatorname{rev}(l),i})$.

<!-- lean: Formalism.UG.P.fSatake_unit_diag_mat -->
**Lemma 9 (Diagonal compatibility for matrices satisfying the anti-diagonal relation).** Let $R\in M_n(L)$ be upper triangular. Suppose
$$
\Theta_\sigma(R)J_nR=J_n.
$$
Then for every $i$,
$$
\sigma(R_{i,i})R_{\operatorname{rev}(i),\operatorname{rev}(i)}=1.
$$

*Proof.* Evaluate the matrix relation at row $i$ and column $\operatorname{rev}(i)$. Since $i+\operatorname{rev}(i)+1=n$, the corresponding entry of $J_n$ is $1$, so
$$
1=(\Theta_\sigma(R)J_nR)_{i,\operatorname{rev}(i)}
=\sum_l (\Theta_\sigma(R)J_n)_{i,l}R_{l,\operatorname{rev}(i)}.
$$
By Lemma 8, $(\Theta_\sigma(R)J_n)_{i,l}=\sigma(R_{\operatorname{rev}(l),i})$. If $l<\operatorname{rev}(i)$, then $i<\operatorname{rev}(l)$, so $R_{\operatorname{rev}(l),i}=0$ because $R$ is upper triangular. If $l>\operatorname{rev}(i)$, then $R_{l,\operatorname{rev}(i)}=0$ because $R$ is upper triangular. Thus only $l=\operatorname{rev}(i)$ remains, and the sum equals
$$
\sigma(R_{\operatorname{rev}(\operatorname{rev}(i)),i})R_{\operatorname{rev}(i),\operatorname{rev}(i)}
=\sigma(R_{i,i})R_{\operatorname{rev}(i),\operatorname{rev}(i)}.
$$
Hence $\sigma(R_{i,i})R_{\operatorname{rev}(i),\operatorname{rev}(i)}=1$.

<!-- lean: Formalism.UG.P.fSatake_unit_diag -->
**Lemma 10 (Diagonal compatibility in the group).** If $b\in G_\sigma$ is upper triangular, then for every $i$,
$$
\sigma(b_{i,i})b_{\operatorname{rev}(i),\operatorname{rev}(i)}=1.
$$

*Proof.* Let $R$ be the underlying matrix of $b$. Since $b\in G_\sigma$, the defining relation gives $\Theta_\sigma(R)J_nR=J_n$. Since $b$ is upper triangular, $R$ is upper triangular. Applying Lemma 9 yields the claim.

<!-- lean: Formalism.UG.P.fSatake_diag_exists -->
**Theorem 11 (Existence of diagonal elements).** Let $e:\{0,\dots,n-1\}\to L$ satisfy
$$
\sigma(e_i)e_{\operatorname{rev}(i)}=1
$$
for every $i$. Then there exists $d\in G_\sigma$ such that the underlying matrix of $d$ is $\operatorname{diag}(e_i)$ and the underlying matrix of $d^{-1}$ is $\operatorname{diag}(e_i^{-1})$.

*Proof.* First, each $e_i$ is nonzero. Indeed, if $e_i=0$, then applying the hypothesis at $\operatorname{rev}(i)$ gives $\sigma(e_{\operatorname{rev}(i)})e_i=1$, whose left-hand side is $0$, a contradiction. Hence the diagonal matrix $D=\operatorname{diag}(e_i)$ is invertible, with inverse $D^{-1}=\operatorname{diag}(e_i^{-1})$. Let $d\in GL_n(L)$ be the element with underlying matrix $D$.

Since $\sigma$ is a ring endomorphism, $\Theta_\sigma(D)=\operatorname{diag}(\sigma(e_i))$. Thus
$$
(\Theta_\sigma(D)J_nD)_{i,l}=\sigma(e_i)(J_n)_{i,l}e_l.
$$
If $i+l+1=n$, then Lemma 7 gives $l=\operatorname{rev}(i)$, and the entry equals $\sigma(e_i)e_{\operatorname{rev}(i)}=1$. Otherwise the entry is $0$. Therefore $\Theta_\sigma(D)J_nD=J_n$, so $d\in G_\sigma$. The inverse of $d$ has underlying matrix $D^{-1}=\operatorname{diag}(e_i^{-1})$, as required.
