---
module: "src/Formalism/SubspaceCounting/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces a small vocabulary for a subspace-counting argument over commutative rings. The central objects are a bounded finite-generation predicate (the all-but-bounded condition), a finite-rank factorisation predicate (the good-rank condition), a three-state vertex labelling, and two endomorphism constructions: monomial endomorphisms and their product-ideal closure. The module then states three global conditions: the walk-sharp condition, the length-layers estimate, and the saturated-member comparison. It contains no proofs; the three global conditions are stated as propositions.

<!-- lean: Formalism.G0.AllButLE -->
**Definition 1 (All-but-bounded condition).** Let $\Lambda$ be a commutative ring, let $\mathcal X$ be a $\Lambda$-module, let $\varrho\in\Lambda$, and let $\mathcal M,\mathcal P$ be $\Lambda$-submodules of $\mathcal X$. For natural numbers $\gamma$ and $\epsilon$, the all-but-bounded condition
\[
\mathrm{AB}(\varrho,\mathcal M,\mathcal P,\gamma,\epsilon)
\]
means: there exists a finite subset $\mathcal C\subseteq \mathcal M$ of $\mathcal X$ with $|\mathcal C|\le \gamma$ such that for every $x\in\mathcal M$,
\[
\varrho^\epsilon x \in \mathcal P + \langle \mathcal C\rangle_\Lambda,
\]
where $\langle \mathcal C\rangle_\Lambda$ is the $\Lambda$-linear span of $\mathcal C$, and the plus sign denotes the sum of submodules.

<!-- lean: Formalism.G0.GoodRank -->
**Definition 2 (Good-rank condition).** Let $\Omega$ be a commutative ring, let $\mathcal A,\mathcal B$ be $\Omega$-modules, let $\omega\in\Omega$, let $f:\mathcal A\to\mathcal B$ be $\Omega$-linear, and let $n,D\in\mathbb N$. The good-rank condition
\[
\mathrm{GR}(\omega,f,n,D)
\]
means: there exist $\Omega$-linear maps $u:\Omega^n\to\mathcal A$ and $\varphi:\mathcal B\to\Omega^n$ such that
\[
\varphi\circ f\circ u=\omega^D\operatorname{id}_{\Omega^n}.
\]
Equivalently, for every $z\in\Omega^n$, one has $\varphi(f(u(z)))=\omega^D z$. Here $\Omega^n$ denotes the product of $n$ copies of $\Omega$, i.e. the module of functions from $\mathsf{Fin}(n)=\{0,\dots,n-1\}$ to $\Omega$.

<!-- lean: Formalism.G0.Slot -->
**Definition 3 (Slot labels).** Define $\mathsf{Slot}$ to be the three-element set
\[
\mathsf{Slot}=\{\mathrm{base},\mathrm{ball},\mathrm{dual}\}.
\]

<!-- lean: Formalism.G0.vertexLabel -->
**Definition 4 (Vertex labelling).** Let $N\in\mathbb N$ and let $\mathcal F$ be a finite subset of $\mathsf{Fin}(N)$. The vertex label
\[
\ell_{\mathcal F}:\mathsf{Fin}(N)\to\mathsf{Slot}
\]
is defined by setting $\ell_{\mathcal F}(w)=\mathrm{dual}$ if $w\in\mathcal F$, and $\ell_{\mathcal F}(w)=\mathrm{base}$ otherwise.

<!-- lean: Formalism.G0.monoOp -->
**Definition 5 (Monomial endomorphism).** Let $\Xi$ be a commutative ring, let $\mathcal Y$ be a $\Xi$-module, let $\xi\in\Xi$, let $W\in\mathbb N$, let $\eta:\mathsf{Fin}(W)\to\operatorname{End}_\Xi(\mathcal Y)$ be a family of $\Xi$-linear endomorphisms, let $\mu\in\mathbb N$, let $\Sigma:\mathsf{Fin}(W)\to\mathbb N$, and let $e:\mathsf{Fin}(W)\to\{0,1\}$. For each $w\in\mathsf{Fin}(W)$, put
\[
T_w=
\begin{cases}
\eta_w^\mu, & e(w)=1,\\
\xi^{\Sigma(w)}\operatorname{id}_{\mathcal Y}, & e(w)=0.
\end{cases}
\]
The monomial endomorphism $\operatorname{Mon}(\xi,\eta,\mu,\Sigma,e)$ is the product
\[
T_0T_1\cdots T_{W-1}
\]
in the endomorphism monoid, whose multiplication is composition. Explicitly, it is the composite $T_0\circ T_1\circ\cdots\circ T_{W-1}$: the factor for $W-1$ is applied first, then the factor for $W-2$, and so on, with the factor for $0$ applied last. For $W=0$ the product is the identity endomorphism.

<!-- lean: Formalism.G0.prodIdealMap -->
**Definition 6 (Product-ideal image).** With the same data $\Xi,\mathcal Y,\xi,\eta,W,\mu,\Sigma$ as in Definition 5, let $\mathcal N\le\mathcal Y$ be a $\Xi$-submodule. The product-ideal image
\[
\operatorname{ProdIdeal}(\xi,\eta,\mu,\Sigma,\mathcal N)
\]
is the sum (join) of the images of $\mathcal N$ under all monomial endomorphisms:
\[
\operatorname{ProdIdeal}(\xi,\eta,\mu,\Sigma,\mathcal N)
=
\bigvee_{e:\mathsf{Fin}(W)\to\{0,1\}}
\operatorname{Mon}(\xi,\eta,\mu,\Sigma,e)(\mathcal N).
\]
Here the join is the sum of submodules, and each displayed term is the image of $\mathcal N$ under the indicated endomorphism.

<!-- lean: Formalism.G0.WalkSharp -->
**Proposition 7 (Walk-sharp condition).** Let $\Gamma$ be a commutative ring, let $\mathcal Z$ be a $\Gamma$-module, let $V\in\mathbb N$, and let $\varpi\in\Gamma$. Let $L$ assign to every function $\sigma:\mathsf{Fin}(V)\to\mathsf{Slot}$ a $\Gamma$-submodule $L_\sigma\le\mathcal Z$. Let $\chi:\mathsf{Fin}(V)\to\operatorname{End}_\Gamma(\mathcal Z)$ be a family of $\Gamma$-linear endomorphisms. Let $m,\beta,c_0,S\in\mathbb N$. Let $a,b,c,\varsigma:\mathsf{Fin}(V)\to\mathbb N$. Let $g$ assign a natural number to each finite subset of $\mathsf{Fin}(V)$, and let $G$ assign to each finite subset $B\subseteq\mathsf{Fin}(V)$ a finite subset $G(B)\subseteq\mathcal Z$. For a function $\sigma:\mathsf{Fin}(V)\to\mathsf{Slot}$, a vertex $v\in\mathsf{Fin}(V)$, and a slot $s\in\mathsf{Slot}$, write $\sigma[v\gets s]$ for the function equal to $\sigma$ except at $v$, where it takes the value $s$. Write $L_{\mathrm{base}}$ for $L$ evaluated at the constant function with value $\mathrm{base}$. All inequalities between submodules mean inclusion. The walk-sharp condition is the following universally quantified implication. Assume:

1. $1\le m$.
2. $\chi_v\chi_w=\chi_w\chi_v$ for all $v,w\in\mathsf{Fin}(V)$.
3. $L_{\sigma[v\gets\mathrm{base}]}\le L_{\sigma[v\gets\mathrm{ball}]}$ for all $\sigma$ and $v$.
4. $L_{\sigma[v\gets\mathrm{dual}]}\le L_{\sigma[v\gets\mathrm{base}]}$ for all $\sigma$ and $v$.
5. For all $\sigma$, $v$, and $x\in L_{\sigma[v\gets\mathrm{ball}]}$, one has $\varpi^{a_v}x\in L_{\sigma[v\gets\mathrm{base}]}$.
6. For all $\sigma$, $v$, and $x\in L_{\sigma[v\gets\mathrm{base}]}$, one has $\varpi^{b_v}x\in L_{\sigma[v\gets\mathrm{dual}]}$.
7. For all $\sigma$, $v$, and $x\in L_{\sigma[v\gets\mathrm{ball}]}$, one has $\varpi^{c_v}x\in L_{\sigma[v\gets\mathrm{dual}]}$.
8. For all $\sigma$, $v$, and $x\in L_{\sigma[v\gets\mathrm{ball}]}$, one has $\chi_v(x)\in L_{\sigma[v\gets\mathrm{dual}]}$.
9. For every $B\subseteq\mathsf{Fin}(V)$ with $|B|=\beta+1$, one has $G(B)\subseteq L_{\ell(B)}$, $|G(B)|\le g(B)$, and for every $x\in L_{\ell(B)}$,
\[
\varpi^{c_0}x\in
\Big(\bigvee_{v\in B}\chi_v\big(L_{\ell(B)[v\gets\mathrm{ball}]}\big)\Big)
+\langle G(B)\rangle_\Gamma.
\]
Here $\ell(B)$ is the vertex label from Definition 4, and the join is the sum of the displayed submodules.
10. $\varsigma_v\le S$ for all $v\in\mathsf{Fin}(V)$.

Then both
\[
\mathrm{AB}\Big(
\varpi,\,
L_{\mathrm{base}},\,
\operatorname{ProdIdeal}(\varpi,\chi,m,\varsigma,L_{\mathrm{base}}),\,
\sum_{B\in\binom{\mathsf{Fin}(V)}{\beta+1}} m^{\beta+1}g(B),\,
\sum_{v\in\mathsf{Fin}(V)}\big(a_v+b_v+(m-1)c_v+mc_0\big)+\beta S
\Big)
\]
and
\[
\mathrm{AB}\Big(
\varpi,\,
L_{\mathrm{base}},\,
\operatorname{ProdIdeal}(\varpi,\chi,m,\varsigma,L_{\mathrm{base}}),\,
0,\,
\sum_{v\in\mathsf{Fin}(V)}\varsigma_v
\Big)
\]
hold. Here $\binom{\mathsf{Fin}(V)}{\beta+1}$ denotes the collection of subsets of $\mathsf{Fin}(V)$ with cardinality $\beta+1$.

<!-- lean: Formalism.G0.LengthLayers -->
**Proposition 8 (Length-layers estimate).** Let $\Delta$ be a commutative integral domain that is a discrete valuation ring. Let $\mathcal E$ be a free and finite $\Delta$-module. Let $\delta\in\Delta$ be irreducible. Let $\mathcal Q\le\mathcal E$ be a $\Delta$-submodule. Let $\tau,\zeta,\zeta_{\mathrm{stop}},\kappa\in\mathbb N$ and let $\phi:\mathbb N\to\mathbb N$. The length-layers condition is the following universally quantified implication. Assume:

1. For every $\nu\le\kappa$,
\[
\mathrm{AB}\big(\delta,\top,\mathcal Q,\phi(\nu),\tau+\nu\zeta\big),
\]
where $\top$ is the top submodule $\mathcal E$.
2. The condition
\[
\mathrm{AB}\big(\delta,\top,\mathcal Q,0,\tau+\zeta_{\mathrm{stop}}\big)
\]
holds; equivalently, $\delta^{\tau+\zeta_{\mathrm{stop}}}\mathcal E\subseteq\mathcal Q$.

Then
\[
\operatorname{length}_\Delta\big(\mathcal E/(\mathcal Q\cap\delta^\tau\mathcal E)\big)
\le
\operatorname{rank}_\Delta(\mathcal E)\tau
+\zeta\sum_{\nu=0}^{\kappa-1}\phi(\nu)
+\zeta_{\mathrm{stop}}\phi(\kappa)
\]
in extended natural numbers. Here $\delta^\tau\mathcal E$ is the submodule generated by $\delta^\tau\mathcal E$, i.e. the principal ideal $(\delta^\tau)$ acting on $\mathcal E$, and $\operatorname{length}_\Delta$ and $\operatorname{rank}_\Delta$ denote module length and rank.

<!-- lean: Formalism.G0.SaturatedMember -->
**Proposition 9 (Saturated-member comparison).** Let $\Theta$ be a commutative integral domain, let $\mathcal U$ be a $\Theta$-module, and let $\theta\in\Theta$ with $\theta\ne0$. Let $\mathcal M'$ and $\mathcal T$ be $\Theta$-submodules of $\mathcal U$, and let $t\in\mathbb N$. The saturated-member condition is the following universally quantified implication. Assume that $\mathcal M'$ is saturated by nonzero scalars: for every $s\in\Theta$ and $y\in\mathcal U$, if $s\ne0$ and $sy\in\mathcal M'$, then $y\in\mathcal M'$. Then
\[
(\mathcal T\cap\theta^t\mathcal U)\cap\mathcal M'
\le
\theta^t\mathcal M',
\]
and
\[
\operatorname{length}_\Theta\left(
\mathcal M'\big/\big((\mathcal T\cap\theta^t\mathcal U)\cap\mathcal M'\big)
\right)
\le
\operatorname{length}_\Theta\left(
\mathcal U\big/(\mathcal T\cap\theta^t\mathcal U)
\right)
\]
in extended natural numbers. Here $\theta^t\mathcal U$ is the submodule generated by $\theta^t\mathcal U$, i.e. the principal ideal $(\theta^t)$ acting on $\mathcal U$, and $\theta^t\mathcal M'$ is the submodule generated by $\theta^t\mathcal M'$.
