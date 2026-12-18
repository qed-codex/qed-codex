---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/ConstGen.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module contains no theorem. Its main constructions are the point and full translations attached to a morphism into a group scheme, a theta local-unit datum, theta data, a constant section family, a commutation predicate for theta data, and a local Weil predicate obtained by restriction to open subschemes. The central idea is to encode the local Weil commutation condition using a local-unit datum on a group scheme, its linear combinations along translations, and a correspondence between section families.

Throughout, fix a base scheme $S$ and a group scheme $A$ over $S$, with multiplication $\mu_A:A\times_S A\to A$. For an $S$-scheme $T$, all tensor products below are fiber products over $S$; thus $T\otimes A=T\times_S A$. We write $q_T:T\times_S A\to T$ and $q_A:T\times_S A\to A$ for the first and second projections.

We first recall the local-unit objects used in the constructions. For a scheme $X$, a local-unit datum $\mathfrak L$ on $X$ consists of a type $I$ of indices, opens $U_i\subseteq X$ for $i\in I$, and units $h_{ij}\in\Gamma(U_i\cap U_j,\mathcal O_X)^\times$ for all $i,j\in I$.

For a morphism of schemes, we write $\operatorname{res}_{V,U}:\Gamma(U,\mathcal O_X)^\times\to\Gamma(V,\mathcal O_X)^\times$ for restriction of units along an inclusion $V\subseteq U$, and $f^*_U:\Gamma(U,\mathcal O_X)^\times\to\Gamma(f^{-1}U,\mathcal O_Y)^\times$ for pullback of units along a morphism $f:Y\to X$.

Let $\mathfrak L$ be a local-unit datum on $X$ with index set $I$. Given a finite set $K$, morphisms $\phi_k:Y\to X$ for $k\in K$, and integers $e_k$, the linear combination $\mathfrak L(\phi,e)$ is the local-unit datum on $Y$ whose index set is the set of functions $j:K\to I$. For such $j$, its open is
$$W_{\phi,j}=\bigcap_{k\in K}\phi_k^{-1}(U_{j(k)}).$$
Its unit on $W_{\phi,j}\cap W_{\phi,j'}$ is
$$\prod_{k\in K}\operatorname{res}_{W_{\phi,j}\cap W_{\phi,j'}}\left(\phi_k^*\big(h_{j(k),j'(k)}\big)\right)^{e_k},$$
where $\phi_k^*$ pulls the unit $h_{j(k),j'(k)}$ on $U_{j(k)}\cap U_{j'(k)}$ back to $\phi_k^{-1}(U_{j(k)}\cap U_{j'(k)})$, and the outer restriction is to $W_{\phi,j}\cap W_{\phi,j'}$. The product is finite and the integer powers are taken in the unit group.

A section family for a local-unit datum $\mathfrak L$ on $X$ is a choice, for every $i\in I$, of a unit $s_i\in\Gamma(U_i,\mathcal O_X)^\times$. It is coherent if for all $i,j\in I$,
$$\operatorname{res}_{U_i\cap U_j,U_i}(s_i)=h_{ij}\,\operatorname{res}_{U_i\cap U_j,U_j}(s_j).$$

For morphisms $\phi_k:Y\to X$, an index map $j:K\to I$ is coherent over $\phi$ if $\phi_k=\phi_{k'}$ implies $j(k)=j(k')$. Given two finite families $(\phi,e)$ and $(\phi',e')$ and section families $t$ of $\mathfrak L(\phi,e)$ and $t'$ of $\mathfrak L(\phi',e')$, we say that $t$ corresponds to $t'$ if for every pair of coherent index maps $j:K\to I$ and $j':K'\to I$ satisfying
$$\phi_k=\phi'_{k'}\quad\Longrightarrow\quad j(k)=j'(k')$$
for all $k\in K$ and $k'\in K'$, the restrictions of $t_j$ and $t'_{j'}$ to $W_{\phi,j}\cap W_{\phi',j'}$ agree.

Given section families $t$ and $t'$ as above, their product $t\bullet t'$ is the section family for the disjoint-union linear combination $(\phi\sqcup\phi',e\sqcup e')$ whose component at an index map on $K\sqcup K'$ is the product of the restrictions of the two corresponding components. Given a morphism $r:Z\to Y$, the pullback $r^*t$ is the section family for the linear combination with maps $\phi_k\circ r$ and the same exponents, whose component at an index map is obtained by pulling back the corresponding component of $t$ along $r$ and restricting to the new open.

Now fix a local-unit datum $\mathcal L$ on $A$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.translPt -->
**Definition 1 (Point translation).** For an $S$-scheme $T$ and a morphism $x:T\to A$, the point translation $\alpha_x:T\times_S A\to A$ is the composite
$$T\times_S A \xrightarrow{\ (\mu_A)\circ(x\circ q_T,\ q_A)\ } A,$$
that is, on points it sends $(t,a)$ to $\mu_A(x(t),a)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.translT -->
**Definition 2 (Full translation).** For $T$ and $x:T\to A$, the full translation $\beta_x:T\times_S A\to T\times_S A$ is the map
$$(t,a)\longmapsto (t,\alpha_x(t,a)).$$

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.thetaLB -->
**Definition 3 (Theta local-unit datum).** For an integer $k$, an $S$-scheme $T$, and a morphism $x:T\to A$, let $\mathcal L_{k,x}$ be the linear combination of $\mathcal L$ on $T\times_S A$ along the two morphisms
$$\phi_0=q_A,\qquad \phi_1=\alpha_x,$$
with exponents
$$e_0=k,\qquad e_1=-k.$$
Thus $\mathcal L_{k,x}$ is a local-unit datum on $T\times_S A$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.ThetaGrp -->
**Definition 4 (Theta datum).** For an integer $k$ and an $S$-scheme $T$, a theta datum of level $k$ over $T$ consists of a morphism $x:T\to A$ together with a coherent section family $\sigma$ of the theta local-unit datum $\mathcal L_{k,x}$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.constGen -->
**Definition 5 (Constant section family).** Let $T$ be an $S$-scheme and let $c\in\Gamma(T,\mathcal O_T)^\times$ be a global unit. Consider the linear combination of $\mathcal L$ along the empty index set. Its index set is the singleton consisting of the empty map, and its unique open is $T\times_S A$. The constant section family $c_{\mathrm{const}}$ is the section family whose single component is the pullback of $c$ along the first projection $q_T:T\times_S A\to T$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.CommIsOf -->
**Definition 6 (Commutation of theta data).** Let $T$ be an $S$-scheme, let $k$ be an integer, let $c\in\Gamma(T,\mathcal O_T)^\times$, and let $\theta$ and $\theta'$ be theta data of level $k$ over $T$. Write $x_\theta:T\to A$ and $x_{\theta'}:T\to A$ for their underlying morphisms, and $\sigma_\theta$, $\sigma_{\theta'}$ for their coherent section families. The predicate $\operatorname{Comm}_{\mathcal L,k}(\theta,\theta';c)$ asserts that the section family
$$\sigma_\theta\bullet \beta_{x_\theta}^*\sigma_{\theta'}$$
corresponds to the section family
$$\bigl(\sigma_{\theta'}\bullet \beta_{x_{\theta'}}^*\sigma_\theta\bigr)\bullet c_{\mathrm{const}}.$$
Here $\beta_{x_\theta}^*$ and $\beta_{x_{\theta'}}^*$ are the pullbacks of section families along the corresponding full translations.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.overRes -->
**Definition 7 (Restriction of an $S$-scheme to an open subscheme).** Let $T$ be an $S$-scheme and let $V\subseteq T$ be an open subscheme. The restricted $S$-scheme $T_V$ has underlying scheme $V$ and structure morphism $V\hookrightarrow T\to S$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.overResι -->
**Definition 8 (Inclusion of the restricted $S$-scheme).** For an open subscheme $V\subseteq T$, the inclusion $\iota_V:T_V\to T$ is the morphism of $S$-schemes induced by the open inclusion $V\hookrightarrow T$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.unitRes -->
**Definition 9 (Restriction of a global unit).** For an open subscheme $V\subseteq T$ and a global unit $c\in\Gamma(T,\mathcal O_T)^\times$, the restriction $c|_V\in\Gamma(T_V,\mathcal O_{T_V})^\times$ is the pullback of $c$ along $\iota_V$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.WeilIs -->
**Definition 10 (Local Weil condition).** Let $k$ be an integer, let $x,y:T\to A$ be morphisms, and let $c\in\Gamma(T,\mathcal O_T)^\times$. The predicate $\operatorname{Weil}_{\mathcal L,k}(x,y;c)$ holds if for every point $p\in T$ there exists an open subscheme $V\subseteq T$ containing $p$ such that:

1. there exist theta data $\theta_x,\theta_y$ of level $k$ over $T_V$ whose underlying morphisms are $x\circ\iota_V$ and $y\circ\iota_V$, respectively;
2. for every pair of theta data $\theta_x,\theta_y$ of level $k$ over $T_V$ with underlying morphisms $x\circ\iota_V$ and $y\circ\iota_V$, the commutation predicate $\operatorname{Comm}_{\mathcal L,k}(\theta_x,\theta_y;c|_V)$ holds.
