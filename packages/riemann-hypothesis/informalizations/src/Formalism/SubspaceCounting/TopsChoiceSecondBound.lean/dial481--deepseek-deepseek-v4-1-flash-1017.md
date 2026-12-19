---
module: "src/Formalism/SubspaceCounting/TopsChoiceSecondBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module introduces a conditional Bernoulli-type weight on subsets of a cyclic interval and states four upper bounds for the weight of subsets violating local sparsity, run, cyclic successor, or small-cardinality conditions. The main objects are the weighted counting functional \(\operatorname{condProb}\) and four named propositions asserting inequalities for this functional. The module contains no proofs: the four “propositions” below are proposition-valued definitions stated in the source, not theorems proved there.

<!-- lean: Formalism.G0.condProb -->
**Definition (Conditional weight).** Let \(n\in\mathbb N\), \(\delta\in\mathbb R\), and let \(A\) be a property of finite subsets of \(\mathbb N\). Define
\[
\operatorname{condProb}(n,\delta,A)
=
\sum_{T\subseteq\{0,\ldots,n-1\}}
\begin{cases}
\delta^{|T|-1}(1-\delta)^{\,n-|T|}, & 0\in T\ \text{and}\ A(T),\\
0, & \text{otherwise}.
\end{cases}
\]
The sum is over all subsets \(T\) of the finite set \(\{0,\ldots,n-1\}\). Since \(0\in T\) in the nonzero case, \(|T|\ge 1\), so the exponent \(|T|-1\) is a natural number.

For \(n,i,L\in\mathbb N\), put
\[
\operatorname{Win}(n,i,L)=\{(i+j)\bmod n: j=0,1,\ldots,L-1\}.
\]
A finite set \(T\subseteq\mathbb N\) satisfies the local sparsity condition \(\operatorname{Loc}(n,T,L_2,K)\) if
\[
|T\cap \operatorname{Win}(n,i,L_2)|\le K
\]
for every \(i<n\).

<!-- lean: Formalism.G0.TopsChoicePartA -->
**Proposition (Top-choice bound for local sparsity).** Let \(n,L_2,K\in\mathbb N\) and \(\delta\in\mathbb R\). Assume
\[
2\le n,\qquad 0\le \delta,\qquad 1\le L_2,\qquad L_2\delta\le 1.
\]
Then
\[
\operatorname{condProb}\bigl(n,\delta,\,T\mapsto \neg \operatorname{Loc}(n,T,L_2,K)\bigr)
\le
n\binom{L_2}{K}\delta^K,
\]
where \(\binom{L_2}{K}\) is the usual binomial coefficient, taken as \(0\) when \(K>L_2\).

A good run of length \(R\) from \(i\) to \(e\) for \(T\) with gap parameter \(L_2\) means that there exists a strictly increasing sequence \(u_0,u_1,\ldots\) of natural numbers such that, for all \(\ell<R\),
\[
u_\ell\le e,\qquad (i+u_\ell)\bmod n\in T,\qquad (i+u_\ell)\bmod n\ \text{is even},
\]
and, for all \(\ell<R-1\),
\[
L_2<2(u_{\ell+1}-u_\ell),
\]
and every natural number \(d\) with \(u_\ell<d<u_{\ell+1}\) satisfies
\[
(i+d)\bmod n\notin T.
\]
Denote this condition by \(\operatorname{GoodRun}(n,T,L_2,R,i,e)\).

A finite set \(T\subseteq\mathbb N\) satisfies the run condition \(\operatorname{Run}(n,T,L_2,r,N_1)\) if for all \(i,e<n\), whenever
\[
\left|\{d\in\{0,\ldots,e\}: (i+d)\bmod n\in T\}\right|\ge N_1,
\]
the condition \(\operatorname{GoodRun}(n,T,L_2,3r,i,e)\) holds.

<!-- lean: Formalism.G0.TopsChoiceSecondBound -->
**Proposition (Bound for run-condition failure with large cardinality).** Let \(n,L_2,r,N_1\in\mathbb N\) and \(\delta\in\mathbb R\). Assume
\[
2\le n,\qquad n\ \text{is even},\qquad 0\le \delta,\qquad 1\le L_2,\qquad L_2\delta\le 1,\qquad 1\le r,\qquad 3r\le N_1.
\]
Then
\[
\operatorname{condProb}\bigl(n,\delta,\,T\mapsto \neg \operatorname{Run}(n,T,L_2,r,N_1)\ \text{and}\ N_1\le |T|\bigr)
\le
n\left(1-\left(\frac12\right)^{3r}(1-L_2\delta)^{3r}\right)^{\left\lfloor N_1/(3r)\right\rfloor-1}.
\]
The quotient \(N_1/(3r)\) is natural-number division; under \(3r\le N_1\) the exponent is a natural number.

A finite set \(T\subseteq\mathbb N\) satisfies the cyclic successor condition \(\operatorname{Cyc}(n,T,G)\) if for every \(i\in T\) there exists \(d\in\mathbb N\) with
\[
1\le d\le G
\qquad\text{and}\qquad
(i+d)\bmod n\in T.
\]

<!-- lean: Formalism.G0.TopsChoiceThirdBound -->
**Proposition (Bound for cyclic-successor failure).** Let \(n,G\in\mathbb N\) and \(\delta\in\mathbb R\). Assume
\[
2\le n,\qquad 0\le \delta,\qquad \delta\le 1.
\]
Then
\[
\operatorname{condProb}\bigl(n,\delta,\,T\mapsto \neg \operatorname{Cyc}(n,T,G)\bigr)
\le
n(1-\delta)^G.
\]

For \(n,N\in\mathbb N\) and \(\delta\in\mathbb R\), define the binomial lower sum
\[
\operatorname{binLower}(n,\delta,N)
=
\sum_{j=0}^{N-1}\binom{n}{j}\delta^j(1-\delta)^{\,n-j},
\]
with the usual convention \(\binom{n}{j}=0\) for \(j>n\).

<!-- lean: Formalism.G0.SmallCardCondProbBound -->
**Proposition (Bound for small-cardinality subsets).** Let \(n,N_1\in\mathbb N\) and \(\delta\in\mathbb R\). Assume
\[
2\le n,\qquad 0\le \delta,\qquad \delta\le 1.
\]
Then
\[
\operatorname{condProb}\bigl(n,\delta,\,T\mapsto |T|<N_1\bigr)
\le
\operatorname{binLower}(n,\delta,N_1).
\]
