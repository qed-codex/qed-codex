---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneq.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a general slope inequality for lattices in finite-dimensional real inner product spaces. The main result is the proposition called the slope inequality: it compares the minimal and maximal slopes of two lattices under an \(R\)-linear map whose induced map on ambient inner-product spaces is bounded by a constant \(C>0\). The central idea is to reduce the slope comparison to a rank–degree inequality for bounded additive maps between integer lattices, and then to control saturation and quotient lattices by orthogonal projection estimates. The proof combines four ingredients: a rank–degree inequality for bounded additive maps, an orthogonal projection estimate, a saturation reduction theorem, and three structural properties of slopes and saturated submodules.

## Lattice notation and basic invariants

Let \(X\) be a finite-dimensional real inner product space. A lattice in \(X\) is a discrete \(\mathbb Z\)-submodule \(\Lambda\subset X\). Its rank is
\[
\operatorname{rk}(\Lambda)=\dim_{\mathbb Z}\Lambda,
\]
its covolume is \(\operatorname{covol}(\Lambda)=\sqrt{\det(\langle e_i,e_j\rangle)_{i,j=1}^r}\) for a \(\mathbb Z\)-basis \(e_1,\dots,e_r\) of \(\Lambda\) when \(\Lambda\) is discrete (and \(0\) otherwise), and its degree is
\[
\deg(\Lambda)=-\log \operatorname{covol}(\Lambda),
\]
with slope \(\operatorname{slope}(\Lambda)=\deg(\Lambda)/\operatorname{rk}(\Lambda)\).

For an additive homomorphism \(\rho:V\to X\) and an \(R\)-submodule \(N\le V\), let \(\rho(N)\) be the image lattice, i.e. the \(\mathbb Z\)-submodule \(\{\rho(v):v\in N\}\subset X\). Put
\[
\operatorname{rk}(\rho,N)=\operatorname{rk}(\rho(N)),\qquad
\deg(\rho,N)=\deg(\rho(N)).
\]
If \(\operatorname{rk}(\rho,N)>0\), set
\[
\operatorname{slope}(\rho,N)=\frac{\deg(\rho,N)}{\operatorname{rk}(\rho,N)}.
\]

We say that \(\rho\) is a lattice embedding on \(L\), written \(\operatorname{IsLat}(\rho,L)\), when the restriction \(\rho|_L\) is injective and the image \(\rho(L)\) is discrete in \(X\).

If \(A\le B\) are lattices in \(X\), then \(A\) is saturated in \(B\) when
\[
B\cap \operatorname{span}_{\mathbb R}(A)=A.
\]
For lattices this is equivalent to the condition that \(x\in B\) and \(mx\in A\) for some positive integer \(m\) imply \(x\in A\). The saturation of \(A\) in \(B\) is
\[
\operatorname{sat}_B(A)=B\cap \operatorname{span}_{\mathbb R}(A).
\]
For \(N\le L\), we write \(\operatorname{IsSat}(\rho,L,N)\) when \(N\le L\) and \(\rho(N)\) is saturated in \(\rho(L)\).

For \(\mathbb Z\)-submodules \(A\le B\) in \(X\), define the quotient lattice \(B/A\) as the image of \(B\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R} A)^\perp\subseteq X\), viewed as a \(\mathbb Z\)-submodule of \(X\). When \(B\) is discrete and \(A\) is saturated in \(B\), \(B/A\) is discrete with rank \(\operatorname{rk}(B)-\operatorname{rk}(A)\) and degree
\[
\deg(B/A)=\deg(B)-\deg(A).
\]

For a lattice embedding \(\rho:V\to E\) and \(L\le V\) with \(\operatorname{IsLat}(\rho,L)\) and \(L\ne\bot\), define the extremal slopes
\[
\mu_{\max}(\rho,L)
=
\sup_{\substack{N\le L\\ N\ne\bot}}
\operatorname{slope}(\rho,N),
\]
and
\[
\mu_{\min}(\rho,L)
=
\inf_{\substack{N\le L,\ N\ne L\\
\operatorname{IsSat}(\rho,L,N)}}
\operatorname{slope}\bigl(\rho(L)/\rho(N)\bigr).
\]
Thus \(\mu_{\max}\) is the supremum of slopes of nonzero submodules, while \(\mu_{\min}\) is the infimum of slopes of nonzero quotient lattices.

The \(\mu\)-characteristic property says that for every lattice embedding \(\rho:V\to E\) and every \(L\le V\) with \(\operatorname{IsLat}(\rho,L)\) and \(L\ne\bot\):

1. for every real \(\theta\),
\[
\mu_{\max}(\rho,L)\le \theta
\quad\Longleftrightarrow\quad
\deg(\rho,N)\le \theta\,\operatorname{rk}(\rho,N)
\text{ for all }N\le L;
\]

2. for every real \(\theta\),
\[
\theta\le \mu_{\min}(\rho,L)
\quad\Longleftrightarrow\quad
\theta\bigl(\operatorname{rk}(\rho,L)-\operatorname{rk}(\rho,N)\bigr)
\le \deg(\rho,L)-\deg(\rho,N)
\text{ for all }N\le L;
\]

3. there exists a nonzero saturated submodule \(N\le L\) with
\[
\operatorname{slope}(\rho,N)=\mu_{\max}(\rho,L);
\]

4. \(\mu_{\min}(\rho,L)\le \operatorname{slope}(\rho,L)\le \mu_{\max}(\rho,L)\).

The real saturation property says that for every lattice embedding \(\rho:V\to E\), every \(L\) with \(\operatorname{IsLat}(\rho,L)\), and every \(N\le L\), there exists \(N'\) with
\[
N\le N'\le L
\qquad\text{and}\qquad
\rho(N')=\operatorname{sat}_{\rho(L)}(\rho(N)).
\]

The basic saturation properties say that for every lattice embedding \(\rho:V\to E\) and every \(L\) with \(\operatorname{IsLat}(\rho,L)\):

1. every \(N\le L\) has \(\operatorname{IsLat}(\rho,N)\);

2. if \(A\le B\le L\), then
\[
\operatorname{rk}(\rho,A)\le \operatorname{rk}(\rho,B),
\]
and if moreover \(\operatorname{rk}(\rho,A)=\operatorname{rk}(\rho,B)\), then
\[
\deg(\rho,A)\le \deg(\rho,B);
\]

3. if \(S\) is saturated in \(L\), \(S\le N\le L\), and \(\operatorname{rk}(\rho,N)=\operatorname{rk}(\rho,S)\), then \(N=S\);

4. for \(N\le L\),
\[
\operatorname{rk}(\rho,N)=0
\quad\Longleftrightarrow\quad
N=\bot;
\]

5. \(\deg(\rho,\bot)=0\), and both \(\bot\) and \(L\) are saturated in \(L\);

6. for every saturated \(S\le L\),
\[
\operatorname{rk}\bigl(\rho(L)/\rho(S)\bigr)
=
\operatorname{rk}(\rho,L)-\operatorname{rk}(\rho,S),
\]
\[
\operatorname{rk}(\rho,S)\le \operatorname{rk}(\rho,L),
\]
and
\[
\deg\bigl(\rho(L)/\rho(S)\bigr)
=
\deg(\rho,L)-\deg(\rho,S).
\]

The slope inequality is the following proposition. Let \(R\) be a ring, let \(V,W\) be \(R\)-modules, and let \(E,F\) be finite-dimensional real inner product spaces. Let \(\rho:V\to E\) and \(\rho':W\to F\) be additive homomorphisms, let \(L\le V\) and \(M\le W\) satisfy \(\operatorname{IsLat}(\rho,L)\) and \(\operatorname{IsLat}(\rho',M)\), let \(\varphi:L\to M\) be \(R\)-linear, and let \(C>0\) satisfy
\[
\lVert \rho'(\varphi x)\rVert \le C\,\lVert \rho x\rVert
\qquad\text{for all }x\in L.
\]
Write \(\varphi(L)\) for the image of \(\varphi\), regarded as a submodule of \(W\) via \(M\subseteq W\). If \(\varphi\ne 0\), then
\[
\mu_{\min}(\rho,L)-\log C\le \mu_{\min}(\rho',\varphi(L))
\]
and
\[
\mu_{\min}(\rho,L)\le \mu_{\max}(\rho',M)+\log C.
\]
If \(\varphi\) is injective and \(L\ne\bot\), then
\[
\mu_{\max}(\rho,L)\le \mu_{\max}(\rho',M)+\log C.
\]

We shall use the following elementary auxiliary facts. First, for every real \(t\), \(|t-\operatorname{round}(t)|\le 1/2\), where \(\operatorname{round}(t)\) is an integer nearest to \(t\). Consequently, for a finite family \(v_i\) in a real normed vector space and real numbers \(t_i\),
\[
\left\lVert \sum_i (t_i-\operatorname{round}(t_i))v_i\right\rVert
\le \sum_i \lVert v_i\rVert .
\]
Second, if \(a,b,K\in\mathbb R\) and \(na\le nb+K\) for every positive integer \(n\), then \(a\le b\). Third, let \(A\subset E\) and \(B\subset F\) be discrete \(\mathbb Z\)-submodules, and let \(e:A\to B\) be \(\mathbb Z\)-linear. If \(C\ge 0\) and \(\lVert e(y)\rVert\le C\lVert y\rVert\) for all \(y\in A\), then for every finite family \(b_i\in A\) and real numbers \(c_i\),
\[
\left\lVert \sum_i c_i\, e(b_i)\right\rVert
\le
C\left\lVert \sum_i c_i\, b_i\right\rVert .
\]
Indeed, clearing denominators by replacing \(nc_i\) with the nearest integer and using the rounding estimate bounds the error, and then the second fact lets one divide by \(n\).

<!-- lean: Formalism.HN.range_comp_eq_imageLattice -->
**Lemma 1 (Range of a parametrized submodule).** Let \(R\) be a ring, let \(V\) be an \(R\)-module, let \(E\) be a real inner product space, and let \(G\) be an additive group. Let \(\rho:V\to E\) be an additive homomorphism, let \(N\le V\) be an \(R\)-submodule, and let \(j:G\to V\) be an additive homomorphism whose image is exactly \(N\), in the sense that \(v\in N\) if and only if \(v=j(g)\) for some \(g\in G\). Then the image of the composition \(j\) followed by \(\rho\), viewed as a \(\mathbb Z\)-submodule of \(E\), equals \(\rho(N)\). In symbols,
\[
(\rho\circ j)(G)=\rho(N).
\]

Proof. If \(x=\rho(j(g))\), then \(j(g)\in N\), so \(x\in\rho(N)\). Conversely, if \(x=\rho(v)\) with \(v\in N\), choose \(g\in G\) with \(v=j(g)\); then \(x=\rho(j(g))\). Hence the two sets coincide.

<!-- lean: Formalism.HN.map_range_toIntLinearMap -->
**Lemma 2 (Projection of an image submodule).** Let \(E\) be a finite-dimensional real inner product space, let \(G\) be an additive group, let \(\alpha:G\to E\) be an additive homomorphism, and let \(p:E\to E\) be a continuous real-linear endomorphism. Then the image of the \(\mathbb Z\)-submodule \(\alpha(G)\) under \(p\) equals the \(\mathbb Z\)-submodule \((p\circ\alpha)(G)\). In symbols,
\[
p(\alpha(G))=(p\circ\alpha)(G).
\]

Proof. An element \(x\) lies in \(p(\alpha(G))\) exactly when \(x=p(\alpha(g))\) for some \(g\in G\), which is exactly the condition that \(x\) lies in the image of \(p\circ\alpha\). The map \(p\) is \(\mathbb Z\)-linear on \(\alpha(G)\), so the image is a \(\mathbb Z\)-submodule of \(E\).

<!-- lean: Formalism.HN.eq_zero_of_injOn -->
**Lemma 3 (Trivial kernel from injectivity on a submodule).** Let \(R\) be a ring, let \(V\) be an \(R\)-module, let \(E\) be a real inner product space, let \(\rho:V\to E\) be an additive homomorphism, and let \(L\le V\) be an \(R\)-submodule. Suppose \(\rho\) is injective on \(L\). If \(x\in L\) satisfies \(\rho(x)=0\), then \(x=0\).

Proof. Since \(L\) is a submodule, \(0\in L\), and since \(\rho\) is additive, \(\rho(0)=0=\rho(x)\). Injectivity of \(\rho\) on \(L\) therefore forces \(x=0\).

<!-- lean: Formalism.HN.rank_range_eq_and_degree_le -->
**Theorem 1 (Equal ranks and degree comparison for bounded additive maps).** Let \(E,F\) be finite-dimensional real inner product spaces, let \(G\) be an additive group, and let \(\alpha:G\to E\) and \(\beta:G\to F\) be additive homomorphisms. Assume that their kernels coincide:
\[
\alpha(g)=0 \quad\Longleftrightarrow\quad \beta(g)=0
\qquad\text{for all }g\in G.
\]
Assume also that the \(\mathbb Z\)-submodules \(\alpha(G)\) and \(\beta(G)\) are discrete. Let \(C>0\) and suppose
\[
\lVert \beta(g)\rVert \le C\,\lVert \alpha(g)\rVert
\qquad\text{for all }g\in G.
\]
Then
\[
\operatorname{rk}(\beta(G))=\operatorname{rk}(\alpha(G))
\]
and
\[
\deg(\alpha(G))-\operatorname{rk}(\alpha(G))\log C
\le
\deg(\beta(G)).
\]

Proof. Because the kernels coincide, the assignment
\[
e(\alpha(g))=\beta(g)
\]
is a well-defined \(\mathbb Z\)-linear isomorphism from \(\alpha(G)\) onto \(\beta(G)\). Hence the two lattices have the same rank. Also, for \(y=\alpha(g)\in\alpha(G)\),
\[
\lVert e(y)\rVert=\lVert \beta(g)\rVert
\le C\lVert \alpha(g)\rVert
=C\lVert y\rVert .
\]
Let \(b_1,\dots,b_r\) be a \(\mathbb Z\)-basis of \(\alpha(G)\), where \(r=\operatorname{rk}(\alpha(G))\). Then \(e(b_1),\dots,e(b_r)\) is a \(\mathbb Z\)-basis of \(\beta(G)\). For any real coefficients \(c_i\), the third auxiliary fact gives
\[
\left\lVert \sum_i c_i e(b_i)\right\rVert
\le
C\left\lVert \sum_i c_i b_i\right\rVert .
\]
Consequently the Gram matrix of \(e(b_1),\dots,e(b_r)\) is bounded in the positive semidefinite order by \(C^2\) times the Gram matrix of \(b_1,\dots,b_r\). Taking determinants and using the Gram-determinant formula for covolume,
\[
\operatorname{covol}(\beta(G))^2
\le
C^{2r}\operatorname{covol}(\alpha(G))^2,
\]
so
\[
\operatorname{covol}(\beta(G))
\le
C^r\operatorname{covol}(\alpha(G)).
\]
The discreteness of the two lattices makes their covolumes positive. Since \(C>0\), taking negative logarithms gives
\[
-\log\operatorname{covol}(\beta(G))
\ge
-\log\operatorname{covol}(\alpha(G))-r\log C,
\]
which is precisely
\[
\deg(\alpha(G))-\operatorname{rk}(\alpha(G))\log C
\le
\deg(\beta(G)).
\]
This proves the theorem.

<!-- lean: Formalism.HN.norm_starProjection_le -->
**Theorem 2 (Orthogonal projection estimate).** Let \(E,F\) be finite-dimensional real inner product spaces, let \(G\) be an additive group, and let \(\alpha:G\to E\), \(\beta:G\to F\) be additive homomorphisms. Let \(C\in\mathbb R\) satisfy
\[
\lVert \beta(g)\rVert \le C\,\lVert \alpha(g)\rVert
\qquad\text{for all }g\in G.
\]
Let \(S\subseteq G\) and let \(U'\le F\) be a real subspace such that \(\beta(s)\in U'\) for every \(s\in S\). Then for every \(g\in G\),
\[
\left\lVert P_{U'^\perp}(\beta(g))\right\rVert
\le
C\left\lVert P_{(\operatorname{span}_{\mathbb R}\alpha(S))^\perp}(\alpha(g))\right\rVert,
\]
where \(P\) denotes orthogonal projection.

Proof. If \(C<0\), then for every \(g\),
\[
\lVert \beta(g)\rVert\le C\lVert \alpha(g)\rVert\le 0,
\]
so \(\beta(g)=0\). Then
\[
0=\lVert \beta(g)\rVert\le C\lVert \alpha(g)\rVert
\]
with \(C<0\), which forces \(\alpha(g)=0\). Hence both projections are zero and the inequality holds.

Assume now that \(C\ge 0\). Fix \(g\in G\), and put
\[
V=\operatorname{span}_{\mathbb R}\alpha(S).
\]
Since \(E\) is finite-dimensional, \(E=V\oplus V^\perp\). Thus
\[
\alpha(g)-P_{V^\perp}(\alpha(g))\in V.
\]
Choose \(s_1,\dots,s_n\in S\) and real numbers \(c_1,\dots,c_n\) such that
\[
\alpha(g)=P_{V^\perp}(\alpha(g))+\sum_{i=1}^n c_i\alpha(s_i).
\]
For a positive integer \(k\), set
\[
h_k=k g-\sum_{i=1}^n \operatorname{round}(k c_i)s_i.
\]
Because \(\beta(s_i)\in U'\), the projection onto \(U'^\perp\) kills each \(\beta(s_i)\), so
\[
P_{U'^\perp}(\beta(h_k))
=
k\,P_{U'^\perp}(\beta(g)).
\]
On the other hand,
\[
\alpha(h_k)
=
k\,P_{V^\perp}(\alpha(g))
+
\sum_{i=1}^n \bigl(k c_i-\operatorname{round}(k c_i)\bigr)\alpha(s_i).
\]
By the rounding estimate,
\[
\lVert \alpha(h_k)\rVert
\le
k\left\lVert P_{V^\perp}(\alpha(g))\right\rVert
+
\sum_{i=1}^n \lVert \alpha(s_i)\rVert .
\]
The projection onto \(U'^\perp\) has norm at most \(1\), so
\[
\begin{aligned}
k\left\lVert P_{U'^\perp}(\beta(g))\right\rVert
&=
\left\lVert P_{U'^\perp}(\beta(h_k))\right\rVert \\
&\le \lVert \beta(h_k)\rVert \\
&\le C\lVert \alpha(h_k)\rVert \\
&\le C\left(
k\left\lVert P_{V^\perp}(\alpha(g))\right\rVert
+
\sum_{i=1}^n \lVert \alpha(s_i)\rVert
\right).
\end{aligned}
\]
Since this holds for every positive integer \(k\), the second auxiliary fact gives
\[
\left\lVert P_{U'^\perp}(\beta(g))\right\rVert
\le
C\left\lVert P_{V^\perp}(\alpha(g))\right\rVert,
\]
as required.

Auxiliary fact 4 (bounded map on a submodule). Let \(E,F\) be finite-dimensional real inner product spaces, let \(V,W\) be \(R\)-modules, and let \(\rho:V\to E\), \(\rho':W\to F\) be additive homomorphisms. Let \(L\le V\), \(M\le W\) satisfy \(\operatorname{IsLat}(\rho,L)\) and \(\operatorname{IsLat}(\rho',M)\). Let \(\varphi:L\to M\) be \(R\)-linear and let \(C>0\) satisfy
\[
\lVert \rho'(\varphi x)\rVert\le C\lVert \rho x\rVert
\qquad\text{for all }x\in L.
\]
Let \(N\le L\) and put \(N'=\varphi(N)\le M\). If the restriction \(\varphi|_N\) is injective and both \(\rho(N)\) and \(\rho'(N')\) are lattices, then
\[
\operatorname{rk}(\rho',N')=\operatorname{rk}(\rho,N)
\]
and
\[
\deg(\rho,N)-\operatorname{rk}(\rho,N)\log C
\le
\deg(\rho',N').
\]
Indeed, apply Theorem 1 to the additive maps \(n\mapsto \rho(n)\) and \(n\mapsto \rho'(\varphi(n))\) on \(N\). Their kernels are zero: the first by injectivity of \(\rho\) on \(L\), and the second by injectivity of \(\rho'\) on \(M\) together with injectivity of \(\varphi\) on \(N\). Their ranges are \(\rho(N)\) and \(\rho'(N')\), which are discrete by hypothesis, and the norm bound is inherited from the bound for \(\varphi\).

<!-- lean: Formalism.HN.slopeIneq_of -->
**Theorem 3 (Reduction to slope and saturation properties).** Fix universe levels for the rings \(R\), modules \(V,W\), and finite-dimensional real inner product spaces \(E,F\). Suppose the \(\mu\)-characteristic property and the basic saturation properties hold for all such triples \((R,V,E)\) and \((R,W,F)\), and the real saturation property holds for all such triples \((R,W,F)\). Then the slope inequality holds.

Proof. Fix data \(R,V,W,E,F,\rho,\rho',L,M,\varphi,C\) as in the slope inequality, with \(C>0\) and
\[
\lVert \rho'(\varphi x)\rVert\le C\lVert \rho x\rVert
\qquad\text{for all }x\in L.
\]
Let
\[
I=\varphi(L)\subseteq M\subseteq W
\]
be the image of \(\varphi\), viewed inside \(W\).

First suppose \(\varphi\ne 0\). Then \(I\ne\bot\), and consequently \(L\ne\bot\) and \(M\ne\bot\). We prove
\[
\mu_{\min}(\rho,L)-\log C\le \mu_{\min}(\rho',I).
\]
Let \(N'\le I\). By the real saturation property in \(F\), there exists \(N''\) with
\[
N'\le N''\le I
\qquad\text{and}\qquad
\rho'(N'')=\operatorname{sat}_{\rho'(I)}(\rho'(N')).
\]
Thus \(\rho'(N'')\) is saturated in \(\rho'(I)\). Saturation preserves rank, so
\[
\operatorname{rk}(\rho',N'')=\operatorname{rk}(\rho',N').
\]
Also, by the monotonicity part of the basic saturation properties and equality of ranks,
\[
\deg(\rho',N')\le \deg(\rho',N'').
\]

Define
\[
N=\{x\in L:\varphi(x)\in N''\}.
\]
We claim that \(\rho(N)\) is saturated in \(\rho(L)\). Let
\[
\alpha_0:L\to E,\qquad \alpha_0(x)=\rho(x),
\]
and
\[
\beta_0:L\to F,\qquad \beta_0(x)=\rho'(\varphi x).
\]
Let \(S=\{x\in L:x\in N\}\). Then \(\alpha_0(S)=\rho(N)\) and \(\beta_0(S)\subseteq \operatorname{span}_{\mathbb R}\rho'(N'')\). Apply Theorem 2 with \(U'=\operatorname{span}_{\mathbb R}\rho'(N'')\). For every \(x\in L\),
\[
\left\lVert P_{U'^\perp}(\beta_0(x))\right\rVert
\le
C\left\lVert P_{(\operatorname{span}_{\mathbb R}\rho(N))^\perp}(\alpha_0(x))\right\rVert.
\]
If \(\rho(x)\in\operatorname{span}_{\mathbb R}\rho(N)\), the right-hand side is zero, so
\[
P_{U'^\perp}(\beta_0(x))=0.
\]
Hence \(\rho'(\varphi x)\in U'\). Since \(\rho'(\varphi x)\in\rho'(I)\) and \(\rho'(N'')\) is saturated in \(\rho'(I)\), the intersection property of saturation gives
\[
\rho'(\varphi x)\in\rho'(N''),
\]
so \(\rho'(w)=\rho'(\varphi x)\) for some \(w\in N''\). Because \(w\in N''\le I\le M\), \(\varphi x\in I\le M\), and \(\rho'\) is injective on \(M\), we obtain \(w=\varphi x\), hence \(\varphi x\in N''\). By the definition of \(N\), this means \(x\in N\). Therefore every element of \(\rho(L)\) lying in \(\operatorname{span}_{\mathbb R}\rho(N)\) already lies in \(\rho(N)\). Thus \(\rho(N)\) is saturated in \(\rho(L)\).

Now let \(p_E:E\to E\) be the orthogonal projection onto \((\operatorname{span}_{\mathbb R}\rho(N))^\perp\), and let \(p_F:F\to F\) be the orthogonal projection onto \((\operatorname{span}_{\mathbb R}\rho'(N''))^\perp\). Consider
\[
\alpha_1=p_E\circ\alpha_0:L\to E,
\qquad
\beta_1=p_F\circ\beta_0:L\to F.
\]
The kernels of \(\alpha_1\) and \(\beta_1\) are both equal to \(\{x\in L:x\in N\}\). Indeed, \(p_E\alpha_0(x)=0\) exactly when \(\rho(x)\in\operatorname{span}_{\mathbb R}\rho(N)\), which by the saturation just proved is equivalent to \(x\in N\); similarly, \(p_F\beta_0(x)=0\) exactly when \(\rho'(\varphi x)\in\operatorname{span}_{\mathbb R}\rho'(N'')\), which by the earlier argument is equivalent to \(x\in N\). Moreover, Theorem 2 gives
\[
\lVert \beta_1(x)\rVert\le C\lVert \alpha_1(x)\rVert
\qquad\text{for all }x\in L.
\]
The ranges of \(\alpha_1\) and \(\beta_1\) are the quotient lattices
\[
\rho(L)/\rho(N)
\qquad\text{and}\qquad
\rho'(I)/\rho'(N''),
\]
which are discrete because \(N\) and \(N''\) are saturated. Applying Theorem 1 to \(\alpha_1,\beta_1\) yields
\[
\operatorname{rk}\bigl(\rho(L)/\rho(N)\bigr)
=
\operatorname{rk}\bigl(\rho'(I)/\rho'(N'')\bigr)
\]
and
\[
\deg\bigl(\rho(L)/\rho(N)\bigr)
-
\operatorname{rk}\bigl(\rho(L)/\rho(N)\bigr)\log C
\le
\deg\bigl(\rho'(I)/\rho'(N'')\bigr).
\]
Using the quotient formulas from the basic saturation properties,
\[
\operatorname{rk}\bigl(\rho(L)/\rho(N)\bigr)
=
\operatorname{rk}(\rho,L)-\operatorname{rk}(\rho,N),
\]
\[
\deg\bigl(\rho(L)/\rho(N)\bigr)
=
\deg(\rho,L)-\deg(\rho,N),
\]
and similarly for \(\rho'(I)/\rho'(N'')\). Hence
\[
\bigl(\deg(\rho,L)-\deg(\rho,N)\bigr)
-
\bigl(\operatorname{rk}(\rho,L)-\operatorname{rk}(\rho,N)\bigr)\log C
\le
\deg(\rho',I)-\deg(\rho',N'').
\]
On the other hand, the \(\mu\)-characteristic property for \(L\) gives
\[
\mu_{\min}(\rho,L)
\bigl(\operatorname{rk}(\rho,L)-\operatorname{rk}(\rho,N)\bigr)
\le
\deg(\rho,L)-\deg(\rho,N).
\]
Since
\[
\operatorname{rk}(\rho,L)-\operatorname{rk}(\rho,N)
=
\operatorname{rk}(\rho',I)-\operatorname{rk}(\rho',N'')
\]
and \(\operatorname{rk}(\rho',N'')=\operatorname{rk}(\rho',N')\), these inequalities combine to
\[
\bigl(\mu_{\min}(\rho,L)-\log C\bigr)
\bigl(\operatorname{rk}(\rho',I)-\operatorname{rk}(\rho',N')\bigr)
\le
\deg(\rho',I)-\deg(\rho',N'').
\]
Because \(\deg(\rho',N'')\ge \deg(\rho',N')\), the right-hand side is at most \(\deg(\rho',I)-\deg(\rho',N')\). Thus
\[
\bigl(\mu_{\min}(\rho,L)-\log C\bigr)
\bigl(\operatorname{rk}(\rho',I)-\operatorname{rk}(\rho',N')\bigr)
\le
\deg(\rho',I)-\deg(\rho',N').
\]
Since \(N'\le I\) was arbitrary, the \(\mu\)-characteristic property for \(I\) gives
\[
\mu_{\min}(\rho,L)-\log C\le \mu_{\min}(\rho',I).
\]

Next, from the inequality just proved,
\[
\mu_{\min}(\rho,L)\le \mu_{\min}(\rho',I)+\log C.
\]
By the \(\mu\)-characteristic property for \(I\),
\[
\mu_{\min}(\rho',I)\le \operatorname{slope}(\rho',I)\le \mu_{\max}(\rho',I).
\]
Every \(N\le I\) is also a submodule of \(M\), so the \(\mu\)-characteristic property for \(M\) gives
\[
\mu_{\max}(\rho',I)\le \mu_{\max}(\rho',M).
\]
Therefore
\[
\mu_{\min}(\rho,L)\le \mu_{\max}(\rho',M)+\log C.
\]
This completes the case \(\varphi\ne 0\).

Now suppose \(\varphi\) is injective and \(L\ne\bot\). We prove
\[
\mu_{\max}(\rho,L)\le \mu_{\max}(\rho',M)+\log C.
\]
First \(M\ne\bot\): if \(M=\bot\), then \(\varphi(x)=0\) for every \(x\in L\), and injectivity of \(\varphi\) forces \(L=\bot\), contrary to \(L\ne\bot\). By the \(\mu\)-characteristic property for \(L\), it suffices to show that for every \(N\le L\),
\[
\deg(\rho,N)
\le
\bigl(\mu_{\max}(\rho',M)+\log C\bigr)\operatorname{rk}(\rho,N).
\]
Fix \(N\le L\), and put \(N'=\varphi(N)\le M\). By the basic saturation properties, \(N\) and \(N'\) are lattices. Auxiliary fact 4, applied to the restriction of \(\varphi\) to \(N\), gives
\[
\operatorname{rk}(\rho',N')=\operatorname{rk}(\rho,N)
\]
and
\[
\deg(\rho,N)-\operatorname{rk}(\rho,N)\log C
\le
\deg(\rho',N').
\]
Since \(N'\le M\), the \(\mu\)-characteristic property for \(M\) gives
\[
\deg(\rho',N')\le \mu_{\max}(\rho',M)\operatorname{rk}(\rho',N')
=
\mu_{\max}(\rho',M)\operatorname{rk}(\rho,N).
\]
Combining these inequalities,
\[
\deg(\rho,N)
\le
\bigl(\mu_{\max}(\rho',M)+\log C\bigr)\operatorname{rk}(\rho,N).
\]
As \(N\le L\) was arbitrary, the \(\mu\)-characteristic property for \(L\) yields
\[
\mu_{\max}(\rho,L)\le \mu_{\max}(\rho',M)+\log C.
\]
This proves the slope inequality.

<!-- lean: Formalism.HN.slope_inequality_general -->
**Theorem 4 (General slope inequality).** The slope inequality holds for all rings \(R\), all \(R\)-modules \(V,W\), all finite-dimensional real inner product spaces \(E,F\), all lattice embeddings \(\rho:V\to E\) and \(\rho':W\to F\), all submodules \(L\le V\), \(M\le W\) with \(\operatorname{IsLat}(\rho,L)\) and \(\operatorname{IsLat}(\rho',M)\), all \(R\)-linear maps \(\varphi:L\to M\), and all constants \(C>0\) satisfying
\[
\lVert \rho'(\varphi x)\rVert\le C\lVert \rho x\rVert
\qquad\text{for all }x\in L.
\]
Equivalently, the slope inequality proposition is true.

Proof. Apply Theorem 3. The imported slope characterization supplies the \(\mu\)-characteristic property for lattice embeddings into both ambient spaces. The imported real saturation property supplies the saturation existence statement for lattice embeddings into the second ambient space. The imported basic saturation properties supply the monotonicity, rank-zero, quotient, and saturation rigidity properties for lattice embeddings into both ambient spaces. These are exactly the hypotheses required in Theorem 3, so the slope inequality follows.
