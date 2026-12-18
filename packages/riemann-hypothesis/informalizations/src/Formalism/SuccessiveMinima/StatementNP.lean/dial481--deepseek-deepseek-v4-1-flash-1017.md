---
module: "src/Formalism/SuccessiveMinima/StatementNP.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This note introduces four elementary quantities attached to a power series over a normed field—convergence on a radius, a supremum norm of the scaled coefficients, a weighted degree, and the evaluation map of the series—and then states four named propositions relating them: the Newton slope inequality, Strassmann’s zero bound, the Weierstrass preparation statement, and the zero formula. The file is statement-only: the four propositions are defined as named assertions and are not proved. A nontrivially normed field means a normed field whose norm is nontrivial; an ultrametric field means one whose norm satisfies the strong triangle inequality.

<!-- lean: Formalism.FN.ConvOn -->
**Definition 1 (Convergence on a radius).** Let $F$ be a normed field, let $(c_k)_{k\ge0}$ be a sequence in $F$, and let $\rho\in\mathbb R$. We say that $(c_k)$ converges on radius $\rho$ if the real sequence $\lVert c_k\rVert \rho^k$ tends to $0$ as $k\to\infty$.

<!-- lean: Formalism.FN.gNorm -->
**Definition 2 (Supremum norm of a coefficient sequence).** For a normed field, a sequence $(d_k)$ in it, and a real number $s$, define
$$ G(d,s)=\sup_{k\in\mathbb N} \lVert d_k\rVert s^k, $$
the supremum in $\mathbb R$ of the set of real numbers $\lVert d_k\rVert s^k$ for $k\in\mathbb N$.

<!-- lean: Formalism.FN.wdeg -->
**Definition 3 (Weighted degree).** For a normed field, a sequence $(e_k)$ in it, and a real number $t$, define
$$ W(e,t)=\sup\{k\in\mathbb N : \lVert e_k\rVert t^k = G(e,t)\}, $$
where the supremum is taken in $\mathbb N$. This is the natural-number supremum of the set of indices at which the value $G(e,t)$ is attained.

<!-- lean: Formalism.FN.evalS -->
**Definition 4 (Evaluation of a power series).** For a normed field, a sequence $(f_k)$ in it, and an element $x$ of the field, define
$$ E(f,x)=\sum_{k=0}^{\infty} f_k x^k, $$
the infinite sum in the field, taken in the norm topology.

<!-- lean: Formalism.FN.NewtonSlope -->
**Proposition 5 (Newton slope inequality).** Let $K$ be a nontrivially normed field whose norm is ultrametric. Let $(u_k)$ be a sequence in $K$, and let $\alpha,\beta\in\mathbb R$ satisfy $0<\alpha<\beta$. If $(u_k)$ converges on radius $\beta$ and $(u_k)$ is not identically zero, then
$$ G(u,\alpha)\left(\frac{\beta}{\alpha}\right)^{W(u,\alpha)} \le G(u,\beta). $$

<!-- lean: Formalism.FN.Strassmann -->
**Proposition 6 (Strassmann’s zero bound).** Let $K'$ be a complete nontrivially normed field whose norm is ultrametric. Let $(v_k)$ be a sequence in $K'$, and let $\gamma>0$ be a real radius. Suppose $(v_k)$ converges on radius $\gamma$ and is not identically zero. Then every finite set $S\subset K'$ whose elements $x$ satisfy $\lVert x\rVert\le\gamma$ and $E(v,x)=0$ has cardinality
$$ |S|\le W(v,\gamma). $$

<!-- lean: Formalism.FN.WeierstrassPrep -->
**Proposition 7 (Weierstrass preparation statement).** Let $K''$ be a complete nontrivially normed field whose norm is ultrametric. Let $(w_k)$ be a sequence in $K''$, and let $\delta>0$ be a real radius. Suppose $(w_k)$ converges on radius $\delta$ and is not identically zero. Then there exist a monic polynomial $P\in K''[X]$ with $\deg P=W(w,\delta)$, coefficients satisfying
$$ \lVert [X^j]P\rVert \delta^j \le \delta^{W(w,\delta)} \quad \text{for all } j\in\mathbb N, $$
where $[X^j]P$ denotes the coefficient of $X^j$ in $P$, and a sequence $(b_k)$ in $K''$ such that $(b_k)$ converges on radius $\delta$ and, for every $x\in K''$ with $\lVert x\rVert\le\delta$,
$$ E(w,x)=P(x)E(b,x), \qquad \lVert E(b,x)\rVert=\frac{G(w,\delta)}{\delta^{W(w,\delta)}}. $$

<!-- lean: Formalism.FN.ZeroFormula -->
**Proposition 8 (Zero formula).** Let $K'''$ be a complete nontrivially normed field whose norm is ultrametric. Let $L$ be simultaneously a normed field with an ultrametric norm and a normed algebra over $K'''$, and assume $L$ is algebraically closed. Let $(z_k)$ be a sequence in $K'''$, and let $\eta>0$ be a real radius. Suppose $(z_k)$ converges on radius $\eta$ and is not identically zero. Then there exists a multiset $Z$ of elements of $L$ such that $\operatorname{card}(Z)=W(z,\eta)$, every $\zeta\in Z$ satisfies $\lVert\zeta\rVert_L\le\eta$, and for every $x\in K'''$ with $\lVert x\rVert_{K'''}\le\eta$,
$$ \lVert E(z,x)\rVert_{K'''} = \frac{G(z,\eta)}{\eta^{W(z,\eta)}} \prod_{\zeta\in Z} \lVert \iota(x)-\zeta\rVert_L, $$
where $\iota:K'''\to L$ is the canonical map of the normed algebra structure. The product is over the multiset $Z$, so repeated elements contribute repeated factors.
