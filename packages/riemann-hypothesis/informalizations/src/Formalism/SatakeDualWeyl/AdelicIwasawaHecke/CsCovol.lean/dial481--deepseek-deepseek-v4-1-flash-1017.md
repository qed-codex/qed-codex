---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsCovol.lean"
declarations: ["Formalism.UG.P.csCovol_sq_eq_det_gram", "Formalism.UG.P.csCovol_int_mult", "Formalism.UG.P.csCovol_mem_zmap", "Formalism.UG.P.covolume_of_dual_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6ecb42e51708b5cc2348348c8ce96a98fd7ecfb44d60d2eaf2b0435a05c04af4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 4, "verified": 4, "wrong": 0}
---

# Setting

The module is a `noncomputable` section. It opens `Module`, `NumberField`, and `Matrix`, and all declarations below live in the namespace `Formalism.UG.P`. The notation `𝓞 K` means the ring of integers of the number field `K`; `discr K` is its integer discriminant; `Algebra.trace ℚ K` is the field trace from `K` to `ℚ`. For a natural number `N`, `EuclideanSpace ℝ (Fin N)` is real Euclidean space of dimension `N`, with inner product `inner ℝ`. The declarations use `ZLattice.covolume`, `Formalism.HermitianLatticesTheory.zmap`, and `Formalism.HermitianLatticesTheory.dual` as in the reference material.

The main section fixes type variables `K` and `V` in Lean’s `Type` (universe `0`, not arbitrary universes), with assumptions that `K` is a field, a number field, and a star ring; that `V` is an additive commutative group and a module over `K` and over `𝓞 K`; and that the scalar tower `𝓞 K → K → V` is compatible. It also fixes a star-sesquilinear form

$$
h : V \to V \to K
$$

which is conjugate-linear in the first variable and linear in the second, a natural number `N`, and an additive homomorphism

$$
\iota : V \to \mathbb R^N.
$$

The theorem D5 does not use `h` in its statement; D6 and D7 do.

---

## D1. `Formalism.UG.P.csCovol_sq_eq_det_gram`

Let `N` be a natural number, and let `L` be a ℤ-submodule of the Euclidean space `ℝ^N`. Assume `L` has a discrete topology and is an `ℝ`-lattice in the sense of `IsZLattice ℝ L`. Let `b` be a ℤ-basis of `L` indexed by `Fin N`. Then

$$
\operatorname{covolume}(L)^2
=
\det\!\left(\operatorname{inner}_{\mathbb R}(b_i,b_j)\right)_{i,j\in \mathrm{Fin}(N)}.
$$

Here the matrix on the right is over `ℝ`, and `b_i` is the element of `ℝ^N` corresponding to the basis element.

Proof: Let `b₀` be the standard orthonormal basis of `ℝ^N`. Use the covolume formula
`ZLattice.covolume_eq_det_mul_measureReal` with the two bases `b` and `b₀`. The fundamental domain of the standard basis has real volume `1`; this follows from `ZSpan.fundamentalDomain_ae_parallelepiped` and `OrthonormalBasis.volume_parallelepiped`. Thus the covolume equals the absolute value of the determinant of the coordinate matrix of `b` relative to `b₀`. Squaring removes the absolute value. The Gram matrix of the `b_i` is the transpose of that coordinate matrix multiplied by itself. Taking determinants and using multiplicativity and transpose-invariance of determinant gives the stated identity.

---

## D2. `Formalism.UG.P.csCovol_det_le`

Let `N` be a natural number, let `G` be an `N × N` matrix over `ℚ`, and assume `0 < det G`. Let `D` be a nonzero integer. Let `P` be an `N × N` matrix over `ℤ`, and assume

$$
G \cdot P_{\mathbb Q} = D\,I_N
$$

where `P_{\mathbb Q}` is `P` with entries cast to `ℚ`, and `I_N` is the identity matrix. Then

$$
\det G \le |D|^N
$$

in `ℚ`.

Proof: Take determinants of the matrix identity. The determinant of `D I_N` is `D^N`, and the determinant of `P_{\mathbb Q}` is the cast to `ℚ` of the integer determinant of `P`. If `det P` were zero, then the right-hand side would be zero, contradicting `D ≠ 0`; hence `det P` is a nonzero integer, so `|det P| ≥ 1`. Taking absolute values in the determinant identity gives

$$
(\det G)\,|\det P| = |D|^N,
$$

using `det G > 0`. Since `|\det P| ≥ 1`, it follows that

$$
\det G \le (\det G)|\det P| = |D|^N.
$$

---

## D3. `Formalism.UG.P.csCovol_int_mult`

Let `K` be a number field and let `e ∈ 𝓞 K` with `e ≠ 0`. Then there exist a nonzero integer `n` and an element `c ∈ 𝓞 K` such that

$$
\operatorname{algebraMap}_{\mathbb Z,\mathfrak O_K}(n) = c e.
$$

Here the left side is the canonical image of the integer `n` in the ring of integers.

Proof: Apply `Algebra.dvd_algebraMap_intNorm_self` to `e`, which shows that the image of the integer norm `Algebra.intNorm ℤ (𝓞 K) e` is divisible by `e`. This gives the element `c`. The integer norm is nonzero because `e ≠ 0`, using `Algebra.intNorm_ne_zero`. Taking `n` to be that integer norm gives the required equality, with commutativity of multiplication in `𝓞 K` used to match the order.

---

## D4. `Formalism.UG.P.csCovol_discr_mul`

Let `K` be a number field and let `z ∈ K`. Assume that for every `a ∈ 𝓞 K`,

$$
\operatorname{trace}_{K/\mathbb Q}(a z) \in \operatorname{range}(\mathbb Z \to \mathbb Q),
$$

where `a` is viewed in `K`. Then

$$
(\operatorname{discr} K) z \in \operatorname{range}(\mathfrak O_K \to K),
$$

where `discr K` is first viewed as a rational number and then as an element of `K`.

Proof: The hypothesis says exactly that `z` lies in the trace dual of the unit submodule of `K` over `𝓞 K`: use `Submodule.mem_traceDual` and `Submodule.mem_one` to translate the condition. The element `1` lies in that unit submodule. Applying `isIntegral_discr_mul_of_mem_traceDual` with the integral basis `NumberField.integralBasis K`, whose basis elements are integral by `NumberField.RingOfIntegers.isIntegral_coe`, shows that `(discr K) z` is integral over `ℤ`. Rewriting the discriminant cast and the scalar action identifies this integral element with the product in the statement. Hence it lies in the image of the ring of integers.

---

## D5. `Formalism.UG.P.csCovol_mem_zmap`

Let `K` and `V` satisfy the ambient hypotheses, let `N` be a natural number, let

$$
\iota : V \to \mathbb R^N
$$

be additive, let `M` be an `𝓞 K`-submodule of `V`, and let `v ∈ ℝ^N`. Then

$$
v \in \operatorname{zmap}(\iota,M)
\iff
\exists y \in M,\ \iota(y)=v.
$$

The form `h` from the ambient section is not a parameter of this theorem because it does not occur in the statement.

Proof: This is just the definition of `Formalism.HermitianLatticesTheory.zmap`: it is the integer submodule obtained from the image under `ι` of the additive subgroup underlying `M`. Membership in that image is exactly the existence of a preimage in `M`.

---

## D6. `Formalism.UG.P.csCovol_expand`

Let `h` be the ambient star-sesquilinear form, let `N` be a natural number, and let `ι : V → ℝ^N` be additive. Assume

$$
\operatorname{inner}_{\mathbb R}(\iota x,\iota y)
=
\operatorname{trace}_{K/\mathbb Q}(h(x,y))
$$

for all `x,y ∈ V`, where the rational trace is cast to `ℝ`. Let `M` be an `𝓞 K`-submodule of `V`, let `b` be a ℤ-basis of `zmap(ι,M)` indexed by `Fin N`, let `m : Fin N → V`, and assume

$$
\iota(m_i)=b_i
$$

for every `i`. Finally let `z ∈ M`. Then there exists a function

$$
a : \operatorname{Fin} N \to \mathbb Z
$$

such that for every `w ∈ V`,

$$
\operatorname{trace}_{K/\mathbb Q}(h(w,z))
=
\sum_j (a_j:\mathbb Q)\operatorname{trace}_{K/\mathbb Q}(h(w,m_j)),
$$

and also

$$
\operatorname{trace}_{K/\mathbb Q}(h(z,w))
=
\sum_j (a_j:\mathbb Q)\operatorname{trace}_{K/\mathbb Q}(h(m_j,w)).
$$

Proof: Since `z ∈ M`, the vector `ι z` lies in `zmap(ι,M)`. Express it in the ℤ-basis `b`:

$$
\iota z = \sum_j a_j b_j,
\qquad
a_j = b.\mathrm{repr}(\iota z)_j \in \mathbb Z.
$$

Using the lifts `m_j` with `ι(m_j)=b_j`, this becomes `ι z = Σ_j a_j ι(m_j)`. For the first identity, compute

$$
\operatorname{inner}(\iota w,\iota z)
=
\sum_j a_j \operatorname{inner}(\iota w,\iota m_j).
$$

The hypothesis identifying inner products with traces turns this into the first stated trace equality. For the second identity, compute instead

$$
\operatorname{inner}(\iota z,\iota w)
=
\sum_j a_j \operatorname{inner}(\iota m_j,\iota w),
$$

using linearity in the first argument and integer scalar multiplication. The resulting equality is first obtained in `ℝ`; since both sides are casts of rational numbers, it is promoted to an equality in `ℚ`.

---

## D7. `Formalism.UG.P.csCovol_column`

Let `h`, `N`, `ι`, `M`, `b`, `m`, and the hypothesis

$$
\operatorname{inner}(\iota x,\iota y)
=
\operatorname{trace}_{K/\mathbb Q}(h(x,y))
$$

be as in D6. Let `e ∈ 𝓞 K`. Assume that for every `x ∈ dual(h,M)`,

$$
(e:K)\,x \in M.
$$

Let `n ∈ ℤ` and `c ∈ 𝓞 K` satisfy

$$
\operatorname{algebraMap}_{\mathbb Z,\mathfrak O_K}(n)=c e.
$$

Let `G` be the rational matrix

$$
G_{ik}
=
\operatorname{trace}_{K/\mathbb Q}(h(m_i,m_k)),
\qquad i,k\in \operatorname{Fin}N,
$$

and assume `det G ≠ 0`. For each `j ∈ Fin N`, there exists a function

$$
a : \operatorname{Fin}N \to \mathbb Z
$$

such that

$$
G\, (a_k:\mathbb Q)_{k}
=
\bigl(n\cdot \operatorname{discr} K:\mathbb Q\bigr)\, e_j,
$$

where `e_j` is the standard basis vector with `1` in position `j` and `0` elsewhere.

Proof: Since `G` has nonzero determinant, it is invertible over `ℚ`. For fixed `j`, let

$$
c = G^{-1}e_j \in \mathbb Q^N,
$$

so that `G c = e_j`. Define

$$
x = \sum_k (c_k:K)\, m_k \in V.
$$

By linearity of `h` in its second variable and the definition of `G`, one obtains

$$
\operatorname{trace}_{K/\mathbb Q}(h(m_i,x))
=
(Gc)_i
=
\delta_{ij}
$$

for every `i`.

Next, one shows that for every `w ∈ M`,

$$
(\operatorname{discr} K)\,h(w,x)
$$

lies in the image of `𝓞 K` in `K`. For `a ∈ 𝓞 K`, let `a'` be the algebraic integer `star(a)` viewed in `𝓞 K`. Since `a' w ∈ M`, apply D6 to the element `a' w`. Evaluating the second expansion from D6 at `x` gives an integer value for

$$
\operatorname{trace}(h(a'w,x)).
$$

Using semilinearity of `h`, this equals

$$
\operatorname{trace}(a\,h(w,x)).
$$

Thus the hypothesis of D4 is satisfied for `z = h(w,x)`, and D4 gives the claim.

It follows that

$$
(\operatorname{discr} K)\,x \in \operatorname{dual}(h,M),
$$

because for every `w ∈ M`, the value `h(w,(\operatorname{discr} K)x)` is `(\operatorname{discr} K)h(w,x)`, which lies in the unit submodule. Applying the assumed dual condition gives

$$
(e:K)(\operatorname{discr} K)x \in M.
$$

Multiplying by `c` and using `\operatorname{algebraMap}(n)=ce` yields

$$
(n\operatorname{discr} K)\,x \in M.
$$

Now apply D6 to this element of `M`, obtaining integer coefficients `a_k`. Evaluating the resulting expansion at `m_i` gives

$$
\operatorname{trace}(h(m_i,(n\operatorname{discr} K)x))
=
\sum_k a_k \operatorname{trace}(h(m_i,m_k)).
$$

The left side is `(n\operatorname{discr} K)\delta_{ij}`, while the right side is the `i`-th entry of `G a`. Hence

$$
G a = (n\operatorname{discr} K)e_j
$$

over `ℚ`, as required.

---

## D8. `Formalism.UG.P.covolume_of_dual_holds`

This theorem has no explicit parameters. It asserts the proposition

$$
\texttt{Formalism.UG.CS.CovolOfDual}.
$$

Thus it proves the covolume bound for lattices whose dual is scaled into the lattice, in the precise quantified form given by that reference proposition.

Proof: Introduce the quantified data from `Formalism.UG.CS.CovolOfDual`: a number field `K`, a finite-dimensional `K`-vector space `V` with the stated module and scalar-tower structure, a star-sesquilinear form `h` which is symmetric and positive definite in the trace sense, an embedding `ι : V → ℝ^N` preserving the inner product through the trace form, and a nonzero `e ∈ 𝓞 K`.

Use D3 to choose a nonzero integer `n` and `c ∈ 𝓞 K` with

$$
\operatorname{algebraMap}(n)=c e.
$$

Set

$$
D = n\cdot \operatorname{discr} K.
$$

This is nonzero because `n ≠ 0` and the discriminant of a number field is nonzero. Choose the constant

$$
C=|D|^N
$$

in `ℝ`.

Now let `M` be any `𝓞 K`-submodule of `V` which is a lattice in the relevant sense, and assume the dual-scaling condition: every element of `dual(h,M)` scaled by `e` lies in `M`, together with the required discrete and `IsZLattice` instances for `zmap(ι,M)`. One must show

$$
\operatorname{covolume}(\operatorname{zmap}(\iota,M)) \le C.
$$

First choose a ℤ-basis `b` of `zmap(ι,M)` indexed by `Fin N`. Its rank is `N`: this follows from `ZLattice.rank` and the fact that the real Euclidean space has dimension `N`. For each basis vector `b_i`, use D5 to choose `m_i ∈ M` with `ι(m_i)=b_i`. Define the rational Gram matrix

$$
G_{ik}
=
\operatorname{trace}_{K/\mathbb Q}(h(m_i,m_k)).
$$

By D1 applied to `b`, the square of the covolume of `zmap(ι,M)` equals the determinant of the real Gram matrix of the `b_i`. By the inner-product hypothesis and the choices `ι(m_i)=b_i`, this real Gram matrix is the cast to `ℝ` of `G`. Hence

$$
\operatorname{covolume}(\operatorname{zmap}(\iota,M))^2
=
\det G
$$

as real numbers. Since the covolume is positive, `det G > 0`; in particular `det G ≠ 0`.

For each column index `j`, apply D7 with the given dual-scaling hypothesis, the integers `n`, `c`, the equality from D3, and the nonzero determinant of `G`. This produces an integer vector `a^j` such that

$$
G a^j = D e_j
$$

over `ℚ`. Form the integer matrix `P` whose `j`-th column is `a^j`. Then

$$
G \cdot P_{\mathbb Q} = D I_N.
$$

Apply D2 to obtain

$$
\det G \le |D|^N.
$$

Combining with the identity for the covolume gives

$$
\operatorname{covolume}(\operatorname{zmap}(\iota,M))^2
\le |D|^N.
$$

Finally, since `D` is a nonzero integer, `|D| ≥ 1`, so `|D|^N ≥ 1`. The positivity of the covolume and the square bound imply

$$
\operatorname{covolume}(\operatorname{zmap}(\iota,M))
\le |D|^N
= C.
$$

This proves `Formalism.UG.CS.CovolOfDual`.
