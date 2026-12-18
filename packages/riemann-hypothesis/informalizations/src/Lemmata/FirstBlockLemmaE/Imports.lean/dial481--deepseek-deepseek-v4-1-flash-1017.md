---
module: "src/Lemmata/FirstBlockLemmaE/Imports.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

This module establishes a basic integrality criterion: if an element \(x\) of a number field satisfies a quadratic equation of the form \(x^2=x+c\) with \(c\in \mathbb Z\), then \(x\) is already an algebraic integer. Equivalently, \(x\) lies in the ring of integers \(\mathcal O_L\) of the number field \(L\), and the same equation holds for the corresponding element of \(\mathcal O_L\). The central idea is that \(x\) is a root of the monic polynomial
\[
T^2-T-c\in \mathbb Z[T],
\]
so integrality follows directly from the definition of the ring of integers.

## Main result

<!-- lean: Bl.FirstBlockLemmaE.goal1 -->
**Theorem 1 (Quadratic relations with an integer constant force integrality).** Let \(L\) be a number field, and let \(\mathcal O_L\) denote its ring of integers, namely the subring of \(L\) consisting of elements integral over \(\mathbb Z\). For every \(x\in L\) and \(c\in\mathbb Z\), if
\[
x^2=x+c
\]
in \(L\), where \(c\) is viewed in \(L\) via the canonical embedding \(\mathbb Z\to L\), then there exists \(X\in \mathcal O_L\) such that the inclusion \(\mathcal O_L\subseteq L\) sends \(X\) to \(x\), and
\[
X^2=X+c
\]
in \(\mathcal O_L\), where \(c\) is viewed in \(\mathcal O_L\) via its canonical integer embedding.

**Proof.** Consider the polynomial
\[
P(T)=T^2-T-c\in \mathbb Z[T].
\]
It is monic, and the assumed relation gives
\[
P(x)=x^2-x-c=0.
\]
Thus \(x\) is a root of a monic polynomial with integer coefficients, so \(x\) is integral over \(\mathbb Z\). Since \(L\) is a number field, its ring of integers \(\mathcal O_L\) consists precisely of the elements of \(L\) integral over \(\mathbb Z\); hence \(x\in \mathcal O_L\).

Let \(X\in \mathcal O_L\) be the element corresponding to \(x\). The inclusion map \(\iota:\mathcal O_L\to L\) then satisfies \(\iota(X)=x\). To verify the equation in \(\mathcal O_L\), apply \(\iota\) to both sides. Because \(\iota\) is a ring homomorphism and respects integer constants,
\[
\iota(X^2)=\iota(X)^2=x^2
\]
and
\[
\iota(X+c)=\iota(X)+c=x+c.
\]
The assumed relation \(x^2=x+c\) therefore gives \(\iota(X^2)=\iota(X+c)\). Since \(\iota\) is injective, it follows that \(X^2=X+c\) in \(\mathcal O_L\). Thus the required integral element exists.
