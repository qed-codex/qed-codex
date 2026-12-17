---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ExistsOpenNormalOrderOf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central theme is the passage of finite order from a compact totally disconnected topological group to suitable open normal quotients, and the application of this passage to two arithmetic settings. First, every finite-order element keeps its exact order in some open normal quotient. Second, in a pro-$g$ group whose open normal subgroups all have $g$-power index, every finite-order element has $g$-power order. Third, in the layered cyclotomic-linear setting, the degree bound $2^{e+2}k<g-1$ forces every $g$-torsion subgroup of the relevant general linear group to be trivial.

<!-- lean: Formalism.FrobeniusOrbits.Stab.exists_open_normal_orderOf -->
**Theorem 1 (Exact order survives in an open normal quotient).** Let $G$ be a compact totally disconnected topological group, and let $x\in G$ have finite order. Then there exists an open normal subgroup $N\trianglelefteq G$ such that the image of $x$ in the quotient $G/N$ has the same order as $x$.

*Proof.* Write $n=\operatorname{ord}(x)$, so $n>0$. Consider the finite set

$$
S=\{x^{i}:0<i<n\}.
$$

It is closed because $G$ is totally disconnected (hence $T_1$) and $S$ is finite. The identity element does not belong to $S$: if $x^{i}=1$ with $0<i<n$, this contradicts the minimality of $n$ as the order of $x$. Hence $S^{c}$ is an open neighbourhood of the identity. By the standard profinite-group neighbourhood theorem, every open neighbourhood of the identity in a compact totally disconnected topological group contains an open normal subgroup; thus choose an open normal subgroup $N\subseteq S^{c}$.

Let $y=xN$ be the image of $x$ in $G/N$. Since the quotient map sends $x$ to $y$, the order of $y$ divides the order of $x$, so $\operatorname{ord}(y)\mid n$. In particular $\operatorname{ord}(y)\le n$. Suppose for contradiction that $\operatorname{ord}(y)<n$. Put $r=\operatorname{ord}(y)$. Then $r>0$, and $y^{r}=1$, so $x^{r}\in N$. Since $0<r<n$, we have $x^{r}\in S$, contradicting $N\subseteq S^{c}$. Therefore $\operatorname{ord}(y)=n$. This proves the theorem. $\square$

<!-- lean: Formalism.FrobeniusOrbits.hostProG -->
**Theorem 2 (Finite orders in a pro-$g$ group are $g$-powers).** Let $g$ be prime. Let $H$ be a compact totally disconnected topological group such that every open normal subgroup of $H$ has index $g^{u}$ for some natural number $u$. Then every finite-order element $z\in H$ has order $g^{v}$ for some natural number $v$.

*Proof.* Fix a prime $g$, such a group $H$, and a finite-order element $z\in H$. By Theorem 1, there is an open normal subgroup $K\trianglelefteq H$ such that the image $zK$ in $H/K$ has the same order as $z$. By the index hypothesis applied to $K$, there is $u$ with $[H:K]=g^{u}$. Since $K$ is normal, the quotient $H/K$ has cardinality $[H:K]=g^{u}$. The order of $zK$ divides the cardinality of the finite quotient $H/K$, hence $\operatorname{ord}(zK)\mid g^{u}$. Thus $\operatorname{ord}(z)\mid g^{u}$. Because $g$ is prime, every divisor of a power of $g$ is itself a power of $g$. Therefore $\operatorname{ord}(z)=g^{v}$ for some $v$. $\square$

We now turn to the arithmetic layer setting. For natural numbers $q,d$, the odd-prime condition means that $q$ and $d$ are distinct odd primes. For a number field $L$ and elements $\zeta,a,b\in L$, the layer condition for $(e+2,q,d)$ means that $\zeta$ is a primitive $2^{e+2}$-th root of unity, $a^2=-q$, $b^2=-d$, and $L=\mathbb Q(\zeta,a,b)$. The associated host field is $E=\mathbb Q(a,b,\zeta+\zeta^{-1})\subseteq L$. The odd-prime and layer conditions, together with the imported degree computation, give

$$
[E:\mathbb Q]=2^{e+2}.
$$

Consequently the $\mathbb Q$-vector space $E^{k}$ has dimension $2^{e+2}k$.

<!-- lean: Formalism.FrobeniusOrbits.hostStab -->
**Theorem 3 (Triviality of $g$-torsion subgroups in the layered setting).** Let $e,q,d$ be natural numbers with $q,d$ distinct odd primes, let $L$ be a number field, and let $\zeta,a,b\in L$ satisfy the layer condition for $(e+2,q,d,\zeta,a,b)$. Let $g$ be prime and let $k$ be a natural number with

$$
2^{e+2}k<g-1.
$$

Let $\Gamma\le \mathrm{GL}_{k}(E)$ be a subgroup of the general linear group over the associated field $E$. If every element of $\Gamma$ has order a power of $g$, then $\Gamma$ is the trivial subgroup.

*Proof.* We first record the following auxiliary fact.

**Auxiliary fact.** Under the degree bound $2^{e+2}k<g-1$, if $\delta\in\mathrm{GL}_{k}(E)$ satisfies $\delta^{g}=1$, then $\delta=1$.

Indeed, suppose $\delta^{g}=1$ and $\delta\neq1$. Let $M$ be the matrix representing $\delta$, and let $f$ be the $\mathbb Q$-linear endomorphism of $E^{k}$ given by $v\mapsto Mv$. Since $M^{g}=1$, we have $f^{g}=1$. Since $M\neq I$, also $f\neq I$. Let $P(T)\in\mathbb Q[T]$ be the minimal polynomial of $f$. Then $P\neq0$ and $P\mid T^{g}-1$. Because $g$ is prime,

$$
T^{g}-1=(T-1)\Phi_{g}(T),
$$

where $\Phi_{g}$ is the $g$-th cyclotomic polynomial. The polynomial $\Phi_{g}$ is irreducible over $\mathbb Q$ and has degree $g-1$.

If $\Phi_{g}\mid P$, then $\deg P\ge g-1$. On the other hand, the minimal polynomial divides the characteristic polynomial, whose degree is $\dim_{\mathbb Q}E^{k}=2^{e+2}k$. Hence $\deg P\le 2^{e+2}k$, contradicting $2^{e+2}k<g-1$.

If $\Phi_{g}\nmid P$, then irreducibility of $\Phi_{g}$ gives $\gcd(\Phi_{g},P)=1$. Since $P\mid (T-1)\Phi_{g}$, it follows that $P\mid T-1$. Thus $f$ satisfies $T-1$, so $f=I$, contradicting $f\neq I$. Therefore no such $\delta\neq1$ exists, proving the auxiliary fact.

Now let $\gamma\in\Gamma$. By hypothesis there is $w$ such that $\operatorname{ord}(\gamma)=g^{w}$. If $w=0$, then $\operatorname{ord}(\gamma)=1$, so $\gamma=1$. Suppose $w>0$, and write $w=t+1$. Set $\delta=\gamma^{g^{t}}$. Then

$$
\delta^{g}=\gamma^{g^{t+1}}=\gamma^{\operatorname{ord}(\gamma)}=1.
$$

By the auxiliary fact, $\delta=1$. But $g^{t}>0$ and $g^{t}<g^{t+1}=\operatorname{ord}(\gamma)$, since $g>1$. This contradicts the minimality of the order of $\gamma$. Hence $w=0$, so $\gamma=1$. Since $\gamma\in\Gamma$ was arbitrary, $\Gamma$ is trivial. $\square$
