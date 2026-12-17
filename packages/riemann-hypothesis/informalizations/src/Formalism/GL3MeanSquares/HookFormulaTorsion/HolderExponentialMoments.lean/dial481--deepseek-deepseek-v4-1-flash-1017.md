---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/HolderExponentialMoments.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This note presents three results: the log-convexity of exponential moment generating functions, a quantitative tail estimate for the gamma function, and a product formula with a bound for Grassmannian volumes. The first is proved by a weighted Hölder/AM-GM inequality, the second by the gamma recurrence together with elementary logarithmic estimates, and the third by splitting products and comparing factorials.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.log_moment_convexity -->
**Theorem 1 (Log-convexity of exponential moments).** Let \(I\) be a finite set. Let \(w_i\ge 0\) for \(i\in I\) satisfy \(\sum_{i\in I}w_i=1\), and let \(y_i\in\mathbb R\). Define
\[
F(t)=\log\left(\sum_{i\in I}w_i e^{t y_i}\right),\qquad t\in\mathbb R.
\]
Then \(F\) is convex on \(\mathbb R\). Moreover, for all real \(t_0,t\) with \(0<t_0\le t\),
\[
\frac{t}{t_0}F(t_0)\le F(t).
\]

*Proof.* Since \(\sum_i w_i=1\) and all \(w_i\ge0\), at least one \(w_i\) is positive. Hence every sum \(\sum_i w_i e^{t y_i}\) is positive, so \(F(t)\) is well defined for every real \(t\).

The key estimate is the weighted AM-GM inequality: for positive \(a,b\) and weights \(\alpha,\beta>0\) with \(\alpha+\beta=1\),
\[
a^\alpha b^\beta\le \alpha a+\beta b.
\]
Fix real \(s,t\), and put
\[
M_s=\sum_i w_i e^{s y_i},\qquad M_t=\sum_i w_i e^{t y_i}.
\]
Both are positive. Apply the weighted AM-GM inequality to
\[
a=\frac{e^{s y_i}}{M_s},\qquad b=\frac{e^{t y_i}}{M_t}.
\]
Multiplying by \(w_i\ge0\) and summing over \(i\), the right-hand side becomes
\[
\alpha\sum_i w_i\frac{e^{s y_i}}{M_s}
+\beta\sum_i w_i\frac{e^{t y_i}}{M_t}
=\alpha+\beta=1.
\]
Therefore
\[
\sum_i w_i e^{(\alpha s+\beta t)y_i}\le M_s^\alpha M_t^\beta.
\]
Taking logarithms, which is legitimate because \(M_s,M_t>0\), gives
\[
F(\alpha s+\beta t)\le \alpha F(s)+\beta F(t).
\]
The endpoint cases \(\alpha=0\) or \(\beta=0\) are immediate. Thus \(F\) is convex on \(\mathbb R\).

Now let \(0<t_0\le t\). Apply convexity to the points \(t\) and \(0\), with weight \(t_0/t\) on \(t\). This weight lies in \([0,1]\) because \(t_0>0\) and \(t_0\le t\). Hence
\[
F(t_0)\le \frac{t_0}{t}F(t)+\left(1-\frac{t_0}{t}\right)F(0).
\]
Since \(F(0)=\log\left(\sum_i w_i\right)=\log 1=0\), rearrangement gives
\[
\frac{t}{t_0}F(t_0)\le F(t).
\]
The positivity of \(t_0\) is used in this division. This proves the theorem. \(\square\)

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.tail_negligible -->
**Theorem 2 (Negligible gamma tail).** There exists a real constant \(K\) such that for every \(m\in\mathbb N\) and every \(\rho\in\mathbb R\), if \(m\ge2\) and \(K m\log m\le \rho\), then
\[
e^{-\rho/2}\le e^{-m}\frac{\Gamma(m/2)}{2\rho^{m/2}}.
\]

*Proof.* We show that \(K=20\) works.

First we need the lower bound
\[
\Gamma(m/2)\ge \frac12\qquad(m\ge2).
\]
This follows by induction using the functional equation \(\Gamma(x+1)=x\Gamma(x)\). For \(m=2\), \(\Gamma(1)=1\). For \(m=3\),
\[
\Gamma(3/2)=\frac12\Gamma(1/2)=\frac{\sqrt\pi}{2}\ge\frac12.
\]
For \(m\ge4\), write
\[
\frac m2=\frac{m-2}{2}+1.
\]
Since \((m-2)/2\ge1\), the functional equation gives
\[
\Gamma\!\left(\frac m2\right)
=\frac{m-2}{2}\Gamma\!\left(\frac{m-2}{2}\right)
\ge \Gamma\!\left(\frac{m-2}{2}\right)\ge\frac12
\]
by induction. Thus the gamma lower bound holds.

Now assume \(m\ge2\) and \(\rho\ge20m\log m\). Since \(\log m>0\), we have \(\rho>0\). The elementary inequality \(\log z\le z-1\) for \(z>0\), applied to \(z=\rho/(2m)\), gives
\[
\log \rho\le \frac{\rho}{2m}-1+\log(2m).
\]
Multiplying by \(m/2\),
\[
\frac m2\log \rho
\le \frac{\rho}{4}-\frac m2+\frac m2\log2+\frac m2\log m.
\]
Define
\[
E=-m+\frac{\rho}{2}-\frac m2\log \rho.
\]
Using the preceding inequality,
\[
E\ge \frac{\rho}{4}-\frac m2-\frac m2\log2-\frac m2\log m.
\]
Since \(\rho\ge20m\log m\), this yields
\[
E\ge \frac{9m}{2}\log m-\frac m2(1+\log2).
\]
Because \(m\ge2\) and \(\log m\ge\log2>0.69\), it follows that \(E\ge3\). Hence \(e^E\ge E+1\ge4\). Therefore
\[
e^{-\rho/2}4\rho^{m/2}
=e^{-\rho/2}4e^{(m/2)\log\rho}
\le e^{-\rho/2}e^E e^{(m/2)\log\rho}
=e^{-m}.
\]
Thus
\[
e^{-\rho/2}\le \frac{e^{-m}}{4\rho^{m/2}}.
\]
Since \(\Gamma(m/2)\ge1/2\) and \(\rho^{m/2}>0\),
\[
\frac{e^{-m}}{4\rho^{m/2}}
\le e^{-m}\frac{\Gamma(m/2)}{2\rho^{m/2}}.
\]
Combining the last two inequalities gives the required tail estimate. Hence \(K=20\) works, proving existence of such a constant. \(\square\)

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.grassmannian_volume -->
**Theorem 3 (Grassmannian volume formula and bound).** For all \(p,q\in\mathbb N\),
\[
\frac{\prod_{r=0}^{p+q-1}\frac{2\pi^{r+1}}{r!}}
{\left(\prod_{r=0}^{p-1}\frac{2\pi^{r+1}}{r!}\right)
 \left(\prod_{r=0}^{q-1}\frac{2\pi^{r+1}}{r!}\right)}
=
\pi^{pq}\frac{\left(\prod_{r=0}^{p-1}r!\right)\left(\prod_{r=0}^{q-1}r!\right)}
{\prod_{r=0}^{p+q-1}r!},
\]
and
\[
\pi^{pq}\frac{\left(\prod_{r=0}^{p-1}r!\right)\left(\prod_{r=0}^{q-1}r!\right)}
{\prod_{r=0}^{p+q-1}r!}
\le \pi^{pq}.
\]
Empty products are interpreted as \(1\).

*Proof.* For \(N\ge0\), set
\[
A_N=\prod_{r=0}^{N-1}\frac{2\pi^{r+1}}{r!}.
\]
Distributing the product over numerators and denominators gives
\[
A_N=2^N\frac{\prod_{r=0}^{N-1}\pi^{r+1}}{\prod_{r=0}^{N-1}r!}.
\]
We also use the product identity
\[
\prod_{r=0}^{p+q-1}\pi^{r+1}
=
\left(\prod_{r=0}^{p-1}\pi^{r+1}\right)
\left(\prod_{r=0}^{q-1}\pi^{r+1}\right)\pi^{pq}.
\]
Indeed, splitting the product at \(p\), the remaining factors have exponents \(p+\ell+1=p+(\ell+1)\) for \(0\le \ell<q\), producing the factor \(\pi^{pq}\). Substituting the formula for \(A_N\) into \(A_{p+q}/(A_pA_q)\) and cancelling \(2^{p+q}\) and the common \(\pi\)-products yields the displayed equality.

For the inequality, split the factorial product at \(p\):
\[
\prod_{r=0}^{p+q-1}r!
=
\left(\prod_{r=0}^{p-1}r!\right)
\left(\prod_{\ell=0}^{q-1}(p+\ell)!\right).
\]
Since the factorial is nondecreasing and \(\ell\le p+\ell\), we have \(\ell!\le(p+\ell)!\). Therefore
\[
\left(\prod_{r=0}^{p-1}r!\right)\left(\prod_{\ell=0}^{q-1}\ell!\right)
\le
\left(\prod_{r=0}^{p-1}r!\right)\left(\prod_{\ell=0}^{q-1}(p+\ell)!\right)
=
\prod_{r=0}^{p+q-1}r!.
\]
All factorial products are positive, so dividing by \(\prod_{r=0}^{p+q-1}r!\) gives
\[
\frac{\left(\prod_{r=0}^{p-1}r!\right)\left(\prod_{\ell=0}^{q-1}\ell!\right)}
{\prod_{r=0}^{p+q-1}r!}\le1.
\]
Multiplying by \(\pi^{pq}\ge0\) yields the second displayed inequality. \(\square\)
