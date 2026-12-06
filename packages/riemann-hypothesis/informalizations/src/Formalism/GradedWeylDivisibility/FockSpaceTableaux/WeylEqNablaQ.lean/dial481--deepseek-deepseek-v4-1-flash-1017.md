---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/WeylEqNablaQ.lean"
declarations: ["Formalism.GradedWeylDivisibility.weylEqNablaQ_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "37d802b627fdccdb574a3c76128bc325aca694618dbe9ee7c18046e222a9f17d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.GradedWeylDivisibility`. It opens the `MvPolynomial` namespace and is placed inside a `noncomputable` section. There are no ambient variables, typeclass assumptions, universe-polymorphic parameters, or special notations declared once for the module. The only coefficient field appearing in the theorem is $\mathbb{Q}$, and all numerical parameters are natural numbers. The module contains no definitions, structures, classes, or instances; its only declaration is the theorem below.

## D1. `Formalism.GradedWeylDivisibility.weylEqNablaQ_of`

**Statement.** For every proof $h$ of the proposition `ClosedEqNabla`, the theorem produces a proof of the proposition `WeylEqNablaQ`. Thus its full statement is

$$
\texttt{ClosedEqNabla} \to \texttt{WeylEqNablaQ}.
$$

The theorem has exactly one explicit argument, namely $h : \texttt{ClosedEqNabla}$. There are no additional explicit arguments and no typeclass arguments. The rational coefficient field is fixed inside the two named propositions; the theorem itself does not quantify over a ring.

**Proof.** To prove `WeylEqNablaQ`, the proof introduces the data quantified by that proposition: natural numbers $r,n$, an assumption $hn : n \le r$, a function $\nu : \mathrm{Fin}\,n \to \mathbb{N}$, and an assumption that $\nu$ is antitone. The goal is then the equality

$$
\texttt{weyl}\ \mathbb{Q}\ r\ n\ hn\ \nu
=
\texttt{dualWeyl}\ \mathbb{Q}\ r\ n\ \nu .
$$

Let

$$
M := \texttt{weyl}\ \mathbb{Q}\ r\ n\ hn\ \nu .
$$

The proof applies the hypothesis $h$, i.e. `ClosedEqNabla`, to $r,n,hn,\nu$, the antitonicity hypothesis, and the submodule $M$. It supplies the three required hypotheses for `ClosedEqNabla` in order:

1. $M \le \texttt{dualWeyl}\ \mathbb{Q}\ r\ n\ \nu$. This is obtained from `weylLeDual`, specialized to $\mathbb{Q}, r, n, hn, \nu$, and the antitonicity hypothesis.

2. $M$ is closed under the row-division operation `RowDivClosed`. For arbitrary row parameters $a,b : \mathrm{Fin}\,r$, a natural number $k$, a polynomial $f$, and a proof $f \in M$, the theorem `weylRowDivStable` gives that the corresponding row-divided polynomial again lies in $M$. This establishes `RowDivClosed M`.

3. The highest-weight vector $\texttt{hw}\ \mathbb{Q}\ hn\ \nu$ belongs to $M$. The submodule $M$ is defined as the span of the range of all words applied to this highest-weight vector via `applyWord`. The empty word is one of those words, and applying the empty word gives the original vector. Hence the highest-weight vector is one of the spanning generators, and `Submodule.subset_span` yields membership in $M$.

Applying `ClosedEqNabla` with these three facts gives

$$
M = \texttt{dualWeyl}\ \mathbb{Q}\ r\ n\ \nu,
$$

that is,

$$
\texttt{weyl}\ \mathbb{Q}\ r\ n\ hn\ \nu
=
\texttt{dualWeyl}\ \mathbb{Q}\ r\ n\ \nu .
$$

Since $r,n,hn,\nu$, and the antitonicity hypothesis were arbitrary, this proves `WeylEqNablaQ`.
