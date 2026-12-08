---
module: "src/Formalism/LocalToGlobal/HermitianColumns/InLocalDiscriminantKernel.lean"
declarations: ["Formalism.L2.Herm.Af", "Formalism.L2.Herm.crd", "Formalism.L2.Herm.crdLat", "Formalism.L2.Herm.hT_crd", "Formalism.L2.Herm.UF", "Formalism.L2.Herm.Uv", "Formalism.L2.Herm.UAf", "Formalism.L2.Herm.UFin", "Formalism.L2.Herm.intAf", "Formalism.L2.Herm.hatL", "Formalism.L2.Herm.locL", "Formalism.L2.Herm.dualL", "Formalism.L2.Herm.InLocalDiscriminantKernel", "Formalism.L2.Herm.InPrinc", "Formalism.L2.Herm.StepLevel0", "Formalism.L2.Herm.ClassTie", "Formalism.L2.Herm.FvTie", "Formalism.L2.Herm.IsStd", "Formalism.L2.Herm.unitaryOneFiniteAdeles", "Formalism.L2.Herm.IntegralUnitGroup", "Formalism.L2.Herm.UstdAf", "Formalism.L2.Herm.Carries", "Formalism.L2.Herm.IsDetOf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "72c4b2474e9e2d4bbf333cc2eca9cb5180130db1628d9a4791dbb76f199bf768", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 2, "verified": 23, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.L2.Herm`. It opens the namespaces `NumberField`, `IsDedekindDomain`, `Matrix`, `Formalism.UG`, and `Formalism.BasicNotions`, and it opens the scoped notation for tensor products.

The ambient variables are types $F$ and $E$, both in Lean’s `Type` (not arbitrary universes), together with the assumptions

$$
[\mathrm{Field}\ F],\ [\mathrm{NumberField}\ F],\ [\mathrm{Field}\ E],\ [\mathrm{NumberField}\ E],\ [\mathrm{StarRing}\ E],\ [\mathrm{Algebra}\ F\ E].
$$

Write $\mathcal O_K$ for `NumberField.RingOfIntegers K`. The notation $E\otimes_F R$ means the tensor product `E ⊗[F] R`, and $\mathrm{GL}_n(R)$ means `GL (Fin n) R`. For a height-one prime $v$ of $\mathcal O_F$, write $F_v$ for `v.adicCompletion F` and $v.asIdeal$ for the associated prime ideal.

Unless a declaration says otherwise, $F$ and $E$ are implicit parameters and all typeclass instances are implicit. The reference declarations cited below, such as `Formalism.UG.hform`, `Formalism.UG.UJ`, `Formalism.UG.UPts`, `Formalism.UG.ratPts`, `Formalism.UG.levelVL`, `Formalism.UG.levelAf`, `Formalism.BasicNotions.HSpace`, and `Formalism.BasicNotions.CMData`, retain their reference meanings.

---

## D1. `Formalism.L2.Herm.Af`

Explicit parameter: $F$, a type in `Type`, with assumptions `[Field F]` and `[NumberField F]`.

The abbreviation `Af F` is the finite adele ring

$$
\operatorname{FiniteAdeleRing}(\mathcal O_F,F).
$$

It is a type. No other assumptions are required.

---

## D2. `Formalism.L2.Herm.crd`

Assumptions: $E$ is a type in `Type` with `[Field E]`, `[NumberField E]`, and `[StarRing E]`.

Explicit parameter: $S:\mathrm{HSpace}\ E$.

The definition `crd S` is the $E$-linear equivalence

$$
S.V \simeq_{\!E} (\operatorname{Fin} S.\mathrm{rank}\to E)
$$

given by the frame basis of $S$, namely `S.frame.equivFun`. It sends a vector to its coordinate function in the chosen frame.

---

## D3. `Formalism.L2.Herm.crdLat`

Assumptions and explicit parameter $S$ are as in D2. There is also an explicit parameter

$$
L:\operatorname{Submodule}_{\mathcal O_E}(S.V).
$$

The definition `crdLat S L` is the $\mathcal O_E$-submodule of $\operatorname{Fin} S.\mathrm{rank}\to E$ obtained by mapping $L$ under the $E$-linear equivalence `crd S`, restricted to $\mathcal O_E$-scalars. In other words, it is the image of $L$ under

$$
(\mathrm{crd}\ S)\restriction_{\mathcal O_E}.
$$

---

## D4. `Formalism.L2.Herm.hT_crd`

With the full ambient assumptions on $F,E$, let

$$
hc:\mathrm{CMData}\ F\ E,\qquad S:\mathrm{HSpace}\ E,\qquad x,y:S.V.
$$

Then

$$
S.hT(x,y)
=
\operatorname{hform}\bigl((hc.\mathrm{sig}:E\to^+ E),\,S.\mathrm{gram},\,\mathrm{crd}\ S(x),\,\mathrm{crd}\ S(y)\bigr).
$$

Here `hc.sig` is the algebra homomorphism $E\to_F E$ from `CMData`, coerced to a ring homomorphism $E\to^+E$, and `S.gram` is the Gram matrix of the chosen frame.

Proof description: the proof expands $x$ and $y$ in the frame using the basis representation `S.frame.sum_repr`. It applies linearity of $S.hT$ in both variables, rewrites the first-variable semilinearity using the fact that `CMData.sig` is the relevant star involution, and identifies the matrix entries with `S.gram`. It then unfolds `hform`, commutes the two finite sums, uses that `crd S` sends the frame to the standard coordinate basis, and finishes by ring arithmetic.

---

## D5. `Formalism.L2.Herm.UF`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\qquad S:\mathrm{HSpace}\ E.
$$

The definition `UF hc S` is the subgroup of

$$
\mathrm{GL}_{S.\mathrm{rank}}(E)
$$

given by

$$
\mathrm{UJ}\bigl((hc.\mathrm{sig}:E\to^+E),\,S.\mathrm{gram}\bigr).
$$

Thus its elements are the matrices $g$ satisfying

$$
\operatorname{cT}_{hc.\mathrm{sig}}(g)\cdot S.\mathrm{gram}\cdot g
=
S.\mathrm{gram}.
$$

---

## D6. `Formalism.L2.Herm.Uv`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\qquad S:\mathrm{HSpace}\ E,\qquad
v:\operatorname{HeightOneSpectrum}(\mathcal O_F).
$$

The definition `Uv hc S v` is the subgroup

$$
\mathrm{UPts}(hc.\mathrm{sig},\,S.\mathrm{gram},\,F_v)
$$

of

$$
\mathrm{GL}_{S.\mathrm{rank}}(E\otimes_F F_v).
$$

It is the local unitary group at $v$.

---

## D7. `Formalism.L2.Herm.UAf`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\qquad S:\mathrm{HSpace}\ E.
$$

The definition `UAf hc S` is the subgroup

$$
\mathrm{UPts}(hc.\mathrm{sig},\,S.\mathrm{gram},\,\mathrm{Af}\ F)
$$

of

$$
\mathrm{GL}_{S.\mathrm{rank}}(E\otimes_F \mathrm{Af}\ F).
$$

It is the global finite-adelic unitary group.

---

## D8. `Formalism.L2.Herm.UFin`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\qquad S:\mathrm{HSpace}\ E.
$$

The definition `UFin hc S` is the subgroup of `UAf hc S` obtained as

$$
\bigl(\mathrm{ratPts}(hc.\mathrm{sig},\,S.\mathrm{gram},\,\mathrm{Af}\ F)\bigr)
\big|_{\mathrm{UAf}\ hc\ S}.
$$

Thus its elements are the elements of the global finite-adelic unitary group whose underlying matrix is a rational point coming from the rational unitary group under the map induced by $\mathrm{inclE}$.

---

## D9. `Formalism.L2.Herm.intAf`

Explicit parameters: $F,E$, both types in `Type`, with assumptions

$$
[\mathrm{Field}\ F],\ [\mathrm{NumberField}\ F],\ [\mathrm{Field}\ E],\ [\mathrm{NumberField}\ E],\ [\mathrm{Algebra}\ F\ E].
$$

No star-ring assumption is used.

The abbreviation `intAf F E` is the subring of $E\otimes_F \mathrm{Af}\ F$

$$
\operatorname{tensInt}\bigl(\mathrm{Af}\ F,\,\mathrm{intOE}\ E,\,\mathrm{intAd}\ F\bigr),
$$

where $\mathrm{intOE}\ E$ is the image of $\mathcal O_E$ in $E$, and $\mathrm{intAd}\ F$ is the subring of integral finite adeles. Equivalently, it is the integral subring generated by $\mathcal O_E\otimes 1$ and $1\otimes$ the integral adeles.

---

## D10. `Formalism.L2.Herm.hatL`

Assumptions are as in D9. There is an implicit parameter $n:\mathbb N$ and an explicit parameter

$$
\Lambda:\operatorname{Submodule}_{\mathcal O_E}(\operatorname{Fin} n\to E).
$$

The definition `hatL Λ` is the submodule over `intAf F E` of

$$
\operatorname{Fin} n\to E\otimes_F \mathrm{Af}\ F
$$

given by

$$
\operatorname{latS}\bigl(F:=\mathrm{Af}\ F,\,S:=\mathrm{intAf}\ F\ E,\,\Lambda\bigr).
$$

It is the integral adelization of $\Lambda$.

---

## D11. `Formalism.L2.Herm.locL`

Assumptions are as in D9. There is an implicit parameter $n:\mathbb N$, and explicit parameters

$$
v:\operatorname{HeightOneSpectrum}(\mathcal O_F),\qquad
\Lambda:\operatorname{Submodule}_{\mathcal O_E}(\operatorname{Fin} n\to E).
$$

The definition `locL v Λ` is the submodule over `intV E v` of

$$
\operatorname{Fin} n\to E\otimes_F F_v
$$

given by

$$
\operatorname{latS}\bigl(F:=F,\,R:=F_v,\,S:=\mathrm{intV}\ E\ v,\,\Lambda\bigr).
$$

It is the local integral lattice at $v$.

---

## D12. `Formalism.L2.Herm.dualL`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\qquad S:\mathrm{HSpace}\ E,\qquad
\Lambda:\operatorname{Submodule}_{\mathcal O_E}(\operatorname{Fin} S.\mathrm{rank}\to E).
$$

The definition `dualL hc S Λ` is the $\mathcal O_E$-submodule of

$$
\operatorname{Fin} S.\mathrm{rank}\to E
$$

given by

$$
\operatorname{span}_{\mathcal O_E}
\bigl(\mathrm{dualSet}(hc.\mathrm{sig},\,S.\mathrm{gram},\,\Lambda)\bigr).
$$

Thus it is the integral dual lattice: the $\mathcal O_E$-span of all vectors $y$ such that for every $x\in\Lambda$, the value

$$
\operatorname{hform}(hc.\mathrm{sig},\,S.\mathrm{gram},\,x,\,y)
$$

lies in the image of $\mathcal O_E$ in $E$.

---

## D13. `Formalism.L2.Herm.InLocalDiscriminantKernel`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\quad
S:\mathrm{HSpace}\ E,\quad
v:\operatorname{HeightOneSpectrum}(\mathcal O_F),\quad
\Lambda:\operatorname{Submodule}_{\mathcal O_E}(\operatorname{Fin} S.\mathrm{rank}\to E),
$$

and

$$
x:\mathrm{GL}_{S.\mathrm{rank}}(E\otimes_F F_v).
$$

The predicate `InLocalDiscriminantKernel hc S v Λ x` holds exactly when:

1. $x\in \operatorname{levelVL}(hc.\mathrm{sig},\,S.\mathrm{gram},\,v,\,\Lambda)$.
2. For every $y\in \operatorname{locL}(v,\operatorname{dualL}(hc,S,\Lambda))$,

$$
x\cdot y-y\in \operatorname{locL}(v,\Lambda),
$$

where $x\cdot y$ is matrix-vector multiplication using $x$ as a matrix.

---

## D14. `Formalism.L2.Herm.InPrinc`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\quad
S:\mathrm{HSpace}\ E,\quad
v:\operatorname{HeightOneSpectrum}(\mathcal O_F),\quad
g:\mathbb N,\quad
\Lambda:\operatorname{Submodule}_{\mathcal O_E}(\operatorname{Fin} S.\mathrm{rank}\to E),
$$

and

$$
x:\mathrm{GL}_{S.\mathrm{rank}}(E\otimes_F F_v).
$$

The predicate `InPrinc hc S v g Λ x` holds exactly when:

1. $x\in \operatorname{levelVL}(hc.\mathrm{sig},\,S.\mathrm{gram},\,v,\,\Lambda)$.
2. For every $y\in \operatorname{locL}(v,\Lambda)$, there exists $z\in \operatorname{locL}(v,\Lambda)$ such that

$$
x\cdot y-y=(g:F_v)\bullet z,
$$

where $g$ is regarded as an element of $E\otimes_F F_v$ and $\bullet$ is scalar multiplication.

---

## D15. `Formalism.L2.Herm.StepLevel`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\quad
S:\mathrm{HSpace}\ E,\quad
gp:\operatorname{Fin}2\to\mathbb N,\quad
T:\mathbb N,\quad
f:\mathbb N.
$$

A term of the structure `StepLevel hc S gp T f` consists of the following fields, in order.

- `Lb`: an $\mathcal O_E$-submodule of $\operatorname{Fin} S.\mathrm{rank}\to E$.
- `Lb_fin`: `Lb` is finite as an $\mathcal O_E$-module.
- `Lb_span`: the $E$-span of `Lb` is the whole space.
- `Lb_int`: $Lb\le \operatorname{dualL}(hc,S,Lb)$.
- `Lb_dual`: for every $y\in \operatorname{dualL}(hc,S,Lb)$, one has $T\bullet y\in Lb$, where $T$ is regarded as an element of $E$.
- `Lb_index`: the relative index of the additive subgroup underlying `Lb` in the additive subgroup underlying $\operatorname{dualL}(hc,S,Lb)$ equals $T^{2f}$.
- `Uloc`: for every $v:\operatorname{HeightOneSpectrum}(\mathcal O_F)$, a subgroup of $\mathrm{GL}_{S.\mathrm{rank}}(E\otimes_F F_v)$.
- `Uloc_lev`: for every $v$, $Uloc(v)\le \operatorname{levelVL}(hc.\mathrm{sig},S.\mathrm{gram},v,Lb)$.
- `Uloc_hyp`: for every $v$, if
  

$$
(gp\,0:\mathcal O_F)\notin v.asIdeal,\quad
  (gp\,1:\mathcal O_F)\notin v.asIdeal,\quad
  (T:\mathcal O_F)\notin v.asIdeal,
$$

  then
  

$$
Uloc(v)=\operatorname{levelVL}(hc.\mathrm{sig},S.\mathrm{gram},v,Lb).
$$

- `Uloc_g`: for every $i:\operatorname{Fin}2$ and every $v$, if $(gp\,i:\mathcal O_F)\in v.asIdeal$, then for every $x$, `InPrinc hc S v (gp i) Lb x` implies $x\in Uloc(v)$.
- `UlocAlt`: for every $v$, if $(T:\mathcal O_F)\in v.asIdeal$, then for every $x$,
  

$$
x\in Uloc(v)
  \iff
  \text{InLocalDiscriminantKernel hc S v Lb x}.
$$

- `U`: a subgroup of $\mathrm{GL}_{S.\mathrm{rank}}(E\otimes_F \mathrm{Af}\ F)$.
- `U_eq`: for every $x$,
  

$$
x\in U
  \iff
  x\in UAf(hc,S)\ \text{and for every }v,\ 
  \operatorname{bc}(\operatorname{prV} v)(x)\in Uloc(v).
$$

---

## D16. `Formalism.L2.Herm.StepLevel0`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\quad
S:\mathrm{HSpace}\ E,\quad
gp:\operatorname{Fin}2\to\mathbb N,\quad
Lb:\operatorname{Submodule}_{\mathcal O_E}(\operatorname{Fin} S.\mathrm{rank}\to E).
$$

A term of the structure `StepLevel0 hc S gp Lb` consists of the following fields, in order.

- `Uloc`: for every $v:\operatorname{HeightOneSpectrum}(\mathcal O_F)$, a subgroup of $\mathrm{GL}_{S.\mathrm{rank}}(E\otimes_F F_v)$.
- `Uloc_lev`: for every $v$, $Uloc(v)\le \operatorname{levelVL}(hc.\mathrm{sig},S.\mathrm{gram},v,Lb)$.
- `Uloc_hyp`: for every $v$, if
  

$$
(gp\,0:\mathcal O_F)\notin v.asIdeal,\quad
  (gp\,1:\mathcal O_F)\notin v.asIdeal,
$$

  then
  

$$
Uloc(v)=\operatorname{levelVL}(hc.\mathrm{sig},S.\mathrm{gram},v,Lb).
$$

- `Uloc_g`: for every $i:\operatorname{Fin}2$ and every $v$, if $(gp\,i:\mathcal O_F)\in v.asIdeal$, then for every $x$, `InPrinc hc S v (gp i) Lb x` implies $x\in Uloc(v)$.
- `U`: a subgroup of $\mathrm{GL}_{S.\mathrm{rank}}(E\otimes_F \mathrm{Af}\ F)$.
- `U_eq`: for every $x$,
  

$$
x\in U
  \iff
  x\in UAf(hc,S)\ \text{and for every }v,\ 
  \operatorname{bc}(\operatorname{prV} v)(x)\in Uloc(v).
$$

---

## D17. `Formalism.L2.Herm.ClassTie`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\quad
S:\mathrm{HSpace}\ E,\quad
Lb:\operatorname{Submodule}_{\mathcal O_E}(\operatorname{Fin} S.\mathrm{rank}\to E),\quad
U:\text{a subgroup of }\mathrm{GL}_{S.\mathrm{rank}}(E\otimes_F \mathrm{Af}\ F).
$$

There is an implicit parameter `cls : Type` (a type in `Type`). There are also explicit parameters

$$
stab: cls\to Type,\qquad [\forall c,\ \mathrm{Group}(stab\,c)],\qquad
lat: cls\to \operatorname{Submodule}_{\mathcal O_E}(S.V).
$$

The group instances on the `stab c` are implicit.

A term of the structure `ClassTie hc S Lb U stab lat` consists of the following fields, in order.

- `y`: a function $cls\to UAf(hc,S)$.
- `y_bij`: the map
  

$$
c\mapsto [y(c)]\in
  \mathrm{ClassSet}\bigl(UFin(hc,S),\,U|_{\mathrm{UAf}(hc,S)}\bigr)
$$

  is bijective.
- `y_lat`: for every $c:cls$ and every $x:\operatorname{Fin} S.\mathrm{rank}\to E\otimes_F \mathrm{Af}\ F$,
  

$$
x\in \operatorname{hatL}(\operatorname{crdLat} S (lat\,c))
  \iff
  (y(c)^{-1}\text{ as a matrix})\cdot x\in \operatorname{hatL}(Lb).
$$

- `stabI`: for every $c$, a group homomorphism $stab\,c\to UF(hc,S)$.
- `stabI_inj`: for every $c$, the map `stabI c` is injective.
- `stabI_range`: for every $c$ and every $\gamma\in UF(hc,S)$,
  

$$
\gamma\in \operatorname{range}(stabI\,c)
  \iff
  \operatorname{bc}(\mathrm{inclE})(\gamma)
  \in
  U.\mathrm{map}(\operatorname{conj}(y(c))),
$$

  where $\gamma$ is regarded as an element of $\mathrm{GL}_{S.\mathrm{rank}}(E)$, and the right-hand side is the image of $U$ under conjugation by $y(c)$.

---

## D18. `Formalism.L2.Herm.FvTie`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\quad
S:\mathrm{HSpace}\ E,\quad
Lb:\operatorname{Submodule}_{\mathcal O_E}(\operatorname{Fin} S.\mathrm{rank}\to E).
$$

There is an implicit parameter `cls : Type`. Further explicit parameters are

$$
y:cls\to UAf(hc,S),\quad
lat:cls\to \operatorname{Submodule}_{\mathcal O_E}(S.V),\quad
w:\operatorname{HeightOneSpectrum}(\mathcal O_F),\quad
k:Type,\quad
[AddCommGroup\ k],\quad
fz:\forall c,\ \operatorname{dual}(S.hT,lat\,c)\to k.
$$

Here `k` is a type in `Type`.

A term of the structure `FvTie hc S Lb y lat w k fz` consists of the following fields, in order.

- `fb`: an additive homomorphism
  

$$
\operatorname{locL}(w,\operatorname{dualL}(hc,S,Lb))\to^+ k.
$$

- `fvI`: for every $c$, every $z\in \operatorname{dual}(S.hT,lat\,c)$, and every
  

$$
t\in \operatorname{locL}(w,\operatorname{dualL}(hc,S,Lb)),
$$

  if
  

$$
\bigl(\operatorname{bc}(\operatorname{prV} w)(y(c))\text{ as a matrix}\bigr)\cdot t.1
  =
  \bigl(a\mapsto \mathrm{inclE}(\operatorname{crd} S(z.1)(a))\bigr),
$$

  then
  

$$
fz(c,z)=fb(t).
$$

  Here $z.1$ is the underlying vector of $z$, and $t.1$ is the underlying vector of $t$.

---

## D19. `Formalism.L2.Herm.IsStd`

Assumptions: $E$ is a type in `Type` with `[Field E]`, `[NumberField E]`, and `[StarRing E]`. Explicit parameter: $S:\mathrm{HSpace}\ E$.

The predicate `IsStd S` holds exactly when there exists a basis

$$
b:\operatorname{Basis}_{\operatorname{Fin} S.\mathrm{rank}}(E,S.V)
$$

such that:

1. For all $a,a':\operatorname{Fin} S.\mathrm{rank}$,
   

$$
S.hT(b(a),b(a'))=
   \begin{cases}
   1,&a=a',\\
   0,&a\ne a',
   \end{cases}
$$

   i.e. the basis is orthonormal for $S.hT$.
2. The designated lattice $S.L0$ equals the $\mathcal O_E$-span of the range of $b$:
   

$$
S.L0=\operatorname{span}_{\mathcal O_E}(\operatorname{range} b).
$$

---

## D20. `Formalism.L2.Herm.unitaryOneFiniteAdeles`

With the full ambient assumptions on $F,E$, explicit parameter $hc:\mathrm{CMData}\ F\ E$.

The definition `unitaryOneFiniteAdeles hc` is the subgroup of

$$
\mathrm{GL}_{1}(E\otimes_F \mathrm{Af}\ F)
$$

given by

$$
\mathrm{UPts}\bigl(hc.\mathrm{sig},\,1_{\operatorname{Fin}1},\, \mathrm{Af}\ F\bigr).
$$

It is the one-dimensional unitary finite-adelic group for the identity Hermitian form.

---

## D21. `Formalism.L2.Herm.IntegralUnitGroup`

With the full ambient assumptions on $F,E$, explicit parameter $hc:\mathrm{CMData}\ F\ E$.

The definition `IntegralUnitGroup hc` is the subgroup of

$$
\mathrm{GL}_{1}(E\otimes_F \mathrm{Af}\ F)
$$

given by

$$
\operatorname{levelAf}\bigl(hc.\mathrm{sig},\,1_{\operatorname{Fin}1}\bigr).
$$

It is the integral level subgroup for the one-dimensional identity form.

---

## D22. `Formalism.L2.Herm.unitaryOneRationalAdele`

Explicit parameter: $F$, a type in `Type`, with `[Field F]` and `[NumberField F]`. The type $E$ is ambient, with the field and star-ring structure needed for `unitary E`, and with `[Algebra F E]`. There is also an explicit parameter

$$
z:\operatorname{unitary} E.
$$

The definition `unitaryOneRationalAdele F z` is a unit of

$$
E\otimes_F \mathrm{Af}\ F,
$$

namely the image of $z$ under the unit map induced by the ring homomorphism

$$
\mathrm{inclE}:\ E\to E\otimes_F \mathrm{Af}\ F.
$$

Concretely, it is

$$
\operatorname{Units.map}(\mathrm{inclE})(\operatorname{Unitary.toUnits} z).
$$

---

## D23. `Formalism.L2.Herm.UstdAf`

With the full ambient assumptions on $F,E$, explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\qquad N:\mathbb N.
$$

The definition `UstdAf hc N` is the subgroup of

$$
\mathrm{GL}_{N}(E\otimes_F \mathrm{Af}\ F)
$$

given by

$$
\mathrm{UPts}\bigl(hc.\mathrm{sig},\,1_{\operatorname{Fin}N},\, \mathrm{Af}\ F\bigr).
$$

It is the $N$-dimensional unitary finite-adelic group for the identity Hermitian form.

---

## D24. `Formalism.L2.Herm.Carries`

Assumptions: $F,E$ are types in `Type` with

$$
[\mathrm{Field}\ F],\ [\mathrm{NumberField}\ F],\ [\mathrm{Field}\ E],\ [\mathrm{NumberField}\ E],\ [\mathrm{Algebra}\ F\ E].
$$

No star-ring assumption is needed.

There is an implicit parameter $N:\mathbb N$. Explicit parameters are

$$
g:\mathrm{GL}_{N}(E\otimes_F \mathrm{Af}\ F),\qquad
L,L':\operatorname{Submodule}_{\mathcal O_E}(\operatorname{Fin} N\to E).
$$

The predicate `Carries g L L'` holds exactly when, for every

$$
x:\operatorname{Fin} N\to E\otimes_F \mathrm{Af}\ F,
$$

one has

$$
x\in \operatorname{hatL}(L')
\iff
(g^{-1}\text{ as a matrix})\cdot x\in \operatorname{hatL}(L).
$$

Equivalently, $g$ carries the integral adelization of $L$ to the integral adelization of $L'$.

---

## D25. `Formalism.L2.Herm.IsDetOf`

With the full ambient assumptions on $F,E$, there is an implicit parameter $N:\mathbb N$. Explicit parameters are

$$
hc:\mathrm{CMData}\ F\ E,\qquad
x:\operatorname{unitaryOneFiniteAdeles} hc,\qquad
g:\mathrm{GL}_{N}(E\otimes_F \mathrm{Af}\ F).
$$

The predicate `IsDetOf hc x g` is the proposition

$$
\det(x)=\det(g),
$$

where $x$ is regarded as an element of

$$
\mathrm{GL}_{1}(E\otimes_F \mathrm{Af}\ F)
$$

and the determinant is `Matrix.GeneralLinearGroup.det`. Both sides are units of $E\otimes_F \mathrm{Af}\ F$.
