---
module: "src/Formalism/LocalRingCardinality/DataRows.lean"
declarations: ["Formalism.BasicNotions.Rows.OLat", "Formalism.BasicNotions.Rows.Places", "Formalism.BasicNotions.Rows.unitRule", "Formalism.BasicNotions.Rows.FactKaBlocks", "Formalism.BasicNotions.Rows.FactShimRange"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b08d75212bc79b7ce4829e50b7b48f80e6639a871eda706e8406fa07a0e2c39a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 39, "undecided": 1, "verified": 5, "wrong": 33}
---

# Setting

The module is in the namespace `Formalism.BasicNotions.Rows`. Every type occurring in the listed declarations is in `Type` (universe 0), not in an arbitrary universe. The base field is $\mathbb C$. The parameter $R$ is a `Formalism.BasicNotions.Ranks`, whose fields and auxiliary definitions are as in the reference material.

For D1–D2, $O$ is a commutative ring, $\varphi:O\to\mathbb C$ is a ring homomorphism, and $V$ is a complex vector space. For D3–D4, $LL$ is a field. For D6–D24, $R$ is an implicit parameter and $D:\mathrm{Data}\ R$ is explicit. For D25–D39, $R$ is implicit and $D:\mathrm{Data}\ R$ is explicit, except that the `Fact...` propositions quantify over their own $R$ and $D$.

The declarations D8, D9, and D11–D17 are marked noncomputable. The other listed declarations are not marked noncomputable. The `Fact...` declarations are definitions of propositions, not theorems.

After the `Data` structure, the following instance fields are registered as global instances: `Data.instLL`, `Data.instO`, `Data.instTau`, `Data.instEE`, `Data.instEEi`, `Data.instEEf`, `Data.instAmb`, `Data.instAmbi`, `Data.instAmbf`, `Data.instMult`, `Data.instMulti`, `Data.instMultf`, `Data.instMu`, `Data.instMui`, `Data.instMuf`, `Data.instMj`, `Data.instMji`, `Data.instMjf`, `Data.instMt`, `Data.instMti`, `Data.instMtf`, `Data.instMtL`, `Data.instMtLm`, `Data.instEE0`, `Data.instEE0i`, `Data.instEE0f`, `Data.instFT`, and `Data.instFTd`.

### D1. `Formalism.BasicNotions.Rows.OLat`

For an explicit type $O$ with an implicit commutative-ring instance, an explicit ring homomorphism $\varphi:O\to\mathbb C$, and an explicit type $V$ with implicit additive commutative group and complex module instances, `OLat O φ V` is a structure in `Type`. It has two fields, in order:

- `gen`: a finite set of elements of $V$.
- `span_top`: the complex span of `gen`, viewed as a subset of $V$, is the whole module $V$.

The homomorphism $\varphi$ is a parameter but does not occur in the fields.

### D2. `Formalism.BasicNotions.Rows.OLat.carrier`

For implicit $O,\varphi,V$ and their instances, and an explicit $L:\mathrm{OLat}\ O\ \varphi\ V$, `carrier L` is the subset of $V$ consisting of all $x$ for which there is a function $c:V\to O$ such that

$$
x=\sum_{v\in L.\mathrm{gen}} \varphi(c(v))\,v.
$$

The sum is finite because `gen` is finite. The function $c$ is arbitrary on all of $V$; only its values on `gen` matter.

### D3. `Formalism.BasicNotions.Rows.Places`

For an explicit type $LL$ with an implicit field instance, `Places LL` is a structure with the following fields, in order:

- `Pl`: a type.
- `val`: a function from `Pl` to additive valuations $LL\to \mathrm{WithTop}\ \mathbb Z$.
- `conj`: a function $Pl\to Pl$.
- `conj_conj`: for every $w$, `conj (conj w) = w`.
- `resChar`: a function $Pl\to \mathbb N$.
- `resChar_prime`: for every $w$, `resChar w` is prime.
- `ramIdx`: a function $Pl\to \mathbb N$.
- `ramIdx_pos`: for every $w$, $0<\mathrm{ramIdx}\ w$.
- `val_surj`: for every $w$ and every integer $n$, there exists $x:LL$ with $\mathrm{val}\ w\ x=n$ in $\mathrm{WithTop}\ \mathbb Z$.
- `val_resChar`: for every $w$,
  

$$
\mathrm{val}\ w\ ((\mathrm{resChar}\ w:\mathbb N):LL)
  = ((\mathrm{ramIdx}\ w:\mathbb N):\mathbb Z)
$$

  in $\mathrm{WithTop}\ \mathbb Z$.

### D4. `Formalism.BasicNotions.Rows.unitRule`

For an implicit field $LL$, an explicit `Places LL` object $P$, an explicit place $w:P.Pl$, and an explicit rational $x$, `unitRule P w x` is the rational number

$$
(P.\mathrm{ramIdx}\ w:\mathbb Q)\cdot x.
$$

### D5. `Formalism.BasicNotions.Rows.Data`

For an explicit $R:\mathrm{Ranks}$, `Data R` is a structure with the following fields, in order. Bracketed fields are instance fields.

1. `LL`: a type.
2. `instLL`: an instance making `LL` a field.
3. `embLL`: a ring homomorphism $LL\to\mathbb C$.
4. `places`: a `Places LL`.
5. `O`: a type.
6. `instO`: an instance making `O` a commutative ring.
7. `OtoLL`: a ring homomorphism $O\to LL$.
8. `Tau`: a type.
9. `instTau`: a fintype instance on `Tau`.
10. `card_Tau`: $\operatorname{card}(\mathrm{Tau})=R.f$.
11. `Tup`: a type.
12. `mu0`: an element of `Tup`.
13. `muStar`: an element of `Tup`.
14. `muStar'`: an element of `Tup`.
15. `muAt`: a function $places.Pl\to Tup$.
16. `muAt_conj`: for every $w$, $\mathrm{muAt}(places.\mathrm{conj}\ w)=\mathrm{muAt}\ w$.
17. `muTw`: a function $places.Pl\to Tup$.
18. `muTw_conj`: for every $w$, $\mathrm{muTw}(places.\mathrm{conj}\ w)=\mathrm{muTw}\ w$.
19. `muAt_or`: for every $w$, either $\mathrm{muAt}\ w=\mathrm{mu0}$ or $\mathrm{muAt}\ w=\mathrm{muTw}\ w$.
20. `EE`: a type.
21. `instEE`: an instance making `EE` a normed additive commutative group.
22. `instEEi`: an instance making `EE` a complex inner product space.
23. `instEEf`: an instance making `EE` finite-dimensional over $\mathbb C$.
24. `Drows`: a natural number.
25. `onb`: an orthonormal basis of `EE` over $\mathbb C$, indexed by $\operatorname{Fin} Drows$.
26. `Dall`: a natural number.
27. `delp`: a real number.
28. `delp_le_one`: $delp\le 1$.
29. `D_eq`: $(Drows:\mathbb R)=(1-delp)\cdot Dall$.
30. `EE0`: a type.
31. `instEE0`: an instance making `EE0` a normed additive commutative group.
32. `instEE0i`: an instance making `EE0` a complex inner product space.
33. `instEE0f`: an instance making `EE0` finite-dimensional over $\mathbb C$.
34. `D0`: a natural number.
35. `onb0`: an orthonormal basis of `EE0` over $\mathbb C$, indexed by $\operatorname{Fin} D0$.
36. `FT`: a type.
37. `instFT`: a fintype instance on `FT`.
38. `instFTd`: a decidable-equality instance on `FT`.
39. `ft`: a function $\operatorname{Fin} Drows\to FT$.
40. `ft0`: a function $\operatorname{Fin} D0\to FT$.
41. `Dstar`: a real number.
42. `Amb`: a function $Tup\to\mathrm{Type}$.
43. `instAmb`: for every $\mu:Tup$, an instance making `Amb μ` a normed additive commutative group.
44. `instAmbi`: for every $\mu:Tup$, an instance making `Amb μ` a complex inner product space.
45. `instAmbf`: for every $\mu:Tup$, an instance making `Amb μ` finite-dimensional over $\mathbb C$.
46. `Mult`: a function $Tup\to\mathbb N\to\mathrm{Type}$.
47. `instMult`: for every $\mu,j$, an instance making `Mult μ j` a normed additive commutative group.
48. `instMulti`: for every $\mu,j$, an instance making `Mult μ j` a complex inner product space.
49. `instMultf`: for every $\mu,j$, an instance making `Mult μ j` finite-dimensional over $\mathbb C$.
50. `multZero`: for every $\mu$, a complex linear isometric equivalence $\mathrm{Mult}\ \mu\ 0\simeq EE$.
51. `multTop`: for every $\mu$, a complex linear isometric equivalence $\mathrm{Mult}\ \mu\ R.m\simeq \mathrm{Amb}\ \mu$.
52. `io`: for every $\mu,j$, a complex linear map $\mathrm{Mult}\ \mu\ (j+1)\to \mathrm{Mult}\ \mu\ j$.
53. `Mtilde`: for every $\mu$, an `OLat` over $O$ with coefficient homomorphism `embLL` composed with `OtoLL`, and ambient space `Amb μ`.
54. `eOp`: for every $\mu$, a complex linear self-map of `Amb μ`.
55. `eOp_idem`: for every $\mu$, $eOp_\mu\circ eOp_\mu=eOp_\mu$.
56. `eOp_sa`: for every $\mu$, $eOp_\mu$ is self-adjoint/symmetric.
57. `restRowsFiniteGroupCard`: a natural number.
58. `restRowsFiniteGroupCard_pos`: $0<\mathrm{restRowsFiniteGroupCard}$.
59. `Word`: a type.
60. `Mu`: a function $Word\to\mathrm{Type}$.
61. `instMu`: for every word $u$, an instance making `Mu u` a normed additive commutative group.
62. `instMui`: for every word $u$, an instance making `Mu u` a complex inner product space.
63. `instMuf`: for every word $u$, an instance making `Mu u` finite-dimensional over $\mathbb C$.
64. `perCol`: for every word $u$ and $\mu:Tup$, a function $\mathrm{Mu}\ u\to \mathrm{Amb}\ \mu\to\mathbb C$.
65. `Bu`: for every word $u$, a function $\mathrm{Mu}\ u\to EE\to\mathbb C$.
66. `ze`: a function $Word\to Tup\to LL^\times$, where $LL^\times$ is the unit group of `LL`.
67. `rowsRest_wordColumnUnit_baseTuple`: for every word $u$, $ze_u(\mathrm{mu0})=1$ in $LL^\times$.
68. `Mj`: a function $\mathbb N\to\mathrm{Type}$.
69. `instMj`: for every $j$, an instance making `Mj j` a normed additive commutative group.
70. `instMji`: for every $j$, an instance making `Mj j` a complex inner product space.
71. `instMjf`: for every $j$, an instance making `Mj j` finite-dimensional over $\mathbb C$.
72. `MjLat`: for every $j$, an `OLat` over $O$ with coefficient homomorphism `embLL` composed with `OtoLL`, and ambient space `Mj j`.
73. `kaBig`: for every $j$, a function $\mathrm{Tau}\to \operatorname{Fin}((R.\mathrm{sigW}\ j).1)\to\mathbb Z$.
74. `kaSmall`: for every $j$, a function $\mathrm{Tau}\to \operatorname{Fin}((R.\mathrm{sigW}\ j).2)\to\mathbb Z$.
75. `Mt`: a function $Tup\to\mathbb N\to\mathrm{Type}$.
76. `instMt`: for every $\mu,j$, an instance making `Mt μ j` a normed additive commutative group.
77. `instMti`: for every $\mu,j$, an instance making `Mt μ j` a complex inner product space.
78. `instMtf`: for every $\mu,j$, an instance making `Mt μ j` finite-dimensional over $\mathbb C$.
79. `MtLat`: for every $\mu,j$, an `OLat` over $O$ with coefficient homomorphism `embLL` composed with `OtoLL`, and ambient space `Mt μ j`.
80. `MtL`: a function $Tup\to\mathbb N\to\mathrm{Type}$.
81. `instMtL`: for every $\mu,j$, an instance making `MtL μ j` an additive commutative group.
82. `instMtLm`: for every $\mu,j$, an instance making `MtL μ j` a module over `LL`.
83. `jMt`: for every $\mu,j$, a semilinear map $\mathrm{MtL}\ \mu\ j\to \mathrm{Mt}\ \mu\ j$ over `embLL`.
84. `jMt_basis`: for every $\mu,j$ and every `LL`-basis $b$ of `MtL μ j` (with index the chosen basis index), the family $i\mapsto jMt(b_i)$ is linearly independent over $\mathbb C$ and its $\mathbb C$-span is all of `Mt μ j`.
85. `MtLat_sub`: for every $\mu,j$, every element of the finite generating set of `MtLat μ j` lies in the range of `jMt μ j`.
86. `eMt`: for every $\mu,j$, a complex linear self-map of `Mt μ j`.
87. `eMt_idem`: for every $\mu,j$, $eMt_{\mu,j}\circ eMt_{\mu,j}=eMt_{\mu,j}$.
88. `eMt_sa`: for every $\mu,j$, $eMt_{\mu,j}$ is self-adjoint/symmetric.
89. `eMt_LL`: for every $\mu,j$ and every $x:\mathrm{MtL}\ \mu\ j$, there exists $y:\mathrm{MtL}\ \mu\ j$ with $jMt(y)=eMt(jMt(x))$.
90. `thetaP`: for every $\mu,j$, a complex linear map $\mathrm{Mt}\ \mu\ j\to \mathrm{Mj}\ j$.
91. `isot`: for every $j$, a function $FT\to \mathrm{Submodule}_{\mathbb C}(\mathrm{Mj}\ j)$.
92. `lamP`: a function $Tup\to\mathbb N\to FT\to\mathbb R$.
93. `Ij`: a function $Tup\to\mathbb N\to places.Pl\to\mathbb Z$.
94. `jw`: a function $Tup\to\mathbb N\to places.Pl\to\mathbb Z$.
95. `etaJ`: a function $\mathbb N\to places.Pl\to\mathbb Q$.
96. `etaJ_nonneg`: for every $j,w$, $0\le \mathrm{etaJ}\ j\ w$.
97. `shaLen`: a function $\mathbb N\to\mathbb N\to\mathbb Q$.
98. `shaLen_nonneg`: for every $l,e$, $0\le \mathrm{shaLen}\ l\ e$.

### D6. `Formalism.BasicNotions.Rows.Data.phiO`

Parameters: $R$ implicit, $D:\mathrm{Data}\ R$ explicit. `phiO` is the ring homomorphism

$$
D.O\to\mathbb C
$$

obtained by composing $D.OtoLL:O\to LL$ with $D.embLL:LL\to\mathbb C$. It is not marked noncomputable.

### D7. `Formalism.BasicNotions.Rows.Data.downTo`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit, and $j:\mathbb N$ explicit. For each $j$, `downTo μ j` is a complex linear map

$$
D.\mathrm{Mult}\ \mu\ j\to D.\mathrm{Mult}\ \mu\ 0.
$$

It is defined recursively: at $j=0$ it is the identity; at $j+1$ it is `downTo μ j` composed after $D.io\ \mu\ j$. Thus it descends from level $j$ to level $0$ by repeatedly applying the maps `io`. It is not marked noncomputable.

### D8. `Formalism.BasicNotions.Rows.Data.iota`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit. This is noncomputable. `iota μ` is the complex linear map

$$
D.\mathrm{Amb}\ \mu\to D.EE
$$

given by

$$
D.\mathrm{multZero}_\mu
\circ D.\mathrm{downTo}\ \mu\ R.m
\circ (D.\mathrm{multTop}_\mu)^{-1}.
$$

Explicitly, an ambient vector $x$ is sent first by the inverse of `multTop μ` to `Mult μ R.m`, then by `downTo μ R.m` to `Mult μ 0`, and then by `multZero μ` to `EE`.

### D9. `Formalism.BasicNotions.Rows.Data.thetaUp`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit. This is noncomputable. `thetaUp μ` is the adjoint of `iota μ`, hence a complex linear map

$$
D.EE\to D.\mathrm{Amb}\ \mu.
$$

### D10. `Formalism.BasicNotions.Rows.Data.V0`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit. `V0 μ` is the range of $D.eOp\ \mu$, as a complex submodule of `Amb μ`. It is not marked noncomputable.

### D11. `Formalism.BasicNotions.Rows.Data.Usp`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit. This is noncomputable. `Usp μ` is the complex submodule

$$
D.V0\ \mu \cap \ker(D.iota\ \mu)
$$

of `Amb μ`.

### D12. `Formalism.BasicNotions.Rows.Data.Qsp`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit. This is noncomputable. `Qsp μ` is the complex submodule

$$
D.V0\ \mu \cap (D.Usp\ \mu)^\perp
$$

of `Amb μ`, where ${}^\perp$ denotes the orthogonal complement.

### D13. `Formalism.BasicNotions.Rows.Data.LamSet`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit. This is noncomputable. `LamSet μ` is the image, under the orthogonal projection onto $D.Qsp\ \mu$, of the intersection of the carrier set of $D.Mtilde\ \mu$ with the set underlying $D.V0\ \mu$. Thus it is a subset of `Amb μ`.

### D14. `Formalism.BasicNotions.Rows.Data.RRset`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit. This is noncomputable. `RRset μ` is the image of `LamSet μ` under $D.iota\ \mu$, hence a subset of `EE`.

### D15. `Formalism.BasicNotions.Rows.Data.thetaT`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit, $j:\mathbb N$ explicit. This is noncomputable. `thetaT μ j` is the adjoint of $D.thetaP\ \mu\ j$, hence a complex linear map

$$
D.\mathrm{Mj}\ j\to D.\mathrm{Mt}\ \mu\ j.
$$

### D16. `Formalism.BasicNotions.Rows.Data.Zj`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit, $j:\mathbb N$ explicit. This is noncomputable. `Zj μ j` is the range of `thetaT μ j`, as a complex submodule of `Mt μ j`.

### D17. `Formalism.BasicNotions.Rows.Data.TjSet`

Parameters: $R$ implicit, $D$ explicit, $\mu:D.Tup$ explicit, $j:\mathbb N$ explicit. This is noncomputable. `TjSet μ j` is the image under the map

$$
x\mapsto D.eMt\ \mu\ j\big((D.Zj\ \mu\ j).\mathrm{starProjection}(x)\big)
$$

of the carrier set of $D.MtLat\ \mu\ j$. It is a subset of `Mt μ j`.

### D18. `Formalism.BasicNotions.Rows.Data.nRows`

Parameters: $R$ implicit, $D$ explicit, $\pi:D.FT$ explicit. `nRows π` is the cardinality of the subtype of indices $\sigma:\operatorname{Fin} D.Drows$ such that $D.ft\ \sigma=\pi$.

### D19. `Formalism.BasicNotions.Rows.Data.nRows0`

Parameters: $R$ implicit, $D$ explicit, $\pi:D.FT$ explicit. `nRows0 π` is the cardinality of the subtype of indices $\sigma:\operatorname{Fin} D.D0$ such that $D.ft0\ \sigma=\pi$.

### D20. `Formalism.BasicNotions.Rows.Data.EEpart`

Parameters: $R$ implicit, $D$ explicit, $\pi:D.FT$ explicit. `EEpart π` is the complex span in `EE` of the basis vectors $D.onb\ \sigma$ for indices $\sigma:\operatorname{Fin} D.Drows$ with $D.ft\ \sigma=\pi$.

### D21. `Formalism.BasicNotions.Rows.Data.IsotypicPart`

Parameters: $R$ implicit, $D$ explicit, $\pi:D.FT$ explicit. `IsotypicPart π` is the complex span in `EE0` of the basis vectors $D.onb0\ \sigma$ for indices $\sigma:\operatorname{Fin} D.D0$ with $D.ft0\ \sigma=\pi$.

### D22. `Formalism.BasicNotions.Rows.Data.zeC`

Parameters: $R$ implicit, $D$ explicit, $u:D.Word$ explicit, $\mu:D.Tup$ explicit. `zeC u μ` is the complex number obtained by applying $D.embLL$ to the underlying field element of the unit $D.ze\ u\ \mu$.

### D23. `Formalism.BasicNotions.Rows.Data.Aj`

Parameters: $R$ implicit, $D$ explicit, $j:\mathbb N$ explicit, $w:D.places.Pl$ explicit. `Aj j w` is the integer

$$
D.Ij(D.muAt\ w,j,w)
+D.Ij(D.muAt\ w,j,D.places.conj\ w)
+D.jw(D.muAt\ w,j,w).
$$

### D24. `Formalism.BasicNotions.Rows.Data.VV`

Parameters: $R$ implicit, $D$ explicit, $l:\mathbb N$ explicit. `VV l` is the rational number

$$
\sum_{e\in \operatorname{Ico}(1,R.t)} D.shaLen\ l\ e,
$$

where $\operatorname{Ico}(1,R.t)$ is the finite set of natural numbers $e$ with $1\le e<R.t$.

### D25. `Formalism.BasicNotions.Rows.BuDef`

Parameters: $R$ implicit, $D:\mathrm{Data}\ R$ explicit. `BuDef D` is the proposition: for every word $u$, every $\varphi:D.Mu\ u$, and every $F:D.Amb\ D.mu0$, if $F\in D.V0\ D.mu0$, then

$$
D.perCol\ u\ D.mu0\ \varphi\ F
=
D.Bu\ u\ \varphi\ (D.iota\ D.mu0\ F).
$$

### D26. `Formalism.BasicNotions.Rows.LamPDef`

Parameters: $R$ implicit, $D:\mathrm{Data}\ R$ explicit. `LamPDef D` is the proposition: for all $\mu:D.Tup$ and $j:\mathbb N$, if $1\le j$ and $j\le R.m$, then for every $\sigma:D.FT$ and every $x\in D.isot\ j\ \sigma$,

$$
D.thetaP\ \mu\ j\big(D.thetaT\ \mu\ j\ x\big)
=
(D.lamP\ \mu\ j\ \sigma:\mathbb C)\cdot x,
$$

where the real number `lamP` is coerced to $\mathbb C$.

### D27. `Formalism.BasicNotions.Rows.DelpNonneg`

Parameters: $R$ implicit, $D:\mathrm{Data}\ R$ explicit. `DelpNonneg D` is the proposition $0\le D.delp$.

### D28. `Formalism.BasicNotions.Rows.AIntegral`

Parameters: $R$ implicit, $D:\mathrm{Data}\ R$ explicit. `AIntegral D` is the proposition: for every $\mu:D.Tup$ and every $x$, if $x$ lies in the carrier set of $D.Mtilde\ \mu$, then

$$
(D.restRowsFiniteGroupCard:\mathbb C)\cdot D.eOp\ \mu\ x
$$

again lies in the carrier set of $D.Mtilde\ \mu$.

### D29. `Formalism.BasicNotions.Rows.ZeUnit`

Parameters: $R$ implicit, $D:\mathrm{Data}\ R$ explicit. `ZeUnit D` is the proposition: for every word $u$ and place $w$,

$$
D.places.val\ w\,(D.ze\ u\ (D.muAt\ w):LL)=0
$$

and

$$
D.places.val\ (D.places.conj\ w)\,(D.ze\ u\ (D.muAt\ w):LL)=0,
$$

with both equalities in $\mathrm{WithTop}\ \mathbb Z$.

### D30. `Formalism.BasicNotions.Rows.IsotInternal`

Parameters: $R$ implicit, $D:\mathrm{Data}\ R$ explicit. `IsotInternal D` is the proposition: for every $j:\mathbb N$ with $1\le j\le R.m$, the family of complex submodules

$$
(D.isot\ j\ \sigma)_{\sigma:D.FT}
$$

is an internal direct sum in `Mj j`.

### D31. `Formalism.BasicNotions.Rows.IsotRank`

Parameters: $R$ implicit, $D:\mathrm{Data}\ R$ explicit. `IsotRank D` is the proposition: for every $j:\mathbb N$ with $1\le j\le R.m$ and every $\pi:D.FT$,

$$
\operatorname{finrank}_{\mathbb C}(D.isot\ j\ \pi)=D.nRows0\ \pi.
$$

### D32. `Formalism.BasicNotions.Rows.FactKaBlocks`

No parameters. `FactKaBlocks` is the proposition: for every $R:\mathrm{Ranks}$ and every $j:\mathbb N$ with $1\le j\le R.m$,

$$
(R.\mathrm{sigW}\ j).1=(R.k-1)+j
\quad\text{and}\quad
(R.\mathrm{sigW}\ j).2=R.m-j.
$$

### D33. `Formalism.BasicNotions.Rows.FactShimRange`

No parameters. `FactShimRange` is the proposition: for every $R:\mathrm{Ranks}$ and every $j:\mathbb N$ with $1\le j\le R.m-1$,

$$
1\le (R.\mathrm{sigW}\ j).1
\quad\text{and}\quad
(R.\mathrm{sigW}\ j).1<R.r.
$$

### D34. `Formalism.BasicNotions.Rows.FactQZ`

No parameters. `FactQZ` is the proposition: for every $R:\mathrm{Ranks}$, every $D:\mathrm{Data}\ R$, and every $\mu:D.Tup$, if

$$
\operatorname{range}(D.thetaUp\ \mu)\le D.V0\ \mu,
$$

then

$$
D.Qsp\ \mu=\operatorname{range}(D.thetaUp\ \mu).
$$

### D35. `Formalism.BasicNotions.Rows.FactBuDetermined`

No parameters. `FactBuDetermined` is the proposition: for every $R:\mathrm{Ranks}$ and $D:\mathrm{Data}\ R$, if `BuDef D` holds and the map $D.iota\ D.mu0$ sends $D.V0\ D.mu0$ onto `EE`, i.e.

$$
\forall x:D.EE,\ \exists F\in D.V0\ D.mu0,\ D.iota\ D.mu0\ F=x,
$$

then for every function

$$
B':\forall u:D.Word,\ D.Mu\ u\to D.EE\to\mathbb C
$$

satisfying

$$
\forall u,\varphi,F,\quad
F\in D.V0\ D.mu0
\Rightarrow
D.perCol\ u\ D.mu0\ \varphi\ F
=
B'\ u\ \varphi\ (D.iota\ D.mu0\ F),
$$

one has $B'=D.Bu$.

### D36. `Formalism.BasicNotions.Rows.FactLamPNonneg`

No parameters. `FactLamPNonneg` is the proposition: for every $R:\mathrm{Ranks}$ and $D:\mathrm{Data}\ R$, if `LamPDef D` holds, then for every $\mu:D.Tup$ and $j:\mathbb N$ with $1\le j\le R.m$, and every $\sigma:D.FT$, if $D.isot\ j\ \sigma\ne\bot$, then

$$
0\le D.lamP\ \mu\ j\ \sigma.
$$

### D37. `Formalism.BasicNotions.Rows.FactDleDall`

No parameters. `FactDleDall` is the proposition: for every $R:\mathrm{Ranks}$ and $D:\mathrm{Data}\ R$, if `DelpNonneg D` holds, then

$$
D.Drows\le D.Dall.
$$

### D38. `Formalism.BasicNotions.Rows.FactZeMu0`

No parameters. `FactZeMu0` is the proposition: for every $R:\mathrm{Ranks}$, every $D:\mathrm{Data}\ R$, and every word $u:D.Word$,

$$
D.zeC\ u\ D.mu0=1
$$

in $\mathbb C$.

### D39. `Formalism.BasicNotions.Rows.FactAjConj`

No parameters. `FactAjConj` is the proposition: for every $R:\mathrm{Ranks}$, every $D:\mathrm{Data}\ R$, every $j:\mathbb N$, and every $w:D.places.Pl$,

$$
D.Aj\ j\ (D.places.conj\ w)-D.Aj\ j\ w
=
D.jw(D.muAt\ w,j,D.places.conj\ w)-D.jw(D.muAt\ w,j,w).
$$
