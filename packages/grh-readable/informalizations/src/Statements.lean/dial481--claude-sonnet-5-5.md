---
module: "src/Statements.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7118fc20f9d546536d0aa94b06b1a2066b28a59a88a1b16234496dfde674e5bd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 2, "verified": 2, "wrong": 0}
---

# Setting

The module consists of four noncomputable-free definitions, each a `Prop` (a proposition, not a data-carrying object). No ambient variables, namespaces or notation are declared beyond standard Mathlib names. No type is required to lie in `Type` specifically beyond the standard objects: `ℂ`, `ℕ`, and `DirichletCharacter ℂ N`, which is a character of `(ZMod N)ˣ` with values in `ℂ`. Throughout, `riemannZeta` is the Riemann zeta function on `ℂ` (Mathlib's completed-by-continuation version), and `DirichletCharacter.LFunction χ` is the Mathlib entire (or meromorphic-continued) L-function of the Dirichlet character `χ`.

D1. `RiemannZetaZerosOnLine`

This is a definition of a proposition (no parameters). It states: for every complex number $s$, if $\zeta(s)=0$, and there is no natural number $n$ with $s=-2(n+1)$ (i.e. $s$ is not a trivial zero $-2,-4,-6,\dots$), and $s\neq 1$, then $\operatorname{Re}(s)=1/2$. This is the Riemann Hypothesis in the stated form.

D2. `DirichletLNonvanishingRightOfHalf`

This is a definition of a proposition (no parameters). It states: for every natural number $N$ (with an instance `NeZero N` as an implicit instance argument, i.e. $N\ne0$), every Dirichlet character $\chi$ of modulus $N$ with complex values, and every complex $s$, if $\operatorname{Re}(s)>1/2$ and ($\chi\neq 1$ or $s\neq 1$), then $L(\chi,s)\neq 0$, where $L$ is `DirichletCharacter.LFunction χ s`. Here $1$ denotes the trivial character of modulus $N$. The condition excludes only the pole point $s=1$ for the trivial character.

D3. `DirichletLZerosOnLine`

This is a definition of a proposition (no parameters). It states: for every natural $N$ (with `NeZero N`), every Dirichlet character $\chi$ modulo $N$ over $\mathbb C$, and every complex $s$, if $0<\operatorname{Re}(s)<1$ and $L(\chi,s)=0$ (with `DirichletCharacter.LFunction χ s`), then $\operatorname{Re}(s)=1/2$. This is the Generalized Riemann Hypothesis in the critical strip, for all characters (not necessarily primitive).

D4. `PrimitiveDirichletLZerosOnLine`

This is a definition of a proposition (no parameters). It states: for every natural $N$ (with `NeZero N`), every Dirichlet character $\chi$ modulo $N$ over $\mathbb C$ such that `χ.IsPrimitive` holds, and every complex $s$ with $0<\operatorname{Re}(s)<1$ and $L(\chi,s)=0$ (with `DirichletCharacter.LFunction χ s`), we have $\operatorname{Re}(s)=1/2$. This is the same as D3 but restricted to primitive characters.
