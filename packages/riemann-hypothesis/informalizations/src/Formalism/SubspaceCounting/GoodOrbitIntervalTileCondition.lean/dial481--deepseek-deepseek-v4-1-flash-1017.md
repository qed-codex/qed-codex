---
module: "src/Formalism/SubspaceCounting/GoodOrbitIntervalTileCondition.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up a combinatorial and probabilistic framework for finite subsets of the natural numbers, together with a refined algebraic “many-orbits” condition. The central combinatorial idea is to divide a block of natural numbers into \(6r+1\) consecutive cells of length \(u\), require odd-indexed cells to be empty and even-indexed cells to contain exactly one even marked point, and then impose local and cyclic interval bounds on the resulting marked set. The module also defines binomial-tail and conditional-probability expressions and packages the desired failure estimate as a proposition. Finally, it defines a proposition asserting a marked-run structure inside each block and a much larger refined many-orbits condition for submodules over a discrete valuation ring. All declarations in the module are definitions; the three parameter-free declarations are propositions, and none of them is proved here.

## Cells and marked sets

<!-- lean: Formalism.G0.cell -->
**Definition (Cell).** For natural numbers \(r,u,t,q\), with \(q-1\) interpreted as truncated natural subtraction, the cell is the half-open interval
\[
\operatorname{cell}(r,u,t,q)
=
\{\,x\in\mathbb{N}:
t((6r+1)u)+(q-1)u
\le x <
t((6r+1)u)+qu
\,\}.
\]
Thus, for \(q\ge 1\), the cells indexed by \(q=1,\dots,6r+1\) are consecutive blocks of length \(u\) inside the block starting at \(t((6r+1)u)\).

<!-- lean: Formalism.G0.Marked -->
**Definition (Marked set).** Let \(T\subseteq\mathbb{N}\) be a finite set and let \(r,u,t\in\mathbb{N}\). We say that \(T\) is marked with parameters \(r,u,t\) if for every integer \(q\) with \(1\le q\le 6r+1\),
- if \(q\) is odd, then \(T\cap \operatorname{cell}(r,u,t,q)=\varnothing\);
- if \(q\) is even, then there exists a natural number \(x\) such that
  \[
  T\cap \operatorname{cell}(r,u,t,q)=\{x\}
  \quad\text{and}\quad x\text{ is even}.
  \]

## Tile and interval conditions

<!-- lean: Formalism.G0.CondTiles -->
**Definition (Condition on tiles).** Let \(n,r,u,M_0\in\mathbb{N}\) and let \(T\subseteq\mathbb{N}\) be a finite set, and put
\[
Q=\left\lfloor \frac{n}{(6r+1)u}\right\rfloor .
\]
The condition \(\operatorname{CondTiles}(n,T,r,u,M_0)\) asserts that for every \(t_0<Q\) there exists an integer \(j\) with \(0\le j\le M_0\) such that \(T\) is marked with parameters
\[
r,\quad u,\quad (t_0+j)\bmod Q,
\]
where the remainder is taken modulo \(Q\). If \(Q=0\), the condition is vacuous.

For a natural number \(n\), a starting point \(i\), and a length \(\ell\), define the cyclic window
\[
\operatorname{window}(n,i,\ell)
=
\{\, (i+\omega)\bmod n : \omega=0,1,\dots,\ell-1 \,\}.
\]

<!-- lean: Formalism.G0.CondIntervals -->
**Definition (Condition on intervals).** For \(n,G',N_1\in\mathbb{N}\) and a finite set \(T\subseteq\mathbb{N}\), the condition \(\operatorname{CondIntervals}(n,T,G',N_1)\) asserts that for every \(i<n\),
\[
\left|T\cap \operatorname{window}(n,i,G')\right|\le N_1.
\]
Thus every cyclic interval of length \(G'\) meets \(T\) in at most \(N_1\) points.

We also use the imported condition \(\operatorname{CondA}(n,T,L_2,K)\), which asserts that for every \(p<n\),
\[
\left|T\cap \operatorname{window}(n,p,L_2)\right|\le K.
\]

<!-- lean: Formalism.G0.GoodOrbitIntervalTileCondition -->
**Definition (Good orbit interval tile condition).** For natural numbers
\[
n,L_2,K,r,u,M_0,G',N_1
\]
and a finite set \(T\subseteq\mathbb{N}\), the good orbit interval tile condition is the conjunction
\[
\operatorname{CondA}(n,T,L_2,K)
\;\wedge\;
\operatorname{CondTiles}(n,T,r,u,M_0)
\;\wedge\;
\operatorname{CondIntervals}(n,T,G',N_1).
\]
It combines a local interval-sparsity bound, a cyclic tiling condition by marked blocks, and a second interval bound.

## Probability bounds

<!-- lean: Formalism.G0.binUpper -->
**Definition (Binomial upper tail).** For natural numbers \(U\) and \(N_{\mathrm{cut}}\) and a real number \(\delta\), define
\[
\operatorname{binUpper}(U,\delta,N_{\mathrm{cut}})
=
\sum_{h=N_{\mathrm{cut}}}^{U}
\binom{U}{h}\delta^h(1-\delta)^{U-h}.
\]
If \(N_{\mathrm{cut}}>U\), the sum is empty and equals \(0\).

<!-- lean: Formalism.G0.markedBound -->
**Definition (Marked bound).** For a real number \(\delta\) and natural numbers \(r,u\), define
\[
\operatorname{markedBound}(\delta,r,u)
=
\left((1-\delta)^u\right)^{3r+1}
\left(
\left\lfloor\frac{u}{2}\right\rfloor
\delta
(1-\delta)^{u-1}
\right)^{3r},
\]
where the exponent \(u-1\) uses truncated natural subtraction.

<!-- lean: Formalism.G0.condProbAt -->
**Definition (Conditional probability at a point).** Let \(n,i_0\in\mathbb{N}\), let \(\delta\in\mathbb{R}\), and let \(\mathcal A\) be a property of finite subsets of \(\mathbb{N}\). Define
\[
\operatorname{condProbAt}(n,\delta,i_0,\mathcal A)
=
\sum_{\substack{T\subseteq\{0,\dots,n-1\}\\ i_0\in T,\ \mathcal A(T)}}
\delta^{|T|-1}(1-\delta)^{n-|T|}.
\]
The sum is over all finite subsets \(T\) of the initial segment \(\{0,\dots,n-1\}\) that contain \(i_0\) and satisfy \(\mathcal A(T)\).

<!-- lean: Formalism.G0.TileConditionFailureProbBound -->
**Proposition (Tile condition failure probability bound).** This proposition asserts that for all natural numbers
\[
n,L_2,K,r,u,M_0,G',N_1,i_0
\]
and all real \(\delta\), if
\[
0\le \delta\le 1,\qquad 1\le r,\qquad 1\le u,
\]
\[
(M_0+1)((6r+1)u)\le n,\qquad i_0<n,
\]
then
\[
\begin{aligned}
&\operatorname{condProbAt}\!\left(
n,\delta,i_0,\,
T\mapsto \neg\,\operatorname{GoodOrbitIntervalTileCondition}(n,T,L_2,K,r,u,M_0,G',N_1)
\right)\\
&\qquad\le
n\binom{L_2}{K}\delta^K
+
n\left(1-\operatorname{markedBound}(\delta,r,u)\right)^{M_0}
+
n\,\operatorname{binUpper}(G',\delta,N_1-1),
\end{aligned}
\]
where \(N_1-1\) uses truncated natural subtraction.

## Marked runs

<!-- lean: Formalism.G0.MarkedRun -->
**Proposition (Marked run).** This proposition asserts that for every finite set \(T\subseteq\mathbb{N}\) and every \(r,u,t\in\mathbb{N}\), if \(1\le u\) and \(T\) is marked with parameters \(r,u,t\), then there exists a function
\[
f:\{0,1,\dots,3r-1\}\to\mathbb{N}
\]
such that:
1. \(f\) is strictly increasing;
2. \[
   T\cap
   \bigl[t((6r+1)u),\,(t+1)((6r+1)u)\bigr)
   =
   \{\,f(k):0\le k<3r\,\};
   \]
3. \(f(k)\) is even for every \(k\);
4. for every \(k\) with \(k+1<3r\),
   \[
   f(k)+u<f(k+1);
   \]
5. for every \(k\),
   \[
   t((6r+1)u)+u\le f(k)
   \quad\text{and}\quad
   f(k)+u<(t+1)((6r+1)u).
   \]

## The refined many-orbits condition

We first recall the imported objects used in the statement. Let \(V\in\mathbb{N}\), and let
\[
\mathrm{Slot}=\{\mathrm{base},\mathrm{ball},\mathrm{dual}\}.
\]
For a function \(\sigma:I_V\to\mathrm{Slot}\), where \(I_V=\{0,1,\dots,V-1\}\), and \(v\in I_V\), write \(\sigma[v\mapsto \mathrm{base}]\) for the function obtained from \(\sigma\) by changing its value at \(v\) to \(\mathrm{base}\), and similarly for \(\mathrm{ball}\) and \(\mathrm{dual}\).

For a finite set \(B\subseteq I_V\), define
\[
\operatorname{vertexLabel}(B)(v)
=
\begin{cases}
\mathrm{dual}, & v\in B,\\
\mathrm{base}, & v\notin B.
\end{cases}
\]

For a function \(\kappa:I_V\to\mathbb{R}\) and \(k\in\mathbb{N}\), let
\[
e_k(\kappa)
=
\sum_{\substack{B\subseteq I_V\\ |B|=k}}
\prod_{v\in B}\kappa_v
\]
be the elementary symmetric sum of degree \(k\).

Let \(R\) be a commutative ring, let \(X\) be an \(R\)-module, and let \(\pi\in R\). For a family \(y=(y_v)_{v\in I_V}\) of \(R\)-linear endomorphisms of \(X\), a natural number \(m\), a function \(S_\bullet=(S_v)_{v\in I_V}\) of natural numbers, and a Boolean function \(e:I_V\to\{\mathrm{true},\mathrm{false}\}\), define
\[
\operatorname{monoOp}(\pi,y,m,S_\bullet,e)
=
\prod_{v\in I_V}
\begin{cases}
y_v^m, & e(v)=\mathrm{true},\\
\pi^{S_v}\operatorname{id}_X, & e(v)=\mathrm{false},
\end{cases}
\]
where the product is taken in the endomorphism monoid in increasing order of the index set \(I_V\); equivalently, as a composite of maps, the factor with the largest index is applied first and the factor with the smallest index is applied last.

For a submodule \(M\subseteq X\), define
\[
\operatorname{prodIdealMap}(\pi,y,m,S_\bullet,M)
=
\sum_{e:I_V\to\{\mathrm{true},\mathrm{false}\}}
\operatorname{monoOp}(\pi,y,m,S_\bullet,e)(M),
\]
where \(\operatorname{monoOp}(\pi,y,m,S_\bullet,e)(M)\) denotes the image of \(M\) under that endomorphism, and the sum is the submodule join.

For submodules \(M,P\subseteq X\) and natural numbers \(g,E\), let
\[
\operatorname{AllButLE}(\pi,M,P,g,E)
\]
assert that there exists a finite set \(F\subseteq M\) with \(|F|\le g\) such that for every \(x\in M\),
\[
\pi^E x\in P+\operatorname{span}_R(F).
\]
Here \(\operatorname{span}_R(F)\) is the \(R\)-linear span of \(F\).

<!-- lean: Formalism.G0.ManyOrbitsRefined -->
**Proposition (Refined many-orbits condition).** This proposition asserts the following. Let \(R\) be a commutative ring that is an integral domain and a discrete valuation ring, and let \(X\) be an \(R\)-module. Let \(V\in\mathbb{N}\) and let \(\pi\in R\) be irreducible. Let
- \(\mathcal L\) assign to each \(\sigma:I_V\to\mathrm{Slot}\) an \(R\)-submodule \(\mathcal L(\sigma)\subseteq X\);
- \(y_v\) be an \(R\)-linear endomorphism of \(X\) for each \(v\in I_V\);
- \(m,c_0,S,d\in\mathbb{N}\);
- \(a_v,b_v,c_v,S_v\in\mathbb{N}\) and \(\kappa_v\in\mathbb{R}\) for each \(v\in I_V\);
- \(\mathcal G\) assign to each finite set \(B\subseteq I_V\) a finite set \(\mathcal G(B)\subseteq X\).

Assume the following:
1. The submodule \(\mathcal L(\sigma_{\mathrm{base}})\), where \(\sigma_{\mathrm{base}}\) is the constant slot function with value \(\mathrm{base}\), is free and finite as an \(R\)-module, and
   \[
   \operatorname{rank}_R \mathcal L(\sigma_{\mathrm{base}})=d.
   \]
2. \(1\le m\).
3. \(y_v y_w=y_w y_v\) for all \(v,w\in I_V\).
4. For all \(\sigma:I_V\to\mathrm{Slot}\) and \(v\in I_V\),
   \[
   \mathcal L(\sigma[v\mapsto\mathrm{base}])
   \subseteq
   \mathcal L(\sigma[v\mapsto\mathrm{ball}]).
   \]
5. For all \(\sigma\) and \(v\),
   \[
   \mathcal L(\sigma[v\mapsto\mathrm{dual}])
   \subseteq
   \mathcal L(\sigma[v\mapsto\mathrm{base}]).
   \]
6. For all \(\sigma\), \(v\), and \(x\in\mathcal L(\sigma[v\mapsto\mathrm{ball}])\),
   \[
   \pi^{a_v}x\in\mathcal L(\sigma[v\mapsto\mathrm{base}]).
   \]
7. For all \(\sigma\), \(v\), and \(x\in\mathcal L(\sigma[v\mapsto\mathrm{base}])\),
   \[
   \pi^{b_v}x\in\mathcal L(\sigma[v\mapsto\mathrm{dual}]).
   \]
8. For all \(\sigma\), \(v\), and \(x\in\mathcal L(\sigma[v\mapsto\mathrm{ball}])\),
   \[
   \pi^{c_v}x\in\mathcal L(\sigma[v\mapsto\mathrm{dual}]).
   \]
9. For all \(\sigma\), \(v\), and \(x\in\mathcal L(\sigma[v\mapsto\mathrm{ball}])\),
   \[
   y_v x\in\mathcal L(\sigma[v\mapsto\mathrm{dual}]).
   \]
10. For every finite set \(B\subseteq I_V\) with \(1\le |B|\):
    - \(\mathcal G(B)\subseteq\mathcal L(\operatorname{vertexLabel}(B))\);
    - \[
      |\mathcal G(B)|\le \left(\prod_{v\in B}\kappa_v\right)d;
      \]
    - for every \(x\in\mathcal L(\operatorname{vertexLabel}(B))\),
      \[
      \pi^{c_0}x
      \in
      \sum_{v\in B}
      y_v\!\left(
      \mathcal L(\operatorname{vertexLabel}(B)[v\mapsto\mathrm{ball}])
      \right)
      +
      \operatorname{span}_R(\mathcal G(B)).
      \]
11. \(\kappa_v\ge 0\) for all \(v\in I_V\).
12. \(a_v+b_v\le c_v\) for all \(v\in I_V\).
13. \(S_v\le S\) for all \(v\in I_V\).
14. \[
    m\sum_{v\in I_V}\kappa_v\le \frac12.
    \]

Then the following three assertions hold.

1. For every \(\beta\in\mathbb{N}\), there exists a finite set \(C\subseteq X\) such that
   \[
   C\subseteq \mathcal L(\sigma_{\mathrm{base}}),
   \]
   \[
   |C|\le d\,m^{\beta+1}\,e_{\beta+1}(\kappa),
   \]
   and for every \(x\in\mathcal L(\sigma_{\mathrm{base}})\),
   \[
   \pi^{\sum_{v\in I_V} m(c_v+c_0)+\beta S}x
   \in
   \operatorname{prodIdealMap}(\pi,y,m,S_\bullet,\mathcal L(\sigma_{\mathrm{base}}))
   +
   \operatorname{span}_R(C).
   \]

2. \[
   \operatorname{AllButLE}\!\left(
   \pi,\,
   \mathcal L(\sigma_{\mathrm{base}}),\,
   \operatorname{prodIdealMap}(\pi,y,m,S_\bullet,\mathcal L(\sigma_{\mathrm{base}})),\,
   0,\,
   \sum_{v\in I_V}S_v
   \right).
   \]

3. There exists \(\ell\in\mathbb{N}\) such that
   \[
   \ell
   =
   \operatorname{length}_R\!\left(
   \mathcal L(\sigma_{\mathrm{base}})
   \Big/
   \left(
   \operatorname{prodIdealMap}(\pi,y,m,S_\bullet,\mathcal L(\sigma_{\mathrm{base}}))
   \cap
   \pi^{\sum_{v\in I_V} m(c_v+c_0)}
   \mathcal L(\sigma_{\mathrm{base}})
   \right)
   \right),
   \]
   where \(\operatorname{length}_R\) denotes the composition length of an \(R\)-module (valued in \(\mathbb N\cup\{\infty\}\), so equality with \(\ell\in\mathbb N\) asserts in particular that the length is finite), and
   \[
   \ell
   \le
   d\left(
   \sum_{v\in I_V} m(c_v+c_0)
   +
   2S\left(m\sum_{v\in I_V}\kappa_v\right)
   \right).
   \]
