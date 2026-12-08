---
module: "src/Lib/GaloisRep/BaseChange/Defs.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3cb4d1759e9c0ca7a616ad9dc992e0cc27ce399821c5d18d6de4744a0b4190c2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 8, "verified": 7, "wrong": 2}
---

# Setting

All of the module lies in the namespace `New`. It has three sections. Every type variable is declared with `Type*`, so it lives in an arbitrary universe, and nothing is required to lie in `Type`. The module does not mark `twistedNorm` or the Prop-valued definitions noncomputable; the only noncomputable declarations are `New.U.mapEnd`, `New.baseChangeGf` and `New.galoisGf`.

**Section TwistedNorm.** Ambient variables:
- $G,R,n,M,\Gamma$ are types.
- $G$ is a group; $M$ and $\Gamma$ are monoids.
- $R$ is a commutative ring with a `StarRing` structure.
- $n$ is a finite type with decidable equality.
- $\tau : M\to^* M$ is a monoid homomorphism, $\sigma : R\to+* R$ is a ring homomorphism, and $p\in\mathbb N$.

Declarations rebind some of these names. The `StarRing R` instance is an ambient instance variable depending only on $R$. I take it to be carried as an extra, unused instance argument of `New.IsTameAtLevel`, since that definition mentions $R$ (this is an assumption about how Lean includes instance variables).

**Section MatchingPairDefs.** It opens the namespaces `Matrix`, `U`, `Function`. Ambient variables:
- $R,n,A$ are types; $R$ is a commutative ring with `StarRing`; $n$ is a finite type with decidable equality.
- $\sigma : R\to+* R$ is an implicit ring endomorphism.
- $h : \forall x,\ \sigma(\star x)=\star(\sigma x)$.
- $q\in\mathbb N$, $u\in R$, and $D\le R^\times$ is a subgroup.
- $\gamma\in U(1_{n\times n})$, and $P,z\in R[X]$.
- $j : A\to U(1)$, and $K\le U(1)$ is a subgroup.

Here $U(1)$ means `New.U` of the identity matrix in $\mathrm{Matrix}\ n\ n\ R$. This is the group of $g\in GL_n(R)$ with $g^{H}g=1$. Each declaration takes only the variables it mentions, in the order listed above.

**Section BaseChangePoints.** It opens `Nat`, `Function` and `NumberField`. Ambient variables:
- $E,E'$ are fields.
- $E$ and $E'$ are number fields, and $E'$ is a CM field (`IsCMField E'`).
- `Algebra E E'` is given.
- $n$ is a finite type with decidable equality.
- $\sigma\in\mathrm{Gal}(E'/E)$, i.e. an $E$-algebra automorphism of $E'$.

---

## D1. `New.twistedNorm`

Definition (it carries the attribute "local simp"). The parameters are the implicit type $M$ with `Monoid M`, and then the explicit arguments:
- a plain function $\tau : M\to M$ (this shadows the ambient homomorphism),
- $p:\mathbb N$,
- $\delta\in M$.

The value in $M$ is the ordered product over $i=0,\dots,p-1$ of the iterates:
$$\mathrm{twistedNorm}(\tau,p,\delta)=\delta\cdot\tau(\delta)\cdot\tau^{2}(\delta)\cdots\tau^{p-1}(\delta).$$
It is the product of the list $[\tau^{[i]}\delta]_{i<p}$ in increasing $i$. For $p=0$ it is $1$.

## D2. `New.twistedNorm_succ`

For $M$ a monoid, $\tau:M\to M$ any function, $p\in\mathbb N$ and $\delta\in M$:
$$\mathrm{twistedNorm}\ \tau\ (p+1)\ \delta=\mathrm{twistedNorm}\ \tau\ p\ \delta\cdot\tau^{[p]}\delta.$$
Proof: unfold `twistedNorm` and use the decomposition `List.range_add` of $\mathrm{range}(p+1)$ as $\mathrm{range}(p)$ followed by one more element. Then simplify.

## D3. `New.IsTameAtLevel`

A Prop-valued definition. The arguments are:
- $R$ (implicit) with `CommRing R`, plus the ambient `StarRing R` instance, unused (as noted in the Setting);
- $\sigma:R\to+*R$ (explicit);
- $p:\mathbb N$ (explicit);
- $m\in R$ (explicit).

`IsTameAtLevel σ p m` is the conjunction of five conditions:
1. $\sigma(m)=m$.
2. There is $e\in R$ with $m \mid \sum_{i<p}\sigma^i(e)-1$. Here $\sigma^i$ is the $i$-th power of $\sigma$ in the monoid of ring endomorphisms.
3. $\sigma^p=1$.
4. $0<p$.
5. For every $i$ with $0<i<p$ and every prime ideal $P$ of $R$: if $\sigma^i(x)-x\in P$ for all $x\in R$, then $m\in P$.

## D4. `New.IsProfiniteRing`

A Prop-valued definition with explicit arguments $R$ (any universe) and `CommRing R`. `IsProfiniteRing R` says: for every sequence $x:\mathbb N\to R$ there is a unique $L\in R$ such that for every natural number $M\ne0$, for $N$ along the hyperfilter on $\mathbb N$ (i.e. eventually in the hyperfilter), $(M:R)$ divides $x_N-L$.

## D5. `New.U.mapEnd`

A noncomputable abbreviation. Its arguments are the implicit ring endomorphism $\sigma:R\to+*R$ and the explicit hypothesis $h_\sigma:\forall x,\ \sigma(\star x)=\star(\sigma x)$. The ambient $R$, $n$ and their instances are implicit. The result is a monoid homomorphism
$$U(1_{n\times n}(R))\to^* U(1_{n\times n}(R)).$$
It is defined as `New.U.map` applied to $\sigma$, $h_\sigma$ and the proof `New.one_map_ringHom` that $\sigma$ applied entrywise to the identity matrix is the identity. So it applies $\sigma$ entrywise.

## D6. `New.twistedNorm_conj`

Let $G$ be a group, $\tau:G\to^*G$ a homomorphism, $p\in\mathbb N$, and $y\in G$ with $\tau^{[p]}y=y$. Let $\delta\in G$. Then
$$\mathrm{twistedNorm}\ \tau\ p\ (y^{-1}\delta\,\tau(y))=y^{-1}\,\mathrm{twistedNorm}\ \tau\ p\ \delta\;y.$$

Proof. First show by induction on $k$ that
$$\mathrm{twistedNorm}\ \tau\ k\ (y^{-1}\delta\tau y)=y^{-1}\,\mathrm{twistedNorm}\ \tau\ k\ \delta\;\tau^{[k]}y.$$
- The case $k=0$ is a simplification, both sides being $1$.
- For the step, first compute $\tau^{[k]}(y^{-1}\delta\tau y)=(\tau^{[k]}y)^{-1}\,\tau^{[k]}\delta\,\tau^{[k+1]}y$. This uses that iterates of a homomorphism respect products and inverses, and `Function.iterate_succ_apply`.
- Then rewrite with `New.twistedNorm_succ` on both sides, use the induction hypothesis, and finish by group-theoretic normalisation (the intermediate $\tau^{[k]}y$ terms cancel).

Finally specialise to $k=p$ and rewrite with $\tau^{[p]}y=y$.

## D7. `New.twistedNorm_mem`

Let $G$ be a group, $K\le G$ a subgroup (implicit), $\tau:G\to G$ a function and $p\in\mathbb N$. Suppose $\forall k\in K,\ \tau k\in K$, and let $\delta\in K$ (implicit). Then $\mathrm{twistedNorm}\ \tau\ p\ \delta\in K$.

Proof: unfold the definition to a list product. A list product of elements of a subgroup lies in the subgroup (`Subgroup.list_prod_mem`). Each factor $\tau^{[i]}\delta$ is in $K$, because $\tau$ maps $K$ to itself and hence so does every iterate (`Set.MapsTo.iterate`).

## D8. `New.map_twistedNorm`

Let $M$, $\Gamma$ be monoids, and $\sigma:M\to M$, $\tau:\Gamma\to\Gamma$ functions (implicit). Let $e:\Gamma\to^*M$ be a monoid homomorphism with $h_{comm}:\forall\delta,\ e(\tau\delta)=\sigma(e\delta)$, and $p\in\mathbb N$. Then for all $\delta\in\Gamma$,
$$e(\mathrm{twistedNorm}\ \tau\ p\ \delta)=\mathrm{twistedNorm}\ \sigma\ p\ (e\delta).$$

Proof: intersect with $\delta$ and first obtain $e(\tau^{[i]}\delta)=\sigma^{[i]}(e\delta)$ for all $i$, from `Function.Semiconj.iterate_right`. Then unfold `twistedNorm` and push $e$ through the list product (`map_list_prod`), the list map and composition.

## D9. `New.twistedNorm_succ'`

Let $M$ be a monoid, $\tau:M\to^*M$ the ambient monoid homomorphism and $p\in\mathbb N$ ambient. For $\delta\in M$:
$$\mathrm{twistedNorm}\ \tau\ (p+1)\ \delta=\delta\cdot\tau(\mathrm{twistedNorm}\ \tau\ p\ \delta).$$

Proof:
1. Show $\mathrm{twistedNorm}\ \tau\ (p+1)\ \delta=\delta\cdot\mathrm{twistedNorm}\ \tau\ p\ (\tau\delta)$. This follows by unfolding the definition, using `List.range_succ_eq_map` to peel off the first factor, and using iterate-succ.
2. Apply `New.map_twistedNorm` with $e=\tau$, $\sigma=\tau$ and the trivial commutation, to get $\tau(\mathrm{twistedNorm}\ \tau\ p\ \delta)=\mathrm{twistedNorm}\ \tau\ p\ (\tau\delta)$. Combine with step 1.

## D10. `New.IsRootQuotient`

An abbreviation, Prop-valued. The arguments are $\gamma\in U(1)$, $z\in R[X]$ and a matrix $a\in\mathrm{Matrix}\ n\ n\ R$, all explicit, in that order. The ambient $R$, $n$, instances and `StarRing R` are implicit. The statement is
$$a\cdot\big(z(\gamma)\big)^{H}=z(\gamma),$$
where $z(\gamma)$ is the polynomial $z$ evaluated (via `aeval`) at the matrix of $\gamma$, and $H$ is the conjugate transpose.

## D11. `New.IsNormRoot`

A Prop-valued definition. The explicit arguments, in order, are:
- $n$ (the index type) and $\sigma:R\to+*R$ (both made explicit by the declaration);
- $q\in\mathbb N$;
- $u\in R$;
- $D\le R^\times$;
- $P\in R[X]$;
- $z\in R[X]$.

The ambient $R$, the instances and `StarRing R` are implicit. `IsNormRoot n σ q u D P z` is the conjunction of two statements.

(a) $(1-u)\cdot z=(1-u)\cdot 1$ in $R[X]$.

(b) For every $\gamma\in U(1)$ whose matrix has characteristic polynomial $P$, both of the following hold.
- For every $m\in\mathbb N$ and every matrix $A\in\mathrm{Matrix}(\mathrm{Fin}\ m)(\mathrm{Fin}\ m)\ R$ with $P(A)=0$, the determinant $\det z(A)$ lies in the image of $D$ (as a submonoid) under the coercion of units $R^\times\to R$.
- `IsRootQuotient` holds for $\gamma$, for the polynomial $\mathrm{twistedNorm}\ (\mathrm{Polynomial.map}\ \sigma)\ q\ z$, and for the matrix $1+u\cdot(\gamma-1)$. Here $\gamma$ is read as its matrix, and the twisted norm is taken in the monoid $R[X]$ with $\tau=\mathrm{Polynomial.map}\ \sigma$.

## D12. `New.IsMatchingPair`

A Prop-valued definition. The explicit arguments, in order, are:
- $h:\forall x,\ \sigma(\star x)=\star(\sigma x)$;
- $q\in\mathbb N$ and $u\in R$;
- $D\le R^\times$;
- $j:A\to U(1)$;
- $K\le U(1)$;
- $f:A\to\mathbb C$;
- $\varphi:U(1)\to\mathbb C$.

The implicit arguments are $\sigma$, $R$, $n$, $A$ and the instances. `IsMatchingPair h q u D j K f φ` is the conjunction of two statements.

(1) For all $k\in K$ and $\delta\in U(1)$:
$$\varphi\big(k^{-1}\,\delta\,\mathrm{mapEnd}_h(k)\big)=\varphi(\delta).$$
Here $\mathrm{mapEnd}_h$ is `New.U.mapEnd h`.

(2) Let $S=j(\mathrm{supp} f)\ \cup\ \mathrm{twistedNorm}(\mathrm{mapEnd}_h,q)(\mathrm{supp}\varphi)$. For every $P$ in the image of $S$ under $g\mapsto$ (characteristic polynomial of the matrix of $g$) with $P^\sigma=P$, there is $z\in R[X]$ such that
- `IsNormRoot n σ q u D P z` holds, and
- for all $\gamma,a\in U(1)$ with $\mathrm{charpoly}(\gamma)=P$ and `IsRootQuotient γ (u • z)` (applied to the matrix of $a$), both of the following hold:
  - for every $g\in A$ with $j(g)=\gamma$ and $\mathrm{twistedNorm}(\mathrm{mapEnd}_h,q)(a)=\gamma$, we have $f(g)=\varphi(a)$;
  - for every $\delta\in U(1)$ with $\mathrm{twistedNorm}(\mathrm{mapEnd}_h,q)(\delta)=\gamma$ and $\varphi(\delta)\ne0$, we have $a^{-1}\delta\in K$.

Here $\mathrm{supp}$ is `Function.support`, and the twisted norm is taken in the group $U(1)$.

## D13. `New.CocyclesSplit`

A Prop-valued definition. The explicit arguments are $q\in\mathbb N$, $u\in R$, $K\le U(1)$, and a function $\tau:U(1)\to U(1)$. `CocyclesSplit q u K τ` says: for every $s\in K$ with $\mathrm{twistedNorm}\ \tau\ q\ s=1$, there exists $t\in K$ such that
- $(1-u)\cdot[t]=(1-u)\cdot 1$ as matrices, where $[t]$ denotes the matrix of $t$, and
- $u\cdot[t^{-1}s\,\tau(t)]=u\cdot 1$ as matrices.

## D14. `New.below_comap`

This is a simp lemma. The statement does not use the number-field or CM hypotheses, which are omitted; it needs only that $E,E'$ are fields and `Algebra E E'`. For $\sigma\in\mathrm{Gal}(E'/E)$ (explicit) and a finite place $u$ of $E'$ (explicit):
$$\big(\mathrm{FinPlace.comap}\ \sigma\ u\big)\text{ restricted below to }E=\mathrm{FinPlace.below}\ E\ u.$$
That is, `FinPlace.below E (FinPlace.comap σ u) = FinPlace.below E u`. Here $\sigma$ is viewed as a ring endomorphism of $E'$.

Proof: by definition of `below`, the left side is the pullback of $u$ along the composite $\sigma\circ\mathrm{algebraMap}_{E,E'}$ and the right side is the pullback along $\mathrm{algebraMap}_{E,E'}$. The two composites are equal because $\sigma$ is an $E$-algebra homomorphism (`AlgHom.comp_algebraMap`). Conclude by congruence of `FinPlace.comap` in its ring-homomorphism argument.

## D15. `New.bijective_pow_of_ne_one_of_prime_finrank`

The `IsCMField E'` hypothesis is omitted. The remaining hypotheses are, in order: the ambient fields $E,E'$, `NumberField E`, `NumberField E'`, `Algebra E E'`, `IsGalois E E'`, and `Fact` that $\mathrm{finrank}_E E'$ is prime. Then $\sigma\in\mathrm{Gal}(E'/E)$ (implicit) with $h_\sigma:\sigma\ne1$. Conclusion: the map
$$\mathrm{Fin}(\mathrm{finrank}_E E')\to\mathrm{Gal}(E'/E),\quad i\mapsto\sigma^{i}$$
is bijective.

Proof:
1. $|\mathrm{Gal}(E'/E)|=\mathrm{finrank}_E E'$, by `IsGalois.card_aut_eq_finrank`.
2. The order of $\sigma$ equals the finrank. Use `orderOf_eq_prime`: $\sigma^{|\mathrm{Gal}|}=1$ by `pow_card_eq_one'`, $\sigma\ne1$, and the order is prime.
3. Use `Nat.bijective_iff_injective_and_card`.
   - Injectivity: if $\sigma^i=\sigma^{i'}$ then $i=i'$, by `pow_injOn_Iio_orderOf`, since both indices are below the order.
   - The cardinalities agree: $\mathrm{card}(\mathrm{Fin}\ r)=r=|\mathrm{Gal}|$.

## D16. `New.baseChangeGf`

A noncomputable definition. Its hypotheses are the ambient ones, plus an additional `IsCMField E`. The type is a monoid homomorphism
$$G_f(E,n)\to^* G_f(E',n),$$
where `New.Gf E n` is the finite adelic unitary group $U(1_{n\times n}(\mathbb A_f(E)))$.

It is defined as `New.U.map` applied to the ring homomorphism $\mathrm{adeleMap}(\mathrm{algebraMap}_{E,E'}):\mathbb A_f(E)\to+*\mathbb A_f(E')$. Its other arguments are the compatibility with star, given by `New.adeleMap_star`, and the proof that this map sends the identity matrix to the identity matrix, given by `New.one_map_ringHom`. In effect it applies the adelic inclusion entrywise.

## D17. `New.galoisGf`

A noncomputable abbreviation. It takes $\sigma\in\mathrm{Gal}(E'/E)$ as an explicit argument, and the ambient hypotheses on $E,E',n$. It is a monoid homomorphism
$$G_f(E',n)\to^* G_f(E',n).$$
It is defined as `New.U.mapEnd` applied to the proof `New.adeleMap_star σ` that $\mathrm{adeleMap}(\sigma)$ commutes with star. So it applies the adelic automorphism $\mathrm{adeleMap}(\sigma)$ entrywise.
