---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Stabstd.lean"
declarations: ["Formalism.UG.P.stabilizer_standard_lattice"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c1c360378577ff3f14e65a33aa9a1bb5b453f043e44c55e60832577ce916ebb4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 3, "verified": 1, "wrong": 1}
---

# Setting

The module is placed in a `noncomputable section`, inside the namespace `Formalism.UG.P`, and it opens the `Matrix` namespace. It introduces no new definitions, structures, classes, or instances; the listed declarations are all theorems.

The ambient section variables are:

- `A` and `R`, each a type in `Type`, with `[CommRing A]`, `[CommRing R]`, and `[Algebra R A]`;
- `n`, a type in `Type`, with `[Fintype n]` and `[DecidableEq n]`.

For each theorem below I state the assumptions that actually occur in its statement. In particular, D1 needs no finiteness of `n`; D2 needs only `[Fintype n]` for matrix-vector multiplication; D3 and D4 use `GL`, hence need both `[Fintype n]` and `[DecidableEq n]`. D4 does not need the algebra structure `[Algebra R A]` in its statement.

Notation used below: `GL n A` is the group of invertible `n × n` matrices over `A`; for a unit `g` in `GL n A`, write `[g]` for its underlying matrix. For a matrix `M` and a vector `x`, write `M x` for matrix-vector multiplication. If `φ : R →+* A` is a ring homomorphism, write `φ(M)` for entrywise application of `φ` to a matrix `M`. Let `ι = algebraMap R A`. The reference standard lattice is

$$
\Lambda=\operatorname{stdLat}_{n,A}(R)\subseteq n\to A.
$$

---

## D1. `Formalism.UG.P.mem_stdLat_iff'`

Let `A` and `R` be commutative rings with `A` an `R`-algebra, let `n` be a type, and let `x : n → A`. The theorem states

$$
x\in \Lambda
\iff
\forall i:n,\quad x_i\in \operatorname{range}(\iota),
$$

where $\iota=\operatorname{algebraMap} R A$. Equivalently, a vector belongs to the standard lattice exactly when every one of its coordinates lies in the image of `R` in `A`.

The proof unfolds `stdLat`, `Submodule.mem_pi`, and the range of the algebra linear map, then simplifies. It uses only the definitions and no earlier result from this module.

---

## D2. `Formalism.UG.P.map_mulVec_mem_stdLat`

Let `A` and `R` be commutative rings with `A` an `R`-algebra, let `n` be a finite type, let `M` be an `n × n` matrix over `R`, let `x : n → A`, and assume

$$
x\in \Lambda.
$$

Then

$$
\iota(M)\,x\in \Lambda,
$$

where $\iota=\operatorname{algebraMap} R A$ and $\iota(M)$ is the matrix over `A` obtained by applying `ι` entrywise to `M`.

The proof uses D1. From `x ∈ Λ`, choose for each coordinate `j` an element `y_j ∈ R` with `x_j = ι(y_j)`. Thus `x` is the coordinatewise `ι`-image of the vector `y`. For each coordinate `i`, the `i`-th coordinate of `ι(M)x` is

$$
\sum_j \iota(M_{ij})\,x_j
=
\sum_j \iota(M_{ij})\,\iota(y_j)
=
\iota\!\left(\sum_j M_{ij}y_j\right),
$$

which lies in the range of `ι`. Applying D1 in the reverse direction shows `ι(M)x ∈ Λ`. The calculation uses additivity and multiplicativity of `ι`.

---

## D3. `Formalism.UG.P.entries_mem_of_mem_stabGL`

Let `A` and `R` be commutative rings with `A` an `R`-algebra, let `n` be a finite type with decidable equality, let `h ∈ GL n A`, assume

$$
h\in \operatorname{stabGL}(\Lambda),
$$

and let `i j : n`. Then

$$
[h]_{ij}\in \operatorname{range}(\iota),
$$

where $\iota=\operatorname{algebraMap} R A$.

The proof uses D1. Let `e_j` be the standard vector with coordinate `1` at `j` and `0` elsewhere. By D1, `e_j ∈ Λ`: its `j`-th coordinate is `1 = ι(1)`, and all other coordinates are `0 = ι(0)`. Since `h` stabilizes `Λ`, the vector `h e_j` also lies in `Λ`. Applying D1 to `h e_j`, every coordinate of `h e_j` lies in the range of `ι`. But the `i`-th coordinate is

$$
(h e_j)_i=\sum_k [h]_{ik}(e_j)_k=[h]_{ij}.
$$

Hence `[h]_{ij}` lies in the range of `ι`.

---

## D4. `Formalism.UG.P.coe_bc`

Let `A` and `R` be commutative rings, let `n` be a finite type with decidable equality, let `φ : R →+* A` be a ring homomorphism, and let `u ∈ GL n R`. Then the underlying matrix of the base-changed unit `bc φ u` is the entrywise `φ`-image of the underlying matrix of `u`:

$$
[\operatorname{bc}_\varphi(u)]=\varphi([u]).
$$

This is an equality of `n × n` matrices over `A`. The statement does not require an `R`-algebra structure on `A`. The proof is definitional: `bc` is defined by applying the entrywise matrix map induced by `φ` to the underlying unit, so the coercion to matrices is exactly the stated entrywise map.

---

## D5. `Formalism.UG.P.stabilizer_standard_lattice`

The theorem has no outer parameters in its statement. It proves the proposition `Formalism.UG.StabStd`, which says:

For all types `A` and `R` in `Type`, with `[CommRing A]`, `[CommRing R]`, and `[Algebra R A]`, for every type `n` in `Type` with `[Fintype n]` and `[DecidableEq n]`, if

$$
\operatorname{algebraMap} R A : R\to A
$$

is injective, then

$$
\operatorname{stabGL}(\operatorname{stdLat}_{n,A}(R))
=
\operatorname{range}\bigl(\operatorname{bc}_{\operatorname{algebraMap} R A}\bigr)
$$

as subgroups of `GL n A`.

The proof proves equality of subgroups by extensionality, taking an arbitrary `g ∈ GL n A` and proving both inclusions.

Forward inclusion: assume `g ∈ stabGL(Λ)`. Since the stabilizer is a subgroup, also `g⁻¹ ∈ stabGL(Λ)`. Apply D3 to `g` and to `g⁻¹` to obtain, for all `i j : n`, elements `r_{ij}, r'_{ij} ∈ R` such that

$$
[g]_{ij}=\iota(r_{ij}),\qquad [g^{-1}]_{ij}=\iota(r'_{ij}),
$$

where $\iota=\operatorname{algebraMap} R A$. Let `M = (r_{ij})` and `M' = (r'_{ij})` be the corresponding `n × n` matrices over `R`. Then `ι(M)=[g]` and `ι(M')=[g^{-1}]`.

Because `ι` is injective, the entrywise map on matrices induced by `ι` is injective. To prove `M M' = 1`, it suffices to prove `ι(M M') = 1`. But

$$
\iota(M M')=\iota(M)\iota(M')=[g][g^{-1}]=1.
$$

Similarly `M' M = 1` because

$$
\iota(M' M)=\iota(M')\iota(M)=[g^{-1}][g]=1.
$$

Thus `M` is an invertible matrix over `R` with inverse `M'`, so `M ∈ GL n R`. By D4, the underlying matrix of `bc_ι(M)` is `ι(M)=[g]`, hence `bc_ι(M)=g`. Therefore `g` lies in the range of `bc_ι`.

Reverse inclusion: assume `g = bc_ι(u)` for some `u ∈ GL n R`. We must show `g ∈ stabGL(Λ)`, i.e. for every `x : n → A`,

$$
x\in \Lambda \iff g x\in \Lambda.
$$

If `x ∈ Λ`, apply D2 to the underlying matrix of `u`. This gives `ι([u])x ∈ Λ`. By D4 this vector is `g x`, so `g x ∈ Λ`.

Conversely, assume `g x ∈ Λ`. Apply D2 to the underlying matrix of `u⁻¹` and the vector `g x`, obtaining

$$
\iota([u^{-1}])\,(g x)\in \Lambda.
$$

Since `g x = ι([u])x`, this vector equals

$$
\iota([u^{-1}])\iota([u])\,x
=
\iota([u^{-1}][u])\,x
=
\iota(1)\,x
=
x.
$$

Hence `x ∈ Λ`. Thus `g` stabilizes `Λ`, proving the reverse inclusion.

The proof uses D3 in the forward inclusion and D2 together with D4 in the reverse inclusion; D1 is used indirectly through D2 and D3.
