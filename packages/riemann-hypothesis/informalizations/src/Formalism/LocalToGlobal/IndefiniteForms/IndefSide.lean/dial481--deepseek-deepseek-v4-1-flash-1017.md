---
module: "src/Formalism/LocalToGlobal/IndefiniteForms/IndefSide.lean"
declarations: ["Formalism.L2.Indef.DefBase", "Formalism.L2.Indef.DefSide", "Formalism.L2.Indef.DefSide.abelian₂", "Formalism.L2.Indef.DefSide.U", "Formalism.L2.Indef.DefSide.Pos", "Formalism.L2.Indef.DefSide.Proviso", "Formalism.L2.Indef.DefSide.Types", "Formalism.L2.Indef.DefCols", "Formalism.L2.Indef.DefAmb", "Formalism.L2.Indef.SPer", "Formalism.L2.Indef.IndefNum", "Formalism.L2.Indef.IndefScale", "Formalism.L2.Indef.IndefData", "Formalism.L2.Indef.IndefData.Iw", "Formalism.L2.Indef.IndefData.Aw", "Formalism.L2.Indef.IndefData.RR", "Formalism.L2.Indef.IndefData.muCC", "Formalism.L2.Indef.IndefData.muMaxRR", "Formalism.L2.Indef.IndefData.Qpart", "Formalism.L2.Indef.IndefData.Zpart", "Formalism.L2.Indef.IndefData.H0", "Formalism.L2.Indef.IndefData.Frames", "Formalism.L2.Indef.IndefData.BaseTypeSubspacesMapOntoBothSides", "Formalism.L2.Indef.IndefData.DimensionsOfPartsAgree", "Formalism.L2.Indef.IndefData.L3", "Formalism.L2.Indef.IndefData.L6", "Formalism.L2.Indef.IndefData.Untwisted", "Formalism.L2.Indef.IndefData.FUN", "Formalism.L2.Indef.LevelLink", "Formalism.L2.Indef.Passage", "Formalism.L2.Indef.DefFace"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "af349029e9e0447dcf589360f91847127b2f7d8c1b411ef952044dc194982096", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 52, "undecided": 15, "verified": 31, "wrong": 6}
---

# Setting

The module is noncomputable and lives in the namespace `Formalism.L2.Indef`. It uses standard notation for matrices, complex conjugation and order, and complex inner-product spaces. No new notation is introduced beyond standard matrix-vector multiplication and submodule operations.

Throughout, except where stated otherwise, $K$ is an ambient type in `Type` equipped with a field structure, a number-field structure, and a star-ring structure. We write:

- $\operatorname{Pl}(K)$ for the type of infinite places of $K$;
- $H_K$ for the height-one spectrum of the ring of integers $\mathcal O_K$;
- $K^n$ for the type $\operatorname{Fin} n \to K$;
- $\operatorname{Mat}_{m,n}(K)$ for matrices over $K$ with rows indexed by $\operatorname{Fin} m$ and columns by $\operatorname{Fin} n$;
- $\operatorname{Mat}_n(K)$ for $\operatorname{Mat}_{n,n}(K)$;
- $e_n$ for the standard basis of $K^n$.

There are no theorem declarations in this module. The only instance-related data are structure fields marked as instances. All structures, definitions, and propositions below are in the order of the declarations.

---

## D1. `Formalism.L2.Indef.DefBase`

For an explicit type $K$ in `Type` with field, number-field, and star-ring structures, `DefBase K` is a structure with fields, in order:

1. `K0`, a subfield of $K$.
2. `v0`, an infinite place of $K$.
3. `Tup`, a type in `Type`.
4. `μ0`, an element of `Tup`.
5. `Ix`, a type in `Type`.
6. `fIx`, a finite-type structure on `Ix`.
7. `J`, a type in `Type`.
8. `fJ`, a finite-type structure on `J`.

The fields `fIx` and `fJ` are marked as instances.

---

## D2. `Formalism.L2.Indef.DefSide`

For fixed ambient $K$ and an explicit base $Bs : \operatorname{DefBase} K$, `DefSide Bs` is a structure with fields, in order:

1. `nV`, a function $Bs.Tup \to \mathbb N$.
2. `HV`, for each $t : Bs.Tup$, a matrix in $\operatorname{Mat}_{nV(t)}(K)$.
3. `Mt`, for each $t : Bs.Tup$, an $\mathcal O_K$-submodule of $K^{nV(t)}$.
4. `dQ`, a function $Bs.Tup \to \mathbb N$.
5. `Pq`, for each $t : Bs.Tup$, a matrix in $\operatorname{Mat}_{dQ(t),nV(t)}(K)$.
6. `XQ`, for each $t : Bs.Tup$, a function $\operatorname{Pl}(K) \to \operatorname{Mat}_{dQ(t)}(\mathbb C)$.
7. `Qp`, for each $t : Bs.Tup$, a function $Bs.Ix \to$ the $K$-submodules of $K^{dQ(t)}$.
8. `dZ`, a function $Bs.J \to Bs.Tup \to \mathbb N$.
9. `HT`, for each $j : Bs.J$ and $t : Bs.Tup$, a matrix in $\operatorname{Mat}_{dZ(j,t)}(K)$.
10. `XT`, for each $j : Bs.J$ and $t : Bs.Tup$, a function $\operatorname{Pl}(K) \to \operatorname{Mat}_{dZ(j,t)}(\mathbb C)$.
11. `Tl`, for each $j : Bs.J$ and $t : Bs.Tup$, an $\mathcal O_K$-submodule of $K^{dZ(j,t)}$.
12. `Zp`, for each $j : Bs.J$ and $t : Bs.Tup$, a function $Bs.Ix \to$ the $K$-submodules of $K^{dZ(j,t)}$.

---

## D3. `Formalism.L2.Indef.DefSide.abelian₂`

For fixed $Df : \operatorname{DefSide} Bs$ and explicit $t : Bs.Tup$, the definition `Df.abelian₂ t` is the $\mathcal O_K$-submodule of $K^{dQ(t)}$ obtained by applying `matLat` to the matrix $Df.Pq(t)$ and the lattice $Df.Mt(t)$:

$$
Df.\text{abelian}_2(t)
=
\operatorname{matLat}\bigl(Df.Pq(t),\,Df.Mt(t)\bigr).
$$

---

## D4. `Formalism.L2.Indef.DefSide.U`

For fixed $Df : \operatorname{DefSide} Bs$ and explicit $t : Bs.Tup$, `Df.U t` is the $K$-submodule of $K^{nV(t)}$ equal to the kernel of matrix-vector multiplication by $Df.Pq(t)$:

$$
Df.U(t)
=
\ker\bigl(\operatorname{mulVec}(Df.Pq(t))\bigr).
$$

---

## D5. `Formalism.L2.Indef.DefSide.Gm`

For fixed $Df : \operatorname{DefSide} Bs$, the definition `Df.Gm` takes:

- an explicit family
  

$$
eb : \forall t : Bs.Tup,\quad H_K \to \operatorname{Mat}_{dQ(t),dQ(t)}(K),
$$

- an explicit $t : Bs.Tup$,
- an explicit $w : H_K$,

and returns the element of $K$

$$
Df.Gm(eb,t,w)
=
\operatorname{gramR}\!\left(
  \operatorname{quotGram}\bigl(Df.Pq(t),Df.HV(t)\bigr),
  eb(t,w)
\right).
$$

---

## D6. `Formalism.L2.Indef.DefSide.WF`

For fixed $Df : \operatorname{DefSide} Bs$, `Df.WF` is a structure in `Prop` with fields, in order:

1. `cm`: the subfield $Bs.K0$ is CM, i.e. `IsCMSub Bs.K0`.
2. `conj`: the place $Bs.v0$ is conjugation-compatible, i.e. `IsConjAt Bs.v0`.
3. `HV_rat`: for every $t$, $i$, $j$, the entry $Df.HV(t)_{ij}$ lies in $Bs.K0$.
4. `HV_pos`: for every $t$ and every $v : \operatorname{Pl}(K)$, the embedded matrix $Df.HV(t)$ at $v$ is positive definite.
5. `Mt_lat`: for every $t$, $Df.Mt(t)$ is a $K$-lattice.
6. `Pq_surj`: for every $t$, matrix-vector multiplication by $Df.Pq(t)$ is surjective.
7. `XQ_quot`: for every $t$, $Df.XQ(t)$ is a quotient metric for $Df.Pq(t)$ and $Df.HV(t)$.
8. `Lam_lat`: for every $t$, $Df.abelian₂(t)$ is a $K$-lattice.
9. `Qp_indep`: the family $p \mapsto Df.Qp(Bs.\mu_0,p)$ is supremum-independent.
10. `Qp_top`: the supremum over $p : Bs.Ix$ of $Df.Qp(Bs.\mu_0,p)$ is the whole space.
11. `XT_herm`: for every $j$ and $t$, $Df.XT(j,t)$ is Hermitian at $Bs.v0$ for $Df.HT(j,t)$.
12. `Tl_lat`: for every $j$ and $t$, $Df.Tl(j,t)$ is a $K$-lattice.
13. `Zp_indep`: for every $j$, the family $p \mapsto Df.Zp(j,Bs.\mu_0,p)$ is supremum-independent.

---

## D7. `Formalism.L2.Indef.DefSide.Pos`

For fixed $Df : \operatorname{DefSide} Bs$, `Df.Pos` is the proposition

$$
0 < Df.dQ(Bs.\mu_0).
$$

---

## D8. `Formalism.L2.Indef.DefSide.Proviso`

For fixed $Df : \operatorname{DefSide} Bs$, `Df.Proviso` is the proposition

$$
\forall j : Bs.J,\quad
\operatorname{IsRatHerm}\bigl(
  Bs.K0,\,
  Df.HT(j,Bs.\mu_0),\,
  Df.XT(j,Bs.\mu_0)
\bigr).
$$

---

## D9. `Formalism.L2.Indef.DefSide.Types`

For fixed $Df : \operatorname{DefSide} Bs$, `Df.Types` is the proposition

$$
\forall j : Bs.J,\quad
\bigsqcup_{p : Bs.Ix} Df.Zp(j,Bs.\mu_0,p) = \top.
$$

---

## D10. `Formalism.L2.Indef.DefCols`

For fixed ambient $K$, implicit $Bs : \operatorname{DefBase} K$, and explicit $Df : \operatorname{DefSide} Bs$, `DefCols Df` is a structure with fields, in order:

1. `Mem`, a type in `Type`.
2. `a`, a function $Mem \to \mathbb N$.
3. `Xc`, for each $u : Mem$, a function $\operatorname{Pl}(K) \to \operatorname{Mat}_{a(u)}(\mathbb C)$.
4. `Pt`, for each $u : Mem$ and $t : Bs.Tup$, a $K$-linear map from $K^{a(u)}$ to the $K$-dual of $K^{nV(t)}$.

---

## D11. `Formalism.L2.Indef.DefAmb`

For fixed ambient $K$ and explicit $Bs : \operatorname{DefBase} K$, `DefAmb Bs` is a structure with fields, in order:

1. `FR`, a family $Bs.Tup \to \text{Type}$.
2. `aR`, for each $t$, an additive commutative group structure on $FR(t)$.
3. `mR`, for each $t$, a $K$-module structure on $FR(t)$.
4. `OpR`, a family $Bs.Tup \to \text{Type}$.
5. `opR`, for each $t$, a function from $OpR(t)$ to $K$-linear endomorphisms of $FR(t)$.
6. `ZHR`, for each $t$, a $K$-submodule of $FR(t)$.
7. `FL`, a family $Bs.J \to Bs.Tup \to \text{Type}$.
8. `aL`, for each $j,t$, an additive commutative group structure on $FL(j,t)$.
9. `mL`, for each $j,t$, a $K$-module structure on $FL(j,t)$.
10. `OpL`, a family $Bs.J \to Bs.Tup \to \text{Type}$.
11. `opL`, for each $j,t$, a function from $OpL(j,t)$ to $K$-linear endomorphisms of $FL(j,t)$.
12. `ZHL`, for each $j,t$, a $K$-submodule of $FL(j,t)$.

The fields `aR`, `mR`, `aL`, and `mL` are marked as instances.

---

## D12. `Formalism.L2.Indef.DefSub`

For fixed implicit $Bs : \operatorname{DefBase} K$ and explicit $A : \operatorname{DefAmb} Bs$, `DefSub A` is a structure with fields, in order:

1. `Z`, for each $t : Bs.Tup$, a $K$-submodule of $A.FR(t)$.
2. `Zl`, for each $j : Bs.J$ and $t : Bs.Tup$, a $K$-submodule of $A.FL(j,t)$.

---

## D13. `Formalism.L2.Indef.DefSub.Stable`

For fixed $A : \operatorname{DefAmb} Bs$ and explicit $Zs : \operatorname{DefSub} A$, `Zs.Stable` is the proposition

$$
\begin{aligned}
&(\forall t,\ \forall i : A.OpR(t),\
   \operatorname{map}(A.opR(t,i))(Zs.Z(t)) \le Zs.Z(t))\\
&\wedge
(\forall j,\ \forall t,\ \forall i : A.OpL(j,t),\\
&\qquad \operatorname{map}(A.opL(j,t,i))(Zs.Zl(j,t)) \le Zs.Zl(j,t)).
\end{aligned}
$$

---

## D14. `Formalism.L2.Indef.DefSub.InBlock`

For fixed $A : \operatorname{DefAmb} Bs$ and explicit $Zs : \operatorname{DefSub} A$, `Zs.InBlock` is the proposition

$$
\bigl(\forall t,\ Zs.Z(t) \le A.ZHR(t)\bigr)
\wedge
\bigl(\forall j,t,\ Zs.Zl(j,t) \le A.ZHL(j,t)\bigr).
$$

---

## D15. `Formalism.L2.Indef.SPer`

For fixed implicit $Bs : \operatorname{DefBase} K$, explicit $Df : \operatorname{DefSide} Bs$, and explicit $Dc : \operatorname{DefCols} Df$, `SPer Dc` is a structure with fields, in order:

1. `HH`, a type in `Type`.
2. `nHH`, a normed additive commutative group structure on `HH`.
3. `iHH`, a complex inner-product-space structure on `HH`.
4. `Pu`, for each $u : Dc.Mem$, a $\mathbb C$-linear map from $\mathbb C^{a(u)}$ to `HH`.
5. `Rw`, a complex submodule of `HH`.

The fields `nHH` and `iHH` are marked as instances.

---

## D16. `Formalism.L2.Indef.IndefNum`

For fixed $Bs : \operatorname{DefBase} K$, `IndefNum Bs` is an extensional structure with fields, in order:

1. `F0`, a function $H_K \to Bs.J \to \mathbb R$.
2. `J0`, a function $Bs.Tup \to H_K \to Bs.J \to \mathbb R$.
3. `E1`, a function $Bs.J \to \mathbb R$.
4. `l3`, a function $Bs.J \to \mathbb R$.
5. `l6`, a function $Bs.J \to \mathbb R$.
6. `hh`, a real number.
7. `la`, a real number.
8. `de`, a real number.

The structure is marked as extensional.

---

## D17. `Formalism.L2.Indef.IndefScale`

For fixed $Bs : \operatorname{DefBase} K$, `IndefScale Bs` is a structure with fields, in order:

1. `F0`, a function $H_K \to Bs.J \to \mathbb R$.
2. `J0`, a function $Bs.Tup \to H_K \to Bs.J \to \mathbb R$.
3. `E1u`, a real number.
4. `l3m`, a function $Bs.J \to \mathbb R$.
5. `l3u`, a real number.
6. `l6m`, a function $Bs.J \to \mathbb R$.
7. `l6u`, a real number.
8. `x`, a real number.
9. `b`, a real number.
10. `la`, a real number.
11. `de`, a real number.

---

## D18. `Formalism.L2.Indef.IndefScale.num`

For fixed implicit $Bs$, explicit $Z : \operatorname{IndefScale} Bs$, and real parameters $C$ and $CH$, `Z.num C CH` is the `IndefNum Bs` with fields:

- `F0` equal to $Z.F0$;
- `J0` equal to $Z.J0$;
- `E1` constant in $j$, equal to $C \cdot Z.E1u$;
- `l3(j)` equal to $Z.l3m(j) + C \cdot Z.l3u$;
- `l6(j)` equal to $Z.l6m(j) - C \cdot Z.l6u$;
- `hh` equal to $Z.x^{CH} \cdot Z.b$;
- `la` equal to $Z.la$;
- `de` equal to $Z.de$.

Here the exponent $CH$ is real.

---

## D19. `Formalism.L2.Indef.IsScalarOn`

For natural numbers $d,d'$, data

- $XS : \operatorname{Pl}(K) \to \operatorname{Mat}_d(\mathbb C)$,
- $XT : \operatorname{Pl}(K) \to \operatorname{Mat}_{d'}(\mathbb C)$,
- $v : \operatorname{Pl}(K)$,
- $\varphi \in \operatorname{Mat}_{d',d}(K)$,
- a $K$-submodule $A \le K^d$,
- a real number $s$,

the proposition `IsScalarOn XS XT v φ A s` states:

$$
\forall x\in A,\ \forall y\in K^d,\quad
\operatorname{majAt}\bigl(e_{d'}, XT, v, \varphi x, \varphi y\bigr)
=
(s:\mathbb C)\,
\operatorname{majAt}\bigl(e_d, XS, v, x, y\bigr).
$$

Here $\varphi x$ and $\varphi y$ mean matrix-vector multiplication.

---

## D20. `Formalism.L2.Indef.IndefData`

For fixed implicit $Bs : \operatorname{DefBase} K$ and explicit $Df : \operatorname{DefSide} Bs$, `IndefData Df` is a structure with fields, in order:

1. `μ`, a function $H_K \to Bs.Tup$.
2. `Tw`, a finite set of elements of $H_K$.
3. `D`, a natural number.
4. `XE`, a function $\operatorname{Pl}(K) \to \operatorname{Mat}_D(\mathbb C)$.
5. `Ep`, a function $Bs.Ix \to$ the $K$-submodules of $K^D$.
6. `ι`, for each $t : Bs.Tup$, a matrix in $\operatorname{Mat}_{D,dQ(t)}(K)$.
7. `dW`, a function $Bs.J \to \mathbb N$.
8. `XW`, for each $j : Bs.J$, a function $\operatorname{Pl}(K) \to \operatorname{Mat}_{dW(j)}(\mathbb C)$.
9. `Wp`, for each $j : Bs.J$, a function $Bs.Ix \to$ the $K$-submodules of $K^{dW(j)}$.
10. `M`, for each $j : Bs.J$, an $\mathcal O_K$-submodule of $K^{dW(j)}$.
11. `θ`, for each $j : Bs.J$ and $t : Bs.Tup$, a matrix in $\operatorname{Mat}_{dW(j),dZ(j,t)}(K)$.
12. `κ`, a function $\operatorname{Pl}(K) \to \mathbb R$.
13. `lam`, a function $Bs.J \to Bs.Tup \to Bs.Ix \to \operatorname{Pl}(K) \to \mathbb R$.
14. `err0`, a function $H_K \to Bs.J \to \mathbb R$.

---

## D21. `Formalism.L2.Indef.IndefData.Iw`

For fixed $S : \operatorname{IndefData} Df$ and explicit $j : Bs.J$, $t : Bs.Tup$, $w : H_K$, the integer `S.Iw j t w` is

$$
\operatorname{idx}\!\left(
  w,\,
  S.M(j),\,
  \operatorname{matLat}\bigl(S.\theta(j,t), Df.Tl(j,t)\bigr)
\right).
$$

Its type is $\mathbb Z$.

---

## D22. `Formalism.L2.Indef.IndefData.Aw`

For fixed $S : \operatorname{IndefData} Df$ and explicit $j : Bs.J$, $w : H_K$, the real number `S.Aw j w` is

$$
\begin{aligned}
&(S.Iw(j,S.\mu(w),w) : \mathbb R) \\
&+ (S.Iw(j,S.\mu(w),\operatorname{conjPl}(w)) : \mathbb R) \\
&+ \bigl(\operatorname{jw}(Df.HT(j,S.\mu(w)),\,w,\,Df.Tl(j,S.\mu(w))) : \mathbb R\bigr).
\end{aligned}
$$

---

## D23. `Formalism.L2.Indef.IndefData.RR`

For fixed $S : \operatorname{IndefData} Df$, `S.RR` is the $\mathcal O_K$-submodule of $K^D$ defined by gluing over all $w : H_K$ the lattices

$$
\operatorname{matLat}\bigl(
  S.\iota(S.\mu(w)),\,
  Df.\text{abelian}_2(S.\mu(w))
\bigr).
$$

In symbols,

$$
S.RR
=
\operatorname{glueLat}\!\left(
  w \mapsto
  \operatorname{matLat}\bigl(S.\iota(S.\mu(w)), Df.\text{abelian}_2(S.\mu(w))\bigr)
\right).
$$

---

## D24. `Formalism.L2.Indef.IndefData.muCC`

For fixed $S : \operatorname{IndefData} Df$, `S.muCC` is the real number obtained by applying `muDef` to:

- the dual basis of the standard basis $e_D$ of $K^D$,
- the dual frame `dualFrame(S.XE)`,
- the dual lattice `dualLat(S.RR)`.

Thus

$$
S.muCC
=
\operatorname{muDef}\!\left(
  e_D^{\,\mathrm{dual}},\,
  \operatorname{dualFrame}(S.XE),\,
  \operatorname{dualLat}(S.RR)
\right).
$$

---

## D25. `Formalism.L2.Indef.IndefData.muMaxRR`

For fixed $S : \operatorname{IndefData} Df$, `S.muMaxRR` is

$$
\operatorname{muMaxDef}\!\left(
  e_D,\,
  S.XE,\,
  S.RR
\right).
$$

---

## D26. `Formalism.L2.Indef.IndefData.Qpart`

For fixed $S : \operatorname{IndefData} Df$ and explicit $t : Bs.Tup$, $p : Bs.Ix$, `S.Qpart t p` is the $K$-submodule of $K^{dQ(t)}$ obtained as the preimage of $S.Ep(p)$ under matrix-vector multiplication by $S.\iota(t)$:

$$
S.Qpart(t,p)
=
(S.Ep(p)).\operatorname{comap}\bigl(\operatorname{mulVec}(S.\iota(t))\bigr).
$$

---

## D27. `Formalism.L2.Indef.IndefData.Zpart`

For fixed $S : \operatorname{IndefData} Df$ and explicit $j : Bs.J$, $t : Bs.Tup$, $p : Bs.Ix$, `S.Zpart j t p` is the $K$-submodule of $K^{dZ(j,t)}$ obtained as the preimage of $S.Wp(j,p)$ under matrix-vector multiplication by $S.\theta(j,t)$:

$$
S.Zpart(j,t,p)
=
(S.Wp(j,p)).\operatorname{comap}\bigl(\operatorname{mulVec}(S.\theta(j,t))\bigr).
$$

---

## D28. `Formalism.L2.Indef.IndefData.H0`

For fixed $S : \operatorname{IndefData} Df$, `S.H0` is the proposition

$$
\bigl(\forall w : H_K,\ S.\mu(\operatorname{conjPl}(w)) = S.\mu(w)\bigr)
\wedge
\bigl(\forall w : H_K,\ w\in S.Tw \leftrightarrow S.\mu(w)\ne Bs.\mu_0\bigr).
$$

---

## D29. `Formalism.L2.Indef.IndefData.Frames`

For fixed $S : \operatorname{IndefData} Df$, `S.Frames` is the proposition

$$
\begin{aligned}
&(\forall v : \operatorname{Pl}(K),\ \operatorname{IsUnit}((S.XE(v)).\det))\\
&\wedge
(\forall j : Bs.J,\ \forall v : \operatorname{Pl}(K),\
  \operatorname{IsUnit}((S.XW(j,v)).\det))\\
&\wedge
(\forall j : Bs.J,\ \operatorname{Submodule.IsLattice}\,K\,(S.M(j))).
\end{aligned}
$$

---

## D30. `Formalism.L2.Indef.IndefData.BaseTypeSubspacesMapOntoBothSides`

For fixed $S : \operatorname{IndefData} Df$, the proposition `S.BaseTypeSubspacesMapOntoBothSides` states

$$
\begin{aligned}
&(\forall p : Bs.Ix,\ 
  \operatorname{map}(\operatorname{mulVec}(S.\iota(Bs.\mu_0)))
  (Df.Qp(Bs.\mu_0,p)) = S.Ep(p))\\
&\wedge
(\forall j : Bs.J,\ \forall p : Bs.Ix,\ 
  \operatorname{map}(\operatorname{mulVec}(S.\theta(j,Bs.\mu_0)))
  (Df.Zp(j,Bs.\mu_0,p)) = S.Wp(j,p)).
\end{aligned}
$$

---

## D31. `Formalism.L2.Indef.IndefData.RowLatticeBoundForBasis`

For fixed $S : \operatorname{IndefData} Df$, `S.RowLatticeBoundForBasis` is the conjunction of six statements:

1. For every $t : Bs.Tup$, matrix-vector multiplication by $S.\iota(t)$ is bijective.
2. For every $j : Bs.J$ and $t : Bs.Tup$, matrix-vector multiplication by $S.\theta(j,t)$ is bijective.
3. For every $v : \operatorname{Pl}(K)$, $0 < S.\kappa(v)$.
4. For every $j,t,p,v$, $0 < S.\lambda(j,t,p,v)$.
5. For every $t$ and $v$, if $t = Bs.\mu_0$ or $v = Bs.v0$, then for every $p$,
   

$$
\operatorname{IsScalarOn}\bigl(
     Df.XQ(t),\ S.XE,\ v,\ S.\iota(t),\ S.Qpart(t,p),\ 
     S.\kappa(v)\prod_{j : Bs.J} S.\lambda(j,t,p,v)
   \bigr).
$$

6. For every $j,t,v$, if $t = Bs.\mu_0$ or $v = Bs.v0$, then for every $p$,
   

$$
\operatorname{IsScalarOn}\bigl(
     Df.XT(j,t),\ S.XW(j),\ v,\ S.\theta(j,t),\ S.Zpart(j,t,p),\
     S.\lambda(j,t,p,v)
   \bigr).
$$

---

## D32. `Formalism.L2.Indef.IndefData.DimensionsOfPartsAgree`

For fixed $S : \operatorname{IndefData} Df$, `S.DimensionsOfPartsAgree` is the proposition

$$
\forall j : Bs.J,\ \forall p : Bs.Ix,\quad
\operatorname{finrank}_K(S.Wp(j,p)) = \operatorname{finrank}_K(S.Ep(p)).
$$

---

## D33. `Formalism.L2.Indef.IndefData.L3`

For fixed $S : \operatorname{IndefData} Df$ and explicit $N : \operatorname{IndefNum} Bs$, `S.L3 N` is the proposition

$$
\forall j : Bs.J,\quad
\frac{\operatorname{lcv}(S.XW(j),S.M(j))}{S.D} \le N.l3(j),
$$

with $S.D$ coerced to a real number.

---

## D34. `Formalism.L2.Indef.IndefData.ON`

For fixed $S : \operatorname{IndefData} Df$ and explicit $N : \operatorname{IndefNum} Bs$, `S.ON N` is the conjunction of three statements.

1. For every $w\in S.Tw$,

$$
\begin{aligned}
&\sum_{j : Bs.J}
\left(
(S.Iw(j,S.\mu(w),w):\mathbb R)
+
(S.Iw(j,S.\mu(w),\operatorname{conjPl}(w)):\mathbb R)
\right) \\
&\qquad\le
\left(
\sum_{j : Bs.J}
\bigl(
2\,\operatorname{ramw}(w)\,N.F0(w,j)
+
\operatorname{ramw}(w)\,S.err0(w,j)
\bigr)
+
\operatorname{ramw}(w)\frac{2}{\operatorname{plc}(w)^2}
\right)
\cdot S.D .
\end{aligned}
$$

2. For every $w\in S.Tw$ and every $j : Bs.J$,

$$
0 \le S.err0(w,j).
$$

3. For every $j : Bs.J$,

$$
\sum_{w\in S.Tw}
\operatorname{lw}(w)\,
\left(
\operatorname{ramw}(w)\,S.err0(w,j)
+
\operatorname{ramw}(w)\,N.J0(S.\mu(w),w,j)
\right)
\le N.E1(j).
$$

All integer quantities appearing above are coerced to real numbers as indicated.

---

## D35. `Formalism.L2.Indef.IndefData.L6`

For fixed $S : \operatorname{IndefData} Df$ and explicit $N : \operatorname{IndefNum} Bs$, `S.L6 N` is the proposition

$$
\forall j : Bs.J,\ \forall p : Bs.Ix,\ \forall v : \operatorname{Pl}(K),\quad
N.l6(j) \le \operatorname{Real.log}\bigl(S.\lambda(j,Bs.\mu_0,p,v)\bigr).
$$

---

## D36. `Formalism.L2.Indef.IndefData.Untwisted`

For fixed $S : \operatorname{IndefData} Df$ and explicit $N : \operatorname{IndefNum} Bs$, `S.Untwisted N` is the proposition

$$
\forall w : H_K,\quad
w\notin S.Tw \to
\forall j : Bs.J,\quad
S.Aw(j,w)=0 \wedge N.F0(w,j)=0.
$$

---

## D37. `Formalism.L2.Indef.IndefData.FUN`

For fixed $S : \operatorname{IndefData} Df$ and explicit $N : \operatorname{IndefNum} Bs$, `S.FUN N` is the inequality

$$
S.muMaxRR \le N.hh - \operatorname{meanLog}(S.\kappa).
$$

---

## D38. `Formalism.L2.Indef.LevelLink`

For fixed implicit $Bs : \operatorname{DefBase} K$, implicit sides $Df,Df' : \operatorname{DefSide} Bs$, and explicit data $S : \operatorname{IndefData} Df$, $S' : \operatorname{IndefData} Df'$, `LevelLink S S'` is the proposition

$$
S.\mu = S'.\mu
\wedge
S.\kappa = S'.\kappa
\wedge
S.\lambda = S'.\lambda.
$$

---

## D39. `Formalism.L2.Indef.Passage`

For fixed implicit $Bs$, implicit $Df,Df' : \operatorname{DefSide} Bs$, and explicit $N : \operatorname{IndefNum} Bs$, $S : \operatorname{IndefData} Df$, $S' : \operatorname{IndefData} Df'$, `Passage N S S'` is the proposition

$$
\begin{aligned}
&0\le N.de \to
N.de\le \frac13 \to
\forall HH0 : \mathbb R,\quad
S.muMaxRR \le HH0 \to\\
&\qquad
S'.muMaxRR \le HH0 + 14\,N.la
\ \wedge\\
&\qquad
S'.muCC \le S.muCC + 3\,N.de\,(S.muCC + HH0 + 28\,N.la) + 28\,N.la.
\end{aligned}
$$

---

## D40. `Formalism.L2.Indef.IndefRows`

For fixed implicit $Bs : \operatorname{DefBase} K$ and explicit $Df : \operatorname{DefSide} Bs$, `IndefRows Df` is a structure extending `IndefData Df`. It therefore has all fields of D20, followed by these additional fields, in order:

1. `pos`: the proposition $Df.Pos$.
2. `proviso`: the proposition $Df.Proviso$.
3. `types`: the proposition $Df.Types$.
4. `h0`: the proposition `toIndefData.H0` for the inherited `IndefData` part.
5. `frames`: the proposition `toIndefData.Frames`.
6. `l1a`: the proposition `toIndefData.BaseTypeSubspacesMapOntoBothSides`.
7. `l1c`: the proposition `toIndefData.RowLatticeBoundForBasis`.
8. `l1d`: the proposition `toIndefData.DimensionsOfPartsAgree`.

---

## D41. `Formalism.L2.Indef.IndefSide`

For fixed implicit $Bs$, explicit $Df : \operatorname{DefSide} Bs$, and explicit $N : \operatorname{IndefNum} Bs$, `IndefSide Df N` is a structure extending `IndefRows Df`. It therefore has all fields of D40, followed by these additional fields, in order:

1. `l3`: the proposition `toIndefData.L3 N`.
2. `on`: the proposition `toIndefData.ON N`.

Here `toIndefData` is the inherited `IndefData Df` projection.

---

## D42. `Formalism.L2.Indef.ColData`

For fixed implicit $Bs$, implicit $Df : \operatorname{DefSide} Bs$, explicit $Dc : \operatorname{DefCols} Df$, explicit $Sp : \operatorname{SPer} Dc$, and explicit $S : \operatorname{IndefData} Df$, `ColData Dc Sp S` is a structure with fields, in order:

1. `B`, for each $u : Dc.Mem$, a $K$-linear map from $K^{a(u)}$ to the $K$-dual of $K^D$.
2. `ζ`, a function $Dc.Mem \to Bs.Tup \to K$.
3. `sE`, a conjugate-linear map over $\mathbb C$ from $\mathbb C^D$ to `Sp.HH`.

---

## D43. `Formalism.L2.Indef.ColData.bes`

For fixed $C : \operatorname{ColData} Dc Sp S$, explicit $u : Dc.Mem$, $x \in \mathbb C^{a(u)}$, and $y \in \mathbb C^D$, `C.bes u x y` is the complex inner product

$$
\bigl\langle C.sE(y),\, Sp.Pu(u,x) \bigr\rangle_{\mathbb C}.
$$

---

## D44. `Formalism.L2.Indef.ColData.PairingFactorsThroughPeriods`

For fixed $C : \operatorname{ColData} Dc Sp S$, the proposition `C.PairingFactorsThroughPeriods` is the conjunction of four statements:

1. For every $u : Dc.Mem$, $t : Bs.Tup$, $\varphi \in K^{a(u)}$, and $F \in K^{nV(t)}$,
   

$$
Dc.Pt(u,t)(\varphi)(F)
   =
   C.\zeta(u,t)\cdot
   C.B(u)(\varphi)\!\left(
     \operatorname{mulVec}(S.\iota(t))
     \bigl(\operatorname{mulVec}(Df.Pq(t))(F)\bigr)
   \right).
$$

2. For every $u : Dc.Mem$, $C.\zeta(u,Bs.\mu_0)=1$.

3. For every $u : Dc.Mem$ and $t : Bs.Tup$, $C.\zeta(u,t)\ne 0$.

4. For every $u : Dc.Mem$ and $w : H_K$, $\operatorname{vw}(w,\,C.\zeta(u,S.\mu(w)))=0$.

---

## D45. `Formalism.L2.Indef.ColData.L1e`

For fixed $C : \operatorname{ColData} Dc Sp S$, the proposition `C.L1e` is the conjunction of:

1. For every $y \in \mathbb C^D$,
   

$$
\|C.sE(y)\| = \operatorname{fnorm}(S.XE(Bs.v0), y).
$$

2. For every $y \in \mathbb C^D$, $C.sE(y)\in Sp.Rw$.

3. $\operatorname{finrank}_{\mathbb C}(Sp.Rw) = S.D$.

4. There exists a matrix $V \in \operatorname{Mat}_D(\mathbb C)$ such that:
   - for every $y \in \mathbb C^D$,
     

$$
\operatorname{fnorm}(S.XE(Bs.v0), V y)
     =
     \operatorname{fnorm}(S.XE(Bs.v0), y);
$$

   - for every $u : Dc.Mem$, there exist a nonzero $a\in\mathbb C$ and a matrix
     $U \in \operatorname{Mat}_{a(u)}(\mathbb C)$ such that:
     - for every $x \in \mathbb C^{a(u)}$,
       

$$
\operatorname{fnorm}(Dc.Xc(u,Bs.v0), U x)
       =
       \operatorname{fnorm}(Dc.Xc(u,Bs.v0), x);
$$

     - for every $x \in \mathbb C^{a(u)}$ and $y \in \mathbb C^D$,
       

$$
\operatorname{pairC}\bigl(Bs.v0,\, C.B(u),\, x,\, y\bigr)
       =
       a\cdot C.bes\bigl(u,\, U x,\, V y\bigr).
$$

---

## D46. `Formalism.L2.Indef.IndefCols`

For fixed implicit $Bs$, explicit $Df : \operatorname{DefSide} Bs$, explicit $Dc : \operatorname{DefCols} Df$, explicit $Sp : \operatorname{SPer} Dc$, and explicit $N : \operatorname{IndefNum} Bs$, `IndefCols Df Dc Sp N` is a structure extending `IndefRows Df`. It therefore has all fields of D40, followed by these additional fields, in order:

1. `l6`: the proposition `toIndefData.L6 N`.
2. `col`: a `ColData Dc Sp toIndefData`.
3. `l1b`: the proposition `col.PairingFactorsThroughPeriods`.
4. `l1e`: the proposition `col.L1e`.

Here `toIndefData` is the inherited `IndefData Df`.

---

## D47. `Formalism.L2.Indef.IndefExtra`

For fixed implicit $Bs$, implicit $Df0,Df1 : \operatorname{DefSide} Bs$, implicit $Dc : \operatorname{DefCols} Df1$, implicit $Sp : \operatorname{SPer} Dc$, implicit $N : \operatorname{IndefNum} Bs$, and explicit

- $S0 : \operatorname{IndefSide} Df0 N$,
- $S1 : \operatorname{IndefCols} Df1 Dc Sp N$,

`IndefExtra S0 S1` is a structure in `Prop` with fields, in order:

1. `untw`: `S0.toIndefData.Untwisted N`.
2. `level`: `LevelLink S0.toIndefData S1.toIndefData`.
3. `passage`: `Passage N S0.toIndefData S1.toIndefData`.
4. `fun0`: `S0.toIndefData.FUN N`.

---

## D48. `Formalism.L2.Indef.IndefCore`

For fixed implicit $Bs$, explicit $Df0,Df1 : \operatorname{DefSide} Bs$, explicit $Dc : \operatorname{DefCols} Df1$, explicit $Sp : \operatorname{SPer} Dc$, and explicit $N : \operatorname{IndefNum} Bs$, `IndefCore Df0 Df1 Dc Sp N` is a structure with fields, in order:

1. `base`: an `IndefSide Df0 N`.
2. `cols`: an `IndefCols Df1 Dc Sp N`.
3. `extra`: an `IndefExtra base cols`.

---

## D49. `Formalism.L2.Indef.DefFace`

For fixed implicit $Bs : \operatorname{DefBase} K$, `DefFace Bs` is a structure with fields, in order:

1. `Df0`: a `DefSide Bs`.
2. `Df1`: a `DefSide Bs`.
3. `Dc`: a `DefCols Df1`.
4. `Sp`: an `SPer Dc`.
5. `Z`: an `IndefScale Bs`.

---

## D50. `Formalism.L2.Indef.IndefPkg`

For fixed implicit $Bs : \operatorname{DefBase} K$, explicit $A : \operatorname{DefAmb} Bs$, explicit $fc : \operatorname{DefSub} A \to \operatorname{DefFace} Bs$, and real parameters $C$ and $CH$, `IndefPkg A fc C CH` is a structure with fields, in order:

1. `Zs`: a `DefSub A`.
2. `stable`: the proposition `Zs.Stable`.
3. `inBlock`: the proposition `Zs.InBlock`.
4. `core`: an `IndefCore` built from $(fc(Zs)).Df0$, $(fc(Zs)).Df1$, $(fc(Zs)).Dc$, $(fc(Zs)).Sp$, and the `IndefNum` obtained by applying `IndefScale.num` to $(fc(Zs)).Z$ with parameters $C$ and $CH$.

---

## D51. `Formalism.L2.Indef.IndefFace`

`IndefFace` is a structure with fields, in order:

1. `K`, a type in `Type`.
2. `fK`, a field structure on $K$.
3. `nK`, a number-field structure on $K$.
4. `sK`, a star-ring structure on $K$.
5. `tK`, a totally-complex structure on $K$.
6. `Bs`, a `DefBase K`.
7. `A`, a `DefAmb Bs`.
8. `fc`, a function $\operatorname{DefSub} A \to \operatorname{DefFace} Bs$.

The fields `fK`, `nK`, `sK`, and `tK` are marked as instances.

---

## D52. `Formalism.L2.Indef.IndefLink`

The definition `IndefLink` has explicit parameters:

- $Ix : \mathbb R \to \text{Type}$, a family of types indexed by real numbers.
- $F : \forall x,\ Ix(x) \to \operatorname{IndefFace}$.
- $CH : \mathbb R$.
- $Q : \forall x,\ \forall i : Ix(x),\ \mathbb R \to \operatorname{DefSub}((F(x,i)).A) \to \bigl(H_{(F(x,i)).K} \to ((F(x,i)).Bs.Tup)\bigr) \to \operatorname{Prop}$.

It returns a proposition. The proposition `IndefLink Ix F CH Q` states that there exist real numbers $C$ and $x_0$ such that for every real $x\ge x_0$ and every $i : Ix(x)$, there exists a package

$$
P : \operatorname{IndefPkg}\bigl((F(x,i)).A,\ (F(x,i)).fc,\ C,\ CH\bigr)
$$

such that

$$
Q\bigl(x,\, i,\, C,\, P.Zs,\, P.core.base.\mu\bigr)
$$

holds. Here $P.core.base.\mu$ is the $\mu$-function inherited from the base `IndefSide` inside the core of the package.
