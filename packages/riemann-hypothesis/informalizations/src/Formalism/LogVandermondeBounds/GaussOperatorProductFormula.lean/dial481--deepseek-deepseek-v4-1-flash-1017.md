---
module: "src/Formalism/LogVandermondeBounds/GaussOperatorProductFormula.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The present material introduces three operators on complex-valued functions on $k^r$, where $k$ is a finite field and $r$ is a natural number: a primal Gauss operator, its dual adjoint candidate, and a Fourier transform summed over nonzero frequencies. It then states six named propositions relating these operators: a product formula for the Gauss operator, a hyperplane-sum formula for the Fourier transform on a radial kernel, a scaled isometry identity for the Fourier transform on that kernel, adjointness of the two Gauss operators, equivariance of the Fourier transform under diagonal scaling, and preservation of the dual radial kernel. The material contains definitions and proposition statements only; it does not prove the propositions.

Throughout, let $k$ be a finite field, let $r$ be a natural number, and let $k^r$ be the vector space of $r$-tuples with entries in $k$. The zero vector is denoted $0$, and $k^\times$ denotes the multiplicative group of nonzero elements of $k$. For $f,x\in k^r$, write
\[
\langle f,x\rangle=\sum_{i=1}^r f_i x_i
\]
for the dot product. For $c\in k^\times$ and $f\in k^r$, $c f$ denotes scalar multiplication. Let $\psi\colon k\to\mathbb C$ be an additive character, meaning a function satisfying $\psi(a+b)=\psi(a)\psi(b)$ for all $a,b\in k$ and $\psi(0)=1$; the trivial additive character is the constant function $1$. Complex conjugation is denoted by $\overline{z}$.

For a complex-valued function $\eta$ on $k^r$, define the following auxiliary operators:
\[
(A\eta)(f)=\sum_{c\in k^\times}\eta(c f),\qquad
(A'\eta)(x)=\sum_{c\in k^\times}\eta(c^{-1}x),
\]
\[
(H\eta)(x)=\sum_{\substack{f\in k^r\\ \langle f,x\rangle=1}}\eta(f),
\]
and, for each $c\in k^\times$,
\[
(P_c\eta)(f)=\eta(c f),\qquad
(Q_c\eta)(x)=\eta(c^{-1}x).
\]
Thus $A$ is the primal radial sum, $A'$ is the dual radial sum, $H$ is the hyperplane sum, $P_c$ is the primal diagonal scaling action, and $Q_c$ is the dual inverse diagonal scaling action. The condition that $A\eta(f)=0$ for every nonzero $f$ will be called the nonzero-frequency radial kernel condition.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.opGs -->
**Definition 1 (Primal Gauss operator).** For an additive character $\psi$ and a complex-valued function $\phi$ on $k^r$, the primal Gauss operator $S_\psi$ is defined by
\[
(S_\psi\phi)(f)=\sum_{c\in k^\times}\psi(c)\phi(c f)
\]
for $f\in k^r$.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.opGsStar -->
**Definition 2 (Dual Gauss operator).** For an additive character $\psi$ and a complex-valued function $\phi$ on $k^r$, the dual Gauss operator $S_\psi^\dagger$ is defined by
\[
(S_\psi^\dagger\phi)(f)=\sum_{c\in k^\times}\overline{\psi(c)}\,\phi(c^{-1}f)
\]
for $f\in k^r$.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.opFF -->
**Definition 3 (Fourier transform over nonzero frequencies).** For an additive character $\psi$ and a complex-valued function $\phi$ on $k^r$, the Fourier transform $F_\psi$ is defined by
\[
(F_\psi\phi)(x)=\sum_{\substack{f\in k^r\\ f\neq 0}}\psi(\langle f,x\rangle)\phi(f)
\]
for $x\in k^r$.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.GaussOperatorProductFormula -->
**Proposition 1 (Gauss operator product formula).** For every finite field $k$, every natural number $r$, every nontrivial additive character $\psi$, every complex-valued function $\phi$ on $k^r$, and every $f\in k^r$,
\[
S_\psi(S_\psi^\dagger\phi)(f)=|k|\,\phi(f)-(A\phi)(f),
\]
where $|k|$ is the cardinality of $k$ regarded as a complex number.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierEqDownGauss -->
**Proposition 2 (Fourier transform as a hyperplane sum on the radial kernel).** For every finite field $k$, every natural number $r$, every additive character $\psi$, every complex-valued function $\phi$ on $k^r$ satisfying the nonzero-frequency radial kernel condition, and every $x\in k^r$,
\[
(F_\psi\phi)(x)=H(S_\psi\phi)(x).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierIsometryNormKernel -->
**Proposition 3 (Fourier scaled isometry on the radial kernel).** For every finite field $k$, every natural number $r$, every nontrivial additive character $\psi$, and complex-valued functions $\phi,\phi'$ on $k^r$ both satisfying the nonzero-frequency radial kernel condition,
\[
\sum_{\substack{x\in k^r\\ x\neq 0}}\overline{(F_\psi\phi)(x)}\,(F_\psi\phi')(x)
=
|k|^r\sum_{\substack{f\in k^r\\ f\neq 0}}\overline{\phi(f)}\,\phi'(f).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.GaussOperatorAdjoint -->
**Proposition 4 (Adjointness of the Gauss operators).** For every finite field $k$, every natural number $r$, every additive character $\psi$, and complex-valued functions $\phi,\phi'$ on $k^r$,
\[
\sum_{f\in k^r}\overline{(S_\psi\phi)(f)}\,\phi'(f)
=
\sum_{f\in k^r}\overline{\phi(f)}\,(S_\psi^\dagger\phi')(f).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierIntertwinesDiagonal -->
**Proposition 5 (Fourier equivariance under diagonal scaling).** For every finite field $k$, every natural number $r$, every additive character $\psi$, every complex-valued function $\phi$ on $k^r$, and every $c\in k^\times$,
\[
F_\psi(P_c\phi)=Q_c(F_\psi\phi)
\]
as functions on $k^r$.

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierMapsNormKernel -->
**Proposition 6 (Fourier transform preserves the dual radial kernel).** For every finite field $k$, every natural number $r$, every additive character $\psi$, every complex-valued function $\phi$ on $k^r$ satisfying the nonzero-frequency radial kernel condition, and every nonzero $x\in k^r$,
\[
A'(F_\psi\phi)(x)=0.
\]
