---
module: "src/Formalism/MirabolicMackeyTheory/StatementL.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We introduce the relative local index for lattices over the ring of integers of a number field and state, without proof, a sequence of propositions in the mirabolic–Mackey theory of eigenvalue level ceilings: relative local indices at height-one primes, scaling and cutting of lattices, Mackey eigenspaces, mirabolic separation, and local index estimates.

For a number field $K$, write $\mathcal O_K$ for its ring of integers. For a commutative ring $R$, an $R$-module $V$, and a prime ideal $\mathfrak p$ of $R$, the $\mathfrak p$-local saturation of a submodule $L\le V$ is
$$L_{\mathfrak p}=\{x\in V:\exists s\in R\setminus\mathfrak p,\ sx\in L\}.$$
For a ring $O$ and an $O$-module $M$, let $\operatorname{length}_O(M)\in\mathbb N\cup\{\infty\}$ denote the module length of $M$ over $O$. For an extended natural number $m\in\mathbb N\cup\{\infty\}$, write $m_{\mathrm{fin}}\in\mathbb N$ for its finite part, defined by $n_{\mathrm{fin}}=n$ for $n\in\mathbb N$ and $\infty_{\mathrm{fin}}=0$. For submodules $A,B\le V$, let
$$\ell_{\mathfrak p}(A,B)=\left(\operatorname{length}_R\bigl(A_{\mathfrak p}/(A_{\mathfrak p}\cap B_{\mathfrak p})\bigr)\right)_{\mathrm{fin}}\in\mathbb N.$$
The relative local index is
$$\operatorname{lix}_{\mathfrak p}(A,B)=\ell_{\mathfrak p}(A,A\cap B)-\ell_{\mathfrak p}(B,A\cap B)\in\mathbb Z.$$
For a height-one prime $w$ of $\mathcal O_K$, write $\mathfrak p_w$ for its underlying nonzero prime ideal of $\mathcal O_K$. For $a\in K$, let $v_w(a)\in\mathbb Z$ be the exponent of $\mathfrak p_w$ in the prime-ideal factorization of the principal fractional ideal $a\mathcal O_K$ (with $v_w(0)=0$). For $\mathcal O_K$-submodules $A,B\le K^d$, write $\operatorname{idx}_w(A,B)=\operatorname{lix}_{\mathfrak p_w}(A,B)$. For a field $k$ and $n\in\mathbb N$, write $M_{n+1}(k)$ for the ring of $(n+1)\times(n+1)$ matrices over $k$ (indexed by $\{0,\dots,n\}$) and $\operatorname{GL}_{n+1}(k)$ for its group of invertible matrices. For a field $k$ and a commutative monoid $A$, an *additive character* $\psi:k\to A$ is a homomorphism from the additive group $(k,+)$ to the multiplicative monoid $(A,\cdot)$ (so $\psi(0)=1$ and $\psi(x+y)=\psi(x)\psi(y)$); we write $\psi\ne 1$ to mean that $\psi$ is not the trivial character sending every element of $k$ to $1$.

<!-- lean: Formalism.EigenvalueLevelCeiling.lix -->
**Definition 1 (Relative local index).** Let $K$ be a number field with a star-ring structure, $Z$ an abelian group with a $K$-vector space structure and an $\mathcal O_K$-module structure, $w$ a height-one prime of $\mathcal O_K$, and $A,B\le Z$ two $\mathcal O_K$-submodules. The relative local index is
$$\operatorname{lix}_w(A,B)=\operatorname{lix}_{\mathfrak p_w}(A,B).$$

<!-- lean: Formalism.EigenvalueLevelCeiling.sc -->
**Definition 2 (Scaling of a submodule).** Let $K$ be a number field with a star-ring structure, and let $Z$ be a $K$-vector space equipped with a compatible $\mathcal O_K$-module structure. For $a\in K$ and an $\mathcal O_K$-submodule $A\le Z$, the scaled submodule $aA$ is the image of $A$ under the $K$-linear map $z\mapsto az$, restricted to $\mathcal O_K$-scalars.

<!-- lean: Formalism.EigenvalueLevelCeiling.cut -->
**Definition 3 (Cutting by a $K$-subspace).** Let $K$ be a number field with a star-ring structure, and let $Z$ be a $K$-vector space equipped with a compatible $\mathcal O_K$-module structure. Let $W\le Z$ be a $K$-subspace and $A\le Z$ an $\mathcal O_K$-submodule. The cut of $A$ by $W$ is
$$\operatorname{cut}_W(A)=A\cap W,$$
where $W$ is viewed as an $\mathcal O_K$-submodule by restriction of scalars.

<!-- lean: Formalism.EigenvalueLevelCeiling.IsLatIn -->
**Definition 4 (Lattice in a $K$-subspace).** Let $K$ be a number field with a star-ring structure, and let $Z$ be a $K$-vector space with an $\mathcal O_K$-module structure. Let $W\le Z$ be a $K$-subspace and $A\le Z$ an $\mathcal O_K$-submodule. We say that $A$ is a *lattice in $W$* if $A$ is finitely generated as an $\mathcal O_K$-module and the $K$-linear span of $A$ equals $W$.

<!-- lean: Formalism.EigenvalueLevelCeiling.eig -->
**Definition 5 (Mackey eigenspace).** Let $K$ be a number field with a star-ring structure, $Z$ a $K$-vector space with an $\mathcal O_K$-module structure, $P$ a group, $\rho:P\to\operatorname{GL}_K(Z)$ a $K$-linear representation, $U\le P$ a subgroup, and $\psi:P\to\mathcal O_K$ a map. The Mackey eigenspace is
$$\operatorname{Eig}(\rho,U,\psi)=\bigcap_{u\in U}\ker\left(\rho(u)-\psi(u)\operatorname{id}_Z\right),$$
where $\psi(u)\in\mathcal O_K$ is regarded in $K$.

<!-- lean: Formalism.EigenvalueLevelCeiling.IsMackey -->
**Definition 6 (Mackey condition).** Let $P$ be a group, $A$ a monoid, $U\le P$ a subgroup, and $\psi:P\to A$ a map. We say that $(U,\psi)$ is Mackey if $\psi(1)=1$, if $\psi(uv)=\psi(u)\psi(v)$ for all $u,v\in U$, and if for every $h\in P$ with $h\notin U$ there exists $u\in U$ such that $h^{-1}uh\in U$ and $\psi(h^{-1}uh)\ne\psi(u)$.

<!-- lean: Formalism.EigenvalueLevelCeiling.IdxMono -->
**Proposition 7 (Monotonicity of the relative index).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, $w$ a height-one prime, $W\le Z$ a $K$-subspace, and $A,B,B'\le Z$ $\mathcal O_K$-submodules. If $A,B,B'$ are lattices in $W$ and $B\le B'$, then
$$\operatorname{lix}_w(A,B')\le\operatorname{lix}_w(A,B).$$

<!-- lean: Formalism.EigenvalueLevelCeiling.IdxScaleIn -->
**Proposition 8 (Scaling formula for the relative index).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, $w$ a height-one prime, $W\le Z$ a $K$-subspace, and $A,B\le Z$ lattices in $W$. For every $a\in K^\times$, the scaled module $aB$ is a lattice in $W$ and
$$\operatorname{lix}_w(A,aB)=\operatorname{lix}_w(A,B)+\dim_K(W)\,v_w(a).$$

<!-- lean: Formalism.EigenvalueLevelCeiling.IdxCutLe -->
**Proposition 9 (Cutting decreases the relative index).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, $w$ a height-one prime, $W\le Z$ a $K$-subspace, and $A,B\le Z$ lattices in $W$. If $B\le A$ and $W'\le W$ is a $K$-subspace, then $\operatorname{cut}_{W'}(A)$ is a lattice in $W'$ and
$$0\le\operatorname{lix}_w(\operatorname{cut}_{W'}A,\operatorname{cut}_{W'}B)\le\operatorname{lix}_w(A,B).$$

<!-- lean: Formalism.EigenvalueLevelCeiling.IdxTransport -->
**Proposition 10 (Transport of the index along injective linear maps).** Let $K$ be a number field with a star-ring structure, $Z$ a $K$-vector space with a compatible $\mathcal O_K$-module structure, $w$ a height-one prime, $d\in\mathbb N$, and $\varphi:K^d\to Z$ an injective $K$-linear map. For all $\mathcal O_K$-submodules $A,B\le K^d$,
$$\operatorname{lix}_w(\varphi(A),\varphi(B))=\operatorname{idx}_w(A,B),$$
where $\varphi(A)$ and $\varphi(B)$ are the images under $\varphi$ restricted to $\mathcal O_K$-scalars.

<!-- lean: Formalism.EigenvalueLevelCeiling.LatInter -->
**Proposition 11 (Intersection of full lattices).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, and $A,B\le Z$ full lattices. For every $a\in K^\times$, the intersection $A\cap aB$ is again a full lattice in $Z$.

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeForms -->
**Proposition 12 (Equivalent index bounds).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, $w$ a height-one prime, and $A,B\le Z$ full lattices with $B\le A$. Let $a\in K^\times$, $E\in\mathbb N$, and $r\in\mathbb R$ satisfy $v_w(a)=E$. Then the following two conditions are equivalent:
$$\forall W\le Z,\quad \operatorname{lix}_w(\operatorname{cut}_W A,\operatorname{cut}_W B)\le E\dim_K(W)+r,$$
and
$$\operatorname{lix}_w(A,A\cap a^{-1}B)\le r.$$

<!-- lean: Formalism.EigenvalueLevelCeiling.ThreeFormsSum -->
**Proposition 13 (Scaling-sum identity).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, $w$ a height-one prime, and $A,B\le Z$ full lattices with $B\le A$. If $a\in K^\times$ and $v_w(a)\ge0$, then
$$\operatorname{lix}_w(aA+B,B)=\operatorname{lix}_w(A,A\cap a^{-1}B).$$

<!-- lean: Formalism.EigenvalueLevelCeiling.IdxFull -->
**Proposition 14 (Full-lattice index estimate).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, $w$ a height-one prime, and $M,\mathrm{Th},\mathrm{ThK}\le Z$ full lattices with $\mathrm{Th}\le M$. Let $\sigma\in K^\times$ satisfy $\mathrm{Th}\le\sigma\mathrm{ThK}$. For $E,r\in\mathbb R$, if
$$\operatorname{lix}_w(M,\mathrm{Th})\le\dim_K(Z)\,E+r,$$
then
$$\operatorname{lix}_w(M,\mathrm{ThK})\le\dim_K(Z)\bigl(E-v_w(\sigma)\bigr)+r.$$

<!-- lean: Formalism.EigenvalueLevelCeiling.IdxPsiGood -->
**Proposition 15 (Index inequality for a good subspace).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with an $\mathcal O_K$-module structure and scalar tower, and $w$ a height-one prime. Let $Z_\psi,V_0\le Z$ be $K$-subspaces and let $M,\mathrm{Th},\mathrm{ThK},\mathrm{Th}_0\le Z$ be $\mathcal O_K$-submodules. Assume that $M,\mathrm{Th},\mathrm{ThK}$ are full lattices, that $\mathrm{Th}\le M$, that $\mathrm{Th}_0$ is finitely generated, and that $\mathrm{Th}_0\le Z_\psi$ with $Z_\psi$ viewed as an $\mathcal O_K$-submodule by restriction of scalars. Let $\sigma\in K^\times$ satisfy $\mathrm{Th}\le\sigma\mathrm{ThK}$. Let $u\in\mathbb N$ with $u\ne0$ and assume
$$u\,\operatorname{cut}_{Z_\psi}(\mathrm{ThK})\le\mathrm{Th}_0,$$
where $u$ is regarded as an element of $K$. Let $a\in K^\times$, $E\in\mathbb N$, and $r\in\mathbb R$ satisfy $v_w(a)=E$ and
$$\operatorname{lix}_w(M,M\cap a^{-1}\mathrm{Th})\le r.$$
Let $\delta\in\mathbb N$ with $\delta>0$ and assume
$$\delta\,\operatorname{lix}_w(\operatorname{cut}_{Z_\psi}M,\operatorname{cut}_{Z_\psi}(M\cap a^{-1}\mathrm{Th}))\le \operatorname{lix}_w(M,M\cap a^{-1}\mathrm{Th})+\dim_K(Z)\,v_w(u).$$
Then $\operatorname{cut}_{V_0}(\mathrm{Th}_0)$ is a lattice in $Z_\psi\cap V_0$, and
$$\operatorname{lix}_w(\operatorname{cut}_{Z_\psi\cap V_0}M,\operatorname{cut}_{V_0}\mathrm{Th}_0)
\le \bigl(E-v_w(\sigma)+v_w(u)\bigr)\dim_K(Z_\psi\cap V_0)
+\frac{r+\dim_K(Z)\,v_w(u)}{\delta}.$$

<!-- lean: Formalism.EigenvalueLevelCeiling.OrthOfMackey -->
**Proposition 16 (Orthogonality for Mackey eigenspaces).** Let $K$ be a number field with a star-ring structure, $Z$ a $K$-vector space, $P$ a finite group, $\rho:P\to\operatorname{GL}_K(Z)$ a $K$-linear representation, $U\le P$ a finite subgroup, and $\psi:P\to\mathcal O_K$ a map such that $(U,\psi)$ is Mackey. For every $h\in P$ with $h\notin U$ and every $z\in\operatorname{Eig}(\rho,U,\psi)$,
$$\sum_{u\in U}\psi(u^{-1})\,\rho(u)\rho(h)z=0,$$
where $\psi(u^{-1})\in\mathcal O_K$ is regarded in $K$.

<!-- lean: Formalism.EigenvalueLevelCeiling.LemmaGG -->
**Proposition 17 (Mackey index inequality).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with a compatible $\mathcal O_K$-module structure, $w$ a height-one prime, $P$ a finite group, $\rho:P\to\operatorname{GL}_K(Z)$ a $K$-linear representation, $U\le P$ a subgroup, and $\psi:P\to\mathcal O_K$ a map such that $(U,\psi)$ is Mackey. Let $B,B'\le Z$ be full lattices with $B'\le B$. Assume that both $B$ and $B'$ are invariant under all $\rho(g)$: $\rho(g)B\le B$ and $\rho(g)B'\le B'$ for every $g\in P$. Then
$$[P:U]\,\operatorname{lix}_w(\operatorname{cut}_{\operatorname{Eig}(\rho,U,\psi)}B,\operatorname{cut}_{\operatorname{Eig}(\rho,U,\psi)}B')
\le \operatorname{lix}_w(B,B')+\dim_K(Z)\,v_w(|U|),$$
where $|U|$ is embedded in $K$ and $[P:U]$ is the index of $U$ in $P$.

<!-- lean: Formalism.EigenvalueLevelCeiling.MackeyProd -->
**Proposition 18 (Products of Mackey pairs).** Let $\iota$ be a finite index set, $A$ a commutative monoid, and for each $v\in\iota$ let $P_v$ be a group, $U_v\le P_v$ a subgroup, and $\psi_v:P_v\to A$ a map. If each pair $(U_v,\psi_v)$ is Mackey, then the product subgroup $\prod_v U_v\le\prod_v P_v$ with the map
$$(h_v)_{v\in\iota}\mapsto\prod_{v\in\iota}\psi_v(h_v)$$
is Mackey.

<!-- lean: Formalism.EigenvalueLevelCeiling.IsMirab -->
**Definition 19 (Mirabolic row condition).** Let $k$ be a field, $n\in\mathbb N$, and $h\in M_{n+1}(k)$. We say that $h$ satisfies the mirabolic row condition if its last row is $(0,\ldots,0,1)$; equivalently, $h_{n,j}=1$ when $j=n$ and $h_{n,j}=0$ otherwise.

<!-- lean: Formalism.EigenvalueLevelCeiling.IsUniU -->
**Definition 20 (Upper unitriangular matrix).** Let $k$ be a field, $n\in\mathbb N$, and $u\in M_{n+1}(k)$. We say that $u$ is upper unitriangular if every diagonal entry is $1$ and every entry below the diagonal is $0$.

<!-- lean: Formalism.EigenvalueLevelCeiling.supd -->
**Definition 21 (Superdiagonal sum).** For $u\in M_{n+1}(k)$ over a field $k$, the superdiagonal sum is
$$\operatorname{supd}(u)=\sum_{i=0}^{n-1}u_{i,i+1}.$$

<!-- lean: Formalism.EigenvalueLevelCeiling.MirabolicMackey -->
**Proposition 22 (Mirabolic Mackey separation).** Let $k$ be a finite field, $A$ a commutative monoid, $n\in\mathbb N$, and $\psi:k\to A$ a nontrivial additive character ($\psi\ne1$). For every $h\in\operatorname{GL}_{n+1}(k)$ satisfying the mirabolic row condition and not upper unitriangular, there exists an upper unitriangular $u\in\operatorname{GL}_{n+1}(k)$ such that $h^{-1}uh$ is upper unitriangular and
$$\psi(\operatorname{supd}(h^{-1}uh))\ne\psi(\operatorname{supd}(u)).$$

<!-- lean: Formalism.EigenvalueLevelCeiling.MirabolicIsMackey -->
**Proposition 23 (Mirabolic subgroup is Mackey).** Let $k$ be a finite field, $A$ a commutative monoid, $n\in\mathbb N$, and $\psi:k\to A$ a nontrivial additive character ($\psi\ne1$). Let $P\le\operatorname{GL}_{n+1}(k)$ be a subgroup such that for every $h\in\operatorname{GL}_{n+1}(k)$ one has $h\in P$ if and only if $h$ satisfies the mirabolic row condition. Let $U\le P$ be a subgroup such that for every $h\in P$ one has $h\in U$ if and only if $h$ is upper unitriangular. Then the pair
$$\bigl(U,\ h\mapsto\psi(\operatorname{supd}(h))\bigr)$$
is Mackey.

<!-- lean: Formalism.EigenvalueLevelCeiling.DataTrace -->
**Proposition 24 (Trace data for a free finite $U$-set).** Let $K$ be a number field with a star-ring structure, $Z$ a $K$-vector space with a compatible $\mathcal O_K$-module structure, $U$ a finite group, $\rho:U\to\operatorname{GL}_K(Z)$ a $K$-linear representation, and $\psi:U\to\mathcal O_K$ a monoid homomorphism. Let $X$ be a finite $U$-set with free action, so $u\cdot x=x$ implies $u=1$. Let $\Theta:(X\to\mathcal O_K)\to Z$ be $\mathcal O_K$-linear and equivariant in the sense that
$$\rho(u)\Theta(\phi)=\Theta\bigl(\phi\circ(u^{-1}\cdot -)\bigr)$$
for all $u\in U$ and $\phi:X\to\mathcal O_K$, where the argument is first acted on by $u^{-1}$ and then fed to $\phi$. If $z\in\operatorname{range}\Theta$ satisfies $\rho(u)z=\psi(u)z$ for all $u\in U$, with $\psi(u)$ embedded in $K$, then
$$|U|z\in\operatorname{span}_{\mathcal O_K}\bigl\{\Theta(\phi_{x_0}):x_0\in X\bigr\},$$
where
$$\phi_{x_0}(x)=\sum_{\substack{u\in U\\ x=u^{-1}\cdot x_0}}\psi(u).$$

<!-- lean: Formalism.EigenvalueLevelCeiling.LengthRamified -->
**Proposition 25 (Length change under a ramified extension).** Let $O$ and $O'$ be discrete valuation rings with maximal ideals $\mathfrak m_O$ and $\mathfrak m_{O'}$, let $O'$ be a flat $O$-algebra, and let $e\in\mathbb N$. Suppose that the ideal $\mathfrak m_O O'$ of $O'$ generated by the image of $\mathfrak m_O$ satisfies
$$\mathfrak m_O O'=\mathfrak m_{O'}^e.$$
Then for every $O$-module $M$ with $\operatorname{length}_O(M)\ne\infty$,
$$\operatorname{length}_{O'}(O'\otimes_O M)=e\,\operatorname{length}_O(M).$$

<!-- lean: Formalism.EigenvalueLevelCeiling.OnLocal -->
**Proposition 26 (Local index estimate with Mackey eigenspace).** Let $K$ be a number field with a star-ring structure, $Z$ a finite-dimensional $K$-vector space with a compatible $\mathcal O_K$-module structure, and $w$ a height-one prime. Let $P$ be a finite group, $\rho:P\to\operatorname{GL}_K(Z)$ a $K$-linear representation, $U\le P$ a subgroup, and $\psi:P\to\mathcal O_K$ a map such that $(U,\psi)$ is Mackey. Let $V_0\le Z$ be a $K$-subspace and $e:Z\to Z$ a $K$-linear map with $e\circ e=e$ and $\operatorname{range}(e)=V_0$. Let $M,\mathrm{Th},\mathrm{ThK},\mathrm{Th}_0,X_3,X_4\le Z$ be $\mathcal O_K$-submodules. Assume:

1. $M,\mathrm{Th},\mathrm{ThK}$ are full lattices in $Z$;
2. $\mathrm{Th}\le M$;
3. $\mathrm{Th}_0$ is finitely generated and $\mathrm{Th}_0\le\operatorname{Eig}(\rho,U,\psi)$ with $\operatorname{Eig}(\rho,U,\psi)$ viewed as an $\mathcal O_K$-submodule by restriction of scalars;
4. $M$ and $\mathrm{Th}$ are invariant under all $\rho(g)$: $\rho(g)M\le M$ and $\rho(g)\mathrm{Th}\le\mathrm{Th}$ for every $g\in P$;
5. $\sigma\in K^\times$ and $\mathrm{Th}\le\sigma\mathrm{ThK}$;
6. $|U|\,\operatorname{cut}_{\operatorname{Eig}(\rho,U,\psi)}(\mathrm{ThK})\le\mathrm{Th}_0$, where $|U|$ is embedded in $K$;
7. $a\in K^\times$, $E\in\mathbb N$, and $r\in\mathbb R$ satisfy $v_w(a)=E$ and, for every $K$-subspace $W\le Z$,
$$\operatorname{lix}_w(\operatorname{cut}_W M,\operatorname{cut}_W\mathrm{Th})\le E\dim_K(W)+r;$$
8. $e(\mathrm{Th}_0)$ is a lattice in $\operatorname{Eig}(\rho,U,\psi)\cap V_0$, the modules $X_3$ and $X_4$ are lattices in the same subspace, and $X_3\le X_4$;
9. for $\varepsilon\in\mathbb R$,
$$\operatorname{lix}_w(\operatorname{cut}_{\operatorname{Eig}(\rho,U,\psi)\cap V_0}M,X_3)
\le \operatorname{lix}_w(\operatorname{cut}_{\operatorname{Eig}(\rho,U,\psi)\cap V_0}M,e(\mathrm{Th}_0))+\varepsilon;$$
10. $d\in\mathbb N$ and $\varphi:K^d\to Z$ is an injective $K$-linear map with $\operatorname{range}(\varphi)=\operatorname{Eig}(\rho,U,\psi)\cap V_0$;
11. $M_j,T_j\le K^d$ are $\mathcal O_K$-submodules satisfying
$$\varphi(M_j)=\operatorname{cut}_{\operatorname{Eig}(\rho,U,\psi)\cap V_0}M,\qquad \varphi(T_j)=X_4,$$
with $\varphi$ restricted to $\mathcal O_K$-scalars.

Then
$$\operatorname{idx}_w(M_j,T_j)
\le \bigl(E-v_w(\sigma)+v_w(|U|)\bigr)d
+\frac{r+\dim_K(Z)\,v_w(|U|)}{[P:U]}+\varepsilon,$$
where $|U|$ is embedded in $K$ and $[P:U]$ is the index of $U$ in $P$.
