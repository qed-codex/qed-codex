---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraSeriesLabelExistsUniqueGLn.lean"
declarations: ["GlobalTheory.GLq.Label.ip_add_left", "GlobalTheory.GLq.Label.ip_add_right", "GlobalTheory.GLq.Label.ip_sum_sum", "GlobalTheory.GLq.Label.ip_ne_zero_of_common", "GlobalTheory.GLq.Label.isChar_of_isIrr", "GlobalTheory.GLq.Label.cusp_snd", "GlobalTheory.GLq.Label.char_snd", "GlobalTheory.GLq.Label.prod_props", "GlobalTheory.GLq.Label.label_unique", "GlobalTheory.GLq.Label.label_exists", "GlobalTheory.GLq.Label.exists_section"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d9ebcc977359974a34120bc2e4df310ce4daae3f0883b093c1c1875c723683ae", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 3, "verified": 11, "wrong": 4}
---

# Setting

The module is inside the namespace `GlobalTheory.GLq.Label`. It opens `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and uses classical choice. In D1–D6, `G` is an arbitrary type in Lean’s universe `Type` (not universe-polymorphic) with a group structure; D1–D5 also assume `Fintype G`. From D7 onward, `g` is a natural number equipped with the fact that `g` is prime, and this `g` is implicit in the declarations. The only definition marked noncomputable is `lab`. I write `Gn g n` for `GL (Fin n) (ZMod g)`, and for `c : Pc g` I write `c.1` for its natural-number component and `c.2` for its complex-valued function component. All named reference notions such as `ip`, `IsIrr`, `IsChar`, `IsCusp`, `hcL`, `degL`, `IsCuspOf`, `HasLabel`, and `Green` are as in the reference material.

D1. `GlobalTheory.GLq.Label.ip_add_left`

For any type `G` in `Type` with `[Group G]` and `[Fintype G]`, and any functions `a b c : G → ℂ`,

$$
\operatorname{ip}(a+b,c)=\operatorname{ip}(a,c)+\operatorname{ip}(b,c).
$$

Here addition of functions is pointwise. The proof unfolds the definition of `ip`, uses distributivity of multiplication over addition in `ℂ`, and uses additivity of finite sums.

D2. `GlobalTheory.GLq.Label.ip_add_right`

For any type `G` in `Type` with `[Group G]` and `[Fintype G]`, and any functions `a b c : G → ℂ`,

$$
\operatorname{ip}(a,b+c)=\operatorname{ip}(a,b)+\operatorname{ip}(a,c).
$$

The proof is the same as D1, using additivity of finite sums and distributivity.

D3. `GlobalTheory.GLq.Label.ip_irr_sum`

Let `G` be a type in `Type` with `[Group G]` and `[Fintype G]`. Let `χ : G → ℂ` be irreducible, and let `B` be a list of functions `G → ℂ` such that every member of `B` is irreducible. Then there exists a natural number `m` such that

$$
\operatorname{ip}(\chi,\operatorname{sum} B)=m
$$

as a complex number, and

$$
m\ne 0 \quad\Longleftrightarrow\quad \chi\in B.
$$

The proof is by induction on the list `B`. For the empty list, take `m=0`. For a list with head `ρ` and tail `B₀`, apply the induction hypothesis to `B₀` and use the orthogonality relation from `GlobalTheory.T.centralIdempotentOfIrrCharacter_orthogonal_central`: the inner product of two irreducible characters is `1` if they are equal and `0` otherwise. Additivity of `ip` in its second argument gives the required formula for the new list, and the membership equivalence follows by cases on whether `χ=ρ`.

D4. `GlobalTheory.GLq.Label.ip_sum_sum`

Let `G` be a type in `Type` with `[Group G]` and `[Fintype G]`. Let `A` and `B` be lists of functions `G → ℂ`, all of whose members are irreducible. Then there exists a natural number `m` such that

$$
\operatorname{ip}(\operatorname{sum} A,\operatorname{sum} B)=m
$$

as a complex number, and for every `χ` which belongs both to `A` and to `B`, one has `m ≠ 0`. The proof is by induction on `A`. The empty case takes `m=0`. In the cons case, apply the induction hypothesis to the tail of `A`, and apply D3 to the head character paired against the list `B`. If a common character is the head, its contribution is nonzero by D3; if it lies in the tail, its contribution is nonzero by the induction hypothesis.

D5. `GlobalTheory.GLq.Label.ip_ne_zero_of_common`

Let `G` be a type in `Type` with `[Group G]` and `[Fintype G]`. Let `χ α β : G → ℂ`. Assume `χ` is irreducible, `α` and `β` are characters, and

$$
\operatorname{ip}(\chi,\alpha)\ne 0,\qquad
\operatorname{ip}(\chi,\beta)\ne 0.
$$

Then

$$
\operatorname{ip}(\alpha,\beta)\ne 0.
$$

The proof uses the first part of `GlobalTheory.T.character_decomposition_and_classFunction_expansion` to write `α` and `β` as finite sums of irreducible characters. Applying D3 to `χ` against both lists shows that `χ` occurs in each decomposition. Applying D4 to the two lists of irreducible characters then shows that the inner product of the two sums is a nonzero natural number, hence nonzero as a complex number.

D6. `GlobalTheory.GLq.Label.isChar_of_isIrr`

Let `G` be a type in `Type` with `[Group G]`, and let `χ : G → ℂ`. If `χ` is irreducible, then `χ` is a character. The proof takes a finite-dimensional representation witnessing irreducibility of `χ` and forgets the simplicity condition, retaining only the equality of its character with `χ`.

D7. `GlobalTheory.GLq.Label.lab`

This is a noncomputable definition. Let `g` be a natural number with `[Fact g.Prime]`, let `L : LabelDatum g`, and let `c : Pc g`. Then

$$
\operatorname{lab}(L,c):(\mathbb Z/g\mathbb Z)[X]
$$

is defined as follows: if there exists a polynomial `P` over `ZMod g` such that `IsCuspOf L P c.2`, then `lab L c` is a chosen such polynomial; otherwise `lab L c` is the zero polynomial. No assumption such as `5 ≤ g` is required for the definition itself.

D8. `GlobalTheory.GLq.Label.lab_eq`

Let `g` be prime, let `L : LabelDatum g`, assume `5 ≤ g`, let `c : Pc g`, let `P : (ZMod g)[X]`, and assume

$$
\operatorname{IsCuspOf} L P c.2.
$$

Then

$$
\operatorname{lab}(L,c)=P.
$$

The proof unfolds `lab`, uses the existence supplied by the hypothesis, and then invokes the first uniqueness part of `GlobalTheory.T.cuspidalCharacter_label_unique_GLn` to identify the chosen polynomial with the given polynomial `P`.

D9. `GlobalTheory.GLq.Label.map_fst_eq`

Let `g` be prime, let `L : LabelDatum g`, assume `5 ≤ g`, let `Q` be a list of pairs

$$
((\mathbb Z/g\mathbb Z)[X]\times Pc g),
$$

and assume that for every `p ∈ Q`, one has `IsCuspOf L p.1 p.2.2`. Then

$$
Q.map(\operatorname{fst}) =
\bigl(Q.map(\operatorname{snd})\bigr).map(\operatorname{lab} L).
$$

In words, replacing each second component of `Q` by its `lab` polynomial gives exactly the list of first components of `Q`. The proof applies D8 to every member of the list and then uses the congruence property of list maps.

D10. `GlobalTheory.GLq.Label.cusp_snd`

Let `g` be prime, let `L : LabelDatum g`, let `Q` be a list of pairs as in D9, and assume that every `p ∈ Q` satisfies `IsCuspOf L p.1 p.2.2`. Then for every `c ∈ Q.map(Prod.snd)`, the function `c.2` is cuspidal:

$$
\operatorname{IsCusp}(c.2).
$$

The proof extracts the pair `p` producing `c` and uses that `IsCuspOf L p.1 p.2.2` contains `IsCusp p.2.2` as one of its components.

D11. `GlobalTheory.GLq.Label.char_snd`

Under the same hypotheses as D10, for every `c ∈ Q.map(Prod.snd)`, the function `c.2` is a character:

$$
\operatorname{IsChar}(c.2).
$$

The proof applies D10 to get that `c.2` is cuspidal, hence irreducible by the definition of `IsCusp`, and then applies D6 to convert irreducibility into being a character.

D12. `GlobalTheory.GLq.Label.prod_props`

Let `g` be prime, let `L : LabelDatum g`, let `Q` be a list of pairs as above, and assume every `p ∈ Q` satisfies `IsCuspOf L p.1 p.2.2`. Let

$$
F=\prod_{p\in Q} p.1
$$

be the product of the first components. Then

$$
F\text{ is monic},\qquad
F.\operatorname{natDegree}=\operatorname{degL}(Q.map(\operatorname{snd})),\qquad
F.\operatorname{coeff}(0)\ne 0.
$$

The proof is by induction on `Q`. For the empty list the product is `1`, with degree `0`. In the cons case, the hypothesis `IsCuspOf L p.1 p.2.2` gives, via `IsPrimeLab`, that `p.1` is monic, irreducible, has nonzero constant coefficient, and has `natDegree = p.2.1`. Multiplying by the tail product preserves monicity, adds natural degrees, and multiplies nonzero constant coefficients.

D13. `GlobalTheory.GLq.Label.factors_prod`

Let `g` be prime, let `L : LabelDatum g`, let `Q` be a list of pairs as above, and assume every `p ∈ Q` satisfies `IsCuspOf L p.1 p.2.2`. Then, as a multiset,

$$
((Q.map(\operatorname{fst})):\operatorname{Multiset}((\mathbb Z/g\mathbb Z)[X]))
=
\operatorname{normalizedFactors}\left(\prod_{p\in Q} p.1\right).
$$

The proof uses that every first component is irreducible and monic, coming from `IsPrimeLab`. Therefore the multiset of the factors is the multiset of normalized factors of their product, and monicity implies that each factor is already equal to its normalization.

D14. `GlobalTheory.GLq.Label.label_unique`

Let `g` be prime, let `L : LabelDatum g`, assume `5 ≤ g`, let `n : ℕ`, let `χ : Gn g n → ℂ`, assume `χ` is irreducible, and let `f f' : (ZMod g)[X]`. If

$$
\operatorname{HasLabel} L \chi f
\quad\text{and}\quad
\operatorname{HasLabel} L \chi f',
$$

then

$$
f=f'.
$$

The proof unpacks both labels as lists `Q` and `Q'` of pairs, with cuspidal second components and with the product of the first components equal to `f` and `f'`, respectively. D11 shows that `hcL` applied to the second components of each list is a character. D5 then shows that the inner product of these two `hcL` functions is nonzero. If the two lists of second components were not permutations, the first part of `GlobalTheory.T.characterPairing_harishChandra_cuspidal_mackey` would make this inner product zero, a contradiction; hence the second components are permutations. D9 rewrites each list of first components as the image of the corresponding second components under `lab`, so permuting the second components gives equality of the products. Therefore `f=f'`.

D15. `GlobalTheory.GLq.Label.label_exists`

Let `g` be prime, let `L : LabelDatum g`, assume `5 ≤ g`, assume `Green`, let `n : ℕ`, let `χ : Gn g n → ℂ`, and assume `χ` is irreducible. Then there exists a polynomial `f : (ZMod g)[X]` such that

$$
\operatorname{HasLabel} L \chi f.
$$

The proof applies `GlobalTheory.T.exists_cuspidal_list_harishChandra_pairing_ne_zero` to obtain a cuspidal list `C` with `degL C = n` and with nonzero inner product between `χ` and `hcL C n`. For each member `c` of `C`, the Green hypothesis gives a prime-labelled polynomial `P` whose cuspidal character is `c.2`. Using `lab`, one forms a new list of pairs whose second components are exactly `C` and whose first components are the chosen polynomials. The chosen polynomials satisfy `IsCuspOf`, the degree remains `n`, the product of the first components is the desired `f`, and the nonzero inner product condition remains unchanged. Hence `HasLabel L χ f`.

D16. `GlobalTheory.GLq.Label.exists_section`

Let `g` be prime, let `L : LabelDatum g`, and assume `Green`. Then there exists a function

$$
t:(P:(\mathbb Z/g\mathbb Z)[X])\to (Gn g P.\operatorname{natDegree}\to\mathbb C)
$$

such that for every polynomial `P` with

$$
\operatorname{IsPrimeLab}(P.\operatorname{natDegree},P),
$$

one has

$$
\operatorname{IsCuspOf} L P (t(P))
$$

and

$$
t(P)(1)=\prod_{1\le i<P.\operatorname{natDegree}}((g:\mathbb C)^i-1).
$$

The proof uses the Green hypothesis for each positive degree `d`: choose its section `τ_d`, and set `t(P)=τ_{P.natDegree}(P)` when `P.natDegree` is positive. For a prime-labelled polynomial `P`, irreducibility implies that `P.natDegree` is positive, so the Green property applies.

D17. `GlobalTheory.GLq.Label.squarefree_series`

Let `g` be prime, let `L : LabelDatum g`, assume `5 ≤ g`, assume `Green`, let `n : ℕ`, and let `f : (ZMod g)[X]`. Assume

$$
f\text{ is monic},\qquad f.\operatorname{natDegree}=n,\qquad f.\operatorname{coeff}(0)\ne 0,\qquad f\text{ is squarefree}.
$$

Then there exists a list `Q` of pairs `((ZMod g)[X] × Pc g)` such that:
1. For every `p ∈ Q`,

$$
\operatorname{IsCuspOf} L p.1 p.2.2
$$

and

$$
p.2.2(1)=\prod_{1\le i<p.2.1}((g:\mathbb C)^i-1).
$$

2. As a multiset,

$$
(Q.map(\operatorname{fst}))
=
\operatorname{normalizedFactors}(f).
$$

3. The total degree satisfies

$$
\operatorname{degL}(Q.map(\operatorname{snd}))=n.
$$

4. The set of irreducible characters with label `f` is the singleton set consisting of `hcL` applied to the second components of `Q`:

$$
\{\chi:Gn g n\to\mathbb C\mid \operatorname{IsIrr}\chi\ \text{and}\ \operatorname{HasLabel} L \chi f\}
=
\{\operatorname{hcL}(Q.map(\operatorname{snd}),n)\}.
$$

The proof first applies D16 to get a section `t`. Let `l` be the list of normalized factors of `f`. Every `P` in `l` is shown to satisfy `IsPrimeLab P.natDegree P`: it is irreducible, its normalization is monic, and its constant coefficient is nonzero because otherwise `f` would have zero constant coefficient. Pairing each normalized factor `P` with `s(P)=(P.natDegree,t(P))` gives `Q`. The first property follows from D16. The product of the first components is associated to `f` by the normalized-factor theorem; since both polynomials are monic, they are equal. D12 then gives the degree identity. Squarefreeness makes the normalized factors noduplicate, and D8 makes the map from factors to second components injective, so the second components are also noduplicate. The reference results `GlobalTheory.T.harishChandraProductList_isCharacter_and_perm_invariant` and `GlobalTheory.T.characterPairing_harishChandra_cuspidal_mackey` show that `hcL` of the second components is a character and has self-inner-product `1`; the criterion in `GlobalTheory.T.character_decomposition_and_classFunction_expansion` then gives irreducibility. For the set equality, any other label list for the same `f` has the same normalized factors as multiset. Using `GlobalTheory.T.cuspidalCharacter_label_unique_GLn` together with `Green`, each second component is forced to be `s` of its first component. Hence the second components are a permutation of those from `Q`, and permutation invariance identifies their `hcL` functions. If the irreducible character differed from this `hcL`, orthogonality of irreducible characters would make the required inner product zero, contradicting `HasLabel`; so it must equal `hcL`. Conversely, `hcL` itself is irreducible and has label `f` via `Q`, with self-inner-product `1`.

D18. `GlobalTheory.GLq.Label.label_main`

For every prime `g`, every `L : LabelDatum g`, if `5 ≤ g` and `Green` holds, then for every `n : ℕ` the following three statements hold.

1. For every function `χ : Gn g n → ℂ`, if `χ` is irreducible, then there exists a unique polynomial `f : (ZMod g)[X]` such that

$$
\operatorname{HasLabel} L \chi f.
$$

2. For every `χ : Gn g n → ℂ` and every polynomial `f : (ZMod g)[X]`, if

$$
\operatorname{HasLabel} L \chi f,
$$

then

$$
f\text{ is monic},\qquad f.\operatorname{natDegree}=n,\qquad f.\operatorname{coeff}(0)\ne 0.
$$

3. For every polynomial `f : (ZMod g)[X]`, if `f` is monic, `f.natDegree=n`, `f.coeff(0)≠0`, and `f` is squarefree, then there exists a list `Q` of pairs `((ZMod g)[X] × Pc g)` satisfying exactly the four conclusions of D17: every member of `Q` is a cusp of `L` with the stated identity value, the multiset of first components is the multiset of normalized factors of `f`, the total degree of the second components is `n`, and the set of irreducible characters with label `f` is the singleton set consisting of `hcL` applied to the second components of `Q` at degree `n`.

The proof of the first statement uses D15 for existence and D14 for uniqueness. The proof of the second statement unpacks a `HasLabel` witness, applies D12 to the witnessing list to obtain monicity, the degree identity, and nonzero constant coefficient, and combines the degree identity with the degree condition in `HasLabel`. The third statement is exactly D17.
