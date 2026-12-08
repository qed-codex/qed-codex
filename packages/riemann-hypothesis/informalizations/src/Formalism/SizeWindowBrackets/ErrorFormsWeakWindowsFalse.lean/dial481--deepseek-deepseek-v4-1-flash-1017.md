---
module: "src/Formalism/SizeWindowBrackets/ErrorFormsWeakWindowsFalse.lean"
declarations: ["Formalism.LFunctionChainParameters.LErr.CErr", "Formalism.LFunctionChainParameters.LErr.KBig", "Formalism.LFunctionChainParameters.LErr.ConstsBound", "Formalism.LFunctionChainParameters.LErr.LargeX", "Formalism.LFunctionChainParameters.LErr.LargeXEv", "Formalism.LFunctionChainParameters.LErr.bTx", "Formalism.LFunctionChainParameters.LErr.aTx", "Formalism.LFunctionChainParameters.LErr.XpTx", "Formalism.LFunctionChainParameters.LErr.bpTx", "Formalism.LFunctionChainParameters.LErr.wppTx", "Formalism.LFunctionChainParameters.LErr.XppTx", "Formalism.LFunctionChainParameters.LErr.TextSizesWindows", "Formalism.LFunctionChainParameters.LErr.TextSizes", "Formalism.LFunctionChainParameters.LErr.errorBracketSizeWindows", "Formalism.LFunctionChainParameters.LErr.SizeWindowsOfBracket"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f522278cc4490653ff102bcb131c98b97ed319ace8298e4a1f0f7ae4de97de64", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 11, "verified": 15, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.LFunctionChainParameters.LErr`. It opens `Real`, and also opens `Formalism.RankGapBounds.WeightedMeanData` and `Formalism.LFunctionChainParameters.WeightedSlopeBounds`. Later it opens `Formalism`, `Formalism.D5`, `Formalism.LFunctionChainParameters.characterSumData`, and `Formalism.LFunctionChainParameters.ThickSetMeanBounds`.

All type parameters mentioned below lie in `Type`, not in a higher universe. In the first part of the module the ambient implicit assumptions are: $U0$ is a finite type; $W:U0\to\mathrm{Type}$ is a family with each $W(u0)$ finite and nonempty; $Top$ is a finite type; $m,f$ are natural numbers. These assumptions are part of the implicit parameters of D1–D7. For D9–D11 and D14, the same type assumptions are quantified internally inside the proposition. D22 does not assume $U0$ finite or $W(u0)$ nonempty; it only assumes each $W(u0)$ finite and $Top$ finite.

I write $D.x,D.\varepsilon,D.b,D.a,D.b',D.k,D.L,D.La,D.B0,D.Nc,D.delBar,D.etaBar,D.eBar,D.nT,D.aT,D.ASK$ etc. for the corresponding fields or field-like definitions of a data object $D$. I write $C.cDiv,C.eDiv,C.cE,C.cH,C.cCount,C.cSlope,C.cSl1,C.cLoss,C.eLoss,C.cHH$ for the fields of a constant object $C$. Natural numbers occurring in real expressions are regarded as cast to $\mathbb R$. The symbols $\log,\sqrt{},\exp$ mean `Real.log`, `Real.sqrt`, `Real.exp`. The symbol $\gamma$ denotes `Real.eulerMascheroniConstant`. The reference names $E0$, `PhiSet`, `chC`, `ASK`, `topExcess`, `SizeWindows`, and `LeadingTermTranslateMean` are used as in the reference material.

All listed declarations are definitions, not theorem declarations. They are noncomputable.

## D1. `Formalism.LFunctionChainParameters.LErr.ErrText`

For implicit $U0$ finite, implicit $W:U0\to\mathrm{Type}$ with each $W(u0)$ finite and nonempty, implicit $Top$ finite, implicit $m,f:\mathbb N$, and explicit data $D:\mathrm{Data}(U0,W,Top,m,f)$, `ErrText D` is the real number

$$
D.nT\cdot D.a\cdot\left(1+\frac{m^2}{D.k}\right)
+ m\cdot(D.B0+D.Nc).
$$

Here $m$ in the second term and in $m^2$ is the real coercion of the natural number $m$.

## D2. `Formalism.LFunctionChainParameters.LErr.CErr`

For an explicit constant object $C:\mathrm{Consts}$, `CErr C` is the real number

$$
C.eDiv+C.eLoss+3.
$$

## D3. `Formalism.LFunctionChainParameters.LErr.KBig`

For explicit real parameters $K,cHH,eK$, `KBig K cHH eK` is

$$
200\,(1+K)^2\,(1+cHH)\,(1+eK).
$$

## D4. `Formalism.LFunctionChainParameters.LErr.ConstsBound`

For an explicit $C:\mathrm{Consts}$ and explicit real $K$, `ConstsBound C K` is the proposition consisting of the conjunction

$$
\begin{aligned}
&0\le C.cDiv\land C.cDiv\le K\land
0\le C.cE\land C.cE\le K\land\\
&0\le C.cH\land C.cH\le K\land
0\le C.cCount\land C.cCount\le K\land\\
&0\le C.cSlope\land C.cSlope\le K\land
0\le C.cSl1\land C.cSl1\le K\land\\
&0\le C.cLoss\land C.cLoss\le K\land
0\le C.eDiv\land 0\le C.eLoss\land 0\le C.cHH.
\end{aligned}
$$

## D5. `Formalism.LFunctionChainParameters.LErr.ErrWindows0`

For implicit $U0$ finite, implicit $W:U0\to\mathrm{Type}$ with each $W(u0)$ finite and nonempty, implicit $Top$ finite, implicit $m,f:\mathbb N$, explicit $D:\mathrm{Data}(U0,W,Top,m,f)$, explicit $C:\mathrm{Consts}$, and explicit real parameters $Xpp,eK,K$, `ErrWindows0 D C Xpp eK K` is the proposition

$$
\begin{aligned}
&1\le D.x\land 0<D.\varepsilon\land D.\varepsilon\le 1\land
1\le D.b\land D.x\,D.b\le D.a\land
1\le D.nT\land\\
&m\le D.x^{1/2+D.\varepsilon/2}\land D.x\,m\le D.k\land
0\le eK\land 1\le D.k\land D.k\le D.x^{eK}\land D.k\le D.a\land\\
&0\le D.L\land D.L\le 2D.x^{D.\varepsilon}\land
0\le D.La\land D.La\le 2D.x^{D.\varepsilon}\land\\
&0\le D.b'\land D.k\,D.b'\le D.a\land
0\le Xpp\land Xpp\le D.a\land\\
&(\forall t,\ 0\le D.aT(t)\land D.aT(t)\le 2D.a)\land
0\le D.B0\land 0\le D.Nc\land\\
&(\forall u0,\ \log |W(u0)|\le (D.k-3)\log 2)\land\\
&D.delBar\le 1/2\land 0\le D.etaBar\land 0\le D.eBar\land
\mathrm{ConstsBound}(C,K).
\end{aligned}
$$

Here $m$ is cast to $\mathbb R$, $t$ ranges over $Top$, and $u0$ ranges over $U0$.

## D6. `Formalism.LFunctionChainParameters.LErr.ErrWindows`

With the same implicit and explicit parameters as D5, `ErrWindows D C Xpp eK K` is the conjunction

$$
\mathrm{ErrWindows0}(D,C,Xpp,eK,K)
\land
(D.etaBar+4\sqrt{D.eBar})\,(D.x^{C.cHH}D.b)
\le K\,D.x^{D.\varepsilon}\,(D.nT\,D.a).
$$

## D7. `Formalism.LFunctionChainParameters.LErr.ErrWindowsWeak`

With the same parameters as D5, `ErrWindowsWeak D C Xpp eK K` is

$$
\mathrm{ErrWindows0}(D,C,Xpp,eK,K)
\land D.etaBar\le 1
\land D.eBar\le 1.
$$

## D8. `Formalism.LFunctionChainParameters.LErr.LargeX`

For explicit real parameters $x,\varepsilon,K,cHH,eK$, `LargeX x ε K cHH eK` is the proposition

$$
\log x\le x^\varepsilon
\quad\land\quad
\mathrm{KBig}(K,cHH,eK)\le x^\varepsilon.
$$

## D9. `Formalism.LFunctionChainParameters.LErr.ErrorFormsUnderWindows`

`ErrorFormsUnderWindows` is the proposition that, for every finite type $U0$, every family $W:U0\to\mathrm{Type}$ with each $W(u0)$ finite and nonempty, every finite type $Top$, every $m,f:\mathbb N$, every data $D:\mathrm{Data}(U0,W,Top,m,f)$, every $C:\mathrm{Consts}$, and every real $Xpp,eK,K$, if

$$
\mathrm{ErrWindows}(D,C,Xpp,eK,K)
\quad\text{and}\quad
\mathrm{LargeX}(D.x,D.\varepsilon,K,C.cHH,eK),
$$

then

$$
\mathrm{errorTermWith}(D,C,Xpp)
\le
D.x^{\mathrm{CErr}(C)\,D.\varepsilon}\cdot \mathrm{ErrText}(D).
$$

## D10. `Formalism.LFunctionChainParameters.LErr.ErrorFormsWeakWindowsFalse`

`ErrorFormsWeakWindowsFalse` is the proposition that, for every finite type $U0$, every family $W:U0\to\mathrm{Type}$ with each $W(u0)$ finite and nonempty, every finite type $Top$, every $m,f:\mathbb N$, every data $D:\mathrm{Data}(U0,W,Top,m,f)$, every $C:\mathrm{Consts}$, and every real $Xpp,eK,K$, if

$$
\mathrm{ErrWindowsWeak}(D,C,Xpp,eK,K)
\quad\text{and}\quad
\mathrm{LargeX}(D.x,D.\varepsilon,K,C.cHH,eK),
$$

then

$$
\mathrm{errorTermWith}(D,C,Xpp)
\le
D.x^{\mathrm{CErr}(C)\,D.\varepsilon}\cdot \mathrm{ErrText}(D).
$$

Despite the name, the definition only states this implication; it does not assert falsity.

## D11. `Formalism.LFunctionChainParameters.LErr.TraceTermLeErrorTerm`

`TraceTermLeErrorTerm` is the proposition that, for every finite type $U0$, every family $W:U0\to\mathrm{Type}$ with each $W(u0)$ finite and nonempty, every finite type $Top$, every $m,f:\mathbb N$, every data $D:\mathrm{Data}(U0,W,Top,m,f)$, every $C:\mathrm{Consts}$, and every real $Xpp,eK,K$, if

$$
\mathrm{ErrWindows0}(D,C,Xpp,eK,K)
\quad\text{and}\quad
0\le D.delBar,
$$

then

$$
(D.etaBar+4\sqrt{D.eBar})\,(D.x^{C.cHH}D.b)
\le
\mathrm{errorTermWith}(D,C,Xpp).
$$

## D12. `Formalism.LFunctionChainParameters.LErr.ErrWindowsModel`

`ErrWindowsModel` is the proposition that there exist

$$
D:\mathrm{Data}(\mathrm{Unit},(\lambda\_:\mathrm{Unit}.\mathrm{Unit}),\mathrm{Unit},1,1),
\quad
C:\mathrm{Consts},
\quad
Xpp,eK,K:\mathbb R
$$

such that

$$
\mathrm{ErrWindows}(D,C,Xpp,eK,K),
$$

$$
\mathrm{LargeX}(D.x,D.\varepsilon,K,C.cHH,eK),
$$

$$
0<D.etaBar,
$$

and

$$
C.cDiv=1,\quad C.cE=1,\quad C.cH=1,\quad C.cCount=1,\quad
C.cSlope=1,\quad C.cSl1=1,\quad C.cLoss=1.
$$

## D13. `Formalism.LFunctionChainParameters.LErr.LargeXEv`

`LargeXEv` is the proposition

$$
\forall \varepsilon,K,cHH,eK:\mathbb R,\quad
0<\varepsilon\to
\exists x_0:\mathbb R,\quad
\forall x:\mathbb R,\quad
x_0\le x\to
\mathrm{LargeX}(x,\varepsilon,K,cHH,eK).
$$

## D14. `Formalism.LFunctionChainParameters.LErr.ErrorFormsEventual`

`ErrorFormsEventual` is the proposition

$$
\forall \varepsilon,K,cHH,eK:\mathbb R,\quad
0<\varepsilon\to
\exists x_0:\mathbb R,\quad
\forall \{U0:\mathrm{Type}\}\,[\mathrm{Fintype}\,U0],
$$

$$
\forall \{W:U0\to\mathrm{Type}\}\,[\forall u0,\mathrm{Fintype}(W(u0))]\,
[\forall u0,\mathrm{Nonempty}(W(u0))],
$$

$$
\forall \{Top:\mathrm{Type}\}\,[\mathrm{Fintype}\,Top],\quad
\forall \{m,f:\mathbb N\},
$$

$$
\forall D:\mathrm{Data}(U0,W,Top,m,f),\quad
\forall C:\mathrm{Consts},\quad
\forall Xpp:\mathbb R,
$$

if

$$
D.\varepsilon=\varepsilon,\quad
C.cHH=cHH,\quad
x_0\le D.x,\quad
\mathrm{ErrWindows}(D,C,Xpp,eK,K),
$$

then

$$
\mathrm{errorTermWith}(D,C,Xpp)
\le
D.x^{\mathrm{CErr}(C)\,D.\varepsilon}\cdot \mathrm{ErrText}(D).
$$

## D15. `Formalism.LFunctionChainParameters.LErr.bTx`

For explicit real $x,\varepsilon$, `bTx x ε` is

$$
\exp(x^\varepsilon).
$$

## D16. `Formalism.LFunctionChainParameters.LErr.aTx`

For explicit real $x,\varepsilon$, `aTx x ε` is

$$
x\cdot \mathrm{bTx}(x,\varepsilon)=x\exp(x^\varepsilon).
$$

## D17. `Formalism.LFunctionChainParameters.LErr.XpTx`

For explicit real $x,\varepsilon$, `XpTx x ε` is

$$
\exp\left(x^{\varepsilon/3}\right).
$$

## D18. `Formalism.LFunctionChainParameters.LErr.bpTx`

For explicit real $x,\varepsilon$, `bpTx x ε` is

$$
\frac{\mathrm{aTx}(x,\varepsilon)}{\mathrm{XpTx}(x,\varepsilon)}.
$$

## D19. `Formalism.LFunctionChainParameters.LErr.wppTx`

For explicit real $x,\varepsilon,n$, `wppTx x ε n` is

$$
\frac{\mathrm{bpTx}(x,\varepsilon)}{x\,n}.
$$

## D20. `Formalism.LFunctionChainParameters.LErr.XppTx`

For explicit real $x,\varepsilon,n$, `XppTx x ε n` is

$$
\frac{\mathrm{aTx}(x,\varepsilon)}{\mathrm{wppTx}(x,\varepsilon,n)}.
$$

## D21. `Formalism.LFunctionChainParameters.LErr.TextSizesWindows`

`TextSizesWindows` is the proposition

$$
\forall \varepsilon,e:\mathbb R,\quad
0<\varepsilon\to
\exists x_0:\mathbb R,\quad
\forall x,k,n,lrd:\mathbb R,
$$

if

$$
x_0\le x,\quad
0<k,\quad
k\le x^e,\quad
0<n,\quad
n\le x^e,\quad
lrd\le x^{\varepsilon/3},
$$

then

$$
\begin{aligned}
&1\le x\land
1\le \mathrm{bTx}(x,\varepsilon)\land
\log(\mathrm{bTx}(x,\varepsilon))=x^\varepsilon\land\\
&\log(\mathrm{aTx}(x,\varepsilon))+lrd\le 2x^\varepsilon\land
k\le \mathrm{aTx}(x,\varepsilon)\land
0\le \mathrm{bpTx}(x,\varepsilon)\land\\
&k\,\mathrm{bpTx}(x,\varepsilon)\le \mathrm{aTx}(x,\varepsilon)\land
0\le \mathrm{XppTx}(x,\varepsilon,n)\land
\mathrm{XppTx}(x,\varepsilon,n)\le \mathrm{aTx}(x,\varepsilon).
\end{aligned}
$$

## D22. `Formalism.LFunctionChainParameters.LErr.TextSizes`

For implicit $U0:\mathrm{Type}$, implicit $W:U0\to\mathrm{Type}$ with each $W(u0)$ finite, implicit $Top:\mathrm{Type}$ finite, implicit $m,f:\mathbb N$, explicit $D:\mathrm{Data}(U0,W,Top,m,f)$, explicit $C:\mathrm{Consts}$, and explicit real $Xpp,eK,K,n,lrd$, `TextSizes D C Xpp eK K n lrd` is the conjunction

$$
\begin{aligned}
&D.b=\mathrm{bTx}(D.x,D.\varepsilon)\land
D.a=\mathrm{aTx}(D.x,D.\varepsilon)\land
D.b'=\mathrm{bpTx}(D.x,D.\varepsilon)\land\\
&Xpp=\mathrm{XppTx}(D.x,D.\varepsilon,n)\land
D.L=\log(D.b)\land
D.La=\log(D.a)+lrd\land\\
&0\le lrd\land lrd\le D.x^{D.\varepsilon/3}\land
0<n\land n\le D.x^{eK}\land
D.\varepsilon\le 1\land\\
&1\le D.nT\land
m\le D.x^{1/2+D.\varepsilon/2}\land
D.x\,m\le D.k\land\\
&0\le eK\land 1\le D.k\land D.k\le D.x^{eK}\land\\
&(\forall t,\ 0\le D.aT(t)\land D.aT(t)\le 2D.a)\land\\
&0\le D.B0\land 0\le D.Nc\land\\
&(\forall u0,\ \log |W(u0)|\le (D.k-3)\log 2)\land\\
&D.delBar\le 1/2\land 0\le D.etaBar\land 0\le D.eBar\land\\
&(D.etaBar+4\sqrt{D.eBar})\,(D.x^{C.cHH}D.b)
\le K\,D.x^{D.\varepsilon}\,(D.nT\,D.a)\land\\
&\mathrm{ConstsBound}(C,K).
\end{aligned}
$$

Here $m,n$ are cast to $\mathbb R$ where they occur in real expressions.

## D23. `Formalism.LFunctionChainParameters.LErr.ErrorFormsEventualUnderSizeParameters`

`ErrorFormsEventualUnderSizeParameters` is the proposition

$$
\forall \varepsilon,K,cHH,eK:\mathbb R,\quad
0<\varepsilon\to
\exists x_0:\mathbb R,\quad
\forall \{U0:\mathrm{Type}\}\,[\mathrm{Fintype}\,U0],
$$

$$
\forall \{W:U0\to\mathrm{Type}\}\,[\forall u0,\mathrm{Fintype}(W(u0))]\,
[\forall u0,\mathrm{Nonempty}(W(u0))],
$$

$$
\forall \{Top:\mathrm{Type}\}\,[\mathrm{Fintype}\,Top],\quad
\forall \{m,f:\mathbb N\},
$$

$$
\forall D:\mathrm{Data}(U0,W,Top,m,f),\quad
\forall C:\mathrm{Consts},\quad
\forall Xpp,n,lrd:\mathbb R,
$$

if

$$
D.\varepsilon=\varepsilon,\quad
C.cHH=cHH,\quad
x_0\le D.x,\quad
\mathrm{TextSizes}(D,C,Xpp,eK,K,n,lrd),
$$

then

$$
\mathrm{errorTermWith}(D,C,Xpp)
\le
D.x^{\mathrm{CErr}(C)\,D.\varepsilon}\cdot \mathrm{ErrText}(D).
$$

## D24. `Formalism.LFunctionChainParameters.LErr.errorBracketSizeWindows`

For explicit real $x,\varepsilon$, natural numbers $n,nT,nT2,m$, and real $b,k,aE$, `errorBracketSizeWindows x ε n nT nT2 m b k aE` is the real number

$$
nT\cdot aE\cdot\left(1+\frac{m^2}{k}\right)
+
m\cdot\left(
2n\,m\,b\,x^\varepsilon
+
\frac{nT2\,k\,b\,x^\varepsilon}{n\,(n\,x^{-\varepsilon})}
\right),
$$

where $n,nT,nT2,m$ in the right-hand side are their real coercions. This declaration has no type parameters.

## D25. `Formalism.LFunctionChainParameters.LErr.SizeWindowsOfBracket`

`SizeWindowsOfBracket` is the proposition that, for every real $C,\varepsilon,x$, every natural $n,nT,nT2,m$, every real $b,k,aE,Err0$, if

$$
\mathrm{SizeWindows}(C,\varepsilon,x,n,nT,nT2,m,b,k,aE,Err0),
$$

then

$$
\mathrm{SizeWindows}\bigl(
C,\varepsilon,x,n,nT,nT2,m,b,k,aE,
x^{C\varepsilon}\cdot
\mathrm{errorBracketSizeWindows}(x,\varepsilon,n,nT,nT2,m,b,k,aE)
\bigr).
$$

Here `SizeWindows` is the reference proposition `Formalism.LFunctionChainParameters.ThickSetMeanBounds.SizeWindows`. This declaration has no type parameters.

## D26. `Formalism.LFunctionChainParameters.LErr.LeadingTermGrowthJoint`

Let $H$ be an implicit type in `Type` with an additive commutative group structure, a finite type structure, and decidable equality. `LeadingTermGrowthJoint` is the proposition

$$
\mathrm{LeadingTermTranslateMean}(H)\to
\forall \{W:H\to\mathrm{Type}\}\,[\forall u0,\mathrm{Fintype}(W(u0))]\,
[\forall u0,\mathrm{Nonempty}(W(u0))],
$$

$$
\forall \{Top:\mathrm{Type}\}\,[\mathrm{Fintype}\,Top],\quad
\forall \{m,f:\mathbb N\},
$$

$$
\forall Dd:\mathrm{Data}(H,W,Top,m,f),\quad
\forall C:\mathrm{Consts},\quad
\forall Xpp,eK,K:\mathbb R,
$$

$$
\forall D:\mathrm{ArithData}(H),\quad
\forall N:\mathbb N,\quad
\forall \ell:\mathrm{AddChar}(E0\times H,\mathbb C)\to\mathbb C,
$$

$$
\forall TT,T2:\mathrm{Finset}(H),\quad
\forall a:H\to\mathbb R,\quad
\forall w:H\to\mathrm{Fin}(m)\to E0\times H\to\mathbb R,
$$

$$
\forall e_T:Top\simeq TT,\quad
\forall e_P:\mathrm{Fin}(f)\simeq \mathrm{PhiSet}(H),
$$

the following implication holds. If, in order,

$$
\mathrm{MeanBoundWith}(Dd,C,Xpp),
$$

$$
Dd.\mathrm{HidaSetting}(C),\quad
Dd.\mathrm{DIV}(C),\quad
\mathrm{EComp5}(Dd,C),\quad
Dd.\mathrm{HComp}(C),\quad
\mathrm{Count5}(Dd,C),\quad
Dd.\mathrm{Slopes}(C),
$$

$$
\mathrm{QuotientSlopeBoundsWith}(Dd,C,Xpp),\quad
\mathrm{LossBounds}(Dd,C),\quad
Dd.\mathrm{SlopeIneq},\quad
Dd.\mathrm{HHBound}(C),\quad
Dd.\mathrm{FParams},
$$

$$
\mathrm{ErrWindows}(Dd,C,Xpp,eK,K),\quad
\mathrm{LargeX}(Dd.x,Dd.\varepsilon,K,C.cHH,eK),
$$

$$
Dd.B0\le 2\,|H|\,m\,Dd.b\,Dd.x^{Dd.\varepsilon},
$$

$$
Dd.Nc\le
\frac{|T2|\,Dd.k\,Dd.b\,Dd.x^{Dd.\varepsilon}}
{|H|\,\bigl(|H|\,Dd.x^{-Dd.\varepsilon}\bigr)},
$$

$$
\forall \tau,\quad Dd.aT(\tau)=a(e_T(\tau)),
$$

$$
\forall u0,j,\rho,\quad Dd.w(u0,j,\rho)=w(u0,j,e_P(\rho)),
$$

$$
Dd.gam=\gamma,\quad
Dd.LpL=\operatorname{Re}(\ell(\mathrm{chC})),
$$

$$
\forall u0,\quad
\mathrm{ASK}_{Dd}(u0)
=
\sum_{t\in TT}\sum_{j:\mathrm{Fin}(m)}
\mathrm{ASK}(D,N,a(t),t,w(u0,j)),
$$

where $\mathrm{ASK}_{Dd}$ is the field `ASK` of $Dd$ and the right-hand $\mathrm{ASK}$ is the character-sum function, then

$$
\mathrm{topExcess}(D,N,\ell,TT,a,w)
\le
Dd.x^{\mathrm{CErr}(C)\,Dd.\varepsilon}\cdot
\mathrm{errorBracketSizeWindows}
\bigl(Dd.x,Dd.\varepsilon,|H|,|TT|,|T2|,m,Dd.b,Dd.k,Dd.a\bigr).
$$

In the displayed inequalities, $m$ is the real coercion of the natural number $m$, and $|H|,|TT|,|T2|$ denote the relevant finite cardinalities. The maps $e_T$ and $e_P$ are bijections from $Top$ to the finite set $TT$ and from $\mathrm{Fin}(f)$ to the finite set $\mathrm{PhiSet}(H)$, respectively.
