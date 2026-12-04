---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/IsomOfTrace.lean"
declarations: ["Formalism.HermitianLatticesTheory.isomOfTrace"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6581b85e63e6f687106e12ea94e50a1921da684e2c9a30ed1fa25f4adb84cda2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable section`. It opens the namespace `Module` and then works in the namespace `Formalism.HermitianLatticesTheory`. There are no module-level variables, hypotheses, or notation declarations. The only declaration is the theorem below. All quantifiers and assumptions are internal to the proposition `Formalism.HermitianLatticesTheory.IsomOfTrace`.

## D1. `Formalism.HermitianLatticesTheory.isomOfTrace`

The theorem has type `Formalism.HermitianLatticesTheory.IsomOfTrace`. Unfolding that proposition, the statement is as follows.

For any types $K$ and $V$ in `Type` (universe level 0), with assumptions

- `[Field K]`,
- `[NumberField K]`,
- `[StarRing K]`,
- `[AddCommGroup V]`,
- `[Module K V]`,

let $h : V \to^\star_K V \to_K K$ be a map which is star-linear in the first variable and linear in the second, and let $g : V \simeq_K V$ be a $K$-linear equivalence. If for all $x,y \in V$,

$$
\operatorname{trace}_{\mathbb Q/K}\bigl(h(gx)(gy)\bigr)
=
\operatorname{trace}_{\mathbb Q/K}\bigl(h(x)(y)\bigr),
$$

then $g \in \texttt{isom}(h)$. Equivalently, because of the definition of `isom`, the conclusion is that for all $x,y \in V$,

$$
h(gx)(gy) = h(x)(y).
$$

No symmetry or positivity assumption on $h$ is required.

The proof proceeds by contradiction. Let $x,y \in V$ be fixed, and suppose

$$
h(gx)(gy) \neq h(x)(y).
$$

Set

$$
d = h(gx)(gy) - h(x)(y).
$$

Then $d \neq 0$. Apply the assumed trace equality to $x$ and the vector $d^{-1} \cdot y$. Using the linearity of $g$ and of $h$ in its second argument, and the additivity of the trace, the equality becomes

$$
\operatorname{trace}_{\mathbb Q/K}\bigl(d^{-1} h(gx)(gy)\bigr)
=
\operatorname{trace}_{\mathbb Q/K}\bigl(d^{-1} h(x)(y)\bigr).
$$

Subtracting the two sides gives

$$
\operatorname{trace}_{\mathbb Q/K}\bigl(d^{-1}(h(gx)(gy)-h(x)(y))\bigr)=0,
$$

that is,

$$
\operatorname{trace}_{\mathbb Q/K}(d^{-1}d)=0.
$$

Since $d \neq 0$, we have $d^{-1}d=1$, hence

$$
\operatorname{trace}_{\mathbb Q/K}(1)=0.
$$

But for a number field $K$, the trace of $1$ is the degree $[K:\mathbb Q]$, i.e.

$$
\operatorname{trace}_{\mathbb Q/K}(1)=[K:\mathbb Q]
$$

as a rational number. The degree $[K:\mathbb Q]$ is positive, so this trace is nonzero. This contradiction shows $d=0$. Therefore $h(gx)(gy)=h(x)(y)$ for all $x,y$, and hence $g \in \texttt{isom}(h)$.

The proof uses the hypothesis `hg` at the scaled point $d^{-1}\cdot y$, the linearity of $g$ and $h$, additivity of the trace, the identity $d^{-1}d=1$ for $d\neq 0$, the formula `Algebra.trace_algebraMap` giving the trace of $1$, and the positivity of `Module.finrank ℚ K` supplied by the number-field structure.
