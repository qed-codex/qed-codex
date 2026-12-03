---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldOfRepresentation.lean"
declarations: ["GlobalTheory.BI.transportRep", "GlobalTheory.BI.transportRep_apply", "GlobalTheory.BI.character_transportRep", "GlobalTheory.BI.isIrreducible_transportRep"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ea367afcc6a946ab81686840bbbdf0a3b325c9b95c457013bce43d64d7501634", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 2, "verified": 4, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.BI`, and it opens the same namespace. All definitions are noncomputable.

For D1–D5, the ambient variables are implicit types $K,G,V,W$, all lying in `Type`, with the following implicit assumptions in order:
- $K$ is a field.
- $G$ is a group.
- $V$ is an additive commutative group and a $K$-module.
- $W$ is an additive commutative group and a $K$-module.

No finite-dimensionality assumption is present in this common section. The parameters $\rho$ and $e$ in the declarations below are explicit. For D6, the theorem is a closed statement with its own explicit quantifiers over $K,L,G,V,\rho$; all these types also lie in `Type`.

## D1. `GlobalTheory.BI.transportRep`

Given the implicit types and assumptions above, and explicit parameters
- $\rho$: a representation of $G$ on $V$ over $K$,
- $e$: a $K$-linear isomorphism $V \to W$,

the definition returns a representation of $G$ on $W$ over $K$. For each $g \in G$, the corresponding $K$-linear endomorphism of $W$ is the conjugate of $\rho(g)$ by $e$, namely

$$
w \longmapsto e\bigl(\rho(g)(e^{-1}(w))\bigr).
$$

Equivalently, it is $e \circ \rho(g) \circ e^{-1}$. The representation laws are the structure fields: conjugation sends the identity endomorphism to the identity, and sends multiplication of endomorphisms to multiplication of the conjugates. These fields are proved by extensionality and simplification.

## D2. `GlobalTheory.BI.transportRep_apply`

With the same implicit types and assumptions as D1, and explicit parameters
- $\rho$: a representation of $G$ on $V$ over $K$,
- $e$: a $K$-linear isomorphism $V \to W$,
- $g \in G$,
- $w \in W$,

the theorem states

$$
\bigl(\texttt{transportRep}(\rho,e)\bigr)(g)(w)
=
e\bigl(\rho(g)(e^{-1}(w))\bigr).
$$

The proof is by reflexivity: the right-hand side is exactly the definition of the action of the transported representation.

## D3. `GlobalTheory.BI.character_transportRep`

With the same implicit types and assumptions as D1, together with the implicit assumptions that $V$ and $W$ are finite-dimensional over $K$, and with explicit parameters
- $\rho$: a representation of $G$ on $V$ over $K$,
- $e$: a $K$-linear isomorphism $V \to W$,
- $g \in G$,

the theorem states

$$
\bigl(\texttt{transportRep}(\rho,e)\bigr).\mathrm{character}(g)
=
\rho.\mathrm{character}(g).
$$

Both sides are elements of $K$. The proof applies `LinearMap.trace_conj'` to the linear map $\rho(g)$ and the linear equivalence $e$: conjugation of an endomorphism by a linear equivalence does not change its trace.

## D4. `GlobalTheory.BI.transportSubOrderIso`

With the same implicit types and assumptions as D1, and explicit parameters
- $\rho$: a representation of $G$ on $V$ over $K$,
- $e$: a $K$-linear isomorphism $V \to W$,

let $\tau = \texttt{transportRep}(\rho,e)$. The definition returns an order isomorphism

$$
\operatorname{Subrep}(\tau) \;\simeq_o\; \operatorname{Subrep}(\rho)
$$

between the lattice of subrepresentations of $\tau$ on $W$ and the lattice of subrepresentations of $\rho$ on $V$, ordered by inclusion.

On a subrepresentation $S$ of $\tau$, the forward map sends $S$ to the subrepresentation of $\rho$ whose underlying submodule is the preimage of $S$ under $e$, i.e.

$$
e^{-1}(S)=\{v \in V : e(v) \in S\}.
$$

This is stable under $\rho$: if $v \in e^{-1}(S)$, then

$$
e(\rho(g)(v)) = \tau(g)(e(v)) \in S.
$$

The inverse map sends a subrepresentation $T$ of $\rho$ to the subrepresentation of $\tau$ whose underlying submodule is the preimage of $T$ under $e^{-1}$, equivalently the image $e(T)\subseteq W$:

$$
\{w \in W : e^{-1}(w) \in T\} = e(T).
$$

This is stable under $\tau$ because if $w \in e(T)$, then

$$
e^{-1}(\tau(g)(w)) = \rho(g)(e^{-1}(w)) \in T.
$$

The two maps are inverse to each other by extensionality and the bijectivity of $e$. The order-reflection field says that for subrepresentations $S,T$ of $\tau$,

$$
S \le T
\quad\Longleftrightarrow\quad
e^{-1}(S) \le e^{-1}(T).
$$

The forward implication follows by applying the inclusion to $e^{-1}(w)$ for $w \in S$; the reverse implication follows directly from the definition of the preimage.

## D5. `GlobalTheory.BI.isIrreducible_transportRep`

With the same implicit types and assumptions as D1, and explicit parameters
- $\rho$: a representation of $G$ on $V$ over $K$,
- $e$: a $K$-linear isomorphism $V \to W$,
- $h$: a proof that $\rho$ is irreducible,

the theorem concludes that

$$
\texttt{transportRep}(\rho,e)
$$

is irreducible.

The proof interprets irreducibility as the property that the lattice of subrepresentations is a simple order. The hypothesis $h$ gives a simple-order structure on $\operatorname{Subrep}(\rho)$. By the order isomorphism of D4, this simple-order structure transfers to $\operatorname{Subrep}(\texttt{transportRep}(\rho,e))$, which is exactly irreducibility of the transported representation.

## D6. `GlobalTheory.BI.isChar_and_isIrrChar_of_rep`

For all types $K,L,G,V$ in `Type` with
- $K$ a field,
- $L$ a field,
- an algebra structure $K \to L$,
- $G$ a group,
- $V$ an additive commutative group and a $K$-module,
- $V$ finite-dimensional over $K$,

and for every representation $\rho$ of $G$ on $V$ over $K$, define

$$
\chi(g) = \operatorname{algebraMap}_{K,L}\bigl(\rho.\mathrm{character}(g)\bigr)
\in L.
$$

The theorem states the conjunction:
1. $\chi$ is a character over $K$ with values in $L$, i.e. `IsChar K L χ`.
2. If $\rho$ is irreducible, then $\chi$ is an irreducible character over $K$ with values in $L$, i.e. `IsIrrChar K L χ`.

Equivalently, the theorem provides a representation over $K$ on a finite coordinate space whose character maps to $\chi$ under the algebra map $K \to L$, and under the extra hypothesis that $\rho$ is irreducible, it provides such a representation that is also irreducible.

The proof fixes $K,L,G,V,\rho$. It chooses a $K$-linear equivalence

$$
e : V \to K^{\dim_K V}
$$

using a finite basis of $V$, and sets $n = \dim_K V$. For every $g\in G$, the character of the transported representation $\texttt{transportRep}(\rho,e)$ at $g$ equals the character of $\rho$ at $g$, by `LinearMap.trace_conj'` applied to $\rho(g)$ and $e$. This gives the equality of characters needed for both parts.

For the first part, the witness is the integer $n=\dim_K V$ and the transported representation on $K^n$. The character condition follows from the established character equality.

For the second part, assume $\rho$ is irreducible. The order isomorphism of D4 transfers the simple-order property from $\operatorname{Subrep}(\rho)$ to $\operatorname{Subrep}(\texttt{transportRep}(\rho,e))$, so the transported representation is irreducible. Taking the same $n$ and the same transported representation gives the required `IsIrrChar` witness; the character condition again follows from the established character equality.
