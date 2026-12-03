---
module: "src/Formalism/SharpRestriction/LevelLetterCocycles/LocalSituation.lean"
declarations: ["Formalism.MainNotions.LocalSituation.vZ", "Formalism.MainNotions.LocalSituation.n0", "Formalism.MainNotions.LocalSituation.mN", "Formalism.MainNotions.LocalSituation.cTB", "Formalism.MainNotions.LocalSituation.bkADim", "Formalism.MainNotions.LocalSituation.bkARightExact", "Formalism.MainNotions.LocalSituation.liftQ", "Formalism.MainNotions.LocalSituation.TateFilteredInvariants", "Formalism.MainNotions.LocalSituation.contCore", "Formalism.MainNotions.LocalSituation.fontCore", "Formalism.MainNotions.LocalSituation.filDualCore", "Formalism.MainNotions.LocalSituation.AinfL", "Formalism.MainNotions.LocalSituation.xiU", "Formalism.MainNotions.LocalSituation.inclW_act", "Formalism.MainNotions.LocalSituation.botExt", "Formalism.MainNotions.LocalSituation.mem_GK_bot", "Formalism.MainNotions.LocalSituation.xi_dvd_act", "Formalism.MainNotions.LocalSituation.zlMod", "Formalism.MainNotions.LocalSituation.logZl", "Formalism.MainNotions.LocalSituation.adm1", "Formalism.MainNotions.LocalSituation.adm2", "Formalism.MainNotions.LocalSituation.adm3", "Formalism.MainNotions.LocalSituation.ArchimedeanSignatureMatching", "Formalism.MainNotions.LocalSituation.adm5", "Formalism.MainNotions.LocalSituation.adm6", "Formalism.MainNotions.LocalSituation.adm7", "Formalism.MainNotions.LocalSituation.adm8"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6c7907f7e18dc8674d08d102e288a43b6f914dad59b515f3102e7abf6d92cdab", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 95, "undecided": 52, "verified": 27, "wrong": 16}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.MainNotions.LocalSituation`. It opens the namespaces `Formalism.WeaklyAdmissibleFiltrations`, `Formalism.BasicNotions`, `Formalism.BasicNotions.Loc`, `Formalism.MainNotions.N`, `Module`, and `TensorProduct`. All declarations below are therefore in the namespace `Formalism.MainNotions.LocalSituation`.

The main ambient object is the structure `Sit` (D7). In the “local” part of the module one fixes $S:\mathrm{Sit}$ and $E:S.\mathrm{Comparison}_2$, and many definitions depend on these. The structure $S$ is a type in `Type 1`: it contains fields which are themselves types in `Type`, namely $G,Q_p,K_0,K,B,B_{\mathrm{dR}},LL,O,RA,RW$. The abbreviation $S.\mathrm{Comparison}_2$ is also in `Type 1`.

The BK section has implicit parameters

$$
G,\ Q_p,\ K_0,\ K,\ B,\ B_{\mathrm{dR}},
$$

with $G$ a topological group, $Q_p,K_0,K$ fields, $B,B_{\mathrm{dR}}$ commutative rings, the relevant algebra and scalar-tower assumptions, a topology on $Q_p$, and an explicit period datum $\mathrm{PD}$. These parameters apply to D36–D44.

The Xi section has parameters

$$
O,\ G,\ WC,\ AA,\ act,\ \xi,
$$

where $O$ is a commutative ring, $G$ a group, $WC$ a commutative $O$-algebra, $AA$ a subalgebra of $WC$, $act:G\to (WC\simeq_O WC)$, and $\xi\in WC^\times$. These apply to D45–D57.

The Coc section has parameters $R,G,X,\rho$, where $R$ is a commutative ring, $G$ a topological group, $X$ an $R$-module with topology, and $\rho$ a representation of $G$ on $X$. These apply to D58–D60.

The AinfC section has a prime $l$, a local prime datum $P$, and $AI:\mathrm{LocAinf}\,l\,P$. These apply to D62–D68.

The later declarations D69–D95 are global in the namespace and use the reference structures $D7$, `LocTheory`, `HWOf`, `FonOf`, etc.

All structure fields enclosed in square brackets below are typeclass fields; I list them as assumptions.

---

## D1. `Formalism.MainNotions.LocalSituation.vZ`

For natural numbers $l,z$, define

$$
vZ(l,z)=\operatorname{padicValInt}(l,z)\in\mathbb N.
$$

Here the second argument is an integer $z$, and the result is the $l$-adic valuation of $z$ as a natural number.

---

## D2. `Formalism.MainNotions.LocalSituation.n0`

For natural numbers $l,H_0$, define

$$
n_0(l,H_0)=\min\{\,n\in\mathbb N\mid H_0\le l^n(l-1)\,\}.
$$

The minimum is taken with `sInf` in $\mathbb N$. Natural subtraction is used in $l-1$.

---

## D3. `Formalism.MainNotions.LocalSituation.mN`

For natural numbers $l,s,H_0$, define

$$
m_N(l,s,H_0)=2s+n_0(l,H_0)+1.
$$

---

## D4. `Formalism.MainNotions.LocalSituation.rI`

For $l,m\in\mathbb N$, a set $U\subseteq\mathbb Z$, and $i\in\mathbb Z$, define

$$
rI(l,m,U,i)
=
\sum_{\substack{u\in\mathbb Z\\u\in U,\ u\ne i}}
\bigl(m+vZ(l,u-i)\bigr).
$$

This is a finite sum in $\mathbb N$.

---

## D5. `Formalism.MainNotions.LocalSituation.cLL`

For $l,m,vdeg\in\mathbb N$, $U\subseteq\mathbb Z$, and $a,b\in\mathbb Z$, define

$$
cLL(l,m,vdeg,U,a,b)
=
vdeg+\sum_{i\in [a,b)\cap\mathbb Z}
\bigl(2+\max(1,rI(l,m,U,i))\bigr).
$$

The sum is over the integer interval $a\le i<b$.

---

## D6. `Formalism.MainNotions.LocalSituation.cTB`

For natural numbers $l,s,e,gK,c$, define

$$
cTB(l,s,e,gK,c)
=
c+(e+2)s+\operatorname{padicValNat}(l,e)
+\frac{e}{l-1}+1
+\bigl(s+\operatorname{padicValNat}(l,e+1)\bigr)+gK.
$$

The division is natural-number division and $l-1$ is natural subtraction.

---

## D7. `Formalism.MainNotions.LocalSituation.Sit`

This is a structure in `Type 1`. Its fields, in order, are:

1. $G:\mathrm{Type}$, with a group structure `grp` and a topology `topG`.
2. $Q_p,K_0,K:\mathrm{Type}$, with field structures on each.
3. Algebra structures $Q_p\to K_0$, $Q_p\to K$, $K_0\to K$, and the scalar tower $Q_p\to K_0\to K$.
4. $B,B_{\mathrm{dR}}:\mathrm{Type}$, with commutative ring structures.
5. Algebra structures $Q_p\to B$, $K_0\to B$, and scalar tower $Q_p\to K_0\to B$.
6. Algebra structures $Q_p\to B_{\mathrm{dR}}$, $K_0\to B_{\mathrm{dR}}$, $K\to B_{\mathrm{dR}}$, and scalar towers
   

$$
Q_p\to K\to B_{\mathrm{dR}},\qquad
   K_0\to K\to B_{\mathrm{dR}},\qquad
   Q_p\to K_0\to B_{\mathrm{dR}}.
$$

7. A period datum
   

$$
\mathrm{PD}:\mathrm{PeriodData}(G,Q_p,K_0,K,B,B_{\mathrm{dR}}).
$$

8. $LL:\mathrm{Type}$, with a field structure, an algebra $Q_p\to LL$, and a topology on $LL$.
9. $O:\mathrm{Type}$, with a commutative ring structure and an algebra $O\to LL$.
10. A valuation
    

$$
v:\mathrm{AddValuation}(LL,\mathbb Q\cup\{\infty\}).
$$

11. $n:\mathbb N$.
12. A local Wach module $W:\mathrm{LocWach}(\mathrm{PD},LL,O,v,n)$.
13. $RA,RW:\mathrm{Type}$, commutative ring structures, and algebra structures $O\to RA$, $O\to RW$.
14. An algebra map $\mathrm{inclR}:RA\to_O RW$.
15. An algebra endomorphism $\phi_R:RW\to_O RW$.
16. A family $g_R:G\to (RW\to_O RW)$.
17. An element $\pi_A:RA$.
18. A function $\mathrm{degKj}:\mathbb N\to\mathbb N$.
19. A natural number $\mathrm{degK}$.
20. A subgroup $I_K\le G$.

---

## D8. `Formalism.MainNotions.LocalSituation.sit`

Given a local theory `LT`, a family `HW` of local HW data, a prime $l$, a local Ainf datum $AI$, a finite extension $K$, $s:\mathbb N$, a finite extension $LL$, and $h:\mathrm{Good}(K,s,LL)$, the definition constructs a `Sit` $S$ as follows:

- $S.G=\mathrm{GK}(K)$;
- $S.Q_p=\mathbb Q_l$;
- $S.K_0=K_0(K)$;
- $S.K=K$;
- $S.B=(LT(l)).R.B$;
- $S.B_{\mathrm{dR}}=(LT(l)).R.B_{\mathrm{dR}}$;
- $S.\mathrm{PD}=(LT(l)).\mathrm{PD}(K)$;
- $S.LL=LL$;
- $S.O=\mathcal O_{LL}$;
- $S.v=(LT(l)).v(LL)$;
- $S.n=\operatorname{finrank}_{\mathbb Q_l}K_0(K)$;
- $S.W=(HW(l)).W(K,s,LL,h)$;
- $S.RA=RA(LL)$, $S.RW=RW(LL)$;
- $S.\mathrm{inclR}=\mathrm{inclR}(LL)$;
- $S.\phi_R=\phi_{RW}(LL)$;
- $S.g_R(g)=AI.\mathrm{gRW}(LL,g)$ for $g\in \mathrm{GK}(K)$, regarded in $G_{\mathbb Q_l}$;
- $S.\pi_A=1\otimes_{\mathbb Z_l}(\mathrm{teichmuller}_l(AI.\varepsilon\mathrm{root}(s))-1)$;
- $S.\mathrm{degKj}(j)=\operatorname{finrank}_{\mathbb Q_l}(K_s(K,j))$;
- $S.\mathrm{degK}=\operatorname{finrank}_{\mathbb Q_l}K$;
- $S.I_K=IK(K)$.

---

## D9. `Formalism.MainNotions.LocalSituation.Sit.Comparison₂`

For $S:\mathrm{Sit}$, this is an abbreviation in `Type 1`:

$$
S.\mathrm{Comparison}_2
:=
\mathrm{EtTie}(S.W,S.RA,S.RW,S.\mathrm{inclR},S.\phi_R,S.g_R,S.\pi_A).
$$

It is the type of comparisons between the Wach module and the étale/Wach side.

---

## D10. `Formalism.MainNotions.LocalSituation.ell`

For $S:\mathrm{Sit}$, define

$$
\ell(S)=S.\mathrm{PD}.p\in\mathbb N.
$$

This is an abbreviation.

---

## D11. `Formalism.MainNotions.LocalSituation.vdegMs`

For $S:\mathrm{Sit}$ and $m:\mathbb N$, define

$$
\mathrm{vdegMs}(m)
=
\operatorname{padicValNat}(\ell(S),S.\mathrm{degKj}(m))
-
\operatorname{padicValNat}(\ell(S),S.\mathrm{degKj}(S.W.s)).
$$

The subtraction is natural subtraction.

---

## D12. `Formalism.MainNotions.LocalSituation.gK`

For $S:\mathrm{Sit}$, define

$$
gK(S)
=
\operatorname{padicValNat}(\ell(S),S.\mathrm{degKj}(S.W.s))
-
\operatorname{padicValNat}(\ell(S),S.\mathrm{degK}).
$$

Again the subtraction is natural subtraction.

---

## D13. `Formalism.MainNotions.LocalSituation.Jset`

For $S:\mathrm{Sit}$ and $Y:\mathrm{LocLat}(S.G,S.Q_p,S.LL,S.O)$, define

$$
Jset(S,Y)
=
\left\{
a\in\mathbb Z
\;\middle|\;
D_{\mathrm{dR}}(S.\mathrm{PD},Y.\rho)\cap \mathrm{FilV}(S.\mathrm{PD},a+1)
\ne
D_{\mathrm{dR}}(S.\mathrm{PD},Y.\rho)\cap \mathrm{FilV}(S.\mathrm{PD},a)
\right\}.
$$

This is the set of jump indices of the de Rham filtration on $D_{\mathrm{dR}}$ for $Y$.

---

## D14. `Formalism.MainNotions.LocalSituation.IsCrysOn`

For $S:\mathrm{Sit}$, a subgroup $H\le S.G$, and $Y:\mathrm{LocLat}(S.G,S.Q_p,S.LL,S.O)$, define

$$
\mathrm{IsCrysOn}(H,Y)
$$

to mean

$$
\operatorname{finrank}_{S.LL}
\left(
\bigcap_{g\in H}\ker(\mathrm{actVB}(S.\mathrm{PD},Y.\rho,g)-1)
\right)
=
\operatorname{finrank}_{S.Q_p}(S.K_0)\cdot
\operatorname{finrank}_{S.LL}(Y.V).
$$

Thus the invariants of $H$ in $Y.V\otimes B$ have the crystalline dimension.

---

## D15. `Formalism.MainNotions.LocalSituation.NBasis`

For $S:\mathrm{Sit}$, $E:S.\mathrm{Comparison}_2$, $Y:\mathrm{LocLat}(S.G,S.Q_p,S.LL,S.O)$, and a submodule

$$
N\le_{A(S)} S.W.DD(Y),
$$

where $A(S)=\mathrm{LetA}(S.O,S.n)$, the predicate $\mathrm{NBasis}(Y,N)$ means:

There exist a type $\iota$, a finite type structure on $\iota$, and a basis $b$ of $N$ over $A(S)$, such that the family

$$
i\mapsto E.jD(Y,b_i)
$$

is linearly independent over $S.RW$, and its $S.RW$-span is the whole of $S.RW\otimes_{S.O}Y.L.T$.

---

## D16. `Formalism.MainNotions.LocalSituation.phiSpan`

For $S:\mathrm{Sit}$, $Y$, and $N\le_{A(S)}S.W.DD(Y)$, define

$$
\mathrm{phiSpan}(Y,N)
=
\operatorname{span}_{A(S)}\bigl(S.W.\phi_D(Y)(N)\bigr)
\le S.W.DD(Y).
$$

Thus it is the $A(S)$-span of the image of $N$ under the Frobenius-like map $\phi_D$.

---

## D17. `Formalism.MainNotions.LocalSituation.phiSpan_rec`

For $S:\mathrm{Sit}$ and $Y:\mathrm{LocLat}(S.G,S.Q_p,S.LL,S.O)$,

$$
\mathrm{phiSpan}(S,Y,S.W.N(Y))=S.W.\mathrm{phiPull}(Y).
$$

The proof is by definitional equality (`rfl`): the right-hand side is defined as the span of the image of $S.W.N(Y)$ under $\phi_D$.

---

## D18. `Formalism.MainNotions.LocalSituation.WClauses`

For $S:\mathrm{Sit}$, $E:S.\mathrm{Comparison}_2$, $Y$, natural numbers $M_0,h_0$, and $N\le_{A(S)}S.W.DD(Y)$, the predicate $WClauses(Y,M_0,h_0,N)$ is the conjunction of:

1. $\mathrm{NBasis}(S,E,Y,N)$.
2. For all $x\in N$, $S.W.Q^{M_0}\bullet S.W.\phi_D(Y)(x)\in N$.
3. For all $y\in N$, $S.W.Q^{h_0}\bullet y\in \mathrm{phiSpan}(S,Y,N)$.
4. For all $g\in S.W.G_{K_s}$ and all $x\in N$, $S.W.\gamma_D(Y,S.W.\mathrm{res}\Gamma(g))(x)\in N$.
5. For all $g\in S.W.G_{K_s}$ and all $x\in N$,
   

$$
S.W.\gamma_D(Y,S.W.\mathrm{res}\Gamma(g))(x)-x
   \in (\operatorname{Ideal.span}\{\mathrm{let}\pi\})\bullet N.
$$

6. For every endomorphism $f:\mathrm{LatHom}(Y.L,Y.L)$ and every $x\in N$, $S.W.map(f)(x)\in N$.

---

## D19. `Formalism.MainNotions.LocalSituation.HypW`

For $S:\mathrm{Sit}$, $E:S.\mathrm{Comparison}_2$, $Y$, and $M_0,h_0:\mathbb N$, the predicate $HypW(Y,M_0,h_0)$ means:

1. $\mathrm{IsCrysOn}(S,S.W.G_{K_s},Y)$.
2. For every $a\in Jset(S,Y)$, $-(M_0:\mathbb Z)\le a\le h_0$.
3. There exists $N\le_{A(S)}S.W.DD(Y)$ such that $WClauses(S,E,Y,M_0,h_0,N)$.

---

## D20. `Formalism.MainNotions.LocalSituation.HypW_of_rec`

Given $S:\mathrm{Sit}$, $E:S.\mathrm{Comparison}_2$, $Y$, $M_0,h_0:\mathbb N$, and hypotheses

- $hc:\mathrm{IsCrysOn}(S,S.W.G_{K_s},Y)$,
- $hj:\forall a\in Jset(S,Y),\,-(M_0:\mathbb Z)\le a\le h_0$,
- $hN:WClauses(S,E,Y,M_0,h_0,S.W.N(Y))$,

the conclusion is $HypW(S,E,Y,M_0,h_0)$. The proof takes the witness $N=S.W.N(Y)$ in the existential clause of $HypW$.

---

## D21. `Formalism.MainNotions.LocalSituation.cTBY`

For $S:\mathrm{Sit}$, $Y$, and $M_0,h_0,e:\mathbb N$, define

$$
cTBY(S,Y,M_0,h_0,e)
=
cTB\bigl(
\ell(S),
S.W.s,
e,
gK(S),
cLL(\ell(S),m,\mathrm{vdegMs}(m),Jset(S,Y),0,e+1)
\bigr),
$$

where

$$
m=mN(\ell(S),S.W.s,M_0+h_0).
$$

The last argument $e+1$ is interpreted as an integer in $cLL$.

---

## D22. `Formalism.MainNotions.LocalSituation.TBat`

The proposition $TBat(S)$ states: for all natural numbers $e,M_0,h_0$, all local lattices

$$
Y_t,Y,Z,V_e:\mathrm{LocLat}(S.G,S.Q_p,S.LL,S.O),
$$

and all morphisms

$$
\iota:\mathrm{LatHom}(Y.L,Y_t.L),\qquad
\pi:\mathrm{LatHom}(Y_t.L,Z.L),
$$

if

1. $\mathrm{IsSESLat}(\iota,\pi)$;
2. $\operatorname{finrank}_{S.LL}Z.V=1$;
3. $Z$ acts trivially;
4. $\operatorname{finrank}_{S.LL}V_e.V=1$;
5. $V_e$ is the $e$-th inverse twist by $S.\mathrm{PD}.\chi$;
6. $\mathrm{IsCrysOn}(S,S.W.G_{K_s},Y_t)$;
7. $HypW(S,E,Y,M_0,h_0)$;
8. $y_t\in Y_t.L.T$ maps onto $Z.L.T$ under $\pi$;
9. $\phi:Y.L.T\to (V_e.V/V_e.L.T)$ is $S.O$-linear and equivariant for the group actions;
10. $f:S.G\to Y.L.T$ satisfies $\iota(f(g))=Y_t.\rho(g)(y_t)-y_t$,

then the function

$$
g\mapsto (\ell(S)^{cTBY(S,Y,M_0,h_0,e)})\bullet \phi(f(g))
$$

belongs to $HfD(S.\mathrm{PD},V_e.L)$.

---

## D23. `Formalism.MainNotions.LocalSituation.TBeAt`

The proposition $TBeAt(S)$ states: for every natural number $e$ and every local lattice $V_e$, if

1. $\operatorname{finrank}_{S.LL}V_e.V=1$,
2. $V_e.\rho(g)(x)=((\mathrm{algebraMap}(S.Q_p,S.LL)(S.\mathrm{PD}.\chi(g)))^{-1})^e\bullet x$,

then all three of the following hold:

1. For every $n:\mathbb N$,
   

$$
\operatorname{length}_{S.O}\left(
   \mathrm{torsionBy}_{S.O}\left(
   \mathrm{DivisibleCohomology}(V_e.L)
   / \mathrm{divisibleFiniteCohomology}(S.\mathrm{PD},V_e.L)
   \right)(\ell(S)^n)
   \right)
   \le
   \bigl((\operatorname{finrank}_{S.Q_p}S.K+1)n\bigr)
   \cdot \operatorname{lenOl}(S.\mathrm{PD},S.O).
$$

2. If $0<e$, then $HfD(S.\mathrm{PD},V_e.L)=BD(V_e.L)$.
3. If $e=0$, then for every $c:S.G\to V_e.V/V_e.L.T$,
   

$$
c\in HfD(S.\mathrm{PD},V_e.L)
   \iff
   c\in \mathrm{divisibleCocycles}(V_e.L)
   \text{ and }
   \exists x,\ \forall g\in S.I_K,\ c(g)=\mathrm{actD}(V_e.L,g)(x)-x.
$$

---

## D24. `Formalism.MainNotions.LocalSituation.TBeAt.len`

Assume $h:TBeAt(S)$, $e,n:\mathbb N$, $V_e$, together with

$$
\operatorname{finrank}_{S.LL}V_e.V=1,
$$

and

$$
V_e.\rho(g)(x)
=
((\mathrm{algebraMap}(S.Q_p,S.LL)(S.\mathrm{PD}.\chi(g)))^{-1})^e\bullet x.
$$

Then

$$
\operatorname{length}_{S.O}\left(
\mathrm{torsionBy}_{S.O}\left(
\mathrm{DivisibleCohomology}(V_e.L)
/
\mathrm{divisibleFiniteCohomology}(S.\mathrm{PD},V_e.L)
\right)(\ell(S)^n)
\right)
\le
\bigl((\operatorname{finrank}_{S.Q_p}S.K+1)n\bigr)
\cdot \operatorname{lenOl}(S.\mathrm{PD},S.O).
$$

The proof is exactly the first conjunct of the statement $h(e,V_e,h_1,h_\chi)$, evaluated at $n$.

---

## D25. `Formalism.MainNotions.LocalSituation.c0`

For $S:\mathrm{Sit}$, $T$, $\tau:S.K\to_{S.Q_p}S.LL$, and $M_0,h_0:\mathbb N$, define

$$
c0(S,T,\tau,M_0,h_0)
=
2+
\sum_{\substack{u\in\mathbb Z\\ \mathrm{IsJumpV}(S.\mathrm{PD},T.\rho,\tau,u)}}
\bigl(mN(\ell(S),S.W.s,M_0+h_0)+vZ(\ell(S),u)\bigr).
$$

---

## D26. `Formalism.MainNotions.LocalSituation.H0at`

The proposition $H0at(S,E)$ states: for all $M_0,h_0:\mathbb N$, all $T$, all $\tau:S.K\to_{S.Q_p}S.LL$, if $HypW(S,E,T,M_0,h_0)$ and $\tau$ has no jump at $0$, then for every $x:T.V/T.L.T$ fixed by all $\mathrm{actD}(T.L,g)$,

$$
(\ell(S)^{c0(S,T,\tau,M_0,h_0)})\bullet x=0.
$$

---

## D27. `Formalism.MainNotions.LocalSituation.HerrAat`

The proposition $HerrAat(S)$ states: if $\ell(S)=2$, assume there exists $i:S.K$ with $i^2=-1$. Under that assumption, for every $T$:

1. $S.W.\mathrm{clK}(T)$ is surjective.
2. For every $pr\in S.W.\mathrm{wachCocyclesDelta}(T)$,
   

$$
S.W.\mathrm{clK}(T)(pr)=0
   \iff
   \exists m,\ 
   (\forall \delta\in S.W.\mathrm{DelF},\ S.W.\gamma_D(T,\delta)(m)=m)
$$

   and
   

$$
pr=(S.W.\phi_D(T)(m)-m,\ S.W.\gamma_D(T,S.W.\mathrm{gamK})(m)-m).
$$

3. For every $T'$, every $f:\mathrm{LatHom}(T.L,T'.L)$, and all compatible $pr,pr'$,
   

$$
S.W.\mathrm{clK}(T')(pr')=f.H1map(S.W.\mathrm{clK}(T)(pr)).
$$

---

## D28. `Formalism.MainNotions.LocalSituation.HerrAsat`

The proposition $HerrAsat(S)$ states: for every $T$,

1. $S.W.\mathrm{cl}(T)$ is surjective;
2. for every $w\in S.W.\mathrm{divisibleCocycles}(T)$,
   

$$
S.W.\mathrm{cl}(T)(w)=0
   \iff
   \exists m:S.W.DD(T),\quad
   w=(S.W.\phi_D(T)(m)-m,\ S.W.\gamma(T)(m)-m).
$$

---

## D29. `Formalism.MainNotions.LocalSituation.HerrBat`

The proposition $HerrBat(S,E)$ states: for all $M_0,h_0:\mathbb N$ and all $T$, assume

1. $\mathrm{NBasis}(S,E,T,S.W.N(T))$;
2. for all $x\in S.W.N(T)$, $S.W.Q^{M_0}\bullet S.W.\phi_D(T)(x)\in S.W.N(T)$;
3. for all $y\in S.W.N(T)$, $S.W.Q^{h_0}\bullet y\in S.W.\mathrm{phiPull}(T)$;
4. for all $x\in S.W.N(T)$ there exists $x'\in S.W.N(T)$ with
   

$$
S.W.\gamma(T)(x)-x=\mathrm{let}\pi\bullet x'.
$$

Then

1. for all $x\in S.W.N(T)$ there exists $x'\in S.W.N(T)$ with
   

$$
S.W.\gamma(T)(x)-x=S.W.X\bullet x';
$$

2. for every $pr\in S.W.\mathrm{divisibleCocycles}(T)$, if
   

$$
S.W.Q^{M_0}\bullet pr_1\in S.W.N(T),
$$

   and there exists $n'\in S.W.N(T)$ with $pr_2=S.W.X\bullet n'$, and
   $S.W.\mathrm{cl}(T)(pr)=0$, then there exists $m\in S.W.N(T)$ such that
   

$$
pr=(S.W.\phi_D(T)(m)-m,\ S.W.\gamma(T)(m)-m).
$$

---

## D30. `Formalism.MainNotions.LocalSituation.Hker`

For $S:\mathrm{Sit}$, define

$$
Hker(S)=S.W.\mathrm{res}\Gamma.\ker\le S.G.
$$

---

## D31. `Formalism.MainNotions.LocalSituation.DDeq`

Let

$$
AT:\forall T,\ \mathrm{Submodule}_{S.O}(TW(S.RW,T)).
$$

The predicate $DDeq(S,E,AT)$ means: for every $T$,

$$
\operatorname{range}(E.jD(T))
=
\left\{
x\in AT(T)
\;\middle|\;
\forall g:S.G,\ g\in Hker(S)\implies
TWact(S.g_R(g),T,g)(x)=x
\right\}.
$$

---

## D32. `Formalism.MainNotions.LocalSituation.FNat`

Let $AT$ be as above. The predicate $FNat(S,AT)$ means: for every $T$,

1. For every $x\in AT(T)$, there exists $b\in AT(T)$ with
   

$$
TWmap(S.\phi_R,T)(b)-b=x.
$$

2. For every $b\in TW(S.RW,T)$, if $TWmap(S.\phi_R,T)(b)=b$, then there exists $t\in T.L.T$ such that
   

$$
b=1\otimes_{S.O} t.
$$

3. For every cocycle
   

$$
c\in \mathrm{latticeCocycles}(\mathrm{resLat}(T,Hker(S))),
$$

   there exists $b\in AT(T)$ such that for all $\sigma\in Hker(S)$ and $t\in T.L.T$, if
   

$$
(t:T.V)=(c:\sigma),
$$

   then
   

$$
1\otimes_{S.O}t
   =
   TWact(S.g_R(\sigma),T,(\sigma:S.G))(b)-b.
$$

---

## D33. `Formalism.MainNotions.LocalSituation.Htl`

For $S:\mathrm{Sit}$ and $T$, define the $S.O$-submodule

$$
Htl(S,T)\le TW(S.RW,T)
$$

whose carrier is

$$
\left\{
x\;\middle|\;
\forall g:S.G,\ g\in Hker(S)\implies
TWact(S.g_R(g),T,g)(x)=x
\right\}.
$$

It is closed under addition, contains zero, and is closed under scalar multiplication.

---

## D34. `Formalism.MainNotions.LocalSituation.FNatW`

For $S:\mathrm{Sit}$,

$$
FNatW(S):=FNat(S,\lambda T.\top).
$$

Thus it is the version of $FNat$ in which every $AT(T)$ is the whole ambient module.

---

## D35. `Formalism.MainNotions.LocalSituation.DecW`

For $S:\mathrm{Sit}$ and $E:S.\mathrm{Comparison}_2$, the proposition $DecW(S,E)$ states: for every $T$,

1. For every $y\in Htl(S,T)$, there exists $d\in Htl(S,T)$ such that
   

$$
y-(TWmap(S.\phi_R,T)(d)-d)\in \operatorname{range}(E.jD(T)).
$$

2. For every $z\in Htl(S,T)$, if
   

$$
TWmap(S.\phi_R,T)(z)-z\in \operatorname{range}(E.jD(T)),
$$

   then $z\in \operatorname{range}(E.jD(T))$.

---

## D36. `Formalism.MainNotions.LocalSituation.bkADim`

Let $\mathrm{PD}$ be a period datum in the BK setting. The proposition $bkADim(\mathrm{PD})$ states: for every field $LL$ with the required algebra and topology, every commutative ring $O$ with $O\to LL$, assuming $\mathrm{GoodO}(LL,O)$, for every $A:\mathrm{GRep}(G,Q_p,LL,O)$ with $\mathrm{IsDR}(\mathrm{PD},A.\rho)$,

$$
\operatorname{finrank}_{LL}(\mathrm{FiniteCohomology}(\mathrm{PD},A.\rho))
=
\operatorname{finrank}_{LL}H^0(A.\rho)
+
\bigl(
\operatorname{finrank}_{LL}D_{\mathrm{dR}}(\mathrm{PD},A.\rho)
-
\operatorname{finrank}_{LL}(D_{\mathrm{dR}}(\mathrm{PD},A.\rho)\cap \mathrm{FilV}(\mathrm{PD},0))
\bigr),
$$

where the left side is regarded as an integer.

---

## D37. `Formalism.MainNotions.LocalSituation.bkARightExact`

The proposition $bkARightExact(\mathrm{PD})$ states: for every $LL,O$ as above with $\mathrm{GoodO}(LL,O)$, for every pair $A,A'$ of Galois representations and every $LL$-linear map $f:A.V\to A'.V$ that is equivariant and surjective, if $A$ and $A'$ are crystalline, then for every finite cocycle $c'$ of $A'$, there exists a finite cocycle $c$ of $A$ such that

$$
(g\mapsto f(c(g)))-c'\in B^1(A'.\rho).
$$

---

## D38. `Formalism.MainNotions.LocalSituation.liftQ`

In the BK setting, let $LL,O,V$ be as in the section, let $\rho$ be a representation, let $L$ be a lattice for $\rho$, let $I\le L.T$ be an $O$-submodule, and let $c\in L.T/I$. Define

$$
\mathrm{liftQ}(L,I,c)\in V
$$

by choosing a preimage of $c$ under the quotient map $L.T\to L.T/I$, and then regarding that preimage as an element of $V$.

---

## D39. `Formalism.MainNotions.LocalSituation.bkC`

The proposition $bkC(\mathrm{PD})$ states: for every $LL,O$ with $\mathrm{GoodO}(LL,O)$, every lattice

$$
L_1\le (LL)
$$

for the cyclotomic character with $L_1.T=\operatorname{range}(O\to LL)$, every pair $A,A'$, lattices $L_A,L_{A'}$, and pairing $P:A.V\to A'.V\to LL$, if

- $\mathrm{IsDR}(\mathrm{PD},A.\rho)$,
- $\mathrm{IsDualLat1}(\mathrm{PD},L_A,L_{A'},P)$,

then for every irreducible $\varpi\in O$ and every $r:\mathbb N$, with stable submodules

$$
I=(\operatorname{Ideal.span}\{\varpi^r\})\bullet\top\le L_A.T,
\qquad
I'=(\operatorname{Ideal.span}\{\varpi^r\})\bullet\top\le L_{A'}.T,
$$

and with

$$
\mathrm{cup}(c,c')(x_1,x_2)
=
(\mathrm{algebraMap}(O,LL)(\varpi))^{-r}
\cdot
P(\mathrm{liftQ}(L_A,I,c(x_1)),\ A'.\rho(x_1)(\mathrm{liftQ}(L_{A'},I',c'(x_2)))),
$$

the following two equivalences hold:

1. For all $c\in \mathrm{quotientCocycles}(L_A,I)$,
   

$$
c\in HfQ(\mathrm{PD},L_A,I)
   \iff
   \forall c'\in HfQ(\mathrm{PD},L_{A'},I'),\
   \mathrm{CobO}(\mathrm{PD},L_1,\mathrm{cup}(c,c')).
$$

2. For all $c'\in \mathrm{quotientCocycles}(L_{A'},I')$,
   

$$
c'\in HfQ(\mathrm{PD},L_{A'},I')
   \iff
   \forall c\in HfQ(\mathrm{PD},L_A,I),\
   \mathrm{CobO}(\mathrm{PD},L_1,\mathrm{cup}(c,c')).
$$

---

## D40. `Formalism.MainNotions.LocalSituation.bkAll`

For a period datum $\mathrm{PD}$, define

$$
bkAll(\mathrm{PD})
=
bkACore(\mathrm{PD})\land
bkADim(\mathrm{PD})\land
bkARightExact(\mathrm{PD})\land
bkBCore(\mathrm{PD})\land
bkC(\mathrm{PD}).
$$

Here $bkACore$ and $bkBCore$ are the reference predicates from `Formalism.MainNotions.N`.

---

## D41. `Formalism.MainNotions.LocalSituation.TateFilteredInvariants`

The proposition $\mathrm{TateFilteredInvariants}(\mathrm{PD})$ states: for every $LL,O$ with $\mathrm{GoodO}(LL,O)$, every $A:\mathrm{GRep}$ with $\mathrm{IsDR}(\mathrm{PD},A.\rho)$, every $a,b\in\mathbb Z$, and every

$$
z\in A.V\otimes_{Q_p}B_{\mathrm{dR}},
$$

if $z\in \mathrm{FilV}(\mathrm{PD},a)$ and for all $g$,

$$
\mathrm{actVdR}(\mathrm{PD},A.\rho,g)(z)-z\in \mathrm{FilV}(\mathrm{PD},b),
$$

then there exists

$$
w\in D_{\mathrm{dR}}(\mathrm{PD},A.\rho)\cap \mathrm{FilV}(\mathrm{PD},a)
$$

such that

$$
z-w\in \mathrm{FilV}(\mathrm{PD},b).
$$

---

## D42. `Formalism.MainNotions.LocalSituation.contCore`

The proposition $\mathrm{contCore}(\mathrm{PD})$ states: for every $LL,O$ with $\mathrm{GoodO}(LL,O)$, every $A:\mathrm{GRep}$, every $k:\mathbb N$, every

$$
x:\mathrm{Fin}(k)\to A.V\otimes B,
\qquad
\beta:\mathrm{Fin}(k)\to G\to LL,
$$

if each $\beta_i$ is continuous, then for every $x'\in A.V\otimes B$ and every $f:G\to A.V$, if

$$
f(g)\otimes 1
=
\sum_i \beta_i(g)\bullet x_i
+
\bigl(\mathrm{actVB}(\mathrm{PD},A.\rho,g)(x')-x'\bigr)
$$

for all $g$, then $f$ is continuous.

---

## D43. `Formalism.MainNotions.LocalSituation.fontCore`

The proposition $\mathrm{fontCore}(\mathrm{PD})$ states: for every $LL,O$ with $\mathrm{GoodO}(LL,O)$ and every $A:\mathrm{GRep}$, the following hold:

1. $D_{\mathrm{cris}}(\mathrm{PD},A.\rho)$ is finite over $LL$, and
   

$$
\operatorname{finrank}_{LL}D_{\mathrm{cris}}(\mathrm{PD},A.\rho)
   \le
   \operatorname{finrank}_{Q_p}K_0\cdot \operatorname{finrank}_{LL}A.V.
$$

2. $D_{\mathrm{dR}}(\mathrm{PD},A.\rho)$ is finite over $LL$, and
   

$$
\operatorname{finrank}_{LL}D_{\mathrm{dR}}(\mathrm{PD},A.\rho)
   \le
   \operatorname{finrank}_{Q_p}K\cdot \operatorname{finrank}_{LL}A.V.
$$

3. If $A$ is crystalline, then $A$ is de Rham.

---

## D44. `Formalism.MainNotions.LocalSituation.filDualCore`

The proposition $\mathrm{filDualCore}(\mathrm{PD})$ states: for every $LL,O$ with $\mathrm{GoodO}(LL,O)$, every $A,A'$, and every pairing

$$
P:A.V\to A'.V\to LL,
$$

if $\mathrm{IsDR}(\mathrm{PD},A.\rho)$ and $\mathrm{IsDual1}(\mathrm{PD},A.\rho,A'.\rho,P)$, then

$$
\begin{aligned}
&\operatorname{finrank}_{LL}\bigl(D_{\mathrm{dR}}(\mathrm{PD},A'.\rho)\cap \mathrm{FilV}(\mathrm{PD},0)\bigr)
\\
&\quad+
\operatorname{finrank}_{LL}\bigl(D_{\mathrm{dR}}(\mathrm{PD},A.\rho)\cap \mathrm{FilV}(\mathrm{PD},0)\bigr)
\\
&=
\operatorname{finrank}_{LL}D_{\mathrm{dR}}(\mathrm{PD},A.\rho).
\end{aligned}
$$

---

## D45. `Formalism.MainNotions.LocalSituation.Mxi`

In the Xi setting, for a subalgebra $AA\le WC$, a unit $\xi\in WC^\times$, and $a\in\mathbb Z$, define the $O$-submodule

$$
M_\xi^a=\mathrm{Mxi}(AA,\xi,a)\le WC
$$

as the image of $AA$ under multiplication by the underlying element of $\xi^a$:

$$
M_\xi^a=\{ \xi^a\cdot x\mid x\in AA\}.
$$

---

## D46. `Formalism.MainNotions.LocalSituation.XiOK`

For $AA\le WC$, $act:G\to (WC\simeq_O WC)$, and $\xi\in WC^\times$, the predicate $\mathrm{XiOK}(AA,act,\xi)$ is the conjunction:

1. For every $g\in G$ and $x\in AA$, $act(g)(x)\in AA$.
2. $\xi\in AA$.
3. For every $g\in G$, there exists $u\in WC^\times$ such that
   

$$
u\in AA,\qquad u^{-1}\in AA,\qquad act(g)(\xi)=u\xi.
$$

---

## D47. `Formalism.MainNotions.LocalSituation.zpow_mem`

Assume $h:\mathrm{XiOK}(AA,act,\xi)$, $u\in WC^\times$, $u\in AA$, and $u^{-1}\in AA$. Then for every $a\in\mathbb Z$,

$$
(u^a:WC^\times)\in AA.
$$

Proof: integer induction on $a$. For $a=0$, use that $AA$ contains $1$. For the successor step multiply the induction hypothesis by $u\in AA$. For the predecessor step multiply the induction hypothesis by $u^{-1}\in AA$.

---

## D48. `Formalism.MainNotions.LocalSituation.act_inv`

Let $g\in G$, $u\in WC^\times$, and assume $act(g)(\xi)=u\xi$. Then

$$
act(g)((\xi^{-1}:WC^\times))
=
((u\xi)^{-1}:WC^\times).
$$

Proof: show that $act(g)(\xi^{-1})\cdot (u\xi)=1$ using multiplicativity of $act(g)$, the assumed formula for $act(g)(\xi)$, and $\xi^{-1}\xi=1$; then multiply by the inverse of $u\xi$.

---

## D49. `Formalism.MainNotions.LocalSituation.act_zpow`

Let $g\in G$, $a\in\mathbb Z$, $u\in WC^\times$, and assume $act(g)(\xi)=u\xi$. Then

$$
act(g)((\xi^a:WC^\times))
=
((u\xi)^a:WC^\times).
$$

Proof: integer induction on $a$. The zero case is trivial. The successor case uses multiplicativity and the assumed formula. The predecessor case uses `act_inv`.

---

## D50. `Formalism.MainNotions.LocalSituation.Mxi_stable`

Assume $h:\mathrm{XiOK}(AA,act,\xi)$. For every $g\in G$ and $a\in\mathbb Z$,

$$
x\in M_\xi^a \implies act(g)(x)\in M_\xi^a.
$$

Proof: write $x=\xi^a y$ with $y\in AA$. Use the condition in $h$ to obtain $u\in AA$ with $u^{-1}\in AA$ and $act(g)(\xi)=u\xi$. Then

$$
act(g)(\xi^a y)=(u\xi)^a act(g)(y)
=
\xi^a\cdot (u^a act(g)(y)).
$$

The factor $u^a$ lies in $AA$ by `zpow_mem`, and $act(g)(y)\in AA$ by the first condition of $h$.

---

## D51. `Formalism.MainNotions.LocalSituation.Mxi_anti`

Assume $h:\mathrm{XiOK}(AA,act,\xi)$ and $a\le b$ in $\mathbb Z$. Then

$$
M_\xi^b\le M_\xi^a.
$$

Proof: write $b=a+k$ with $k\ge 0$. An element of $M_\xi^b$ has the form $\xi^{a+k}y=\xi^a(\xi^k y)$. Since $\xi\in AA$, its nonnegative power $\xi^k$ also lies in $AA$, so $\xi^k y\in AA$, giving the desired membership in $M_\xi^a$.

---

## D52. `Formalism.MainNotions.LocalSituation.actM`

Assume $h:\mathrm{XiOK}(AA,act,\xi)$. For $a\in\mathbb Z$ and $g\in G$, define the $O$-linear map

$$
\mathrm{actM}(h,a,g):M_\xi^a\to M_\xi^a
$$

as the restriction of the algebra automorphism $act(g)$ to $M_\xi^a$. The restriction is well-defined by `Mxi_stable`.

---

## D53. `Formalism.MainNotions.LocalSituation.Qab`

For a subalgebra $AA$, a unit $\xi$, and integers $a,b$, define the type

$$
\mathrm{Qab}(AA,\xi,a,b)
=
M_\xi^a \big/ (M_\xi^b\cap M_\xi^a),
$$

where the denominator is the preimage of $M_\xi^b$ under the inclusion $M_\xi^a\hookrightarrow WC$. This is an abbreviation.

---

## D54. `Formalism.MainNotions.LocalSituation.actQab`

Assume $h:\mathrm{XiOK}(AA,act,\xi)$. For integers $a,b$ and $g\in G$, define the $O$-linear map

$$
\mathrm{actQab}(h,a,b,g):\mathrm{Qab}(AA,\xi,a,b)\to\mathrm{Qab}(AA,\xi,a,b)
$$

induced by $\mathrm{actM}(h,a,g)$ on the quotient. It is well-defined because `Mxi_stable` shows that $M_\xi^b$ is stable under $act(g)$.

---

## D55. `Formalism.MainNotions.LocalSituation.actQab_one`

Assume $h:\mathrm{XiOK}(AA,act,\xi)$. For all integers $a,b$,

$$
\mathrm{actQab}(h,a,b,1)=\mathrm{id}.
$$

Proof: apply `actQab` to an arbitrary class and use that $act(1)$ is the identity on $M_\xi^a$.

---

## D56. `Formalism.MainNotions.LocalSituation.actQab_mul`

Assume $h:\mathrm{XiOK}(AA,act,\xi)$. For all integers $a,b$ and $g,g'\in G$,

$$
\mathrm{actQab}(h,a,b,g g')
=
\mathrm{actQab}(h,a,b,g)\circ \mathrm{actQab}(h,a,b,g').
$$

Proof: apply both sides to an arbitrary class and use that $act$ is a monoid homomorphism.

---

## D57. `Formalism.MainNotions.LocalSituation.repX`

Let $T$ be an additive commutative group with an $O$-module structure, let

$$
\rho_T:G\to \mathrm{End}_O(T)
$$

be a monoid homomorphism, assume $h:\mathrm{XiOK}(AA,act,\xi)$, and let $a,b\in\mathbb Z$. Define the representation

$$
\mathrm{repX}(\rho_T,h,a,b):G\to \mathrm{End}_O(T\otimes_O \mathrm{Qab}(AA,\xi,a,b))
$$

by

$$
g\mapsto \rho_T(g)\otimes \mathrm{actQab}(h,a,b,g).
$$

The monoid laws follow from `actQab_one`, `actQab_mul`, and the standard identities for tensor products of maps.

---

## D58. `Formalism.MainNotions.LocalSituation.IsCoc`

For a representation $\rho$ of $G$ on $X$, a function $f:G\to X$ is a continuous cocycle, written $\mathrm{IsCoc}(\rho,f)$, if

1. $f$ is continuous;
2. for all $g,h\in G$,
   

$$
f(gh)=f(g)+\rho(g)(f(h)).
$$

---

## D59. `Formalism.MainNotions.LocalSituation.IsCob`

For a representation $\rho$, a function $f:G\to X$ is a coboundary, written $\mathrm{IsCob}(\rho,f)$, if there exists $x\in X$ such that for all $g\in G$,

$$
f(g)=\rho(g)(x)-x.
$$

---

## D60. `Formalism.MainNotions.LocalSituation.TorsKilledBy`

For a representation $\rho$, and elements $\ell,r\in R$, the predicate $\mathrm{TorsKilledBy}(\rho,\ell,r)$ states: for every function $f:G\to X$, if $f$ is a continuous cocycle and some positive power $\ell^k f$ is a coboundary, then $r f$ is a coboundary. That is,

$$
\forall f,\ \mathrm{IsCoc}(\rho,f)\to
\bigl(\exists k:\mathbb N,\ \mathrm{IsCob}(\rho,\ell^k\bullet f)\bigr)
\to
\mathrm{IsCob}(\rho,r\bullet f).
$$

---

## D61. `Formalism.MainNotions.LocalSituation.AinfL`

For a local theory $LT$ and a prime $l$, this is the abbreviation

$$
\mathrm{AinfL}(LT,l):=\mathrm{LocAinf}(l,LT(l)).
$$

It is a type.

---

## D62. `Formalism.MainNotions.LocalSituation.xiU`

Given $l$, $P$, and $AI:\mathrm{LocAinf}(l,P)$, define

$$
xiU(AI)\in (WCb(l))^\times
$$

to be the unit whose underlying element is

$$
\mathrm{inclW}(l,AI.\xi).
$$

This uses the reference theorem `LocAinf.isUnit_inclW_ξ`.

---

## D63. `Formalism.MainNotions.LocalSituation.inclW_act`

For $g\in G_{\mathbb Q_l}$ and $a\in Ainf(l)$,

$$
AI.\mathrm{actWCbHom}(g)(\mathrm{inclW}(l,a))
=
\mathrm{inclW}(l,AI.\mathrm{actWHom}(g)(a)).
$$

Proof: compare Witt-vector coefficients. After unfolding the definitions, the identity reduces to

$$
\mathrm{autCb}(l,AI.\mathrm{actT}(g))
(\mathrm{algebraMap}(OCb(l),Cb(l))(a_n))
=
\mathrm{algebraMap}(OCb(l),Cb(l))(AI.\mathrm{actT}(g)(a_n)),
$$

which is exactly the reference theorem `autCb_alg`.

---

## D64. `Formalism.MainNotions.LocalSituation.botExt`

For a prime $l$, define

$$
\mathrm{botExt}(l):=\langle \bot,\ \text{finite-dimensional}\rangle
$$

as the finite extension given by the bottom intermediate field of $\mathbb Q_l$ inside $\mathrm{Om}(l)$. This is a `FinExt`.

---

## D65. `Formalism.MainNotions.LocalSituation.mem_GK_bot`

For every $g\in G_{\mathbb Q_l}$,

$$
g\in \mathrm{GK}(\mathrm{botExt}(l)).
$$

Proof: the fixing subgroup of the bottom field is the whole Galois group, using `IntermediateField.fixingSubgroup_bot`.

---

## D66. `Formalism.MainNotions.LocalSituation.xi_dvd_act`

Let $g\in G_{\mathbb Q_l}$, $a\in Ainf(l)$. Assume there exists $b$ such that $a=AI.\xi\cdot b$. Then there exists $b'$ such that

$$
AI.\mathrm{actWHom}(g)(a)=AI.\xi\cdot b'.
$$

Proof: the hypothesis means that $a$ lies in the filtration-one submodule for the bottom extension, by `ainf_image_mem_filtration_one_iff`. Using `AI.ιA_act` and the compatibility of the $\mathrm{PD}$ action, the image of $AI.\mathrm{actWHom}(g)(a)$ under $AI.ιA$ is the action of $g$ on the image of $a$. Since the filtration is stable under the Galois action, it remains in filtration one. Applying the same iff again gives divisibility by $AI.\xi$.

---

## D67. `Formalism.MainNotions.LocalSituation.xiOK`

The triple

$$
\bigl(\mathrm{AinfSub}(l),\ AI.\mathrm{actWCbHom},\ xiU(AI)\bigr)
$$

satisfies $\mathrm{XiOK}$.

Proof: there are three conditions.

1. For $g\in G_{\mathbb Q_l}$ and $x\in \mathrm{AinfSub}(l)$, write $x=\mathrm{inclW}(l,a)$. Then `inclW_act` gives
   

$$
AI.\mathrm{actWCbHom}(g)(x)=\mathrm{inclW}(l,AI.\mathrm{actWHom}(g)(a)),
$$

   which again lies in $\mathrm{AinfSub}(l)$.

2. The element $AI.\xi$ lies in $\mathrm{AinfSub}(l)$ by definition.

3. For each $g$, use `xi_dvd_act` for $AI.\xi$ and for $g^{-1}AI.\xi$ to obtain elements $b,b'$ such that
   

$$
AI.\mathrm{actWHom}(g)(AI.\xi)=AI.\xi\cdot b,
   \qquad
   AI.\mathrm{actWHom}(g^{-1})(AI.\xi)=AI.\xi\cdot b'.
$$

   Applying the action of $g$ to the second equality and using the first shows that $b\cdot AI.\mathrm{actWHom}(g)(b')=1$. Thus
   

$$
u=\bigl(\mathrm{inclW}(l,b),\mathrm{inclW}(l,AI.\mathrm{actWHom}(g)(b'))\bigr)
$$

   is a unit in $\mathrm{AinfSub}(l)$ whose inverse also lies in $\mathrm{AinfSub}(l)$, and one checks using `inclW_act` that
   

$$
AI.\mathrm{actWCbHom}(g)(xiU(AI))=u\cdot xiU(AI).
$$

---

## D68. `Formalism.MainNotions.LocalSituation.xiOK_res`

For every finite extension $K$,

$$
\mathrm{XiOK}\bigl(
\mathrm{AinfSub}(l),
AI.\mathrm{actWCbHom}\circ \mathrm{incl}_{GK(K)},
xiU(AI)
\bigr).
$$

Proof: restrict each of the three conditions of `xiOK` along the subgroup inclusion $GK(K)\hookrightarrow G_{\mathbb Q_l}$.

---

## D69. `Formalism.MainNotions.LocalSituation.ThetaL`

For a prime $l$, a local prime datum $P$, and $AI:\mathrm{LocAinf}(l,P)$, this structure consists of the following fields:

1. $\theta:P.R.B_{\mathrm{dR}}\to \mathrm{PadicComplex}(l)$.
2. $\theta(1)=1$.
3. Additivity on the filtration-zero part:
   for all $x,y\in (P.\mathrm{PD}(\mathrm{botExt}(l))).\mathrm{Fil}(0)$,
   

$$
\theta(x+y)=\theta(x)+\theta(y).
$$

4. Multiplicativity on the filtration-zero part:
   for all $x,y\in \mathrm{Fil}(0)$,
   

$$
\theta(xy)=\theta(x)\theta(y).
$$

5. Surjectivity onto $\mathrm{PadicComplex}(l)$ from $\mathrm{Fil}(0)$.
6. Kernel description:
   for $x\in \mathrm{Fil}(0)$,
   

$$
\theta(x)=0\iff x\in \mathrm{Fil}(1).
$$

7. Equivariance:
   for all $g\in G_{\mathbb Q_l}$ and $x\in \mathrm{Fil}(0)$,
   

$$
\theta(P.\mathrm{actQdR}(g)(x))=AI.\mathrm{actC}(g)(\theta(x)).
$$

8. Compatibility with $\mathrm{Om}(l)$:
   for $x\in \mathrm{Om}(l)$,
   

$$
\theta(\mathrm{algebraMap}(\mathrm{Om}(l),P.R.B_{\mathrm{dR}})(x))
   =
   (x:\mathrm{PadicComplex}(l)).
$$

9. Integrality:
   for all $a\in Ainf(l)$,
   

$$
\|\theta(P.\iota_B(AI.\iota_A(a)))\|\le 1.
$$

10. Teichmüller compatibility:
    for $x\in OCb(l)$ and $y\in OC(l)$, if
    

$$
\mathrm{PreTilt.coeff}(0,x)=\mathrm{mk}(y)
$$

    modulo the ideal generated by $l$, then
    

$$
\|\theta(P.\iota_B(AI.\iota_A(\mathrm{teichmuller}_l(x))))-(y:\mathrm{PadicComplex}(l))\|
    \le
    \|(l:\mathrm{PadicComplex}(l))\|.
$$

11. Filtration shift:
    for $a\in\mathbb Z$ and $x\in P.R.B_{\mathrm{dR}}$,
    

$$
x\in \mathrm{Fil}(a+1)
    \iff
    \exists y\in \mathrm{Fil}(a),\ x=P.\iota_B(P.t_B)\cdot y.
$$

12. The element $P.\iota_B(AI.\iota_A(AI.\mu))-P.\iota_B(P.t_B)$ lies in $\mathrm{Fil}(2)$.

---

## D70. `Formalism.MainNotions.LocalSituation.Ties`

For a local theory $LT$, a family

$$
AI:\forall l,\ \mathrm{AinfL}(LT,l),
$$

a family $HW:\mathrm{HWOf}(LT)$, and $E:\mathrm{FonOf}(LT,AI,HW)$, the structure `Ties` has one field:

$$
th:\forall l,\ \mathrm{ThetaL}(LT(l),AI(l)).
$$

Thus it chooses a $\theta$-map for every prime $l$.

---

## D71. `Formalism.MainNotions.LocalSituation.zlMod`

For a prime $l$, a topological group $G$, a finite extension $LL$, and

$$
T:\mathrm{LocLat}(G,\mathbb Q_l,LL,\mathcal O_{LL}),
$$

this abbreviation equips the underlying $O$-module $T.L.T$, with $O=\mathcal O_{LL}$, with a $\mathbb Z_l$-module structure by restriction of scalars along

$$
\mathbb Z_l\to \mathcal O_{LL}.
$$

It is the module structure

$$
\mathrm{Module.compHom}(T.L.T,\ \mathbb Z_l\to \mathcal O_{LL}).
$$

---

## D72. `Formalism.MainNotions.LocalSituation.actTZ`

With the $\mathbb Z_l$-module structure from `zlMod` on $T.L.T$, define a monoid homomorphism

$$
G\to \mathrm{End}_{\mathbb Z_l}(T.L.T)
$$

by sending $g$ to the map $\mathrm{actT}(T.L,g)$, i.e. the action of $g$ on the lattice $T.L.T$, regarded as $\mathbb Z_l$-linear using `zlMod`. The monoid laws are inherited from the group action on $T.L.T$.

---

## D73. `Formalism.MainNotions.LocalSituation.logZl`

For a prime $l$ and $u\in\mathbb Q_l$, define

$$
\log_{\mathbb Z_l}(u)
=
\frac{
\sum_{k=0}^{\infty}
(-1)^k
\bigl(u^{l(l-1)}-1\bigr)^{k+1}
/(k+1)
}{
l(l-1)
}.
$$

The exponent $l(l-1)$ is natural-number subtraction in the exponent. The infinite sum is taken in $\mathbb Q_l$, and the denominator is $l\cdot(l-1)$ in $\mathbb Q_l$.

---

## D74. `Formalism.MainNotions.LocalSituation.logChi`

For a local theory $LT$, a prime $l$, and $g\in G_{\mathbb Q_l}$, define an element of $\mathbb Z_l$:

$$
\log\chi(LT,g)
=
\begin{cases}
\langle \log_{\mathbb Z_l}((LT(l)).\chi_Q(g)),\ h\rangle, &
\text{if } h:\|\log_{\mathbb Z_l}((LT(l)).\chi_Q(g))\|\le 1,\\
0, &
\text{otherwise}.
\end{cases}
$$

Here $\langle\cdot,\cdot\rangle$ denotes the corresponding element of the $l$-adic integers.

---

## D75. `Formalism.MainNotions.LocalSituation.LLat`

Fix a local theory $LT$, a family $HW:\mathrm{HWOf}(LT)$, a family

$$
AI:\forall l,\ \mathrm{AinfL}(LT,l),
$$

a real constant $C$, a prime $l$, a finite extension $K$, $s:\mathbb N$, a finite extension $LL$, $h:\mathrm{Good}(K,s,LL)$, and

$$
E:\mathrm{EtSit}(LT(l),AI(l),K,s,LL,h,(HW(l)).W(K,s,LL,h)).
$$

Let

$$
S=\mathrm{sit}(LT,HW,l,AI(l),K,s,LL,h).
$$

Then $\mathrm{LLat}(LT,HW,AI,C,l,K,s,LL,h,E)$ states:

For every $M_0,h_0:\mathbb N$, every $T:\mathrm{LocLat}(S.G,S.Q_p,S.LL,S.O)$, and all $a<b\in\mathbb Z$, if $HypW(S,E.\mathrm{tie},T,M_0,h_0)$, then, with

$$
m=mN(l,s,M_0+h_0),
\qquad
c=cLL(l,m,\operatorname{padicValNat}(l,S.\mathrm{degKj}(m))-\operatorname{padicValNat}(l,S.\mathrm{degK}),Jset(S,T),a,b),
$$

and with the $\mathbb Z_l$-module

$$
T.L.T\otimes_{\mathbb Z_l}\mathrm{Qab}(\mathrm{AinfSub}(l),xiU(AI(l)),a,b)
$$

topologized by the ideal generated by $l$, and with representation

$$
\rho_X=\mathrm{repX}(\mathrm{actTZ}(LL,T),\mathrm{xiOK\_res}(AI(l),K),a,b),
$$

the following three assertions hold:

1. $\mathrm{TorsKilledBy}(\rho_X,l,l^c)$.

2. For every $hh:\mathbb N$, if
   

$$
Jset(S,T)\subseteq[-hh,hh],\qquad
   -hh\le a,\qquad
   b\le hh,\qquad
   M_0+h_0\le 2hh,
$$

   then
   

$$
(c:\mathbb R)
   \le
   m+(b-a:\mathbb R)\bigl(3+|Jset(S,T)|\cdot(m+\log_b(l,2hh))\bigr),
$$

   and
   

$$
(m:\mathbb R)\le 2s+\log_b(l,2hh)+2.
$$

3. For every
   

$$
y:S.G\to T.L.T\otimes_{\mathbb Z_l}\mathrm{Qab}(\mathrm{AinfSub}(l),xiU(AI(l)),a,b),
$$

   if $y$ is a continuous cocycle for $\rho_X$, then there exists $z$ fixed by $\rho_X$ and there exists $k:\mathbb N$ such that
   

$$
l^k\bullet
   \left(
   l^{\lceil C\cdot c\cdot \log(2(b-a))\rceil}
   \bullet y
   -
   \bigl(g\mapsto \log\chi(LT,g)\bullet z\bigr)
   \right)
$$

   is a coboundary for $\rho_X$. Here $g$ is regarded as an element of $G_{\mathbb Q_l}$ via its inclusion from $GK(K)$.

---

## D76. `Formalism.MainNotions.LocalSituation.LocalLiftingAinfEtale`

For a datum $D:D7$, a family

$$
AI:\forall l,\ \mathrm{AinfL}(D.\mathrm{loc},l),
$$

a family $HW:\mathrm{HWOf}(D.\mathrm{loc})$, a family

$$
E:\mathrm{FonOf}(D.\mathrm{loc},AI,HW),
$$

and a real number $C$, the predicate $\mathrm{LocalLiftingAinfEtale}(D,AI,HW,E,C)$ states: for every prime $l$, finite extension $K$, $s:\mathbb N$, finite extension $LL$, and $h:\mathrm{Good}(K,s,LL)$,

$$
\mathrm{LLat}(D.\mathrm{loc},HW,AI,C,l,K,s,LL,h,(E(l)).E(K,s,LL,h)).
$$

---

## D77. `Formalism.MainNotions.LocalSituation.Conclusion1`

For $D:D7$, $AI$, and $C:\mathbb R$, define

$$
\mathrm{Conclusion1}(D,AI,C)
=
\forall HW\ E,\ \mathrm{LocalLiftingAinfEtale}(D,AI,HW,E,C).
$$

---

## D78. `Formalism.MainNotions.LocalSituation.LocalLiftingWachEtale`

For $D:D7$, $HW:\mathrm{HWOf}(D.\mathrm{loc})$, $F:\mathrm{FonOf}(D.\mathrm{loc},D.\mathrm{locA},HW)$, and $C:\mathbb R$, define

$$
\mathrm{LocalLiftingWachEtale}(D,HW,F,C)
=
\mathrm{LocalLiftingAinfEtale}(D,D.\mathrm{locA},HW,F,C).
$$

Thus it is the special case where the Ainf family is $D.\mathrm{locA}$.

---

## D79. `Formalism.MainNotions.LocalSituation.Conclusion2`

For $D:D7$, $HW:\mathrm{HWOf}(D.\mathrm{loc})$, and $F:\mathrm{FonOf}(D.\mathrm{loc},D.\mathrm{locA},HW)$, define

$$
\mathrm{Conclusion2}(D,HW,F)
$$

as: for every prime $l$, $K$, $s$, $LL$, and $h:\mathrm{Good}(K,s,LL)$,

$$
H0at\bigl(
\mathrm{sit}(D.\mathrm{loc},HW,l,D.\mathrm{locA}(l),K,s,LL,h),
(F(l)).E(K,s,LL,h).\mathrm{tie}
\bigr).
$$

---

## D80. `Formalism.MainNotions.LocalSituation.Conclusion4`

For $D,HW,F$ as above, $\mathrm{Conclusion4}(D,HW,F)$ states: for every prime $l$, $K$, $s$, $LL$, and $h:\mathrm{Good}(K,s,LL)$, if

$$
S=\mathrm{sit}(D.\mathrm{loc},HW,l,D.\mathrm{locA}(l),K,s,LL,h),
$$

then

$$
TBat(S,(F(l)).E(K,s,LL,h).\mathrm{tie})
\land
TBeAt(S).
$$

---

## D81. `Formalism.MainNotions.LocalSituation.Conclusion5`

For $D:D7$,

$$
\mathrm{Conclusion5}(D)
=
\forall l\ K,\ 
bkAll((D.\mathrm{loc}(l)).\mathrm{PD}(K)).
$$

---

## D82. `Formalism.MainNotions.LocalSituation.Conclusion6`

For $D,HW,F$ as above, $\mathrm{Conclusion6}(D,HW,F)$ states: for every prime $l$, $K$, $s$, $LL$, and $h:\mathrm{Good}(K,s,LL)$, if

$$
S=\mathrm{sit}(D.\mathrm{loc},HW,l,D.\mathrm{locA}(l),K,s,LL,h),
$$

then

$$
\mathrm{HerrAat}(S)
\land
\mathrm{HerrAsat}(S)
\land
((HW(l)).W(K,s,LL,h)).\mathrm{ClNat}
\land
\mathrm{HerrBat}(S,(F(l)).E(K,s,LL,h).\mathrm{tie}).
$$

---

## D83. `Formalism.MainNotions.LocalSituation.adm1`

For $D:D7$, $\mathrm{adm1}(D)$ states: for every prime $l$, finite extension $K$, $u\in (D.\mathrm{loc}(l)).R.B$, and $w\in (D.\mathrm{loc}(l)).R.B_{\mathrm{dR}}$, there exist

$$
x\in (D.\mathrm{loc}(l)).R.B,\qquad
y\in (D.\mathrm{loc}(l)).R.B_{\mathrm{dR}}
$$

such that

$$
y\in ((D.\mathrm{loc}(l)).\mathrm{PD}(K)).\mathrm{Fil}(0),
$$

$$
x-((D.\mathrm{loc}(l)).\mathrm{PD}(K)).\phi(x)=u,
$$

and

$$
((D.\mathrm{loc}(l)).\mathrm{PD}(K)).\iota(x)-y=w.
$$

---

## D84. `Formalism.MainNotions.LocalSituation.adm2`

For any $D:D7$,

$$
\mathrm{adm2}(D)=\mathrm{Formalism.GaloisCohomology.LocalTateDualityK}.
$$

---

## D85. `Formalism.MainNotions.LocalSituation.adm3`

For $D:D7$,

$$
\mathrm{adm3}(D)
=
\forall l\ K,\ 
\mathrm{LocalTateTopDegree}((D.\mathrm{loc}(l)).\mathrm{PD}(K)).
$$

---

## D86. `Formalism.MainNotions.LocalSituation.ArchimedeanSignatureMatching`

For any $D:D7$,

$$
\mathrm{ArchimedeanSignatureMatching}(D)
=
\mathrm{Formalism.GaloisCohomology.LocalEulerCharK}.
$$

---

## D87. `Formalism.MainNotions.LocalSituation.adm5`

For $D:D7$,

$$
\mathrm{adm5}(D)
=
\forall l\ K,\ 
\mathrm{TateFilteredInvariants}((D.\mathrm{loc}(l)).\mathrm{PD}(K)).
$$

---

## D88. `Formalism.MainNotions.LocalSituation.adm6`

For $D:D7$,

$$
\mathrm{adm6}(D)
=
\forall l\ K,\ 
\mathrm{contCore}((D.\mathrm{loc}(l)).\mathrm{PD}(K)).
$$

---

## D89. `Formalism.MainNotions.LocalSituation.adm7`

For $D:D7$,

$$
\mathrm{adm7}(D)
=
\forall l\ K,\ 
\mathrm{fontCore}((D.\mathrm{loc}(l)).\mathrm{PD}(K)).
$$

---

## D90. `Formalism.MainNotions.LocalSituation.adm8`

For $D:D7$,

$$
\mathrm{adm8}(D)
=
\forall l\ K,\ 
\mathrm{drDualCore}((D.\mathrm{loc}(l)).\mathrm{PD}(K))
\land
\mathrm{filDualCore}((D.\mathrm{loc}(l)).\mathrm{PD}(K)).
$$

---

## D91. `Formalism.MainNotions.LocalSituation.adm9`

For $D:D7$, $HW:\mathrm{HWOf}(D.\mathrm{loc})$, and $F:\mathrm{FonOf}(D.\mathrm{loc},D.\mathrm{locA},HW)$, the predicate $\mathrm{adm9}(D,HW,F)$ states: for every prime $l$, $K$, $s$, $LL$, and $h:\mathrm{Good}(K,s,LL)$, if

$$
S=\mathrm{sit}(D.\mathrm{loc},HW,l,D.\mathrm{locA}(l),K,s,LL,h),
$$

then

$$
FNatW(S)
\land
DecW(S,(F(l)).E(K,s,LL,h).\mathrm{tie}).
$$

---

## D92. `Formalism.MainNotions.LocalSituation.admitted`

For $D:D7$, $HW:\mathrm{HWOf}(D.\mathrm{loc})$, and $F:\mathrm{FonOf}(D.\mathrm{loc},D.\mathrm{locA},HW)$, define

$$
\mathrm{admitted}(D,HW,F)
=
\mathrm{adm1}(D)\land
\mathrm{adm2}(D)\land
\mathrm{adm3}(D)\land
\mathrm{ArchimedeanSignatureMatching}(D)\land
\mathrm{adm5}(D)\land
\mathrm{adm6}(D)\land
\mathrm{adm7}(D)\land
\mathrm{adm8}(D)\land
\mathrm{adm9}(D,HW,F).
$$

---

## D93. `Formalism.MainNotions.LocalSituation.Stmt`

For $D,HW,F$ as above,

$$
\mathrm{Stmt}(D,HW,F)
=
\mathrm{admitted}(D,HW,F)
\to
\bigl(
\mathrm{Conclusion2}(D,HW,F)
\land
\mathrm{Conclusion4}(D,HW,F)
\land
\mathrm{Conclusion5}(D)
\land
\mathrm{Conclusion6}(D,HW,F)
\bigr).
$$

---

## D94. `Formalism.MainNotions.LocalSituation.LocalLiftingPackage`

For $D,HW,F$ as above and $C:\mathbb R$,

$$
\mathrm{LocalLiftingPackage}(D,HW,F,C)
=
\mathrm{admitted}(D,HW,F)
\to
\bigl(
\mathrm{LocalLiftingWachEtale}(D,HW,F,C)
\land
\mathrm{Conclusion2}(D,HW,F)
\land
\mathrm{Conclusion4}(D,HW,F)
\land
\mathrm{Conclusion5}(D)
\land
\mathrm{Conclusion6}(D,HW,F)
\bigr).
$$

---

## D95. `Formalism.MainNotions.LocalSituation.LocalLiftingUniformConstant`

The final proposition is

$$
\mathrm{LocalLiftingUniformConstant}
=
\exists C:\mathbb R,\ 
\forall D\ HW\ F,\ 
\mathrm{LocalLiftingPackage}(D,HW,F,C).
$$

Thus there is a single real constant $C$ that works uniformly for all admissible data $D$, all choices $HW$, and all compatible families $F$.
