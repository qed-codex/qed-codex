---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/KoszulLowersPower.lean"
declarations: ["Formalism.REAL.coeMatrixAlt", "Formalism.REAL.coeMatrix_left_inv", "Formalism.REAL.continuous_coeMatrix", "Formalism.REAL.isClosed_pseudoUnitary", "Formalism.REAL.range_coeMatrix", "Formalism.REAL.isInducing_coeMatrix", "Formalism.REAL.injective_coeMatrix", "Formalism.REAL.isClosedEmbeddingMatrix", "Formalism.REAL.uJLocCompact_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fdd6cd20c18e19701a6d2390d69c6b838613d1d45d91769798355069a980fb6c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 1, "verified": 9, "wrong": 0}
---

# Setting

This module is in the namespace `Formalism.REAL`, inside a `noncomputable section`, and it opens the `Matrix` and `Topology` namespaces. Thus the definition `Formalism.REAL.coeMatrixAlt` is noncomputable.

Throughout, $n:\mathbb N$ is an implicit natural number, $\varepsilon:\operatorname{Fin} n\to \mathrm{Bool}$, and matrices are $n\times n$ complex matrices, denoted `Matrix (Fin n) (Fin n) ℂ`. These matrix types lie in ordinary `Type`. We use the reference definitions:

- `Formalism.REAL.Jm ε`: the diagonal matrix with diagonal entry $1$ where $\varepsilon$ is true and $-1$ where $\varepsilon$ is false.
- `Formalism.REAL.inUJ ε g`: the predicate $g^\mathsf H Jm(\varepsilon) g = Jm(\varepsilon)$, where $g^\mathsf H$ is conjugate transpose.
- `Formalism.REAL.UJ ε`: the subgroup of the unit group of $n\times n$ complex matrices whose underlying matrices satisfy `inUJ ε`.
- `Formalism.REAL.UJEmb` and `Formalism.REAL.UJLocCompact`: the propositions defined in the reference material.

In formulas below, $1$ denotes the identity matrix, and for a unit $g$ we write its underlying matrix by the same symbol when no confusion arises.

---

## D1. `Formalism.REAL.coeMatrixAlt`

This is a definition. For each $n:\mathbb N$ (implicit) and $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), it defines a function

$$
\operatorname{coeMatrixAlt}_\varepsilon : UJ(\varepsilon)\to \operatorname{Matrix}(\operatorname{Fin} n)(\operatorname{Fin} n)(\mathbb C).
$$

An element $g\in UJ(\varepsilon)$ is a unit of the matrix monoid together with a proof that its underlying matrix satisfies `inUJ ε`. The function sends $g$ to the underlying matrix of that unit, forgetting the unit structure and the subgroup membership. There are no additional hypotheses.

---

## D2. `Formalism.REAL.coeMatrix_left_inv`

For $n:\mathbb N$ (implicit), $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), $g:\operatorname{Matrix}(\operatorname{Fin} n)(\operatorname{Fin} n)(\mathbb C)$ (explicit), and a hypothesis

$$
hg : \texttt{inUJ}\ \varepsilon\ g,
$$

the theorem states

$$
\bigl(Jm(\varepsilon)\, g^\mathsf H\, Jm(\varepsilon)\bigr)\, g = 1.
$$

Thus $Jm(\varepsilon)g^\mathsf H Jm(\varepsilon)$ is a left inverse of $g$.

The proof rewrites the left-hand side using associativity:

$$
(Jm(\varepsilon)g^\mathsf H Jm(\varepsilon))g
  = Jm(\varepsilon)\,(g^\mathsf H Jm(\varepsilon)g).
$$

The hypothesis $hg$ says $g^\mathsf H Jm(\varepsilon)g=Jm(\varepsilon)$, so this becomes $Jm(\varepsilon)Jm(\varepsilon)$. The proof uses the auxiliary identity $Jm(\varepsilon)Jm(\varepsilon)=1$, established privately in the module by unfolding the diagonal definition of $Jm(\varepsilon)$, applying the formula for multiplication of diagonal matrices, and checking the two cases $\varepsilon(a)=\mathrm{true}$ and $\varepsilon(a)=\mathrm{false}$.

---

## D3. `Formalism.REAL.coeMatrix_inv_eq`

For $n:\mathbb N$ (implicit), $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), and $g:UJ(\varepsilon)$ (explicit), the theorem states that the matrix underlying the inverse unit of $g$ is

$$
\bigl(\text{underlying matrix of }g^{-1}\bigr)
  =
  Jm(\varepsilon)\,
  \bigl(\operatorname{coeMatrixAlt}_\varepsilon(g)\bigr)^\mathsf H\,
  Jm(\varepsilon).
$$

Equivalently, if $g$ is viewed as a unit matrix in $UJ(\varepsilon)$, then

$$
\uparrow(g^{-1}) = Jm(\varepsilon)\,(\uparrow g)^\mathsf H Jm(\varepsilon).
$$

The proof applies the unit lemma `Units.inv_eq_of_mul_eq_one_left` to D2. Indeed, D2 applied to the underlying matrix of $g$, using the subgroup membership proof $g.2$, gives

$$
\bigl(Jm(\varepsilon)(\uparrow g)^\mathsf H Jm(\varepsilon)\bigr)(\uparrow g)=1.
$$

Hence the inverse of $g$ is $Jm(\varepsilon)(\uparrow g)^\mathsf H Jm(\varepsilon)$.

---

## D4. `Formalism.REAL.continuous_coeMatrix`

For $n:\mathbb N$ (implicit) and $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), the theorem states that

$$
\operatorname{coeMatrixAlt}_\varepsilon : UJ(\varepsilon)\to \operatorname{Matrix}(\operatorname{Fin} n)(\operatorname{Fin} n)(\mathbb C)
$$

is continuous, with respect to the topology inherited by $UJ(\varepsilon)$ as a subtype of the unit group and the usual topology on matrices.

The proof composes two continuous maps: the map taking a unit to its underlying element (`Units.continuous_val`) and the subtype inclusion $UJ(\varepsilon)\to$ the unit group (`continuous_subtype_val`).

---

## D5. `Formalism.REAL.isClosed_pseudoUnitary`

For $n:\mathbb N$ (implicit) and $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), the theorem states that the set

$$
\{g:\operatorname{Matrix}(\operatorname{Fin} n)(\operatorname{Fin} n)(\mathbb C)\mid \texttt{inUJ}\ \varepsilon\ g\}
  =
  \{g\mid g^\mathsf H Jm(\varepsilon)g=Jm(\varepsilon)\}
$$

is closed.

The proof rewrites the defining condition as the equality $g^\mathsf H Jm(\varepsilon)g=Jm(\varepsilon)$. The map

$$
g\mapsto g^\mathsf H Jm(\varepsilon)g
$$

is continuous because conjugate transpose and matrix multiplication are continuous and $Jm(\varepsilon)$ is constant. The set is therefore the equalizer of this continuous map and the constant map $g\mapsto Jm(\varepsilon)$, so it is closed by `isClosed_eq`.

---

## D6. `Formalism.REAL.range_coeMatrix`

For $n:\mathbb N$ (implicit) and $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), the theorem states

$$
\operatorname{Set.range}(\operatorname{coeMatrixAlt}_\varepsilon)
  =
  \{g:\operatorname{Matrix}(\operatorname{Fin} n)(\operatorname{Fin} n)(\mathbb C)\mid \texttt{inUJ}\ \varepsilon\ g\}.
$$

That is, the matrices arising from elements of $UJ(\varepsilon)$ are exactly the pseudo-unitary matrices satisfying $g^\mathsf H Jm(\varepsilon)g=Jm(\varepsilon)$.

The proof proceeds by extensionality. If $g=\operatorname{coeMatrixAlt}_\varepsilon(u)$ for some $u\in UJ(\varepsilon)$, then the subgroup membership proof of $u$ gives `inUJ ε g`. Conversely, suppose `inUJ ε g`. By D2, the matrix

$$
h=Jm(\varepsilon)g^\mathsf H Jm(\varepsilon)
$$

satisfies $hg=1$. Using `mul_eq_one_comm`, one also obtains $gh=1$. Thus $g$ and $h$ form a unit of the matrix monoid. Pairing this unit with the proof `inUJ ε g` gives an element of $UJ(\varepsilon)$ whose underlying matrix is $g$. Hence $g$ lies in the range of `coeMatrixAlt ε`.

---

## D7. `Formalism.REAL.isInducing_coeMatrix`

For $n:\mathbb N$ (implicit) and $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), the theorem states that

$$
\operatorname{coeMatrixAlt}_\varepsilon : UJ(\varepsilon)\to \operatorname{Matrix}(\operatorname{Fin} n)(\operatorname{Fin} n)(\mathbb C)
$$

is inducing: the topology on $UJ(\varepsilon)$ is the initial topology induced by this map.

The proof considers the continuous map

$$
M\mapsto \bigl(M,\ \operatorname{op}(Jm(\varepsilon)M^\mathsf H Jm(\varepsilon))\bigr)
$$

from matrices to the product of the matrix monoid with its opposite monoid. Composing this map with `coeMatrixAlt ε` gives, by D3, the standard embedding of a unit into the product of the monoid and its opposite:

$$
g\mapsto \bigl(\uparrow g,\ \operatorname{op}(\uparrow g^{-1})\bigr).
$$

This composite is the map `Units.embedProduct` composed with the subtype inclusion $UJ(\varepsilon)\to$ the unit group. The map `Units.embedProduct` is inducing, and the subtype inclusion is inducing, so their composite is inducing. Since `coeMatrixAlt ε` is continuous by D4 and the auxiliary product map is continuous, `IsInducing.of_comp` implies that `coeMatrixAlt ε` itself is inducing.

---

## D8. `Formalism.REAL.injective_coeMatrix`

For $n:\mathbb N$ (implicit) and $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ (explicit), the theorem states that

$$
\operatorname{coeMatrixAlt}_\varepsilon
$$

is injective.

The proof takes two elements $a,b\in UJ(\varepsilon)$ with the same underlying matrix. Equality of underlying matrices gives equality of the corresponding units by `Units.ext`, and then equality in the subgroup by `Subtype.ext`.

---

## D9. `Formalism.REAL.isClosedEmbeddingMatrix`

This theorem has no explicit parameters. It proves the proposition `Formalism.REAL.UJEmb`. Unpacked, this means: for every $n:\mathbb N$ and every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, the map

$$
g\in UJ(\varepsilon)\mapsto \text{the underlying matrix of }g
  \in \operatorname{Matrix}(\operatorname{Fin} n)(\operatorname{Fin} n)(\mathbb C)
$$

is a closed embedding, and its range is exactly

$$
\{g:\operatorname{Matrix}(\operatorname{Fin} n)(\operatorname{Fin} n)(\mathbb C)\mid \texttt{inUJ}\ \varepsilon\ g\}.
$$

The proof fixes $n$ and $\varepsilon$. D7 gives that `coeMatrixAlt ε` is inducing, and D8 gives that it is injective; together these give that it is an embedding. D6 identifies its range with the pseudo-unitary set, and D5 shows that this set is closed. Hence the range is closed, so the map is a closed embedding. The range equality is exactly D6. Combining the closed embedding and the range equality gives `UJEmb`.

---

## D10. `Formalism.REAL.uJLocCompact_of`

For an explicit hypothesis

$$
h : \texttt{UJEmb},
$$

the theorem states

$$
\texttt{UJLocCompact}.
$$

Unpacked, this means: assuming `UJEmb`, for every $n:\mathbb N$ and every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, the space $UJ(\varepsilon)$ is locally compact.

The proof fixes $n$ and $\varepsilon$. The matrix space $\operatorname{Matrix}(\operatorname{Fin} n)(\operatorname{Fin} n)(\mathbb C)$ is a finite product of copies of $\mathbb C$, hence is locally compact by `Pi.locallyCompactSpace_of_finite`. The hypothesis $h$ gives a closed embedding of $UJ(\varepsilon)$ into this locally compact matrix space. A closed embedding into a locally compact space makes the domain locally compact, via `IsClosedEmbedding.locallyCompactSpace`. Therefore $UJ(\varepsilon)$ is locally compact for every $n,\varepsilon$, which is exactly `UJLocCompact`.
