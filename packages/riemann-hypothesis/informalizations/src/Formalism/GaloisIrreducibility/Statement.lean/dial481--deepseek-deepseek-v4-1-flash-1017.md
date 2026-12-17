---
module: "src/Formalism/GaloisIrreducibility/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module only defines predicates and states propositions without proving them; its statements support a Galois-theoretic irreducibility criterion. The central proposition is an irreducibility criterion for a finite-dimensional vector space over an algebraically closed field, equipped with an endomorphism \(\tau\) and a linear automorphism \(F\) satisfying \(F\circ \tau=\tau^q\circ F\) for some natural number \(q\). When the roots of the characteristic polynomial of \(\tau\) are decomposed into orbits under the map \(x\mapsto x^q\), and when every possible half-size \(a\) fails to be a subsum of the orbit sizes for at least one member of a family, every subspace invariant under the whole family of endomorphisms and automorphisms must be either zero or the whole space. The remaining propositions state the combinatorial, measure-theoretic, arithmetic, \(p\)-adic, linear-algebraic, local-ring, and permutation-group ingredients used around this criterion. They include subsum and orbit counting statements, union bounds for weighted product spaces, residue counts modulo prime powers, valuation estimates, polarization and rank statements, a matrix normal form over local rings, Sah's vanishing statement for first cohomology, a \(2\)-adic power congruence, and standard permutation-group statements such as Jordan's theorem and non-solvability of alternating groups.

<!-- lean: Formalism.GaloisIrreducibility.IsSubSum -->
**Definition 1 (Subsumption).** Let \(D_1\) be a finite multiset of natural numbers and let \(a_1\) be a natural number. Say that \(a_1\) is a subsum of \(D_1\) if there is a submultiset \(S_1\le D_1\) whose entries sum to \(a_1\).

<!-- lean: Formalism.GaloisIrreducibility.IsOrbit -->
**Definition 2 (Single orbit set).** Let \(X_2\) be a set, let \(f_2:X_2\to X_2\) be a self-map, and let \(O_2\subseteq X_2\) be finite. Call \(O_2\) a single orbit set for \(f_2\) if \(f_2(O_2)\subseteq O_2\) and for every \(x,y\in O_2\) there is \(n\in\mathbb N\) with \(f_2^{\circ n}(x)=y\).

<!-- lean: Formalism.GaloisIrreducibility.PermInvSubSum -->
**Definition 3 (Invariant subsets have subsum cardinalities).** This proposition asserts that for every finite set \(X_3\), every permutation \(\sigma_3\) of \(X_3\), and every finite subset \(A_3\subseteq X_3\) satisfying \(\sigma_3(A_3)\subseteq A_3\), the cardinality of \(A_3\) is a subsum of the multiset of cycle lengths of \(\sigma_3\) (including fixed points as \(1\)-cycles).

<!-- lean: Formalism.GaloisIrreducibility.PermSubSumInv -->
**Definition 4 (Subsum cardinalities are realized).** This proposition asserts that for every finite set \(X_4\), every permutation \(\sigma_4\) of \(X_4\), and every \(a_4\in\mathbb N\), if \(a_4\) is a subsum of the multiset of cycle lengths of \(\sigma_4\) (including fixed points as \(1\)-cycles), then there is a finite \(\sigma_4\)-invariant subset \(A_4\subseteq X_4\) with \(|A_4|=a_4\).

<!-- lean: Formalism.GaloisIrreducibility.OrbitSubSum -->
**Definition 5 (Orbit subsums).** This proposition asserts that for every set \(X_5\), every finite index set \(\mathcal I_5\), every self-map \(f_5:X_5\to X_5\), every family of finite subsets \(O_{5,i}\subseteq X_5\) (\(i\in\mathcal I_5\)), and every finite multiset \(M_5\) of elements of \(X_5\), if each \(O_{5,i}\) is a single orbit set for \(f_5\), \(M_5\) is contained in the multiset sum \(\sum_{i\in\mathcal I_5}O_{5,i}\) counting multiplicities, and \(f_5(M_5)=M_5\) as multisets, then there is a subcollection \(J_5\subseteq\mathcal I_5\) such that \(|M_5|=\sum_{i\in J_5}|O_{5,i}|\).

<!-- lean: Formalism.GaloisIrreducibility.RestrictRoots -->
**Definition 6 (Root restriction).** This proposition asserts that for every algebraically closed field \(K_6\), every finite-dimensional \(K_6\)-vector space \(V_6\), every endomorphism \(\tau_6\) of \(V_6\), every linear automorphism \(F_6\) of \(V_6\), and every \(q_6\in\mathbb N\) satisfying \(F_6(\tau_6 v)=\tau_6^{q_6}(F_6 v)\) for all \(v\in V_6\), if \(W_6\le V_6\) is invariant under both \(\tau_6\) and \(F_6\), then the multiset of roots of the characteristic polynomial of \(\tau_6|_{W_6}\) is a submultiset of the multiset of roots of the characteristic polynomial of \(\tau_6\), and the multiset of roots of the characteristic polynomial of \(\tau_6|_{W_6}\) is unchanged when every root \(x\) is replaced by \(x^{q_6}\).

<!-- lean: Formalism.GaloisIrreducibility.LemmaA -->
**Definition 7 (Subsum lemma for nested invariant subspaces).** This proposition asserts that for every algebraically closed field \(K_7\), every finite-dimensional \(K_7\)-vector space \(V_7\), every endomorphism \(\tau_7\) of \(V_7\), every linear automorphism \(F_7\) of \(V_7\), every \(q_7\in\mathbb N\) satisfying \(F_7(\tau_7 v)=\tau_7^{q_7}(F_7 v)\) for all \(v\in V_7\), every finite index set \(\mathcal I_7\), and every family of finite subsets \(O_{7,i}\subseteq K_7\) (\(i\in\mathcal I_7\)), if each \(O_{7,i}\) is a single orbit set for \(x\mapsto x^{q_7}\) and the multiset of roots of the characteristic polynomial of \(\tau_7\) equals the multiset sum \(\sum_{i\in\mathcal I_7}O_{7,i}\), then for any nested subspaces \(W_{7,1}\le W_{7,2}\) both invariant under \(\tau_7\) and \(F_7\), there is \(J_7\subseteq\mathcal I_7\) such that
\[
\dim W_{7,2}-\dim W_{7,1}=\sum_{i\in J_7}|O_{7,i}|.
\]

<!-- lean: Formalism.GaloisIrreducibility.Irred -->
**Definition 8 (Irreducibility criterion).** This proposition asserts that for every algebraically closed field \(K_8\), every finite-dimensional \(K_8\)-vector space \(V_8\), every parameter set \(\mathcal P_8\), and every family of endomorphisms \(\tau_{8,p_8}\) of \(V_8\), linear automorphisms \(F_{8,p_8}\) of \(V_8\), natural numbers \(q_{8,p_8}\in\mathbb N\), finite index sets \(\mathcal I_{8,p_8}\), and finite subsets \(O_{8,p_8,i}\subseteq K_8\) (\(i\in\mathcal I_{8,p_8}\)), if for all \(p_8\) and all \(v\in V_8\),
\[
F_{8,p_8}(\tau_{8,p_8}v)=\tau_{8,p_8}^{q_{8,p_8}}(F_{8,p_8}v),
\]
each \(O_{8,p_8,i}\) is a single orbit set for \(x\mapsto x^{q_{8,p_8}}\), the multiset of roots of the characteristic polynomial of \(\tau_{8,p_8}\) equals \(\sum_{i\in\mathcal I_{8,p_8}}O_{8,p_8,i}\), and for every \(a_8\in\mathbb N\) with \(1\le a_8\) and \(2a_8\le\dim V_8\) there exists \(p_8\in\mathcal P_8\) such that \(a_8\) is not a subsum of the multiset of cardinalities \(|O_{8,p_8,i}|\), then every subspace \(W_8\le V_8\) invariant under all \(\tau_{8,p_8}\) and all \(F_{8,p_8}\) is either zero or the whole space.

<!-- lean: Formalism.GaloisIrreducibility.ShareBound -->
**Definition 9 (Weighted share bound).** This proposition asserts that for every finite index set \(\mathcal I_9\), every family of finite sets \(T_{9,i}\) (\(i\in\mathcal I_9\)), every family of nonnegative weights \(w_{9,i}:T_{9,i}\to\mathbb R\) with \(\sum_{t\in T_{9,i}}w_{9,i}(t)\le1\), every function \(\mu_9:\prod_{i\in\mathcal I_9}T_{9,i}\to\mathbb R\), all \(K_9,c_9\in\mathbb R\) with \(K_9\ge0\), every finite collection \(\mathcal P_9\) of finite subsets of \(\mathcal I_9\), every finite set \(A_9\subseteq\mathbb N\), and every family of bad sets \(B_{9,a_9,i}\subseteq T_{9,i}\) (\(a_9\in\mathbb N\), \(i\in\mathcal I_9\)), if for every \(a_9\in A_9\), every \(S_9\in\mathcal P_9\), and every \(i\in S_9\),
\[
\sum_{t\in B_{9,a_9,i}}w_{9,i}(t)\le c_9,
\]
and \(\mu_9(x)\le K_9\prod_{i\in\mathcal I_9}w_{9,i}(x_i)\) for every \(x\in\prod_{i\in\mathcal I_9}T_{9,i}\), then
\[
\sum_{\substack{x\in\prod_{i\in\mathcal I_9}T_{9,i}\\ \exists S_9\in\mathcal P_9,\ \exists a_9\in A_9,\ \forall i\in S_9:\ x_i\in B_{9,a_9,i}}}\mu_9(x)
\le K_9\sum_{S_9\in\mathcal P_9}\sum_{a_9\in A_9}c_9^{|S_9|}.
\]

<!-- lean: Formalism.GaloisIrreducibility.ShareN -->
**Definition 10 (Share bound with two blocks).** This proposition asserts that for every finite index set \(\mathcal I_{10}\), every family of finite sets \(T_{10,i}\) (\(i\in\mathcal I_{10}\)), every family of nonnegative weights \(w_{10,i}:T_{10,i}\to\mathbb R\) with \(\sum_{t\in T_{10,i}}w_{10,i}(t)\le1\), every function \(\mu_{10}:\prod_{i\in\mathcal I_{10}}T_{10,i}\to\mathbb R\), all \(K_{10},c_{10}\in\mathbb R\) with \(K_{10}\ge0\) and \(c_{10}\ge0\), all \(N_{10},J_{10}\in\mathbb N\), every finite collection \(\mathcal P_{10}\) of finite subsets of \(\mathcal I_{10}\) with \(|\mathcal P_{10}|\le2\) and \(|S_{10}|=J_{10}\) for every \(S_{10}\in\mathcal P_{10}\), and every family \(B_{10,a_{10},i}\subseteq T_{10,i}\), if for every \(a_{10}\) with \(1\le a_{10}\le\lfloor N_{10}/2\rfloor\), every \(S_{10}\in\mathcal P_{10}\), and every \(i\in S_{10}\),
\[
\sum_{t\in B_{10,a_{10},i}}w_{10,i}(t)\le c_{10},
\]
and \(\mu_{10}(x)\le K_{10}\prod_{i\in\mathcal I_{10}}w_{10,i}(x_i)\) for every \(x\), then
\[
\sum_{\substack{x\\ \exists S_{10}\in\mathcal P_{10},\ \exists a_{10}\in\{1,\dots,\lfloor N_{10}/2\rfloor\},\ \forall i\in S_{10}:\ x_i\in B_{10,a_{10},i}}}\mu_{10}(x)
\le N_{10}K_{10}c_{10}^{J_{10}}.
\]

<!-- lean: Formalism.GaloisIrreducibility.ResiduesLe -->
**Definition 11 (Roots of unity modulo prime powers).** This proposition asserts that for every prime \(\ell_{11}\) and all \(j_{11},D_{11}\in\mathbb N\) with \(D_{11}\ge1\), the number of residues \(x\) modulo \(\ell_{11}^{j_{11}}\) satisfying \(x^{D_{11}}\equiv1\pmod{\ell_{11}^{j_{11}}}\) is at most \(2D_{11}\).

<!-- lean: Formalism.GaloisIrreducibility.BadResiduesOdd -->
**Definition 12 (Odd-prime residue count).** This proposition asserts that for every odd prime \(\ell_{12}\) and every \(w_{12}\ge1\), the number of residues \(x\) modulo \(\ell_{12}^{w_{12}}\) satisfying \(x^{\ell_{12}-1}\equiv1\pmod{\ell_{12}^{w_{12}}}\) is exactly \(\ell_{12}-1\).

<!-- lean: Formalism.GaloisIrreducibility.LPartBound -->
**Definition 13 (\(\ell\)-part bound).** Write \(v_\ell(m)\) for the exponent of the prime \(\ell\) in the natural number \(m\), with the convention \(v_\ell(0)=0\). This proposition asserts that for every prime \(\ell_{13}\) and all \(g_{13},e_{13}\in\mathbb N\) with \(\ell_{13}\nmid g_{13}\) and \(e_{13}\ge1\), putting
\[
E_{13}=\begin{cases}2,&\ell_{13}=2,\\ \ell_{13}-1,&\ell_{13}\ne2,\end{cases}
\]
one has
\[
\ell_{13}^{\,v_{\ell_{13}}(g_{13}^{e_{13}}-1)}
\le e_{13}\,\ell_{13}^{\,v_{\ell_{13}}(g_{13}^{E_{13}}-1)}.
\]

<!-- lean: Formalism.GaloisIrreducibility.FewLargeParts -->
**Definition 14 (Few large prime parts).** This proposition asserts that for every \(n_{14}\ge1\), every \(B_{14}>0\), and every nonempty finite set of primes \(S_{14}\), if for every \(\ell_{14}\in S_{14}\),
\[
B_{14}<\ell_{14}^{\,v_{\ell_{14}}(n_{14})}
\]
with the right-hand side viewed as a real number, then \(B_{14}^{|S_{14}|}<n_{14}\).

<!-- lean: Formalism.GaloisIrreducibility.CardGL -->
**Definition 15 (Size of a general linear group).** This proposition asserts that for every finite field \(K_{15}\) and every \(N_{15}\in\mathbb N\),
\[
|GL(N_{15},K_{15})|\le |K_{15}|^{N_{15}^2}.
\]

<!-- lean: Formalism.GaloisIrreducibility.PolarSpan -->
**Definition 16 (Polarization on a spanning submonoid).** This proposition asserts that for every commutative ring \(R_{16}\), every \(R_{16}\)-module \(M_{16}\), every ideal \(\mathfrak I_{16}\subseteq R_{16}\), every map \(Q_{16}:M_{16}\to R_{16}\), every \(R_{16}\)-bilinear form \(\beta_{16}:M_{16}\times M_{16}\to R_{16}\), and every additive submonoid \(V_{16,0}\subseteq M_{16}\), if
\[
Q_{16}(x+y)-Q_{16}(x)-Q_{16}(y)=\beta_{16}(x,y)
\]
for all \(x,y\in V_{16,0}\), and there exist \(x,y\) in the \(R_{16}\)-linear span of \(V_{16,0}\) such that \(\beta_{16}(x,y)\notin\mathfrak I_{16}\), then there exists \(v_{16}\in V_{16,0}\) such that \(Q_{16}(v_{16})\notin\mathfrak I_{16}\).

<!-- lean: Formalism.GaloisIrreducibility.AltFormRank -->
**Definition 17 (Rank of a restricted alternating form).** This proposition asserts that for every field \(F_{17}\), every finite-dimensional \(F_{17}\)-vector space \(L_{17}\), and any subspaces \(S_{17},S'_{17}\le L_{17}\) with equal dimension, there exists an alternating bilinear form \(\omega_{17}:L_{17}\times L_{17}\to F_{17}\), meaning \(\omega_{17}(x,x)=0\) for all \(x\), such that the linear map \(S_{17}\to (S'_{17})^*\) induced by restricting \(\omega_{17}\) has range of dimension at least \(\dim S_{17}-1\), with the natural truncation at zero when \(\dim S_{17}=0\).

<!-- lean: Formalism.GaloisIrreducibility.OneNonUnit -->
**Definition 18 (One nonunit normal form).** This proposition asserts that for every commutative local ring \(R_{18}\), every \(s_{18}\in\mathbb N\), and every \(s_{18}\times s_{18}\) matrix \(A_{18}\) over \(R_{18}\) whose reduction \(\bar A_{18}\) modulo the maximal ideal satisfies \(\operatorname{rank}(\bar A_{18})\ge s_{18}-1\), there exist invertible matrices \(P_{18},Q_{18}\) over \(R_{18}\) and an element \(d_{18}\in R_{18}\) such that
\[
P_{18}A_{18}Q_{18}=\operatorname{diag}(1,\dots,1,d_{18}),
\]
with \(d_{18}\) in the last diagonal position and all other diagonal entries equal to \(1\).

<!-- lean: Formalism.GaloisIrreducibility.TwistNotIso -->
**Definition 19 (Nontrivial twist by an even-order character).** This proposition asserts that for every group \(G_{19}\), every field \(K_{19}\), every odd \(n_{19}\in\mathbb N\), every representation \(\rho_{19}:G_{19}\to GL(n_{19},K_{19})\), and every character \(\chi_{19}:G_{19}\to K_{19}^\times\) of even order, there is no matrix \(P_{19}\in GL(n_{19},K_{19})\) such that
\[
P_{19}\rho_{19}(g)P_{19}^{-1}=\chi_{19}(g)\rho_{19}(g)
\]
for every \(g\in G_{19}\).

<!-- lean: Formalism.GaloisIrreducibility.Sah -->
**Definition 20 (Sah's vanishing theorem).** This proposition asserts that for every group \(G_{20}\), every commutative ring \(R_{20}\), every \(R_{20}\)-module \(V_{20}\), every representation \(\rho_{20}\) of \(G_{20}\) on \(V_{20}\), every central element \(z_{20}\) of \(G_{20}\), and every \(c_{20}\in R_{20}\) such that \(c_{20}-1\) is a unit and \(\rho_{20}(z_{20})v=c_{20}v\) for all \(v\in V_{20}\), every \(1\)-cocycle \(f_{20}:G_{20}\to V_{20}\), meaning
\[
f_{20}(gh)=f_{20}(g)+\rho_{20}(g)f_{20}(h),
\]
is a coboundary: there exists \(m_{20}\in V_{20}\) such that
\[
f_{20}(g)=\rho_{20}(g)m_{20}-m_{20}
\]
for every \(g\in G_{20}\).

<!-- lean: Formalism.GaloisIrreducibility.TwoAdicOddPower -->
**Definition 21 (\(2\)-adic odd power congruence).** This proposition asserts that for every \(2\)-adic integer \(u_{21}\in\mathbb Z_2\) and every odd \(N_{21}\in\mathbb N\), if there exists \(y_{21}\in\mathbb Z_2\) with \(u_{21}+1=4y_{21}\) (so \(u_{21}\equiv-1\pmod4\)), then there exists a unit \(w_{21}\in\mathbb Z_2^\times\) such that
\[
u_{21}^{N_{21}}-1=2w_{21}.
\]

<!-- lean: Formalism.GaloisIrreducibility.PowerPCycle -->
**Definition 22 (A power isolates a prime cycle).** This proposition asserts that for every finite set \(\alpha_{22}\), every permutation \(\sigma_{22}\) of \(\alpha_{22}\), and every prime \(p_{22}\), if \(p_{22}\) occurs in the cycle type of \(\sigma_{22}\) and \(|\alpha_{22}|<2p_{22}\), then there exists \(k_{22}\in\mathbb N\) such that \(\sigma_{22}^{k_{22}}\) is a cycle and its support has cardinality \(p_{22}\).

<!-- lean: Formalism.GaloisIrreducibility.BlockPCycle -->
**Definition 23 (Block systems for a large cycle).** This proposition asserts that for every finite set \(\alpha_{23}\), every permutation \(\sigma_{23}\) of \(\alpha_{23}\), every prime \(p_{23}\), every \(m_{23}\in\mathbb N\), and every finite collection \(\mathcal B_{23}\) of finite subsets of \(\alpha_{23}\), if \(\sigma_{23}\) is a cycle with support of size \(p_{23}\), \(|\alpha_{23}|<2p_{23}\), each \(B_{23}\in\mathcal B_{23}\) has cardinality \(m_{23}\), distinct members of \(\mathcal B_{23}\) are disjoint, every element of \(\alpha_{23}\) lies in some member of \(\mathcal B_{23}\), and the image of every member of \(\mathcal B_{23}\) under \(\sigma_{23}\) is again a member of \(\mathcal B_{23}\), then either \(|\mathcal B_{23}|=1\) or \(m_{23}=1\).

<!-- lean: Formalism.GaloisIrreducibility.PrimitiveOfPCycle -->
**Definition 24 (Primitivity from a large cycle).** This proposition asserts that for every finite set \(\alpha_{24}\), every permutation group \(G_{24}\) on \(\alpha_{24}\), and every cycle \(\sigma_{24}\in G_{24}\) with support of prime size \(p_{24}\), if \(|\alpha_{24}|<2p_{24}\) and \(G_{24}\) acts transitively on \(\alpha_{24}\), then the action of \(G_{24}\) on \(\alpha_{24}\) is primitive.

<!-- lean: Formalism.GaloisIrreducibility.JordanPrime -->
**Definition 25 (Jordan's theorem for a prime cycle).** This proposition asserts that for every finite set \(\alpha_{25}\), every permutation group \(G_{25}\) on \(\alpha_{25}\), and every cycle \(\sigma_{25}\in G_{25}\) with support of prime size \(p_{25}\), if \(p_{25}+3\le|\alpha_{25}|\) and the action of \(G_{25}\) on \(\alpha_{25}\) is primitive, then the alternating group on \(\alpha_{25}\) is contained in \(G_{25}\).

<!-- lean: Formalism.GaloisIrreducibility.AltNotSolvable -->
**Definition 26 (Non-solvability of alternating groups).** This proposition asserts that for every finite set \(\alpha_{26}\) with \(|\alpha_{26}|\ge5\), the alternating group on \(\alpha_{26}\) is not solvable.

<!-- lean: Formalism.GaloisIrreducibility.NoSolvableTransitive -->
**Definition 27 (No solvable transitive group with the required cycle).** This proposition asserts that for every finite set \(\alpha_{27}\), every transitive permutation group \(G_{27}\) on \(\alpha_{27}\), every \(\sigma_{27}\in G_{27}\), and every prime \(p_{27}\), if \(p_{27}\) occurs in the cycle type of \(\sigma_{27}\), \(|\alpha_{27}|<2p_{27}\), and \(p_{27}+3\le|\alpha_{27}|\), then \(G_{27}\) is not solvable.

<!-- lean: Formalism.GaloisIrreducibility.BBAtMostThree -->
**Definition 28 (At most three very large prime parts).** This proposition asserts that for every \(g_{28}\ge2\), every \(d_{28}\ge1\), and every finite set of primes \(S_{28}\), if for every \(\ell_{28}\in S_{28}\),
\[
g_{28}^{\,d_{28}/4}<\ell_{28}^{\,v_{\ell_{28}}(g_{28}^{d_{28}}-1)},
\]
where the right-hand side is viewed as a real number, then \(|S_{28}|\le3\).

<!-- lean: Formalism.GaloisIrreducibility.PrimeToLPart -->
**Definition 29 (Prime-to-\(\ell\) part estimates).** This proposition asserts that for every prime \(\ell_{29}\), every \(g_{29}\ge2\), and every \(d_{29}\ge1\), putting
\[
Q_{29}=\frac{g_{29}^{d_{29}}-1}{\ell_{29}^{\,v_{\ell_{29}}(g_{29}^{d_{29}}-1)}}
\]
for the integer quotient after removing the \(\ell_{29}\)-part:
- if \(\ell_{29}\nmid g_{29}-1\), then \(g_{29}-1\le Q_{29}\);
- if \(\ell_{29}\mid g_{29}-1\), then
\[
\ell_{29}^{\,v_{\ell_{29}}(g_{29}^{d_{29}}-1)}
\le 2d_{29}(g_{29}-1).
\]

<!-- lean: Formalism.GaloisIrreducibility.PrimeToLShare -->
**Definition 30 (Reciprocal prime-to-\(\ell\) share).** This proposition asserts that for every prime \(\ell_{30}\), every \(g_{30}\ge2\), and every \(d_{30}\ge2\), putting
\[
Q_{30}=\frac{g_{30}^{d_{30}}-1}{\ell_{30}^{\,v_{\ell_{30}}(g_{30}^{d_{30}}-1)}}
\]
for the integer quotient after removing the \(\ell_{30}\)-part,
\[
\frac{1}{Q_{30}}\le\frac{2d_{30}}{g_{30}}.
\]
