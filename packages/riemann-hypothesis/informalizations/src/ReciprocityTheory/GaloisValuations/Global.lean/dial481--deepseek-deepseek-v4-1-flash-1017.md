---
module: "src/ReciprocityTheory/GaloisValuations/Global.lean"
declarations: ["ReciprocityTheory.Gal.cycZ"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6b7fa844a7151f56736d027ced90f31991bee1e62fcc795f45e1dfbf24ac0923", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 43, "undecided": 31, "verified": 1, "wrong": 11}
---

# Setting

The module is a `noncomputable section` in the namespace `ReciprocityTheory.Gal`. It opens `NumberField`, `IsDedekindDomain`, `Pointwise`, and `Formalism.ConjugateSelfDual`.

Throughout, $F$ and $\Omega$ are fields with $F$ a number field and $\Omega$ an $F$-algebra. More precisely, $F,\Omega$ are universe-polymorphic types, with `[Field F]`, `[NumberField F]`, `[Field Ω]`, and `[Algebra F Ω]`. No declaration forces any type to lie in a specific universe rather than an arbitrary universe.

Write

$$
G(F,\Omega)=\operatorname{Aut}_F(\Omega),
$$

the group of $F$-algebra automorphisms of $\Omega$. For a valuation subring $A$ of $\Omega$, $A.valuation$ is its valuation, and $A.decompositionSubgroup(F)$ is its decomposition subgroup in $G(F,\Omega)$. For a height-one prime $v$ of $\mathcal O_F$, write

$$
\mathfrak p_v=v.\mathrm{asIdeal},\qquad 
N(v)=\operatorname{normV}(v)=\#(\mathcal O_F/\mathfrak p_v).
$$

Say that $A$ lies over $v$, written `IsPlaceOver A v`, when

$$
A.valuation(\iota(x))<1 \iff x\in \mathfrak p_v
$$

for every $x\in\mathcal O_F$, where $\iota:\mathcal O_F\to\Omega$ is induced by the algebra map $F\to\Omega$.

The inertia set is

$$
\operatorname{Inertia}(A)
=
\{\sigma\in A.decompositionSubgroup(F)\mid
\forall x,\ A.valuation(x)\le 1\Rightarrow
A.valuation(\sigma x-x)<1\}.
$$

For $q\in\mathbb N$, $\operatorname{IsFrob}(A,q,\sigma)$ means

$$
\sigma\in A.decompositionSubgroup(F)
$$

and for every $x\in\Omega$ with $A.valuation(x)\le 1$,

$$
A.valuation(\sigma x-x^q)<1.
$$

The reference cyclotomic character $\operatorname{cyc}_{F,\Omega,l}$ maps $G(F,\Omega)$ to the units of $\overline{\mathbb Q}_l=\operatorname{PadicAlgCl}_l$, and $\operatorname{cycZ}_{F,\Omega,l}$ maps $G(F,\Omega)$ to $\mathbb Z_l^\times$. Also $\operatorname{red}_r:\mathbb Z_l\to\mathbb Z/l^r\mathbb Z$ denotes reduction modulo $l^r$.

In declarations D19–D28, $S$ is a set of height-one primes of $\mathcal O_F$. In declarations where indicated, the extra assumption `[IsAlgClosure F Ω]` is in force. Whenever $l$ is said to be prime, this means the typeclass assumption `[Fact l.Prime]` is present.

---

## D1. `ReciprocityTheory.Gal.Dec`

For a valuation subring $A$ of $\Omega$, the definition `Dec A` is the subgroup of $G(F,\Omega)$ equal to the decomposition subgroup $A.decompositionSubgroup(F)$. The parameter $A$ is explicit; $F$ and $\Omega$ are ambient implicit parameters.

---

## D2. `ReciprocityTheory.Gal.mem_Dec`

For $A$ and $\sigma\in G(F,\Omega)$,

$$
\sigma\in \operatorname{Dec}(A)
\iff
\sigma\cdot A=A,
$$

where the action is the pointwise action of automorphisms on valuation subrings. The proof is by definition.

---

## D3. `ReciprocityTheory.Gal.apply_mem_iff_of_mem_Dec`

Let $A$ be a valuation subring, let $\sigma\in G(F,\Omega)$, and assume

$$
h_\sigma:\sigma\in \operatorname{Dec}(A).
$$

Then for every $x\in\Omega$,

$$
\sigma x\in A \iff x\in A.
$$

Indeed, $h_\sigma$ gives $\sigma\cdot A=A$. The pointwise membership equivalence

$$
\sigma x\in \sigma\cdot A \iff x\in A
$$

then becomes the stated equivalence after replacing $\sigma\cdot A$ by $A$.

---

## D4. `ReciprocityTheory.Gal.valuation_lt_one_iff'`

For a valuation subring $A$ of $\Omega$ and $y\in\Omega$,

$$
A.valuation(y)<1
\iff
y\in A\ \text{and}\ (y=0\ \text{or}\ y^{-1}\notin A).
$$

The proof separates the case $y=0$, where both sides are immediate, from $y\ne 0$. In the nonzero case it uses the equivalence between $A.valuation(y)\le 1$ and $y\in A$, together with the criterion for $1<A.valuation(y)$ in terms of $y^{-1}\notin A$.

---

## D5. `ReciprocityTheory.Gal.valuation_apply_lt_one_iff`

Let $A$ be a valuation subring, let $\sigma\in G(F,\Omega)$, and assume

$$
h_\sigma:\sigma\in \operatorname{Dec}(A).
$$

Then for every $y\in\Omega$,

$$
A.valuation(\sigma y)<1
\iff
A.valuation(y)<1.
$$

The proof rewrites both sides using D4, uses that $(\sigma y)^{-1}=\sigma(y^{-1})$, applies D3 to both $y$ and $y^{-1}$, and uses injectivity of $\sigma$ for the zero condition.

---

## D6. `ReciprocityTheory.Gal.mul_inv_apply`

For $\sigma\in G(F,\Omega)$ and $x\in\Omega$,

$$
\sigma\big((\sigma^{-1})x\big)=x.
$$

The proof uses multiplication of algebra automorphisms, inverse cancellation, and the identity automorphism.

---

## D7. `ReciprocityTheory.Gal.Ine`

For a valuation subring $A$ of $\Omega$, the definition `Ine A` is the subgroup of $G(F,\Omega)$ whose underlying set is $\operatorname{Inertia}(A)$. Thus $\sigma\in \operatorname{Ine}(A)$ exactly when

$$
\sigma\in A.decompositionSubgroup(F)
$$

and for every $x\in\Omega$ with $A.valuation(x)\le 1$,

$$
A.valuation(\sigma x-x)<1.
$$

The subgroup laws are verified as follows: the identity lies in the decomposition subgroup and fixes every $x$; closure under products uses the identity

$$
(\sigma\tau)x-x=\sigma(\tau x-x)+(\sigma x-x)
$$

together with D5 and the additive inequality for valuations; closure under inverses uses the identity

$$
\sigma^{-1}x-x=-\sigma\big(\sigma^{-1}x-\sigma^{-1}x\big)
$$

and the decomposition-subgroup action on the valuation-one locus.

---

## D8. `ReciprocityTheory.Gal.mem_Ine`

For $A$ and $\sigma\in G(F,\Omega)$,

$$
\sigma\in \operatorname{Ine}(A)
\iff
\sigma\in \operatorname{Inertia}(A).
$$

This is by definition.

---

## D9. `ReciprocityTheory.Gal.Ine_le_Dec`

For every valuation subring $A$,

$$
\operatorname{Ine}(A)\le \operatorname{Dec}(A).
$$

Indeed, an element of $\operatorname{Ine}(A)$ belongs to $\operatorname{Inertia}(A)$, whose first component is membership in the decomposition subgroup.

---

## D10. `ReciprocityTheory.Gal.conj_mem_Ine`

Let $g,\sigma\in G(F,\Omega)$. Assume

$$
g\in \operatorname{Dec}(A)
\quad\text{and}\quad
\sigma\in \operatorname{Ine}(A).
$$

Then

$$
g\sigma g^{-1}\in \operatorname{Ine}(A).
$$

The proof first notes that the decomposition subgroup is closed under the displayed conjugation. For the inertia inequality, take $x$ with $A.valuation(x)\le 1$, put $y=g^{-1}x$, and use D3 to get $A.valuation(y)\le 1$. Then

$$
(g\sigma g^{-1})x-x
=
g(\sigma y-y).
$$

Using D5 for $g\in \operatorname{Dec}(A)$, the desired valuation inequality follows from the inertia inequality for $\sigma$ at $y$.

---

## D11. `ReciprocityTheory.Gal.normal_Ine_subgroupOf`

For every valuation subring $A$,

$$
(\operatorname{Ine}(A)).subgroupOf(\operatorname{Dec}(A))
$$

is a normal subgroup of $\operatorname{Dec}(A)$. The proof takes $n$ in this subgroup and $g\in \operatorname{Dec}(A)$, rewrites the subgroup-membership condition, and applies D10 to show $g n g^{-1}\in \operatorname{Ine}(A)$.

---

## D12. `ReciprocityTheory.Gal.cycZ`

For a prime $l$, the definition

$$
\operatorname{cycZ}_{F,\Omega,l}:G(F,\Omega)\longrightarrow \mathbb Z_l^\times
$$

is the monoid homomorphism obtained by composing the cyclotomic character of $\Omega$ at $l$ with the action homomorphism

$$
G(F,\Omega)\longrightarrow \operatorname{Aut}(\Omega).
$$

The parameters $F$ and $\Omega$ are explicit in this definition, and $l$ is an explicit prime parameter.

---

## D13. `ReciprocityTheory.Gal.cyc_eq_map_cycZ`

For a prime $l$ and $\sigma\in G(F,\Omega)$,

$$
\operatorname{cyc}_{F,\Omega,l}(\sigma)
=
\operatorname{Units.map}\Big(
\mathbb Z_l \to \overline{\mathbb Q}_l
\Big)
\big(\operatorname{cycZ}_{F,\Omega,l}(\sigma)\big),
$$

where the ring map $\mathbb Z_l\to \overline{\mathbb Q}_l$ is the composite of the coefficient embedding $\mathbb Z_l\hookrightarrow \mathbb Q_l$ and the algebra map $\mathbb Q_l\to \operatorname{PadicAlgCl}_l$. The proof is definitional.

---

## D14. `ReciprocityTheory.Gal.continuous_cycZ`

For a prime $l$, the function

$$
\operatorname{cycZ}_{F,\Omega,l}:G(F,\Omega)\to \mathbb Z_l^\times
$$

is continuous. The proof is the continuity of the cyclotomic character supplied by the reference theorem `cyclotomicCharacter.continuous`.

---

## D15. `ReciprocityTheory.Gal.cycMod`

For a prime $l$ and $r\in\mathbb N$, the definition

$$
\operatorname{cycMod}_{F,\Omega,l,r}:G(F,\Omega)\longrightarrow
(\mathbb Z/l^r\mathbb Z)^\times
$$

is the monoid homomorphism obtained by reducing $\operatorname{cycZ}_{F,\Omega,l}$ modulo $l^r$ using the ring homomorphism

$$
\operatorname{PadicInt.toZModPow}(r):\mathbb Z_l\to \mathbb Z/l^r\mathbb Z
$$

and then inducing on units. The parameters $F,\Omega,l,r$ are explicit.

---

## D16. `ReciprocityTheory.Gal.IsCC`

For $c\in G(F,\Omega)$, the proposition `IsCC c` means that there exists a ring homomorphism

$$
j:\Omega\longrightarrow \mathbb C
$$

such that for every $x\in\Omega$,

$$
j(c x)=\overline{j(x)},
$$

where the bar denotes complex conjugation. No further condition on $j$ is imposed.

---

## D17. `ReciprocityTheory.Gal.placeOf`

For a height-one prime $v$ of $\mathcal O_F$, the definition

$$
\operatorname{placeOf}_\Omega(v)
$$

is a valuation subring of $\Omega$ chosen by classical choice as an $A$ satisfying `IsPlaceOver A v`, with default the top valuation subring if no such $A$ exists. The parameter $\Omega$ is explicit, and $v$ is explicit. Later, D36 shows that the chosen $A$ always satisfies the condition under the ambient assumptions.

---

## D18. `ReciprocityTheory.Gal.frobOf`

For a height-one prime $v$ of $\mathcal O_F$, the definition

$$
\operatorname{frobOf}_\Omega(v)
$$

is an element of $G(F,\Omega)$ chosen by classical choice as a $\sigma$ satisfying

$$
\operatorname{IsFrob}(\operatorname{placeOf}_\Omega(v),N(v),\sigma),
$$

with default the identity automorphism if no such $\sigma$ exists. The parameter $\Omega$ is explicit, and $v$ is explicit. Later, D39 shows that the chosen $\sigma$ satisfies this condition under the additional assumption `[IsAlgClosure F Ω]`.

---

## D19. `ReciprocityTheory.Gal.NS`

Let $S$ be a set of height-one primes of $\mathcal O_F$. The definition

$$
\operatorname{NS}_\Omega(S)
$$

is the topological closure in $G(F,\Omega)$ of the normal closure of the subgroup generated by all inertia subgroups $\operatorname{Inertia}(A)$, where $v\notin S$ and $A$ ranges over valuation subrings of $\Omega$ satisfying `IsPlaceOver A v`. Equivalently, it is the topological closure of

$$
\operatorname{normalClosure}\left(
\bigcup_{v\notin S}\ \bigcup_{\substack{A\\ \operatorname{IsPlaceOver}(A,v)}}
\operatorname{Inertia}(A)
\right).
$$

The parameter $\Omega$ is explicit, and $S$ is explicit.

---

## D20. `ReciprocityTheory.Gal.normal_NS`

For every set $S$ of height-one primes, the subgroup $\operatorname{NS}_\Omega(S)$ is normal in $G(F,\Omega)$. The proof unfolds the definition and uses that the topological closure of a normal subgroup is normal.

---

## D21. `ReciprocityTheory.Gal.isClosed_NS`

For every set $S$ of height-one primes, the subset

$$
\operatorname{NS}_\Omega(S)\subseteq G(F,\Omega)
$$

is closed. The proof uses that a subgroup is closed after taking its topological closure.

---

## D22. `ReciprocityTheory.Gal.GS`

For a set $S$ of height-one primes, the abbreviation

$$
\operatorname{GS}_\Omega(S)
$$

is the quotient group

$$
G(F,\Omega)/\operatorname{NS}_\Omega(S).
$$

The parameter $\Omega$ is explicit, and $S$ is explicit.

---

## D23. `ReciprocityTheory.Gal.toGS`

For a set $S$, the definition

$$
\operatorname{toGS}_\Omega(S):G(F,\Omega)\to \operatorname{GS}_\Omega(S)
$$

is the canonical quotient monoid homomorphism onto the quotient by $\operatorname{NS}_\Omega(S)$. The parameter $\Omega$ is explicit, and $S$ is explicit.

---

## D24. `ReciprocityTheory.Gal.continuous_toGS`

For every set $S$, the quotient map

$$
\operatorname{toGS}_\Omega(S):G(F,\Omega)\to \operatorname{GS}_\Omega(S)
$$

is continuous. The proof is the continuity of the canonical quotient map.

---

## D25. `ReciprocityTheory.Gal.locHom`

For a valuation subring $A$ of $\Omega$, the definition

$$
\operatorname{locHom}_S(A):\operatorname{Dec}(A)\longrightarrow \operatorname{GS}_\Omega(S)
$$

is the monoid homomorphism obtained by restricting $\operatorname{toGS}_\Omega(S)$ to $\operatorname{Dec}(A)$ along the subgroup inclusion. The set $S$ is the ambient parameter from the section.

---

## D26. `ReciprocityTheory.Gal.continuous_locHom`

For every valuation subring $A$, the homomorphism

$$
\operatorname{locHom}_S(A):\operatorname{Dec}(A)\to \operatorname{GS}_\Omega(S)
$$

is continuous. The proof composes the continuity of $\operatorname{toGS}_\Omega(S)$ with the continuity of the subtype inclusion of $\operatorname{Dec}(A)$.

---

## D27. `ReciprocityTheory.Gal.UnramOutside`

Let $H$ be a group and let

$$
\rho:G(F,\Omega)\to H
$$

be a monoid homomorphism. The proposition `UnramOutside S ρ` means

$$
\forall \sigma\in \operatorname{NS}_\Omega(S),\quad \rho(\sigma)=1.
$$

The group $H$ is universe-polymorphic.

---

## D28. `ReciprocityTheory.Gal.unramOutside_iff`

Let $H$ be a group with a topology that is Hausdorff, and let

$$
\rho:G(F,\Omega)\to H
$$

be a continuous monoid homomorphism. Then

$$
\operatorname{UnramOutside}_S(\rho)
\iff
\forall v\notin S,\ \forall A,\ 
\operatorname{IsPlaceOver}(A,v)
\Rightarrow
\forall \sigma\in \operatorname{Inertia}(A),\ 
\rho(\sigma)=1.
$$

For the forward direction, each inertia element appearing on the right belongs to the union used to define $\operatorname{NS}_\Omega(S)$, hence to its normal closure and its topological closure, so $\rho$ kills it. For the reverse direction, the hypothesis shows that the normal closure of the generating union lies in the kernel of $\rho$. The kernel is closed because $\rho$ is continuous and $H$ is Hausdorff. Therefore the topological closure $\operatorname{NS}_\Omega(S)$ also lies in the kernel, which is exactly the assertion that $\rho$ kills every element of $\operatorname{NS}_\Omega(S)$.

---

## D29. `ReciprocityTheory.Gal.valuation_natCast_le_one`

For a valuation subring $A$ of $\Omega$ and $n\in\mathbb N$,

$$
A.valuation(n:\Omega)\le 1.
$$

The proof uses the equivalence between valuation at most $1$ and membership in $A$, together with the fact that natural numbers embed into every valuation subring.

---

## D30. `ReciprocityTheory.Gal.not_valuation_lt_one_of_isPlaceOver`

Let $l\in\mathbb N$, let $A$ be a valuation subring of $\Omega$, and let $v$ be a height-one prime of $\mathcal O_F$. Assume

$$
l\notin \mathfrak p_v
$$

(where $l$ is viewed in $\mathcal O_F$) and

$$
\operatorname{IsPlaceOver}(A,v).
$$

Then for every $n\in\mathbb N$,

$$
\neg\big(A.valuation((l^n:\mathbb N):\Omega)<1\big).
$$

If the valuation were $<1$, the place-over condition would imply that the element $(l^n:\mathbb N)$ lies in $\mathfrak p_v$. Since $\mathfrak p_v$ is prime, this would imply $l\in\mathfrak p_v$, contradicting the hypothesis.

---

## D31. `ReciprocityTheory.Gal.cycZ_toZModPow_eq`

Assume `[IsAlgClosure F Ω]`. Let $l$ be prime, let $A$ be a valuation subring of $\Omega$, and let $v$ be a height-one prime with

$$
l\notin\mathfrak p_v
\quad\text{and}\quad
\operatorname{IsPlaceOver}(A,v).
$$

Let $\sigma\in G(F,\Omega)$ and $q\in\mathbb N$, and assume

$$
\forall x\in\Omega,\quad
A.valuation(x)\le 1
\Rightarrow
A.valuation(\sigma x-x^q)<1.
$$

Then for every $n\in\mathbb N$,

$$
\operatorname{red}_n\big((\operatorname{cycZ}_{F,\Omega,l}(\sigma):\mathbb Z_l^\times):\mathbb Z_l\big)
=
\operatorname{red}_n(q:\mathbb Z_l).
$$

The proof chooses a primitive $l^n$-th root of unity $\zeta$ in $\Omega$. The cyclotomic-character specification gives

$$
\sigma\zeta=\zeta^m,
$$

where $m$ is the natural representative of $\operatorname{red}_n(\operatorname{cycZ}_{F,\Omega,l}(\sigma))$. The root of unity $\zeta$ has valuation at most $1$, so the assumed Frobenius inequality gives

$$
A.valuation(\zeta^m-\zeta^q)<1.
$$

Both $\zeta^m$ and $\zeta^q$ are $l^n$-th roots of unity. The element $l^n$ is not in the maximal ideal, so D30 supplies the needed valuation condition for the root-of-unity comparison lemma `eq_of_pow_eq_one`. Hence $\zeta^m=\zeta^q$. Since $\zeta$ is a primitive $l^n$-th root, this gives $m\equiv q\pmod{l^n}$, which is exactly the asserted equality after reduction modulo $l^n$.

---

## D32. `ReciprocityTheory.Gal.eq_of_isPlaceOver`

Let $A$ be a valuation subring of $\Omega$, and let $v,v'$ be height-one primes of $\mathcal O_F$. If

$$
\operatorname{IsPlaceOver}(A,v)
\quad\text{and}\quad
\operatorname{IsPlaceOver}(A,v'),
$$

then

$$
v=v'.
$$

The proof shows $\mathfrak p_v=\mathfrak p_{v'}$ by extensionality: for each $x\in\mathcal O_F$, the two place-over equivalences identify $x\in\mathfrak p_v$ with the same inequality $A.valuation(\iota x)<1$, hence with $x\in\mathfrak p_{v'}$. Height-one primes are then equal by extensionality.

---

## D33. `ReciprocityTheory.Gal.inv_mul_mem_Ine_of_isFrob`

Let $A$ be a valuation subring, $q\in\mathbb N$, and $\sigma,\tau\in G(F,\Omega)$. Assume

$$
\operatorname{IsFrob}(A,q,\sigma)
\quad\text{and}\quad
\operatorname{IsFrob}(A,q,\tau).
$$

Then

$$
\sigma^{-1}\tau\in \operatorname{Ine}(A).
$$

The proof extracts from the two Frobenius hypotheses that $\sigma,\tau\in\operatorname{Dec}(A)$, hence also $\sigma^{-1}\tau\in\operatorname{Dec}(A)$. For $x$ with $A.valuation(x)\le 1$, one uses D5 for $\sigma$ and computes

$$
\sigma((\sigma^{-1}\tau)x-x)
=
(\tau x-x^q)-(\sigma x-x^q).
$$

The valuation of the right-hand side is $<1$ by the two Frobenius inequalities and the ultrametric inequality. D5 then gives the required inertia inequality for $\sigma^{-1}\tau$.

---

## D34. `ReciprocityTheory.Gal.isFrob_mul_of_mem_Ine`

Let $A$ be a valuation subring, $q\in\mathbb N$, $\sigma\in G(F,\Omega)$, and $\iota\in G(F,\Omega)$. Assume

$$
\operatorname{IsFrob}(A,q,\sigma)
\quad\text{and}\quad
\iota\in\operatorname{Ine}(A).
$$

Then

$$
\operatorname{IsFrob}(A,q,\sigma\iota).
$$

The proof uses that $\sigma$ lies in the decomposition subgroup and that $\iota$, being in inertia, also lies in the decomposition subgroup; hence $\sigma\iota$ lies in the decomposition subgroup. For $x$ with $A.valuation(x)\le 1$, it computes

$$
(\sigma\iota)x-x^q
=
\sigma(\iota x-x)+(\sigma x-x^q).
$$

The first term has valuation $<1$ by applying D5 to $\sigma$ and the inertia inequality for $\iota$; the second has valuation $<1$ by the Frobenius inequality for $\sigma$. Their sum has valuation $<1$ by the ultrametric inequality.

---

## D35. `ReciprocityTheory.Gal.exists_isPlaceOver`

For every height-one prime $v$ of $\mathcal O_F$, there exists a valuation subring $A$ of $\Omega$ such that

$$
\operatorname{IsPlaceOver}(A,v).
$$

The parameter $\Omega$ is explicit. The proof starts with the valuation subring of $F$ attached to $v$, maps it into $\Omega$, observes that the image is a local subring, and extends it to a valuation subring $B$ of $\Omega$ using the existence of a valuation subring above a local subring. It then checks the place-over condition for $B$: the forward implication is proved by contradiction using that the inverse of an element of $F$ with valuation $1$ lies in the local subring, and the reverse implication is proved by a unit/nonunit argument in the local subring. Thus $B$ lies over $v$.

---

## D36. `ReciprocityTheory.Gal.isPlaceOver_placeOf`

For every height-one prime $v$ of $\mathcal O_F$,

$$
\operatorname{IsPlaceOver}(\operatorname{placeOf}_\Omega(v),v).
$$

The proof is the defining property of classical choice, applied after D35 has shown that the choice predicate is nonempty.

---

## D37. `ReciprocityTheory.Gal.exists_smul_eq_of_isPlaceOver`

Assume `[IsAlgClosure F Ω]`. Let $A,A'$ be valuation subrings of $\Omega$, and let $v$ be a height-one prime. If

$$
\operatorname{IsPlaceOver}(A,v)
\quad\text{and}\quad
\operatorname{IsPlaceOver}(A',v),
$$

then there exists $\sigma\in G(F,\Omega)$ such that

$$
\sigma\cdot A=A'.
$$

The proof invokes the reference result `exists_smul_eq_of_over` with the two place-over hypotheses.

---

## D38. `ReciprocityTheory.Gal.exists_isFrob`

Assume `[IsAlgClosure F Ω]`. Let $A$ be a valuation subring of $\Omega$, and let $v$ be a height-one prime. If

$$
\operatorname{IsPlaceOver}(A,v),
$$

then there exists $\sigma\in G(F,\Omega)$ such that

$$
\operatorname{IsFrob}(A,N(v),\sigma).
$$

The proof invokes the reference result `exists_frob_over` with the place-over hypothesis.

---

## D39. `ReciprocityTheory.Gal.isFrob_frobOf`

Assume `[IsAlgClosure F Ω]`. For every height-one prime $v$,

$$
\operatorname{IsFrob}
\big(
\operatorname{placeOf}_\Omega(v),
N(v),
\operatorname{frobOf}_\Omega(v)
\big).
$$

The proof is the defining property of the classical choice in `frobOf`, using D36 to know that $\operatorname{placeOf}_\Omega(v)$ lies over $v$, and D38 to know that a Frobenius element exists.

---

## D40. `ReciprocityTheory.Gal.cyc_eq_one_of_mem_Ine`

Assume `[IsAlgClosure F Ω]`. Let $l$ be prime, let $A$ be a valuation subring, and let $v$ be a height-one prime with

$$
l\notin\mathfrak p_v
\quad\text{and}\quad
\operatorname{IsPlaceOver}(A,v).
$$

If

$$
\sigma\in\operatorname{Ine}(A),
$$

then

$$
\operatorname{cyc}_{F,\Omega,l}(\sigma)=1.
$$

The proof extracts the inertia inequality from $\sigma\in\operatorname{Ine}(A)$. Applying D31 with $q=1$ and every $n$, it obtains

$$
\operatorname{red}_n(\operatorname{cycZ}_{F,\Omega,l}(\sigma))
=
\operatorname{red}_n(1)
$$

for all $n$. The reduction maps jointly detect equality in $\mathbb Z_l$, so the underlying element of $\operatorname{cycZ}_{F,\Omega,l}(\sigma)$ is $1$. Hence the unit is $1$, and D13 gives $\operatorname{cyc}_{F,\Omega,l}(\sigma)=1$.

---

## D41. `ReciprocityTheory.Gal.cycZ_of_isFrob`

Assume `[IsAlgClosure F Ω]`. Let $l$ be prime, let $A$ be a valuation subring, and let $v$ be a height-one prime with

$$
l\notin\mathfrak p_v
\quad\text{and}\quad
\operatorname{IsPlaceOver}(A,v).
$$

If

$$
\operatorname{IsFrob}(A,N(v),\sigma),
$$

then, viewing $\operatorname{cycZ}_{F,\Omega,l}(\sigma)$ as an element of $\mathbb Z_l$ by forgetting the unit,

$$
(\operatorname{cycZ}_{F,\Omega,l}(\sigma):\mathbb Z_l)
=
(N(v):\mathbb Z_l).
$$

The proof extracts the Frobenius inequality from the hypothesis, applies D31 with $q=N(v)$, and uses that the reduction maps modulo all $l^n$ jointly detect equality in $\mathbb Z_l$.

---

## D42. `ReciprocityTheory.Gal.isClosed_Dec`

Assume `[IsAlgClosure F Ω]`. For every valuation subring $A$ of $\Omega$, the decomposition subgroup

$$
\operatorname{Dec}(A)\subseteq G(F,\Omega)
$$

is closed.

The proof uses a private closure lemma: under `[IsAlgClosure F Ω]`, for every $x\in\Omega$ and every predicate $P$ on $\Omega$, the set

$$
\{\tau\in G(F,\Omega)\mid P(\tau x)\}
$$

is closed. Indeed, $F(x)$ is a finite extension of $F$, so its fixing subgroup is open in $G(F,\Omega)$. If $\sigma$ is outside the set, then the open coset $\sigma\cdot \operatorname{Fix}(F(x))$ is a neighborhood of $\sigma$ on which $\tau x=\sigma x$, hence it remains outside the set. Thus the complement is open.

Then one shows

$$
\operatorname{Dec}(A)
=
\bigcap_{x\in\Omega}
\{\tau\in G(F,\Omega)\mid \tau x\in A\iff x\in A\}.
$$

The forward inclusion is D3. For the reverse inclusion, if $\tau$ preserves membership in $A$ for every $x$, then for arbitrary $y$, applying the preservation to $\tau^{-1}y$ and using pointwise smul membership gives $y\in \tau\cdot A\iff y\in A$; hence $\tau\cdot A=A$, and D2 gives $\tau\in\operatorname{Dec}(A)$. Each set in the intersection is closed by the private closure lemma with $P(y)=(y\in A\iff x\in A)$. Therefore the intersection, and hence $\operatorname{Dec}(A)$, is closed.

---

## D43. `ReciprocityTheory.Gal.isClosed_Ine`

Assume `[IsAlgClosure F Ω]`. For every valuation subring $A$ of $\Omega$, the inertia subgroup

$$
\operatorname{Ine}(A)\subseteq G(F,\Omega)
$$

is closed.

By definition,

$$
\operatorname{Ine}(A)
=
\operatorname{Dec}(A)\cap
\bigcap_{x\in\Omega}
\{\tau\in G(F,\Omega)\mid
A.valuation(x)\le 1
\Rightarrow
A.valuation(\tau x-x)<1\}.
$$

The subgroup $\operatorname{Dec}(A)$ is closed by D42. For each fixed $x$, the set

$$
\{\tau\in G(F,\Omega)\mid
A.valuation(x)\le 1
\Rightarrow
A.valuation(\tau x-x)<1\}
$$

is closed by the private closure lemma used in D42, applied with the predicate

$$
P(y)= \big(A.valuation(x)\le 1\Rightarrow A.valuation(y-x)<1\big).
$$

Therefore $\operatorname{Ine}(A)$, being an intersection of closed sets, is closed.
