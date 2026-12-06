---
module: "src/Formalism/FormalDegreeBessel/StatementIO.lean"
declarations: ["Formalism.QuantumDeterminants.drop2", "Formalism.QuantumDeterminants.inUH", "Formalism.QuantumDeterminants.hpart1", "Formalism.QuantumDeterminants.hpart2", "Formalism.QuantumDeterminants.EabH", "Formalism.QuantumDeterminants.GlRelAd", "Formalism.QuantumDeterminants.IsHWfun", "Formalism.QuantumDeterminants.EabHTransport", "Formalism.QuantumDeterminants.EabHJ"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f3e4ac4428e9104a7eb56769b817aa4246717e28c0743809dcbb37e3f72b2a97", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 20, "verified": 9, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.QuantumDeterminants`. It opens `Matrix` and `Formalism.REAL`, uses the `ContDiff` scope, and locally installs the matrix normed additive group and complex normed space structures. Thus all matrix spaces $M_r=M_r(\mathbb C)=\operatorname{Matrix}(\operatorname{Fin}r,\operatorname{Fin}r,\mathbb C)$ carry the matrix normed structure used in differentiability statements.

Throughout, $n:\mathbb N$ and $E$ are ambient variables, with $E$ a type in an arbitrary universe carrying a `NormedAddCommGroup` structure and a `NormedSpace ℂ` structure. In declarations using these ambient variables, $n$ and $E$ are implicit. For a function space we write $\mathcal F_r(E)=M_r\to E$. The symbols ${}^\mathsf H$, ${}^*$, and $i$ denote conjugate transpose, inverse, and the imaginary unit. For $i\in\operatorname{Fin}(r+1)$, $\operatorname{succAbove}(i)$ denotes the increasing embedding $\operatorname{Fin}r\to\operatorname{Fin}(r+1)$ whose image omits $i$.

In the closed propositions D17–D29, whenever the source quantifies a type as `Type`, that type lies in universe $0$, not in an arbitrary universe. The ambient $E$ from the section is universe-polymorphic, but those propositions quantify their own $E$ (or $A$) at universe $0$.

## D1. `Formalism.QuantumDeterminants.Top`

For $Eop:\operatorname{Fin}n\to\operatorname{Fin}n\to\mathcal F_n(E)\to\mathcal F_n(E)$, $u:\mathbb C$, $a,b:\operatorname{Fin}n$, and $f:\mathcal F_n(E)$, the operator $\operatorname{Top}(Eop,u,a,b,f)$ is the function $M_n\to E$ defined by

$$
g\mapsto
\begin{cases}
u\cdot f(g)+Eop(a,b,f)(g), & a=b,\\
0+Eop(a,b,f)(g), & a\ne b.
\end{cases}
$$

The explicit parameters are $Eop,u,a,b,f$; ambient $n,E$ are implicit.

## D2. `Formalism.QuantumDeterminants.qminorOp`

For $t:\mathbb N$, let $Eop:\operatorname{Fin}n\to\operatorname{Fin}n\to\mathcal F_n(E)\to\mathcal F_n(E)$, $a,b:\operatorname{Fin}t\to\operatorname{Fin}n$, $u:\mathbb C$, and $f:\mathcal F_n(E)$. For a permutation $\sigma$ of $\operatorname{Fin}t$, set

$$
T_k^{(\sigma)}
=
\operatorname{Top}\bigl(Eop,\;u-k,\;a(\sigma(k)),\;b(k)\bigr),
\qquad k=0,\dots,t-1,
$$

where $u-k$ means $u-(k:\mathbb C)$. Then

$$
\operatorname{qminorOp}(Eop,a,b,u,f)(g)
=
\sum_{\sigma\in S_t}
\operatorname{sgn}(\sigma)\,
\bigl(T_0^{(\sigma)}\circ T_1^{(\sigma)}\circ\cdots\circ T_{t-1}^{(\sigma)}\bigr)(f)(g),
$$

where $\operatorname{sgn}(\sigma)\in\{1,-1\}$ is regarded as a complex scalar. The composition is in the displayed list order, with $T_0$ outermost. The explicit parameters are $Eop,a,b,u,f$; $t$ is implicit, as are ambient $n,E$.

## D3. `Formalism.QuantumDeterminants.qdetOp`

For $Eop:\operatorname{Fin}n\to\operatorname{Fin}n\to\mathcal F_n(E)\to\mathcal F_n(E)$, $u:\mathbb C$, and $f:\mathcal F_n(E)$,

$$
\operatorname{qdetOp}(Eop,u,f)
=
\operatorname{qminorOp}(Eop,\operatorname{id}_{\operatorname{Fin}n},\operatorname{id}_{\operatorname{Fin}n},u,f).
$$

Thus it is the $t=n$ minor operator with identity index maps. Explicit parameters are $Eop,u,f$; ambient $n,E$ are implicit.

## D4. `Formalism.QuantumDeterminants.capelli`

For $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, $u:\mathbb C$, and $f:\mathcal F_n(E)$,

$$
\operatorname{capelli}(\varepsilon,u,f)
=
\operatorname{qdetOp}(\operatorname{EabV}\varepsilon,u,f),
$$

where $\operatorname{EabV}\varepsilon$ is the referenced operator family `Formalism.REAL.EabV ε`. Explicit parameters are $\varepsilon,u,f$; ambient $n,E$ are implicit.

## D5. `Formalism.QuantumDeterminants.minorOp`

For $m:\mathbb N$, let

$$
Eop:\operatorname{Fin}(m+1)\to\operatorname{Fin}(m+1)\to
\mathcal F_{m+1}(E)\to\mathcal F_{m+1}(E).
$$

For $i,j:\operatorname{Fin}(m+1)$, $u:\mathbb C$, and $f:\mathcal F_{m+1}(E)$,

$$
\operatorname{minorOp}(Eop,i,j,u,f)
=
\operatorname{qminorOp}\bigl(Eop,\operatorname{succAbove}(i),\operatorname{succAbove}(j),u,f\bigr),
$$

where $\operatorname{succAbove}(i):\operatorname{Fin}m\to\operatorname{Fin}(m+1)$ omits $i$. Explicit parameters are $Eop,i,j,u,f$; $m$ and ambient $E$ are implicit.

## D6. `Formalism.QuantumDeterminants.chatOp`

For $m:\mathbb N$, let

$$
Eop:\operatorname{Fin}(m+1)\to\operatorname{Fin}(m+1)\to
\mathcal F_{m+1}(E)\to\mathcal F_{m+1}(E).
$$

For $u:\mathbb C$, functions $a,\beta:M_{m+1}\to\operatorname{Fin}(m+1)\to\mathbb C$, and $f:\mathcal F_{m+1}(E)$, define

$$
\operatorname{chatOp}(Eop,u,a,\beta,f)(g)
=
\sum_{i,j\in\operatorname{Fin}(m+1)}
(-1)^{(i:\mathbb N)+(j:\mathbb N)}
\,\beta(g)_i\,a(g)_j\,
\operatorname{minorOp}(Eop,i,j,u,f)(g),
$$

with the complex scalar acting on $E$. Explicit parameters are $Eop,u,a,\beta,f$; $m$ and ambient $E$ are implicit.

## D7. `Formalism.QuantumDeterminants.drop2`

For $m:\mathbb N$, $i:\operatorname{Fin}(m+2)$, and $i':\operatorname{Fin}(m+1)$, the map

$$
\operatorname{drop2}(i,i'):\operatorname{Fin}m\to\operatorname{Fin}(m+2)
$$

is defined by

$$
k\mapsto i.\operatorname{succAbove}\bigl(i'.\operatorname{succAbove}(k)\bigr).
$$

Here $i'.\operatorname{succAbove}:\operatorname{Fin}m\to\operatorname{Fin}(m+1)$ omits $i'$, and then $i.\operatorname{succAbove}:\operatorname{Fin}(m+1)\to\operatorname{Fin}(m+2)$ omits $i$. Explicit parameters are $i,i'$; $m$ is implicit. This declaration does not use the ambient $n$ or $E$.

## D8. `Formalism.QuantumDeterminants.minor2Op`

For $m:\mathbb N$, let

$$
Eop:\operatorname{Fin}(m+2)\to\operatorname{Fin}(m+2)\to
\mathcal F_{m+2}(E)\to\mathcal F_{m+2}(E).
$$

For $i:\operatorname{Fin}(m+2)$, $i':\operatorname{Fin}(m+1)$, $j:\operatorname{Fin}(m+2)$, $j':\operatorname{Fin}(m+1)$, $u:\mathbb C$, and $f:\mathcal F_{m+2}(E)$,

$$
\operatorname{minor2Op}(Eop,i,i',j,j',u,f)
=
\operatorname{qminorOp}\bigl(Eop,\operatorname{drop2}(i,i'),\operatorname{drop2}(j,j'),u,f\bigr).
$$

Explicit parameters are $Eop,i,i',j,j',u,f$; $m$ and ambient $E$ are implicit.

## D9. `Formalism.QuantumDeterminants.chat2Op`

For $m:\mathbb N$, let

$$
Eop:\operatorname{Fin}(m+2)\to\operatorname{Fin}(m+2)\to
\mathcal F_{m+2}(E)\to\mathcal F_{m+2}(E).
$$

Let

$$
a,a',\beta,\beta':M_{m+2}\to\operatorname{Fin}(m+2)\to\mathbb C,
$$

and $u:\mathbb C$, $f:\mathcal F_{m+2}(E)$. For $g\in M_{m+2}$, the value is the quadruple sum over

$$
i\in\operatorname{Fin}(m+2),\quad i'\in\operatorname{Fin}(m+1),\quad
j\in\operatorname{Fin}(m+2),\quad j'\in\operatorname{Fin}(m+1).
$$

The summand is $0$ unless $(i:\mathbb N)\le(i':\mathbb N)$ and $(j:\mathbb N)\le(j':\mathbb N)$. Under that condition it is

$$
(-1)^{(i:\mathbb N)+s_i(i')+(j:\mathbb N)+s_j(j')}
$$

times

$$
\bigl(\beta(g)_i\beta'(g)_{s_i(i')}
-\beta(g)_{s_i(i')}\beta'(g)_i\bigr)
\bigl(a(g)_j a'(g)_{s_j(j')}
-a(g)_{s_j(j')}a'(g)_j\bigr)
$$

times

$$
\operatorname{minor2Op}(Eop,i,i',j,j',u,f)(g),
$$

where $s_i(i')=i.\operatorname{succAbove}(i')$ and $s_j(j')=j.\operatorname{succAbove}(j')$. The exponent uses the natural-number values of the corresponding `Fin` elements. Explicit parameters are $Eop,u,a,a',\beta,\beta',f$; $m$ and ambient $E$ are implicit.

## D10. `Formalism.QuantumDeterminants.QQop`

For $m:\mathbb N$, let

$$
Eop:\operatorname{Fin}(m+2)\to\operatorname{Fin}(m+2)\to
\mathcal F_{m+2}(E)\to\mathcal F_{m+2}(E).
$$

Let $c,Y:\mathbb C$, let

$$
y,yb:M_{m+2}\to\operatorname{Fin}(m+2)\to\mathbb C,
$$

and let $x',x'b:\operatorname{Fin}(m+2)\to\mathbb C$. Then

$$
\operatorname{QQop}(Eop,c,Y,y,yb,x',x'b)
$$

is a function of two indices $p,q\in\operatorname{Fin}2$, then of $f:\mathcal F_{m+2}(E)$, then of $g\in M_{m+2}$. Its four entries are:

- $p=0,q=0$: $\operatorname{qdetOp}(Eop,Y+c,f)(g)$.
- $p=0,q=1$: negative of
  

$$
\operatorname{chatOp}_{m+1}\bigl(Eop,(Y+c)-1,\;g\mapsto x',\;yb,\;f\bigr)(g).
$$

- $p=1,q=0$: negative of
  

$$
\operatorname{chatOp}_{m+1}\bigl(Eop,Y+c,\;y,\;g\mapsto x'b,\;f\bigr)(g).
$$

- $p=1,q=1$: negative of
  

$$
\operatorname{chat2Op}\bigl(Eop,(Y+c)-1,\;y,\;g\mapsto x',\;yb,\;g\mapsto x'b,\;f\bigr)(g).
$$

Here $\operatorname{chatOp}_{m+1}$ means the `chatOp` for size $m+2$. Explicit parameters are $Eop,c,Y,y,yb,x',x'b$; $m$ and ambient $E$ are implicit.

## D11. `Formalism.QuantumDeterminants.inUH`

For $H,g\in M_n$,

$$
\operatorname{inUH}(H,g)
\quad\Longleftrightarrow\quad
g^{\mathsf H} H g=H.
$$

Explicit parameters are $H,g$; ambient $n$ is implicit.

## D12. `Formalism.QuantumDeterminants.SmoothOnH`

For $H\in M_n$ and $f:M_n\to E$, the proposition $\operatorname{SmoothOnH}(H,f)$ says: for every $g_0\in M_n$ satisfying $\operatorname{inUH}(H,g_0)$, there exist an open set $U\subseteq M_n$ containing $g_0$ and a function $F:M_n\to E$ such that $F$ is $C^\infty$ over $\mathbb R$ on $U$, and for every $g\in U$ with $\operatorname{inUH}(H,g)$, one has $f(g)=F(g)$. Explicit parameters are $H,f$; ambient $n,E$ are implicit.

## D13. `Formalism.QuantumDeterminants.hpart1`

For $H,Z\in M_n$,

$$
\operatorname{hpart1}(H,Z)
=
\frac12\bigl(Z-H^{-1}Z^{\mathsf H}H\bigr).
$$

Explicit parameters are $H,Z$; ambient $n$ is implicit.

## D14. `Formalism.QuantumDeterminants.hpart2`

For $H,Z\in M_n$,

$$
\operatorname{hpart2}(H,Z)
=
\frac{1}{2i}\bigl(Z+H^{-1}Z^{\mathsf H}H\bigr).
$$

Explicit parameters are $H,Z$; ambient $n$ is implicit.

## D15. `Formalism.QuantumDeterminants.EabH`

For $H\in M_n$, $a,b:\operatorname{Fin}n$, and $f:M_n\to E$, the function $\operatorname{EabH}(H,a,b,f):M_n\to E$ is defined by

$$
g\mapsto
\operatorname{RdV}\bigl(\operatorname{hpart1}(H,e_{ab}),f\bigr)(g)
+
i\cdot
\operatorname{RdV}\bigl(\operatorname{hpart2}(H,e_{ab}),f\bigr)(g),
$$

where $e_{ab}\in M_n$ is the elementary matrix `Matrix.single a b 1`, and $\operatorname{RdV}$ is the referenced derivative operator `Formalism.REAL.RdV`. Explicit parameters are $H,a,b,f$; ambient $n,E$ are implicit.

## D16. `Formalism.QuantumDeterminants.capelliH`

For $H\in M_n$, $u:\mathbb C$, and $f:M_n\to E$,

$$
\operatorname{capelliH}(H,u,f)
=
\operatorname{qdetOp}(\operatorname{EabH}(H),u,f).
$$

Explicit parameters are $H,u,f$; ambient $n,E$ are implicit.

## D17. `Formalism.QuantumDeterminants.GlRelAd`

This is the proposition: for every type $A$ in universe $0$ with a ring structure and a complex algebra structure, every $n:\mathbb N$, every family

$$
E:\operatorname{Fin}n\to\operatorname{Fin}n\to A,
$$

and every $P,Q\in M_n(\mathbb C)$, if $E$ satisfies the referenced relation `Formalism.REAL.GlRel` and $QP=I_n$, then the family $E'$ defined by

$$
E'_{a b}
=
\sum_{c,d\in\operatorname{Fin}n}
(P_{c a}Q_{b d})\cdot E_{c d}
$$

also satisfies `Formalism.REAL.GlRel`. The scalar multiplication is that of the complex algebra structure on $A$.

## D18. `Formalism.QuantumDeterminants.CapCentral`

For every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $f:M_n\to E$, $u:\mathbb C$, $c,d:\operatorname{Fin}n$, and $g\in M_n$, if $\operatorname{SmoothOnGV}(\varepsilon,f)$ and $\operatorname{inUJ}(\varepsilon,g)$, then

$$
\operatorname{capelli}\bigl(\varepsilon,u,\operatorname{EabV}(\varepsilon,c,d,f)\bigr)(g)
=
\operatorname{EabV}\bigl(\varepsilon,c,d,\operatorname{capelli}(\varepsilon,u,f)\bigr)(g).
$$

Here `SmoothOnGV`, `inUJ`, and `EabV` are the referenced declarations.

## D19. `Formalism.QuantumDeterminants.QMinorLeft`

For every $n,t:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $f:M_n\to E$, every $a,b:\operatorname{Fin}t\to\operatorname{Fin}n$, every $u:\mathbb C$, and every $h\in M_n$, one has the equality of functions $M_n\to E$

$$
\operatorname{qminorOp}\bigl(\operatorname{EabV}\varepsilon,a,b,u,\;x\mapsto f(hx)\bigr)
=
x\mapsto
\operatorname{qminorOp}\bigl(\operatorname{EabV}\varepsilon,a,b,u,f\bigr)(hx).
$$

No smoothness hypothesis is imposed.

## D20. `Formalism.QuantumDeterminants.CapLeft`

For every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $f:M_n\to E$, every $u:\mathbb C$, and every $h\in M_n$, one has the equality of functions $M_n\to E$

$$
\operatorname{capelli}\bigl(\varepsilon,u,\;x\mapsto f(hx)\bigr)
=
x\mapsto
\operatorname{capelli}(\varepsilon,u,f)(hx).
$$

## D21. `Formalism.QuantumDeterminants.IsHWfun`

For $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, $\nu:\operatorname{Fin}n\to\mathbb C$, and $f:M_n\to E$, the proposition $\operatorname{IsHWfun}(\varepsilon,\nu,f)$ says: for every $g\in M_n$ with $\operatorname{inUJ}(\varepsilon,g)$,

$$
\forall a:\operatorname{Fin}n,\qquad
\operatorname{EabV}(\varepsilon,a,a,f)(g)=\nu(a)\cdot f(g),
$$

and

$$
\forall a,b:\operatorname{Fin}n,\quad a<b\implies
\operatorname{EabV}(\varepsilon,a,b,f)(g)=0.
$$

Explicit parameters are $\varepsilon,\nu,f$; ambient $n,E$ are implicit.

## D22. `Formalism.QuantumDeterminants.CapHW`

For every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $f:M_n\to E$, and every $\nu:\operatorname{Fin}n\to\mathbb C$, if $\operatorname{SmoothOnGV}(\varepsilon,f)$ and $\operatorname{IsHWfun}(\varepsilon,\nu,f)$, then for every $g\in M_n$ with $\operatorname{inUJ}(\varepsilon,g)$:

1. For every $u:\mathbb C$,

$$
\operatorname{capelli}(\varepsilon,u,f)(g)
=
\left(\prod_{k\in\operatorname{Fin}n}
\bigl(u-(k:\mathbb C)+\nu(k)\bigr)\right)\cdot f(g).
$$

2. For every $Y:\mathbb C$,

$$
\operatorname{capelli}\!\left(\varepsilon,\;Y+\frac{n-1}{2},\;f\right)(g)
=
\left(\prod_{k\in\operatorname{Fin}n}
\left(Y+\nu(k)+\frac{n-1}{2}-(k:\mathbb C)\right)\right)\cdot f(g),
$$

where $n$ is regarded as a complex number in $(n-1)/2$.

## D23. `Formalism.QuantumDeterminants.CapComatrix`

For every $m:\mathbb N$, $\varepsilon:\operatorname{Fin}(m+1)\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $f:M_{m+1}\to E$, every $u:\mathbb C$, every $i,l:\operatorname{Fin}(m+1)$, and every $g\in M_{m+1}$, if $\operatorname{SmoothOnGV}(\varepsilon,f)$ and $\operatorname{inUJ}(\varepsilon,g)$, then

$$
\sum_{j\in\operatorname{Fin}(m+1)}
(-1)^{(i:\mathbb N)+(j:\mathbb N)}
\,
\operatorname{qminorOp}\!\left(
\operatorname{EabV}\varepsilon,
\operatorname{succAbove}(j),
\operatorname{succAbove}(i),
u,
\operatorname{Top}\bigl(\operatorname{EabV}\varepsilon,\;u-m,\;j,\;l,\;f\bigr)
\right)(g)
$$

equals

$$
\begin{cases}
\operatorname{capelli}(\varepsilon,u,f)(g), & i=l,\\
0, & i\ne l.
\end{cases}
$$

Here $u-m$ means $u-(m:\mathbb C)$.

## D24. `Formalism.QuantumDeterminants.EabHTransport`

For every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $H,P,Q\in M_n$, every $f:M_n\to E$, every $a,b:\operatorname{Fin}n$, and every $g\in M_n$, if

$$
QP=I_n,\qquad PQ=I_n,\qquad H=P^{\mathsf H}J(\varepsilon)P,
$$

where $J(\varepsilon)$ is `Formalism.REAL.Jm ε`, and if

$$
\operatorname{SmoothOnGV}\bigl(\varepsilon,\;x\mapsto f(QxP)\bigr)
$$

and $\operatorname{inUH}(H,g)$, then

$$
\operatorname{EabH}(H,a,b,f)(g)
=
\sum_{c,d\in\operatorname{Fin}n}
(P_{c a}Q_{b d})\cdot
\operatorname{EabV}\!\left(\varepsilon,c,d,\;x\mapsto f(QxP)\right)(PgQ).
$$

The scalar multiplication is in $E$.

## D25. `Formalism.QuantumDeterminants.EabHGl`

For every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $H,P,Q\in M_n$, every $f:M_n\to E$, every $a,b,c,d:\operatorname{Fin}n$, and every $g\in M_n$, if

$$
QP=I_n,\qquad PQ=I_n,\qquad H=P^{\mathsf H}J(\varepsilon)P,
$$

and if $\operatorname{SmoothOnH}(H,f)$ and $\operatorname{inUH}(H,g)$, then

$$
\begin{aligned}
&\operatorname{EabH}\bigl(H,a,b,\operatorname{EabH}(H,c,d,f)\bigr)(g)
-
\operatorname{EabH}\bigl(H,c,d,\operatorname{EabH}(H,a,b,f)\bigr)(g)\\
&=
\begin{cases}
\operatorname{EabH}(H,a,d,f)(g), & b=c,\\
0, & b\ne c,
\end{cases}
-
\begin{cases}
\operatorname{EabH}(H,c,b,f)(g), & d=a,\\
0, & d\ne a.
\end{cases}
\end{aligned}
$$

## D26. `Formalism.QuantumDeterminants.CapCentralH`

For every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $H,P,Q\in M_n$, every $f:M_n\to E$, every $u:\mathbb C$, every $c,d:\operatorname{Fin}n$, and every $g\in M_n$, if

$$
QP=I_n,\qquad PQ=I_n,\qquad H=P^{\mathsf H}J(\varepsilon)P,
$$

and if $\operatorname{SmoothOnH}(H,f)$ and $\operatorname{inUH}(H,g)$, then

$$
\operatorname{capelliH}\bigl(H,u,\operatorname{EabH}(H,c,d,f)\bigr)(g)
=
\operatorname{EabH}\bigl(H,c,d,\operatorname{capelliH}(H,u,f)\bigr)(g).
$$

## D27. `Formalism.QuantumDeterminants.CapLeftH`

For every $n:\mathbb N$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $H\in M_n$, every $f:M_n\to E$, every $u:\mathbb C$, and every $h\in M_n$, one has the equality of functions $M_n\to E$

$$
\operatorname{capelliH}\bigl(H,u,\;x\mapsto f(hx)\bigr)
=
x\mapsto
\operatorname{capelliH}(H,u,f)(hx).
$$

No $\varepsilon$ or smoothness hypothesis occurs.

## D28. `Formalism.QuantumDeterminants.CapHWH`

For every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $H,P,Q\in M_n$, every $f:M_n\to E$, and every $\nu:\operatorname{Fin}n\to\mathbb C$, if

$$
QP=I_n,\qquad PQ=I_n,\qquad H=P^{\mathsf H}J(\varepsilon)P,
$$

and if $\operatorname{SmoothOnH}(H,f)$, and if the highest-weight condition holds:

$$
\forall g,\quad \operatorname{inUH}(H,g)\implies
\left(\forall a,\ \operatorname{EabH}(H,a,a,f)(g)=\nu(a)f(g)\right)
\land
\left(\forall a,b,\ a<b\implies \operatorname{EabH}(H,a,b,f)(g)=0\right),
$$

then for every $g\in M_n$ with $\operatorname{inUH}(H,g)$ and every $u:\mathbb C$,

$$
\operatorname{capelliH}(H,u,f)(g)
=
\left(\prod_{k\in\operatorname{Fin}n}
\bigl(u-(k:\mathbb C)+\nu(k)\bigr)\right)\cdot f(g).
$$

## D29. `Formalism.QuantumDeterminants.EabHJ`

For every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\operatorname{Bool}$, every type $E$ in universe $0$ with `NormedAddCommGroup` and `NormedSpace ℂ` structures, every $f:M_n\to E$, and every $a,b:\operatorname{Fin}n$, one has the equality of functions $M_n\to E$

$$
\operatorname{EabH}\bigl(J(\varepsilon),a,b,f\bigr)
=
\operatorname{EabV}(\varepsilon,a,b,f),
$$

where $J(\varepsilon)$ is `Formalism.REAL.Jm ε`.
