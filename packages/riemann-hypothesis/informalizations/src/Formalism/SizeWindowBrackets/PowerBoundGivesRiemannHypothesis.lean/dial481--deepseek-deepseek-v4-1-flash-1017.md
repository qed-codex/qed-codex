---
module: "src/Formalism/SizeWindowBrackets/PowerBoundGivesRiemannHypothesis.lean"
declarations: ["Formalism.LFunctionChainParameters.ConditionalMainTheorem.LandauZeroFreeHalfPlane", "Formalism.LFunctionChainParameters.ConditionalMainTheorem.PowerBoundGivesRiemannHypothesis"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0661b2349a869c45b583d91bb229396f7817fea5510032022cf2de75f036ea63", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.LFunctionChainParameters.ConditionalMainTheorem` and opens the namespace `Formalism`. There are no ambient variables, hypotheses, or typeclass assumptions declared once for all. The only types occurring in the declarations are the real numbers $\mathbb R$ and the complex numbers $\mathbb C$; these are types in `Type`, and there is no universe polymorphism. The definitions are not marked noncomputable. The module contains two nullary definitions of propositions; neither has explicit or implicit parameters.

The notation $Gz(x)$ refers to `Formalism.Gz` from the reference material. The symbols $\zeta$ and $\mathrm{RH}$ refer respectively to Mathlib’s `riemannZeta` and `RiemannHypothesis`.

## D1. `Formalism.LFunctionChainParameters.ConditionalMainTheorem.LandauZeroFreeHalfPlane`

This is a nullary definition whose value is a proposition. It is defined to be the following statement:

For every real number $\theta$, if $0<\theta$ and $\theta<1$, then for every real number $y_0$, if

$$
\forall y\in\mathbb R,\quad y_0\le y \implies Gz(y)\le y^\theta,
$$

then for every complex number $s$, if

$$
\theta<\operatorname{Re}(s),
$$

then

$$
\zeta(s)\ne 0.
$$

Equivalently, it is the proposition

$$
\forall \theta\in\mathbb R,\ 0<\theta \to \theta<1 \to
\forall y_0\in\mathbb R,\ 
\bigl(\forall y\in\mathbb R,\ y_0\le y \to Gz(y)\le y^\theta\bigr)\to
\forall s\in\mathbb C,\ \theta<\operatorname{Re}(s)\to \zeta(s)\ne 0.
$$

There is no proof attached; this declaration only defines the proposition.

## D2. `Formalism.LFunctionChainParameters.ConditionalMainTheorem.PowerBoundGivesRiemannHypothesis`

This is a nullary definition whose value is a proposition. It is defined to be the following statement:

For every real number $C$ and every real number $\varepsilon_1$, if $0<\varepsilon_1$, then the following implication holds: if for every real number $\varepsilon$ satisfying

$$
0<\varepsilon<\varepsilon_1
$$

there exists a real number $x_0$ such that for every real number $x$ satisfying

$$
x_0\le x,
$$

one has

$$
Gz(x)\le x^{\,1/2+C\varepsilon},
$$

then `RiemannHypothesis` holds.

Equivalently, it is the proposition

$$
\forall C,\varepsilon_1\in\mathbb R,\quad
0<\varepsilon_1 \to
\left(
\left(
\forall \varepsilon\in\mathbb R,\ 0<\varepsilon \to \varepsilon<\varepsilon_1 \to
\exists x_0\in\mathbb R,\ \forall x\in\mathbb R,\ x_0\le x \to
Gz(x)\le x^{1/2+C\varepsilon}
\right)
\to
\mathrm{RH}
\right).
$$

This declaration does not assert that the displayed power bound is true; it defines the proposition saying that such a bound would imply the Riemann Hypothesis.
