---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/InclusionInjective.lean"
declarations: ["Formalism.UG.P.bc_coe", "Formalism.UG.P.incl_cT_map", "Formalism.UG.P.bc_mem", "Formalism.UG.P.UG_inclusion_injective"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0c9f86afc6c0c04d6f0285958d3ebcc5e8e34809fcd3d4c70a52d96401ee6a81", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 4, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable section`. It opens the `Matrix` and `TensorProduct` namespaces, and also opens `Formalism.UG`. All declarations below live in the namespace `Formalism.UG.P`, so their full names are as listed.

There are no ambient section variables: each declaration binds its own type parameters and assumptions. All type parameters appearing in these declarations lie in `Type` (universe 0), not in a higher universe. The usual assumptions are: commutative rings for `CommRing`, fields for `Field`, finite index types for `Fintype`, decidable equality for `DecidableEq`, and algebra structures for `Algebra`. The notation `GL n A` means the unit group of the matrix ring `Matrix n n A`. We cite the reference definitions `Formalism.UG.bc`, `Formalism.UG.cT`, `Formalism.UG.UJ`, `Formalism.UG.inclE`, and `Formalism.UG.InclInj`.

---

D1. `Formalism.UG.P.bc_coe`

Let $A$ and $B$ be commutative rings, let $n$ be a finite type with decidable equality, let $\varphi : A \to B$ be a ring homomorphism, and let $g \in GL_n(A)$. Then the matrix underlying the unit $\mathrm{bc}(\varphi)(g) \in GL_n(B)$ is exactly the entrywise $\varphi$-image of the matrix underlying $g$:

$$
\bigl((\mathrm{bc}(\varphi)(g)) : \mathrm{Mat}_{n,n}(B)\bigr)
=
\bigl((g : \mathrm{Mat}_{n,n}(A)).\mathrm{map}(\varphi)\bigr).
$$

Here $A,B,n$ are implicit parameters, while $\varphi$ and $g$ are explicit.

The proof is by definitional equality: `bc` is defined by mapping units along the entrywise matrix map induced by $\varphi$, so the coercion of the resulting unit to a matrix is the matrix map itself.

---

D2. `Formalism.UG.P.incl_cT_map`

Let $A$ and $B$ be commutative rings, let $m$ and $p$ be arbitrary types, let $\sigma : A \to A$ and $\sigma' : B \to B$ be ring endomorphisms, let $\varphi : A \to B$ be a ring homomorphism, and assume

$$
\varphi \circ \sigma = \sigma' \circ \varphi
$$

as ring homomorphisms. For every matrix $M : \mathrm{Mat}_{m,p}(A)$, one has

$$
\mathrm{cT}_{\sigma'}\bigl(M.\mathrm{map}(\varphi)\bigr)
=
\bigl(\mathrm{cT}_{\sigma}(M)\bigr).\mathrm{map}(\varphi).
$$

Here $\mathrm{cT}_{\sigma}(M)$ is the reference operation $(\mathrm{map}(\sigma)(M))^\top$. The parameters $A,B,m,p$ are implicit; $\sigma,\sigma',\varphi,h,M$ are explicit.

The proof is entrywise. For each entry $(i,j)$, the left side is

$$
\sigma'(\varphi(M_{j i})),
$$

while the right side is

$$
\varphi(\sigma(M_{j i})).
$$

The hypothesis $\varphi \circ \sigma = \sigma' \circ \varphi$ gives equality of these two values, so matrix extensionality finishes the proof.

---

D3. `Formalism.UG.P.bc_mem`

Let $A$ and $B$ be commutative rings, let $n$ be a finite type with decidable equality, let $\sigma : A \to A$ and $\sigma' : B \to B$ be ring endomorphisms, let $\varphi : A \to B$ be a ring homomorphism, and assume

$$
\varphi \circ \sigma = \sigma' \circ \varphi.
$$

Let $J : \mathrm{Mat}_{n,n}(A)$, let $g \in GL_n(A)$, and assume $g \in \mathrm{UJ}_{\sigma}(J)$, meaning

$$
\mathrm{cT}_{\sigma}(g)\,J\,g = J.
$$

Then

$$
\mathrm{bc}(\varphi)(g) \in \mathrm{UJ}_{\sigma'}\bigl(J.\mathrm{map}(\varphi)\bigr),
$$

i.e.

$$
\mathrm{cT}_{\sigma'}\bigl(\mathrm{bc}(\varphi)(g)\bigr)
\cdot
(J.\mathrm{map}(\varphi))
\cdot
\mathrm{bc}(\varphi)(g)
=
J.\mathrm{map}(\varphi).
$$

Here $A,B,n$ are implicit; $\sigma,\sigma',\varphi,h,J,g,hg$ are explicit.

The proof first rewrites the underlying matrix of $\mathrm{bc}(\varphi)(g)$ using D1, `bc_coe`. Then it applies D2, `incl_cT_map`, to move $\mathrm{cT}$ through the entrywise map $\varphi$. Finally it uses functoriality of entrywise matrix maps with respect to multiplication, pulling $\varphi$ outside the two matrix products, and substitutes the assumed equality $\mathrm{cT}_{\sigma}(g) J g = J$.

---

D4. `Formalism.UG.P.inclE_injective`

Let $F$ be a field, let $E$ be a commutative ring with an $F$-algebra structure, let $R$ be a commutative ring with an $F$-algebra structure, and assume $R$ is nontrivial. Then the canonical ring homomorphism

$$
\mathrm{inclE}_R : E \to E \otimes_F R
$$

is injective. Here $F,E,R$ are explicit; the field, ring, algebra, and nontriviality assumptions are instance parameters.

The proof takes $x,y \in E$ with $\mathrm{inclE}_R(x)=\mathrm{inclE}_R(y)$. It applies the Mathlib theorem `Algebra.TensorProduct.includeLeft_injective`, which says that the left inclusion $E \to E \otimes_F R$ is injective provided the structure map $F \to R$ is injective. Since $F$ is a field and $R$ is nontrivial, the algebra map $F \to R$ is injective. Hence $x=y$.

---

D5. `Formalism.UG.P.UG_inclusion_injective`

This theorem has no explicit parameters and asserts the proposition `Formalism.UG.InclInj`. Concretely, it states that for every field $F$, every commutative ring $E$ with an $F$-algebra structure, every finite type $n$ with decidable equality, and every commutative ring $R$ with an $F$-algebra structure such that $R$ is nontrivial, the map

$$
\mathrm{bc}\bigl(\mathrm{inclE}_R\bigr)
:
GL_n(E) \to GL_n(E \otimes_F R)
$$

is injective.

The proof fixes $F,E,n,R$ and the nontriviality of $R$. Let $g,g' \in GL_n(E)$ and suppose

$$
\mathrm{bc}(\mathrm{inclE}_R)(g)=\mathrm{bc}(\mathrm{inclE}_R)(g').
$$

Applying `Units.ext`, it suffices to prove equality of the underlying matrices. Taking the unit coercion of the hypothesis and rewriting both sides with D1, `bc_coe`, gives

$$
(g : \mathrm{Mat}_{n,n}(E)).\mathrm{map}(\mathrm{inclE}_R)
=
(g' : \mathrm{Mat}_{n,n}(E)).\mathrm{map}(\mathrm{inclE}_R).
$$

Extracting the $(i,j)$-entry yields

$$
\mathrm{inclE}_R(g_{ij}) = \mathrm{inclE}_R(g'_{ij}).
$$

By D4, `inclE_injective`, applied using the nontriviality of $R$, we get $g_{ij}=g'_{ij}$. Matrix extensionality then gives equality of the underlying matrices, and hence $g=g'$. Thus `InclInj` holds.
