---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/CapelliIdentities/IsInducingCoeMatrix.lean"
declarations: ["UpperTheory.Reformulated.B.Qk27.Jm", "UpperTheory.Reformulated.B.Qk27.inUJ", "UpperTheory.Reformulated.B.Qk27.aux4"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "03429c2c655d48de03a9c73c45fcc2f27a029a549895f01291060ca2f5909a23", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 5, "verified": 3, "wrong": 0}
---

# Setting

The module works in the namespace `UpperTheory.Reformulated.B.Qk27`. Throughout, $n$ is a natural number, implicitly quantified in every declaration, and $\varepsilon$ is a function $\mathrm{Fin}(n)\to \mathrm{Bool}$. Write

$$
M_n=\mathrm{Matrix}(\mathrm{Fin}(n),\mathrm{Fin}(n),\mathbb C)
$$

for the ring of square complex matrices indexed by $\mathrm{Fin}(n)$, and write

$$
G_n=M_n^\times
$$

for its group of units. Conjugate transpose is denoted by $X^*$. All types occurring here—$\mathbb N$, $\mathrm{Fin}(n)$, $\mathrm{Bool}$, $\mathbb C$, $M_n$, $G_n$, subgroups and subtypes—lie in `Type` at universe level $0$, not in a higher universe. The definitions D1, D2, D6 and D7 are noncomputable.

## D1. `UpperTheory.Reformulated.B.Qk27.Jm`

This is a noncomputable definition. It takes an implicit $n$ and an explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and returns a matrix

$$
J_\varepsilon:M_n.
$$

The matrix $J_\varepsilon$ is diagonal. Its diagonal entry at index $a$ is $1$ if $\varepsilon(a)=\mathrm{true}$, and is $-1$ otherwise, i.e. if $\varepsilon(a)=\mathrm{false}$. All off-diagonal entries are $0$.

## D2. `UpperTheory.Reformulated.B.Qk27.inUJ`

This is a noncomputable definition. It takes an implicit $n$, an explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and an explicit matrix $g:M_n$. It returns the proposition

$$
g^* J_\varepsilon g = J_\varepsilon,
$$

where multiplication is matrix multiplication. The matrix $g$ is not required to be invertible.

## D3. `UpperTheory.Reformulated.B.Qk27.aux3`

For every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and every $g,h:G_n$, if

$$
g\in S_\varepsilon
\quad\text{and}\quad
h\in S_\varepsilon,
$$

where

$$
S_\varepsilon=\{\,u\in G_n\mid \operatorname{inUJ}(\varepsilon)(u)\,\},
$$

then

$$
g h\in S_\varepsilon.
$$

Here $n$, $g$, and $h$ are implicit, while $\varepsilon$ is explicit. Equivalently, $S_\varepsilon$ is closed under multiplication.

In the proof, one unfolds membership in $S_\varepsilon$ and the definition of `inUJ`. The underlying matrix of the product $g h$ is the product of the underlying matrices, and

$$
(g h)^*=h^* g^*.
$$

Thus

$$
(g h)^*J_\varepsilon(g h)
= h^*g^*J_\varepsilon g h
= h^*(g^*J_\varepsilon g)h.
$$

The hypothesis for $g$ gives $g^*J_\varepsilon g=J_\varepsilon$, so this becomes $h^*J_\varepsilon h$. The hypothesis for $h$ gives $h^*J_\varepsilon h=J_\varepsilon$. Associativity of matrix multiplication is used to regroup the factors.

## D4. `UpperTheory.Reformulated.B.Qk27.aux4`

For every $n$ and every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, let $1$ be the identity unit of $G_n$. Then

$$
(\uparrow 1)^*J_\varepsilon(\uparrow 1)=J_\varepsilon,
$$

where $\uparrow 1$ denotes the underlying identity matrix of the unit $1$. Here $n$ is implicit and $\varepsilon$ is explicit. Equivalently, the identity unit belongs to $S_\varepsilon$.

The proof uses that the underlying matrix of the identity unit is the identity matrix, that its conjugate transpose is itself, and that left and right multiplication by the identity matrix leave $J_\varepsilon$ unchanged.

## D5. `UpperTheory.Reformulated.B.Qk27.aux5`

For every $n$, every $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and every $g:G_n$, if

$$
g\in S_\varepsilon,
$$

then

$$
g^{-1}\in S_\varepsilon.
$$

Here $n$ is implicit, $\varepsilon$ is explicit, and $g$ is implicit. Equivalently, $S_\varepsilon$ is closed under inverses.

For the proof, let $A$ be the underlying matrix of $g$, let $B$ be the underlying matrix of $g^{-1}$, and put $J=J_\varepsilon$. Then $A B=1$. The hypothesis gives $A^*J A=J$. Starting from $B^*J B$, one replaces $J$ by $A^*J A$ and obtains

$$
B^*(A^*J A)B.
$$

By associativity and $(AB)^*=B^*A^*$, this equals

$$
(AB)^*J(AB).
$$

Since $AB=1$, this becomes $1^*J1=J$. Hence $B^*J B=J$.

## D6. `UpperTheory.Reformulated.B.Qk27.UJ`

This is a noncomputable definition. It takes an implicit $n$ and an explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and returns a subgroup

$$
UJ(\varepsilon)\le G_n.
$$

Its carrier is

$$
S_\varepsilon=\{\,g\in G_n\mid \operatorname{inUJ}(\varepsilon)(\uparrow g)\,\},
$$

i.e. the set of units whose underlying matrix satisfies `inUJ` for $\varepsilon$. The subgroup structure uses `UpperTheory.Reformulated.B.Qk27.aux3` for closure under multiplication, `UpperTheory.Reformulated.B.Qk27.aux4` for containment of the identity, and `UpperTheory.Reformulated.B.Qk27.aux5` for closure under inverses. The group operation is inherited from $G_n$.

## D7. `UpperTheory.Reformulated.B.Qk27.coeMatrixAlt`

This is a noncomputable definition. It takes an implicit $n$, an explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, and an explicit element $g$ of the subtype $\Uparrow(UJ(\varepsilon))$, i.e. an element of the subgroup $UJ(\varepsilon)$. It returns a matrix

$$
\operatorname{coeMatrixAlt}(\varepsilon)(g):M_n.
$$

The value is obtained by viewing $g$ as an element of $G_n$ and then taking its underlying matrix. Thus, if $g$ corresponds to the unit $u$, then $\operatorname{coeMatrixAlt}(\varepsilon)(g)$ is the matrix underlying $u$. The proof that $u$ lies in $UJ(\varepsilon)$ is ignored.

## D8. `UpperTheory.Reformulated.B.Qk27.isInducing_coeMatrix`

For every implicit $n$ and every explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, the map

$$
\operatorname{coeMatrixAlt}(\varepsilon):
\Uparrow(UJ(\varepsilon))\to M_n
$$

is a topological inducing map. That is, the topology on the subgroup subtype $\Uparrow(UJ(\varepsilon))$ is exactly the topology induced by the matrix-valued map $\operatorname{coeMatrixAlt}(\varepsilon)$.

The proof uses a private auxiliary theorem, `UpperTheory.Reformulated.B.Qk27.Jm_mul_self`, which states that for every $n$ and $\varepsilon$,

$$
J_\varepsilon J_\varepsilon=1.
$$

This holds because $J_\varepsilon$ is diagonal with diagonal entries $1$ or $-1$, so multiplying it by itself gives the identity matrix.

Let $J=J_\varepsilon$. The proof defines a continuous map

$$
k:M_n\to M_n\times M_n^{\mathrm{op}},
\qquad
k(X)=\bigl(X,\ \operatorname{op}(J(X^*J))\bigr),
$$

where $M_n^{\mathrm{op}}$ is the opposite monoid of $M_n$. This map is continuous because conjugate transpose and multiplication by the fixed matrix $J$ are continuous. The map $\operatorname{coeMatrixAlt}(\varepsilon)$ is continuous because it is the underlying-value map on units composed with the subtype inclusion.

For an element $g$ of $UJ(\varepsilon)$, write $u$ for its underlying unit and $A$ for the underlying matrix. Membership in $UJ(\varepsilon)$ gives

$$
A^*J A=J.
$$

Using $J J=1$, one checks that the underlying matrix of $u^{-1}$ is

$$
J(A^*J).
$$

Indeed,

$$
\bigl(J(A^*J)\bigr)A
=J(A^*J A)
=J J
=1,
$$

so $J(A^*J)$ is a left inverse of $A$ in the unit group and hence equals $u^{-1}$. Therefore

$$
k(A)=\bigl(A,\ \operatorname{op}(\uparrow u^{-1})\bigr).
$$

Consequently, the composition

$$
k\circ \operatorname{coeMatrixAlt}(\varepsilon)
$$

equals the standard unit embedding

$$
u\mapsto \bigl(\uparrow u,\ \operatorname{op}(\uparrow u^{-1})\bigr)
$$

composed with the subtype inclusion from $\Uparrow(UJ(\varepsilon))$ to $G_n$.

The standard unit embedding is inducing by `Units.isInducing_embedProduct`, and the subtype inclusion is inducing by `Topology.IsInducing.subtypeVal`. Their composition is inducing, so $k\circ \operatorname{coeMatrixAlt}(\varepsilon)$ is inducing. Since both $\operatorname{coeMatrixAlt}(\varepsilon)$ and $k$ are continuous, the composition criterion `Topology.IsInducing.of_comp` gives that $\operatorname{coeMatrixAlt}(\varepsilon)$ itself is inducing.
