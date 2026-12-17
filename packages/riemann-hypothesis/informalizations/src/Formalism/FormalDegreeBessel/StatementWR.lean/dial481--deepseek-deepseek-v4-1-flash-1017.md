---
module: "src/Formalism/FormalDegreeBessel/StatementWR.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the analytic and algebraic environment for a family of six operators acting on functions on $\mathbb C^m$ with values in a complex normed vector space. The central objects are a weighted smooth function space, two Wirtinger derivative operators, four multiplication operators, and the resulting six-index operator family. The module then records five properties of these operators as propositions (without proofs in this file): preservation of the function space, complex linearity, Weyl-algebra relations, commutation rules, and a formal adjointness identity. No external mathematical sources are named in the module.

<!-- lean: Formalism.QuantumDeterminants.OmX -->
**Definition 1 (Coordinate domain).** For $m\ge 0$, let

$$
\Omega_m=\{z\in\mathbb C^m:\ z_l\ne 0\ \text{for every }l\}.
$$

Equivalently, $\Omega_m$ is the complement of the union of the coordinate hyperplanes in $\mathbb C^m$.

<!-- lean: Formalism.QuantumDeterminants.WSm -->
**Definition 2 (Weighted smooth function space).** Let $E$ be a complex normed vector space. Denote by $\mathcal W_m(E)$ the set of all functions $f:\mathbb C^m\to E$ such that:

1. $f$ is infinitely real differentiable on $\Omega_m$;
2. $f(z)=0$ for every $z\notin\Omega_m$.

This set is a complex vector subspace of all functions $\mathbb C^m\to E$. The zero function has both properties, and sums and complex scalar multiples preserve infinite real differentiability on $\Omega_m$ and vanishing off $\Omega_m$.

<!-- lean: Formalism.QuantumDeterminants.wirt -->
**Definition 3 (Wirtinger derivative).** For $f:\mathbb C^m\to E$, a coordinate index $l$, and a point $z\in\mathbb C^m$, let $e_l$ be the $l$-th standard basis vector of $\mathbb C^m$, and let $\mathrm D f(z)$ be the real Fréchet derivative of $f$ at $z$. Define

$$
\partial_l f(z)=\frac12\left(\mathrm D f(z)(e_l)-\mathrm i\,\mathrm D f(z)(\mathrm i e_l)\right).
$$

This is the Wirtinger derivative in the $l$-th coordinate. It is used for functions $f\in\mathcal W_m(E)$ on the domain $\Omega_m$, where $f$ is infinitely real differentiable.

<!-- lean: Formalism.QuantumDeterminants.wirtBar -->
**Definition 4 (Conjugate Wirtinger derivative).** With the same notation, define

$$
\bar\partial_l f(z)=\frac12\left(\mathrm D f(z)(e_l)+\mathrm i\,\mathrm D f(z)(\mathrm i e_l)\right).
$$

This is the conjugate Wirtinger derivative in the $l$-th coordinate.

<!-- lean: Formalism.QuantumDeterminants.pOp -->
**Definition 5 (Derivative operator $P_l$).** For $f:\mathbb C^m\to E$ and a coordinate index $l$, define

$$
(P_l f)(z)=
\begin{cases}
z_l\,\partial_l f(z), & z\in\Omega_m,\\
0, & z\notin\Omega_m.
\end{cases}
$$

Thus $P_l$ multiplies the $l$-th Wirtinger derivative by the coordinate $z_l$, and is set to zero off the coordinate domain.

<!-- lean: Formalism.QuantumDeterminants.pbOp -->
**Definition 6 (Conjugate derivative operator $\bar P_l$).** Define

$$
(\bar P_l f)(z)=
\begin{cases}
\overline{z_l}\,\bar\partial_l f(z), & z\in\Omega_m,\\
0, & z\notin\Omega_m.
\end{cases}
$$

Here $\overline{z_l}$ is the complex conjugate of $z_l$.

<!-- lean: Formalism.QuantumDeterminants.cOp -->
**Definition 7 (Multiplication by $z_l$).** For $f:\mathbb C^m\to E$, define

$$
(M_l f)(z)=z_l f(z).
$$

This is multiplication by the $l$-th coordinate.

<!-- lean: Formalism.QuantumDeterminants.ciOp -->
**Definition 8 (Multiplication by $z_l^{-1}$).** Define

$$
(N_l f)(z)=z_l^{-1} f(z),
$$

with the total reciprocal convention $0^{-1}=0$. On functions in $\mathcal W_m(E)$, this convention agrees with division by $z_l$ on $\Omega_m$, since such functions vanish off $\Omega_m$.

<!-- lean: Formalism.QuantumDeterminants.cbOp -->
**Definition 9 (Multiplication by $\overline{z_l}$).** Define

$$
(\bar M_l f)(z)=\overline{z_l} f(z).
$$

This is multiplication by the complex conjugate of the $l$-th coordinate.

<!-- lean: Formalism.QuantumDeterminants.cbiOp -->
**Definition 10 (Multiplication by $\overline{z_l}^{-1}$).** Define

$$
(\bar N_l f)(z)=\overline{z_l}^{-1} f(z),
$$

again with the total reciprocal convention $0^{-1}=0$.

<!-- lean: Formalism.QuantumDeterminants.opL -->
**Definition 11 (Six-operator family).** For a coordinate index $l$, define operators $Q_{l,r}$ for $r\in\{0,1,2,3,4,5\}$ by

$$
Q_{l,0}=P_l,\qquad Q_{l,1}=M_l,\qquad Q_{l,2}=N_l,
$$

$$
Q_{l,3}=\bar P_l,\qquad Q_{l,4}=\bar M_l,\qquad Q_{l,5}=\bar N_l.
$$

Thus the six operators are, in order, the derivative operator, multiplication by $z_l$, multiplication by $z_l^{-1}$, the conjugate derivative operator, multiplication by $\overline{z_l}$, and multiplication by $\overline{z_l}^{-1}$.

<!-- lean: Formalism.QuantumDeterminants.holoIdx -->
**Definition 12 (Holomorphic indices).** Let

$$
\mathcal H=\{0,1,2\}\subseteq\{0,1,2,3,4,5\}.
$$

An index $r$ is called holomorphic if $r\in\mathcal H$, i.e. if $r<3$. The remaining indices $3,4,5$ are anti-holomorphic. In the operator family above, the holomorphic indices correspond to $P_l$, $M_l$, and $N_l$, while the anti-holomorphic indices correspond to $\bar P_l$, $\bar M_l$, and $\bar N_l$.

<!-- lean: Formalism.QuantumDeterminants.PresOps -->
**Definition 13 (Preservation of the function space).** The preservation statement is the following assertion: for every $m$, every complex normed vector space $E$, every coordinate index $l$, every operator index $r\in\{0,\dots,5\}$, and every $f\in\mathcal W_m(E)$, the function $Q_{l,r}f$ again belongs to $\mathcal W_m(E)$.

<!-- lean: Formalism.QuantumDeterminants.LinOps -->
**Definition 14 (Complex linearity).** The linearity statement asserts that for every $m$, every complex normed vector space $E$, every coordinate index $l$, every operator index $r$, every $f,g\in\mathcal W_m(E)$, and every $a\in\mathbb C$,

$$
Q_{l,r}(f+g)=Q_{l,r}f+Q_{l,r}g,
\qquad
Q_{l,r}(a f)=a\,Q_{l,r}f.
$$

expressing that each of the six operators is complex-linear on the weighted smooth function space.

<!-- lean: Formalism.QuantumDeterminants.WeylFun -->
**Definition 15 (Weyl relations).** The Weyl relations assert that for every $m$, every complex normed vector space $E$, every coordinate index $l$, and every $f\in\mathcal W_m(E)$, the following six identities hold:

$$
M_l(N_l f)=f,
\qquad
N_l(M_l f)=f,
$$

$$
P_l(M_l f)=M_l(P_l f)+M_l f,
$$

$$
\bar M_l(\bar N_l f)=f,
\qquad
\bar N_l(\bar M_l f)=f,
$$

$$
\bar P_l(\bar M_l f)=\bar M_l(\bar P_l f)+\bar M_l f.
$$

These are the usual inverse and derivative-of-multiplication relations for the holomorphic and anti-holomorphic pairs.

<!-- lean: Formalism.QuantumDeterminants.CommFun -->
**Definition 16 (Commutation rules).** The commutation statement asserts that for every $m$, every complex normed vector space $E$, every $f\in\mathcal W_m(E)$, every pair of coordinate indices $l,k$, and every pair of operator indices $r,s$, if either $l\ne k$ or exactly one of $r,s$ belongs to $\mathcal H$, then

$$
Q_{l,r}(Q_{k,s} f)=Q_{k,s}(Q_{l,r} f).
$$

In words: operators in different coordinates commute, and in the same coordinate a holomorphic operator commutes with an anti-holomorphic operator.

<!-- lean: Formalism.QuantumDeterminants.AdjFun -->
**Definition 17 (Formal adjointness).** The adjointness statement concerns complex-valued functions. It asserts that for every $m$, every coordinate index $l$, and every $f,g\in\mathcal W_m(\mathbb C)$ with compact support whose support closures are contained in $\Omega_m$,

$$
\int_{\mathbb C^m} (P_l f)(z)\,\overline{g(z)}\,
\frac{dz}{\prod_{k=1}^m |z_k|^2}
=
-\int_{\mathbb C^m} f(z)\,\overline{(\bar P_l g)(z)}\,
\frac{dz}{\prod_{k=1}^m |z_k|^2}.
$$

Here the integrals are over $\mathbb C^m$ with the standard Lebesgue measure, and the weight is $\prod_{k=1}^m |z_k|^{-2}$. This identity says that, with respect to the weighted pairing appearing in the integrals, the formal adjoint of $P_l$ is $-\bar P_l$.
