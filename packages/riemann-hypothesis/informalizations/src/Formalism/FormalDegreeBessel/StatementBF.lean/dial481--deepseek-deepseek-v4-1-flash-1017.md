---
module: "src/Formalism/FormalDegreeBessel/StatementBF.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix natural numbers $k,r$ and put $d=2r+k+1$. The module sets up a matrix model for a Bessel-type correspondence. The central idea is that the correspondence is controlled by a contragredient action on dual spaces, by a pairing between linear maps and tensor-product functionals, and by a large-cell parametrization of matrices preserving a fixed Hermitian form. The main formal assertions are: the Bessel functionals form a complex linear subspace; Bessel maps correspond to Bessel functionals via the pairing, and when $W$ is finite-dimensional the pairing is bijective; the matrix-valued Bessel integral satisfies transformation laws under left and right multiplication—acquiring $\Psi$-character factors for elements $n_0,n_0'$ of the $N$-set and transforming via $\Pi(h_0)$ on the left and $\Pi'(h_0')$ on the right for elements $h_0,h_0'$ of the $U$-sets; the big-cell matrices lie in the $H$-unitary group and have explicit compressed matrix and minors; and a beta-type integral is constructed from these data.

<!-- lean: Formalism.QuantumDeterminants.Mt -->
**Definition (Matrix model).** The space $M_{k,r}$ is the complex vector space of all $d\times d$ complex matrices, where $d=2r+k+1$. Equivalently, its entries are indexed by pairs $(i,j)$ with $0\le i,j\le 2r+k$.

<!-- lean: Formalism.QuantumDeterminants.dualAct -->
**Definition (Dual action).** Let $W$ be a complex vector space and let $\pi:M_{k,r}\to\operatorname{End}_{\mathbb C}(W)$ be an arbitrary function. For $A\in M_{k,r}$ and $w\in W^*$, the dual action is

$$
(A\cdot w)(v)=w\bigl(\pi(A^{-1})v\bigr).
$$

Here $A^{-1}$ is the total matrix inverse, so the formula is defined for every $A\in M_{k,r}$. In composition order, $\pi(A^{-1})$ is applied first, then $w$.

We fix the following notation and objects on $\mathbb C^d$ (with standard basis vectors $e_0,\ldots,e_{d-1}$, and $e_a^*=e_{2r+k-a}$ for $0\le a<r$). The fixed Hermitian form $\mathcal H_{k,r}$ on $\mathbb C^d$ has entries, for $0\le i,j\le 2r+k$,

$$
(\mathcal H_{k,r})_{ij}=
\begin{cases}
1,& i<r \text{ and } i+j=2r+k,\\
1,& j<r \text{ and } i+j=2r+k,\\
1,& r\le i\le r+k,\ i=j,\ i\ne r+k,\\
-1,& i=j=r+k,\\
0,& \text{otherwise}.
\end{cases}
$$

For a Hermitian matrix $\mathcal H$, write

$$
\operatorname U(\mathcal H)=\{G: G^*\mathcal H G=\mathcal H\}.
$$

The $N$-set $\mathcal N_{k,r}$ consists of all matrices $G\in\operatorname U(\mathcal H_{k,r})$ such that:
- for every $0\le a<r$ and every $a\le i<d$, $G_{i,a}=\delta_{i,a}$; and
- for every $r\le j\le r+k$ and every $r\le i<d$, $G_{i,j}=\delta_{i,j}$.

For a vector $z\in\mathbb C^d$, the $U$-set $\mathcal U_{k,r,z}\subseteq \operatorname U(\mathcal H_{k,r})$ consists of those $G\in\operatorname U(\mathcal H_{k,r})$ such that $Gz=z$ and $Ge_a=e_a$, $Ge_a^*=e_a^*$ for all $0\le a<r$. A vector $z\in\mathbb C^d$ is centrally supported if $z_i=0$ whenever $i<r$ or $i>r+k$. For $z\in\mathbb C^d$ and $G\in M_{k,r}$, define the complex-valued linear phase function

$$
\lambda_{k,r}(z,G)
=
\sum_{a=0}^{r-1}
\begin{cases}
G_{a,a+1},& a+1<r,\\
(Gz)_a,& a+1=r,
\end{cases}
$$

and for $\gamma\in\mathbb C$, define the additive character (phase factor)

$$
\Psi_{k,r,z,\gamma}(G)=\exp\bigl(i\operatorname{Re}(\gamma\lambda_{k,r}(z,G))\bigr).
$$

<!-- lean: Formalism.QuantumDeterminants.IsBesselFunctional -->
**Definition (Bessel functional).** Let $V,W$ be complex vector spaces, let

$$
\sigma:M_{k,r}\to\operatorname{End}_{\mathbb C}(V),
\qquad
\pi:M_{k,r}\to\operatorname{End}_{\mathbb C}(W)
$$

be arbitrary functions, and let $\ell$ be a complex-linear functional on $V\otimes W^*$. Then $\ell$ is a Bessel functional if for every $h\in\mathcal U_{k,r,z}$, every $n\in\mathcal N_{k,r}$, every $v\in V$, and every $w\in W^*$,

$$
\ell\bigl(\sigma(hn)v\otimes (w\circ \pi(h^{-1}))\bigr)
=
\Psi_{k,r,z,\gamma}(n)\,\ell(v\otimes w).
$$

Here $h^{-1}$ is the total matrix inverse, and $w\circ \pi(h^{-1})$ means apply $\pi(h^{-1})$ first, then $w$.

<!-- lean: Formalism.QuantumDeterminants.IsBesselMap -->
**Definition (Bessel map).** With $V,W,\sigma,\pi$ as above, a complex-linear map $L:V\to W$ is a Bessel map if for every $h\in\mathcal U_{k,r,z}$, every $n\in\mathcal N_{k,r}$, and every $v\in V$,

$$
L\bigl(\sigma(hn)v\bigr)
=
\Psi_{k,r,z,\gamma}(n)\,\pi(h)(Lv).
$$

<!-- lean: Formalism.QuantumDeterminants.pairing -->
**Definition (Pairing).** For a complex-linear map $L:V\to W$, the functional $\ell_L\in (V\otimes W^*)^*$ is defined on elementary tensors by

$$
\ell_L(v\otimes w)=w(Lv),
$$

and extended complex-linearly.

<!-- lean: Formalism.QuantumDeterminants.IsRepOn -->
**Definition (Representation on a set of matrices).** Let $U$ be a set of matrices and let $\pi$ be a map from matrices to linear endomorphisms of a complex vector space $W$. Then $\pi$ is a representation on $U$ if $\pi(I)=\operatorname{id}_W$ and

$$
\pi(AB)=\pi(A)\circ\pi(B)
$$

for all $A,B\in U$. Here $\pi(B)$ is applied first, then $\pi(A)$.

<!-- lean: Formalism.QuantumDeterminants.IsCRepOn -->
**Definition (Continuous representation on a set of matrices).** Let $W$ be a normed complex vector space, and let $\pi$ map matrices to continuous linear endomorphisms of $W$. Then $\pi$ is a continuous representation on $U$ if $\pi(I)=\operatorname{id}_W$ and

$$
\pi(AB)=\pi(A)\circ\pi(B)
$$

for all $A,B\in U$. Here $\pi(B)$ is applied first, then $\pi(A)$.

<!-- lean: Formalism.QuantumDeterminants.lmulM -->
**Definition (Left multiplication).** For $A\in M_{k,r}$ and $X\in M_{k,r}$, let

$$
\operatorname{left}_A(X)=AX
$$

be left multiplication by $A$.

<!-- lean: Formalism.QuantumDeterminants.conjM -->
**Definition (Conjugation).** For $A\in M_{k,r}$ and $X\in M_{k,r}$, let

$$
\operatorname{conj}_A(X)=AXA^{-1}
$$

be conjugation by $A$, where $A^{-1}$ is the total matrix inverse.

<!-- lean: Formalism.QuantumDeterminants.besselJ -->
**Definition (Bessel integral).** Let $W_p,W_q$ be normed complex spaces, let

$$
\Pi:M_{k,r}\to\operatorname{End}_{\mathbb C}(W_p),
\qquad
\Pi':M_{k,r}\to\operatorname{End}_{\mathbb C}(W_q)
$$

be arbitrary functions whose values are continuous linear endomorphisms, let $\mu_W,\mu_N,\mu_{W'}$ be measures on $M_{k,r}$, let $F:M_{k,r}\to\mathcal L(W_q,W_p)$ be a map to continuous linear maps, and let $G\in M_{k,r}$. The Bessel integral is

$$
\mathcal J(G)
=
\int
\Psi_{k,r,z,\gamma}(\beta)\,
\overline{\Psi_{k,r,z',\gamma}(\delta)}\,
\Pi(\alpha)\circ
F(\alpha^{-1}\beta^{-1}G\delta\rho)\circ
\Pi'(\rho^{-1})
\,d\mu_W(\alpha)\,d\mu_N(\beta)\,d\mu_{W'}(\rho)\,d\mu_N(\delta).
$$

All matrix inverses are total matrix inverses. The composition is read from right to left: apply $\Pi'(\rho^{-1})$, then $F(\alpha^{-1}\beta^{-1}G\delta\rho)$, then $\Pi(\alpha)$.

<!-- lean: Formalism.QuantumDeterminants.Hb -->
**Definition (Signature matrix).** The matrix $\mathcal B_k$ is the diagonal $(k+1)\times(k+1)$ matrix

$$
\mathcal B_k=\operatorname{diag}(1,\ldots,1,-1),
$$

with the negative entry in the last position.

<!-- lean: Formalism.QuantumDeterminants.bigCell -->
**Definition (Big-cell matrix).** Let $\mathbf c=(c_0,\ldots,c_{r-1})\in\mathbb C^r$ and let $\nu$ be a $(k+1)\times(k+1)$ complex matrix. The big-cell matrix $\operatorname{Big}_{k,r}(\mathbf c,\nu)$ is the $d\times d$ matrix with columns indexed by $0\le j\le 2r+k$ defined as follows. If $0\le j<r$, column $j$ has entry $c_j$ in row $2r+k-j$ and zeros elsewhere. If $r\le j\le r+k$, the central $(k+1)\times(k+1)$ block is $\nu$, so for $r\le i\le r+k$ the entry is $\nu_{i-r,j-r}$, and all entries outside that block are zero. If $r+k<j\le 2r+k$, column $j$ has entry $\overline{c_{2r+k-j}}^{-1}$ in row $2r+k-j$ and zeros elsewhere, where the inverse is the total inverse in $\mathbb C$.

<!-- lean: Formalism.QuantumDeterminants.BesselSub -->
**Definition (Bessel subspace assertion).** For every choice of complex vector spaces $V,W$, parameters $k,r$, vector $z$, scalar $\gamma$, and arbitrary functions

$$
\sigma:M_{k,r}\to\operatorname{End}_{\mathbb C}(V),
\qquad
\pi:M_{k,r}\to\operatorname{End}_{\mathbb C}(W),
$$

the set of Bessel functionals on $V\otimes W^*$ is a complex linear subspace: the zero functional is Bessel, the sum of two Bessel functionals is Bessel, and every complex scalar multiple of a Bessel functional is Bessel.

<!-- lean: Formalism.QuantumDeterminants.BesselMapEquiv -->
**Definition (Map–functional equivalence assertion).** For every choice of complex vector spaces $V,W$, parameters $k,r,z,\gamma$, and functions

$$
\sigma:M_{k,r}\to\operatorname{End}_{\mathbb C}(V),
\qquad
\pi:M_{k,r}\to\operatorname{End}_{\mathbb C}(W),
$$

if $z$ is centrally supported and $\pi$ is a representation on $\mathcal U_{k,r,z}$, then for every complex-linear $L:V\to W$,

$$
L \text{ is a Bessel map}
\quad\Longleftrightarrow\quad
\ell_L \text{ is a Bessel functional}.
$$

Moreover, if $W$ is finite-dimensional, then the pairing map

$$
L\longmapsto \ell_L
$$

from $\operatorname{Hom}_{\mathbb C}(V,W)$ to $(V\otimes W^*)^*$ is bijective.

<!-- lean: Formalism.QuantumDeterminants.BesselNEquiv -->
**Definition ($N$-equivariance assertion).** Let $W_p,W_q$ be complete normed complex spaces, let

$$
\Pi:M_{k,r}\to\operatorname{End}_{\mathbb C}(W_p),
\qquad
\Pi':M_{k,r}\to\operatorname{End}_{\mathbb C}(W_q)
$$

be arbitrary functions whose values are continuous linear endomorphisms, let $\mu_W,\mu_N,\mu_{W'}$ be sigma-finite measures on $M_{k,r}$, and let $F$ map matrices to continuous linear maps $W_q\to W_p$. Assume $z,z'$ are centrally supported, $\mu_N$ is concentrated on $\mathcal N_{k,r}$, and $\mu_N$ is invariant under left multiplication by every $n_0\in\mathcal N_{k,r}$. Then for every $G\in M_{k,r}$ and every $n_0,n_0'\in\mathcal N_{k,r}$,

$$
\mathcal J(n_0Gn_0')
=
\Psi_{k,r,z,\gamma}(n_0)\,
\Psi_{k,r,z',\gamma}(n_0')\,
\mathcal J(G).
$$

<!-- lean: Formalism.QuantumDeterminants.BesselUEquiv -->
**Definition ($U$-equivariance assertion).** Let $W_p,W_q$ be complete normed complex spaces, let

$$
\Pi:M_{k,r}\to\operatorname{End}_{\mathbb C}(W_p),
\qquad
\Pi':M_{k,r}\to\operatorname{End}_{\mathbb C}(W_q)
$$

be arbitrary functions whose values are continuous linear endomorphisms, let $\mu_W,\mu_N,\mu_{W'}$ be sigma-finite measures on $M_{k,r}$, and let $F$ map matrices to continuous linear maps $W_q\to W_p$. Assume $z,z'$ are centrally supported, $\mu_N$ is concentrated on $\mathcal N_{k,r}$, $\mu_W$ is concentrated on $\mathcal U_{k,r,z}$, and $\mu_{W'}$ is concentrated on $\mathcal U_{k,r,z'}$. Assume further that $\mu_W$ is invariant under left multiplication by every element of $\mathcal U_{k,r,z}$, $\mu_{W'}$ is invariant under left multiplication by every element of $\mathcal U_{k,r,z'}$, and $\mu_N$ is invariant under conjugation by every element of $\mathcal U_{k,r,z}\cup\mathcal U_{k,r,z'}$. Finally assume $\Pi$ is a continuous representation on $\mathcal U_{k,r,z}$ and $\Pi'$ is a continuous representation on $\mathcal U_{k,r,z'}$. Then for every $G\in M_{k,r}$, every $h_0\in\mathcal U_{k,r,z}$, and every $h_0'\in\mathcal U_{k,r,z'}$,

$$
\mathcal J(h_0Gh_0')
=
\Pi(h_0)\circ \mathcal J(G)\circ \Pi'(h_0').
$$

The right-hand side applies $\Pi'(h_0')$ first, then $\mathcal J(G)$, then $\Pi(h_0)$.

<!-- lean: Formalism.QuantumDeterminants.BigCellMem -->
**Definition (Big-cell membership assertion).** For every $k,r$, every $\mathbf c\in\mathbb C^r$, and every $(k+1)\times(k+1)$ matrix $\nu$, if all $c_a$ are nonzero and

$$
\nu^*\mathcal B_k\nu=\mathcal B_k,
$$

then

$$
\operatorname{Big}_{k,r}(\mathbf c,\nu)\in \operatorname U(\mathcal H_{k,r}).
$$

Equivalently, the big-cell matrix preserves the fixed Hermitian form $\mathcal H_{k,r}$.

<!-- lean: Formalism.QuantumDeterminants.BigCellZhat -->
**Definition (Compressed big-cell matrix assertion).** For a Hermitian matrix $\mathcal H$ and vectors $u,v$, write

$$
\langle u,v\rangle_{\mathcal H}=v^*\mathcal H u.
$$

For matrices $G$, the compressed matrix $\widehat Z_{k,r,z,z'}(G)$ is the $(r+1)\times(r+1)$ matrix whose $(a,b)$-entry is

$$
\langle G F_b(z'),F_a(z)\rangle_{\mathcal H_{k,r}},
$$

where for $0\le a\le r$ the vector $F_a(z)\in\mathbb C^d$ is defined by

$$
F_a(z)=
\begin{cases}
e_a,& 0\le a<r,\\
z,& a=r.
\end{cases}
$$

For every $k,r,z,z',\mathbf c,\nu$, if $z,z'$ are centrally supported, then

$$
\widehat Z_{k,r,z,z'}\bigl(\operatorname{Big}_{k,r}(\mathbf c,\nu)\bigr)
=
\operatorname{diag}\Bigl(
c_0,\ldots,c_{r-1},
\langle \operatorname{Big}_{k,r}(\mathbf c,\nu)z',z\rangle_{\mathcal H_{k,r}}
\Bigr).
$$

<!-- lean: Formalism.QuantumDeterminants.BigCellMinors -->
**Definition (Big-cell minor assertion).** For matrices $G$, let $\Delta_l(G)$ be the determinant of the top-left $l\times l$ submatrix of $\widehat Z_{k,r,z,z'}(G)$, for $0\le l\le r+1$. Put

$$
\kappa_a(G)=\frac{\Delta_{a+1}(G)}{\Delta_a(G)}
\quad(0\le a<r),
\qquad
\zeta(G)=\frac{\Delta_{r+1}(G)}{\Delta_r(G)},
$$

where the divisions are by the total inverse in $\mathbb C$. For every $k,r,z,z',\mathbf c,\nu$, if $z,z'$ are centrally supported, then for every $0\le l\le r$,

$$
\Delta_l\bigl(\operatorname{Big}_{k,r}(\mathbf c,\nu)\bigr)
=
\prod_{a=0}^{l-1} c_a,
$$

with the empty product equal to $1$. If in addition all $c_a$ are nonzero, then for every $0\le a<r$,

$$
\kappa_a\bigl(\operatorname{Big}_{k,r}(\mathbf c,\nu)\bigr)=c_a,
$$

and

$$
\zeta\bigl(\operatorname{Big}_{k,r}(\mathbf c,\nu)\bigr)
=
\langle \operatorname{Big}_{k,r}(\mathbf c,\nu)z',z\rangle_{\mathcal H_{k,r}}.
$$

<!-- lean: Formalism.QuantumDeterminants.Mdim -->
**Definition (Dimension weights).** For $0\le a<r$, define

$$
m_{k,r}(a)=2(r-a)+k+1.
$$

These are the exponents entering the weight in the beta integral.

<!-- lean: Formalism.QuantumDeterminants.bcWeight -->
**Definition (Big-cell weight).** For real parameters $\tau,\tau'$ and a point $p=(u,t)\in\mathbb C^r\times\mathbb C$, define

$$
w_{k,r,\tau,\tau'}(u,t)=
\begin{cases}
\displaystyle
\left(\prod_{a=0}^{r-1}\lVert u_a\rVert^{2(m_{k,r}(a)-2)}\right)
\bigl(|t|^2-\tau\tau'\bigr)^{k-1},
& \tau\tau'\le |t|^2,\\[1.2ex]
0,& \tau\tau'>|t|^2,
\end{cases}
$$

where the natural-number exponent $k-1$ is $0$ when $k=0$. Here $|t|^2$ is the squared complex modulus of $t$.

<!-- lean: Formalism.QuantumDeterminants.jNormSq -->
**Definition (Weighted $L^2$-norm).** Let $E$ be a normed additive commutative group and let $j:\mathbb C^r\times\mathbb C\to E$. Define

$$
\mathcal I_{k,r,\tau,\tau'}(j)
=
\int^-_{\mathbb C^r\times\mathbb C}
w_{k,r,\tau,\tau'}(p)\,\lVert j(p)\rVert^2\,dp
$$

as an extended nonnegative real number, using Lebesgue measure on the finite-dimensional complex vector space $\mathbb C^r\times\mathbb C$, with the real-valued integrand converted to an extended nonnegative real number.

<!-- lean: Formalism.QuantumDeterminants.betaBig -->
**Definition (Beta integral).** Let $E$ be a complex inner-product space, let $\mathcal M:\mathbb C\to M_{k+1}(\mathbb C)$ be a matrix-valued function, and let $J,J':M_{k,r}\to E$. Define

$$
\beta_{k,r,\tau,\tau'}(\mathcal M,J,J')
=
\int_{\mathbb C^r\times\mathbb C}
(w_{k,r,\tau,\tau'}(u,t):\mathbb C)\,
\bigl\langle
J'\bigl(\operatorname{Big}_{k,r}(u,\mathcal M(t))\bigr),
J\bigl(\operatorname{Big}_{k,r}(u,\mathcal M(t))\bigr)
\bigr\rangle_E
\,du\,dt,
$$

where the integral is the complex-valued Lebesgue integral and $\langle\cdot,\cdot\rangle_E$ denotes the Hermitian inner product on $E$, taken conjugate-linear in the first argument and $\mathbb C$-linear in the second (opposite to the first-slot-linear convention used for $\langle\cdot,\cdot\rangle_{\mathcal H}$ above).
