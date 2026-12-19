---
module: "src/Formalism/SizeWindowBrackets/SlopeExcessBoundExponentZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module introduces the auxiliary function \(\phi\), an error term, and a conclusion predicate, and then records a chain of named propositional properties. The central idea is to organize elementary inequalities controlling a quantity \(s-\mu\) by a logarithmic main term plus \(7b\): monotonicity and splitting estimates for \(\phi\), sharp constants for the parameter \(\delta\), logarithmic power estimates, window bounds, a weighted-mean family bound, and finally an entropy-type bound for weighted-mean data. The module is statement-only: every named property below is introduced as a definition of a proposition and is not proved in this module.

All logarithms are natural logarithms, and \(\sqrt{\phantom{x}}\) denotes the real square root.

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.phi -->
**Definition 1 (The phi function).** For real \(H,u\), define
\[
\phi(H,u)=u\log\left(1+\frac Hu\right),
\]
with \(\phi(H,0)=0\).

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ErrF -->
**Definition 2 (The error term).** For real \(\delta,u,H,\eta,e\), set
\[
\mathcal E(\delta,u,H,\eta,e)
=(1-\delta)^{-1}\bigl(4\phi(H,u)+(\eta+4\sqrt e)H\bigr).
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ConclF -->
**Definition 3 (The conclusion predicate).** For real \(s,\mu,\ell,\delta,u,H,\eta,e\), the predicate
\[
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e)
\]
means
\[
s-\ell-\mathcal E(\delta,u,H,\eta,e)\le \mu.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiStrictMono -->
**Definition 4 (Strict monotonicity of phi in its second argument).** For every \(H>0\), the function \(u\mapsto\phi(H,u)\) is strictly increasing on \([0,\infty)\).

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiMono -->
**Definition 5 (Monotonicity of phi in its second argument).** For every \(H\ge0\), the function \(u\mapsto\phi(H,u)\) is increasing on \([0,\infty)\).

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiMax -->
**Definition 6 (Phi is bounded by its value at the maximum).** For all real \(H,u,b\) with \(H\ge0\) and \(u\ge0\),
\[
\phi(H,u)\le \phi(H,\max(u,b)).
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiBelow -->
**Definition 7 (Two upper bounds for phi).** For all real \(H,u,b\) with \(H\ge0\), \(u\ge0\), and \(u\le b\),
\[
\phi(H,u)\le \phi(H,b)
\quad\text{and}\quad
\phi(H,u)\le \phi(H,b)+b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiSplit -->
**Definition 8 (A splitting inequality for phi).** For all real \(H,u,c\) with \(H\ge0\), \(u\ge0\), and \(c>0\),
\[
\phi(H,u)\le u\log\left(1+\frac Hc\right)+c\exp(-1).
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ConclFMono -->
**Definition 9 (Monotonicity of the conclusion predicate in the second argument of phi).** For all real \(s,\mu,\ell,\delta,u,u',H,\eta,e\), if \(\delta<1\), \(H\ge0\), \(0\le u\le u'\), and
\[
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
then
\[
\mathcal C(s,\mu,\ell,\delta,u',H,\eta,e).
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.EtaHH -->
**Definition 10 (A bound for the product of eta and H).** For all real \(\sigma,b,H,\eta,e,e_0,d_e,C_1\), if
\[
\sigma>0,\quad H\ge0,\quad H\le \frac b\sigma,\quad
\eta\le 5\sigma+C_1\sqrt{d_e},\quad e\le2e_0,
\]
and
\[
C_1\sqrt{d_e}+4\sqrt{2e_0}\le \sigma,
\]
then
\[
(\eta+4\sqrt e)H\le 6b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.EtaHHSharp -->
**Definition 11 (Sharp form of the eta-H bound).** For all real \(\sigma,b,e_0,d_e,C_1\) with \(\sigma>0\) and \(b>0\),
\[
\bigl(5\sigma+C_1\sqrt{d_e}+4\sqrt{2e_0}\bigr)\frac b\sigma\le 6b
\]
if and only if
\[
C_1\sqrt{d_e}+4\sqrt{2e_0}\le \sigma.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.SmallE -->
**Definition 12 (A smallness consequence for e).** For all real \(\sigma,e_0\), if
\[
4\sqrt{2e_0}\le \sigma\le 2,
\]
then
\[
2e_0\le \frac14.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.DelConst -->
**Definition 13 (Constants for small delta).** For every real \(\delta<1\),
\[
(1-\delta)^{-1}4\le 5
\iff
\delta\le \frac15,
\]
and
\[
(1-\delta)^{-1}6\le 7
\iff
\delta\le \frac17.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.Line1 -->
**Definition 14 (First line bound).** For all real \(s,\mu,\ell,\delta,u,H,\eta,e,b\), if
\[
\delta\le \frac17,\quad b\ge0,\quad H\ge0,\quad u\ge0,\quad
(\eta+4\sqrt e)H\le 6b,
\]
and
\[
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
then
\[
s\le \mu+\ell+5\phi(H,u)+7b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.Line1Max -->
**Definition 15 (First line bound with maximum).** For all real \(s,\mu,\ell,\delta,u,H,\eta,e,b\), if
\[
\delta\le \frac17,\quad b\ge0,\quad H\ge0,\quad u\ge0,\quad
(\eta+4\sqrt e)H\le 6b,
\]
and
\[
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
then
\[
s\le \mu+\ell+5\phi(H,\max(u,b))+7b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.Line1NeedsDel -->
**Definition 16 (Necessity of the delta bound).** For every real \(\delta\) with
\[
\frac17<\delta<1,
\]
there exist real \(s,\mu,\ell,u,H,\eta,e,b\) such that
\[
b>0,\quad H>0,\quad u\ge0,\quad \eta\ge0,\quad \eta\le1,
\]
\[
e\ge0,\quad e\le \frac14,\quad \ell\ge0,\quad s-\mu\le H,
\]
\[
(\eta+4\sqrt e)H\le 6b,
\quad
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
and
\[
\neg\bigl(s\le \mu+\ell+5\phi(H,u)+7b\bigr).
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.LogMax -->
**Definition 17 (Logarithm bound with maximum).** For all real \(\sigma,b,H,u\) with
\[
\sigma>0,\quad b>0,\quad H\ge0,\quad H\le \frac b\sigma,
\]
one has
\[
\log\left(1+\frac{H}{\max(u,b)}\right)
\le
\log\left(1+\frac1\sigma\right).
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.LogPow -->
**Definition 18 (Logarithmic power bound).** For all real \(x,c\) with \(x\ge2\) and \(c\ge0\),
\[
\log(1+x^c)\le (c+1)\log x.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.LogPow4 -->
**Definition 19 (Logarithmic power bound with coefficient 4).** For all real \(x,c\) with \(x\ge2\) and \(c\ge0\),
\[
\log(1+4x^c)\le (c+3)\log x.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiErr -->
**Definition 20 (Phi error bound).** For all real \(u,E,H,b,x,c\), if
\[
x\ge2,\quad c\ge0,\quad b>0,\quad H\ge0,\quad H\le x^c b,
\]
\[
u\ge0,\quad u\le E,\quad b\le E,
\]
then
\[
\phi(H,u)\le E(c+1)\log x.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.FinalLine -->
**Definition 21 (Final line bound).** For all real \(s,\mu,\ell,\delta,u,U,H,\eta,e,b,x,c\), if
\[
x\ge2,\quad c\ge0,\quad b>0,\quad H\ge0,\quad H\le x^c b,
\]
\[
u\ge0,\quad u\le U,\quad \delta\le \frac17,\quad
(\eta+4\sqrt e)H\le 6b,
\]
and
\[
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
then
\[
s\le \mu+\ell+5(c+1)(\log x)(U+b)+7b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFinal -->
**Definition 22 (Corollary to the final line).** For all real
\[
s,\mu,\ell,\delta,u,U,H,\eta,e,e_0,d_e,C_1,b,x,c,
\]
if
\[
x\ge2,\quad c\ge0,\quad b>0,\quad H\ge0,\quad H\le x^c b,
\]
\[
u\ge0,\quad u\le U,\quad \delta\le \frac17,
\]
\[
\eta\le 5x^{-c}+C_1\sqrt{d_e},
\quad
e\le2e_0,
\quad
C_1\sqrt{d_e}+4\sqrt{2e_0}\le x^{-c},
\]
and
\[
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
then
\[
s\le \mu+\ell+5(c+1)(\log x)(U+b)+7b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFinalModel -->
**Definition 23 (Existence of a model satisfying the corollary).** There exist real
\[
s,\mu,\ell,\delta,u,U,H,\eta,e,e_0,d_e,C_1,b,x,c
\]
such that
\[
2\le x,\quad 0\le c,\quad 0<b,\quad 0<H,\quad H\le x^c b,
\]
\[
0<u,\quad u\le U,\quad 0<\delta\le \frac17,\quad
0<d_e,\quad 0<e_0,\quad 0<C_1,\quad x^{-c}\le \frac1{20},
\]
\[
\eta=5x^{-c}+C_1\sqrt{d_e},
\quad
e=2e_0,
\quad
e\le \frac14,
\quad
C_1\sqrt{d_e}+4\sqrt{2e_0}\le x^{-c},
\]
\[
0\le \ell,\quad s-\mu\le H,\quad
s-\ell-\mathcal E(\delta,u,H,\eta,e)=\mu.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundInB -->
**Definition 24 (Window bound in b).** For all real
\[
s,\mu,\ell,k,\delta,u,c_U,\mathcal W,H,\eta,e,b,x,c,
\]
if
\[
x\ge2,\quad c\ge0,\quad b>0,\quad H\ge0,\quad H\le x^c b,
\]
\[
u\ge0,\quad u\le c_U\mathcal W,\quad \delta\le \frac1{20},
\]
\[
(\eta+4\sqrt e)H\le 6b,
\quad
\ell\le k,
\quad
k\le \frac b5,
\]
and
\[
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
then
\[
s\le \mu+5(c+3)c_U(\log x)\mathcal W+7b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundInW -->
**Definition 25 (Window bound in W).** For all real
\[
s,\mu,\ell,k,\delta,u,c_U,\mathcal W,H,\eta,e,b,x,c,
\]
if
\[
x\ge2,\quad c\ge0,\quad b>0,\quad H\ge0,\quad H\le x^c b,
\]
\[
u\ge0,\quad u\le c_U\mathcal W,\quad \delta\le \frac17,
\]
\[
(\eta+4\sqrt e)H\le 6b,
\quad
\ell\le k,
\quad
k\le \mathcal W,
\quad
b\le \mathcal W,
\]
and
\[
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
then
\[
s\le \mu+\bigl(5(c+1)(c_U+1)+2\bigr)(\log x)\mathcal W+7b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundSizes -->
**Definition 26 (Window bound in size parameters).** For all real
\[
s,\mu,\ell,k,\delta,u,c_U,n_T,a,\Lambda,m_{B_0},\mathrm{Loss},H,\eta,e,b,x,c,
\]
if
\[
x\ge2,\quad c\ge0,\quad b>0,\quad H\ge0,\quad H\le x^c b,
\]
\[
u\ge0,\quad a=xb,\quad 1\le n_T,\quad 1\le \Lambda,
\quad 0\le m_{B_0},\quad 0\le \mathrm{Loss},
\]
\[
u\le c_U\bigl(n_T a\Lambda+m_{B_0}+\mathrm{Loss}\bigr),
\quad
\delta\le \frac17,
\]
\[
(\eta+4\sqrt e)H\le 6b,
\quad
\ell\le k,
\quad
k\le b,
\]
and
\[
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
then
\[
s\le \mu+\bigl(5(c+1)(c_U+1)+2\bigr)(\log x)
\bigl(n_T a\Lambda+m_{B_0}+\mathrm{Loss}\bigr)+7b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundSharp -->
**Definition 27 (Sharp window bound).** For all real
\[
s,\mu,\delta,u,c_U,\mathcal W,H,\eta,e,b,x,c,
\]
if
\[
x\ge2,\quad c\ge0,\quad b>0,\quad H\ge0,\quad H\le x^c b,
\]
\[
u\ge0,\quad u\le c_U\mathcal W,\quad \delta\le \frac17,
\]
\[
(\eta+4\sqrt e)H\le 6b,
\quad
b\le \mathcal W,
\]
and
\[
\mathcal C(s,\mu,0,\delta,u,H,\eta,e),
\]
then
\[
s\le \mu+5(c+1)(c_U+1)(\log x)\mathcal W+7b.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundNeedsK -->
**Definition 28 (The window bound needs the logarithmic index).** For every real \(C,c\) with \(c>0\), there exist real
\[
s,\mu,\ell,k,\delta,u,\mathcal W,H,\eta,e,b,x
\]
such that
\[
2\le x,\quad 0<b,\quad 0<H,\quad H\le x^c b,
\]
\[
0\le u,\quad u\le \mathcal W,\quad b\le \mathcal W,
\quad
0\le \delta\le \frac1{20},
\]
\[
0\le \eta,\quad 0\le e\le \frac14,
\quad
(\eta+4\sqrt e)H\le 6b,
\]
\[
0\le \ell,\quad \ell\le k,\quad s-\mu\le H,
\quad
\mathcal C(s,\mu,\ell,\delta,u,H,\eta,e),
\]
and
\[
\neg\bigl(s\le \mu+C(\log x)\mathcal W+7b\bigr).
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundNeedsKNotSharp -->
**Definition 29 (A non-sharp window bound implies failure of the conclusion).** For all real
\[
s,\mu,\delta,u,\mathcal W,H,\eta,e,b,x,c,C,
\]
if
\[
x\ge2,\quad c\ge0,\quad b>0,\quad H\ge0,\quad H\le x^c b,
\]
\[
u\ge0,\quad u\le \mathcal W,\quad \delta\le \frac17,
\]
\[
(\eta+4\sqrt e)H\le 6b,
\quad
b\le \mathcal W,
\quad
10(c+1)\le C,
\]
and
\[
\neg\bigl(s\le \mu+C(\log x)\mathcal W+7b\bigr),
\]
then
\[
\neg\mathcal C(s,\mu,0,\delta,u,H,\eta,e).
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.SlopeExcessBoundExponentZero -->
**Definition 30 (Slope excess bound in the exponent-zero case).** For all real
\[
s,\mu,\mathcal W,H,b,x,C,
\]
if
\[
x\ge2,\quad b>0,\quad \mathcal W\ge0,\quad C\ge0,
\quad
H\le x^0 b,
\quad
s-\mu\le H,
\]
then
\[
s\le \mu+C(\log x)\mathcal W+7b.
\]

For the weighted-mean family statement we use the following imported notation. For a finite type \(\iota\), a weight function \(d:\iota\to\mathbb R\), and \(X:\iota\to\mathbb R\),
\[
\operatorname{wmean}(d,X)
=
\frac{\sum_{u\in\iota} d(u)X(u)}{\sum_{u\in\iota} d(u)}.
\]
For a finite nonempty type \(\iota\),
\[
\operatorname{umax}(X)=\max_{u\in\iota} X(u).
\]
Set
\[
s_F(d,\mu_N,h)=\operatorname{wmean}\bigl(d,\,u\mapsto \mu_N(u)-h(u)\bigr),
\]
and
\[
u_F(d,\mu_{\max,N},\mu_N,h)
=
\operatorname{umax}\bigl(u\mapsto \mu_{\max,N}(u)-h(u)\bigr)
-
s_F(d,\mu_N,h).
\]
The relation
\[
\operatorname{Slopes2ge}(\mu_{\max,N},\mu_N,\mu_{\max,M},\mu_M,dr,BE,Sg_0)
\]
means that
\[
\forall u,\quad
\mu_{\max,N}(u)\le \mu_{\max,M}(u)+Sg_0-dr(u),
\]
and
\[
\forall u,\quad
\bigl(\mu_M(u)+Sg_0-dr(u)\bigr)-BE(u)\le \mu_N(u).
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFamily -->
**Definition 31 (Weighted-mean family bound).** Let \(\iota\) be a finite nonempty type. For all functions
\[
d,\mu_{\max,N},\mu_N,\mu_{\max,M},\mu_M,h,dr,BE:\iota\to\mathbb R
\]
and all real \(Sg_0,A,A',V,\mu,\delta,H,\eta,e,b,x,c\), suppose that
\[
d(u)>0,\quad dr(u)\ge0,\quad \mu_N(u)\le \mu_{\max,N}(u)
\quad\text{for all }u,
\]
that
\[
\operatorname{Slopes2ge}(\mu_{\max,N},\mu_N,\mu_{\max,M},\mu_M,dr,BE,Sg_0)
\]
holds, that
\[
\mu_{\max,M}(u)\le A,\quad -A'\le \mu_M(u)
\quad\text{for all }u,
\]
and that
\[
|h(u)-h(u')|\le V
\quad\text{for all }u,u'.
\]
Assume also
\[
x\ge2,\quad c\ge0,\quad b>0,\quad H\ge0,\quad H\le x^c b,
\]
\[
\delta\le \frac17,\quad
(\eta+4\sqrt e)H\le 6b,
\]
and
\[
\mathcal C\bigl(s_F(d,\mu_N,h),\mu,\log|\iota|,\delta,
u_F(d,\mu_{\max,N},\mu_N,h),H,\eta,e\bigr).
\]
Then
\[
s_F(d,\mu_N,h)
\le
\mu+\log|\iota|
+5(c+1)(\log x)
\bigl(A+A'+V+\operatorname{wmean}(d,dr+BE)+b\bigr)
+7b.
\]

For the entropy statement we use the following weighted-mean datum. Let \(U_0\) be a finite set, let \(\{W(u_0)\}_{u_0\in U_0}\) be a family of finite nonempty sets indexed by \(U_0\), let \(\mathrm{Top}\) be a finite set, and let \(m,f\in\mathbb N\). Write \(I_m=\{0,\dots,m-1\}\) and \(I_f=\{0,\dots,f-1\}\). A datum \(D\) consists of real numbers
\[
D_x,D_\varepsilon,D_a,D_b,D_{b'},D_k,D_L,D_{L_a},D_{B_0},D_{N_c},
D_\gamma,D_{LpL},D_v,D_{\lg},D_{\log\Gamma},
D_{\delta_{\mathrm{bar}}},D_{\eta_{\mathrm{bar}}},D_{e_{\mathrm{bar}}},
\]
functions
\[
D_{a_T}:\mathrm{Top}\to\mathbb R,
\quad
D_w:U_0\times I_m\times I_f\to\mathbb R,
\]
for each \(u_0\in U_0\), functions
\[
D_d(u_0,\cdot),D_T(u_0,\cdot),D_{\mu_N}(u_0,\cdot),D_{\mu_{\max,N}}(u_0,\cdot),D_h(u_0,\cdot),D_{\mu_M}(u_0,\cdot),D_{\mu_{\max,M}}(u_0,\cdot):
W(u_0)\to\mathbb R,
\]
\[
D_{EeJ}(u_0,\cdot,\cdot):W(u_0)\times I_m\to\mathbb R,
\]
and
\[
D_{\mu_{CC}},D_{\mu_{\min,CC}},D_{Fo},D_{Ga},D_{Ta},D_{ASK},D_{IO},
D_{HH},D_\delta,D_\eta,D_e:U_0\to\mathbb R.
\]
A constant package \(K\) consists of real constants
\[
K_{cDiv},K_{eDiv},K_{cE},K_{cH},K_{cCount},K_{cSlope},
K_{cSl1},K_{cLoss},K_{eLoss},K_{cHH}.
\]
For such a datum \(D\), define
\[
s_D(u_0)
=
\operatorname{wmean}\bigl(D_d(u_0),\,
u\mapsto D_{\mu_N}(u_0,u)-D_h(u_0,u)\bigr),
\]
and
\[
u_{F,D}(u_0)
=
\max_{u\in W(u_0)}
\bigl(D_{\mu_{\max,N}}(u_0,u)-D_h(u_0,u)\bigr)
-
s_D(u_0).
\]
The Hida setting for \(D\) relative to \(K\) consists of the conditions
\[
D_x>0,\quad D_b>0,\quad D_a\ge0,\quad D_{b'}\ge0,
\quad D_k>0,\quad D_v>0,\quad f>0,
\]
\[
D_{a_T}(t)\ge0\ \text{for all }t,\quad
D_w(u_0,j,\rho)>0\ \text{for all }u_0,j,\rho,
\]
\[
D_d(u_0,u)>0,\quad D_T(u_0,u)>0,\quad
D_{\mu_N}(u_0,u)\le D_{\mu_{\max,N}}(u_0,u)
\ \text{for all }u_0,u,
\]
\[
K_{cSl1}\ge0,\quad
D_{\delta_{\mathrm{bar}}}<1,\quad
D_{\eta_{\mathrm{bar}}}\ge0,\quad
D_{e_{\mathrm{bar}}}\ge0,\quad
D_{e_{\mathrm{bar}}}\le \frac14.
\]
The slope inequality for \(D\) states that for every \(u_0\), if
\[
0\le D_\delta(u_0)<1,\quad
0\le D_\eta(u_0),\quad
0\le D_e(u_0)\le \frac14,
\]
\[
s_D(u_0)-D_{\mu_{\min,CC}}(u_0)\le D_{HH}(u_0),
\quad
0<D_{HH}(u_0),
\]
then
\[
s_D(u_0)-\log|W(u_0)|
-\frac{1}{1-D_\delta(u_0)}
\Bigl(
4u_{F,D}(u_0)\log\left(1+\frac{D_{HH}(u_0)}{u_{F,D}(u_0)}\right)
+
\bigl(D_\eta(u_0)+4\sqrt{D_e(u_0)}\bigr)D_{HH}(u_0)
\Bigr)
\le
D_{\mu_{CC}}(u_0).
\]
The \(HH\)-bound for \(D\) relative to \(K\) states that for every \(u_0\),
\[
s_D(u_0)-D_{\mu_{\min,CC}}(u_0)\le D_{HH}(u_0),
\quad
0<D_{HH}(u_0),
\quad
D_{HH}(u_0)\le D_x^{K_{cHH}}D_b.
\]
The parameter bounds for \(D\) state that for every \(u_0\),
\[
0\le D_\delta(u_0)\le D_{\delta_{\mathrm{bar}}},
\quad
0\le D_\eta(u_0)\le D_{\eta_{\mathrm{bar}}},
\quad
0\le D_e(u_0)\le D_{e_{\mathrm{bar}}}.
\]

<!-- lean: Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.EntropyBound -->
**Definition 32 (Entropy bound).** Let \(D\) be a weighted-mean datum and \(K\) a constant package as above. The entropy bound asserts the following implication. If \(D\) satisfies the Hida setting, the slope inequality, the \(HH\)-bound relative to \(K\), and the parameter bounds, and if
\[
D_{\delta_{\mathrm{bar}}}\le \frac17,
\qquad
\bigl(D_{\eta_{\mathrm{bar}}}+4\sqrt{D_{e_{\mathrm{bar}}}}\bigr)
D_x^{K_{cHH}}\le 6,
\]
then for every \(u_0\),
\[
s_D(u_0)
\le
D_{\mu_{CC}}(u_0)+\log|W(u_0)|
+5\Bigl(
u_{F,D}(u_0)
\log\left(1+\frac{D_{HH}(u_0)}{u_{F,D}(u_0)}\right)
\Bigr)
+7D_b.
\]
