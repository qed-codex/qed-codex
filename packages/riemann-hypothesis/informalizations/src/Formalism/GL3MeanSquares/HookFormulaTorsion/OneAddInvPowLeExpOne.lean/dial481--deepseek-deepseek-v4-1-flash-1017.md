---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/OneAddInvPowLeExpOne.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

All logarithms below are natural logarithms. The module establishes five quantitative estimates used in genus-mass and volume computations: exact bracket coefficients for a shifted arithmetic progression, a logarithmic mass formula for a product of local factors, two-sided bounds for a power product under a degree restriction, a sharp example showing that the lower bound cannot be uniform without that restriction, and a stability bound for normalized logarithmic ratios of Vandermonde products under row-wise perturbations.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.mass_coefficients -->
**Theorem 1 (Bracket coefficients).** Let \(a,b\in\mathbb N\) with \(a,b\ge1\). Then
\[
\frac1a\sum_{M=a+1}^{a+b-1} M=(b-1)+\frac{b(b-1)}{2a},
\]
and
\[
\frac1a\cdot \frac{b(2a+b-1)}2=b+\frac{b(b-1)}{2a}.
\]

*Proof.* Put \(j=b-1\). The sum is
\[
\sum_{i=1}^{j}(a+i)=aj+\frac{j(j+1)}2.
\]
Since \(j=b-1\), division by \(a\) gives the first identity. The second identity is immediate algebra. \(\square\)

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.log_mass_formula -->
**Theorem 2 (Logarithmic mass formula).** Let \(r,q,s\in\mathbb N\) with \(r,q,s\ge1\). Let \(v>0\), \(\mu>0\), let \(\nu\) be real, and let \(\ell(N)>0\) for every integer \(N\) with \(s+1\le N<s+q\). Suppose
\[
\nu=\mu\prod_{N=s+1}^{s+q-1}
\frac{\left((N-1)!\,(v/\pi)^N\right)^r}{\sqrt{(2v)^r}}\,\ell(N).
\]
Then
\[
\frac1{rs}\log\frac{\nu}{\mu}
=
\left((q-1)+\frac{q(q-1)}{2s}\right)\log\frac{v}{\pi}
+\frac1s\sum_{N=s+1}^{s+q-1}\log((N-1)!)
-\frac{q-1}{2s}\log(2v)
+\frac1{rs}\sum_{N=s+1}^{s+q-1}\log \ell(N).
\]

*Proof.* All factors in the displayed product are positive, because \(v>0\), \(\mu>0\), and \(\ell(N)>0\). Taking logarithms gives, for each \(N\) in the range,
\[
\log\!\left(
\frac{\left((N-1)!\,(v/\pi)^N\right)^r}{\sqrt{(2v)^r}}\,\ell(N)
\right)
=
r\log((N-1)!)
+rN\log\frac v\pi
-\frac r2\log(2v)
+\log \ell(N).
\]
Summing over the \(q-1\) values of \(N\), using Theorem 1 with \(a=s\) and \(b=q\) for the sum of \(N\), and dividing by \(rs\), yields the stated formula. \(\square\)

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.mass_corollary -->
**Theorem 3 (Two-sided power-product bounds).** Let \(F,K\in\mathbb N\) with \(F,K\ge1\) and \(2F\le 2^K\). Let \(T\ge2\), \(X>0\), \(\Gamma\ge1\), \(D_\star>0\), and \(d_\star>0\). Suppose
\[
X^{FK}=\frac{D_\star}{d_\star},
\qquad
X\Gamma^{-2/(FK)}
\le T\le
X\Gamma^{-2/(FK)}\left(1+\frac1{FK}\right).
\]
Put \(\Delta=d_\star(T^K-1)^F\). If real numbers \(L,H\) satisfy
\[
L\le \log X\le H,
\]
then
\[
\frac12 D_\star\Gamma^{-2}\le \Delta\le \mathrm e\,D_\star\Gamma^{-2},
\]
where \(\mathrm e=\exp(1)\), and moreover
\[
\log T\le H+\log2,
\qquad
L-\frac{2\log\Gamma}{FK}\le \log T.
\]

*Proof.* Set
\[
Y=X\Gamma^{-2/(FK)}.
\]
Then \(Y>0\), and from \(X^{FK}=D_\star/d_\star\),
\[
Y^{FK}=X^{FK}\Gamma^{-2}
=\frac{D_\star}{d_\star\Gamma^2},
\]
so
\[
d_\star Y^{FK}=D_\star\Gamma^{-2}.
\]
The hypothesis on \(T\) is \(Y\le T\le Y(1+1/(FK))\).

For the upper bound, \(T^K-1\le T^K\), hence
\[
(T^K-1)^F\le T^{FK}
\le Y^{FK}\left(1+\frac1{FK}\right)^{FK}.
\]
Since \(FK\ge1\),
\[
\left(1+\frac1{FK}\right)^{FK}\le \mathrm e.
\]
Multiplying by \(d_\star\) gives
\[
\Delta\le \mathrm e\,d_\star Y^{FK}
=\mathrm e\,D_\star\Gamma^{-2}.
\]

For the lower bound, \(Y\le T\) implies \(Y^{FK}\le T^{FK}=(T^K)^F\). Also
\[
T^K-1=T^K\left(1-\frac1{T^K}\right).
\]
Because \(T\ge2\) and \(2F\le2^K\),
\[
\frac{F}{T^K}\le \frac{F}{2^K}\le \frac12.
\]
Bernoulli’s inequality gives
\[
\left(1-\frac1{T^K}\right)^F
\ge 1-\frac{F}{T^K}
\ge \frac12.
\]
Therefore
\[
(T^K-1)^F
=(T^K)^F\left(1-\frac1{T^K}\right)^F
\ge \frac{T^{FK}}2
\ge \frac{Y^{FK}}2.
\]
Multiplying by \(d_\star\) yields
\[
\Delta\ge \frac12 d_\star Y^{FK}
=\frac12 D_\star\Gamma^{-2}.
\]

Finally,
\[
\log Y=\log X-\frac{2}{FK}\log\Gamma.
\]
Since \(\Gamma\ge1\), we have \(\log\Gamma\ge0\). From \(Y\le T\),
\[
\log T\ge \log Y
\ge L-\frac{2\log\Gamma}{FK}.
\]
From \(T\le Y(1+1/(FK))\le2Y\),
\[
\log T\le \log2+\log Y
\le \log2+\log X
\le \log2+H.
\]
This completes the proof. \(\square\)

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.corollary_needs_degree -->
**Theorem 4 (The lower bound requires a degree restriction).** For every real \(c>0\), there exist \(F',K'\in\mathbb N\) with \(F',K'\ge1\), and real numbers \(T',X',\Gamma',D',d'\), such that
\[
T'\ge2,\quad X'>0,\quad \Gamma'\ge1,\quad D'>0,\quad d'>0,
\]
\[
X'^{F'K'}=\frac{D'}{d'},
\qquad
X'(\Gamma')^{-2/(F'K')}
\le T'\le
X'(\Gamma')^{-2/(F'K')}\left(1+\frac1{F'K'}\right),
\]
and
\[
d'(T'^{K'}-1)^{F'}<c\,D'(\Gamma')^{-2}.
\]

*Proof.* Choose \(n\in\mathbb N\) with
\[
\left(\frac12\right)^{n+1}<c,
\]
which is possible because the left side tends to \(0\). Set
\[
F'=n+1,\quad K'=1,\quad T'=2,\quad X'=2,\quad \Gamma'=1,\quad D'=2^{n+1},\quad d'=1.
\]
Then \(F',K'\ge1\), \(T'=2\), \(X'>0\), \(\Gamma'=1\), \(D'>0\), and \(d'>0\). Moreover
\[
X'^{F'K'}=2^{n+1}=\frac{D'}{d'},
\]
and
\[
X'(\Gamma')^{-2/(F'K')}=2\le T'=2\le 2\left(1+\frac1{n+1}\right).
\]
Finally,
\[
d'(T'^{K'}-1)^{F'}=(2-1)^{n+1}=1,
\]
while
\[
c\,D'(\Gamma')^{-2}=c\,2^{n+1}>1.
\]
Thus the required strict inequality holds. Hence no positive constant can bound \(d'(T'^{K'}-1)^{F'}\) from below by a fixed multiple of \(D'(\Gamma')^{-2}\) for all data satisfying the remaining hypotheses. \(\square\)

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.joint_variation_bound -->
**Theorem 5 (Joint variation of normalized logarithmic ratios).** Let \(P,Q\in\mathbb N\) with \(P,Q\ge1\). Let \(D_5>0\), \(\mu_5>0\), \(\iota_5>0\), and let \(V\) be real. Let \(u,u'\) be arrays of real sequences \(u_\rho,u'_\rho:\mathbb N\to\mathbb R\) for \(\rho=0,\ldots,P-1\). For a real sequence \(x\), let \(w_Q(x)=\prod_{0\le i<j<Q}(x_i-x_j)\) be the Vandermonde product of order \(Q\), and set
\[
d_Q(x)=\frac{w_Q(x)}{\prod_{i=0}^{Q-1} i!}.
\]
Suppose that for every \(\rho<P\),
\[
w_Q(u_\rho)>0,\qquad w_Q(u'_\rho)>0,
\]
and
\[
\left|\log w_Q(u_\rho)-\log w_Q(u'_\rho)\right|\le V.
\]
Then
\[
\left|
\frac1{PQ}\log\frac{D_5}{\mu_5\iota_5\prod_{\rho=0}^{P-1}d_Q(u_\rho)}
-
\frac1{PQ}\log\frac{D_5}{\mu_5\iota_5\prod_{\rho=0}^{P-1}d_Q(u'_\rho)}
\right|
\le \frac{V}{Q}.
\]

*Proof.* The factorial product \(\prod_{i=0}^{Q-1}i!\) is positive. Since \(w_Q(u_\rho)>0\) and \(w_Q(u'_\rho)>0\), we have \(d_Q(u_\rho)>0\) and \(d_Q(u'_\rho)>0\), and
\[
\log d_Q(x)=\log w_Q(x)-\log\!\left(\prod_{i=0}^{Q-1}i!\right).
\]
Expanding the logarithms of the two quotients, the terms involving \(D_5,\mu_5,\iota_5\) cancel. The difference becomes
\[
-\frac1{PQ}
\left(
\sum_{\rho=0}^{P-1}\log d_Q(u_\rho)
-\sum_{\rho=0}^{P-1}\log d_Q(u'_\rho)
\right).
\]
The constant factorial term cancels in each summand, so
\[
\left|
\sum_{\rho=0}^{P-1}\log d_Q(u_\rho)
-\sum_{\rho=0}^{P-1}\log d_Q(u'_\rho)
\right|
\le
\sum_{\rho=0}^{P-1}
\left|\log w_Q(u_\rho)-\log w_Q(u'_\rho)\right|
\le PV.
\]
Multiplying by \(1/(PQ)\) gives the bound \(V/Q\). \(\square\)
