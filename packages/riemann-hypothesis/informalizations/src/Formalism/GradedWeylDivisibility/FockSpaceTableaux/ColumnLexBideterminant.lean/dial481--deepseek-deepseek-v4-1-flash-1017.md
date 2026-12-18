---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/ColumnLexBideterminant.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a transfer principle for the column-lex monomial order: a hypothesis that every initial minor has a prescribed leading exponent and leading coefficient \(1\) implies that every bideterminant—a finite product of such initial minors—has the sum of the prescribed exponents as its leading exponent and has leading coefficient \(1\). The central idea is multiplicativity of leading terms in a monomial order when the leading coefficients are regular; here all leading coefficients are the identity \(1\).

Fix a nontrivial commutative ring \(R\). Consider the polynomial ring in variables \(x_{i,j}\) indexed by pairs \((i,j)\) with \(1\le i\le r\) and \(1\le j\le n\), equipped with the column-lex monomial order (lexicographic comparison of exponent vectors ordered column by column, and by row within each column). For \(s\le n\) and a strictly increasing map \(I:\{1,\dots,s\}\to\{1,\dots,r\}\), let \(m_R(I)=\det(x_{I(p),q})_{1\le p,q\le s}\) denote the initial minor polynomial determined by \(I\). Let \(\mathbf{e}_{(i,j)}\) be the standard exponent vector with a \(1\) in the \((i,j)\)-variable and \(0\) elsewhere, and define
\[
\mathcal{E}(I)=\sum_{p=1}^{s}\mathbf{e}_{(I(p),p)}.
\]
The initial-minor hypothesis says that for every nontrivial commutative ring \(R\), all \(r,n,s\) with \(s\le n\), and every strictly increasing \(I\), the column-lex leading exponent of \(m_R(I)\) is \(\mathcal{E}(I)\) and its leading coefficient is \(1\).

We use the standard product rule for leading terms in a monomial order: for a finite family of polynomials over a commutative ring, if every leading coefficient is regular, then the leading exponent of the product is the sum of the individual leading exponents, and the leading coefficient of the product is the product of the individual leading coefficients.

<!-- lean: Formalism.GradedWeylDivisibility.columnLexBideterminant_of_initialMinor -->
**Theorem 1 (Bideterminants inherit the initial-minor leading term).** Assume the initial-minor hypothesis. Let \(R\) be a nontrivial commutative ring, let \(r,n,K\) be natural numbers, let \(t_1,\dots,t_K\) be natural numbers with \(t_k\le n\) for each \(k\), and let \(J_k:\{1,\dots,t_k\}\to\{1,\dots,r\}\) be strictly increasing for each \(k\). Set
\[
B=\prod_{k=1}^{K}m_R(J_k)
\]
and
\[
\mathcal{E}=\sum_{k=1}^{K}\sum_{p=1}^{t_k}\mathbf{e}_{(J_k(p),p)}.
\]
Then, under the column-lex order, \(B\) has leading exponent \(\mathcal{E}\) and leading coefficient \(1\).

**Proof.** For each \(k\), apply the initial-minor hypothesis to the strictly increasing map \(J_k\) and the inequality \(t_k\le n\). This gives the leading exponent
\[
\mathcal{E}_k=\sum_{p=1}^{t_k}\mathbf{e}_{(J_k(p),p)}
\]
for \(m_R(J_k)\), and it gives leading coefficient \(1\). Hence every factor has leading coefficient \(1\), which is regular because multiplication by \(1\) is the identity map. The product rule for leading terms now applies to the finite product \(B\). It shows that the leading exponent of \(B\) is \(\sum_{k=1}^{K}\mathcal{E}_k\), which is exactly \(\mathcal{E}\), and that the leading coefficient of \(B\) is \(\prod_{k=1}^{K}1=1\). The case \(K=0\) is the empty product, with leading exponent \(0\) and leading coefficient \(1\), and is included in the same product rule. Since the data \(R,r,n,K,t_k,J_k\) were arbitrary, the initial-minor hypothesis implies the bideterminant conclusion.
