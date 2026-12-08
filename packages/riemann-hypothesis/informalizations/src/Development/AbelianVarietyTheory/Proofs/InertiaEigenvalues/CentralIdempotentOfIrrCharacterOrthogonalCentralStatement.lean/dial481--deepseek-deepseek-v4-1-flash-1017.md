---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CentralIdempotentOfIrrCharacterOrthogonalCentralStatement.lean"
declarations: ["GlobalTheory.T.centralIdempotentOfIrrCharacter_orthogonal_central"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0316c8dee9bc9c08a548aea73b2f92d80a41ef9fdfcca0d74ff2dd06459888e7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module contains only one theorem. It works for an arbitrary type $G$ that lies in `Type` (the lowest universe, not an arbitrary universe), equipped with a group structure and a finite-type structure. The theorem also quantifies over two functions $\chi,\chi':G\to\mathbb C$. The module uses the classical scope, so equality tests appearing in the `if` expressions are classical decidability tests. It opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`. No definitions, structures, classes, instances, notation, or noncomputable declarations are introduced in this module.

## D1. `GlobalTheory.T.centralIdempotentOfIrrCharacter_orthogonal_central`

For every type $G$ in `Type` with a group structure and a finite-type structure, and for every pair of functions $\chi,\chi':G\to\mathbb C$, if $\chi$ is an irreducible character, meaning `GlobalTheory.GLq.IsIrr χ`, and $\chi'$ is an irreducible character, meaning `GlobalTheory.GLq.IsIrr χ'`, then the following three statements hold:

1. In the monoid algebra $\mathbb C[G]$,
   

$$
\operatorname{zOf}\chi \cdot \operatorname{zOf}\chi'
   =
   \begin{cases}
   \operatorname{zOf}\chi, & \text{if } \chi=\chi',\\
   0, & \text{otherwise},
   \end{cases}
$$

   where `GlobalTheory.GLq.zOf` is the central idempotent attached to a function on $G$.

2. For every element $a\in \mathbb C[G]$,
   

$$
\operatorname{zOf}\chi \cdot a = a\cdot \operatorname{zOf}\chi.
$$

   Thus $\operatorname{zOf}\chi$ is central.

3. The inner product satisfies
   

$$
\operatorname{ip}\chi\chi'
   =
   \begin{cases}
   1, & \text{if } \chi=\chi',\\
   0, & \text{otherwise},
   \end{cases}
$$

   where `GlobalTheory.GLq.ip` is the normalized inner product on functions $G\to\mathbb C$.

The proof is a direct application of the earlier theorem `GlobalTheory.GLq.ZOrth.zorth`. The tactic first attempts to use the fully explicit form of that theorem, then its ordinary form, and if necessary introduces the quantified variables and hypotheses and applies `GlobalTheory.GLq.ZOrth.zorth`, discharging its two hypotheses by the assumed hypotheses. No other mathematical result is used.
