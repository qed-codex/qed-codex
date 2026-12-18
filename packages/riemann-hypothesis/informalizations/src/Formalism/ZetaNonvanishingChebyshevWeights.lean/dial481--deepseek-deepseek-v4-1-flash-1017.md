---
module: "src/Formalism/ZetaNonvanishingChebyshevWeights.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module introduces Chebyshev-type quadrature nodes, finite weighted averages of the imported auxiliary function $G$, a Chebyshev-smoothed integral transform $H$ of $G$, and several named propositions relating power-growth bounds for these averages to zero-free half-planes for the Riemann zeta function $\zeta$. It also states a quantitative approximation proposition comparing the finite Chebyshev weighted averages with $H$. The module only defines these objects and named propositions; it does not prove the propositions.

The imported auxiliary function $G$ is defined, for real $r$, by
$$G(r)=\sum_{1\le n\le\lfloor r\rfloor}\operatorname{vonMangoldt}(n)\left(\frac{r}{n}-1\right)-r\log r+(1+\gamma)r,$$
where $\gamma$ is Euler's constant and $\operatorname{vonMangoldt}$ is the imported von Mangoldt arithmetic function.

<!-- lean: Formalism.chebNode -->
**Definition 1 (Chebyshev nodes).** For a nonnegative integer $m$ and an index $j\in\{0,\dots,m-1\}$, the Chebyshev node is
$$\tau_{m,j}=\sin^2\!\left(\frac{(2j+1)\pi}{4m}\right).$$
If $m=0$, there are no indices $j$.

<!-- lean: Formalism.chebyshevWeightedAverage -->
**Definition 2 (Chebyshev weighted average).** For a nonnegative integer $M$, a real number $p$, and a function $f:\mathbb R\to\mathbb R$, define $A_M(p,f)$ as follows. If $M=0$, set $A_0(p,f)=0$. If $M>0$, then
$$A_M(p,f)=
\begin{cases}
0, & p=0,\\[2mm]
\displaystyle \frac{1}{M}\sum_{j=0}^{M-1}\tau_{M,j}\, f\!\left(\frac{p}{\tau_{M,j}}\right), & p\ne0.
\end{cases}$$
Equivalently, for $M>0$ and $p\ne0$ this is the imported weighted average with weights $1/M$, sample points $p/\tau_{M,j}$, and argument $p$.

<!-- lean: Formalism.Gcheb -->
**Definition 3 (Chebyshev-smoothed transform).** For real $z$, define
$$H(z)=\frac{1}{\pi}\int_0^\pi \sin^2\!\left(\frac{\phi}{2}\right)\,G\!\left(\frac{z}{\sin^2(\phi/2)}\right)\,d\phi.$$

<!-- lean: Formalism.ZetaLandauCheb -->
**Definition 4 (Landau criterion with Chebyshev smoothing).** The named proposition asserts the following. Let $u\in\mathbb R$ satisfy $u=1$ or $u=-1$, and let $\vartheta_{\mathrm L}\in\mathbb R$ satisfy $0<\vartheta_{\mathrm L}<1$. Suppose there exist real constants $C_{\mathrm L}$ and $r_{\mathrm L}$ such that for every real $y_{\mathrm L}\ge r_{\mathrm L}$,
$$u\,H(y_{\mathrm L})\le C_{\mathrm L}\, y_{\mathrm L}^{\vartheta_{\mathrm L}}.$$
Then for every complex number $s_{\mathrm L}$ with $\vartheta_{\mathrm L}<\operatorname{Re}(s_{\mathrm L})$, one has $\zeta(s_{\mathrm L})\ne0$.

<!-- lean: Formalism.ZetaLandauChebEps -->
**Definition 5 (Epsilon Landau criterion with Chebyshev smoothing).** The named proposition asserts the following. Let $v\in\mathbb R$ satisfy $v=1$ or $v=-1$, and let $\vartheta_{\mathrm E}\in\mathbb R$ satisfy $0\le\vartheta_{\mathrm E}<1$. Suppose that for every real $\varepsilon_{\mathrm E}>0$ there exist real constants $C_{\mathrm E}$ and $r_{\mathrm E}$ such that for every real $y_{\mathrm E}\ge r_{\mathrm E}$,
$$v\,H(y_{\mathrm E})\le C_{\mathrm E}\, y_{\mathrm E}^{\vartheta_{\mathrm E}+\varepsilon_{\mathrm E}}.$$
Then for every complex number $s_{\mathrm E}$ with $\vartheta_{\mathrm E}<\operatorname{Re}(s_{\mathrm E})$, one has $\zeta(s_{\mathrm E})\ne0$.

<!-- lean: Formalism.ChebyshevWeightApproximation -->
**Definition 6 (Chebyshev weight approximation).** The named proposition asserts that there exists a real constant $K_{\mathrm A}$ such that for every nonnegative integer $N_{\mathrm A}$ and every real $p_{\mathrm A}$ satisfying $0<N_{\mathrm A}$ and $1\le p_{\mathrm A}$,
$$\left|A_{N_{\mathrm A}}(p_{\mathrm A},G)-H(p_{\mathrm A})\right|
\le K_{\mathrm A}\, p_{\mathrm A}\,\frac{1+\log N_{\mathrm A}}{N_{\mathrm A}}.$$

<!-- lean: Formalism.ZetaNonvanishingChebyshevWeights -->
**Definition 7 (Zeta nonvanishing from Chebyshev weights).** The named proposition asserts the following. Let $w\in\mathbb R$ satisfy $w=1$ or $w=-1$, and let $\vartheta_{\mathrm N}\in\mathbb R$ satisfy $0\le\vartheta_{\mathrm N}<1$. Suppose that for every real $\varepsilon_{\mathrm N}>0$ there exist real constants $C_{\mathrm N}$ and $r_{\mathrm N}$ such that for every real $y_{\mathrm N}\ge r_{\mathrm N}$ there exists a nonnegative integer $M_{\mathrm N}$ with
$$0<M_{\mathrm N},\qquad
y_{\mathrm N}^{\,1-\vartheta_{\mathrm N}-\varepsilon_{\mathrm N}}\le M_{\mathrm N},\qquad
w\,A_{M_{\mathrm N}}(y_{\mathrm N},G)\le C_{\mathrm N}\, y_{\mathrm N}^{\vartheta_{\mathrm N}+\varepsilon_{\mathrm N}}.$$
Then for every complex number $s_{\mathrm N}$ with $\vartheta_{\mathrm N}<\operatorname{Re}(s_{\mathrm N})$, one has $\zeta(s_{\mathrm N})\ne0$.
