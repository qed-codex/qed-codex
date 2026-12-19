---
module: "src/Formalism/RealPlaceAnalysis/QuotientSettingHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module records a coherent package of facts about the real form \(\mathcal U_\varepsilon\) of \(GL_n(\mathbb C)\) determined by a sign function \(\varepsilon\), its Lie algebra \(\mathfrak g_\varepsilon\), the Cartan decomposition \(\mathfrak g_\varepsilon=\mathfrak k_\varepsilon\oplus\mathfrak p_\varepsilon\), and finite-dimensional representations on arrays. The central results are: the Haar measure on the compact stabilizer \(K_\varepsilon\), surjectivity and a norm bound for its exponential map, the Cartan decomposition \(\mathcal U_\varepsilon=K_\varepsilon\exp(\mathfrak p_\varepsilon)\), the calculus of right-invariant derivatives, highest-weight orthogonality, lowering, and Casimir scalar theory, a complete orthogonal decomposition into highest-weight cyclic modules, and positivity and filtration results for arrays.

Fix \(n\in\mathbb N\) and a sign function \(\varepsilon:\{1,\dots,n\}\to\{\pm1\}\). Put \(J=\operatorname{diag}(\varepsilon(1),\dots,\varepsilon(n))\). For \(X\in M_n(\mathbb C)\), let \(X^*\) be the conjugate transpose. Define
\[
\mathfrak g_\varepsilon=\{X:X^*J+JX=0\},\qquad
\mathcal U_\varepsilon=\{g:g^*Jg=J\},
\]
\[
\mathfrak k_\varepsilon=\{X\in\mathfrak g_\varepsilon:XJ=JX\},\qquad
\mathfrak p_\varepsilon=\{X\in\mathfrak g_\varepsilon:XJ=-JX\}.
\]
Let \(K_\varepsilon\) be the compact group of unitary matrices commuting with \(J\), and let \(\mu_\varepsilon\) be the normalized Haar measure on \(K_\varepsilon\). For \(M\in M_n(\mathbb C)\), write \(\operatorname{hs}(M)=\sum_{a,b}|M_{ab}|^2\). For a complex normed space \(W\), a function \(f:M_n(\mathbb C)\to W\) is smooth on \(\mathcal U_\varepsilon\) if for every \(g_0\in\mathcal U_\varepsilon\) there exist an open neighborhood \(U\subset M_n(\mathbb C)\) of \(g_0\) and a real \(C^\infty\) function \(F:U\to W\) such that \(f(g)=F(g)\) for all \(g\in U\cap\mathcal U_\varepsilon\). For \(X\in M_n(\mathbb C)\) and \(g\in M_n(\mathbb C)\), set
\[
D_Xf(g)=\left.\frac{d}{dt}\right|_{t=0} f\bigl(g\exp(tX)\bigr).
\]
Define
\[
c_1(Z)=\frac12(Z-JZ^*J),\qquad
c_2(Z)=\frac1{2i}(Z+JZ^*J),
\]
and
\[
\mathcal E_Zf(g)=D_{c_1(Z)}f(g)+iD_{c_2(Z)}f(g).
\]
For the matrix unit \(e_{ab}\), write \(\mathcal E_{ab}f(g)=\mathcal E_{e_{ab}}f(g)\).

Let \(V\) be a complex inner product space and let \(F_{ab}\in\operatorname{End}_{\mathbb C}(V)\). The full commutator relations are
\[
[F_{ab},F_{cd}]=\delta_{bc}F_{ad}-\delta_{da}F_{cb}
\]
for all \(a,b,c,d\). The same-sign commutator relations impose the same identity only when \(\varepsilon(a)=\varepsilon(b)\) and \(\varepsilon(c)=\varepsilon(d)\). The unitary condition is
\[
\langle F_{ab}x,y\rangle=\operatorname{sgn}_\varepsilon(a,b)\langle x,F_{ba}y\rangle,
\]
where \(\operatorname{sgn}_\varepsilon(a,b)=1\) if \(\varepsilon(a)=\varepsilon(b)\) and \(-1\) otherwise. The same-sign unitary condition is the same identity restricted to \(\varepsilon(a)=\varepsilon(b)\). A subspace \(S\) is stable if it is invariant under all \(F_{ab}\) with \(\varepsilon(a)=\varepsilon(b)\). A vector \(x\) is a weight vector of weight \(\mu:\{1,\dots,n\}\to\mathbb R\) if \(F_{aa}x=\mu(a)x\) for all \(a\). It is a highest-weight vector if it is a weight vector and \(F_{ab}x=0\) whenever \(a<b\) and \(\varepsilon(a)=\varepsilon(b)\). Let \(\mathcal K_\varepsilon(F,x)\) be the smallest stable subspace containing \(x\). For a word \(w=(p_1,\dots,p_k)\) of pairs \(p_i=(a_i,b_i)\), let \(F_w=F_{p_1}\circ\cdots\circ F_{p_k}\), with the convention that the empty word gives the identity and \(F_{p_k}\) acts first. Let \(\mathcal L_\varepsilon(F,x)\) be the span of all vectors \(F_w x\) such that every pair \((a_i,b_i)\) in \(w\) satisfies \(\varepsilon(a_i)=\varepsilon(b_i)\) and \(b_i<a_i\). Let
\[
\operatorname{Cas}_\varepsilon(F)=\sum_{\varepsilon(a)=\varepsilon(b)}F_{ab}F_{ba},\qquad
\operatorname{Cas}(E)=\sum_{a,b}E_{ab}E_{ba}.
\]
Define
\[
\rho^C_\varepsilon(a)=\frac12\Bigl(\#\{b>a:\varepsilon(b)=\varepsilon(a)\}-\#\{b<a:\varepsilon(b)=\varepsilon(a)\}\Bigr),
\]
\[
\rho^N_\varepsilon(a)=\frac12\Bigl(\#\{b>a:\varepsilon(b)\ne\varepsilon(a)\}-\#\{b<a:\varepsilon(b)\ne\varepsilon(a)\}\Bigr),
\]
\[
c_\varepsilon(\mu)=\sum_a\bigl((\mu(a)+\rho^C_\varepsilon(a))^2-\rho^C_\varepsilon(a)^2\bigr),
\]
and \(\Lambda_\varepsilon(\lambda)=\lambda+\rho^N_\varepsilon-\rho^C_\varepsilon\). Let \(r_{ab}=e_a-e_b\), where \(e_a\) is the \(a\)-th standard basis vector.

For arrays, fix a family \(E_{ab}\) of endomorphisms of \(V\). For \(j\ge0\), let
\[
\mathcal A_j=\ell^2\bigl((\{1,\dots,j\}\to\{1,\dots,n\}^2)\to V\bigr),
\]
the space of square-summable functions on coordinate strings \(\alpha:\{1,\dots,j\}\to\{1,\dots,n\}^2\), with value \(\xi_\alpha\in V\). For \(c,d\), let \(P^{(j)}_{cd}\) act by \((P^{(j)}_{cd}\xi)_\alpha=E_{cd}\xi_\alpha\). For \(i\in\{1,\dots,j\}\), write \(\alpha_i=(a_i,b_i)\), and let \(\alpha^{(i)}_{u,v}\) be the string obtained from \(\alpha\) by replacing its \(i\)-th pair with \((u,v)\). Define the single-slot action \(T_i^{(j)}(c,d)\) by
\[
(T_i^{(j)}(c,d)\xi)_\alpha =
\begin{cases}
\xi_{\alpha^{(i)}_{d,b_i}} & \text{if }a_i=c,\\
0 & \text{if }a_i\ne c,
\end{cases}
-
\begin{cases}
\xi_{\alpha^{(i)}_{a_i,c}} & \text{if }b_i=d,\\
0 & \text{if }b_i\ne d.
\end{cases}
\]
Set
\[
E^{(j)}_{cd}=\sum_{i=1}^{j}T_i^{(j)}(c,d)+P^{(j)}_{cd},\qquad
(\Pi_j)_{cd}=\sum_{i=1}^{j}T_i^{(j)}(c,d).
\]
Let
\[
\Omega_i^{(j)}=\sum_{\varepsilon(c)=\varepsilon(d)}T_i^{(j)}(c,d)\circ P^{(j)}_{dc},
\]
where \(T_i^{(j)}(c,d)\circ P^{(j)}_{dc}\) means first apply \(P^{(j)}_{dc}\) and then \(T_i^{(j)}(c,d)\). Define the symmetrization map \(\theta_j:\mathcal A_j\to V\) by
\[
\theta_j(\xi)=\sum_{\alpha:\{1,\dots,j\}\to\{1,\dots,n\}^2}E_{\alpha_j}\cdots E_{\alpha_1}\xi_\alpha,
\]
where \(\alpha_i=(a_i,b_i)\), \(E_{\alpha_i}=E_{a_i b_i}\), and \(E_{\alpha_1}\) acts first. Let \(\sigma\in S_j\) act on arrays by \((\sigma\xi)_\alpha=\xi_{\alpha\circ\sigma}\), and let \(\operatorname{Sym}_j\) be the subspace of arrays fixed by all slot permutations. For \(\alpha':\{1,\dots,j\}\to\{1,\dots,n\}^2\), let \(\operatorname{slice}_{\alpha'}:\mathcal A_{j+1}\to\mathcal A_1\) be defined by
\[
(\operatorname{slice}_{\alpha'}\xi)_\beta=\xi_{\operatorname{cons}(\beta,\alpha')},
\]
where \(\beta:\{1\}\to\{1,\dots,n\}^2\) and \(\operatorname{cons}(\beta,\alpha')\) is the string of length \(j+1\) with first entry \(\beta(1)\) and remaining entries \(\alpha'_1,\dots,\alpha'_j\). For a vector \(u\in V\), define \(\mathcal V_j(u)\subseteq\mathcal A_j\) to consist of arrays \(\xi\) such that for every coordinate string \(\alpha\), if every pair in \(\alpha\) has opposite signs then \(\xi_\alpha\in\mathcal K_\varepsilon(E,u)\), and otherwise \(\xi_\alpha=0\). For a weight \(\Lambda:\{1,\dots,n\}\to\mathbb R\) and \(u\in V\), define
\[
V_+(\Lambda,u)=\operatorname{Iso}_{E^{(1)}}\bigl(T_+(\Lambda),\mathcal V_1(u)\bigr),\qquad
V_-(\Lambda,u)=\operatorname{Iso}_{E^{(1)}}\bigl(T_-(\Lambda),\mathcal V_1(u)\bigr),
\]
where
\[
T_+(\Lambda)=\{\Lambda+r_{ab}:a<b,\ \varepsilon(a)\ne\varepsilon(b)\},\qquad
T_-(\Lambda)=\{\Lambda+r_{ab}:b<a,\ \varepsilon(a)\ne\varepsilon(b)\},
\]
and \(\operatorname{Iso}_F(T,S)\) is the sum of \(\mathcal K_\varepsilon(F,x)\) over all highest-weight vectors \(x\in S\) whose weight lies in \(T\). Define
\[
N_j(\Lambda,u)=\mathcal V_{j+1}(u)\cap\operatorname{Sym}_{j+1}\cap\bigcap_{\alpha'}\operatorname{slice}_{\alpha'}^{-1}\bigl(V_+(\Lambda,u)\bigr).
\]
For \(u\in V\), let \(\mathcal P_j(u)\) be the span of all \(E_w y\) with \(w\) a word of length at most \(j\), every pair in \(w\) having opposite signs, and \(y\in\mathcal K_\varepsilon(E,u)\). Let \(\operatorname{cyc}(E,u)\) be the smallest subspace containing \(u\) and invariant under all \(E_{ab}\).

<!-- lean: Formalism.REAL.kHaar -->
**Theorem 1 (Haar measure on the compact stabilizer).** For every \(n\) and sign function \(\varepsilon\), the Haar measure \(\mu_\varepsilon\) on the compact group \(K_\varepsilon\) is a probability measure, invariant under left and right multiplication by every element of \(K_\varepsilon\), and invariant under inversion.

<!-- lean: Formalism.REAL.kExp -->
**Theorem 2 (Exponential map of the compact stabilizer).** For every \(n,\varepsilon\) and every \(k\in K_\varepsilon\), there exists \(Y\in\mathfrak k_\varepsilon\) such that \(\exp Y=k\) and
\[
\operatorname{hs}(Y)\le 3\operatorname{hs}(k-1).
\]

<!-- lean: Formalism.REAL.genExp -->
**Theorem 3 (Cartan decomposition of the real form).** For every \(n,\varepsilon\) and every \(g\in\mathcal U_\varepsilon\), there exist \(Z\in\mathfrak k_\varepsilon\) and \(X\in\mathfrak p_\varepsilon\) such that
\[
g=(\exp Z)(\exp X).
\]

<!-- lean: Formalism.REAL.rdExtV -->
**Theorem 4 (Extension formula for right derivatives).** Let \(n,\varepsilon\), let \(W\) be a complex normed space, let \(f:M_n(\mathbb C)\to W\), let \(U\subset M_n(\mathbb C)\) be open, let \(\Phi:U\to W\) be \(C^\infty\), let \(g\in U\) with \(g\in\mathcal U_\varepsilon\), and suppose \(\Phi=f\) on \(U\cap\mathcal U_\varepsilon\). If \(X\in\mathfrak g_\varepsilon\), then
\[
D_Xf(g)=d\Phi_g(gX).
\]

<!-- lean: Formalism.REAL.rdLeftV -->
**Theorem 5 (Left invariance of right derivatives).** For every \(n\), every complex normed space \(W\), every \(f:M_n(\mathbb C)\to W\), every \(h,g,X\in M_n(\mathbb C)\),
\[
D_X(f\circ L_h)(g)=D_Xf(hg),
\]
where \(L_h(x)=hx\).

<!-- lean: Formalism.REAL.rdSmoothV -->
**Theorem 6 (Smoothness of right derivatives).** Let \(n,\varepsilon\), let \(W\) be a complex normed space, let \(f\) be smooth on \(\mathcal U_\varepsilon\), and let \(X\in\mathfrak g_\varepsilon\). Then the function \(g\mapsto D_Xf(g)\) is smooth on \(\mathcal U_\varepsilon\).

<!-- lean: Formalism.REAL.rdLinV -->
**Theorem 7 (Linearity of right derivatives).** Let \(n,\varepsilon\), let \(W\) be a complex normed space, let \(f,f'\) be smooth on \(\mathcal U_\varepsilon\), let \(X,Y\in\mathfrak g_\varepsilon\), let \(r\in\mathbb R\), and let \(\zeta\in\mathbb C\). Then for every \(g\in\mathcal U_\varepsilon\),
\[
D_{X+Y}f(g)=D_Xf(g)+D_Yf(g),\qquad
D_{rX}f(g)=rD_Xf(g),
\]
and
\[
D_X(f+\zeta f')(g)=D_Xf(g)+\zeta D_Xf'(g).
\]

<!-- lean: Formalism.REAL.rdBracketV -->
**Theorem 8 (Bracket rule for right derivatives).** Let \(n,\varepsilon\), let \(W\) be a complex normed space, let \(f\) be smooth on \(\mathcal U_\varepsilon\), and let \(X,Y\in\mathfrak g_\varepsilon\). For every \(g\in\mathcal U_\varepsilon\),
\[
D_X(D_Yf)(g)-D_Y(D_Xf)(g)=D_{[X,Y]}f(g),
\]
where \([X,Y]=XY-YX\).

<!-- lean: Formalism.REAL.eabGlV -->
**Theorem 9 (Commutator of matrix-unit derivatives).** Let \(n,\varepsilon\), let \(W\) be a complex normed space, let \(f\) be smooth on \(\mathcal U_\varepsilon\), and let \(g\in\mathcal U_\varepsilon\). For all \(a,b,c,d\in\{1,\dots,n\}\),
\[
\mathcal E_{ab}(\mathcal E_{cd}f)(g)-\mathcal E_{cd}(\mathcal E_{ab}f)(g)
=\delta_{bc}\mathcal E_{ad}f(g)-\delta_{da}\mathcal E_{cb}f(g).
\]

<!-- lean: Formalism.REAL.rdVPair -->
**Theorem 10 (Continuous linear maps commute with right derivatives).** Let \(n,\varepsilon\), let \(W,W'\) be complex normed spaces, let \(\varphi:W\to W'\) be continuous complex linear, let \(f\) be smooth on \(\mathcal U_\varepsilon\), let \(X\in\mathfrak g_\varepsilon\), and let \(g\in\mathcal U_\varepsilon\). Then \(\varphi\circ f\) is smooth on \(\mathcal U_\varepsilon\) and
\[
\varphi(D_Xf(g))=D_X(\varphi\circ f)(g).
\]

<!-- lean: Formalism.REAL.ecSumV -->
**Theorem 11 (Expansion of complexified derivatives).** Let \(n,\varepsilon\), let \(W\) be a complex normed space, let \(f\) be smooth on \(\mathcal U_\varepsilon\), let \(g\in\mathcal U_\varepsilon\), and let \(Z=(Z_{ab})\in M_n(\mathbb C)\). Then
\[
\mathcal E_Zf(g)=\sum_{a,b}Z_{ab}\,\mathcal E_{ab}f(g).
\]

<!-- lean: Formalism.REAL.kWtOrth -->
**Theorem 12 (Orthogonality of distinct weights).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, and let \(F_{ab}\) satisfy the same-sign unitary condition. If \(x,y\in V\) are weight vectors for weights \(\mu,\nu\) and \(\mu\ne\nu\), then
\[
\langle x,y\rangle=0.
\]

<!-- lean: Formalism.REAL.kLow -->
**Theorem 13 (Lowering generates the highest-weight cyclic module).** Let \(n,\varepsilon\), let \(V\) be a complex vector space, and let \(F_{ab}\) satisfy the same-sign commutator relations. If \(x\in V\) is a highest-weight vector of weight \(\mu\), then
\[
\mathcal K_\varepsilon(F,x)=\mathcal L_\varepsilon(F,x).
\]
Moreover, every vector in \(\mathcal L_\varepsilon(F,x)\) that is a weight vector of weight \(\mu\) is a scalar multiple of \(x\).

<!-- lean: Formalism.REAL.kCasSpan -->
**Theorem 14 (Casimir scalar on a highest-weight cyclic module).** Let \(n,\varepsilon\), let \(V\) be a complex vector space, and let \(F_{ab}\) satisfy the same-sign commutator relations. If \(x\) is a highest-weight vector of weight \(\mu\), then for every \(y\in\mathcal K_\varepsilon(F,x)\),
\[
\operatorname{Cas}_\varepsilon(F)y=c_\varepsilon(\mu)y.
\]

<!-- lean: Formalism.REAL.kOrth -->
**Theorem 15 (Orthogonality of highest-weight cyclic modules).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, and let \(F_{ab}\) satisfy the same-sign commutator and same-sign unitary conditions. If \(x,y\) are highest-weight vectors of weights \(\mu,\nu\) with \(\mu\ne\nu\), then
\[
\mathcal K_\varepsilon(F,x)\perp \mathcal K_\varepsilon(F,y).
\]

<!-- lean: Formalism.REAL.kHiUniq -->
**Theorem 16 (Uniqueness of highest weight in a cyclic module).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, and let \(F_{ab}\) satisfy the same-sign commutator and same-sign unitary conditions. If \(x\) is a highest-weight vector of weight \(\mu\) and \(y\in\mathcal K_\varepsilon(F,x)\) is a highest-weight vector of weight \(\nu\), then either \(y=0\), or \(\nu=\mu\) and \(y=cx\) for some \(c\in\mathbb C\).

<!-- lean: Formalism.REAL.kHiExist -->
**Theorem 17 (Existence of highest-weight vectors).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(F_{ab}\) satisfy the same-sign commutator and same-sign unitary conditions, and let \(S\subseteq V\) be a finite-dimensional nonzero stable subspace. Then \(S\) contains a nonzero highest-weight vector \(x\) for some weight \(\mu\).

<!-- lean: Formalism.REAL.kIrr -->
**Theorem 18 (Irreducibility of a highest-weight cyclic module).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, and let \(F_{ab}\) satisfy the same-sign commutator and same-sign unitary conditions. If \(x\) is a highest-weight vector and \(\mathcal K_\varepsilon(F,x)\) is finite-dimensional, then every stable subspace \(S\subseteq\mathcal K_\varepsilon(F,x)\) is either \(0\) or all of \(\mathcal K_\varepsilon(F,x)\).

<!-- lean: Formalism.REAL.kDecomp -->
**Theorem 19 (Orthogonal highest-weight decomposition).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(F_{ab}\) satisfy the same-sign commutator and same-sign unitary conditions, and let \(S\subseteq V\) be a finite-dimensional stable subspace. Then there exist an integer \(m\ge0\), vectors \(x_1,\dots,x_m\in S\setminus\{0\}\), and weights \(\mu_1,\dots,\mu_m\) such that each \(x_i\) is a highest-weight vector of weight \(\mu_i\), the subspaces \(\mathcal K_\varepsilon(F,x_i)\) are pairwise orthogonal, and
\[
S=\sum_{i=1}^m \mathcal K_\varepsilon(F,x_i).
\]

<!-- lean: Formalism.REAL.kIsoSplit -->
**Theorem 20 (Isotypic splitting by a set of weights).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(F_{ab}\) satisfy the same-sign commutator and same-sign unitary conditions, let \(S\subseteq V\) be finite-dimensional and stable, and let \(T\) be a set of weights. Then
\[
\operatorname{Iso}_F(T,S)\perp \operatorname{Iso}_F(T^c,S)
\]
and
\[
\operatorname{Iso}_F(T,S)+\operatorname{Iso}_F(T^c,S)=S,
\]
where \(T^c\) is the complement of \(T\) in the set of all weights.

<!-- lean: Formalism.REAL.kWtBound -->
**Theorem 21 (Weight norm bound).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, and let \(F_{ab}\) satisfy the same-sign commutator and same-sign unitary conditions. If \(x\) is a highest-weight vector of weight \(\mu\), \(y\in\mathcal K_\varepsilon(F,x)\) is nonzero, and \(y\) has weight \(\nu\), then
\[
\lVert\nu\rVert^2\le c_\varepsilon(\mu),
\]
where \(\lVert\nu\rVert^2=\sum_a\nu(a)^2\).

<!-- lean: Formalism.REAL.kCasBound -->
**Theorem 22 (Casimir upper bound on a finite-dimensional stable module).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(F_{ab}\) satisfy the same-sign commutator and same-sign unitary conditions, let \(S\subseteq V\) be finite-dimensional and stable, and let \(R\ge0\). Suppose that every weight \(\mu\) of a nonzero vector in \(S\) satisfies \(|\mu(a)|\le R\) for all \(a\). Then for every \(y\in S\),
\[
\operatorname{Re}\langle y,\operatorname{Cas}_\varepsilon(F)y\rangle\le n(R+n)^2\lVert y\rVert^2.
\]

<!-- lean: Formalism.REAL.casOnCyc -->
**Theorem 23 (Casimir is scalar on a cyclic subspace).** Let \(n\), let \(V\) be a complex vector space, and let \(E_{ab}\) satisfy the full commutator relations. Let \(c\in\mathbb C\) and \(u\in V\) satisfy \(\operatorname{Cas}(E)u=cu\). Then for every \(x\) in the cyclic subspace generated by \(u\) under all \(E_{ab}\),
\[
\operatorname{Cas}(E)x=cx.
\]

<!-- lean: Formalism.REAL.pfilFacts -->
**Theorem 24 (Properties of the cyclic filtration).** Let \(n,\varepsilon\), let \(V\) be a complex vector space, let \(E_{ab}\) satisfy the full commutator relations, and let \(u\in V\). For \(j\ge0\), let \(\mathcal P_j(u)\) be the span of all \(E_w y\) with \(w\) a word of length at most \(j\), every pair in \(w\) having opposite signs, and \(y\in\mathcal K_\varepsilon(E,u)\). Then:
1. \(\mathcal P_0(u)=\mathcal K_\varepsilon(E,u)\);
2. \(\mathcal P_j(u)\subseteq\mathcal P_{j+1}(u)\) for all \(j\);
3. each \(\mathcal P_j(u)\) is stable under all same-sign \(E_{ab}\);
4. for all \(j,a,b\) and \(x\in\mathcal P_j(u)\), one has \(E_{ab}x\in\mathcal P_{j+1}(u)\);
5. \(\mathcal P_j(u)\subseteq\operatorname{cyc}(E,u)\) for all \(j\);
6. every \(x\in\operatorname{cyc}(E,u)\) lies in some \(\mathcal P_j(u)\);
7. if \(\mathcal K_\varepsilon(E,u)\) is finite-dimensional, then each \(\mathcal P_j(u)\) is finite-dimensional.

<!-- lean: Formalism.REAL.arrModule -->
**Theorem 25 (Array representation and intertwining).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(E_{ab}\) be endomorphisms of \(V\), and let \(j\ge0\). Then:
1. if \(E_{ab}\) satisfies the full commutator relations, then the array operators \(E^{(j)}_{cd}\) again satisfy the full commutator relations;
2. if \(E_{ab}\) satisfies the full commutator relations, then for all \(c,d\) and \(\xi\in\mathcal A_j\),
\[
\theta_j(E^{(j)}_{cd}\xi)=E_{cd}\theta_j(\xi);
\]
3. if \(E_{ab}\) satisfies the full unitary condition, then \(E^{(j)}_{cd}\) satisfies the same-sign unitary condition.

<!-- lean: Formalism.REAL.thetaFil -->
**Theorem 26 (Filtration of the symmetrized array map).** Let \(n,\varepsilon\), let \(V\) be a complex vector space, let \(E_{ab}\) satisfy the full commutator relations, and let \(u\in V\). Then for every \(j\ge0\):
1. \(\theta_j(\mathcal V_j(u))\subseteq\mathcal P_j(u)\);
2. \(\mathcal P_{j+1}(u)\subseteq \theta_{j+1}(\mathcal V_{j+1}(u))+\mathcal P_j(u)\);
3. for every \(\xi\in\mathcal V_{j+1}(u)\) and every permutation \(\sigma\) of the \(j+1\) slots,
\[
\theta_{j+1}(\sigma\xi)-\theta_{j+1}(\xi)\in\mathcal P_j(u).
\]

<!-- lean: Formalism.REAL.hVCoeff -->
**Theorem 27 (Highest weights in the one-array representation).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(E_{ab}\) satisfy the full commutator relations and the unitary condition, and let \(u\in V\) be a highest-weight vector of weight \(\Lambda\). Let \(\xi\in\mathcal V_1(u)\) be a nonzero highest-weight vector of weight \(\mu\) for the array representation \(E^{(1)}\). Then there exist \(a,b\) with \(\varepsilon(a)\ne\varepsilon(b)\) such that
\[
\mu=\Lambda+r_{ab}.
\]

<!-- lean: Formalism.REAL.typesSplit -->
**Theorem 28 (Splitting into positive and negative root types).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(E_{ab}\) satisfy the full commutator relations and the unitary condition, let \(u\in V\) be a highest-weight vector of weight \(\Lambda\), and suppose \(\mathcal K_\varepsilon(E,u)\) is finite-dimensional. Then
\[
V_+(\Lambda,u)\perp V_-(\Lambda,u)
\]
and
\[
V_+(\Lambda,u) + V_-(\Lambda,u) = \mathcal V_1(u),
\]
where \(V_+(\Lambda,u)\) is the isotypic part for weights \(\Lambda+r_{ab}\) with \(a<b\) and \(\varepsilon(a)\ne\varepsilon(b)\), and \(V_-(\Lambda,u)\) is the isotypic part for weights \(\Lambda+r_{ab}\) with \(b<a\) and \(\varepsilon(a)\ne\varepsilon(b)\).

<!-- lean: Formalism.REAL.casArr -->
**Theorem 29 (Casimir decomposition on arrays and positivity of the position part).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(E_{ab}\) be endomorphisms of \(V\), let \(\Lambda\) be a weight, let \(u\in V\), and let \(j\ge0\).
1. If \(E_{ab}\) satisfies the full commutator relations and \(u\) is a highest-weight vector of weight \(\Lambda\), then for every \(\xi\in\mathcal V_j(u)\),
\[
\operatorname{Cas}_\varepsilon(E^{(j)})\xi
=\operatorname{Cas}_\varepsilon(\Pi_j)\xi+c_\varepsilon(\Lambda)\xi+2\sum_{i=1}^{j}\Omega_i^{(j)}\xi.
\]
2. For every \(\xi\in\mathcal A_j\),
\[
\operatorname{Re}\langle \xi,\operatorname{Cas}_\varepsilon(\Pi_j)\xi\rangle\ge0.
\]

<!-- lean: Formalism.REAL.omSymSlice -->
**Theorem 30 (Symmetry and slicing of the mixed Casimir).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(E_{ab}\) be endomorphisms of \(V\), and let \(j\ge0\). For every \(\xi\in\mathcal A_{j+1}\):
1. if \(\xi\) is invariant under all permutations of the \(j+1\) slots, then for every \(i=1,\dots,j+1\),
\[
\langle \xi,\Omega_i^{(j+1)}\xi\rangle=\langle \xi,\Omega_1^{(j+1)}\xi\rangle;
\]
2. moreover,
\[
\langle \xi,\Omega_1^{(j+1)}\xi\rangle
=\sum_{\alpha':\{1,\dots,j\}\to\{1,\dots,n\}^2}
\langle \operatorname{slice}_{\alpha'}\xi,\Omega_1^{(1)}\operatorname{slice}_{\alpha'}\xi\rangle.
\]

<!-- lean: Formalism.REAL.nStable -->
**Theorem 31 (Stability of the positive array subspace).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(E_{ab}\) be endomorphisms of \(V\), let \(\Lambda\) be a weight, let \(u\in V\), and let \(j\ge0\). The subspace \(N_j(\Lambda,u)\subseteq\mathcal A_{j+1}\) is stable under the same-sign array operators \(E^{(j+1)}_{cd}\).

<!-- lean: Formalism.REAL.omPlus -->
**Theorem 32 (Positivity on the positive root isotypic part).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(E_{ab}\) satisfy the full commutator relations and the unitary condition, let \(u\in V\) be a highest-weight vector of weight \(\Lambda=\Lambda_\varepsilon(\lambda)\) for some weight \(\lambda\), suppose \(\mathcal K_\varepsilon(E,u)\) is finite-dimensional, and let \(s\in\mathbb R\). Assume
\[
s\le \lambda(a)-\lambda(b)
\]
for all \(a<b\) with \(\varepsilon(a)\ne\varepsilon(b)\). Then for every \(\xi\in V_+(\Lambda,u)\),
\[
(s-2n)\lVert\xi\rVert^2\le \operatorname{Re}\langle \xi,\Omega_1^{(1)}\xi\rangle.
\]

<!-- lean: Formalism.REAL.nPos -->
**Theorem 33 (Positive lower bound on the filtration).** Let \(n,\varepsilon\), let \(V\) be a complex inner product space, let \(E_{ab}\) satisfy the full commutator relations and the unitary condition, let \(u\in V\) be a highest-weight vector of weight \(\Lambda=\Lambda_\varepsilon(\lambda)\) for some weight \(\lambda\), suppose \(\mathcal K_\varepsilon(E,u)\) is finite-dimensional, and let \(s\in\mathbb R\). Assume
\[
s\le \lambda(a)-\lambda(b)
\]
for all \(a<b\) with \(\varepsilon(a)\ne\varepsilon(b)\). Then for every \(j\ge0\) and every \(\xi\in N_j(\Lambda,u)\),
\[
\bigl(c_\varepsilon(\Lambda)+2(j+1)(s-2n)\bigr)\lVert\xi\rVert^2
\le \operatorname{Re}\langle \xi,\operatorname{Cas}_\varepsilon(E^{(j+1)})\xi\rangle.
\]
