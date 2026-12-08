---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/GroupAlgebraTraceIdempotentAndIrreducibleDegreeStatement.lean"
declarations: ["GlobalTheory.T.groupAlgebraTrace_idempotent_and_irreducible_degree"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "da590bd794a05e0a30a7dcf38b3453c031ca85a5cbc459a0f8784aba7fcfbf97", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module contains a single theorem and no definitions, structures, or instances. The theorem’s full name is `GlobalTheory.T.groupAlgebraTrace_idempotent_and_irreducible_degree`.

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and it enables classical scoped notation. No new notation is introduced. The only declaration is a theorem, so there is no noncomputable definition.

In the theorem, the type $G$ lies in `Type`, i.e. in `Type 0` rather than an arbitrary universe. The coefficient field is $\mathbb C$. The monoid algebra is $\mathbb C[G]$, i.e. `MonoidAlgebra ℂ G`.

## D1. `GlobalTheory.T.groupAlgebraTrace_idempotent_and_irreducible_degree`

For every type $G$ of `Type 0`, every group structure on $G$, every finite-type structure on $G$, every element $a$ of the complex monoid algebra $\mathbb C[G]$, and every function $\chi : G \to \mathbb C$, the theorem asserts the right-associated conjunction

$$
A \land (B \land C),
$$

where the three statements are as follows.

1. $A$: If $a\cdot a = a$ and `GlobalTheory.GLq.IsChar` holds for $\chi$, then there exists a natural number $n$ such that

$$
\operatorname{tr}(a,\chi) = (n:\mathbb C),
$$

where $\operatorname{tr}$ denotes `GlobalTheory.GLq.tr`.

2. $B$: If `GlobalTheory.GLq.IsIrr` holds for $\chi$, then there exists a natural number $d$ such that

$$
0<d
\quad\text{and}\quad
\chi(1) = (d:\mathbb C),
$$

where $1$ is the identity element of $G$.

3. $C$: Writing $\operatorname{zOf}(\chi)$ for `GlobalTheory.GLq.zOf` evaluated at $\chi$, and writing $\operatorname{coeff}_1$ for the coefficient at the identity element of $G$, one has

$$
\operatorname{coeff}_1\bigl(a\cdot \operatorname{zOf}(\chi)\bigr)
=
\frac{\chi(1)}{(|G|:\mathbb C)}
\cdot
\operatorname{tr}(a,\chi),
$$

where $|G|$ is the cardinality of $G$, coerced into $\mathbb C$.

The type $G$, the element $a$, and the function $\chi$ are explicit arguments; the group structure and finite-type structure on $G$ are instance arguments. There are no further hypotheses.

### Proof

The proof is a direct application of the earlier theorem `GlobalTheory.GLq.trIdem`, which has exactly the same universal statement. After introducing the arbitrary type $G$, its group and finite-type structures, the element $a$, and the function $\chi$, the proof applies `GlobalTheory.GLq.trIdem` to these same arguments. Since that theorem’s conclusion is precisely the displayed right-associated conjunction, the application immediately proves the goal. No other earlier results are used.
