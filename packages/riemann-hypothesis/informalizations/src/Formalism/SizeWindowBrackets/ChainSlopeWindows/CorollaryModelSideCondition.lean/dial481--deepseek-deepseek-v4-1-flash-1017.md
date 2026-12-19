---
module: "src/Formalism/SizeWindowBrackets/ChainSlopeWindows/CorollaryModelSideCondition.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes two unconditional real-variable results. The main result is the existence of a full set of real parameters satisfying the “final model” constraints: a list of positivity, size, square-root, and error-term inequalities. The central idea is to choose explicit rational and integer witnesses and reduce the only nontrivial remaining inequality to a separate numerical side condition.

All logarithms below are natural logarithms, and \(\sqrt{\cdot}\) denotes the nonnegative real square root. For real \(h,q\), define
\[
\phi(h,q)=q\log\left(1+\frac{h}{q}\right).
\]
For real \(\alpha,\beta,\gamma,\zeta,\theta\), define the error function
\[
\mathcal E(\alpha,\beta,\gamma,\zeta,\theta)
=
\frac{4\phi(\gamma,\beta)+(\zeta+4\sqrt{\theta})\gamma}{1-\alpha}.
\]
The final model condition is the following existential assertion over real numbers: there exist
\[
s,\mu,\ell,\delta,u,U,H,\eta,e,e_0,d,C_1,b,x,c
\]
such that
\[
\begin{aligned}
&2\le x,\quad 0\le c,\quad 0<b,\quad 0<H,\quad H\le x^c b,\quad 0<u,\quad u\le U,\\
&0<\delta,\quad \delta\le \frac17,\quad 0<d,\quad 0<e_0,\quad 0<C_1,\quad x^{-c}\le \frac1{20},\\
&\eta=5x^{-c}+C_1\sqrt d,\quad e=2e_0,\quad e\le \frac14,\\
&C_1\sqrt d+4\sqrt{2e_0}\le x^{-c},\quad 0\le \ell,\quad s-\mu\le H,\\
&(s-\ell)-\mathcal E(\delta,u,H,\eta,e)=\mu.
\end{aligned}
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.corollary_model_side_condition -->
**Theorem 1 (Numerical side condition).** Let
\[
\eta_*=\frac{5}{32}+\frac{3}{192}=\frac{11}{64},
\qquad
e_*=\frac{2}{131072}=\frac{1}{65536}.
\]
Then
\[
1+\mathcal E\left(\frac18,1,32,\eta_*,e_*\right)\le 32.
\]

**Proof.** Since \(e_*=(1/256)^2\), we have \(\sqrt{e_*}=1/256\). Also \(\phi(32,1)=\log 33\). Therefore
\[
\mathcal E\left(\frac18,1,32,\eta_*,e_*\right)
=
\frac{4\log 33+\left(\eta_*+4/256\right)32}{1-1/8}
=
\frac87(4\log 33+6).
\]
Because \(33\le 64=2^6\) and the logarithm is increasing on positive reals,
\[
\log 33\le 6\log 2.
\]
Using the numerical estimate \(\log 2<0.6931471808\), we get
\[
1+\mathcal E\left(\frac18,1,32,\eta_*,e_*\right)
\le
1+\frac87(24\log 2+6)
<
1+\frac87(24\cdot 0.6931471808+6)
<32.
\]
Thus the stated inequality holds. \(\square\)

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.corollary_final_model -->
**Theorem 2 (Existence of final model parameters).** The final model condition holds.

**Proof.** Let
\[
s_*=1+\mathcal E\left(\frac18,1,32,\frac{11}{64},\frac1{65536}\right).
\]
Choose the witnesses
\[
(s,\mu,\ell,\delta,u,U,H,\eta,e,e_0,d,C_1,b,x,c)
=
\left(
s_*,\,0,\,1,\,\frac18,\,1,\,1,\,32,\,\frac{11}{64},\,\frac1{65536},\,
\frac1{131072},\,\frac1{36864},\,3,\,1,\,2,\,5
\right).
\]
We verify the required conditions. We have \(2\le 2\), \(0\le 5\), \(0<1\), and \(0<32\). Also \(2^5=32\), so
\[
H=32\le 2^5\cdot 1=x^c b.
\]
The inequalities \(0<u\), \(u\le U\), \(0<\delta\), \(\delta\le 1/7\), \(0<d\), \(0<e_0\), and \(0<C_1\) are immediate. Moreover \(2^{-5}=1/32\le 1/20\), so \(x^{-c}\le 1/20\).

Since \(\sqrt{1/36864}=1/192\), we have
\[
5x^{-c}+C_1\sqrt d
=
\frac{5}{32}+3\cdot\frac1{192}
=
\frac{11}{64}
=
\eta.
\]
Also \(e=1/65536=2\cdot(1/131072)=2e_0\), and \(e\le 1/4\). Furthermore
\[
C_1\sqrt d+4\sqrt{2e_0}
=
3\cdot\frac1{192}+4\sqrt{\frac{2}{131072}}
=
\frac1{64}+\frac4{256}
=
\frac1{32}
=
x^{-c}.
\]
The condition \(0\le \ell\) holds because \(\ell=1\). By Theorem 1,
\[
s-\mu=s_*=1+\mathcal E\left(\frac18,1,32,\frac{11}{64},\frac1{65536}\right)\le 32=H.
\]
Finally, using \(\ell=1\) and \(\mu=0\),
\[
(s-\ell)-\mathcal E(\delta,u,H,\eta,e)
=
(s_*-1)-\mathcal E\left(\frac18,1,32,\frac{11}{64},\frac1{65536}\right)
=
0
=
\mu.
\]
Hence all conditions of the final model are satisfied. \(\square\)
