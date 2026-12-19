---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/OnLocal.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We establish two results. First, we prove a conditional local estimate for local indices of lattices in a finite-dimensional representation of a finite group: assuming seven auxiliary index and lattice properties, a precise real bound is obtained for the index of two lattices in \(K^d\) in terms of the dimension \(d\), a height-one prime \(w\), the subgroup index, the subgroup cardinality, and a slack \(\varepsilon\). Second, we prove that a product of Mackey functions on a finite family of groups is again a Mackey function on the product group with respect to the product subgroup.

## Notation and basic constructions

An admissible triple \((K,Z,w)\) consists of a number field \(K\) equipped with a star-ring structure, a \(K\)-vector space \(Z\) with a compatible \(\mathcal O_K\)-module structure, and a height-one prime \(w\) of \(\mathcal O_K\), corresponding to a nonzero prime ideal \(\mathfrak p_w\). Finite-dimensionality of \(Z\) is imposed explicitly in the statements that require it.

For \(b\in K\), let
\[
v_w(b)\in \mathbb Z
\]
be the \(w\)-adic order of the principal fractional ideal \(b\mathcal O_K\) (the exponent of \(\mathfrak p_w\) in its prime-ideal factorization, with \(v_w(0)=0\)).

For \(\mathcal O_K\)-submodules \(A,C\le Z\), let \(A_{\mathfrak p_w}\) denote the localization of \(A\) at \(\mathfrak p_w\), namely the set of \(x\in Z\) for which \(s x\in A\) for some \(s\notin\mathfrak p_w\). For an extended natural number \(m\in\mathbb N\cup\{\infty\}\), write \(m_{\mathrm{fin}}\in\mathbb N\) for its finite part, defined by \(n_{\mathrm{fin}}=n\) for \(n\in\mathbb N\) and \(\infty_{\mathrm{fin}}=0\). Define the local length
\[
\ell_w(A,C)=\left(\operatorname{length}_{\mathcal O_K}\!\left(A_{\mathfrak p_w}/(A_{\mathfrak p_w}\cap C_{\mathfrak p_w})\right)\right)_{\mathrm{fin}}\in\mathbb N,
\]
and the local index
\[
\operatorname{lix}_w(A,B)=\ell_w(A,A\cap B)-\ell_w(B,A\cap B)\in \mathbb Z.
\]
For the standard space \(K^d\), the same construction is denoted \(\operatorname{idx}_w(A,B)\) for \(\mathcal O_K\)-submodules \(A,B\le K^d\).

An \(\mathcal O_K\)-submodule \(A\le Z\) is a *lattice in a \(K\)-subspace \(V\le Z\)* if \(A\) is finitely generated over \(\mathcal O_K\) and the \(K\)-linear span of \(A\) is \(V\). In particular, a lattice in \(Z\) means a lattice in the whole space \(Z\).

For a \(K\)-subspace \(V\le Z\) and an \(\mathcal O_K\)-submodule \(A\le Z\), write
\[
\operatorname{cut}_V(A)=A\cap V,
\]
viewed as an \(\mathcal O_K\)-submodule of \(V\). For \(b\in K\), write
\[
bA=\{b x:x\in A\}.
\]
For a representation \(\rho:P\to \operatorname{GL}_K(Z)\), a subgroup \(U\le P\), and a function \(\psi:P\to \mathcal O_K\), define the common eigenspace
\[
\operatorname{eig}(\rho,U,\psi)=\bigcap_{u\in U}\ker\bigl(\rho(u)-\psi(u)I\bigr)\le Z.
\]
Here \(\psi(u)\in \mathcal O_K\subseteq K\), so each \(\rho(u)-\psi(u)I\) is a \(K\)-linear endomorphism of \(Z\).

A function \(\psi:P\to \mathcal O_K\) (or, more generally, \(\psi:P\to S\) into a commutative monoid \(S\)) is *Mackey for \(U\le P\)* if
1. \(\psi(1)=1\);
2. \(\psi(uv)=\psi(u)\psi(v)\) for all \(u,v\in U\);
3. for every \(h\notin U\), there exists \(u\in U\) such that \(h^{-1}uh\in U\) and
\[
\psi(h^{-1}uh)\ne \psi(u).
\]

For a finite group \(P\) and subgroup \(U\le P\), write
\[
[P:U]
\]
for the subgroup index and \(|U|\) for the cardinality of \(U\). Both are positive integers. In expressions \(v_w(|U|)\), the integer \(|U|\) is regarded as an element of \(K\).

## Auxiliary statements

The conditional local estimate uses the following seven assumptions.

- **(A1) Monotonicity of the local index.** For every admissible triple \((K,Z,w)\) with \(Z\) finite-dimensional, every \(K\)-subspace \(W\le Z\), and all \(\mathcal O_K\)-submodules \(A,B,B'\le Z\) that are lattices in \(W\), if \(B\le B'\), then
\[
\operatorname{lix}_w(A,B')\le \operatorname{lix}_w(A,B).
\]

- **(A2) Cut inequality.** For every admissible triple \((K,Z,w)\) with \(Z\) finite-dimensional, every pair of \(K\)-subspaces \(W'\le W\le Z\), and all \(\mathcal O_K\)-submodules \(A,B\le Z\) that are lattices in \(W\) with \(B\le A\), the submodule \(\operatorname{cut}_{W'}(A)\) is a lattice in \(W'\), and
\[
0\le \operatorname{lix}_w\bigl(\operatorname{cut}_{W'}A,\operatorname{cut}_{W'}B\bigr)
\le \operatorname{lix}_w(A,B).
\]

- **(A3) Transport of local indices.** For every admissible triple \((K,Z,w)\), every \(d\in\mathbb N\), every injective \(K\)-linear map \(\phi:K^d\to Z\), and all \(\mathcal O_K\)-submodules \(A,B\le K^d\),
\[
\operatorname{lix}_w(\phi(A),\phi(B))
=
\operatorname{idx}_w(A,B),
\]
where \(\phi\) is viewed as an \(\mathcal O_K\)-linear map by restriction of scalars.

- **(A4) Intersection with a nonzero scalar multiple.** For every admissible triple \((K,Z,w)\) with \(Z\) finite-dimensional, all \(\mathcal O_K\)-submodules \(A,B\le Z\) that are lattices in \(Z\), and every \(a\in K^\times\), the intersection
\[
A\cap a B
\]
is a lattice in \(Z\).

- **(A5) Three equivalent forms.** For every admissible triple \((K,Z,w)\) with \(Z\) finite-dimensional, all \(\mathcal O_K\)-submodules \(A,B\le Z\) that are lattices in \(Z\) with \(B\le A\), and every \(a\in K^\times\), \(E\in\mathbb N\), and \(r\in\mathbb R\) satisfying \(v_w(a)=E\), the following are equivalent:
\[
\forall Y\le Z \text{ a }K\text{-subspace},\qquad
\operatorname{lix}_w(\operatorname{cut}_Y A,\operatorname{cut}_Y B)
\le E\dim_K Y+r,
\]
and
\[
\operatorname{lix}_w(A,A\cap a^{-1}B)\le r.
\]

- **(A6) Eigenspace estimate.** For every admissible triple \((K,Z,w)\) with \(Z\) finite-dimensional, every pair of \(K\)-subspaces \(Z_\psi,V_0\le Z\), and all \(\mathcal O_K\)-submodules \(M,\Theta,\Theta_K,\Theta_0\le Z\), assume:
  - \(M,\Theta,\Theta_K\) are lattices in \(Z\);
  - \(\Theta\le M\);
  - \(\Theta_0\) is finitely generated and \(\Theta_0\le Z_\psi\).

  Then for every \(\sigma\in K^\times\) with \(\Theta\le \sigma\Theta_K\), for every nonzero \(u\in\mathbb N\) with
\[
u\operatorname{cut}_{Z_\psi}(\Theta_K)\le \Theta_0,
\]
for every \(a\in K^\times\), \(E\in\mathbb N\), and \(r\in\mathbb R\) with \(v_w(a)=E\) and
\[
\operatorname{lix}_w(M,M\cap a^{-1}\Theta)\le r,
\]
and for every \(\delta\in\mathbb N\) with \(\delta>0\) satisfying
\[
\delta\operatorname{lix}_w\!\left(
\operatorname{cut}_{Z_\psi}M,
\operatorname{cut}_{Z_\psi}(M\cap a^{-1}\Theta)
\right)
\le
\operatorname{lix}_w(M,M\cap a^{-1}\Theta)
+\dim_K Z\cdot v_w(u),
\]
one has that \(\operatorname{cut}_{V_0}(\Theta_0)\) is a lattice in \(Z_\psi\cap V_0\), and
\[
\begin{aligned}
&\operatorname{lix}_w\bigl(
\operatorname{cut}_{Z_\psi\cap V_0}M,
\operatorname{cut}_{V_0}\Theta_0
\bigr)\\
&\qquad\le
\bigl(E-v_w(\sigma)+v_w(u)\bigr)
\dim_K(Z_\psi\cap V_0)
+
\frac{r+\dim_K Z\cdot v_w(u)}{\delta}.
\end{aligned}
\]

- **(A7) Group-stability estimate.** For every admissible triple \((K,Z,w)\) with \(Z\) finite-dimensional, every finite group \(P\), representation \(\rho:P\to\operatorname{GL}_K(Z)\), subgroup \(U\le P\), and function \(\psi:P\to\mathcal O_K\) that is Mackey for \(U\), and all \(\mathcal O_K\)-submodules \(B,B'\le Z\) that are lattices in \(Z\) with \(B'\le B\), if both are stable under \(\rho(P)\), i.e.
\[
\rho(g)B\le B,\qquad
\rho(g)B'\le B'
\]
for all \(g\in P\), then
\[
[P:U]\operatorname{lix}_w\!\left(
\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)}B,
\operatorname{cut}_{\operatorname{eig}(\rho,U,\psi)}B'
\right)
\le
\operatorname{lix}_w(B,B')
+\dim_K Z\cdot v_w(|U|).
\]

## The local estimate

The local index estimate asserts the following. For every admissible triple \((K,Z,w)\) with \(Z\) finite-dimensional, every finite group \(P\), representation \(\rho:P\to\operatorname{GL}_K(Z)\), subgroup \(U\le P\), and function \(\psi:P\to\mathcal O_K\) that is Mackey for \(U\), let \(e:Z\to Z\) be a \(K\)-linear idempotent (\(e^2=e\)) with range \(V_0\), and put
\[
Z_\psi=\operatorname{eig}(\rho,U,\psi),\qquad
W_{\mathrm{loc}}=Z_\psi\cap V_0.
\]
Let \(M,\Theta,\Theta_K,\Theta_0,X_3,X_4\le Z\) be \(\mathcal O_K\)-submodules. Assume:
1. \(M,\Theta,\Theta_K\) are lattices in \(Z\);
2. \(\Theta\le M\);
3. \(\Theta_0\) is finitely generated and \(\Theta_0\le Z_\psi\);
4. \(M\) and \(\Theta\) are stable under \(\rho(P)\);
5. with \(c=|U|\),
\[
c\operatorname{cut}_{Z_\psi}(\Theta_K)\le \Theta_0;
\]
6. \(e(\Theta_0)\) is a lattice in \(W_{\mathrm{loc}}\);
7. \(X_3\) and \(X_4\) are lattices in \(W_{\mathrm{loc}}\), and \(X_3\le X_4\).

Then for every \(\sigma\in K^\times\) with \(\Theta\le \sigma\Theta_K\), for every \(a\in K^\times\), \(E\in\mathbb N\), and \(r\in\mathbb R\) with \(v_w(a)=E\) and
\[
\forall Y\le Z \text{ a }K\text{-subspace},\qquad
\operatorname{lix}_w(\operatorname{cut}_Y M,\operatorname{cut}_Y\Theta)
\le E\dim_K Y+r,
\]
for every \(\varepsilon\in\mathbb R\) satisfying
\[
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,X_3)
\le
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,e(\Theta_0))
+\varepsilon,
\]
for every \(d\in\mathbb N\) and every injective \(K\)-linear map \(\phi:K^d\to Z\) with range \(W_{\mathrm{loc}}\), and for all \(\mathcal O_K\)-submodules \(M_j,T_j\le K^d\) satisfying
\[
\phi(M_j)=\operatorname{cut}_{W_{\mathrm{loc}}} M,\qquad
\phi(T_j)=X_4,
\]
one has
\[
\begin{aligned}
\operatorname{idx}_w(M_j,T_j)
&\le
\bigl(E-v_w(\sigma)+v_w(c)\bigr)d
+
\frac{r+\dim_K Z\cdot v_w(c)}{[P:U]}
+\varepsilon.
\end{aligned}
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.onLocal_of -->
**Theorem 1 (Conditional local estimate).** Assume the seven auxiliary properties (A1)–(A7) above. Then the local index estimate holds.

**Proof.** Take all data and hypotheses appearing in the local estimate. Put
\[
Z_\psi=\operatorname{eig}(\rho,U,\psi),\qquad
W_{\mathrm{loc}}=Z_\psi\cap V_0,\qquad
N=M\cap a^{-1}\Theta,\qquad
c=|U|,\qquad
i=[P:U].
\]
Fix \(\sigma\in K^\times\) with \(\Theta\le \sigma\Theta_K\), and fix \(a\in K^\times\), \(E\in\mathbb N\), and \(r\in\mathbb R\) with \(v_w(a)=E\) and the displayed bound over all \(K\)-subspaces \(Y\). The argument is uniform in these choices.

By the three-forms property (A5), applied with \(A=M\) and \(B=\Theta\), the assumed bound over all \(K\)-subspaces \(Y\) gives
\[
\operatorname{lix}_w(M,N)\le r.
\]
Here \(a\ne0\) is used to form \(a^{-1}\), and \(\Theta\le M\) is used in (A5).

By the intersection property (A4), applied to \(M\), \(\Theta\), and \(a^{-1}\), the submodule \(N\) is a lattice in \(Z\). For \(g\in P\) and \(x\in N\), write \(x=a^{-1}t\) with \(t\in\Theta\). Since \(\rho(g)\) is \(K\)-linear, \(\rho(g)x=a^{-1}\rho(g)t\). The stability of \(\Theta\) gives \(\rho(g)t\in\Theta\), so \(\rho(g)x\in a^{-1}\Theta\), and the stability of \(M\) gives \(\rho(g)x\in M\). Hence \(\rho(g)x\in N\). Thus \(\rho(g)N\le N\) for all \(g\), so \(N\) is stable under \(\rho(P)\).

Apply the group-stability estimate (A7) to the lattices \(M\) and \(N\) in \(Z\) with the representation \(\rho\) of \(P\) and the Mackey pair \((U,\psi)\). We have \(N\le M\); moreover \(M\) is a lattice in \(Z\) by hypothesis and \(N\) is a lattice in \(Z\) by (A4). Both are stable under \(\rho(P)\). Therefore
\[
i\operatorname{lix}_w\!\left(
\operatorname{cut}_{Z_\psi}M,
\operatorname{cut}_{Z_\psi}N
\right)
\le
\operatorname{lix}_w(M,N)
+\dim_K Z\cdot v_w(c).
\]
Because \(N=M\cap a^{-1}\Theta\), this is the \(\delta\)-hypothesis of the eigenspace estimate (A6) with \(\delta=i\) and \(u=c\). Applying (A6) with these parameters—noting that \(c>0\) because \(P\) is finite and \(U\) is a subgroup, and \(i>0\)—yields, first, that
\[
T_l:=\operatorname{cut}_{V_0}(\Theta_0)
\]
is a lattice in \(W_{\mathrm{loc}}\), and second,
\[
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,T_l)
\le
\bigl(E-v_w(\sigma)+v_w(c)\bigr)\dim_K W_{\mathrm{loc}}
+
\frac{r+\dim_K Z\cdot v_w(c)}{i}.
\]
By the cut inequality (A2), applied with ambient subspace \(Z\), smaller subspace \(W_{\mathrm{loc}}\), and both lattices equal to \(M\), the submodule \(\operatorname{cut}_{W_{\mathrm{loc}}} M\) is a lattice in \(W_{\mathrm{loc}}\).

We next compare \(T_l\) with \(e(\Theta_0)\). If \(x\in T_l=\Theta_0\cap V_0\), then \(x\in V_0=\operatorname{range}(e)\), so \(x=e(y)\) for some \(y\in Z\). The idempotence \(e^2=e\) gives
\[
e(x)=e(e(y))=e(y)=x.
\]
Since \(x\in\Theta_0\), this shows \(x=e(x)\in e(\Theta_0)\). Hence
\[
T_l\le e(\Theta_0).
\]
Now apply monotonicity (A1) in the ambient \(K\)-subspace \(W_{\mathrm{loc}}\) to the lattices \(\operatorname{cut}_{W_{\mathrm{loc}}} M\), \(T_l\), and \(e(\Theta_0)\). Since \(T_l\le e(\Theta_0)\),
\[
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,e(\Theta_0))
\le
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,T_l).
\]
Apply (A1) again in \(W_{\mathrm{loc}}\) to \(\operatorname{cut}_{W_{\mathrm{loc}}} M\), \(X_3\), and \(X_4\). Since \(X_3\le X_4\),
\[
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,X_4)
\le
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,X_3).
\]
By the transport property (A3), applied to \(\phi\), \(M_j\), and \(T_j\),
\[
\operatorname{lix}_w(\phi(M_j),\phi(T_j))
=
\operatorname{idx}_w(M_j,T_j).
\]
Using \(\phi(M_j)=\operatorname{cut}_{W_{\mathrm{loc}}} M\) and \(\phi(T_j)=X_4\), this becomes
\[
\operatorname{idx}_w(M_j,T_j)
=
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,X_4).
\]
Since \(\phi:K^d\to Z\) is injective with range \(W_{\mathrm{loc}}\), we have \(\dim_K W_{\mathrm{loc}}=d\). Replacing \(\dim_K W_{\mathrm{loc}}\) by \(d\) in the eigenspace bound and using the slack hypothesis
\[
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,X_3)
\le
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,e(\Theta_0))
+\varepsilon,
\]
we obtain
\[
\begin{aligned}
\operatorname{idx}_w(M_j,T_j)
&=
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,X_4)\\
&\le
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,X_3)\\
&\le
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,e(\Theta_0))+\varepsilon\\
&\le
\operatorname{lix}_w(\operatorname{cut}_{W_{\mathrm{loc}}} M,T_l)+\varepsilon\\
&\le
\bigl(E-v_w(\sigma)+v_w(c)\bigr)d
+
\frac{r+\dim_K Z\cdot v_w(c)}{i}
+\varepsilon.
\end{aligned}
\]
This is precisely the conclusion required by the local estimate. \(\square\)

## Product of Mackey functions

<!-- lean: Formalism.EigenvalueLevelCeiling.mackey_product -->
**Theorem 2 (Product of Mackey functions).** Let \(\iota\) be a finite index set, let \(S\) be a commutative monoid, let \((Q_v)_{v\in\iota}\) be a family of groups, let \(U_v\le Q_v\) be subgroups, and let \(\psi_v:Q_v\to S\) be functions such that each \(\psi_v\) is Mackey for \(U_v\). Let
\[
G=\prod_{v\in\iota}Q_v,\qquad
H=\prod_{v\in\iota}U_v,
\]
and define
\[
\Psi:G\to S,\qquad
\Psi(h)=\prod_{v\in\iota}\psi_v(h_v).
\]
Then \(\Psi\) is Mackey for \(H\).

**Proof.** We verify the three defining properties of a Mackey function for \(H\le G\) and \(\Psi\).

First,
\[
\Psi(1)=\prod_{v\in\iota}\psi_v(1_v)=\prod_{v\in\iota}1=1,
\]
because each \(\psi_v(1_v)=1\).

Second, let \(u,u'\in H\). Then \(u_v,u_v'\in U_v\) for every \(v\), and multiplicativity on \(U_v\) gives
\[
\Psi(uu')
=
\prod_{v\in\iota}\psi_v(u_vu_v')
=
\prod_{v\in\iota}\psi_v(u_v)\psi_v(u_v').
\]
Since \(S\) is commutative, the product of the pointwise products equals
\[
\left(\prod_{v\in\iota}\psi_v(u_v)\right)
\left(\prod_{v\in\iota}\psi_v(u_v')\right)
=
\Psi(u)\Psi(u').
\]
Thus \(\Psi\) is multiplicative on \(H\).

Third, let \(h\in G\) with \(h\notin H\). Then there is some \(v_0\in\iota\) such that \(h_{v_0}\notin U_{v_0}\). Since \(\psi_{v_0}\) is Mackey for \(U_{v_0}\), there exists \(u_0\in U_{v_0}\) such that
\[
h_{v_0}^{-1}u_0h_{v_0}\in U_{v_0}
\]
and
\[
\psi_{v_0}(h_{v_0}^{-1}u_0h_{v_0})\ne \psi_{v_0}(u_0).
\]
Let \(u\in G\) be the element whose \(v_0\)-component is \(u_0\) and whose other components are the identity. Then \(u\in H\). The element \(h^{-1}uh\) has \(v_0\)-component \(h_{v_0}^{-1}u_0h_{v_0}\) and identity in every other component, so \(h^{-1}uh\in H\). For \(v\ne v_0\), the \(v\)-component of \(u\) is \(1\) and the \(v\)-component of \(h^{-1}uh\) is also \(1\), hence \(\psi_v(1)=1\) in both products. Therefore
\[
\Psi(h^{-1}uh)
=
\psi_{v_0}(h_{v_0}^{-1}u_0h_{v_0}),
\qquad
\Psi(u)=\psi_{v_0}(u_0).
\]
These two values are unequal by the choice of \(u_0\). Hence \(\Psi(h^{-1}uh)\ne \Psi(u)\). This verifies the third Mackey condition, so \(\Psi\) is Mackey for \(H\). \(\square\)
