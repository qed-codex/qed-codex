---
module: "src/Formalism/SizeWindowBrackets/GrowthBoundGivesRiemannHypothesis.lean"
declarations: ["Formalism.LFunctionChainParameters.ThickSetMeanBounds.fPl", "Formalism.LFunctionChainParameters.ThickSetMeanBounds.ThinScales", "Formalism.LFunctionChainParameters.ThickSetMeanBounds.LipW", "Formalism.LFunctionChainParameters.ThickSetMeanBounds.DerivInt", "Formalism.LFunctionChainParameters.ThickSetMeanBounds.moveCost", "Formalism.LFunctionChainParameters.ThickSetMeanBounds.SmallCosts", "Formalism.LFunctionChainParameters.ThickSetMeanBounds.LipWAll", "Formalism.LFunctionChainParameters.ThickSetMeanBounds.DerivIntAll"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e04f58099f6e0df5ecde0153be4d74583d3ad24eb4a94b4fc776ba3c1d98cf02", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 21, "verified": 8, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.LFunctionChainParameters.ThickSetMeanBounds`. It opens `Finset`, `ArithmeticFunction`, `Formalism`, `Formalism.D5`, and `Formalism.LFunctionChainParameters.characterSumData`. The declarations below are all definitions; none is a theorem or instance.

Throughout, $H$ denotes a type in Lean’s `Type` (universe $0$, not an arbitrary higher universe), equipped with additive commutative group, finite, and decidable-equality structures. In the first large section, and again in the section containing `LeadingTermTranslateMean`, this $H$ is an implicit parameter. In definitions that quantify over $H$, the quantifier is over $H:\mathrm{Type}$ with the same three structures. In `LeadingTermTranslateMean`, the additional types $W(u_0)$ and `Top` are also in `Type`.

All natural numbers used in real-valued arithmetic are regarded as real numbers by coercion. Finite cardinalities appearing in real formulas are cast to $\mathbb R$ or $\mathbb C$ as indicated. We use $\operatorname{Re}$ for real part, $\overline{\cdot}$ for complex conjugation, $\|\cdot\|$ for complex norm, and $|\cdot|$ for real absolute value. All finite sums are over the indicated finite types or finite sets; sums over additive characters are over all additive characters $E0\times H\to\mathbb C$. The symbols `PhiSet`, `InPhi`, `partner`, `chC`, `sgc0`, `ASK`, `MAIN`, `GPsi`, `Gz`, `RiemannHypothesis`, and related reference names retain their meanings from the reference material and are not redefined here.

## D1. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.psC`

For implicit $H:\mathrm{Type}$ with additive commutative group, finite, and decidable equality structures, `psC` is an additive character from $E0\times H$ to the multiplicative monoid $\mathbb C$. There are no explicit parameters. Writing an element of $E0$ as a pair $(a,b)$ with $a,b\in \mathbb Z/2\mathbb Z$, and an element of $E0\times H$ as $((a,b),h)$, the character is defined by

$$
psC((a,b),h)=
\begin{cases}
1,& b=0,\\
-1,& b\ne 0.
\end{cases}
$$

It ignores the first $E0$-coordinate and the $H$-coordinate. The additive-character laws are checked using the sign rule for addition in $\mathbb Z/2\mathbb Z$.

## D2. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.chpsC`

For the same implicit $H$, `chpsC` is the additive character $E0\times H\to\mathbb C$ defined as the pointwise product of the reference character `chC` and the character `psC` from D1:

$$
chpsC(g)=chC(g)\cdot psC(g)
$$

for every $g:E0\times H$. There are no explicit parameters.

## D3. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.Gsig`

For implicit $H$, the explicit parameters are an arithmetic-data object $D$ over $H$, a function

$$
\ell:\text{additive characters }E0\times H\to\mathbb C\to\mathbb C
$$

(that is, $\ell$ assigns a complex number to each additive character), and a real number $y$. The value $Gsig(D,\ell,y)$ is the complex number

$$
GPsi(D,\ell,0,y)+GPsi(D,\ell,psC,y)-GPsi(D,\ell,chC,y)-GPsi(D,\ell,chpsC,y),
$$

where $0$ denotes the zero additive character, and $psC,chC,chpsC$ are the characters from D1, the reference material, and D2 respectively.

## D4. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.CharacterSignsAtBaseClass`

For implicit $H$, this is the proposition asserting the following three complex equalities at the reference element `sgc0`:

$$
chC(sgc0)=-1,\qquad psC(sgc0)=1,\qquad chpsC(sgc0)=-1.
$$

It has no explicit parameters. It is a proposition, not an asserted theorem.

## D5. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.fPl`

This has explicit parameter $H:\mathrm{Type}$ with implicit additive commutative group, finite, and decidable-equality structures. It is the real number

$$
fPl(H)=\operatorname{card}(\texttt{PhiSet}(H)),
$$

where the finite cardinality is cast to $\mathbb R$.

## D6. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.delta2`

For implicit $H$, the explicit parameter is a finite set $T_2$ of elements of $H$. It is the real number

$$
\delta_2(T_2)=\frac{|T_2|}{|H|},
$$

where $|T_2|$ and $|H|$ are finite cardinalities cast to $\mathbb R$.

## D7. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.ThickPartTranslateMean`

For implicit $H$, this is the proposition with explicit parameters $D$, $\ell$, $T_2$, $t$, $A$, and $b$, where $D$ is arithmetic data over $H$, $\ell$ assigns a complex number to each additive character $E0\times H\to\mathbb C$, $T_2$ is a finite subset of $H$, $t\in H$, and $A,b\in\mathbb R$. For all such parameters, if $0<A$ and $0<b$, then the following equality of complex numbers holds:

$$
\begin{aligned}
&\frac1{|H|}\sum_{u_0\in H}\frac1{|\Phi|}
\sum_{\substack{g\in E0\times H\\
\neg InPhi(g),\\
IsThickAt(T_2,u_0,partner(t,g))}}
\sum_{\psi}\overline{\psi(g)}\,b\,GPsi(D,\ell,\psi,A/b)\\
&\qquad =
\left(\frac{\delta_2(T_2)\,b}{2}\right)Gsig(D,\ell,A/b),
\end{aligned}
$$

where $|\Phi|=\operatorname{card}(\texttt{PhiSet}(H))$, the sum over $\psi$ ranges over all additive characters $E0\times H\to\mathbb C$, and the real factor $\delta_2(T_2)b/2$ is regarded as a complex number. The predicate $IsThickAt$ and the map $partner$ are the reference notions.

## D8. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.topExcess`

For implicit $H$, the explicit parameters are $D$, $N:\mathbb N$, $\ell$, a finite set $TT\subseteq H$, a function $a:H\to\mathbb R$, and a function

$$
w:H\to \operatorname{Fin}(m)\to E0\times H\to\mathbb R,
$$

where $m:\mathbb N$ is implicit. The real number $topExcess(D,N,\ell,TT,a,w)$ is

$$
\frac1{|H|}\sum_{u_0\in H}\sum_{t\in TT}\sum_{j\in\operatorname{Fin}(m)}
\left(ASK(D,N,a(t),t,w(u_0,j))-\operatorname{Re}\bigl(MAIN(\ell,a(t),w(u_0,j))\bigr)\right).
$$

Here $ASK$ is real-valued and $MAIN$ is complex-valued, so the real part is taken in the second term.

## D9. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.ThinScales`

For implicit $H$, the explicit parameters are $D$, $\ell$, and real numbers $X'$ and $\theta$. It is the proposition: for every additive character $\psi:E0\times H\to\mathbb C$ and every real $y$, if

$$
X'/3\le y,
$$

then

$$
\|GPsi(D,\ell,\psi,y)\|\le y\theta.
$$

## D10. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.LipW`

For implicit $H$, the explicit parameters are $D$ and $\ell$. It is the proposition: for every additive character $\psi$, and every real $A,w,w'$, if $0<A$, $0<w$, and $0<w'$, then

$$
\left\|w\,GPsi(D,\ell,\psi,A/w)-w'\,GPsi(D,\ell,\psi,A/w')\right\|
\le \frac{3A}{\min(w,w')}\,|w-w'|.
$$

The real numbers $w,w'$ are coerced to complex numbers inside the two terms being subtracted.

## D11. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.DerivInt`

For implicit $H$, the explicit parameters are $D$, $\ell$, and a real number $Cd$. It is the conjunction of two statements.

First, for every nonzero additive character $\psi:E0\times H\to\mathbb C$ and all real $y,z$ with $1\le y$ and $1\le z$,

$$
\|GPsi(D,\ell,\psi,y)-GPsi(D,\ell,\psi,z)\|
\le |y-z|\left(\log(\max(y,z))+Cd+\|\ell(\psi)\|\right).
$$

Second, for all real $y,z$ with $1\le y$ and $1\le z$,

$$
|Gz(y)-Gz(z)|\le Cd\,|y-z|.
$$

## D12. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.ValuesAtX`

For implicit $H$, the explicit parameters are $D$, $\ell$, and real numbers $x,\varepsilon,CL$. It is the proposition: for every additive character $\psi:E0\times H\to\mathbb C$, if

$$
\psi=psC\quad\text{or}\quad \psi=chC\quad\text{or}\quad \psi=chpsC,
$$

then both

$$
\|GPsi(D,\ell,\psi,x)\|\le x^{1/2+\varepsilon}
$$

and

$$
\|\ell(\psi)\|\le CL\,\log x.
$$

## D13. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.NodeSizes`

For implicit $H$, the implicit parameter is $m:\mathbb N$. The explicit parameters are a finite set $T_2\subseteq H$, real numbers $b,b',\eta$, and a function

$$
w:H\to\operatorname{Fin}(m)\to E0\times H\to\mathbb R.
$$

It is the conjunction of the following three statements:

1. For all $u_0\in H$, $j\in\operatorname{Fin}(m)$, and $\rho:E0\times H$, if $InPhi(\rho)$, then $0<w(u_0,j,\rho)$.
2. For all $u_0,j,\rho$, if $IsThickAt(T_2,u_0,\rho)$, then

$$
b\le w(u_0,j,\rho)\le b+\eta+1.
$$

3. For all $u_0,j,\rho$, if $InPhi(\rho)$ and not $IsThickAt(T_2,u_0,\rho)$, then

$$
w(u_0,j,\rho)\le 2b'.
$$

## D14. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.moveCost`

The explicit parameters are real numbers $x,Cd,CL$. It is the real number

$$
moveCost(x,Cd,CL)=Cd+3\left(\log(x+1)+Cd+CL\log x\right).
$$

## D15. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthInequalityHypotheses`

For implicit $H$, the explicit parameters are $D$, $\ell$, $N:\mathbb N$, finite sets $TT,T_2\subseteq H$, functions $a:H\to\mathbb R$ and

$$
w:H\to\operatorname{Fin}(m)\to E0\times H\to\mathbb R
$$

with $m:\mathbb N$ implicit, and real numbers $x,\varepsilon,b,b',\eta,X',\theta,Cd,CL,Err$. It is the conjunction of:

1. $3\le x$;
2. $0<b$;
3. $0\le \eta$;
4. $0<X'$;
5. $0<b'$;
6. $b'X'\le xb$;
7. $0\le\theta$;
8. $0\le Cd$;
9. for every $t\in TT$,

$$
\left|\frac{a(t)}b-x\right|\le 1;
$$

10. $NodeSizes(T_2,b,b',\eta,w)$;
11. for all $u_0$, $j\in\operatorname{Fin}(m)$, $t\in TT$, and $\rho:E0\times H$, if $InPhi(\rho)$, then

$$
\frac{a(t)}{w(u_0,j,\rho)}\le N
$$

with $N$ regarded as a real number;
12. $topExcess(D,N,\ell,TT,a,w)\le Err$;
13. $ThinScales(D,\ell,X',\theta)$;
14. $LipW(D,\ell)$;
15. $DerivInt(D,\ell,Cd)$;
16. $ValuesAtX(D,\ell,x,\varepsilon,CL)$.

## D16. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthInequalityExplicit`

For implicit $H$, this is the proposition: if `AskMainBalance` holds for $H$, then for every arithmetic-data object $D$ over $H$ satisfying $HostFacts(D)$, and for every $\ell$, $N:\mathbb N$, $m:\mathbb N$, finite sets $TT,T_2\subseteq H$, functions $a:H\to\mathbb R$, $w:H\to\operatorname{Fin}(m)\to E0\times H\to\mathbb R$, and real numbers

$$
x,\varepsilon,b,b',\eta,X',\theta,Cd,CL,Err,
$$

if

$$
GrowthInequalityHypotheses(D,\ell,N,TT,T_2,a,w,x,\varepsilon,b,b',\eta,X',\theta,Cd,CL,Err)
$$

holds, then

$$
\begin{aligned}
&|TT|\,m\,b\,\frac{\delta_2(T_2)}2
\left(Gz(x)-3x^{1/2+\varepsilon}-moveCost(x,Cd,CL)\right)\\
&\qquad\le Err
+|TT|\,m\left(2\,fPl(H)(x+1)b\theta\right)
+|TT|\,m\left(6\,fPl(H)(x+1)(\eta+1)\right),
\end{aligned}
$$

where $m$ and $|TT|$ are regarded as real numbers in the products.

## D17. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.SmallCosts`

The explicit parameters are real numbers $x,\varepsilon,f,b,\eta,\theta,Cd,CL$. It is the conjunction

$$
moveCost(x,Cd,CL)\le x^{1/2+\varepsilon},
$$

$$
2f(x+1)\theta\le \frac1x,
$$

and

$$
6f(x+1)(\eta+1)\le \frac bx.
$$

## D18. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthInequalityForm`

For implicit $H$, this is the proposition: if `AskMainBalance` holds for $H$, then for every $D$ satisfying $HostFacts(D)$, and for every $\ell$, $N:\mathbb N$, $m:\mathbb N$, $TT,T_2\subseteq H$, functions $a,w$, and real numbers

$$
x,\varepsilon,b,b',\eta,X',\theta,Cd,CL,Err,
$$

if $GrowthInequalityHypotheses(D,\ell,N,TT,T_2,a,w,x,\varepsilon,b,b',\eta,X',\theta,Cd,CL,Err)$ holds and also

$$
SmallCosts(x,\varepsilon,fPl(H),b,\eta,\theta,Cd,CL)
$$

holds, then

$$
|TT|\,m\,b\,\frac{\delta_2(T_2)}2\left(Gz(x)-4x^{1/2+\varepsilon}\right)
\le Err+2|TT|\,m\,b/x,
$$

with $m$ and $|TT|$ regarded as real numbers.

## D19. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.SizeWindows`

The explicit parameters are real numbers $C,\varepsilon,x$, natural numbers $n,nT,nT2,m$, and real numbers $b,k,aE,Err$. It is the conjunction of:

1. $3\le x$;
2. $0<\varepsilon$;
3. $0\le C$;
4. $0<n$;
5. $0<b$;
6. $0\le aE$;
7. $aE\le 2xb$;
8. $x^{-\varepsilon/8}\,n/2\le nT$, with $n,nT$ regarded as real numbers;
9. $x^{-\varepsilon}\le nT2/n$, with $nT2,n$ regarded as real numbers;
10. $nT2\le n$ as natural numbers;
11. $x^{1/2-\varepsilon}\le m$, with $m$ regarded as a real number;
12. $m\le x^{1/2+\varepsilon/2}$, with $m$ regarded as a real number;
13. $xm\le k$, with $m$ regarded as a real number;
14. $k\le n^2x^{1/2-\varepsilon}$, with $n$ regarded as a real number;
15. 

$$
Err\le x^{C\varepsilon}\left(
nT\,aE\left(1+\frac{m^2}{k}\right)
+m\left((2n)mb\,x^\varepsilon+
\frac{nT2\,k\,b\,x^\varepsilon}{n(n x^{-\varepsilon})}\right)
\right),
$$

where all natural parameters inside the real expression are coerced to $\mathbb R$;
16. $26\le x^{3\varepsilon/8}$.

## D20. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthSizeBound`

It is the proposition: for all real $C,\varepsilon,x$, all natural numbers $n,nT,nT2,m$, and all real $b,k,aE,Err,Gx$, if

$$
SizeWindows(C,\varepsilon,x,n,nT,nT2,m,b,k,aE,Err)
$$

holds and

$$
nT\,m\,b\left(\frac{nT2/n}{2}\right)
\left(Gx-4x^{1/2+\varepsilon}\right)
\le Err+\frac{2\,nT\,m\,b}{x},
$$

where $n,nT,nT2,m$ are regarded as real numbers in this inequality, then

$$
Gx\le x^{1/2+(C+3)\varepsilon}.
$$

## D21. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthInequalityDataExists`

The explicit parameters are real numbers $C,\varepsilon,x$. It is the proposition that there exist a type $H$ in `Type`, additive commutative group, finite, and decidable-equality structures on $H$, arithmetic data $D$ over $H$, a function $\ell$, natural numbers $N,m$, finite sets $TT,T_2\subseteq H$, functions $a:H\to\mathbb R$ and $w:H\to\operatorname{Fin}(m)\to E0\times H\to\mathbb R$, and real numbers

$$
b,b',\eta,X',\theta,Cd,CL,Err,k,aE
$$

such that all of the following hold:

$$
HostFacts(D),
$$

$$
GrowthInequalityHypotheses(D,\ell,N,TT,T_2,a,w,x,\varepsilon,b,b',\eta,X',\theta,Cd,CL,Err),
$$

$$
SmallCosts(x,\varepsilon,fPl(H),b,\eta,\theta,Cd,CL),
$$

and

$$
SizeWindows(C,\varepsilon,x,|H|,|TT|,|T_2|,m,b,k,aE,Err),
$$

where $|H|,|TT|,|T_2|$ are the finite cardinalities as natural numbers.

## D22. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.RiemannHypothesisOfBalanceAndGrowthData`

It is the proposition: if for every type $H$ in `Type` with additive commutative group, finite, and decidable-equality structures the proposition `AskMainBalance` holds for $H$, then for every real $C$ and every real $\varepsilon_1>0$, if for every real $\varepsilon$ with $0<\varepsilon<\varepsilon_1$ there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$,

$$
GrowthInequalityDataExists(C,\varepsilon,x)
$$

holds, then `RiemannHypothesis` holds.

## D23. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthBoundAtPoint`

It is the proposition: for all real $C,\varepsilon,x$, if

$$
GrowthInequalityDataExists(C,\varepsilon,x),
$$

then

$$
Gz(x)\le x^{1/2+(C+3)\varepsilon}.
$$

## D24. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthBoundGivesRiemannHypothesis`

It is the proposition: for every real $C$ and every real $\varepsilon_1>0$, if for every real $\varepsilon$ with $0<\varepsilon<\varepsilon_1$ there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$,

$$
GrowthInequalityDataExists(C,\varepsilon,x)
$$

holds, then `RiemannHypothesis` holds.

## D25. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.LeadingTermTranslateMean`

For implicit $H$, this is the proposition with implicit parameters a family $W:H\to\mathrm{Type}$ together with, for each $u_0\in H$, a finite type and nonempty-type structure on $W(u_0)$, an implicit finite type `Top`, and implicit natural numbers $m,f$. The explicit parameters are:

- $Dd$, a weighted-mean data object of type `Formalism.RankGapBounds.WeightedMeanData.Data H W Top m f`;
- $D$, arithmetic data over $H$;
- $N:\mathbb N$;
- $\ell$;
- a finite set $TT\subseteq H$;
- $a:H\to\mathbb R$;
- $w:H\to\operatorname{Fin}(m)\to E0\times H\to\mathbb R$;
- an equivalence $eT:Top\simeq TT$, where $TT$ is viewed as the type of its elements;
- an equivalence $eP:\operatorname{Fin}(f)\simeq \texttt{PhiSet}(H)$;
- a real number $E$.

The proposition says: if the following five conditions hold,

1. for every $\tau:Top$,

$$
Dd.aT(\tau)=a(eT(\tau)),
$$

2. for every $u_0\in H$, $j\in\operatorname{Fin}(m)$, and $\rho\in\operatorname{Fin}(f)$,

$$
Dd.w(u_0,j,\rho)=w(u_0,j,eP(\rho)),
$$

3. $Dd.gam=\gamma$, the Euler–Mascheroni constant,
4. $Dd.LpL=\operatorname{Re}(\ell(chC))$,
5. for every $u_0\in H$,

$$
Dd.ASK(u_0)=\sum_{t\in TT}\sum_{j\in\operatorname{Fin}(m)}
ASK(D,N,a(t),t,w(u_0,j)),
$$

and if

$$
umean(Dd.ASK)\le umean(Dd.Main)+E,
$$

then

$$
topExcess(D,N,\ell,TT,a,w)\le E.
$$

Here $umean$ and the fields $Dd.aT,Dd.w,Dd.gam,Dd.LpL,Dd.ASK,Dd.Main$ are the reference notions.

## D26. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.LipWAll`

It is the proposition: for every type $H$ in `Type` with additive commutative group, finite, and decidable-equality structures, for every arithmetic data $D$ over $H$, and for every $\ell$, the proposition

$$
LipW(D,\ell)
$$

holds.

## D27. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.DerivIntAll`

It is the proposition that there exists a real number $Cd$ with $0\le Cd$ such that for every type $H$ in `Type` with additive commutative group, finite, and decidable-equality structures, for every arithmetic data $D$ over $H$, and for every $\ell$, the proposition

$$
DerivInt(D,\ell,Cd)
$$

holds.

## D28. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.ReducedGrowthInequalityDataExists`

The explicit parameters are real numbers $Cd,C,\varepsilon,x$. It is the proposition that there exist a type $H$ in `Type`, additive commutative group, finite, and decidable-equality structures on $H$, arithmetic data $D$ over $H$, a function $\ell$, natural numbers $N,m$, finite sets $TT,T_2\subseteq H$, functions $a:H\to\mathbb R$ and $w:H\to\operatorname{Fin}(m)\to E0\times H\to\mathbb R$, and real numbers

$$
b,b',\eta,X',\theta,CL,Err,k,aE
$$

such that all of the following hold.

First, $HostFacts(D)$.

Second, the conjunction of:
- $3\le x$;
- $0<b$;
- $0\le\eta$;
- $0<X'$;
- $0<b'$;
- $b'X'\le xb$;
- $0\le\theta$;
- for every $t\in TT$,

$$
\left|\frac{a(t)}b-x\right|\le 1;
$$

- $NodeSizes(T_2,b,b',\eta,w)$;
- for all $u_0$, $j\in\operatorname{Fin}(m)$, $t\in TT$, and $\rho:E0\times H$, if $InPhi(\rho)$, then

$$
\frac{a(t)}{w(u_0,j,\rho)}\le N
$$

with $N$ regarded as real;
- $topExcess(D,N,\ell,TT,a,w)\le Err$;
- $ThinScales(D,\ell,X',\theta)$;
- $ValuesAtX(D,\ell,x,\varepsilon,CL)$.

Third,

$$
SmallCosts(x,\varepsilon,fPl(H),b,\eta,\theta,Cd,CL).
$$

Fourth,

$$
SizeWindows(C,\varepsilon,x,|H|,|TT|,|T_2|,m,b,k,aE,Err).
$$

Unlike `GrowthInequalityHypotheses`, this reduced data does not include `LipW`, `DerivInt`, or a separate condition $0\le Cd$.

## D29. `Formalism.LFunctionChainParameters.ThickSetMeanBounds.RiemannHypothesisOfReducedGrowthData`

It is the proposition that there exists a real number $Cd$ with $0\le Cd$ such that for every real $C$ and every real $\varepsilon_1>0$, if for every real $\varepsilon$ with $0<\varepsilon<\varepsilon_1$ there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$,

$$
ReducedGrowthInequalityDataExists(Cd,C,\varepsilon,x)
$$

holds, then `RiemannHypothesis` holds.
