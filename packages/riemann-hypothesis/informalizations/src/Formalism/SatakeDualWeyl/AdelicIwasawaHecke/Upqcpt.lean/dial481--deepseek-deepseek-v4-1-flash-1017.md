---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Upqcpt.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes the compactness of two families of indefinite unitary groups over the complex numbers. The main results are that the group $U_{p,0}$ is compact for every $p$, and that for every $p,q$ the subgroup $U_{p,q}\cap B_{p,q}$ is compact, where $B_{p,q}$ is the block diagonal subgroup. The central idea is that the indefinite unitary condition together with commutation with the form $J_{p,q}$ forces ordinary unitarity, because $J_{p,q}^2$ is the identity. Ordinary unitary sets are closed and bounded, hence compact.

Throughout, let $N$ be a finite index set, let $M_N(\mathbb C)$ denote the algebra of complex matrices indexed by $N$, and let $\mathrm{GL}_N(\mathbb C)$ denote its group of invertible elements. For a matrix $A$, write $A^*$ for its conjugate transpose. If $\sigma$ is a ring endomorphism of a commutative ring and $A$ is a matrix over that ring, write $\operatorname{cT}_\sigma(A)$ for the transpose of the matrix obtained by applying $\sigma$ entrywise. For a matrix $J$ and an endomorphism $\sigma$, let $\mathrm{UJ}_\sigma(J)$ be the subgroup of $\mathrm{GL}_N(\mathbb C)$ consisting of units $u$ whose underlying matrix $\iota(u)$ satisfies $\operatorname{cT}_\sigma(\iota(u))J\iota(u)=J$. For the complex conjugation endomorphism, this becomes the condition $u^*Ju=J$.

For $p,q\ge 0$, let $J_{p,q}$ be the block matrix
$$J_{p,q}=\begin{pmatrix}I_p&0\\0&-I_q\end{pmatrix}$$
on the disjoint union of a $p$-element set and a $q$-element set. Let $U_{p,q}$ be the subgroup of $\mathrm{GL}_{p+q}(\mathbb C)$ defined by the indefinite unitary condition
$$U_{p,q}=\{u:\ u^*J_{p,q}u=J_{p,q}\}.$$
Let $B_{p,q}$ be the set of units $u\in \mathrm{GL}_{p+q}(\mathbb C)$ whose underlying matrix has zero upper-right and lower-left blocks. Finally, let $\mathsf{UC}$ denote the assertion that $U_{p,0}$ is compact for every $p$, and let $\mathsf{KC}$ denote the assertion that for every $p,q$ there exists a subgroup $H\le \mathrm{GL}_{p+q}(\mathbb C)$ whose underlying set is $U_{p,q}\cap B_{p,q}$ and is compact.

<!-- lean: Formalism.UG.P.cT_conj_eq_star -->
**Lemma 1 (Conjugate transpose equals transposed complex conjugation).** For every finite index set $N$ and every $A\in M_N(\mathbb C)$,
$$\operatorname{cT}_{\overline{\cdot}}(A)=A^*.$$

Proof. At entry $(i,j)$, the left side is $\overline{A_{j,i}}$, which is exactly the $(i,j)$-entry of the conjugate transpose. ∎

<!-- lean: Formalism.UG.P.isCompact_of_unitary -->
**Lemma 2 (Closed left-unitary matrix sets are compact).** Let $X\subseteq M_N(\mathbb C)$ be closed. If every $A\in X$ satisfies $A^*A=I_N$, then $X$ is compact.

Proof. For $A\in X$, the $(j,j)$-entry of $A^*A=I_N$ gives
$$\sum_i |A_{i,j}|^2=1.$$
Hence $|A_{i,j}|\le 1$ for every entry. Therefore $X$ is contained in the product over all pairs $(i,j)\in N\times N$ of the closed unit disk in $\mathbb C$. Since $N$ is finite, this product is compact. The set $X$ is closed by hypothesis, so it is a closed subset of a compact set and is therefore compact. ∎

<!-- lean: Formalism.UG.P.isCompact_units_of_unitary -->
**Lemma 3 (Unitary unit sets are compact).** Let $Y\subseteq M_N(\mathbb C)$ be closed. If every $A\in Y$ satisfies $A^*A=I_N$, then
$$\{u\in \mathrm{GL}_N(\mathbb C):\ \iota(u)\in Y\}$$
is compact.

Proof. By Lemma 2, $Y$ is compact. If $A\in Y$, then $A^*A=I_N$, so $\det(A^*)\det(A)=1$ and in particular $A$ is invertible; over a field a square matrix with a left inverse has that left inverse as its two-sided inverse, so $A^{-1}=A^*$. Thus the map $Y\to \mathrm{GL}_N(\mathbb C)$, $A\mapsto$ the unit with underlying matrix $A$, is well defined. It is continuous because its two components are the inclusion $A\mapsto A$ and $A\mapsto A^*$. Its image is exactly the set of units whose underlying matrix lies in $Y$. A continuous image of a compact set is compact. ∎

<!-- lean: Formalism.UG.P.mem_Upq_iff -->
**Theorem 4 (Membership in the indefinite unitary group).** For all $p,q$ and every $u\in \mathrm{GL}_{p+q}(\mathbb C)$,
$$u\in U_{p,q}\quad\Longleftrightarrow\quad u^*J_{p,q}u=J_{p,q}.$$

Proof. By definition, $U_{p,q}=\mathrm{UJ}_{\overline{\cdot}}(J_{p,q})$, whose membership condition is $\operatorname{cT}_{\overline{\cdot}}(\iota(u))J_{p,q}\iota(u)=J_{p,q}$. By Lemma 1, $\operatorname{cT}_{\overline{\cdot}}(\iota(u))=\iota(u)^*$, giving the stated condition. ∎

<!-- lean: Formalism.UG.P.Jpq_zero -->
**Lemma 5 (The form at $q=0$ is the identity).** For every $p$,
$$J_{p,0}=I_{\operatorname{Fin}p\oplus \operatorname{Fin}0}.$$

Proof. The block matrix has diagonal blocks $I_p$ and $-I_0$. The second block is empty, so the matrix is the identity. ∎

<!-- lean: Formalism.UG.P.indefinite_unitary_compact -->
**Theorem 6 (Compactness of the definite unitary groups).** The property $\mathsf{UC}$ holds: for every $p$, the group $U_{p,0}$ is compact.

Proof. Fix $p$. Let
$$X_p=\{A\in M_{\operatorname{Fin}p\oplus\operatorname{Fin}0}(\mathbb C):\ A^*A=I\}.$$
This set is closed because it is the zero set of the continuous map $A\mapsto A^*A-I$. By Lemma 3, the set of units whose underlying matrix lies in $X_p$ is compact. By Lemma 5, the condition $u^*J_{p,0}u=J_{p,0}$ is exactly $u^*u=I$. Therefore, by Theorem 4, this compact unit set is precisely $U_{p,0}$. ∎

<!-- lean: Formalism.UG.P.Jpq_eq_diagonal -->
**Lemma 7 (The form as a diagonal matrix).** For all $p,q$,
$$J_{p,q}=\operatorname{diag}(\varepsilon),$$
where $\varepsilon$ equals $1$ on the first summand and $-1$ on the second.

Proof. This is exactly the block diagonal matrix with blocks $I_p$ and $-I_q$. ∎

<!-- lean: Formalism.UG.P.Jpq_mul_self -->
**Lemma 8 (The form is an involution).** For all $p,q$,
$$J_{p,q}^2=I_{\operatorname{Fin}p\oplus\operatorname{Fin}q}.$$

Proof. By Lemma 7, $J_{p,q}$ is diagonal with entries $\pm1$. The product of two diagonal matrices is diagonal with entrywise products, and each entry squares to $1$. ∎

<!-- lean: Formalism.UG.P.JpqUnit -->
**Definition 9 (The unit represented by the form).** For all $p,q$, let $j_{p,q}\in \mathrm{GL}_{p+q}(\mathbb C)$ be the unit whose underlying matrix is $J_{p,q}$. By Lemma 8, its inverse is itself.

<!-- lean: Formalism.UG.P.mem_blockDiag_iff -->
**Lemma 10 (Block diagonal units are exactly those commuting with the form).** For all $p,q$ and every $v\in \mathrm{GL}_{p+q}(\mathbb C)$,
$$v\in B_{p,q}\quad\Longleftrightarrow\quad J_{p,q}\iota(v)=\iota(v)J_{p,q}.$$

Proof. Write
$$\iota(v)=\begin{pmatrix}A&B\\C&D\end{pmatrix}$$
according to the decomposition into the first and second summands. By Lemma 7,
$$J_{p,q}\iota(v)=\begin{pmatrix}A&B\\-C&-D\end{pmatrix},\qquad
\iota(v)J_{p,q}=\begin{pmatrix}A&-B\\C&-D\end{pmatrix}.$$
Equality holds exactly when $B=0$ and $C=0$, which is precisely the condition that $v$ lies in $B_{p,q}$. ∎

<!-- lean: Formalism.UG.P.maximal_compact_subgroup_compact -->
**Theorem 11 (Compactness of the block-diagonal indefinite unitary subgroup).** The property $\mathsf{KC}$ holds: for every $p,q$ there exists a subgroup $H_{p,q}\le \mathrm{GL}_{p+q}(\mathbb C)$ whose underlying set is $U_{p,q}\cap B_{p,q}$, and this set is compact.

Proof. Fix $p,q$. Let $H_{p,q}$ be the intersection of $U_{p,q}$ with the centralizer of $j_{p,q}$ in $\mathrm{GL}_{p+q}(\mathbb C)$, where the centralizer consists of the units commuting with $j_{p,q}$. By Theorem 4 and Lemma 10, a unit lies in $H_{p,q}$ exactly when its underlying matrix satisfies
$$A^*J_{p,q}A=J_{p,q}\quad\text{and}\quad J_{p,q}A=AJ_{p,q}.$$
Thus the underlying set of $H_{p,q}$ is $U_{p,q}\cap B_{p,q}$.

It remains to prove compactness. Let
$$Z_{p,q}=\{A\in M_{p+q}(\mathbb C):\ A^*J_{p,q}A=J_{p,q}\ \text{and}\ J_{p,q}A=AJ_{p,q}\}.$$
This set is closed, since it is defined by continuous matrix equations. If $A\in Z_{p,q}$, then using $J_{p,q}^2=I$ from Lemma 8 and the commutation $J_{p,q}A=AJ_{p,q}$, we compute
$$A^*A=A^*AJ_{p,q}^2=A^*(AJ_{p,q})J_{p,q}
=A^*(J_{p,q}A)J_{p,q}=(A^*J_{p,q}A)J_{p,q}=J_{p,q}^2=I.$$
Hence every element of $Z_{p,q}$ is left-unitary. By Lemma 3, the set of units whose underlying matrix lies in $Z_{p,q}$ is compact. This set is exactly the underlying set of $H_{p,q}$. Therefore $U_{p,q}\cap B_{p,q}$ is compact. ∎
