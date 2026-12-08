---
module: "src/Development/AbelianVarietyTheory/Definitions/Divisors/SplitDoublingNBlock.lean"
declarations: ["GlobalTheory.FinGL.cutEdge", "GlobalTheory.FinGL.instDecidableRelFinCutEdge", "GlobalTheory.FinGL.gam", "GlobalTheory.FinGL.splitDoublingNBlock", "GlobalTheory.FinGL.IsCuspDatum", "GlobalTheory.FinGL.parInd", "GlobalTheory.FinGL.blkEdge", "GlobalTheory.FinGL.instDecidableRelFinBlkEdge"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "730dbc028166ae283b4d92423e74d14babb5e0ce1ed25dce44f3a6d390e1e2f2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 5, "verified": 8, "wrong": 0}
---

# Setting

The module is a noncomputable section inside the namespace `GlobalTheory.FinGL`. It opens `Formalism.L2.DIV` and `Module`. All type variables mentioned below lie in `Type` (universe 0), not in a higher universe.

For most declarations after the first, the ambient data are an implicit field `F : Type` with `[Field F]`, an implicit natural number `r : ℕ`, and an implicit complex vector space `V : Type` with `[AddCommGroup V]` and `[Module ℂ V]`. Here `ℂ` is the complex field. The group `GL (Fin r) F` is the group of invertible `r × r` matrices over `F`. The symbol `unip F r` denotes the subgroup of unipotent upper-triangular matrices from the reference material, and `unipSym F r ρ k` denotes the reference subgroup `Formalism.L2.DIV.unipSym`. These subgroups are often regarded as sets of group elements.

For `x : Fin r`, write `\bar x` for the underlying natural number. Let `δ` denote the identity matrix: `δ_{ij}=1` when `i=j` and `δ_{ij}=0` otherwise. Let `I_V` denote the identity operator on `V`.

## D1. `GlobalTheory.FinGL.eig`

Implicit parameters are `G V : Type`, with `[Group G]`, `[AddCommGroup V]`, and `[Module ℂ V]`. Explicit parameters are a complex representation `τ` of `G` on `V`, a set `S` of elements of `G`, and a function `χ : G → ℂ`.

The definition returns the complex submodule of `V` equal to the intersection, over all `g ∈ S`, of the kernel of the linear map

$$
\tau(g)-\chi(g)I_V.
$$

Equivalently, it is the common eigenspace of the operators `τ(g)` for `g ∈ S` with eigenvalues `χ(g)`.

## D2. `GlobalTheory.FinGL.whDim`

Implicit parameters are `F`, `r`, and `V` as in the Setting. Explicit parameters are an additive character `ψ : AddChar F ℂ` and a representation `τ` of `GL (Fin r) F` on `V`.

The definition is the complex dimension

$$
\dim_{\mathbb C}\Bigl(\operatorname{eig}\bigl(\tau,\; U,\; g\mapsto \psi(\operatorname{edgeSum}(\operatorname{supEdge},g))\bigr)\Bigr),
$$

where `U` is the underlying set of the subgroup `unip F r`. Thus it is the dimension of the common eigenspace over `unip F r` with eigenvalue `ψ` applied to the sum of matrix entries along the edges defined by `supEdge`.

## D3. `GlobalTheory.FinGL.cutEdge`

Implicit parameter is `r : ℕ`. Explicit parameters are `j : ℕ` and `a b : Fin r`.

The relation `cutEdge j a b` holds exactly when

$$
\bar b=\bar a+1
\quad\text{and}\quad
\bar a+1\neq j.
$$

## D4. `GlobalTheory.FinGL.instDecidableRelFinCutEdge`

Implicit parameter is `r : ℕ`. Explicit parameter is `j : ℕ`. This is an instance giving decidability of the relation `cutEdge j` on `Fin r`.

For each pair `a b : Fin r`, the decision procedure decides the conjunction

$$
\bar b=\bar a+1
\quad\text{and}\quad
\bar a+1\neq j
$$

using decidable equality and inequality on the natural numbers. No earlier result is used beyond the standard decidability instances on `ℕ`.

## D5. `GlobalTheory.FinGL.whCut`

Implicit parameters are `F`, `r`, and `V` as in the Setting. Explicit parameters are `ψ : AddChar F ℂ`, a representation `τ` of `GL (Fin r) F` on `V`, and `j : ℕ`.

The definition is the complex dimension

$$
\dim_{\mathbb C}\Bigl(\operatorname{eig}\bigl(\tau,\; U,\; g\mapsto \psi(\operatorname{edgeSum}(\operatorname{cutEdge} j,g))\bigr)\Bigr),
$$

where `U` is the underlying set of `unip F r`. It is the same construction as `whDim`, but the edge sum uses the relation `cutEdge j` instead of `supEdge`.

## D6. `GlobalTheory.FinGL.nPos`

Implicit parameters are `F`, `r`, and `V` as in the Setting. Explicit parameters are `ψ : AddChar F ℂ`, a representation `τ` of `GL (Fin r) F` on `V`, and natural numbers `ρ` and `k`.

The definition is the complex dimension

$$
\dim_{\mathbb C}\Bigl(\operatorname{eig}\bigl(\tau,\; U_{\rho,k},\; g\mapsto \psi(\operatorname{edgeSum}(\operatorname{symEdge}\rho k,g))\bigr)\Bigr),
$$

where `U_{\rho,k}` is the underlying set of the subgroup `unipSym F r ρ k`.

## D7. `GlobalTheory.FinGL.gam`

Explicit parameters are natural numbers `q` and `l`. The definition is the natural number

$$
\operatorname{gam}(q,l)=
\begin{cases}
1, & l=0,\\
q^l-q^{l-1}, & l\neq 0,
\end{cases}
$$

where the subtraction is natural-number subtraction.

## D8. `GlobalTheory.FinGL.splitDoublingNBlock`

Implicit parameter is `r : ℕ`. Explicit parameters are a function `b : Fin r → ℕ` and a natural number `j`.

Let `B` be the finite image of `b` over all indices `Fin r`. The definition is the cardinality of the set of finite subsets `J ⊆ B` such that the number of indices `i` with `b(i) ∈ J` is exactly `j`. In symbols,

$$
\operatorname{splitDoublingNBlock}(b,j)
=
\#\left\{\,J\subseteq B \;\middle|\; \#\{i:\operatorname{Fin} r\mid b(i)\in J\}=j\,\right\}.
$$

The inner count is over indices, so multiplicities of values of `b` are counted with multiplicity.

## D9. `GlobalTheory.FinGL.IsCuspDatum`

Implicit parameters are `F`, `r`, and `V` as in the Setting. Explicit parameters are `b : Fin r → ℕ` and a representation `σ` of the subgroup `blockTri b` over `F` on `V`. This is a `Prop`-valued structure. Its fields, in order, are the following.

1. `mono`: the function `b` is monotone with respect to the natural order on `Fin r` and on `ℕ`.

2. `irr`: the representation `σ` is irreducible, in the sense of `Representation.IsIrreducible`.

3. `infl`: for every `p` in the subgroup `blockTri b`, if for every pair of indices `i,j` with `b(i)=b(j)` the matrix entry `p_{ij}` equals the identity matrix entry `δ_{ij}`, then `σ(p)` is the identity operator on `V`.

4. `cusp`: for every finite set `S` of indices, if there exist `i,j` with
   

$$
b(i)=b(j),\qquad i\in S,\qquad j\notin S,
$$

   then for every `y ∈ V`, if for every `u` in `blockTri b` such that every matrix entry `u_{ij}` different from `δ_{ij}` satisfies
   

$$
b(i)=b(j),\qquad i\in S,\qquad j\notin S,
$$

   one has `σ(u)y=y`, then `y=0`.

## D10. `GlobalTheory.FinGL.parInd`

Implicit parameters are `F`, `r`, and `V` as in the Setting. Explicit parameters are `b : Fin r → ℕ` and a representation `σ` of the subgroup `blockTri b` over `F` on `V`.

This is an abbreviation: it is the coinduced representation obtained by applying `Representation.coind` to the inclusion homomorphism of the subgroup `blockTri b` into `GL (Fin r) F` and to the representation `σ`. Its underlying vector space and action are exactly those produced by that coinduction construction.

## D11. `GlobalTheory.FinGL.blkEdge`

Implicit parameter is `r : ℕ`. Explicit parameters are `b : Fin r → ℕ` and `i j : Fin r`.

The relation `blkEdge b i j` holds exactly when

$$
\bar j=\bar i+1
\quad\text{and}\quad
b(i)=b(j).
$$

Thus it is the adjacent-edge relation restricted to pairs whose `b`-values agree.

## D12. `GlobalTheory.FinGL.instDecidableRelFinBlkEdge`

Implicit parameter is `r : ℕ`. Explicit parameter is `b : Fin r → ℕ`. This is an instance giving decidability of the relation `blkEdge b` on `Fin r`.

For each pair `i j : Fin r`, the decision procedure decides the conjunction

$$
\bar j=\bar i+1
\quad\text{and}\quad
b(i)=b(j)
$$

using decidable equality on natural numbers. It uses only the standard decidability instances on `ℕ`.

## D13. `GlobalTheory.FinGL.leviWh`

Implicit parameters are `F`, `r`, and `V` as in the Setting. Explicit parameters are `ψ : AddChar F ℂ`, a function `b : Fin r → ℕ`, and a representation `σ` of the subgroup `blockTri b` over `F` on `V`.

The definition is the complex dimension

$$
\dim_{\mathbb C}\Bigl(
\operatorname{eig}\bigl(
\sigma,\;
S,\;
p\mapsto \psi(\operatorname{edgeSum}(\operatorname{blkEdge} b,\,p))
\bigr)
\Bigr),
$$

where `S` is the set of elements `p` of the subgroup `blockTri b` whose underlying element of `GL (Fin r) F` lies in `unip F r`. In the character, `p` is regarded as an element of `GL (Fin r) F` when forming the edge sum.
