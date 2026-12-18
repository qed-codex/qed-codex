---
module: "src/Formalism/LogVandermondeBounds/FinrankFiberSumZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central idea is to package finite sums over the affine hyperplanes \(\{x:\langle f,x\rangle=1\}\) and over the unit group \(k^\times\) into a small family of linear operators on functions on \(k^r\). The main statements are an adjointness identity, two composition formulas for the composite of the two hyperplane-sum operators, an equivariance formula under unit scaling, a “units-sum-zero” cancellation statement, and a free-action formula for the dimension of a fiber-sum-zero submodule. Apart from the construction of that submodule, the substantive assertions are only stated as propositions, not proved.

Throughout, let \(k\) be a finite field, let \(r\) be a natural number, and let \(R\) be a commutative ring. Vectors are elements of \(k^r\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair -->
**Definition 1 (Dot product pairing).** For \(f,x\in k^r\), define
\[
\langle f,x\rangle=\sum_{i=1}^{r} f_i x_i .
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.opU -->
**Definition 2 (Hyperplane sum on the first variable).** For a function \(\psi:k^r\to R\), define
\[
U(\psi)(f)=\sum_{\substack{x\in k^r\\ \langle f,x\rangle=1}} \psi(x).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.opD -->
**Definition 3 (Hyperplane sum on the second variable).** For a function \(\varphi:k^r\to R\), define
\[
D(\varphi)(x)=\sum_{\substack{f\in k^r\\ \langle f,x\rangle=1}} \varphi(f).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.diaP -->
**Definition 4 (Unit scaling on functions).** For \(c\in k^\times\), componentwise scalar multiplication by \(c\) on \(k^r\) is denoted \(f\mapsto c f\). Define
\[
P_c(\varphi)(f)=\varphi(c f).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.diaV -->
**Definition 5 (Inverse unit scaling on functions).** For \(c\in k^\times\), define
\[
V_c(\psi)(x)=\psi(c^{-1}x),
\]
where \(c^{-1}\) is the inverse of \(c\) in \(k^\times\), viewed as an element of \(k\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmP -->
**Definition 6 (Sum over unit scalings on the first variable).** For \(\varphi:k^r\to R\), define
\[
N_P(\varphi)(f)=\sum_{c\in k^\times} P_c(\varphi)(f).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmV -->
**Definition 7 (Sum over inverse unit scalings on the second variable).** For \(\psi:k^r\to R\), define
\[
N_V(\psi)(x)=\sum_{c\in k^\times} V_c(\psi)(x).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.trV -->
**Definition 8 (Sum over nonzero vectors).** For \(\psi:k^r\to R\), define
\[
T_V(\psi)=\sum_{\substack{x\in k^r\\ x\neq 0}} \psi(x).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.trP -->
**Definition 9 (Sum over nonzero vectors, second copy).** For \(\varphi:k^r\to R\), define
\[
T_P(\varphi)=\sum_{\substack{f\in k^r\\ f\neq 0}} \varphi(f).
\]

For a finite field \(k\) and commutative ring \(R\), let \(q\) denote the canonical image in \(R\) of the cardinality of \(k\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.AdjointReformulated -->
**Proposition statement (Adjoint reformulation).** The adjoint reformulation is the proposition that for every finite field \(k\), every natural number \(r\), every commutative ring \(R\), and all functions \(\psi,\varphi:k^r\to R\),
\[
\sum_{f\in k^r} U(\psi)(f)\,\varphi(f)
=
\sum_{x\in k^r} \psi(x)\,D(\varphi)(x).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.DualCompositionReformulated -->
**Proposition statement (Dual composition reformulation).** The dual composition reformulation is the proposition that for every finite field \(k\), every natural number \(r\) with \(2\le r\), every commutative ring \(R\), every function \(\psi:k^r\to R\), and every nonzero \(x\in k^r\),
\[
D(U(\psi))(x)
=
q^{r-1}\psi(x)-q^{r-2}N_V(\psi)(x)+q^{r-2}T_V(\psi).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.CompositionWithDual -->
**Proposition statement (Composition with the dual).** The composition-with-dual reformulation is the proposition that for every finite field \(k\), every natural number \(r\) with \(2\le r\), every commutative ring \(R\), every function \(\varphi:k^r\to R\), and every nonzero \(f\in k^r\),
\[
U(D(\varphi))(f)
=
q^{r-1}\varphi(f)-q^{r-2}N_P(\varphi)(f)+q^{r-2}T_P(\varphi).
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.EquivarianceReformulated -->
**Proposition statement (Equivariance reformulation).** The equivariance reformulation is the proposition that for every finite field \(k\), every natural number \(r\), every commutative ring \(R\), and every unit \(c\in k^\times\), the following two identities of functions \(k^r\to R\) hold:
\[
U(V_c(\psi))=P_c(U(\psi))
\qquad\text{for all }\psi:k^r\to R,
\]
and
\[
D(P_c(\varphi))=V_c(D(\varphi))
\qquad\text{for all }\varphi:k^r\to R.
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.UnitsSumZero -->
**Proposition statement (Units-sum-zero).** The units-sum-zero proposition is the conjunction of the following two statements. For every finite field \(k\), natural number \(r\), and commutative ring \(R\):

1. For every \(\psi:k^r\to R\), if \(N_V(\psi)(x)=0\) for every nonzero \(x\in k^r\), then
\[
N_P(U(\psi))(f)=0\quad\text{for all }f\in k^r,
\]
\[
T_V(\psi)=0,
\]
and, when \(2\le r\),
\[
D(U(\psi))(x)=q^{r-1}\psi(x)\quad\text{for all nonzero }x\in k^r.
\]

2. For every \(\varphi:k^r\to R\), if \(N_P(\varphi)(f)=0\) for every nonzero \(f\in k^r\), then
\[
N_V(D(\varphi))(x)=0\quad\text{for all }x\in k^r,
\]
\[
T_P(\varphi)=0,
\]
and, when \(2\le r\),
\[
U(D(\varphi))(f)=q^{r-1}\varphi(f)\quad\text{for all nonzero }f\in k^r.
\]

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.ramSub -->
**Definition 10 (Fiber-sum-zero submodule).** Let \(\iota\) be a set, let \(H\) be a finite group, let \(X\) be a set with a left action of the product group \(H^\iota\), and let \(K\) be a field. For \(v\in\iota\) and \(h\in H\), let \(h^{(v)}\in H^\iota\) be the function that equals \(h\) at \(v\) and the identity at every other coordinate. Define
\[
W=\left\{\varphi:X\to K \;\middle|\; \forall v\in\iota,\ \forall y\in X,\ \sum_{h\in H}\varphi(h^{(v)}\cdot y)=0\right\}.
\]
The defining conditions are linear in \(\varphi\), so \(W\) is a \(K\)-submodule of the vector space of all functions \(X\to K\).

<!-- lean: Formalism.LogVandermondeBounds.product_first_zeroth_parts.FinrankFiberSumZero -->
**Proposition statement (Free-action dimension formula).** The free-action dimension formula is the proposition that for every finite set \(\iota\), every finite group \(H\), every finite set \(X\) with a left action of \(H^\iota\), and every field \(K\), if the action is free in the sense that
\[
u\cdot y=y \implies u=1
\]
for every \(u\in H^\iota\) and \(y\in X\), then
\[
\dim_K W\cdot |H|^{|\iota|}
=
|X|\cdot (|H|-1)^{|\iota|},
\]
where \(W\) is the fiber-sum-zero submodule above and the equality is an equality of natural numbers.
