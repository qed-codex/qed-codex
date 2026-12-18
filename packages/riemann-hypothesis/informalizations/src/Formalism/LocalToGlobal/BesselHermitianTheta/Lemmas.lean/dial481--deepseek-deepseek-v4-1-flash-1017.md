---
module: "src/Formalism/LocalToGlobal/BesselHermitianTheta/Lemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves constancy properties of the differential operators used in the theta correspondence and derives two consequences of the theta smoothness condition: every constant function lies in the range of the theta evaluation map, and the relevant automorphic spaces are nontrivial. The final result shows that a volume-tie condition formulated with varying signature functions implies the standard lattice volume-tie condition with constant signature data.

**Setting and notation.** Fix an arithmetic datum $D$. Let $E$ be its host CM number field, let $F\subseteq E$ be the maximal real subfield, and let $\mathcal T$ be its finite index set of archimedean parameters, with complex embedding $\tau_\rho:E\hookrightarrow\mathbb C$ for each $\rho\in\mathcal T$. Let $\mathbb A(F)$ be the full adele ring of $F$, let $\mathbb A_\infty(F)$ be its infinite part, and let $\mathbb A_f(F)$ be its finite part.

For a Hermitian space $V$ over $E$, write $r=r_V$ for its rank, $J_V$ for its Gram matrix in its chosen frame, and $\operatorname{sig}_V(\tau)\in\mathbb N\times\mathbb N$ for its prescribed signature at each complex embedding $\tau:E\hookrightarrow\mathbb C$. Let
\[
G_V=\mathrm{GA}_D(V)
\]
be the subgroup of $\operatorname{GL}_r(\mathbb A(F)\otimes_F E)$ defined by $g^*J_Vg=J_V$, where $g^*$ is the conjugate transpose with respect to the CM involution. Write $\pi_{f,V}:G_V\to\operatorname{GL}_r(\mathbb A_f(F)\otimes_F E)$ and $\pi_{\infty,V}:G_V\to\operatorname{GL}_r(\mathbb A_\infty(F)\otimes_F E)$ for the finite-adelic and infinite-adelic projection homomorphisms, and set $G_{\inf,C}(V)=\ker(\pi_{f,V})$ and $G_{f,C}(V)=\ker(\pi_{\infty,V})$. Let $G_{\mathbb Q}(V)\subseteq G_V$ be the diagonal image of the $E$-rational unitary group of $J_V$. For $\rho\in\mathcal T$, let $J_{V,\rho}$ be the matrix obtained from $J_V$ by applying $\tau_\rho$ entrywise. For $p,q\in\mathbb N$, let
\[
\mathcal J_{p,q}=\operatorname{diag}(I_p,-I_q),
\qquad
U_{p,q}=\{u\in \operatorname{GL}_{p+q}(\mathbb C):u^*\mathcal J_{p,q}u=\mathcal J_{p,q}\}.
\]
The datum $D$ supplies a fixed Haar measure $\operatorname{cd}_{p,q}$ on $U_{p,q}$.

For a family $\theta=(\theta_\rho)_{\rho\in\mathcal T}$ of ring homomorphisms
\[
\theta_\rho:\mathbb A_\infty(F)\otimes_F E\to\mathbb C,
\]
write $M_{\infty,\theta_\rho}(h)\in M_r(\mathbb C)$ for the complex matrix obtained by applying $\theta_\rho$ entrywise to $\pi_{\infty,V}(h)$. For a Hermitian space $V$, a parameter $\rho\in\mathcal T$, and a matrix $g\in M_r(\mathbb C)$, an element $h\in G_V$ satisfies the single-place lifting condition $\mathrm{IsAtTau}_\theta(V,\rho,g,h)$ if $h\in G_{\inf,C}(V)$, $M_{\infty,\theta_\rho}(h)=g$, and $M_{\infty,\theta_{\rho'}}(h)=I_r$ for all $\rho'\neq\rho$. Let $e_{\theta,V,\rho}(tZ)\in G_V$ denote a chosen element $h\in G_V$ satisfying $\mathrm{IsAtTau}_\theta(V,\rho,\exp(tZ),h)$ if such an $h$ exists, and $1$ otherwise. Define the directional derivative
\[
(R_{\theta,V,\rho,Z}\varphi)(g)
=
\frac{d}{dt}\bigg|_{t=0}\varphi\bigl(g\,e_{\theta,V,\rho}(tZ)\bigr).
\]
Set
\[
\operatorname{conj}_{\rho,V}(Z)
=
-J_{V,\rho}^{-1}Z^*J_{V,\rho},
\]
and define the complexified derivative
\[
R^C_{\theta,V,\rho,Z}\varphi
=
R_{\theta,V,\rho,\frac12(Z+\operatorname{conj}_{\rho,V}(Z))}\varphi
+
i\,R_{\theta,V,\rho,\frac{1}{2i}(Z-\operatorname{conj}_{\rho,V}(Z))}\varphi .
\]
Let $S_{a,b}$ be the elementary matrix with $1$ in row $a$ and column $b$ and $0$ elsewhere. For $k\ge 0$, let $\mathcal C_{\theta,V,\rho,k}$ be the Casimir-type differential operator given by the finite sum, over all index functions $i:\{0,\dots,k\}\to\{1,\dots,r\}$, of the $(k+1)$-fold iterated complexified derivatives
\[
R^C_{S_{i(0),i(1)}}\bigl(R^C_{S_{i(1),i(2)}}(\cdots R^C_{S_{i(k),i(0)}}\varphi)\cdots\bigr),
\]
where indices are read modulo $k+1$.

<!-- lean: Formalism.L2.Theta.Rder_const -->
**Lemma 1 (Vanishing derivative of a constant function).** For every \(\rho\in\mathcal T\), every \(Z\in M_r(\mathbb C)\), and every \(c\in\mathbb C\),
\[
R_{\theta,V,\rho,Z}(g\mapsto c)=g\mapsto 0.
\]

*Proof.* The argument \(g\,e_{\theta,V,\rho}(tZ)\) varies with \(t\), but the function being differentiated is constant. Hence its derivative at \(0\) is zero.

<!-- lean: Formalism.L2.Theta.RderC_const -->
**Lemma 2 (Vanishing complexified derivative of a constant function).** For every \(\rho\in\mathcal T\), every \(Z\in M_r(\mathbb C)\), and every \(c\in\mathbb C\),
\[
R^C_{\theta,V,\rho,Z}(g\mapsto c)=g\mapsto 0.
\]

*Proof.* By definition, \(R^C\) is a linear combination of two derivatives of the constant function. Lemma 1 shows that both derivatives vanish, so the complexified derivative vanishes as well.

<!-- lean: Formalism.L2.Theta.foldr_const -->
**Lemma 3 (Iterated operators preserve constant functions).** Let \(l\) be a finite list of operators on complex-valued functions on \(G_V\). If every operator in \(l\) sends constant functions to constant functions, then for every \(c\in\mathbb C\) there exists \(c'\in\mathbb C\) such that the right fold of the operators in \(l\) applied to the constant function \(c\) is the constant function \(c'\).

*Proof.* Induct on the list. The empty list leaves the constant \(c\) unchanged. For a list beginning with an operator \(f\) followed by a tail \(l'\), the induction hypothesis first gives a constant \(c_1\) equal to the fold of \(l'\) applied to \(c\). By the hypothesis on \(f\), applying \(f\) to the constant \(c_1\) again gives a constant \(c_2\). Thus the whole fold is constant.

<!-- lean: Formalism.L2.Theta.gelf_const -->
**Lemma 4 (The Casimir-type differential operator preserves constant functions).** For every \(\rho\in\mathcal T\), every \(k\in\mathbb N\), and every \(c\in\mathbb C\), there exists \(c'\in\mathbb C\) such that
\[
\mathcal C_{\theta,V,\rho,k}(g\mapsto c)=g\mapsto c'.
\]

*Proof.* Each summand in the definition of \(\mathcal C_{\theta,V,\rho,k}\) is a \((k+1)\)-fold right fold of complexified derivatives \(R^C_{\theta,V,\rho,S_{a,b}}\). By Lemma 2, every \(R^C_{\theta,V,\rho,S_{a,b}}\) sends every constant function to the zero function, so by Lemma 3 each summand sends \(g\mapsto c\) to a constant function. A finite sum of constant functions is again a constant function.

<!-- lean: Formalism.L2.Theta.foldrRder_const -->
**Lemma 5 (Iterated real derivatives preserve constant functions).** For every finite list \(l\) of pairs \((\rho,Z)\) with \(\rho\in\mathcal T\) and \(Z\in M_r(\mathbb C)\), and every \(c\in\mathbb C\), there exists \(c'\in\mathbb C\) such that the right fold of the operators \(R_{\theta,V,\rho,Z}\) over \(l\), applied to the constant function \(c\), is the constant function \(c'\).

*Proof.* Induct on \(l\). The empty list gives \(c'=c\). For a list beginning with \((\rho,Z)\) followed by a tail, the induction hypothesis gives a constant \(c_1\) for the tail. Lemma 1 then shows that applying \(R_{\theta,V,\rho,Z}\) to the constant \(c_1\) gives the zero constant. Hence the whole fold is constant.

**Smooth automorphic functions.** For a Hermitian space \(V\), the Lie algebra of the unitary group at \(\rho\in\mathcal T\) is
\[
\mathfrak u_V(\rho)=\{X\in M_r(\mathbb C): X^*J_{V,\rho}+J_{V,\rho}X=0\}.
\]
For a family \(\theta\) and \(g\in G_V\), define the archimedean norm
\[
\|g\|_{\infty,\theta,V}=\sum_{\rho\in\mathcal T}\sum_{i,j=1}^r\bigl(|(M_{\infty,\theta_\rho}(g))_{ij}|+|(M_{\infty,\theta_\rho}(g^{-1}))_{ij}|\bigr).
\]
A function \(\varphi:G_V\to\mathbb C\) is an *automorphic function* (written \(\operatorname{IsAutFun}(V,\varphi)\)) if it is continuous, left-invariant under \(G_{\mathbb Q}(V)\), and right-invariant under \(U\cap G_{f,C}(V)\) for some open subgroup \(U\subseteq G_V\). It is a *smooth automorphic function* with respect to \(\theta\) (written \(\operatorname{IsAutFunSm}_\theta(V,\varphi)\)) if:
1. \(\operatorname{IsAutFun}(V,\varphi)\) holds;
2. for every \(k\ge 0\), every \(\rho_1,\dots,\rho_k\in\mathcal T\), every \(X_i\in\mathfrak u_V(\rho_i)\), and every \(g\in G_V\), the map
\[
(t_1,\dots,t_k)\mapsto \varphi\Bigl(g\prod_{i=1}^k e_{\theta,V,\rho_i}(t_iX_i)\Bigr)
\]
is \(C^\infty\) on \(\mathbb R^k\);
3. there exists a finite-dimensional complex subspace \(W\subseteq (G_V\to\mathbb C)\) containing \(\varphi\) and invariant under all operators \(\mathcal C_{\theta,V,\rho,k}\) (\(\rho\in\mathcal T\), \(k\ge 0\));
4. there exists an integer \(N\ge 0\) such that for every finite list \(l=((\rho_1,X_1),\dots,(\rho_m,X_m))\) with \(X_i\in\mathfrak u_V(\rho_i)\) and every \(x\in G_V\), there is a constant \(C\in\mathbb R\) with
\[
\bigl|(R_{\theta,V,\rho_1,X_1}\circ\cdots\circ R_{\theta,V,\rho_m,X_m}\varphi)(xg)\bigr|\le C\,\|g\|_{\infty,\theta,V}^N
\]
for all \(g\in G_{\inf,C}(V)\).

<!-- lean: Formalism.L2.Theta.isAutFunSm_const -->
**Lemma 6 (Constant functions are smooth automorphic).** For every \(c\in\mathbb C\), the constant function \(g\mapsto c\) satisfies \(\operatorname{IsAutFunSm}_\theta(V)\).

*Proof.* The constant function is left-\(G_{\mathbb Q}(V)\)-invariant, right-invariant under the full group \(G_V\) (which is open), and continuous; every multi-parameter map is constant and hence \(C^\infty\). The finite-dimensionality condition holds for the one-dimensional span of the constant function \(1\), because Lemma 4 shows that every operator \(\mathcal C_{\theta,V,\rho,k}\) maps constants to constants. For the growth condition, take \(N=0\): for any finite list \(l\), Lemma 5 shows that the iterated derivative of \(g\mapsto c\) is a constant \(c'\), so its absolute value is bounded by \(|c'|=|c'|\,\|g\|_{\infty,\theta,V}^0\).

**Theta-tied data.** Let \(X\) be a theta datum, providing for each Hermitian space \(V\) a complex vector space \(\mathcal A_X(V)\) of automorphic forms. A *theta tying* \(T\) for \(X\) supplies, for each Hermitian space \(V\), an injective \(\mathbb C\)-linear evaluation map
\[
\operatorname{ev}_{T,V}:\mathcal A_X(V)\to (G_V\to\mathbb C)
\]
taking values in automorphic functions and compatible with cuspidality, the finite- and infinite-adelic group actions, complex conjugation, the Petersson pairing, and the theta character data.

Write \(\operatorname{AllSome}(P,Q)\) for the proposition
\[
(\exists a,\ P(a))\wedge \forall a,\ P(a)\to Q(a).
\]
A family \(\Theta=(\Theta_\rho)_{\rho\in\mathcal T}\) of ring homomorphisms \(\Theta_\rho:\mathbb A_\infty(F)\otimes_F E\to\mathbb C\) is an infinite family if for every \(\rho\in\mathcal T\), the map \(\Theta_\rho\) restricts to \(\tau_\rho\) on \(1\otimes E\) and the map \(a\mapsto \Theta_\rho(a\otimes 1)\) is continuous; this is the predicate \(\operatorname{IsInfFam}(\Theta)\). The theta smoothness condition for \(T\) is
\[
\operatorname{AllSome}\bigl(\operatorname{IsInfFam}\bigr)(\Theta\mapsto Q_T(\Theta)),
\]
where \(Q_T(\Theta)\) says that for every Hermitian space \(V\) with \(\operatorname{SigOK}(V)\),
\[
\operatorname{range}(\operatorname{ev}_{T,V})
=
\{\varphi:G_V\to\mathbb C \mid \operatorname{IsAutFunSm}_\Theta(V,\varphi)\}.
\]
Thus the condition says: there exists an infinite family \(\Theta_0\), and every infinite family \(\Theta\) satisfies \(Q_T(\Theta)\). Here \(\operatorname{SigOK}(V)\) means that for every ring homomorphism \(\tau:E\to\mathbb C\), the complexified Gram matrix of \(V\) has signature \(\operatorname{sig}_V(\tau)\).

<!-- lean: Formalism.L2.Theta.ThetaTied.exists_const -->
**Theorem 7 (Every constant function is in the range of theta evaluation).** Let \(T\) be a theta tying satisfying the theta smoothness condition. For every Hermitian space \(V\) with \(\operatorname{SigOK}(V)\) and every \(c\in\mathbb C\), there exists \(H\in \mathcal A_X(V)\) such that
\[
\operatorname{ev}_{T,V}(H)=g\mapsto c.
\]

*Proof.* The smoothness condition provides an infinite family \(\Theta_0\) with \(\operatorname{IsInfFam}(\Theta_0)\). Since the condition is an AllSome condition, every infinite family, in particular \(\Theta_0\), satisfies the range equality. By Lemma 6, the constant function \(g\mapsto c\) is smooth automorphic for \(\Theta_0\). Hence it lies in the range of \(\operatorname{ev}_{T,V}\), so it is \(\operatorname{ev}_{T,V}(H)\) for some \(H\in \mathcal A_X(V)\).

<!-- lean: Formalism.L2.Theta.ThetaTied.nontrivial -->
**Theorem 8 (Nontriviality of the automorphic space).** Let \(T\) be a theta tying satisfying the theta smoothness condition. For every Hermitian space \(V\) with \(\operatorname{SigOK}(V)\), the space \(\mathcal A_X(V)\) is nontrivial.

*Proof.* By Theorem 7, choose \(H_1\in \mathcal A_X(V)\) mapping to the constant function \(1\), and choose \(H_0\in \mathcal A_X(V)\) mapping to the constant function \(0\). If \(H_1=H_0\), then evaluating the equality of their images at \(1\in G_V\) gives \(1=0\), a contradiction. Hence \(H_1\ne H_0\), so \(\mathcal A_X(V)\) has at least two elements.

**Volume-tie conditions.** For a Hermitian space \(W\), let \(\widehat L_W\) be the finite-adelic lattice generated by the standard lattice \(L_0(W)\) and the integral finite adeles. For \(h\in G_W\), write \(M_f(h)\) for its finite-adelic matrix \(\pi_{f,W}(h)\), and for an infinite family \(\Theta\) write \(M_{\infty,\Theta_\rho}(h)\) for the complex matrix obtained by applying \(\Theta_\rho\) to \(\pi_{\infty,W}(h)\). Let \(v_D(W)>0\) be the positive real volume assigned to \(W\) by the datum \(D\).

For functions \(P,Q:\mathcal T\to\mathbb N\), the predicate \(\operatorname{IsVolMeasG}_D(W,P,Q,\mu)\) on a measure \(\mu\) on \(G_W\) means:

1. \(\mu\) is a Haar measure;
2. there exists an infinite family \(\Theta_0\);
3. for every infinite family \(\Theta\), there exists a family of complex matrices \(A_\rho\) of size \((P(\rho)+Q(\rho))\times r_W\) such that
\[
A_\rho^*\mathcal J_{P(\rho),Q(\rho)}A_\rho=J_{W,\rho}
\]
for every \(\rho\in\mathcal T\);
4. for every infinite family \(\Theta\), every family of matrices \(A_\rho\) satisfying the preceding equation for all \(\rho\), and every measurable family \(B_\rho\subseteq U_{P(\rho),Q(\rho)}\),
\[
\mu\Bigl(\Bigl\{h\in G_W:
\begin{array}{l}
y\in\widehat L_W\iff M_f(h)y\in\widehat L_W\ \text{for all }y,\ \text{and for every }\rho\\
\text{there exists }b_\rho\in B_\rho\text{ with }b_\rho A_\rho=A_\rho M_{\infty,\Theta_\rho}(h)
\end{array}
\Bigr\}\Bigr)
=
\prod_{\rho\in\mathcal T}\operatorname{cd}_{P(\rho),Q(\rho)}(B_\rho).
\]
Here \(b_\rho A_\rho\) and \(A_\rho M_{\infty,\Theta_\rho}(h)\) are matrix products, with \(b_\rho\) represented by its matrix.

For \(p,q\in\mathbb N\), the predicate \(\operatorname{IsVolMeas}_D(W,p,q,\mu)\) is obtained from \(\operatorname{IsVolMeasG}_D(W,P,Q,\mu)\) by replacing the functions \(P,Q:\mathcal T\to\mathbb N\) with the constant functions \(\rho\mapsto p\) and \(\rho\mapsto q\), and retaining the same AllSome quantifiers over infinite families and matrices \(A_\rho\).

The condition \(\operatorname{VolTieG}(D)\) says that for every Hermitian space \(W\) with \(\operatorname{SigOK}(W)\), setting
\[
P_W(\rho)=(\operatorname{sig}_W(\tau_\rho))_1,
\qquad
Q_W(\rho)=(\operatorname{sig}_W(\tau_\rho))_2,
\]
there exists a measure \(\mu\) on \(G_W\) satisfying \(\operatorname{IsVolMeasG}_D(W,P_W,Q_W,\mu)\); and for every measure \(\mu\) on \(G_W\) satisfying \(\operatorname{IsVolMeasG}_D(W,P_W,Q_W,\mu)\), there exists a set \(\mathcal F\subseteq G_W\) that is a fundamental domain for the left action of \(G_{\mathbb Q}(W)\) on \(G_W\) with respect to \(\mu\); and every such fundamental domain \(\mathcal F\) satisfies
\[
\mu(\mathcal F)=v_D(W)
\]
(as an extended nonnegative real number).

The standard volume-tie condition \(\operatorname{VolTie}(D)\) says that for every Hermitian space \(W\), every \(p,q\in\mathbb N\), if \(\operatorname{SigOK}(W)\) holds and \(\operatorname{sig}_W(\tau)=(p,q)\) for every ring homomorphism \(\tau:E\to\mathbb C\), then there exists a measure \(\mu\) on \(G_W\) satisfying \(\operatorname{IsVolMeas}_D(W,p,q,\mu)\); and for every measure \(\mu\) on \(G_W\) satisfying \(\operatorname{IsVolMeas}_D(W,p,q,\mu)\), there exists a set \(\mathcal F\subseteq G_W\) that is a fundamental domain for the left action of \(G_{\mathbb Q}(W)\) on \(G_W\) with respect to \(\mu\); and every such fundamental domain \(\mathcal F\) satisfies
\[
\mu(\mathcal F)=v_D(W).
\]

<!-- lean: Formalism.L2.Theta.VolTieG.volTie -->
**Theorem 9 (The varying-signature volume tie implies the standard volume tie).** If \(\operatorname{VolTieG}(D)\) holds, then \(\operatorname{VolTie}(D)\) holds.

*Proof.* Assume \(\operatorname{VolTieG}(D)\). Take a Hermitian space \(W\), natural numbers \(p,q\), and assume \(\operatorname{SigOK}(W)\) and \(\operatorname{sig}_W(\tau)=(p,q)\) for every ring homomorphism \(\tau:E\to\mathbb C\). In particular, for every \(\rho\in\mathcal T\),
\[
P_W(\rho)=(\operatorname{sig}_W(\tau_\rho))_1=p,
\qquad
Q_W(\rho)=(\operatorname{sig}_W(\tau_\rho))_2=q.
\]
Thus the measure predicate \(\operatorname{IsVolMeasG}_D(W,P_W,Q_W)\) is identical to \(\operatorname{IsVolMeas}_D(W,p,q)\), with the same AllSome quantifiers over infinite families and matrices \(A_\rho\). The fundamental-domain subgroup \(G_{\mathbb Q}(W)\) and the volume \(v_D(W)\) are unchanged. Applying \(\operatorname{VolTieG}(D)\) to \(W\) therefore gives exactly the conclusion of \(\operatorname{VolTie}(D)\) for \(W,p,q\), including the universal quantifications over measures \(\mu\) and fundamental domains \(\mathcal F\).
