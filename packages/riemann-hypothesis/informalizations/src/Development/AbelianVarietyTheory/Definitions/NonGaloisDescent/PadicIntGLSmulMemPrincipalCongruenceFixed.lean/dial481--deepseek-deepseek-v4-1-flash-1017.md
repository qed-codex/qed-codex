---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/PadicIntGLSmulMemPrincipalCongruenceFixed.lean"
declarations: ["GlobalTheory.GLp.Model.red_surjective", "GlobalTheory.GLp.Model.chRep", "GlobalTheory.GLp.Model.chRep_apply", "GlobalTheory.GLp.Model.isIrrRep_chRep", "GlobalTheory.GLp.Model.det_one'", "GlobalTheory.GLp.Model.det_two'", "GlobalTheory.GLp.Model.det_surj_one", "GlobalTheory.GLp.Model.det_blk", "GlobalTheory.GLp.Model.exists_gen", "GlobalTheory.GLp.Model.dch", "GlobalTheory.GLp.Model.isIrr_dch", "GlobalTheory.GLp.Model.eq_of_ip", "GlobalTheory.GLp.Model.theta_eq", "GlobalTheory.GLp.Model.isCuspOf_iff", "GlobalTheory.GLp.Model.isClass_dch", "GlobalTheory.GLp.Model.ip_dch", "GlobalTheory.GLp.Model.eSerC_one", "GlobalTheory.GLp.Model.isCharLab_unique", "GlobalTheory.GLp.Model.isCharLab_exists", "GlobalTheory.GLp.Model.hasLab_monic"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7bf24ed5acb6429e586184f3eb538a2152947de10e9a60e585cddf952916e659", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 38, "undecided": 17, "verified": 20, "wrong": 1}
---

# Setting

The module is a `noncomputable section` in the namespace `GlobalTheory.GLp.Model`. It opens `Polynomial`, `GlobalTheory.GLq`, `GlobalTheory.GLp`, and scoped `Classical`. Throughout, `g` is a natural number assumed prime, and this prime assumption is available via a `Fact` instance. All declarations below live in `GlobalTheory.GLp.Model`.

I use the reference notation:  
`Gn(g,n) = GL(Fin n, ZMod g)`,  
`Mt(g,n) = Matrix (Fin n) (Fin n) (ZMod g)`,  
`ℤ_[g]` and `ℚ_[g]` for the p-adic integers and p-adic rationals at the prime `g`,  
`Fbar g` for the algebraic closure of `ZMod g` from `Formalism.CyclotomicNorms.Fbar`.  
The maps `inc g n`, `red g n`, `lift g n`, `fixK1`, `blk`, `actK`, `actTop`, `HasLab`, `IsParVec`, `IsCharLab`, `MapsToInd`, `LabelDatum`, `IsCuspOf`, `eSerC`, `zOf`, `ip`, `dch` etc. are as in the reference material unless defined below.

In the declarations using `V : Type`, `G : Type`, or `R : Type`, those type parameters lie in Lean’s `Type` (universe 0), not in an arbitrary universe. The ambient `V` carries an additive commutative group structure and a complex module structure. All definitions in the module are noncomputable.

---

D1. `GlobalTheory.GLp.Model.red_surjective`

Assume `g` is prime and let `n` be a natural number. The reduction map

$$
\operatorname{red}_{g,n} : GL(\mathrm{Fin}\,n,\mathbb Z_{[g]}) \longrightarrow GL(\mathrm{Fin}\,n,\mathbb Z/g\mathbb Z)
$$

is surjective.

Proof: reduction from `ℤ_[g]` to `ZMod g` is surjective. Given a target matrix `x`, choose an entrywise lift `M` using a surjective inverse, so that reduction of `M` is `x`. If `det M` were not a unit, then its reduction mod `g` would lie in the kernel of reduction and would be zero; but the determinant of `x` is a unit. Hence `M` is a unit matrix. The corresponding element of `GL` is a preimage of `x`.

---

D2. `GlobalTheory.GLp.Model.mem_principalCongruenceFixedVectors_iff`

Let `n` be a natural number, let `V` be a complex vector space in `Type`, and let

$$
\pi : GL(\mathrm{Fin}\,n,\mathbb Q_{[g]}) \to GL(V)
$$

be a representation. For `v ∈ V`,

$$
v \in \operatorname{fixK1}(\pi)
$$

if and only if for every

$$
k \in GL(\mathrm{Fin}\,n,\mathbb Z_{[g]})
$$

with `red g n k = 1`, one has

$$
\pi(\operatorname{inc}_{g,n} k)\,v = v.
$$

Proof: unfold `fixK1` as the intersection of the kernels of `π(inc k) - 1` over `k` in the kernel of reduction, then use the standard membership and kernel simplifications.

---

D3. `GlobalTheory.GLp.Model.lift_red`

Let `π` be as above, let `v ∈ fixK1(π)`, and let

$$
k \in GL(\mathrm{Fin}\,n,\mathbb Z_{[g]}).
$$

Then

$$
\pi\bigl(\operatorname{lift}_{g,n}(\operatorname{red}_{g,n} k)\bigr)v
=
\pi(\operatorname{inc}_{g,n} k)v.
$$

Proof: use the defining property of the inverse image defining `lift`. More precisely, `lift(red k)` differs from `inc k` by an element in the principal congruence subgroup, and the difference acts trivially on `v` because `v ∈ fixK1(π)`. This uses D2.

---

D4. `GlobalTheory.GLp.Model.padicIntGL_smul_mem_principalCongruenceFixed`

Let `π` be as above, let `v ∈ fixK1(π)`, and let

$$
k \in GL(\mathrm{Fin}\,n,\mathbb Z_{[g]}).
$$

Then

$$
\pi(\operatorname{inc}_{g,n} k)\,v \in \operatorname{fixK1}(\pi).
$$

Proof: use D2 for both the hypothesis and the goal. If `m` is congruent to `1` modulo `g`, then the conjugate `k^{-1} m k` is also congruent to `1` modulo `g`. Apply the hypothesis to that conjugate and use multiplicativity of `π`.

---

D5. `GlobalTheory.GLp.Model.lift_mul`

Let `π` be as above, let `v ∈ fixK1(π)`, and let `x,y ∈ Gn(g,n)`. Then

$$
\pi\bigl(\operatorname{lift}_{g,n}(xy)\bigr)v
=
\pi\bigl(\operatorname{lift}_{g,n}x\bigr)
\bigl(\pi(\operatorname{lift}_{g,n}y)v\bigr).
$$

Proof: use D1 to choose `k,m` in `GL(Fin n, ℤ_[g])` reducing to `x,y`. Then apply D3 to rewrite the `lift` actions as `inc` actions. The vector after applying the second lift remains fixed by the first congruence action by D4. Finally use multiplicativity of `π`.

---

D6. `GlobalTheory.GLp.Model.isIrrRep_iff`

Let `G` be a group in `Type`, let `V` be a complex vector space in `Type`, and let

$$
\pi : G \to GL(V)
$$

be a representation. Then

$$
\operatorname{IsIrrRep}(\pi)
\iff
\pi \text{ is irreducible in the Mathlib sense.}
$$

Here `IsIrrRep(π)` means that `V` is nontrivial and the only invariant complex submodules are `⊥` and `⊤`; the Mathlib irreducibility is the corresponding irreducibility of the subrepresentation lattice.

Proof: in the forward direction, any subrepresentation has an underlying invariant submodule, which by hypothesis is `⊥` or `⊤`; hence the subrepresentation itself is bottom or top. In the reverse direction, if `V` were trivial, the bottom and top subrepresentations would coincide, contradicting irreducibility. For an invariant submodule `W`, form the corresponding subrepresentation; irreducibility forces it to be bottom or top, hence `W` is bottom or top.

---

D7. `GlobalTheory.GLp.Model.chRep`

Let `G` be a group in `Type` and let

$$
\varphi : G \to \mathbb C^\times
$$

be a multiplicative character. The definition `chRep φ` is the one-dimensional complex representation of `G` on `ℂ` whose action at `x ∈ G` is scalar multiplication by `φ(x)`:

$$
(\operatorname{chRep}\varphi)(x)(v) = \varphi(x)\,v.
$$

This is a representation of `G` on `ℂ`.

---

D8. `GlobalTheory.GLp.Model.chRep_apply`

Let `G` be a group in `Type`, let `φ : G → ℂˣ`, let `x ∈ G`, and let `v ∈ ℂ`. Then

$$
(\operatorname{chRep}\varphi)(x)(v)=\varphi(x)\,v,
$$

where `φ(x) ∈ ℂˣ` is coerced to `ℂ`.

Proof: direct simplification from the definition of `chRep`.

---

D9. `GlobalTheory.GLp.Model.isIrrRep_chRep`

Let `G` be a group in `Type` and let `φ : G → ℂˣ`. Then

$$
\operatorname{IsIrrRep}(\operatorname{chRep}\varphi)
$$

holds.

Proof: the representation space `ℂ` is nontrivial. Any complex submodule of `ℂ` is either `⊥` or `⊤`; hence the invariant-submodule condition is automatic.

---

D10. `GlobalTheory.GLp.Model.unitPart`

Assume `g` is prime. The definition `unitPart` is a monoid homomorphism

$$
\operatorname{unitPart} : \mathbb Q_{[g]}^{\times} \to \mathbb Z_{[g]}^{\times}.
$$

For a unit `x ∈ ℚ_[g]ˣ`, let `v(x)` be its p-adic valuation. The underlying p-adic integer of `unitPart(x)` is

$$
x \cdot g^{-v(x)}.
$$

This element is a p-adic unit, hence an element of `ℤ_[g]ˣ`. The monoid-homomorphism laws are proved using valuation of `1` and multiplicativity of the p-adic valuation.

---

D11. `GlobalTheory.GLp.Model.unitPart_unit`

Let `u ∈ ℤ_[g]ˣ`, and regard `u` as a unit of `ℚ_[g]` through the inclusion `ℤ_[g] → ℚ_[g]`. Then

$$
\operatorname{unitPart}\bigl(\iota(u)\bigr)=u,
$$

where `ι : ℤ_[g]ˣ → ℚ_[g]ˣ` is the induced map on units.

Proof: a p-adic unit has p-adic valuation `0`. Using the norm formula for the p-adic valuation, the inserted factor `g^{-0}` is `1`, and the formula for `unitPart` reduces to the original unit.

---

D12. `GlobalTheory.GLp.Model.tame`

Assume `g` is prime. Given a multiplicative character

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

define a multiplicative character

$$
\operatorname{tame}\chi : \mathbb Q_{[g]}^{\times} \to \mathbb C^\times
$$

by

$$
(\operatorname{tame}\chi)(x)
=
\chi\bigl(\operatorname{red}(\operatorname{unitPart}(x))\bigr),
$$

where `red` is the reduction from `ℤ_[g]ˣ` to `(ZMod g)ˣ`.

---

D13. `GlobalTheory.GLp.Model.detRep`

Assume `g` is prime. Let `n` be a natural number and let

$$
\mu : \mathbb Q_{[g]}^{\times} \to \mathbb C^\times
$$

be a multiplicative character. The definition `detRep n μ` is the representation of

$$
GL(\mathrm{Fin}\,n,\mathbb Q_{[g]})
$$

on `ℂ` obtained by composing the determinant with `μ` and then applying `chRep`:

$$
(\operatorname{detRep} n \mu)(x)(v)
=
\mu(\det x)\,v.
$$

---

D14. `GlobalTheory.GLp.Model.tame_inc`

Assume `g` is prime. Let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times
$$

and let `k ∈ GL(Fin n, ℤ_[g])`. Then

$$
(\operatorname{tame}\chi)\bigl(\det(\operatorname{inc}_{g,n}k)\bigr)
=
\chi\bigl(\det(\operatorname{red}_{g,n}k)\bigr).
$$

Proof: identify the determinant of `inc k` with the image in `ℚ_[g]ˣ` of `det k`, and the determinant of `red k` with the reduction of `det k` to `(ZMod g)ˣ`. Then apply D11, `unitPart_unit`, which says that `unitPart` is the identity on p-adic units.

---

D15. `GlobalTheory.GLp.Model.tame_mem_fixK1`

Assume `g` is prime. Let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times
$$

and let `v ∈ ℂ`. Then

$$
v \in \operatorname{fixK1}\bigl(\operatorname{detRep} n (\operatorname{tame}\chi)\bigr).
$$

Here `n` is the ambient natural number.

Proof: use D2. For `k ∈ GL(Fin n, ℤ_[g])` with `red g n k = 1`, D14 shows that `tame χ (det (inc k)) = χ (det (red k)) = χ(1) = 1`, so the scalar action is trivial.

---

D16. `GlobalTheory.GLp.Model.tame_lift`

Assume `g` is prime. Let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

let `x ∈ Gn(g,n)`, and let `v ∈ ℂ`. Then

$$
\operatorname{detRep} n(\operatorname{tame}\chi)
\bigl(\operatorname{lift}_{g,n}x\bigr)v
=
\chi(\det x)\,v.
$$

Proof: by D1 choose `k ∈ GL(Fin n, ℤ_[g])` with `red g n k = x`. Apply D3 to replace `lift(red k)` by `inc k`; D15 says the vector is fixed under the principal congruence action. Then D14 computes the scalar as `χ(det x)`.

---

D17. `GlobalTheory.GLp.Model.det_one'`

Let `R` be a commutative ring in `Type`, and let `y ∈ GL(Fin 1, R)`. Then the underlying ring element of the determinant of `y` is the `(0,0)` entry of the matrix of `y`:

$$
((\det y : R^\times) : R) = y_{00}.
$$

Proof: use the formula for the determinant of a `1 × 1` matrix.

---

D18. `GlobalTheory.GLp.Model.det_two'`

Let `R` be a commutative ring in `Type`, let `y ∈ GL(Fin 2, R)`, and assume that the `(1,0)` entry of the matrix of `y` is zero. Then

$$
((\det y : R^\times) : R) = y_{00}\, y_{11}.
$$

Proof: use the determinant formula for a `2 × 2` matrix and the hypothesis `y_{10}=0`.

---

D19. `GlobalTheory.GLp.Model.det_surj_one`

Let `R` be a commutative ring in `Type` and let `u ∈ R^\times`. Then there exists `y ∈ GL(Fin 1, R)` such that

$$
\det y = u.
$$

Equivalently, the determinant map `GL(Fin 1, R) → R^\times` is surjective.

Proof: take the scalar `1 × 1` matrix with entry `u`.

---

D20. `GlobalTheory.GLp.Model.det_blk`

Assume `g` is prime and let `x,y ∈ Gn(g,1)`. Then

$$
\det(\operatorname{blk} 1\,1\,2\,x\,y)
=
\det x \cdot \det y.
$$

Here `blk 1 1 2 x y` is the `2 × 2` block-diagonal matrix with `x` in the first block and `y` in the second block.

Proof: write down the corresponding `2 × 2` matrix `M`. Its determinant is computed by the `2 × 2` determinant formula; using D17 for the `1 × 1` determinants of `x` and `y`, it equals `det x * det y`. Then `M` is a unit matrix, and `blk 1 1 2 x y` is its unit. Compare determinants.

---

D21. `GlobalTheory.GLp.Model.isParVec_tame`

Assume `g` is prime. Let

$$
\chi,\chi' : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

let `v ∈ ℂ`, and assume `v ≠ 0`. Then

$$
\operatorname{IsParVec}
\bigl(\operatorname{detRep} 2(\operatorname{tame}\chi)\bigr)
\,1\,1\,\chi'\,v
\iff
\chi' = \chi.
$$

Proof: forward direction: `IsParVec` gives in particular its third condition, describing the action of block matrices `blk 1 1 2 1 y` for `y ∈ Gn(g,1)`. Using D16, D20, and D19 (surjectivity of determinant on `GL(Fin 1)`), this condition becomes

$$
\chi'(\det y)\,v = \chi(\det y)\,v
$$

for all `y`, and cancellation of `v ≠ 0` gives `χ' = χ`.  
Reverse direction: assume `χ' = χ`. The fixed-vector condition is D15. The unipotent block condition is checked using the fact that a unipotent upper-triangular matrix has determinant `1`. The block condition for `blk 1 1 2 1 y` follows from D16 and D20.

---

D22. `GlobalTheory.GLp.Model.mapsToInd_det`

Assume `g` is prime. Let

$$
\mu,\nu_1,\nu_2 : \mathbb Q_{[g]}^{\times} \to \mathbb C^\times.
$$

Then

$$
\operatorname{MapsToInd}
\bigl(\operatorname{detRep} 2 \mu\bigr)
\,1\,1\,
\bigl(\operatorname{detRep} 1 1\bigr)
\,\nu_1\,\nu_2
\iff
\nu_1 = \mu \ \text{and}\ \nu_2 = \mu.
$$

Proof: forward direction: if a nonzero intertwining map exists, evaluate the required identity at the vector `1`. For arbitrary `a,d ∈ ℚ_[g]ˣ`, use the diagonal matrix

$$
p = \begin{pmatrix} a & 0 \\ 0 & d \end{pmatrix}.
$$

The defining property of `MapsToInd` gives

$$
\mu(a)\mu(d)=\nu_1(a)\nu_2(d).
$$

Taking `d=1` gives `ν₁ = μ`, and taking `a=1` gives `ν₂ = μ`.  
Reverse direction: assume `ν₁ = ν₂ = μ`. Use the identity linear map `ℂ → ℂ`. For a block upper-triangular matrix `p` whose lower-left entry is zero, D18 computes

$$
\det p = \det x \cdot \det y
$$

for the diagonal blocks `x,y`. The desired intertwining identity then reduces to multiplicativity of `μ` and the definition of `detRep`.

---

D23. `GlobalTheory.GLp.Model.exists_gen`

Assume `g` is prime. Let `L` be a label datum. Then there exists a unit

$$
u \in (\mathbb Z/g\mathbb Z)^\times
$$

such that

$$
\operatorname{alg}(u)=L.\mathrm{gen}(1)
$$

and

$$
\operatorname{orderOf}(u)=g-1.
$$

Here `alg : ZMod g → Fbar g` is the natural embedding.

Proof: from the label-datum axiom, `L.gen(1)` has order `g-1`, so it satisfies `x^{g-1}=1` and hence `x^g=x`. Therefore it lies in the prime subfield, so it is the image of some `c ∈ ZMod g`. The element `c` is nonzero. Let `u` be the corresponding unit. The order of `u` is computed using injectivity of the embedding and the already known order of `L.gen(1)`.

---

D24. `GlobalTheory.GLp.Model.dch`

Assume `g` is prime. Given a multiplicative character

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

define

$$
\operatorname{dch}\chi : Gn(g,1) \to \mathbb C
$$

by

$$
(\operatorname{dch}\chi)(y)=\chi(\det y),
$$

where `χ(det y) ∈ ℂˣ` is coerced to `ℂ`.

---

D25. `GlobalTheory.GLp.Model.isIrr_dch`

Assume `g` is prime. For every

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

the function `dch χ` is irreducible in the sense of the reference definition `GlobalTheory.GLq.IsIrr`.

Proof: construct the one-dimensional finite-dimensional representation

$$
\chi \circ \det
$$

of `Gn(g,1)` and use D7, D8. Its character is exactly `dch χ`. A one-dimensional character representation is simple; the criterion `FDRep.simple_iff_char_is_norm_one` then gives `IsIrr (dch χ)`.

---

D26. `GlobalTheory.GLp.Model.eq_of_ip`

Let `G` be a finite group in `Type`, and let `α,β : G → ℂ`. Assume `α` and `β` are irreducible characters in the sense of `GlobalTheory.GLq.IsIrr`. If

$$
\operatorname{ip}(\alpha,\beta) \ne 0,
$$

then

$$
\alpha = \beta.
$$

Proof: choose simple finite-dimensional representations whose characters are `α` and `β`. The orthonormality of characters of finite groups says that the inner product is `1` if the two simple representations are isomorphic and `0` otherwise. Since the inner product is nonzero, the representations are isomorphic. Isomorphic representations have equal characters, hence `α = β`.

---

D27. `GlobalTheory.GLp.Model.theta_eq`

Assume `g` is prime. Let `L` be a label datum, let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

let `c ∈ ZMod g`, and assume

$$
\operatorname{IsCharLab}(L,\chi,c).
$$

Let `y ∈ Gn(g,1)`, and let

$$
z \in \operatorname{rootsBar}\bigl(\operatorname{charpoly}(y : Mt(g,1))\bigr).
$$

Then

$$
(-1)^{1-1}
\sum_{i \in \mathrm{range}\,1}
\operatorname{thetaOf}
\bigl(L,1,\operatorname{alg}(c), z^{g^i}\bigr)
=
(\operatorname{dch}\chi)(y).
$$

Since the range is the singleton `{0}`, the left side is equivalently

$$
\operatorname{thetaOf}\bigl(L,1,\operatorname{alg}(c),z\bigr).
$$

Proof: the characteristic polynomial of a `1 × 1` matrix is `X - C(y_{00})`, so the root `z` equals the image of `y_{00}`. By D23 choose a primitive unit `u` with `alg(u)=L.gen(1)` and order `g-1`. Every unit of `ZMod g` is a power of `u`; choose `m` with `det y = u^m`. Then `z = L.gen(1)^m` using D17. Also `alg(c)^{g-1}=1` by the first condition of `IsCharLab`. The reference theorem `thetaOf_gen_pow` gives the value of `thetaOf` on powers of `L.gen(1)`, and the second condition of `IsCharLab` identifies `χ(u)` with `L.teich(alg(c))`. This yields the displayed equality.

---

D28. `GlobalTheory.GLp.Model.isCuspOf_iff`

Assume `g` is prime. Let `L` be a label datum, let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

let `c ∈ ZMod g`, assume `IsCharLab(L,χ,c)`, and let `τ : Gn(g,1) → ℂ`. Then

$$
\operatorname{IsCuspOf}
\bigl(L, X-Cc, \tau\bigr)
\iff
\tau = \operatorname{dch}\chi.
$$

Proof: forward direction: `IsCuspOf` gives its labeling condition. For each `y ∈ Gn(g,1)`, the characteristic polynomial is `X - C(y_{00})`, so its roots are known. Applying the labeling condition and D27 computes `τ(y) = dch χ(y)`.  
Reverse direction: take `τ = dch χ`. Verify `IsPrimeLab` for `X - C c`: it is monic, irreducible, has nonzero constant term because `c ≠ 0` (from `IsCharLab`), and has degree `1`. Verify `IsCusp` for `dch χ`: it has positive dimension `1`, is irreducible by D25, and there is no intermediate positive dimension smaller than `1`. Finally, the labeling condition follows from D27 and the root computation for `X - C c`.

---

D29. `GlobalTheory.GLp.Model.isClass_dch`

Assume `g` is prime. For every

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

the function `dch χ` is a class function:

$$
(\operatorname{dch}\chi)(yxy^{-1})=(\operatorname{dch}\chi)(x)
$$

for all `x,y ∈ Gn(g,1)`.

Proof: use multiplicativity of the determinant and commutativity of `(ZMod g)ˣ`; the determinant of a conjugate is the same as the determinant of `x`.

---

D30. `GlobalTheory.GLp.Model.ip_dch`

Assume `g` is prime. For every

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

one has

$$
\operatorname{ip}(\operatorname{dch}\chi,\operatorname{dch}\chi)=1.
$$

Proof: unfold the inner product. Each summand is `dch χ(x) * dch χ(x^{-1})`; because `dch χ` is a multiplicative character, this product is `1`. Summing over the group and multiplying by the inverse of the group order gives `1`.

---

D31. `GlobalTheory.GLp.Model.eSerC_one`

Assume `g` is prime. Let `L` be a label datum, let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

let `c ∈ ZMod g`, and assume `IsCharLab(L,χ,c)`. Then

$$
\operatorname{eSerC}(L,1,X-Cc)
=
\operatorname{zOf}(\operatorname{dch}\chi).
$$

Proof: determine the set

$$
\{\tau : Gn(g,1) \to ℂ \mid \operatorname{IsIrr}\tau
\text{ and } \operatorname{HasLabel}(L,\tau,X-Cc)\}.
$$

If `τ` has this property, a label decomposition of `X-Cc` has total degree `1`; hence it has exactly one factor of degree `1`. The polynomial factor must be `X-Cc`, and D28 identifies the corresponding cuspidal character as `dch χ`. The nonzero inner product in the definition of `HasLabel`, together with irreducibility and D26, forces `τ = dch χ`. Conversely, `dch χ` has the required label, using the one-term list with polynomial `X-Cc`, D28, D29, and D30. Thus the defining finite sum for `eSerC` collapses to the singleton `{dch χ}`, giving `zOf (dch χ)`.

---

D32. `GlobalTheory.GLp.Model.hasLab_tame`

Assume `g` is prime. Let `L` be a label datum, let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

let `c ∈ ZMod g`, assume `IsCharLab(L,χ,c)`, and let

$$
\chi' : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times.
$$

Then

$$
\operatorname{HasLab}
\bigl(L,\operatorname{detRep} 1(\operatorname{tame}\chi'),X-Cc\bigr)
\iff
\chi'=\chi.
$$

Proof: first compute the action of `eSerC(L,1,X-Cc)` on any vector. By D31 this operator is `zOf(dch χ)`. Using the definition of `actK`, D16 for the lift action, and the coefficient formula for `zOf`, the action on a vector `v` is

$$
\operatorname{ip}(\operatorname{dch}\chi',\operatorname{dch}\chi)\,v.
$$

Forward direction: if `HasLab` holds, there is a nonzero vector in `fixK1` on which this operator is nonzero. Hence the inner product is nonzero. By D26, `dch χ' = dch χ`; evaluating on `GL(Fin 1)` and using D19 gives `χ' = χ`.  
Reverse direction: if `χ'=χ`, the vector `1` is in the fixed subspace by D15, and its image under the operator is `ip(dch χ,dch χ) = 1` by D30, hence nonzero. Thus `HasLab` holds.

---

D33. `GlobalTheory.GLp.Model.isCharLab_unique`

Assume `g` is prime. Let `L` be a label datum, let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

and let `c,c' ∈ ZMod g`. If both `IsCharLab(L,χ,c)` and `IsCharLab(L,χ,c')` hold, then

$$
c=c'.
$$

Proof: by D23 choose a primitive unit `u` with `alg(u)=L.gen(1)`. The defining condition of `IsCharLab` gives

$$
\chi(u)=L.\mathrm{teich}(\operatorname{alg}(c))
$$

and

$$
\chi(u)=L.\mathrm{teich}(\operatorname{alg}(c')).
$$

The nonzero assumptions on `c` and `c'` come from `IsCharLab`. Injectivity of `L.teich` then gives `alg(c)=alg(c')`. Finally, injectivity of the embedding `ZMod g → Fbar g` gives `c=c'`.

---

D34. `GlobalTheory.GLp.Model.isCharLab_exists`

Assume `g` is prime. Let `L` be a label datum and let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times.
$$

Then there exists `c ∈ ZMod g` such that

$$
\operatorname{IsCharLab}(L,\chi,c).
$$

Proof: by D23 choose a unit `u` with `alg(u)=L.gen(1)` and order `g-1`. Define a multiplicative character on `(ZMod g)^×` by sending a unit `w` to `L.teich(alg(w))`. Its value at `u` is a primitive `(g-1)`-st root of unity. Since `χ(u)` is also a `(g-1)`-st root of unity, it is a power of `L.teich(alg(u))`, say `χ(u) = L.teich(alg(u))^m`. Put `c = u^m`. For any `w` with `alg(w)=L.gen(1)`, injectivity forces `w=u`; hence the defining condition of `IsCharLab` holds. The nonzero condition is automatic since `u` is a unit.

---

D35. `GlobalTheory.GLp.Model.hasLab_monic`

Assume `g` is prime. Let `n` be a natural number, let `V` be a complex vector space in `Type`, let `π` be a representation of `GL(Fin n, ℚ_[g])` on `V`, and let `f` be a polynomial over `ZMod g`. If

$$
\operatorname{HasLab}(L,\pi,f)
$$

holds, then

$$
f \text{ is monic},\qquad
f.\mathrm{natDegree}=n,\qquad
f.\mathrm{coeff}(0)\ne 0.
$$

Proof: argue by contradiction. If the triple `(f monic, degree n, nonzero constant term)` fails, the reference theorem `eSerC_zero` says `eSerC(L,n,f)=0`. Then `actK π (eSerC(L,n,f)) = 0`. But `HasLab` asserts the existence of a fixed vector on which this operator is nonzero, contradiction.

---

D36. `GlobalTheory.GLp.Model.mapsToInd_of_too_large`

Assume `g` is prime. For arbitrary characters

$$
\mu,\mu',\nu_1,\nu_2 : \mathbb Q_{[g]}^{\times} \to \mathbb C^\times,
$$

the relation

$$
\operatorname{MapsToInd}
\bigl(\operatorname{detRep} 1 \mu\bigr)
\,1\,1\,
\bigl(\operatorname{detRep} 1 \mu'\bigr)
\,\nu_1\,\nu_2
$$

holds.

Proof: choose the identity linear map `ℂ → ℂ`, which is nonzero. The required identity is vacuous under the hypotheses on the block decomposition, because the second block has size `1` while the first block also has size `1` and the total size is `1`. More concretely, the imposed condition on the lower-right `1 × 1` block forces its entry to be `0`, contradicting that the block is an invertible `GL(Fin 1)` matrix. Thus the defining implication is true.

---

D37. `GlobalTheory.GLp.Model.actTop_tame`

Assume `g` is prime. Let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times,
$$

let `x ∈ Gn(g,1)`, and let `v ∈ ℂ`. Then

$$
\operatorname{actTop}
\bigl(\operatorname{detRep} 2(\operatorname{tame}\chi)\bigr)
\,1\,1\,
\bigl(\text{the basis element at }x\bigr)
\,v
=
(\operatorname{dch}\chi)(x)\,v.
$$

Equivalently,

$$
\operatorname{actTop}
\bigl(\operatorname{detRep} 2(\operatorname{tame}\chi)\bigr)
\,1\,1\,
\operatorname{single}(x,1)\,v
=
(\operatorname{dch}\chi)(x)\,v.
$$

Proof: unfold `actTop` as the finite sum over `Gn(g,1)` of coefficients of `single(x,1)` times the action of `lift (blk 1 1 2 y 1)`. The coefficient is `1` only at `y=x`. Use D16 to compute the lift action and D20 to compute the determinant of the block matrix. The determinant of the `1` in the first block is `1`, and the determinant of `y` contributes `dch χ(y)`.

---

D38. `GlobalTheory.GLp.Model.hasLab_inhabited`

Assume `g` is prime. Let

$$
\chi : (\mathbb Z/g\mathbb Z)^\times \to \mathbb C^\times.
$$

Then there exists a polynomial `f` over `ZMod g` such that

$$
\operatorname{HasLab}
\bigl(\text{the canonical label datum } \texttt{GLq.Model.datum } g,
\operatorname{detRep} 1(\operatorname{tame}\chi), f\bigr)
$$

holds.

Proof: use D34, `isCharLab_exists`, applied to the canonical label datum `GLq.Model.datum g` and the character `χ`, to obtain `c` with `IsCharLab(L,χ,c)`. Then D32, `hasLab_tame`, with `χ' = χ` gives

$$
\operatorname{HasLab}(L,\operatorname{detRep} 1(\operatorname{tame}\chi),X-Cc).
$$

Thus `f = X-Cc` is a witness.
