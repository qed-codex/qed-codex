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
**Definition 1 (Subsumption).** Let \(D\) be a finite multiset of natural numbers and let \(a\) be a natural number. Say that \(a\) is a subsum of \(D\) if there is a submultiset \(S\le D\) whose entries sum to \(a\).

<!-- lean: Formalism.GaloisIrreducibility.IsOrbit -->
**Definition 2 (Single orbit set).** Let \(X\) be a set, let \(f:X\to X\) be a self-map, and let \(O\subseteq X\) be finite. Call \(O\) a single orbit set for \(f\) if \(f(O)\subseteq O\) and for every \(x,y\in O\) there is \(n\in\mathbb N\) with \(f^{\circ n}(x)=y\).

<!-- lean: Formalism.GaloisIrreducibility.PermInvSubSum -->
**Definition 3 (Invariant subsets have subsum cardinalities).** This proposition asserts that for every finite set \(X\), every permutation \(\sigma\) of \(X\), and every finite subset \(A\subseteq X\) satisfying \(\sigma(A)\subseteq A\), the cardinality of \(A\) is a subsum of the multiset of cycle lengths of \(\sigma\) (including fixed points as \(1\)-cycles).

<!-- lean: Formalism.GaloisIrreducibility.PermSubSumInv -->
**Definition 4 (Subsum cardinalities are realized).** This proposition asserts that for every finite set \(X\), every permutation \(\sigma\) of \(X\), and every \(a\in\mathbb N\), if \(a\) is a subsum of the multiset of cycle lengths of \(\sigma\) (including fixed points as \(1\)-cycles), then there is a finite \(\sigma\)-invariant subset \(A\subseteq X\) with \(|A|=a\).

<!-- lean: Formalism.GaloisIrreducibility.OrbitSubSum -->
**Definition 5 (Orbit subsums).** This proposition asserts that for every set \(X\), every finite index set \(\mathcal I\), every self-map \(f:X\to X\), every family of finite subsets \(O_i\subseteq X\) (\(i\in\mathcal I\)), and every finite multiset \(M\) of elements of \(X\), if each \(O_i\) is a single orbit set for \(f\), \(M\) is contained in the multiset sum \(\sum_{i\in\mathcal I}O_i\) counting multiplicities, and \(f(M)=M\) as multisets, then there is a subcollection \(J\subseteq\mathcal I\) such that \(|M|=\sum_{i\in J}|O_i|\).

<!-- lean: Formalism.GaloisIrreducibility.RestrictRoots -->
**Definition 6 (Root restriction).** This proposition asserts that for every algebraically closed field \(K\), every finite-dimensional \(K\)-vector space \(V\), every endomorphism \(\tau\) of \(V\), every linear automorphism \(F\) of \(V\), and every \(q\in\mathbb N\) satisfying \(F(\tau v)=\tau^q(F v)\) for all \(v\in V\), if \(W\le V\) is invariant under both \(\tau\) and \(F\), then the multiset of roots of the characteristic polynomial of \(\tau|_W\) is a submultiset of the multiset of roots of the characteristic polynomial of \(\tau\), and the multiset of roots of the characteristic polynomial of \(\tau|_W\) is unchanged when every root \(x\) is replaced by \(x^q\).

<!-- lean: Formalism.GaloisIrreducibility.LemmaA -->
**Definition 7 (Subsum lemma for nested invariant subspaces).** This proposition asserts that for every algebraically closed field \(K\), every finite-dimensional \(K\)-vector space \(V\), every endomorphism \(\tau\) of \(V\), every linear automorphism \(F\) of \(V\), every \(q\in\mathbb N\) satisfying \(F(\tau v)=\tau^q(F v)\) for all \(v\in V\), every finite index set \(\mathcal I\), and every family of finite subsets \(O_i\subseteq K\) (\(i\in\mathcal I\)), if each \(O_i\) is a single orbit set for \(x\mapsto x^q\) and the multiset of roots of the characteristic polynomial of \(\tau\) equals the multiset sum \(\sum_{i\in\mathcal I}O_i\), then for any nested subspaces \(W_1\le W_2\) both invariant under \(\tau\) and \(F\), there is \(J\subseteq\mathcal I\) such that
\[
\dim W_2-\dim W_1=\sum_{i\in J}|O_i|.
\]

<!-- lean: Formalism.GaloisIrreducibility.Irred -->
**Definition 8 (Irreducibility criterion).** This proposition asserts that for every algebraically closed field \(K\), every finite-dimensional \(K\)-vector space \(V\), every parameter set \(\mathcal P\), and every family of endomorphisms \(\tau_p\) of \(V\), linear automorphisms \(F_p\) of \(V\), natural numbers \(q_p\in\mathbb N\), finite index sets \(\mathcal I_p\), and finite subsets \(O_{p,i}\subseteq K\) (\(i\in\mathcal I_p\)), if for all \(p\) and all \(v\in V\),
\[
F_p(\tau_p v)=\tau_p^{q_p}(F_p v),
\]
each \(O_{p,i}\) is a single orbit set for \(x\mapsto x^{q_p}\), the multiset of roots of the characteristic polynomial of \(\tau_p\) equals \(\sum_{i\in\mathcal I_p}O_{p,i}\), and for every \(a\in\mathbb N\) with \(1\le a\) and \(2a\le\dim V\) there exists \(p\in\mathcal P\) such that \(a\) is not a subsum of the multiset of cardinalities \(|O_{p,i}|\), then every subspace \(W\le V\) invariant under all \(\tau_p\) and all \(F_p\) is either zero or the whole space.

<!-- lean: Formalism.GaloisIrreducibility.ShareBound -->
**Definition 9 (Weighted share bound).** This proposition asserts that for every finite index set \(\mathcal I\), every family of finite sets \(T_i\) (\(i\in\mathcal I\)), every family of nonnegative weights \(w_i:T_i\to\mathbb R\) with \(\sum_{t\in T_i}w_i(t)\le1\), every function \(\mu:\prod_{i\in\mathcal I}T_i\to\mathbb R\), all \(K,c\in\mathbb R\) with \(K\ge0\), every finite collection \(\mathcal P\) of finite subsets of \(\mathcal I\), every finite set \(A\subseteq\mathbb N\), and every family of bad sets \(B_{a,i}\subseteq T_i\) (\(a\in\mathbb N\), \(i\in\mathcal I\)), if for every \(a\in A\), every \(S\in\mathcal P\), and every \(i\in S\),
\[
\sum_{t\in B_{a,i}}w_i(t)\le c,
\]
and \(\mu(x)\le K\prod_{i\in\mathcal I}w_i(x_i)\) for every \(x\in\prod_{i\in\mathcal I}T_i\), then
\[
\sum_{\substack{x\in\prod_{i\in\mathcal I}T_i\\ \exists S\in\mathcal P,\ \exists a\in A,\ \forall i\in S:\ x_i\in B_{a,i}}}\mu(x)
\le K\sum_{S\in\mathcal P}\sum_{a\in A}c^{|S|}.
\]

<!-- lean: Formalism.GaloisIrreducibility.ShareN -->
**Definition 10 (Share bound with two blocks).** This proposition asserts that for every finite index set \(\mathcal I\), every family of finite sets \(T_i\) (\(i\in\mathcal I\)), every family of nonnegative weights \(w_i:T_i\to\mathbb R\) with \(\sum_{t\in T_i}w_i(t)\le1\), every function \(\mu:\prod_{i\in\mathcal I}T_i\to\mathbb R\), all \(K,c\in\mathbb R\) with \(K\ge0\) and \(c\ge0\), all \(N,J\in\mathbb N\), every finite collection \(\mathcal P\) of finite subsets of \(\mathcal I\) with \(|\mathcal P|\le2\) and \(|S|=J\) for every \(S\in\mathcal P\), and every family \(B_{a,i}\subseteq T_i\), if for every \(a\) with \(1\le a\le\lfloor N/2\rfloor\), every \(S\in\mathcal P\), and every \(i\in S\),
\[
\sum_{t\in B_{a,i}}w_i(t)\le c,
\]
and \(\mu(x)\le K\prod_{i\in\mathcal I}w_i(x_i)\) for every \(x\), then
\[
\sum_{\substack{x\\ \exists S\in\mathcal P,\ \exists a\in\{1,\dots,\lfloor N/2\rfloor\},\ \forall i\in S:\ x_i\in B_{a,i}}}\mu(x)
\le NKc^J.
\]

<!-- lean: Formalism.GaloisIrreducibility.ResiduesLe -->
**Definition 11 (Roots of unity modulo prime powers).** This proposition asserts that for every prime \(\ell\) and all \(j,D\in\mathbb N\) with \(D\ge1\), the number of residues \(x\) modulo \(\ell^j\) satisfying \(x^D\equiv1\pmod{\ell^j}\) is at most \(2D\).

<!-- lean: Formalism.GaloisIrreducibility.BadResiduesOdd -->
**Definition 12 (Odd-prime residue count).** This proposition asserts that for every odd prime \(\ell\) and every \(w\ge1\), the number of residues \(x\) modulo \(\ell^w\) satisfying \(x^{\ell-1}\equiv1\pmod{\ell^w}\) is exactly \(\ell-1\).

<!-- lean: Formalism.GaloisIrreducibility.LPartBound -->
**Definition 13 (\(\ell\)-part bound).** Write \(v_\ell(m)\) for the exponent of the prime \(\ell\) in the natural number \(m\), with the convention \(v_\ell(0)=0\). This proposition asserts that for every prime \(\ell\) and all \(g,e\in\mathbb N\) with \(\ell\nmid g\) and \(e\ge1\), putting
\[
E=\begin{cases}2,&\ell=2,\\ \ell-1,&\ell\ne2,\end{cases}
\]
one has
\[
\ell^{\,v_\ell(g^e-1)}
\le e\,\ell^{\,v_\ell(g^E-1)}.
\]

<!-- lean: Formalism.GaloisIrreducibility.FewLargeParts -->
**Definition 14 (Few large prime parts).** This proposition asserts that for every \(n\ge1\), every \(B>0\), and every nonempty finite set of primes \(S\), if for every \(\ell\in S\),
\[
B<\ell^{\,v_\ell(n)}
\]
with the right-hand side viewed as a real number, then \(B^{|S|}<n\).

<!-- lean: Formalism.GaloisIrreducibility.CardGL -->
**Definition 15 (Size of a general linear group).** This proposition asserts that for every finite field \(K\) and every \(N\in\mathbb N\),
\[
|GL(N,K)|\le |K|^{N^2}.
\]

<!-- lean: Formalism.GaloisIrreducibility.PolarSpan -->
**Definition 16 (Polarization on a spanning submonoid).** This proposition asserts that for every commutative ring \(R\), every \(R\)-module \(M\), every ideal \(\mathfrak I\subseteq R\), every map \(Q:M\to R\), every \(R\)-bilinear form \(\beta:M\times M\to R\), and every additive submonoid \(V_0\subseteq M\), if
\[
Q(x+y)-Q(x)-Q(y)=\beta(x,y)
\]
for all \(x,y\in V_0\), and there exist \(x,y\) in the \(R\)-linear span of \(V_0\) such that \(\beta(x,y)\notin\mathfrak I\), then there exists \(v\in V_0\) such that \(Q(v)\notin\mathfrak I\).

<!-- lean: Formalism.GaloisIrreducibility.AltFormRank -->
**Definition 17 (Rank of a restricted alternating form).** This proposition asserts that for every field \(F\), every finite-dimensional \(F\)-vector space \(L\), and any subspaces \(S,S'\le L\) with equal dimension, there exists an alternating bilinear form \(\omega:L\times L\to F\), meaning \(\omega(x,x)=0\) for all \(x\), such that the linear map \(S\to (S')^*\) induced by restricting \(\omega\) has range of dimension at least \(\dim S-1\), with the natural truncation at zero when \(\dim S=0\).

<!-- lean: Formalism.GaloisIrreducibility.OneNonUnit -->
**Definition 18 (One nonunit normal form).** This proposition asserts that for every commutative local ring \(R\), every \(s\in\mathbb N\), and every \(s\times s\) matrix \(A\) over \(R\) whose reduction \(\bar A\) modulo the maximal ideal satisfies \(\operatorname{rank}(\bar A)\ge s-1\), there exist invertible matrices \(P,Q\) over \(R\) and an element \(d\in R\) such that
\[
PAQ=\operatorname{diag}(1,\dots,1,d),
\]
with \(d\) in the last diagonal position and all other diagonal entries equal to \(1\).

<!-- lean: Formalism.GaloisIrreducibility.TwistNotIso -->
**Definition 19 (Nontrivial twist by an even-order character).** This proposition asserts that for every group \(G\), every field \(K\), every odd \(n\in\mathbb N\), every representation \(\rho:G\to GL(n,K)\), and every character \(\chi:G\to K^\times\) of even order, there is no matrix \(P\in GL(n,K)\) such that
\[
P\rho(g)P^{-1}=\chi(g)\rho(g)
\]
for every \(g\in G\).

<!-- lean: Formalism.GaloisIrreducibility.Sah -->
**Definition 20 (Sah's vanishing theorem).** This proposition asserts that for every group \(G\), every commutative ring \(R\), every \(R\)-module \(V\), every representation \(\rho\) of \(G\) on \(V\), every central element \(z\) of \(G\), and every \(c\in R\) such that \(c-1\) is a unit and \(\rho(z)v=cv\) for all \(v\in V\), every \(1\)-cocycle \(f:G\to V\), meaning
\[
f(gh)=f(g)+\rho(g)f(h),
\]
is a coboundary: there exists \(m\in V\) such that
\[
f(g)=\rho(g)m-m
\]
for every \(g\in G\).

<!-- lean: Formalism.GaloisIrreducibility.TwoAdicOddPower -->
**Definition 21 (\(2\)-adic odd power congruence).** This proposition asserts that for every \(2\)-adic integer \(u\in\mathbb Z_2\) and every odd \(N\in\mathbb N\), if there exists \(y\in\mathbb Z_2\) with \(u+1=4y\) (so \(u\equiv-1\pmod4\)), then there exists a unit \(w\in\mathbb Z_2^\times\) such that
\[
u^N-1=2w.
\]

<!-- lean: Formalism.GaloisIrreducibility.PowerPCycle -->
**Definition 22 (A power isolates a prime cycle).** This proposition asserts that for every finite set \(\alpha\), every permutation \(\sigma\) of \(\alpha\), and every prime \(p\), if \(p\) occurs in the cycle type of \(\sigma\) and \(|\alpha|<2p\), then there exists \(k\in\mathbb N\) such that \(\sigma^k\) is a cycle and its support has cardinality \(p\).

<!-- lean: Formalism.GaloisIrreducibility.BlockPCycle -->
**Definition 23 (Block systems for a large cycle).** This proposition asserts that for every finite set \(\alpha\), every permutation \(\sigma\) of \(\alpha\), every prime \(p\), every \(m\in\mathbb N\), and every finite collection \(\mathcal B\) of finite subsets of \(\alpha\), if \(\sigma\) is a cycle with support of size \(p\), \(|\alpha|<2p\), each \(B\in\mathcal B\) has cardinality \(m\), distinct members of \(\mathcal B\) are disjoint, every element of \(\alpha\) lies in some member of \(\mathcal B\), and the image of every member of \(\mathcal B\) under \(\sigma\) is again a member of \(\mathcal B\), then either \(|\mathcal B|=1\) or \(m=1\).

<!-- lean: Formalism.GaloisIrreducibility.PrimitiveOfPCycle -->
**Definition 24 (Primitivity from a large cycle).** This proposition asserts that for every finite set \(\alpha\), every permutation group \(G\) on \(\alpha\), and every cycle \(\sigma\in G\) with support of prime size \(p\), if \(|\alpha|<2p\) and \(G\) acts transitively on \(\alpha\), then the action of \(G\) on \(\alpha\) is primitive.

<!-- lean: Formalism.GaloisIrreducibility.JordanPrime -->
**Definition 25 (Jordan's theorem for a prime cycle).** This proposition asserts that for every finite set \(\alpha\), every permutation group \(G\) on \(\alpha\), and every cycle \(\sigma\in G\) with support of prime size \(p\), if \(p+3\le|\alpha|\) and the action of \(G\) on \(\alpha\) is primitive, then the alternating group on \(\alpha\) is contained in \(G\).

<!-- lean: Formalism.GaloisIrreducibility.AltNotSolvable -->
**Definition 26 (Non-solvability of alternating groups).** This proposition asserts that for every finite set \(\alpha\) with \(|\alpha|\ge5\), the alternating group on \(\alpha\) is not solvable.

<!-- lean: Formalism.GaloisIrreducibility.NoSolvableTransitive -->
**Definition 27 (No solvable transitive group with the required cycle).** This proposition asserts that for every finite set \(\alpha\), every transitive permutation group \(G\) on \(\alpha\), every \(\sigma\in G\), and every prime \(p\), if \(p\) occurs in the cycle type of \(\sigma\), \(|\alpha|<2p\), and \(p+3\le|\alpha|\), then \(G\) is not solvable.

<!-- lean: Formalism.GaloisIrreducibility.BBAtMostThree -->
**Definition 28 (At most three very large prime parts).** This proposition asserts that for every \(g\ge2\), every \(d\ge1\), and every finite set of primes \(S\), if for every \(\ell\in S\),
\[
g^{\,d/4}<\ell^{\,v_\ell(g^d-1)},
\]
where the right-hand side is viewed as a real number, then \(|S|\le3\).

<!-- lean: Formalism.GaloisIrreducibility.PrimeToLPart -->
**Definition 29 (Prime-to-\(\ell\) part estimates).** This proposition asserts that for every prime \(\ell\), every \(g\ge2\), and every \(d\ge1\), putting
\[
Q=\frac{g^d-1}{\ell^{\,v_\ell(g^d-1)}}
\]
for the integer quotient after removing the \(\ell\)-part:
- if \(\ell\nmid g-1\), then \(g-1\le Q\);
- if \(\ell\mid g-1\), then
\[
\ell^{\,v_\ell(g^d-1)}
\le 2d(g-1).
\]

<!-- lean: Formalism.GaloisIrreducibility.PrimeToLShare -->
**Definition 30 (Reciprocal prime-to-\(\ell\) share).** This proposition asserts that for every prime \(\ell\), every \(g\ge2\), and every \(d\ge2\), putting
\[
Q=\frac{g^d-1}{\ell^{\,v_\ell(g^d-1)}}
\]
for the integer quotient after removing the \(\ell\)-part,
\[
\frac{1}{Q}\le\frac{2d}{g}.
\]
