---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraSeriesLabelMulOfConstituent.lean"
declarations: ["GlobalTheory.GLq.LabelMul.ip_add_right", "GlobalTheory.GLq.LabelMul.isChar_of_isIrr", "GlobalTheory.GLq.LabelMul.ip_nat", "GlobalTheory.GLq.LabelMul.exists_add_of_ip_ne_zero", "GlobalTheory.GLq.LabelMul.hc_add_left", "GlobalTheory.GLq.LabelMul.hc_add_right", "GlobalTheory.GLq.LabelMul.degL_append", "GlobalTheory.GLq.LabelMul.hcL_append", "GlobalTheory.GLq.LabelMul.hasLabel_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f59c472149b69a0c64fbb9c94d71dccdde5173267ffd434320c6125f97d15c22", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 1, "verified": 9, "wrong": 0}
---

# Setting

The module is in the namespace `GlobalTheory.GLq.LabelMul`. It opens `GlobalTheory.GLq`, `GlobalTheory.GLp`, `Formalism.MainNotions.ArithmeticCylinders`, `Polynomial`, and scoped `Classical`. The module introduces only theorems; there are no new definitions, structures, classes, or instances. The proofs use classical logic where needed, for example for equality/decidability of complex-valued functions in lists.

In D1–D5, the group `G` is a type in `Type` (not an arbitrary universe), equipped with a group structure; D1 and D3–D5 also assume `G` is finite. The functions involved are complex-valued functions on `G`. The notation `ip` is the inner product from the reference material, and a list sum of functions is pointwise.

From D6 onward the ambient variable is a natural number `g` with the assumption that `g` is prime, written as a `Fact g.Prime` instance, except in D8 where this prime assumption is explicitly omitted. We use the reference abbreviations `Gn g n = GL (Fin n) (ZMod g)` and `Pc g = Σ d : ℕ, (Gn g d → ℂ)`. The functions `hc`, `hcL`, `degL`, `HasLabel`, and `LabelDatum` are those from the reference material. All types appearing in these statements lie in `Type` (universe 0), not in an arbitrary universe. D10 explicitly quantifies `g` and the prime fact, so its `g` is not an additional ambient parameter.

## D1. `GlobalTheory.GLq.LabelMul.ip_add_right`

Let `G` be a finite group, with `G` a type in `Type`, and let `χ`, `φ`, `ψ : G → ℂ`. Then

$$
\operatorname{ip}(\chi,\varphi+\psi)
  =
  \operatorname{ip}(\chi,\varphi)+\operatorname{ip}(\chi,\psi),
$$

where addition of functions is pointwise.

The proof unfolds the definition of `ip`, uses pointwise addition, distributivity of multiplication over addition, and the fact that finite sums distribute over addition. No earlier declaration from this module is used.

## D2. `GlobalTheory.GLq.LabelMul.isChar_of_isIrr`

Let `G` be a group, with `G` a type in `Type`, and let `χ : G → ℂ`. If `χ` is irreducible in the sense `IsIrr χ`, then `χ` is a character in the sense `IsChar χ`.

The proof extracts from `IsIrr χ` a finite-dimensional complex representation `V` of `G` whose character is `χ`, together with the simplicity of `V`. It then forgets the simplicity condition, giving the required witness for `IsChar χ`.

## D3. `GlobalTheory.GLq.LabelMul.ip_sum_eq_count`

Let `G` be a finite group, let `χ : G → ℂ` be irreducible, let `L` be a list of complex-valued functions on `G`, and assume every member of `L` is irreducible. Then

$$
\operatorname{ip}\Bigl(\chi,\sum_{\rho\in L}\rho\Bigr)
  =
  \#\{\rho\in L:\rho=\chi\},
$$

where the count on the right is viewed as a complex number.

The proof is by induction on the list `L`. The empty case is immediate from the definition of `ip`. In the cons case, the sum splits as the head plus the tail. One uses D1, `ip_add_right`, to distribute the inner product over this sum, then the induction hypothesis for the tail. The inner product of `χ` with the head `ρ` is evaluated using the third part of `GlobalTheory.T.centralIdempotentOfIrrCharacter_orthogonal_central`: for irreducible `χ` and `ρ`,

$$
\operatorname{ip}(\chi,\rho)=
  \begin{cases}
    1,&\chi=\rho,\\
    0,&\chi\ne\rho.
  \end{cases}
$$

Finally the list-count recurrence `List.count_cons` is used; in the equal case a commutativity step aligns the addition.

## D4. `GlobalTheory.GLq.LabelMul.ip_nat`

Let `G` be a finite group, let `χ : G → ℂ` be irreducible, and let `φ : G → ℂ` be a character. Then there exists a natural number `k` such that

$$
\operatorname{ip}(\chi,\varphi)=k
$$

with `k` viewed as a complex number.

The proof uses the first part of `GlobalTheory.T.character_decomposition_and_classFunction_expansion` for the character `φ`. This gives a list `L` of irreducible functions whose sum is `φ`. Applying D3, `ip_sum_eq_count`, to this list gives

$$
\operatorname{ip}(\chi,\varphi)
  =
  \operatorname{ip}\Bigl(\chi,\sum_{\rho\in L}\rho\Bigr)
  =
  \#\{\rho\in L:\rho=\chi\},
$$

so the required natural number is the count of `χ` in `L`.

## D5. `GlobalTheory.GLq.LabelMul.exists_add_of_ip_ne_zero`

Let `G` be a finite group, let `χ : G → ℂ` be irreducible, let `φ : G → ℂ` be a character, and assume

$$
\operatorname{ip}(\chi,\varphi)\ne 0.
$$

Then there exists a function `ψ : G → ℂ` such that `ψ` is a character and

$$
\varphi=\chi+\psi
$$

pointwise.

The proof first uses the character decomposition theorem from the reference material to write `φ` as the sum of a list `L` of irreducible functions. By D3, the hypothesis says that the count of `χ` in `L` is nonzero, so `χ` occurs in `L`. Let `ψ` be the sum of the list `L` with one occurrence of `χ` erased. The last part of `GlobalTheory.T.character_decomposition_and_classFunction_expansion` shows that a sum of characters is a character; each erased entry is irreducible, hence a character by D2. Thus `ψ` is a character. Finally, the permutation `L ~ χ :: (L.erase χ)` gives

$$
\varphi = \sum L = \chi+\sum (L.\mathrm{erase}\ \chi)=\chi+\psi.
$$

## D6. `GlobalTheory.GLq.LabelMul.hc_add_left`

Assume `g` is prime. Let `a,b,n : ℕ`, let `α, α' : Gn g a → ℂ`, and let `β : Gn g b → ℂ`. Then, as functions on `Gn g n`,

$$
\operatorname{hc}(a,b,\alpha+\alpha',\beta,n)
  =
  \operatorname{hc}(a,b,\alpha,\beta,n)
  +
  \operatorname{hc}(a,b,\alpha',\beta,n).
$$

Thus Harish–Chandra induction `hc` is additive in its first argument.

The proof is by function extensionality at an arbitrary point `x`. It unfolds `hc` and `hcT`, uses pointwise addition, distributes the scalar factor and the finite sum, and splits according to the parabolic condition `InPar`. In the nonzero branch the identity is ring distributivity; in the zero branch both sides are zero.

## D7. `GlobalTheory.GLq.LabelMul.hc_add_right`

Assume `g` is prime. Let `a,b,n : ℕ`, let `α : Gn g a → ℂ`, and let `β, β' : Gn g b → ℂ`. Then, as functions on `Gn g n`,

$$
\operatorname{hc}(a,b,\alpha,\beta+\beta',n)
  =
  \operatorname{hc}(a,b,\alpha,\beta,n)
  +
  \operatorname{hc}(a,b,\alpha,\beta',n).
$$

Thus `hc` is additive in its second argument.

The proof is the same style as D6: function extensionality, unfolding `hc` and `hcT`, pointwise addition, distribution of multiplication over addition, distribution of finite sums, and a case split on `InPar`.

## D8. `GlobalTheory.GLq.LabelMul.degL_append`

Let `g : ℕ` be arbitrary; the prime assumption is omitted for this theorem. For any two lists `P,Q : List (Pc g)`,

$$
\operatorname{degL}(P{+\!+}Q)
  =
  \operatorname{degL}(P)+\operatorname{degL}(Q).
$$

Here `P++Q` is list concatenation and `degL` is the sum of the first components of the pairs in the list.

The proof unfolds `degL`, uses that mapping over a concatenated list gives the concatenation of the mapped lists, and that the sum of a concatenated list is the sum of the two list sums.

## D9. `GlobalTheory.GLq.LabelMul.hcL_append`

Assume `g` is prime. Let `P,Q : List (Pc g)`. Assume that every second component of a pair in `P` is a character, and similarly every second component of a pair in `Q` is a character. Then for every `n : ℕ` satisfying

$$
n=\operatorname{degL}(P)+\operatorname{degL}(Q),
$$

one has, as functions on `Gn g n`,

$$
\operatorname{hcL}(P{+\!+}Q,n)
  =
  \operatorname{hc}\bigl(\operatorname{degL}P,\operatorname{degL}Q,
    \operatorname{hcL}(P,\operatorname{degL}P),
    \operatorname{hcL}(Q,\operatorname{degL}Q),n\bigr).
$$

The proof first notes that `hcL Q (degL Q)` is a class function. This uses `GlobalTheory.T.harishChandraProductList_isCharacter_and_perm_invariant` to show that `hcL Q (degL Q)` is a character, and then uses `GlobalTheory.T.character_decomposition_and_classFunction_expansion` to conclude that a character is a class function.

The main argument is by induction on `P`. In the empty case, `degL [] = 0`, `hcL [] 0` is the constant-one function, and the desired equality reduces to the left-unit identity from `GlobalTheory.T.harishChandraInductionExteriorProduct_assoc_comm`:

$$
\operatorname{hc}(0,d,1,\gamma,d)=\gamma,
$$

with `d = degL Q` and `γ = hcL Q (degL Q)`, using the symmetry of equality.

In the cons case, write `P = p :: P'`. The induction hypothesis is applied to `P'` and `Q`. The hypotheses that the second components are characters are restricted to `P'`. One also shows that `hcL P' (degL P')` and `p.2` are class functions, again using the reference product-list theorem and the character-to-class theorem. For `n = p.1 + degL P' + degL Q`, one expands `hcL ((p::P')++Q,n)` using the recursive definition of `hcL`, rewrites the inner `hcL (P'++Q, degL(P'++Q))` by the induction hypothesis, and uses D8, `degL_append`, to identify `degL(P'++Q)` with `degL P' + degL Q`. The associativity part of `GlobalTheory.T.harishChandraInductionExteriorProduct_assoc_comm` then gives the required equality:

$$
\operatorname{hc}(p.1+\operatorname{degL}P',\operatorname{degL}Q,
    \operatorname{hc}(p.1,\operatorname{degL}P',p.2,
      \operatorname{hcL}P',\operatorname{degL}P'),
    \operatorname{hcL}Q,n)
  =
  \operatorname{hc}(p.1,\operatorname{degL}P'+\operatorname{degL}Q,p.2,
    \operatorname{hc}(\operatorname{degL}P',\operatorname{degL}Q,
      \operatorname{hcL}P',\operatorname{hcL}Q),n),
$$

and the left-hand side is the expansion for `p :: P'`.

## D10. `GlobalTheory.GLq.LabelMul.hasLabel_mul`

For every natural number `g` with `g` prime, every label datum `L : LabelDatum g`, every `a,b,n : ℕ`, every functions

$$
\chi : Gn g n \to ℂ,\qquad
  \alpha : Gn g a \to ℂ,\qquad
  \beta : Gn g b \to ℂ,
$$

and every polynomials `f₁,f₂` over `ZMod g`, assume:
1. `n = a + b`;
2. `χ`, `α`, and `β` are irreducible in the sense `IsIrr`;
3. `α` has label `f₁` in the sense `HasLabel L α f₁`;
4. `β` has label `f₂` in the sense `HasLabel L β f₂`;
5. $\operatorname{ip}(\chi,\operatorname{hc}(a,b,\alpha,\beta,n))\ne 0$.

Then `χ` has label `f₁ * f₂` in the sense

$$
\operatorname{HasLabel} L \chi (f_1 f_2).
$$

The proof unpacks the two label hypotheses. Thus `α` has label `f₁` via a list `P` of pairs consisting of a polynomial and a cusp function, satisfying the cusp conditions, with degree `degL(P.snd)=a`, product of first components `f₁`, and nonzero inner product of `α` with `hcL(P,a)`. Similarly `β` has label `f₂` via a list `Q`, with degree `b`, product `f₂`, and nonzero inner product of `β` with `hcL(Q,b)`.

Each cusp function is irreducible, hence a character by D2. Therefore all second components of `P` and `Q` are characters. The reference theorem `GlobalTheory.T.harishChandraProductList_isCharacter_and_perm_invariant` then shows that `hcL(P,a)` and `hcL(Q,b)` are characters. Applying D5, `exists_add_of_ip_ne_zero`, to `α` and `hcL(P,a)` gives a character `A` such that

$$
\operatorname{hcL}(P,a)=\alpha+A.
$$

Applying D5 again to `β` and `hcL(Q,b)` gives a character `B` such that

$$
\operatorname{hcL}(Q,b)=\beta+B.
$$

The witness for `HasLabel L χ (f₁ f₂)` is the concatenated list `P ++ Q`. The cusp conditions for its entries follow from those for `P` and `Q`. Its degree is computed using D8, `degL_append`, together with the degree equalities for `P` and `Q` and the hypothesis `n = a + b`. The product of first components is `f₁ * f₂` by the product-over-append identity.

It remains to show the nonzero inner product condition. By D9, `hcL_append`, using the character assumptions on `P` and `Q` and `n = a + b`,

$$
\operatorname{hcL}(P{+\!+}Q,n)
  =
  \operatorname{hc}\bigl(a,b,\operatorname{hcL}(P,a),\operatorname{hcL}(Q,b),n\bigr).
$$

Substituting the two decompositions gives

$$
\operatorname{hc}\bigl(a,b,\alpha+A,\beta+B,n\bigr).
$$

Using D6 and D7, this expands as the sum of the four functions

$$
\operatorname{hc}(a,b,\alpha,\beta,n),\quad
  \operatorname{hc}(a,b,\alpha,B,n),\quad
  \operatorname{hc}(a,b,A,\beta,n),\quad
  \operatorname{hc}(a,b,A,B,n).
$$

Using D1 three times, the inner product of `χ` with this sum distributes into the sum of the four corresponding inner products.

The first part of `GlobalTheory.T.harishChandra_induction_character_restriction_decomp` shows that each of these four `hc` functions is a character: the relevant inputs are `α`, `β`, `A`, and `B`, and the first two are characters because irreducible functions are characters by D2, while `A` and `B` are characters by construction. Applying D4, `ip_nat`, to `χ` and each of the four character functions gives natural numbers `k₁,k₂,k₃,k₄` equal to the four inner products.

The assumed nonzero condition

$$
\operatorname{ip}(\chi,\operatorname{hc}(a,b,\alpha,\beta,n))\ne 0
$$

says exactly that `k₁ ≠ 0`. Since the `kᵢ` are natural numbers, the total

$$
k_1+k_2+(k_3+k_4)
$$

is nonzero. Therefore the total inner product for the concatenated list is nonzero. This verifies the final condition in `HasLabel L χ (f₁ f₂)`, completing the proof.
