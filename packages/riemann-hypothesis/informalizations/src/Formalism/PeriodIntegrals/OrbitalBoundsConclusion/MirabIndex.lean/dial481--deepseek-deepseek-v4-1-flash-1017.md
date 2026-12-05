---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/MirabIndex.lean"
declarations: ["mirabolic_index"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "03e6c43d15a8245495db8df6ad6ca650b1eada4b08e0c25bda3494108b5f81a9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module contains a single theorem, `mirabolic_index`, in the root namespace. The module has no ambient variables, no parameters, no assumptions, no local notation, and no definitions. The theorem is not marked noncomputable.

The proposition it proves, `PI.MirabIndex.MirabIndex`, is a closed proposition whose quantifiers are internal to it. In expanded form it quantifies over a type $k$ in `Type` (universe $0$), with a field structure and a finite-type structure, and over a natural number $n$.

## D1. `mirabolic_index`

The theorem `mirabolic_index` has no explicit parameters and no hypotheses. Its conclusion is the proposition `PI.MirabIndex.MirabIndex`.

Expanded, this says: for every type $k$ in `Type` with a field structure and a finite-type structure, and for every natural number $n$, the following equality of natural numbers holds:

$$
\#\{ h \in \mathrm{GL}_{n+1}(k) \mid \mathrm{IsMirab}(h) \}
=
\#\{ u \in \mathrm{GL}_{n+1}(k) \mid \mathrm{IsUniU}(u) \}
\cdot
\prod_{i=1}^{n} \bigl(\# k^i - 1\bigr).
$$

Here the matrix indices are $\mathrm{Fin}(n+1)$, and $\mathrm{GL}_{n+1}(k)$ denotes the general linear group of $(n+1)\times(n+1)$ matrices over $k$. The predicates `PI.MirabIndex.IsMirab` and `PI.MirabIndex.IsUniU` are those from the reference material, applied after coercing an element of the general linear group to its underlying matrix. The product is taken over the finite set `Finset.Ico 1 (n+1)`, i.e. over $i=1,\dots,n$, and the subtraction in $\# k^i - 1$ is natural-number subtraction.

The proof is immediate: the declaration is exactly the previously established theorem `PI.MirabolicIndex₂.mirabIndex`. No additional hypotheses, transformations, or auxiliary lemmas are used; the theorem simply re-exports that result under the name `mirabolic_index`.
