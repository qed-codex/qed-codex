---
module: "src/Lib/Adelic/Unitary/GramMatrix.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a5022eedc65230642c925d88467997afe9d6992c3809e517e1027b1358f60221", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 2, "verified": 11, "wrong": 1}
---

# Setting

All declarations are in the namespace `New`. The module opens `NumberField` and `Matrix`. The notation `Aᴴ` is the conjugate transpose, which requires a star-ring structure on the entries. All variables below are universe-polymorphic (`Type*`); none is required to lie in `Type`. The only noncomputable declaration is `G.ofMatrix`.

The module has three groups of ambient variables.

- **Group 1 (D1–D3).** `E` is a field with `[NumberField E]`. `n` is a type with `[Fintype n]` and `[DecidableEq n]`. `s : n → ℤˣ` is a sign vector.
- **Group 2 (D4–D12).** `E` is a field with `[CMType E]`, a CM number field with a chosen complex embedding at each infinite place. The variables `n` and `s` are as in Group 1. Here `𝔸 E` carries a star-ring structure, so `ᴴ` makes sense over `𝔸 E`. `toAdele : E →+* 𝔸 E` is the diagonal embedding.
- **Group 3 (D13–D14).** `E` is a field with `[NumberField E]` and `[NumberField.IsCMField E]`. The variables `n` and `s` are as in Group 1.

The names `stdForm`, `Space`, `toAdele`, `U`, `G`, `U.of` and `G.toUnitary` are as in the reference material.

---

## D1. `New.stdForm_mul_self`

Under the Group 1 variables, this simp lemma states
$$\mathrm{stdForm}_E(s)\cdot \mathrm{stdForm}_E(s)=1$$
in `Matrix n n (𝔸 E)`.

Proof: unfold `stdForm` and compare entries (using function extensionality). Off the diagonal both sides are 0. On the diagonal the entry is $(s_i\cdot s_i)$ in each component, cast from ℤ, and $s_i^2=1$ for a unit of ℤ. The proof rewrites with `Int.cast_mul` and closes by simp.

## D2. `New.stdForm_one`

Under the Group 1 variables, but without the `Fintype n` assumption, this simp lemma states
$$\mathrm{stdForm}_E(1)=1$$
where $1 : n\to\mathbb Z^\times$ is the constant sign vector 1.

Proof: unfold `stdForm`. Rewrite the identity matrix as `diagonal 1`. Apply `diagonal_eq_diagonal_iff` to reduce to equality of diagonal entries. For each $i$, show the pair $(\text{const}\ 1,1)$ equals $1$ by extensionality on the two components, then simp.

## D3. `New.isUnit_stdForm`

Under the Group 1 variables, this simp lemma states that `stdForm E s` is a unit of the matrix ring.

Proof: `IsUnit.of_mul_eq_one` applied to `New.stdForm_mul_self`.

## D4. `New.conjTranspose_stdForm`

Under the Group 2 variables, but without `Fintype n`, this simp lemma states
$$(\mathrm{stdForm}_E(s))^{\mathsf H}=\mathrm{stdForm}_E(s).$$

Proof: unfold `stdForm`. Use `diagonal_conjTranspose`, which turns the left side into the diagonal matrix of the entrywise stars. Then use `diagonal_eq_diagonal_iff` to reduce to each diagonal entry. Each entry is $(\text{const}\ s_i,1)$, which is fixed by star, checked componentwise by extensionality and simp.

## D5. `New.conjTranspose_map_toAdele`

Under the Group 2 variables, this simp lemma has additional implicit types $m,k$ (of any universe) and an explicit matrix $a:\mathrm{Matrix}\ m\ k\ E$. It states
$$(a.\mathrm{map}\ \mathrm{toAdele})^{\mathsf H}=a^{\mathsf H}.\mathrm{map}\ \mathrm{toAdele}.$$

Proof: apply `conjTranspose_map` (conjugate transpose commutes with a map that commutes with star) and take its symmetric form. The hypothesis it needs, that `toAdele (star x) = star (toAdele x)`, is the symmetric form of `New.star_toAdele`.

## D6. `New.Space.map_J`

For $V:\mathrm{Space}\ E\ n\ s$ (explicit), the theorem states
$$V.J.\mathrm{map}\ \mathrm{toAdele}=(V.x^{-1})^{\mathsf H}\cdot \mathrm{stdForm}_E(s)\cdot V.x^{-1}.$$
Here $V.x^{-1}$ is the inverse in $GL_n(\mathbb A_E)$, and its matrix is taken.

Proof: the field `V.gram_point` says $x^{\mathsf H}\,(J.\mathrm{map}\ \mathrm{toAdele})\,x=\mathrm{stdForm}$. Apply `New.gram_inv_of_gram_eq` to it, which gives $(x^{-1})^{\mathsf H}\,\mathrm{stdForm}\,x^{-1}=J.\mathrm{map}\ \mathrm{toAdele}$. Then take the symmetric statement.

## D7. `New.Space.isUnit_J`

For $V:\mathrm{Space}\ E\ n\ s$, this simp lemma states that `V.J` is a unit in `Matrix n n E`.

Proof:

1. Show `toAdele.mapMatrix V.J` is a unit. Rewrite with `map_J`. The right side is a product of the conjugate transpose of a unit, the unit `stdForm`, and a unit, so simp closes it using `isUnit_stdForm`.
2. Conclude with `New.isUnit_of_mapMatrix` applied to the ring homomorphism `toAdele`. Its `IsLocalHom` hypothesis is supplied by instance.

## D8. `New.Space.map_J_inv_mul_map_J`

For $V:\mathrm{Space}\ E\ n\ s$, the theorem states
$$(V.J^{-1}).\mathrm{map}\ \mathrm{toAdele}\cdot V.J.\mathrm{map}\ \mathrm{toAdele}=1.$$

Proof: from `isUnit_J`, `V.J.det` is a unit, via `isUnit_iff_isUnit_det`. Rewrite using `Matrix.map_mul` backwards to combine the two maps into the map of $J^{-1}J$. Then apply `nonsing_inv_mul` (with the determinant being a unit) and simp.

## D9. `New.Space.map_J_inv`

For $V:\mathrm{Space}\ E\ n\ s$, the theorem states
$$(V.J^{-1}).\mathrm{map}\ \mathrm{toAdele}=V.x\cdot \mathrm{stdForm}_E(s)\cdot (V.x)^{\mathsf H}.$$
Here $V.x$ stands for its underlying matrix.

Proof:

1. Show $x^{\mathsf H}\,J_{\mathbb A}\,x\,\mathrm{stdForm}=1$, where $J_{\mathbb A}$ is `V.J.map toAdele`. Rewrite with `gram_point`, then with `stdForm_mul_self`.
2. Deduce the right inverse identity $J_{\mathbb A}\,(x\,\mathrm{stdForm}\,x^{\mathsf H})=1$. Reassociate and use `mul_eq_one_comm`, so that step 1 applies.
3. Conclude with `left_inv_eq_right_inv`, using `map_J_inv_mul_map_J` as the left inverse and step 2 as the right inverse.

## D10. `New.Space.isHermitian_J`

For $V:\mathrm{Space}\ E\ n\ s$, the theorem states that `V.J` is Hermitian, i.e. $J^{\mathsf H}=J$ over $E$.

Proof:

1. Show $(J^{\mathsf H}).\mathrm{map}\ \mathrm{toAdele}=J.\mathrm{map}\ \mathrm{toAdele}$. By simp, use `conjTranspose_map_toAdele` backwards to move the map under the conjugate transpose. Then use `map_J` and associativity. Both sides become $(x^{-1})^{\mathsf H}\,\mathrm{stdForm}\,x^{-1}$. Here the conjugate transpose of this expression equals itself, because `stdForm` is Hermitian (`conjTranspose_stdForm`).
2. Conclude by injectivity of the entrywise map `Matrix.map_injective`, which holds because `toAdele` is injective.

## D11. `New.Space.conjTranspose_J`

For $V:\mathrm{Space}\ E\ n\ s$, the theorem states $V.J^{\mathsf H}=V.J$. The proof is `.eq` of `isHermitian_J`.

## D12. `New.Space.conjTranspose_mul_J_mul_swap`

For $V:\mathrm{Space}\ E\ n\ s$, with implicit types $a,b$ of any universe, $X:\mathrm{Matrix}\ n\ a\ E$ and $Y:\mathrm{Matrix}\ n\ b\ E$, the theorem states
$$Y^{\mathsf H}\,V.J\,X=(X^{\mathsf H}\,V.J\,Y)^{\mathsf H}.$$

Proof: rewrite the right side using `conjTranspose_mul` twice, then `conjTranspose_conjTranspose`, then `V.conjTranspose_J`. Finally reassociate with `Matrix.mul_assoc`, and the two sides agree.

## D13. `New.G.ofMatrix`

This is a noncomputable definition under the Group 3 variables. The implicit parameters are `E`, `n` and `s`. The explicit parameters are:

- a matrix $m:\mathrm{Matrix}\ n\ n\ (\mathbb A_E)$;
- a proof $h: m^{\mathsf H}\cdot\mathrm{stdForm}_E(s)\cdot m=\mathrm{stdForm}_E(s)$.

It returns an element of $G\,E\,s$, the adelic unitary group. The value is $\mathrm{toUnitary}^{-1}$ applied to `U.of isUnit_stdForm m h`, the element of $U(\mathrm{stdForm}_E(s))$ with matrix $m$. Here `toUnitary` is the isomorphism $G\simeq U(\mathrm{stdForm})$ of `New.G.toUnitary`, and `isUnit_stdForm` supplies the invertibility hypothesis of `U.of`.

## D14. `New.G.adeleMatrix_ofMatrix`

Under the Group 3 variables, for $m$ and $h$ as in D13, this simp lemma states
$$(\mathrm{ofMatrix}\ m\ h).\mathrm{adeleMatrix}=m.$$

Proof: by `rfl`, since unfolding the definitions shows that `toUnitary` applied to `toUnitary.symm` of `U.of … m h` has underlying matrix $m$.
