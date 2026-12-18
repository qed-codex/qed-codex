---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/UnimodUnramUnique.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central result of this module is a unimodular reduction theorem for Hermitian matrices over a commutative ring equipped with an involution, under the assumption that the fixed subring is Henselian local with finite residue field and that the involution has an “unramified” antisymmetric unit. The main theorem states that every Hermitian matrix with unit determinant is equivalent, by a matrix with unit determinant, to the identity. The proof is built from two layers: first, a Henselian-local analysis of binary quadratic forms; second, an inductive matrix reduction using an ideal of “antisymmetrically nonunit” scalars, norm realization, scaling, transvections, and a block/Schur-complement induction.

Throughout, a unit means an invertible element. For a commutative ring and elements $\alpha,\beta$, write
$$q_{\alpha,\beta}(x,y)=x^2+\alpha x y+\beta y^2.$$

## Quadratic forms over Henselian local rings

In this section, $S$ denotes a commutative Henselian local ring.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_lift -->
**Lemma 1 (Hensel lifting of an approximate solution).** Let $T,N,d,s,t\in S$. If
$$q_{T,N}(s,t)-d=s^2+Tst+Nt^2-d$$
lies in the maximal ideal of $S$, and if $2s+Tt$ is a unit, then there exist $s',t'\in S$ with
$$q_{T,N}(s',t')=d.$$

*Proof.* Consider the monic polynomial
$$f(X)=X^2+TtX+(Nt^2-d).$$
Its value at $s$ is the given element of the maximal ideal, and its derivative at $s$ is $2s+Tt$, which is a unit. By Hensel’s lemma in the form: for a monic polynomial $f$ over a commutative Henselian local ring, if $f(a)$ lies in the maximal ideal and $f'(a)$ is a unit, then there is a root $b$ with $f(b)=0$ and $b\equiv a$ modulo the maximal ideal, we obtain a root $s'$. Taking $t'=t$ gives the claim.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_split -->
**Lemma 2 (Splitting when a root is known).** Let $T,N,d,r\in S$. Suppose
$$r^2+Tr+N=0$$
and $T+2r$ is a unit. Then there exist $s,t\in S$ with
$$q_{T,N}(s,t)=d.$$

*Proof.* Let $v$ be an inverse of $T+2r$. Put
$$t=(d-1)v,\qquad s=1+rt.$$
Expanding $s^2+Tst+Nt^2$ and substituting both $r^2+Tr+N=0$ and $(T+2r)v=1$ gives $d$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_ff -->
**Lemma 3 (Finite fields).** Let $k$ be a finite field, let $T,N,d\in k$, and suppose $T^2-4N\ne0$. Then there exist $a,b\in k$ with
$$q_{T,N}(a,b)=d.$$

*Proof.* If $k$ has even cardinality, then it has characteristic two, and every element of a finite field of characteristic two is a square; choose $a$ with $a^2=d$ and take $b=0$. Otherwise $k$ has odd cardinality, so $2\ne0$. We use the standard finite-field fact that over a finite field of odd cardinality, for any two polynomials of degree exactly two, there exist values whose sum is zero. Apply this to
$$f(X)=X^2,\qquad g(X)=-(T^2-4N)X^2-4d.$$
The second polynomial has degree exactly two because $T^2-4N\ne0$. Thus there exist $x,y\in k$ with $x^2-(T^2-4N)y^2-4d=0$. Since $2$ is invertible, set
$$a=\frac{x-Ty}{2},\qquad b=y.$$
A direct expansion gives $a^2+Tab+Nb^2=d$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_quad -->
**Lemma 4 (Quadratic forms over a Henselian local ring with finite residue field).** Assume additionally that the residue field of $S$ is finite. Let $T,N,d\in S$. If $T^2-4N$ and $d$ are units, then there exist $s,t\in S$ with
$$q_{T,N}(s,t)=d.$$

*Proof.* Reduce the quadratic equation modulo the maximal ideal. If the reduced quadratic has a root in the residue field, lift an approximate root $r_0$ using Hensel’s lemma. The derivative at $r_0$ is $2r_0+T$; its square equals $(T^2-4N)+4(r_0^2+Tr_0+N)$, so it is a unit because $T^2-4N$ is a unit and $r_0^2+Tr_0+N$ lies in the maximal ideal. Lemma 2 then produces the desired solution.

If the reduced quadratic has no root, then the residue of $N$ is nonzero, hence $N$ is a unit. Lemma 3 gives a solution modulo the maximal ideal. Lift it to an approximate solution $s_0,t_0$. If $2s_0+Tt_0$ is a unit, Lemma 1 finishes. If not, then the other partial derivative $Ts_0+2Nt_0$ is a unit. Since $N$ is a unit, invert $N$, interchange the two variables, and apply Lemma 1 to the equivalent scaled quadratic form; multiplying back by $N$ gives the required solution.

## Hermitian forms over an involutive ring

Let $R$ be a commutative ring with an involution $x\mapsto x^\ast$. Let $R_0$ be a subring of $R$. For a matrix $M$ over $R$, let $M^H$ denote the conjugate transpose, so $(M^H)_{ij}=M_{ji}^\ast$. A matrix is Hermitian if $M^H=M$. When $R_0$ is said to be local or Henselian local, it is regarded as a commutative ring in its own right.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_fixUnit -->
**Lemma 5 (Fixed units descend).** Assume $R_0$ consists exactly of the fixed points of the involution:
$$x\in R_0 \iff x^\ast=x.$$
If $x\in R$ satisfies $x^\ast=x$ and is a unit in $R$, then $x$, viewed as an element of $R_0$, is a unit in $R_0$.

*Proof.* Choose $y\in R$ with $xy=1$. Applying the involution gives $y^\ast x=1$. Then
$$y^\ast=y^\ast(xy)
=(y^\ast x)y=y.$$
Thus $y$ is fixed, hence lies in $R_0$, and is an inverse of $x$ inside $R_0$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_unitAdd -->
**Lemma 6 (A unit sum in a local fixed ring).** Assume $R_0$ is local and consists exactly of the fixed points of the involution. If $x,y\in R$ are fixed by the involution and $x+y$ is a unit in $R$, then $x$ or $y$ is a unit in $R$.

*Proof.* The sum $x+y$ is fixed, so by Lemma 5 it is a unit in $R_0$. In a local ring, if a sum of two elements is a unit, then at least one summand is a unit. Hence one of $x,y$ is a unit in $R_0$, and therefore also in $R$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_trFix -->
**Lemma 7 (Trace is fixed).** For every $x\in R$, the element $x+x^\ast$ is fixed by the involution.

*Proof.* Applying the involution gives $x^\ast+x=x+x^\ast$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_nontriv -->
**Lemma 8 (Nontriviality).** If $R_0$ is local, then $R$ is nontrivial.

*Proof.* A local ring has $0\ne1$. If $R$ were trivial, then the images of $0$ and $1$ in $R_0$ would coincide, contradicting $0\ne1$ in $R_0$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_J -->
**Definition 9 (The ideal of antisymmetrically nonunit scalars).** Assume $R_0$ is local and consists exactly of the fixed points of the involution. Define
$$J=\{u\in R:\ \text{for every }c\in R,\ cu+(cu)^\ast \text{ is not a unit}\}.$$
Then $J$ is an ideal of $R$.

*Proof.* If $a,b\in J$, then for every $c$,
$$c(a+b)+(c(a+b))^\ast=(ca+(ca)^\ast)+(cb+(cb)^\ast).$$
Both summands are fixed by Lemma 7. If their sum were a unit, Lemma 6 would make one summand a unit, contradicting $a,b\in J$. Thus $a+b\in J$. The zero element lies in $J$ because $R$ is nontrivial by Lemma 8, so $0$ is never a unit. Finally, if $u\in J$ and $a\in R$, then for every $c$,
$$c(au)+(c(au))^\ast=(ca)u+((ca)u)^\ast,$$
which is not a unit because $u\in J$. Hence $au\in J$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_mem_J -->
**Lemma 10 (Membership in $J$).** Under the hypotheses of Definition 9, for $u\in R$,
$$u\in J \iff \text{for every }c\in R,\ cu+(cu)^\ast \text{ is not a unit}.$$

*Proof.* This is the defining condition of $J$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_hermFix -->
**Lemma 11 (Entries of a Hermitian matrix).** If $M$ is a Hermitian matrix over $R$, then for all indices $i,j$,
$$(M_{ji})^\ast=M_{ij}.$$

*Proof.* Compare the $(i,j)$-entry of $M^H=M$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_offdiag -->
**Lemma 12 (Existence of an off-diagonal unit sum).** Assume $R_0$ is local and consists exactly of the fixed points of the involution. Let $\eta\in R$ satisfy that $\eta-\eta^\ast$ is a unit. Let $\mathcal I$ be a finite nonempty index set, and let $A$ be a Hermitian $\mathcal I\times\mathcal I$ matrix with unit determinant. Suppose every diagonal entry $A_{ii}$ is a nonunit. Then there exist distinct $i,j\in\mathcal I$ and $c\in R$ such that
$$cA_{ij}
+(cA_{ij})^\ast$$
is a unit.

*Proof.* Suppose no such pair exists. We show that every entry of $A$ lies in $J$. For $i\ne j$, the negation of the desired conclusion says that $cA_{ij}+(cA_{ij})^\ast$ is a nonunit for every $c$, so $A_{ij}\in J$. For a diagonal entry $A_{ii}$, Lemma 11 gives $A_{ii}^\ast=A_{ii}$. If $cA_{ii}+(cA_{ii})^\ast=(c+c^\ast)A_{ii}$ were a unit, then $A_{ii}$ would be a unit, contradicting the hypothesis. Hence diagonal entries also lie in $J$.

Thus the reduction of $A$ modulo $J$ is the zero matrix, so $\det A\in J$. Since $\det A$ is a unit, $J$ contains a unit and therefore equals the whole ring. In particular $1\in J$.

Now choose $v$ with $(\eta-\eta^\ast)v=1$. Applying the involution and using the inverse relation gives $v^\ast=-v$. Then
$$\eta v+(\eta v)^\ast
=\eta v+v^\ast\eta^\ast
=v(\eta-\eta^\ast)=1,$$
which is a unit. This contradicts $1\in J$.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_norm -->
**Lemma 13 (Realizing fixed units as norms).** Assume $R_0$ is Henselian local with finite residue field and consists exactly of the fixed points of the involution. Let $\zeta\in R$ satisfy that $\zeta-\zeta^\ast$ is a unit. If $d\in R$ is fixed by the involution and is a unit in $R$, then there exists $w\in R$ with
$$w^\ast w=d.$$

*Proof.* Set
$$T=\zeta+\zeta^\ast,\qquad
N=\zeta^\ast\zeta,\qquad
d'=d.$$
These are fixed by the involution, so they lie in $R_0$. Moreover
$$T^2-4N=(\zeta-\zeta^\ast)^2.$$
Since $\zeta-\zeta^\ast$ is a unit in $R$ and its square is fixed, Lemma 5 shows that $T^2-4N$ is a unit in $R_0$. Also $d'$ is a unit in $R_0$ by Lemma 5. Lemma 4 applied in $R_0$ gives $s,t\in R_0$ with
$$s^2+Tst
+Nt^2=d'.$$
Let $w=s+t\zeta$. Since $s,t$ are fixed and $\zeta^\ast\zeta=N$, expansion gives
$$w^\ast w=d.$$

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_scale -->
**Lemma 14 (Scaling a unit diagonal entry to one).** Under the hypotheses of Lemma 13, let $\xi\in R$ satisfy that $\xi-\xi^\ast$ is a unit. Let $A$ be a Hermitian matrix over a finite index set $\mathcal I$, and let $i\in\mathcal I$ have $A_{ii}$ a unit. Then there exists a matrix $U$ with unit determinant such that
$$(U^H A U)_{ii}=1.$$

*Proof.* Let $v$ be an inverse of $A_{ii}$. By Lemma 11 the diagonal entry is fixed, so $v$ is fixed. Lemma 13 gives $w\in R$ with $w^\ast w=v$. Then $w$ is a unit because $w^\ast w$ is a unit. Let $U$ be the diagonal matrix with $w$ in position $i$ and $1$ elsewhere. Its determinant is $w$, a unit. The diagonal entry of $U^H A U$ at $i$ is
$$w^\ast A_{ii}w
=A_{ii}(w^\ast w)
=A_{ii}v=1.$$

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_transv -->
**Lemma 15 (Effect of a transvection on a diagonal entry).** Let $A$ be a matrix over $R$ on a finite index set. For indices $i,j$ and $c\in R$, let $\tau_{ji}(c)$ be the identity matrix plus $c$ in row $j$ and column $i$. Then
$$((\tau_{ji}(c))^H
A\tau_{ji}(c))_{ii}
=A_{ii}
+cA_{ij}
+c^\ast A_{ji}
+c^\ast cA_{jj}.$$

*Proof.* Expand the product of the three matrices and read off the $(i,i)$-entry.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_diag -->
**Lemma 16 (Creating a unit diagonal entry).** Assume $R_0$ is Henselian local with finite residue field and consists exactly of the fixed points of the involution. Let $\omega\in R$ satisfy that $\omega-\omega^\ast$ is a unit. Let $\mathcal I$ be a finite nonempty index set, and let $A$ be a Hermitian $\mathcal I\times\mathcal I$ matrix with unit determinant. Then there exist a matrix $V$ with unit determinant and an index $i$ such that
$$(V^H AV)_{ii}=1.$$

*Proof.* If some diagonal entry of $A$ is a unit, Lemma 14 applies directly. Otherwise every diagonal entry is a nonunit. Lemma 12 gives distinct $i,j$ and $c\in R$ such that
$$X=cA_{ij}
+(cA_{ij})^\ast$$
is a unit. Let $\tau=\tau_{ji}(c)$ and set $B=\tau^H A\tau$. Then $B$ is Hermitian. By Lemma 15,
$$B_{ii}=X+Y,$$
where
$$Y=A_{ii}
+c^\ast cA_{jj}.$$
Both $X$ and $Y$ are fixed by the involution. If $Y$ were a unit, Lemma 6 applied to the sum of the fixed elements $A_{ii}$ and $c^\ast cA_{jj}$ would imply that one of them is a unit; the latter would force $A_{jj}$ to be a unit, contradicting the assumption. Hence $Y$ is a nonunit.

If $B_{ii}$ were a nonunit, then
$$X=B_{ii}+(-Y)$$
would be a unit written as a sum of fixed elements. Lemma 6 would then make $B_{ii}$ or $-Y$ a unit, a contradiction. Therefore $B_{ii}$ is a unit. Apply Lemma 14 to $B$ at $i$ to obtain $U$ with unit determinant and $(U^H BU)_{ii}=1$. Since $\tau$ has determinant $1$ (the two indices are distinct), $V=\tau U$ has unit determinant and the desired property.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_block -->
**Lemma 17 (Block reduction by a unit corner).** Let $\kappa$ be a finite index set. Assume that every Hermitian $\kappa\times\kappa$ matrix with unit determinant is equivalent, by a matrix with unit determinant, to the identity. Let $B$ be a Hermitian matrix on the disjoint union of a one-point set and $\kappa$, with unit determinant, and suppose the entry at the one-point index is $1$. Then there exists a matrix $G$ with unit determinant such that
$$G^H BG=1.$$

*Proof.* Write
$$B=\begin{pmatrix}1&P\\ Q&D_0\end{pmatrix}.$$
The Hermitian condition gives $Q=P^H$ and $D_0^H=D_0$. The Schur complement
$$D=D_0-QP$$
is Hermitian. Since the upper-left block is $1$, the determinant identity $\det B=\det D$ holds, so $D$ has unit determinant. By the induction hypothesis, choose $G_0$ with unit determinant and $G_0^H D G_0=1$. Set
$$G=\begin{pmatrix}1&-PG_0\\0&G_0\end{pmatrix}.$$
Then $\det G=\det G_0$ is a unit. Block multiplication gives
$$G^H BG
=\begin{pmatrix}1&0\\0&G_0^H(D_0-QP)G_0\end{pmatrix}=1.$$

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_transport -->
**Lemma 18 (Reindexing).** Let $e:\kappa\to\iota$ be a bijection of finite index sets. Let $B$ be a matrix on $\iota$ and $G$ a matrix on $\kappa$. If
$$G^H(e^\ast B)G=1,$$
where $(e^\ast B)_{ab}=B_{e(a)e(b)}$, then the matrix $G'$ on $\iota$ defined by
$$G'_{ij}=G_{e^{-1}(i)e^{-1}(j)}$$
satisfies
$$(G')^H BG'=1.$$

*Proof.* Reindexing commutes with matrix multiplication and with conjugate transpose. Rewriting the given identity along $e^{-1}$ gives the claim.

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique_main -->
**Lemma 19 (Unimodular reduction over a fixed subring).** Assume $R_0$ is Henselian local with finite residue field and consists exactly of the fixed points of the involution. Let $\theta\in R$ satisfy that $\theta-\theta^\ast$ is a unit. For every natural number $n$, every finite index set $\mathcal I$ of cardinality $n$, and every Hermitian $\mathcal I\times\mathcal I$ matrix $A$ with unit determinant, there exists a matrix $G$ with unit determinant such that
$$G^H AG=1.$$

*Proof.* Induct on $n$. For $n=0$, the index set is empty, the matrix is the empty matrix, and the identity matrix gives the result. For the inductive step, let $A$ have cardinality $n+1$. Lemma 16 gives a matrix $G_1$ with unit determinant and an index $i$ such that
$$B=G_1^H AG_1$$
satisfies $B_{ii}=1$. Let $\kappa$ be the complement of $\{i\}$, a finite set of cardinality $n$. Identify the disjoint union of a one-point set and $\kappa$ with the original index set by sending the one point to $i$ and fixing the complement. Reindex $B$ to obtain a matrix $B'$ on this disjoint union. It is Hermitian, has unit determinant, and its entry at the one-point index is $1$. By the induction hypothesis on $\kappa$ and Lemma 17, there is a matrix $G_2$ with unit determinant such that
$$G_2^H B' G_2=1.$$
Lemma 18 transports $G_2$ back to a matrix $G_3$ on the original index set with $G_3^H BG_3=1$. Then $G=G_1G_3$ has unit determinant and satisfies
$$G^H AG=1.$$

<!-- lean: Formalism.HermitianLatticesTheory.unimodUnramUnique -->
**Theorem 20 (Unimodular unramified uniqueness).** Let $R$ be a commutative ring, let $\sigma$ be an involutive ring automorphism of $R$, and let $R_0$ be a subring consisting exactly of the fixed points of $\sigma$. Assume $R_0$ is Henselian local with finite residue field. Suppose there exists $\theta\in R$ such that $\theta-\sigma(\theta)$ is a unit. Then for every natural number $n$ and every $n\times n$ matrix $A$ over $R$ satisfying
$$A=(\sigma(A))^T$$
and having unit determinant, there exists an $n\times n$ matrix $G$ over $R$ with unit determinant such that
$$(\sigma(G))^T A G=1.$$
Here $\sigma$ is applied entrywise and $T$ denotes transpose.

*Proof.* Interpret $\sigma$ as the involution $x^\ast=\sigma(x)$. Since $R$ is commutative, this is a star operation: it is additive, involutive, and satisfies $(xy)^\ast=y^\ast x^\ast=x^\ast y^\ast$. The condition $A=(\sigma(A))^T$ is exactly the Hermitian condition $A^H=A$. Apply Lemma 19 with the given $\theta$ and with the index set $\{1,\dots,n\}$ of cardinality $n$. The resulting matrix $G$ has unit determinant and satisfies $(\sigma(G))^T AG=1$, as required.
