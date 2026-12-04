---
module: "src/Formalism/FockGram/FockGramProofs/SubIndexNorm.lean"
declarations: ["Formalism.E.indexEqNormDet"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "68cade1db78677f2d0d24b676c8b3e400458ed6bcdf6aad1a76082057cc106a4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.E`, and its only declaration is the theorem `Formalism.E.indexEqNormDet`. The module opens the namespaces `Matrix` and `Module`. There are no ambient variables or section variables. All type quantifiers in the theorem statement are over `Type` in the ordinary sense, i.e. `Type 0`, not over arbitrary universes. The theorem is not marked noncomputable, but its proof uses classical logic.

## D1. `Formalism.E.indexEqNormDet`

The theorem `Formalism.E.indexEqNormDet` has type `Formalism.E.SubIndexNorm`. Unfolded, it states the following.

Let $S$, $M$, and $\iota$ be types in `Type`. Assume:

- $S$ is a commutative ring;
- $M$ is an additive commutative group with an $S$-module structure;
- $S$ is free and finite as a $\mathbb Z$-module;
- $\iota$ has a finite typeclass instance and decidable equality.

Then for every:

- $S$-basis $b$ of $M$ indexed by $\iota$;
- $S$-submodule $N$ of $M$;
- $S$-basis $b_N$ of $N$ indexed by $\iota$,

the following equality holds:

$$
\operatorname{Nat.card}(M/N)
=
\operatorname{natAbs}\!\left(
  \operatorname{Algebra.norm}_{\mathbb Z}
    \left(b.\det\bigl((b_N(i):M)_{i\in \iota}\bigr)\right)
\right).
$$

Here $b.\det((b_N(i):M)_{i\in \iota})$ is the determinant of the coordinate matrix of the family $(b_N(i))_{i\in\iota}$ with respect to the basis $b$; it is an element of $S$. The expression $\operatorname{Algebra.norm}_{\mathbb Z}$ is the algebra norm from $S$ to $\mathbb Z$, and $\operatorname{natAbs}$ is the natural absolute value of the resulting integer. The quotient $M/N$ is the quotient by the $S$-submodule $N$, and its cardinality is taken as a type.

In the proof, after introducing the parameters and using classical logic, one first records that $M$ is free and finite over $S$, directly from the basis $b$. Using a chosen $\mathbb Z$-basis of $S$ together with $b$, one obtains a $\mathbb Z$-basis of $M$ by the scalar-tower construction, hence $M$ is also free and finite over $\mathbb Z$.

Next one defines an $S$-linear equivalence $e_0:M\simeq_S N$ sending the basis $b$ to the basis $b_N$ with the identity equivalence of index types. From $e_0$ one defines an $S$-linear endomorphism $f:M\to M$ as the inclusion $N\hookrightarrow M$ composed with $e_0$. The proof then establishes

$$
b.\det\bigl((b_N(i):M)_{i\in\iota}\bigr)
=
\det(f).
$$

This is proved by rewriting the basis determinant as a matrix determinant, rewriting the matrix determinant as the determinant of the corresponding linear map, and checking that the two matrices agree entrywise using the definitions of $e_0$ and $f$.

After that, one restricts scalars to $\mathbb Z$. Let $N'$ be the submodule $N$ regarded as a $\mathbb Z$-submodule of $M$. From $e_0$ and the canonical equivalence between $N$ and its scalar restriction to $\mathbb Z$, one constructs a $\mathbb Z$-linear equivalence $e:M\simeq_{\mathbb Z}N'$. The theorem `Submodule.natAbs_det_equiv` then gives the equality between $\operatorname{Nat.card}(M/N')$ and the natural absolute value of the determinant of the $\mathbb Z$-linear endomorphism

$$
N'\hookrightarrow M \xrightarrow{e} N'\hookrightarrow M.
$$

Separately, `Nat.card_congr` applied to the canonical quotient equivalence

$$
M/N' \simeq M/N
$$

shows

$$
\operatorname{Nat.card}(M/N')=\operatorname{Nat.card}(M/N).
$$

The proof rewrites the goal using these equalities and the earlier determinant identity for $f$. Finally it uses `LinearMap.det_restrictScalars`, which identifies the algebra norm over $\mathbb Z$ of $\det(f)$ with the determinant of the $\mathbb Z$-scalar restriction of $f$. The last step is a congruence: the $\mathbb Z$-linear map $N'\hookrightarrow M$ composed with $e$ is exactly the $\mathbb Z$-scalar restriction of $f$, so the two relevant determinants agree.
