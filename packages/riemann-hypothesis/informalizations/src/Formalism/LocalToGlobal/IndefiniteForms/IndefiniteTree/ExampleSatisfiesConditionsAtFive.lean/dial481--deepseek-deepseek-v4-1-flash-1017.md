---
module: "src/Formalism/LocalToGlobal/IndefiniteForms/IndefiniteTree/ExampleSatisfiesConditionsAtFive.lean"
declarations: ["Formalism.L2.Indef.Tree.OnConst", "Formalism.L2.Indef.Tree.OnConst.Cb", "Formalism.L2.Indef.Tree.OnConst.CE", "Formalism.L2.Indef.Tree.RankRows", "Formalism.L2.Indef.Tree.rankRows_of", "Formalism.L2.Indef.Tree.index_pos", "Formalism.L2.Indef.Tree.card_pos", "Formalism.L2.Indef.Tree.exampleC", "Formalism.L2.Indef.Tree.toy_card"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7bb082b65bdf570e9b4c73257e1fc3e6a7fa8876521b98a90cfbc0ef332d0200", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 161, "undecided": 1, "verified": 9, "wrong": 151}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.L2.Indef.Tree`. It uses the following ambient data. There is a type $K$ with field structure, number-field structure, and star-ring structure. Write $\mathcal O_K$ for its ring of integers. Write $H$ for the type of height-one spectra of $\mathcal O_K$, and write $I$ for infinite places of $K$.

For $v\in H$, write

$$
P(v)=\operatorname{plc}(v),\qquad
R(v)=\operatorname{ramw}(v),\qquad
Lw(v)=\operatorname{lw}(v),\qquad
V(v,a)=\operatorname{vw}(v,a),\qquad
Cj(v)=\operatorname{conjPl}(v).
$$

These are the reference-material notions `plc`, `ramw`, `lw`, `vw`, and `conjPl`.

For an object $O$, we use shorthand

$$
nZ_j=O.nZ(j),\quad \rho_j=O.\rho(j),\quad U=O.U,\quad \psi=O.\psi,
$$

$$
V0_j=O.V_0(j),\quad e_j=O.e(j),\quad Ms_j=O.Ms(j),\quad \phi_j=O.\phi(j),
$$

and similarly for the other fields of `OnObj`: $Th1(v,j),Th(v,j),ThK(v,j),Th0(v,j),ThJ(v,j),X3(v,j),\sigma(v,j),a(v,j),E(v,j),r1(v,j),r2(v,j),pde,\varepsilon0(v,j),nX(v,j),\theta'_{v,j},eX_{v,j},pr_{v,j},Mt(v,j),nnK_j,Jp(j,l),k,m,f,bp,Sc,\eta,T,DF,X2,x,eps,vd,rr,de2,Nc,wt_j,th_l,ad_l,T2,g1,g2,q1,dd,sm$.

For $S:\operatorname{IndefData}Df$, write $Tw=S.Tw$, $D=S.D$, $\mu=S.\mu$, $dW_j=S.dW(j)$, and similarly for the other fields. The operations `cut`, `sc`, `lix`, `idx`, `matLat`, `eig`, `IsLatIn`, `IsMackey`, `localization₂`, `errGood`, and the structures `DefBase`, `DefSide`, `IndefData`, `IndefNum`, `IndefScale`, `IndefRows`, `IndefSide`, and `IndefCols` are the reference-material notions. In `OnObj`, the parameter $P$ is a type in `Type`, not a universe-polymorphic type.

All declarations are noncomputable.

---

## D1. `Formalism.L2.Indef.Tree.OnConst`

`OnConst` is a structure with no parameters and three real-valued fields, in this order:
1. $C:\mathbb R$;
2. $Cb1:\mathbb R$;
3. $Cb2:\mathbb R$.

---

## D2. `Formalism.L2.Indef.Tree.OnConst.Cb`

For $c:\operatorname{OnConst}$,

$$
\operatorname{Cb}(c)=c.Cb1+c.Cb2+4.
$$

---

## D3. `Formalism.L2.Indef.Tree.OnConst.CE`

For $c:\operatorname{OnConst}$,

$$
\operatorname{CE}(c)=4c.C^2+25c.C+\operatorname{Cb}(c)+44.
$$

---

## D4. `Formalism.L2.Indef.Tree.OnObj`

`OnObj` is a structure with implicit parameters $Bs:\operatorname{DefBase}K$, $Df:\operatorname{DefSide}Bs$, and explicit parameters

$$
S:\operatorname{IndefData}Df,\quad P:\text{a type in Type},\quad [\operatorname{Group}P],\quad [\operatorname{Finite}P],\quad c:\operatorname{OnConst}.
$$

Its fields, in order, are:
1. $nZ: Bs.J\to\mathbb N$.
2. For each $j$, a representation $\rho_j$ of $P$ on $K^{nZ_j}$.
3. A subgroup $U\le P$.
4. A function $\psi:P\to\mathcal O_K$.
5. For each $j$, a $K$-submodule $V0_j\subseteq K^{nZ_j}$.
6. For each $j$, a $K$-linear endomorphism $e_j$ of $K^{nZ_j}$.
7. For each $j$, an $\mathcal O_K$-submodule $Ms_j\subseteq K^{nZ_j}$.
8. For each $j$, a $K$-linear map $\phi_j:K^{S.dW(j)}\to K^{nZ_j}$.
9. For each $v\in H$ and $j$, an $\mathcal O_K$-submodule $Th1(v,j)\subseteq K^{nZ_j}$.
10. For each $v\in H$ and $j$, an $\mathcal O_K$-submodule $Th(v,j)\subseteq K^{nZ_j}$.
11. For each $v\in H$ and $j$, an $\mathcal O_K$-submodule $ThK(v,j)\subseteq K^{nZ_j}$.
12. For each $v\in H$ and $j$, an $\mathcal O_K$-submodule $Th0(v,j)\subseteq K^{nZ_j}$.
13. For each $v\in H$ and $j$, an $\mathcal O_K$-submodule $ThJ(v,j)\subseteq K^{nZ_j}$.
14. For each $v\in H$ and $j$, an $\mathcal O_K$-submodule $X3(v,j)\subseteq K^{nZ_j}$.
15. A function $\sigma:H\to Bs.J\to K$.
16. A function $a:H\to Bs.J\to K$.
17. A function $E:H\to Bs.J\to\mathbb N$.
18. A function $r1:H\to Bs.J\to\mathbb R$.
19. A function $r2:H\to Bs.J\to\mathbb R$.
20. A natural number $pde$.
21. A function $\varepsilon0:H\to Bs.J\to\mathbb R$.
22. A function $nX:H\to Bs.J\to\mathbb N$.
23. For each $v,j$, a $K$-linear map $\theta'_{v,j}:K^{nX(v,j)}\to K^{nZ_j}$.
24. For each $v,j$, a $K$-linear endomorphism $eX_{v,j}$ of $K^{nX(v,j)}$.
25. For each $v,j$, a $K$-linear endomorphism $pr_{v,j}$ of $K^{nX(v,j)}$.
26. For each $v,j$, an $\mathcal O_K$-submodule $Mt(v,j)\subseteq K^{nX(v,j)}$.
27. A function $nnK:Bs.J\to K$.
28. A function $Jp:Bs.J\to\mathbb N\to\mathbb R$.
29. Real numbers $k,m,f,bp,Sc,\eta,T,DF,X2,x,eps,vd,rr,de2,Nc$.
30. A function $wt:Bs.J\to\mathbb R$.
31. Functions $th:\mathbb N\to\mathbb R$ and $ad:\mathbb N\to\mathbb R$.
32. Natural numbers $T2,g1,g2,q1,dd$.
33. A finite set $sm\subseteq\mathbb N$.

The displayed order is exactly the field order: $nZ,\rho,U,\psi,V_0,e,Ms,\phi,Th1,Th,ThK,Th0,ThJ,X3,\sigma,a,E,r1,r2,pde,\varepsilon0,nX,\theta',eX,pr,Mt,nnK,Jp,k,m,f,bp,Sc,\eta,T,DF,X2,x,eps,vd,rr,de2,Nc,wt,th,ad,T2,g1,g2,q1,dd,sm$.

---

## D5. `Formalism.L2.Indef.Tree.AtPair`

For $S:\operatorname{IndefData}Df$ and $Q:H\to\operatorname{Prop}$,

$$
\operatorname{AtPair}(S,Q)
$$

means: for every $w\in S.Tw$, both $Q(w)$ and $Q(Cj(w))$ hold.

---

## D6. `Formalism.L2.Indef.Tree.OnObj.C`

For $O:\operatorname{OnObj}S P c$,

$$
O.C=c.C.
$$

---

## D7. `Formalism.L2.Indef.Tree.OnObj.Cb1`

For $O$,

$$
O.Cb1=c.Cb1.
$$

---

## D8. `Formalism.L2.Indef.Tree.OnObj.Cb2`

For $O$,

$$
O.Cb2=c.Cb2.
$$

---

## D9. `Formalism.L2.Indef.Tree.OnObj.Zg`

For $j:Bs.J$,

$$
O.Zg(j)=\operatorname{eig}(\rho_j,U,\psi)\cap V0_j,
$$

as a $K$-submodule of $K^{nZ_j}$.

---

## D10. `Formalism.L2.Indef.Tree.OnObj.eJ`

For $v\in H$ and $j:Bs.J$,

$$
O.eJ(v,j)=e_j\bigl(ThJ(v,j)\bigr),
$$

the image of the $\mathcal O_K$-lattice $ThJ(v,j)$ under the $\mathcal O_K$-linear map induced by $e_j$.

---

## D11. `Formalism.L2.Indef.Tree.OnObj.Im`

For $v\in H$ and $j:Bs.J$,

$$
O.Im(v,j)=e_j\bigl(\theta'_{v,j}(Mt(v,j))\bigr),
$$

with the maps restricted to $\mathcal O_K$-linear maps.

---

## D12. `Formalism.L2.Indef.Tree.OnObj.ImageLattice`

For $v\in H$ and $j:Bs.J$,

$$
O.ImageLattice(v,j)
=
\theta'_{v,j}\Bigl(pr_{v,j}\bigl(eX_{v,j}(Mt(v,j))\bigr)\Bigr),
$$

again using the $\mathcal O_K$-linear restrictions.

---

## D13. `Formalism.L2.Indef.Tree.OnObj.r`

For $v\in H$ and $j:Bs.J$,

$$
O.r(v,j)=
\begin{cases}
O.r2(v,j),&P(v)=O.pde,\\
O.r1(v,j),&P(v)\ne O.pde.
\end{cases}
$$

---

## D14. `Formalism.L2.Indef.Tree.OnObj.e0`

For $v\in H$ and $j:Bs.J$,

$$
O.e0(v,j)=
\frac{(O.E(v,j):\mathbb R)-(V(v,O.\sigma(v,j)):\mathbb R)}{R(v)}.
$$

---

## D15. `Formalism.L2.Indef.Tree.OnObj.vU0`

For $v\in H$,

$$
O.vU0(v)=
\frac{(V(v,(\operatorname{Nat.card}U:\mathbb N):K):\mathbb R)}{R(v)}.
$$

Here the natural cardinality is first cast to $K$, then evaluated by $V$, then cast to $\mathbb R$.

---

## D16. `Formalism.L2.Indef.Tree.OnObj.xe`

$$
O.xe=O.x^{O.eps},
$$

the real power.

---

## D17. `Formalism.L2.Indef.Tree.OnObj.b`

$$
O.b=\exp(O.xe).
$$

---

## D18. `Formalism.L2.Indef.Tree.OnObj.L`

$$
O.L=\log(O.b).
$$

---

## D19. `Formalism.L2.Indef.Tree.OnObj.B0`

$$
O.B0=O.f\,O.m\,O.b\,O.L.
$$

---

## D20. `Formalism.L2.Indef.Tree.OnObj.E1u`

$$
O.E1u=O.xe\,(O.B0+O.Nc).
$$

---

## D21. `Formalism.L2.Indef.Tree.OnObj.Se`

$$
O.Se=O.Sc+O.\eta.
$$

---

## D22. `Formalism.L2.Indef.Tree.OnObj.Y`

$$
O.Y=O.C\,O.DF.
$$

---

## D23. `Formalism.L2.Indef.Tree.OnObj.A1`

For $j:Bs.J$,

$$
O.A1(j)=O.C\bigl(\log(O.k)\,O.m\,O.wt_j+O.f\,O.k\,O.Se\bigr).
$$

---

## D24. `Formalism.L2.Indef.Tree.OnObj.Akw`

For $j:Bs.J$,

$$
O.Akw(j)=O.C\,O.k\,O.wt_j.
$$

---

## D25. `Formalism.L2.Indef.Tree.OnObj.aE`

For $j:Bs.J$ and $l:\mathbb N$,

$$
O.aE(j,l)=
\frac{O.A1(j)}{l}
+O.Akw(j)O.th_l
+O.T\,O.ad_l
+
\begin{cases}
\dfrac{O.Akw(j)}{l^2},&O.X2<l,\\
0,&O.X2\ge l.
\end{cases}
$$

Here $l$ is regarded as a real number in the fractions and comparison.

---

## D26. `Formalism.L2.Indef.Tree.OnObj.sB`

For $j:Bs.J$,

$$
O.sB(j)=O.wt_j+O.f\,O.Se.
$$

---

## D27. `Formalism.L2.Indef.Tree.OnObj.sC`

For $j:Bs.J$,

$$
O.sC(j)=O.C\,O.m\,(2+O.vd)\,(O.wt_j+O.f\,O.Se).
$$

---

## D28. `Formalism.L2.Indef.Tree.OnObj.β`

For $l:\mathbb N$,

$$
O.\beta(l)=
\begin{cases}
O.f\,O.k\,O.bp,&l=O.dd,\\
0,&l\ne O.dd.
\end{cases}
$$

---

## D29. `Formalism.L2.Indef.Tree.OnObj.y`

$$
O.y=\frac{1}{4(O.f\,O.k)^3}.
$$

---

## D30. `Formalism.L2.Indef.Tree.OnObj.d0`

For $j:Bs.J$,

$$
O.d0(j)=\bigl(\operatorname{finrank}_K\operatorname{eig}(\rho_j,U,\psi)\bigr):\mathbb R.
$$

---

## D31. `Formalism.L2.Indef.Tree.OnObj.Rb`

For $j:Bs.J$,

$$
O.Rb(j)=2\bigl((O.nZ_j:\mathbb R)\,(O.f\,O.m\,O.b)\bigr).
$$

---

## D32. `Formalism.L2.Indef.Tree.OnObj.gq`

For $v\in H$,

$$
O.gq(v)=
\begin{cases}
2\,O.f\,O.rr^2,&P(v)=O.g1\text{ or }P(v)=O.g2,\\
0,&\text{otherwise}.
\end{cases}
$$

---

## D33. `Formalism.L2.Indef.Tree.OnObj.nn`

For $v\in H$ and $j:Bs.J$,

$$
O.nn(v,j)=\frac{(V(v,O.nnK_j):\mathbb R)}{R(v)}.
$$

---

## D34. `Formalism.L2.Indef.Tree.OnObj.Bad`

$$
O.Bad=\{O.g1,O.g2,O.q1,O.dd\}\cup O.sm,
$$

a finite set of natural numbers.

---

## D35. `Formalism.L2.Indef.Tree.OnObj.errP`

For $j:Bs.J$ and $l:\mathbb N$,

$$
O.errP(j,l)=
\begin{cases}
4O.T+4O.fO.rr^2,&l=O.g1\text{ or }l=O.g2,\\
2O.sC(j)+2O.T+2,&l\in O.sm,\\
2(O.sB(j)+O.T+1)+4O.\beta(l),&l=O.q1\text{ or }l=O.dd,\\
\operatorname{errGood}(O.Y,O.X2,O.A1(j),O.Akw(j),O.Akw(j),O.T,O.th,O.ad,l),&\text{otherwise}.
\end{cases}
$$

The branch order is exactly as displayed.

---

## D36. `Formalism.L2.Indef.Tree.OnObj.errl`

For $v\in H$ and $j:Bs.J$,

$$
O.errl(v,j)=O.errP(j,P(v)).
$$

---

## D37. `Formalism.L2.Indef.Tree.OnObj.errOn`

For $w\in H$ and $j:Bs.J$,

$$
O.errOn(w,j)
=
O.errl(w,j)
+
\frac{
\dfrac{O.r(w,j)}{R(w)}
+
\dfrac{O.r(Cj(w),j)}{R(Cj(w))}
}{
(O.U.index:\mathbb R)\,(S.D:\mathbb R)
}.
$$

---

## D38. `Formalism.L2.Indef.Tree.OnObj.Cb`

$$
O.Cb=O.Cb1+O.Cb2+4.
$$

---

## D39. `Formalism.L2.Indef.Tree.OnObj.EJ`

$$
O.EJ=30\,(O.T2:\mathbb R)\,O.m\,O.b\,O.xe^2+2\,O.m\,O.b.
$$

---

## D40. `Formalism.L2.Indef.Tree.OnObj.TjId`

For $j:Bs.J$, $v\in H$, and $t:Bs.Tup$,

$$
O.TjId(j,v,t)
$$

means that the image of the lattice $\operatorname{matLat}(S.\theta(j,t),Df.Tl(j,t))$ under the $\mathcal O_K$-linear map induced by $\phi_j$ is equal to $O.ImageLattice(v,j)$.

---

## D41. `Formalism.L2.Indef.Tree.LeafMackey`

For $O$,

$$
\operatorname{LeafMackey}(O)\iff \operatorname{IsMackey}(U,\psi).
$$

---

## D42. `Formalism.L2.Indef.Tree.LeafSup`

For $O$, $\operatorname{LeafSup}(O)$ means: for every $j:Bs.J$, the lattice $Ms_j$ satisfies $\operatorname{IsLatIn}(\top,Ms_j)$, and for every $g\in P$,

$$
\rho_j(g)(Ms_j)\le Ms_j.
$$

---

## D43. `Formalism.L2.Indef.Tree.LeafProj`

For $O$, $\operatorname{LeafProj}(O)$ means: for every $j:Bs.J$,

$$
e_j\circ e_j=e_j
\quad\text{and}\quad
\operatorname{range}(e_j)=V0_j.
$$

---

## D44. `Formalism.L2.Indef.Tree.TieCoord`

For $O$, $\operatorname{TieCoord}(O)$ means:
1. for every $j:Bs.J$, $\phi_j$ is injective, its range is $Zg_j$, and

$$
\phi_j(S.M_j)=\operatorname{cut}(Zg_j,Ms_j);
$$

2. for every $w\in S.Tw$ and every $j:Bs.J$, both

$$
O.TjId(j,w,S.\mu(w))
\quad\text{and}\quad
O.TjId(j,Cj(w),S.\mu(w))
$$

hold.

---

## D45. `Formalism.L2.Indef.Tree.RankRows`

For $S:\operatorname{IndefData}Df$,

$$
\operatorname{RankRows}(S)\iff 0<S.D\ \text{and}\ \forall j:Bs.J,\ S.dW_j=S.D.
$$

---

## D46. `Formalism.L2.Indef.Tree.LeafSpan`

For $O$, $\operatorname{LeafSpan}(O)$ means $\operatorname{AtPair}(S,Q)$, where $Q(v)$ says: for every $j:Bs.J$, both

$$
\operatorname{IsLatIn}(\top,Th(v,j))
\quad\text{and}\quad
\operatorname{IsLatIn}(\top,ThK(v,j))
$$

hold.

---

## D47. `Formalism.L2.Indef.Tree.LeafLemmaS`

For $O$, $\operatorname{LeafLemmaS}(O)$ means $\operatorname{AtPair}(S,Q)$, where $Q(v)$ says: for every $j:Bs.J$,

$$
Th(v,j)\le Ms_j,
$$

$$
\forall g\in P,\ \rho_j(g)(Th(v,j))\le Th(v,j),
$$

$$
\sigma(v,j)\ne0,
$$

and

$$
Th(v,j)\le \operatorname{sc}(\sigma(v,j),ThK(v,j)).
$$

---

## D48. `Formalism.L2.Indef.Tree.LatticeIndexBoundAtPairs`

For $O$, $\operatorname{LatticeIndexBoundAtPairs}(O)$ is the conjunction:
1. $\operatorname{AtPair}(S,Q)$, where $Q(v)$ says for every $j:Bs.J$:

$$
\operatorname{IsLatIn}(\top,Th1(v,j)),
\quad
Th1(v,j)\le Th(v,j),
\quad
a(v,j)\ne0,
$$

$$
V(v,a(v,j))=(E(v,j):\mathbb Z),
$$

and for every $W\le_K K^{nZ_j}$,

$$
\bigl(\operatorname{lix}(v,\operatorname{cut}(W,Ms_j),\operatorname{cut}(W,Th1(v,j))):\mathbb R\bigr)
\le
(E(v,j):\mathbb R)(\operatorname{finrank}_K W:\mathbb R)+r(v,j).
$$

2. $0\le O.de2\le1$.
3. For every $v\in H$ and $j:Bs.J$, $0\le r1(v,j)$ and $0\le r2(v,j)$.
4. For every $j:Bs.J$ and every finite set $S'$ of places,

$$
\sum_{v\in S'} Lw(v)r1(v,j)
\le
(nZ_j:\mathbb R)(O.f\,O.m\,O.b\,O.de2),
$$

and the same inequality with $r2$ in place of $r1$.

---

## D49. `Formalism.L2.Indef.Tree.LeafData`

For $O$, $\operatorname{LeafData}(O)$ means $\operatorname{AtPair}(S,Q)$, where $Q(v)$ says for every $j:Bs.J$:

$$
Th0(v,j)\text{ is finitely generated},
$$

$$
Th0(v,j)\le
\operatorname{eig}(\rho_j,U,\psi)
\text{ restricted to }\mathcal O_K,
$$

and

$$
\operatorname{sc}\bigl((\operatorname{Nat.card}U:\mathbb N):K,
\operatorname{cut}(\operatorname{eig}(\rho_j,U,\psi),ThK(v,j))\bigr)
\le Th0(v,j).
$$

---

## D50. `Formalism.L2.Indef.Tree.LeafRankJ`

For $O$, $\operatorname{LeafRankJ}(O)$ means $\operatorname{AtPair}(S,Q)$, where $Q(v)$ says for every $j:Bs.J$:

$$
\operatorname{IsLatIn}(Zg_j,e_j(Th0(v,j))),
$$

$$
\operatorname{IsLatIn}(Zg_j,eJ(v,j)),
$$

and

$$
Th0(v,j)\le ThJ(v,j).
$$

---

## D51. `Formalism.L2.Indef.Tree.LeafIdentity`

For $O$, $\operatorname{LeafIdentity}(O)$ means $\operatorname{AtPair}(S,Q)$, where $Q(v)$ says for every $j:Bs.J$:

$$
\theta'_{v,j}\circ eX_{v,j}=e_j\circ \theta'_{v,j},
$$

and for every $x\in\operatorname{range}(eX_{v,j})$,

$$
x-pr_{v,j}(x)\in\ker(\theta'_{v,j}).
$$

---

## D52. `Formalism.L2.Indef.Tree.LeafTW2`

For $O$, $\operatorname{LeafTW2}(O)$ means $\operatorname{AtPair}(S,Q)$, where $Q(v)$ says for every $j:Bs.J$:

$$
\operatorname{IsLatIn}(Zg_j,X3(v,j)),
$$

$$
\operatorname{IsLatIn}(Zg_j,Im(v,j)),
$$

and

$$
\operatorname{localization}_2(v.asIdeal,X3(v,j))
\le
\operatorname{localization}_2(v.asIdeal,Im(v,j)).
$$

---

## D53. `Formalism.L2.Indef.Tree.LeafTW1`

For $O$, $\operatorname{LeafTW1}(O)$ is the conjunction:
1. $\operatorname{AtPair}(S,Q)$, where $Q(v)$ says for every $j:Bs.J$,

$$
0\le \varepsilon0(v,j)
$$

and

$$
\operatorname{lix}(v,\operatorname{cut}(Zg_j,Ms_j),X3(v,j))
\le
\operatorname{lix}(v,\operatorname{cut}(Zg_j,Ms_j),eJ(v,j))
+
R(v)\varepsilon0(v,j).
$$

2. For every $w\in S.Tw$,

$$
\sum_j \bigl(\varepsilon0(w,j)+\varepsilon0(Cj(w),j)\bigr)
\le
\frac{2}{(P(w):\mathbb R)^2}.
$$

---

## D54. `Formalism.L2.Indef.Tree.LeafShareI`

For $O$, $\operatorname{LeafShareI}(O)$ means: for every $j:Bs.J$ there exists $ep:\mathbb R$ such that

$$
ep\le O.y
$$

and

$$
(1-ep)(nZ_j:\mathbb R)
\le
(\operatorname{Nat.card}U:\mathbb R)O.d0(j).
$$

---

## D55. `Formalism.L2.Indef.Tree.LeafIndexU`

For $O$,

$$
\operatorname{LeafIndexU}(O)\iff
(1-O.y)(\operatorname{Nat.card}U:\mathbb R)
\le (O.U.index:\mathbb R).
$$

---

## D56. `Formalism.L2.Indef.Tree.LeafBadShare`

For $O$, $\operatorname{LeafBadShare}(O)$ means: for every $j:Bs.J$ there exists $del:\mathbb R$ such that

$$
0\le del,\quad del\le\frac14,\quad
(1-del)O.d0(j)\le (S.D:\mathbb R).
$$

---

## D57. `Formalism.L2.Indef.Tree.LeafUnip`

For $O$, $\operatorname{LeafUnip}(O)$ means:
1. $1\le O.rr$;
2. for every $w\in S.Tw$,

$$
(V(w,(\operatorname{Nat.card}U:\mathbb N):K):\mathbb R)
=
R(w)
\begin{cases}
\dfrac{O.f\,O.rr\,(O.rr-1)}2,&P(w)=O.g1\text{ or }P(w)=O.g2,\\
0,&\text{otherwise}.
\end{cases}
$$

---

## D58. `Formalism.L2.Indef.Tree.LeafDepthGood`

For $N:\operatorname{IndefNum}Bs$ and $O$, $\operatorname{LeafDepthGood}(N,O)$ is the conjunction:
1. For every $l:\mathbb N$, $0\le O.th_l$ and $0\le O.ad_l$.
2. For every finite set $Q$ of primes,

$$
\sum_{p\in Q}O.th_p\log(p:\mathbb R)\le \frac{O.C}{O.k}.
$$

3. For every finite set $Q$ of primes,

$$
O.T\sum_{p\in Q}O.ad_p\log(p:\mathbb R)\le O.C\,(O.m\,O.b).
$$

4. For every $w\in S.Tw$, if

$$
P(w)\notin O.sm,\quad
P(w)\ne O.q1,\quad
P(w)\ne O.dd,\quad
P(w)\ne O.g1,\quad
P(w)\ne O.g2,
$$

then for every $j:Bs.J$:

$$
P(w)\le O.Y
\Rightarrow
O.e0(w,j)\le N.F0(w,j)+O.aE(j,P(w))+1
$$

and

$$
O.e0(Cj(w),j)\le N.F0(w,j)+O.aE(j,P(w))+1,
$$

while

$$
O.Y<P(w)
\Rightarrow
O.e0(w,j)=0,\quad
O.e0(Cj(w),j)=0,\quad
0\le N.F0(w,j).
$$

---

## D59. `Formalism.L2.Indef.Tree.LeafDepthRam`

For $N$ and $O$, $\operatorname{LeafDepthRam}(N,O)$ means: for every $w\in S.Tw$ with $P(w)=O.q1$ or $P(w)=O.dd$, and every $j:Bs.J$,

$$
O.e0(w,j)\le O.sB(j)+O.T+1,
$$

$$
O.e0(Cj(w),j)\le O.sB(j)+O.T+1,
$$

$$
P(w)=O.q1\Rightarrow N.F0(w,j)=0,
$$

and

$$
P(w)=O.dd
\Rightarrow
-2O.fO.kO.bp\le N.F0(w,j)\le0.
$$

---

## D60. `Formalism.L2.Indef.Tree.LeafDepth2`

For $N$ and $O$, $\operatorname{LeafDepth2}(N,O)$ means: for every $w\in S.Tw$ with $P(w)\in O.sm$, and every $j:Bs.J$,

$$
O.e0(w,j)\le O.sC(j)+O.T+1,
$$

$$
O.e0(Cj(w),j)\le O.sC(j)+O.T+1,
$$

and $N.F0(w,j)=0$.

---

## D61. `Formalism.L2.Indef.Tree.LeafDepthLevel`

For $N$ and $O$, $\operatorname{LeafDepthLevel}(N,O)$ means: for every $w\in S.Tw$ with $P(w)=O.g1$ or $P(w)=O.g2$, and every $j:Bs.J$,

$$
O.e0(w,j)\le 2O.T-O.nn(w,j),
$$

$$
O.e0(Cj(w),j)\le 2O.T-O.nn(Cj(w),j),
$$

and

$$
O.nn(w,j)+O.nn(Cj(w),j)=-2N.F0(w,j).
$$

---

## D62. `Formalism.L2.Indef.Tree.LeafPage`

For $O$, $\operatorname{LeafPage}(O)$ is the conjunction:

$$
1\le O.C,\quad 1\le O.k,\quad 1\le O.m,\quad 8\le O.f,\quad
0\le O.T,\quad 0\le O.Sc,\quad 0\le O.\eta,\quad 0\le O.bp,\quad
0\le O.vd,\quad 0\le O.Nc,
$$

$$
O.g1,O.g2,O.q1,O.dd\text{ are prime},
$$

$$
O.g1\ne O.g2,\quad O.q1\ne O.dd,\quad O.q1\ne O.g1,\quad O.q1\ne O.g2,\quad
O.dd\ne O.g1,\quad O.dd\ne O.g2,
$$

$$
O.g1,O.g2,O.q1,O.dd\notin O.sm,
$$

and $1\le O.x$.

---

## D63. `Formalism.L2.Indef.Tree.LeafSizes`

For $O$, $\operatorname{LeafSizes}(O)$ is the conjunction:

$$
\forall j,\ 0\le O.wt_j\le 2O.fO.b,
$$

$$
1<O.Y,\quad
\log(O.Y)\le 2O.L,\quad
O.Y\le O.mO.b,\quad
O.k\,O.Se\,O.L\le O.mO.b,\quad
O.k\le O.X2,\quad
\log(O.k)\le O.L,\quad
1\le O.L.
$$

---

## D64. `Formalism.L2.Indef.Tree.LeafX`

For $O$,

$$
\operatorname{LeafX}(O)\iff
\log(O.x)\le O.xe
\quad\text{and}\quad
(O.T2:\mathbb R)\le O.f.
$$

---

## D65. `Formalism.L2.Indef.Tree.LeafBad`

For $O$, $\operatorname{LeafBad}(O)$ is the conjunction:

$$
0\le O.Cb1,\quad 0\le O.Cb2,
$$

and for every $j:Bs.J$,

$$
\bigl(2(O.sB(j)+O.T+1)+4O.fO.kO.bp\bigr)\log((O.q1O.dd:\mathbb N):\mathbb R)
\le
O.Cb1\,(O.fO.mO.b),
$$

$$
\Bigl(\sum_{p\in O.sm}\log(p:\mathbb R)\Bigr)
\bigl(2O.sC(j)+2O.T+2\bigr)
\le
O.Cb2\,(O.fO.mO.bO.L),
$$

and

$$
(4O.T+4O.fO.rr^2)\log((O.g1O.g2:\mathbb N):\mathbb R)
\le
4O.b.
$$

---

## D66. `Formalism.L2.Indef.Tree.LeafJSum`

For $O$, $\operatorname{LeafJSum}(O)$ means: for every $j:Bs.J$,

$$
\forall l:\mathbb N,\ 0\le O.Jp(j,l),
$$

and for every finite set $Q$ of primes,

$$
\sum_{p\in Q}O.Jp(j,p)\log(p:\mathbb R)\le O.EJ.
$$

---

## D67. `Formalism.L2.Indef.Tree.LeafJExp`

For $N$ and $O$, $\operatorname{LeafJExp}(N,O)$ means: for every $w\in S.Tw$ and $j:Bs.J$,

$$
N.J0(S.\mu(w),w,j)\le O.Jp(j,P(w)).
$$

---

## D68. `Formalism.L2.Indef.Tree.TieErr`

For $O$, $\operatorname{TieErr}(O)$ means: for every $w\in S.Tw$ and $j:Bs.J$,

$$
S.err0(w,j)=O.errOn(w,j).
$$

---

## D69. `Formalism.L2.Indef.Tree.ErrorConstantMatchesDefinition`

For $N:\operatorname{IndefNum}Bs$, $O$, and $CE:\mathbb R$,

$$
\operatorname{ErrorConstantMatchesDefinition}(N,O,CE)
$$

means: for every $j:Bs.J$,

$$
N.E1(j)=CE\cdot O.E1u.
$$

---

## D70. `Formalism.L2.Indef.Tree.ONwith`

For $S:\operatorname{IndefData}Df$, $N:\operatorname{IndefNum}Bs$, and an error function

$$
err:H\to Bs.J\to\mathbb R,
$$

the predicate $\operatorname{ONwith}(S,N,err)$ is the conjunction of:
1. For every $w\in S.Tw$,

$$
\sum_j\bigl((S.Iw(j,S.\mu(w),w):\mathbb R)
+(S.Iw(j,S.\mu(w),Cj(w)):\mathbb R)\bigr)
\le
\Bigl(\sum_j\bigl(2R(w)N.F0(w,j)+R(w)err(w,j)\bigr)
+R(w)\frac{2}{(P(w):\mathbb R)^2}\Bigr)(S.D:\mathbb R).
$$

2. For every $w\in S.Tw$ and $j:Bs.J$, $0\le err(w,j)$.
3. For every $j:Bs.J$,

$$
\sum_{w\in S.Tw}Lw(w)
\bigl(R(w)err(w,j)+R(w)N.J0(S.\mu(w),w,j)\bigr)
\le N.E1(j).
$$

---

## D71. `Formalism.L2.Indef.Tree.on_iff_with`

For $S:\operatorname{IndefData}Df$ and $N:\operatorname{IndefNum}Bs$,

$$
S.ON(N)\iff \operatorname{ONwith}(S,N,S.err0).
$$

The proof is by definitional equality.

---

## D72. `Formalism.L2.Indef.Tree.rankRows_of`

For $R:\operatorname{IndefRows}Df$ and $wf:Df.WF$,

$$
\operatorname{RankRows}(R.toIndefData).
$$

The proof combines $R.D_pos$ with $R.dW_eq(wf)$.

---

## D73. `Formalism.L2.Indef.Tree.ramw_pos`

For every $v\in H$,

$$
0<(R(v):\mathbb R).
$$

The proof uses `one_le_ramw` to get $1\le R(v)$ in $\mathbb Z$, then casts positivity to $\mathbb R$.

---

## D74. `Formalism.L2.Indef.Tree.index_pos`

For every subgroup $U\le P$,

$$
0<(U.index:\mathbb R).
$$

The proof obtains that the index is a nonzero natural number from finite-index facts and casts positivity.

---

## D75. `Formalism.L2.Indef.Tree.card_pos`

For every subgroup $U\le P$,

$$
0<(\operatorname{Nat.card}U:\mathbb R).
$$

The proof uses positivity of `Nat.card` and casts it.

---

## D76. `Formalism.L2.Indef.Tree.matLat_one'`

For every $d:\mathbb N$ and every $\mathcal O_K$-submodule $L\subseteq K^d$,

$$
\operatorname{matLat}(1,L)=L,
$$

where $1$ is the $d\times d$ identity matrix. The proof unfolds `matLat`, uses the identity action, and simplifies.

---

## D77. `Formalism.L2.Indef.Tree.local_bound`

Let $O:\operatorname{OnObj}S P c$, $v\in H$, $j:Bs.J$, $t:Bs.Tup$. The theorem assumes:
- $\operatorname{LeafMackey}(O)$, $\operatorname{LeafSup}(O)$, $\operatorname{LeafProj}(O)$;
- the $j$-component of $\operatorname{TieCoord}(O)$: $\phi_j$ injective, its range is $Zg_j$, and $\phi_j(S.M_j)=\operatorname{cut}(Zg_j,Ms_j)$;
- $O.TjId(j,v,t)$;
- $\operatorname{IsLatIn}(\top,Th(v,j))$ and $\operatorname{IsLatIn}(\top,ThK(v,j))$;
- the $v,j$-component of $\operatorname{LeafLemmaS}(O)$: $Th(v,j)\le Ms_j$, stability under $P$, $\sigma(v,j)\ne0$, and $Th(v,j)\le\operatorname{sc}(\sigma(v,j),ThK(v,j))$;
- the $v,j$-component of $\operatorname{LatticeIndexBoundAtPairs}(O)$, including the index bound for all $W$;
- the $v,j$-component of $\operatorname{LeafData}(O)$;
- the $v,j$-component of $\operatorname{LeafRankJ}(O)$;
- the two identities from $\operatorname{LeafIdentity}(O)$;
- the $v,j$-component of $\operatorname{LeafTW2}(O)$;
- the $v,j$-component of $\operatorname{LeafTW1}(O)$.

Then

$$
\bigl(\operatorname{idx}(v,S.M_j,\operatorname{matLat}(S.\theta(j,t),Df.Tl(j,t))):\mathbb R\bigr)
\le
R(v)
\Bigl((O.e0(v,j)+O.vU0(v))(S.dW_j:\mathbb R)
+\frac{O.r(v,j)/R(v)+(O.nZ_j:\mathbb R)O.vU0(v)}
{(O.U.index:\mathbb R)}
+O.\varepsilon0(v,j)\Bigr).
$$

The proof invokes `local_conditions_weighted_at_place` with the listed local hypotheses, rewrites $\operatorname{finrank}_K K^{nZ_j}=nZ_j$, and clears the nonzero denominators $R(v)$ and $O.U.index$.

---

## D78. `Formalism.L2.Indef.Tree.L_eq`

For every $O$,

$$
O.L=O.xe.
$$

The proof unfolds $O.L=\log(O.b)$ and $O.b=\exp(O.xe)$, then uses $\log(\exp t)=t$.

---

## D79. `Formalism.L2.Indef.Tree.y_bounds`

For $O$ with $\operatorname{LeafPage}(O)$,

$$
0\le O.y\le \frac18.
$$

The proof extracts $1\le O.f$, $1\le O.k$, and $8\le O.f$, uses power monotonicity to compare $(O.fO.k)^3$, and finishes by arithmetic in the definition of $O.y$.

---

## D80. `Formalism.L2.Indef.Tree.r_nonneg`

For $O$ with $\operatorname{LatticeIndexBoundAtPairs}(O)$, every $v\in H$, $j:Bs.J$,

$$
0\le O.r(v,j).
$$

The proof uses the nonnegativity of $r1,r2$ contained in `LatticeIndexBoundAtPairs` and splits the defining case of $O.r$.

---

## D81. `Formalism.L2.Indef.Tree.errorTerm_nonneg`

For $O$, assume $\operatorname{LeafPage}(O)$, $\operatorname{LeafSizes}(O)$, and for every $l$, $0\le O.th_l$ and $0\le O.ad_l$. Then for every $j:Bs.J$, $l:\mathbb N$,

$$
0\le O.errP(j,l).
$$

The proof establishes nonnegativity of $O.wt_j$, $O.Se$, $O.sB(j)$, $O.sC(j)$, $O.\beta(l)$, $O.A1(j)$, and $O.Akw(j)$, then checks each branch in the definition of `errP`; the final branch unfolds `errGood` and uses nonnegativity of the summands.

---

## D82. `Formalism.L2.Indef.Tree.bad_sum`

For $O$ with $\operatorname{LeafPage}(O)$, $\operatorname{LeafSizes}(O)$, $\operatorname{LeafX}(O)$, and $\operatorname{LeafBad}(O)$, for every $j:Bs.J$,

$$
\sum_{p\in O.Bad}\log(p:\mathbb R)\,O.errP(j,p)
\le
O.Cb\,(O.fO.mO.bO.L).
$$

The proof separates $O.Bad$ into $O.g1,O.g2,O.q1,O.dd$ and the finite set $O.sm$, computes the four special values of `errP` and the constant value on $sm$, rewrites logarithms of products, and applies the three inequalities in `LeafBad`. It then uses $1\le O.L$, $O.b>0$, and $O.f,O.m\ge1$ to absorb the resulting terms into $O.Cb(O.fO.mO.bO.L)$.

---

## D83. `Formalism.L2.Indef.Tree.on_core`

Let $N:\operatorname{IndefNum}Bs$, $O:\operatorname{OnObj}S P c$, $CE:\mathbb R$. Assume:
- $\operatorname{RankRows}(S)$;
- $\operatorname{LeafMackey}(O)$, $\operatorname{LeafSup}(O)$, $\operatorname{LeafProj}(O)$, $\operatorname{TieCoord}(O)$;
- $\operatorname{LeafSpan}(O)$, $\operatorname{LeafLemmaS}(O)$, $\operatorname{LatticeIndexBoundAtPairs}(O)$, $\operatorname{LeafData}(O)$;
- $\operatorname{LeafRankJ}(O)$, $\operatorname{LeafIdentity}(O)$, $\operatorname{LeafTW2}(O)$, $\operatorname{LeafTW1}(O)$;
- $\operatorname{LeafShareI}(O)$, $\operatorname{LeafIndexU}(O)$, $\operatorname{LeafBadShare}(O)$, $\operatorname{LeafUnip}(O)$;
- $\operatorname{LeafDepthGood}(N,O)$, $\operatorname{LeafDepthRam}(N,O)$, $\operatorname{LeafDepth2}(N,O)$, $\operatorname{LeafDepthLevel}(N,O)$;
- $\operatorname{LeafPage}(O)$, $\operatorname{LeafSizes}(O)$, $\operatorname{LeafX}(O)$, $\operatorname{LeafBad}(O)$;
- $\operatorname{LeafJSum}(O)$, $\operatorname{LeafJExp}(N,O)$;
- $c.CE\le CE$;
- $\operatorname{ErrorConstantMatchesDefinition}(N,O,CE)$.

Then

$$
\operatorname{ONwith}(S,N,O.errOn).
$$

The proof first obtains the two local inequalities for $w$ and $Cj(w)$ from `local_bound`. It derives $nZ_j/O.U.index\le 3S.D$ from `LeafShareI`, `LeafIndexU`, `LeafBadShare`, and `share_numeric`. It proves the $vU0$ properties from `vw_nat_nonneg`, `vw_conj_nat`, `ramified_basic_bound`, and `LeafUnip`. It proves the depth error inequality using `depth_cases` and the four depth predicates. It builds the `DepthSums` hypothesis for $th,ad$ from `LeafDepthGood`. It applies `local_sum_exact` to bound the error sum, `place_sum` to handle the $J0$ sum, and `local_conditions_global_form` to the three global inequalities. Finally it uses `budget_numeric`, `bad_sum`, `absorb_local_conditions_exact`, and $N.E1(j)=CE\,O.E1u$ to absorb the error and $J$-terms into $CE\,O.E1u$.

---

## D84. `Formalism.L2.Indef.Tree.on_of_leaves`

This has the same hypotheses as `on_core`, with one additional hypothesis $\operatorname{TieErr}(O)$, and conclusion

$$
S.ON(N).
$$

The proof applies `on_core` to obtain $\operatorname{ONwith}(S,N,O.errOn)$, rewrites $S.ON(N)$ as $\operatorname{ONwith}(S,N,S.err0)$ via `on_iff_with`, and replaces $O.errOn$ by $S.err0$ using `TieErr` in each of the three conjuncts.

---

## D85. `Formalism.L2.Indef.Tree.on_built`

This has the same hypotheses and parameters as `on_core`, but the conclusion is

$$
(\{S\text{ with }err0:=O.errOn\}:\operatorname{IndefData}Df).ON(N).
$$

The proof is exactly `on_core`, since the modified data has the same fields used by `ONwith`.

---

## D86. `Formalism.L2.Indef.Tree.on_of_rows`

Let $N:\operatorname{IndefNum}Bs$, $R:\operatorname{IndefRows}Df$, $wf:Df.WF$, $O:\operatorname{OnObj}R.toIndefData P c$, $CE:\mathbb R$. Assume all leaf hypotheses as in `on_of_leaves`, with $S$ replaced by $R.toIndefData$, and assume $\operatorname{TieErr}(O)$. Then

$$
R.toIndefData.ON(N).
$$

The proof applies `rankRows_of R wf` to obtain $\operatorname{RankRows}(R.toIndefData)$, then applies `on_of_leaves`.

---

## D87. `Formalism.L2.Indef.Tree.on_of_scale`

Let $Z:\operatorname{IndefScale}Bs$, $Cp,CH:\mathbb R$, $R:\operatorname{IndefRows}Df$, $wf:Df.WF$, and $O:\operatorname{OnObj}R.toIndefData P c$. Assume all leaf hypotheses for $N=Z.num(Cp,CH)$, plus $c.CE\le Cp$, $Z.E1u=O.E1u$, and $\operatorname{TieErr}(O)$. Then

$$
R.toIndefData.ON(Z.num(Cp,CH)).
$$

The proof constructs $\operatorname{ErrorConstantMatchesDefinition}(Z.num(Cp,CH),O,Cp)$ from $Z.E1u=O.E1u$, then applies `on_of_rows`.

---

## D88. `Formalism.L2.Indef.Tree.side_of_leaves`

This is a definition. Given $Z:\operatorname{IndefScale}Bs$, $Cp,CH:\mathbb R$, $R:\operatorname{IndefRows}Df$, $wf:Df.WF$, a proof $h3:R.toIndefData.L3(Z.num(Cp,CH))$, an object $O:\operatorname{OnObj}R.toIndefData P c$, all the leaf hypotheses as in `on_of_scale`, it returns an element of

$$
\operatorname{IndefSide}Df(Z.num(Cp,CH)).
$$

Its underlying rows are $R$, its `l3` field is $h3$, and its `on` field is the proof produced by `on_of_scale`.

---

## D89. `Formalism.L2.Indef.Tree.on_family`

For every $c:\operatorname{OnConst}$, there exists $CE:\mathbb R$ such that

$$
CE=c.CE
$$

and, for every type $K_1$ with field, number-field, and star-ring structures, every $Bs:\operatorname{DefBase}K_1$, every $Df:\operatorname{DefSide}Bs$, every $R:\operatorname{IndefRows}Df$, if $Df.WF$ holds, then for every $N:\operatorname{IndefNum}Bs$, every type $P$ with group and finite-group structures, and every $O:\operatorname{OnObj}R.toIndefData P c$, if all the leaf hypotheses from `on_of_rows` hold and additionally $\operatorname{ErrorConstantMatchesDefinition}(N,O,CE)$ and $\operatorname{TieErr}(O)$ hold, then

$$
R.toIndefData.ON(N).
$$

The proof takes $CE=c.CE$ and applies `on_of_rows`.

---

## D90. `Formalism.L2.Indef.Tree.stdLat`

For explicit $K$ and $n:\mathbb N$,

$$
\operatorname{stdLat}(K,n)
$$

is the $\mathcal O_K$-submodule of $K^n$ spanned over $\mathcal O_K$ by the standard basis of $K^n$.

---

## D91. `Formalism.L2.Indef.Tree.stdLat_isLatIn`

For every $n:\mathbb N$,

$$
\operatorname{IsLatIn}(\top,\operatorname{stdLat}(K,n)).
$$

The proof uses finite generation of the span of the finite standard basis, then rewrites the $K$-span of the $\mathcal O_K$-span as the full standard span, which is top.

---

## D92. `Formalism.L2.Indef.Tree.eig_triv`

For every $n:\mathbb N$,

$$
\operatorname{eig}\bigl(1:\operatorname{Representation}K\operatorname{Unit}K^n,\top,1\bigr)=\top.
$$

The proof unfolds `eig` and shows every vector lies in the intersection of the kernels, since the trivial representation acts by the identity and the character is $1$.

---

## D93. `Formalism.L2.Indef.Tree.map_id'`

For every $n:\mathbb N$ and every $\mathcal O_K$-submodule $A\subseteq K^n$, the image of $A$ under the identity $K$-linear map $K^n\to K^n$ is $A$. The proof is the standard identity map property.

---

## D94. `Formalism.L2.Indef.Tree.cut_top'`

For every $n:\mathbb N$ and every $\mathcal O_K$-submodule $A\subseteq K^n$,

$$
\operatorname{cut}(\top,A)=A.
$$

The proof unfolds `cut` and simplifies the intersection with top.

---

## D95. `Formalism.L2.Indef.Tree.sc_one'`

For every $n:\mathbb N$ and every $\mathcal O_K$-submodule $A\subseteq K^n$,

$$
\operatorname{sc}(1,A)=A.
$$

The proof unfolds `sc`, uses $1$-scaling, and applies `map_id'`.

---

## D96. `Formalism.L2.Indef.Tree.exists_place3`

For the explicit $K$, there exists $w\in H$ such that

$$
P(w)=3.
$$

The proof uses the private auxiliary lemma `exists_place_lemma K 3 Nat.prime_three`, which constructs a height-one spectrum over a prime ideal above $3$.

---

## D97. `Formalism.L2.Indef.Tree.exampleBs`

For $v0:I$, `exampleBs(K,v0)` is the `DefBase K` with

$$
K_0=\bot,\quad v_0=v0,\quad \operatorname{Tup}=\operatorname{Bool},\quad \mu_0=\operatorname{false},
$$

$$
\operatorname{Ix}=\operatorname{Unit},\quad f_{\operatorname{Ix}}\text{ canonical},\quad
J=\operatorname{Unit},\quad f_J\text{ canonical}.
$$

---

## D98. `Formalism.L2.Indef.Tree.exampleDf`

For $v0$, `exampleDf(K,v0)` is the `DefSide (exampleBs K v0)` with all dimensions equal to $1$:

$$
nV(t)=1,\quad HV(t)=1,\quad Mt(t)=\operatorname{stdLat}(K,1),
$$

$$
dQ(t)=1,\quad Pq(t)=1,\quad XQ(t,v)=1,\quad Qp(t,p)=\top,
$$

$$
dZ(j,t)=1,\quad HT(j,t)=1,\quad XT(j,t,v)=1,\quad Tl(j,t)=\operatorname{stdLat}(K,1),\quad Zp(j,t,p)=\top.
$$

---

## D99. `Formalism.L2.Indef.Tree.exampleIndefiniteData`

For $v0$, $Tw0$, and $er:\mathbb R$, `exampleIndefiniteData(K,v0,Tw0,er)` is the `IndefData (exampleDf K v0)` with

$$
\mu(w)=\text{the Boolean deciding }w\in Tw0,\quad Tw=Tw0,\quad D=1,
$$

$$
XE(v)=1,\quad Ep(p)=\top,\quad \iota(t)=1,
$$

$$
dW(j)=1,\quad XW(j,v)=1,\quad Wp(j,p)=\top,\quad M(j)=\operatorname{stdLat}(K,1),
$$

$$
\theta(j,t)=1,\quad \kappa(v)=1,\quad \lambda(j,t,p,v)=1,\quad err0(w,j)=er.
$$

---

## D100. `Formalism.L2.Indef.Tree.exampleConstants`

For $v0$ and $F,E:\mathbb R$, `exampleConstants(K,v0,F,E)` is the `IndefNum (exampleBs K v0)` with

$$
F0(w,j)=
\begin{cases}
F,&P(w)=3,\\
0,&\text{otherwise},
\end{cases}
$$

$$
J0(t,w,j)=0,\quad E1(j)=E,\quad l3(j)=0,\quad l6(j)=0,\quad hh=0,\quad la=0,\quad de=0.
$$

---

## D101. `Formalism.L2.Indef.Tree.exampleC`

`exampleC` is the `OnConst` with

$$
C=1,\quad Cb1=2\log(143),\quad Cb2=1.
$$

---

## D102. `Formalism.L2.Indef.Tree.exampleObject`

For $v0$ and $Tw0$, `exampleObject(K,v0,Tw0)` is an `OnObj` over $S=\operatorname{exampleIndefiniteData}(K,v0,Tw0,0)$, with $P=\operatorname{Unit}$ and $c=\operatorname{exampleC}$. Its fields are:

$$
nZ_j=1,\quad \rho_j=1,\quad U=\top,\quad \psi(p)=1,\quad V0_j=\top,\quad e_j=\operatorname{id},
$$

$$
Ms_j=\operatorname{stdLat}(K,1),\quad \phi_j=\operatorname{id},
$$

and for every place $v$ and $j$:

$$
Th1(v,j)=Th(v,j)=ThK(v,j)=Th0(v,j)=ThJ(v,j)=X3(v,j)=\operatorname{stdLat}(K,1),
$$

$$
\sigma(v,j)=1,\quad a(v,j)=1,\quad E(v,j)=0,\quad r1(v,j)=r2(v,j)=0,\quad pde=0,
$$

$$
\varepsilon0(v,j)=0,\quad nX(v,j)=1,\quad \theta'_{v,j}=eX_{v,j}=pr_{v,j}=\operatorname{id},\quad Mt(v,j)=\operatorname{stdLat}(K,1),
$$

$$
nnK_j=1,\quad Jp(j,l)=0,\quad k=1,\quad m=1,\quad f=8,\quad bp=0,\quad Sc=0,\quad \eta=0,\quad T=0,
$$

$$
DF=3,\quad X2=1,\quad x=300,\quad eps=1,\quad vd=0,\quad rr=1,\quad de2=1,\quad Nc=0,
$$

$$
wt_j=0,\quad th_l=0,\quad ad_l=0,\quad T2=0,\quad g1=5,\quad g2=7,\quad q1=11,\quad dd=13,\quad sm=\{2\}.
$$

---

## D103. `Formalism.L2.Indef.Tree.toy_vw_one`

For every $v\in H$,

$$
V(v,1_K)=0.
$$

The proof unfolds `vw`, rewrites the singleton fractional ideal at $1$, and applies `FractionalIdeal.count_one`.

---

## D104. `Formalism.L2.Indef.Tree.toy_card`

$$
\operatorname{Nat.card}(\top:\operatorname{Subgroup}\operatorname{Unit})=1.
$$

The proof is by simplification.

---

## D105. `Formalism.L2.Indef.Tree.example_eigenspace_eq_top`

For every $j:\operatorname{Unit}$,

$$
\operatorname{eig}\bigl((\operatorname{exampleObject}K v0 Tw0).\rho_j,
(\operatorname{exampleObject}K v0 Tw0).U,
(\operatorname{exampleObject}K v0 Tw0).\psi\bigr)=\top.
$$

The proof is exactly `eig_triv K 1`.

---

## D106. `Formalism.L2.Indef.Tree.example_Zg_eq_top`

For every $j:\operatorname{Unit}$,

$$
(\operatorname{exampleObject}K v0 Tw0).Zg(j)=\top.
$$

The proof unfolds `Zg`, rewrites the eigenspace using `example_eigenspace_eq_top`, and uses $\top\cap\top=\top$.

---

## D107. `Formalism.L2.Indef.Tree.example_xe_eq`

$$
(\operatorname{exampleObject}K v0 Tw0).xe=300.
$$

The proof reduces to $300^1=300$ and uses `Real.rpow_one`.

---

## D108. `Formalism.L2.Indef.Tree.example_b_eq_exp`

$$
(\operatorname{exampleObject}K v0 Tw0).b=\exp(300).
$$

The proof unfolds $b$ and rewrites `example_xe_eq`.

---

## D109. `Formalism.L2.Indef.Tree.example_L_eq`

$$
(\operatorname{exampleObject}K v0 Tw0).L=300.
$$

The proof rewrites `L_eq` and `example_xe_eq`.

---

## D110. `Formalism.L2.Indef.Tree.example_b_ge`

$$
301\le(\operatorname{exampleObject}K v0 Tw0).b.
$$

The proof rewrites `example_b_eq_exp`, uses $300+1\le\exp(300)$, and finishes by arithmetic.

---

## D111. `Formalism.L2.Indef.Tree.example_r_eq_zero`

For every $v\in H$ and $j:\operatorname{Unit}$,

$$
(\operatorname{exampleObject}K v0 Tw0).r(v,j)=0.
$$

The proof unfolds $r$ and checks both branches, where $r1$ and $r2$ are constantly zero.

---

## D112. `Formalism.L2.Indef.Tree.example_ramification_zero`

For every $v\in H$ and $j:\operatorname{Unit}$,

$$
(\operatorname{exampleObject}K v0 Tw0).e0(v,j)=0.
$$

The proof expands $e0$, rewrites $V(v,1)=0$ using `toy_vw_one`, and simplifies.

---

## D113. `Formalism.L2.Indef.Tree.example_y_eq`

$$
(\operatorname{exampleObject}K v0 Tw0).y=\frac1{2048}.
$$

The proof expands $y$ with $f=8,k=1$ and computes.

---

## D114. `Formalism.L2.Indef.Tree.example_depth_zero_eq_one`

For every $j:\operatorname{Unit}$,

$$
(\operatorname{exampleObject}K v0 Tw0).d0(j)=1.
$$

The proof unfolds $d0$, rewrites the eigenspace to top by `example_eigenspace_eq_top`, computes $\operatorname{finrank}_K K^1=1$, and casts to $\mathbb R$.

---

## D115. `Formalism.L2.Indef.Tree.example_aE_at_three_eq_zero`

$$
(\operatorname{exampleObject}K v0 Tw0).aE((),3)=0.
$$

The proof expands `aE` with the example values $A1=0$, $Akw=0$, $T=0$, $th=0$, $ad=0$, and simplifies the conditional.

---

## D116. `Formalism.L2.Indef.Tree.example_error_at_three_eq_two`

$$
(\operatorname{exampleObject}K v0 Tw0).errP((),3)=2.
$$

The proof unfolds `errP`, verifies that $3$ is not $g1=5$, not $g2=7$, not in $sm=\{2\}$, and not $q1=11$ or $dd=13$, so the `errGood` branch applies. It checks $3\le O.Y=3$, uses `example_aE_at_three_eq_zero`, and computes $2$.

---

## D117. `Formalism.L2.Indef.Tree.example_errOn_eq_two`

For every $w\in H$ with $P(w)=3$ and every $j:\operatorname{Unit}$,

$$
(\operatorname{exampleObject}K v0 Tw0).errOn(w,j)=2.
$$

The proof cases on $j$, unfolds `errOn` and `errl`, rewrites $P(w)=3$, uses $r=0$, applies `example_error_at_three_eq_two`, and simplifies.

---

## D118. `Formalism.L2.Indef.Tree.example_mackey_condition`

$$
\operatorname{LeafMackey}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof checks the three clauses of `IsMackey` for $U=\top$ and $\psi=1$: the identity value, multiplicativity on the subgroup, and the outside-normalizer condition is vacuous because every element lies in $\top$.

---

## D119. `Formalism.L2.Indef.Tree.example_sup_condition`

$$
\operatorname{LeafSup}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof uses `stdLat_isLatIn` for each $j$ and observes that every action map is the identity, so the image of `stdLat` is itself.

---

## D120. `Formalism.L2.Indef.Tree.example_projection_condition`

$$
\operatorname{LeafProj}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof uses that the identity map is idempotent and has range top.

---

## D121. `Formalism.L2.Indef.Tree.example_T_identity`

For every $w\in H$, $t:\operatorname{Bool}$, and $j:\operatorname{Unit}$,

$$
(\operatorname{exampleObject}K v0 Tw0).TjId(j,w,t).
$$

The proof unfolds `TjId` and `ImageLattice`, observes all maps are identities and all lattices are `stdLat`, and uses `matLat_one'` and `map_id'`.

---

## D122. `Formalism.L2.Indef.Tree.example_coordinate_compatibility`

$$
\operatorname{TieCoord}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof shows injectivity of the identity map, that its range is top, and that the image of $S.M_j$ is the cut with top using `example_Zg_eq_top`, `cut_top'`, and `map_id'`. For the second clause it applies `example_T_identity` for $w$ and $Cj(w)$.

---

## D123. `Formalism.L2.Indef.Tree.example_row_rank_condition`

$$
\operatorname{RankRows}(\operatorname{exampleIndefiniteData}K v0 Tw0 0).
$$

The proof has $D=1>0$ and every $dW_j=1$.

---

## D124. `Formalism.L2.Indef.Tree.example_span_condition`

$$
\operatorname{LeafSpan}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof checks the `AtPair` condition; for each of $w$ and $Cj(w)$, both `Th` and `ThK` are `stdLat K 1`, hence lattices by `stdLat_isLatIn`.

---

## D125. `Formalism.L2.Indef.Tree.example_stable_lattice_condition`

$$
\operatorname{LeafLemmaS}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof shows for each place and $j$: $Th\le Ms$ by equality, stability under $P$ since the action is identity and `map_id'`, $\sigma=1\ne0$, and $Th\le sc(1,ThK)$ by `sc_one'`. It then applies the same to $w$ and $Cj(w)$.

---

## D126. `Formalism.L2.Indef.Tree.example_theorem_zero_condition`

$$
\operatorname{LatticeIndexBoundAtPairs}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof verifies each $v,j$: `Th1` is a lattice by `stdLat_isLatIn`, $Th1\le Th$ by equality, $a=1\ne0$, $V(v,1)=0$ by `toy_vw_one`, and the index inequality holds because both cut lattices are the same and the right side is zero. It also checks $de2=1$, $r1=r2=0$, and the two sum inequalities are trivial zero sums.

---

## D127. `Formalism.L2.Indef.Tree.example_lattice_condition`

$$
\operatorname{LeafData}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof shows `Th0` is finitely generated as a span of a finite basis, is below the eigenspace top, and the scaled cut with `ThK` equals `stdLat` using `example_eigenspace_eq_top`, `cut_top'`, `toy_card`, and `sc_one'`. It then applies to $w$ and $Cj(w)$.

---

## D128. `Formalism.L2.Indef.Tree.example_rank_condition`

$$
\operatorname{LeafRankJ}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof uses `example_Zg_eq_top`, rewrites the images of `Th0` and `eJ` under the identity to `stdLat`, uses `stdLat_isLatIn`, and gets $Th0\le ThJ$ by equality. It applies to both $w$ and $Cj(w)$.

---

## D129. `Formalism.L2.Indef.Tree.example_identity_condition`

$$
\operatorname{LeafIdentity}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof checks the two identities for both $w$ and $Cj(w)$: all maps are identities, so the composition equality is reflexive, and $x-\operatorname{id}(x)=0$ lies in the kernel.

---

## D130. `Formalism.L2.Indef.Tree.example_second_twist_condition`

$$
\operatorname{LeafTW2}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof notes `Im` is `stdLat` by identity maps, `Zg` is top by `example_Zg_eq_top`, both `X3` and `Im` are lattices, and the localization inequality is equality.

---

## D131. `Formalism.L2.Indef.Tree.example_first_twist_condition`

$$
\operatorname{LeafTW1}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof checks $0\le\varepsilon0=0$ and that the index inequality is an equality of the same lattice plus zero. For the sum over $j:\operatorname{Unit}$, it reduces to $0\le 2/(P(w))^2$, which is nonnegative.

---

## D132. `Formalism.L2.Indef.Tree.example_share_condition`

$$
\operatorname{LeafShareI}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof chooses $ep=0$, uses `example_y_eq`, `example_depth_zero_eq_one`, $U=\top$, and `toy_card` to verify the inequality.

---

## D133. `Formalism.L2.Indef.Tree.example_index_condition`

$$
\operatorname{LeafIndexU}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof unfolds `LeafIndexU`, rewrites $y=1/2048$, $U=\top$, and `Nat.card Unit = 1`, and computes.

---

## D134. `Formalism.L2.Indef.Tree.example_bad_share_condition`

$$
\operatorname{LeafBadShare}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof chooses $del=0$, uses $d0=1$, and verifies $1\le S.D=1$.

---

## D135. `Formalism.L2.Indef.Tree.example_unipotent_condition`

$$
\operatorname{LeafUnip}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof uses $rr=1$, $U=\top$, `toy_card`, and `toy_vw_one`, then splits on whether $P(w)$ equals $g1$ or $g2$; in both branches the numerical identity holds.

---

## D136. `Formalism.L2.Indef.Tree.example_depth_condition_good`

Assume $h3:\forall w\in Tw0,\ P(w)=3$. For every $F,E:\mathbb R$ with $-1\le F$,

$$
\operatorname{LeafDepthGood}(\operatorname{exampleConstants}K v0 F E)
(\operatorname{exampleObject}K v0 Tw0).
$$

The proof checks the two prime-sum conditions since $th=ad=0$. For the depth condition, it uses $O.Y=3$, $h3$ to rewrite $P(w)=3$, $F0(w,())=F$, $e0=0$, and $aE((),3)=0$. The first branch gives $0\le F+1$, using $-1\le F$. The second branch $O.Y<P(w)$ is impossible because both sides are $3$.

---

## D137. `Formalism.L2.Indef.Tree.example_depth_condition_ramified`

Assume $h3$. For every $F,E:\mathbb R$,

$$
\operatorname{LeafDepthRam}(\operatorname{exampleConstants}K v0 F E)
(\operatorname{exampleObject}K v0 Tw0).
$$

The proof is vacuous: if $P(w)=O.q1=11$ or $O.dd=13$, then $h3$ gives $P(w)=3$, impossible.

---

## D138. `Formalism.L2.Indef.Tree.example_depth_condition_dyadic`

Assume $h3$. For every $F,E:\mathbb R$,

$$
\operatorname{LeafDepth2}(\operatorname{exampleConstants}K v0 F E)
(\operatorname{exampleObject}K v0 Tw0).
$$

The proof is vacuous: if $P(w)\in sm=\{2\}$, then $h3$ gives $P(w)=3$, impossible.

---

## D139. `Formalism.L2.Indef.Tree.example_depth_condition_level`

Assume $h3$. For every $F,E:\mathbb R$,

$$
\operatorname{LeafDepthLevel}(\operatorname{exampleConstants}K v0 F E)
(\operatorname{exampleObject}K v0 Tw0).
$$

The proof is vacuous: if $P(w)=O.g1=5$ or $O.g2=7$, then $h3$ gives $P(w)=3$, impossible.

---

## D140. `Formalism.L2.Indef.Tree.example_numerical_condition`

$$
\operatorname{LeafPage}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof unfolds `LeafPage` and checks all numerical inequalities and primality, distinctness, and not-in-`sm` facts by computation.

---

## D141. `Formalism.L2.Indef.Tree.example_size_condition₂`

$$
\operatorname{LeafSizes}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof uses $O.Y=3$, $O.L=300$, $O.b\ge301$, and logarithmic estimates such as $\log 3\le 2$, $\log 3\le 2\cdot300$, and $3\le O.b$. It verifies each clause of `LeafSizes`.

---

## D142. `Formalism.L2.Indef.Tree.example_size_condition`

$$
\operatorname{LeafX}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof shows $\log 300\le300$ using $\log t\le t-1$ for $t>0$, and checks $T2=0\le f=8$.

---

## D143. `Formalism.L2.Indef.Tree.example_bad_primes_condition`

$$
\operatorname{LeafBad}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof checks $0\le Cb1=2\log143$, $0\le Cb2=1$, and the three inequalities for each $j$. It rewrites $11\cdot13=143$ and $5\cdot7=35$, uses nonnegativity of $\log143$ and logarithmic bounds for $2$ and $35$, and finishes by arithmetic with $b\ge301$.

---

## D144. `Formalism.L2.Indef.Tree.example_j_sum_condition`

$$
\operatorname{LeafJSum}(\operatorname{exampleObject}K v0 Tw0).
$$

The proof uses $Jp=0$, so the prime sum is zero, and $O.EJ=2O.b$ because $T2=0$. It then uses $b\ge301$ to show the right side is nonnegative.

---

## D145. `Formalism.L2.Indef.Tree.example_j_exponent_condition`

For every $F,E:\mathbb R$,

$$
\operatorname{LeafJExp}(\operatorname{exampleConstants}K v0 F E)
(\operatorname{exampleObject}K v0 Tw0).
$$

The proof is immediate because $J0=0$ and $Jp=0$.

---

## D146. `Formalism.L2.Indef.Tree.example_error_constant_matches`

For every $F:\mathbb R$,

$$
\operatorname{ErrorConstantMatchesDefinition}
(\operatorname{exampleConstants}K v0 F\,(exampleC.CE\cdot O.E1u))
(\operatorname{exampleObject}K v0 Tw0)
exampleC.CE.
$$

The proof is reflexive: for each $j$, both sides equal $exampleC.CE\cdot O.E1u$.

---

## D147. `Formalism.L2.Indef.Tree.example_ON`

Assume $h3:\forall w\in Tw0,\ P(w)=3$. Then

$$
(\{\operatorname{exampleIndefiniteData}K v0 Tw0 0\text{ with }err0:=O.errOn\}
:\operatorname{IndefData}(\operatorname{exampleDf}K v0)).ON
(\operatorname{exampleConstants}K v0 1\,(exampleC.CE\cdot O.E1u)),
$$

where $O=\operatorname{exampleObject}K v0 Tw0$. The proof applies `on_built` using `example_row_rank_condition`, `example_mackey_condition`, `example_sup_condition`, `example_projection_condition`, `example_coordinate_compatibility`, `example_span_condition`, `example_stable_lattice_condition`, `example_theorem_zero_condition`, `example_lattice_condition`, `example_rank_condition`, `example_identity_condition`, `example_second_twist_condition`, `example_first_twist_condition`, `example_share_condition`, `example_index_condition`, `example_bad_share_condition`, `example_unipotent_condition`, and the four depth conditions `example_depth_condition_good`, `example_depth_condition_ramified`, `example_depth_condition_dyadic`, `example_depth_condition_level` under $h3$. It also uses `example_numerical_condition`, `example_size_condition₂`, `example_size_condition`, `example_bad_primes_condition`, `example_j_sum_condition`, `example_j_exponent_condition`, and `example_error_constant_matches`.

---

## D148. `Formalism.L2.Indef.Tree.example_nondegenerate_at_three`

For every $w\in H$ with $P(w)=3$,

$$
(\operatorname{exampleObject}K v0 Tw0).errOn(w,())=2,
$$

$$
(\operatorname{exampleConstants}K v0 1 0).F0(w,())=1,
$$

$$
P(w)\le(\operatorname{exampleObject}K v0 Tw0).Y,
$$

and

$$
(\operatorname{exampleObject}K v0 Tw0).Bad=\{5,7,11,13,2\}.
$$

The proof uses `example_errOn_eq_two`, the definition of $F0$ with the condition $P(w)=3$, the equality $O.Y=3$, and the definition of `Bad`.

---

## D149. `Formalism.L2.Indef.Tree.example_fails_at_three`

For $w0\in H$ with $P(w0)=3$, and $E:\mathbb R$ with

$$
E<2\,(Lw(w0)\,(R(w0):\mathbb R)),
$$

the data

$$
\{\operatorname{exampleIndefiniteData}K v0 \{w0\} 0\text{ with }err0:=O.errOn\}
$$

does not satisfy $ON$ with constants $\operatorname{exampleConstants}K v0 1 E$. The proof assumes $ON$, uses the third conjunct at $j=()$, rewrites the singleton sum, inserts `example_errOn_eq_two` to get $2Lw(w0)R(w0)\le E$, contradicting the assumed strict inequality.

---

## D150. `Formalism.L2.Indef.Tree.example_negative_content_fails`

For $w0\in H$ with $P(w0)=3$ and every $E:\mathbb R$,

$$
\neg\operatorname{LeafDepthGood}
(\operatorname{exampleConstants}K v0 (-10) E)
(\operatorname{exampleObject}K v0 \{w0\})
$$

and

$$
\neg\bigl(
\{\operatorname{exampleIndefiniteData}K v0 \{w0\} 0\text{ with }err0:=O.errOn\}
.ON
(\operatorname{exampleConstants}K v0 (-10) E)\bigr).
$$

For the first part, the depth condition at $w0$ gives $0\le -10+1$, contradiction. For the second part, the first global inequality of $ON$ at $w0$ reduces using zero index terms, $errOn=2$, $F0=-10$, and $R(w0)>0$ to a contradiction.

---

## D151. `Formalism.L2.Indef.Tree.depth_free_fails`

For $w0\in H$ with $P(w0)=3$ and every $E:\mathbb R$,

$$
\neg\operatorname{LeafDepthGood}
(\operatorname{exampleConstants}K v0 (-10) E)
(\operatorname{exampleObject}K v0 \{w0\}).
$$

This is the first conjunct of `example_negative_content_fails`, proved by the same depth-condition contradiction.

---

## D152. `Formalism.L2.Indef.Tree.lw_pos`

For every $w\in H$,

$$
0<Lw(w).
$$

The proof unfolds `lw`, shows the absolute norm is neither $1$ nor $0$, hence is $>1$, takes the positive logarithm, and divides by the positive field degree.

---

## D153. `Formalism.L2.Indef.Tree.theorem_zero_condition_not_automatic`

For $w0\in H$, let $O'$ be the object obtained from $\operatorname{exampleObject}K v0 \{w0\}$ by replacing $r1$ with the constant function

$$
r1(v,j)=\frac{8\exp(300)+1}{Lw(w0)}.
$$

Then

$$
\neg\operatorname{LatticeIndexBoundAtPairs}(O').
$$

The proof assumes the predicate, extracts the $r1$-sum inequality for $j=()$ and $S'=\{w0\}$, evaluates the singleton sum, multiplies by $Lw(w0)>0$, cancels it, and obtains $8\exp(300)+1\le 8\exp(300)$, contradiction.

---

## D154. `Formalism.L2.Indef.Tree.example_fails_at_three_nonneg_error`

For $w0\in H$ with $P(w0)=3$,

$$
0\le Lw(w0)\,(R(w0):\mathbb R)
$$

and the data

$$
\{\operatorname{exampleIndefiniteData}K v0 \{w0\} 0\text{ with }err0:=O.errOn\}
$$

does not satisfy $ON$ with constants

$$
\operatorname{exampleConstants}K v0 1\,(Lw(w0)(R(w0):\mathbb R)).
$$

The first part is nonnegativity of a product of positive terms. The second part applies `example_fails_at_three` with $E=Lw(w0)R(w0)$, using the strict inequality from positivity.

---

## D155. `Formalism.L2.Indef.Tree.exists_place_prime`

For every prime $p:\mathbb N$, there exists $w\in H$ such that

$$
P(w)=p.
$$

The proof is exactly the private auxiliary lemma `exists_place_lemma K p hp`.

---

## D156. `Formalism.L2.Indef.Tree.example_good_depth_condition`

Assume $h5:\forall w\in Tw0,\ P(w)=5$. For every $F,E:\mathbb R$,

$$
\operatorname{LeafDepthGood}(\operatorname{exampleConstants}K v0 F E)
(\operatorname{exampleObject}K v0 Tw0).
$$

The proof checks the prime-sum clauses as zero. For the depth clause, the excluded set condition is contradicted by $h5$, because $P(w)=5=O.g1$, so the relevant hypothesis never applies.

---

## D157. `Formalism.L2.Indef.Tree.example_ramified_depth_condition`

Assume $h5$. For every $F,E:\mathbb R$,

$$
\operatorname{LeafDepthRam}(\operatorname{exampleConstants}K v0 F E)
(\operatorname{exampleObject}K v0 Tw0).
$$

The proof is vacuous: $h5$ gives $P(w)=5$, but the hypothesis would require $11$ or $13$.

---

## D158. `Formalism.L2.Indef.Tree.example_depth_two_condition`

Assume $h5$. For every $F,E:\mathbb R$,

$$
\operatorname{LeafDepth2}(\operatorname{exampleConstants}K v0 F E)
(\operatorname{exampleObject}K v0 Tw0).
$$

The proof is vacuous: $h5$ gives $5$, while $sm=\{2\}$.

---

## D159. `Formalism.L2.Indef.Tree.example_level_depth_condition`

Assume $h5$. For every $F,E:\mathbb R$,

$$
\operatorname{LeafDepthLevel}(\operatorname{exampleConstants}K v0 F E)
(\operatorname{exampleObject}K v0 Tw0).
$$

The proof shows $O.nn(v,j)=0$ using `toy_vw_one`, shows $F0(w,j)=0$ because $P(w)=5\ne3$, rewrites $e0=0$, and verifies the three numerical identities.

---

## D160. `Formalism.L2.Indef.Tree.example_satisfies_conditions_at_five`

Assume $h5:\forall w\in Tw0,\ P(w)=5$. Then

$$
(\{\operatorname{exampleIndefiniteData}K v0 Tw0 0\text{ with }err0:=O.errOn\}
:\operatorname{IndefData}(\operatorname{exampleDf}K v0)).ON
(\operatorname{exampleConstants}K v0 1\,(exampleC.CE\cdot O.E1u)).
$$

The proof applies `on_built` with the same example hypotheses as `example_ON`, but uses the depth conditions `example_good_depth_condition`, `example_ramified_depth_condition`, `example_depth_two_condition`, and `example_level_depth_condition` under $h5$.

---

## D161. `Formalism.L2.Indef.Tree.example_error_at_five`

For every $w\in H$ with $P(w)=5$ and every $j:\operatorname{Unit}$,

$$
(\operatorname{exampleObject}K v0 Tw0).errOn(w,j)=32.
$$

The proof cases on $j$, computes

$$
O.errP((),5)=4O.T+4O.fO.rr^2=4\cdot8=32
$$

because $5=O.g1$, then unfolds `errOn` and `errl`, rewrites $P(w)=5$, uses $r=0$, and simplifies.
