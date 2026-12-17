---
module: "src/Formalism/GL3MeanSquares/RationalMatrixPrimeOrderBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module states ten named propositions without proving them; each definition below packages a mathematical condition as a proposition rather than proving it here. The main propositions are a prime-order bound for rational matrices, a logarithmic ratio bound, two uniformizer-twisted length comparisons for submodules, and an operator-chain bound for iterated lattice maps. The remaining propositions record a tableau exponent bound, a complex unit-modulus identity, preservation of a ramified vanishing condition under a kernel transform, a Cauchy–Schwarz equality criterion, and an integrality condition on an orbit.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.RationalMatrixPrimeOrderBound -->
**Definition 1 (Rational prime-order bound).** This proposition asserts that for every natural number $d$ and every prime $p$, every rational $d\times d$ matrix $A$ satisfying
$$A^p=I_d,\qquad A\neq I_d$$
satisfies $p\le d+1$.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.LogRatioAtMostOne -->
**Definition 2 (Logarithmic ratio bound).** This proposition asserts that for every integer $\nu\ge 3$,
$$\frac{\log(\nu-1)}{\nu-2}\le 1,$$
where $\log$ is the real logarithm.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.LemmaC_twist -->
**Definition 3 (Twisted length comparison).** Let $R$ be a commutative domain that is a discrete valuation ring, let $\varpi\in R$ be irreducible, and let $M$ be an $R$-module. Let $S,B\le M$ be submodules, let $U,D:M\to M$ be $R$-linear endomorphisms, and let $e,b\in\mathbb N$. Assume that
1. $\varpi^b S\subseteq B$,
2. $U(B)\subseteq S$,
3. $D(S)\subseteq B$,
4. $U(Ds)=\varpi^e s$ for every $s\in S$,
5. $S$ is a free and finite $R$-module.

Then
$$
\operatorname{len}_R\!\left(S/(S\cap \varpi^b U(S))\right)
\le
\operatorname{len}_R\!\left(B/(B\cap \varpi^b S)\right)
+ e\,\operatorname{rank}_R S,
$$
where $\varpi^b U(S)$ denotes the image of $S$ under the map $x\mapsto \varpi^b U(x)$, and the intersections are taken in $M$ and identified with submodules of $S$ and $B$.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.LemmaC_twist_ram -->
**Definition 4 (Ramified twisted length comparison).** Let $R'$ be a commutative domain that is a discrete valuation ring, let $\varpi'\in R'$ be irreducible, and let $M'$ be an $R'$-module. Let $P,S',B'\le M'$ be submodules, let $U',D':M'\to M'$ be $R'$-linear endomorphisms, and let $e',b'\in\mathbb N$. Assume that
1. $\varpi'^{b'}S'\subseteq B'$,
2. $U'(B')\subseteq S'$,
3. $D'(S')\subseteq B'$,
4. $U'(P)\subseteq P$,
5. $D'(P)\subseteq P$,
6. if $\varpi'x\in P$, then $x\in P$, for every $x\in M'$,
7. $U'(D's)=\varpi'^{e'}s$ for every $s\in S'\cap P$,
8. $S'$ is a free and finite $R'$-module.

Then
$$
\operatorname{len}_{R'}\!\left((S'\cap P)/((S'\cap P)\cap \varpi'^{b'}U'(S'\cap P))\right)
\le
\operatorname{len}_{R'}\!\left(B'/(B'\cap \varpi'^{b'}S')\right)
+ e'\,\operatorname{rank}_{R'}S',
$$
where $\varpi'^{b'}U'(S'\cap P)$ denotes the image of $S'\cap P$ under the map $x\mapsto \varpi'^{b'}U'(x)$.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.TableauExponentRange -->
**Definition 5 (Tableau exponent range).** Let $\lambda$ be a Young diagram and let $\mathcal T$ be a semistandard Young tableau of shape $\lambda$. For every natural number $k$, the number of cells of $\lambda$ whose tableau entry equals $k$ is at most the length of the first row of $\lambda$.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.ConjRatioPowUnitModulus -->
**Definition 6 (Unit modulus of a conjugate ratio).** For every nonzero complex number $z$ and every natural number $g$,
$$
\left|\left(\frac{z}{\overline z}\right)^g\right|=1
$$
and
$$
(|z|^2)^g\left(\frac{z}{\overline z}\right)^g=z^{2g},
$$
where $|z|^2$ is regarded as a complex number in the second identity.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.HeckeKernelPreservesRamified -->
**Definition 7 (Preservation of a ramified vanishing condition).** Let $N$ be a positive integer, let $a,a'$ be natural dimensions, let $\beta$ be a complex-valued function on $a'\times a$ matrices over $\mathbb Z/N\mathbb Z$, and let $\phi$ be a complex-valued function on vectors in $(\mathbb Z/N\mathbb Z)^a$. Define the kernel transform
$$
(K_\beta\phi)(\xi)
=
\sum_{\eta\in \operatorname{Mat}_{a'\times a}(\mathbb Z/N\mathbb Z)}
\beta(\eta)\,\phi(\xi\eta),
$$
where $\xi$ is a row vector in $(\mathbb Z/N\mathbb Z)^{a'}$ and $\xi\eta$ is the usual row-vector times matrix product. If for every $f\in(\mathbb Z/N\mathbb Z)^a$,
$$
\sum_{\zeta\in(\mathbb Z/N\mathbb Z)^\times}\phi(\zeta f)=0,
$$
then for every row vector $\xi\in(\mathbb Z/N\mathbb Z)^{a'}$,
$$
\sum_{\zeta\in(\mathbb Z/N\mathbb Z)^\times}(K_\beta\phi)(\zeta\xi)=0.
$$
Here $\zeta$ acts on vectors by entrywise scalar multiplication.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.LatticeColumnOperatorBound -->
**Definition 8 (Lattice column operator bound).** Let $O$ be a commutative ring, let $L$ be a field, and let $L$ be an $O$-algebra. Let $(M_i)_{i\ge 0}$ be a sequence of abelian groups, each equipped with compatible $O$-module and $L$-module structures. Let $S_i\le M_i$ be $O$-submodules, let $E_i:M_i\to M_i$ be $L$-linear endomorphisms, and let $G_i:M_i\to M_{i+1}$ be $L$-linear maps. Let $c_i\in L^\times$ be units, let $\omega\in O$, and let $e_8,w_i\in\mathbb N$. Assume that, for every $i$,
$$
E_{i+1}\circ G_i=c_i\,(G_i\circ E_i),
$$
that for every $s\in S_i$,
$$
\omega^{e_8}E_{i+1}(G_i(s))\in S_{i+1},
$$
and that for every $i$ there exists $r_i\in O$ such that
$$
\operatorname{alg}(r_i)=c_i^{-1}\operatorname{alg}(\omega)^{w_i}
$$
in $L$, where $\operatorname{alg}:O\to L$ is the algebra structure map. Write
$$
G^{(m)}=G_{m-1}\circ\cdots\circ G_0:M_0\to M_m
$$
for $m\ge 1$, with $G^{(0)}=\operatorname{id}_{M_0}$. Then for every $m\in\mathbb N$ and every $s\in S_0$,
$$
\omega^{\,m e_8+\sum_{j=0}^{m-1}(m-j)w_j}
\cdot G^{(m)}\!\left(E_0^m(s)\right)\in S_m,
$$
where $E_0^m$ denotes the $m$-fold iterate of $E_0$, and the sum is empty when $m=0$.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.CauchySchwarzUnitModulus -->
**Definition 9 (Cauchy–Schwarz unit modulus criterion).** Let $V$ be a normed complex inner product space, let $u,v\in V$, let $\rho>0$ be real, and let $\epsilon\in\mathbb C$. Assume that
$$
\lVert u\rVert^2=\frac1\rho,
\qquad
\lVert v\rVert^2=\frac1\rho.
$$
Then
$$
\left\lVert \rho\,\langle u,v\rangle\right\rVert\le 1,
$$
where $\rho$ is regarded as a complex scalar. Moreover, if $\epsilon=1$ or $\epsilon=-1$ and
$$
\rho\,\langle u,v\rangle=\epsilon,
$$
then $v=\epsilon u$.

<!-- lean: Formalism.HermitianLattices.RamifiedHeckeModels.ImprimitiveOrbitCondition -->
**Definition 10 (Imprimitive orbit condition).** Let $q$ be a prime, let $n$ be a natural number, let $f=(f_j)$ be a vector in $\mathbb F_q^n$, let $t=(t_j)$ be a vector in $\mathbb Z^n$, and let $x=(x_j)$ be a vector in $\mathbb Q^n$. Assume that
$$
\sum_j f_j t_j=1
$$
in $\mathbb F_q$, that for every integer vector $\ell=(\ell_j)\in\mathbb Z^n$ satisfying
$$
\sum_j f_j \ell_j=0
$$
in $\mathbb F_q$, one has
$$
\sum_j x_j \ell_j\in\mathbb Z
$$
inside $\mathbb Q$, and that there exists $h\in\mathbb Z$ such that
$$
q\sum_j x_j t_j=h
$$
in $\mathbb Q$ and $h\equiv 1\pmod q$. Then not every $x_j$ is an integer, while for every $j$ the product $q x_j$ is an integer.
