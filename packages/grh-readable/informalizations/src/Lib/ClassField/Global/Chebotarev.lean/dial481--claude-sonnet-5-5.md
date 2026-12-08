---
module: "src/Lib/ClassField/Global/Chebotarev.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8f876e74d1bb5e749c33310af9f64435a6a40cc1f7b583314b19af329918bcfa", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

- The module sits in the namespace `New`, and `New`, `QuotientGroup`, `Subgroup`, `New.QZChar` and `Nat` are opened. No notation is introduced.
- `Ω` is `New.Ω`, a fixed algebraic closure of ℚ. It is a field of characteristic zero, algebraically closed, and algebraic over ℚ. It lies in `Type`.
- `FinPlace K` is the set of nonzero prime ideals of the ring of integers of a number field `K`. For a place `v`, `v.q` is the absolute norm of the prime ideal.
- `ClosurePlace` is the type of valuation subrings of `Ω`.
- `Gal(Ω/K)` is the Galois group of `Ω` over `K` with its Krull topology. When `Ω` is an algebra over `K`, `Ω` is an algebraic closure of `K`, hence Galois over it. So `New.instIsProGaloisAlgEquivOfIsGalois` makes `Gal(Ω/K)` an instance of `New.IsProGalois` over `K` and `Ω`, and it acts on `Ω` as a group of ring automorphisms.
- The field `K` in the theorem lies in `Type`, not in an arbitrary universe.
- Nothing in the module is marked noncomputable. The only declaration is a theorem.

## D1. `New.chebotarev`

**Statement.** Let `K : Type` be a field that is a number field, and let `Ω` be an `K`-algebra (this is the embedding of `K` in `Ω`). Let `W ⊆ Gal(Ω/K)` be a set with:

- `hW`: `W` is open;
- `hW_ne`: `W` is nonempty.

Let `S` be a set of finite places of `K` with `hS`: `S` is finite. Then there exist:

- a finite place `v` of `K` with `v ∉ S` and `v.q` prime;
- a valuation subring `A` of `Ω` with `New.IsPlaceOver A v`;
- an element `σ ∈ W` such that `New.IsFrob A v.q σ`;
- and for every `τ ∈ Gal(Ω/K)`: if `New.IsFrob A v.q τ` then `τ ∈ W`.

In words, outside any finite set of places there is a degree-one place `v`, with prime residue cardinality, and a place `A` over it. Every Frobenius element at `A` lies in `W`, and at least one Frobenius element exists.

**Proof.**

1. **Choosing `g` and `U`.**
   - Pick `g ∈ W`.
   - The set `{x | g x ∈ W}` is open, being the preimage of `W` under left multiplication by `g`, and it contains `1`.
   - By `ProfiniteGrp.exist_openNormalSubgroup_sub_open_nhds_of_one` there is an open normal subgroup `U` of `Gal(Ω/K)` with `g x ∈ W` for all `x ∈ U`.

2. **The subgroup `H` and the field `L`.**
   - Set `H = ⟨g⟩ ⊔ U`. It is open because it contains the open subgroup `U`.
   - Let `L = New.fixedFieldOf H`. It is a number field, finite over `K`, by `New.finiteDimensional_fixedFieldOf` and the number-field instance for fixed fields.
   - Since `H` is closed, `H` acts as a pro-Galois group over `L` by `New.instIsProGaloisSubtypeMemSubgroupIntermediateFieldFixedFieldOf`.
   - Let `g'` denote `g` viewed as an element of `H`.

3. **The quotient `H/(U ∩ H)` is cyclic.**
   - The quotient of `⟨g⟩` by `U` intersected with `⟨g⟩` is cyclic, as a quotient of a cyclic group.
   - The second isomorphism theorem, `quotientInfEquivProdNormalQuotient`, identifies it with `H ⧸ (U.subgroupOf H)`.

4. **The character `χ`.**
   - `U.subgroupOf H` is an open normal subgroup of `H`.
   - Apply `New.QZChar.exists_ker_eq_of_isCyclic`. It gives a continuous character `χ : H → ℚ/ℤ` with `ker χ = U.subgroupOf H`.

5. **The idele `a`.**
   - By `New.artinMap_surjective` for `H` over `L`, there is a finite idele `a ∈ (𝔸f L)ˣ` with `artinMap H a` equal to the class of `g'` in the topological abelianisation of `H`.

6. **An open subgroup of ideles.**
   - The kernel of `abelianLift χ ∘ artinMap H` is open. This follows from `New.QZChar.continuous_iff_forall_isOpen_ker_comp` applied to `New.continuous_artinMap`.
   - It contains the principal ideles of totally positive elements `x` of `L`ˣ, by `New.artinMap_principalIdele_eq_one_of_isTotallyPositive`.

7. **Frequent places of `L`.**
   - Apply `New.frequently_prime_uniformizer_div_mem_of_adeleNorm_mem` with base field `L`, the above kernel as the open subgroup, and the element `a⁻¹`.
   - The extension supplied is the Galois extension of `L` over which `ker χ` is the Galois group, so that `New.IsProGalois (ker χ) _ Ω` holds.
   - The norm hypothesis is `New.abelianLift_artinMap_adeleNorm`.
   - The conclusion is that there are infinitely many places `w` of `L`, in the cofinite filter's sense, with `w.q` prime and `locIdele w (uniformizer w) / a⁻¹` in the kernel.

8. **Cofinitely many good places of `L`.**
   - By `New.finite_ramified` applied to the open subgroup `U`, for cofinitely many places `v` of `K` every place `A` of `Ω` over `v` has inertia group contained in `U`.
   - The finite set `S` is also avoided cofinitely.
   - Transport both statements to places of `L` by `New.tendsto_place_comap_cofinite` for `algebraMap K L`. Hence for cofinitely many `w` of `L`: `w.below K ∉ S`, and every `A` over `w.below K` has inertia group inside `U`.

9. **Choosing `w`.** Combine steps 7 and 8, using that a frequently-true property meets a cofinitely-true one. Take a place `w` of `L` with:
   - `w.q` prime;
   - `locIdele w (uniformizer w) / a⁻¹` in the kernel;
   - `w.below K ∉ S`;
   - the inertia-group-in-`U` property of step 8.

10. **The place `A`.**
    - Let `A = placeOver w`. By `New.FinPlace.isPlaceOver_placeOver` it lies over `w`.
    - By `New.IsPlaceOver.isPlaceOver_below` it lies over `w.below K`.

11. **Degree one.**
    - `(w.below K).q ^ inertiaDeg = w.q`, by `absNorm_pow_inertiaDeg`.
    - Since `w.q` is prime, `Nat.Prime.eq_one_of_pow` forces the exponent to be 1. Hence `w.q = (w.below K).q`, and `(w.below K).q` is prime.

12. **A Frobenius element in `H`.**
    - `New.IsPlaceOver.exists_isFrob_localArtin_eq_inv`, with `Γ = H` and `New.v_uniformizer w`, gives `σ ∈ H` with `New.IsFrob (placeOver w) w.q σ` and `localArtin (uniformizer w) = σ⁻¹`.
    - By `New.IsPlaceOver.artinAt_eq_of_localArtin_eq`, `artinAt H w (uniformizer w) = σ⁻¹` in the abelianisation.

13. **Comparing `σ` with `g`.**
    - The kernel condition from step 9, together with `artinMap H a = [g']` and `artinMap_locIdele`, yields `χ σ = χ g'`.
    - So `g'⁻¹σ ∈ ker χ = U.subgroupOf H`. In particular `g⁻¹σ ∈ U`.

14. **Transferring Frobenius to `Gal(Ω/K)`.**
    - Rewrite `w.q` as `(w.below K).q`.
    - The action of `H` on `Ω` is the restriction of the action of `Gal(Ω/K)`. So `σ`, viewed in `Gal(Ω/K)`, satisfies `IsFrob (placeOver w) (w.below K).q σ`.

15. **Every Frobenius lies in `W`.**
    - Let `τ ∈ Gal(Ω/K)` satisfy `IsFrob (placeOver w) (w.below K).q τ`.
    - By `New.IsFrob.inv_mul_mem_inertiaGroup`, `σ⁻¹τ` lies in the inertia group of `placeOver w`.
    - By step 8 applied to `A = placeOver w`, `σ⁻¹τ ∈ U`.
    - Since `g⁻¹σ ∈ U`, the product `(g⁻¹σ)(σ⁻¹τ) = g⁻¹τ` lies in `U`.
    - By the choice of `U`, `g · (g⁻¹τ) = τ ∈ W`.

16. **Conclusion.** Take `v = w.below K`, `A = placeOver w`, and the element `σ` of `Gal(Ω/K)`.
    - `v ∉ S` by step 9.
    - `v.q` is prime by step 11.
    - `A` lies over `v` by step 10.
    - `σ` is a Frobenius at `A` by step 14, and `σ ∈ W` by step 15 applied to `τ = σ`.
    - Every Frobenius at `A` lies in `W` by step 15.
