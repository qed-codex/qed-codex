---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/PrimesInProgressionCountLowerBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves two conditional quantitative prime-counting results. The first is a short-interval lower bound for a smoothed count: under an approximation hypothesis by a main term \(E_{\theta,\beta}\) with error factor \(\rho\), one obtains both a lower bound for \(E_{\theta,\beta}(X)\) and a lower bound for the increment \(N_1(X(1+h))-N_1(X)\). The second deduces a lower bound of size \(X^{9/10}\) for the number of primes in an arithmetic progression counted by the development, assuming the imported arithmetic-progression interval hypothesis.

We write
\[
\operatorname{Li}(x)=\int_2^x \frac{dt}{\log t},
\qquad
E_{\theta,\beta}(x)=\operatorname{Li}(x)-\theta\,\operatorname{Li}(x^\beta)
\]
for \(\theta\in\{-1,0,1\}\) and \(\beta\in\mathbb R\) (with \(0\cdot\operatorname{Li}(x^\beta)=0\) regardless of \(\beta\)). We also write
\[
\rho_{A,\alpha;B}(x)
=
A e^{-\alpha \log x/\log B}
+
A e^{-\alpha\sqrt{\log x}},
\]
with \(A,\alpha,B,x>0\). The symbol \(\operatorname{PP}_{m,a}(X)\) denotes the finite set of primes \(q\equiv a\pmod m\) satisfying \(\lfloor\sqrt X\rfloor < q \le \lfloor X\rfloor\). The arithmetic-progression interval hypothesis \(\mathcal P(C_0,C_r,c_r,\gamma)\) asserts that for all natural numbers \(m\ge3\) and \(a\) with \(\gcd(a,m)=1\), and all real \(Y,h\) satisfying \((4m)^{C_0}\le Y\), \(h\le 1\), \(\rho_{C_r,c_r;4m}(Y)\le h/100\), and \((4m)^7\le h Y^{1/3}\), the number of primes \(p\equiv a\pmod m\) with \(\lfloor Y\rfloor < p \le \lfloor Y(1+h)\rfloor\) is at least \(\gamma h (4m)^{-6} Y / \log Y\).

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.shortIntervalLowerBound -->
**Theorem 1 (Short-interval lower bound).** For every \(C_0,C_r,c_r,c_b>0\) there exist \(C_0'\ge C_0\) and \(\gamma>0\) such that for every real \(B,G,\beta\), every integer \(\theta\in\{-1,0,1\}\), and every pair of functions \(N_1,N_2:\mathbb R\to\mathbb N\), if

- \(B\ge4\) and \(1\le G\le B\);
- if \(\theta\ne0\), then \(1/2\le\beta<1\) and
  \[
  \frac{c_b}{B^2\log B}\le 1-\beta;
  \]
- \(N_2(Y)\le 2\sqrt Y\) for all \(Y\ge1\);
- for all \(Y\ge B^{C_0}\),
  \[
  \bigl|G(N_1(Y)+N_2(Y))-E_{\theta,\beta}(Y)\bigr|
  \le
  \rho_{C_r,c_r;B}(Y)\,E_{\theta,\beta}(Y),
  \]

then for every real \(X\ge B^{C_0'}\),
\[
\gamma B^{-5}\frac{X}{\log X}\le E_{\theta,\beta}(X),
\]
and for every real \(h\le1\) satisfying
\[
\rho_{C_r,c_r;B}(X)\le \frac h{100},
\qquad
B^7\le h X^{1/3},
\]
one has
\[
\gamma h B^{-6}\frac{X}{\log X}
\le
N_1(X(1+h))-N_1(X).
\]

The proof first takes \(C_0'=\max(C_0,60+2/c_b)\) and \(\gamma=1/100\). The condition \(X\ge B^{C_0'}\) gives \(B^{60}\le X\) and also \(B^{C_0}\le X\), so the approximation hypothesis is available at the points used below. If \(\theta=0\), then \(E_{0,\beta}=\operatorname{Li}\) is independent of \(\beta\), so one reduces to \(\beta=3/4\). If \(\theta\ne0\), the lower bound for \(1-\beta\) is used to control the weight \(1-\theta t^{\beta-1}\) on the relevant range.

The main analytic input is the derivative formula
\[
E_{\theta,\beta}'(t)=\frac{1-\theta t^{\beta-1}}{\log t},
\qquad t>1.
\]
Since \(\theta\in\{-1,0,1\}\) and \(\beta<1\), the weight \(1-\theta t^{\beta-1}\) is nonnegative for \(t\ge1\). For \(\theta=1\), the condition on \(1-\beta\) produces a constant \(W\) with
\[
\frac1{2B^2}\le W\le1,
\]
such that \(W\le 1-t^{\beta-1}\) for all \(t\ge Z\) and \(1-t^{\beta-1}\le 2W\) for \(1\le t\le Z^2\), for a suitable auxiliary scale \(Z\). For \(\theta=-1,0\) one takes \(W=1\). Integrating the derivative gives
\[
E_{\theta,\beta}(X)-E_{\theta,\beta}(u^6)
\ge
W\frac{X-u^6}{\log X}
\]
when \(X=u^{12}\) is large. The condition \(B^{60}\le X\) allows one to choose \(u\ge1024\) with \(X=u^{12}\); then \(\sqrt X=u^6\), \(X^{1/3}=u^4\), and \(u^6\le X/2\). Since \(E_{\theta,\beta}\) is nonnegative at \(u^6\), this yields the asserted lower bound for \(E_{\theta,\beta}(X)\).

For the interval bound, set \(X'=X(1+h)\). The condition \(B^7\le hX^{1/3}=hu^4\) implies \(h>0\), and the approximation hypothesis is applied at both \(X\) and \(X'\). Applying the derivative lower bound on \([X,X']\) with auxiliary scale \(Z=u^8\) (so \(Z\le X\le X'\le Z^2\)) and using \(X'\le 2X\le X^2\) (since \(X\ge 1296\)) to obtain \(\log X'\le 2\log X\) gives
\[
E_{\theta,\beta}(X')-E_{\theta,\beta}(X)
\ge
\frac{W h X}{\log X'}
\ge
\frac{W h X}{2\log X}.
\]
Subtracting the two approximation inequalities at \(X\) and \(X'\) then bounds \(G(N_1(X')-N_1(X))\) from below by \(E_{\theta,\beta}(X')-E_{\theta,\beta}(X)\) minus the error terms and \(GN_2(X')\). The error terms are bounded by \(\rho_{C_r,c_r;B}(X)\le h/100\). The crude upper bounds for \(E_{\theta,\beta}(X)\) and \(E_{\theta,\beta}(X')\) follow from \(E_{\theta,\beta}(4)\le6\) and from \(\operatorname{Li}(Y)\le3Y/\log Y\) for \(Y\ge1296\). The second counting component is controlled by
\[
N_2(X')\le2\sqrt{X'}\le4u^6,
\]
so \(G N_2(X')\le B\cdot4u^6\). The inequalities \(B^7\le h u^4\) and \(X=u^{12}\) then absorb all remaining error terms and give
\[
G\bigl(N_1(X(1+h))-N_1(X)\bigr)
\ge
G\,\gamma h B^{-6}\frac{X}{\log X}.
\]
Dividing by \(G>0\), which is available from \(G\ge1\), proves the interval inequality.

<!-- lean: Formalism.HermitianLattices.GL2PrimeSums.primesInProgressionCountLowerBound -->
**Theorem 2 (Primes in progressions count lower bound).** For every \(C_0,C_r,c_r,\gamma>0\), if the imported arithmetic-progression interval hypothesis \(\mathcal P(C_0,C_r,c_r,\gamma)\) holds, then for every \(\varepsilon\in(0,1)\) there exists \(x_0\) such that for all \(x\ge x_0\), all natural numbers \(m_0,a_0\) with \(m_0\ge3\) and \(\gcd(a_0,m_0)=1\), and all real \(X>0\), if
\[
\frac14(\log x)^2\log m_0\le \log X,
\qquad
x^{\varepsilon/6}\le \log X,
\]
then
\[
X^{9/10}\le \#\operatorname{PP}_{m_0,a_0}(X).
\]

The proof first extracts from \(\mathcal P(C_0,C_r,c_r,\gamma)\) two constants \(K,L\) satisfying
\[
K\ge 2C_0,\quad K\ge \frac{400C_r}{c_r},\quad K\ge120,
\]
and
\[
L\ge3,\quad
L\ge2\left(\frac{200C_r}{c_r}\right)^2,\quad
L\ge\frac{1600}{\gamma}.
\]
It then proves the following counting estimate: for all \(m,a\) with \(m\ge3\) and \(\gcd(a,m)=1\), and all \(X>0\), if
\[
L\le\log X,
\qquad
K\log(4m)\le\log X,
\]
then
\[
X^{9/10}\le \#\operatorname{PP}_{m,a}(X).
\]
To obtain this estimate, one applies the interval hypothesis with parameter \(Y=X/2\) and interval length \(h=1\). Since \(\log X\ge L\ge3\) and \(\log 2<1\), one has \(\log(X/2)\ge\frac12\log X\). The condition \(K\ge2C_0\) ensures \((4m)^{C_0}\le X/2\); the condition \(K\ge120\) ensures \((4m)^7\le (X/2)^{1/3}\). The bounds \(K\ge 400C_r/c_r\) and \(L\ge2(200C_r/c_r)^2\) make the error factor at \(Y=X/2\) at most \(1/100\), because \(K\ge 400C_r/c_r\) forces the first exponential term \(C_r e^{-c_r\log(X/2)/\log(4m)}\le 1/200\) and \(L\ge2(200C_r/c_r)^2\) forces the second exponential term \(C_r e^{-c_r\sqrt{\log(X/2)}}\le 1/200\). The interval hypothesis then gives a lower bound of the form
\[
\gamma (4m)^{-6}\frac{X/2}{\log(X/2)}
\]
for the relevant progression count. Since \(\log X\ge L\ge1600/\gamma\), one has \(\log X\le \gamma X^{1/20}/2\), and since \(K\log(4m)\le\log X\) with \(K\ge120\), one has \((4m)^6\le X^{1/20}\). Combining these estimates and using
\[
X^{9/10}\,X^{1/20}\,X^{1/20}=X
\]
yields the asserted \(X^{9/10}\) lower bound. The inclusion of the relevant interval count into the cumulative count \(\operatorname{PP}_{m,a}(X)\) passes the lower bound to the cardinality appearing in the theorem.

Finally, given \(\varepsilon\in(0,1)\), choose
\[
x_0=\exp\!\left(\max\!\left(12K+1,\frac{6L}{\varepsilon}\right)\right).
\]
For \(x\ge x_0\) one has \(\log x\ge12K+1\) and \(\log x\ge6L/\varepsilon\). The first logarithmic hypothesis in the theorem implies \(K\log(4m_0)\le\log X\): indeed, for \(m_0\ge3\),
\[
\log(4m_0)\le3\log m_0,
\]
and \(12K\le(\log x)^2\), so
\[
K\log(4m_0)\le \frac14(\log x)^2\log m_0\le\log X.
\]
The second logarithmic hypothesis implies \(L\le\log X\), because
\[
x^{\varepsilon/6}
=
\exp\!\left(\frac{\varepsilon}{6}\log x\right)
\ge e^L,
\]
and \(e^L\ge L\). Thus the counting estimate applies and gives
\[
X^{9/10}\le \#\operatorname{PP}_{m_0,a_0}(X),
\]
as required.
