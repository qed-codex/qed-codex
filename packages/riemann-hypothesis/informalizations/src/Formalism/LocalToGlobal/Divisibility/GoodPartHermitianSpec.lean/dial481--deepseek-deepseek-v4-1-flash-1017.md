---
module: "src/Formalism/LocalToGlobal/Divisibility/GoodPartHermitianSpec.lean"
declarations: ["Formalism.L2.DIV.chiIdem", "Formalism.L2.DIV.orthPr", "Formalism.L2.DIV.CSD.actMat", "Formalism.L2.DIV.CSD.gaMat", "Formalism.L2.DIV.CSD.ActGood", "Formalism.L2.DIV.CSD.ActRat", "Formalism.L2.DIV.CSD.lvlPart", "Formalism.L2.DIV.ActMatSpec", "Formalism.L2.DIV.GaMatHom", "Formalism.L2.DIV.ActLat"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ac076a4a3d5e19b201342bfad979c6373a11f772e3d4ee23147c72993ea89273", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 62, "undecided": 51, "verified": 10, "wrong": 1}
---

# Setting

This module is a `noncomputable` section in the namespace `Formalism.L2.DIV`. It opens `Module`, `NumberField`, and `IsDedekindDomain`, opens the scoped namespaces `Matrix` and `ComplexOrder`, and opens `Formalism.DivisionValues`. All type parameters written as `Type` in the declarations are in Lean’s `Type`, not an arbitrary universe.

For the group-algebra section, the ambient implicit parameters are a type $K$ with `Field K`, and a type $G$ with `Group G` and `Fintype G`. For the image section, the ambient implicit parameters are a type $K$ with `Field K` and `StarRing K`, and a natural number $n$. In the `CSD` namespace, the ambient parameters are implicit $K$ with `Field K`, `NumberField K`, `StarRing K`; explicit $S : \text{CSD}(K)$; implicit $G$ with `Group G` and `Fintype G`; and explicit $r : \text{Representation } K\,G\,S.\text{Forms}$. Additional explicit parameters are listed below. In the final statements section, all quantifiers and hypotheses are part of each declaration.

The notation $E^{\mathsf H}$ denotes conjugate transpose, $A^{-1}$ matrix inverse, $|G|$ the cardinality of a finite group, and $|P|$ the cardinality of a subgroup $P$. The module uses classical choice in `lvlIdem` and `subBasis`.

---

## D1. `Formalism.L2.DIV.IsAbsIrrChar`

Definition. For implicit $K$ with `Field K` and implicit finite group $G$, and explicit $\chi : G \to K$, the proposition `IsAbsIrrChar χ` says: there exist $n : \mathbb N$ and a representation $\rho$ of $G$ over the algebraic closure of $K$ on the standard module $\mathrm{Fin}\,n \to \overline K$, such that $\rho$ is irreducible and for every $t:G$,

$$
\rho.\mathrm{character}(t)=\mathrm{algebraMap}(K,\overline K)(\chi(t)).
$$

## D2. `Formalism.L2.DIV.chiIdem`

Definition. For explicit $\chi : G \to K$,

$$
\mathrm{chiIdem}(\chi)=\sum_{t:G} \mathrm{single}\!\left(t,\ \frac{\chi(1)}{|G|}\cdot \chi(t^{-1})\right)
$$

in the group algebra `MonoidAlgebra K G`. The division and multiplication are in $K$.

## D3. `Formalism.L2.DIV.idemOf`

Definition. For an explicit finite set $X$ of functions $G \to K$,

$$
\mathrm{idemOf}(X)=\sum_{\chi\in X} \mathrm{chiIdem}(\chi).
$$

## D4. `Formalism.L2.DIV.lvlIdem`

Definition. For explicit subgroup $P \le G$ and explicit homomorphism $\psi : P \to K^\times$,

$$
\mathrm{lvlIdem}(P,\psi)
=
\sum_{h:P}\mathrm{single}\!\left(h,\ |P|^{-1}\cdot (\psi(h^{-1})\text{ as an element of }K)\right).
$$

## D5. `Formalism.L2.DIV.goodAt`

Definition. For explicit $X$, $P$, and $\psi$,

$$
\mathrm{goodAt}(X,P,\psi)=\mathrm{idemOf}(X)\cdot \mathrm{lvlIdem}(P,\psi).
$$

## D6. `Formalism.L2.DIV.gaStar`

Definition. Assuming `StarRing K`, for explicit $a:\text{MonoidAlgebra }K\,G$,

$$
\mathrm{gaStar}(a)=\sum_{t:G}\mathrm{single}\!\left(t^{-1},\ \mathrm{star}(a.\mathrm{coeff}(t))\right).
$$

Equivalently, the coefficient at $s$ is $\mathrm{star}(a.\mathrm{coeff}(s^{-1}))$.

## D7. `Formalism.L2.DIV.subDim`

Definition. For implicit $K$ with `Field K`, `StarRing K`, implicit $n$, and explicit $Z\le K^n$,

$$
\mathrm{subDim}(Z)=\dim_K Z.
$$

## D8. `Formalism.L2.DIV.SubHasRatBasis`

Definition. For explicit $Z\le K^n$, `SubHasRatBasis Z` says there exists a $K$-basis $b$ of $Z$ indexed by $\mathrm{Fin}(\mathrm{subDim}(Z))$ such that every coordinate of every basis vector $b_j$, viewed as an element of $K^n$, lies in `cmMax K`.

## D9. `Formalism.L2.DIV.subBasis`

Definition. For explicit $Z\le K^n$, `subBasis Z` is a basis of $Z$ indexed by $\mathrm{Fin}(\mathrm{subDim}(Z))$. If `SubHasRatBasis Z` holds, it is a chosen such basis; otherwise it is the canonical finite basis `finBasis K Z`.

## D10. `Formalism.L2.DIV.subE`

Definition. For explicit $Z\le K^n$, `subE Z` is the $n \times \mathrm{subDim}(Z)$ matrix whose $j$-th column is the $j$-th basis vector of `subBasis Z`, written in the standard coordinates of $K^n$.

## D11. `Formalism.L2.DIV.imDim`

Abbreviation. For explicit $e$ an $n\times n$ matrix over $K$,

$$
\mathrm{imDim}(e)=\mathrm{subDim}\bigl(\operatorname{range}(e.\mathrm{mulVecLin})\bigr).
$$

## D12. `Formalism.L2.DIV.imE`

Definition. For explicit $e$ an $n\times n$ matrix over $K$,

$$
\mathrm{imE}(e)=\mathrm{subE}\bigl(\operatorname{range}(e.\mathrm{mulVecLin})\bigr).
$$

This is an $n \times \mathrm{imDim}(e)$ matrix whose columns form a basis of the image of $e$.

## D13. `Formalism.L2.DIV.orthPr`

Definition. For implicit $d$, explicit $H$ an $n\times n$ matrix, and explicit $E$ an $n\times d$ matrix,

$$
\mathrm{orthPr}(H,E)=(E^{\mathsf H}HE)^{-1}(E^{\mathsf H}H).
$$

No invertibility hypothesis is included in the definition itself.

## D14. `Formalism.L2.DIV.CSD.actMat`

Definition. In the `CSD` namespace, for explicit $t:G$,

$$
\mathrm{actMat}(r,t)
$$

is the matrix of the linear endomorphism $r(t)$ of $S.\text{Forms}$, expressed in the basis $S.\text{basis}$ on both sides.

## D15. `Formalism.L2.DIV.CSD.gaMat`

Definition. For explicit $a:\text{MonoidAlgebra }K\,G$,

$$
\mathrm{gaMat}(r,a)=\sum_{t:G} a.\mathrm{coeff}(t)\bullet \mathrm{actMat}(r,t).
$$

## D16. `Formalism.L2.DIV.CSD.ActGood`

Structure in `Prop`. For the ambient $S$ and $r$, the structure `ActGood r` has the following fields, in order:

1. `unitary`: for every $t:G$ and every $f,g:S.\text{Forms}$,
   

$$
S.\mathrm{csum}(r(t)f,r(t)g)=S.\mathrm{csum}(f,g).
$$

2. `nab_stable`: for every $t:G$ and every $f:S.\text{Forms}$, if $f(c)\in S.\mathrm{Nab}(c)$ for every class $c$, then $(r(t)f)(c)\in S.\mathrm{Nab}(c)$ for every class $c$.
3. `del_stable`: for every $t:G$ and every $f:S.\text{Forms}$, if $f(c)\in S.\mathrm{Del}(c)$ for every class $c$, then $(r(t)f)(c)\in S.\mathrm{Del}(c)$ for every class $c$.

## D17. `Formalism.L2.DIV.CSD.ActRat`

Definition.

$$
\mathrm{ActRat}(r)
=
\forall t:G,\ \forall i,j,\ \mathrm{actMat}(r,t)_{ij}\in \mathrm{cmMax}(K).
$$

## D18. `Formalism.L2.DIV.CSD.cutDim`

Abbreviation. For explicit $a:\text{MonoidAlgebra }K\,G$,

$$
\mathrm{cutDim}(r,a)=\mathrm{imDim}(\mathrm{gaMat}(r,a)).
$$

## D19. `Formalism.L2.DIV.CSD.cutE`

Definition.

$$
\mathrm{cutE}(r,a)=\mathrm{imE}(\mathrm{gaMat}(r,a)).
$$

It is an $S.\dim \times \mathrm{cutDim}(r,a)$ matrix.

## D20. `Formalism.L2.DIV.CSD.cutPr`

Definition.

$$
\mathrm{cutPr}(r,a)=\mathrm{orthPr}(S.H,\mathrm{cutE}(r,a)).
$$

It is a $\mathrm{cutDim}(r,a)\times S.\dim$ matrix.

## D21. `Formalism.L2.DIV.CSD.cutH`

Definition.

$$
\mathrm{cutH}(r,a)=(\mathrm{cutE}(r,a))^{\mathsf H}\,S.H\,\mathrm{cutE}(r,a).
$$

## D22. `Formalism.L2.DIV.CSD.cutNab`

Definition.

$$
\mathrm{cutNab}(r,a)=\mathrm{cutLat}(\mathrm{cutE}(r,a),S.\mathrm{nabLat}).
$$

## D23. `Formalism.L2.DIV.CSD.cutDel`

Definition.

$$
\mathrm{cutDel}(r,a)=\mathrm{cutLat}(\mathrm{cutE}(r,a),S.\mathrm{delLat}).
$$

## D24. `Formalism.L2.DIV.CSD.lvlPart`

Definition. For explicit $P\le G$ and $\psi:P\to K^\times$, `lvlPart r P ψ` is the $K$-submodule of $K^{S.\dim}$ whose carrier is

$$
\left\{x:\mathrm{Fin}(S.\dim)\to K\ \middle|\ 
\forall h:P,\ (\mathrm{actMat}(r,h)).\mathrm{mulVec}(x)=(\psi(h):K)\bullet x
\right\}.
$$

## D25. `Formalism.L2.DIV.CSD.lvlDim`

Abbreviation. For explicit $P,\psi$,

$$
\mathrm{lvlDim}(r,P,\psi)=\mathrm{cutDim}(r,\mathrm{lvlIdem}(P,\psi)).
$$

## D26. `Formalism.L2.DIV.CSD.lvlE`

Definition.

$$
\mathrm{lvlE}(r,P,\psi)=\mathrm{cutE}(r,\mathrm{lvlIdem}(P,\psi)).
$$

## D27. `Formalism.L2.DIV.CSD.lvlPr`

Definition.

$$
\mathrm{lvlPr}(r,P,\psi)=\mathrm{cutPr}(r,\mathrm{lvlIdem}(P,\psi)).
$$

## D28. `Formalism.L2.DIV.CSD.lvlH`

Definition.

$$
\mathrm{lvlH}(r,P,\psi)=|P|^{-1}\bullet \mathrm{cutH}(r,\mathrm{lvlIdem}(P,\psi)).
$$

## D29. `Formalism.L2.DIV.CSD.lvlNab`

Definition.

$$
\mathrm{lvlNab}(r,P,\psi)=\mathrm{cutNab}(r,\mathrm{lvlIdem}(P,\psi)).
$$

## D30. `Formalism.L2.DIV.CSD.lvlDel`

Definition.

$$
\mathrm{lvlDel}(r,P,\psi)=\mathrm{cutDel}(r,\mathrm{lvlIdem}(P,\psi)).
$$

## D31. `Formalism.L2.DIV.CSD.lvlI`

Definition. For explicit $P,\psi$,

$$
\mathrm{lvlI}(r,P,\psi):K^{\mathrm{lvlDim}(r,P,\psi)}\to S.\text{Forms}
$$

is the composite of the matrix-vector map of `lvlE` with the reference map $S.I$:

$$
x\mapsto S.I\bigl((\mathrm{lvlE}(r,P,\psi)).\mathrm{mulVec}(x)\bigr).
$$

## D32. `Formalism.L2.DIV.CSD.lvlOp`

Definition. For explicit $a:\text{MonoidAlgebra }K\,G$,

$$
\mathrm{lvlOp}(r,P,\psi,a)
=
\mathrm{lvlPr}(r,P,\psi)\cdot \mathrm{gaMat}(r,a)\cdot \mathrm{lvlE}(r,P,\psi).
$$

## D33. `Formalism.L2.DIV.CSD.BaseDimension`

Abbreviation. For explicit $X$, $P$, and $\psi$,

$$
\mathrm{BaseDimension}(r,X,P,\psi)
=
\mathrm{cutDim}(r,\mathrm{goodAt}(X,P,\psi)).
$$

## D34. `Formalism.L2.DIV.CSD.V0E`

Definition.

$$
\mathrm{V0E}(r,X,P,\psi)=\mathrm{cutE}(r,\mathrm{goodAt}(X,P,\psi)).
$$

## D35. `Formalism.L2.DIV.CSD.goodPartProjection`

Definition.

$$
\mathrm{goodPartProjection}(r,X,P,\psi)
=
\mathrm{cutPr}(r,\mathrm{goodAt}(X,P,\psi)).
$$

## D36. `Formalism.L2.DIV.CSD.goodPartHermitianForm`

Definition.

$$
\mathrm{goodPartHermitianForm}(r,X,P,\psi)
=
|P|^{-1}\bullet \mathrm{cutH}(r,\mathrm{goodAt}(X,P,\psi)).
$$

## D37. `Formalism.L2.DIV.CSD.Mt`

Definition.

$$
\mathrm{Mt}(r,X,P,\psi)=\mathrm{cutNab}(r,\mathrm{goodAt}(X,P,\psi)).
$$

## D38. `Formalism.L2.DIV.CSD.MtDel`

Definition.

$$
\mathrm{MtDel}(r,X,P,\psi)=\mathrm{cutDel}(r,\mathrm{goodAt}(X,P,\psi)).
$$

## D39. `Formalism.L2.DIV.IsProjElt`

Structure in `Prop`. For implicit $K$ with `Field K`, `NumberField K`, `StarRing K`, implicit finite group $G$, explicit $a:\text{MonoidAlgebra }K\,G$, and explicit $N:\mathbb N$, the structure `IsProjElt a N` has fields, in order:

1. `idem`: $a\cdot a=a$.
2. `selfAdj`: $\mathrm{gaStar}(a)=a$.
3. `rat`: for every $t:G$, $a.\mathrm{coeff}(t)\in \mathrm{cmMax}(K)$.
4. `integral`: for every $t:G$, there exists $b:\mathcal O_K$ such that
   

$$
(b:K)=(N:K)\cdot a.\mathrm{coeff}(t).
$$

## D40. `Formalism.L2.DIV.IdemOfSpec`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every finite group $G$, and every finite set $X$ of functions $G\to K$ such that every $\chi\in X$ satisfies `IsAbsIrrChar χ`, one has

$$
\mathrm{IsProjElt}(\mathrm{idemOf}(X),|G|)
$$

and

$$
\forall b:\text{MonoidAlgebra }K\,G,\quad b\cdot \mathrm{idemOf}(X)=\mathrm{idemOf}(X)\cdot b.
$$

## D41. `Formalism.L2.DIV.IdemOfCentral`

Definition. For every type $K$ with `Field K` and `CharZero K`, every finite group $G$, and every finite set $X$ of functions $G\to K$ such that every $\chi\in X$ satisfies `IsAbsIrrChar χ`, one has

$$
\mathrm{idemOf}(X)\cdot \mathrm{idemOf}(X)=\mathrm{idemOf}(X)
$$

and

$$
\forall b:\text{MonoidAlgebra }K\,G,\quad b\cdot \mathrm{idemOf}(X)=\mathrm{idemOf}(X)\cdot b.
$$

## D42. `Formalism.L2.DIV.IdemOfOrth`

Definition. For every type $K$ with `Field K` and `CharZero K`, every finite group $G$, and finite sets $X,Y$ of functions $G\to K$ such that every element of $X$ and every element of $Y$ satisfies `IsAbsIrrChar`, if $X$ and $Y$ are disjoint, then

$$
\mathrm{idemOf}(X)\cdot \mathrm{idemOf}(Y)=0.
$$

## D43. `Formalism.L2.DIV.LvlIdemSpec`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every finite group $G$, every subgroup $P\le G$, and every $\psi:P\to K^\times$, one has

$$
\mathrm{IsProjElt}(\mathrm{lvlIdem}(P,\psi),|P|)
$$

and

$$
\forall h:P,\quad \mathrm{single}(h,1)\cdot \mathrm{lvlIdem}(P,\psi)
=
(\psi(h):K)\bullet \mathrm{lvlIdem}(P,\psi).
$$

## D44. `Formalism.L2.DIV.LvlIdemBot`

Definition. For every type $K$ with `Field K`, every finite group $G$, and every $\psi:(\bot\le G)\to K^\times$,

$$
\mathrm{lvlIdem}(\bot,\psi)=1.
$$

## D45. `Formalism.L2.DIV.GoodAtSpec`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every finite group $G$, every finite set $X$ of functions $G\to K$ such that every $\chi\in X$ satisfies `IsAbsIrrChar`, every subgroup $P\le G$, and every $\psi:P\to K^\times$,

$$
\mathrm{IsProjElt}(\mathrm{goodAt}(X,P,\psi),|G|\cdot |P|).
$$

## D46. `Formalism.L2.DIV.SubESpec`

Definition. For every type $K$ with `Field K` and `StarRing K`, every $n:\mathbb N$, and every submodule $Z\le K^n$, the map

$$
v\mapsto (\mathrm{subE}(Z)).\mathrm{mulVec}(v)
$$

is injective, and its range is exactly $Z$.

## D47. `Formalism.L2.DIV.ImESpec`

Definition. For every type $K$ with `Field K` and `StarRing K`, every $n:\mathbb N$, and every $n\times n$ matrix $e$ over $K$, the map

$$
v\mapsto (\mathrm{imE}(e)).\mathrm{mulVec}(v)
$$

is injective, and its range equals the range of the linear map induced by $e$.

## D48. `Formalism.L2.DIV.ImERat`

Definition. For every type $K$ with `Field K` and `StarRing K`, every $n:\mathbb N$, and every $n\times n$ matrix $e$ over $K$, if every entry of $e$ lies in `cmMax K`, then every entry of `imE e` lies in `cmMax K`.

## D49. `Formalism.L2.DIV.ActMatSpec`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every $S:\text{CSD}(K)$, every finite group $G$, every representation $r:G\to \mathrm{End}_K(S.\text{Forms})$, every $t:G$, and every $x:\mathrm{Fin}(S.\dim)\to K$,

$$
S.I\bigl((\mathrm{actMat}(r,t)).\mathrm{mulVec}(x)\bigr)
=
r(t)\bigl(S.\text{basis}.\mathrm{equivFun}^{\mathrm{symm}}(x)\bigr),
$$

where the right side is viewed as an element of $S.\mathrm{Cl}\to S.V$.

## D50. `Formalism.L2.DIV.GaMatHom`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every $S:\text{CSD}(K)$, every finite group $G$, and every representation $r$ on $S.\text{Forms}$,

$$
\mathrm{gaMat}(r,1)=1
$$

and for all $a,b:\text{MonoidAlgebra }K\,G$,

$$
\mathrm{gaMat}(r,a\cdot b)=\mathrm{gaMat}(r,a)\cdot \mathrm{gaMat}(r,b).
$$

## D51. `Formalism.L2.DIV.GaMatAdj`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every $S:\text{CSD}(K)$, every finite group $G$, and every representation $r$ on $S.\text{Forms}$, if `ActGood r` holds, then for every $a:\text{MonoidAlgebra }K\,G$,

$$
(\mathrm{gaMat}(r,a))^{\mathsf H}\,S.H
=
S.H\,\mathrm{gaMat}(r,\mathrm{gaStar}(a)).
$$

## D52. `Formalism.L2.DIV.ActLat`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every $S:\text{CSD}(K)$, every finite group $G$, and every representation $r$ on $S.\text{Forms}$, if `ActGood r` holds, then for every $t:G$,

$$
\forall x\in S.\mathrm{nabLat},\quad
(\mathrm{actMat}(r,t)).\mathrm{mulVec}(x)\in S.\mathrm{nabLat},
$$

and

$$
\forall x\in S.\mathrm{delLat},\quad
(\mathrm{actMat}(r,t)).\mathrm{mulVec}(x)\in S.\mathrm{delLat}.
$$

## D53. `Formalism.L2.DIV.CutOrthProj`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every $S:\text{CSD}(K)$ such that $(S.H.\mathrm{map}(v_0.\mathrm{embedding}))$ is positive definite, every finite group $G$, every representation $r$ on $S.\text{Forms}$ with `ActGood r`, and every $a:\text{MonoidAlgebra }K\,G$ satisfying $a\cdot a=a$ and $\mathrm{gaStar}(a)=a$, one has

$$
\mathrm{IsOrthProj}(S.H,\mathrm{cutE}(r,a),\mathrm{cutPr}(r,a))
$$

and

$$
\mathrm{cutE}(r,a)\cdot \mathrm{cutPr}(r,a)=\mathrm{gaMat}(r,a).
$$

## D54. `Formalism.L2.DIV.LvlPartSpec`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every $S:\text{CSD}(K)$, every finite group $G$, every representation $r$ on $S.\text{Forms}$, every subgroup $P\le G$, and every $\psi:P\to K^\times$,

$$
\operatorname{range}\bigl((\mathrm{gaMat}(r,\mathrm{lvlIdem}(P,\psi))).\mathrm{mulVecLin}\bigr)
=
\mathrm{lvlPart}(r,P,\psi).
$$

## D55. `Formalism.L2.DIV.LvlClassSum`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every $S:\text{CSD}(K)$, every finite group $G$, every representation $r$ on $S.\text{Forms}$, every subgroup $P\le G$, and every $\psi:P\to K^\times$, the following conjunction holds:

1. $\mathrm{lvlI}(r,P,\psi)$ is injective.
2. $\mathrm{IsClassSum}\bigl(\mathrm{lvlH}(r,P,\psi),\mathrm{lvlI}(r,P,\psi),S.\mathrm{pair},c\mapsto |P|\cdot S.\mathrm{wt}(c)\bigr)$.
3. $\mathrm{lvlNab}(r,P,\psi)=\mathrm{valLatF}(\mathrm{lvlI}(r,P,\psi),S.\mathrm{Nab})$.
4. $\mathrm{lvlDel}(r,P,\psi)=\mathrm{valLatF}(\mathrm{lvlI}(r,P,\psi),S.\mathrm{Del})$.

## D56. `Formalism.L2.DIV.LvlOpSpec`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every $S:\text{CSD}(K)$ such that $(S.H.\mathrm{map}(v_0.\mathrm{embedding}))$ is positive definite, every finite group $G$, every representation $r$ on $S.\text{Forms}$ with `ActGood r`, every subgroup $P\le G$, every $\psi:P\to K^\times$, and every $a:\text{MonoidAlgebra }K\,G$ commuting with $\mathrm{lvlIdem}(P,\psi)$, one has

$$
\mathrm{lvlE}(r,P,\psi)\cdot \mathrm{lvlOp}(r,P,\psi,a)
=
\mathrm{gaMat}(r,a)\cdot \mathrm{lvlE}(r,P,\psi),
$$

and for every $b:\text{MonoidAlgebra }K\,G$,

$$
\mathrm{lvlOp}(r,P,\psi,b\cdot a)
=
\mathrm{lvlOp}(r,P,\psi,b)\cdot \mathrm{lvlOp}(r,P,\psi,a).
$$

## D57. `Formalism.L2.DIV.LvlOpIntegral`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every $S:\text{CSD}(K)$ such that $(S.H.\mathrm{map}(v_0.\mathrm{embedding}))$ is positive definite, every finite group $G$, every representation $r$ on $S.\text{Forms}$ with `ActGood r`, every finite set $X$ of functions $G\to K$ whose elements satisfy `IsAbsIrrChar`, every subgroup $P\le G$, and every $\psi:P\to K^\times$, one has:

1. For every $x\in \mathrm{lvlNab}(r,P,\psi)$,
   

$$
(|G|:\mathcal O_K)\bullet
   (\mathrm{lvlOp}(r,P,\psi,\mathrm{idemOf}(X))).\mathrm{mulVec}(x)
   \in \mathrm{lvlNab}(r,P,\psi).
$$

2. For every $x\in \mathrm{lvlDel}(r,P,\psi)$,
   

$$
(|G|:\mathcal O_K)\bullet
   (\mathrm{lvlOp}(r,P,\psi,\mathrm{idemOf}(X))).\mathrm{mulVec}(x)
   \in \mathrm{lvlDel}(r,P,\psi).
$$

## D58. `Formalism.L2.DIV.LvlDualLe`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every $S:\text{CSD}(K)$, every $s:\mathbb N$ such that $S.\mathrm{Good}(s)$, if $(S.H.\mathrm{map}(v_0.\mathrm{embedding}))$ is positive definite, then for every finite group $G$, every representation $r$ on $S.\text{Forms}$ with `ActGood r`, every subgroup $P\le G$, and every $\psi:P\to K^\times$,

$$
\forall y\in \mathrm{dual}\bigl(\mathrm{hform}(\mathrm{lvlH}(r,P,\psi)),\mathrm{lvlNab}(r,P,\psi)\bigr),
\quad
(s:\mathcal O_K)\bullet y\in \mathrm{lvlDel}(r,P,\psi).
$$

## D59. `Formalism.L2.DIV.GoodPartSpec`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every $S:\text{CSD}(K)$, every finite group $G$, every representation $r$ on $S.\text{Forms}$, every finite set $X$ of functions $G\to K$ whose elements satisfy `IsAbsIrrChar`, every subgroup $P\le G$, and every $\psi:P\to K^\times$,

$$
\operatorname{range}\bigl((\mathrm{V0E}(r,X,P,\psi)).\mathrm{mulVecLin}\bigr)
=
\operatorname{range}\bigl((\mathrm{gaMat}(r,\mathrm{idemOf}(X))).\mathrm{mulVecLin}\bigr)
\cap
\mathrm{lvlPart}(r,P,\psi).
$$

## D60. `Formalism.L2.DIV.GoodPartHermitianSpec`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every $S:\text{CSD}(K)$ such that every entry of $S.H$ lies in `cmMax K` and such that $(S.H.\mathrm{map}(v.\mathrm{embedding}))$ is positive definite for every infinite place $v$, every finite group $G$, every representation $r$ on $S.\text{Forms}$ with `ActRat r`, every finite set $X$ of functions $G\to K$ whose elements satisfy `IsAbsIrrChar`, every subgroup $P\le G$, and every $\psi:P\to K^\times$, one has:

1. $\forall i,j,\ \mathrm{V0E}(r,X,P,\psi)_{ij}\in \mathrm{cmMax}(K)$.
2. $\forall i,j,\ \mathrm{goodPartHermitianForm}(r,X,P,\psi)_{ij}\in \mathrm{cmMax}(K)$.
3. For every infinite place $v$, the matrix
   

$$
(\mathrm{goodPartHermitianForm}(r,X,P,\psi)).\mathrm{map}(v.\mathrm{embedding})
$$

   is positive definite.

## D61. `Formalism.L2.DIV.BoundsIHyps`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every $S:\text{CSD}(K)$ such that $(S.H.\mathrm{map}(v_0.\mathrm{embedding}))$ is positive definite, every finite group $G$, every representation $r$ on $S.\text{Forms}$ with `ActGood r`, every finite set $X$ of functions $G\to K$ whose elements satisfy `IsAbsIrrChar`, every subgroup $P\le G$, and every $\psi:P\to K^\times$, the following conjunction holds:

1. $\mathrm{IsOrthProj}\bigl(S.H,\mathrm{V0E}(r,X,P,\psi),\mathrm{goodPartProjection}(r,X,P,\psi)\bigr)$.
2. 
   

$$
\mathrm{V0E}(r,X,P,\psi)\cdot \mathrm{goodPartProjection}(r,X,P,\psi)
   =
   \sum_{t:G} (\mathrm{goodAt}(X,P,\psi)).\mathrm{coeff}(t)\bullet \mathrm{actMat}(r,t).
$$

3. For every $t:G$, there exists $a:\mathcal O_K$ such that
   

$$
(a:K)=((|G|\cdot |P|):K)\cdot (\mathrm{goodAt}(X,P,\psi)).\mathrm{coeff}(t).
$$

4. For every $t:G$ and every $x\in \mathrm{valLatF}(S.I,S.\mathrm{Del})$,
   

$$
(\mathrm{actMat}(r,t)).\mathrm{mulVec}(x)\in \mathrm{valLatF}(S.I,S.\mathrm{Del}).
$$

## D62. `Formalism.L2.DIV.BoundsIAt`

Definition. For every type $K$ with `Field K`, `NumberField K`, `StarRing K`, every infinite place $v_0$ with `IsConjAt v0`, every $S:\text{CSD}(K)$, every $s:\mathbb N$ such that $S.\mathrm{Good}(s)$, if $(S.H.\mathrm{map}(v_0.\mathrm{embedding}))$ is positive definite, then for every finite group $G$, every representation $r$ on $S.\text{Forms}$ with `ActGood r`, every finite set $X$ of functions $G\to K$ whose elements satisfy `IsAbsIrrChar`, every subgroup $P\le G$, and every $\psi:P\to K^\times$, the following conjunction holds:

1. $S.\mathrm{nabLat}$ is a $K$-lattice in the sense of `Submodule.IsLattice K`.
2. $\mathrm{Mt}(r,X,P,\psi)$ is a $K$-lattice.
3. For every
   

$$
x\in
   \mathrm{dual}\bigl(\mathrm{hform}(\mathrm{goodPartHermitianForm}(r,X,P,\psi)),\mathrm{Mt}(r,X,P,\psi)\bigr),
$$

   one has
   

$$
((|G|\cdot s):\mathcal O_K)\bullet x\in \mathrm{Mt}(r,X,P,\psi).
$$
