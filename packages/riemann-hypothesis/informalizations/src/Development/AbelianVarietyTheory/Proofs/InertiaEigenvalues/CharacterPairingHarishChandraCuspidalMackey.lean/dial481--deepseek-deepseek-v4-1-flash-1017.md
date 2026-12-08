---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CharacterPairingHarishChandraCuspidalMackey.lean"
declarations: ["GlobalTheory.GLq.IpCuspProd.ip_comm", "GlobalTheory.GLq.IpCuspProd.ip_prod", "GlobalTheory.GLq.IpCuspProd.isClass_of_isChar", "GlobalTheory.GLq.IpCuspProd.isChar_of_isCusp", "GlobalTheory.GLq.IpCuspProd.eq_nil_of_degL", "GlobalTheory.GLq.IpCuspProd.degL_pos", "GlobalTheory.GLq.IpCuspProd.hcL_single", "GlobalTheory.GLq.IpCuspProd.ip_long_cusp", "GlobalTheory.GLq.IpCuspProd.ip_single_cusp", "GlobalTheory.GLq.IpCuspProd.ip_sub_cusp", "GlobalTheory.GLq.IpCuspProd.finiteRing_sq_sub_mul_sq_eq_of_card", "GlobalTheory.GLq.IpCuspProd.ip_hcL_cusp"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9d39f20325473cd0dd6d09d6a63d35ac8ecc1799ed47bac15b2fd6ffb833b87d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 8, "verified": 12, "wrong": 1}
---

# Setting

This module is a noncomputable section using classical logic (`open scoped Classical`). All declarations listed below are in the namespace `GlobalTheory.GLq.IpCuspProd`. The module opens `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`.

In the first section there is an ambient natural number `g` together with an instance saying that `g` is prime, written `[Fact g.Prime]`. Some statements below do not actually use this prime hypothesis; this is indicated in each statement. The final theorem `ip_hcL_cusp` takes `g` and its prime hypothesis explicitly.

All explicitly quantified type variables in the statements, such as `G`, `H`, and `ι`, lie in `Type` (i.e. universe `0`). Complex numbers are denoted `ℂ`. The module introduces no new definitions, structures, or classes; every listed declaration is a theorem. It uses the reference definitions and theorems cited below by their full names.

---

## D1. `GlobalTheory.GLq.IpCuspProd.ip_comm`

Let `G` be a type in `Type`, with a group structure and a finite type structure. For any functions `α β : G → ℂ`,

$$
\operatorname{ip}(\alpha,\beta)=\operatorname{ip}(\beta,\alpha),
$$

where `ip` is `GlobalTheory.GLq.ip`.

Proof: unfold `ip`; reindex the finite sum by the inversion equivalence of `G`, then commute the multiplication in each summand.

---

## D2. `GlobalTheory.GLq.IpCuspProd.ip_prod`

Let `G` and `H` be types in `Type`, each with a group structure and a finite type structure. For functions `A C : G → ℂ` and `B D : H → ℂ`,

$$
\operatorname{ip}_{G\times H}\big((x,y)\mapsto A(x)B(y),\ (x,y)\mapsto C(x)D(y)\big)
=
\operatorname{ip}_G(A,C)\cdot \operatorname{ip}_H(B,D).
$$

Proof: unfold `ip`; use the cardinality and sum decomposition for product types, componentwise inversion in the product, distributivity of finite sums, and rearrangement of factors.

---

## D3. `GlobalTheory.GLq.IpCuspProd.ip_sum_left`

Let `G` be a type in `Type` with a group structure and finite type structure, and let `ι` be a type in `Type`. For a finite set `S : Finset ι`, a family `f : ι → G → ℂ`, and a function `β : G → ℂ`,

$$
\operatorname{ip}\left(x\mapsto \sum_{i\in S} f_i(x),\ \beta\right)
=
\sum_{i\in S} \operatorname{ip}(f_i,\beta).
$$

Proof: unfold `ip`; distribute the finite sum over multiplication and use commutativity of finite sums.

---

## D4. `GlobalTheory.GLq.IpCuspProd.isClass_of_isChar`

Let `G` be a type in `Type` with a group structure. For a function `χ : G → ℂ`, if `GlobalTheory.GLq.IsChar χ` holds, then `GlobalTheory.GLq.IsClass χ` holds.

Proof: choose a finite-dimensional representation `V` whose character is `χ`. For any `x y : G`, use conjugation invariance of the character, `FDRep.char_conj`, to show

$$
\chi(yxy^{-1})=\chi(x).
$$

---

## D5. `GlobalTheory.GLq.IpCuspProd.isChar_of_isCusp`

Let `g` be prime, let `d : ℕ`, and let `χ : GlobalTheory.GLq.Gn g d → ℂ`. If `GlobalTheory.GLq.IsCusp χ`, then `GlobalTheory.GLq.IsChar χ`.

Proof: `IsCusp χ` contains `IsIrr χ`; unwrap `IsIrr` to obtain a finite-dimensional simple representation whose character is `χ`, and hence obtain `IsChar χ`.

---

## D6. `GlobalTheory.GLq.IpCuspProd.degL_cons`

For any natural number `g` (the prime hypothesis is not part of this statement), any `p : GlobalTheory.GLq.Pc g`, and any list `L : List (GlobalTheory.GLq.Pc g)`,

$$
\operatorname{degL}(p :: L)=p.1+\operatorname{degL}(L),
$$

where `p.1` is the first projection of the sigma-type element `p`.

Proof: unfold `degL`, which is the sum of the first components of the list.

---

## D7. `GlobalTheory.GLq.IpCuspProd.degL_append`

For any natural number `g` (no prime hypothesis needed), and any lists `L L' : List (GlobalTheory.GLq.Pc g)`,

$$
\operatorname{degL}(L \mathbin{+\!\!+} L')=\operatorname{degL}(L)+\operatorname{degL}(L').
$$

Proof: unfold `degL`; the sum of the first components over an appended list is the sum of the two sums.

---

## D8. `GlobalTheory.GLq.IpCuspProd.degL_perm`

For any natural number `g` (no prime hypothesis needed), and any lists `L L' : List (GlobalTheory.GLq.Pc g)`, if `L` is a permutation of `L'`, then

$$
\operatorname{degL}(L)=\operatorname{degL}(L').
$$

Proof: map the permutation through the first-projection function and use invariance of finite sums under permutation of a list/multiset.

---

## D9. `GlobalTheory.GLq.IpCuspProd.eq_nil_of_degL`

Let `g` be prime, let `L : List (GlobalTheory.GLq.Pc g)`, and assume

$$
\operatorname{degL}(L)=0
$$

and

$$
\forall p\in L,\ \operatorname{IsCusp}(p.2).
$$

Then `L` is the empty list.

Proof: by cases on `L`. The empty case is immediate. In the cons case `p :: r`, use `degL_cons` to get `p.1 + degL r = 0`. Since `p` belongs to the list, the cusp hypothesis gives `0 < p.1`, a contradiction.

---

## D10. `GlobalTheory.GLq.IpCuspProd.degL_pos`

Let `g` be prime, let `L : List (GlobalTheory.GLq.Pc g)`, and assume `L` is nonempty and

$$
\forall p\in L,\ \operatorname{IsCusp}(p.2).
$$

Then

$$
0 < \operatorname{degL}(L).
$$

Proof: by cases on `L`. The empty case contradicts nonemptiness. In the cons case `p :: r`, the cusp hypothesis on the head gives `0 < p.1`, and `degL(p :: r)=p.1+\operatorname{degL}(r)` is therefore positive.

---

## D11. `GlobalTheory.GLq.IpCuspProd.degL_sort`

For any natural number `g` (no prime hypothesis needed), any list `L : List (GlobalTheory.GLq.Pc g)`, and any finite set `I : Finset (Fin L.length)`,

$$
\operatorname{degL}\big((I.\operatorname{sort}(\le)).\operatorname{map} L.\operatorname{get}\big)
=
\sum_{i\in I} (L.\operatorname{get} i).1.
$$

Proof: unfold `degL`; identify the multiset of sorted indices with `I`, rewrite the list sum as a multiset sum, and then as the corresponding finite-set sum.

---

## D12. `GlobalTheory.GLq.IpCuspProd.perm_split`

For any natural number `g` (no prime hypothesis needed), any list `L : List (GlobalTheory.GLq.Pc g)`, and any finite set `I : Finset (Fin L.length)`, the concatenation

$$
(I.\operatorname{sort}(\le)).\operatorname{map} L.\operatorname{get}
\mathbin{+\!\!+}
(I^\complement.\operatorname{sort}(\le)).\operatorname{map} L.\operatorname{get}
$$

is a permutation of `L`.

Proof: use multiset equality, the fact that `I` and its complement form a disjoint union of all indices, and the identity that the list of all indices mapped through `L.get` is `L`.

---

## D13. `GlobalTheory.GLq.IpCuspProd.mem_sort_map`

For any natural number `g` (no prime hypothesis needed), any list `L : List (GlobalTheory.GLq.Pc g)`, any finite set `I : Finset (Fin L.length)`, and any `p : GlobalTheory.GLq.Pc g`, if

$$
p\in (I.\operatorname{sort}(\le)).\operatorname{map} L.\operatorname{get},
$$

then `p ∈ L`.

Proof: an element of the mapped sorted sublist is `L.get j` for some index `j`; every list entry is a member of the list.

---

## D14. `GlobalTheory.GLq.IpCuspProd.ip_triv`

Let `g` be prime. Then

$$
\operatorname{ip}\big(\operatorname{hcL}([],0),\ \operatorname{hcL}([],0)\big)=1,
$$

where `[]` is the empty list of `GlobalTheory.GLq.Pc g`.

Proof: use `GlobalTheory.GLq.hcL_nil` to identify `hcL [] 0` with the constant function `1`; then the inner product of the constant function `1` with itself on a finite group is `1`.

---

## D15. `GlobalTheory.GLq.IpCuspProd.entN_fin'`

For any natural number `g` (no prime hypothesis needed), any `n : ℕ`, any matrix `M : GlobalTheory.GLq.Mt g n`, and any `u v : Fin n`,

$$
\operatorname{entN}(M,u,v)=M(u,v).
$$

Proof: unfold `entN`; because `u` and `v` are indices in `Fin n`, the bounds condition is true.

---

## D16. `GlobalTheory.GLq.IpCuspProd.hcL_single`

Let `g` be prime, let `d : ℕ`, and let `χ : GlobalTheory.GLq.Gn g d → ℂ`. If `GlobalTheory.GLq.IsClass χ`, then

$$
\operatorname{hcL}\big([\langle d,\chi\rangle], d\big)=\chi.
$$

Proof: evaluate both sides at an arbitrary `x : Gn g d`. Expand `hcL` on a singleton list using `hcL_cons`. Since the tail is empty, its contribution is constant `1`. For every `d × d` matrix, the condition `InPar d` is vacuous, so the filter is all matrices. Also `tl d y = y` by `entN_fin'`, and `toG` of the unit `y` is `y`. The summand becomes `χ(y^{-1}xy)`, which equals `χ(x)` because `χ` is a class function. The sum is `|Gn g d| · χ(x)`, and the outer factor `|Gn g d|^{-1}` cancels it.

---

## D17. `GlobalTheory.GLq.IpCuspProd.ip_long_cusp`

Let `g` be prime, let `a : ℕ`, let `ψ : GlobalTheory.GLq.Gn g a → ℂ`, and assume `GlobalTheory.GLq.IsCusp ψ`. Let `K : List (GlobalTheory.GLq.Pc g)` and assume

$$
2\le K.\operatorname{length},\qquad
\operatorname{degL}(K)=a,\qquad
\forall p\in K,\ \operatorname{IsCusp}(p.2).
$$

Then

$$
\operatorname{ip}\big(\operatorname{hcL}(K,a),\ \psi\big)=0.
$$

Proof: write `K = p :: r`. Since `2 ≤ K.length`, the tail `r` is nonempty. From `degL(K)=a` and `degL_cons`, we have `a = p.1 + degL r`. Expand `hcL(K,a)` using `hcL_cons` and commute the inner product by `ip_comm`. Apply Harish-Chandra Frobenius reciprocity, `GlobalTheory.T.harishChandra_frobenius_reciprocity`, to `ψ` and the product function from the head `p` and the tail `r`. The class hypothesis on `ψ` comes from `isChar_of_isCusp` and `isClass_of_isChar`. The resulting restricted function is zero by `GlobalTheory.T.harishChandraRestrictionTwoBlock_cuspidal_eq_zero`, using that `p.1 > 0` from the cusp condition and that `p.1 < p.1 + degL r` because `r` has positive degree by `degL_pos`. Hence the inner product is zero.

---

## D18. `GlobalTheory.GLq.IpCuspProd.ip_single_cusp`

Let `g` be prime, let `a : ℕ`, let `ψ : GlobalTheory.GLq.Gn g a → ℂ`, and assume `GlobalTheory.GLq.IsCusp ψ`. Let `p : GlobalTheory.GLq.Pc g` and assume

$$
\operatorname{IsCusp}(p.2),\qquad p.1=a.
$$

Then

$$
\operatorname{ip}\big(\operatorname{hcL}([p],a),\ \psi\big)
=
\begin{cases}
1, & p=\langle a,\psi\rangle,\\
0, & \text{otherwise}.
\end{cases}
$$

Proof: write `p = ⟨d,χ⟩`. From `p.1=a`, get `d=a`. By `hcL_single`, using that `χ` is a class function because it is a cuspidal irreducible character, we have `hcL [⟨d,χ⟩] d = χ`. Thus the inner product is `ip χ ψ`. Both `χ` and `ψ` are irreducible characters, so the central idempotent orthogonality theorem `GlobalTheory.T.centralIdempotentOfIrrCharacter_orthogonal_central` gives `ip χ ψ = 1` if `χ = ψ` and `0` otherwise. This is exactly the displayed case distinction.

---

## D19. `GlobalTheory.GLq.IpCuspProd.ip_sub_cusp`

Let `g` be prime, let `L : List (GlobalTheory.GLq.Pc g)`, and assume

$$
\forall p\in L,\ \operatorname{IsCusp}(p.2).
$$

Let `a : ℕ`, let `ψ : GlobalTheory.GLq.Gn g a → ℂ`, and assume `GlobalTheory.GLq.IsCusp ψ`. Let `I : Finset (Fin L.length)` and assume

$$
\sum_{i\in I} (L.\operatorname{get} i).1 = a.
$$

Then

$$
\operatorname{ip}\left(
\operatorname{hcL}\big((I.\operatorname{sort}(\le)).\operatorname{map} L.\operatorname{get}, a\big),
\psi
\right)
=
\begin{cases}
1, & \exists i,\ I=\{i\}\ \text{and}\ L.\operatorname{get} i=\langle a,\psi\rangle,\\
0, & \text{otherwise}.
\end{cases}
$$

Proof: split according to the cardinality of `I`. If `|I| ≥ 2`, then the sublist indexed by `I` has length at least `2`, its degree is `a` by `degL_sort` and the hypothesis, and all its entries are cuspidal. Then `ip_long_cusp` gives inner product `0`; the right side is also `0` because `I` is not a singleton. If `|I| = 0`, the degree hypothesis gives `0=a`, contradicting `0<a` from `IsCusp ψ`. If `|I| = 1`, say `I={i}`, then the sorted mapped sublist is the singleton `L.get i`, and the degree hypothesis says `(L.get i).1=a`. Apply `ip_single_cusp`: the inner product is `1` exactly when `L.get i=\langle a,\psi\rangle`, and `0` otherwise. This matches the stated condition.

---

## D20. `GlobalTheory.GLq.IpCuspProd.finiteRing_sq_sub_mul_sq_eq_of_card`

Let `g` be prime. For all lists `L' L : List (GlobalTheory.GLq.Pc g)` and all `n : ℕ`, assume

$$
\operatorname{degL}(L)=n,\qquad
\operatorname{degL}(L')=n,
$$

$$
\forall p\in L,\ \operatorname{IsCusp}(p.2),\qquad
\forall p\in L',\ \operatorname{IsCusp}(p.2).
$$

Then

$$
\bigl(\neg L.\operatorname{Perm}(L')\ \Rightarrow\ 
\operatorname{ip}(\operatorname{hcL}(L,n),\operatorname{hcL}(L',n))=0\bigr)
$$

and

$$
\bigl(L.\operatorname{Perm}(L')\ \Rightarrow\ 
L.\operatorname{Nodup}\ \Rightarrow\
\operatorname{ip}(\operatorname{hcL}(L,n),\operatorname{hcL}(L',n))=1\bigr).
$$

Proof: proceed by induction on `L'`.

Base case `L' = []`: then `degL L'=0`, so `n=0`. From `degL L=0` and the cusp hypothesis on `L`, `eq_nil_of_degL` gives `L=[]`. The first implication is vacuous because `[]` is a permutation of `[]`; the second follows from `ip_triv`.

Cons case `L' = ⟨a,ψ⟩ :: M`: from `degL L' = a + degL M` and `degL L=n`, we have `degL L = a + degL M`. The head `ψ` is cuspidal, and all entries of `M` are cuspidal. Use `GlobalTheory.T.harishChandraProductList_isCharacter_and_perm_invariant` to see that `hcL L n` is a character, hence a class function. Expand `hcL(⟨a,ψ⟩::M,n)` via `hcL_cons` and apply `GlobalTheory.T.harishChandra_frobenius_reciprocity`. Then use `GlobalTheory.T.harishChandraRestriction_cuspidal_product_sum_subsets` to expand the restriction as a sum over subsets `I` of indices of `L` with total degree `a`. Applying `ip_sum_left` and `ip_prod` gives the key identity

$$
\operatorname{ip}(\operatorname{hcL}(L,n),\operatorname{hcL}(\langle a,\psi\rangle::M,n))
=
\sum_{\substack{I\subseteq \operatorname{Fin} L.\operatorname{length}\\
\sum_{i\in I}(L.\operatorname{get} i).1=a}}
\operatorname{ip}\big(\operatorname{hcL}((I.\operatorname{sort}(\le)).\operatorname{map} L.\operatorname{get},a),\psi\big)
\cdot
\operatorname{ip}\big(\operatorname{hcL}((I^\complement.\operatorname{sort}(\le)).\operatorname{map} L.\operatorname{get},\operatorname{degL} M),\operatorname{hcL}(M,\operatorname{degL} M)\big).
$$

For the non-permutation implication, evaluate the first factor by `ip_sub_cusp`. If `I` is not a singleton witnessing `L.get i = ⟨a,ψ⟩`, the first factor is `0`. If it is such a singleton, `perm_split` shows that `L` is a permutation of `⟨a,ψ⟩` followed by the complement sublist. If the second factor were nonzero, the induction hypothesis would force the complement sublist to be a permutation of `M`; then `L` would be a permutation of `⟨a,ψ⟩::M = L'`, contradiction. Thus the second factor is `0`, and the whole sum is `0`.

For the permutation-and-`Nodup` implication, assume `L` is a permutation of `L'` and `L` has no duplicates. Then there is an index `i₀` with `L.get i₀ = ⟨a,ψ⟩`. The subset `I₀={i₀}` occurs in the index set. For `I₀`, `ip_sub_cusp` gives first factor `1`; `perm_split` and the permutation hypothesis show that the complement sublist is a permutation of `M`, and it inherits `Nodup`, so the induction hypothesis gives second factor `1`. For any other `I` in the sum, if `ip_sub_cusp` gave first factor `1`, then `I` would be a singleton `{i}` with `L.get i = ⟨a,ψ⟩`; `Nodup` and `L.get i₀=⟨a,ψ⟩` force `i=i₀`, hence `I=I₀`, contradiction. Thus all other terms are `0`, and the sum is `1`.

---

## D21. `GlobalTheory.GLq.IpCuspProd.ip_hcL_cusp`

For all natural numbers `g`, all prime hypotheses `[Fact g.Prime]`, all lists `L L' : List (GlobalTheory.GLq.Pc g)`, and all `n : ℕ`, assume

$$
\operatorname{degL}(L)=n,\qquad
\operatorname{degL}(L')=n,
$$

$$
\forall p\in L,\ \operatorname{IsCusp}(p.2),\qquad
\forall p\in L',\ \operatorname{IsCusp}(p.2).
$$

Then

$$
\bigl(\neg L.\operatorname{Perm}(L')\ \Rightarrow\ 
\operatorname{ip}(\operatorname{hcL}(L,n),\operatorname{hcL}(L',n))=0\bigr)
$$

and

$$
\bigl(L.\operatorname{Nodup}\ \Rightarrow\
\operatorname{ip}(\operatorname{hcL}(L,n),\operatorname{hcL}(L,n))=1\bigr).
$$

Proof: apply `finiteRing_sq_sub_mul_sq_eq_of_card`. The first conjunct is obtained by applying the previous theorem with first list `L'` and second list `L`; its first implication gives exactly the stated vanishing when `L` is not a permutation of `L'`. The second conjunct is obtained by applying the previous theorem with both lists equal to `L`; using reflexivity of list permutation and the hypothesis `L.Nodup`, its second implication gives `ip(hcL L n, hcL L n)=1`.
