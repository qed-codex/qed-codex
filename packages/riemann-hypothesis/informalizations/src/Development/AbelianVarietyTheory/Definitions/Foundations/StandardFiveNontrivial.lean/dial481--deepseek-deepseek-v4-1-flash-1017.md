---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/StandardFiveNontrivial.lean"
declarations: ["GlobalTheory.BadShare.PrimeOK", "GlobalTheory.BadShare.Basic.primeOK_example", "GlobalTheory.BadShare.Basic.mem_sqSet_one"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1e0601c51ebeefa7625e64165aa7d531d5d32b404ff8e1eccd961d16e4ced0c8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 80, "undecided": 72, "verified": 3, "wrong": 5}
---

# Setting

This module is a noncomputable section using classical logic, with `Polynomial` and `Classical` opened. All declarations live in the namespace `GlobalTheory.BadShare`; the later declarations from D23 onward additionally live in `GlobalTheory.BadShare.Basic`. The complex numbers are denoted by $\mathbb C$, and `starRingEnd ℂ` is complex conjugation. Unless otherwise stated, all group types $G,G'$, index types $\iota,\iota_1,\iota_2$, and complex representation spaces $M$ lie in `Type`, not in a higher universe.

Throughout, `ZMod g` is written $\mathbb Z/g\mathbb Z$, and an assumption `[Fact g.Prime]` means that $g$ is prime. The abbreviation

$$
G_{g,N}:=\operatorname{GL}(N,\mathbb Z/g\mathbb Z)
$$

is the group of invertible $N\times N$ matrices over $\mathbb Z/g\mathbb Z$. A `Representation ℂ G M` is a complex representation of $G$ on a complex vector space $M$. An `AddChar (ZMod g) ℂ` is an additive character of $\mathbb Z/g\mathbb Z$ with values in the multiplicative monoid $\mathbb C$. `FDRep ℂ G` is a finite-dimensional complex representation of $G$. `Module.finrank ℂ M` is the complex dimension of $M$. `Nat.card` denotes cardinality of a finite type or subtype.

The reference definitions `SamePart`, `BB`, `sqSet`, `degType`, `torusCard`, `mass`, `RootsApart`, `RootsAvoid`, `HasDiv`, `HasPrimeFactor`, `Good`, `goodSet`, `badBound`, `bb_iff`, `bb_of_dvd`, and `eq_of_pow_eq` are used as given and are not described here.

---

## D1. `GlobalTheory.BadShare.conv`

For an implicit finite group $G$ and explicit functions $a,b:G\to\mathbb C$, define

$$
(a*b)(x)=\sum_{y\in G} a(y)\,b(y^{-1}x)
$$

for every $x\in G$. This is a function $G\to\mathbb C$. The group $G$ and its group/finiteness instances are implicit; $a$ and $b$ are explicit.

## D2. `GlobalTheory.BadShare.op`

Let $G$ be an implicit finite group, let $M$ be an implicit complex vector space, and let $\rho:\ G\to \operatorname{End}_{\mathbb C}(M)$ be an explicit complex representation. For an explicit function $e:G\to\mathbb C$, define the linear operator

$$
\operatorname{op}_\rho(e)=\sum_{\gamma\in G} e(\gamma)\,\rho(\gamma)
$$

as an endomorphism of $M$.

## D3. `GlobalTheory.BadShare.rk`

With $G,M,\rho,e$ as in D2, define

$$
\operatorname{rk}_\rho(e)=\dim_{\mathbb C}\bigl(\operatorname{range}(\operatorname{op}_\rho(e))\bigr)
$$

as a natural number. The parameters $G,M,\rho,e$ are as in D2; $G,M$ and the instance arguments are implicit, while $\rho$ and $e$ are explicit.

## D4. `GlobalTheory.BadShare.IsProj`

For an implicit finite group $G$ and an explicit $e:G\to\mathbb C$, the predicate $IsProj(e)$ means

$$
e*e=e
$$

and, for every $x\in G$,

$$
e(x^{-1})=\overline{e(x)}.
$$

Here $*$ is the convolution from D1 and the bar is complex conjugation.

## D5. `GlobalTheory.BadShare.zc`

For an implicit finite group $G$ and an explicit function $\chi:G\to\mathbb C$, define

$$
zc(\chi)(\gamma)=\frac{\chi(1)}{|G|}\,\chi(\gamma^{-1}),
$$

where $|G|$ is the cardinality of $G$ regarded as a complex number.

## D6. `GlobalTheory.BadShare.eps`

For an implicit finite group $G$, an explicit predicate $S:G\to\mathrm{Prop}$, and an explicit function $\chi:G\to\mathbb C$, define $eps(S,\chi):G\to\mathbb C$ by

$$
eps(S,\chi)(\gamma)=
\begin{cases}
\dfrac{\chi(\gamma)^{-1}}{\operatorname{Nat.card}\{u:G\mid S(u)\}}, & S(\gamma)\text{ holds},\\[1.2ex]
0, & S(\gamma)\text{ does not hold}.
\end{cases}
$$

The cardinality is regarded as a complex number.

## D7. `GlobalTheory.BadShare.dirac`

For an implicit finite group $G$, define

$$
\operatorname{dirac}(\gamma)=
\begin{cases}
1, & \gamma=1,\\
0, & \gamma\ne 1.
\end{cases}
$$

This is the Dirac delta at the identity of $G$.

## D8. `GlobalTheory.BadShare.tens`

Let $\iota$ be an implicit finite index type and $G$ an implicit type. For an explicit function $e:\iota\to(G\to\mathbb C)$, define

$$
\operatorname{tens}(e):(\iota\to G)\to\mathbb C,\qquad
\operatorname{tens}(e)(\gamma)=\prod_{v\in\iota} e(v)(\gamma(v)).
$$

No group structure on $G$ is required.

## D9. `GlobalTheory.BadShare.tens2`

For implicit types $G,G'$ and explicit functions $a:G\to\mathbb C$, $b:G'\to\mathbb C$, define

$$
\operatorname{tens2}(a,b):G\times G'\to\mathbb C,\qquad
\operatorname{tens2}(a,b)(x,y)=a(x)b(y).
$$

No group structures are required.

## D10. `GlobalTheory.BadShare.GG`

For an explicit natural number $g$, an implicit instance saying $g$ is prime, and an explicit natural number $N$, define the abbreviation

$$
GG(g,N)=\operatorname{GL}(N,\mathbb Z/g\mathbb Z).
$$

Thus $GG(g,N)$ is the group of invertible $N\times N$ matrices over $\mathbb Z/g\mathbb Z$, living in `Type`.

## D11. `GlobalTheory.BadShare.IsUp`

For explicit natural numbers $g,N$, an implicit proof that $g$ is prime, and an explicit $u:GG(g,N)$, the predicate $IsUp(g,N,u)$ means:
- every diagonal entry of the underlying matrix is $1$;
- every entry strictly below the diagonal is $0$.

In formulas, writing $u_{ij}$ for the $(i,j)$-entry, $IsUp(u)$ holds exactly when

$$
u_{aa}=1\quad\text{for all }a,
\qquad
u_{ab}=0\quad\text{whenever }b<a.
$$

The indices $a,b$ range over $\operatorname{Fin}N$. The parameters $g,N,u$ are explicit; the prime proof is implicit.

## D12. `GlobalTheory.BadShare.Lev`

This is a structure depending on explicit $g,N$ with an implicit proof that $g$ is prime. Its fields, in order, are:
1. `sharp : Bool`, a Boolean flag;
2. `s : ℕ`;
3. `k : ℕ`;
4. `hk : s+k<N`, a proof;
5. `ψ : AddChar (ZMod g) ℂ`, an additive character;
6. `hψ : ψ≠1`, a proof that the character is nontrivial;
7. `co : Fin N → (ZMod g)ˣ`, a choice of a unit of $\mathbb Z/g\mathbb Z$ for each row index.

Thus an element $L$ of `Lev g N` consists of a Boolean flag, two natural numbers $s,k$ satisfying $s+k<N$, a nontrivial additive character of $\mathbb Z/g\mathbb Z$, and a row-indexed family of units.

## D13. `GlobalTheory.BadShare.Lev.Mem`

Let $L:Lev(g,N)$ and $u:GG(g,N)$ be explicit; here $g,N$ and the prime proof are implicit. The predicate $L.Mem(u)$ means both:
1. $IsUp(g,N,u)$ holds;
2. if $L.sharp=\mathrm{true}$, then for all $a,b:\operatorname{Fin}N$, whenever
   

$$
L.s\le a,\qquad a<L.s+L.k,\qquad b=L.s+L.k,
$$

   one has $u_{ab}=0$.
Here the comparisons are between the natural-number values of the `Fin N` indices. Thus when the flag is true, all entries in rows from $s$ to $s+k-1$ and column $s+k$ vanish.

## D14. `GlobalTheory.BadShare.Lev.Edge`

Let $L:Lev(g,N)$ and $a,b:\operatorname{Fin}N$ be explicit; $g,N$ are implicit. Write $a_{\mathbb N}$ and $b_{\mathbb N}$ for the corresponding natural numbers. The predicate $L.Edge(a,b)$ is defined piecewise.

If $L.sharp=\mathrm{true}$, then $L.Edge(a,b)$ holds exactly when either:

$$
b_{\mathbb N}=a_{\mathbb N}+1,\qquad
a_{\mathbb N}+1\ne L.s,\qquad
\neg\bigl(0<L.k\ \wedge\ a_{\mathbb N}+1=L.s+L.k\bigr),
$$

or

$$
a_{\mathbb N}+1=L.s,\qquad b_{\mathbb N}=L.s+L.k.
$$

If $L.sharp=\mathrm{false}$, then $L.Edge(a,b)$ holds exactly when

$$
b_{\mathbb N}=a_{\mathbb N}+1.
$$

## D15. `GlobalTheory.BadShare.Lev.chi`

Let $L:Lev(g,N)$ and $u:GG(g,N)$ be explicit; $g,N$ are implicit. Define

$$
L.chi(u)
=
L.\psi\!\left(
\sum_{a:\operatorname{Fin}N}\sum_{b:\operatorname{Fin}N}
\begin{cases}
(L.co(a))\cdot u_{ab}, & L.Edge(a,b),\\
0, & \text{otherwise}.
\end{cases}
\right).
$$

The inner sum is in $\mathbb Z/g\mathbb Z$, with $L.co(a)$ coerced from a unit to an element of $\mathbb Z/g\mathbb Z$. The result is a complex number.

## D16. `GlobalTheory.BadShare.Lev.e`

For $L:Lev(g,N)$ explicit and $g,N$ implicit, define

$$
L.e=eps(L.Mem,L.chi):GG(g,N)\to\mathbb C.
$$

Equivalently,

$$
L.e(u)=
\begin{cases}
\dfrac{(L.chi(u))^{-1}}{\operatorname{Nat.card}\{v:GG(g,N)\mid L.Mem(v)\}}, & L.Mem(u),\\[1.2ex]
0, & \text{otherwise}.
\end{cases}
$$

## D17. `GlobalTheory.BadShare.IsGeneric`

Let $g,N$ be implicit with $g$ prime, let $M$ be an implicit complex vector space, and let $\rho:GG(g,N)\to\operatorname{End}_{\mathbb C}(M)$ be an explicit representation. The predicate $IsGeneric(\rho)$ means that there exist:
- an element $L:Lev(g,N)$ with $L.sharp=\mathrm{false}$;
- a nonzero vector $x\in M$;

such that for every $u:GG(g,N)$, if $IsUp(g,N,u)$ holds, then

$$
\rho(u)x=L.chi(u)\,x.
$$

Thus a nonzero vector is a simultaneous eigenvector for all upper-unitriangular matrices, with eigenvalues given by the character $L.chi$.

## D18. `GlobalTheory.BadShare.IsSeries`

Let $g,N$ be implicit with $g$ prime, and let

$$
\tau:(\mathbb Z/g\mathbb Z)[X]\to(GG(g,N)\to\mathbb C)
$$

be explicit. The predicate $IsSeries(\tau)$ means:
1. the restriction of $\tau$ to the finite set $sqSet(g,N)$ is injective;
2. for every $f\in sqSet(g,N)$, there exists a finite-dimensional complex representation $V$ of $GG(g,N)$ such that:
   - $V$ is simple;
   - the character of $V$ equals $\tau(f)$;
   - the underlying representation $V.\rho$ is generic in the sense of D17;
   - the dimension formula
     

$$
\dim_{\mathbb C} V\cdot \operatorname{torusCard}(g,f)
     =
     \prod_{i=0}^{N-1}\bigl(g^{i+1}-1\bigr)
$$

     holds.

## D19. `GlobalTheory.BadShare.eGood`

Let $g,N$ be implicit with $g$ prime. Let $\iota$ be an implicit finite type, let $m$ be an implicit natural number, and let

$$
\tau:\iota\to(\mathbb Z/g\mathbb Z)[X]\to(GG(g,N)\to\mathbb C),
\qquad
ch:\iota\to(\operatorname{Fin}m\to(\mathbb Z/g\mathbb Z)^\times)
$$

be explicit. Define $eGood(\tau,ch):(\iota\to GG(g,N))\to\mathbb C$ by

$$
eGood(\tau,ch)(\gamma)
=
\sum_{F\in goodSet(g,N,ch)}
\operatorname{tens}_{v\in\iota}\bigl(zc(\tau(v)(F(v)))\bigr)(\gamma).
$$

Here $F$ ranges over the finite set $goodSet(g,N,ch)$ of functions $\iota\to(\mathbb Z/g\mathbb Z)[X]$, and $zc$ is applied with group $GG(g,N)$.

## D20. `GlobalTheory.BadShare.AllUnip`

Let $g,N$ be implicit with $g$ prime, let $\iota$ be an implicit type, and let $\gamma:\iota\to GG(g,N)$ be explicit. The predicate $AllUnip(\gamma)$ means that for every $v:\iota$, the matrix

$$
(\gamma(v))_{\mathrm{mat}}-1
$$

is nilpotent. Here $1$ is the identity matrix. No finiteness of $\iota$ is assumed.

## D21. `GlobalTheory.BadShare.CountAt`

Let $g_1,g_2,N$ be implicit natural numbers with implicit proofs that $g_1$ and $g_2$ are prime. Let $\iota_1,\iota_2$ be implicit finite types. Let $M$ be an implicit complex vector space, and let

$$
\rho:\ \bigl(\iota_1\to GG(g_1,N)\bigr)\times\bigl(\iota_2\to GG(g_2,N)\bigr)
\to \operatorname{End}_{\mathbb C}(M)
$$

be an explicit representation. Let $ep\in\mathbb R$ be explicit.

Write

$$
P=\bigl(\iota_1\to GG(g_1,N)\bigr)\times\bigl(\iota_2\to GG(g_2,N)\bigr).
$$

The predicate $CountAt(\rho,ep)$ means that there exists a real constant $c>0$ such that for every function $e:P\to\mathbb C$, if $IsProj(e)$ holds and if either

$$
\forall \gamma\in P,\ e(\gamma)\ne0\Rightarrow AllUnip(\gamma_1)
$$

or

$$
\forall \gamma\in P,\ e(\gamma)\ne0\Rightarrow AllUnip(\gamma_2),
$$

then

$$
\left|
(\operatorname{rk}_\rho(e):\mathbb R)-c\cdot \operatorname{Re}(e(1))
\right|
\le
ep\cdot \bigl(c\cdot \operatorname{Re}(e(1))\bigr).
$$

Here $1$ is the identity element of $P$, and `rk` is from D3.

## D22. `GlobalTheory.BadShare.PrimeOK`

For explicit natural numbers $g,q,d$, the predicate $PrimeOK(g,q,d)$ means:

$$
q\text{ is prime},\quad
d\text{ is prime},\quad
q\ne2,\quad
d\ne2,\quad
q\ne d,\quad
16\le\max(q,d),
$$

$$
16qd\mid (g-1),
\qquad
2^{12}\le g.
$$

All arithmetic is natural-number arithmetic.

---

## D23. `GlobalTheory.BadShare.Basic.mem_one`

For every $L:Lev(g,N)$, the identity matrix $1:GG(g,N)$ satisfies $L.Mem(1)$.

Proof: The identity is upper unitriangular, since its diagonal entries are $1$ and its below-diagonal entries are $0$. For the extra condition when $L.sharp=\mathrm{true}$, an entry in row $a$ and column $b=L.s+L.k$ has $a<L.s+L.k=b$, so the identity matrix entry is $0$. This uses the matrix identity entry formula and the inequality between the natural values of the `Fin N` indices.

## D24. `GlobalTheory.BadShare.Basic.mem_mul`

For every $L:Lev(g,N)$ and $u,w:GG(g,N)$, if $L.Mem(u)$ and $L.Mem(w)$, then $L.Mem(uw)$.

Proof: First one checks that the product of two upper-unitriangular matrices is upper unitriangular: in the product entry at $(a,a)$, only the middle index $a$ contributes; below the diagonal, every summand vanishes because either the first factor is below-diagonal or the second factor is below-diagonal. Then, for the extra condition in $L.Mem$, expand the product entry $(uw)_{ab}$ as a sum over $c$. If $c<a$, the first factor vanishes; if $c>b$, the second factor vanishes. For $a\le c\le b$, if $c<b$, the extra condition for $w$ at $(c,b)$ kills the term; if $c=b$, the extra condition for $u$ at $(a,c)$ kills the term. Hence the required entry of $uw$ is $0$.

## D25. `GlobalTheory.BadShare.Basic.entry_mul`

Let $L:Lev(g,N)$, let $u,w:GG(g,N)$, and assume $L.Mem(u)$ and $L.Mem(w)$. If $a,b:\operatorname{Fin}N$ satisfy $L.Edge(a,b)$, then

$$
(uw)_{ab}=u_{ab}+w_{ab}.
$$

Proof: From the edge relation one first gets $a<b$ (for both values of the sharp flag). Expanding $(uw)_{ab}$ as a sum over $c$, the only possible nonzero contributions are from $c=a$ and $c=b$. All other terms vanish: if $c<a$, use the below-diagonal vanishing of $u$; if $c>b$, use the below-diagonal vanishing of $w$; if $a<c<b$, use the extra $L.Mem$-condition for $w$ (or, in the non-sharp case, the contradiction $a<c<b=a+1$); and if $c=b$, use the extra condition for $u$ when applicable. The diagonal entries of $u$ and $w$ are $1$, so the two surviving terms add to $u_{ab}+w_{ab}$.

## D26. `GlobalTheory.BadShare.Basic.chi_mul`

For every $L:Lev(g,N)$ and $u,w:GG(g,N)$, if $L.Mem(u)$ and $L.Mem(w)$, then

$$
L.chi(uw)=L.chi(u)\,L.chi(w).
$$

Proof: Expand $L.chi(uw)$ as $L.\psi$ applied to the sum over edges of $L.co(a)(uw)_{ab}$. Use D25 to replace each edge entry $(uw)_{ab}$ by $u_{ab}+w_{ab}$. Distributing the multiplication gives the sum of the corresponding expressions for $u$ and for $w$. Applying the additive character converts the sum inside $L.\psi$ into the product of the two character values. Hence $L.chi(uw)=L.chi(u)L.chi(w)$.

## D27. `GlobalTheory.BadShare.Basic.mem_inv`

For every $L:Lev(g,N)$ and $u:GG(g,N)$, if $L.Mem(u)$, then $L.Mem(u^{-1})$.

Proof: First, by induction using D23 and D24, every positive power of $u$ satisfies $L.Mem$. Since $G_{g,N}$ is finite, $u$ has finite order, and

$$
u^{-1}=u^{\operatorname{orderOf}(u)-1}.
$$

The exponent is a natural number, so the power closure gives $L.Mem(u^{-1})$.

## D28. `GlobalTheory.BadShare.Basic.norm_chi`

For every $L:Lev(g,N)$ and $u:GG(g,N)$,

$$
\|L.chi(u)\|=1.
$$

Proof: $L.chi(u)$ is the value of the additive character $L.\psi$ at some element of $\mathbb Z/g\mathbb Z$. Every additive character into $\mathbb C$ has values of complex norm $1$, by `AddChar.norm_apply`.

## D29. `GlobalTheory.BadShare.Basic.chi_ne`

For every $L:Lev(g,N)$ and $u:GG(g,N)$,

$$
L.chi(u)\ne0.
$$

Proof: If $L.chi(u)=0$, then its norm would be $0$, contradicting D28, which says the norm is $1$.

## D30. `GlobalTheory.BadShare.Basic.chi_one`

For every $L:Lev(g,N)$,

$$
L.chi(1)=1.
$$

Proof: Apply D26 with $u=w=1$, using D23 to know $L.Mem(1)$. This gives $L.chi(1)=L.chi(1)L.chi(1)$. Since D29 says $L.chi(1)\ne0$, cancel one factor to obtain $L.chi(1)=1$.

## D31. `GlobalTheory.BadShare.Basic.chi_inv`

For every $L:Lev(g,N)$ and $u:GG(g,N)$, if $L.Mem(u)$, then

$$
L.chi(u^{-1})=(L.chi(u))^{-1}.
$$

Proof: Apply D26 to $u$ and $u^{-1}$, using D27 to know $L.Mem(u^{-1})$. This gives $L.chi(u)L.chi(u^{-1})=L.chi(1)=1$, by D30. Therefore $L.chi(u^{-1})$ is the inverse of $L.chi(u)$.

## D32. `GlobalTheory.BadShare.Basic.isProj_e`

For every $L:Lev(g,N)$, the function $L.e$ is a projection:

$$
IsProj(L.e).
$$

Proof: Let $S=L.Mem$ and let $C=\operatorname{Nat.card}\{u:GG(g,N)\mid S(u)\}$. The subtype is nonempty because $1\in S$ by D23, so $C\ne0$ as a complex number.

For the idempotence $L.e*L.e=L.e$, evaluate at $x$. If $x\notin S$, every summand vanishes: if $y\in S$ but $y^{-1}x\in S$, then closure under inverse (D27) and multiplication (D24) would put $x\in S$, contradiction. If $x\in S$, then for $y\in S$, D26 and D31 give

$$
L.chi(y)^{-1}L.chi(y^{-1}x)^{-1}
=
L.chi(x)^{-1}.
$$

There are $C$ choices of $y\in S$, and the denominator contributes $C^2$, so the sum equals $L.chi(x)^{-1}/C=L.e(x)$.

For the conjugation condition, if $x\in S$, then $x^{-1}\in S$ by D27, and D31 gives $L.chi(x^{-1})=L.chi(x)^{-1}$. Using D28, the inverse of a unit complex number is its conjugate, so $L.e(x^{-1})=\overline{L.e(x)}$. If $x\notin S$, then $x^{-1}\notin S$ by D27, and both sides are $0$.

## D33. `GlobalTheory.BadShare.Basic.levOfChar`

Let $g$ be an implicit prime, let $\psi$ be an explicit additive character of $\mathbb Z/g\mathbb Z$ with values in $\mathbb C$, let $h_\psi$ be an explicit proof that $\psi\ne1$, let $N,b,s,k$ be explicit natural numbers or Boolean, with $b:\mathrm{Bool}$, and let $h:s+k<N$. Define

$$
levOfChar(\psi,h_\psi,N,b,s,k,h)
$$

to be the element of $Lev(g,N)$ with:
- sharp flag $b$;
- first natural number $s$;
- second natural number $k$;
- proof field $h$;
- character field $\psi$;
- nontriviality proof $h_\psi$;
- all row units $co(i)$ equal to $1$.

## D34. `GlobalTheory.BadShare.Basic.levStandard`

For explicit natural numbers $g,N$, an implicit proof that $g$ is prime, explicit $b:\mathrm{Bool}$, explicit $s,k:\mathbb N$, and explicit $h:s+k<N$, define

$$
levStandard(g,N,b,s,k,h)
$$

to be the element of $Lev(g,N)$ obtained from D33 by taking $\psi$ to be the standard additive character of $\mathbb Z/g\mathbb Z$ and all row units equal to $1$. The required nontriviality proof uses injectivity of the standard character and the fact that $1\ne0$ in $\mathbb Z/g\mathbb Z$.

## D35. `GlobalTheory.BadShare.Basic.standard_edge_five`

Let $g$ be an implicit prime. For all $a,b:\operatorname{Fin}5$, for the standard level

$$
L=levStandard(g,5,\mathrm{true},1,2),
$$

one has

$$
L.Edge(a,b)
\iff
(a,b)=(0,3)\ \text{or}\ (a,b)=(1,2)\ \text{or}\ (a,b)=(3,4).
$$

Proof: Unfold the definitions of `Lev.Edge`, `levStandard`, and `levOfChar`; the sharp flag is true, $s=1$, $k=2$, and $N=5$. The resulting finite Boolean condition over pairs in $\operatorname{Fin}5$ is checked by decidable computation.

## D36. `GlobalTheory.BadShare.Basic.transv`

Let $g,N$ be implicit with $g$ prime. For explicit distinct indices $a,b:\operatorname{Fin}N$, with explicit proof $h:a\ne b$, define $transv(a,b,h)$ to be the unit of $GG(g,N)$ whose underlying matrix is the transvection matrix

$$
\operatorname{transvection}(a,b,1),
$$

i.e. the identity matrix plus the matrix unit $E_{a,b}$ with coefficient $1$. Its inverse is represented by the transvection matrix with coefficient $-1$. The unit axioms are proved using the formula for multiplying transvections with the same pair of distinct indices.

## D37. `GlobalTheory.BadShare.Basic.transv_apply`

For implicit prime $g$, implicit $N$, explicit distinct $a,b:\operatorname{Fin}N$ with $h:a\ne b$, and all $i,j:\operatorname{Fin}N$,

$$
(transv(a,b,h))_{ij}
=
\begin{cases}1,&i=j,\\0,&i\ne j\end{cases}
+
\begin{cases}1,&a=i\text{ and }b=j,\\0,&\text{otherwise}.\end{cases}
$$

Equivalently, the underlying matrix is the identity plus the matrix unit at $(a,b)$. Proof: Unfold `transv`, the transvection matrix, the identity matrix entry formula, and the single-entry formula, then simplify.

## D38. `GlobalTheory.BadShare.Basic.isUp_transv`

For implicit prime $g$, implicit $N$, and explicit $a,b:\operatorname{Fin}N$ with $a<b$,

$$
IsUp(g,N,transv(a,b,h))
$$

where $h$ is the proof $a\ne b$ obtained from $a<b$.

Proof: Use the entry formula D37. On the diagonal $i=i$, the matrix-unit term cannot contribute because it would require $a=i$ and $b=i$, contradicting $a<b$. Below the diagonal, $j<i$, the identity term is $0$; the matrix-unit term would require $a=i$ and $b=j$, which would give $b<a$, contradicting $a<b$. Hence all below-diagonal entries are $0$.

## D39. `GlobalTheory.BadShare.Basic.standard_five_nontrivial`

Let $g$ be an implicit prime and let

$$
L=levStandard(g,5,\mathrm{true},1,2).
$$

Then both of the following hold:
1. there exists $u:GG(g,5)$ such that $L.Mem(u)$ and $L.chi(u)\ne1$;
2. there exists $u:GG(g,5)$ such that $IsUp(g,5,u)$ holds but $L.Mem(u)$ does not hold.

Proof: For the first statement, take $u=transv(0,3)$. It is upper unitriangular by D38. The extra $L.Mem$-condition requires row $a$ with $1\le a<3$ and column $3$; the transvection has its only off-diagonal entry in column $3$ at row $0$, so all required entries vanish. Thus $L.Mem(u)$. To compute $L.chi(u)$, use D35: among the three edge pairs $(0,3),(1,2),(3,4)$, only $(0,3)$ contributes to the transvection, and its contribution is $1$. Hence $L.chi(u)=L.\psi(1)$. Since the standard additive character is nontrivial and primitive, $L.\psi(1)\ne1$.

For the second statement, take $u=transv(1,3)$. It is upper unitriangular because $1<3$. But the extra $L.Mem$-condition at row $1$, column $3$ requires the $(1,3)$-entry to be $0$, whereas the transvection has value $1$ there. Therefore $L.Mem(u)$ fails.

## D40. `GlobalTheory.BadShare.Basic.levGrp`

For every $L:Lev(g,N)$, the set

$$
\{u:GG(g,N)\mid L.Mem(u)\}
$$

is a subgroup of $GG(g,N)$. The subgroup structure uses:
- D23 for the identity;
- D24 for closure under multiplication;
- D27 for closure under inverses.

## D41. `GlobalTheory.BadShare.Basic.levChiHom`

For every $L:Lev(g,N)$, the function

$$
levGrp(L)\to\mathbb C,\qquad u\mapsto L.chi(u)
$$

is a monoid homomorphism from the subgroup $levGrp(L)$ to the multiplicative monoid $\mathbb C$. The identity law is D30, and multiplicativity on the subgroup is D26.

## D42. `GlobalTheory.BadShare.Basic.primeOK_example`

The statement is

$$
PrimeOK(6529,3,17)\ \wedge\ \operatorname{Nat.Prime}(6529).
$$

Proof: Expand $PrimeOK(6529,3,17)$. One checks that $3$ and $17$ are prime, both are different from $2$, $3\ne17$, $16\le\max(3,17)=17$, $16\cdot3\cdot17=816$ divides $6529-1=6528$, and $2^{12}=4096\le6529$. Also $6529$ is prime. All of these arithmetic facts are verified by numerical computation.

## D43. `GlobalTheory.BadShare.Basic.alg`

Let $G$ be an implicit finite group. For an explicit function $e:G\to\mathbb C$, define the element of the group algebra

$$
alg(e)=\sum_{\gamma\in G} e(\gamma)\,[\gamma]\in\mathbb C[G].
$$

Thus $alg$ sends a complex-valued function on $G$ to the corresponding formal linear combination of group elements.

## D44. `GlobalTheory.BadShare.Basic.coeff_alg`

For every $e:G\to\mathbb C$ and $x:G$,

$$
\operatorname{coeff}_x(alg(e))=e(x).
$$

Proof: Expand $alg(e)$ as a sum of single basis elements. The coefficient of $x$ in the sum is the sum of coefficients attached to single terms with group element $x$; all other single terms have coefficient $0$ at $x$. This leaves exactly $e(x)$.

## D45. `GlobalTheory.BadShare.Basic.alg_coeff`

For every $a\in\mathbb C[G]$,

$$
alg(x\mapsto \operatorname{coeff}_x(a))=a.
$$

Proof: Extensionality on group-algebra coefficients. For each $x$, the coefficient of the left side is, by D44, the coefficient of $a$ at $x$.

## D46. `GlobalTheory.BadShare.Basic.alg_injective`

The map

$$
alg:(G\to\mathbb C)\to\mathbb C[G]
$$

is injective.

Proof: If $alg(a)=alg(b)$, then for every $x$, D44 gives

$$
a(x)=\operatorname{coeff}_x(alg(a))=\operatorname{coeff}_x(alg(b))=b(x).
$$

Hence $a=b$ by function extensionality.

## D47. `GlobalTheory.BadShare.Basic.coeff_mul_eq_conv`

For every $a,b\in\mathbb C[G]$ and $x:G$,

$$
\operatorname{coeff}_x(ab)
=
conv\bigl(y\mapsto \operatorname{coeff}_y(a),\, y\mapsto \operatorname{coeff}_y(b)\bigr)(x).
$$

Proof: Use the standard coefficient formula for multiplication in the monoid algebra:

$$
\operatorname{coeff}_x(ab)=\sum_{y\in G}\operatorname{coeff}_y(a)\operatorname{coeff}_{y^{-1}x}(b).
$$

Since $G$ is finite, this finite sum is exactly the defining formula for convolution from D1.

## D48. `GlobalTheory.BadShare.Basic.alg_conv`

For every $a,b:G\to\mathbb C$,

$$
alg(conv(a,b))=alg(a)\,alg(b).
$$

Proof: Apply D47 to $alg(a)$ and $alg(b)$, and use D44 to identify coefficients with $a$ and $b$. Extensionality on coefficients then gives the equality.

## D49. `GlobalTheory.BadShare.Basic.alg_dirac`

The group-algebra element corresponding to the Dirac delta at the identity is the multiplicative identity:

$$
alg(dirac)=1\in\mathbb C[G].
$$

Proof: Compare coefficients at an arbitrary $x$. The coefficient of $alg(dirac)$ at $x$ is $dirac(x)$, which is $1$ if $x=1$ and $0$ otherwise. This is exactly the coefficient of the group-algebra identity at $x$.

## D50. `GlobalTheory.BadShare.Basic.op_eq_asAlgebraHom`

Let $G$ be an implicit finite group, $M$ an implicit complex vector space, $\rho$ an explicit representation of $G$ on $M$, and $e:G\to\mathbb C$ explicit. Then

$$
\operatorname{op}_\rho(e)=\rho.asAlgebraHom(alg(e)).
$$

Proof: Expand $alg(e)$ as a sum of single terms. The algebra homomorphism associated to $\rho$ sends the single term at $\gamma$ with coefficient $e(\gamma)$ to $e(\gamma)\rho(\gamma)$. Summing over $\gamma$ gives exactly $\operatorname{op}_\rho(e)$.

## D51. `GlobalTheory.BadShare.Basic.asAlgebraHom_eq_op`

With $G,M,\rho$ as above and an explicit $a\in\mathbb C[G]$,

$$
\rho.asAlgebraHom(a)=\operatorname{op}_\rho(x\mapsto \operatorname{coeff}_x(a)).
$$

Proof: Apply D50 to the coefficient function of $a$, then use D45 to identify $alg$ of that coefficient function with $a$.

## D52. `GlobalTheory.BadShare.Basic.op_conv`

For every representation $\rho$ and functions $a,b:G\to\mathbb C$,

$$
\operatorname{op}_\rho(conv(a,b))
=
\operatorname{op}_\rho(a)\operatorname{op}_\rho(b).
$$

Proof: Rewrite both sides using D50. By D48, $alg(conv(a,b))=alg(a)alg(b)$. Since `asAlgebraHom` is an algebra homomorphism, it sends the product to the product of the images. This gives the desired equality.

## D53. `GlobalTheory.BadShare.Basic.op_dirac`

For every representation $\rho$,

$$
\operatorname{op}_\rho(dirac)=1.
$$

Proof: Use D50, then D49 to rewrite $alg(dirac)$ as the group-algebra identity, and finally the fact that an algebra homomorphism sends $1$ to $1$.

## D54. `GlobalTheory.BadShare.Basic.conv_assoc`

For every $a,b,c:G\to\mathbb C$,

$$
conv(conv(a,b),c)=conv(a,conv(b,c)).
$$

Proof: Apply injectivity of $alg$ from D46. Using D48 repeatedly, it suffices to prove

$$
(alg(a)alg(b))alg(c)=alg(a)(alg(b)alg(c)),
$$

which is associativity of multiplication in the group algebra.

## D55. `GlobalTheory.BadShare.Basic.adj`

For any group $G$ and explicit $e:G\to\mathbb C$, define

$$
adj(e)(x)=\overline{e(x^{-1})}.
$$

The finiteness assumption from the surrounding section is not needed for this definition.

## D56. `GlobalTheory.BadShare.Basic.adj_adj`

For any group $G$ and explicit $e:G\to\mathbb C$,

$$
adj(adj(e))=e.
$$

Proof: Evaluate at $x$. The left side is $\overline{\overline{e((x^{-1})^{-1})}}$, and $(x^{-1})^{-1}=x$. Double complex conjugation is the identity, so the result is $e(x)$.

## D57. `GlobalTheory.BadShare.Basic.adj_conv`

For a finite group $G$ and explicit $a,b:G\to\mathbb C$,

$$
adj(conv(a,b))=conv(adj(b),adj(a)).
$$

Proof: Evaluate at $x$ and expand the convolution. Conjugation is additive and multiplicative, so the sum of products becomes the sum of the conjugated products. Reindex the sum by left multiplication by $x^{-1}$ (a bijection of $G$). After reindexing, the expression becomes the convolution of $adj(b)$ with $adj(a)$.

## D58. `GlobalTheory.BadShare.Basic.eq_zero_of_conv_adj`

For a finite group $G$ and $a:G\to\mathbb C$, if

$$
conv(a,adj(a))=0,
$$

then $a=0$.

Proof: Evaluate the convolution at the identity. This gives

$$
\sum_{y\in G} a(y)\overline{a(y)}=0.
$$

Each term is the squared complex norm of $a(y)$, hence a nonnegative real number. A sum of nonnegative real numbers is zero only if each term is zero. Therefore each $a(y)$ has norm zero, so $a(y)=0$ for every $y$.

## D59. `GlobalTheory.BadShare.Basic.alg_sub`

For a finite group $G$ and $a,b:G\to\mathbb C$,

$$
alg(a-b)=alg(a)-alg(b).
$$

Proof: Compare coefficients at an arbitrary $x$. By D44, the coefficient of the left side is $(a-b)(x)=a(x)-b(x)$, which is the difference of the coefficients of $alg(a)$ and $alg(b)$.

## D60. `GlobalTheory.BadShare.Basic.isProj_of_central`

Let $G$ be a finite group and $e:G\to\mathbb C$. Suppose:
1. $conv(e,e)=e$;
2. for every $a:G\to\mathbb C$, $conv(e,a)=conv(a,e)$.

Then $IsProj(e)$ holds.

Proof: Let $A=alg(e)$ and $B=alg(adj(e))$. From $e*e=e$ and D48, $A^2=A$. From D57 and $e*e=e$, one gets $(adj(e))*(adj(e))=adj(e)$, so $B^2=B$. The centrality assumption gives $BA=AB$. Let

$$
r=e-conv(e,adj(e)).
$$

Using D57 and D56, one checks that $adj(conv(e,adj(e)))=conv(e,adj(e))$. Then $adj(r)=adj(e)-conv(e,adj(e))$. In the group algebra, the corresponding element of $r$ is shown to be zero using the idempotence and commutativity relations above. Applying D46 (injectivity of $alg$) shows $r=0$. Hence $e=conv(e,adj(e))$. Then $adj(e)=e$, and evaluating $adj(e)$ gives $e(x^{-1})=\overline{e(x)}$. Therefore $e$ is a projection in the sense of D4.

## D61. `GlobalTheory.BadShare.Basic.conv_tens`

Let $\iota$ be a finite index type, let $G$ be a finite group, and let $a,b:\iota\to(G\to\mathbb C)$. Then

$$
conv(tens(a),tens(b))
=
tens(v\mapsto conv(a(v),b(v))).
$$

Proof: Evaluate both sides at a tuple $x$. Expand the convolution and the tensor product. Interchanging the sum over the group with the product over $\iota$, and using the product formula for a product of sums, the expression factors into the product over $v$ of the convolutions of $a(v)$ and $b(v)$.

## D62. `GlobalTheory.BadShare.Basic.conv_tens2`

Let $G,G'$ be finite groups, and let $a,a':G\to\mathbb C$, $b,b':G'\to\mathbb C$. Then

$$
conv(tens2(a,b),tens2(a',b'))
=
tens2(conv(a,a'),conv(b,b')).
$$

Proof: Evaluate at a pair $(x,y)$. Expand the convolution on the product group as a double sum over $G$ and $G'$. Distribute the product of sums, simplify products and inverses in the product group, and use ring commutativity to identify the result with the product of the two convolutions.

## D63. `GlobalTheory.BadShare.Basic.isProj_tens`

Let $\iota$ be a finite index type, $G$ a finite group, and $a:\iota\to(G\to\mathbb C)$. If $IsProj(a(v))$ holds for every $v:\iota$, then

$$
IsProj(tens(a)).
$$

Proof: For idempotence, D61 reduces $conv(tens(a),tens(a))$ to the tensor product of the functions $conv(a(v),a(v))$. Each equals $a(v)$ by the projection hypothesis. For the conjugation condition, evaluate at a tuple $x$. The inverse tuple has entries $x(v)^{-1}$, and the conjugation of a product is the product of the conjugations. The projection hypothesis for each $a(v)$ gives the required equality.

## D64. `GlobalTheory.BadShare.Basic.isProj_tens2`

Let $G,G'$ be finite groups, $a:G\to\mathbb C$, $b:G'\to\mathbb C$. If $IsProj(a)$ and $IsProj(b)$, then

$$
IsProj(tens2(a,b)).
$$

Proof: Use D62 for idempotence: the convolution of two `tens2` functions is the `tens2` of the two convolutions, which equal $a$ and $b$ by hypothesis. For the conjugation condition, evaluate at a pair $(x,y)$; inverses are taken componentwise and conjugation distributes over the product $a(x)b(y)$.

## D65. `GlobalTheory.BadShare.Basic.rk_eq_sum_trace`

Let $G$ be a finite group, $M$ a finite-dimensional complex vector space, $\rho$ a representation of $G$ on $M$, and $e:G\to\mathbb C$. If $conv(e,e)=e$, then

$$
(\operatorname{rk}_\rho(e):\mathbb C)
=
\sum_{\gamma\in G} e(\gamma)\operatorname{tr}(\rho(\gamma)).
$$

Proof: By D52, $\operatorname{op}_\rho(e)$ is idempotent because $e*e=e$. For an idempotent linear operator, the trace equals the dimension of its range. Thus $\operatorname{rk}_\rho(e)$ equals the trace of $\operatorname{op}_\rho(e)$. Expanding $\operatorname{op}_\rho(e)$ as $\sum_\gamma e(\gamma)\rho(\gamma)$ and using linearity of trace gives the displayed sum.

## D66. `GlobalTheory.BadShare.Basic.countAt_of_trace_eq_zero`

Let $g_1,g_2,N$ be natural numbers with $g_1,g_2$ prime, let $\iota_1,\iota_2$ be finite types, let $M$ be a finite-dimensional nontrivial complex vector space, and let

$$
\rho:\bigl(\iota_1\to GG(g_1,N)\bigr)\times\bigl(\iota_2\to GG(g_2,N)\bigr)
\to\operatorname{End}_{\mathbb C}(M)
$$

be a representation. Suppose that for every element $\gamma\ne1$ of the product group, if $AllUnip(\gamma_1)$ or $AllUnip(\gamma_2)$ holds, then

$$
\operatorname{tr}(\rho(\gamma))=0.
$$

Then

$$
CountAt(\rho,0)
$$

holds.

Proof: Take $c=\dim_{\mathbb C}M$, which is positive because $M$ is nontrivial and finite-dimensional. Let $e$ be a projection satisfying one of the two unipotent support conditions. By D65,

$$
\operatorname{rk}_\rho(e)=\sum_{\gamma} e(\gamma)\operatorname{tr}(\rho(\gamma)).
$$

For $\gamma\ne1$, either $e(\gamma)=0$, or the support condition gives the relevant unipotence and the hypothesis makes the trace zero. Hence only the identity term survives:

$$
\operatorname{rk}_\rho(e)=e(1)\operatorname{tr}(\rho(1))=e(1)\dim_{\mathbb C}M.
$$

Taking real parts gives exactly the inequality for $CountAt$ with error $0$.

## D67. `GlobalTheory.BadShare.Basic.regFn`

For an explicit finite group $G$, define the regular representation of $G$ on the complex vector space $G\to\mathbb C$. An element $\gamma\in G$ acts by

$$
(\gamma\cdot f)(x)=f(\gamma^{-1}x).
$$

The representation laws are verified by extensionality and associativity of multiplication in $G$.

## D68. `GlobalTheory.BadShare.Basic.op_reg`

For a finite group $G$ and $e,f:G\to\mathbb C$,

$$
\operatorname{op}_{regFn(G)}(e)(f)=conv(e,f).
$$

Proof: Evaluate both sides at $x$. The operator $\operatorname{op}(e)$ is the sum over $\gamma$ of $e(\gamma)$ times the regular action of $\gamma$. The regular action sends $f$ to the function $x\mapsto f(\gamma^{-1}x)$. Thus the value at $x$ is

$$
\sum_{\gamma} e(\gamma)f(\gamma^{-1}x),
$$

which is exactly $conv(e,f)(x)$.

## D69. `GlobalTheory.BadShare.Basic.trace_op_reg`

For a finite group $G$ and $e:G\to\mathbb C$,

$$
\operatorname{trace}_{\mathbb C}\bigl(\operatorname{op}_{regFn(G)}(e)\bigr)
=
|G|\,e(1).
$$

Proof: Use the standard basis of $G\to\mathbb C$ indexed by $G$. By D68, the diagonal matrix coefficient at the basis element $x$ is the value of $conv(e,\delta_x)$ at $x$, where $\delta_x$ is the basis vector at $x$. This value is $e(1)$. Hence every diagonal entry is $e(1)$, and summing over the $|G|$ basis elements gives $|G|e(1)$.

## D70. `GlobalTheory.BadShare.Basic.rk_reg`

For a finite group $G$, $e:G\to\mathbb C$, if $conv(e,e)=e$, then

$$
(\operatorname{rk}_{regFn(G)}(e):\mathbb C)=|G|\,e(1).
$$

Proof: By D52, $\operatorname{op}(e)$ is idempotent. For an idempotent operator, trace equals rank. D69 computes the trace as $|G|e(1)$, giving the result.

## D71. `GlobalTheory.BadShare.Basic.countAt_reg`

Let $g_1,g_2,N$ be natural numbers with $g_1,g_2$ prime, and let $\iota_1,\iota_2$ be finite types. For the regular representation of the product group

$$
P=\bigl(\iota_1\to GG(g_1,N)\bigr)\times\bigl(\iota_2\to GG(g_2,N)\bigr),
$$

one has

$$
CountAt(regFn(P),0).
$$

Proof: Take $c=|P|$, which is positive. For any projection $e:P\to\mathbb C$, D70 gives

$$
\operatorname{rk}_{regFn(P)}(e)=|P|\,e(1).
$$

Taking real parts gives equality with $c\cdot \operatorname{Re}(e(1))$, so the error term with $ep=0$ is satisfied. The unipotent support condition is irrelevant.

## D72. `GlobalTheory.BadShare.Basic.isProj_dirac`

For every finite group $G$,

$$
IsProj(dirac).
$$

Proof: For idempotence, evaluate $conv(dirac,dirac)$ at $x$. In the sum over $y$, only $y=1$ contributes, leaving $dirac(x)$. For the conjugation condition, $dirac(x^{-1})=dirac(x)$ because both are $1$ exactly when $x=1$, and the value is real, so it equals its complex conjugate.

## D73. `GlobalTheory.BadShare.Basic.finrank_pos_of_countAt`

Let $g_1,g_2,N$ be natural numbers with $g_1,g_2$ prime, let $\iota_1,\iota_2$ be finite types, let $M$ be a complex vector space, let

$$
\rho:\bigl(\iota_1\to GG(g_1,N)\bigr)\times\bigl(\iota_2\to GG(g_2,N)\bigr)
\to\operatorname{End}_{\mathbb C}(M)
$$

be a representation, and let $ep\in\mathbb R$. If $ep<1$ and $CountAt(\rho,ep)$ holds, then

$$
0<\dim_{\mathbb C}M.
$$

Proof: Apply $CountAt$ to the Dirac delta $e=dirac$, which is a projection by D72. Its support is contained in the identity, so either unipotent condition is satisfied. Since $\operatorname{op}_\rho(dirac)=1$, its range is all of $M$, hence $\operatorname{rk}_\rho(dirac)=\dim_{\mathbb C}M$. The $CountAt$ inequality becomes

$$
|\dim M-c|\le ep\,c
$$

for some $c>0$. If $\dim M=0$, this gives $c\le ep\,c$, hence $1\le ep$, contradicting $ep<1$. Therefore $\dim M>0$.

## D74. `GlobalTheory.BadShare.Basic.not_isSeries_zero`

Let $g$ be an implicit prime and let $\tau:(\mathbb Z/g\mathbb Z)[X]\to(GG(g,0)\to\mathbb C)$. Then

$$
\neg IsSeries(\tau).
$$

Proof: Suppose $IsSeries(\tau)$. Since $1\in sqSet(g,0)$, the defining property of `IsSeries` gives an element $L:Lev(g,0)$ that is generic. But every `Lev(g,0)` has a field $hk:s+k<0$, which is impossible. Contradiction.

## D75. `GlobalTheory.BadShare.Basic.lineRep`

Let $g,N$ be implicit with $g$ prime, and let

$$
\chi:(\mathbb Z/g\mathbb Z)^\times\to\mathbb C^\times
$$

be an explicit multiplicative character. Define a one-dimensional complex representation of $GG(g,N)$ on $\mathbb C$ by letting a matrix $\gamma$ act as multiplication by the scalar

$$
\chi(\det \gamma)\in\mathbb C^\times\subseteq\mathbb C.
$$

The representation laws hold because the determinant is multiplicative, $\chi$ is a homomorphism, and scalar multiplication on $\mathbb C$ is associative.

## D76. `GlobalTheory.BadShare.Basic.char_lineRep`

With $g,N,\chi$ as in D75 and an explicit $\gamma:GG(g,N)$,

$$
\operatorname{character}\bigl(FDRep.of(lineRep(\chi))\bigr)(\gamma)
=
\chi(\det\gamma),
$$

where the right side is regarded as a complex number.

Proof: The representation space is one-dimensional and $\gamma$ acts by the scalar $\chi(\det\gamma)$ times the identity. The trace of a scalar multiple of the identity on a one-dimensional space is that scalar.

## D77. `GlobalTheory.BadShare.Basic.mem_sqSet_one`

Let $g$ be an implicit prime and let $f\in(\mathbb Z/g\mathbb Z)[X]$. If

$$
f\in sqSet(g,1),
$$

then

$$
f=X+C(f(0))
\qquad\text{and}\qquad
f(0)\ne0,
$$

where $C(f(0))$ is the constant polynomial with coefficient $f(0)$.

Proof: Unfold the definition of $sqSet(g,1)$. Membership means $f$ arises from a one-term tuple $c:\operatorname{Fin}1\to\mathbb Z/g\mathbb Z$ as

$$
X^1+\sum_{i:\operatorname{Fin}1} C(c(i))X^i,
$$

is squarefree, and has nonzero constant coefficient. The sum has only the $i=0$ term, so it is the constant polynomial $C(c(0))$. Hence $f=X+C(c(0))$. Comparing constant coefficients gives $c(0)=f(0)$, so $f=X+C(f(0))$. The filter condition gives $f(0)\ne0$.

## D78. `GlobalTheory.BadShare.Basic.exists_isSeries_one`

Let $g$ be an implicit prime. For $N=1$, there exists a function

$$
\tau:(\mathbb Z/g\mathbb Z)[X]\to(GG(g,1)\to\mathbb C)
$$

such that $IsSeries(\tau)$ holds.

Proof: Choose a multiplicative character from $(\mathbb Z/g\mathbb Z)^\times$ to $\mathbb C^\times$ using enough roots of unity. For a polynomial $f$, define a unit $u(f)$ to be $1$ if $f(0)=0$, and otherwise the unit with underlying value $f(0)$. Let

$$
\tau(f)=\operatorname{character}\bigl(FDRep.of(lineRep(\chi\circ u(f)))\bigr).
$$

Injectivity on $sqSet(g,1)$: If $\tau(f)=\tau(f')$, evaluate at scalar matrices. This gives equality of the chosen characters on all units, hence $u(f)=u(f')$. By D77, $f$ and $f'$ are both $X+C(\text{their constant term})$, and the constant terms are nonzero and equal, so $f=f'$.

For $f\in sqSet(g,1)$, take the one-dimensional representation from D75 and D76. It is simple because its character has norm one. Its character is $\tau(f)$ by construction. It is generic: take the standard level with sharp flag false, $s=0$, $k=0$. On $GG(g,1)$, every upper-unitriangular matrix is the identity, so the required eigenvector is $1\in\mathbb C$, and the eigenvalue is $L.chi(1)=1$. Finally, by D77, $f=X+C(f(0))$ is linear and monic, so its normalized factorization has one factor of degree $1$. Thus $torusCard(g,f)=g-1$, and the product over $i=0$ to $0$ of $g^{i+1}-1$ is also $g-1$. The dimension equation holds.

## D79. `GlobalTheory.BadShare.Basic.isNilpotent_of_isUp`

Let $g,N$ be implicit with $g$ prime, and let $u:GG(g,N)$. If $IsUp(g,N,u)$, then

$$
u_{\mathrm{mat}}-1
$$

is nilpotent.

Proof: The matrix $A=u_{\mathrm{mat}}-1$ has zero diagonal, because $u$ has diagonal entries $1$. It is strictly upper triangular, because below the diagonal $u$ has entries $0$ and the identity matrix has no below-diagonal entries. Therefore its characteristic polynomial is $X^N$. By the Cayley–Hamilton theorem, $A^N=0$. Hence $A$ is nilpotent.

## D80. `GlobalTheory.BadShare.Basic.allUnip_of_tens_e`

Let $g,N$ be implicit with $g$ prime, let $\iota$ be a finite type, let $L:\iota\to Lev(g,N)$, let $\gamma:\iota\to GG(g,N)$, and suppose

$$
\operatorname{tens}\bigl(v\mapsto (L(v)).e\bigr)(\gamma)\ne0.
$$

Then

$$
AllUnip(\gamma)
$$

holds.

Proof: The tensor product is a finite product. Since it is nonzero, every factor $(L(v)).e(\gamma(v))$ is nonzero. For a fixed $v$, if $L(v).Mem(\gamma(v))$ failed, then by the definition of $e=eps(L.Mem,L.chi)$, the value $(L(v)).e(\gamma(v))$ would be $0$. Hence $L(v).Mem(\gamma(v))$ holds. In particular, $IsUp(g,N,\gamma(v))$ holds. By D79, $\gamma(v)_{\mathrm{mat}}-1$ is nilpotent. Therefore $AllUnip(\gamma)$ holds for every $v$.
