---
module: "src/Formalism/CorankShare/StatementFR.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module works over finite-dimensional complex inner product spaces. The central quantitative statement is the frame/corank estimate, which bounds the codimension in a target Hilbert space of the span of images of large subspaces under a family of nearly isometric maps. The module also records a scalar share estimate, a layer-cake integration inequality, and a final averaged tail estimate, together with the Hilbert–Schmidt and quadratic-operator definitions used to state them. This module only defines these operators and formulates the four propositions; no proofs are given here. All dimensions below are complex dimensions.

<!-- lean: Formalism.CorankShareLayerCake.FR.hs2 -->
**Definition 1 (Squared Hilbert–Schmidt functional).** Let $E$ and $F$ be finite-dimensional complex inner product spaces, and let $A:E\to F$ be complex-linear with adjoint $A^*:F\to E$. Define

$$
\operatorname{hs}(A)=\operatorname{Re}\operatorname{tr}_E(A^*A).
$$

Here $\operatorname{tr}_E$ is the trace on $E$. This is the square of the Hilbert–Schmidt norm of $A$; in particular it is a nonnegative real number, since $A^*A$ is self-adjoint and positive semidefinite.

<!-- lean: Formalism.CorankShareLayerCake.FR.frK -->
**Definition 2 (Source quadratic operator).** Let $P$ and $S$ be finite-dimensional complex inner product spaces, let $C:P\to S$ be complex-linear, and let $c\in\mathbb R$. Define $K_c(C):P\to P$ by

$$
K_c(C)=c\,C^*C.
$$

The scalar $c$ is real and is viewed as a complex scalar in the multiplication. If $c>0$, then $K_c(C)$ is positive semidefinite.

<!-- lean: Formalism.CorankShareLayerCake.FR.frQ -->
**Definition 3 (Target quadratic operator).** Let $J$ be a finite index set. For each $j\in J$, let $U_j$ be a finite-dimensional complex inner product space, let $W$ be a finite-dimensional complex inner product space, let $D_j:U_j\to W$ be complex-linear, and let $\mu_j\in\mathbb R$. Define $Q_\mu(D):W\to W$ by

$$
Q_\mu(D)=\sum_{j\in J}\mu_j D_jD_j^*.
$$

Each $D_jD_j^*$ is a self-adjoint operator on $W$. If all $\mu_j$ are positive, then $Q_\mu(D)$ is positive semidefinite.

<!-- lean: Formalism.CorankShareLayerCake.FR.CorankShare -->
**Definition 4 (Corank-share estimate).** Let $r\in\mathbb N$, let $a_j\in\mathbb R$ for $j=1,\dots,r$, and let $\sigma,\upsilon,\theta\in\mathbb R$. Assume $\upsilon>0$, $\theta\ge0$, $\sum_j a_j\ge r\sigma$, and $a_j\le\sigma+\upsilon$ for every $j$. The corank-share proposition asserts

$$
\#\{j:a_j<\sigma-\theta\}\le r\,\frac{\upsilon}{\upsilon+\theta}.
$$

The elementary content is that if $k$ of the $a_j$ lie below $\sigma-\theta$, then the sum of all $a_j$ is at most $r(\sigma+\upsilon)-k(\upsilon+\theta)$. Since the sum is at least $r\sigma$, this gives $k(\upsilon+\theta)\le r\upsilon$. The denominator is positive because $\upsilon>0$ and $\theta\ge0$.

<!-- lean: Formalism.CorankShareLayerCake.FR.FrameLA -->
**Definition 5 (Frame/corank estimate).** Let $I$ be a finite index set. For each $i\in I$, let $V_i$ and $H$ be finite-dimensional complex inner product spaces, with $H$ common to all $i$. Let $B_i:V_i\to H$ be complex-linear, let $\lambda_i\in\mathbb R$ satisfy $\lambda_i>0$, and let $N_i\le V_i$ be a complex subspace. Let $e,\eta,\varepsilon\in\mathbb R$. Put $K_i=K_{\lambda_i}(B_i):V_i\to V_i$, where $K$ is as in Definition 2, and let $Q_\lambda(B):H\to H$ be the operator from Definition 3 with index set $I$, weights $\lambda_i$, and maps $B_i$. Assume:

1. $\sum_{i\in I}\dim V_i>0$.
2. $\sum_{i\in I}\operatorname{hs}\bigl(K_i-\mathrm{id}_{V_i}\bigr)\le e\sum_{i\in I}\dim V_i$.
3. $0\le e\le 1/4$.
4. The trace-concentration hypothesis holds, equivalently written without a denominator as

$$
(\dim H)\operatorname{Re}\operatorname{tr}_H\bigl(Q_\lambda(B)^2\bigr)
\le (1+\eta)\bigl(\operatorname{Re}\operatorname{tr}_H Q_\lambda(B)\bigr)^2,
$$

where $Q_\lambda(B)^2$ denotes the composition of $Q_\lambda(B)$ with itself.
5. $\sum_{i\in I}(\dim V_i-\dim N_i)\le \varepsilon\sum_{i\in I}\dim V_i$.

The frame/corank proposition asserts

$$
\dim\left(\left(\sum_{i\in I}B_i(N_i)\right)^\perp\right)
\le (2\eta+4\varepsilon+4\sqrt e)\dim H.
$$

Here $\sum_{i\in I}B_i(N_i)$ is the span of the images of the subspaces $N_i$ in $H$, and the orthogonal complement is taken in $H$.

<!-- lean: Formalism.CorankShareLayerCake.FR.LayerCake -->
**Definition 6 (Layer-cake inequality).** Let $n\in\mathbb N$ with $n>0$, let $y_j\in\mathbb R$ for $j=1,\dots,n$, let $b,M\in\mathbb R$, and let $w:\mathbb R\to\mathbb R$. Assume $M\ge0$, $y_j\ge b-M$ for every $j$, the function $\rho\mapsto\min(1,w(\rho))$ is Lebesgue interval-integrable on $[0,M]$, and for every $\rho\in[0,M]$,

$$
\frac{\#\{j:y_j<b-\rho\}}{n}\le w(\rho).
$$

The layer-cake proposition asserts

$$
b-\int_0^M\min(1,w(\rho))\,d\rho\le \frac1n\sum_{j=1}^n y_j.
$$

This is the integrated form of the pointwise tail-count bound. The hypothesis $y_j\ge b-M$ ensures that the interval of integration is long enough for the layer-cake representation of each $b-y_j$, and the cap $\min(1,w)$ reflects that a fraction of indices is at most $1$.

<!-- lean: Formalism.CorankShareLayerCake.FR.FrameLast -->
**Definition 7 (Final averaged tail estimate).** Let $p\in\mathbb N$ with $p>0$, let $z_j\in\mathbb R$ for $j=1,\dots,p$, and let $\alpha,\beta,\Lambda,\kappa,\Xi,\nu,\zeta\in\mathbb R$. Assume

$$
\Lambda\ge0,\qquad \kappa>0,\qquad \Xi\ge0,\qquad \nu\ge0,\qquad \zeta\ge0,
$$

and $z_j\ge\alpha-\beta-\Xi$ for every $j$. Assume moreover that for every $\omega\in[0,\Xi]$,

$$
\frac{\#\{j:z_j<\alpha-\omega-\beta-\Lambda\}}{p}
\le 2\nu+4\frac{\kappa}{\kappa+\omega}+4\sqrt{\zeta}.
$$

The final averaged tail estimate asserts

$$
\alpha-\beta-\Lambda-\kappa\left(1+8\log\left(1+\frac{\Xi}{\kappa}\right)\right)
-(4\nu+8\sqrt{\zeta})\Xi
\le \frac1p\sum_{j=1}^p z_j,
$$

where $\log$ is the natural logarithm. The conclusion is a lower bound for the average of the $z_j$. The tail-count hypothesis is uniform over the interval $[0,\Xi]$, and the estimate records the resulting logarithmic loss in $\Xi/\kappa$ together with linear losses in $\nu$ and $\sqrt{\zeta}$.
