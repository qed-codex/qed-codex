---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/ComplexifiedDerivativeCommutator.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops a matrix-direction calculus for scalar complex-valued functions $f:M_n(\mathbb C)\to\mathbb C$ on the set cut out by a signature matrix $J_\varepsilon$. The two main results are the complexified derivative commutator formula and the matrix-unit identity for the operators $E_{ab}$. The central idea is to decompose a complex matrix $Z$ into two real components relative to $J_\varepsilon$, use real-linearity in the matrix direction, reduce the bracket identity to the symmetry of second derivatives of a smooth local model, and then expand the complex commutator algebraically.

Each complex matrix space $M_n(\mathbb C)$ is regarded as a finite-dimensional real normed vector space, and all differentiability below is real differentiability. Fix $n$ and a sign function $\varepsilon$ on $\{1,\dots,n\}$. Let $J_\varepsilon$ be the diagonal matrix whose diagonal entry is $1$ where $\varepsilon$ is true and $-1$ where it is false. For a complex matrix $X$, write $X^*$ for its conjugate transpose. Define
$$ G_\varepsilon=\{X: X^*J_\varepsilon+J_\varepsilon X=0\}, $$
and
$$ \mathcal U_\varepsilon=\{g: g^*J_\varepsilon g=J_\varepsilon\}. $$
For a function $f$ on matrices, a matrix $X$, and a point $g$, define
$$ \partial_X f(g)=\left.\frac{d}{dt}\right|_{t=0} f\bigl(g\exp(tX)\bigr), $$
where $\exp$ is the matrix exponential and $t$ is real. We say that $f$ is smooth on $\mathcal U_\varepsilon$ if for every $g_0\in\mathcal U_\varepsilon$ there are an open neighborhood $O$ of $g_0$ and a $C^\infty$ function $F$ on $O$ such that $f=F$ on $O\cap\mathcal U_\varepsilon$.

The local extension property (Ext) says that whenever $O$ is open, $g\in O$, $g\in\mathcal U_\varepsilon$, $F$ is $C^\infty$ on $O$, $f=F$ on $O\cap\mathcal U_\varepsilon$, and $X\in G_\varepsilon$, then
$$ \partial_X f(g)=dF_g(gX). $$
The real-linearity property (Lin) says that for smooth $f,f'$, $X,Y\in G_\varepsilon$, real $r$, complex $c$, and $g\in\mathcal U_\varepsilon$,
$$ \partial_{X+Y}f(g)=\partial_X f(g)+\partial_Y f(g), $$
$$ \partial_{rX}f(g)=r\,\partial_X f(g), $$
and
$$ \partial_X(f+c f')(g)=\partial_X f(g)+c\,\partial_X f'(g). $$
Smoothness preservation (Sm) says that if $f$ is smooth on $\mathcal U_\varepsilon$ and $X\in G_\varepsilon$, then $\partial_X f$ is smooth on $\mathcal U_\varepsilon$. The bracket rule (Br) says that for smooth $f$, $X,Y\in G_\varepsilon$, and $g\in\mathcal U_\varepsilon$,
$$ \partial_X(\partial_Y f)(g)-\partial_Y(\partial_X f)(g)=\partial_{XY-YX}f(g). $$

The two complex parts of a matrix $Z$ are
$$ \pi_\varepsilon(Z)=\frac12\bigl(Z-J_\varepsilon Z^*J_\varepsilon\bigr), \qquad
\eta_\varepsilon(Z)=\frac{1}{2i}\bigl(Z+J_\varepsilon Z^*J_\varepsilon\bigr). $$
The complex-part membership property (Mem) says that for every $Z$, both $\pi_\varepsilon(Z)$ and $\eta_\varepsilon(Z)$ lie in $G_\varepsilon$, that
$$ Z=\pi_\varepsilon(Z)+i\,\eta_\varepsilon(Z), $$
and that if $Z\in G_\varepsilon$, then $\pi_\varepsilon(Z)=Z$ and $\eta_\varepsilon(Z)=0$. The complexified derivative is
$$ \mathcal E^\varepsilon_Z f(g)=\partial_{\pi_\varepsilon(Z)}f(g)+i\,\partial_{\eta_\varepsilon(Z)}f(g). $$
For indices $a,b$, let $e_{ab}$ be the matrix with $1$ in position $(a,b)$ and $0$ elsewhere, and set
$$ E^\varepsilon_{ab}f(g)=\mathcal E^\varepsilon_{e_{ab}}f(g). $$
The matrix-unit commutator identity is the statement that for every smooth $f$, every $g\in\mathcal U_\varepsilon$, and all indices $a,b,c,d$,
$$ E^\varepsilon_{ab}(E^\varepsilon_{cd}f)(g)-E^\varepsilon_{cd}(E^\varepsilon_{ab}f)(g)
= \mathbf{1}_{b=c}E^\varepsilon_{ad}f(g)
-\mathbf{1}_{d=a}E^\varepsilon_{cb}f(g), $$
where $\mathbf{1}$ denotes the indicator of the stated equality.

<!-- lean: Formalism.REAL.mulRightRealCLM -->
**Definition 1 (Right multiplication as a real-linear continuous map).** For $X\in M_n(\mathbb C)$, let $\rho_X:M_n(\mathbb C)\to M_n(\mathbb C)$ be the map $\rho_X(H)=HX$. It is real-linear and continuous, hence a continuous real-linear endomorphism of $M_n(\mathbb C)$.

<!-- lean: Formalism.REAL.mulRightCLM_apply -->
**Lemma 2 (Evaluation of right multiplication).** For all $X,H\in M_n(\mathbb C)$,
$$ \rho_X(H)=HX. $$

Proof: Immediate from the definition.

<!-- lean: Formalism.REAL.withTop_enat_infty_add_one_le_infty -->
**Lemma 3 (Successor of extended natural infinity).** In the extended natural numbers, $\infty+1\le\infty$.

Proof: Immediate from the order and addition on the extended natural numbers.

<!-- lean: Formalism.REAL.rdSmooth_of -->
**Theorem 4 (Local extension implies smoothness of derivatives).** Assume the local extension property (Ext). If $f$ is smooth on $\mathcal U_\varepsilon$ and $X\in G_\varepsilon$, then $g\mapsto\partial_X f(g)$ is smooth on $\mathcal U_\varepsilon$.

Proof: Fix $g_0\in\mathcal U_\varepsilon$. By the smoothness of $f$, choose an open neighborhood $O$ of $g_0$ and a $C^\infty$ function $F$ on $O$ such that $f=F$ on $O\cap\mathcal U_\varepsilon$. For $k\in O\cap\mathcal U_\varepsilon$, (Ext) gives
$$ \partial_X f(k)=dF_k(kX). $$
The function $\Phi(k)=dF_k(kX)$ is $C^\infty$ on $O$ because $F$ is $C^\infty$ and right multiplication by $X$ is real-linear and continuous. Lemma 3 ensures that differentiating $F$ once stays within the same $C^\infty$ order. Hence $\partial_X f$ agrees with $\Phi$ on $O\cap\mathcal U_\varepsilon$, so it is smooth near $g_0$. Since $g_0$ was arbitrary, smoothness preservation holds.

<!-- lean: Formalism.REAL.lie_algebra_bracket_mem -->
**Lemma 5 (The space $G_\varepsilon$ is closed under commutators).** If $X,Y\in G_\varepsilon$, then $XY-YX\in G_\varepsilon$.

Proof: From $X^*J_\varepsilon=-J_\varepsilon X$ and $Y^*J_\varepsilon=-J_\varepsilon Y$, we compute
$$ (XY)^*J_\varepsilon=Y^*X^*J_\varepsilon=Y^*(-J_\varepsilon X)=-Y^*J_\varepsilon X=J_\varepsilon YX, $$
and similarly $(YX)^*J_\varepsilon=J_\varepsilon XY$. Therefore
$$ (XY-YX)^*J_\varepsilon+J_\varepsilon(XY-YX)
=(J_\varepsilon YX-J_\varepsilon XY)+(J_\varepsilon XY-J_\varepsilon YX)=0. $$
Thus $XY-YX\in G_\varepsilon$.

<!-- lean: Formalism.REAL.rdBracket_of -->
**Theorem 6 (Bracket rule from local extension).** Assume the local extension property (Ext) and smoothness preservation (Sm). Then the bracket rule (Br) holds: for smooth $f$, $X,Y\in G_\varepsilon$, and $g\in\mathcal U_\varepsilon$,
$$ \partial_X(\partial_Y f)(g)-\partial_Y(\partial_X f)(g)=\partial_{XY-YX}f(g). $$

Proof: Fix $g$. Choose an open neighborhood $O$ of $g$ and a $C^\infty$ function $F$ on $O$ representing $f$ on $O\cap\mathcal U_\varepsilon$. For $Z\in G_\varepsilon$ and $k\in O\cap\mathcal U_\varepsilon$, (Ext) gives
$$ \partial_Z f(k)=dF_k(kZ). $$
In particular, $\partial_Y f$ agrees on $O\cap\mathcal U_\varepsilon$ with the $C^\infty$ function $\Phi_Y(k)=dF_k(kY)$. Applying (Ext) to $\partial_Y f$ with this local model gives
$$ \partial_X(\partial_Y f)(g)=d\Phi_Y|_g(gX). $$
The product rule gives
$$ d\Phi_Y|_g(gX)=d^2F_g(gX,gY)+dF_g(gXY). $$
Similarly,
$$ \partial_Y(\partial_X f)(g)=d^2F_g(gY,gX)+dF_g(gYX). $$
Since $F$ is $C^\infty$ on the open set $O$, its second derivative at $g$ is symmetric, so $d^2F_g(gX,gY)=d^2F_g(gY,gX)$. Subtracting yields
$$ \partial_X(\partial_Y f)(g)-\partial_Y(\partial_X f)(g)
=dF_g(gXY-gYX)=dF_g(g(XY-YX)). $$
By Lemma 5, $XY-YX\in G_\varepsilon$, so (Ext) again gives
$$ dF_g(g(XY-YX))=\partial_{XY-YX}f(g). $$
This proves (Br). The local extension property is used for the three derivative evaluations; Lemma 3 is used to keep the differentiated local model $C^\infty$.

<!-- lean: Formalism.REAL.lie_algebra_add_mem_matrix -->
**Lemma 7 (Closure under addition).** If $A,B\in G_\varepsilon$, then $A+B\in G_\varepsilon$.

Proof: $(A+B)^*J_\varepsilon+J_\varepsilon(A+B)=(A^*J_\varepsilon+J_\varepsilon A)+(B^*J_\varepsilon+J_\varepsilon B)=0$.

<!-- lean: Formalism.REAL.lie_algebra_neg_mem -->
**Lemma 8 (Closure under negation).** If $A\in G_\varepsilon$, then $-A\in G_\varepsilon$.

Proof: $(-A)^*J_\varepsilon+J_\varepsilon(-A)=-(A^*J_\varepsilon+J_\varepsilon A)=0$.

<!-- lean: Formalism.REAL.lie_algebra_sub_mem -->
**Lemma 9 (Closure under subtraction).** If $A,B\in G_\varepsilon$, then $A-B\in G_\varepsilon$.

Proof: Write $A-B=A+(-B)$ and use Lemma 7 and Lemma 8.

<!-- lean: Formalism.REAL.lie_algebra_signature_conj -->
**Lemma 10 (Signature conjugation formula).** If $X\in G_\varepsilon$, then
$$ J_\varepsilon X^*J_\varepsilon=-X. $$

Proof: From $X^*J_\varepsilon=-J_\varepsilon X$, multiply on the left by $J_\varepsilon$:
$$ J_\varepsilon X^*J_\varepsilon=-J_\varepsilon^2X. $$
Since $J_\varepsilon$ is diagonal with entries $\pm1$, $J_\varepsilon^2=I$, so the right-hand side is $-X$.

<!-- lean: Formalism.REAL.complex_parts_unique -->
**Lemma 11 (Complex parts of $P+iQ$ for $P,Q\in G_\varepsilon$).** If $P,Q\in G_\varepsilon$, then
$$ \pi_\varepsilon(P+iQ)=P,\qquad \eta_\varepsilon(P+iQ)=Q. $$

Proof: Let $Z=P+iQ$. Using $Z^*=P^*-iQ^*$ and Lemma 10 for $P$ and $Q$,
$$ J_\varepsilon Z^*J_\varepsilon
=J_\varepsilon P^*J_\varepsilon-iJ_\varepsilon Q^*J_\varepsilon
=-P+iQ. $$
Then
$$ \pi_\varepsilon(Z)=\frac12\bigl((P+iQ)-(-P+iQ)\bigr)=P, $$
and
$$ \eta_\varepsilon(Z)=\frac{1}{2i}\bigl((P+iQ)+(-P+iQ)\bigr)=Q. $$
This uses the membership of $P$ and $Q$ in $G_\varepsilon$.

<!-- lean: Formalism.REAL.real_part_sub -->
**Lemma 12 (First complex part is additive for differences).** For all $Z,W$,
$$ \pi_\varepsilon(Z-W)=\pi_\varepsilon(Z)-\pi_\varepsilon(W). $$

Proof: Expand the definition; conjugate transpose and matrix multiplication distribute over subtraction.

<!-- lean: Formalism.REAL.imaginary_part_sub -->
**Lemma 13 (Second complex part is additive for differences).** For all $Z,W$,
$$ \eta_\varepsilon(Z-W)=\eta_\varepsilon(Z)-\eta_\varepsilon(W). $$

Proof: Same expansion as Lemma 12.

<!-- lean: Formalism.REAL.commutator_complex_expand -->
**Lemma 14 (Commutator of complex linear combinations).** For all $X_1,X_2,Y_1,Y_2\in M_n(\mathbb C)$,
$$ [(X_1+iX_2),(Y_1+iY_2)]
=\bigl([X_1,Y_1]-[X_2,Y_2]\bigr)
+i\bigl([X_1,Y_2]+[X_2,Y_1]\bigr), $$
where $[A,B]=AB-BA$.

Proof: Expand and use $i^2=-1$.

<!-- lean: Formalism.REAL.right_derivative_neg -->
**Theorem 15 (Derivative in the negative direction).** Assume the real-linearity property (Lin). If $f$ is smooth on $\mathcal U_\varepsilon$, $B\in G_\varepsilon$, and $g\in\mathcal U_\varepsilon$, then
$$ \partial_{-B}f(g)=-\partial_B f(g). $$

Proof: Apply the real-scaling part of (Lin) with scalar $-1$ and direction $B$. The hypotheses $B\in G_\varepsilon$ and $g\in\mathcal U_\varepsilon$ are exactly those required by (Lin).

<!-- lean: Formalism.REAL.right_derivative_add -->
**Theorem 16 (Derivative in a sum of directions).** Assume (Lin). If $f$ is smooth, $A,B\in G_\varepsilon$, and $g\in\mathcal U_\varepsilon$, then
$$ \partial_{A+B}f(g)=\partial_A f(g)+\partial_B f(g). $$

Proof: This is the additivity part of (Lin), with the stated membership and smoothness hypotheses.

<!-- lean: Formalism.REAL.right_derivative_sub -->
**Theorem 17 (Derivative in a difference of directions).** Assume (Lin). If $f$ is smooth, $A,B\in G_\varepsilon$, and $g\in\mathcal U_\varepsilon$, then
$$ \partial_{A-B}f(g)=\partial_A f(g)-\partial_B f(g). $$

Proof: Write $A-B=A+(-B)$. By Lemma 8, $-B\in G_\varepsilon$. Apply Theorem 16 and Theorem 15:
$$ \partial_{A-B}f(g)=\partial_{A+(-B)}f(g)
=\partial_A f(g)+\partial_{-B}f(g)
=\partial_A f(g)-\partial_B f(g). $$
The smoothness of $f$ and $g\in\mathcal U_\varepsilon$ are used through (Lin).

<!-- lean: Formalism.REAL.complexified_derivative_sub -->
**Theorem 18 (Complexified derivative is additive for differences).** Assume complex-part membership (Mem) and real-linearity (Lin). If $f$ is smooth, $g\in\mathcal U_\varepsilon$, and $Z,W\in M_n(\mathbb C)$, then
$$ \mathcal E^\varepsilon_{Z-W}f(g)
=\mathcal E^\varepsilon_Z f(g)-\mathcal E^\varepsilon_W f(g). $$

Proof: By (Mem), $\pi_\varepsilon(Z),\eta_\varepsilon(Z),\pi_\varepsilon(W),\eta_\varepsilon(W)\in G_\varepsilon$. Lemmas 12 and 13 give the parts of $Z-W$. Hence
$$ \mathcal E^\varepsilon_{Z-W}f(g)
=\partial_{\pi_\varepsilon(Z)-\pi_\varepsilon(W)}f(g)
+i\,\partial_{\eta_\varepsilon(Z)-\eta_\varepsilon(W)}f(g). $$
Apply Theorem 17 to both terms, using (Lin) and the membership of the four parts in $G_\varepsilon$. Rearranging gives $\mathcal E^\varepsilon_Z f(g)-\mathcal E^\varepsilon_W f(g)$. The smoothness of $f$ and $g\in\mathcal U_\varepsilon$ are the hypotheses of Theorem 17.

<!-- lean: Formalism.REAL.complexified_derivative_zero -->
**Theorem 19 (Complexified derivative in the zero direction).** For every $f$ and $g$,
$$ \mathcal E^\varepsilon_0 f(g)=0. $$

Proof: Both complex parts of $0$ vanish. The derivative in the zero matrix direction is the derivative of the constant path $g\exp(0)=g$, hence is $0$.

<!-- lean: Formalism.REAL.complexified_derivative_commutator -->
**Theorem 20 (Complexified derivative commutator formula).** Assume (Mem), (Lin), the bracket rule (Br), and smoothness preservation (Sm). If $f$ is smooth, $g\in\mathcal U_\varepsilon$, and $Z,W\in M_n(\mathbb C)$, then
$$ \mathcal E^\varepsilon_Z(\mathcal E^\varepsilon_W f)(g)
-\mathcal E^\varepsilon_W(\mathcal E^\varepsilon_Z f)(g)
=\mathcal E^\varepsilon_{ZW-WZ}f(g). $$

Proof: Write $P_1=\pi_\varepsilon(Z)$, $P_2=\eta_\varepsilon(Z)$, $Q_1=\pi_\varepsilon(W)$, and $Q_2=\eta_\varepsilon(W)$. By (Mem), all four lie in $G_\varepsilon$, and
$$ Z=P_1+iP_2,\qquad W=Q_1+iQ_2. $$
By (Sm), the derivatives in all four directions $P_1,P_2,Q_1,Q_2$ are smooth, so (Lin) may be applied to them. Expanding the two sides with (Lin) gives
$$ \mathcal E^\varepsilon_Z(\mathcal E^\varepsilon_W f)(g)
= \partial_{P_1}\partial_{Q_1}f(g)
+i\partial_{P_1}\partial_{Q_2}f(g)
+i\partial_{P_2}\partial_{Q_1}f(g)
-\partial_{P_2}\partial_{Q_2}f(g), $$
and
$$ \mathcal E^\varepsilon_W(\mathcal E^\varepsilon_Z f)(g)
= \partial_{Q_1}\partial_{P_1}f(g)
+i\partial_{Q_1}\partial_{P_2}f(g)
+i\partial_{Q_2}\partial_{P_1}f(g)
-\partial_{Q_2}\partial_{P_2}f(g). $$
Subtracting and applying (Br) to each commutator yields
$$ \bigl(\partial_{[P_1,Q_1]}-\partial_{[P_2,Q_2]}\bigr)f(g)
+i\bigl(\partial_{[P_1,Q_2]}+\partial_{[P_2,Q_1]}\bigr)f(g), $$
where $[A,B]=AB-BA$. By Lemma 5 and Lemmas 7 and 9, the two matrices in the real and imaginary slots lie in $G_\varepsilon$, so Theorems 16 and 17 combine the derivatives into
$$ \partial_{[P_1,Q_1]-[P_2,Q_2]}f(g)
+i\,\partial_{[P_1,Q_2]+[P_2,Q_1]}f(g). $$
Lemma 14 says that
$$ ZW-WZ=\bigl([P_1,Q_1]-[P_2,Q_2]\bigr)
+i\bigl([P_1,Q_2]+[P_2,Q_1]\bigr). $$
The two matrices in parentheses lie in $G_\varepsilon$ by Lemmas 5, 7, and 9, so Lemma 11 identifies them as the two complex parts of $ZW-WZ$. Therefore the last displayed expression is $\mathcal E^\varepsilon_{ZW-WZ}f(g)$. This proves the formula. The hypotheses used are: (Mem) for the decomposition and membership of the parts; (Sm) to make the derivatives smooth enough for (Lin); (Lin) for all linear expansions; and (Br) for the commutator identities.

<!-- lean: Formalism.REAL.eabGl_of -->
**Theorem 21 (Matrix-unit commutator identity).** Assume (Mem), (Lin), (Br), and (Sm). Then the matrix-unit commutator identity holds: for every smooth $f$, every $g\in\mathcal U_\varepsilon$, and all indices $a,b,c,d$,
$$ E^\varepsilon_{ab}(E^\varepsilon_{cd}f)(g)-E^\varepsilon_{cd}(E^\varepsilon_{ab}f)(g)
= \mathbf{1}_{b=c}E^\varepsilon_{ad}f(g)
-\mathbf{1}_{d=a}E^\varepsilon_{cb}f(g). $$

Proof: Let $e_{ab}$ be the matrix with $1$ in position $(a,b)$ and $0$ elsewhere, so $E^\varepsilon_{ab}f=\mathcal E^\varepsilon_{e_{ab}}f$. Apply Theorem 20 with $Z=e_{ab}$ and $W=e_{cd}$. The left side becomes $\mathcal E^\varepsilon_{[e_{ab},e_{cd}]}f(g)$. The matrix units satisfy
$$ e_{ab}e_{cd}=\mathbf{1}_{b=c}e_{ad},\qquad e_{cd}e_{ab}=\mathbf{1}_{d=a}e_{cb}, $$
so
$$ [e_{ab},e_{cd}]=\mathbf{1}_{b=c}e_{ad}-\mathbf{1}_{d=a}e_{cb}. $$
Using Theorem 18 for subtraction and Theorem 19 for the zero direction, with the two possible indicator cases, gives
$$ \mathcal E^\varepsilon_{[e_{ab},e_{cd}]}f(g)
=\mathbf{1}_{b=c}\mathcal E^\varepsilon_{e_{ad}}f(g)
-\mathbf{1}_{d=a}\mathcal E^\varepsilon_{e_{cb}}f(g). $$
This is exactly the stated identity. The proof uses all four hypotheses: (Mem) and (Lin) through Theorem 18, and (Mem), (Lin), (Br), and (Sm) through Theorem 20.
