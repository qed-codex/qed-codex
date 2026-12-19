---
module: "src/Formalism/SizeWindowBrackets/GrowthBoundGivesRiemannHypothesis.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module assembles a quantitative reduction scheme around character sums on finite abelian groups and the function
\[
Z(x)=S(x)-x\log x+(1+\gamma)x,
\qquad
S(x)=\sum_{n=1}^{\lfloor x\rfloor}\Lambda(n)\left(\frac{x}{n}-1\right),
\]
where \(\Lambda\) is the von Mangoldt function and \(\gamma\) is the Euler–Mascheroni constant. The central objects are two additional sign characters on \(E_0=(\mathbb Z/2\mathbb Z)^2\), a corrected character-sum function, several analytic size and growth hypotheses, and definitions of propositions asserting that suitable growth data force the Riemann hypothesis—namely, that every complex zero \(s\) of the Riemann zeta function \(\zeta(s)\) other than \(s=1\) and the trivial zeros \(s=-2(n+1)\) (\(n\in\mathbb N\)) satisfies \(\operatorname{Re}(s)=1/2\). All statements below are definitions of propositions; no proofs are included in this module.

Let \(H\) be a finite abelian group, written additively. An additive character on \(E_0\times H\) is a function \(\psi:E_0\times H\to\mathbb C\) with \(\psi(0)=1\) and \(\psi(x+y)=\psi(x)\psi(y)\). Let \(\psi_0\) denote the trivial additive character, the constant character with value \(1\). For a complex-valued function \(\ell\) on the set of additive characters, and for arithmetic data \(D\), the symbol \(\operatorname{GPsi}_D(\ell,\psi,y)\) denotes the imported character-sum function. It is defined by
\[
\operatorname{GPsi}_D(\ell,\psi,y)=
\begin{cases}
Z(y), & \psi=\psi_0,\\[2mm]
\displaystyle
\sum_{n=1}^{\lfloor y\rfloor}\Lambda(n)\operatorname{primVal}_D(\psi,n)
\left(\frac{y}{n}-1\right)+y\,\ell(\psi),
& \psi\neq\psi_0,
\end{cases}
\]
where
\[
\operatorname{primVal}_D(\psi,n)
=
\prod_{p\in\operatorname{primeFactors}(n)}
\operatorname{cosetMean}\bigl(I_p,\,v_p(n)F_p,\,\psi\bigr),
\]
with \(v_p(n)\) the exponent of \(p\) in \(n\), and
\[
\operatorname{cosetMean}(I,h,\psi)
=
\frac{1}{|I|}\sum_{x\in I}\psi(h+x)
\]
for an additive subgroup \(I\le E_0\times H\).

An arithmetic datum \(D\) consists of natural numbers \(q_1,d\), additive subgroups \(I_p\le E_0\times H\), and elements \(F_p\in E_0\times H\), for \(p\in\mathbb N\). The host hypotheses \(\operatorname{Host}(D)\) require: \(q_1\) and \(d\) are primes different from \(2\), with \(q_1\ne d\); \(I_p=\{0\}\) for every prime \(p\notin\{2,q_1,d\}\); for \(p=2\) or \(p=q_1\), every element of \(I_p\) and also \(F_p\) lies in
\[
\Phi=\{\rho=(a,b,h)\in E_0\times H:\ a=0\};
\]
and \(x\in I_d\) if and only if \(x=0\) or \(x=s_0\), where \(s_0=((1,0),0)\).

Let
\[
\alpha((a,b),h)=
\begin{cases}
1,&a=0,\\
-1,&a=1,
\end{cases}
\]
be the first-coordinate sign character. Also set
\[
c_*=((1,1),0),\qquad u_t=((0,0),t),\qquad v_t=((0,1),t).
\]
For \(t\in H\) and \(g\in E_0\times H\), the translated partner is
\[
p_t(g)=c_*+g+u_t.
\]
For a finite set \(T_2\subseteq H\), define
\[
\operatorname{Thick}_{T_2,u_0}(\rho)
\iff
\exists t\in T_2,\ \rho=v_{t+u_0}.
\]
The principal set is \(\Phi\), and \(f_{\mathrm{Pl}}(H)=|\Phi|\) as a real number.

The imported quantities \(\operatorname{ASK}_D(N,r,t,w)\), \(\operatorname{MAIN}(\ell,r,w)\), and \(\operatorname{De}_D(\ell,r,t,w)\) are used throughout. For a real scale \(r\), a point \(t\in H\), and a real weight function \(w:E_0\times H\to\mathbb R\), they are defined as follows. First,
\[
\operatorname{askP}_D(N,r,t,w,p)
=
\sum_{\substack{1\le i\le N\\ iF_p\notin\Phi}}
\max\left(\frac{r}{p^i}-w(p_t(iF_p)),0\right),
\]
\[
\operatorname{askD}_D(N,r,t,w)
=
\sum_{i=1}^{N}
\sum_{\substack{g\in E_0\times H\\ g-iF_d\in I_d,\ g\notin\Phi}}
\max\left(\frac{r}{d^i}-w(p_t(g)),0\right),
\]
where \(iF_p\) denotes scalar multiplication by \(i\) in the additive group. A prime \(p\) is inert when \(p\) is prime, \(p\ne2,q_1,d\), and \(F_p\notin\Phi\). Then
\[
\operatorname{ASK}_D(N,r,t,w)
=
\sum_{\substack{p\le N\\ p\text{ inert}}}
2(\log p)\operatorname{askP}_D(N,r,t,w,p)
+(\log d)\operatorname{askD}_D(N,r,t,w),
\]
\[
\operatorname{MAIN}(\ell,r,w)
=
r\left(
\log r-1-\gamma+\ell(\alpha)
-\frac1{|\Phi|}\sum_{\rho\in\Phi}\log w(\rho)
\right),
\]
\[
\operatorname{De}_D(\ell,r,t,w)
=
\frac1{|\Phi|}
\sum_{g\notin\Phi}
\sum_{\psi}
\overline{\psi(g)}\,
w(p_t(g))\,
\operatorname{GPsi}_D\!\left(\ell,\psi,\frac{r}{w(p_t(g))}\right).
\]
The main balance condition \(\operatorname{MB}(H)\) asserts that for every arithmetic datum \(D\) satisfying \(\operatorname{Host}(D)\), every complex-valued function \(\ell\) on characters, every \(r>0\), every \(t\in H\), and every weight function \(w\) with \(w(\rho)>0\) for \(\rho\in\Phi\), and every \(N\) with \(r/w(\rho)\le N\) for all \(\rho\in\Phi\),
\[
\operatorname{ASK}_D(N,r,t,w)-\operatorname{MAIN}(\ell,r,w)
=
\operatorname{De}_D(\ell,r,t,w)
\]
as complex numbers.

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.psC -->
**Definition 1 (Second-coordinate sign character).** The character \(\beta\) is defined by
\[
\beta((a,b),h)=
\begin{cases}
1,&b=0,\\
-1,&b=1.
\end{cases}
\]
It is an additive character on \(E_0\times H\).

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.chpsC -->
**Definition 2 (Product sign character).** The character \(\kappa\) is the pointwise product
\[
\kappa((a,b),h)=\alpha((a,b),h)\beta((a,b),h).
\]
Thus \(\kappa((a,b),h)=1\) when \(a=0\) and \(b=0\), or when \(a=1\) and \(b=1\); otherwise \(\kappa((a,b),h)=-1\).

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.Gsig -->
**Definition 3 (Corrected character-sum combination).** For arithmetic data \(D\), a complex-valued function \(\ell\) on characters, and \(y\in\mathbb R\), define
\[
\operatorname{Gsig}_D(\ell,y)
=
\operatorname{GPsi}_D(\ell,\psi_0,y)
+\operatorname{GPsi}_D(\ell,\beta,y)
-\operatorname{GPsi}_D(\ell,\alpha,y)
-\operatorname{GPsi}_D(\ell,\kappa,y),
\]
where \(\psi_0\) is the trivial character.

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.CharacterSignsAtBaseClass -->
**Proposition 4 (Signs at the base class).** The proposition CharacterSignsAtBaseClass asserts that at the point \(s_0=((1,0),0)\), the three sign characters take the values
\[
\alpha(s_0)=-1,\qquad \beta(s_0)=1,\qquad \kappa(s_0)=-1.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.fPl -->
**Definition 5 (Principal-set size).** For a finite abelian group \(H\),
\[
f_{\mathrm{Pl}}(H)=|\Phi|\in\mathbb R.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.delta2 -->
**Definition 6 (Density of a finite set).** For a finite set \(T_2\subseteq H\),
\[
\delta_2(T_2)=\frac{|T_2|}{|H|}\in\mathbb R.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.ThickPartTranslateMean -->
**Proposition 7 (Translated thick-part mean identity).** The proposition ThickPartTranslateMean asserts that for fixed \(H\), every arithmetic datum \(D\), every complex-valued function \(\ell\) on characters, every finite set \(T_2\subseteq H\), every \(t\in H\), and all real \(A>0\) and \(b>0\),
\[
\begin{aligned}
&\frac1{|H|}\sum_{u_0\in H}\frac1{|\Phi|}
\sum_{\substack{g\notin\Phi\\ \operatorname{Thick}_{T_2,u_0}(p_t(g))}}
\sum_{\psi}\overline{\psi(g)}\,b\,
\operatorname{GPsi}_D\!\left(\ell,\psi,\frac{A}{b}\right)\\
&\qquad\qquad
=
\frac{\delta_2(T_2)b}{2}\,
\operatorname{Gsig}_D\!\left(\ell,\frac{A}{b}\right).
\end{aligned}
\]
The inner sum over \(\psi\) is over all additive characters of \(E_0\times H\).

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.topExcess -->
**Definition 8 (Top excess).** For arithmetic data \(D\), \(N\in\mathbb N\), a complex-valued function \(\ell\), a finite set \(T\subseteq H\), a function \(a:H\to\mathbb R\), and a weight function \(w:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), define
\[
\operatorname{topExcess}_D(N,\ell,T,a,w)
=
\frac1{|H|}
\sum_{u_0\in H}\sum_{t\in T}\sum_{j\in\mathrm{Fin}\,m}
\left(
\operatorname{ASK}_D(N,a(t),t,w(u_0,j))
-\operatorname{Re}\operatorname{MAIN}(\ell,a(t),w(u_0,j))
\right).
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.ThinScales -->
**Proposition 9 (Thin-scale bound).** For arithmetic data \(D\), a complex-valued function \(\ell\), and real \(X',\theta\), the proposition \(\operatorname{ThinScales}_D(\ell,X',\theta)\) asserts that for every character \(\psi\) and every real \(y\) with \(X'/3\le y\),
\[
\left\lVert \operatorname{GPsi}_D(\ell,\psi,y)\right\rVert
\le y\theta.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.LipW -->
**Proposition 10 (Weighted Lipschitz condition).** For arithmetic data \(D\) and a complex-valued function \(\ell\), the proposition \(\operatorname{LipW}_D(\ell)\) asserts that for every character \(\psi\), every \(R>0\), and all \(s,s'>0\),
\[
\left\lVert
s\,\operatorname{GPsi}_D\!\left(\ell,\psi,\frac{R}{s}\right)
-
s'\,\operatorname{GPsi}_D\!\left(\ell,\psi,\frac{R}{s'}\right)
\right\rVert
\le
\frac{3R}{\min(s,s')}\,|s-s'|.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.DerivInt -->
**Proposition 11 (Derivative-integral bounds).** For arithmetic data \(D\), a complex-valued function \(\ell\), and a real constant \(C_d\), the proposition \(\operatorname{DerivInt}_D(\ell,C_d)\) asserts both:
\[
\left\lVert \operatorname{GPsi}_D(\ell,\psi,y)
-\operatorname{GPsi}_D(\ell,\psi,z)\right\rVert
\le
|y-z|\left(\log(\max(y,z))+C_d+\lVert\ell(\psi)\rVert\right)
\]
for every nontrivial character \(\psi\) and all \(y,z\ge1\), and
\[
|Z(y)-Z(z)|\le C_d|y-z|
\]
for all \(y,z\ge1\).

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.ValuesAtX -->
**Proposition 12 (Values at a point).** For arithmetic data \(D\), a complex-valued function \(\ell\), and real \(x,\varepsilon,C_L\), the proposition \(\operatorname{ValuesAtX}_D(\ell,x,\varepsilon,C_L)\) asserts that for every \(\psi\in\{\beta,\alpha,\kappa\}\),
\[
\left\lVert \operatorname{GPsi}_D(\ell,\psi,x)\right\rVert
\le x^{1/2+\varepsilon},
\qquad
\lVert\ell(\psi)\rVert\le C_L\log x.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.NodeSizes -->
**Proposition 13 (Node-size conditions).** For a finite set \(T_2\subseteq H\), real \(b,b',\eta\), and a weight function \(w:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), the proposition NodeSizes\((T_2,b,b',\eta,w)\) asserts:
1. \(w(u_0,j,\rho)>0\) whenever \(\rho\in\Phi\);
2. if \(\operatorname{Thick}_{T_2,u_0}(\rho)\), then
\[
b\le w(u_0,j,\rho)\le b+\eta+1;
\]
3. if \(\rho\in\Phi\) and \(\operatorname{Thick}_{T_2,u_0}(\rho)\) fails, then
\[
w(u_0,j,\rho)\le 2b'.
\]
These assertions hold for all \(u_0\in H\), \(j\in\mathrm{Fin}\,m\), and \(\rho\in E_0\times H\).

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.moveCost -->
**Definition 14 (Move cost).** For real \(x,C_d,C_L\),
\[
\operatorname{moveCost}(x,C_d,C_L)
=
C_d+3\left(\log(x+1)+C_d+C_L\log x\right).
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthInequalityHypotheses -->
**Proposition 15 (Growth-inequality hypotheses).** For fixed \(H\), arithmetic data \(D\), a complex-valued function \(\ell\), \(N\in\mathbb N\), finite sets \(T,T_2\subseteq H\), functions \(a:H\to\mathbb R\) and \(w:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), and real parameters \(x,\varepsilon,b,b',\eta,X',\theta,C_d,C_L,E_{\mathrm{err}}\), the proposition \(\operatorname{GrowthInequalityHypotheses}_D(\ell,N,T,T_2,a,w,x,\varepsilon,b,b',\eta,X',\theta,C_d,C_L,E_{\mathrm{err}})\) asserts all of:
\[
\begin{aligned}
&3\le x,\quad 0<b,\quad 0\le\eta,\quad 0<X',\quad 0<b',\\
&b'X'\le xb,\quad 0\le\theta,\quad 0\le C_d,\\
&\left|\frac{a(t)}{b}-x\right|\le1
\quad(t\in T),\\
&\operatorname{NodeSizes}(T_2,b,b',\eta,w),\\
&\frac{a(t)}{w(u_0,j,\rho)}\le N
\quad(t\in T,\ \rho\in\Phi),\\
&\operatorname{topExcess}_D(N,\ell,T,a,w)\le E_{\mathrm{err}},\\
&\operatorname{ThinScales}_D(\ell,X',\theta),\quad
\operatorname{LipW}_D(\ell),\quad
\operatorname{DerivInt}_D(\ell,C_d),\quad
\operatorname{ValuesAtX}_D(\ell,x,\varepsilon,C_L).
\end{aligned}
\]
The inequality involving \(a(t)/w(u_0,j,\rho)\) is required for all \(u_0\in H\), \(j\in\mathrm{Fin}\,m\), \(t\in T\), and \(\rho\in\Phi\).

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthInequalityExplicit -->
**Proposition 16 (Explicit growth inequality).** For fixed \(H\), assume the main balance condition \(\operatorname{MB}(H)\). Then for every arithmetic datum \(D\) satisfying \(\operatorname{Host}(D)\), every complex-valued function \(\ell\), every \(N,m\), finite sets \(T,T_2\subseteq H\), functions \(a:H\to\mathbb R\) and \(w:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), and real parameters \(x,\varepsilon,b,b',\eta,X',\theta,C_d,C_L,E_{\mathrm{err}}\), if the growth hypotheses of Proposition 15 hold, then
\[
\begin{aligned}
&|T|\,m\,b\,\frac{\delta_2(T_2)}{2}
\left(Z(x)-3x^{1/2+\varepsilon}
-\operatorname{moveCost}(x,C_d,C_L)\right)\\
&\qquad\le
E_{\mathrm{err}}
+|T|\,m\,2f_{\mathrm{Pl}}(H)(x+1)b\theta
+|T|\,m\,6f_{\mathrm{Pl}}(H)(x+1)(\eta+1).
\end{aligned}
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.SmallCosts -->
**Proposition 17 (Small-cost conditions).** For real \(x,\varepsilon,f,b,\eta,\theta,C_d,C_L\), the proposition SmallCosts\((x,\varepsilon,f,b,\eta,\theta,C_d,C_L)\) asserts
\[
\operatorname{moveCost}(x,C_d,C_L)\le x^{1/2+\varepsilon},
\]
\[
2f(x+1)\theta\le \frac1x,
\]
\[
6f(x+1)(\eta+1)\le \frac{b}{x}.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthInequalityForm -->
**Proposition 18 (Growth inequality in normalized form).** For fixed \(H\), assume \(\operatorname{MB}(H)\). For every arithmetic datum \(D\) satisfying \(\operatorname{Host}(D)\), every complex-valued function \(\ell\), every \(N,m\), finite sets \(T,T_2\subseteq H\), functions \(a:H\to\mathbb R\) and \(w:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), and real parameters \(x,\varepsilon,b,b',\eta,X',\theta,C_d,C_L,E_{\mathrm{err}}\), if the growth hypotheses of Proposition 15 and the small-cost conditions of Proposition 17 with \(f=f_{\mathrm{Pl}}(H)\) hold, then
\[
|T|\,m\,b\,\frac{\delta_2(T_2)}{2}
\left(Z(x)-4x^{1/2+\varepsilon}\right)
\le
E_{\mathrm{err}}+\frac{2|T|\,m\,b}{x}.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.SizeWindows -->
**Proposition 19 (Size windows).** For real \(C,\varepsilon,x,b,k,a_E,E_{\mathrm{err}}\) and natural numbers \(n,n_T,n_{T_2},m\), the proposition SizeWindows\((C,\varepsilon,x,n,n_T,n_{T_2},m,b,k,a_E,E_{\mathrm{err}})\) asserts all of:
\[
\begin{aligned}
&3\le x,\quad 0<\varepsilon,\quad 0\le C,\quad 0<n,\quad 0<b,\quad 0\le a_E,\quad a_E\le2xb,\\
&x^{-\varepsilon/8}\frac n2\le n_T,\quad
x^{-\varepsilon}\le\frac{n_{T_2}}n,\quad
n_{T_2}\le n,\\
&x^{1/2-\varepsilon}\le m,\quad
m\le x^{1/2+\varepsilon/2},\quad
xm\le k,\quad
k\le n^2x^{1/2-\varepsilon},\\
&E_{\mathrm{err}}\le
x^{C\varepsilon}\left(
n_T a_E\left(1+\frac{m^2}{k}\right)
+m\left(
2n\,m\,b\,x^\varepsilon
+\frac{n_{T_2}k b x^\varepsilon}{n(n x^{-\varepsilon})}
\right)
\right),\\
&26\le x^{3\varepsilon/8}.
\end{aligned}
\]
Here the natural numbers are regarded as real numbers in the inequalities in which they occur.

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthSizeBound -->
**Proposition 20 (Growth-size bound).** The proposition GrowthSizeBound asserts that for all real \(C,\varepsilon,x,b,k,a_E,E_{\mathrm{err}},G_x\) and all natural numbers \(n,n_T,n_{T_2},m\), if the size-window condition of Proposition 19 holds and
\[
n_T\,m\,b\,\frac{n_{T_2}/n}{2}
\left(G_x-4x^{1/2+\varepsilon}\right)
\le
E_{\mathrm{err}}+\frac{2n_T\,m\,b}{x},
\]
then
\[
G_x\le x^{1/2+(C+3)\varepsilon}.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthInequalityDataExists -->
**Proposition 21 (Existence of growth-inequality data).** For real \(C,\varepsilon,x\), the proposition GrowthInequalityDataExists\((C,\varepsilon,x)\) asserts that there exist a finite abelian group \(H\), an arithmetic datum \(D\) on \(H\) satisfying \(\operatorname{Host}(D)\), a complex-valued function \(\ell\), natural numbers \(N,m\), finite sets \(T,T_2\subseteq H\), functions \(a:H\to\mathbb R\) and \(w:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), and real parameters \(b,b',\eta,X',\theta,C_d,C_L,E_{\mathrm{err}},k,a_E\) such that:
\[
\operatorname{GrowthInequalityHypotheses}_D(\ell,N,T,T_2,a,w,x,\varepsilon,b,b',\eta,X',\theta,C_d,C_L,E_{\mathrm{err}}),
\]
\[
\operatorname{SmallCosts}(x,\varepsilon,f_{\mathrm{Pl}}(H),b,\eta,\theta,C_d,C_L),
\]
and
\[
\operatorname{SizeWindows}\bigl(C,\varepsilon,x,|H|,|T|,|T_2|,m,b,k,a_E,E_{\mathrm{err}}\bigr).
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.RiemannHypothesisOfBalanceAndGrowthData -->
**Proposition 22 (Balance and growth data imply the Riemann hypothesis).** The proposition RiemannHypothesisOfBalanceAndGrowthData asserts that if the main balance condition \(\operatorname{MB}(H)\) holds for every finite abelian group \(H\), then for every real \(C\) and every \(\varepsilon_1>0\), if for every real \(\varepsilon\) with \(0<\varepsilon<\varepsilon_1\) there exists \(x_0\in\mathbb R\) such that
\[
\operatorname{GrowthInequalityDataExists}(C,\varepsilon,x)
\]
for every \(x\ge x_0\), then the Riemann hypothesis holds.

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthBoundAtPoint -->
**Proposition 23 (Pointwise growth bound).** The proposition GrowthBoundAtPoint asserts that for all real \(C,\varepsilon,x\), if \(\operatorname{GrowthInequalityDataExists}(C,\varepsilon,x)\), then
\[
Z(x)\le x^{1/2+(C+3)\varepsilon}.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.GrowthBoundGivesRiemannHypothesis -->
**Proposition 24 (Pointwise growth bounds imply the Riemann hypothesis).** The proposition GrowthBoundGivesRiemannHypothesis asserts that for every real \(C\) and every \(\varepsilon_1>0\), if for every real \(\varepsilon\) with \(0<\varepsilon<\varepsilon_1\) there exists \(x_0\in\mathbb R\) such that
\[
\operatorname{GrowthInequalityDataExists}(C,\varepsilon,x)
\]
for every \(x\ge x_0\), then the Riemann hypothesis holds.

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.LeadingTermTranslateMean -->
**Proposition 25 (Leading-term translation to top excess).** Given a family \(W\) of finite nonempty sets indexed by \(H\), a finite index set \(\mathrm{Top}\), natural numbers \(m,f\), and a weighted-mean datum \(\mathcal D\) on \((H,W,\mathrm{Top},m,f)\) with components
\[
a_T:\mathrm{Top}\to\mathbb R,\qquad
w_{\mathcal D}:H\to\mathrm{Fin}\,m\to\mathrm{Fin}\,f\to\mathbb R,
\]
real numbers \(\gamma_{\mathcal D},L_{\mathcal D}\), and a function \(\operatorname{ASK}_{\mathcal D}:H\to\mathbb R\), its mean function is
\[
\operatorname{Main}_{\mathcal D}(u_0)
=
\sum_{j\in\mathrm{Fin}\,m}\sum_{\tau\in\mathrm{Top}}
a_T(\tau)\left(
\log a_T(\tau)-1-\gamma_{\mathcal D}+L_{\mathcal D}
-\frac1f\sum_{\rho\in\mathrm{Fin}\,f}\log w_{\mathcal D}(u_0,j,\rho)
\right).
\]
For a finite index set \(\iota\), write
\[
\operatorname{umean}(X)=\frac1{|\iota|}\sum_{i\in\iota}X(i).
\]
For fixed \(H\), the proposition LeadingTermTranslateMean asserts that for every family \(W\) of finite nonempty sets indexed by \(H\), every finite index set \(\mathrm{Top}\), all natural numbers \(m,f\), every weighted-mean datum \(\mathcal D\) on \((H,W,\mathrm{Top},m,f)\), every arithmetic datum \(D\), every \(N\in\mathbb N\), every complex-valued function \(\ell\), every finite set \(T\subseteq H\), all functions \(a:H\to\mathbb R\) and \(w:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), all bijections \(e_T:\mathrm{Top}\simeq T\) and \(e_P:\mathrm{Fin}\,f\simeq\Phi\), and every real \(E\), if
\[
a_T(\tau)=a(e_T(\tau))\quad(\tau\in\mathrm{Top}),
\]
\[
w_{\mathcal D}(u_0,j,\rho)=w(u_0,j,e_P(\rho))
\quad(u_0\in H,\ j\in\mathrm{Fin}\,m,\ \rho\in\mathrm{Fin}\,f),
\]
\[
\gamma_{\mathcal D}=\gamma,\qquad
L_{\mathcal D}=\operatorname{Re}\ell(\alpha),
\]
\[
\operatorname{ASK}_{\mathcal D}(u_0)
=
\sum_{t\in T}\sum_{j\in\mathrm{Fin}\,m}
\operatorname{ASK}_D(N,a(t),t,w(u_0,j))
\quad(u_0\in H),
\]
and
\[
\operatorname{umean}(\operatorname{ASK}_{\mathcal D})
\le
\operatorname{umean}(\operatorname{Main}_{\mathcal D})+E,
\]
then
\[
\operatorname{topExcess}_D(N,\ell,T,a,w)\le E.
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.LipWAll -->
**Proposition 26 (Uniform weighted Lipschitz condition).** The proposition LipWAll asserts that for every finite abelian group \(H\), every arithmetic datum \(D\) on \(H\), and every complex-valued function \(\ell\) on characters, the weighted Lipschitz condition \(\operatorname{LipW}_D(\ell)\) of Proposition 10 holds.

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.DerivIntAll -->
**Proposition 27 (Uniform derivative-integral constants).** The proposition DerivIntAll asserts that there exists a real number \(C_d\ge0\) such that for every finite abelian group \(H\), every arithmetic datum \(D\) on \(H\), and every complex-valued function \(\ell\) on characters, the derivative-integral condition \(\operatorname{DerivInt}_D(\ell,C_d)\) of Proposition 11 holds.

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.ReducedGrowthInequalityDataExists -->
**Proposition 28 (Existence of reduced growth-inequality data).** For real \(C_d,C,\varepsilon,x\), the proposition ReducedGrowthInequalityDataExists\((C_d,C,\varepsilon,x)\) asserts that there exist a finite abelian group \(H\), an arithmetic datum \(D\) on \(H\) satisfying \(\operatorname{Host}(D)\), a complex-valued function \(\ell\), natural numbers \(N,m\), finite sets \(T,T_2\subseteq H\), functions \(a:H\to\mathbb R\) and \(w:H\to\mathrm{Fin}\,m\to E_0\times H\to\mathbb R\), and real parameters \(b,b',\eta,X',\theta,C_L,E_{\mathrm{err}},k,a_E\) such that:
\[
\begin{aligned}
&3\le x,\quad 0<b,\quad 0\le\eta,\quad 0<X',\quad 0<b',\\
&b'X'\le xb,\quad 0\le\theta,\\
&\left|\frac{a(t)}{b}-x\right|\le1\quad(t\in T),\\
&\operatorname{NodeSizes}(T_2,b,b',\eta,w),\\
&\frac{a(t)}{w(u_0,j,\rho)}\le N
\quad(t\in T,\ \rho\in\Phi),\\
&\operatorname{topExcess}_D(N,\ell,T,a,w)\le E_{\mathrm{err}},\\
&\operatorname{ThinScales}_D(\ell,X',\theta),\qquad
\operatorname{ValuesAtX}_D(\ell,x,\varepsilon,C_L),
\end{aligned}
\]
and also
\[
\operatorname{SmallCosts}(x,\varepsilon,f_{\mathrm{Pl}}(H),b,\eta,\theta,C_d,C_L),
\]
\[
\operatorname{SizeWindows}\bigl(C,\varepsilon,x,|H|,|T|,|T_2|,m,b,k,a_E,E_{\mathrm{err}}\bigr).
\]

<!-- lean: Formalism.LFunctionChainParameters.ThickSetMeanBounds.RiemannHypothesisOfReducedGrowthData -->
**Proposition 29 (Reduced growth data imply the Riemann hypothesis).** The proposition RiemannHypothesisOfReducedGrowthData asserts that there exists a real number \(C_d\ge0\) such that for every real \(C\) and every \(\varepsilon_1>0\), if for every real \(\varepsilon\) with \(0<\varepsilon<\varepsilon_1\) there exists \(x_0\in\mathbb R\) such that
\[
\operatorname{ReducedGrowthInequalityDataExists}(C_d,C,\varepsilon,x)
\]
for every \(x\ge x_0\), then the Riemann hypothesis holds.
