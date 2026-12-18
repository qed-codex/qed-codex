---
module: "src/Formalism/ZetaNonvanishingGeneralWeights.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module introduces a weighted-average construction built from an auxiliary function \(\operatorname{Gz}\) and states two conditional nonvanishing assertions for the Riemann zeta function \(\zeta\). The central idea is that sufficiently strong upper bounds for certain weighted averages of \(\operatorname{Gz}\) are postulated to force \(\zeta\) to have no zeros to the right of a given vertical line. The two nonvanishing items are proposition-valued definitions, not proved theorems.

For real \(v\), let \(\Lambda\) denote the von Mangoldt function, \(\gamma\) the Euler–Mascheroni constant, \(\log\) the natural logarithm, and \(\lfloor v\rfloor\) the natural-number floor of \(v\) (equal to \(0\) when \(v<0\)). Set
\[
\operatorname{Sz}(v)=
\sum_{1\le d\le \lfloor v\rfloor}
\Lambda(d)
\left(\frac{v}{d}-1\right),
\]
and
\[
\operatorname{Gz}(v)=
\operatorname{Sz}(v)-v\log v
+(1+\gamma)v.
\]
For a natural number \(k\), sequences \(b=(b_i)_{i=0}^{k-1}\) and \(\varpi=(\varpi_i)_{i=0}^{k-1}\) of real numbers, real \(u\), and function \(g:\mathbb R\to\mathbb R\), define
\[
\operatorname{wavg}_k(b,\varpi,u,g)
=\sum_{i=0}^{k-1}\varpi_i\,\frac{u}{b_i}\,g(b_i),
\]
where division by zero is interpreted as \(0\), and the sum is empty when \(k=0\).

<!-- lean: Formalism.spreadWeightedAverage -->
**Definition 1 (Spread weighted average).** For \(m\in\mathbb N\), \(t\in\mathbb R\), and \(f:\mathbb R\to\mathbb R\), define
\[
\operatorname{Sp}_m(t,f)
=\operatorname{wavg}_m\left(
\left(\frac{t}{1+(j+1)/m}\right)_{j=0}^{m-1},
\left(\frac1m\right)_{j=0}^{m-1},
t,f
\right).
\]
Equivalently, with division by zero interpreted as \(0\),
\[
\operatorname{Sp}_m(t,f)
=\sum_{j=0}^{m-1}
\frac1m\,
\frac{t}{t/(1+(j+1)/m)}\,
f\left(\frac{t}{1+(j+1)/m}\right),
\]
with the empty sum when \(m=0\). If \(m>0\) and \(t\ne0\), then, since \(1+(j+1)/m\ne0\), the factor \(t/(t/(1+(j+1)/m))\) equals \(1+(j+1)/m\), so
\[
\operatorname{Sp}_m(t,f)
=\frac1m\sum_{j=0}^{m-1}
\left(1+\frac{j+1}{m}\right)
f\left(\frac{t}{1+(j+1)/m}\right).
\]
When \(t=0\), the totalized formula gives \(\operatorname{Sp}_m(0,f)=0\) for every \(m\).

<!-- lean: Formalism.ZetaNonvanishingGeneralWeights -->
**Definition 2 (General weighted-average nonvanishing proposition).** The proposition asserts the following. For every real \(r\) with \(r=1\) or \(r=-1\), and every real \(\theta\) with \(0\le\theta<1\), suppose that for every \(\varepsilon>0\) there exist real numbers \(C\) and \(x_0\) such that for every real \(x\ge x_0\) there exist a natural number \(q\) and real sequences \(a=(a_l)_{l=0}^{q-1}\) and \(\omega=(\omega_l)_{l=0}^{q-1}\) satisfying
\[
0\le \omega_l,\qquad
\sum_{l=0}^{q-1}\omega_l=1,\qquad
\frac{x}{2}\le a_l\le x,\qquad
\left|\frac{a_l}{x}-1\right|\le x^{\theta-1+\varepsilon}
\]
for every \(l\), together with
\[
r\,\operatorname{wavg}_q(a,\omega,x,\operatorname{Gz})
\le C\,x^{\theta+\varepsilon}.
\]
Then for every complex number \(s\) with \(\theta<\Re(s)\), one has \(\zeta(s)\ne0\).

<!-- lean: Formalism.ZetaNonvanishingSpreadWeights -->
**Definition 3 (Spread weighted-average nonvanishing proposition).** The proposition asserts the following. For every real \(\rho\) with \(\rho=1\) or \(\rho=-1\), and every real \(\phi\) with \(0\le\phi<1\), suppose that for every \(\delta>0\) there exist real numbers \(D\) and \(y_0\) such that for every real \(y\ge y_0\) there exists a positive integer \(n\), viewed as a real number in the inequality \(y^{1-\phi-\delta}\le n\), satisfying
\[
y^{1-\phi-\delta}\le n,
\qquad
\rho\,\operatorname{Sp}_n(y,\operatorname{Gz})\le D\,y^{\phi+\delta}.
\]
Then for every complex number \(z\) with \(\phi<\Re(z)\), one has \(\zeta(z)\ne0\).

The module contains these definitions and the two proposition-valued nonvanishing definitions. It contains no proofs of the two nonvanishing propositions.
