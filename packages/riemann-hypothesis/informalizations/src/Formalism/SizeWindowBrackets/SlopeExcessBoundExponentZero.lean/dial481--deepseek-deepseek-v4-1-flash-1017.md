---
module: "src/Formalism/SizeWindowBrackets/SlopeExcessBoundExponentZero.lean"
declarations: ["Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.phi", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ErrF", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ConclF", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiMax", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiBelow", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiSplit", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ConclFMono", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.EtaHH", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.EtaHHSharp", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.SmallE", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.DelConst", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.Line1", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.Line1Max", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.Line1NeedsDel", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.LogMax", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.LogPow", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.LogPow4", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiErr", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.FinalLine", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFinal", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFinalModel", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundInB", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundInW", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundSizes", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundSharp", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundNeedsK", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundNeedsKNotSharp", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.SlopeExcessBoundExponentZero", "Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFamily"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4bea4978c478795ea80e7959d28a62d74dae6975f0b259a43bc3726ed0a9a891", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 32, "undecided": 3, "verified": 29, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas`, opens `Real`, and lies in a `noncomputable` section. All declarations listed below are definitions; there are no theorem or instance declarations. In the formulas, $\log$, $\sqrt{\ }$, and $\exp$ mean real logarithm, real square root, and real exponential. Real exponentiation $x^c$ is used with real exponent $c$. The notation $\#A$ denotes the cardinality of a finite type $A$, coerced to a real number. The notation $(1-\delta)^{-1}$ denotes real inverse.

Except in D31 and D32, all quantified variables are real numbers.

## D1. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.phi`

This defines the function

$$
\phi(H,u)=u\log\left(1+\frac Hu\right),
$$

with both arguments $H,u$ real and explicit.

## D2. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ErrF`

This defines the real-valued function

$$
\operatorname{ErrF}(\delta,u,H,\eta,e)
=(1-\delta)^{-1}\left(4\phi(H,u)+(\eta+4\sqrt e)H\right),
$$

with real arguments $\delta,u,H,\eta,e$ in that order.

## D3. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ConclF`

This defines, for real arguments $s,\mu,\mathrm{logI},\delta,u,H,\eta,e$, the proposition

$$
\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e)
\quad:\Longleftrightarrow\quad
s-\mathrm{logI}-\operatorname{ErrF}(\delta,u,H,\eta,e)\le \mu.
$$

## D4. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiStrictMono`

This is the proposition that for every real $H$ with $0<H$, the function $u\mapsto\phi(H,u)$ is strictly increasing on the interval $[0,\infty)$. Equivalently, for all $x,y\ge0$ with $x<y$, one has $\phi(H,x)<\phi(H,y)$.

## D5. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiMono`

This is the proposition that for every real $H$ with $0\le H$, the function $u\mapsto\phi(H,u)$ is monotone on $[0,\infty)$. Equivalently, for all $0\le x\le y$, one has $\phi(H,x)\le\phi(H,y)$.

## D6. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiMax`

This is the proposition that for all real $H,u,b$, if $0\le H$ and $0\le u$, then

$$
\phi(H,u)\le \phi(H,\max(u,b)).
$$

## D7. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiBelow`

This is the proposition that for all real $H,u,b$, if $0\le H$, $0\le u$, and $u\le b$, then both

$$
\phi(H,u)\le \phi(H,b)
\qquad\text{and}\qquad
\phi(H,u)\le \phi(H,b)+b.
$$

## D8. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiSplit`

This is the proposition that for all real $H,u,c$, if $0\le H$, $0\le u$, and $0<c$, then

$$
\phi(H,u)\le u\log\left(1+\frac Hc\right)+c\exp(-1).
$$

## D9. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.ConclFMono`

This is the proposition that for all real $s,\mu,\mathrm{logI},\delta,u,u',H,\eta,e$, if

$$
\delta<1,\qquad 0\le H,\qquad 0\le u,\qquad u\le u',
$$

and $\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e)$ holds, then

$$
\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u',H,\eta,e)
$$

also holds.

## D10. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.EtaHH`

This is the proposition that for all real $sg,b,H,\eta,e,e_0,de,C_1$, if

$$
0<sg,\qquad 0\le H,\qquad H\le \frac b{sg},
$$

$$
\eta\le 5sg+C_1\sqrt{de},\qquad e\le 2e_0,
$$

and

$$
C_1\sqrt{de}+4\sqrt{2e_0}\le sg,
$$

then

$$
(\eta+4\sqrt e)H\le 6b.
$$

## D11. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.EtaHHSharp`

This is the proposition that for all real $sg,b,e_0,de,C_1$, if $0<sg$ and $0<b$, then

$$
\left(\left(5sg+C_1\sqrt{de}+4\sqrt{2e_0}\right)\frac b{sg}\le 6b\right)
\quad\Longleftrightarrow\quad
C_1\sqrt{de}+4\sqrt{2e_0}\le sg.
$$

## D12. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.SmallE`

This is the proposition that for all real $sg,e_0$, if

$$
4\sqrt{2e_0}\le sg
\qquad\text{and}\qquad
sg\le 2,
$$

then

$$
2e_0\le \frac14.
$$

## D13. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.DelConst`

This is the proposition that for every real $\delta$, if $\delta<1$, then both equivalences hold:

$$
(1-\delta)^{-1}\cdot4\le5
\quad\Longleftrightarrow\quad
\delta\le \frac15,
$$

and

$$
(1-\delta)^{-1}\cdot6\le7
\quad\Longleftrightarrow\quad
\delta\le \frac17.
$$

## D14. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.Line1`

This is the proposition that for all real $s,\mu,\mathrm{logI},\delta,u,H,\eta,e,b$, if

$$
\delta\le\frac17,\quad 0\le b,\quad 0\le H,\quad 0\le u,
$$

$$
(\eta+4\sqrt e)H\le6b,
$$

and $\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e)$ holds, then

$$
s\le \mu+\mathrm{logI}+5\phi(H,u)+7b.
$$

## D15. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.Line1Max`

This is the proposition that for all real $s,\mu,\mathrm{logI},\delta,u,H,\eta,e,b$, under the same hypotheses as D14, one has

$$
s\le \mu+\mathrm{logI}+5\phi(H,\max(u,b))+7b.
$$

## D16. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.Line1NeedsDel`

This is the proposition that for every real $\delta$, if

$$
\frac17<\delta
\qquad\text{and}\qquad
\delta<1,
$$

then there exist real $s,\mu,\mathrm{logI},u,H,\eta,e,b$ such that all of the following hold:

$$
0<b,\quad 0<H,\quad 0\le u,\quad 0\le \eta,\quad \eta\le1,\quad 0\le e,\quad e\le\frac14,
$$

$$
0\le \mathrm{logI},\quad s-\mu\le H,\quad (\eta+4\sqrt e)H\le6b,
$$

$$
\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e),
$$

and

$$
\neg\left(s\le \mu+\mathrm{logI}+5\phi(H,u)+7b\right).
$$

## D17. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.LogMax`

This is the proposition that for all real $sg,b,H,u$, if

$$
0<sg,\qquad 0<b,\qquad 0\le H,\qquad H\le \frac b{sg},
$$

then

$$
\log\left(1+\frac H{\max(u,b)}\right)
\le
\log\left(1+\frac1{sg}\right).
$$

## D18. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.LogPow`

This is the proposition that for all real $x,c$, if $2\le x$ and $0\le c$, then

$$
\log(1+x^c)\le (c+1)\log x.
$$

## D19. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.LogPow4`

This is the proposition that for all real $x,c$, if $2\le x$ and $0\le c$, then

$$
\log(1+4x^c)\le (c+3)\log x.
$$

## D20. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.PhiErr`

This is the proposition that for all real $u,E,H,b,x,c$, if

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0\le H,\quad H\le x^c b,\quad 0\le u,\quad u\le E,\quad b\le E,
$$

then

$$
\phi(H,u)\le E\bigl((c+1)\log x\bigr).
$$

## D21. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.FinalLine`

This is the proposition that for all real $s,\mu,\mathrm{logI},\delta,u,U,H,\eta,e,b,x,c$, if

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0\le H,\quad H\le x^c b,\quad 0\le u,\quad u\le U,
$$

$$
\delta\le\frac17,\qquad (\eta+4\sqrt e)H\le6b,
$$

and $\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e)$ holds, then

$$
s\le \mu+\mathrm{logI}+5(c+1)\log x\,(U+b)+7b.
$$

## D22. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFinal`

This is the proposition that for all real

$$
s,\mu,\mathrm{logI},\delta,u,U,H,\eta,e,e_0,de,C_1,b,x,c,
$$

if

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0\le H,\quad H\le x^c b,\quad 0\le u,\quad u\le U,
$$

$$
\delta\le\frac17,
$$

$$
\eta\le 5x^{-c}+C_1\sqrt{de},\qquad e\le 2e_0,
$$

$$
C_1\sqrt{de}+4\sqrt{2e_0}\le x^{-c},
$$

and $\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e)$ holds, then

$$
s\le \mu+\mathrm{logI}+5(c+1)\log x\,(U+b)+7b.
$$

## D23. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFinalModel`

This is the proposition that there exist real

$$
s,\mu,\mathrm{logI},\delta,u,U,H,\eta,e,e_0,de,C_1,b,x,c
$$

such that all of the following hold:

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0<H,\quad H\le x^c b,\quad 0<u,\quad u\le U,
$$

$$
0<\delta,\quad \delta\le\frac17,\quad 0<de,\quad 0<e_0,\quad 0<C_1,
$$

$$
x^{-c}\le\frac1{20},
$$

$$
\eta=5x^{-c}+C_1\sqrt{de},\qquad e=2e_0,\qquad e\le\frac14,
$$

$$
C_1\sqrt{de}+4\sqrt{2e_0}\le x^{-c},
$$

$$
0\le \mathrm{logI},\qquad s-\mu\le H,
$$

and

$$
s-\mathrm{logI}-\operatorname{ErrF}(\delta,u,H,\eta,e)=\mu.
$$

## D24. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundInB`

This is the proposition that for all real

$$
s,\mu,\mathrm{logI},k,\delta,u,c_U,W,H,\eta,e,b,x,c,
$$

if

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0\le H,\quad H\le x^c b,\quad 0\le u,\quad u\le c_UW,
$$

$$
\delta\le\frac1{20},\qquad (\eta+4\sqrt e)H\le6b,\qquad \mathrm{logI}\le k,\qquad k\le\frac b5,
$$

and $\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e)$ holds, then

$$
s\le \mu+5(c+3)c_U\log x\,W+7b.
$$

## D25. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundInW`

This is the proposition that for all real

$$
s,\mu,\mathrm{logI},k,\delta,u,c_U,W,H,\eta,e,b,x,c,
$$

if

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0\le H,\quad H\le x^c b,\quad 0\le u,\quad u\le c_UW,
$$

$$
\delta\le\frac17,\qquad (\eta+4\sqrt e)H\le6b,\qquad \mathrm{logI}\le k,\qquad k\le W,\qquad b\le W,
$$

and $\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e)$ holds, then

$$
s\le \mu+\bigl(5(c+1)(c_U+1)+2\bigr)\log x\,W+7b.
$$

## D26. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundSizes`

This is the proposition that for all real

$$
s,\mu,\mathrm{logI},k,\delta,u,c_U,n_T,a,L,mB_0,\mathrm{Loss},H,\eta,e,b,x,c,
$$

if

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0\le H,\quad H\le x^c b,\quad 0\le u,
$$

$$
a=xb,\quad 1\le n_T,\quad 1\le L,\quad 0\le mB_0,\quad 0\le \mathrm{Loss},
$$

$$
u\le c_U(n_TaL+mB_0+\mathrm{Loss}),
$$

$$
\delta\le\frac17,\qquad (\eta+4\sqrt e)H\le6b,\qquad \mathrm{logI}\le k,\qquad k\le b,
$$

and $\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e)$ holds, then

$$
s\le \mu+\bigl(5(c+1)(c_U+1)+2\bigr)\log x\,(n_TaL+mB_0+\mathrm{Loss})+7b.
$$

## D27. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundSharp`

This is the proposition that for all real

$$
s,\mu,\delta,u,c_U,W,H,\eta,e,b,x,c,
$$

if

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0\le H,\quad H\le x^c b,\quad 0\le u,\quad u\le c_UW,
$$

$$
\delta\le\frac17,\qquad (\eta+4\sqrt e)H\le6b,\qquad b\le W,
$$

and $\operatorname{ConclF}(s,\mu,0,\delta,u,H,\eta,e)$ holds, then

$$
s\le \mu+5(c+1)(c_U+1)\log x\,W+7b.
$$

## D28. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundNeedsK`

This is the proposition that for all real $C,c$, if $0<c$, then there exist real

$$
s,\mu,\mathrm{logI},k,\delta,u,W,H,\eta,e,b,x
$$

such that all of the following hold:

$$
2\le x,\quad 0<b,\quad 0<H,\quad H\le x^c b,\quad 0\le u,\quad u\le W,\quad b\le W,
$$

$$
0\le\delta,\quad \delta\le\frac1{20},\quad 0\le\eta,\quad 0\le e,\quad e\le\frac14,
$$

$$
(\eta+4\sqrt e)H\le6b,\qquad 0\le\mathrm{logI},\qquad \mathrm{logI}\le k,\qquad s-\mu\le H,
$$

$$
\operatorname{ConclF}(s,\mu,\mathrm{logI},\delta,u,H,\eta,e),
$$

and

$$
\neg\left(s\le \mu+C\log x\,W+7b\right).
$$

## D29. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.WindowBoundNeedsKNotSharp`

This is the proposition that for all real

$$
s,\mu,\delta,u,W,H,\eta,e,b,x,c,C,
$$

if

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0\le H,\quad H\le x^c b,\quad 0\le u,\quad u\le W,
$$

$$
\delta\le\frac17,\qquad (\eta+4\sqrt e)H\le6b,\qquad b\le W,\qquad 10(c+1)\le C,
$$

and

$$
\neg\left(s\le \mu+C\log x\,W+7b\right),
$$

then

$$
\neg\,\operatorname{ConclF}(s,\mu,0,\delta,u,H,\eta,e).
$$

## D30. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.SlopeExcessBoundExponentZero`

This is the proposition that for all real $s,\mu,W,H,b,x,C$, if

$$
2\le x,\quad 0<b,\quad 0\le W,\quad 0\le C,\quad H\le x^0b,\quad s-\mu\le H,
$$

then

$$
s\le \mu+C\log x\,W+7b.
$$

## D31. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.CorFamily`

This is a proposition depending on a type $\iota$ in any universe, with a finite type instance and a nonempty instance. The declaration is stated using the reference names `sF`, `uF`, `wmean`, and `Slopes2ge` from `Formalism.LFunctionChainParameters.WeightedMeanLemmas`.

It is the proposition that for every family of real functions

$$
d,\mu_{\max,N},\mu_N,\mu_{\max,M},\mu_M,h,dr,BE:\iota\to\mathbb R
$$

and every collection of real numbers

$$
Sg_0,A,A',V,\mu,\delta,H,\eta,e,b,x,c,
$$

if

$$
\forall u,\ d(u)>0,
$$

$$
\forall u,\ dr(u)\ge0,
$$

$$
\forall u,\ \mu_N(u)\le\mu_{\max,N}(u),
$$

$$
\operatorname{Slopes2ge}(\mu_{\max,N},\mu_N,\mu_{\max,M},\mu_M,dr,BE,Sg_0),
$$

$$
\forall u,\ \mu_{\max,M}(u)\le A,
$$

$$
\forall u,\ -A'\le\mu_M(u),
$$

$$
\forall u,u',\ |h(u)-h(u')|\le V,
$$

$$
2\le x,\quad 0\le c,\quad 0<b,\quad 0\le H,\quad H\le x^c b,
$$

$$
\delta\le\frac17,\qquad (\eta+4\sqrt e)H\le6b,
$$

and

$$
\operatorname{ConclF}\left(
sF(d,\mu_N,h),\mu,\log(\#\iota),\delta,
uF(d,\mu_{\max,N},\mu_N,h),H,\eta,e
\right),
$$

then

$$
sF(d,\mu_N,h)
\le
\mu+\log(\#\iota)
+5(c+1)\log x\left(A+A'+V+\operatorname{wmean}(d,dr+BE)+b\right)
+7b.
$$

## D32. `Formalism.LFunctionChainParameters.PhiMonotonicityLemmas.EntropyBound`

This declaration is made in a section with the following ambient data: a type $U_0$ in `Type` with a finite type instance; a family of types $W:U_0\to \mathrm{Type}$, each $W(u_0)$ finite and nonempty; a type $Top$ in `Type` with a finite type instance; natural numbers $m,f$; a data structure $D$ of type `Data U0 W Top m f`; and constants $C$ of type `Consts`. The parameters $D$ and $C$ are explicit.

`EntropyBound` is the proposition that if

$$
D.\mathrm{HidaSetting}(C),
$$

$$
D.\mathrm{SlopeIneq},
$$

$$
D.\mathrm{HHBound}(C),
$$

$$
D.\mathrm{FParams},
$$

$$
D.delBar\le\frac17,
$$

and

$$
\bigl(D.etaBar+4\sqrt{D.eBar}\bigr)D.x^{C.cHH}\le6,
$$

then for every $u_0:U_0$,

$$
D.s(u_0)
\le
D.muCC(u_0)+\log(\#W(u_0))
+5\left(D.uF(u_0)\log\left(1+\frac{D.HH(u_0)}{D.uF(u_0)}\right)\right)
+7D.b.
$$
