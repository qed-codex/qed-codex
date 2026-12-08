---
module: "src/Formalism/GaloisCohomology/LocalTateDualityK.lean"
declarations: ["Formalism.GaloisCohomology.SelAllLeInf", "Formalism.GaloisCohomology.SelAllLen"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "be28cb8e8efef3e0fed34fe3cb88e1c9d04d012edee364bd050bc613e7f8c368", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 5, "verified": 2, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.GaloisCohomology`. It opens the namespaces `NumberField`, `IsDedekindDomain`, `Representation`, `ReciprocityTheory.Gal`, and `Formalism.ConjugateSelfDual`. All seven declarations are definitions; none is a theorem or instance. Six of them define closed propositions, and one defines a group homomorphism.

Throughout, $G(F,\Omega)$ denotes the group of $F$-algebra automorphisms of $\Omega$. For a set $S$ of height-one primes of the ring of integers of $F$, $GS(\Omega,S)$ denotes the quotient of $G(F,\Omega)$ by the subgroup `ReciprocityTheory.Gal.NS Ω S`. For a prime $l$ and an intermediate field $K\subseteq \operatorname{PadicAlgCl} l$ over $\mathbb{Q}_l$, $GK(l,K)$ denotes the group of $K$-algebra automorphisms of $\operatorname{PadicAlgCl} l$. We write $H^i(\rho)$ and $H^n(\rho,n)$ for the continuous cohomology groups from the reference material, and $\ell_R$ for the $R$-module length valued in $\mathbb{N}_\infty$. The ring $\mathbb{Z}/l^r\mathbb{Z}$ is denoted $\mathbb{Z}/l^r$.

In D1 and D2, the quantified types $F,\Omega,R,M$ are in Type 0. In D5, D6, and D7, the quantified type $M$ is in Type 0. D3 has explicit parameters $l$, $K$, and $r$; the primality of $l$ is an instance assumption. D1, D2, D4, D5, D6, and D7 have no explicit parameters outside their quantified bodies.

## D1. `Formalism.GaloisCohomology.SelAllLeInf`

`SelAllLeInf` is the following closed proposition, with no explicit parameters.

For every type $F$ in Type 0 with field and number-field structures, and every type $\Omega$ in Type 0 with field, $F$-algebra, and algebraic-closure structures over $F$, for every set $S$ of height-one primes of the ring of integers of $F$, for every type $R$ in Type 0 with commutative-ring structure, and every type $M$ in Type 0 with additive commutative group, $R$-module, topological additive group, continuous scalar multiplication, and Hausdorff topological structures, for every representation $\rho_S$ of $GS(\Omega,S)$ on $M$, if the action of $\rho_S$ is continuous, then for every place choice $A:\operatorname{Places}(F,\Omega)$ and every family $L=(L_v)_v$, where each $L_v$ is an $R$-submodule of $H^1$ of the representation $(\rho_S\circ \operatorname{toGS})$ restricted to the decomposition subgroup at the valuation subring $A_v$, the condition

$$
L_v\subseteq \operatorname{unrAt}\bigl(\rho_S\circ \operatorname{toGS},\,A_v\bigr)
\qquad\text{for every }v\notin S
$$

implies that the Selmer submodule

$$
\operatorname{SelAll}\bigl(\rho_S\circ \operatorname{toGS},\,A,L\bigr)
$$

is contained in the range of the restriction map

$$
\operatorname{resH1}\bigl(\rho_S,\operatorname{toGS},\text{continuity proof}\bigr).
$$

Here the continuity proof is `continuous_toGS Ω S`. The conclusion is the containment of the global Selmer submodule in the image of the cohomological restriction from $GS(\Omega,S)$ to $G(F,\Omega)$.

## D2. `Formalism.GaloisCohomology.SelAllLen`

`SelAllLen` is the following closed proposition, with no explicit parameters.

It quantifies over exactly the same data and assumptions as D1: $F,\Omega,R,M$ in Type 0, the number-field and algebraic-closure assumptions, a set $S$ of height-one primes of $\mathcal O_F$, a continuous representation $\rho_S$ of $GS(\Omega,S)$ on $M$, a place choice $A:\operatorname{Places}(F,\Omega)$, and a family $L=(L_v)_v$ of local submodules of the restricted $H^1$ groups, satisfying

$$
L_v\subseteq \operatorname{unrAt}\bigl(\rho_S\circ \operatorname{toGS},\,A_v\bigr)
\qquad\text{for every }v\notin S.
$$

The conclusion is the equality of $R$-module lengths

$$
\ell_R\!\left(\operatorname{SelAll}\bigl(\rho_S\circ \operatorname{toGS},\,A,L\bigr)\right)
=
\ell_R\!\left(
\left(\operatorname{SelAll}\bigl(\rho_S\circ \operatorname{toGS},\,A,L\bigr)\right)
\big/ \operatorname{resH1}
\right),
$$

where the right-hand side is the length of the preimage (comap) of the Selmer submodule under the restriction map

$$
\operatorname{resH1}\bigl(\rho_S,\operatorname{toGS},\text{continuity proof}\bigr).
$$

Again the continuity proof is `continuous_toGS Ω S`.

## D3. `Formalism.GaloisCohomology.cycK`

`cycK` is a group homomorphism. Its explicit parameters are:
- a natural number $l$;
- an instance assumption that $l$ is prime;
- an intermediate field $K:\operatorname{IntermediateField}\ \mathbb{Q}_l\ \operatorname{PadicAlgCl} l$;
- a natural number $r$.

It has type

$$
\operatorname{cycK}_{l,K,r} : GK(l,K) \longrightarrow (\mathbb{Z}/l^r\mathbb{Z})^\times .
$$

It is defined as the composite of three maps:
1. the action of $GK(l,K)$ on $\operatorname{PadicAlgCl} l$ by $K$-algebra automorphisms;
2. the $l$-adic cyclotomic character on $\operatorname{PadicAlgCl} l$, taking values in the units of $\mathbb{Z}_l$;
3. reduction of $\mathbb{Z}_l$-units modulo $l^r$, landing in the units of $\mathbb{Z}/l^r\mathbb{Z}$.

Thus $\operatorname{cycK}_{l,K,r}$ is the mod-$l^r$ cyclotomic character restricted to $GK(l,K)$.

## D4. `Formalism.GaloisCohomology.CycKSpec`

`CycKSpec` is the following closed proposition, with no explicit parameters.

For every prime $l$, every intermediate field

$$
K:\operatorname{IntermediateField}\ \mathbb{Q}_l\ \operatorname{PadicAlgCl} l,
$$

every natural number $r$, every $\sigma\in GK(l,K)$, and every $\zeta\in \operatorname{PadicAlgCl} l$, if

$$
\zeta^{l^r}=1,
$$

then

$$
\sigma(\zeta)
=
\zeta^{\,n},
$$

where $n$ is the natural-number representative (`val`) of the residue class in $\mathbb{Z}/l^r\mathbb{Z}$ obtained by applying $\operatorname{cycK}_{l,K,r}(\sigma)$ to the unit group.

## D5. `Formalism.GaloisCohomology.LocalFinitenessK`

`LocalFinitenessK` is the following closed proposition, with no explicit parameters.

For every prime $l$, every intermediate field

$$
K:\operatorname{IntermediateField}\ \mathbb{Q}_l\ \operatorname{PadicAlgCl} l
$$

that is finite-dimensional over $\mathbb{Q}_l$, every natural number $r$, every type $M$ in Type 0 with additive commutative group structure, module structure over $\mathbb{Z}/l^r\mathbb{Z}$, finite type, topological structure, and discrete topology, and every representation

$$
\rho:\operatorname{Representation}\ (\mathbb{Z}/l^r\mathbb{Z})\ (GK(l,K))\ M,
$$

if $0<r$ and the action of $\rho$ is continuous, then:
1. $H^0(\rho)$ is finite;
2. $H^1(\rho)$ is finite;
3. $H^2(\rho)$ is finite;
4. for every natural number $n$, if $3\le n$, then $H^n(\rho,n)$ is a subsingleton.

Thus, for a finite-dimensional local field $K$ and a finite discrete module over $\mathbb{Z}/l^r\mathbb{Z}$ with continuous $GK(l,K)$-action and positive $r$, the low-degree cohomology groups $H^0,H^1,H^2$ are finite, and all higher cohomology groups $H^n$ for $n\ge 3$ are trivial in the sense of having at most one element.

## D6. `Formalism.GaloisCohomology.LocalTateDualityK`

`LocalTateDualityK` is the following closed proposition, with no explicit parameters.

For every prime $l$, every finite-dimensional intermediate field

$$
K:\operatorname{IntermediateField}\ \mathbb{Q}_l\ \operatorname{PadicAlgCl} l,
$$

every natural number $r$, every type $M$ in Type 0 with additive commutative group structure, module structure over $\mathbb{Z}/l^r\mathbb{Z}$, finite type, topological structure, and discrete topology, and every representation

$$
\rho:\operatorname{Representation}\ (\mathbb{Z}/l^r\mathbb{Z})\ (GK(l,K))\ M,
$$

if $0<r$, then for every proof $h_\rho$ that the action of $\rho$ is continuous, the following conjunction holds. Let

$$
\chi=\operatorname{cycK}_{l,K,r}.
$$

Then:

1. There exists a linear equivalence of $\mathbb{Z}/l^r\mathbb{Z}$-modules
   

$$
H^2(\operatorname{charRep}\chi)\cong \mathbb{Z}/l^r\mathbb{Z}.
$$

2. The cup-product map
   

$$
\operatorname{cupH0H2TwistedDual}(\chi,\rho,\operatorname{id})
$$

   is bijective. It is a $\mathbb{Z}/l^r\mathbb{Z}$-linear map
   

$$
H^0(\rho)\longrightarrow
   \operatorname{Hom}\!\left(
     H^2(\operatorname{twDual}(\chi,\rho)),\,
     H^2(\operatorname{charRep}\chi)
   \right).
$$

3. The cup-product map
   

$$
\operatorname{cupH1H1TwistedDual}(\chi,\rho,\operatorname{id},h)
$$

   is bijective, where $h$ is the continuous-action proof for $\rho$ obtained from $h_\rho$ and continuity of the identity map. It is a $\mathbb{Z}/l^r\mathbb{Z}$-linear map
   

$$
H^1(\operatorname{twDual}(\chi,\rho))\longrightarrow
   \operatorname{Hom}\!\left(
     H^1(\rho),\,
     H^2(\operatorname{charRep}\chi)
   \right).
$$

4. The flip of the map in item 3 is bijective. It is a $\mathbb{Z}/l^r\mathbb{Z}$-linear map
   

$$
H^1(\rho)\longrightarrow
   \operatorname{Hom}\!\left(
     H^1(\operatorname{twDual}(\chi,\rho)),\,
     H^2(\operatorname{charRep}\chi)
   \right).
$$

5. The cup-product map
   

$$
\operatorname{cup20}(\chi,\rho,\operatorname{id})
$$

   is bijective. It is a $\mathbb{Z}/l^r\mathbb{Z}$-linear map
   

$$
H^2(\rho)\longrightarrow
   \operatorname{Hom}\!\left(
     H^0(\operatorname{twDual}(\chi,\rho)),\,
     H^2(\operatorname{charRep}\chi)
   \right).
$$

Here $\operatorname{id}$ is the identity homomorphism on $GK(l,K)$, and all Hom spaces are spaces of linear maps over $\mathbb{Z}/l^r\mathbb{Z}$.

## D7. `Formalism.GaloisCohomology.LocalEulerCharK`

`LocalEulerCharK` is the following closed proposition, with no explicit parameters.

For every prime $l$, every finite-dimensional intermediate field

$$
K:\operatorname{IntermediateField}\ \mathbb{Q}_l\ \operatorname{PadicAlgCl} l,
$$

every natural number $r$, every type $M$ in Type 0 with additive commutative group structure, module structure over $\mathbb{Z}/l^r\mathbb{Z}$, finite type, topological structure, and discrete topology, and every representation

$$
\rho:\operatorname{Representation}\ (\mathbb{Z}/l^r\mathbb{Z})\ (GK(l,K))\ M,
$$

if $0<r$ and the action of $\rho$ is continuous, then

$$
\operatorname{card}\bigl(H^1(\rho)\bigr)
=
\operatorname{card}\bigl(H^0(\rho)\bigr)\cdot
\operatorname{card}\bigl(H^2(\rho)\bigr)\cdot
\operatorname{card}(M)^{\,\operatorname{finrank}_{\mathbb{Q}_l} K}.
$$

Here $\operatorname{card}$ is `Nat.card`, and $\operatorname{finrank}_{\mathbb{Q}_l} K$ is the dimension of $K$ over $\mathbb{Q}_l$. Thus the proposition states the local Euler-characteristic formula

$$
|H^1|=|H^0|\cdot |H^2|\cdot |M|^{[K:\mathbb{Q}_l]}
$$

for finite discrete modules over $\mathbb{Z}/l^r\mathbb{Z}$ with continuous $GK(l,K)$-action and positive $r$.
