---
module: "src/ReciprocityTheory/Hypotheses/GalCohDefs.lean"
declarations: ["ReciprocityTheory.Gal.continuousConstSMul_of_discrete"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "741350735ea4e244b4abe6155f2625f880e7a2c8c8a157317886f5b36257e805", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 26, "verified": 1, "wrong": 2}
---

# Setting

The entire module is in a noncomputable section. It lives in the namespace `ReciprocityTheory.Gal` and opens `NumberField`, `IsDedekindDomain`, `Representation`, and `Formalism.ConjugateSelfDual`. All type variables are universe-polymorphic; no declaration in this module forces an ambient type to lie specifically in `Type` rather than in an arbitrary universe.

The module has three main variable blocks.

- In the coefficient section, there are implicit types $R$, $\Gamma$, and $M$, with $R$ a commutative ring, $\Gamma$ a group, $M$ an additive commutative group, and $M$ an $R$-module. Declarations use only the variables that actually occur in them.
- In the cup-product section, $R$ is a commutative ring with a topology and discrete topology, $\Gamma$ is a group, and $M$ is an additive commutative group with an $R$-module structure, a topology, and discrete topology. Additional declarations introduce a group $D$ with a topology, or a family of groups $D_i$ with topologies.
- In the field section, $F$ and $\Omega$ are fields, $F$ is a number field, and $\Omega$ is an $F$-algebra. Later, $l$ is a prime natural number and $r$ is a natural number. The reference abbreviation $G F \Omega$ is used for the group of $F$-algebra automorphisms of $\Omega$.

# D1. `ReciprocityTheory.Gal.continuousConstSMul_of_discrete`

This is an instance with priority $100$. For arbitrary types $R$ and $M$, assume $R$ acts on $M$, $M$ has a topology, and $M$ has the discrete topology. Then there is an instance of `ContinuousConstSMul R M`: for every $r : R$, the map $M \to M$, $m \mapsto r \cdot m$, is continuous.

The proof uses `continuous_of_discreteTopology`: the map $M \to M$ has discrete domain, so it is continuous.

# D2. `ReciprocityTheory.Gal.charRep`

Implicit parameters are a type $R$ with a commutative ring structure and a type $\Gamma$ with a group structure. The explicit parameter is a monoid homomorphism $\chi : \Gamma \to R^\times$. The ambient type $M$ is not used in this declaration.

It defines a representation of $\Gamma$ on the $R$-module $R$ over $R$. For $g : \Gamma$, the corresponding $R$-linear endomorphism of $R$ is

$$
x \longmapsto (\chi g)x,
$$

where $\chi g \in R^\times$ is regarded as an element of $R$. The representation laws hold because $\chi(1)=1$ and $R$ is commutative.

# D3. `ReciprocityTheory.Gal.charRep_apply`

With the same implicit $R$ and $\Gamma$, let $\chi : \Gamma \to R^\times$, $g : \Gamma$, and $x : R$. Then

$$
(\operatorname{charRep}\chi)(g)(x) = (\chi g)x.
$$

The proof is by definitional equality.

# D4. `ReciprocityTheory.Gal.TDual`

The explicit parameters are a commutative ring $R$ and an additive commutative group $M$ with an $R$-module structure. It defines

$$
\operatorname{TDual} R M := \operatorname{Module.Dual} R M,
$$

the type of $R$-linear maps $M \to R$.

# D5. `ReciprocityTheory.Gal.instAddCommGroupTDual`

For the same implicit $R$ and $M$, the type $\operatorname{TDual} R M$ has an additive commutative group structure, inherited from the additive commutative group structure on $R$-linear maps $M \to R$. The proof is by `inferInstanceAs` from `Module.Dual R M`.

# D6. `ReciprocityTheory.Gal.instModuleTDual`

For the same implicit $R$ and $M$, the type $\operatorname{TDual} R M$ has an $R$-module structure, inherited from the $R$-module structure on $R$-linear maps $M \to R$. The proof is by `inferInstanceAs` from `Module.Dual R M`.

# D7. `ReciprocityTheory.Gal.instTopologicalSpaceTDual`

For the same implicit $R$ and $M$, $\operatorname{TDual} R M$ is equipped with the bottom topology in the lattice of topologies. In this context this is the discrete topology; the next declaration records that explicitly.

# D8. `ReciprocityTheory.Gal.instDiscreteTopologyTDual`

For the same implicit $R$ and $M$, the topology on $\operatorname{TDual} R M$ is discrete. The proof is by reflexivity, since the topology was defined as the bottom topology and `DiscreteTopology` is witnessed by that equality.

# D9. `ReciprocityTheory.Gal.instFunLikeTDual`

For the same implicit $R$ and $M$, $\operatorname{TDual} R M$ has a `FunLike` instance to functions $M \to R$, inherited from the corresponding instance for $M \to_R R$. The proof is by `inferInstanceAs`.

# D10. `ReciprocityTheory.Gal.TDual.mk`

Implicit parameters are $R$ and $M$ as above. The explicit parameter is an $R$-linear map $\varphi : M \to_R R$. It defines an element

$$
\operatorname{TDual.mk}\varphi : \operatorname{TDual} R M
$$

by regarding $\varphi$ as an element of the dual. This is the identity map on underlying linear maps.

# D11. `ReciprocityTheory.Gal.TDual.mk_apply`

For $\varphi : M \to_R R$ and $m : M$,

$$
(\operatorname{TDual.mk}\varphi)(m) = \varphi(m).
$$

The proof is by definitional equality.

# D12. `ReciprocityTheory.Gal.TDual.add_apply`

For $\varphi,\psi : \operatorname{TDual} R M$ and $m : M$,

$$
(\varphi+\psi)(m) = \varphi(m)+\psi(m).
$$

The proof is by definitional equality.

# D13. `ReciprocityTheory.Gal.TDual.smul_apply`

For $c : R$, $\varphi : \operatorname{TDual} R M$, and $m : M$,

$$
(c\cdot \varphi)(m) = c\,\varphi(m).
$$

The proof is by definitional equality.

# D14. `ReciprocityTheory.Gal.TDual.ext`

For $\varphi,\psi : \operatorname{TDual} R M$, if $\varphi(m)=\psi(m)$ for every $m : M$, then $\varphi=\psi$. The proof is linear-map extensionality.

# D15. `ReciprocityTheory.Gal.twDual`

Implicit parameters are $R$, $\Gamma$, and $M$ as in the coefficient section. Explicit parameters are $\chi : \Gamma \to R^\times$ and a representation $\rho : \Gamma \to \operatorname{End}_R(M)$.

It defines a representation

$$
\operatorname{twDual}\chi\rho : \Gamma \to \operatorname{End}_R(\operatorname{TDual} R M)
$$

on the dual. For $g : \Gamma$, $\varphi : \operatorname{TDual} R M$, and $m : M$, the action is

$$
(\operatorname{twDual}\chi\rho)(g)(\varphi)(m)
= (\chi g)\,\varphi(\rho(g^{-1})m).
$$

Each map is $R$-linear. The representation laws use $\chi(1)=1$, $\rho(1)=\mathrm{id}$, the identity $(gh)^{-1}=h^{-1}g^{-1}$, multiplicativity of $\rho$ and $\chi$, and associativity of multiplication in $R$.

# D16. `ReciprocityTheory.Gal.twDual_apply`

For $\chi : \Gamma \to R^\times$, $\rho$ a representation on $M$, $g : \Gamma$, $\varphi : \operatorname{TDual} R M$, and $m : M$,

$$
(\operatorname{twDual}\chi\rho)(g)(\varphi)(m)
= (\chi g)\,\varphi(\rho(g^{-1})m).
$$

The proof is by definitional equality.

# D17. `ReciprocityTheory.Gal.evalPair`

With implicit $R$ and $M$, it defines the evaluation pairing

$$
\operatorname{evalPair} : M \to_R (\operatorname{TDual} R M \to_R R),
$$

given by

$$
\operatorname{evalPair}(m)(\varphi)=\varphi(m).
$$

It is $R$-linear in the first variable and then in the second, and is obtained from `LinearMap.applyₗ`.

# D18. `ReciprocityTheory.Gal.evalPair_apply`

For $m : M$ and $\varphi : \operatorname{TDual} R M$,

$$
\operatorname{evalPair}(m)(\varphi)=\varphi(m).
$$

The proof is by definitional equality.

# D19. `ReciprocityTheory.Gal.evalPair_equiv`

Let $\chi : \Gamma \to R^\times$, $\rho$ a representation of $\Gamma$ on $M$, $g : \Gamma$, $m : M$, and $\varphi : \operatorname{TDual} R M$. Then

$$
\operatorname{evalPair}(\rho(g)m)((\operatorname{twDual}\chi\rho)(g)\varphi)
=
(\operatorname{charRep}\chi)(g)(\operatorname{evalPair}(m)(\varphi)).
$$

Equivalently, the pairing is equivariant with respect to the twisted dual representation and the character representation.

The proof expands the definitions. The left side becomes

$$
(\chi g)\,\varphi(\rho(g^{-1})\rho(g)m).
$$

Using the representation identity $\rho(g^{-1})\rho(g)m=m$, this becomes $(\chi g)\varphi(m)$. The right side is also $(\chi g)\varphi(m)$ by the definition of `charRep`. The proof uses `evalPair_apply`, `twDual_apply`, `charRep_apply`, and the inverse law for the representation.

# D20. `ReciprocityTheory.Gal.ContAction.comp'`

In the cup-product setting, let $R$ be a commutative ring with discrete topology, let $\Gamma$ be a group with a topology, and let $M$ be an additive commutative group with an $R$-module structure, a topology, and discrete topology. Let $D$ be a group with a topology. Let $\rho$ be a representation of $\Gamma$ on $M$. Assume $h : \operatorname{ContAction}\rho$, meaning the action map $\Gamma \times M \to M$, $(\gamma,m)\mapsto \rho(\gamma)m$, is continuous. Let $\phi : D \to \Gamma$ be a monoid homomorphism and assume $h_\phi : \operatorname{Continuous}\phi$. Then

$$
\operatorname{ContAction}(\rho\circ\phi)
$$

holds.

The proof composes the continuous action map of $\rho$ with the continuous map

$$
D\times M \to \Gamma\times M,\qquad (d,m)\mapsto (\phi(d),m).
$$

The latter is continuous because $\phi$ is continuous and the second projection is continuous. The proof uses continuity of composition and product maps.

# D21. `ReciprocityTheory.Gal.cupH0H2TwistedDual`

In the cup-product setting, let $D$ be a group with a topology. Let

$$
\chi : \Gamma \to R^\times,\qquad
\rho : \Gamma \to \operatorname{End}_R(M),\qquad
\phi : D \to \Gamma.
$$

It defines an $R$-bilinear map

$$
H^0(\rho\circ\phi)
\to_R
\bigl(H^2((\operatorname{twDual}\chi\rho)\circ\phi)
\to_R H^2((\operatorname{charRep}\chi)\circ\phi)\bigr).
$$

It is obtained by applying the reference cup product `cupProductH0H2` to the first representation $\rho\circ\phi$, the second representation $(\operatorname{twDual}\chi\rho)\circ\phi$, the target representation $(\operatorname{charRep}\chi)\circ\phi$, and the pairing `evalPair`. The continuity condition for `evalPair` is automatic from the discrete topologies. The compatibility condition required by `cupProductH0H2` is

$$
\operatorname{evalPair}\bigl(\rho(\phi d)x\bigr)
\bigl((\operatorname{twDual}\chi\rho)(\phi d)y\bigr)
=
(\operatorname{charRep}\chi)(\phi d)\bigl(\operatorname{evalPair}(x)(y)\bigr)
$$

for $d : D$, $x : M$, and $y : \operatorname{TDual} R M$, which is exactly `evalPair_equiv`.

# D22. `ReciprocityTheory.Gal.cup20`

With the same data as D21, it defines an $R$-bilinear map

$$
H^2(\rho\circ\phi)
\to_R
\bigl(H^0((\operatorname{twDual}\chi\rho)\circ\phi)
\to_R H^2((\operatorname{charRep}\chi)\circ\phi)\bigr).
$$

It is obtained from the reference cup product `cupProductH2H0` using the same three representations, the pairing `evalPair`, the automatic continuity of `evalPair`, and the compatibility supplied by `evalPair_equiv`.

# D23. `ReciprocityTheory.Gal.cupH1H1TwistedDual`

With the same data as D21, let

$$
h_\rho : \operatorname{ContAction}(\rho\circ\phi).
$$

It defines an $R$-bilinear map

$$
H^1((\operatorname{twDual}\chi\rho)\circ\phi)
\to_R
\bigl(H^1(\rho\circ\phi)
\to_R H^2((\operatorname{charRep}\chi)\circ\phi)\bigr).
$$

It is obtained from the reference cup product `cupProductH1H1` applied to the first representation $(\operatorname{twDual}\chi\rho)\circ\phi$, the second representation $\rho\circ\phi$, the target representation $(\operatorname{charRep}\chi)\circ\phi$, and the pairing `evalPair.flip`, which sends $(\varphi,m)$ to $\varphi(m)$. The continuity of the pairing is automatic from discreteness. The compatibility condition is again `evalPair_equiv`, with the two arguments in the flipped order. The hypothesis $h_\rho$ is required as the continuous-action hypothesis for the second representation.

# D24. `ReciprocityTheory.Gal.perpCond`

In the cup-product setting, let $I$ be a type, and for each $i : I$ let $D_i$ be a group with a topology. Let

$$
\phi_i : D_i \to \Gamma,\qquad
h_{\rho,i} : \operatorname{ContAction}(\rho\circ\phi_i),
$$

and let

$$
L_i \le H^1(\rho\circ\phi_i)
$$

be a family of $R$-submodules. It defines a family of $R$-submodules

$$
\operatorname{perpCond}\chi\rho\phi h_\rho L
$$

indexed by $i$, where the $i$-th submodule lies in

$$
H^1((\operatorname{twDual}\chi\rho)\circ\phi_i).
$$

For fixed $i$, it is the intersection over all $x\in L_i$ of the kernels of the linear maps

$$
y \longmapsto \operatorname{cupH1H1TwistedDual}\chi\rho(\phi_i)(h_{\rho,i})(y)(x).
$$

Equivalently, it is the annihilator of $L_i$ under the cup product with values in $H^2((\operatorname{charRep}\chi)\circ\phi_i)$.

# D25. `ReciprocityTheory.Gal.mem_perpCond`

With the data of D24, for each $i : I$ and each

$$
y \in H^1((\operatorname{twDual}\chi\rho)\circ\phi_i),
$$

one has

$$
y \in \operatorname{perpCond}\chi\rho\phi h_\rho L_i
$$

if and only if, for every $x\in L_i$,

$$
\operatorname{cupH1H1TwistedDual}\chi\rho(\phi_i)(h_{\rho,i})(y)(x)=0.
$$

The proof unfolds `perpCond` as an intersection of kernels, uses membership in an indexed infimum, membership in a kernel, and the definition of `LinearMap.flip`.

# D26. `ReciprocityTheory.Gal.locDeg`

Let $F$ be a number field. For a height-one prime $v$ of the ring of integers $\mathcal O_F$, it defines the local degree

$$
\operatorname{locDeg}(v)
=
\operatorname{ramificationIdx}_{\mathbb Z}(v.\mathrm{asIdeal})
\cdot
\operatorname{inertiaDeg}_{\mathbb Z}(v.\mathrm{asIdeal}),
$$

a natural number. The parameter $v$ is explicit and $F$ is implicit. The field $\Omega$ from the ambient field section is not used in this declaration.

# D27. `ReciprocityTheory.Gal.IsCCAt`

Let $F$ be a number field, let $\Omega$ be a field with an $F$-algebra structure, let $w$ be an infinite place of $F$, and let $c : G F \Omega$. The proposition

$$
\operatorname{IsCCAt}(w,c)
$$

says that there exists a ring homomorphism $j : \Omega \to \mathbb C$ such that:

1. for every $x : \Omega$,
   

$$
j(c(x)) = \overline{j(x)},
$$

   where the bar denotes complex conjugation;
2. the infinite place of $F$ induced by the composition
   

$$
F \xrightarrow{\ \operatorname{algebraMap}\ } \Omega \xrightarrow{\ j\ } \mathbb C
$$

   is exactly $w$.

The parameters $w$ and $c$ are explicit; $F$ and $\Omega$ are implicit.

# D28. `ReciprocityTheory.Gal.muRep`

Let $F$ be a number field, let $\Omega$ be a field with an $F$-algebra structure, let $l$ be a prime natural number, and let $r$ be a natural number. It defines the abbreviation

$$
\operatorname{muRep} : 
\operatorname{Representation}\bigl(\mathbb Z/l^r\mathbb Z\bigr)
(G F \Omega)
\bigl(\mathbb Z/l^r\mathbb Z\bigr)
$$

by

$$
\operatorname{muRep} = \operatorname{charRep}(\operatorname{cycMod} F \Omega l r).
$$

Thus $g : G F \Omega$ acts on $x \in \mathbb Z/l^r\mathbb Z$ by multiplication by the unit $\operatorname{cycMod} F \Omega l r(g)$, regarded as an element of $\mathbb Z/l^r\mathbb Z$. The parameters $F,\Omega,l,r$ are explicit, and the primality of $l$ is an assumption.

# D29. `ReciprocityTheory.Gal.tateDual`

Let $F$ be a number field, $\Omega$ a field with an $F$-algebra structure, $l$ a prime, and $r$ a natural number. Let $R=\mathbb Z/l^r\mathbb Z$. Let $M$ be an additive commutative group with an $R$-module structure, and let

$$
\rho : \operatorname{Representation} R (G F \Omega) M
$$

be a representation. It defines the abbreviation

$$
\operatorname{tateDual}\rho
:
\operatorname{Representation} R (G F \Omega) (\operatorname{TDual} R M)
$$

by

$$
\operatorname{tateDual}\rho
=
\operatorname{twDual}(\operatorname{cycMod} F \Omega l r)\rho.
$$

Explicitly, for $g : G F \Omega$, $\varphi : \operatorname{TDual} R M$, and $m : M$,

$$
(\operatorname{tateDual}\rho)(g)(\varphi)(m)
=
(\operatorname{cycMod} F \Omega l r(g))\,
\varphi(\rho(g^{-1})m),
$$

where the cyclotomic character value is regarded as an element of $R$. The parameters $F,\Omega,l,r,M$ are implicit and $\rho$ is explicit.
