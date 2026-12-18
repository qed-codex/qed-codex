---
module: "src/Formalism/SubspaceCounting/StatementC.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces eight definitions and proves no theorems. The main declarations are two propositions: the many-orbits condition, which packages a covering and quotient-length estimate for submodules over a discrete valuation ring, and the tail-sum proposition, which records combinatorial inequalities along paths of natural-number vectors. The remaining definitions supply the elementary symmetric sums, tail sums, step relations, path notion, and “latest degrees” list used by those two propositions.

Throughout, for any natural number \(n\), write \(\mathrm{Fin}\,n=\{0,1,\dots,n-1\}\). A slot is one of the three labels \(\mathsf{base}\), \(\mathsf{ball}\), and \(\mathsf{dual}\). For \(V\in\mathbb N\) and a subset \(T\subseteq \mathrm{Fin}\,V\), let \(\sigma_T\) be the slot labeling that equals \(\mathsf{dual}\) on \(T\) and \(\mathsf{base}\) outside \(T\). If \(\sigma\) is a slot labeling and \(v\in \mathrm{Fin}\,V\), write \(\sigma[v\mapsto s]\) for the labeling obtained from \(\sigma\) by changing its value at \(v\) to \(s\).

We also use the following auxiliary construction in the many-orbits condition. For an \(R\)-module \(X\), a ring element \(\varpi\in R\), endomorphisms \(D_v\) of \(X\) indexed by \(\mathrm{Fin}V\), a natural number \(m\), a vector \(\mathbf s:\mathrm{Fin}V\to\mathbb N\), and a Boolean vector \(\epsilon:\mathrm{Fin}V\to\{\mathrm{false},\mathrm{true}\}\), let \(F_v=D_v^m\) if \(\epsilon_v=\mathrm{true}\) and \(F_v=\varpi^{\mathbf s_v}\mathrm{id}_X\) if \(\epsilon_v=\mathrm{false}\), and define
\[
\operatorname{monoOp}(\varpi,D,m,\mathbf s,\epsilon)=F_0\circ F_1\circ\cdots\circ F_{V-1}.
\]
For a submodule \(U\subseteq X\), define the submodule sum
\[
\operatorname{prodIdealMap}(\varpi,D,m,\mathbf s,U)=\sum_{\epsilon:\mathrm{Fin}\,V\to\{\mathrm{false},\mathrm{true}\}}\operatorname{monoOp}(\varpi,D,m,\mathbf s,\epsilon)(U).
\]

For a ring element \(\omega\), submodules \(A,P\subseteq X\), and natural numbers \(g,e\), write \(\mathrm{AllButLE}(\omega,A,P,g,e)\) for the assertion that there exists a finite set \(E\subseteq A\) with \(|E|\le g\) such that \(\omega^e x\in P+\operatorname{span}_R(E)\) for every \(x\in A\).

<!-- lean: Formalism.G0.esymmR -->
**Definition 1 (Elementary symmetric sum).** For \(V\in\mathbb N\), a real vector \(\kappa:\mathrm{Fin}V\to\mathbb R\), and \(k\in\mathbb N\), define
$$
\operatorname{esymmR}(\kappa,k)=\sum_{\substack{W\subseteq \mathrm{Fin}V\\ |W|=k}}\prod_{v\in W}\kappa_v .
$$
Thus \(\operatorname{esymmR}(\kappa,k)\) is the \(k\)-th elementary symmetric sum of the coordinates of \(\kappa\). The empty sum convention gives \(\operatorname{esymmR}(\kappa,k)=0\) when \(k>V\), and the empty product convention gives \(\operatorname{esymmR}(\kappa,0)=1\).

<!-- lean: Formalism.G0.ManyOrbits -->
**Definition 2 (Many-orbits condition).** The proposition \(\mathrm{ManyOrbits}\) asserts the following. Let \(R\) be a commutative domain that is a discrete valuation ring, let \(X\) be an \(R\)-module, let \(V\in\mathbb N\), and let \(\pi\in R\) be irreducible. Suppose given:

- a family of submodules \(L(\sigma)\subseteq X\) indexed by slot labelings \(\sigma:\mathrm{Fin}V\to\{\mathsf{base},\mathsf{ball},\mathsf{dual}\}\);
- endomorphisms \(Y_v\) of \(X\) for \(v\in\mathrm{Fin}V\);
- natural numbers \(m,\beta_0,c_0,S,d\);
- functions \(a,b,c,S_\bullet:\mathrm{Fin}V\to\mathbb N\);
- real numbers \(\kappa_v\) for \(v\in\mathrm{Fin}V\);
- finite sets \(G(T)\subseteq X\) for finite \(T\subseteq\mathrm{Fin}V\).

Assume the following conditions.

1. The submodule \(M=L(\sigma_\emptyset)\) is free and finitely generated as an \(R\)-module, and \(\operatorname{rank}_R M=d\).
2. \(1\le m\).
3. The endomorphisms commute pairwise: \(Y_v\circ Y_w=Y_w\circ Y_v\) for all \(v,w\in\mathrm{Fin}V\).
4. For all slot labelings \(\sigma\) and all \(v\in\mathrm{Fin}V\),
   $$
   L(\sigma[v\mapsto\mathsf{base}])\subseteq L(\sigma[v\mapsto\mathsf{ball}]),
   \qquad
   L(\sigma[v\mapsto\mathsf{dual}])\subseteq L(\sigma[v\mapsto\mathsf{base}]).
   $$
5. For all \(\sigma\) and \(v\), multiplication by \(\pi^{a_v}\) maps \(L(\sigma[v\mapsto\mathsf{ball}])\) into \(L(\sigma[v\mapsto\mathsf{base}])\).
6. For all \(\sigma\) and \(v\), multiplication by \(\pi^{b_v}\) maps \(L(\sigma[v\mapsto\mathsf{base}])\) into \(L(\sigma[v\mapsto\mathsf{dual}])\).
7. For all \(\sigma\) and \(v\), multiplication by \(\pi^{c_v}\) maps \(L(\sigma[v\mapsto\mathsf{ball}])\) into \(L(\sigma[v\mapsto\mathsf{dual}])\).
8. For all \(\sigma\) and \(v\), the endomorphism \(Y_v\) maps \(L(\sigma[v\mapsto\mathsf{ball}])\) into \(L(\sigma[v\mapsto\mathsf{dual}])\).
9. For every finite \(T\subseteq\mathrm{Fin}V\) with \(|T|\le \beta_0+2\), the following three statements hold:
   - \(G(T)\subseteq L(\sigma_T)\) as subsets of \(X\);
   - \(\displaystyle |G(T)|\le 2\Bigl(\prod_{v\in T}\kappa_v\Bigr)d\);
   - for every \(x\in L(\sigma_T)\),
     $$
     \pi^{c_0}x\in
     \sum_{v\in T} Y_v\bigl(L(\sigma_T[v\mapsto\mathsf{ball}])\bigr)
     +\operatorname{span}_R(G(T)).
     $$
10. \(\kappa_v\ge 0\) for all \(v\).
11. \(a_v+b_v\le c_v\) for all \(v\).
12. \(S_v\le S\) for all \(v\).
13. \(\displaystyle m\sum_{v\in\mathrm{Fin}V}\kappa_v\le \frac12\).

With \(M=L(\sigma_\emptyset)\), let
$$
N=\operatorname{prodIdealMap}(\pi,Y,m,S_\bullet,M),
\qquad
\tau=\sum_{v\in\mathrm{Fin}V} m(c_v+c_0).
$$
Then the following three assertions hold.

- For every natural number \(\beta\le \beta_0+1\), there exists a finite set \(C_\beta\subseteq M\) such that
  $$
  |C_\beta|\le 2\,m^{\beta+1}\operatorname{esymmR}(\kappa,\beta+1)d
  $$
  and, for every \(x\in M\),
  $$
  \pi^{\tau+\beta S}x\in N+\operatorname{span}_R(C_\beta).
  $$
- The relation \(\mathrm{AllButLE}(\pi,M,N,0,\sum_v S_v)\) holds. Equivalently, since the allowed cardinal is \(0\), this says
  $$
  \pi^{\sum_v S_v}M\subseteq N.
  $$
- There exists a natural number \(\ell\) such that
  $$
  \operatorname{length}_R\!\left(
    M\Big/ \iota^{-1}\bigl(N\cap \pi^\tau M\bigr)
  \right)=\ell,
  $$
  where \(\operatorname{length}_R\) denotes the \(R\)-module length, \(\iota:M\hookrightarrow X\) is the inclusion, and \(\pi^\tau M\) denotes the submodule of \(X\) obtained by multiplying elements of \(M\) by \(\pi^\tau\), and moreover
  $$
  \ell\le d\left(
    \tau+4S\Bigl(m\sum_v\kappa_v\Bigr)
    +V S\,
    \frac{2\bigl(m\sum_v\kappa_v\bigr)^{\beta_0+1}}{(\beta_0+1)!}
  \right).
  $$

<!-- lean: Formalism.G0.tailK -->
**Definition 3 (Tail sum of a vector).** For \(K\in\mathbb N\), a vector \(\eta:\mathrm{Fin}K\to\mathbb N\), and \(u\in\mathbb N\), define
$$
\operatorname{tailK}(\eta,u)
=
\sum_{\substack{\rho\in\mathrm{Fin}K\\ u\le \rho}}\eta_\rho .
$$
Here \(\rho\) is identified with its underlying natural number, so the sum is over all coordinates whose index is at least \(u\).

<!-- lean: Formalism.G0.VecStep -->
**Definition 4 (Vector step).** Let \(\alpha,\alpha':\mathrm{Fin}K\to\mathbb N\) and let \(B\in\mathbb N\). We say that \(\alpha'\) is obtained from \(\alpha\) by a vector step with budget \(B\), written \(\mathrm{VecStep}(\alpha,\alpha',B)\), if the following three conditions hold:

1. \(\alpha_r\le \alpha'_r\) for every \(r\in\mathrm{Fin}K\);
2. \(\alpha'_{r+1}\le \alpha_r\) for every \(r\) with \(r+1<K\);
3. \(\displaystyle \sum_{r\in\mathrm{Fin}K}\alpha'_r\le \sum_{r\in\mathrm{Fin}K}\alpha_r+B\).

<!-- lean: Formalism.G0.ShrinkStep -->
**Definition 5 (Shrinking step).** For vectors \(\delta,\delta':\mathrm{Fin}K\to\mathbb N\), a shrinking step from \(\delta\) to \(\delta'\), written \(\mathrm{ShrinkStep}(\delta,\delta')\), means that
$$
\delta'_s\le \delta_s
$$
for every \(s\in\mathrm{Fin}K\).

<!-- lean: Formalism.G0.IsPath -->
**Definition 6 (Path of vectors).** Let \(\mathsf{steps}\) be a finite list of steps, each either a prescribed natural-number budget or a shrinking step, and let \(\mathbf a^{(i)}:\mathrm{Fin}K\to\mathbb N\) be a sequence of vectors indexed by \(i\in\mathbb N\). We say that \(\mathbf a\) is a path for \(\mathsf{steps}\), written \(\mathrm{IsPath}(\mathsf{steps},\mathbf a)\), if

- \(\mathbf a^{(0)}=0\);
- for every \(i\) with \(0\le i<\operatorname{length}(\mathsf{steps})\), the transition from \(\mathbf a^{(i)}\) to \(\mathbf a^{(i+1)}\) is a vector step with budget \(B\) if the \(i\)-th entry of \(\mathsf{steps}\) is \(\operatorname{some} B\), and is a shrinking step if the \(i\)-th entry of \(\mathsf{steps}\) is \(\operatorname{none}\). Here \(\operatorname{some} B\) denotes a prescribed natural-number budget \(B\) and \(\operatorname{none}\) denotes a shrinking step.

<!-- lean: Formalism.G0.latestDegrees -->
**Definition 7 (Latest degrees list).** For a step list \(\mathsf{steps}\) and \(r\in\mathbb N\), let
$$
\operatorname{latestDegrees}(\mathsf{steps},r)
$$
be the list obtained by taking the first \(r\) entries of \(\mathsf{steps}\), deleting all shrinking steps, and then reversing the remaining list of natural numbers. Thus it records the numerical budgets among the first \(r\) steps in reverse chronological order.

<!-- lean: Formalism.G0.TailSums -->
**Definition 8 (Tail-sum proposition).** The proposition \(\mathrm{TailSums}\) asserts the following. For every \(K\in\mathbb N\), every finite step list \(\mathsf{steps}\), and every path \(\mathbf a\) in \(\mathbb N^K\) for \(\mathsf{steps}\), the following two statements hold.

1. For every \(i\le \operatorname{length}(\mathsf{steps})\) and every \(u\in\mathbb N\),
   $$
   \operatorname{tailK}(\mathbf a^{(i)},u)
   \le
   \sum\operatorname{drop}_u\!\bigl(\operatorname{latestDegrees}(\mathsf{steps},i)\bigr).
   $$

2. For all \(i,j,u,q\in\mathbb N\) with \(i\le j\le \operatorname{length}(\mathsf{steps})\), if
   $$
   \operatorname{tailK}(\mathbf a^{(i)},u)+q
   \le
   \sum\operatorname{drop}_u\!\bigl(\operatorname{latestDegrees}(\mathsf{steps},i)\bigr),
   $$
   then, with
   $$
   n=\#\{\text{entries among }i,i+1,\ldots,j-1\text{ of the form }\operatorname{some} B\},
   $$
   one has
   $$
   \operatorname{tailK}(\mathbf a^{(j)},u+n)+q
   \le
   \sum\operatorname{drop}_{u+n}\!\bigl(\operatorname{latestDegrees}(\mathsf{steps},j)\bigr).
   $$

Here \(\operatorname{drop}_u(\Lambda)\) denotes the list obtained from a list \(\Lambda\) by deleting its first \(u\) entries, and the sum is taken over the remaining entries.
