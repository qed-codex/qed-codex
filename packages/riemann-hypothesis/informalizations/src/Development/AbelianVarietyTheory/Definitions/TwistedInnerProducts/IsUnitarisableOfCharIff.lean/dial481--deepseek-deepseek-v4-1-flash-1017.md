---
module: "src/Development/AbelianVarietyTheory/Definitions/TwistedInnerProducts/IsUnitarisableOfCharIff.lean"
declarations: ["GlobalTheory.SmGL.twist", "GlobalTheory.SmGL.twist_apply", "GlobalTheory.SmGL.twist_twist", "GlobalTheory.SmGL.twist_one", "GlobalTheory.SmGL.ofChar", "GlobalTheory.SmGL.ofChar_apply", "GlobalTheory.SmGL.isIrreducible_ofChar", "GlobalTheory.SmGL.twistMap", "GlobalTheory.SmGL.compMap", "GlobalTheory.SmGL.IsSmoothChar", "GlobalTheory.SmGL.IsSmoothChar.inv", "GlobalTheory.SmGL.IsSmoothChar.mul", "GlobalTheory.SmGL.isSmooth_ofChar_iff", "GlobalTheory.SmGL.isSmooth_smoothRep", "GlobalTheory.SmGL.contra", "GlobalTheory.SmGL.isSmooth_contra", "GlobalTheory.SmGL.IsUnitaryChar", "GlobalTheory.SmGL.IsSphericalFor", "GlobalTheory.SmGL.IsZonal"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "483c4754b6815271f6aa92b829713eb34ea5ac3a519c0017766ceab1d46f6425", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 48, "undecided": 21, "verified": 19, "wrong": 8}
---

# Setting

This is a noncomputable module in the namespace `GlobalTheory.SmGL`. It opens `GlobalTheory.PRep`, `GlobalTheory.SplitWeil`, and `ValuativeRel`, and has tensor-product notation available.

The general ambient variables are: a field $F$, groups $G,H$, and additive commutative groups $V,W,U$, each with an $F$-module structure. All of these types are in `Type` (universe $0$); the module is not universe-polymorphic. Typeclass assumptions such as `Field F`, `Group G`, `AddCommGroup V`, and `Module F V` are implicit.

A representation $\rho : G \to \mathrm{GL}_F(V)$ is written as a `Representation F G V`. The notation $\rho.\mathrm{dual}$ denotes the dual representation on $V^\vee$, and `fixed ρ K` denotes the $K$-fixed submodule of a representation.

There is a topological section in which $G$ first has a topological-space structure, and later a topological-group structure. Some later declarations also assume that $H$ is a topological group. After that section ends, declarations involving unitarisability and zonal/spherical functions have no topological assumptions.

## D1. `GlobalTheory.SmGL.twist`

For a field $F$, group $G$, $F$-module $V$, representation $\rho$ of $G$ on $V$, and multiplicative character $\chi : G \to F^\times$, this defines the twisted representation $\operatorname{twist}(\rho,\chi)$ on $V$ by

$$
(\operatorname{twist}(\rho,\chi)(g))(v) = (\chi(g)) \cdot \rho(g)(v).
$$

The explicit parameters are $\rho$ and $\chi$; $F,G,V$ and their instances are implicit. The multiplication law uses commutativity of scalar multiplication in $F$.

## D2. `GlobalTheory.SmGL.twist_apply`

For every $g:G$ and $v:V$,

$$
\operatorname{twist}(\rho,\chi)(g)(v) = (\chi(g)) \cdot \rho(g)(v).
$$

The proof is definitional.

## D3. `GlobalTheory.SmGL.twist_twist`

For characters $\chi,\psi : G \to F^\times$,

$$
\operatorname{twist}(\operatorname{twist}(\rho,\chi),\psi)
=
\operatorname{twist}(\rho,\psi\chi).
$$

The proof extends the equality of linear maps to all $g,v$ and simplifies using associativity and commutativity of scalar multiplication.

## D4. `GlobalTheory.SmGL.twist_one`

For the trivial character $1:G\to F^\times$,

$$
\operatorname{twist}(\rho,1)=\rho.
$$

The proof extends by $g,v$ and simplifies.

## D5. `GlobalTheory.SmGL.ofChar`

For a character $\chi : G \to F^\times$, this defines the representation of $G$ on the base field $F$ by twisting the trivial representation:

$$
\operatorname{ofChar}(\chi)=\operatorname{twist}(\text{trivial}_F,\chi).
$$

Thus $g$ acts on $x\in F$ by $x \mapsto \chi(g)x$. The explicit parameter is $\chi$.

## D6. `GlobalTheory.SmGL.ofChar_apply`

For all $g:G$ and $x:F$,

$$
\operatorname{ofChar}(\chi)(g)(x) = (\chi(g))\,x.
$$

The proof is by simplification.

## D7. `GlobalTheory.SmGL.isIrreducible_ofChar`

For every character $\chi : G \to F^\times$, the representation $\operatorname{ofChar}(\chi)$ is irreducible.

The proof shows that every subrepresentation has underlying submodule either $0$ or all of $F$, because every submodule of the one-dimensional vector space $F$ is bottom or top. Since passing from subrepresentations to underlying submodules is injective, every subrepresentation is bottom or top. A nontriviality check on the lattice of subrepresentations supplies the required nontriviality condition for irreducibility.

## D8. `GlobalTheory.SmGL.twistMap`

Given representations $\rho$ and $\sigma$ of $G$, an intertwining map

$$
f:\rho \to \sigma,
$$

and a character $\chi : G \to F^\times$, this defines an intertwining map

$$
\operatorname{twist}(\rho,\chi) \to \operatorname{twist}(\sigma,\chi)
$$

with the same underlying linear map as $f$. The explicit parameters are $f$ and $\chi$; $\rho,\sigma$ are implicit. The intertwining property follows because the scalar factor $\chi(g)$ appears on both sides.

## D9. `GlobalTheory.SmGL.compMap`

Given representations $\rho,\sigma$ of $G$, an intertwining map $f:\rho\to\sigma$, and a group homomorphism $s:H\to G$, this defines an intertwining map

$$
\rho\circ s \to \sigma\circ s
$$

with the same underlying linear map as $f$. The explicit parameters are $f$ and $s$. For $h:H$, the required identity is exactly the intertwining identity for $f$ at $s(h)$.

## D10. `GlobalTheory.SmGL.IsSubquotient`

For representations $\sigma$ of $G$ on $W$ and $\rho$ of $G$ on $V$, the proposition

$$
\operatorname{IsSubquotient}(\sigma,\rho)
$$

means that there exists a subrepresentation $S$ of $\rho$ and a surjective $G$-intertwining map

$$
S \to \sigma.
$$

Thus $\sigma$ is a quotient of a subrepresentation of $\rho$. The explicit parameters are $\sigma$ and $\rho$.

## D11. `GlobalTheory.SmGL.IsSubquotient.of_surjective`

If $f:\rho\to\sigma$ is a surjective $G$-intertwining map, then

$$
\operatorname{IsSubquotient}(\sigma,\rho).
$$

The proof takes the top subrepresentation of $\rho$, restricts/composes $f$ with the inclusion of that top subrepresentation, and uses the surjectivity of $f$.

## D12. `GlobalTheory.SmGL.IsSubquotient.refl`

For every representation $\rho$,

$$
\operatorname{IsSubquotient}(\rho,\rho).
$$

The proof applies the previous surjectivity criterion to the identity intertwining map of $\rho$.

## D13. `GlobalTheory.SmGL.IsSubquotient.trans`

If

$$
\operatorname{IsSubquotient}(\tau,\sigma)
\quad\text{and}\quad
\operatorname{IsSubquotient}(\sigma,\rho),
$$

then

$$
\operatorname{IsSubquotient}(\tau,\rho).
$$

The proof unpacks a subrepresentation $S\subseteq \sigma$ with a surjection $S\to\tau$, and a subrepresentation $T\subseteq \rho$ with a surjection $T\to\sigma$. It forms the subrepresentation $R\subseteq T\subseteq \rho$ consisting of elements of $T$ whose image under the map $T\to\sigma$ lies in $S$. Then the composite map $R\to S\to\tau$ is a surjective intertwining map, proving the claim.

## D14. `GlobalTheory.SmGL.IsSubquotient.of_injective`

If $f:\sigma\to\rho$ is an injective $G$-intertwining map, then

$$
\operatorname{IsSubquotient}(\sigma,\rho).
$$

The proof takes the image of $f$ as a subrepresentation $R\subseteq\rho$. The map $f$ identifies $\sigma$ with $R$, and the inverse linear equivalence $R\to\sigma$ is a surjective intertwining map.

## D15. `GlobalTheory.SmGL.HasFiniteLength`

For a representation $\rho$ of $G$ on $V$, the proposition

$$
\operatorname{HasFiniteLength}(\rho)
$$

means that the associated module over the monoid algebra $F[G]$ has finite length. The explicit parameter is $\rho$.

## D16. `GlobalTheory.SmGL.subQuot`

For subrepresentations $S,T$ of $\rho$, this defines a representation of $G$ on the quotient of $S$ by the submodule of elements lying in $T$:

$$
S/(S\cap T).
$$

More precisely, the denominator is the preimage of $T$ under the inclusion $S\hookrightarrow V$. The action is the quotient of the action on $S$, which is well-defined because $T$ is stable under $G$. The explicit parameters are $S$ and $T$; $\rho$ is implicit. There is no assumption that $T\subseteq S$.

## D17. `GlobalTheory.SmGL.OccursTimes`

For representations $\sigma$ of $G$ on $W$ and $\rho$ of $G$ on $V$, and a natural number $r$, the proposition

$$
\operatorname{OccursTimes}(\sigma,\rho,r)
$$

means that there exist two families of subrepresentations

$$
S_i,T_i \subseteq \rho \qquad (i\in \operatorname{Fin} r)
$$

such that:
- $T_i \subseteq S_i$ for every $i$;
- if $i<j$, then $S_i \subseteq T_j$;
- for every $i$, the subquotient $S_i/T_i$ (equivalently $\operatorname{subQuot}(S_i,T_i)$) is isomorphic to $\sigma$.

Thus it records $r$ occurrences of $\sigma$ as subquotients of $\rho$ in a chain. The explicit parameters are $\sigma$, $\rho$, and $r$.

## D18. `GlobalTheory.SmGL.jhMult`

For representations $\sigma$ and $\rho$, this defines the extended natural number

$$
\operatorname{jhMult}(\sigma,\rho)
=
\sup \{\, r\in \mathbb{N} \mid \operatorname{OccursTimes}(\sigma,\rho,r) \,\},
$$

with the supremum taken in $\mathbb{N}_\infty$. The explicit parameters are $\sigma$ and $\rho$.

## D19. `GlobalTheory.SmGL.extTensor`

Given representations $\rho$ of $G$ on $V$ and $\sigma$ of $H$ on $W$, this defines the external tensor product representation of $G\times H$ on $V\otimes_F W$. Its action is

$$
(g,h)\cdot (v\otimes w) = \rho(g)v \otimes \sigma(h)w.
$$

The explicit parameters are $\rho$ and $\sigma$.

## D20. `GlobalTheory.SmGL.extTensor_tmul`

For $(g,h):G\times H$, $v:V$, and $w:W$,

$$
\operatorname{extTensor}(\rho,\sigma)(g,h)(v\otimes w)
=
\rho(g)v \otimes \sigma(h)w.
$$

The proof is by simplification.

## D21. `GlobalTheory.SmGL.piTensor`

Let $\alpha$ be a type, let $\Gamma_a$ be groups, let $X_a$ be $F$-modules, and let $\rho_a$ be representations of $\Gamma_a$ on $X_a$. This defines a representation of the product group $\prod_a \Gamma_a$ on the tensor product

$$
\bigotimes_a X_a
$$

by the tensor product of the actions:

$$
(g_a)_a \cdot \bigotimes_a x_a
=
\bigotimes_a \rho_a(g_a)x_a.
$$

The explicit parameter is the family $\rho$; $\alpha$, $\Gamma$, and $X$ are implicit. There is no finiteness assumption for this definition.

## D22. `GlobalTheory.SmGL.piTensor_tprod`

For $g:\prod_a \Gamma_a$ and a pure tensor $\bigotimes_a x_a$,

$$
\operatorname{piTensor}(\rho)(g)\left(\bigotimes_a x_a\right)
=
\bigotimes_a \rho_a(g_a)(x_a).
$$

The proof uses the defining property of the tensor-product map on pure tensors.

## D23. `GlobalTheory.SmGL.jacquetMap`

Let $\rho,\sigma$ be representations of $G$, let $f:\rho\to\sigma$ be a $G$-intertwining map, let $N\le G$ be a subgroup, let $s:H\to G$ be a group homomorphism, and assume that $s(m)$ lies in the normalizer of $N$ for every $m:H$. This defines an $H$-intertwining map between the Jacquet representations

$$
\operatorname{jacquet}(\rho,N,s) \to \operatorname{jacquet}(\sigma,N,s).
$$

It is induced by $f$ on the quotients by the corresponding twisted kernels. The explicit parameters are $f,N,s$, and the normalizer hypothesis $hs$; $\rho,\sigma$ are implicit. The induced quotient map is well-defined because $f$ sends the relevant twisted kernel of $\rho$ into that of $\sigma$. Intertwining with $m$ follows from the intertwining property of $f$ at $s(m)$.

## D24. `GlobalTheory.SmGL.jacquet_mk`

For $m:H$ and $v:V$,

$$
\operatorname{jacquet}(\rho,N,s)(m)([v])
=
[\rho(s(m))v],
$$

where $[v]$ denotes the class of $v$ in the Jacquet quotient. The proof is definitional.

## D25. `GlobalTheory.SmGL.isSmooth_iff_isSmoothRep`

Let $G$ be a topological space and let $\rho$ be a complex representation of $G$ on a complex vector space $X$. Then the `GlobalTheory.PRep.IsSmooth` notion for $\rho$ is equivalent to the `GlobalTheory.SplitWeil.IsSmoothRep` notion for $\rho$. The two definitions are the same, so the proof is immediate.

## D26. `GlobalTheory.SmGL.IsSmoothChar`

For a topological space $G$ and a character $\chi : G \to F^\times$, the proposition

$$
\operatorname{IsSmoothChar}(\chi)
$$

means that the kernel of $\chi$, viewed as a subset of $G$, is open. The explicit parameter is $\chi$.

## D27. `GlobalTheory.SmGL.isSmooth_comp`

Let $G$ and $H$ be topological spaces, let $\rho$ be a smooth representation of $G$, let $s:H\to G$ be a group homomorphism, and assume $s$ is continuous. Then the composition $\rho\circ s$ is a smooth representation of $H$. The proof observes that the fixed-point set for $\rho\circ s$ at $v$ is the preimage under $s$ of the fixed-point set for $\rho$ at $v$, and continuity preserves openness.

## D28. `GlobalTheory.SmGL.IsSmoothChar.comp`

Let $G$ and $H$ be topological spaces, let $\chi:G\to F^\times$ be a smooth character, and let $s:H\to G$ be continuous. Then $\chi\circ s$ is a smooth character of $H$. The proof uses that the kernel of $\chi\circ s$ is the preimage under $s$ of the kernel of $\chi$.

## D29. `GlobalTheory.SmGL.IsSmoothChar.inv`

If $\chi:G\to F^\times$ is a smooth character, then its inverse character $\chi^{-1}$ is smooth. The proof uses that $\chi^{-1}$ has the same kernel as $\chi$.

## D30. `GlobalTheory.SmGL.mem_smoothPart_of_nhds`

Assume $G$ is a topological group. Let $\rho$ be a representation of $G$ on $V$, let $v:V$, and assume that the stabilizer set

$$
\{g:G \mid \rho(g)v=v\}
$$

is a neighborhood of the identity $1:G$. Then $v$ lies in the smooth part of $\rho$. The proof notes that this stabilizer set is a subgroup. In a topological group, a subgroup that is a neighborhood of the identity is open. Hence, by the definition of the smooth part, $v$ is a smooth vector.

## D31. `GlobalTheory.SmGL.isSmooth_of_nhds`

Assume $G$ is a topological group. If for every $v:V$ the stabilizer set

$$
\{g:G \mid \rho(g)v=v\}
$$

is a neighborhood of the identity, then $\rho$ is smooth. The proof applies the previous criterion to each $v$.

## D32. `GlobalTheory.SmGL.IsSmoothChar.mul`

If $\chi$ and $\psi$ are smooth characters of $G$, then their product $\chi\psi$ is smooth. The proof uses that the kernel of $\chi\psi$ contains the intersection of the kernels of $\chi$ and $\psi$. The intersection is open, and an overgroup of an open subgroup is open.

## D33. `GlobalTheory.SmGL.isSmooth_twist`

Assume $G$ is a topological group. If $\rho$ is smooth and $\chi:G\to F^\times$ is a smooth character, then the twisted representation $\operatorname{twist}(\rho,\chi)$ is smooth. For each $v$, the set where $\operatorname{twist}(\rho,\chi)(g)v=v$ contains the intersection of the open stabilizer set of $v$ under $\rho$ with the open kernel of $\chi$. This intersection is a neighborhood of the identity, so the previous neighborhood criterion applies.

## D34. `GlobalTheory.SmGL.isSmooth_ofChar_iff`

For a character $\chi:G\to F^\times$, the representation $\operatorname{ofChar}(\chi)$ is smooth if and only if $\chi$ is a smooth character. For the forward direction, smoothness applied to the vector $1:F$ shows that the kernel of $\chi$ is open. For the reverse direction, $\operatorname{ofChar}(\chi)$ is the twist of the trivial smooth representation by the smooth character $\chi$, so the previous twist-smoothness result applies.

## D35. `GlobalTheory.SmGL.IsSubquotient.isSmooth`

Assume $G$ is a topological group. If $\sigma$ is a subquotient of $\rho$ and $\rho$ is smooth, then $\sigma$ is smooth. The proof unpacks a subrepresentation $S\subseteq \rho$ and a surjective intertwining map $f:S\to\sigma$. For $w=f(v)$ with $v\in S$, the stabilizer of $v$ under $\rho$ is an open neighborhood of the identity. Every element of this stabilizer fixes $w$ under $\sigma$, by the intertwining property of $f$. Hence the stabilizer of $w$ is a neighborhood of the identity, and the neighborhood criterion gives smoothness.

## D36. `GlobalTheory.SmGL.isSmooth_smoothRep`

Assume $G$ is a topological group. For every representation $\rho$ of $G$, the representation `smoothRep ρ` on the smooth part of $\rho$ is smooth. For $v$ in the smooth part, the fixed-point set under `smoothRep ρ` is the same as the fixed-point set under $\rho$, which is open by the defining property of the smooth part.

## D37. `GlobalTheory.SmGL.isSmooth_jacquet`

Assume $G$ and $H$ are topological groups. Let $\rho$ be a smooth representation of $G$, let $N\le G$, let $s:H\to G$ be a continuous group homomorphism, and assume that every $s(m)$ normalizes $N$. Then the Jacquet representation $\operatorname{jacquet}(\rho,N,s)$ is a smooth representation of $H$. The proof uses the neighborhood criterion. Given a quotient class represented by $v$, the preimage under $s$ of the open stabilizer of $v$ under $\rho$ is a neighborhood of the identity in $H$. For $m$ in this neighborhood, the Jacquet action sends the class of $v$ to the class of $\rho(s(m))v$, which equals the original class.

## D38. `GlobalTheory.SmGL.isSmooth_extTensor`

Assume $G$ and $H$ are topological groups. If $\rho$ is a smooth representation of $G$ and $\sigma$ is a smooth representation of $H$, then the external tensor product $\operatorname{extTensor}(\rho,\sigma)$ is a smooth representation of $G\times H$. The proof shows that every tensor lies in the smooth part by induction on the tensor product. Zero and addition are handled by the submodule structure of the smooth part. For a pure tensor $v\otimes w$, the product of the stabilizer of $v$ under $\rho$ and the stabilizer of $w$ under $\sigma$ is an open neighborhood of the identity contained in the stabilizer of $v\otimes w$.

## D39. `GlobalTheory.SmGL.isSmooth_piTensor`

Let $\alpha$ be a finite type. For each $a:\alpha$, let $\Gamma_a$ be a topological group, let $X_a$ be an $F$-module, and let $\rho_a$ be a smooth representation of $\Gamma_a$ on $X_a$. Then the tensor-product representation $\operatorname{piTensor}(\rho)$ of $\prod_a \Gamma_a$ on $\bigotimes_a X_a$ is smooth. The proof uses induction on the tensor product. For a pure tensor $\bigotimes_a x_a$, the set of group elements fixing it contains the product over $a$ of the open stabilizers of $x_a$ under $\rho_a$. This product is open because $\alpha$ is finite. The neighborhood criterion then gives smoothness on pure tensors, and the smooth part is closed under addition and scalar multiplication.

## D40. `GlobalTheory.SmGL.contra`

Assume $G$ is a topological group. For a representation $\rho$ of $G$ on $V$, this defines the contragredient representation

$$
\operatorname{contra}(\rho)
=
\operatorname{smoothRep}(\rho.\mathrm{dual}),
$$

a representation of $G$ on the smooth part of the dual space $V^\vee$. Its action is the dual action: for $g:G$, $l$ in the smooth part of $V^\vee$, and $v:V$,

$$
(\operatorname{contra}(\rho)(g)l)(v)=l(\rho(g^{-1})v).
$$

The explicit parameter is $\rho$.

## D41. `GlobalTheory.SmGL.contra_apply`

For $g:G$, $l$ in the smooth part of $V^\vee$, and $v:V$,

$$
(\operatorname{contra}(\rho)(g)l)(v)
=
l(\rho(g^{-1})v).
$$

The proof is definitional.

## D42. `GlobalTheory.SmGL.isSmooth_contra`

Assume $G$ is a topological group. For every representation $\rho$, the contragredient representation $\operatorname{contra}(\rho)$ is smooth. The proof applies the earlier result that the smooth part of any dual representation gives a smooth representation.

## D43. `GlobalTheory.SmGL.smIndMap`

Assume $G$ is a topological group. Let $P\le G$ be a subgroup, let $\sigma$ and $\tau$ be representations of $P$ on $W$ and $U$, and let $f:\sigma\to\tau$ be a $P$-intertwining map. This defines a $G$-intertwining map

$$
\operatorname{smInd}(P,\sigma) \to \operatorname{smInd}(P,\tau)
$$

between the smooth induced representations. On a smooth induced function $\varphi$, the map sends it to the function

$$
g \mapsto f(\varphi(g)).
$$

The explicit parameter is $f$; $P,\sigma,\tau$ are implicit. The proof checks that the resulting function satisfies the required induction condition using the intertwining property of $f$, that it is smooth because $\varphi$ is smooth and $f$ is continuous linear, and that it intertwines with the right regular action pointwise.

## D44. `GlobalTheory.SmGL.IsUnitarisable`

For a group $G$, a complex vector space $X$, and a complex representation $\rho$ of $G$ on $X$, the proposition

$$
\operatorname{IsUnitarisable}(\rho)
$$

means that there exists a map

$$
B:X \to (X \to_{\mathbb{C},\star} \mathbb{C}),
$$

which is complex-linear in the first variable and conjugate-linear in the second, such that:
1. $B(w,v)=\overline{B(v,w)}$ for all $v,w\in X$;
2. for every nonzero $v\in X$, the real part of $B(v,v)$ is positive;
3. for every $g:G$ and $v,w\in X$,

$$
B(\rho(g)v,\rho(g)w)=B(v,w).
$$

Thus $B$ is a positive definite Hermitian form invariant under the representation. The explicit parameter is $\rho$; $X$ is implicit. No topology on $G$ is assumed.

## D45. `GlobalTheory.SmGL.IsUnitaryChar`

For a group $G$ and a character $\chi:G\to \mathbb{C}^\times$, the proposition

$$
\operatorname{IsUnitaryChar}(\chi)
$$

means that for every $g:G$,

$$
\|\chi(g)\|=1.
$$

The explicit parameter is $\chi$.

## D46. `GlobalTheory.SmGL.isUnitarisable_ofChar_iff`

For a character $\chi:G\to \mathbb{C}^\times$,

$$
\operatorname{IsUnitarisable}(\operatorname{ofChar}(\chi))
\iff
\operatorname{IsUnitaryChar}(\chi).
$$

For the forward direction, choose an invariant positive definite Hermitian form $B$. Applying invariance to the vector $1:\mathbb{C}$ gives

$$
|\chi(g)|^2 B(1,1)=B(1,1).
$$

Since $B(1,1)\neq 0$, this forces $|\chi(g)|^2=1$, hence $|\chi(g)|=1$. For the reverse direction, assume $|\chi(g)|=1$ for all $g$. Define the standard Hermitian form $B(v,w)=v\overline{w}$ on $\mathbb{C}$. It is Hermitian and positive definite, and invariance under $\operatorname{ofChar}(\chi)$ follows from

$$
\chi(g)\overline{\chi(g)}=|\chi(g)|^2=1.
$$

## D47. `GlobalTheory.SmGL.IsSphericalFor`

For a representation $\rho$ of $G$ on $V$ and a subgroup $K\le G$, the proposition

$$
\operatorname{IsSphericalFor}(\rho,K)
$$

means that the $K$-fixed subspace `fixed ρ K` is not the bottom submodule; equivalently, it is nonzero. The explicit parameters are $\rho$ and $K$.

## D48. `GlobalTheory.SmGL.IsZonal`

For a representation $\rho$ of $G$ on $V$, a subgroup $K\le G$, and a function $\omega:G\to F$, the proposition

$$
\operatorname{IsZonal}(\rho,K,\omega)
$$

means that there exist

$$
v\in \operatorname{fixed}(\rho,K),
\qquad
l\in \operatorname{fixed}(\rho^\vee,K),
$$

such that

$$
l(v)=1
$$

and for every $g:G$,

$$
\omega(g)=l(\rho(g)v).
$$

Thus $\omega$ is a matrix coefficient realized by a $K$-fixed vector and a $K$-fixed dual vector pairing to $1$. The explicit parameters are $\rho$, $K$, and $\omega$.
