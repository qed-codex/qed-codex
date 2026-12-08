---
module: "src/Formalism/LocalToGlobal/BesselHermitianTheta/NoncompactGapAtLeastRange.lean"
declarations: ["Formalism.L2.Theta.NoncompactGapAtLeastRange", "Formalism.L2.Theta.sparBound", "Formalism.L2.Theta.SParGap", "Formalism.L2.Theta.sParGap_of_definite"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "862c4886b389981f441655217bb83fe3f8839f8f23ae71e920210d092ebaebff", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is a `noncomputable section`. It opens the namespaces `Formalism.BasicNotions`, `Formalism.BasicNotions.TH`, and `Formalism.MainNotions.SchurIrreducible`, and all declarations below live in the namespace `Formalism.L2.Theta`. There are no ambient variables or assumptions declared once for the whole module.

The declarations use natural numbers $n,p,q$, functions $\mathrm{Ix}\,p\,q \to \mathbb{Q}$, and elements of `SPar`. The types `Ix p q` and `SPar` are used as types in `Type`, as specified in the reference material. The imported declaration `rangeOfSeventhSum` is used, and `GapGe` is used as in the reference material.

## D1. `Formalism.L2.Theta.NoncompactGapAtLeastRange`

For natural numbers $p,q$ and an explicit function $\lambda : \mathrm{Ix}\,p\,q \to \mathbb{Q}$, the definition `NoncompactGapAtLeastRange p q lam` is the proposition:

There exists a real number $h$ such that `GapGe lam h` holds and

$$
\mathrm{rangeOfSeventhSum}(p,q) \le h.
$$

All three parameters $p,q,\lambda$ are explicit. There are no additional assumptions.

## D2. `Formalism.L2.Theta.sparBound`

For explicit natural numbers $n,p,q$, the definition `sparBound n p q` is the real number

$$
\max\bigl(2n,\; 8n\cdot \min(p,q)\bigr),
$$

where $n$ and $\min(p,q)$ are regarded as real numbers via the natural-to-real coercion. There are no additional assumptions.

## D3. `Formalism.L2.Theta.SParGap`

For explicit natural numbers $n,p,q$ and an explicit element $S$ of `SPar`, the definition `SParGap n p q S` is the proposition:

$$
p=0 \quad\text{or}\quad q=0 \quad\text{or}\quad
\exists h:\mathbb{R},\;
\mathrm{sparBound}(n,p,q) < h
$$

and, for every $x,y\in S$, if the second coordinate of $x$ is different from the second coordinate of $y$, then

$$
h \le \left| \mathbb{R}(x_1)-\mathbb{R}(y_1) \right|,
$$

where $x_1,y_1$ are the rational first coordinates of $x,y$, coerced to real numbers.

Thus the first two alternatives are degenerate cases $p=0$ or $q=0$. In the remaining case, the definition asserts the existence of a real gap $h$ strictly larger than `sparBound n p q` which separates the real parts of any two elements of $S$ whose Boolean coordinates differ.

## D4. `Formalism.L2.Theta.sParGap_of_definite`

Let $n,p,q$ be implicit natural numbers. Let $h$ be an explicit hypothesis

$$
p=0 \quad\text{or}\quad q=0,
$$

and let $S$ be an explicit element of `SPar`. Then

$$
\mathrm{SParGap}(n,p,q,S)
$$

holds.

The proof proceeds by cases on the hypothesis $h$. If $p=0$, the conclusion follows from the first disjunct in the definition of `SParGap`. If $q=0$, the conclusion follows from the second disjunct, before the existential alternative. The proof uses only the definition `SParGap`; no other earlier local declarations are involved.
