---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/Chosen.lean"
declarations: ["Formalism.MainNotions.GamL", "Formalism.MainNotions.ThickSetLowerBound", "Formalism.MainNotions.ChTT_at", "Formalism.MainNotions.largeOrderResiduePrimes", "Formalism.MainNotions.badTops", "Formalism.MainNotions.BoundsAtX", "Formalism.MainNotions.ChQD_at", "Formalism.MainNotions.ChProviso_at", "Formalism.MainNotions.ChCode_at", "Formalism.MainNotions.ThickSetEventually", "Formalism.MainNotions.ChosenTT", "Formalism.MainNotions.ChosenQD", "Formalism.MainNotions.ChosenProviso", "Formalism.MainNotions.ChosenCode"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "aa13b839b16742df7a43d28f0f97584b473c805d91849a9a913a2cac5aa40b15", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 6, "verified": 14, "wrong": 1}
---

# Setting

The module lies in the namespace `Formalism.MainNotions`, opens `Formalism.BasicNotions`, and is entirely noncomputable. All declarations below are definitions; there are no theorems or instances in this module. The module uses classical choice/decidability in the definitions of `largeOrderResiduePrimes` and `badTops`.

There are two ambient contexts.

1. In the section `AtRecord`, the first ambient variable is an implicit $D:\texttt{D7}$. The type `D7` lies in `Type 1`. Initially there is also an explicit $L:\texttt{SizeData}_2(D)$. The type `SizeData₂ D` lies in `Type`. Within this section, $L$ is later made implicit for D5–D6, then explicit again for D10–D11. The definitions D8–D9 explicitly bind their own $D:\texttt{D7}$, so the ambient $D$ is not an additional parameter there.

2. In the section `Family`, there is an implicit real number $\varepsilon:\mathbb R$ and an explicit family $Fm:\texttt{FamP}(\varepsilon)$. The type `FamP ε` lies in `Type 1`. For each real $x$, `Fm.Ix x` is a type; for each $i:\texttt{Fm.Ix}(x)$, one has $Fm.D(x,i):\texttt{D7}$ and $Fm.L(x,i):\texttt{SizeData}_2(Fm.D(x,i))$. Also $Fm.Gx(x,i):\texttt{G.Inst}(Fm.D(x,i),Fm.L(x,i))$. The type `G.Inst D L` lies in `Type`, and `G.HH D` is an abbreviation for $D.R.A$, also in `Type`.

Notation used below: $\log$ and $\exp$ are real logarithm and exponential; $x^y$ is real exponentiation; $\|z\|$ is complex norm; $\#S$ is finite cardinality; $\operatorname{addOrderOf}$ is the order of a group element; and $\lceil y\rceil_{\mathbb N}$ is the natural-number ceiling.

---

## D1. `Formalism.MainNotions.GamL`

Parameters: implicit $D:\texttt{D7}$, explicit $L:\texttt{SizeData}_2(D)$.

Define

$$
\operatorname{GamL}(L)
=
\exp\!\left(L.\mathrm{CGam}\cdot (D.R.m)^5\cdot D.R.f\cdot L.sc.L\right),
$$

where $D.R.m$ and $D.R.f$ are coerced to real numbers and $L.sc.L$ is the real number from the scale associated to $L$.

---

## D2. `Formalism.MainNotions.ThickSetLowerBound`

Parameters: implicit $D:\texttt{D7}$, explicit $L_0:\texttt{SizeData}_2(D)$.

Define

$$
\operatorname{ThickSetLowerBound}(L_0)
:=
D.\mathrm{host}.\mathrm{secondSet\_card\_lower\_bound}.
$$

The argument $L_0$ is not used in the body.

---

## D3. `Formalism.MainNotions.ChTT_at`

Parameters: implicit $D:\texttt{D7}$, explicit $L:\texttt{SizeData}_2(D)$.

Define $\operatorname{ChTT\_at}$ to be the proposition

$$
\frac{L.sc.\delta_1\cdot D.R.n}{2}
\le
\#(D.\mathrm{host}.\mathrm{TT})
\le
2\cdot L.sc.\delta_1\cdot D.R.n,
$$

where the cardinality is coerced to a real number.

---

## D4. `Formalism.MainNotions.largeOrderResiduePrimes`

Parameters: implicit $D:\texttt{D7}$, explicit $L:\texttt{SizeData}_2(D)$.

Define the finite set of natural numbers

$$
S_L
=
\left\{
p\in\mathbb N
\;\middle|\;
p<\left\lceil L.sc.X'\right\rceil_{\mathbb N},\quad
p\ \text{prime},\quad
\texttt{G.IsResidueClassZero}(D,p),\quad
L.sc.x^{\,L.sc.\varepsilon/4}
\le
(\operatorname{addOrderOf}(\texttt{G.hP}(D,p)):\mathbb R)
\right\}.
$$

Equivalently, one starts with the finite range $0\le p<\lceil L.sc.X'\rceil_{\mathbb N}$ and filters by the displayed conditions. The predicate `G.IsResidueClassZero` and the element `G.hP D p` are as in the reference material.

---

## D5. `Formalism.MainNotions.badTops`

Parameters: implicit $D:\texttt{D7}$, implicit $L:\texttt{SizeData}_2(D)$, explicit $X:\texttt{G.Inst}(D,L)$, explicit $p:\mathbb N$.

Define

$$
\operatorname{badTops}(X,p)
=
\left\{
t\in D.\mathrm{host}.\mathrm{TT}
\;\middle|\;
\neg\,
\texttt{G.Good}\!\left(X,p,\;X.bs(\texttt{G.stepP}(D,p),t)\right)
\right\}.
$$

This is a finite subset of `G.HH D`, i.e. of $D.R.A$.

---

## D6. `Formalism.MainNotions.ChBad_at`

Parameters: implicit $D:\texttt{D7}$, implicit $L:\texttt{SizeData}_2(D)$, explicit $X:\texttt{G.Inst}(D,L)$, explicit $C_b:\mathbb R$.

Let $S_L=\texttt{largeOrderResiduePrimes}(L)$. Define $\operatorname{ChBad\_at}(X,C_b)$ to be the proposition

$$
\sum_{p\in S_L}
\frac{\log p}{p}\,
\#(\operatorname{badTops}(X,p))
\le
4\left(C_b\,L.sc.x^{-2}\right)\,
L.sc.\delta_1\,
D.R.n\,
\sum_{p\in S_L}\frac{\log p}{p},
$$

where all arithmetic is real, the cardinalities are coerced to real numbers, and the sums are finite sums over $S_L$.

---

## D7. `Formalism.MainNotions.BoundsAtX`

Parameters: explicit $x:\mathbb R$, explicit $\varepsilon:\mathbb R$, explicit $C:\mathbb R$, explicit $f:\mathbb N\to\mathbb C$, explicit $M:\mathbb N$.

Define $\operatorname{BoundsAtX}(x,\varepsilon,C,f,M)$ to be the proposition that for every natural number $N$ with $N\ne 0$, and every Dirichlet character $\chi$ modulo $N$,

$$
\texttt{GlobalTheoryTheory.Induces}(\chi,f,M)
$$

implies

$$
\|\texttt{GlobalTheoryTheory.gChi}(\chi,x)\|
\le
x^{\,1/2+\varepsilon}
$$

and

$$
\|\texttt{GlobalTheoryTheory.logDerivativeAtOne}(\chi)\|
\le
C\log x.
$$

This definition has no dependence on the ambient $D$ or $L$.

---

## D8. `Formalism.MainNotions.ChQD_at`

Parameters: explicit $D:\texttt{D7}$, explicit $x:\mathbb R$, explicit $\varepsilon:\mathbb R$, explicit $C:\mathbb R$.

Let $q=D.\mathrm{host}.q$ and $d=D.\mathrm{host}.d$. Define

$$
\operatorname{ChQD\_at}(D,x,\varepsilon,C)
$$

to be the conjunction of the following three propositions:

1. $\operatorname{BoundsAtX}\!\left(x,\varepsilon,C,\texttt{psDir}(q),8qd\right)$;
2. $\operatorname{BoundsAtX}\!\left(x,\varepsilon,C,\texttt{chDir}(d),8qd\right)$;
3. $\operatorname{BoundsAtX}\!\left(x,\varepsilon,C,\;\lambda a\mapsto \texttt{chDir}(d)(a)\cdot\texttt{psDir}(q)(a),\;8qd\right)$.

Here `psDir` and `chDir` are the reference definitions from `GlobalTheoryTheory`.

---

## D9. `Formalism.MainNotions.ChThin_at`

Parameters: explicit $D:\texttt{D7}$, explicit $x:\mathbb R$, explicit $\varepsilon:\mathbb R$, explicit $c:\mathbb R$.

Define $\operatorname{ChThin\_at}(D,x,\varepsilon,c)$ to be the proposition that for every natural $N\ne0$, every Dirichlet character $\chi$ modulo $N$, and every real $y$,

$$
\texttt{GlobalTheoryTheory.IsCharED}(D,\chi)
\;\Longrightarrow\;
\frac{\exp\!\left(x^{\varepsilon/3}\right)}{3}\le y
\;\Longrightarrow\;
\|\texttt{GlobalTheoryTheory.gChi}(\chi,y)\|
\le
y\,\exp\!\left(-c\,x^{\varepsilon/8}\right).
$$

---

## D10. `Formalism.MainNotions.ChProviso_at`

Parameters: implicit $D:\texttt{D7}$, explicit $L:\texttt{SizeData}_2(D)$, explicit $C_0:\mathbb R$.

Define $\operatorname{ChProviso\_at}(L,C_0)$ to be the proposition

$$
\forall u:D.\mathrm{what}_2.\mathrm{Word},
\qquad
C_0^{-1}
\le
\frac{(D.\mathrm{duS}(u):\mathbb R)\cdot \operatorname{GamL}(L)^2}{D.\mathrm{what}_2.\mathrm{Dstar}}
\le
C_0.
$$

Here `D.duS u` is a natural number, coerced to real.

---

## D11. `Formalism.MainNotions.ChCode_at`

Parameters: implicit $D:\texttt{D7}$, explicit $L:\texttt{SizeData}_2(D)$, explicit $C_0:\mathbb R$, explicit $C_H:\mathbb R$.

Define

$$
\operatorname{ChCode\_at}(L,C_0,C_H)
:=
C_0\cdot \operatorname{GamL}(L)^2\cdot L.sc.x^{C_H}
\le
(\# D.\mathrm{what}_2.\mathrm{Word}:\mathbb R).
$$

---

## D12. `Formalism.MainNotions.ThickSetEventually`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$.

Define

$$
\operatorname{ThickSetEventually}(Fm)
:=
\exists x_0:\mathbb R,\;
\forall x\ge x_0,\;
\forall i:\texttt{Fm.Ix}(x),\;
\operatorname{ThickSetLowerBound}(Fm.L(x,i)).
$$

---

## D13. `Formalism.MainNotions.ChosenTT`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$.

Define

$$
\operatorname{ChosenTT}(Fm)
:=
\exists x_0:\mathbb R,\;
\forall x\ge x_0,\;
\forall i:\texttt{Fm.Ix}(x),\;
\operatorname{ChTT\_at}(Fm.L(x,i)).
$$

---

## D14. `Formalism.MainNotions.ChosenBad`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$, explicit $C_b:\mathbb R$.

Define

$$
\operatorname{ChosenBad}(Fm,C_b)
:=
\exists x_0:\mathbb R,\;
\forall x\ge x_0,\;
\forall i:\texttt{Fm.Ix}(x),\;
\operatorname{ChBad\_at}(Fm.Gx(x,i),C_b).
$$

Here the implicit $D$ and $L$ of `ChBad_at` are those of $Fm.Gx(x,i)$, namely $Fm.D(x,i)$ and $Fm.L(x,i)$.

---

## D15. `Formalism.MainNotions.ChosenQD`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$, explicit $C_5:\mathbb R$.

Define

$$
\operatorname{ChosenQD}(Fm,C_5)
:=
\exists x_0:\mathbb R,\;
\forall x\ge x_0,\;
\forall i:\texttt{Fm.Ix}(x),\;
\operatorname{ChQD\_at}(Fm.D(x,i),x,\varepsilon,C_5).
$$

---

## D16. `Formalism.MainNotions.ChosenThin`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$, explicit $c_6:\mathbb R$.

Define

$$
\operatorname{ChosenThin}(Fm,c_6)
:=
\exists x_0:\mathbb R,\;
\forall x\ge x_0,\;
\forall i:\texttt{Fm.Ix}(x),\;
\operatorname{ChThin\_at}(Fm.D(x,i),x,\varepsilon,c_6).
$$

---

## D17. `Formalism.MainNotions.ChosenProviso`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$, explicit $C_0:\mathbb R$.

Define

$$
\operatorname{ChosenProviso}(Fm,C_0)
:=
\exists x_0:\mathbb R,\;
\forall x\ge x_0,\;
\forall i:\texttt{Fm.Ix}(x),\;
\operatorname{ChProviso\_at}(Fm.L(x,i),C_0).
$$

---

## D18. `Formalism.MainNotions.ChosenCode`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$, explicit $C_0:\mathbb R$, explicit $C_H:\mathbb R$.

Define

$$
\operatorname{ChosenCode}(Fm,C_0,C_H)
:=
\exists x_0:\mathbb R,\;
\forall x\ge x_0,\;
\forall i:\texttt{Fm.Ix}(x),\;
\operatorname{ChCode\_at}(Fm.L(x,i),C_0,C_H).
$$

---

## D19. `Formalism.MainNotions.Chosen`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$, and explicit real parameters in the order $C_H,C_0,C_5,c_6,C_b$.

Define

$$
\operatorname{Chosen}(Fm,C_H,C_0,C_5,c_6,C_b)
$$

to be the conjunction

$$
\begin{aligned}
&\operatorname{ThickSetEventually}(Fm)\\
&\land \operatorname{ChosenTT}(Fm)\\
&\land \operatorname{ChosenBad}(Fm,C_b)\\
&\land \operatorname{ChosenQD}(Fm,C_5)\\
&\land \operatorname{ChosenThin}(Fm,c_6)\\
&\land \operatorname{ChosenProviso}(Fm,C_0)\\
&\land \operatorname{ChosenCode}(Fm,C_0,C_H).
\end{aligned}
$$

---

## D20. `Formalism.MainNotions.ChosenE`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$, explicit $C_0:\mathbb R$, explicit $C_H:\mathbb R$.

Define

$$
\operatorname{ChosenE}(Fm,C_0,C_H)
:=
\exists C_5,c_6,C_b:\mathbb R,\;
0<C_5\land 0<c_6\land 0<C_b
\land
\operatorname{Chosen}(Fm,C_H,C_0,C_5,c_6,C_b).
$$

---

## D21. `Formalism.MainNotions.ChosenEx`

Parameters: implicit $\varepsilon:\mathbb R$, explicit $Fm:\texttt{FamP}(\varepsilon)$, explicit $C_H:\mathbb R$.

Define

$$
\operatorname{ChosenEx}(Fm,C_H)
:=
\exists C_0:\mathbb R,\;
1\le C_0\land \operatorname{ChosenE}(Fm,C_0,C_H).
$$
