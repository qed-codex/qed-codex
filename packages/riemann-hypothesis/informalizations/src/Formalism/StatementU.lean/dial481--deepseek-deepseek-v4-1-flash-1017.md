---
module: "src/Formalism/StatementU.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module records formal statements, not proofs, for a Landau-type zero-free criterion for the Riemann zeta function in terms of a summatory von Mangoldt error term and a smoothed version of that error term. The central objects are the error function $G$, its average $H$ over the interval $[1,2]$, and a finite weighted sampling average $W$. The module states four zero-free criteria: two with exact power bounds, one for $G$ and one for $H$, and two with an arbitrarily small power gain. It also states three quantitative propositions: a local boundedness and Lipschitz bound for $G$ on $[1/2,\infty)$, a weighted sample-average approximation to $G$, and a right-endpoint Riemann-sum approximation to $H$. All declarations below are definitions of mathematical statements; none of the propositions is proved in the module.

Let $\Lambda$ be the von Mangoldt function, defined by $\Lambda(n)=\log p$ when $n=p^k$ for a prime $p$ and an integer $k\ge 1$, and $\Lambda(n)=0$ otherwise. Let $\gamma$ denote the Euler–Mascheroni constant. Let $\zeta$ denote the Riemann zeta function. For real $r$, define the partial von Mangoldt sum
$$ S(r)=\sum_{n=1}^{\lfloor r\rfloor}\Lambda(n)\left(\frac{r}{n}-1\right), $$
with the sum empty when $\lfloor r\rfloor<1$. The error function used throughout is
$$ G(r)=S(r)-r\log r+(1+\gamma)r \qquad (r\in\mathbb R). $$

For each natural number $m$, let $J_m=\{0,1,\dots,m-1\}$.

<!-- lean: Formalism.Gzbar -->
**Definition 1 (Averaged error function).** The averaged error function is
$$ H(r)=\int_{1}^{2}u\,G\!\left(\frac{r}{u}\right)\,du \qquad (r\in\mathbb R). $$

<!-- lean: Formalism.wavg -->
**Definition 2 (Weighted sample average).** For sample points $a=(a_j)_{j\in J_m}$, weights $\omega=(\omega_j)_{j\in J_m}$, a real center $r$, and a real-valued function $f$ on $\mathbb R$, define
$$ W_{a,\omega}(r,f)=\sum_{j\in J_m}\omega_j\,\frac{r}{a_j}\,f(a_j). $$
In the applications below the sample points are positive, so all quotients are the usual nonzero-denominator quotients.

<!-- lean: Formalism.ZetaLandau -->
**Proposition 3 (Exact power zero-free criterion for the error function).** This proposition states the following. For every real $\sigma_0\in\{1,-1\}$ and every real $\theta$ with $0<\theta<1$, suppose there exist real constants $C_G$ and $r_G$ such that
$$ \sigma_0 G(r)\le C_G r^\theta $$
for all real $r\ge r_G$. Then $\zeta(s)\ne 0$ for every complex $s$ with $\theta<\operatorname{Re}(s)$.

<!-- lean: Formalism.ZetaLandauBar -->
**Proposition 4 (Exact power zero-free criterion for the averaged error function).** This proposition states the following. For every real $\sigma_0\in\{1,-1\}$ and every real $\theta$ with $0<\theta<1$, suppose there exist real constants $C_H$ and $r_H$ such that
$$ \sigma_0 H(r)\le C_H r^\theta $$
for all real $r\ge r_H$. Then $\zeta(s)\ne 0$ for every complex $s$ with $\theta<\operatorname{Re}(s)$.

<!-- lean: Formalism.ZetaLandauEps -->
**Proposition 5 (Epsilon power zero-free criterion for the error function).** This proposition states the following. For every real $\sigma_0\in\{1,-1\}$ and every real $\theta$ with $0\le\theta<1$, suppose that for every real $\varepsilon>0$ there exist real constants $C_{G,\varepsilon}$ and $r_{G,\varepsilon}$ such that
$$ \sigma_0 G(r)\le C_{G,\varepsilon} r^{\theta+\varepsilon} $$
for all real $r\ge r_{G,\varepsilon}$. Then $\zeta(s)\ne 0$ for every complex $s$ with $\theta<\operatorname{Re}(s)$.

<!-- lean: Formalism.ZetaLandauBarEps -->
**Proposition 6 (Epsilon power zero-free criterion for the averaged error function).** This proposition states the following. For every real $\sigma_0\in\{1,-1\}$ and every real $\theta$ with $0\le\theta<1$, suppose that for every real $\varepsilon>0$ there exist real constants $C_{H,\varepsilon}$ and $r_{H,\varepsilon}$ such that
$$ \sigma_0 H(r)\le C_{H,\varepsilon} r^{\theta+\varepsilon} $$
for all real $r\ge r_{H,\varepsilon}$. Then $\zeta(s)\ne 0$ for every complex $s$ with $\theta<\operatorname{Re}(s)$.

<!-- lean: Formalism.GzLipschitz -->
**Proposition 7 (Local boundedness and Lipschitz bound for the error function).** This proposition states that there exists a real constant $K_L$ such that for all real $t,t'$ with $t\ge 1/2$ and $t'\ge 1/2$,
$$ |G(t)|\le K_L t \quad\text{and}\quad |G(t)-G(t')|\le K_L|t-t'|. $$

<!-- lean: Formalism.SampleAverageApprox -->
**Proposition 8 (Weighted sample-average approximation).** This proposition states that there exists a real constant $K_A$ such that for every natural number $m$, every sample point function $a:J_m\to\mathbb R$ and weight function $\omega:J_m\to\mathbb R$, every real center $r$, and every real error bound $\eta$, if
$$ r\ge 1,\qquad \omega_j\ge 0\ \text{for all }j\in J_m,\qquad \sum_{j\in J_m}\omega_j=1, $$
$$ \frac r2\le a_j\le r\ \text{for all }j\in J_m,\qquad \left|\frac{a_j}{r}-1\right|\le \eta\ \text{for all }j\in J_m, $$
then
$$ \left|W_{a,\omega}(r,G)-G(r)\right|\le K_A\,\eta\,r. $$

<!-- lean: Formalism.RiemannSumApprox -->
**Proposition 9 (Right-endpoint Riemann-sum approximation to the averaged error function).** This proposition states that there exists a real constant $K_R$ such that for every positive natural number $m$ and every real $r\ge 1$, if the sample point function $a^{(m)}:J_m\to\mathbb R$ is given by
$$ a_j^{(m)}=\frac{r}{1+(j+1)/m}\qquad (j\in J_m), $$
and the weight function $\omega^{(m)}:J_m\to\mathbb R$ is given by $\omega_j^{(m)}=1/m$ for $j\in J_m$, then
$$ \left|W_{a^{(m)},\omega^{(m)}}(r,G)-H(r)\right|\le \frac{K_R r}{m}. $$
Equivalently, the weighted sum is the right-endpoint Riemann sum with mesh $1/m$ for the integral $\int_{1}^{2}u\,G(r/u)\,du$ defining $H(r)$.
