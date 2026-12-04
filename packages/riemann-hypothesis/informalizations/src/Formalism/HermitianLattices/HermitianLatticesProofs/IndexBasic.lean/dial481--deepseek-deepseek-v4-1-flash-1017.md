---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/IndexBasic.lean"
declarations: ["Formalism.HermitianLatticesTheory.indexBasic_smul_locP", "Formalism.HermitianLatticesTheory.indexBasic_len_add", "Formalism.HermitianLatticesTheory.indexBasic_locLen_self", "Formalism.HermitianLatticesTheory.indexBasic_lidx_via", "Formalism.HermitianLatticesTheory.indexBasic_denom", "Formalism.HermitianLatticesTheory.indexBasic_locS_top", "Formalism.HermitianLatticesTheory.indexBasic"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f7fc75696483bc25715321fbc6b2b6d7011f899053c3bb2abd092e62a2ef746b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 2, "verified": 7, "wrong": 1}
---

# Setting

This module is a `noncomputable` section in the namespace `Formalism.HermitianLatticesTheory`; it opens the `Module` namespace. All declarations listed are theorems; there are no definitions, structures, or classes in the module itself.

The first section, `Fin`, has universe-polymorphic types `R` and `W`, with `R` a commutative ring, `W` an additive commutative group, and `W` an `R`-module. The declarations D1–D7 are stated in this context; D1 does not mention `W` in its statement.

The second section, `K`, has universe-polymorphic types `R`, `K`, and `V`, with `R` a commutative domain, `K` a field and an `R`-algebra, `K` a fraction ring of `R`, `V` an additive commutative group with compatible `K`- and `R`-module structures. D8 is stated in this context.

D9 has its own universe-polymorphic variables `R`, `K`, `V`: `R` is a commutative ring, `K` is a field with a star ring structure and an `R`-algebra structure, `V` is a finite-dimensional `K`-vector space and an `R`-module with compatible scalar tower. It does not assume `R` is a domain or that `K` is a fraction ring.

D10 has no ambient variables; it proves the proposition `Formalism.HermitianLatticesTheory.IndexBasic`. The quantifiers inside `IndexBasic` use `Type` (i.e. `Type 0`) for `R`, `K`, and `V`, as recorded in the reference material.

---

## D1. `Formalism.HermitianLatticesTheory.indexBasic_key`

Let `R` be a commutative ring. Assume `R` is Noetherian and has Krull dimension at most `1`. Let `d ∈ R` be a non-zero-divisor and let `s ∈ R`. Then there exist `n : ℕ` and `t, u : R` such that

$$
s^n - s^{n+1} t = d u .
$$

Proof: The quotient `R/(d)` has finite length by `isFiniteLength_quotient_span_singleton`, using that `d` is a non-zero-divisor. Hence it is Artinian. Applying `IsArtinian.exists_pow_succ_smul_dvd` to the class of `s` and the class of `1` in `R/(d)` gives an `n` and an element `y` of the quotient with `s^{n+1} y = s^n`. Choosing a representative `t` of `y`, the class of `s^n - s^{n+1}t` is zero in `R/(d)`. Therefore this difference lies in the span of `d`, so it equals `d u` for some `u ∈ R`.

---

## D2. `Formalism.HermitianLatticesTheory.indexBasic_smul_locP`

Let `R` be a commutative ring, `W` an `R`-module, `p` a prime ideal of `R`, and `Y` an `R`-submodule of `W`. Let `s ∈ R` with `s ∉ p`, and let `z ∈ W`. If

$$
s z \in \operatorname{localization}_2(p,Y),
$$

then

$$
z \in \operatorname{localization}_2(p,Y).
$$

Proof: By the definition of `localization₂` as the localization with respect to the prime complement of `p`, the hypothesis gives that `z` lies in `locS S (locS S Y)`, where `S` is the complement of `p`. The theorem `locBasic_locS_idem` says that localizing twice by the same submonoid gives the same submodule. Hence `z` lies in `locS S Y = localization₂(p,Y)`.

---

## D3. `Formalism.HermitianLatticesTheory.indexBasic_finLen`

Let `R` be a commutative Noetherian ring with Krull dimension at most `1`, let `W` be an `R`-module, let `p` be a prime ideal of `R`, and let `X,Y` be `R`-submodules of `W`. Assume `X` is finitely generated. Let `d ∈ R` be a non-zero-divisor and assume

$$
\forall x \in X,\quad d x \in Y.
$$

Then the `R`-module

$$
\operatorname{localization}_2(p,X)
\Big/
\bigl(\operatorname{localization}_2(p,Y)\bigr)
  \text{ pulled back along }
\operatorname{localization}_2(p,X) \hookrightarrow W
$$

has finite length.

Proof: Put `P = localization₂(p,X)` and `Q = (localization₂(p,Y)).comap P.subtype`. First, `X ≤ P` by `locBasic_le_locS`. The hypothesis `d X ⊆ Y` implies that `d` kills every element of `P/Q`: if `x ∈ P`, then for some `s ∉ p` one has `s x ∈ X`, and then `d(s x) ∈ Y`, so `d x` maps into `Y` after localizing.

Define a map `ψ : X → P/Q` by sending `x` to its class modulo `Q`. It is surjective. Indeed, given `x ∈ P`, choose `s ∉ p` with `s x ∈ X`. Apply D1 to `d` and `s` to obtain `n,t,u` with `s^n - s^{n+1}t = d u`. Since `p` is prime and `s ∉ p`, one has `s^n ∉ p`. Then D2, applied to the element `t s x - x`, shows that `t s x - x ∈ localization₂(p,Y)`. Hence the class of `x` in `P/Q` equals the class of `t s x`, which lies in the image of `ψ`.

Since `X` is finitely generated, choose a finite generating family `g : Fin n → X`. The images `ψ(g i)` generate `P/Q` as an `R`-module. Because `d` kills `P/Q`, the map from `(R/(d))^n` to `P/Q` sending the `i`-th standard basis vector to `ψ(g i)` is well-defined and surjective. The ring `R/(d)` has finite length by `isFiniteLength_quotient_span_singleton`, so the finite product `(R/(d))^n` has finite length. A surjection from a finite-length module onto `P/Q` shows that `P/Q` has finite length.

---

## D4. `Formalism.HermitianLatticesTheory.indexBasic_len_add`

Let `R` be a commutative ring, `W` an `R`-module, and let `N, Mm, P` be `R`-submodules of `W` with

$$
N \le Mm \le P.
$$

Then, in the extended natural numbers,

$$
\operatorname{length}_R(P/N)
=
\operatorname{length}_R(Mm/N)
+
\operatorname{length}_R(P/Mm),
$$

where the submodules are regarded inside the larger ones via the appropriate preimages along subtype inclusions.

Proof: Define two maps:
- `f : Mm/N → P/N` induced by the inclusion `Mm ≤ P`;
- `g : P/N → P/Mm` induced by the quotient map `P → P/Mm`.

The proof checks that `f` is injective, `g` is surjective, and `ker g = im f`. Thus

$$
0 \to Mm/N \to P/N \to P/Mm \to 0
$$

is an exact sequence. The result follows from `Module.length_eq_add_of_exact`.

---

## D5. `Formalism.HermitianLatticesTheory.indexBasic_locLen_self`

Let `R` be a commutative ring, `W` an `R`-module, `p` a prime ideal of `R`, and `X` an `R`-submodule of `W`. Then

$$
\operatorname{locLen}(p,X,X)=0.
$$

Proof: Unfold `locLen`. The quotient is the quotient of `localization₂(p,X)` by the preimage of itself under its subtype inclusion, which is the whole submodule. The length of the zero quotient is zero.

---

## D6. `Formalism.HermitianLatticesTheory.indexBasic_lidx_via`

Let `R` be a commutative ring, `W` an `R`-module, `p` a prime ideal of `R`, and let `A,B,D` be `R`-submodules of `W` with

$$
D \le A,\qquad D \le B.
$$

Assume the two local lengths

$$
\operatorname{length}_R\!\left(
\operatorname{localization}_2(p,A)
\Big/
(\operatorname{localization}_2(p,D)).\mathrm{comap}
\right)
\ne \top
$$

and

$$
\operatorname{length}_R\!\left(
\operatorname{localization}_2(p,B)
\Big/
(\operatorname{localization}_2(p,D)).\mathrm{comap}
\right)
\ne \top
$$

are finite, i.e. not top. Then

$$
\operatorname{lidx}(p,A,B)
=
\operatorname{locLen}(p,A,D)
-
\operatorname{locLen}(p,B,D),
$$

where the right-hand side is regarded in the integers.

Proof: Apply D4 twice, using the inclusions `D ≤ A ⊓ B ≤ A` and `D ≤ A ⊓ B ≤ B`. The relevant inclusions of localizations are supplied by `locBasic_locS_mono`. This expresses `locLen(p,A,D)` and `locLen(p,B,D)` as sums of two local lengths. The finiteness hypotheses ensure that after rewriting, both summands are not top; hence `WithTop.add_ne_top` allows splitting the extended natural lengths into ordinary natural numbers. Unfolding `lidx` and `locLen`, rewriting the two length decompositions, converting the natural casts to integers, and simplifying gives the claimed identity.

---

## D7. `Formalism.HermitianLatticesTheory.indexBasic_denom`

Let `R` be a commutative ring, `W` an `R`-module, `S` a submonoid of `R`, and `X,Y` submodules of `W`. Assume `X` is finitely generated and

$$
X \le \operatorname{locS}(S,Y).
$$

Then there exists `d ∈ S` such that

$$
\forall x \in X,\quad d x \in Y.
$$

Proof: Write `X` as the span of a finite set and argue by induction on that finite set. For the empty generating set, `X = 0`, and `d = 1` works. For the induction step, suppose the result holds for the span of the old finite set, giving `d ∈ S` with `d z ∈ Y` for all `z` in that span. Since the new generator `a` lies in `locS(S,Y)`, there exists `e ∈ S` with `e a ∈ Y`. Choose `e d ∈ S`. Any element of the enlarged span can be written as `r a + z` with `z` in the old span. Then

$$
(e d)(r a + z) = r\, d\,(e a) + e\,(d z),
$$

and both summands lie in `Y`. Thus `e d` works for the enlarged finite generating set.

---

## D8. `Formalism.HermitianLatticesTheory.indexBasic_locS_top`

Let `R` be a commutative domain, `K` a field and an `R`-algebra such that `K` is a fraction ring of `R`, and let `V` be a `K`-vector space and `R`-module with compatible scalar tower. Let `Y` be an `R`-submodule of `V`. If the `K`-span of `Y` is all of `V`, i.e.

$$
\operatorname{span}_K(Y)=V,
$$

then

$$
\operatorname{locS}(\operatorname{nonZeroDivisors} R, Y)=V.
$$

Proof: Let `T = locS(nonZeroDivisors R, Y)`. One first shows that `T` is closed under scalar multiplication by `K`. Given `c ∈ K` and `v ∈ T`, choose `d` a non-zero-divisor with `d v ∈ Y`. Write `c = a/b` with `b` a non-zero-divisor, using `IsFractionRing.div_surjective`. Then `b d` is a non-zero-divisor and

$$
(b d)(c v) = a(d v) \in Y.
$$

Thus `c v ∈ T`, so `T` is a `K`-submodule of `V`. Since `Y ≤ T` by `locBasic_le_locS`, we have `span_K(Y) ≤ T`. The hypothesis `span_K(Y)=V` then gives `T=V`.

---

## D9. `Formalism.HermitianLatticesTheory.indexBasic_dual_le_fg`

Let `R` be a commutative ring, `K` a field with a star ring structure and an `R`-algebra structure, and let `V` be a finite-dimensional `K`-vector space and `R`-module with compatible scalar tower. Let `h` be a Hermitian form on `V`, i.e. a star-linear map `V → V → K` as in the reference type. Assume `h` is nondegenerate. Let `A` be an `R`-submodule of `V` whose `K`-span is all of `V`. Then there exists a finitely generated `R`-submodule `F` of `V` such that

$$
\operatorname{dual}(h,A) \le F.
$$

Proof: Choose a `K`-linearly independent subset `b` of `A` whose `K`-span is `V`, using `exists_linearIndependent`. Since `V` is finite-dimensional, `b` is finite. Let `e` be the resulting `K`-basis indexed by `b`. Define a `K`-linear map

$$
\varphi : V \to (b \to K),\qquad
\varphi(x)_i = h(e_i)(x).
$$

Nondegeneracy of `h` implies that `φ` is injective. Since the domain and codomain have the same finite `K`-dimension, `φ` is also surjective. Let `ψ` be the resulting `K`-linear equivalence. Define

$$
F = \operatorname{span}_R\{\psi^{-1}(\delta_i) : i \in b\},
$$

where `δ_i` is the standard basis vector at `i`. This is finitely generated because `b` is finite.

Now take `x ∈ dual(h,A)`. By `dualBasic_mem_dual`, for every `y ∈ A`, one has `h(y)(x) ∈ 1` in `K`. In particular, for each `i`, since `e_i ∈ A`, there is `r_i ∈ R` with

$$
h(e_i)(x) = \operatorname{algebraMap}_R^K(r_i).
$$

Using the basis `e`, one expresses

$$
x = \sum_i \operatorname{algebraMap}_R^K(r_i)\,
      \psi^{-1}(\delta_i).
$$

Thus `x` lies in the `R`-span of the displayed finite set, so `dual(h,A) ≤ F`.

---

## D10. `Formalism.HermitianLatticesTheory.indexBasic`

The theorem asserts

$$
\texttt{Formalism.HermitianLatticesTheory.IndexBasic}.
$$

Unpacked, this says the following. For every commutative Dedekind domain `R`, every field `K` with a star ring structure and an `R`-algebra structure such that `K` is a fraction ring of `R`, every finite-dimensional `K`-vector space `V` with a compatible `R`-module structure, every Hermitian form `h` on `V` which is symmetric and nondegenerate and satisfies that `star(algebraMap R K r)` lies in the image of `algebraMap R K` for every `r ∈ R`, every maximal ideal `p` of `R`, and every `R`-submodules `A,B,C` of `V` satisfying `Submodule.IsLattice K A`, `Submodule.IsLattice K B`, and `Submodule.IsLattice K C`, the following six statements hold:

1. $\operatorname{lidx}(p,A,A)=0$.
2. $\operatorname{lidx}(p,A,B)=-\operatorname{lidx}(p,B,A)$.
3. $\operatorname{lidx}(p,A,C)=\operatorname{lidx}(p,A,B)+\operatorname{lidx}(p,B,C)$.
4. If $B\le A$, then $\operatorname{lidx}(p,A,B)=\operatorname{locLen}(p,A,B)$.
5. If `A` is unimodular for `h`, then $\operatorname{jIdx}(h,p,A)=0$.
6. If `A` is integral for `h`, then
   

$$
\operatorname{jIdx}(h,p,A)\le 0
$$

   and
   

$$
\operatorname{jIdx}(h,p,A)=0
   \iff
   \operatorname{localization}_2(p,\operatorname{dual}(h,A))
   =
   \operatorname{localization}_2(p,A).
$$

Proof: Introduce the parameters and hypotheses of `IndexBasic`. First establish a finiteness lemma: if `X` is a finitely generated submodule and `locS(nonZeroDivisors R,Y)=⊤`, then the length of

$$
\operatorname{localization}_2(p,X)
\Big/
(\operatorname{localization}_2(p,Y)).\mathrm{comap}
$$

is not top. To prove this, apply D7 (`indexBasic_denom`) with `S = nonZeroDivisors R` to obtain `d` a non-zero-divisor such that `d X ⊆ Y`; then apply D3 (`indexBasic_finLen`). Finally use `Module.length_ne_top_iff`.

From the three `Submodule.IsLattice` hypotheses, obtain that `A`, `B`, and `C` are finitely generated and that their `K`-spans are all of `V`. Applying D8 (`indexBasic_locS_top`) gives

$$
\operatorname{locS}(\operatorname{nonZeroDivisors} R,A)=\top,
$$

and similarly for `B` and `C`.

The six clauses are then proved in order.

1. Unfolding `lidx`, the expression is a difference of the same local length with itself, hence zero.

2. Unfolding `lidx` and using commutativity of the infimum, the two sides differ only by the order of subtraction; ring simplification gives the identity.

3. Let `D = A ⊓ B ⊓ C`. Using `locBasic_locS_inf` and the already known top localizations of `A`, `B`, and `C`, show that `locS(nonZeroDivisors R,D)=⊤`. The finiteness lemma then gives finite local lengths for `A/D`, `B/D`, and `C/D`. Apply D6 (`indexBasic_lidx_via`) three times:
   

$$
\operatorname{lidx}(p,A,C)
   =
   \operatorname{locLen}(p,A,D)-\operatorname{locLen}(p,C,D),
$$

   

$$
\operatorname{lidx}(p,A,B)
   =
   \operatorname{locLen}(p,A,D)-\operatorname{locLen}(p,B,D),
$$

   

$$
\operatorname{lidx}(p,B,C)
   =
   \operatorname{locLen}(p,B,D)-\operatorname{locLen}(p,C,D).
$$

   Adding the last two and simplifying gives the claimed additivity.

4. If `B ≤ A`, then `A ⊓ B = B`. Unfolding `lidx`, the second local length is `locLen(p,B,B)`, which is zero by D5 (`indexBasic_locLen_self`), so the expression reduces to `locLen(p,A,B)`.

5. If `A` is unimodular, then `dual(h,A)=A`. Therefore `jIdx(h,p,A)=lidx(p,A,A)=0`.

6. Assume `A` is integral for `h`. First show `A ≤ dual(h,A)`: for `x ∈ A` and `y ∈ A`, integrality gives `h(y,x) ∈ 1`; by `dualBasic_mem_dual`, this says `x ∈ dual(h,A)`. Next, D9 (`indexBasic_dual_le_fg`) applied to `A` and the fact that `A` spans `V` over `K` shows that `dual(h,A)` is finitely generated. The finiteness lemma then gives that the local length of `dual(h,A)` modulo `A` is not top. Since `A ≤ dual(h,A)`, one has `A ⊓ dual(h,A)=A`, and hence
   

$$
\operatorname{jIdx}(h,p,A)
   =
   -\operatorname{locLen}(p,\operatorname{dual}(h,A),A).
$$

   Thus `jIdx(h,p,A) ≤ 0`. For the equivalence, `jIdx(h,p,A)=0` is equivalent to the local length of `dual(h,A)` modulo `A` being zero. By `ENat.toNat_eq_zero`, this length is zero or top; the finiteness just obtained rules out top. A length-zero quotient is a subsingleton, which is equivalent to the localization of `dual(h,A)` being contained in the localization of `A`. The reverse inclusion follows from `A ≤ dual(h,A)` and `locBasic_locS_mono`. Hence the quotient has length zero exactly when
   

$$
\operatorname{localization}_2(p,\operatorname{dual}(h,A))
   =
   \operatorname{localization}_2(p,A).
$$

The proof does not use the symmetry hypothesis on `h` or the hypothesis about `star` of algebraMap values; it uses nondegeneracy only through D9.
