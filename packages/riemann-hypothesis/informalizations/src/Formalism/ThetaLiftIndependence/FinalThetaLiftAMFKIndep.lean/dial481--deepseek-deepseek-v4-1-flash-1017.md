---
module: "src/Formalism/ThetaLiftIndependence/FinalThetaLiftAMFKIndep.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module records the Gauss operator identity: for a finite field, a complex vector space, a nontrivial additive character, and a representation of the unit group, the two Gauss operators built from these data compose to scalar multiplication by the cardinality of the field on every vector whose unweighted unit-orbit sum vanishes. The proof invokes the previously established comparison identity for Gauss operators.

Let $\mathbb F$ be a finite field, let $V$ be a complex vector space, let $\psi$ be an additive character of $\mathbb F$ with values in $\mathbb C$, and let $\rho$ be a monoid homomorphism from the unit group $\mathbb F^\times$ to the monoid of complex-linear endomorphisms of $V$ under composition. Let $\iota:\mathbb F^\times\to\mathbb F$ be the inclusion. Define
$$
G_{\psi,\rho}=\sum_{c\in\mathbb F^\times}\psi(\iota(c))\,\rho(c),
\qquad
G_{\psi,\rho}^*=\sum_{c\in\mathbb F^\times}\psi(-\iota(c))\,\rho(c^{-1}).
$$
These are finite sums of complex-linear endomorphisms of $V$, hence complex-linear endomorphisms of $V$. Let $N=|\mathbb F|$, and let $\nu$ be the image of $N$ in $\mathbb C$.

<!-- lean: Formalism.ThetaLiftIndependence.final_gaussOp -->
**Theorem 1 (Gauss operator identity).** Assume $\psi\neq 1$, where $1$ denotes the constant additive character. For every $v\in V$ satisfying
$$
\sum_{c\in\mathbb F^\times}\rho(c)v=0,
$$
one has
$$
G_{\psi,\rho}\bigl(G_{\psi,\rho}^*(v)\bigr)=\nu v,
\qquad
G_{\psi,\rho}^*\bigl(G_{\psi,\rho}(v)\bigr)=\nu v.
$$

**Proof.** This is the previously established Gauss-operator comparison identity, applied to the finite field $\mathbb F$, the complex vector space $V$, the additive character $\psi$, and the representation $\rho$.
