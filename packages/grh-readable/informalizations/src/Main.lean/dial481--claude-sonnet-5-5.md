---
module: "src/Main.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ebe399b8ce592b97a76bb28405322ef46da81dec4d43811b4666b06211515650", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

All five declarations are theorems in the root namespace. There are no ambient variables, no notation and no definitions in the module, and nothing is marked noncomputable. Every statement is a named `Prop` defined elsewhere: `RiemannHypothesis` from Mathlib, and `RiemannZetaZerosOnLine`, `DirichletLNonvanishingRightOfHalf`, `DirichletLZerosOnLine` and `PrimitiveDirichletLZerosOnLine` from the reference material. No universe-level issue arises. The only types involved are $\mathbb{N}$, $\mathbb{C}$, and Dirichlet characters $\chi$ with values in $\mathbb{C}$ modulo $N$.

The module has a single source of mathematical content, the theorem `New.grh`, which asserts `DirichletLNonvanishingRightOfHalf`. Every result below follows from it by unfolding definitions or applying the wrappers `New.zeta_zeros_on_line` and `New.zeros_on_line`.

## D1. `riemannHypothesis`

**Statement.** The theorem `riemannHypothesis` asserts `RiemannHypothesis`. This is Mathlib's proposition: for every $s\in\mathbb{C}$, if $\zeta(s)=0$, $s$ is not of the form $-2(n+1)$ for any natural number $n$, and $s\neq 1$, then $\operatorname{Re}s=1/2$. It has no hypotheses.

**Proof.** Apply `New.zeta_zeros_on_line` to `New.grh`. This gives `RiemannZetaZerosOnLine`, which is the same statement as `RiemannHypothesis` up to unfolding the definition. The type-check is therefore definitional.

## D2. `riemannZeta_eq_zero_re`

**Statement.** The theorem asserts `RiemannZetaZerosOnLine`. That is, for all $s\in\mathbb{C}$ with $\zeta(s)=0$, if there is no $n\in\mathbb{N}$ with $s=-2(n+1)$ and if $s\ne1$, then $\operatorname{Re}s=1/2$.

**Proof.** It is exactly `riemannHypothesis` (D1), since the two propositions agree by definition.

## D3. `LFunction_ne_zero_of_half_lt_re`

**Statement.** The theorem asserts `DirichletLNonvanishingRightOfHalf`. For every $N\in\mathbb{N}$ with `NeZero N`, every Dirichlet character $\chi$ modulo $N$ over $\mathbb{C}$, and every $s\in\mathbb{C}$: if $\operatorname{Re}s>1/2$ and ($\chi\neq 1$ or $s\neq1$), then $L(\chi,s)\neq0$.

**Proof.** It is `New.grh` itself.

## D4. `LFunction_eq_zero_re`

**Statement.** The theorem asserts `DirichletLZerosOnLine`. For every $N$ with `NeZero N`, every Dirichlet character $\chi$ modulo $N$ over $\mathbb{C}$, and every $s\in\mathbb{C}$: if $0<\operatorname{Re}s<1$ and $L(\chi,s)=0$, then $\operatorname{Re}s=1/2$.

**Proof.** Apply `New.zeros_on_line` to `New.grh`. That lemma turns the nonvanishing for $\operatorname{Re}s>1/2$ into the statement that zeros in the critical strip lie on the line $\operatorname{Re}s=1/2$.

## D5. `LFunction_eq_zero_re_of_isPrimitive`

**Statement.** The theorem asserts `PrimitiveDirichletLZerosOnLine`. For every $N$ with `NeZero N`, every Dirichlet character $\chi$ modulo $N$ over $\mathbb{C}$ that is primitive, and every $s\in\mathbb{C}$: if $0<\operatorname{Re}s<1$ and $L(\chi,s)=0$, then $\operatorname{Re}s=1/2$.

**Proof.** Take $N$, the `NeZero` instance, $\chi$ and the primitivity hypothesis. Primitivity is not used. Apply `LFunction_eq_zero_re` (D4) to $N$ and $\chi$. The result is the required statement in $s$ and the hypotheses on $s$, so the primitive case is a special case of the general one.
