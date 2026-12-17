---
module: "src/Development/AbelianVarietyTheory/Definitions/TwistedInnerProducts/IsUnitarisableOfCharIff.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops elementary operations on linear representations of groups over a field: twisting by multiplicative characters, character representations, subquotients and multiplicities, tensor products, Jacquet modules, smooth representations, contragredient representations, smooth induction, and unitarisability. The central smoothness results say that smoothness is preserved by twisting by smooth characters, by passing to subquotients and Jacquet modules, by external tensor products and finite tensor products, and by taking the contragredient. The central unitarisability result says that a one-dimensional character representation is unitarisable exactly when the character takes values in the unit circle.

Throughout, $F$ is a field, $G,H$ are groups, and a representation of $G$ on an $F$-vector space $V$ is a group homomorphism $\rho:G\to \operatorname{GL}_F(V)$, written $v\mapsto \rho(x)v$. An intertwining map $f:\rho\to\sigma$ is an $F$-linear map satisfying $f(\rho(x)v)=\sigma(x)f(v)$ for all $x\in G$, $v\in V$. A multiplicative character is a homomorphism $\chi:G\to F^\times$, where $F^\times$ is the multiplicative group of nonzero scalars.

## Twisting and character representations

<!-- lean: GlobalTheory.SmGL.twist -->
<!-- lean: GlobalTheory.SmGL.twist_apply -->
For a representation $\rho$ of $G$ on $V$ and a multiplicative character $\chi:G\to F^\times$, the twist of $\rho$ by $\chi$ is the representation $\rho_\chi$ on the same space $V$ defined by

$$
\rho_\chi(x)v=\chi(x)\rho(x)v.
$$

Thus the underlying linear map is the product of the scalar automorphism $\chi(x)$ and the original action. The representation axioms use the multiplicativity of $\chi$ and the commutativity of $F$. Equivalently, for every $x\in G$ and $v\in V$,

$$
\rho_\chi(x)v=\chi(x)\rho(x)v.
$$

<!-- lean: GlobalTheory.SmGL.twist_twist -->
<!-- lean: GlobalTheory.SmGL.twist_one -->
Twisting is associative in the characters: if $\chi,\psi:G\to F^\times$, then twisting first by $\chi$ and then by $\psi$ is twisting by the character $x\mapsto \psi(x)\chi(x)$. The reason is that both actions send $v$ to $\psi(x)\chi(x)\rho(x)v$. Twisting by the trivial character leaves the representation unchanged.

<!-- lean: GlobalTheory.SmGL.ofChar -->
<!-- lean: GlobalTheory.SmGL.ofChar_apply -->
<!-- lean: GlobalTheory.SmGL.isIrreducible_ofChar -->
For a multiplicative character $\chi:G\to F^\times$, let $\mathbf{1}_F$ denote the trivial one-dimensional representation of $G$ on $F$. The character representation associated to $\chi$ is

$$
\chi\cdot \mathbf{1}_F,
$$

so its action is

$$
x\cdot a=\chi(x)a
$$

for $x\in G$ and $a\in F$. This representation is irreducible. Indeed, its underlying vector space is one-dimensional over the field $F$, so every subrepresentation is either $0$ or the whole space.

<!-- lean: GlobalTheory.SmGL.twistMap -->
<!-- lean: GlobalTheory.SmGL.compMap -->
If $f:\rho\to\sigma$ is an intertwining map and $\chi$ is a multiplicative character, then the same linear map $f$ is also an intertwining map between the twists:

$$
f(\chi(x)\rho(x)v)=\chi(x)\sigma(x)f(v).
$$

Thus twisting is functorial on intertwining maps. Similarly, if $s:H\to G$ is a group homomorphism, then every intertwining map $f:\rho\to\sigma$ gives an intertwining map between the pullback representations $\rho\circ s$ and $\sigma\circ s$, with the same underlying linear map. This is immediate from $f(\rho(s(y))v)=\sigma(s(y))f(v)$ for $y\in H$.

## Subquotients, finite length, and multiplicity

<!-- lean: GlobalTheory.SmGL.IsSubquotient -->
A representation $\sigma$ of $G$ is a subquotient of a representation $\rho$ of $G$ if there exist a subrepresentation $S\subseteq \rho$ and a surjective intertwining map $f:S\to\sigma$. In other words, $\sigma$ is a quotient of a subrepresentation of $\rho$.

<!-- lean: GlobalTheory.SmGL.IsSubquotient.of_surjective -->
<!-- lean: GlobalTheory.SmGL.IsSubquotient.refl -->
<!-- lean: GlobalTheory.SmGL.IsSubquotient.trans -->
If there is a surjective intertwining map $f:\rho\to\sigma$, then $\sigma$ is a subquotient of $\rho$: take the subrepresentation to be all of $\rho$. Every representation is a subquotient of itself, via the identity map. Subquotience is transitive: if $\tau$ is a subquotient of $\sigma$ and $\sigma$ is a subquotient of $\rho$, then $\tau$ is a subquotient of $\rho$. To see this, realize $\tau$ as a quotient of a subrepresentation $S\subseteq\sigma$ by a surjective map $f:S\to\tau$, and realize $\sigma$ as a quotient of a subrepresentation $T\subseteq\rho$ by a surjective map $q:T\to\sigma$. Define

$$
R=\{t\in T \mid q(t)\in S\}.
$$

This is a subrepresentation of $\rho$, because $S$ and $T$ are subrepresentations and $q$ is equivariant. The composition $f\circ q$ is a surjective equivariant map from $R$ onto $\tau$, so $\tau$ is a subquotient of $\rho$.

<!-- lean: GlobalTheory.SmGL.IsSubquotient.of_injective -->
If there is an injective intertwining map $f:\sigma\to\rho$, then $\sigma$ is a subquotient of $\rho$: its image is a subrepresentation of $\rho$, and $f$ identifies $\sigma$ with that image.

<!-- lean: GlobalTheory.SmGL.HasFiniteLength -->
A representation has finite length if its underlying module over the monoid algebra $F[G]$ has finite length. Thus it admits a finite composition series with simple successive quotients.

<!-- lean: GlobalTheory.SmGL.subQuot -->
For subrepresentations $S,T\subseteq \rho$, the quotient

$$
S/(S\cap T)
$$

carries a natural representation of $G$, induced by the action on $S$. This is the subquotient associated to the pair $S,T$. If $T\subseteq S$, this is simply $S/T$.

<!-- lean: GlobalTheory.SmGL.OccursTimes -->
<!-- lean: GlobalTheory.SmGL.jhMult -->
A representation $\sigma$ occurs at least $r$ times in a subquotient filtration of $\rho$ if there exist two families of subrepresentations

$$
T_i\subseteq S_i\subseteq \rho,\qquad i=1,\dots,r,
$$

such that $T_i\subseteq S_i$, such that $S_i\subseteq T_j$ whenever $i<j$, and such that each quotient $S_i/(S_i\cap T_i)$ is isomorphic to $\sigma$. The ordering condition says that the quotients occur in a filtration-like chain. The Jordan–Hölder multiplicity of $\sigma$ in $\rho$, denoted here by $\operatorname{mult}(\sigma,\rho)$, is the supremum in the extended natural numbers of all $r$ for which $\sigma$ occurs at least $r$ times in such a subquotient filtration of $\rho$.

## Tensor products of representations

<!-- lean: GlobalTheory.SmGL.extTensor -->
<!-- lean: GlobalTheory.SmGL.extTensor_tmul -->
Let $\rho$ be a representation of $G$ on $V$, and let $\sigma$ be a representation of $H$ on $W$. The external tensor product is the representation $\rho\boxtimes\sigma$ of $G\times H$ on $V\otimes_F W$ defined by

$$
(\rho\boxtimes\sigma)(x,y)(v\otimes w)=\rho(x)v\otimes \sigma(y)w.
$$

On pure tensors this formula is exactly the definition; linearity extends it to all of $V\otimes_F W$.

<!-- lean: GlobalTheory.SmGL.piTensor -->
<!-- lean: GlobalTheory.SmGL.piTensor_tprod -->
More generally, let $\alpha$ be an index set, and for each $a\in\alpha$ let $\Gamma_a$ be a group and $\rho_a$ a representation of $\Gamma_a$ on an $F$-vector space $X_a$. Then there is a representation of the product group $\prod_a \Gamma_a$ on the tensor product $\bigotimes_a X_a$, characterized on pure tensors by

$$
(x_a)_{a\in\alpha}\cdot \bigotimes_a u_a
=
\bigotimes_a \rho_a(x_a)u_a.
$$

This is the tensor product of the representations $\rho_a$. The formula on pure tensors is the defining property; it extends by multilinearity.

## Jacquet modules

Let $\rho$ be a representation of $G$ on $V$, let $N\subseteq G$ be a subgroup, and let $\psi:N\to F^\times$ be a multiplicative character of $N$. Define the subspace

$$
V(N,\psi)
=
\operatorname{span}_F\{\rho(n)v-\psi(n)v \mid n\in N,\ v\in V\}.
$$

The Jacquet module of $\rho$ with respect to $N$ is the quotient

$$
J_N(\rho)=V/V(N,1),
$$

where $1$ is the trivial character of $N$.

<!-- lean: GlobalTheory.SmGL.jacquet_mk -->
Let $s:H\to G$ be a group homomorphism whose image lies in the normalizer of $N$. Then the Jacquet module $J_N(\rho)$ carries a representation of $H$ by

$$
y\cdot [v]=[\rho(s(y))v],\qquad y\in H,\ v\in V.
$$

This is well-defined because $s(y)$ normalizes $N$ and the character defining the quotient is trivial on $N$. On quotient classes, the action is exactly this formula.

<!-- lean: GlobalTheory.SmGL.jacquetMap -->
If $f:\rho\to\sigma$ is an intertwining map, then $f$ maps $V(N,1)$ into $W(N,1)$, because

$$
f(\rho(n)v-v)=\sigma(n)f(v)-f(v).
$$

Hence $f$ induces an $H$-equivariant linear map

$$
J_N(f):J_N(\rho)\to J_N(\sigma).
$$

On quotient classes, the induced map satisfies

$$
J_N(f)([v])=[f(v)].
$$

## Smooth representations and smooth characters

<!-- lean: GlobalTheory.SmGL.isSmooth_iff_isSmoothRep -->
Assume now that $G$ is a group equipped with a topology, and let $\rho$ be a representation of $G$ on an $F$-vector space $V$. For $v\in V$, let

$$
G_v=\{x\in G \mid \rho(x)v=v\}
$$

be its stabilizer. The representation $\rho$ is smooth if $G_v$ is open in $G$ for every $v\in V$. For complex representations, this coincides definitionally with the smoothness predicate for complex representations.

<!-- lean: GlobalTheory.SmGL.IsSmoothChar -->
A multiplicative character $\chi:G\to F^\times$ is smooth if its kernel is open in $G$.

<!-- lean: GlobalTheory.SmGL.isSmooth_comp -->
<!-- lean: GlobalTheory.SmGL.IsSmoothChar.comp -->
<!-- lean: GlobalTheory.SmGL.IsSmoothChar.inv -->
Smoothness is preserved by continuous pullback: if $H$ is a group equipped with a topology, $s:H\to G$ is a continuous group homomorphism, and $\rho$ is a smooth representation of $G$, then the pullback representation $\rho\circ s$ is smooth. Indeed, for $v\in V$, the stabilizer in $H$ is the preimage under $s$ of the open stabilizer in $G$. Similarly, if $\chi$ is a smooth character of $G$, then $\chi\circ s$ is a smooth character of $H$, because its kernel is the preimage under $s$ of the open kernel of $\chi$. The inverse of a smooth character is smooth, since a character and its inverse have the same kernel.

<!-- lean: GlobalTheory.SmGL.mem_smoothPart_of_nhds -->
<!-- lean: GlobalTheory.SmGL.isSmooth_of_nhds -->
Assume further that $G$ is a topological group. The smooth part of $\rho$ is the submodule

$$
V^{\mathrm{sm}}=\{v\in V \mid G_v \text{ is open}\}.
$$

It is stable under $G$, so it carries a subrepresentation $\rho^{\mathrm{sm}}$ of $\rho$. If $v\in V$ has stabilizer containing a neighborhood of the identity in $G$, then $v$ lies in the smooth part: the stabilizer is a subgroup, and in a topological group any subgroup containing a neighborhood of the identity is open. Consequently, if every vector has stabilizer containing a neighborhood of the identity, then the representation is smooth.

<!-- lean: GlobalTheory.SmGL.IsSmoothChar.mul -->
The product of two smooth characters $\chi$ and $\psi$ is smooth: the kernel of $\chi\psi$ is a subgroup containing the intersection of the open kernels of $\chi$ and $\psi$, and in a topological group any subgroup containing an open subgroup is open.

<!-- lean: GlobalTheory.SmGL.isSmooth_twist -->
Let $\rho$ be a smooth representation and let $\chi$ be a smooth character. Then the twist $\rho_\chi$ is smooth. For a vector $v$, the stabilizer under the twist contains

$$
G_v\cap \ker \chi,
$$

which is open because both factors are open. Since the stabilizer is a subgroup containing an open neighborhood of the identity, it is open. Thus every vector has open stabilizer.

<!-- lean: GlobalTheory.SmGL.isSmooth_ofChar_iff -->
For the character representation associated to $\chi$, smoothness of the representation is equivalent to smoothness of the character. Indeed, the stabilizer of $1\in F$ is $\ker\chi$, so smoothness of the representation implies that $\ker\chi$ is open; conversely, if $\chi$ is smooth, then $\chi\cdot \mathbf{1}_F$ is the twist of the smooth trivial representation by $\chi$, hence is smooth.

<!-- lean: GlobalTheory.SmGL.IsSubquotient.isSmooth -->
Subquotients of smooth representations are smooth. If $\sigma$ is a subquotient of $\rho$, realized as a quotient of a subrepresentation $S\subseteq\rho$ by a surjective intertwining map $f:S\to\sigma$, then for $w=f(v)$, the stabilizer of $v$ under $\rho$ is contained in the stabilizer of $w$ under $\sigma$. Since the former is open, the latter is open by the topological-group argument above.

<!-- lean: GlobalTheory.SmGL.isSmooth_smoothRep -->
The smooth part representation $\rho^{\mathrm{sm}}$ is smooth: for $v\in V^{\mathrm{sm}}$, the stabilizer under $\rho^{\mathrm{sm}}$ is the same as the stabilizer under $\rho$, hence is open by definition of the smooth part.

<!-- lean: GlobalTheory.SmGL.isSmooth_jacquet -->
Let $H$ be a topological group, let $N\subseteq G$ be a subgroup, let $s:H\to G$ be a continuous group homomorphism whose image lies in the normalizer of $N$, and let $\rho$ be a smooth representation of $G$. Then the Jacquet representation $J_N(\rho)$ of $H$ is smooth. For the class $[v]$, the stabilizer of $[v]$ contains the preimage under $s$ of the open stabilizer of $v$. Since $s$ is continuous, this preimage is open, and the stabilizer is open because it contains an open subgroup.

<!-- lean: GlobalTheory.SmGL.isSmooth_extTensor -->
Let $H$ be a topological group. If $\rho$ is a smooth representation of $G$ and $\sigma$ is a smooth representation of $H$, then the external tensor product $\rho\boxtimes\sigma$ is a smooth representation of $G\times H$. It suffices to check smoothness on pure tensors, since the smooth part is a submodule and pure tensors generate the tensor product. For $v\otimes w$, the stabilizer contains the product of the open stabilizers of $v$ and $w$, which is open in $G\times H$.

<!-- lean: GlobalTheory.SmGL.isSmooth_piTensor -->
More generally, if $\alpha$ is finite, each $\Gamma_a$ is a topological group, and each $\rho_a$ is a smooth representation of $\Gamma_a$, then the tensor product representation on $\bigotimes_a X_a$ is a smooth representation of the product group. For a pure tensor $\bigotimes_a u_a$, the stabilizer contains the product of the open stabilizers of the $u_a$, which is open because the index set is finite.

## Contragredient and smooth induction

<!-- lean: GlobalTheory.SmGL.contra -->
<!-- lean: GlobalTheory.SmGL.contra_apply -->
<!-- lean: GlobalTheory.SmGL.isSmooth_contra -->
Let $\rho$ be a representation of a topological group $G$ on $V$. Let $V^*=\operatorname{Hom}_F(V,F)$ be the linear dual. The dual representation $\rho^*$ on $V^*$ is defined by

$$
(\rho^*(x)\ell)(v)=\ell(\rho(x^{-1})v).
$$

The contragredient representation is the smooth part of the dual representation, viewed as a subrepresentation of $\rho^*$. Thus for $\ell$ in the smooth part of $V^*$,

$$
(\rho^{\mathrm{contra}}(x)\ell)(v)=\ell(\rho(x^{-1})v).
$$

The contragredient representation is smooth, because it is the smooth part of a representation.

For a subgroup $P\subseteq G$ and a representation $\sigma$ of $P$ on $W$, the induced space $\operatorname{Ind}_P^G(W)$ consists of functions $f:G\to W$ satisfying

$$
f(pg)=\sigma(p)f(g)
$$

for all $p\in P$ and $g\in G$. The group $G$ acts by right translation:

$$
(x\cdot f)(g)=f(gx).
$$

The smooth induction $\operatorname{smInd}_P^G(\sigma)$ is the subrepresentation on the smooth part of this induced space.

<!-- lean: GlobalTheory.SmGL.smIndMap -->
If $f:\sigma\to\tau$ is an intertwining map between representations of $P$, then it induces an intertwining map

$$
\operatorname{smInd}(f):\operatorname{smInd}_P^G(\sigma)\to \operatorname{smInd}_P^G(\tau)
$$

by

$$
(\operatorname{smInd}(f)(\varphi))(g)=f(\varphi(g)).
$$

This is well-defined: if $\varphi(pg)=\sigma(p)\varphi(g)$, then applying $f$ gives $\tau(p)f(\varphi(g))$. It is smooth because the stabilizer of $f\circ\varphi$ contains the stabilizer of $\varphi$. It is equivariant because applying $f$ commutes with the right-translation action.

## Unitarisability, spherical representations, and zonal functions

<!-- lean: GlobalTheory.SmGL.IsUnitarisable -->
Now let $G$ be a group and let $\rho$ be a complex representation of $G$ on a complex vector space $Y$. A Hermitian form on $Y$ is a map

$$
B:Y\times Y\to \mathbb C
$$

that is linear in the first variable and conjugate-linear in the second, and satisfies

$$
B(w,v)=\overline{B(v,w)}.
$$

It is positive definite if $B(v,v)>0$ for every nonzero $v\in Y$, where the real part is understood. The representation $\rho$ is unitarisable if there exists a positive definite Hermitian form $B$ that is invariant under $G$:

$$
B(\rho(x)v,\rho(x)w)=B(v,w)
$$

for all $x\in G$ and $v,w\in Y$.

<!-- lean: GlobalTheory.SmGL.IsUnitaryChar -->
A multiplicative character $\chi:G\to \mathbb C^\times$ is unitary if

$$
\lVert \chi(x)\rVert=1
$$

for every $x\in G$.

<!-- lean: GlobalTheory.SmGL.isUnitarisable_ofChar_iff -->
For a one-dimensional character representation, unitarisability is equivalent to unitarity of the character. If $B$ is an invariant positive definite Hermitian form for the character representation, then invariance applied to the vector $1$ gives

$$
B(\chi(x)1,\chi(x)1)=B(1,1).
$$

Since $B$ is conjugate-linear in the second variable, the left-hand side is $\chi(x)\overline{\chi(x)}B(1,1)=\lVert \chi(x)\rVert^2 B(1,1)$. Positive definiteness gives $B(1,1)\neq 0$, so $\lVert \chi(x)\rVert=1$. Conversely, if $\chi$ is unitary, the standard form

$$
B(v,w)=v\overline{w}
$$

on $\mathbb C$ is positive definite and Hermitian, and its invariance follows from

$$
B(\chi(x)v,\chi(x)w)
=
\chi(x)v\,\overline{\chi(x)w}
=
\chi(x)\overline{\chi(x)}B(v,w)
=
\lVert \chi(x)\rVert^2B(v,w)
=
B(v,w).
$$

<!-- lean: GlobalTheory.SmGL.IsSphericalFor -->
Finally, let $K\subseteq G$ be a subgroup and let $\rho$ be a representation of $G$ on $V$. The fixed subspace of $K$ is

$$
V^K=\{v\in V \mid \rho(k)v=v \text{ for all } k\in K\}.
$$

The representation $\rho$ is spherical for $K$ if $V^K\neq 0$, that is, if it has a nonzero $K$-fixed vector.

<!-- lean: GlobalTheory.SmGL.IsZonal -->
A function $\zeta:G\to F$ is zonal for $K$ if there exist a vector $v\in V^K$ and a $K$-fixed linear functional $\ell\in (V^*)^K$ such that

$$
\ell(v)=1
$$

and

$$
\zeta(x)=\ell(\rho(x)v)
$$

for every $x\in G$. Thus a zonal function is a matrix coefficient of a $K$-fixed vector against a $K$-fixed linear functional, normalized so that $\ell(v)=1$.
