---
module: "src/Development/AbelianVarietyTheory/Definitions/TwistedInnerProducts/ValuationDetOfMemKO.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops integral and congruence matrix calculus over valued fields, specializing to nonarchimedean local fields for the integral-point subgroup $U_I$ (the image of $\mathrm{GL}_I(\mathcal O)$ in $\mathrm{GL}_I(K)$) and the principal congruence subgroup $P_I$ (the image of the kernel of reduction $\mathrm{GL}_I(\mathcal O)\to \mathrm{GL}_I(\mathcal O/\mathfrak m)$). The main results identify these subgroups by entrywise integrality and smallness, describe their determinant behavior and block decompositions, prove that $P_I$ is open, and show that the pullback Haar volumes of intersections of open compact subgroups with level-unipotent subgroups are nonzero and finite.

## 1. Integral and small matrices

<!-- lean: GlobalTheory.StepData.IntM -->
<!-- lean: GlobalTheory.StepData.MaxM -->
Let $K$ be a field equipped with a multiplicative valuation $v$, valuation ring $\mathcal O=\{x\in K:v(x)\le 1\}$, and maximal ideal $\mathfrak m=\{x\in K:v(x)<1\}$. For arbitrary index sets, call a matrix over $K$ **integral** if every entry lies in $\mathcal O$, and **small** if every entry lies in $\mathfrak m$, equivalently if every entry has valuation $<1$.

<!-- lean: GlobalTheory.StepData.MaxM.intM -->
<!-- lean: GlobalTheory.StepData.intM_zero -->
<!-- lean: GlobalTheory.StepData.maxM_zero -->
<!-- lean: GlobalTheory.StepData.intM_one -->
<!-- lean: GlobalTheory.StepData.IntM.add -->
<!-- lean: GlobalTheory.StepData.MaxM.add -->
<!-- lean: GlobalTheory.StepData.IntM.neg -->
<!-- lean: GlobalTheory.StepData.MaxM.neg -->
<!-- lean: GlobalTheory.StepData.IntM.mul -->
<!-- lean: GlobalTheory.StepData.IntM.mul_maxM -->
<!-- lean: GlobalTheory.StepData.MaxM.mul_intM -->
**Lemma 1 (matrix calculus).**  
1. Every small matrix is integral.  
2. The zero matrix is both integral and small, and the identity matrix is integral.  
3. Integral matrices are closed under addition, negation, and multiplication whenever the middle index set is finite.  
4. Small matrices are closed under addition and negation.  
5. If the middle index set is finite, then the product of an integral matrix and a small matrix, in either order, is small.

Proof. These are entrywise statements. Since $v(x)<1$ implies $v(x)\le 1$, small entries are integral. Addition and negation preserve $\mathcal O$, and products of integral entries are integral. For small matrices, the nonarchimedean inequality $v(x+y)\le \max(v(x),v(y))<1$ gives closure under addition, and $v(-x)=v(x)$ gives closure under negation. If $v(x)\le 1$ and $v(y)<1$, then $v(xy)=v(x)v(y)<1$; a finite sum of terms of valuation $<1$ again has valuation $<1$ by the ultrametric inequality. The finiteness of the middle index set is used precisely for these finite sums. ∎

## 2. The subgroups $U_I$ and $P_I$

Assume from now on (unless weaker hypotheses are noted) that $K$ is a nonarchimedean local field with its valuation $v$ and nonarchimedean topology, and let $I$ be a finite index set. Define

$$
U_I=\text{image of }\mathrm{GL}_I(\mathcal O)\text{ in }\mathrm{GL}_I(K),
$$

and let $P_I$ be the image in $\mathrm{GL}_I(K)$ of the kernel of the reduction map $\mathrm{GL}_I(\mathcal O)\to \mathrm{GL}_I(\mathcal O/\mathfrak m)$. Thus $P_I$ is the principal congruence subgroup congruent to the identity modulo $\mathfrak m$. For fixed $K$ and $I$, repeating the same parameters gives the same subgroup $P_I$; this congruence-simplification identity is $P_I=P_I$.

<!-- lean: GlobalTheory.StepData.mem_KO -->
<!-- lean: GlobalTheory.StepData.intM_of_mem_KO -->
**Lemma 2 (membership in $U_I$).**  
For $g\in \mathrm{GL}_I(K)$, one has $g\in U_I$ if and only if both $g$ and $g^{-1}$ are integral. In particular, every element of $U_I$ is integral.

Proof. If $g$ is the image of an invertible matrix over $\mathcal O$, then $g$ and its inverse are represented by matrices over $\mathcal O$, hence are integral. Conversely, suppose $g$ and $g^{-1}$ are integral. Viewing $g$ as a matrix over $\mathcal O$, its determinant lies in $\mathcal O$, and the determinant of $g^{-1}$, which is $\det(g)^{-1}$, also lies in $\mathcal O$. Hence $\det(g)$ is a unit of $\mathcal O$, so $g$ is invertible over $\mathcal O$ by the adjugate formula. Thus $g$ lies in the image of $\mathrm{GL}_I(\mathcal O)$. ∎

<!-- lean: GlobalTheory.StepData.exists_mem_KOne -->
**Lemma 3 (lifting small perturbations of the identity).**  
If $X$ is an $I\times I$ matrix over $K$ and $X-1$ is small, then there exists $g\in P_I$ whose underlying matrix is $X$.

Proof. Since $X=1+(X-1)$, the matrix $X$ is integral. Its reduction modulo $\mathfrak m$ is the identity, so $\det(X)$ reduces to $1$, hence $\det(X)$ is a unit in $\mathcal O$. Therefore $X$ is invertible over $\mathcal O$, and its image in $\mathrm{GL}_I(K)$ lies in $P_I$. ∎

<!-- lean: GlobalTheory.StepData.mem_KOne -->
**Lemma 4 (membership in $P_I$).**  
For $g\in \mathrm{GL}_I(K)$, one has $g\in P_I$ if and only if $g-1$ is small.

Proof. If $g$ comes from an element of $\mathrm{GL}_I(\mathcal O)$ reducing to the identity, then $g-1$ has all entries in $\mathfrak m$, hence is small. Conversely, if $g-1$ is small, Lemma 3 produces an element of $P_I$ with the same underlying matrix as $g$; since both are invertible matrices, they are equal. ∎

<!-- lean: GlobalTheory.StepData.KOne_le_KO -->
**Lemma 5 (inclusion).**  
$P_I\subseteq U_I$.

Proof. By definition $P_I$ is the image of a subgroup of $\mathrm{GL}_I(\mathcal O)$, so it is contained in the image of all of $\mathrm{GL}_I(\mathcal O)$, namely $U_I$. ∎

<!-- lean: GlobalTheory.StepData.residue_eq_zero_iff_lt -->
<!-- lean: GlobalTheory.StepData.residue_eq_iff_lt -->
**Lemma 6 (residue criteria).**  
For $x\in\mathcal O$, the residue of $x$ in $\mathcal O/\mathfrak m$ is zero if and only if $v(x)<1$. For $x,y\in\mathcal O$, their residues are equal if and only if $v(x-y)<1$.

Proof. The residue of $x$ is zero exactly when $x\in\mathfrak m$, which is exactly the condition $v(x)<1$. Applying this to $x-y$, which lies in $\mathcal O$, gives the second statement. ∎

<!-- lean: GlobalTheory.StepData.det_of_mem_KOne -->
<!-- lean: GlobalTheory.StepData.valuation_det_of_mem_KO -->
**Lemma 7 (determinants).**  
If $g\in P_I$, then $v(\det(g)-1)<1$. If $g\in U_I$, then $v(\det(g))=1$.

Proof. If $g\in P_I$, it is represented by a matrix over $\mathcal O$ reducing to the identity modulo $\mathfrak m$. Therefore its determinant reduces to $1$, so $\det(g)-1\in\mathfrak m$, giving $v(\det(g)-1)<1$. If $g\in U_I$, it is represented by an invertible matrix over $\mathcal O$, whose determinant is a unit of $\mathcal O$, hence has valuation $1$. ∎

<!-- lean: GlobalTheory.StepData.tame_det_of_mem_KOne -->
A character $\chi:K^\times\to \mathbb C^\times$ is **tame** if $\chi(x)=1$ whenever $v(x-1)<1$. By Lemma 7, if $\chi$ is tame and $g\in P_I$, then $\chi(\det(g))=1$.

<!-- lean: GlobalTheory.StepData.exists_mul_KOne -->
<!-- lean: GlobalTheory.StepData.inv_mul_mem_KOne -->
**Lemma 8 (perturbing by $P_I$).**  
If $g\in U_I$ and $X-g$ is small, then there exists $u\in P_I$ such that the underlying matrix of the group product $g u$ is $X$. Consequently, if $g\in U_I$ and $g'-g$ is small, then $g^{-1}g'\in P_I$.

Proof. Since $g\in U_I$, Lemma 2 gives that $g^{-1}$ is integral. Then

$$
g^{-1}X-1=g^{-1}(X-g)
$$

is the product of an integral matrix and a small matrix, hence is small by Lemma 1. By Lemma 3, there exists $u\in P_I$ with underlying matrix $g^{-1}X$. Then $g u=X$. For the consequence, take $X=g'$ and use $g^{-1}g'=u$. ∎

## 3. Block matrices

<!-- lean: GlobalTheory.StepData.blockGL -->
Let $I,J$ be finite index sets. Over any field $K$ (with no valuation or topology needed), for $S\in \mathrm{GL}_I(K)$, $R\in \mathrm{GL}_J(K)$, and a matrix $B$ of size $I\times J$, define the block upper triangular matrix

$$
b(S,B,R)=\begin{pmatrix}S&B\\0&R\end{pmatrix}\in \mathrm{GL}_{I\sqcup J}(K).
$$

Its inverse is

$$
b(S,B,R)^{-1}=
\begin{pmatrix}
S^{-1} & -S^{-1}BR^{-1}\\
0 & R^{-1}
\end{pmatrix}.
$$

<!-- lean: GlobalTheory.StepData.intM_fromBlocks -->
<!-- lean: GlobalTheory.StepData.maxM_fromBlocks -->
**Lemma 9 (blockwise integrality and smallness).**  
Over any valued field $K$ and for arbitrary index sets, a block matrix

$$
X=\begin{pmatrix}A&B\\C&D\end{pmatrix}
$$

is integral if and only if all four blocks $A,B,C,D$ are integral. It is small if and only if all four blocks are small.

Proof. This is immediate from the definition of the block matrix. ∎

<!-- lean: GlobalTheory.StepData.blockGL_mem_KO -->
**Lemma 10 (block upper triangular elements of $U$).**  
For a nonarchimedean local field $K$, if $S\in U_I$, $R\in U_J$, and $B$ is integral, then $b(S,B,R)\in U_{I\sqcup J}$.

Proof. The matrix $b(S,B,R)$ is integral because $S,B,R$ are integral and the zero block is integral. Its inverse has blocks $S^{-1}$, $-S^{-1}BR^{-1}$, $0$, and $R^{-1}$. Since $S\in U_I$ and $R\in U_J$, their inverses are integral by Lemma 2; the product $S^{-1}B$ is integral, and then $(S^{-1}B)R^{-1}$ is integral. Hence the upper-right block of the inverse is integral. Thus both the matrix and its inverse are integral, so Lemma 2 gives membership in $U_{I\sqcup J}$. ∎

<!-- lean: GlobalTheory.StepData.det_blockGL -->
**Lemma 11 (determinant of block upper triangular matrices).**  
Over any field $K$, for $S\in \mathrm{GL}_I(K)$, $R\in \mathrm{GL}_J(K)$, and $B$ of size $I\times J$,

$$
\det(b(S,B,R))=\det(S)\det(R).
$$

Proof. This is the usual determinant formula for block upper triangular matrices. ∎

<!-- lean: GlobalTheory.StepData.blocks_inv -->
**Lemma 12 (inverse blocks).**  
Let $X\in U_{I\sqcup J}$ and write

$$
X=\begin{pmatrix}A&B\\C&D\end{pmatrix},\qquad
X^{-1}=\begin{pmatrix}A_1&B_1\\C_1&D_1\end{pmatrix}.
$$

If $C$ is small, then

$$
AA_1-1_I \text{ is small},\qquad
DD_1-1_J \text{ is small},\qquad
C_1 \text{ is small}.
$$

Proof. Since $X\in U_{I\sqcup J}$, both $X$ and $X^{-1}$ are integral by Lemma 2, so all eight blocks $A,B,C,D,A_1,B_1,C_1,D_1$ are integral. From the block equation $X^{-1}X=1$, we have

$$
A_1A+B_1C=1,\qquad C_1A+D_1C=0.
$$

The first equation gives $A_1A-1=-B_1C$, a product of an integral matrix and the small matrix $C$, hence small. By Lemma 3, choose $u\in P_I$ with underlying matrix $A_1A$. Since $P_I\subseteq U_I$, Lemma 2 gives that $u^{-1}$ is integral. Since $A_1A=u$ is invertible, $A$ is invertible and $A^{-1}=u^{-1}A_1$. From $C_1A+D_1C=0$, multiplying on the right by $A^{-1}$, we get

$$
C_1=-D_1C A^{-1}=-D_1C u^{-1}A_1.
$$

Here $D_1C$ is small because $D_1$ is integral and $C$ is small; then $(D_1C)u^{-1}$ is small because $u^{-1}$ is integral; and finally $((D_1C)u^{-1})A_1$ is small because $A_1$ is integral. Thus $C_1$ is small. Finally, the block equation $XX^{-1}=1$ gives

$$
AA_1+BC_1=1,\qquad CB_1+DD_1=1.
$$

Thus $AA_1-1=-BC_1$ is small, and $DD_1-1=-CB_1$ is small. ∎

<!-- lean: GlobalTheory.StepData.exists_mem_KO_of_mul -->
**Lemma 13 (recognizing $U$ from an almost identity product).**  
If $A,A'$ are integral matrices and $AA'-1$ is small, then there exists $g\in U_I$ whose underlying matrix is $A$.

Proof. By Lemma 3, choose $u\in P_I$ with underlying matrix $AA'$. Then

$$
A(A'u^{-1})=(AA')u^{-1}=1,
$$

so $A$ is invertible with inverse $A'u^{-1}$. This inverse is integral because $A'$ is integral and $u^{-1}$ is integral by Lemma 2 and $u\in P_I\subseteq U_I$. Hence both $A$ and its inverse are integral, so $A\in U_I$ by Lemma 2. ∎

<!-- lean: GlobalTheory.StepData.exists_diag_blocks -->
**Lemma 14 (diagonal blocks lie in $U$).**  
Let $X\in U_{I\sqcup J}$ and write

$$
X=\begin{pmatrix}A&B\\C&D\end{pmatrix}.
$$

If $C$ is small, then there exist $S\in U_I$ and $R\in U_J$ whose underlying matrices are $A$ and $D$, respectively.

Proof. Write $X^{-1}=\begin{pmatrix}A_1&B_1\\C_1&D_1\end{pmatrix}$. By Lemma 12, $AA_1-1$ and $DD_1-1$ are small. Since $X^{-1}$ is integral, $A_1$ and $D_1$ are integral. Lemma 13 applied to $(A,A')=(A,A_1)$ gives $S\in U_I$ with underlying matrix $A$, and applied to $(D,D_1)$ gives $R\in U_J$ with underlying matrix $D$. ∎

<!-- lean: GlobalTheory.StepData.tame_det_blocks -->
**Lemma 15 (tame determinants of block matrices).**  
Let $\chi$ be a tame character. Let $X\in U_{I\sqcup J}$, write

$$
X=\begin{pmatrix}A&B\\C&D\end{pmatrix},
$$

and assume $C$ is small. If $S\in \mathrm{GL}_I(K)$ and $R\in \mathrm{GL}_J(K)$ have underlying matrices $A$ and $D$, respectively, then

$$
\chi(\det(X))=\chi(\det(S))\,\chi(\det(R)).
$$

Proof. By Lemma 14, there exist $S'\in U_I$ and $R'\in U_J$ with underlying matrices $A$ and $D$. Since elements of $\mathrm{GL}_I(K)$ and $\mathrm{GL}_J(K)$ are determined by their underlying matrices, $S'=S$ and $R'=R$, so $S\in U_I$ and $R\in U_J$. Since $X\in U_{I\sqcup J}$, Lemma 2 shows that $X$ is integral, so its upper-right block $B$ is integral. Form the block upper triangular matrix $b(S,B,R)$. By Lemma 10 it lies in $U_{I\sqcup J}$. The difference $X-b(S,B,R)$ has only the lower-left block $C$, which is small, so $X-b(S,B,R)$ is small. By Lemma 8, $b(S,B,R)^{-1}X\in P_{I\sqcup J}$. Since $\chi$ is tame, Lemma 7 gives $\chi(\det(b(S,B,R)^{-1}X))=1$. Therefore

$$
\chi(\det(X))=\chi(\det(b(S,B,R))).
$$

Using Lemma 11, $\det(b(S,B,R))=\det(S)\det(R)$, and multiplicativity of $\chi$ gives the claim. ∎

## 4. Openness and Haar measure

<!-- lean: GlobalTheory.StepData.isOpen_KOne -->
**Lemma 16 (openness of $P_I$).**  
The subgroup $P_I$ is open in $\mathrm{GL}_I(K)$.

Proof. By Lemma 4,

$$
P_I=\{g\in \mathrm{GL}_I(K): g-1 \text{ is small}\}.
$$

This is the finite intersection over all entries $(i,j)$ of the sets

$$
\{g: v((g-1)_{ij})<1\}.
$$

Each coordinate map $g\mapsto (g-1)_{ij}$ is continuous, and $\mathfrak m=\{x:v(x)<1\}$ is open in $K$. Since $I$ is finite, the intersection is open. ∎

<!-- lean: GlobalTheory.StepData.volN_ne_zero_ne_top -->
Let $I$ be a finite index set and let $c,p\in\mathbb N$. Define the level function $\operatorname{lev}_p\colon I\sqcup \{1,\dots,c\}\to \mathbb N$ by $\operatorname{lev}_p(i)=p$ for $i\in I$ and $\operatorname{lev}_p(j)=j$ for $j\in\{1,\dots,c\}$. Let $N_{I,c,p}\subseteq \mathrm{GL}_{I\sqcup \{1,\dots,c\}}(K)$ be the subgroup generated by all $g\in \mathrm{GL}_{I\sqcup \{1,\dots,c\}}(K)$ satisfying $g_{rs}=\delta_{rs}$ whenever $\operatorname{lev}_p(s)\le \operatorname{lev}_p(r)$ (equivalently, all such matrices). Given an additive Haar measure $\nu$ on $K$, define the measure $\nu_{I,c,p}$ on $N_{I,c,p}$ as the pullback (comap) along the coordinate map $g\mapsto (g_{rs})_{\operatorname{lev}_p(r)<\operatorname{lev}_p(s)}$ of the product measure $\prod_{\operatorname{lev}_p(r)<\operatorname{lev}_p(s)}\nu$ on $K^{\{(r,s)\,:\,\operatorname{lev}_p(r)<\operatorname{lev}_p(s)\}}$.

**Theorem 17 (nonzero finite Haar volume).**  
Let $K$ be a nonarchimedean local field, equipped with its Borel measurable structure, and let $\nu$ be an additive Haar measure on $K$. Let $I$ be a finite index set, let $c,p\in\mathbb N$, and let $N_{I,c,p}$ and $\nu_{I,c,p}$ be as defined above. If $H\subseteq \mathrm{GL}_{I\sqcup \{1,\dots,c\}}(K)$ is an open and compact subgroup, then

$$
\nu_{I,c,p}(H\cap N_{I,c,p})\ne 0,\qquad
\nu_{I,c,p}(H\cap N_{I,c,p})\ne \infty.
$$

Equivalently,

$$
0<\nu_{I,c,p}(H\cap N_{I,c,p})<\infty.
$$

Proof. The simple-sum measure is the pullback of the product Haar measure along the coordinate projection from $N_{I,c,p}$ to its strictly-upper-level entries in $K$. For the lower bound, the continuous parametrization map sending a coordinate tuple to the corresponding matrix in $N_{I,c,p}\subseteq \mathrm{GL}_{I\sqcup \{1,\dots,c\}}(K)$ maps the zero tuple to the identity matrix, which lies in $H$; thus the preimage of $H$ under this parametrization is a nonempty open set in the coordinate space, hence has positive product Haar measure, and it is contained in the coordinate image of $H\cap N_{I,c,p}$, so the volume is nonzero. For the upper bound, the coordinate image of $H\cap N_{I,c,p}$ is contained in the image of the compact set $H$ under the continuous coordinate projection from $\mathrm{GL}_{I\sqcup \{1,\dots,c\}}(K)$ to the coordinate space. This image is compact, hence has finite Haar measure, so the volume is finite. ∎

The results above show that $U_I$ is the integral-point subgroup of $\mathrm{GL}_I(K)$, that $P_I$ is the open principal congruence subgroup consisting of matrices whose difference from the identity is small, and that determinant and block decompositions behave compatibly with these integral and congruence conditions.
