---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/IndefiniteUnitaryPreservesForm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the indefinite polar decomposition for the group preserving the Hermitian form with signature matrix $J_\varepsilon$. The main theorem states that every $J_\varepsilon$-unitary matrix $g$ factors uniquely as $g=k\exp X$, where $k$ is unitary and commutes with $J_\varepsilon$, and $X$ lies in the $J_\varepsilon$-Hermitian part; moreover the factor $X$ is given by the continuous polar logarithm $\ell(g)=\frac12\log(g^*g)$ and depends continuously on $g$. The central idea is to reduce the indefinite problem to the ordinary positive-definite polar decomposition of $g^*g$ via the continuous functional calculus, then use the identity $J_\varepsilon \ell(g) J_\varepsilon=-\ell(g)$ to show that the unitary factor commutes with $J_\varepsilon$.

Throughout, all matrices are $n\times n$ complex matrices, and $A^*$ denotes the conjugate transpose of $A$. The identity matrix is denoted by $1$. The matrix exponential is written $\exp(A)$. For a self-adjoint matrix $Q$, $\log(Q)$ denotes its logarithm defined by the continuous functional calculus. The real spectrum of $Q$ is written $\sigma_{\mathbb R}(Q)$; for a positive semidefinite matrix these are its nonnegative eigenvalues. The unitary group is $U(n)=\{u:u^*u=1\}$.

For $\varepsilon:\{1,\dots,n\}\to\{\text{true},\text{false}\}$, define the signature matrix
$$
J_\varepsilon=\operatorname{diag}(s_1,\dots,s_n),
\qquad
s_i=\begin{cases}1,&\varepsilon(i)=\text{true},\\ -1,&\varepsilon(i)=\text{false}.\end{cases}
$$
Define the $J_\varepsilon$-unitary set
$$
U_\varepsilon=\{g:g^*J_\varepsilon g=J_\varepsilon\},
$$
the $J_\varepsilon$-skew-adjoint set
$$
\mathcal G_\varepsilon=\{X:X^*J_\varepsilon+J_\varepsilon X=0\},
$$
the $J_\varepsilon$-Hermitian part
$$
\mathcal P_\varepsilon=\{X:X\in\mathcal G_\varepsilon\ \text{and}\ XJ_\varepsilon=-J_\varepsilon X\},
$$
and the $J_\varepsilon$-commuting unitary set
$$
K_\varepsilon=\{k\in U(n):kJ_\varepsilon=J_\varepsilon k\}.
$$

<!-- lean: Formalism.REAL.isUnit_signature_matrix -->
**Lemma 1 (Invertibility of the signature matrix).** For every $n$ and every $\varepsilon$, the matrix $J_\varepsilon$ is invertible.

Indeed, every diagonal entry of $J_\varepsilon$ is $\pm1$, so $J_\varepsilon^2=1$.

<!-- lean: Formalism.REAL.signature_matrix_inv_self -->
**Lemma 2 (The signature matrix is its own inverse).** For every $\varepsilon$,
$$
J_\varepsilon^{-1}=J_\varepsilon.
$$
This follows immediately from $J_\varepsilon^2=1$.

<!-- lean: Formalism.REAL.exp_signature_conj -->
**Lemma 3 (Exponential conjugation by the signature matrix).** For every matrix $A$,
$$
\exp(J_\varepsilon A J_\varepsilon)
=
J_\varepsilon \exp(A) J_\varepsilon.
$$
Since $J_\varepsilon^{-1}=J_\varepsilon$ by Lemma 2, conjugation by $J_\varepsilon$ preserves the exponential series.

<!-- lean: Formalism.REAL.isSelfAdjoint_of_conjTranspose_eq -->
**Lemma 4 (Conjugate-transpose equality is self-adjointness).** If a matrix $B$ satisfies $B^*=B$, then $B$ is self-adjoint.

This is the defining equality for self-adjointness.

<!-- lean: Formalism.REAL.exp_injective_hermitian -->
**Lemma 5 (Injectivity of the exponential on Hermitian matrices).** If $C$ and $D$ are Hermitian and $\exp(C)=\exp(D)$, then $C=D$.

For a Hermitian matrix $C$, the continuous functional calculus satisfies $\log(\exp C)=C$. Applying this to both sides of $\exp(C)=\exp(D)$ gives $C=D$.

<!-- lean: Formalism.REAL.exp_conjTranspose_of_hermitian -->
**Lemma 6 (The exponential of a Hermitian matrix is Hermitian).** If $E$ is Hermitian, then
$$
(\exp E)^*=\exp E.
$$
Indeed, $(\exp E)^*=\exp(E^*)=\exp E$.

<!-- lean: Formalism.REAL.matrix_exp_neg_mul_exp -->
**Lemma 7 (Left inverse of the exponential).** For every matrix $F$,
$$
\exp(-F)\exp(F)=1.
$$
The matrices $F$ and $-F$ commute, so the exponential addition formula applies.

<!-- lean: Formalism.REAL.matrix_exp_mul_exp_neg -->
**Lemma 8 (Right inverse of the exponential).** For every matrix $H$,
$$
\exp(H)\exp(-H)=1.
$$
Again, $H$ and $-H$ commute.

<!-- lean: Formalism.REAL.exp_add_self -->
**Lemma 9 (Doubling identity for the exponential).** For every matrix $R$,
$$
\exp(R+R)=\exp(R)\exp(R).
$$
This is the exponential addition formula for the commuting pair $R,R$.

<!-- lean: Formalism.REAL.eq_of_add_self_eq_add_self -->
**Lemma 10 (Cancellation of a doubled matrix).** If $M+M=N+N$, then $M=N$.

Over the complex numbers, one divides the equality by $2$.

<!-- lean: Formalism.REAL.spectrum_pos_of_posSemidef_unit -->
**Lemma 11 (Positive spectrum of an invertible positive semidefinite matrix).** Let $Q$ be positive semidefinite and invertible. Then every $x\in\sigma_{\mathbb R}(Q)$ satisfies $0<x$.

Positive semidefiniteness gives $0\le x$. Invertibility excludes $x=0$, since $0$ is not in the spectrum of an invertible matrix. Hence $0<x$.

<!-- lean: Formalism.REAL.exp_log_of_pos_spectrum -->
**Lemma 12 (Exponential of the functional-calculus logarithm).** Let $P$ be self-adjoint, and suppose every $x\in\sigma_{\mathbb R}(P)$ satisfies $0<x$. Then
$$
\exp(\log P)=P.
$$
This is the functional-calculus identity $\exp(\log x)=x$ for positive $x$, applied to the spectral decomposition of $P$.

<!-- lean: Formalism.REAL.indefinite_unitary_preserves_form -->
**Lemma 13 (Indefinite unitaries preserve the form and are invertible).** If $g\in U_\varepsilon$, then
$$
gJ_\varepsilon g^*=J_\varepsilon
$$
and $g$ is invertible.

From $g^*J_\varepsilon g=J_\varepsilon$, the matrix $J_\varepsilon g^*J_\varepsilon$ is a left inverse of $g$. Since matrices are finite-dimensional and square, a left inverse is a two-sided inverse, so $g$ is invertible. Multiplying $g(J_\varepsilon g^*J_\varepsilon)=1$ on the right by $J_\varepsilon$ gives $gJ_\varepsilon g^*=J_\varepsilon$.

<!-- lean: Formalism.REAL.polarLog -->
**Definition 1 (Polar logarithm).** For every matrix $g$, define
$$
\ell(g)=\frac12\log(g^*g).
$$

<!-- lean: Formalism.REAL.polar_log_hermitian -->
**Lemma 14 (The polar logarithm is Hermitian).** For every matrix $g$,
$$
\ell(g)^*=\ell(g).
$$
The product $g^*g$ is self-adjoint, the continuous functional calculus logarithm of a self-adjoint matrix is self-adjoint, and multiplication by the real scalar $\frac12$ preserves self-adjointness.

<!-- lean: Formalism.REAL.polarLog_add_self_eq_log -->
**Lemma 15 (Doubling the polar logarithm).** For every matrix $g$,
$$
\ell(g)+\ell(g)=\log(g^*g).
$$
This is immediate from the definition and the scalar identity $\frac12+\frac12=1$.

<!-- lean: Formalism.REAL.conjTranspose_mul_self_pos_facts -->
**Lemma 16 (Positivity facts for $g^*g$).** If $g\in U_\varepsilon$, then $g^*g$ is self-adjoint, invertible, and every $x\in\sigma_{\mathbb R}(g^*g)$ satisfies $0<x$.

By Lemma 13, $g$ is invertible, so $g^*g$ is invertible. It is self-adjoint and positive semidefinite. Lemma 11 then gives positivity of every real spectral value.

<!-- lean: Formalism.REAL.exp_polarLog_double -->
**Lemma 17 (Exponential of twice the polar logarithm).** If $g\in U_\varepsilon$, then
$$
\exp(\ell(g)+\ell(g))=g^*g.
$$
By Lemma 15, $\ell(g)+\ell(g)=\log(g^*g)$. Lemma 16 supplies the self-adjointness and positivity needed for Lemma 12, which gives $\exp(\log(g^*g))=g^*g$.

<!-- lean: Formalism.REAL.polar_log_anticommutes_signature -->
**Lemma 18 (Anticommutation with the signature matrix).** If $g\in U_\varepsilon$, then
$$
J_\varepsilon \ell(g) J_\varepsilon=-\ell(g).
$$

Let $J=J_\varepsilon$ and $L=\ell(g)$. By Lemma 17, $\exp(L+L)=g^*g$. From Lemma 13, $gJg^*=J$, and from $g\in U_\varepsilon$, $g^*Jg=J$. Hence
$$
(J(g^*g)J)(g^*g)=J g^*(gJg^*)g=J(g^*Jg)=1.
$$
Lemma 7 also gives $\exp(-(L+L))(g^*g)=1$. Since $g^*g$ is invertible by Lemma 16, these left inverses agree, so
$$
\exp(-(L+L))=J(g^*g)J.
$$
By Lemma 3, the right side is $\exp(J(L+L)J)$. Both $-(L+L)$ and $J(L+L)J$ are Hermitian: the first by Lemma 14, the second because $J$ is a real diagonal matrix and $L$ is Hermitian. Lemma 5 therefore gives $J(L+L)J=-(L+L)$. Writing both sides as doubled matrices and applying Lemma 10 yields $JLJ=-L$.

<!-- lean: Formalism.REAL.polarLog_mem_hermitian_part -->
**Lemma 19 (The polar logarithm lies in the Hermitian part).** If $g\in U_\varepsilon$, then
$$
\ell(g)\in\mathcal P_\varepsilon.
$$
Let $J=J_\varepsilon$ and $L=\ell(g)$. Lemma 14 gives $L^*=L$, and Lemma 18 gives $JLJ=-L$. Multiplying the latter on the right by $J$ gives $LJ=-JL$. Therefore $L^*J+JL=LJ+JL=0$, so $L\in\mathcal G_\varepsilon$, and also $LJ=-JL$, so $L\in\mathcal P_\varepsilon$.

<!-- lean: Formalism.REAL.mul_exp_neg_polarLog_mem_compact -->
**Lemma 20 (The unitary factor lies in the commuting unitary set).** If $g\in U_\varepsilon$, then
$$
g\exp(-\ell(g))\in K_\varepsilon.
$$
Let $L=\ell(g)$ and $k=g\exp(-L)$. By Lemma 17 and Lemma 9, $\exp(L)\exp(L)=g^*g$. By Lemmas 7 and 8, $\exp(-L)$ is the inverse of $\exp(L)$. Since $L$ is Hermitian, Lemma 6 shows that $\exp(-L)$ is Hermitian. Lemma 18 and Lemma 3 give
$$
\exp(-L)=J_\varepsilon\exp(L)J_\varepsilon.
$$
Then
$$
k^*k=\exp(-L)g^*g\exp(-L)
=\exp(-L)\exp(L)\exp(L)\exp(-L)=1,
$$
so $k$ is unitary. For commutation with $J_\varepsilon$, Lemma 13 gives $gJ_\varepsilon g^*=J_\varepsilon$. Using $g^*g=\exp(L)\exp(L)$,
$$
gJ_\varepsilon\exp(L)\exp(L)=J_\varepsilon g.
$$
Multiplying on the right by $\exp(-L)$ yields $gJ_\varepsilon\exp(L)=J_\varepsilon g\exp(-L)$. Since $\exp(-L)=J_\varepsilon\exp(L)J_\varepsilon$, this is exactly $kJ_\varepsilon=J_\varepsilon k$. Hence $k\in K_\varepsilon$.

<!-- lean: Formalism.REAL.polar_decomposition_eq -->
**Lemma 21 (Polar factorization identity).** For every matrix $g$,
$$
g=g\exp(-\ell(g))\exp(\ell(g)).
$$
By Lemma 7, $\exp(-\ell(g))\exp(\ell(g))=1$.

<!-- lean: Formalism.REAL.hermitian_of_mem_hermitian_part -->
**Lemma 22 (Elements of the Hermitian part are Hermitian).** If $X\in\mathcal P_\varepsilon$, then $X^*=X$.

The condition $X\in\mathcal G_\varepsilon$ gives $X^*J_\varepsilon+J_\varepsilon X=0$, so $X^*J_\varepsilon=-J_\varepsilon X$. The condition $X\in\mathcal P_\varepsilon$ gives $XJ_\varepsilon=-J_\varepsilon X$. Hence $X^*J_\varepsilon=XJ_\varepsilon$. Multiplying on the right by $J_\varepsilon$ and using $J_\varepsilon^2=1$ gives $X^*=X$.

<!-- lean: Formalism.REAL.polar_decomposition_unique -->
**Lemma 23 (Uniqueness of the polar decomposition).** Let $k,k'\in K_\varepsilon$ and $X,X'\in\mathcal P_\varepsilon$. If
$$
k\exp X=k'\exp X',
$$
then $k=k'$ and $X=X'$.

Since $k,k'\in K_\varepsilon\subseteq U(n)$, they are unitary. By Lemma 22, $X$ and $X'$ are Hermitian, so Lemma 6 shows that $\exp X$ and $\exp X'$ are Hermitian. Taking conjugate transpose and multiplying gives
$$
(k\exp X)^*(k\exp X)
=\exp(X)\exp(X)
=\exp(X+X),
$$
and similarly for $X'$. The assumed equality therefore implies $\exp(X+X)=\exp(X'+X')$. The matrices $X+X$ and $X'+X'$ are Hermitian, so Lemma 5 gives $X+X=X'+X'$, and Lemma 10 gives $X=X'$. Substituting this into the original equality and multiplying on the right by $\exp(-X)$ using Lemma 8 yields $k=k'$.

<!-- lean: Formalism.REAL.continuousOn_polarLog -->
**Lemma 24 (Continuity of the polar logarithm).** For fixed $\varepsilon$, the map $g\mapsto\ell(g)$ is continuous on $U_\varepsilon$.

The map $g\mapsto g^*g$ is continuous. On $U_\varepsilon$, Lemma 16 shows that $g^*g$ is self-adjoint and invertible. The continuous functional calculus logarithm is continuous on the set of self-adjoint invertible matrices, so $g\mapsto\log(g^*g)$ is continuous on $U_\varepsilon$. Multiplication by the scalar $\frac12$ preserves continuity.

<!-- lean: Formalism.REAL.polar_decomposition_holds -->
**Theorem 1 (Indefinite polar decomposition).** For every $n$ and every signature $\varepsilon$, the following assertions hold.

1. Every $g\in U_\varepsilon$ has a factorization
$$
g=k\exp X
$$
with $k\in K_\varepsilon$ and $X\in\mathcal P_\varepsilon$.

2. If $k,k'\in K_\varepsilon$, $X,X'\in\mathcal P_\varepsilon$, and $k\exp X=k'\exp X'$, then $k=k'$ and $X=X'$.

3. There is a function $\Lambda$ on $M_n(\mathbb C)$, continuous on $U_\varepsilon$, such that for every $g\in U_\varepsilon$,
$$
\Lambda(g)\in\mathcal P_\varepsilon
\qquad\text{and}\qquad
g\exp(-\Lambda(g))\in K_\varepsilon.
$$

Indeed, for the factorization in (1), take $k=g\exp(-\ell(g))$ and $X=\ell(g)$. Lemma 20 gives $k\in K_\varepsilon$, Lemma 19 gives $X\in\mathcal P_\varepsilon$, and Lemma 21 gives $g=k\exp X$. Assertion (2) is Lemma 23. For assertion (3), take $\Lambda=\ell$; Lemma 24 gives continuity on $U_\varepsilon$, while Lemma 19 and Lemma 20 give the two required membership statements.
