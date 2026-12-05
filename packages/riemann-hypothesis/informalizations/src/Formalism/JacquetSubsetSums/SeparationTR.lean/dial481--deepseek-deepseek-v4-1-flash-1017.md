---
module: "src/Formalism/JacquetSubsetSums/SeparationTR.lean"
declarations: ["Formalism.PacketSums.LatticeCut", "Formalism.PacketSums.RankExport"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5420ca179de3f54f76133914c53e590ccd05e33eeab1fc83b253c058ba3f9f26", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 2, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.PacketSums`, inside a `noncomputable section`, and it opens `Module` and `NumberField`. There are no ambient variables or universe declarations: each of the four declarations is a closed definition of a proposition, with all parameters quantified inside it. The type quantifiers are written as `Type` in the source, and no explicit universe parameters are introduced. I write $\mathrm{Fin}(n)$ for `Fin n`, and $\mathcal O_K$ for `NumberField.RingOfIntegers K`. I use the names `majAt` for `Formalism.HermitianLatticesTheory.majAt` and `detRatio` for `Formalism.DivisionValues.detRatio`.

---

## D1. `Formalism.PacketSums.SeparationTR`

This defines a proposition. It asserts that for every type $HH$, every natural number $r$, every finite type $Sg$, every finite type $Pu$, every function

$$
chr : Sg \to HH \to \mathbb C,
$$

every function

$$
Ex : Pu \to \bigl( \text{finitely supported functions from }
  \operatorname{Multiplicative}(\mathrm{Fin}(r)\to\mathbb Z)
  \text{ to } \mathbb C \bigr),
$$

every function

$$
trI : Pu \to (\mathrm{Fin}(r)\to\mathbb Z) \to \mathbb C,
$$

every function

$$
cst : (\mathrm{Fin}(r)\to\mathbb Z) \to \mathbb C,
$$

and every pair of functions

$$
m,m' : Sg \to Pu \to \mathbb N,
$$

the following implication holds.

Assume:

1. The family $chr$ is linearly independent over $\mathbb C$.
2. The family $Ex$ is linearly independent over $\mathbb C$.
3. For every $a : \mathrm{Fin}(r)\to\mathbb Z$, if $a$ is strictly antitone, then $cst(a)\neq 0$.
4. For every $\pi : Pu$ and every $a : \mathrm{Fin}(r)\to\mathbb Z$, if $a$ is strictly antitone, then
   

$$
trI(\pi,a)
     =
     cst(a)\cdot
     \sum_{\chi} (Ex(\pi))(\chi)\cdot \chi(\operatorname{ofAdd}(a)),
$$

   where $\chi$ ranges over the multiplicative homomorphisms from
   $\operatorname{Multiplicative}(\mathrm{Fin}(r)\to\mathbb Z)$ to $\mathbb C$, the sum is the finitely supported sum of $Ex(\pi)$, and $\operatorname{ofAdd}(a)$ is the multiplicative element corresponding to the additive vector $a$.
5. For every $h : Sg$ and every $a : \mathrm{Fin}(r)\to\mathbb Z$, if $a$ is strictly antitone, then
   

$$
\sum_{\sigma:Sg}\sum_{\pi:Pu} (m(\sigma,\pi):\mathbb C)\cdot chr(\sigma,h)\cdot trI(\pi,a)
     =
     \sum_{\sigma:Sg}\sum_{\pi:Pu} (m'(\sigma,\pi):\mathbb C)\cdot chr(\sigma,h)\cdot trI(\pi,a).
$$

Then $m=m'$ as functions $Sg\to Pu\to\mathbb N$.

---

## D2. `Formalism.PacketSums.LatticeCut`

This defines a proposition. It asserts that for every field $K$ with a number-field structure, every type $V$ with an additive commutative group structure, a $K$-module structure, an $\mathcal O_K$-module structure, a scalar tower from $\mathcal O_K$ through $K$ to $V$, and finite-dimensionality over $K$, and for every $\mathcal O_K$-submodule $L$ of $V$, the following implication holds.

Assume $L$ is a lattice in the sense of `Submodule.IsLattice K L`. Then for every $K$-submodule $A$ of $V$, the following three assertions hold, in this order:

1. The intersection
   

$$
L \cap A.restrictScalars(\mathcal O_K)
$$

   is finitely generated, i.e. it satisfies `Submodule.FG`.
2. The $K$-span of the underlying set of this intersection is $A$:
   

$$
\operatorname{span}_K\bigl(L \cap A.restrictScalars(\mathcal O_K)\bigr) = A.
$$

3. The $\mathcal O_K$-finrank of the underlying type of this intersection equals the $K$-finrank of $A$:
   

$$
\operatorname{finrank}_{\mathcal O_K}\bigl(L \cap A.restrictScalars(\mathcal O_K)\bigr)
     =
     \operatorname{finrank}_K(A).
$$

Here $A.restrictScalars(\mathcal O_K)$ means $A$ regarded as an $\mathcal O_K$-submodule by restricting scalars along $\mathcal O_K\to K$.

---

## D3. `Formalism.PacketSums.RankExport`

This defines a proposition. It asserts that for every field $K$, every natural number $D$, every type $J$, every function $d:J\to\mathbb N$, every finite type $Ix$, every family

$$
Ep : Ix \to \operatorname{Submodule}_K(K^D),
$$

and every family

$$
Wp : \forall j:J,\ Ix \to \operatorname{Submodule}_K(K^{d(j)}),
$$

the following implication holds.

Assume:

1. The family $Ep$ is `iSupIndep`.
2. $\bigvee_{p:Ix} Ep(p) = \top$.
3. For every $j:J$, the family $p\mapsto Wp(j,p)$ is `iSupIndep`.
4. For every $j:J$, $\bigvee_{p:Ix} Wp(j,p) = \top$.

Then for every $m:Ix\to\mathbb N$, every $m':J\to Ix\to\mathbb N$, and every $n:Ix\to\mathbb N$, if:

5. For every $p:Ix$,
   

$$
\operatorname{finrank}_K(Ep(p)) = m(p)\cdot n(p),
$$

6. For every $j:J$ and $p:Ix$,
   

$$
\operatorname{finrank}_K(Wp(j,p)) = m'(j,p)\cdot n(p),
$$

7. For every $j:J$ and $p:Ix$, if $n(p)\neq 0$, then $m'(j,p)=m(p)$,

then for every $D\times D$ matrix $\iota$ over $K$ with unit determinant, and for every family $\theta_j$ of $d(j)\times d(j)$ matrices over $K$ such that every $\det(\theta_j)$ is a unit, the following conjunction holds, in this order:

1. For every $j:J$, $d(j)=D$.
2. $D = \sum_{p:Ix} m(p)\cdot n(p)$.
3. The family of preimages
   

$$
p\mapsto Ep(p).\operatorname{comap}(\iota.\mathrm{mulVecLin})
$$

   is `iSupIndep`.
4. $\bigvee_{p:Ix} Ep(p).\operatorname{comap}(\iota.\mathrm{mulVecLin}) = \top$.
5. For every $j:J$, the family
   

$$
p\mapsto Wp(j,p).\operatorname{comap}((\theta_j).\mathrm{mulVecLin})
$$

   is `iSupIndep`.
6. For every $j:J$,
   

$$
\bigvee_{p:Ix} Wp(j,p).\operatorname{comap}((\theta_j).\mathrm{mulVecLin}) = \top.
$$

7. For every $j:J$ and $p:Ix$,
   

$$
\operatorname{finrank}_K\bigl(Ep(p).\operatorname{comap}(\iota.\mathrm{mulVecLin})\bigr)
     =
     \operatorname{finrank}_K\bigl(Wp(j,p).\operatorname{comap}((\theta_j).\mathrm{mulVecLin})\bigr).
$$

Here $\mathrm{mulVecLin}$ is the linear map given by matrix-vector multiplication, and `comap` is the preimage of a submodule under that linear map.

---

## D4. `Formalism.PacketSums.SpecDetMult`

This defines a proposition. It asserts that for every field $K$ with a number-field structure and a star-ring structure, every infinite place $v$ of $K$, every natural number $D$, and every pair of families

$$
XQ, XE : \operatorname{InfinitePlace}(K) \to \operatorname{Matrix}_{D\times D}(\mathbb C),
$$

the following implication holds.

Assume:

1. For every infinite place $u$, $\det(XQ(u))$ is a unit.
2. For every infinite place $u$, $\det(XE(u))$ is a unit.

Then for every $D\times D$ matrix $\iota$ over $K$ with unit determinant, for every finite type $J$, every function $d:J\to\mathbb N$, and every pair of families

$$
XT, XW : \forall j:J,\ \operatorname{InfinitePlace}(K) \to
  \operatorname{Matrix}_{d(j)\times d(j)}(\mathbb C),
$$

assume:

3. For every $j:J$ and infinite place $u$, $\det(XT(j,u))$ is a unit.
4. For every $j:J$ and infinite place $u$, $\det(XW(j,u))$ is a unit.

Then for every family $\theta_j$ of $d(j)\times d(j)$ matrices over $K$ such that every $\det(\theta_j)$ is a unit, for every finite type $Ix$, every family

$$
Ep : Ix \to \operatorname{Submodule}_K(K^D),
$$

and every family

$$
Wp : \forall j:J,\ Ix \to \operatorname{Submodule}_K(K^{d(j)}),
$$

assume:

5. The family $Ep$ is `iSupIndep`.
6. $\bigvee_{p:Ix} Ep(p) = \top$.
7. For every $j:J$, the family $p\mapsto Wp(j,p)$ is `iSupIndep`.
8. For every $j:J$, $\bigvee_{p:Ix} Wp(j,p) = \top$.

Then for every $m:Ix\to\mathbb N$, every $m':J\to Ix\to\mathbb N$, and every $n:Ix\to\mathbb N$, assume:

9. For every $p:Ix$,
   

$$
\operatorname{finrank}_K(Ep(p)) = m(p)\cdot n(p),
$$

10. For every $j:J$ and $p:Ix$,
   

$$
\operatorname{finrank}_K(Wp(j,p)) = m'(j,p)\cdot n(p),
$$

11. For every $j:J$ and $p:Ix$, if $n(p)\neq 0$, then $m'(j,p)=m(p)$.

Then for every real number $s$ and every family

$$
\lambda : J \to Ix \to \mathbb R,
$$

assume the following two conditions.

12. For every $p:Ix$, every $x:\mathrm{Fin}(D)\to K$, if $\iota.\mathrm{mulVec}(x)\in Ep(p)$, then for every $y:\mathrm{Fin}(D)\to K$,

$$
\begin{aligned}
  &\text{majAt}\bigl(\text{Pi.basisFun K (Fin D)}, XE, v\bigr)
    \bigl(\iota.\mathrm{mulVec}(x),\iota.\mathrm{mulVec}(y)\bigr) \\
  &\qquad =
    \left(s\cdot \prod_{j:J}\lambda(j,p)\right)_{\mathbb C}
    \cdot
    \text{majAt}\bigl(\text{Pi.basisFun K (Fin D)}, XQ, v\bigr)(x,y),
  \end{aligned}
$$

where the real scalar $s\cdot \prod_{j:J}\lambda(j,p)$ is cast to $\mathbb C$.

13. For every $j:J$ and $p:Ix$, every $x:\mathrm{Fin}(d(j))\to K$, if $(\theta_j).\mathrm{mulVec}(x)\in Wp(j,p)$, then for every $y:\mathrm{Fin}(d(j))\to K$,

$$
\begin{aligned}
  &\text{majAt}\bigl(\text{Pi.basisFun K (Fin (d(j)))}, XW(j), v\bigr)
    \bigl((\theta_j).\mathrm{mulVec}(x),(\theta_j).\mathrm{mulVec}(y)\bigr) \\
  &\qquad =
    \bigl(\lambda(j,p)\bigr)_{\mathbb C}
    \cdot
    \text{majAt}\bigl(\text{Pi.basisFun K (Fin (d(j)))}, XT(j), v\bigr)(x,y),
  \end{aligned}
$$

where the real scalar $\lambda(j,p)$ is cast to $\mathbb C$.

Under these assumptions, the following conjunction holds, in this order:

1. For every $j:J$, $d(j)=D$.
2. 

$$
\text{detRatio}(XQ,XE,\iota,v)
     =
     s^D \cdot \prod_{j:J} \text{detRatio}(XT(j),XW(j),\theta_j,v).
$$

The products are finite products over $J$, and $s^D$ is the usual real power with natural exponent $D$.
