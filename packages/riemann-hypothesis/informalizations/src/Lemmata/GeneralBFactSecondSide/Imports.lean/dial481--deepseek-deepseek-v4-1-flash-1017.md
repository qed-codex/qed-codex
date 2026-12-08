---
module: "src/Lemmata/GeneralBFactSecondSide/Imports.lean"
declarations: ["Bl.general_b_fact_second'''''.goal1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2aaca55423664a1eb0f9675eac389cd26b827cdf1254b5ba469985c37cee3a71", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lies in the namespace `Bl.general_b_fact_second'''''`. It contains exactly one declaration, the theorem listed below. There are no definitions, structures, classes, instances, or local notation introduced by the module, and no declaration is marked noncomputable.

The theorem is quantified over two types `K` and `V`, both in `Type` in the sense of universe 0. The type `K` is equipped, in order, with a field structure, a number-field structure, and a star-ring structure. The type `V` is equipped, in order, with an additive commutative group structure, a module structure over `K`, a module structure over the ring of integers `NumberField.RingOfIntegers K`, and an `IsScalarTower` structure for the scalar actions `NumberField.RingOfIntegers K → K → V`.

The parameters `K` and `V` are implicit in the Lean statement, as are all typeclass assumptions. The submodule `M`, the lattice hypothesis, and the vector `x` are explicit arguments. The integer scalar action written below as `n • x` for `n : ℤ` is the canonical action coming from the additive commutative group structure on `V`.

## D1. `Bl.general_b_fact_second'''''.goal1`

Let `R_K` denote `NumberField.RingOfIntegers K`. The theorem states:

For every type `K` in `Type` with field, number-field, and star-ring structures, and every type `V` in `Type` with additive commutative group structure, `K`-module structure, `R_K`-module structure, and scalar-tower structure `R_K → K → V`, for every `R_K`-submodule `M` of `V`, if `Submodule.IsLattice K M` holds, then for every `x : V` there exists an integer `n : ℤ` such that `n ≠ 0` and `n • x ∈ M`.

The hypothesis `Submodule.IsLattice K M` is used in the proof through its projection `span_eq_top`, which says that the `K`-linear span of the underlying set of `M` is the whole module `V`.

Proof description:

1. From the lattice hypothesis, the proof obtains that the `K`-linear span of `M` is all of `V` using `hM.span_eq_top`. Therefore every `x : V` belongs to the `K`-span of `M`.

2. The proof applies `Submodule.span_induction` to this membership, proving for each element `y` in the span the assertion that there exists a nonzero integer `n` with `n • y ∈ M`.

3. For a generator `y ∈ M`, the proof chooses `n = 1`. Then `1 ≠ 0`, and `1 • y = y ∈ M`. This uses `one_ne_zero`.

4. For the zero element, the proof again chooses `n = 1`. Then `1 ≠ 0`, and `1 • 0 = 0 ∈ M`.

5. For the addition case, suppose the assertion holds for `y` and `z`, with witnesses `a` and `b`: `a ≠ 0`, `b ≠ 0`, `a • y ∈ M`, and `b • z ∈ M`. The proof chooses `n = a * b`. Nonzeroness follows from `mul_ne_zero`. The identity
   

$$
(a b)\bullet (y+z)= b\bullet(a\bullet y)+a\bullet(b\bullet z)
$$

   is obtained using `mul_comm`, `mul_smul`, and `smul_add`. Since `M` is a submodule, it is closed under integer scalar multiplication and addition, so both summands lie in `M` by `zsmul_mem`, and their sum lies in `M` by `Submodule.add_mem`.

6. For the scalar case, suppose the assertion holds for `y` with witness `a`: `a ≠ 0` and `a • y ∈ M`, and let `c : K`. The proof uses that `K` is a number field: every element of `K` is algebraic over `ℚ`, and hence has a nonzero integral multiple which is integral over `ℤ`. More precisely, it uses `IsFractionRing.isAlgebraic_iff`, `IsAlgebraic.of_finite`, and `exists_integral_multiple` to obtain a nonzero integer `d` such that `d • c` is integral over `ℤ`. This integral element is regarded as an element `w` of `R_K = NumberField.RingOfIntegers K`. The proof records that the image of `w` in `K` is `d • c`, using `zsmul_eq_mul`.

   It then chooses `n = d * a`. This is nonzero by `mul_ne_zero`. The key equality
   

$$
(d a)\bullet(c\bullet y)= w\bullet(a\bullet y)
$$

   is proved using the scalar tower via `algebraMap_smul`, the identification of the image of `w` with `d • c`, compatibility of integer and field scalar actions via `Int.cast_smul_eq_zsmul`, and `smul_smul`, followed by ring normalization in `K`. Since `a • y ∈ M` and `M` is an `R_K`-submodule, `w • (a • y) ∈ M` by `Submodule.smul_mem`. Thus `(d a) • (c • y) ∈ M`.

7. The induction over the `K`-span is now complete, giving the required nonzero integer multiple of every `x : V` in `M`.
