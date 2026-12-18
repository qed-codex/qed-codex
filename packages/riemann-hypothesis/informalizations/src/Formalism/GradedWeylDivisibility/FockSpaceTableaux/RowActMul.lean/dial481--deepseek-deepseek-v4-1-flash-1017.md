---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowActMul.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves that the row action of a square matrix on a polynomial ring in row–column variables is contravariantly multiplicative: applying the row action attached to \(h\) and then the row action attached to \(g\) is the same as applying the row action attached to the matrix product \(h g\). The central idea is to check the identity on the polynomial generators, where it reduces to the definition of matrix multiplication after interchanging two finite sums over the row index.

Fix a commutative ring \(R\), natural numbers \(k,n\), and let
\[
R[X_{i,j} : 0\le i<k,\; 0\le j<n]
\]
be the polynomial ring in variables indexed by a row \(i\) and a column \(j\). For a \(k\times k\) matrix \(A=(A_{i,a})_{0\le i,a<k}\) over \(R\), let \(\rho_A\) denote the unique \(R\)-algebra endomorphism of this polynomial ring determined by
\[
\rho_A(X_{i,j})=\sum_{a=0}^{k-1} A_{i,a}X_{a,j}.
\]
Thus \(\rho_A\) mixes the row index by the matrix \(A\) and leaves the column index fixed.

<!-- lean: Formalism.GradedWeylDivisibility.row_action_mul -->
**Theorem 1 (Contravariant multiplicativity of the row action).** Let \(R\) be a commutative ring, let \(k,n\) be natural numbers, and let \(g,h\) be \(k\times k\) matrices over \(R\). Then
\[
\rho_g\circ \rho_h=\rho_{h g},
\]
where the composition is read from right to left: first apply \(\rho_h\), then apply \(\rho_g\), and where
\[
(h g)_{i,b}=\sum_{a=0}^{k-1} h_{i,a}g_{a,b}.
\]

*Proof.* Both sides are \(R\)-algebra endomorphisms of the polynomial ring, so it suffices to check equality on the generators \(X_{i,j}\). Using the defining formula and the fact that \(\rho_g\) is \(R\)-linear and multiplicative, we compute
\[
\begin{aligned}
(\rho_g\circ \rho_h)(X_{i,j})
&=\rho_g\left(\sum_{a=0}^{k-1} h_{i,a}X_{a,j}\right)\\
&=\sum_{a=0}^{k-1} h_{i,a}\,\rho_g(X_{a,j})\\
&=\sum_{a=0}^{k-1} h_{i,a}\left(\sum_{b=0}^{k-1} g_{a,b}X_{b,j}\right)\\
&=\sum_{b=0}^{k-1}\left(\sum_{a=0}^{k-1} h_{i,a}g_{a,b}\right)X_{b,j}\\
&=\sum_{b=0}^{k-1}(h g)_{i,b}X_{b,j}\\
&=\rho_{h g}(X_{i,j}).
\end{aligned}
\]
The interchange of the two finite sums over the row index is justified by finite distributivity and commutativity of addition; the commutativity of \(R\) is used to regard the polynomial ring as an \(R\)-algebra and to evaluate the scalar coefficients. Since the variables \(X_{i,j}\) generate the polynomial ring as an \(R\)-algebra, equality on all generators implies equality of the algebra endomorphisms. Hence \(\rho_g\circ \rho_h=\rho_{h g}\). \(\square\)
