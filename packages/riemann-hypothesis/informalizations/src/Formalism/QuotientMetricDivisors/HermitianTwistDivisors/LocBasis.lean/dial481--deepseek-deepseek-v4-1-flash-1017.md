---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/LocBasis.lean"
declarations: ["Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.mem_hcompl", "Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.hcompl_le", "Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.algebraMap_ne_zero", "Formalism.DivisionValues.semilocal_basis_exists"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ce694e949a54e7741d3bc2d588e4ad363c77b79dfbef44709d04881cf2d007f1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 4, "verified": 4, "wrong": 1}
---

# Setting

This module lies in a `noncomputable` section. It opens the namespaces `Module`, `NumberField`, and `IsDedekindDomain`.

Declarations D1–D8 are in the namespace
`Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors`.
Declaration D9 is in `Formalism.DivisionValues`, and its proof opens the nested namespace above.

Throughout D1–D8, `K` is an implicit type in ordinary `Type` (not an arbitrary universe variable), equipped with field, number-field, and star-ring structures. The ring of integers of `K` is written `𝓞 K`. For a height-one prime `w` of `𝓞 K`, write `p_w` for its underlying ideal. Also write:

- `H_w` for `Formalism.HermitianLatticesTheory.hcompl (K := K) p_w`, the submonoid used to localize.
- `Loc_w(M)` for `Formalism.HermitianLatticesTheory.loc (K := K) p_w M`, the localization of a submodule `M` at `p_w`.
- `conj(w)` for `Formalism.DivisionValues.conjPl w`.

All statements below are mathematical restatements of the corresponding Lean declarations. The declarations are noncomputable where they produce data.

---

## D1. `Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.mem_loc_iff'`

Let `K` be as in the Setting. The implicit parameters are `K` and `d : ℕ`. The explicit parameters are `w : HeightOneSpectrum (𝓞 K)`, a submodule

$$
M \subseteq (\operatorname{Fin} d \to K)
$$

over `𝓞 K`, and a vector `x : Fin d → K`.

The theorem states:

$$
x \in \operatorname{Loc}_w(M)
\iff
\exists s \in H_w,\quad s\cdot x \in M.
$$

Here the scalar multiplication is the natural action of `𝓞 K` on `Fin d → K`.

The proof is by definitional equality: `Loc_w(M)` is defined as localization by the submonoid `H_w`, whose carrier is exactly the set of vectors for which some element of `H_w` sends the vector into `M`.

---

## D2. `Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.mem_hcompl`

Let `K` be as in the Setting. The explicit parameters are `w : HeightOneSpectrum (𝓞 K)`, an element `x : 𝓞 K`, and two hypotheses:

$$
x \notin p_w,
\qquad
x \notin (\operatorname{conj}(w)).asIdeal.
$$

The theorem states:

$$
x \in H_w.
$$

The proof uses `Submonoid.subset_closure`. The first required condition is exactly the hypothesis `x ∉ p_w`. For the second condition, suppose `t : 𝓞 K` satisfies

$$
\operatorname{algebraMap}(t)
=
\operatorname{star}(\operatorname{algebraMap}(x))
$$

in `K`. One must show `t ∉ p_w`. If `t ∈ p_w`, then applying the ring automorphism `cO K` gives `cO K t = x` in `𝓞 K`. Since `cO K` sends `p_w` to the conjugated prime ideal of `conj(w)`, this would imply

$$
x \in (\operatorname{conj}(w)).asIdeal,
$$

contradicting the second hypothesis.

---

## D3. `Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.hcompl_le`

Let `K` be as in the Setting and let `w : HeightOneSpectrum (𝓞 K)` be explicit.

The theorem states:

$$
H_w \le \operatorname{nonZeroDivisors}(\mathfrak{O}_K).
$$

The proof applies `Submonoid.closure_le`. For a generator `s` of `H_w`, one has in particular `s ∉ p_w`. If `s = 0`, then `0 ∈ p_w`, which is impossible. Hence `s ≠ 0`. Since `𝓞 K` is an integral domain, every nonzero element is a non-zero-divisor. Therefore every generator of `H_w`, and hence the whole closure, lies in the non-zero-divisors.

---

## D4. `Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.A`

Let `K` be as in the Setting. The explicit parameter is `w : HeightOneSpectrum (𝓞 K)`.

This is an abbreviation defining a subalgebra

$$
A(w) \subseteq K
$$

over `𝓞 K`. It is the localization subalgebra of the fraction field `K` with respect to the submonoid `H_w`. The containment `H_w ≤ nonZeroDivisors(𝓞 K)` from D3 is used so that this localization embeds naturally into `K`.

By D5, `A(w)` consists exactly of elements of `K` that can be written as `a / s` with `a : 𝓞 K` and `s ∈ H_w`.

---

## D5. `Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.mem_A`

Let `K` be as in the Setting. The explicit parameters are `w : HeightOneSpectrum (𝓞 K)` and `x : K`.

The theorem states:

$$
x \in A(w)
\iff
\exists a,s : \mathfrak{O}_K,\quad
s \in H_w
\ \text{and}\
x
=
\operatorname{algebraMap}(a)\cdot
\operatorname{algebraMap}(s)^{-1}.
$$

The proof is by definitional equality for the localization subalgebra.

---

## D6. `Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.algebraMap_ne_zero`

Let `K` be as in the Setting. The explicit parameter is `w : HeightOneSpectrum (𝓞 K)`. The element `s : 𝓞 K` is implicit, and there is an explicit hypothesis

$$
s \in H_w.
$$

The theorem states:

$$
\operatorname{algebraMap}(s) \neq 0
$$

in `K`.

The proof applies D3 to obtain that `s` is a non-zero-divisor in `𝓞 K`. It then uses that the natural map from the ring of integers into its fraction field sends non-zero-divisors to nonzero elements.

---

## D7. `Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.primes_finite`

Let `K` be as in the Setting and let `w : HeightOneSpectrum (𝓞 K)` be explicit.

The theorem states that the set of prime ideals of `A(w)` is finite:

$$
\{\, P : \operatorname{Ideal}(A(w)) \mid P \text{ is prime} \,\}
$$

is finite.

The proof shows that every prime ideal `P` of `A(w)` lies in the image under the localization map `𝓞 K → A(w)` of one of the three ideals

$$
\bot,\qquad p_w,\qquad (\operatorname{conj}(w)).asIdeal.
$$

Therefore the set of all primes is contained in the image of a finite set, hence is finite.

More precisely, for a prime `P` of `A(w)`, the localization prime correspondence gives that its contraction

$$
Q = P.\mathrm{comap}\bigl(\operatorname{algebraMap} : \mathfrak{O}_K \to A(w)\bigr)
$$

is a prime ideal of `𝓞 K` disjoint from `H_w`. One proves

$$
Q \subseteq p_w \cup (\operatorname{conj}(w)).asIdeal.
$$

Indeed, if `x ∈ Q` were outside both ideals, then D2 would put `x` in `H_w`, contradicting disjointness.

If `Q = ⊥`, then `Q` is one of the displayed ideals. Otherwise `Q` is a nonzero prime ideal of the Dedekind domain `𝓞 K`, hence maximal. Since an ideal contained in a union of two ideals is contained in one of them, either

$$
Q \subseteq p_w
\quad\text{or}\quad
Q \subseteq (\operatorname{conj}(w)).asIdeal.
$$

Maximality and properness of the two prime ideals give

$$
Q = p_w
\quad\text{or}\quad
Q = (\operatorname{conj}(w)).asIdeal.
$$

Finally, `P` is the image of its contraction `Q` under the localization map, so all primes of `A(w)` lie in the image of the finite set

$$
\{\bot,\ p_w,\ (\operatorname{conj}(w)).asIdeal\}.
$$

---

## D8. `Formalism.DivisionValues.SemilocalBasisHermitianTwistDivisors.mem_loc_iff_span`

Let `K` be as in the Setting. The explicit parameters are `w : HeightOneSpectrum (𝓞 K)`, a submodule

$$
M \subseteq (\operatorname{Fin} d \to K)
$$

over `𝓞 K`, and a vector `x : Fin d → K`; the parameter `d : ℕ` is implicit.

The theorem states:

$$
x \in \operatorname{Loc}_w(M)
\iff
x \in \operatorname{span}_{A(w)}(M),
$$

where `M` is viewed as a subset of `Fin d → K`, and the span is taken as a submodule over the subalgebra `A(w) ⊆ K`.

For the forward implication, D1 gives some `s ∈ H_w` with `s • x ∈ M`. By D6, the image of `s` in `K` is nonzero, and by D5 its inverse lies in `A(w)`. Hence

$$
x = s^{-1}\cdot (s\cdot x),
$$

so `x` lies in the `A(w)`-span of `M`.

For the reverse implication, one inducts on membership in the span over `A(w)`. Elements of `M` are handled using D1 with `s = 1`. Zero and addition are immediate because `Loc_w(M)` is a submodule. For scalar multiplication, suppose `a ∈ A(w)` and `y ∈ Loc_w(M)`. D1 gives `s ∈ H_w` with `s • y ∈ M`. D5 writes `a = r/t` with `t ∈ H_w`. Then `t s ∈ H_w`, and

$$
(t s)\cdot (a\cdot y)
=
r\cdot (s\cdot y)
\in M.
$$

Thus D1 gives `a • y ∈ Loc_w(M)`.

---

## D9. `Formalism.DivisionValues.semilocal_basis_exists`

This theorem is in `Formalism.DivisionValues` and asserts exactly the proposition `Formalism.DivisionValues.LocBasisEx`.

Expanded, it states the following. For every type `K` in ordinary `Type` with field, number-field, and star-ring structures, every natural number `d`, every submodule

$$
L \subseteq (\operatorname{Fin} d \to K)
$$

over `𝓞 K` satisfying `Submodule.IsLattice K L`, and every height-one prime `w` of `𝓞 K`, there exists a family

$$
f : \operatorname{Fin} d \to \operatorname{Fin} d \to K
$$

such that `IsLocBasis L w f`. Equivalently, `f` is a `K`-linearly independent family of `d` vectors in `K^d`, and the localizations at `p_w` of the `𝓞 K`-span of the range of `f` and of `L` are equal.

The proof fixes `K`, `d`, `L`, the lattice hypothesis, and `w`. Let `S = H_w` and `A = A(w)`.

1. By D3, `S` lies in the non-zero-divisors of `𝓞 K`, so `A` is a localization of the Dedekind domain `𝓞 K` at `S`. Hence `A` is a Dedekind domain.
2. By D7, `A` has only finitely many prime ideals. Therefore `A` is a principal ideal ring.
3. Let
   

$$
N = \operatorname{span}_A(L)
$$

   inside `K^d`. The lattice hypothesis on `L` gives that `L` is finitely generated over `𝓞 K`. The same generators generate `N` over `A`, using the tower property for spans, so `N` is finite over `A`.
4. Since `N` is a submodule of the `K`-vector space `K^d`, it is torsion-free over the domain `A`. As `A` is a principal ideal ring, finite torsion-free modules over it are free. Choose an `A`-basis `b` of `N`, and let `v` be the corresponding family of vectors in `K^d` obtained by forgetting the inclusion `N ⊆ K^d`.
5. The chosen basis gives that `v` is linearly independent over `A`. Since `K` is the fraction field of `A`, the criterion for linear independence over a fraction field upgrades this to linear independence of `v` over `K`.
6. The `A`-span of the range of `v` is exactly `N`. Also `L` spans `K^d` over `K` by the lattice hypothesis. Since `L ⊆ N` and `N` is contained in the `K`-span of `v`, the family `v` spans `K^d` over `K`.
7. Thus `v` is a `K`-basis of `K^d`, up to its index type. Comparing cardinalities with the standard dimension `d` of `K^d` gives a bijection from the index type of `v` to `Fin d`. Composing `v` with this bijection gives the desired family
   

$$
f : \operatorname{Fin} d \to \operatorname{Fin} d \to K.
$$

8. The family `f` is `K`-linearly independent because it is `v` reindexed by an injective equivalence.
9. To prove the localization equality, use D8 twice. For any vector `x`,
   

$$
x \in \operatorname{Loc}_w(\operatorname{span}_{\mathfrak{O}_K}(\operatorname{range} f))
$$

   iff `x` lies in the `A`-span of that `𝓞 K`-span. The tower property collapses this to the `A`-span of the range of `f`. Since reindexing by an equivalence does not change the range, this is the `A`-span of the range of `v`, which equals `N`. But `N` was defined as the `A`-span of `L`. Applying D8 in the reverse direction gives exactly
   

$$
x \in \operatorname{Loc}_w(L).
$$

   Hence the two localizations agree.

Therefore `f` satisfies `IsLocBasis L w f`, proving `LocBasisEx`.
