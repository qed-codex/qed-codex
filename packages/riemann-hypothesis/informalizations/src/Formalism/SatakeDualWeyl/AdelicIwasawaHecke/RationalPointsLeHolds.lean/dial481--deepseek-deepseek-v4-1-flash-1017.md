---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/RationalPointsLeHolds.lean"
declarations: ["Formalism.UG.P.base_change_mem_holds", "Formalism.UG.P.rational_points_le_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bcec1be676ac32dcc6ac3aa02cfe17f08fa3ae20be5e17c36e920970af965e56", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

The module is a `noncomputable section`. It is placed in the namespace `Formalism.UG.P`, and it opens the namespaces `Matrix`, `TensorProduct`, and `Formalism.UG`. Thus unqualified names used in the module refer to the corresponding declarations in `Formalism.UG`, such as `Formalism.UG.cT`, `Formalism.UG.UJ`, `Formalism.UG.bc`, `Formalism.UG.ratPts`, and `Formalism.UG.UPts`.

There are no ambient variables declared once for all declarations. Each theorem carries its own binders. Every type variable appearing in the declarations lies in `Type` (the lowest universe), not in an arbitrary universe. The module contains no definitions, structures, or classes; it contains only the three theorems listed below.

For a unit $g$ of $GL_n(A)$, notation such as “the matrix of $g$” means its underlying matrix in $M_n(A)$.

## D1. `Formalism.UG.P.cT_map`

Let $A,B,m,p$ be types in `Type`, with $A$ and $B$ commutative rings. Let

$$
\sigma : A \to A,\qquad \sigma' : B \to B
$$

be ring homomorphisms, let

$$
\varphi : A \to B
$$

be a ring homomorphism, and assume

$$
\varphi \circ \sigma = \sigma' \circ \varphi.
$$

For every matrix $M : \operatorname{Matrix} m p A$, the theorem states

$$
\operatorname{cT}_{\sigma'}\bigl(M^\varphi\bigr)
=
\bigl(\operatorname{cT}_{\sigma} M\bigr)^\varphi,
$$

where $M^\varphi$ denotes the matrix obtained by applying $\varphi$ entrywise, and similarly on the right. Equivalently, transposition-and-entrywise-base-change commutes with the compatible endomorphisms $\sigma,\sigma'$.

In the Lean binders, the type parameters $A,B,m,p$ are implicit; the homomorphisms $\sigma,\sigma',\varphi$, the compatibility hypothesis $h : \varphi \circ \sigma = \sigma' \circ \varphi$, and the matrix $M$ are explicit.

For the proof, one compares entries. For indices $i,j$, the left entry is

$$
\sigma'(\varphi(M_{j i})),
$$

while the right entry is

$$
\varphi(\sigma(M_{j i})).
$$

These are equal by applying the assumed equality of ring homomorphisms to the element $M_{j i}$. The proof uses unfolding of `Formalism.UG.cT`, the transpose-entry formula, the matrix-map-entry formula, and `RingHom.congr_fun` applied to the compatibility equality.

## D2. `Formalism.UG.P.base_change_mem_holds`

This theorem has no explicit arguments. It proves the proposition `Formalism.UG.BCMem`. Unfolded, it states the following.

For every types $A,B$ in `Type` with commutative ring structures, every type $n$ in `Type` with `Fintype n` and `DecidableEq n`, every ring endomorphisms

$$
\sigma : A \to A,\qquad \sigma' : B \to B,
$$

and every ring homomorphism

$$
\varphi : A \to B,
$$

if

$$
\varphi \circ \sigma = \sigma' \circ \varphi,
$$

then for every matrix $J : \operatorname{Matrix} n n A$ and every $g \in GL_n(A)$,

$$
g \in \operatorname{UJ}(\sigma,J)
\quad\Longrightarrow\quad
\operatorname{bc}(\varphi)(g) \in \operatorname{UJ}(\sigma',J^\varphi),
$$

where $J^\varphi$ is the entrywise image of $J$ under $\varphi$. Here $\operatorname{UJ}(\sigma,J)$ is the subgroup of $GL_n(A)$ whose elements $g$ satisfy

$$
\operatorname{cT}_\sigma(g)\cdot J\cdot g = J,
$$

with $g$ interpreted as its underlying matrix.

For the proof, assume

$$
\operatorname{cT}_\sigma(g)\cdot J\cdot g = J.
$$

The goal is to show

$$
\operatorname{cT}_{\sigma'}\bigl(\operatorname{bc}(\varphi)(g)\bigr)
\cdot J^\varphi
\cdot \operatorname{bc}(\varphi)(g)
=
J^\varphi.
$$

The underlying matrix of $\operatorname{bc}(\varphi)(g)$ is definitionally the entrywise image $g^\varphi$. Rewriting this, applying D1 `Formalism.UG.P.cT_map` with the compatibility hypothesis $\varphi\circ\sigma=\sigma'\circ\varphi$, and then using the multiplicativity of entrywise matrix mapping in reverse twice, the left-hand side becomes the entrywise image under $\varphi$ of

$$
\operatorname{cT}_\sigma(g)\cdot J\cdot g.
$$

By the assumed membership equality, this last matrix is $J$, so its entrywise image is $J^\varphi$. Thus the required membership holds.

## D3. `Formalism.UG.P.rational_points_le_holds`

This theorem has no explicit arguments. It proves the proposition `Formalism.UG.RatPtsLe`. Unfolded, it states the following.

For every types $F,E$ in `Type` with $F$ a field, $E$ a commutative ring, and an $F$-algebra structure on $E$, every type $n$ in `Type` with `Fintype n` and `DecidableEq n`, every $F$-algebra homomorphism

$$
\sigma : E \to E,
$$

every matrix $J : \operatorname{Matrix} n n E$, and every type $R$ in `Type` with a commutative ring structure and an $F$-algebra structure, one has the subgroup inclusion

$$
\operatorname{ratPts}(\sigma,J,R)
\le
\operatorname{UPts}(\sigma,J,R)
$$

inside $GL_n(E \otimes_F R)$.

Here `Formalism.UG.ratPts` is the image under $\operatorname{bc}(\operatorname{inclE})$ of the subgroup $\operatorname{UJ}(\sigma,J)$, where $\sigma$ is regarded as a ring homomorphism $E\to E$, and `Formalism.UG.UPts` is the subgroup

$$
\operatorname{UJ}\bigl(\operatorname{sigR}(\sigma,R), J^{\operatorname{inclE}}\bigr),
$$

where $J^{\operatorname{inclE}}$ is the entrywise image of $J$ under the natural map $E \to E\otimes_F R$.

For the proof, take an element $x$ in $\operatorname{ratPts}(\sigma,J,R)$. Since this subgroup is the image of $\operatorname{UJ}(\sigma,J)$ under $\operatorname{bc}(\operatorname{inclE})$, there exists $g \in \operatorname{UJ}(\sigma,J)$ such that $x = \operatorname{bc}(\operatorname{inclE})(g)$. One first verifies the compatibility relation

$$
\operatorname{inclE}\circ \sigma
=
\operatorname{sigR}(\sigma,R)\circ \operatorname{inclE}
$$

as ring homomorphisms $E \to E\otimes_F R$. This is checked on elements by the tensor-product computation for `Formalism.UG.sigR` and `Formalism.UG.inclE`.

Then D2 `Formalism.UG.P.base_change_mem_holds` is applied with $A=E$, $B=E\otimes_F R$, endomorphisms $\sigma$ and $\operatorname{sigR}(\sigma,R)$, base-change homomorphism $\operatorname{inclE}$, compatibility relation above, matrix $J$, and element $g$. It yields

$$
\operatorname{bc}(\operatorname{inclE})(g)
\in
\operatorname{UJ}\bigl(\operatorname{sigR}(\sigma,R), J^{\operatorname{inclE}}\bigr),
$$

which is exactly the statement that $x \in \operatorname{UPts}(\sigma,J,R)$. Hence

$$
\operatorname{ratPts}(\sigma,J,R)
\le
\operatorname{UPts}(\sigma,J,R).
$$
