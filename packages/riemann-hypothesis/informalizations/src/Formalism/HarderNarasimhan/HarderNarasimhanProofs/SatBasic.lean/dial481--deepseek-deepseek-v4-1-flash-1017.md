---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SatBasic.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves three foundational facts for the saturation theory of the Harder–Narasimhan formalism. The main result is the basic saturation property: for a submodule \(L\) that is a lattice with respect to an additive map \(\rho\) into a finite-dimensional real inner product space, all submodules of \(L\) inherit the lattice and discreteness conditions, rank and degree are monotone under inclusion, saturated submodules are maximal among submodules of the same rank, the rank-zero submodule is exactly the zero submodule, the zero submodule has degree zero, both the zero submodule and \(L\) are saturated, and quotients by saturated submodules have the expected rank and degree. The central idea is to translate submodule inclusions into inclusions of additive image subgroups; the lattice hypothesis supplies injectivity of \(\rho\) on \(L\) and discreteness of the image of \(L\), while covolume inequalities and finite-rank lattice arguments supply the rank and degree statements.

Let \(R\) be a ring, \(V\) a left \(R\)-module, and \(E\) a real inner product space. For an additive homomorphism \(\rho:V\to E\) and an \(R\)-submodule \(N\le V\), define
\[
\Gamma_\rho(N)=\{\rho(v):v\in N\}\subseteq E,
\]
viewed as an additive subgroup, equivalently as a \(\mathbb Z\)-submodule, of \(E\). For a \(\mathbb Z\)-submodule \(A\le E\), define its rank \(\operatorname{rk}(A)=\dim_{\mathbb Z}A\), its covolume \(\operatorname{covol}(A)=\sqrt{\det(\langle e_i,e_j\rangle)_{i,j=1}^r}\) where \(e_1,\dots,e_r\) is a \(\mathbb Z\)-basis of \(A\) when \(A\) is discrete (and \(\operatorname{covol}(A)=0\) otherwise), and its degree \(\deg(A)=-\log\operatorname{covol}(A)\). Put
\[
\operatorname{rk}_\rho(N)=\operatorname{rk}(\Gamma_\rho(N)),\qquad
\deg_\rho(N)=\deg(\Gamma_\rho(N))=-\log\operatorname{covol}(\Gamma_\rho(N)).
\]
A submodule \(L\le V\) is a lattice with respect to \(\rho\), written \(\operatorname{Lat}_\rho(L)\), when \(\rho\) is injective on \(L\) and \(\Gamma_\rho(L)\) is discrete. A submodule \(S\le V\) is saturated in \(L\) with respect to \(\rho\), written \(\operatorname{Sat}_\rho(L,S)\), when \(S\le L\), \(\Gamma_\rho(S)\le\Gamma_\rho(L)\), and every element of \(\Gamma_\rho(L)\) lying in the real linear span of \(\Gamma_\rho(S)\) already belongs to \(\Gamma_\rho(S)\).

The basic saturation property is the following assertion. For every ring \(R\), left \(R\)-module \(V\), finite-dimensional real inner product space \(E\), additive map \(\rho:V\to E\), and \(R\)-submodule \(L\) with \(\operatorname{Lat}_\rho(L)\), the following hold:

1. Every \(R\)-submodule \(N\le L\) satisfies \(\operatorname{Lat}_\rho(N)\).
2. If \(A\le B\le L\), then \(\operatorname{rk}_\rho(A)\le\operatorname{rk}_\rho(B)\); if in addition \(\operatorname{rk}_\rho(A)=\operatorname{rk}_\rho(B)\), then \(\deg_\rho(A)\le\deg_\rho(B)\).
3. If \(\operatorname{Sat}_\rho(L,S)\), \(S\le N\le L\), and \(\operatorname{rk}_\rho(N)=\operatorname{rk}_\rho(S)\), then \(N=S\).
4. For every \(N\le L\), one has \(\operatorname{rk}_\rho(N)=0\) if and only if \(N=0\).
5. \(\deg_\rho(0)=0\), where \(0\) denotes the zero submodule of \(V\).
6. \(\operatorname{Sat}_\rho(L,0)\).
7. \(\operatorname{Sat}_\rho(L,L)\).
8. If \(\operatorname{Sat}_\rho(L,S)\), then the orthogonal-projection quotient lattice \(\Gamma_\rho(L)/\Gamma_\rho(S)\)—defined as the image of \(\Gamma_\rho(L)\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R}\Gamma_\rho(S))^\perp\subseteq E\)—has rank \(\operatorname{rk}_\rho(L)-\operatorname{rk}_\rho(S)\), one has \(\operatorname{rk}_\rho(S)\le\operatorname{rk}_\rho(L)\), and this quotient lattice has degree \(\deg_\rho(L)-\deg_\rho(S)\).

<!-- lean: Formalism.HN.satBasic_zl_mono -->
**Theorem 1 (Monotonicity of the image subgroup).** Let \(R\) be a ring, \(V\) a left \(R\)-module, \(E\) a real inner product space, \(\rho:V\to E\) an additive homomorphism, and \(A\le B\) \(R\)-submodules of \(V\). Then
\[
\Gamma_\rho(A)\le\Gamma_\rho(B).
\]

**Proof.** Let \(x\in\Gamma_\rho(A)\). Then \(x=\rho(a)\) for some \(a\in A\). Since \(A\le B\), we have \(a\in B\), hence \(x=\rho(a)\in\Gamma_\rho(B)\). Thus \(\Gamma_\rho(A)\le\Gamma_\rho(B)\). This argument uses only additivity of \(\rho\) and the inclusion \(A\le B\).

<!-- lean: Formalism.HN.satBasic_zl_bot -->
**Theorem 2 (Image of the zero submodule).** Under the same hypotheses,
\[
\Gamma_\rho(0)=\{0\}.
\]

**Proof.** If \(x\in\Gamma_\rho(0)\), then \(x=\rho(y)\) for some \(y=0\), so \(x=\rho(0)=0\). Conversely, \(0=\rho(0)\in\Gamma_\rho(0)\). This uses that \(\rho\) is additive and hence sends zero to zero.

<!-- lean: Formalism.HN.saturation_basic_properties -->
**Theorem 3 (Basic saturation properties).** The basic saturation property holds.

**Proof.** Let \(R\), \(V\), \(E\), \(\rho\), and \(L\) be as in the statement of the basic saturation property, and assume \(\operatorname{Lat}_\rho(L)\). Thus \(\rho\) is injective on \(L\), and \(\Gamma_\rho(L)\) is discrete. The space \(E\) is finite-dimensional by hypothesis.

First observe that for every \(N\le L\), Theorem 1 gives \(\Gamma_\rho(N)\le\Gamma_\rho(L)\). Since a subgroup of a discrete additive group is discrete, \(\Gamma_\rho(N)\) is discrete for every \(N\le L\). We use this repeatedly.

1. For \(N\le L\), injectivity of \(\rho\) on \(L\) restricts to injectivity on \(N\): if \(x,y\in N\) and \(\rho(x)=\rho(y)\), then \(x,y\in L\), so \(x=y\). Together with the discreteness just noted, this gives \(\operatorname{Lat}_\rho(N)\).

2. Let \(A\le B\le L\). By Theorem 1, \(\Gamma_\rho(A)\le\Gamma_\rho(B)\), and rank is monotone under inclusion of additive subgroups, so \(\operatorname{rk}_\rho(A)\le\operatorname{rk}_\rho(B)\). Suppose now that the ranks are equal. Since \(B\le L\), the subgroup \(\Gamma_\rho(B)\) is discrete. The covolume inequality for nested discrete additive subgroups of equal rank says that if \(U\le W\) are additive subgroups with equal rank and \(W\) is discrete, then \(\operatorname{covol}(W)\le\operatorname{covol}(U)\). Applying this with \(U=\Gamma_\rho(A)\) and \(W=\Gamma_\rho(B)\) gives
\[
\operatorname{covol}(\Gamma_\rho(B))\le\operatorname{covol}(\Gamma_\rho(A)).
\]
The discreteness of \(\Gamma_\rho(B)\) gives \(\operatorname{covol}(\Gamma_\rho(B))>0\). Since the logarithm is increasing on positive real numbers, the displayed inequality implies
\[
\log\operatorname{covol}(\Gamma_\rho(B))\le\log\operatorname{covol}(\Gamma_\rho(A)).
\]
Multiplying by \(-1\) yields \(\deg_\rho(A)\le\deg_\rho(B)\).

3. Let \(\operatorname{Sat}_\rho(L,S)\), let \(S\le N\le L\), and assume \(\operatorname{rk}_\rho(N)=\operatorname{rk}_\rho(S)\). We prove \(N\le S\). Take \(y\in N\). Since \(S\le N\), we have \(\Gamma_\rho(S)\le\Gamma_\rho(N)\), and the ranks are equal. The finite-rank equal-rank lemma says that if \(U\le W\) are discrete additive subgroups of equal rank and \(x\in W\), then there is a nonzero integer \(a\) such that \(a x\in U\). Apply this with \(U=\Gamma_\rho(S)\), \(W=\Gamma_\rho(N)\), and \(x=\rho(y)\). We obtain a nonzero integer \(a\) with \(a\rho(y)\in\Gamma_\rho(S)\). Since \(y\in N\le L\), we have \(\rho(y)\in\Gamma_\rho(L)\). In the real vector space \(E\),
\[
\rho(y)=a^{-1}\bigl(a\rho(y)\bigr),
\]
so \(\rho(y)\) lies in the real linear span of \(\Gamma_\rho(S)\). By saturation of \(S\) in \(L\), it follows that \(\rho(y)\in\Gamma_\rho(S)\). Thus \(\rho(y)=\rho(s)\) for some \(s\in S\). Now \(s\in S\le L\) and \(y\in N\le L\), so injectivity of \(\rho\) on \(L\) gives \(s=y\). Hence \(y\in S\). Therefore \(N\le S\), and with \(S\le N\) we get \(N=S\).

4. Let \(N\le L\). If \(N=0\), then Theorem 2 gives \(\Gamma_\rho(N)=\{0\}\), whose rank is zero. Conversely, suppose \(\operatorname{rk}_\rho(N)=0\). If \(\Gamma_\rho(N)\neq\{0\}\), then positivity of rank for nonzero discrete additive subgroups gives \(\operatorname{rk}(\Gamma_\rho(N))>0\), a contradiction. Hence \(\Gamma_\rho(N)=\{0\}\). For \(y\in N\), we have \(\rho(y)\in\Gamma_\rho(N)=\{0\}\), so \(\rho(y)=0=\rho(0)\). Since \(y\in N\le L\) and \(0\in L\), injectivity of \(\rho\) on \(L\) gives \(y=0\). Thus \(N=0\).

5. By Theorem 2, \(\Gamma_\rho(0)=\{0\}\). The covolume of the zero subgroup is \(1\), so
\[
\deg_\rho(0)=-\log\operatorname{covol}(\Gamma_\rho(0))=-\log 1=0.
\]

6. The zero submodule satisfies \(0\le L\), and \(\Gamma_\rho(0)=\{0\}\le\Gamma_\rho(L)\). If \(x\in\Gamma_\rho(L)\) lies in the real span of \(\Gamma_\rho(0)=\{0\}\), then \(x=0\in\Gamma_\rho(0)\). Hence \(\operatorname{Sat}_\rho(L,0)\).

7. The submodule \(L\) satisfies \(L\le L\), and \(\Gamma_\rho(L)\le\Gamma_\rho(L)\). If \(x\in\Gamma_\rho(L)\) lies in the real span of \(\Gamma_\rho(L)\), then certainly \(x\in\Gamma_\rho(L)\). Hence \(\operatorname{Sat}_\rho(L,L)\).

8. Let \(\operatorname{Sat}_\rho(L,S)\). The lattice hypothesis gives discreteness of \(\Gamma_\rho(L)\), while saturation gives \(\Gamma_\rho(S)\le\Gamma_\rho(L)\) together with the real-span condition. The quotient degree lemma for a discrete additive subgroup and a saturated subgroup states that for a discrete additive subgroup \(W\) of \(E\) and a saturated subgroup \(U\le W\), the orthogonal-projection quotient lattice \(W/U\) (the image of \(W\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R}U)^\perp\subseteq E\)) has rank \(\operatorname{rk}(W)-\operatorname{rk}(U)\), one has \(\operatorname{rk}(U)\le\operatorname{rk}(W)\), and \(W/U\) has degree \(\deg(W)-\deg(U)\). Applying this with \(W=\Gamma_\rho(L)\) and \(U=\Gamma_\rho(S)\), and translating rank and degree through the definitions, gives the three assertions in the final clause.
