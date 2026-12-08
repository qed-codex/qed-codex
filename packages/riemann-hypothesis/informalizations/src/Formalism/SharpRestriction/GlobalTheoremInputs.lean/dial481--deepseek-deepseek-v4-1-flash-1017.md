---
module: "src/Formalism/SharpRestriction/GlobalTheoremInputs.lean"
declarations: ["Formalism.MainNotions.condE", "Formalism.MainNotions.Vbound", "Formalism.MainNotions.LinkV_at", "Formalism.MainNotions.LinkV", "Formalism.MainNotions.ShaFinOdd", "Formalism.MainNotions.LinkShaFin", "Formalism.MainNotions.LinkEta", "Formalism.MainNotions.SmallLevelRankEq", "Formalism.MainNotions.LinkIRR", "Formalism.MainNotions.BesselId", "Formalism.MainNotions.NprimeMuR", "Formalism.MainNotions.NuFullF", "Formalism.MainNotions.LinkMu", "Formalism.MainNotions.LinkDIV_at", "Formalism.MainNotions.LinkDIV", "Formalism.MainNotions.InertK", "Formalism.MainNotions.flG", "Formalism.MainNotions.rG", "Formalism.MainNotions.leastPowerExponent", "Formalism.MainNotions.hsDiagFull", "Formalism.MainNotions.GamOf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "00880efb898d662480de8265340880f12a7b51680bc7a8c2c6ebc8c763ed5c00", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 35, "undecided": 14, "verified": 21, "wrong": 0}
---

# Setting

This module is a `noncomputable section` in the namespace `Formalism.MainNotions`. It opens `NumberField` and `Formalism.BasicNotions`. All declarations below are noncomputable definitions in that namespace; the definition of `etaSum` additionally uses classical choice for filtering.

The ambient objects used below include:

- $D : \texttt{D7}$, where `D7` lies in `Type 1`;
- $L : \texttt{SizeData}_2(D)$, where `SizeData₂ D` lies in `Type`;
- $\varepsilon : \mathbb R$ and $Fm : \texttt{FamP}(\varepsilon)$, where `FamP ε` lies in `Type 1`;
- $X : \texttt{G.Inst}(D,L)$, where `G.Inst D L` lies in `Type`;
- $K : \texttt{G.Consts}$, where `G.Consts` lies in `Type`.

We write $n=D.R.n$, $t=D.R.t$, $m=D.R.m$, $f=D.R.f$, $k=D.R.k$, $x=L.sc.x$, $\varepsilon=L.sc.\varepsilon$, and similarly use the field notation from the reference material. The notation $\sum_{e=1}^{t-1}$ means the finite sum over $e\in\mathbb N$ with $1\le e<t$. The notation $\sum'$ is the infinite sum of a summable real series. The symbol $\top$ denotes the top element of $\mathbb N^\infty$.

---

## D1. `Formalism.MainNotions.condE`

For an explicit parameter $D:\texttt{D7}$, this defines

$$
\operatorname{condE}(D)=(D.host.QS)\cdot D.host.q\cdot D.host.d\in\mathbb R,
$$

where the natural numbers $D.host.QS$, $D.host.q$, $D.host.d$ are cast to real numbers.

---

## D2. `Formalism.MainNotions.Vbound`

For explicit parameters $D:\texttt{D7}$ and $C:\mathbb R$, this defines

$$
\operatorname{Vbound}(D,C)
=
C\exp\!\left(C\left(\log\big((D.R.n)(D.R.t)\operatorname{condE}(D)\big)\right)^2\right)\in\mathbb R.
$$

Here $D.R.n$ and $D.R.t$ are cast to real numbers, and $\operatorname{condE}(D)$ is the real number from D1.

---

## D3. `Formalism.MainNotions.LinkV_at`

For explicit parameters $D:\texttt{D7}$ and $C:\mathbb R$, the proposition $\operatorname{LinkV\_at}(D,C)$ asserts: for every finite set $S\subseteq\mathbb N$, if every $l\in S$ is prime, then

$$
\sum_{l\in S}\log(l)\left(\sum_{e=1}^{t-1} D.what_2.shaLen(l,e)\right)
\le \operatorname{Vbound}(D,C),
$$

where $t=D.R.t$, the rational numbers $D.what_2.shaLen(l,e)$ are cast to real numbers, and the bound is the real number from D2.

---

## D4. `Formalism.MainNotions.LinkV`

Let $\varepsilon:\mathbb R$ be implicit, and let $Fm:\texttt{FamP}(\varepsilon)$ and $C:\mathbb R$ be explicit. The proposition $\operatorname{LinkV}(Fm,C)$ asserts that there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$ and all $i:Fm.Ix(x)$,

$$
\operatorname{LinkV\_at}\big(Fm.D(x,i),C\big)
$$

holds.

---

## D5. `Formalism.MainNotions.ShaFinOdd`

For explicit $D:\texttt{D7}$, the proposition $\operatorname{ShaFinOdd}(D)$ asserts: for every natural number $p$ with a prime-ness instance $p$ prime, and every $e:\mathbb N$, if $0<e$ and $e<D.R.t$, then

$$
\texttt{GaloisCohomology.shaLen}\big(D.nd.ldat(p),(e:\mathbb Z)\big)\ne \top
$$

in $\mathbb N^\infty$. Thus the local Sha length at the prime $p$ and twist $e$ is finite for all $1\le e<D.R.t$.

---

## D6. `Formalism.MainNotions.LinkShaFin`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ be explicit. The proposition $\operatorname{LinkShaFin}(Fm)$ asserts that there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$ and all $i:Fm.Ix(x)$, the proposition $\operatorname{ShaFinOdd}(Fm.D(x,i))$ holds.

---

## D7. `Formalism.MainNotions.vvTerm`

For explicit parameters $D:\texttt{D7}$ and $l:\mathbb N$, this defines the real number

$$
\operatorname{vvTerm}(D,l)=
\begin{cases}
\left(\sum_{e=1}^{D.R.t-1}D.what_2.shaLen(l,e)\right)\log l,
& \text{if }l\text{ is prime},\\
0, & \text{if }l\text{ is not prime}.
\end{cases}
$$

Here $D.what_2.shaLen(l,e)\in\mathbb Q$ is cast to $\mathbb R$.

---

## D8. `Formalism.MainNotions.etaSum`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$ and $j:\mathbb N$ be explicit. This defines

$$
\operatorname{etaSum}(L,j)
=
\sum_{\substack{w\in L.supp\\ D.what_2.muAt(w)\ne D.what_2.mu0}}
L.lwP(w)\cdot (D.what_2.places.ramIdx(w):\mathbb R)\cdot (D.what_2.etaJ(j,w):\mathbb R),
$$

where $L.lwP(w)=\texttt{lw}_{D.what_2.LL}(D.plEq(w))$ and $D.what_2.etaJ(j,w)\in\mathbb Q$ is cast to $\mathbb R$. The sum is over the support $L.supp$, filtered by the condition that the tuple $D.what_2.muAt(w)$ is not the base tuple $D.what_2.mu0$.

---

## D9. `Formalism.MainNotions.LinkN_at`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$, $j:\mathbb N$, and $C:\mathbb R$ be explicit. The proposition $\operatorname{LinkN\_at}(L,j,C)$ is the implication: if the series $l\mapsto \operatorname{vvTerm}(D,l)$ is summable, then

$$
\operatorname{etaSum}(L,j)
\le
(L.dZ0(j):\mathbb R)\left(
C\left(
(D.R.f:\mathbb R)(D.R.m:\mathbb R)(L.sc.b)(L.sc.L)^2
+
(\log L.sc.x)^2 L.Nc
\right)
+
\sum'_{l:\mathbb N}\operatorname{vvTerm}(D,l)
\right).
$$

Here $L.sc.L=(L.sc.x)^{L.sc.\varepsilon}$, and all natural numbers such as $D.R.f$, $D.R.m$, and $L.dZ0(j)$ are cast to real numbers.

---

## D10. `Formalism.MainNotions.LinkN`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ be explicit. The proposition $\operatorname{LinkN}(Fm)$ asserts that there exist $C,x_0\in\mathbb R$ such that for all real $x\ge x_0$, all $i:Fm.Ix(x)$, if $\operatorname{ShaFinOdd}(Fm.D(x,i))$ holds, then for every $j\in\texttt{SizeData₂.lifts}(Fm.D(x,i))$,

$$
\operatorname{LinkN\_at}\big(Fm.L(x,i),j,C\big)
$$

holds.

---

## D11. `Formalism.MainNotions.LinkEta`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ be explicit. The proposition $\operatorname{LinkEta}(Fm)$ asserts that there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$ and all $i:Fm.Ix(x)$, the property

$$
\texttt{N.LocsCoverTw}(Fm.D(x,i))
$$

holds. This is the local-covering condition for twisted places from the reference material.

---

## D12. `Formalism.MainNotions.SmallLevelRankEq`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ be explicit. The proposition $\operatorname{SmallLevelRankEq}(Fm)$ asserts that there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$, all $i:Fm.Ix(x)$, and all $j\in\texttt{SizeData₂.lifts}(Fm.D(x,i))$,

$$
(Fm.L(x,i)).dZ0(j)=(Fm.D(x,i)).what_2.D0.
$$

Both sides are natural numbers.

---

## D13. `Formalism.MainNotions.LinkIRR`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ be explicit. The proposition $\operatorname{LinkIRR}(Fm)$ asserts that there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$ and all $i:Fm.Ix(x)$,

$$
\texttt{Rows.DelpNonneg}((Fm.D(x,i)).what_2)
\quad\text{and}\quad
(Fm.D(x,i)).what_2.delp
\le
\exp\!\left(-x^{Fm.ez/7}\right).
$$

Here $Fm.ez=\varepsilon/Fm.J$, and `Rows.DelpNonneg` is the condition $0\le delp$. Thus the density parameter $delp$ is nonnegative and exponentially small for large $x$.

---

## D14. `Formalism.MainNotions.DIVinN_at`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$, $j:\mathbb N$, and $C:\mathbb R$ be explicit. The proposition $\operatorname{DIVinN\_at}(L,j,C)$ asserts

$$
\operatorname{etaSum}(L,j)
\le
(D.what_2.D0:\mathbb R)\left(
C(L.sc.x)^{L.sc.\varepsilon}(L.B0+L.Nc)
\right).
$$

Here $D.what_2.D0$ is cast to $\mathbb R$, and $L.B0,L.Nc$ are the real quantities from the reference material.

---

## D15. `Formalism.MainNotions.DIVinN`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ be explicit. The proposition $\operatorname{DIVinN}(Fm)$ asserts that there exist $C,x_0\in\mathbb R$ such that for all real $x\ge x_0$, all $i:Fm.Ix(x)$, and all $j\in\texttt{SizeData₂.lifts}(Fm.D(x,i))$,

$$
\operatorname{DIVinN\_at}\big(Fm.L(x,i),j,C\big)
$$

holds.

---

## D16. `Formalism.MainNotions.BesselId`

For explicit $D:\texttt{D7}$, the proposition $\operatorname{BesselId}(D)$ is the conjunction of:

1. $D.BuRational$ holds;
2. there exists a linear isometric equivalence
   

$$
V:D.what_2.EE\simeq_{\mathbb C} D.what_2.EE
$$

   such that for every word $u:D.what_2.Word$, there exists a nonzero complex scalar $a$ and a linear isometric equivalence
   

$$
U:D.what_2.Mu(u)\simeq_{\mathbb C}D.what_2.Mu(u)
$$

   with
   

$$
D.what_2.Bu(u,\varphi,F)
   =
   a\cdot D.besS\big(u,U(\varphi),V(F)\big)
$$

   for all $\varphi:D.what_2.Mu(u)$ and $F:D.what_2.EE$.

Here $D.besS$ is the Bessel-type expression attached to $D$ from the reference material.

---

## D17. `Formalism.MainNotions.NprimeMuR`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$ and $C:\mathbb R$ be explicit. The proposition $\operatorname{NprimeMuR}(L,C)$ asserts that for every word $u:D.what_2.Word$,

$$
\left|
\mu(D.div.Nu(u))
-
\mu(L.NuH(u))
-
\sum_{w\in L.supp}\operatorname{sz}(w,L.sg(u,w))
\right|
\le
C\cdot L.sc.X''(D.R.n).
$$

Here $L.NuH(u)$ is the Hermitian lattice obtained from $D.div.Nu(u)$ by replacing its lattice with $L.NuLat(u)$. The quantity $\operatorname{sz}(w,y)$ is

$$
\operatorname{sz}(w,y)=2\,L.lwP(w)\,(D.what_2.places.ramIdx(w):\mathbb R)\,y,
$$

and

$$
L.sg(u,w)=\sum_{j=1}^{D.R.m}\big(L.gainD(j,w)+L.F(j,w)-L.E(u,j,w)\big),
$$

where $L.gainD(j,w)=0$ if $D.what_2.places.resChar(w)\in L.drop$, and $L.gainD(j,w)=L.gain(j,w)$ otherwise.

---

## D18. `Formalism.MainNotions.NuFullF`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ be explicit. The proposition $\operatorname{NuFullF}(Fm)$ asserts that there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$ and all $i:Fm.Ix(x)$,

$$
(Fm.D(x,i)).NuFull
$$

holds, i.e. for every word $u$, the lattice $(D.div.Nu(u)).L$ is finitely generated and spans the whole ambient space over $D.what_2.LL$.

---

## D19. `Formalism.MainNotions.LinkMu`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ be explicit. The proposition $\operatorname{LinkMu}(Fm)$ asserts that there exist $C,x_0\in\mathbb R$ such that for all real $x\ge x_0$ and all $i:Fm.Ix(x)$,

$$
\operatorname{NprimeMuR}\big(Fm.L(x,i),C\big)
$$

holds, with the implicit $D$ taken to be $Fm.D(x,i)$.

---

## D20. `Formalism.MainNotions.LinkDIV_at`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$, $C:\mathbb R$, $Cabs:\mathbb R$, and $CH:\mathbb R$ be explicit. The proposition $\operatorname{LinkDIV\_at}(L,C,Cabs,CH)$ is the conjunction of the following statements.

1. $D.div.OneMapIntoCC$.

2. With $x=L.sc.x$ and $b=L.sc.b$,
   

$$
\texttt{sFrame}(D.div.Nu,D.div.h)+D.div.RR.muMax
   \le
   x^{CH}\,b.
$$

3. $L.ZeroAbove$.

4. $\operatorname{BesselId}(D)$.

5. $D.RRFull$.

6. For every word $u$, if $D.div.Bk(u)\ne 0$, then
   

$$
\texttt{HN.htMap}\big((D.div.Nu(u)).b,(D.div.Nu(u)).X,
   D.div.RR.dualB,D.div.RR.dualX,D.div.Bk(u)\big)
   \le
   D.div.h(u).
$$

7. For every word $u$,
   

$$
D.div.RR.muDual+D.div.h(u)-L.Fo
   \le
   L.MAIN(u)
   +
   C\,|D.host.TT|\,L.sc.a\,L.La
   +
   C\,(D.R.m:\mathbb R)\,(L.B0+L.Nc)\,x^{Cabs\cdot L.sc.\varepsilon},
$$

   where $|D.host.TT|$ is the cardinality of the finite set $D.host.TT$, cast to $\mathbb R$.

8. For every word $u$ and every $j\in\texttt{SizeData₂.lifts}(D)$,
   

$$
\left|
   \sum_{w\in L.supp}\operatorname{sz}(w,L.E(u,j,w))
   -
   \left(\sum_{t\in D.host.TT}(L.aT(t):\mathbb R)\right)
   \log\big((D.host.g(0):\mathbb R)(D.host.g(1):\mathbb R)\big)
   \right|
   \le
   C\,L.B0.
$$

9. For all words $u,u'$,
   

$$
\left|
   \left(
   D.div.h(u)+
   \left(\sum_{t\in D.host.TT}(L.aT(t):\mathbb R)\right)
   \log((D.mem(u)).A.T:\mathbb R)
   \right)
   -
   \left(
   D.div.h(u')+
   \left(\sum_{t\in D.host.TT}(L.aT(t):\mathbb R)\right)
   \log((D.mem(u')).A.T:\mathbb R)
   \right)
   \right|
   \le
   C\left(
   |D.host.TT|\,L.sc.a\,L.La
   +
   (D.R.m:\mathbb R)\,L.B0
   \right).
$$

---

## D21. `Formalism.MainNotions.LinkDIV`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$, $Cabs:\mathbb R$, and $CH:\mathbb R$ be explicit. The proposition $\operatorname{LinkDIV}(Fm,Cabs,CH)$ asserts that there exist $C,x_0\in\mathbb R$ such that for all real $x\ge x_0$ and all $i:Fm.Ix(x)$,

$$
\operatorname{LinkDIV\_at}\big(Fm.L(x,i),C,Cabs,CH\big)
$$

holds, with the implicit $D$ taken to be $Fm.D(x,i)$.

---

## D22. `Formalism.MainNotions.LinkDIVt`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$, $Cabs:\mathbb R$, and $CH:\mathbb R$ be explicit. The proposition $\operatorname{LinkDIVt}(Fm,Cabs,CH)$ is the implication

$$
\operatorname{LinkEta}(Fm)\to
\operatorname{DIVinN}(Fm)\to
\operatorname{LinkDIV}(Fm,Cabs,CH).
$$

Thus, under the local-covering condition and the $DIVinN$ estimate, it asserts the full $\operatorname{LinkDIV}$ bound.

---

## D23. `Formalism.MainNotions.InertK`

For explicit $D:\texttt{D7}$ and $p:\mathbb N$, the proposition $\operatorname{InertK}(D,p)$ asserts

$$
D.host.cls(p)=\texttt{PrimeClass.signal}
\quad\text{or}\quad
D.host.cls(p)=\texttt{PrimeClass.inertClass}.
$$

There is no hypothesis that $p$ itself is prime.

---

## D24. `Formalism.MainNotions.flG`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$, $C:\mathbb R$, and $p:\mathbb N$ be explicit. This defines

$$
\operatorname{flG}(L,C,p)
=
C\,(D.R.f:\mathbb R)\,((D.R.N(D.R.m)):\mathbb R)^2
\log_p(L.sc.a)
+
C\,(D.R.f:\mathbb R)\left(\log_p(L.sc.a)\right)^2,
$$

where $\log_p$ is the real logarithm base $p$. The natural numbers $D.R.f$ and $D.R.N(D.R.m)$ are cast to $\mathbb R$.

---

## D25. `Formalism.MainNotions.rG`

For explicit $\varepsilon:\mathbb R$, this defines the natural number

$$
\operatorname{rG}(\varepsilon)
=
\left\lceil
\frac{8\big((2+8\varepsilon)+2\big)}{\varepsilon}
\right\rceil_{\mathbb N}
+
1,
$$

where $\lceil\cdot\rceil_{\mathbb N}$ denotes the natural-number ceiling of a real number.

---

## D26. `Formalism.MainNotions.leastPowerExponent`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$ and $p:\mathbb N$ be explicit. This defines the natural number

$$
\operatorname{leastPowerExponent}(L,p)
=
\left\lceil
\log_p\!\left(
(D.R.k:\mathbb R)^2\,(L.sc.x)^{3\,\texttt{Scale.A}}
\right)
\right\rceil_{\mathbb N}
+
1.
$$

Here `Scale.A` is the real constant $26$, so the exponent is $x^{78}$, and $\log_p$ is the real logarithm base $p$.

---

## D27. `Formalism.MainNotions.loG`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$, $C:\mathbb R$, $bo:\mathbb R$, and $p:\mathbb N$ be explicit. Let $s=L.sc$, $x=s.x$, $b'=s.b'$, $a=s.a$, $\eta=L.etaSz$, $Sc=L.Sc$, $\delta_1=s.delta1$, and $w''(n)=s.w''(D.R.n)$. Define

$$
pr=
\begin{cases}
C\,\operatorname{rG}(s.\varepsilon)\,b'\,\log x,
& \text{if }D.host.cls(p)=\texttt{PrimeClass.inertClass}
\text{ and }p<s.p0(D.R.k),\\[2mm]
C\left(
\dfrac{b'}{x}+\eta+Sc+
\dfrac{(w''(D.R.n)+D.R.t)\log x}{\delta_1}
\right)+bo,
& \text{if }D.host.cls(p)=\texttt{PrimeClass.inertClass},\\
& \quad p\ge s.p0(D.R.k),\ p<s.X',\\[2mm]
0, & \text{otherwise}.
\end{cases}
$$

Define

$$
orr=
\begin{cases}
C\log x\left(
\dfrac{L.LaG\cdot a}{p\cdot D.R.k}
+
\begin{cases}
a\,p^{-\operatorname{leastPowerExponent}(L,p)}, & \text{if }p<s.p0(D.R.k),\\
a/p^2, & \text{if }p\ge s.p0(D.R.k),
\end{cases}
\right),
& \text{if }D.host.cls(p)=\texttt{PrimeClass.inertClass}\text{ and }p<s.X',\\[3mm]
0, & \text{otherwise}.
\end{cases}
$$

Then

$$
\operatorname{loG}(L,C,bo,p)
=
C\,(L.Sc+D.R.k+L.etaSz)\,
\log_p(2s.a)
+
pr+orr.
$$

All occurrences of natural numbers in real arithmetic are cast to $\mathbb R$.

---

## D28. `Formalism.MainNotions.LinkG_at`

Let $D:\texttt{D7}$ and $L:\texttt{SizeData}_2(D)$ be implicit, and let $X:\texttt{G.Inst}(D,L)$, $K:\texttt{G.Consts}$, $C:\mathbb R$, and $bo:\mathbb R$ be explicit. The proposition $\operatorname{LinkG\_at}(X,K,C,bo)$ is the conjunction of the following statements.

1. For every word $u:D.what_2.Word$ and every place $w:D.what_2.places.Pl$, if
   

$$
D.what_2.places.resChar(w)\ne (D.mem(u)).A.T,
$$

   then all three of the following hold:
   - 

$$
\texttt{DV.LocLe}\big(
     D.plEq(w),
     \big\lfloor \texttt{DV.ur}(D,w,L.tau(w))\big\rfloor_{\mathbb N},
     L.NuLat(u),
     \texttt{DV.MramL}(D,u)
     \big),
$$

     where $\texttt{DV.ur}(D,w,y)=(D.what_2.places.ramIdx(w):\mathbb R)y$;
   - 

$$
(L.lenMN(u,w):\mathbb R)
     \le
     (D.duS(u):\mathbb R)\,(L.tau(w)+L.io(w));
$$

   - if
     

$$
\texttt{G.VV}(X,K,\texttt{G.aL}(L),\texttt{G.bL}(L),
     D.what_2.places.resChar(w))=\varnothing,
$$

     then
     

$$
L.tau(w)=0,\qquad L.io(w)=0,\qquad L.lenMN(u,w)=0.
$$

2. For every $p:\mathbb N$ and every $t_0\in \texttt{G.VV}(X,K,\texttt{G.aL}(L),\texttt{G.bL}(L),p)$,
   

$$
\texttt{G.Sv}(X,K,\texttt{G.aL}(L),\texttt{G.bL}(L),p,t_0)
   \le
   2\,(D.R.m:\mathbb R)\,(\texttt{G.Nv}(X,p,t_0):\mathbb R)\,\frac{L.sc.a}{p}.
$$

3. For every place $w:D.what_2.places.Pl$, if
   

$$
\operatorname{InertK}(D,D.what_2.places.resChar(w))
   \quad\text{and}\quad
   (D.what_2.places.resChar(w):\mathbb R)\le L.sc.X''(D.R.n),
$$

   then:
   - for every $j\in\texttt{SizeData₂.lifts}(D)$,
     

$$
0\le L.gain(j,w)
     \quad\text{and}\quad
     L.gain(j,w)\le
     \frac{4\,|D.host.TT|\,L.sc.a}{(D.what_2.places.resChar(w):\mathbb R)};
$$

   - the inequality
     

$$
\sum_{j\in\texttt{lifts}(D)}
     \sum_{t\in L.TTw(w)}
     \left(
     L.vonMangoldtClassSum(j,t,D.what_2.places.resChar(w))
     -
     \operatorname{loG}(L,C,bo,D.what_2.places.resChar(w))
     \right)
     -
     (D.R.m:\mathbb R)\,
     \operatorname{flG}(L,C,D.what_2.places.resChar(w))
     \le
     \left(
     \sum_{j\in\texttt{lifts}(D)}L.gain(j,w)
     \right)
     -
     L.tau(w).
$$

4. $\texttt{G.ServedOrbitsContained}(X,K,\texttt{G.aL}(L),\texttt{G.bL}(L))$.

5. $\texttt{G.MeanKappaBound}(X,K)$.

---

## D29. `Formalism.MainNotions.LinkG`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ be explicit. The proposition $\operatorname{LinkG}(Fm)$ asserts that there exist $C,x_0\in\mathbb R$ and a function $\delta:\mathbb R\to\mathbb R$ such that

$$
\delta(x)\to 0\quad\text{as }x\to+\infty,
$$

and for all real $x\ge x_0$ and all $i:Fm.Ix(x)$,

$$
\operatorname{LinkG\_at}\left(
Fm.Gx(x,i),
Fm.GK,
C,
\big((Fm.L(x,i)).sc.b\big)^{\delta(x)}
\right)
$$

holds.

---

## D30. `Formalism.MainNotions.hsDiagFull`

For explicit $D:\texttt{D7}$ and $u:D.what_2.Word$, this defines

$$
\operatorname{hsDiagFull}(D,u)
=
\texttt{S.hsNormSq}\big(
\texttt{S.KD}(D,u,u)
-
\operatorname{id}_{\mathbb C}(D.s.Cu(u))
\big).
$$

Thus it is the squared Hilbert–Schmidt norm of the endomorphism

$$
\texttt{S.KD}(D,u,u)-\operatorname{id}
$$

of the Hilbert space $D.s.Cu(u)$.

---

## D31. `Formalism.MainNotions.LinkS_at`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$, $C_0:\mathbb R$, $Gam:\mathbb R$, $\eta_0:\mathbb R$, $\eta_1:\mathbb R$, and $e_0:\mathbb R$ be explicit. The proposition $\operatorname{LinkS\_at}(L,C_0,Gam,\eta_0,\eta_1,e_0)$ is the implication:

if for every word $u:D.what_2.Word$,

$$
C_0^{-1}
\le
\frac{(D.duS(u):\mathbb R)\,Gam^2}{D.what_2.Dstar}
\le
C_0,
$$

then all three of the following hold:

1. for all words $u,u'$ with $u\ne u'$,
   

$$
L.hsSq(u,u')
   \le
   (1+\eta_0)\,
   \frac{(D.duS(u):\mathbb R)(D.duS(u'):\mathbb R)}{D.what_2.Dstar};
$$

2. for every word $u$,
   

$$
\operatorname{hsDiagFull}(D,u)
   \le
   e_0\,(D.duS(u):\mathbb R);
$$

3. 

$$
(D.what_2.Dall:\mathbb R)
   \le
   (1+\eta_1)\,D.what_2.Dstar.
$$

---

## D32. `Formalism.MainNotions.GamOf`

Let $D:\texttt{D7}$ be implicit and let $L:\texttt{SizeData}_2(D)$ be explicit. This defines

$$
\operatorname{GamOf}(L)
=
\exp\!\left(
L.CGam\cdot(D.R.m:\mathbb R)^5\cdot(D.R.f:\mathbb R)\cdot L.sc.L
\right).
$$

Here $L.sc.L=(L.sc.x)^{L.sc.\varepsilon}$.

---

## D33. `Formalism.MainNotions.LinkS`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$ and $C_0:\mathbb R$ be explicit. The proposition $\operatorname{LinkS}(Fm,C_0)$ asserts that there exists $x_0\in\mathbb R$ such that for all real $x\ge x_0$ and all $i:Fm.Ix(x)$, there exist $\eta_0,\eta_1,e_0\in\mathbb R$ with

$$
0\le e_0,
$$

$$
\eta_0\le \exp\!\left(-x^{\varepsilon/8}\right),
\qquad
\eta_1\le \exp\!\left(-x^{\varepsilon/8}\right),
\qquad
\sqrt{e_0}\le \exp\!\left(-x^{\varepsilon/8}\right),
$$

and such that

$$
\operatorname{LinkS\_at}\left(
Fm.L(x,i),C_0,\operatorname{GamOf}(Fm.L(x,i)),\eta_0,\eta_1,e_0
\right)
$$

holds.

---

## D34. `Formalism.MainNotions.GlobalTheoremInputs`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$, $Cabs:\mathbb R$, $CH:\mathbb R$, and $C_0:\mathbb R$ be explicit. The proposition $\operatorname{GlobalTheoremInputs}(Fm,Cabs,CH,C_0)$ is the conjunction

$$
\operatorname{LinkG}(Fm)
\land
\operatorname{LinkS}(Fm,C_0)
\land
\operatorname{LinkIRR}(Fm)
\land
\operatorname{LinkDIV}(Fm,Cabs,CH)
\land
\operatorname{LinkMu}(Fm).
$$

---

## D35. `Formalism.MainNotions.LinkGLOBAL`

Let $\varepsilon:\mathbb R$ be implicit and let $Fm:\texttt{FamP}(\varepsilon)$, $Cabs:\mathbb R$, $CH:\mathbb R$, $C_0:\mathbb R$, $eD:\mathbb R$, and $eL:\mathbb R$ be explicit. The proposition

$$
\operatorname{LinkGLOBAL}(Fm,Cabs,CH,C_0,eD,eL)
$$

is the implication

$$
\operatorname{ChosenE}(Fm,C_0,CH)
\to
\operatorname{GlobalTheoremInputs}(Fm,Cabs,CH,C_0)
\to
\exists K,cHH,eK,CL,x_0\in\mathbb R,\ 
\forall x\in\mathbb R,\ 
x\ge x_0 \to x\in Fm.Win \to
\operatorname{ChainTied}(Fm,eD,eL,K,cHH,eK,CL,x).
$$

Thus, from the chosen-code existence condition and the global theorem inputs, it produces real constants $K,cHH,eK,CL,x_0$ such that the chained local/global estimate `ChainTied` holds for every sufficiently large $x$ in the family’s window $Fm.Win$.
