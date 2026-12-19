---
module: "src/Formalism/PadicSubsetSums/CentralIdempotents/GaloisConjCentralIdempotent.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We develop the polynomial-label formalism for finite-dimensional complex representations of finite general linear groups over a finite field, and prove the Galois-conjugation theorem for central idempotents of finite-group representations: for every finite group $\Gamma$, every field automorphism $\alpha$ of $\mathbb C$, every finite-dimensional complex representation $\tau$ of $\Gamma$, and every $\gamma\in\Gamma$, the coefficient of the central idempotent of $\tau$ at $\gamma$ is sent by $\alpha$ to the corresponding coefficient of the base-changed representation. The proof reduces directly to the trace formula for base change and the coefficient formula for the central idempotent. Alongside this theorem, we record the definitions and structural properties of cuspidal labels, Mackey formulas, Jacquet restrictions, and type weights.

Throughout, $K$ is a finite field and $q=|K|$. For a finite index set $\iota$, $\operatorname{GL}_\iota(K)$ denotes the group of invertible $\iota\times\iota$ matrices over $K$; when $\iota=\{0,\dots,n-1\}$ we write $\operatorname{GL}_n(K)$. By a representation we mean a finite-dimensional complex representation unless stated otherwise; $\operatorname{FDRep}_{\mathbb C}(\Gamma)$ is the category of such representations of a group $\Gamma$. A representation is simple when it is irreducible. For a representation $\tau$, we write $V_\tau$ for its underlying vector space, $\rho_\tau:\Gamma\to\operatorname{GL}(V_\tau)$ for its action, and $\operatorname{tr}\tau(g)=\operatorname{tr}(\rho_\tau(g))$ for its trace at $g$. For representations $\rho$ and $\rho'$ of $\Gamma$, $\operatorname{Int}(\rho,\rho')$ is the complex vector space of $\Gamma$-equivariant linear maps $V_\rho\to V_{\rho'}$, namely maps $\varphi$ satisfying $\varphi\circ\rho(g)=\rho'(g)\circ\varphi$ for all $g\in\Gamma$. A representation $\tau$ occurs in $\rho$ if $\operatorname{Int}(\tau,\rho)$ contains a nonzero map. Any representation $\rho:\Gamma\to\operatorname{GL}(V)$ extends linearly to an algebra homomorphism $\mathbb C[\Gamma]\to\operatorname{End}_{\mathbb C}(V)$ by $\rho\bigl(\sum_{\gamma\in\Gamma} c_\gamma[\gamma]\bigr)=\sum_{\gamma\in\Gamma} c_\gamma\rho(\gamma)$. For a finite group $\Gamma$ and a finite-dimensional representation $\tau$, the central idempotent is
$$Z(\tau)=\sum_{\gamma\in\Gamma}\frac{\dim\tau}{|\Gamma|}\operatorname{tr}\bigl(\tau(\gamma^{-1})\bigr)[\gamma]\in\mathbb C[\Gamma].$$

For any map $b:\iota\to\{1,\dots,s\}$ (not necessarily surjective), let $P(b)\le\operatorname{GL}_\iota(K)$ be the parabolic subgroup of matrices $g$ such that $g_{ij}=0$ and $(g^{-1})_{ij}=0$ whenever $b(j)<b(i)$, and let $U(b)\le P(b)$ be its unipotent radical, consisting of elements $g\in P(b)$ with $g_{ij}=\delta_{ij}$ whenever $b(i)=b(j)$. For $p\in P(b)$ and $c\in\{1,\dots,s\}$, let $p_c\in\operatorname{GL}_{b^{-1}(c)}(K)$ denote the diagonal block of $p$ indexed by the fiber $b^{-1}(c)$. Given a family $\lambda=(\lambda_c)_{c=1}^s$ of representations of the Levi blocks $\operatorname{GL}_{b^{-1}(c)}(K)$, let $\pi_b(p)=\bigotimes_{c=1}^s \lambda_c(p_c)$ act on $\bigotimes_{c=1}^s V_{\lambda_c}$, let $H(b,\lambda)$ be the complex vector space of functions $f:\operatorname{GL}_\iota(K)\to\bigotimes_{c=1}^s V_{\lambda_c}$ satisfying the parabolic equivariance relation
$$f(pg)=\pi_b(p)\,f(g)\qquad\text{for all }p\in P(b)\text{ and }g\in\operatorname{GL}_\iota(K),$$
and let $\mathcal I(b,\lambda)$ be the parabolic induction representation on $H(b,\lambda)$ acting by right translation $(g\cdot f)(x)=f(xg)$. A representation $\tau$ of $\operatorname{GL}_\iota(K)$ is cuspidal if for every $s\ge2$, every surjective $b:\iota\to\{1,\dots,s\}$, and every vector $v\in V_\tau$ fixed by all of $U(b)$, one has $v=0$. For $n\ge1$, $U_n(K)$ denotes the upper unitriangular subgroup of $\operatorname{GL}_n(K)$; for an additive character $\psi:K\to\mathbb C$, $\psi_U(u)=\psi\bigl(\sum_{i=0}^{n-2} u_{i,i+1}\bigr)$ is the additive character of the superdiagonal entries.

A label convention $C$ consists of a multiplicative character $\chi_C$ from the algebraic closure of $K$ to $\mathbb C$, injective on nonzero elements, together with compatible generators $g_d$ of the extension of degree $d$: $g_d$ has order $q^d-1$, and for $d,e\ge1$ one has
$$g_{de}^{(q^{de}-1)/(q^d-1)}=g_d.$$
For a polynomial $f\in K[X]$, $\operatorname{roots}_K(f)$ denotes its multiset of roots in an algebraic closure of $K$. For a simple cuspidal representation $\tau$ of $\operatorname{GL}_m(K)$ and a monic irreducible polynomial $P\neq X$ of degree $m$, we say that $P$ is a *cuspidal label of $\tau$ under $C$* if for every root $x$ of $P$, every $\gamma\in\operatorname{GL}_m(K)$ with irreducible characteristic polynomial, and every root $z$ of the characteristic polynomial of $\gamma$ written as $z=g_m^r$, one has
$$\operatorname{tr}\tau(\gamma)=(-1)^{m-1}\sum_{a=0}^{m-1}\chi_C(x)^{r q^a}.$$
We say that $C$ satisfies *cuspidal parametrization* if for every $d\ge1$, simple cuspidal representations of $\operatorname{GL}_d(K)$ are parametrized up to isomorphism by monic irreducible polynomials $P\neq X$ of degree $d$ via this cuspidal label relation, and every such representation has dimension $\prod_{i=1}^{d-1}(q^i-1)$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.glEquiv -->
**Definition (Reindexing general linear groups).** Let $e:\iota\to\kappa$ be a bijection of finite index sets. Reindexing matrices along $e$ gives a group isomorphism $\operatorname{GL}_\iota(K)\to\operatorname{GL}_\kappa(K)$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.transp -->
**Definition (Transport of a representation along a bijection).** Given a bijection $e:\iota\to\kappa$ and a representation $\tau$ of $\operatorname{GL}_\iota(K)$, let $\operatorname{transp}_e(\tau)$ be the representation of $\operatorname{GL}_\kappa(K)$ obtained by pulling back along the inverse reindexing isomorphism: an element $g\in\operatorname{GL}_\kappa(K)$ acts as $\tau(e^{-1}(g))$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.SupportExists -->
**Definition (Support existence property).** The support existence property asserts that every simple representation $\tau$ of $\operatorname{GL}_n(K)$ has a cuspidal support: there exist $s\ge0$, a surjective block map $b:\{1,\dots,n\}\to\{1,\dots,s\}$, and simple cuspidal representations $\lambda_c$ of the Levi blocks $\operatorname{GL}_{b^{-1}(c)}(K)$ such that $\tau$ occurs in the parabolic induction $\mathcal I(b,\lambda)$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.LabelMap -->
**Structure (Label map for a label convention).** Let $C$ be a label convention. A label map $O$ for $C$ assigns to every $d\ge0$ and every representation $\tau$ of $\operatorname{GL}_d(K)$ a polynomial $\ell_O(d,\tau)\in K[X]$, subject to the following conditions.
1. Isomorphic representations have the same label.
2. If $d\ge1$ and $\tau$ is simple cuspidal, then $\ell_O(d,\tau)$ is monic, irreducible, not equal to $X$, and has degree $d$.
3. If $d\ge1$ and two simple cuspidal representations of $\operatorname{GL}_d(K)$ have the same label, then they are isomorphic.
4. For $d=1$, if $\tau$ is simple, $x\in K^\times$, and for every $\gamma\in\operatorname{GL}_1(K)$ and every $m\ge0$ with $g_1^m=\det\gamma$ one has $\operatorname{tr}\tau(\gamma)=\chi_C(x)^m$, then $\ell_O(1,\tau)=X-x$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.LabelMapEquivariant -->
**Definition (Equivariance of a label map).** Let $N_d=\prod_{e=1}^{d}(q^e-1)$. A label map $O$ is equivariant if the following two conditions hold for every $d\ge 1$.
1. Let $\alpha$ be an automorphism of $\mathbb C$ and let $a\ge0$ be such that $\alpha(\zeta)=\zeta^a$ for every root of unity $\zeta$ whose order divides $N_d$. If $\tau$ and $\tau'$ are simple cuspidal representations of $\operatorname{GL}_d(K)$ and $\operatorname{tr}\tau'(\gamma)=\alpha(\operatorname{tr}\tau(\gamma))$ for all $\gamma$, then
$$\operatorname{roots}_K(\ell_O(d,\tau'))=\operatorname{map}\bigl(z\mapsto z^a,\;\operatorname{roots}_K(\ell_O(d,\tau))\bigr)$$
as multisets (preserving multiplicities).
2. If $\tau$ and $\tau'$ are simple cuspidal representations of $\operatorname{GL}_d(K)$ and $\operatorname{tr}\tau'(\gamma)=\operatorname{tr}\tau(\gamma^{-1})$ for all $\gamma$, then
$$\operatorname{roots}_K(\ell_O(d,\tau'))=\operatorname{map}\bigl(z\mapsto z^{-1},\;\operatorname{roots}_K(\ell_O(d,\tau))\bigr)$$
as multisets (preserving multiplicities).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.LabelMapExists -->
**Definition (Existence of label maps).** The property asserts that for every label convention $C$ there exists a label map $O$ for $C$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.labO -->
**Definition (Label of a representation on an arbitrary finite index set).** Let $O$ be a label map and let $\pi$ be a representation of $\operatorname{GL}_\kappa(K)$. Choose a bijection $\kappa\simeq\{0,\dots,|\kappa|-1\}$ with an initial segment, transport $\pi$ to $\operatorname{GL}_{|\kappa|}(K)$, and apply the label map. The resulting polynomial is denoted $L_O(\pi)$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.HasLabelO -->
**Definition (Having label $f$).** A representation $\tau$ of $\operatorname{GL}_\iota(K)$ has label $f\in K[X]$ with respect to $O$ if there exist $s\ge0$, a surjective block map $b:\iota\to\{1,\dots,s\}$, and simple cuspidal representations $\lambda_c$ of the Levi blocks such that $\tau$ occurs in $\mathcal I(b,\lambda)$ and
$$f=\prod_{c=1}^{s}L_O(\lambda_c).$$

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.CuspParamO -->
**Definition (Cuspidal parametrization by labels).** A label map $O$ satisfies *cuspidal parametrization* if for every $d\ge1$:
1. every monic irreducible polynomial $P\neq X$ of degree $d$ is $\ell_O(d,\tau)$ for some simple cuspidal representation $\tau$ of $\operatorname{GL}_d(K)$;
2. every simple cuspidal representation $\tau$ of $\operatorname{GL}_d(K)$ has dimension
$$\dim\tau=\prod_{i=1}^{d-1}(q^i-1).$$

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.HCLabelO -->
**Definition (Every simple representation has a unique label).** The property asserts that for every $n\ge1$ and every simple representation $\tau$ of $\operatorname{GL}_n(K)$, there exists $f\in K[X]$ such that $\tau$ has label $f$ with respect to $O$, and any two such polynomials are equal.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.LabelSurjO -->
**Definition (Surjectivity of labels).** The property asserts that for every $n\ge1$ and every monic polynomial $f\in K[X]$ of degree $n$ with nonzero constant coefficient, there exists a simple representation $\tau$ of $\operatorname{GL}_n(K)$ having label $f$ with respect to $O$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.SqfreeO -->
**Definition (Squarefree label property).** The property asserts two things.
1. Let $b:\{1,\dots,n\}\to\{1,\dots,s\}$ be surjective and let $\lambda_c$ be simple cuspidal representations of the Levi blocks whose labels $L_O(\lambda_c)$ are pairwise distinct. Then the parabolic induction $\mathcal I(b,\lambda)$ is irreducible and
$$(\dim H(b,\lambda))\prod_{c=1}^{s}(q^{|b^{-1}(c)|}-1)=\prod_{i=1}^{n}(q^i-1).$$
2. If $f\in K[X]$ is squarefree and two simple representations have label $f$ with respect to $O$, then they are isomorphic.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.MackeyPermO -->
**Definition (Mackey permutation formula).** The property asserts that for every surjective $b:\{1,\dots,n\}\to\{1,\dots,s\}$ and simple cuspidal $\lambda_c$, the dimension of $\operatorname{Int}(\mathcal I(b,\lambda),\mathcal I(b,\lambda))$ equals the number of permutations $\pi$ of $\{1,\dots,s\}$ such that $L_O(\lambda_{\pi(c)})=L_O(\lambda_c)$ for every $c$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.DisjointMultO -->
**Definition (Disjointness of labels and multiplicities).** The property asserts that for $b:\{0,\dots,n-1\}\to\{0,1\}$ surjective, simple representations $\tau_c$ and $\sigma_c$ ($c\in\{0,1\}$) of the two Levi blocks with labels $f_c$ and $f'_c$, if $f_0$ is coprime to $f'_1$ and $f_1$ is coprime to $f'_0$ in $K[X]$, then
$$\dim\operatorname{Int}(\mathcal I(b,\tau),\mathcal I(b,\sigma))
=\dim\operatorname{Int}(\tau_0,\sigma_0)\cdot\dim\operatorname{Int}(\tau_1,\sigma_1).$$

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.LabelMulO -->
**Definition (Multiplicativity of labels).** The property asserts that if $b:\{1,\dots,n\}\to\{1,\dots,s\}$ is surjective, $\tau_c$ are simple with labels $f_c$, and $\sigma$ is a simple representation occurring in $\mathcal I(b,\tau)$, then $\sigma$ has label $\prod_{c=1}^{s}f_c$ with respect to $O$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.GaloisLabelO -->
**Definition (Galois equivariance of labels).** Assume $O$ is equivariant. Let $N_n=\prod_{d=1}^{n}(q^d-1)$, let $\alpha$ be an automorphism of $\mathbb C$, and let $a\ge0$ act as the $a$-th power on all roots of unity whose order divides $N_n$. If $\tau$ is simple with label $f$ with respect to $O$, and if $f'$ is monic with
$$\operatorname{roots}_K(f')=\operatorname{map}\bigl(z\mapsto z^a,\;\operatorname{roots}_K(f)\bigr)$$
as multisets (preserving multiplicities), then there exists a simple representation $\tau'$ of $\operatorname{GL}_n(K)$ such that:
1. $\tau'$ has label $f'$ with respect to $O$;
2. $\operatorname{tr}\tau'(\gamma)=\alpha(\operatorname{tr}\tau(\gamma))$ for every $\gamma$;
3. $\alpha([Z(\tau)]_\gamma)=[Z(\tau')]_\gamma$ for every $\gamma$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.DualLabelO -->
**Definition (Dual label property).** Assume $O$ is equivariant. If $\tau$ is simple with label $f$ with respect to $O$, and $f'$ is monic with
$$\operatorname{roots}_K(f')=\operatorname{map}\bigl(z\mapsto z^{-1},\;\operatorname{roots}_K(f)\bigr)$$
as multisets (preserving multiplicities), then there exists a simple representation $\tau'$ of $\operatorname{GL}_n(K)$ such that $\tau'$ has label $f'$ with respect to $O$ and $\operatorname{tr}\tau'(\gamma)=\operatorname{tr}\tau(\gamma^{-1})$ for every $\gamma$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.blockDiagHom -->
**Definition (Block-diagonal matrix homomorphism).** For finite index sets $\mathcal X$ and $\mathcal Y$, the map
$$\operatorname{Mat}_{\mathcal X}(K)\times\operatorname{Mat}_{\mathcal Y}(K)\to\operatorname{Mat}_{\mathcal X\sqcup\mathcal Y}(K),\qquad (A,B)\mapsto\begin{pmatrix}A&0\\0&B\end{pmatrix}$$
is a monoid homomorphism.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.leviEmb -->
**Definition (Levi embedding).** Let $P\subseteq\iota$ be a subset and $P^c=\iota\setminus P$ its complement. The block-diagonal Levi embedding $\iota_P:\operatorname{GL}_P(K)\times\operatorname{GL}_{P^c}(K)\to\operatorname{GL}_\iota(K)$ embeds $\operatorname{GL}_P(K)\times\operatorname{GL}_{P^c}(K)$ into $\operatorname{GL}_\iota(K)$ by block-diagonal matrices with respect to the decomposition $\iota\simeq P\sqcup P^c$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.twoBlock -->
**Definition (Two-block map).** For $n,a\ge0$, define $b_{n,a}:\{0,\dots,n-1\}\to\{0,1\}$ by $b_{n,a}(i)=0$ if $i<a$ and $b_{n,a}(i)=1$ otherwise.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.Arr -->
**Structure (Arrangement of blocks).** Let $b:\{0,\dots,n-1\}\to\{1,\dots,s\}$, let $\iota_0$ be a finite index set, and let $B\subseteq\{1,\dots,s\}$ be a subset. An arrangement $A=(t,\tilde b,\sigma,(e_c)_{c=1}^t)$ consists of a natural number $t$, a surjective map $\tilde b:\iota_0\to\{1,\dots,t\}$, a bijection $\sigma:\{1,\dots,t\}\to B$, and for each $c\in\{1,\dots,t\}$ a bijection $e_c:\{i\in\iota_0:\tilde b(i)=c\}\to\{i\in\{0,\dots,n-1\}:b(i)=\sigma(c)\}$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.arrRep -->
**Definition (Parabolic induction of an arrangement).** Given an arrangement $A=(t,\tilde b,\sigma,(e_c)_{c=1}^t)$ for $b,\iota_0,B$ and a family $\lambda=(\lambda_c)_{c=1}^s$ of representations of the Levi blocks of $b$, define the parabolic induction
$$\mathcal I_A(\lambda)=\mathcal I\bigl(\tilde b,\; c\mapsto \operatorname{transp}_{e_c^{-1}}(\lambda_{\sigma(c)})\bigr).$$

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.jacHom -->
**Definition (Jacquet Hom space).** Let $b:\{0,\dots,n-1\}\to\{1,\dots,s\}$, let $\lambda_c$ be representations of the Levi blocks, let $a\ge 0$, and set $I_1=\{i\in\{0,\dots,n-1\}:i<a\}$ and $I_2=\{i\in\{0,\dots,n-1\}:i\ge a\}$. Let $\pi_1$ and $\pi_2$ be representations of $\operatorname{GL}_{I_1}(K)$ and $\operatorname{GL}_{I_2}(K)$, respectively. The Jacquet Hom space $\operatorname{Jac}(b,\lambda,a,\pi_1,\pi_2)$ is the complex subspace of
$$\operatorname{Hom}_{\mathbb C}\bigl(V_{\pi_1}\otimes V_{\pi_2},\,H(b,\lambda)\bigr)$$
consisting of linear maps $\varphi$ such that:
1. for all $m_1\in\operatorname{GL}_{I_1}(K)$ and $m_2\in\operatorname{GL}_{I_2}(K)$,
$$\varphi\circ(\pi_1(m_1)\otimes\pi_2(m_2))
=\mathcal I(b,\lambda)\bigl(\iota_{I_1}(m_1,m_2)\bigr)\circ\varphi;$$
2. for every $x\in V_{\pi_1}\otimes V_{\pi_2}$ and every $u\in U(b_{n,a})$,
$$\mathcal I(b,\lambda)(u)\varphi(x)=\varphi(x).$$

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.JacquetPSH -->
**Definition (Jacquet dimension formula property).** The property asserts that for every $n,s$, surjective $b:\{0,\dots,n-1\}\to\{1,\dots,s\}$, simple cuspidal $\lambda_c$, and $a$ with $0<a<n$, setting $I_1=\{i\in\{0,\dots,n-1\}:i<a\}$ and $I_2=\{i\in\{0,\dots,n-1\}:i\ge a\}$, there exist arrangements $A_1(B)$ on $I_1$ for each $B\subseteq\{1,\dots,s\}$ with $\sum_{c\in B}|b^{-1}(c)|=a$ and arrangements $A_2(B)$ on $I_2$ for the complement $B^c$, such that for all simple representations $\pi_1$ of $\operatorname{GL}_{I_1}(K)$ and $\pi_2$ of $\operatorname{GL}_{I_2}(K)$,
$$\dim\operatorname{Jac}(b,\lambda,a,\pi_1,\pi_2)
=\sum_B \dim\operatorname{Int}\bigl(\pi_1,\mathcal I_{A_1(B)}(\lambda)\bigr)\,
\dim\operatorname{Int}\bigl(\pi_2,\mathcal I_{A_2(B)}(\lambda)\bigr).$$

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.epsU -->
**Definition (Unitriangular averaging element).** Let $\psi:K\to\mathbb C$ be an additive character. Define
$$e_{n,\psi}=\sum_{u\in U_n(K)}\frac{1}{|U_n(K)|}\,\psi_U(u)^{-1}\,[u]\in\mathbb C[\operatorname{GL}_n(K)].$$
This is the normalized average over the upper unitriangular subgroup with the inverse additive character of the superdiagonal sum.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.wtU -->
**Definition (Weight of a representation).** For an additive character $\psi:K\to\mathbb C$ and a representation $\tau$ of $\operatorname{GL}_n(K)$, define
$$w_\psi(\tau)=\frac{[e_{n,\psi}Z(\tau)]_1}{[e_{n,\psi}]_1},$$
where $[\,\cdot\,]_1$ denotes the coefficient of the identity element in the group algebra.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.TypeWeightHC -->
**Definition (Type weight formula for cuspidal data).** The property asserts that for surjective $b:\{1,\dots,n\}\to\{1,\dots,s\}$, simple cuspidal $\lambda_c$ that are pairwise non-isomorphic even after transport between Levi blocks, a nontrivial additive character $\psi$, and a simple representation $\tau$ occurring in $\mathcal I(b,\lambda)$, one has
$$w_\psi(\tau)=\prod_{c=1}^{s}(q^{|b^{-1}(c)|}-1)^{-1}.$$

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.TypeWeightO -->
**Definition (Type weight formula for polynomial labels).** The property asserts that if $\psi$ is nontrivial, $\tau$ is simple, $f$ is squarefree, and $\tau$ has label $f$ with respect to $O$, then
$$w_\psi(\tau)=\prod_{P}\bigl(q^{\deg P}-1\bigr)^{-1},$$
where the product runs over the normalized irreducible factors of $f$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.EpsIdem -->
**Definition (Idempotence of the unitriangular average).** The property asserts that for every finite group $\Gamma$, every subgroup $J\le\Gamma$, and every multiplicative character $\chi:J\to\mathbb C^\times$, the element
$$e_{J,\chi}=\sum_{u\in J}\frac{1}{|J|}\chi(u)^{-1}[u]\in\mathbb C[\Gamma]$$
is idempotent: $e_{J,\chi}^2=e_{J,\chi}$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.ZIdemSelfAdj -->
**Definition (Self-adjointness of the central idempotent).** The property asserts that for every finite group $\Gamma$, every representation $\tau$ of $\Gamma$, and every $\gamma\in\Gamma$,
$$\overline{[Z(\tau)]_\gamma}=[Z(\tau)]_{\gamma^{-1}}.$$

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.ZIdemOccurs -->
**Definition (Occurrence criterion via the central idempotent).** The property asserts that for every finite group $\Gamma$, every simple representation $\tau$ of $\Gamma$, and every finite-dimensional representation $\rho$ of $\Gamma$ on a complex vector space $V$, the operator $\rho(Z(\tau))$ is nonzero (that is, there exists $v\in V$ with $\rho(Z(\tau))v\neq 0$) if and only if $\tau$ occurs in $\rho$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.bcRepr -->
**Definition (Base change of a representation along a field automorphism).** Let $\alpha$ be an automorphism of $\mathbb C$ and let $\rho$ be a finite-dimensional complex representation of $\Gamma$ on $V$. Choose a basis of $V$ and write each operator $\rho(g)$ as a matrix $M_g$. Applying $\alpha$ entrywise to $M_g$ and interpreting the resulting matrix in the standard basis of $\mathbb C^{\dim V}$ gives a representation $\rho^\alpha$ of $\Gamma$ on $\mathbb C^{\dim V}$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.bc -->
**Definition (Base-changed finite-dimensional representation).** For a finite-dimensional representation $\tau$ of $\Gamma$ with action $\rho_\tau$, let $\tau^\alpha$ be the finite-dimensional representation on $\mathbb C^{\dim\tau}$ with action $\rho_\tau^\alpha$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.trace_bcRepr -->
**Theorem (Trace under base change).** Let $\Gamma$ be a group, let $\alpha$ be an automorphism of $\mathbb C$, let $\rho$ be a finite-dimensional complex representation of $\Gamma$, and let $\gamma\in\Gamma$. Then
$$\operatorname{tr}\bigl(\rho^\alpha(\gamma)\bigr)=\alpha\bigl(\operatorname{tr}(\rho(\gamma))\bigr).$$
Proof. Choose a basis of the representation space and let $M$ be the matrix of $\rho(\gamma)$. The base-changed operator has matrix obtained by applying $\alpha$ entrywise to $M$. Therefore its trace is
$$\sum_i \alpha(M_{ii})=\alpha\Bigl(\sum_i M_{ii}\Bigr),$$
because $\alpha$ is additive. The right-hand side is exactly $\alpha(\operatorname{tr}\rho(\gamma))$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.finrank_bc -->
**Theorem (Dimension under base change).** For every automorphism $\alpha$ of $\mathbb C$ and every finite-dimensional representation $\tau$ of $\Gamma$,
$$\dim\tau^\alpha=\dim\tau.$$
Proof. The base-changed representation acts on the coordinate space $\mathbb C^{\dim\tau}$, whose complex dimension is $\dim\tau$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.zIdem_coeff -->
**Theorem (Coefficient formula for the central idempotent).** Let $\Gamma$ be a finite group, let $\tau$ be a finite-dimensional representation of $\Gamma$, and let $\gamma\in\Gamma$. Then
$$[Z(\tau)]_\gamma=\frac{\dim\tau}{|\Gamma|}\operatorname{tr}\bigl(\tau(\gamma^{-1})\bigr).$$
Proof. By definition,
$$Z(\tau)=\sum_{\delta\in\Gamma}\frac{\dim\tau}{|\Gamma|}\operatorname{tr}\bigl(\tau(\delta^{-1})\bigr)[\delta].$$
The group-algebra elements $[\delta]$ are linearly independent, so the coefficient at $\gamma$ is obtained by taking the term with $\delta=\gamma$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.BcHCSupport -->
**Definition (Base-change support property).** The property asserts four compatibilities of base change along an automorphism $\alpha$ of $\mathbb C$ with parabolic induction and cuspidality.
1. For every finite index set $\iota$, every $s\ge0$, every map $b:\iota\to\{1,\dots,s\}$, and every family of representations $\lambda=(\lambda_c)_{c=1}^s$ of the Levi blocks, there exists a bijective intertwining map from $\mathcal I(b,\lambda)^\alpha$ to $\mathcal I(b,\lambda^\alpha)$, where $\lambda^\alpha=(\lambda_c^\alpha)_{c=1}^s$.
2. Base change sends simple representations to simple representations.
3. Base change sends cuspidal representations to cuspidal representations.
4. For every finite index set $\iota$, every $s\ge0$, every map $b:\iota\to\{1,\dots,s\}$, and every family $\lambda=(\lambda_c)_{c=1}^s$, if $\tau$ occurs in $\mathcal I(b,\lambda)$, then $\tau^\alpha$ occurs in $\mathcal I(b,\lambda^\alpha)$.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.BcZIdem -->
**Definition (Base-change compatibility of central idempotents).** The property asserts that for every finite group $\Gamma$, every automorphism $\alpha$ of $\mathbb C$, every finite-dimensional representation $\tau$ of $\Gamma$, and every $\gamma\in\Gamma$,
$$\alpha\bigl([Z(\tau)]_\gamma\bigr)=[Z(\tau^\alpha)]_\gamma.$$

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.galoisConjCentralIdempotent -->
**Theorem (Galois conjugation of central idempotents).** The base-change compatibility property for central idempotents holds: for every finite group $\Gamma$, every automorphism $\alpha$ of $\mathbb C$, every finite-dimensional representation $\tau$ of $\Gamma$, and every $\gamma\in\Gamma$,
$$\alpha\bigl([Z(\tau)]_\gamma\bigr)=[Z(\tau^\alpha)]_\gamma.$$
Proof. By the coefficient formula for $Z(\tau)$,
$$[Z(\tau)]_\gamma=\frac{\dim\tau}{|\Gamma|}\operatorname{tr}\bigl(\tau(\gamma^{-1})\bigr).$$
Applying $\alpha$ gives
$$\alpha\bigl([Z(\tau)]_\gamma\bigr)
=\frac{\alpha(\dim\tau)}{|\Gamma|}\,
\alpha\bigl(\operatorname{tr}\tau(\gamma^{-1})\bigr),$$
because $\alpha$ is multiplicative and fixes the rational number $1/|\Gamma|$ and the natural number $\dim\tau$. The trace formula for base change gives
$$\alpha\bigl(\operatorname{tr}\tau(\gamma^{-1})\bigr)
=\operatorname{tr}\bigl(\tau^\alpha(\gamma^{-1})\bigr),$$
and the dimension formula for base change gives $\dim\tau^\alpha=\dim\tau$. Hence
$$\alpha\bigl([Z(\tau)]_\gamma\bigr)
=\frac{\dim(\tau^\alpha)}{|\Gamma|}
\operatorname{tr}\bigl(\tau^\alpha(\gamma^{-1})\bigr)
=[Z(\tau^\alpha)]_\gamma,$$
again by the coefficient formula.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.LabelMapGreen -->
**Definition (Green correspondence for cuspidal labels).** The property asserts that for every label convention $C$ satisfying cuspidal parametrization, there exists an equivariant label map $O$ for $C$ such that for every $d\ge1$ and every simple cuspidal representation $\tau$ of $\operatorname{GL}_d(K)$, the polynomial $\ell_O(d,\tau)$ is a cuspidal label of $\tau$ under $C$.
