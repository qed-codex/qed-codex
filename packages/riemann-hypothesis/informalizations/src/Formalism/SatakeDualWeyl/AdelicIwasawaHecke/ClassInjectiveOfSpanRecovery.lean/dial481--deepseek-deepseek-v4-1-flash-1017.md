---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/ClassInjectiveOfSpanRecovery.lean"
declarations: ["Formalism.UG.P.class_injective_of_span_recovery"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "28ff088b2ec0e236ee845dd172b8abc6d9bff7ee3c522a1ef8de04e9ef5df3f4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a `noncomputable section`. It opens the namespaces `Matrix`, `TensorProduct`, `NumberField`, and `IsDedekindDomain`. Inside the namespace `Formalism.UG.P`, it also opens `Formalism.UG` and `Formalism.UG.CS`.

There are no ambient variables or hypotheses stated once for the whole module, and no custom notation is introduced. The only declaration is a theorem, which is a closed statement with no explicit type parameters at top level. The theorem itself introduces no universe restrictions beyond those already present in the cited propositions `Formalism.UG.CS.SpanRecover`, `Formalism.UG.CS.GlobLatEquiv`, and `Formalism.UG.CS.ClassInj`.

## D1. `Formalism.UG.P.class_injective_of_span_recovery`

This theorem has two explicit hypotheses, in order:

1. `hSpanRecover : Formalism.UG.CS.SpanRecover`
2. `hGlobLatEquiv : Formalism.UG.CS.GlobLatEquiv`

Its conclusion is:

`Formalism.UG.CS.ClassInj`

Thus the theorem states: if the property `SpanRecover` holds and the property `GlobLatEquiv` holds, then the property `ClassInj` holds.

Unfolded, the conclusion says the following. Let $F$ and $E$ be number fields with $E$ an $F$-algebra. Let $n$ be a finite type with decidable equality. Let

$$
\sigma \colon E \to_F E
$$

be an $F$-algebra homomorphism, let $J$ be an $n \times n$ matrix over $E$, and let $\Lambda \subseteq E^n$ be a submodule over the ring of integers $\mathcal O_E$ of $E$. Assume $\Lambda$ is finite as an $\mathcal O_E$-module and that its $E$-span is all of $E^n$. Let

$$
A=\operatorname{FiniteAdeleRing}(\mathcal O_F,F).
$$

For all $g,g'\in \operatorname{UPts}(\sigma,J,A)$ and all $\gamma\in \mathrm{GL}_n(E)$ with

$$
\gamma \in \operatorname{UJ}(\sigma,J),
$$

if

$$
\operatorname{globLat}(g,\Lambda)
=
\operatorname{gmap}\bigl(\operatorname{glEquiv}\gamma,\,
  \operatorname{globLat}(g',\Lambda)\bigr),
$$

then $g$ and $g'$ have the same double coset in $\operatorname{UPts}(\sigma,J,A)$ with respect to the left subgroup

$$
\operatorname{ratPts}(\sigma,J,A).\operatorname{subgroupOf}(\operatorname{UPts}(\sigma,J,A))
$$

and the right subgroup

$$
\operatorname{levelAfL}(\sigma,J,\Lambda).\operatorname{subgroupOf}(\operatorname{UPts}(\sigma,J,A)).
$$

That is,

$$
\operatorname{DoubleCoset.mk}(\Gamma,K,g)
=
\operatorname{DoubleCoset.mk}(\Gamma,K,g'),
$$

where $\Gamma$ and $K$ are those two subgroups of $\operatorname{UPts}(\sigma,J,A)$.

In the proof, one first fixes arbitrary data as in `ClassInj`. Set

$$
A=\operatorname{FiniteAdeleRing}(\mathcal O_F,F),
\qquad
L=\operatorname{latS}\bigl(\operatorname{tensInt}(A,\operatorname{intOE}E,\operatorname{intAd}F),\Lambda\bigr),
$$

and

$$
\gamma_A=\operatorname{bc}(\operatorname{inclE})\gamma.
$$

The proof checks that $\operatorname{sigR}\sigma A$ is compatible with $\operatorname{inclE}$ and $\sigma$, and that the matrix of $\gamma_A$ is the entrywise $\operatorname{inclE}$-image of the matrix of $\gamma$. From $\gamma\in\operatorname{UJ}(\sigma,J)$, it follows that $\gamma_A\in\operatorname{UPts}(\sigma,J,A)$.

Next, the proof applies `Formalism.UG.CS.GlobLatEquiv` to $\gamma$, to $g'$, and to the identity element $1$, which lies in $\operatorname{stabGL}(L)$. This gives

$$
\operatorname{globLat}(\gamma_A g',\Lambda)
=
\operatorname{gmap}\bigl(\operatorname{glEquiv}\gamma,
  \operatorname{globLat}(g',\Lambda)\bigr).
$$

Combining this with the assumed equality between $\operatorname{globLat}(g,\Lambda)$ and the same `gmap` expression yields

$$
\operatorname{globLat}(\gamma_A g',\Lambda)
=
\operatorname{globLat}(g,\Lambda).
$$

The proof then applies `Formalism.UG.CS.SpanRecover` twice, once to $g$ and once to $\gamma_A g'$. For every vector $u$, it obtains the equivalence

$$
(g^{-1})u\in L
\quad\Longleftrightarrow\quad
((\gamma_A g')^{-1})u\in L,
$$

using the equality of the two `globLat` submodules to identify the two spanning conditions. Here multiplication is matrix-vector multiplication.

Define

$$
k=g^{-1}\gamma_A g'\in \mathrm{GL}_n(E\otimes_F A).
$$

Substituting $u=(\gamma_A g')x$ into the previous equivalence gives

$$
kx\in L \quad\Longleftrightarrow\quad x\in L
$$

for all $x$. Hence $k\in\operatorname{stabGL}(L)$. Also $k\in\operatorname{UPts}(\sigma,J,A)$, because $g^{-1}$, $\gamma_A$, and $g'$ all lie in that subgroup. Therefore $k$ lies in the level subgroup

$$
\operatorname{levelAfL}(\sigma,J,\Lambda),
$$

inside $\operatorname{UPts}(\sigma,J,A)$.

The element $\gamma_A^{-1}$ lies in $\operatorname{ratPts}(\sigma,J,A)$, since $\gamma_A$ is the base change of $\gamma$ and $\gamma^{-1}\in\operatorname{UJ}(\sigma,J)$. It also lies in $\operatorname{UPts}(\sigma,J,A)$, so it belongs to the left subgroup of the double coset.

Finally,

$$
(\gamma_A^{-1})g k
=
\gamma_A^{-1} g g^{-1}\gamma_A g'
=
g'.
$$

By the double-coset equality criterion `DoubleCoset.eq`, the existence of these two subgroup elements proves

$$
\operatorname{DoubleCoset.mk}(\Gamma,K,g)
=
\operatorname{DoubleCoset.mk}(\Gamma,K,g').
$$

Thus `Formalism.UG.CS.ClassInj` holds.
