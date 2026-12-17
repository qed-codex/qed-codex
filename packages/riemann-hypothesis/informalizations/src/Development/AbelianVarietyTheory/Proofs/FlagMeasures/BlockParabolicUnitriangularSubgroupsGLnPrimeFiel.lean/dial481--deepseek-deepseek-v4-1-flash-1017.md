---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BlockParabolicUnitriangularSubgroupsGLnPrimeFiel.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $\ell$ be a prime and $k=\mathbb F_\ell=\mathbb Z/\ell\mathbb Z$. For $n\ge 0$, let $M_n=M_n(k)$ be the algebra of $n\times n$ matrices over $k$, and let $\operatorname{GL}_n=M_n^\times$ be its group of units. We write $\operatorname{mat}(h)$ for the underlying matrix of $h\in \operatorname{GL}_n$.

The central result describes the parabolic subgroup of $\operatorname{GL}_n$ consisting of block upper triangular matrices with a prescribed block size, together with the upper unitriangular subgroup. It shows that these sets are subgroups, that the two diagonal block maps are multiplicative on the parabolic, and that the parabolic has cardinality

$$
|\operatorname{GL}_a(k)|\,|\operatorname{GL}_b(k)|\,\ell^{ab}
$$

when $n=a+b$. The proof is by explicit block decomposition and fibre counting.

<!-- lean: GlobalTheory.GLm.ParBasic.ur -->
For $M\in M_n$, we use the convention that an entry whose index lies outside $\{0,\dots,n-1\}$ is $0$. For $a,b\ge 0$, define the top-left block $\tau_a(M)\in M_a$, the bottom-right block $\beta_{a,b}(M)\in M_b$, and, when $M\in M_{a+b}$, the upper-right block $\rho_{a,b}(M)\in \operatorname{Mat}_{a\times b}(k)$ by

$$
(\tau_a(M))_{ij}=M_{ij},\qquad
(\beta_{a,b}(M))_{ij}=M_{a+i,a+j},\qquad
(\rho_{a,b}(M))_{ij}=M_{i,a+j}.
$$

Thus $\tau_a$ restricts to the first $a$ rows and columns, $\beta_{a,b}$ restricts to the last $b$ rows and columns, and $\rho_{a,b}$ extracts the upper-right $a\times b$ block.

Say that $M\in M_n$ is $a$-block upper triangular, written $\operatorname{Par}_a(M)$, if

$$
j<a\le i \implies M_{ij}=0.
$$

For $n=a+b$, this says exactly that the lower-left $b\times a$ block is zero.

<!-- lean: GlobalTheory.GLm.ParBasic.blkM -->
For $A\in M_a$, $C\in \operatorname{Mat}_{a\times b}(k)$, and $D\in M_b$, define the block matrix

$$
\operatorname{Blk}(A,C,D)
=
\begin{pmatrix}
A & C\\
0 & D
\end{pmatrix}
$$

viewed as an $(a+b)\times(a+b)$ matrix after the standard identification of $\{0,\dots,a+b-1\}$ with the disjoint union of $\{0,\dots,a-1\}$ and $\{a,\dots,a+b-1\}$.

A matrix $M\in M_n$ is called upper unitriangular if

$$
j<i \implies M_{ij}=0,
\qquad
M_{ii}=1
$$

for all indices $i,j$.

For $X\in M_n$, let $\gamma(X)$ be the element of $\operatorname{GL}_n$ whose underlying matrix is $X$ when $X$ is a unit, and the identity element otherwise.

<!-- lean: GlobalTheory.GLm.ParBasic.tl_apply -->
<!-- lean: GlobalTheory.GLm.ParBasic.br_apply -->
**Lemma 1** (block entries).: For $M\in M_{a+b}$ and $i,j\in\{0,\dots,a-1\}$,

$$
(\tau_a(M))_{ij}=M_{ij}.
$$

For $i,j\in\{0,\dots,b-1\}$,

$$
(\beta_{a,b}(M))_{ij}=M_{a+i,a+j}.
$$

<!-- lean: GlobalTheory.GLm.ParBasic.tl_blkM -->
<!-- lean: GlobalTheory.GLm.ParBasic.br_blkM -->
<!-- lean: GlobalTheory.GLm.ParBasic.ur_blkM -->
**Lemma 2** (extraction from a block matrix).: For $A\in M_a$, $C\in \operatorname{Mat}_{a\times b}(k)$, and $D\in M_b$,

$$
\tau_a(\operatorname{Blk}(A,C,D))=A,\qquad
\beta_{a,b}(\operatorname{Blk}(A,C,D))=D,\qquad
\rho_{a,b}(\operatorname{Blk}(A,C,D))=C.
$$

<!-- lean: GlobalTheory.GLm.ParBasic.inPar_iff -->
**Lemma 3** (lower-left zero criterion).: For $M\in M_{a+b}$,

$$
\operatorname{Par}_a(M)
\iff
M_{a+i,j}=0
\quad\text{for all }i\in\{0,\dots,b-1\},\ j\in\{0,\dots,a-1\}.
$$

Proof. This is the definition of $\operatorname{Par}_a$ restricted to the lower-left block. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.inPar_blkM -->
**Lemma 4** (assembled matrices are block upper triangular).: For every $A\in M_a$, $C\in \operatorname{Mat}_{a\times b}(k)$, and $D\in M_b$,

$$
\operatorname{Par}_a(\operatorname{Blk}(A,C,D)).
$$

Proof. The lower-left block of $\operatorname{Blk}(A,C,D)$ is zero by construction. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.blkM_eq -->
**Lemma 5** (block decomposition).: If $M\in M_{a+b}$ and $\operatorname{Par}_a(M)$, then

$$
M=\operatorname{Blk}\bigl(\tau_a(M),\rho_{a,b}(M),\beta_{a,b}(M)\bigr).
$$

Proof. Compare entries in the four blocks. The three displayed blocks give the top-left, upper-right, and bottom-right entries by definition, while the lower-left entries vanish by $\operatorname{Par}_a(M)$. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.det_blkM -->
**Lemma 6** (determinant of a block matrix).: For $A\in M_a$, $C\in \operatorname{Mat}_{a\times b}(k)$, and $D\in M_b$,

$$
\det \operatorname{Blk}(A,C,D)=\det(A)\det(D).
$$

Proof. After reindexing by the standard block decomposition, the matrix is block upper triangular with diagonal blocks $A$ and $D$. Hence its determinant is the product of the determinants of the diagonal blocks. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.isUnit_blkM -->
**Lemma 7** (unit criterion for block matrices).: For $A\in M_a$, $C\in \operatorname{Mat}_{a\times b}(k)$, and $D\in M_b$,

$$
\operatorname{Blk}(A,C,D)\in M_{a+b}^\times
\iff
A\in M_a^\times \text{ and } D\in M_b^\times.
$$

Proof. A square matrix is a unit exactly when its determinant is a unit. By Lemma 6,

$$
\det \operatorname{Blk}(A,C,D)=\det(A)\det(D).
$$

In a commutative ring, a product is a unit if and only if both factors are units. Here $k$ is a field because $\ell$ is prime. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.blkM_mul -->
**Lemma 8** (multiplication of block matrices).: For $A,A'\in M_a$, $C,C'\in \operatorname{Mat}_{a\times b}(k)$, and $D,D'\in M_b$,

$$
\operatorname{Blk}(A,C,D)\operatorname{Blk}(A',C',D')
=
\operatorname{Blk}\bigl(AA',\; AC'+CD',\; DD'\bigr).
$$

Proof. This is the usual rule for multiplying block matrices, using that the lower-left blocks are zero. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.isUnit_blocks -->
**Lemma 9** (diagonal blocks of parabolic units).: If $x\in \operatorname{GL}_{a+b}$ and $\operatorname{mat}(x)$ is $a$-block upper triangular, then

$$
\tau_a(\operatorname{mat}(x))\in M_a^\times
\qquad\text{and}\qquad
\beta_{a,b}(\operatorname{mat}(x))\in M_b^\times.
$$

Proof. By Lemma 5,

$$
\operatorname{mat}(x)=\operatorname{Blk}\bigl(\tau_a(\operatorname{mat}(x)),\rho_{a,b}(\operatorname{mat}(x)),\beta_{a,b}(\operatorname{mat}(x))\bigr).
$$

Since $x\in \operatorname{GL}_{a+b}$, its underlying matrix is a unit in $M_{a+b}$. Lemma 7 then gives that both diagonal blocks are units. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.blocks_mul -->
**Lemma 10** (multiplicativity of diagonal blocks).: If $X,Y\in M_{a+b}$ are both $a$-block upper triangular, then $XY$ is $a$-block upper triangular and

$$
\tau_a(XY)=\tau_a(X)\tau_a(Y),
\qquad
\beta_{a,b}(XY)=\beta_{a,b}(X)\beta_{a,b}(Y).
$$

Proof. Write $X$ and $Y$ using Lemma 5. Lemma 8 gives

$$
XY=
\operatorname{Blk}\bigl(\tau_a(X)\tau_a(Y),\;
\tau_a(X)\rho_{a,b}(Y)+\rho_{a,b}(X)\beta_{a,b}(Y),\;
\beta_{a,b}(X)\beta_{a,b}(Y)\bigr).
$$

The lower-left block is zero, so $XY$ is $a$-block upper triangular. Lemma 2 identifies the top-left and bottom-right blocks. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.inPar_one -->
**Lemma 11** (identity is block upper triangular).: For every $a,n\ge 0$, the identity matrix of $M_n$ is $a$-block upper triangular.

Proof. Every entry of the identity matrix below the diagonal is zero, and every lower-left entry is off the diagonal. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.exists_subgroup -->
**Lemma 12** (finite closure criterion).: Let $H$ be a finite group and let $q$ be a predicate on $H$. If $q(1)$ holds and $q(xy)$ holds whenever $q(x)$ and $q(y)$ hold, then

$$
\{x\in H:q(x)\}
$$

is a subgroup of $H$.

Proof. The set contains $1$ and is closed under multiplication by hypothesis. For inverses, let $x\in H$ satisfy $q(x)$. Since $H$ is finite, $x$ has finite order $m>0$. Then

$$
x^{-1}=x^{m-1}.
$$

By induction using $q(1)$ and the multiplication closure, $q(x^r)$ holds for every $r\ge 0$. Hence $q(x^{-1})$. Thus the set is a subgroup. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.toG_val -->
**Lemma 13** (underlying matrix of the associated unit).: If $X\in M_n$ is a unit, then

$$
\operatorname{mat}(\gamma(X))=X.
$$

Proof. This is immediate from the definition of $\gamma(X)$ when $X$ is a unit. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.card_fibre -->
**Lemma 14** (fibre cardinality).: For $h_1\in \operatorname{GL}_a$ and $h_2\in \operatorname{GL}_b$, the set

$$
F(h_1,h_2)
=
\left\{
X\in \operatorname{GL}_{a+b}:
\begin{array}{l}
\operatorname{Par}_a(\operatorname{mat}(X)),\\
\tau_a(\operatorname{mat}(X))=\operatorname{mat}(h_1),\\
\beta_{a,b}(\operatorname{mat}(X))=\operatorname{mat}(h_2)
\end{array}
\right\}
$$

has cardinality $\ell^{ab}$.

Proof. Map $X\in F(h_1,h_2)$ to the upper-right block

$$
\rho_{a,b}(\operatorname{mat}(X))\in \operatorname{Mat}_{a\times b}(k).
$$

Conversely, given $C\in \operatorname{Mat}_{a\times b}(k)$, form

$$
Y=\operatorname{Blk}(\operatorname{mat}(h_1),C,\operatorname{mat}(h_2)).
$$

By Lemma 7, $Y$ is a unit because $h_1$ and $h_2$ are units. Hence $\gamma(Y)\in \operatorname{GL}_{a+b}$ and $\operatorname{mat}(\gamma(Y))=Y$ by Lemma 13. Lemma 4 shows $\operatorname{Par}_a(Y)$, and Lemma 2 shows that the top-left and bottom-right blocks are $\operatorname{mat}(h_1)$ and $\operatorname{mat}(h_2)$. Thus the two constructions are inverse bijections. The set $\operatorname{Mat}_{a\times b}(k)$ has $\ell^{ab}$ elements. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.card_par -->
**Lemma 15** (cardinality of the parabolic).: The number of $X\in \operatorname{GL}_{a+b}$ with $\operatorname{Par}_a(\operatorname{mat}(X))$ is

$$
|\operatorname{GL}_a(k)|\,|\operatorname{GL}_b(k)|\,\ell^{ab}.
$$

Proof. Partition the set by the pair

$$
\bigl(\gamma(\tau_a(\operatorname{mat}(X))),\,
\gamma(\beta_{a,b}(\operatorname{mat}(X)))\bigr)
\in \operatorname{GL}_a(k)\times \operatorname{GL}_b(k).
$$

For $X$ in the set, Lemma 9 shows that both diagonal blocks are units, so this pair is defined. For a fixed pair $(h_1,h_2)$, Lemma 14 gives exactly $\ell^{ab}$ matrices. Summing over all pairs gives the stated product. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.isUniUp_one -->
**Lemma 16** (identity is upper unitriangular).: For every $n\ge 0$, the identity matrix of $M_n$ is upper unitriangular.

Proof. The identity matrix has zero entries below the diagonal and ones on the diagonal. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.isUniUp_mul -->
**Lemma 17** (product of upper unitriangular matrices).: If $X,Y\in M_n$ are upper unitriangular, then $XY$ is upper unitriangular.

Proof. For $i>j$,

$$
(XY)_{ij}=\sum_r X_{ir}Y_{rj}.
$$

If $r<i$, then $X_{ir}=0$ because $X$ is upper unitriangular. If $r\ge i$, then $j<i\le r$, so $Y_{rj}=0$ because $Y$ is upper unitriangular. Hence every summand vanishes, so $(XY)_{ij}=0$. For the diagonal,

$$
(XY)_{ii}=\sum_r X_{ir}Y_{ri}.
$$

Terms with $r<i$ vanish since $X_{ir}=0$, and terms with $r>i$ vanish since $Y_{ri}=0$ (as both matrices are upper unitriangular). Only $r=i$ remains, giving $X_{ii}Y_{ii}=1$. $\square$

<!-- lean: GlobalTheory.GLm.ParBasic.par_basic -->
**Theorem** (parabolic and unitriangular subgroups).: Let $\ell$ be prime, let $a,b\ge 0$, and put $n=a+b$. Define

$$
P=\{x\in \operatorname{GL}_n:\operatorname{Par}_a(\operatorname{mat}(x))\},
\qquad
U=\{x\in \operatorname{GL}_n:\operatorname{mat}(x)\text{ is upper unitriangular}\}.
$$

Then:

1. $P$ is a subgroup of $\operatorname{GL}_n$.
2. $U$ is a subgroup of $\operatorname{GL}_n$.
3. For every $x\in P$, both $\tau_a(\operatorname{mat}(x))$ and $\beta_{a,b}(\operatorname{mat}(x))$ are units.
4. If $X,Y\in M_n$ are both $a$-block upper triangular, then
   

$$
\tau_a(XY)=\tau_a(X)\tau_a(Y),
   \qquad
   \beta_{a,b}(XY)=\beta_{a,b}(X)\beta_{a,b}(Y).
$$

5. For every $h_1\in \operatorname{GL}_a$ and $h_2\in \operatorname{GL}_b$, the fibre $F(h_1,h_2)$ of Lemma 14 has cardinality $\ell^{ab}$.
6. The parabolic subgroup satisfies
   

$$
|P|=|\operatorname{GL}_a(k)|\,|\operatorname{GL}_b(k)|\,\ell^{ab}.
$$

Proof. The identity matrix is in $P$ by Lemma 11, and $P$ is closed under multiplication by Lemma 10. Since $\operatorname{GL}_n$ is finite over the finite field $k$, Lemma 12 gives that $P$ is a subgroup. Similarly, the identity matrix is in $U$ by Lemma 16, and $U$ is closed under multiplication by Lemma 17; Lemma 12 again gives a subgroup. Part 3 is Lemma 9. Part 4 is Lemma 10. Part 5 is Lemma 14. Part 6 is Lemma 15. $\square$

Finally, all the block operations above respect equality of their inputs and indices. Explicitly:

1. If $M=M'$ in $M_n$ and $i=i'$, $j=j'$ in $\{0,\dots,a-1\}$, then
   

$$
(\tau_a(M))_{ij}=(\tau_a(M'))_{i'j'}.
$$

2. If $a=a'$ and $M=M'$ in $M_n$, then
   

$$
\operatorname{Par}_a(M)\iff \operatorname{Par}_{a'}(M').
$$

3. If $a=a'$, $M=M'$ in $M_n$, and $i=i'$, $j=j'$ in $\{0,\dots,b-1\}$, then
   

$$
(\beta_{a,b}(M))_{ij}=(\beta_{a',b}(M'))_{i'j'}.
$$

4. If $A=A'$ in $M_a$, $C=C'$ in $\operatorname{Mat}_{a\times b}(k)$, $D=D'$ in $M_b$, and the row and column indices agree, then the corresponding entries of $\operatorname{Blk}(A,C,D)$ and $\operatorname{Blk}(A',C',D')$ agree.

These are immediate from the definitions of the block operations.
