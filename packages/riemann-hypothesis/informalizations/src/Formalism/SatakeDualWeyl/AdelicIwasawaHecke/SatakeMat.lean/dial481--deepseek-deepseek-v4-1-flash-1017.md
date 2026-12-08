---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SatakeMat.lean"
declarations: ["Formalism.UG.P.satakePairs", "Formalism.UG.P.satake_exists_perm"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5863a9fc68895a35628f88e37cbbf3883d35996b73fa9c6b71003fa9a284aaa8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 31, "undecided": 19, "verified": 2, "wrong": 10}
---

# Setting

This is a noncomputable section in the namespace `Formalism.UG.P`, with `Matrix` and `Formalism.UG` opened. Throughout, `L` is a field type, `O` is a subring of `L`, and `n` is a natural number. In the declarations, `L` and `n` are implicit parameters; `O` is explicit whenever it occurs, except that in the source it is temporarily made implicit before `satakeD_mul_inv` and `satakeD_inv_mul`, and then made explicit again before `satakeGL`. We write `Fin n` for the finite type of natural numbers less than `n`, and `Finset (Fin n)` for finite subsets of it. Matrices are over `L` unless stated otherwise; membership “in `O`” for an element of `L` means membership in the subring `O`. The group `GL (Fin n) L` is the group of invertible `n × n` matrices over `L`. All declarations are noncomputable.

## D1. `Formalism.UG.P.satakePairs`

Abbreviation. For an implicit natural number `n` and an explicit finite set `S` of elements of `Fin n`, `satakePairs S` is the type of ordered pairs `(a,l)` with `a,l ∈ Fin n` such that
- `a ∈ S`,
- `l ∉ S`,
- `a < l`.

Thus it is the subtype of `Fin n × Fin n` consisting of such pairs. It is a type, not a proposition. Neither `L` nor `O` occurs in it.

## D2. `Formalism.UG.P.satakePairs_card`

Theorem. For every finite set `S` of `Fin n`,

$$
\operatorname{Fintype.card}(\mathrm{satakePairs}(S))
=
\mathrm{satakeInv}(\operatorname{univ}, S),
$$

where `univ` is the full finite set `Fin n` and `satakeInv` is the reference quantity `Formalism.UG.P.satakeInv`.

Proof: The proof unfolds `satakeInv` and counts the subtype of pairs by the first projection to `S`. It uses `Finset.card_eq_sum_card_fiberwise` with the first projection, then for each `a ∈ S` identifies the possible second coordinates with the filtered set of `l ∉ S` satisfying `a < l`. It uses injectivity of `l ↦ (a,l)` via `Finset.card_image_of_injective` and an extensional membership check.

## D3. `Formalism.UG.P.satakeN`

Definition. Parameters: explicit `O : Subring L`, implicit `n : ℕ`, explicit `S : Finset (Fin n)`, explicit `c : satakePairs S → O`. It returns an `n × n` matrix over `L`. Its entry at row `a` and column `l` is

$$
\begin{cases}
(c(a,l) : L), & \text{if } a\in S,\ l\notin S,\ a<l,\\
0, & \text{otherwise}.
\end{cases}
$$

Here `(a,l)` is regarded as an element of `satakePairs S` using the displayed hypotheses. Thus `satakeN O S c` is supported strictly above the diagonal, with nonzero possible entries only from `S` to its complement.

## D4. `Formalism.UG.P.satakeD`

Definition. Parameters: implicit `L`, implicit `n`, explicit `π : L`, explicit `S : Finset (Fin n)`. It returns the diagonal `n × n` matrix over `L` whose diagonal entry at `a` is

$$
\begin{cases}
\pi, & a\in S,\\
1, & a\notin S.
\end{cases}
$$

No `O` occurs in this declaration.

## D5. `Formalism.UG.P.satakeN_mem`

Theorem. Let `O : Subring L`, `S : Finset (Fin n)`, `c : satakePairs S → O`, and `a,l : Fin n`. Then

$$
(\mathrm{satakeN}_O(S,c))_{a,l} \in O,
$$

where the left side is regarded as an element of `L`.

Proof: Unfold the defining conditional of `satakeN`. In the nonzero case the entry is the coercion to `L` of `c(a,l) : O`, hence lies in `O`; in the zero case it is `0`, which lies in `O`.

## D6. `Formalism.UG.P.satakeN_mul_self`

Theorem. Let `S : Finset (Fin n)` and `c,c' : satakePairs S → O`. Then

$$
\mathrm{satakeN}_O(S,c)\cdot \mathrm{satakeN}_O(S,c') = 0,
$$

the zero `n × n` matrix over `L`.

Proof: Extensionality on entries and the matrix multiplication formula reduce to a sum over `b : Fin n`. If `b ∈ S`, the first factor entry at `(a,b)` vanishes because `satakeN` requires the column index to be outside `S`. If `b ∉ S`, the second factor entry at `(b,l)` vanishes because `satakeN` requires the row index to be in `S`. Hence every summand is zero.

## D7. `Formalism.UG.P.satakeN_mul_diag`

Theorem. Let `S,S' : Finset (Fin n)`, `c : satakePairs S → O`, `c' : satakePairs S' → O`, and `a : Fin n`. Then

$$
(\mathrm{satakeN}_O(S,c)\cdot \mathrm{satakeN}_O(S',c'))_{a,a}=0.
$$

Proof: Use the matrix multiplication formula and split on whether `a < b`. If `a < b`, then the second factor entry at `(b,a)` vanishes because it would require `b < a`, contradicting asymmetry of `<`. If not `a < b`, the first factor entry at `(a,b)` vanishes because it would require `a < b`.

## D8. `Formalism.UG.P.satakeN_diag`

Theorem. For `S : Finset (Fin n)`, `c : satakePairs S → O`, and `a : Fin n`,

$$
(\mathrm{satakeN}_O(S,c))_{a,a}=0.
$$

Proof: The defining condition for a nonzero entry includes `a < a`, which is impossible.

## D9. `Formalism.UG.P.satakeN_lower`

Theorem. For `S : Finset (Fin n)`, `c : satakePairs S → O`, and `a,l : Fin n` with `l < a`,

$$
(\mathrm{satakeN}_O(S,c))_{a,l}=0.
$$

Proof: A nonzero entry would require `a < l`, contradicting `l < a` by asymmetry of `<`.

## D10. `Formalism.UG.P.satakeD_mul_inv`

Theorem. For nonzero `π : L` and `S : Finset (Fin n)`,

$$
\mathrm{satakeD}(\pi,S)\cdot \mathrm{satakeD}(\pi^{-1},S)=1,
$$

the identity `n × n` matrix over `L`. Here `O` is not a parameter.

Proof: Multiplication of diagonal matrices is diagonal multiplication. The resulting diagonal matrix has entries `π · π^{-1}` on `S` and `1 · 1` off `S`; using `π ≠ 0`, both are `1`. Thus it is the identity diagonal matrix.

## D11. `Formalism.UG.P.satakeD_inv_mul`

Theorem. For nonzero `π : L` and `S : Finset (Fin n)`,

$$
\mathrm{satakeD}(\pi^{-1},S)\cdot \mathrm{satakeD}(\pi,S)=1.
$$

Proof: The same diagonal-entry computation as in D10, in the reverse order.

## D12. `Formalism.UG.P.satakeGL`

Definition. Parameters: explicit `O : Subring L`, implicit `L`, implicit `n`, implicit `π : L`, explicit `hπ : π ≠ 0`, explicit `S : Finset (Fin n)`, explicit `c : satakePairs S → O`. It defines an element of `GL (Fin n) L`, i.e. an invertible `n × n` matrix over `L`, by

$$
\text{value matrix} = (1+\mathrm{satakeN}_O(S,c))\,\mathrm{satakeD}(\pi,S),
$$

with inverse matrix

$$
\mathrm{satakeD}(\pi^{-1},S)\,(1-\mathrm{satakeN}_O(S,c)).
$$

The unit axioms hold because `satakeN` squares to zero (D6), so `(1+N)(1-N)=1` and `(1-N)(1+N)=1`, and because `satakeD(π,S)` and `satakeD(π^{-1},S)` are inverse diagonal matrices (D10, D11).

## D13. `Formalism.UG.P.satakeGL_apply`

Theorem. For nonzero `π : L`, `S : Finset (Fin n)`, `c : satakePairs S → O`, and `a,l : Fin n`, the matrix entry of `satakeGL O hπ S c` at `(a,l)` is

$$
\bigl((1)_{a,l} + (\mathrm{satakeN}_O(S,c))_{a,l}\bigr)
\cdot
\begin{cases}
\pi, & l\in S,\\
1, & l\notin S.
\end{cases}
$$

Here `(1)_{a,l}` is the Kronecker delta: `1` if `a=l` and `0` otherwise.

Proof: Unfold the value matrix as `(1+N)·satakeD(π,S)` and use the formula for multiplying by a diagonal matrix, together with `Matrix.add_apply`.

## D14. `Formalism.UG.P.satakeGL_lower`

Theorem. For nonzero `π : L`, `S : Finset (Fin n)`, `c : satakePairs S → O`, and `a,l : Fin n` with `l < a`,

$$
(\mathrm{satakeGL}_O(hπ,S,c))_{a,l}=0.
$$

Proof: Use D13. Since `l < a`, the identity entry `(1)_{a,l}` is zero. By D9, the `satakeN` entry is zero. Thus the sum is zero and the product is zero.

## D15. `Formalism.UG.P.satakeGL_diag`

Theorem. For nonzero `π : L`, `S : Finset (Fin n)`, `c : satakePairs S → O`, and `a : Fin n`,

$$
(\mathrm{satakeGL}_O(hπ,S,c))_{a,a}
=
\begin{cases}
\pi, & a\in S,\\
1, & a\notin S.
\end{cases}
$$

Proof: Use D13. The identity entry at `(a,a)` is `1`, and by D8 the `satakeN` entry is zero. Hence the diagonal entry is exactly the diagonal entry of `satakeD(π,S)`.

## D16. `Formalism.UG.P.satake_mem_glint`

Theorem. Let `g : GL (Fin n) L`. Suppose

$$
\forall a,b,\quad (g)_{a,b}\in O
$$

and

$$
\forall a,b,\quad (g^{-1})_{a,b}\in O,
$$

where `g^{-1}` is the inverse in `GL (Fin n) L` and entries are regarded in `L`. Then

$$
g \in \mathrm{GLint}(\mathrm{Fin}\ n,O).
$$

Here `GLint` is the reference subgroup of `GL (Fin n) L` defined as the range of the coefficient extension `O → L`.

Proof: Let `φ` be the injective ring homomorphism from matrices over `O` to matrices over `L` induced by the inclusion `O → L`. Using the two entrywise hypotheses, construct matrices `M,M'` over `O` whose images under `φ` are `g` and `g^{-1}`. Since `g·g^{-1}=1` and `g^{-1}·g=1`, injectivity of `φ` gives `M·M'=1` and `M'·M=1` over `O`. Thus `M` is a unit of the matrix ring over `O`, and `g` is the image of that unit. Therefore `g` lies in the range of the coefficient-extension map, i.e. in `GLint`.

## D17. `Formalism.UG.P.satake_glint_entry`

Theorem. Let `g : GL (Fin n) L` and suppose `g ∈ GLint (Fin n,O)`. Then for all `a,b : Fin n`,

$$
(g)_{a,b}\in O.
$$

Proof: Unfold `GLint` as the range of the coefficient-extension map. Choose an invertible matrix `x` over `O` mapping to `g`. Each entry of `g` is the image in `L` of the corresponding entry of `x`, hence lies in `O`.

## D18. `Formalism.UG.P.satakeU`

Definition. Parameters: explicit `O : Subring L`, implicit `n`, explicit `S : Finset (Fin n)`, explicit `c : satakePairs S → O`. It defines an element of `GL (Fin n) L` whose value matrix is

$$
1+\mathrm{satakeN}_O(S,c)
$$

and whose inverse matrix is

$$
1-\mathrm{satakeN}_O(S,c).
$$

The unit axioms hold because `satakeN` squares to zero (D6).

## D19. `Formalism.UG.P.satakeU_mem`

Theorem. For `S : Finset (Fin n)` and `c : satakePairs S → O`,

$$
\mathrm{satakeU}_O(S,c)\in \mathrm{GLint}(\mathrm{Fin}\ n,O).
$$

Proof: Apply D16. The entries of `1+N` and `1-N` are sums or differences of an identity entry, which is `0` or `1` in `O`, and an entry of `satakeN`, which lies in `O` by D5. Hence both the matrix and its inverse have all entries in `O`.

## D20. `Formalism.UG.P.satakeP`

Definition. Parameter: implicit `L`, implicit `n`, explicit `σ : Equiv.Perm (Fin n)`. It defines an element of `GL (Fin n) L` whose value matrix is the permutation matrix associated to `σ`, and whose inverse matrix is the permutation matrix associated to `σ.symm`. The unit axioms follow from the composition laws for permutation matrices: the matrix of `σ` composed with the matrix of `σ.symm` is the identity, and similarly in the reverse order. No `O` occurs.

## D21. `Formalism.UG.P.permMatrix_mem_integralGL`

Theorem. For every permutation `σ` of `Fin n`,

$$
\mathrm{satakeP}_L(\sigma)\in \mathrm{GLint}(\mathrm{Fin}\ n,O).
$$

Proof: Apply D16. The entries of the permutation matrix of `σ` and of its inverse permutation matrix are each either `0` or `1`; both lie in the subring `O`.

## D22. `Formalism.UG.P.satake_exists_perm`

Theorem. For every `S : Finset (Fin n)`, there exists a permutation `σ` of `Fin n` such that for every `a : Fin n`,

$$
a\in S
\quad\Longleftrightarrow\quad
(\sigma(a) : \mathbb N) < S.\mathrm{card}.
$$

Equivalently, `σ` maps `S` onto the initial segment `{0,1,...,|S|-1}` of `Fin n`.

Proof: Use the canonical equivalence between the subtype `S` and `Fin (S.card)`, compose with the order-preserving embedding `Fin (S.card) → Fin n` using `S.card ≤ n`, and extend this embedding of the subtype to a permutation of `Fin n` by `extendSubtype`. For `a ∈ S`, the extended permutation agrees with the original embedding and satisfies the inequality; for `a ∉ S`, it avoids the initial segment.

## D23. `Formalism.UG.P.satakeGL_mem_doset`

Theorem. For nonzero `π : L`, `S : Finset (Fin n)`, and `c : satakePairs S → O`, there exist `a,b ∈ GLint (Fin n,O)` such that the matrix of `satakeGL O hπ S c` equals

$$
a \cdot \mathrm{diagJ}(n,\pi,S.\mathrm{card}) \cdot b,
$$

where the product is in `n × n` matrices over `L`. Here `diagJ(n,π,j)` is the reference diagonal matrix with entry `π` when the index is `< j` and `1` otherwise.

Proof: Use D22 to choose a permutation `σ` mapping `S` onto the initial segment of size `|S|`. Take

$$
a=\mathrm{satakeU}_O(S,c)\cdot \mathrm{satakeP}(\sigma),
\qquad
b=\mathrm{satakeP}(\sigma^{-1}).
$$

Both lie in `GLint` by D19 and D21 and closure under multiplication. The matrix identity reduces to

$$
\mathrm{satakeD}(\pi,S)
=
P_\sigma \cdot \mathrm{diagJ}(n,\pi,|S|)\cdot P_\sigma^{-1},
$$

which is checked entrywise: the left entry is `π` exactly when the row lies in `S`, while the right entry is `π` exactly when `σ(row) < |S|`; these conditions are equivalent by the choice of `σ`.

## D24. `Formalism.UG.P.satakeGL_inv_mul_apply`

Theorem. For nonzero `π : L`, finite sets `S,S'`, coefficient functions `c : satakePairs S → O`, `c' : satakePairs S' → O`, and indices `a,l : Fin n`, the entry of

$$
(\mathrm{satakeGL}_O(hπ,S,c))^{-1}\cdot \mathrm{satakeGL}_O(hπ,S',c')
$$

at `(a,l)` equals

$$
\begin{cases}
\pi^{-1}, & a\in S,\\
1, & a\notin S,
\end{cases}
\;\cdot\;
\bigl((1-\mathrm{satakeN}_O(S,c))\cdot(1+\mathrm{satakeN}_O(S',c'))\bigr)_{a,l}
\;\cdot\;
\begin{cases}
\pi, & l\in S',\\
1, & l\notin S'.
\end{cases}
$$

Proof: Unfold the inverse and value matrices of `satakeGL`, use associativity of matrix multiplication, and use the formula for multiplication by the diagonal matrices `satakeD(π^{-1},S)` on the left and `satakeD(π,S')` on the right.

## D25. `Formalism.UG.P.satake_subset_of_mem`

Theorem. Let `π : L` satisfy `π ≠ 0` and `π^{-1} ∉ O`. Let `S,S' : Finset (Fin n)`, `c : satakePairs S → O`, `c' : satakePairs S' → O`. If

$$
(\mathrm{satakeGL}_O(hπ,S,c))^{-1}\cdot \mathrm{satakeGL}_O(hπ,S',c')
\in \mathrm{GLint}(\mathrm{Fin}\ n,O),
$$

then `S ⊆ S'`.

Proof: Suppose `a ∈ S` but `a ∉ S'`. By D17, the `(a,a)` entry of the relative matrix lies in `O`. By D24, this entry equals

$$
\pi^{-1}\cdot
\bigl((1-\mathrm{satakeN}_O(S,c))(1+\mathrm{satakeN}_O(S',c'))\bigr)_{a,a}
\cdot 1.
$$

A direct diagonal computation, using D8 and D7, shows the middle diagonal entry is `1`. Hence `π^{-1} ∈ O`, contradicting the hypothesis.

## D26. `Formalism.UG.P.satake_entry_of_mem`

Theorem. Let `π ≠ 0`, let `S : Finset (Fin n)`, let `c,c' : satakePairs S → O`, and suppose

$$
(\mathrm{satakeGL}_O(hπ,S,c))^{-1}\cdot \mathrm{satakeGL}_O(hπ,S,c')
\in \mathrm{GLint}(\mathrm{Fin}\ n,O).
$$

Then for every `p : satakePairs S`,

$$
\pi^{-1}\cdot\bigl((c'(p):L)-(c(p):L)\bigr)\in O.
$$

Proof: Write `p=(a,l)`, so `a∈S`, `l∉S`, and `a<l`. By D17, the `(a,l)` entry of the relative matrix lies in `O`. Apply D24: since `a∈S` and `l∉S`, the outer diagonal factors are `π^{-1}` and `1`. Expand

$$
(1-N_c)(1+N_{c'})=1+N_{c'}-N_c-N_cN_{c'}.
$$

At the off-diagonal position `(a,l)`, the identity entry is zero; D6 gives `N_cN_{c'}=0`; and the remaining `N` entries are exactly `c'(p)` and `-c(p)`. Thus the entry is `π^{-1}(c'(p)-c(p))`, which lies in `O`.

## D27. `Formalism.UG.P.satakeRes`

Abbreviation. Parameters: explicit `O : Subring L`, explicit `π : O`. It returns the quotient type

$$
O\big/\langle \pi\rangle,
$$

where `⟨π⟩` is the ideal of `O` generated by the singleton `{π}`. It is a type. No nonzero hypothesis on `π` is assumed.

## D28. `Formalism.UG.P.satakeSec`

Definition. Parameters: explicit `O : Subring L`, explicit `π : O`, explicit `r : satakeRes O π`. It returns an element of `O` chosen as a representative of the quotient class `r` under the quotient map `O → O/⟨π⟩`, using `Function.surjInv` for the surjectivity of that quotient map. It is noncomputable and not canonical.

## D29. `Formalism.UG.P.satakeSec_mk`

Theorem. For `π : O` and `r : satakeRes O π`, the quotient class of `satakeSec O π r` is `r`:

$$
[\mathrm{satakeSec}_O(\pi,r)] = r
\quad\text{in } O/\langle \pi\rangle.
$$

Proof: This is the defining property of `Function.surjInv`: applying the surjectivity inverse of the quotient map to `r` gives a preimage of `r`.

## D30. `Formalism.UG.P.satakeRep`

Definition. Parameters: explicit `O : Subring L`, explicit `π : O`, explicit `hπ : (\pi:L)\neq 0`, explicit `j : ℕ`, and explicit

$$
i : \sum_{S:\{S:\mathrm{Finset}(\mathrm{Fin}\ n)\mid S.\mathrm{card}=j\}}
\mathrm{satakePairs}(S)\to \mathrm{satakeRes}(O,\pi).
$$

Thus `i` consists of a finite set `S` of cardinality `j` together with a function from `satakePairs S` to the quotient `O/⟨π⟩`. The definition returns an element of `GL (Fin n) L`:

$$
\mathrm{satakeGL}_O(hπ,S,\; p\mapsto \mathrm{satakeSec}_O(\pi,i_2(p))).
$$

In words, each quotient coefficient is first lifted to a representative in `O` using `satakeSec`, and then the resulting `satakeGL` matrix is formed.

## D31. `Formalism.UG.P.satakeRep_inj`

Theorem. Let `π : O` satisfy `(\pi:L)\neq 0` and `(\pi:L)^{-1}\notin O`. Fix `j : ℕ`, and let

$$
i,i' :
\sum_{S:\{S:\mathrm{Finset}(\mathrm{Fin}\ n)\mid S.\mathrm{card}=j\}}
\mathrm{satakePairs}(S)\to \mathrm{satakeRes}(O,\pi).
$$

If

$$
(\mathrm{satakeRep}_O(\pi,hπ,j,i))^{-1}
\cdot
\mathrm{satakeRep}_O(\pi,hπ,j,i')
\in \mathrm{GLint}(\mathrm{Fin}\ n,O),
$$

then `i = i'`.

Proof: Write `i=(S,r)` and `i'=(S',r')`. By D25 applied to the representatives given by `satakeSec`, the hypothesis implies `S ⊆ S'`. Since both `S` and `S'` have cardinality `j`, they are equal. After substituting `S'=S`, D26 gives, for every `p : satakePairs S`,

$$
\pi^{-1}\bigl(\mathrm{satakeSec}(\pi,r'(p))-\mathrm{satakeSec}(\pi,r(p))\bigr)\in O.
$$

Multiplying by `π` in `L` shows that the difference of the two chosen representatives lies in the ideal `⟨π⟩`. Therefore their quotient classes are equal, i.e. `r'(p)=r(p)` for all `p` by D29. Hence `r=r'`, and therefore `i=i'`.
