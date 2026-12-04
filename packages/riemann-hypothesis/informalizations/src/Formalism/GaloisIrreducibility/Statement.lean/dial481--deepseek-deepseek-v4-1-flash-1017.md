---
module: "src/Formalism/GaloisIrreducibility/Statement.lean"
declarations: ["Formalism.GaloisIrreducibility.IsSubSum", "Formalism.GaloisIrreducibility.IsOrbit", "Formalism.GaloisIrreducibility.ResiduesLe", "Formalism.GaloisIrreducibility.BadResiduesOdd", "Formalism.GaloisIrreducibility.LPartBound", "Formalism.GaloisIrreducibility.CardGL", "Formalism.GaloisIrreducibility.PolarSpan", "Formalism.GaloisIrreducibility.OneNonUnit", "Formalism.GaloisIrreducibility.TwoAdicOddPower", "Formalism.GaloisIrreducibility.PowerPCycle", "Formalism.GaloisIrreducibility.PrimitiveOfPCycle", "Formalism.GaloisIrreducibility.JordanPrime", "Formalism.GaloisIrreducibility.PrimeToLPart", "Formalism.GaloisIrreducibility.PrimeToLShare"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e835169a88d2f3f538766c289a0dde5650b96024f6291811351de4f299aeadd9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 30, "undecided": 11, "verified": 14, "wrong": 5}
---

# Setting

The module lies in the namespace `Formalism.GaloisIrreducibility`, opens finite-set notation, and is a noncomputable section. There are no ambient variables or global hypotheses. Every declaration below is a definition of a proposition; D1 and D2 are predicates with parameters, while D3–D30 are closed propositions. D9 and D10 locally use classical logic. I write $v_l(n)$ for `padicValNat l n`, $|X|$ for finite cardinality, $\dim_K$ for `Module.finrank K`, and “roots” of a characteristic polynomial always means the multiset of roots with multiplicity. In parameter lists, typeclass assumptions are implicit; all other quantifiers/parameters are explicit unless marked otherwise. All type binders written as `Type` are in universe $0$; D2’s $\alpha$ is written `Type*`, so it lies in an arbitrary universe.

D1. `Formalism.GaloisIrreducibility.IsSubSum`

This defines a predicate on an explicit multiset $d$ of natural numbers and an explicit natural number $a$. It holds exactly when there exists a submultiset $s$ of $d$ whose sum is $a$.

D2. `Formalism.GaloisIrreducibility.IsOrbit`

This defines a predicate on an implicit type $\alpha$ in an arbitrary universe, an explicit self-map $f:\alpha\to\alpha$, and an explicit finite set $O\subseteq\alpha$. It holds exactly when: first, $f$ maps every element of $O$ into $O$; second, for every $x,y\in O$, there exists a natural $n$ such that the $n$-fold iterate $f^n(x)$ equals $y$.

D3. `Formalism.GaloisIrreducibility.PermInvSubSum`

This closed proposition states: for every explicit type $\alpha$ in universe $0$, with implicit assumptions that $\alpha$ is finite and has decidable equality, for every explicit permutation $\sigma$ of $\alpha$ and every explicit finite set $A\subseteq\alpha$, if $A$ is invariant under $\sigma$ in the forward sense that $\sigma(x)\in A$ for all $x\in A$, then $|A|$ is a subsum of the cycle-length multiset of $\sigma$, i.e. of the `parts` multiset of the permutation partition of $\sigma$.

D4. `Formalism.GaloisIrreducibility.PermSubSumInv`

This is the converse direction. For every explicit type $\alpha$ in universe $0$, with implicit finiteness and decidable equality, for every explicit permutation $\sigma$ of $\alpha$ and every explicit natural $a$, if $a$ is a subsum of the cycle-length multiset of $\sigma$, then there exists an explicit finite set $A\subseteq\alpha$ such that $A$ is forward invariant under $\sigma$ and $|A|=a$.

D5. `Formalism.GaloisIrreducibility.OrbitSubSum`

For explicit types $\alpha,\iota$ in universe $0$, an explicit map $f:\alpha\to\alpha$, an explicit family $O:\iota\to \mathrm{Finset}(\alpha)$, an explicit finite set $I\subseteq\iota$, and an explicit multiset $M'$ of elements of $\alpha$, assume: every $O_i$ with $i\in I$ is an orbit for $f$ in the sense of D2; $M'$ is a submultiset of the multiset sum $\sum_{i\in I} O_i$, where each $O_i$ is regarded as its underlying multiset; and mapping every element of $M'$ by $f$ gives back $M'$. Then there exists an explicit finite set $J\subseteq I$ such that the total multiplicity $|M'|$ equals $\sum_{j\in J}|O_j|$.

D6. `Formalism.GaloisIrreducibility.RestrictRoots`

Let $K,V$ be explicit types in universe $0$, with implicit assumptions that $K$ is a field, algebraically closed, $V$ is an additive commutative group and a finite-dimensional $K$-vector space. Let $\tau$ be an explicit $K$-linear endomorphism of $V$, $F$ an explicit $K$-linear equivalence $V\to V$, and $q$ an explicit natural. Assume $F(\tau(v))=\tau^q(F(v))$ for every $v\in V$. Then for every explicit $K$-submodule $W\le V$, every explicit proof $h_\tau$ that $W$ is $\tau$-invariant, and the explicit assumption that $W$ is $F$-invariant, the following conjunction holds: the root multiset of the characteristic polynomial of the restricted endomorphism $\tau|_W$ is a submultiset of the root multiset of the characteristic polynomial of $\tau$; and the multiset obtained from those restricted roots by raising each root to the $q$-th power is equal to itself.

D7. `Formalism.GaloisIrreducibility.LemmaA`

Let $K,V,\iota$ be explicit types in universe $0$, with $K$ an algebraically closed field and $V$ a finite-dimensional $K$-vector space. Let $\tau$ be an explicit endomorphism of $V$, $F$ an explicit linear equivalence $V\to V$, $q$ an explicit natural, $O:\iota\to\mathrm{Finset}(K)$ an explicit family of finite subsets of $K$, and $I$ an explicit finite set of indices. Assume: $F(\tau(v))=\tau^q(F(v))$ for all $v$; each $O_i$ with $i\in I$ is an orbit for the map $x\mapsto x^q$ on $K$; and the root multiset of the characteristic polynomial of $\tau$ equals the multiset sum $\sum_{i\in I}O_i$. Then for every explicit pair of submodules $W_1\le W_2$, if $W_1$ is $\tau$-invariant and $F$-invariant, and $W_2$ is $\tau$-invariant and $F$-invariant, there exists an explicit finite set $J\subseteq I$ such that

$$
\dim_K W_2-\dim_K W_1=\sum_{j\in J}|O_j|.
$$

The subtraction is natural-number subtraction.

D8. `Formalism.GaloisIrreducibility.Irred`

Let $K,V,P,\iota$ be explicit types in universe $0$, with $K$ an algebraically closed field and $V$ a finite-dimensional $K$-vector space. Let $\tau:P\to\mathrm{End}_K(V)$, $F:P\to(V\simeq_K V)$, $q:P\to\mathbb N$, $O:P\to\iota\to\mathrm{Finset}(K)$, and $I:P\to\mathrm{Finset}(\iota)$ be explicit families. Assume: for all $v,x$, $F_v(\tau_v(x))=\tau_v^{q_v}(F_v(x))$; for every $v$, each $O_{v,i}$ with $i\in I_v$ is an orbit for $x\mapsto x^{q_v}$; for every $v$, the root multiset of the characteristic polynomial of $\tau_v$ equals $\sum_{i\in I_v}O_{v,i}$; and for every natural $a$ with $1\le a$ and $2a\le \dim_K V$, there exists some $v$ such that $a$ is not a subsum of the multiset of cardinalities $\{|O_{v,i}|:i\in I_v\}$. Then every explicit submodule $W\le V$ that is invariant under every $\tau_v$ and every $F_v$ is either $0$ or $V$.

D9. `Formalism.GaloisIrreducibility.ShareBound`

This closed proposition uses classical logic. Let $\iota$ be an explicit type in universe $0$, with implicit finiteness and decidable equality. Let $T:\iota\to\mathrm{Type}$ be explicit, with each $T_v$ in universe $0$, and with implicit finiteness of every $T_v$. Let $w_v:T_v\to\mathbb R$, $\mu:\prod_{v\in\iota}T_v\to\mathbb R$, $K,c\in\mathbb R$, $P\subseteq\mathrm{Finset}(\iota)$ finite, $A\subseteq\mathbb N$ finite, and $\mathrm{bad}:\mathbb N\to\prod_{v\in\iota}T_v\to\mathrm{Prop}$ be explicit. Assume, in order: $0\le K$; $w_v(t)\ge0$ for all $v,t$; $\sum_{t\in T_v}w_v(t)\le1$ for every $v$; $\mu(x)\le K\prod_{v\in\iota}w_v(x_v)$ for every choice $x$; and for every $a\in A$, every $S\in P$, and every $v\in S$,

$$
\sum_{t\in T_v,\ \mathrm{bad}(a,v,t)} w_v(t)\le c.
$$

Then

$$
\sum_{\substack{x\in\prod_v T_v\\ \exists S\in P,\ \exists a\in A,\ \forall v\in S,\ \mathrm{bad}(a,v,x_v)}}
\mu(x)
\le
K\sum_{S\in P}\sum_{a\in A} c^{|S|}.
$$

D10. `Formalism.GaloisIrreducibility.ShareN`

This is the same kind of finite union-bound statement as D9, also using classical logic. Let $\iota,T,w,\mu,K,c,P,\mathrm{bad}$ be as in D9, and let $N,J$ be explicit naturals. Assume: $|P|\le2$; every $S\in P$ has $|S|=J$; $0\le K$; $0\le c$; $w_v(t)\ge0$; $\sum_{t\in T_v}w_v(t)\le1$ for every $v$; $\mu(x)\le K\prod_v w_v(x_v)$ for every $x$; and for every $a$ with $1\le a\le N/2$ in natural division, every $S\in P$, and every $v\in S$,

$$
\sum_{t\in T_v,\ \mathrm{bad}(a,v,t)} w_v(t)\le c.
$$

Then

$$
\sum_{\substack{x\in\prod_v T_v\\ \exists S\in P,\ \exists a\in[1,N/2],\ \forall v\in S,\ \mathrm{bad}(a,v,x_v)}}
\mu(x)
\le
N\cdot K\cdot c^J.
$$

D11. `Formalism.GaloisIrreducibility.ResiduesLe`

For all explicit naturals $l,j,D$, if $l$ is prime and $1\le D$, then the number of natural numbers $x$ with $0\le x<l^j$ and

$$
x^D\equiv 1 \pmod{l^j}
$$

is at most $2D$.

D12. `Formalism.GaloisIrreducibility.BadResiduesOdd`

For all explicit naturals $l,w$, if $l$ is prime, $l\ne2$, and $1\le w$, then the number of natural numbers $x$ with $0\le x<l^w$ and

$$
x^{l-1}\equiv 1 \pmod{l^w}
$$

is exactly $l-1$.

D13. `Formalism.GaloisIrreducibility.LPartBound`

For all explicit naturals $l,g,e$, if $l$ is prime, $l\nmid g$, and $1\le e$, then

$$
l^{v_l(g^e-1)}
\le
e\cdot l^{\,v_l\!\left(g^{\,\text{if }l=2\text{ then }2\text{ else }l-1}-1\right)}.
$$

Here $v_l(n)=\mathrm{padicValNat}(l,n)$, and all arithmetic is on natural numbers.

D14. `Formalism.GaloisIrreducibility.FewLargeParts`

For every explicit natural $n$, real $B$, and finite set $S\subseteq\mathbb N$, assume $1\le n$, $0<B$, every $l\in S$ is prime, $S$ is nonempty, and for every $l\in S$,

$$
B<l^{v_l(n)}
$$

with the right side regarded as a real number. Then $B^{|S|}<n$, again as a real inequality.

D15. `Formalism.GaloisIrreducibility.CardGL`

For every explicit type $K$ in universe $0$, with implicit assumptions that $K$ is a field, finite, and has decidable equality, and for every explicit natural $N$,

$$
|\mathrm{GL}_N(K)|\le |K|^{N^2}.
$$

Here $\mathrm{GL}_N(K)$ is the general linear group of $N\times N$ matrices over $K$.

D16. `Formalism.GaloisIrreducibility.PolarSpan`

Let $R,M$ be explicit types in universe $0$, with $R$ a commutative ring, $M$ an additive commutative group and an $R$-module. Let $I$ be an explicit ideal of $R$, $Q:M\to R$ an explicit function, $\beta:M\to_R M\to_R R$ an explicit $R$-bilinear form, and $V_0$ an explicit additive submonoid of $M$. Assume: for all $x,y\in V_0$,

$$
Q(x+y)-Q(x)-Q(y)=\beta(x,y);
$$

and there exist $x,y$ in the $R$-linear span of $V_0$ such that $\beta(x,y)\notin I$. Then there exists $v\in V_0$ such that $Q(v)\notin I$.

D17. `Formalism.GaloisIrreducibility.AltFormRank`

Let $F,L$ be explicit types in universe $0$, with $F$ a field and $L$ a finite-dimensional $F$-vector space. For every explicit submodules $S,S'\le L$, if $\dim_F S=\dim_F S'$, then there exists an explicit alternating $F$-bilinear form $\omega:L\to_F L\to_F F$, meaning $\omega(x,x)=0$ for every $x$, such that

$$
\dim_F S-1\le \dim_F \operatorname{range}(\omega|_{S\times S'}).
$$

Here $\omega|_{S\times S'}$ is the bilinear map obtained by restricting the first argument to $S$ and the second to $S'$, and its range is viewed as a submodule of the linear maps from $S'$ to $F$. The subtraction is natural-number subtraction.

D18. `Formalism.GaloisIrreducibility.OneNonUnit`

Let $R$ be an explicit type in universe $0$, with implicit assumptions that $R$ is a commutative ring and a local ring. Let $s$ be an explicit natural and $A$ an explicit $s\times s$ matrix over $R$. If

$$
s-1\le \operatorname{rank}(\overline A),
$$

where $\overline A$ is the matrix over the residue field obtained by applying the residue map of $R$ entrywise, then there exist explicit invertible matrices $P,Q\in\mathrm{GL}_s(R)$ and an explicit $d\in R$ such that

$$
P A Q
$$

is diagonal, with all diagonal entries equal to $1$ except possibly the entry indexed by the natural number $s-1$, which is $d$.

D19. `Formalism.GaloisIrreducibility.TwistNotIso`

Let $G,K$ be explicit types in universe $0$, with $G$ a group and $K$ a field. Let $n$ be an explicit natural, $\rho:G\to\mathrm{GL}_n(K)$ an explicit representation, and $\chi:G\to K^\times$ an explicit multiplicative character. If $n$ is odd and the order of $\chi$ is even, then there is no explicit $P\in\mathrm{GL}_n(K)$ such that for every $g\in G$,

$$
P\rho(g)P^{-1}=\chi(g)\rho(g)
$$

as $n\times n$ matrices over $K$, where $\chi(g)\in K^\times$ is viewed as an element of $K$.

D20. `Formalism.GaloisIrreducibility.Sah`

Let $G,R,V$ be explicit types in universe $0$, with $G$ a group, $R$ a commutative ring, and $V$ an $R$-module. Let $\rho$ be an explicit representation of $G$ on $V$ over $R$, $z\in G$, and $c\in R$. Assume $z$ is central in $G$, $c-1$ is a unit of $R$, and $\rho(z)(v)=c\cdot v$ for every $v\in V$. Then for every explicit function $f:G\to V$ satisfying the $1$-cocycle identity

$$
f(gh)=f(g)+\rho(g)(f(h))
$$

for all $g,h\in G$, there exists $m\in V$ such that

$$
f(g)=\rho(g)(m)-m
$$

for every $g\in G$.

D21. `Formalism.GaloisIrreducibility.TwoAdicOddPower`

For every explicit $u$ in the $2$-adic integers $\mathbb Z_2$ and every explicit natural $N$, if there exists $y\in\mathbb Z_2$ with $u+1=4y$, and if $N$ is odd, then there exists a unit $w\in\mathbb Z_2^\times$ such that

$$
u^N-1=2w
$$

in $\mathbb Z_2$.

D22. `Formalism.GaloisIrreducibility.PowerPCycle`

For every explicit type $\alpha$ in universe $0$, with implicit finiteness and decidable equality, every explicit permutation $\sigma$ of $\alpha$, and every explicit natural $p$, assume $p$ is prime, $p$ occurs in the cycle type of $\sigma$, and $|\alpha|<2p$. Then there exists an explicit natural $k$ such that $\sigma^k$ is a cycle and its support has cardinality $p$.

D23. `Formalism.GaloisIrreducibility.BlockPCycle`

For every explicit type $\alpha$ in universe $0$, with implicit finiteness and decidable equality, every explicit permutation $\sigma$, naturals $p,m$, and finite set $B$ of finite subsets of $\alpha$, assume: $p$ is prime; $\sigma$ is a cycle; the support of $\sigma$ has cardinality $p$; $|\alpha|<2p$; every block $b\in B$ has cardinality $m$; distinct blocks in $B$ are disjoint; the blocks in $B$ cover all of $\alpha$; and the image of every block under $\sigma$ is again a block in $B$. Then either $|B|=1$ or $m=1$.

D24. `Formalism.GaloisIrreducibility.PrimitiveOfPCycle`

For every explicit type $\alpha$ in universe $0$, with implicit finiteness and decidable equality, every explicit subgroup $G\le\mathrm{Sym}(\alpha)$, every explicit permutation $\sigma$, and every explicit natural $p$, assume: $p$ is prime; $\sigma\in G$; $\sigma$ is a cycle; the support of $\sigma$ has cardinality $p$; $|\alpha|<2p$; and the natural action of $G$ on $\alpha$ is pretransitive. Then the natural action of $G$ on $\alpha$ is preprimitive.

D25. `Formalism.GaloisIrreducibility.JordanPrime`

For every explicit type $\alpha$ in universe $0$, with implicit finiteness and decidable equality, every explicit subgroup $G\le\mathrm{Sym}(\alpha)$, every explicit permutation $\sigma$, and every explicit natural $p$, assume: $p$ is prime; $\sigma\in G$; $\sigma$ is a cycle; the support of $\sigma$ has cardinality $p$; $p+3\le|\alpha|$; and the natural action of $G$ on $\alpha$ is preprimitive. Then the alternating group on $\alpha$ is contained in $G$.

D26. `Formalism.GaloisIrreducibility.AltNotSolvable`

For every explicit type $\alpha$ in universe $0$, with implicit finiteness and decidable equality, if $5\le|\alpha|$, then the alternating group on $\alpha$ is not solvable.

D27. `Formalism.GaloisIrreducibility.NoSolvableTransitive`

For every explicit type $\alpha$ in universe $0$, with implicit finiteness and decidable equality, every explicit subgroup $G\le\mathrm{Sym}(\alpha)$, every explicit permutation $\sigma$, and every explicit natural $p$, assume: $p$ is prime; $\sigma\in G$; $p$ occurs in the cycle type of $\sigma$; $|\alpha|<2p$; $p+3\le|\alpha|$; and the natural action of $G$ on $\alpha$ is pretransitive. Then $G$ is not solvable.

D28. `Formalism.GaloisIrreducibility.BBAtMostThree`

For every explicit natural $g$, explicit natural $d$, and explicit finite set $S\subseteq\mathbb N$, assume $2\le g$, $1\le d$, every $l\in S$ is prime, and for every $l\in S$,

$$
g^{d/4}<l^{v_l(g^d-1)}
$$

as a real inequality, where $d/4$ is real division and the right side is the natural number $l^{v_l(g^d-1)}$ cast to $\mathbb R$. Then $|S|\le3$.

D29. `Formalism.GaloisIrreducibility.PrimeToLPart`

For every explicit naturals $l,g,d$, assume $l$ is prime, $2\le g$, and $1\le d$. Then both of the following hold:

$$
l\nmid g-1 \implies g-1\le \frac{g^d-1}{l^{v_l(g^d-1)}},
$$

where the division is natural-number division; and

$$
l\mid g-1 \implies l^{v_l(g^d-1)}\le 2d(g-1).
$$

D30. `Formalism.GaloisIrreducibility.PrimeToLShare`

For every explicit naturals $l,g,d$, assume $l$ is prime, $2\le g$, and $2\le d$. Then, as a real inequality,

$$
\frac{1}{\left(\dfrac{g^d-1}{l^{v_l(g^d-1)}}\right)}
\le
\frac{2d}{g},
$$

where the quantity in the denominator is the natural-number quotient $(g^d-1)/l^{v_l(g^d-1)}$, cast to $\mathbb R$.
