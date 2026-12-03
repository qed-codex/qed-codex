---
module: "src/Development/AbelianVarietyTheory/Definitions/TwistedInnerProducts/LeviEmbMemNormalizerLower.lean"
declarations: ["GlobalTheory.SmGL.blk", "GlobalTheory.SmGL.blk_apply", "GlobalTheory.SmGL.Levi", "GlobalTheory.SmGL.Two", "GlobalTheory.SmGL.points", "GlobalTheory.SmGL.points_apply", "GlobalTheory.SmGL.leviTorus", "GlobalTheory.SmGL.continuous_leviTorus"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7b0f2bfb1cf6d132ae9bd48fcaecbd261a557e6cec48ac101d84305fc2a9c267", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 63, "undecided": 40, "verified": 8, "wrong": 15}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.SmGL`, inside a section named `Blocks`. All type parameters appearing as `Type` are in the first universe `Type`; there is no universe polymorphism. The natural-number parameters are in `ℕ`.

The ambient variables are:

- $R : \text{Type}$ with an instance `[CommRing R]`;
- $\alpha, n : \text{Type}$;
- $m : \alpha \to \text{Type}$;
- `[Fintype α]`, `[LinearOrder α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`, `[Fintype n]`, `[DecidableEq n]`.

For a type $X$, `GL X R` denotes the general linear group of invertible $X \times X$ matrices over $R$. For $M : \text{Matrix } n\, n\, R$ and $f : n \to \alpha$, the predicate $M$ is block upper triangular with respect to $f$ means: for all $i,j : n$, if $f(j) < f(i)$, then $M_{i,j}=0$. The notation `Levi R m` abbreviates $\forall a : \alpha,\; GL (m a) R$. Determinants are the group homomorphism `GeneralLinearGroup.det : GL n R →* Rˣ`.

The whole module is in a noncomputable section. In particular, `leviEmb` is defined using classical choice, and definitions depending on it are noncomputable as well.

---

## D1. `GlobalTheory.SmGL.blk`

This is a definition. Its actual parameters are the types $\alpha,n$, the family $m : \alpha \to \text{Type}$, an equivalence $e : (\Sigma a : \alpha,\; m a) \simeq n$, and an index $i : n$. It does not depend on $R$ or on any finiteness, order, or decidability assumptions.

It defines a function $\operatorname{blk}_e : n \to \alpha$ by

$$
\operatorname{blk}_e(i) = \text{the first component of } e^{-1}(i).
$$

Equivalently, if $e^{-1}(i)=\langle a, x\rangle$, then $\operatorname{blk}_e(i)=a$.

---

## D2. `GlobalTheory.SmGL.blk_apply`

This is a theorem. Its parameters are $\alpha,n,m$, an equivalence $e : (\Sigma a : \alpha,\; m a) \simeq n$, an element $a : \alpha$, and $i : m a$. There are no algebraic or typeclass assumptions.

It states:

$$
\operatorname{blk}_e\bigl(e\langle a,i\rangle\bigr) = a.
$$

The proof is immediate from the definition of `blk`, using that the inverse equivalence sends $e\langle a,i\rangle$ back to $\langle a,i\rangle$. The result is tagged `[simp]`.

---

## D3. `GlobalTheory.SmGL.Levi`

This is an abbreviation. Its parameters are:

- $R : \text{Type}$ (explicit), with instance `[CommRing R]`;
- $\alpha : \text{Type}$ (implicit);
- $m : \alpha \to \text{Type}$ (explicit);
- instances `[∀ a, Fintype (m a)]` and `[∀ a, DecidableEq (m a)]`.

It defines the type

$$
\operatorname{Levi} R m := \forall a : \alpha,\; GL (m a) R.
$$

Thus an element of `Levi R m` is a family of invertible matrices, one for each block $a$. No linear order on $\alpha$ is required.

---

## D4. `GlobalTheory.SmGL.parab`

This is a definition. Its actual parameters are:

- $R : \text{Type}$ (explicit), `[CommRing R]`;
- $\alpha,n : \text{Type}$ (implicit);
- $m : \alpha \to \text{Type}$ (implicit);
- `[LinearOrder α]`, `[Fintype n]`, `[DecidableEq n]`;
- an equivalence $e : (\Sigma a : \alpha,\; m a) \simeq n$ (explicit).

It defines a subgroup $\operatorname{parab} R e \le GL n R$. Its carrier is

$$
\{ g : GL n R \mid (g : \text{Matrix } n\, n\, R) \text{ is block upper triangular with respect to } \operatorname{blk}_e \}.
$$

Explicitly, $g\in \operatorname{parab} R e$ iff for all $i,j : n$,

$$
\operatorname{blk}_e(j) < \operatorname{blk}_e(i) \implies (g)_{i,j}=0.
$$

The subgroup structure is proved as follows: the identity matrix is block triangular; a product of block triangular matrices is block triangular; and the inverse of an invertible block triangular matrix is block triangular.

---

## D5. `GlobalTheory.SmGL.mem_parab`

This is a theorem. Its parameters are the same as for `parab`, plus an implicit equivalence $e : (\Sigma a,\; m a) \simeq n$ and an implicit $g : GL n R$. It does not use `[Fintype α]` or the instances on $m$.

It states:

$$
g \in \operatorname{parab} R e
\iff
\forall i,j : n,\; \operatorname{blk}_e(j) < \operatorname{blk}_e(i) \to (g)_{i,j}=0.
$$

The proof is exactly the unfolding of the carrier of the subgroup `parab`.

---

## D6. `GlobalTheory.SmGL.mem_parab_iff`

This is a theorem. Its parameters are the same as for `mem_parab`.

It states:

$$
g \in \operatorname{parab} R e
\iff
\forall a,b : \alpha,\; \forall i : m a,\; \forall j : m b,\;
b < a \implies (g)_{e\langle a,i\rangle,\, e\langle b,j\rangle}=0.
$$

The proof uses `mem_parab` and `blk_apply`. For the forward direction, from $b<a$ one gets
$\operatorname{blk}_e(e\langle b,j\rangle)=b<a=\operatorname{blk}_e(e\langle a,i\rangle)$, so `mem_parab` gives zero. For the reverse direction, given $i,j$ with $\operatorname{blk}_e(j)<\operatorname{blk}_e(i)$, write $i=e\langle a,i'\rangle$ and $j=e\langle b,j'\rangle$; then $b<a$, and the assumed block condition gives zero.

---

## D7. `GlobalTheory.SmGL.diagBlock`

This is a definition. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`;
- $\alpha,n : \text{Type}$ (implicit);
- $m : \alpha \to \text{Type}$ (implicit);
- `[Fintype α]`, `[LinearOrder α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`, `[Fintype n]`, `[DecidableEq n]`;
- $e : (\Sigma a,\; m a) \simeq n$ (explicit);
- $a : \alpha$ (explicit).

It defines a monoid homomorphism

$$
\operatorname{diagBlock} R e a : \operatorname{parab} R e \to^* \operatorname{Matrix} (m a)\,(m a)\,R.
$$

For $p\in \operatorname{parab} R e$, the matrix is the submatrix of the underlying matrix of $p$ on rows and columns $e\langle a,i\rangle$ for $i : m a$:

$$
(\operatorname{diagBlock} R e a\, p)_{i,j}
=
(p)_{e\langle a,i\rangle,\, e\langle a,j\rangle}.
$$

The proof that this is multiplicative expands the matrix product, reindexes the sum over $n$ along $e$ to a sum over $\Sigma b,\; m b$, and uses `mem_parab_iff` to show that only the block $b=a$ contributes. The identity and multiplication laws are checked by ext and simplification.

---

## D8. `GlobalTheory.SmGL.leviProj`

This is a definition. Its parameters are the same as for `diagBlock`, except that there is no explicit $a : \alpha$; only the equivalence $e$ is explicit.

It defines a monoid homomorphism

$$
\operatorname{leviProj} R e : \operatorname{parab} R e \to^* \operatorname{Levi} R m.
$$

For each $a : \alpha$, the $a$-component is obtained from `diagBlock R e a` by regarding its image as units (the domain is a group, so the image consists of units). The components are combined using the product monoid homomorphism into $\forall a,\; GL (m a) R$.

---

## D9. `GlobalTheory.SmGL.leviProj_apply`

This is a theorem, tagged `[simp]`. Its parameters are the same as for `leviProj`, plus $p : \operatorname{parab} R e$, $a : \alpha$, and $i,j : m a$.

It states:

$$
(\operatorname{leviProj} R e\, p\, a)_{i,j}
=
(p)_{e\langle a,i\rangle,\, e\langle a,j\rangle}.
$$

The proof is by definitional equality (`rfl`).

---

## D10. `GlobalTheory.SmGL.leviEmb`

This is a definition. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`;
- $n : \text{Type}$ (implicit), `[Fintype n]`, `[DecidableEq n]`;
- $\alpha : \text{Type}$ (implicit);
- $m : \alpha \to \text{Type}$ (implicit);
- `[Fintype α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`;
- $e : (\Sigma a,\; m a) \simeq n$ (explicit).

It does not require a linear order on $\alpha$. It uses classical choice.

It defines a monoid homomorphism

$$
\operatorname{leviEmb} R e : \operatorname{Levi} R m \to^* GL n R.
$$

For $g : \forall a,\; GL (m a) R$, form the block-diagonal matrix on the sigma type $\Sigma a,\; m a$ with block $a$ equal to the underlying matrix of $g a$. Reindex this matrix along $e$ to obtain an $n\times n$ matrix. Since all blocks are invertible, the block-diagonal matrix is a unit; `toHomUnits` produces an element of $GL n R$. The monoid-homomorphism laws use the corresponding laws for block-diagonal matrices.

---

## D11. `GlobalTheory.SmGL.leviEmb_apply_same`

This is a theorem, tagged `[simp]`. Its parameters are the same as for `leviEmb`, plus $g : \operatorname{Levi} R m$, $a : \alpha$, and $i,j : m a$. There is no linear-order assumption.

It states:

$$
(\operatorname{leviEmb} R e\, g)_{e\langle a,i\rangle,\, e\langle a,j\rangle}
=
(g a)_{i,j}.
$$

The proof is by simplification using the definition of `leviEmb` and the entry formula for block-diagonal matrices in the same block.

---

## D12. `GlobalTheory.SmGL.leviEmb_apply_ne`

This is a theorem. Its parameters are the same as for `leviEmb`, plus $g : \operatorname{Levi} R m$, $a,b : \alpha$ (implicit), a proof $h : a \ne b$, $i : m a$, and $j : m b$. There is no linear-order assumption.

It states:

$$
(\operatorname{leviEmb} R e\, g)_{e\langle a,i\rangle,\, e\langle b,j\rangle}=0.
$$

The proof uses classical choice to decide equality of block indices and simplifies using the off-diagonal entry formula for block-diagonal matrices.

---

## D13. `GlobalTheory.SmGL.leviEmb_mem_parab`

This is a theorem. Its parameters are the same as for `leviEmb`, plus a linear order `[LinearOrder α]`, the equivalence $e$, and $g : \operatorname{Levi} R m$.

It states:

$$
\operatorname{leviEmb} R e\, g \in \operatorname{parab} R e.
$$

The proof uses `mem_parab_iff`. Given $b<a$ and indices $i : m a$, $j : m b$, one has $a\ne b$, so `leviEmb_apply_ne` gives that the corresponding entry is zero.

---

## D14. `GlobalTheory.SmGL.leviProj_leviEmb`

This is a theorem, tagged `[simp]`. Its parameters are the same as for D13.

It states:

$$
\operatorname{leviProj} R e \bigl(\langle \operatorname{leviEmb} R e\, g,\; \text{proof of membership in } \operatorname{parab} R e\rangle\bigr) = g.
$$

Here the parabolic element is `leviEmb R e g` together with its membership proof from D13. The proof is by funext over $a$, ext over $i,j$, and simplification using `leviProj_apply` and `leviEmb_apply_same`.

---

## D15. `GlobalTheory.SmGL.det_parab`

This is a theorem. Its parameters are the same as for `parab`, plus $p : \operatorname{parab} R e$. In particular it uses `[Fintype α]` because it takes a product over $\alpha$.

It states:

$$
\det(p)
=
\prod_{a:\alpha} \det(\operatorname{leviProj} R e\, p\, a),
$$

where the equality is in $R^\times$.

The proof uses that the underlying matrix of $p$ is block upper triangular with respect to `blk e`. The determinant of a block-triangular matrix is the product of the determinants of its diagonal blocks. For each $a$, the diagonal block is the submatrix on the indices whose `blk` value is $a$. A private lemma shows that the map $i : m a \mapsto e\langle a,i\rangle$ is a bijection onto that index set. The determinant of that submatrix is then identified with the determinant of the $a$-component of `leviProj p` via `Matrix.det_submatrix_equiv_self`.

---

## D16. `GlobalTheory.SmGL.det_leviEmb`

This is a theorem. Its parameters are the same as for `leviEmb`, plus $g : \operatorname{Levi} R m$. It does not require `[LinearOrder α]`.

It states:

$$
\det(\operatorname{leviEmb} R e\, g)
=
\prod_{a:\alpha} \det(g a),
$$

with the equality in $R^\times$.

For the proof, one introduces a temporary linear order on $\alpha$ using a bijection with `Fin (card α)` obtained from `Fintype.equivFin`. With this order, one applies D15 to the parabolic element `leviEmb R e g` (using D13 for membership). Then D14 simplifies the Levi projection, giving the desired product.

---

## D17. `GlobalTheory.SmGL.unipRad`

This is a definition. Its parameters are the same as for `leviProj`: $R$, `[CommRing R]`, $\alpha,n,m$, `[Fintype α]`, `[LinearOrder α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`, `[Fintype n]`, `[DecidableEq n]`, and the equivalence $e$.

It defines a subgroup

$$
\operatorname{unipRad} R e \le GL n R
$$

as the image under the inclusion $\operatorname{parab} R e \hookrightarrow GL n R$ of the kernel of $\operatorname{leviProj} R e$. Thus it is the subgroup of parabolic elements whose Levi projection is trivial.

---

## D18. `GlobalTheory.SmGL.mem_unipRad`

This is a theorem. Its parameters are the same as for `unipRad`, plus implicit $e$ and $g : GL n R$.

It states:

$$
g \in \operatorname{unipRad} R e
\iff
g \in \operatorname{parab} R e
\ \text{and}\
\forall a : \alpha,\; \forall i,j : m a,\;
(g)_{e\langle a,i\rangle,\, e\langle a,j\rangle}
=
(1_{\operatorname{Matrix}(m a)(m a) R})_{i,j}.
$$

In other words, $g$ is parabolic and each diagonal block is the identity matrix.

The proof unfolds `unipRad` as an image of the kernel under the subtype inclusion and uses `Subgroup.mem_map`. In the forward direction, if $g$ is the image of $p$ with `leviProj p = 1`, then the diagonal blocks of $g$ are exactly the blocks of the identity. In the reverse direction, if $g$ is parabolic and all diagonal blocks are identity, then the parabolic element $g$ lies in the kernel of `leviProj`, so $g$ is in the image.

---

## D19. `GlobalTheory.SmGL.unipRad_le_parab`

This is a theorem. Its parameters are the same as for `unipRad`.

It states:

$$
\operatorname{unipRad} R e \le \operatorname{parab} R e.
$$

The proof is immediate from D18: every element of `unipRad` is in `parab`.

---

## D20. `GlobalTheory.SmGL.coe_mem_unipRad`

This is a theorem. Its parameters are the same as for `unipRad`, plus $p : \operatorname{parab} R e$.

It states:

$$
(p : GL n R) \in \operatorname{unipRad} R e
\iff
\operatorname{leviProj} R e\, p = 1.
$$

The proof uses `Subgroup.mem_map_iff_mem` with the injectivity of the subtype inclusion, reducing membership in the image to membership in the kernel, then uses `MonoidHom.mem_ker`.

---

## D21. `GlobalTheory.SmGL.parab_le_normalizer`

This is a theorem. Its parameters are the same as for `unipRad`.

It states:

$$
\operatorname{parab} R e
\le
\operatorname{normalizer}\bigl(\operatorname{unipRad} R e \subseteq GL n R\bigr).
$$

That is, every parabolic element normalizes the unipotent radical.

The proof uses a private lemma: if $p\in \operatorname{parab} R e$ and $u\in \operatorname{unipRad} R e$, then $p u p^{-1}\in \operatorname{unipRad} R e$. To show that $p$ lies in the normalizer, one uses `Subgroup.mem_normalizer_iff`: for every $u$, $p u p^{-1}\in \operatorname{unipRad}$ iff $u\in \operatorname{unipRad}$. The forward direction is the private lemma. For the reverse direction, if $p u p^{-1}\in \operatorname{unipRad}$, then $u=p^{-1}(p u p^{-1})p$; since $p^{-1}\in \operatorname{parab}$, the private lemma again gives $u\in \operatorname{unipRad}$. The final simplification uses associativity of multiplication.

---

## D22. `GlobalTheory.SmGL.leviEmb_mem_normalizer`

This is a theorem. Its parameters are the same as for D13.

It states:

$$
\operatorname{leviEmb} R e\, g
\in
\operatorname{normalizer}\bigl(\operatorname{unipRad} R e \subseteq GL n R\bigr).
$$

The proof combines D13 (the Levi embedding lands in the parabolic subgroup) with D21 (the parabolic subgroup is contained in the normalizer).

---

## D23. `GlobalTheory.SmGL.exists_levi_mul_unip`

This is a theorem. Its parameters are the same as for D22, plus $p : \operatorname{parab} R e$.

It states: there exists $u\in \operatorname{unipRad} R e$ such that

$$
(p : GL n R)
=
\operatorname{leviEmb} R e\bigl(\operatorname{leviProj} R e\, p\bigr) \cdot u.
$$

This is the Levi decomposition at the level of existence of the unipotent part.

The proof lets
$L = \operatorname{leviEmb} R e(\operatorname{leviProj} R e\, p)$ as an element of `parab` (using D13), and sets $u=L^{-1}p$ as an element of `parab`. Then

$$
\operatorname{leviProj} u
=
\operatorname{leviProj}(L)^{-1}\operatorname{leviProj}(p)
=
1
$$

by D14, so $u\in \operatorname{unipRad}$ by D20. Finally, $p=L u$ by group cancellation. The proof uses `Subgroup.coe_mul`, `Subgroup.coe_inv`, and `mul_inv_cancel_left`.

---

## D24. `GlobalTheory.SmGL.det_eq_one_of_mem_unipRad`

This is a theorem. Its parameters are the same as for `unipRad`, plus implicit $e$ and $u : GL n R$, and a hypothesis $h_u : u\in \operatorname{unipRad} R e$.

It states:

$$
\det(u) = 1
$$

in $R^\times$.

The proof writes $u$ as the image of some $p\in \operatorname{parab} R e$ in the kernel of `leviProj`. Then

$$
\det(u)=\det(p)=\prod_a \det(\operatorname{leviProj} R e\, p\, a)
$$

by D15. Since $p$ is in the kernel, $\operatorname{leviProj} R e\, p = 1$, so every factor is $\det(1)=1$. The product is therefore $1$.

---

## D25. `GlobalTheory.SmGL.continuous_leviEmb`

This is a theorem. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`, `[TopologicalSpace R]`;
- $n : \text{Type}$ (implicit), `[Fintype n]`, `[DecidableEq n]`;
- $\alpha : \text{Type}$ (implicit);
- $m : \alpha \to \text{Type}$ (implicit);
- `[Fintype α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`;
- $e : (\Sigma a,\; m a) \simeq n$ (explicit).

There is no linear-order assumption.

It states that the monoid homomorphism

$$
\operatorname{leviEmb} R e : \operatorname{Levi} R m \to GL n R
$$

is continuous.

The proof first shows that the underlying matrix-valued map

$$
g \mapsto (\operatorname{leviEmb} R e\, g : \operatorname{Matrix} n\,n\,R)
$$

is continuous. It is the reindexing by $e$ of the block-diagonal matrix built from the blocks $g a$; each component $g a \mapsto (g a : \operatorname{Matrix}(m a)(m a) R)$ is continuous because the underlying-value map on units is continuous and evaluation at $a$ is continuous. Next, inversion on $\operatorname{Levi} R m$ is continuous, since it is pointwise inversion on the units. Finally, by `Units.continuous_iff`, a map into a unit group is continuous iff its underlying value and its inverse value are continuous. The inverse of `leviEmb g` is `leviEmb (g^{-1})` by multiplicativity, so the inverse value is also continuous.

---

## D26. `GlobalTheory.SmGL.opp`

This is a definition. Its actual parameters are only $\alpha,n,m$ and an equivalence $e : (\Sigma a,\; m a) \simeq n$. It does not depend on $R$ or on any instances.

It defines an equivalence

$$
\operatorname{opp} e :
\bigl(\Sigma a : \alpha^{\mathrm{op}},\; m(\operatorname{ofDual} a)\bigr)
\simeq n
$$

by returning the same equivalence $e$. The index type is reinterpreted with the opposite order.

---

## D27. `GlobalTheory.SmGL.parabLower`

This is a definition. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`;
- $\alpha,n : \text{Type}$ (implicit);
- $m : \alpha \to \text{Type}$ (implicit);
- `[LinearOrder α]`, `[Fintype n]`, `[DecidableEq n]`;
- $e : (\Sigma a,\; m a) \simeq n$ (explicit).

It defines the lower parabolic subgroup

$$
\operatorname{parabLower} R e := \operatorname{parab} R(\operatorname{opp} e)
\le GL n R.
$$

It does not require `[Fintype α]` or the instances on $m$.

---

## D28. `GlobalTheory.SmGL.unipRadLower`

This is a definition. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`;
- $\alpha,n : \text{Type}$ (implicit);
- $m : \alpha \to \text{Type}$ (implicit);
- `[Fintype α]`, `[LinearOrder α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`, `[Fintype n]`, `[DecidableEq n]`;
- $e : (\Sigma a,\; m a) \simeq n$ (explicit).

It defines

$$
\operatorname{unipRadLower} R e := \operatorname{unipRad} R(\operatorname{opp} e)
\le GL n R.
$$

---

## D29. `GlobalTheory.SmGL.mem_parabLower_iff`

This is a theorem. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`;
- $\alpha,n : \text{Type}$ (implicit);
- $m : \alpha \to \text{Type}$ (implicit);
- `[LinearOrder α]`, `[Fintype n]`, `[DecidableEq n]`;
- implicit $e : (\Sigma a,\; m a) \simeq n$;
- implicit $g : GL n R$.

It does not use `[Fintype α]` or the instances on $m$.

It states:

$$
g \in \operatorname{parabLower} R e
\iff
\forall a,b : \alpha,\; \forall i : m a,\; \forall j : m b,\;
a < b \implies
(g)_{e\langle a,i\rangle,\, e\langle b,j\rangle}=0.
$$

The proof unfolds `parabLower` and applies D6 to `opp e`. In the opposite order, the inequality $b'<a'$ becomes $a<b$ in the original order. The two directions are obtained by converting between $\alpha$ and $\alpha^{\mathrm{op}}$ via `OrderDual.toDual` and `OrderDual.ofDual`.

---

## D30. `GlobalTheory.SmGL.leviProjLower`

This is a definition. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`;
- $\alpha,n : \text{Type}$ (implicit);
- $m : \alpha \to \text{Type}$ (implicit);
- `[Fintype α]`, `[LinearOrder α]`, `[∀ a, Fintype (m a)]`, `[∀ a, DecidableEq (m a)]`, `[Fintype n]`, `[DecidableEq n]`;
- $e : (\Sigma a,\; m a) \simeq n$ (explicit).

It defines a monoid homomorphism

$$
\operatorname{leviProjLower} R e :
\operatorname{parabLower} R e \to^* \operatorname{Levi} R m
$$

by

$$
\operatorname{leviProjLower} R e := \operatorname{leviProj} R(\operatorname{opp} e).
$$

---

## D31. `GlobalTheory.SmGL.leviProjLower_apply`

This is a theorem, tagged `[simp]`. Its parameters are the same as for `leviProjLower`, plus $p : \operatorname{parabLower} R e$, $a : \alpha$, and $i,j : m a$.

It states:

$$
(\operatorname{leviProjLower} R e\, p\, a)_{i,j}
=
(p)_{e\langle a,i\rangle,\, e\langle a,j\rangle}.
$$

The proof is by definitional equality (`rfl`).

---

## D32. `GlobalTheory.SmGL.mem_unipRadLower`

This is a theorem. Its parameters are the same as for `unipRadLower`, plus implicit $e$ and $g : GL n R$.

It states:

$$
g \in \operatorname{unipRadLower} R e
\iff
g \in \operatorname{parabLower} R e
\ \text{and}\
\forall a : \alpha,\; \forall i,j : m a,\;
(g)_{e\langle a,i\rangle,\, e\langle a,j\rangle}
=
(1_{\operatorname{Matrix}(m a)(m a) R})_{i,j}.
$$

The proof applies D18 with $e$ replaced by `opp e`.

---

## D33. `GlobalTheory.SmGL.leviEmb_mem_parabLower`

This is a theorem. Its parameters are the same as for D13.

It states:

$$
\operatorname{leviEmb} R e\, g \in \operatorname{parabLower} R e.
$$

The proof uses D29. Given $a<b$, one has $a\ne b$, so D12 gives that the corresponding off-diagonal block entry is zero.

---

## D34. `GlobalTheory.SmGL.leviEmb_mem_normalizer_lower`

This is a theorem. Its parameters are the same as for D33.

It states:

$$
\operatorname{leviEmb} R e\, g
\in
\operatorname{normalizer}\bigl(\operatorname{unipRadLower} R e \subseteq GL n R\bigr).
$$

The proof applies D21 to the opposite equivalence `opp e` and uses D33 to know that `leviEmb g` lies in `parabLower R e`.

---

## D35. `GlobalTheory.SmGL.stdBlocks`

This is a definition. Its parameters are $s,N : \mathbb{N}$ (implicit), a function $d : \operatorname{Fin} s \to \mathbb{N}$, and a proof

$$
h : \sum_{a:\operatorname{Fin} s} d(a) = N.
$$

It defines an equivalence

$$
\operatorname{stdBlocks} d h :
\bigl(\Sigma a : \operatorname{Fin} s,\; \operatorname{Fin}(d a)\bigr)
\simeq \operatorname{Fin} N.
$$

It is the composition of the standard equivalence
$\operatorname{finSigmaFinEquiv} : (\Sigma a,\; \operatorname{Fin}(d a)) \simeq \operatorname{Fin}(\sum_a d a)$
with the equivalence $\operatorname{finCongr} h$ induced by the equality of natural numbers.

---

## D36. `GlobalTheory.SmGL.stdBlocks_val`

This is a theorem. Its parameters are $s,N : \mathbb{N}$ (implicit), $d : \operatorname{Fin} s \to \mathbb{N}$, $h : \sum_a d(a)=N$, $a : \operatorname{Fin} s$, and $i : \operatorname{Fin}(d a)$.

It states:

$$
(\operatorname{stdBlocks} d h \langle a,i\rangle : \mathbb{N})
=
\sum_{b : \operatorname{Fin} a} d(\operatorname{Fin.castLE}(a.2.le)\, b) + i.
$$

Here the sum is over all $b$ with $b<a$, and $\operatorname{Fin.castLE}$ embeds $\operatorname{Fin} a$ into $\operatorname{Fin} s$ using the proof that $a \le s$. The proof is by simplification using the definitions of `stdBlocks` and `finSigmaFinEquiv_apply`.

---

## D37. `GlobalTheory.SmGL.Two`

This is a definition, tagged `[reducible]`. Its parameters are types $a,b : \text{Type}$ (explicit). It defines a type family

$$
\operatorname{Two} a b : \operatorname{Bool} \to \text{Type}
$$

by

$$
\operatorname{Two} a b(\text{false}) = a,
\qquad
\operatorname{Two} a b(\text{true}) = b.
$$

---

## D38. `GlobalTheory.SmGL.instFintypeTwo`

This is an instance. Its parameters are types $a,b$ (implicit) with `[Fintype a]` and `[Fintype b]`.

It provides, for every $x : \operatorname{Bool}$, a `Fintype` instance on $\operatorname{Two} a b\, x$. It is defined by cases on $x$: for `false` it uses the `Fintype` instance on $a$; for `true` it uses the `Fintype` instance on $b$.

---

## D39. `GlobalTheory.SmGL.instDecidableEqTwo`

This is an instance. Its parameters are types $a,b$ (implicit) with `[DecidableEq a]` and `[DecidableEq b]`.

It provides, for every $x : \operatorname{Bool}$, a `DecidableEq` instance on $\operatorname{Two} a b\, x$. It is defined by cases on $x$: for `false` it uses the `DecidableEq` instance on $a$; for `true` it uses the `DecidableEq` instance on $b$.

---

## D40. `GlobalTheory.SmGL.two`

This is a definition. Its parameters are types $a,b,n$ (implicit) and an equivalence

$$
e : a \oplus b \simeq n.
$$

It defines an equivalence

$$
\operatorname{two} e :
\bigl(\Sigma x : \operatorname{Bool},\; \operatorname{Two} a b\, x\bigr)
\simeq n.
$$

The map sends $\langle \text{false}, i\rangle$ to $e(\operatorname{inl} i)$ and $\langle \text{true}, j\rangle$ to $e(\operatorname{inr} j)$. The inverse sends $\operatorname{inl} i$ to $\langle \text{false}, i\rangle$ and $\operatorname{inr} j$ to $\langle \text{true}, j\rangle$. It is the obvious sum equivalence composed with $e$.

---

## D41. `GlobalTheory.SmGL.two_false`

This is a theorem, tagged `[simp]`. Its parameters are types $a,b,n$ (implicit), $e : a \oplus b \simeq n$, and $i : a$. It does not use `[Fintype n]` or `[DecidableEq n]`.

It states:

$$
\operatorname{two} e\,\langle \text{false}, i\rangle = e(\operatorname{inl} i).
$$

The proof is by definitional equality (`rfl`).

---

## D42. `GlobalTheory.SmGL.two_true`

This is a theorem, tagged `[simp]`. Its parameters are types $a,b,n$ (implicit), $e : a \oplus b \simeq n$, and $j : b$. It does not use `[Fintype n]` or `[DecidableEq n]`.

It states:

$$
\operatorname{two} e\,\langle \text{true}, j\rangle = e(\operatorname{inr} j).
$$

The proof is by definitional equality (`rfl`).

---

## D43. `GlobalTheory.SmGL.stdSum`

This is a definition. Its parameters are $r,t,N : \mathbb{N}$ (implicit) and a proof

$$
h : r + t = N.
$$

It defines an equivalence

$$
\operatorname{stdSum} h : \operatorname{Fin} r \oplus \operatorname{Fin} t \simeq \operatorname{Fin} N.
$$

It is the composition of the standard equivalence
$\operatorname{finSumFinEquiv} : \operatorname{Fin} r \oplus \operatorname{Fin} t \simeq \operatorname{Fin}(r+t)$
with $\operatorname{finCongr} h$.

---

## D44. `GlobalTheory.SmGL.stdSum_inl`

This is a theorem, tagged `[simp]`. Its parameters are $r,t,N : \mathbb{N}$ (implicit), $h : r+t=N$, and $i : \operatorname{Fin} r$.

It states:

$$
(\operatorname{stdSum} h(\operatorname{inl} i) : \mathbb{N}) = i.
$$

The proof is by simplification using the definition of `stdSum`.

---

## D45. `GlobalTheory.SmGL.stdSum_inr`

This is a theorem, tagged `[simp]`. Its parameters are $r,t,N : \mathbb{N}$ (implicit), $h : r+t=N$, and $j : \operatorname{Fin} t$.

It states:

$$
(\operatorname{stdSum} h(\operatorname{inr} j) : \mathbb{N}) = r + j.
$$

The proof is by simplification using the definition of `stdSum`.

---

## D46. `GlobalTheory.SmGL.leviTwo`

This is a definition. Its parameters are:

- $R : \text{Type}$ (explicit), `[CommRing R]`;
- $a,b : \text{Type}$ (explicit);
- `[Fintype a]`, `[DecidableEq a]`, `[Fintype b]`, `[DecidableEq b]`.

It defines a multiplicative equivalence

$$
\operatorname{leviTwo} R a b :
GL a R \times GL b R \simeq^* \operatorname{Levi} R(\operatorname{Two} a b).
$$

The forward map sends a pair $(g_1,g_2)$ to the function on $\operatorname{Bool}$ given by

$$
\text{false} \mapsto g_1,\qquad \text{true} \mapsto g_2.
$$

The inverse sends a function $g : \forall x,\; GL(\operatorname{Two} a b\, x) R$ to the pair $(g(\text{false}), g(\text{true}))$. The left and right inverse laws and multiplicativity are checked by cases on the Boolean index.

---

## D47. `GlobalTheory.SmGL.continuous_leviTwo`

This is a theorem. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`, `[TopologicalSpace R]`;
- $a,b : \text{Type}$;
- `[Fintype a]`, `[DecidableEq a]`, `[Fintype b]`, `[DecidableEq b]`.

It states that

$$
\operatorname{leviTwo} R a b :
GL a R \times GL b R \to \operatorname{Levi} R(\operatorname{Two} a b)
$$

is continuous.

The proof uses `continuous_pi`. For the `false` component, the map is the first projection, which is continuous; for the `true` component, it is the second projection, which is continuous.

---

## D48. `GlobalTheory.SmGL.emb₂`

This is a definition. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`;
- $n : \text{Type}$ (implicit), `[Fintype n]`, `[DecidableEq n]`;
- $a,b : \text{Type}$ (implicit);
- `[Fintype a]`, `[DecidableEq a]`, `[Fintype b]`, `[DecidableEq b]`;
- $e : a \oplus b \simeq n$ (explicit).

It defines a monoid homomorphism

$$
\operatorname{emb}_2 R e : GL a R \times GL b R \to^* GL n R
$$

as the composition

$$
\operatorname{leviEmb} R(\operatorname{two} e)
\circ
\operatorname{leviTwo} R a b.
$$

Here `leviTwo` is regarded as a monoid homomorphism, and `leviEmb` is applied to the equivalence `two e`.

---

## D49. `GlobalTheory.SmGL.val_emb₂`

This is a theorem. Its parameters are the same as for `emb₂`, plus $g : GL a R \times GL b R$.

It states:

$$
(\operatorname{emb}_2 R e\, g : \operatorname{Matrix} n\, n\, R)
=
\operatorname{reindex}_{e,e}\bigl(
\operatorname{fromBlocks}(g_1, 0, 0, g_2)
\bigr),
$$

where $g_1$ and $g_2$ are the two components of $g$, and `fromBlocks` forms the block matrix on $a \oplus b$ with top-left $g_1$, bottom-right $g_2$, and zero off-diagonal blocks.

The proof extends both sides to entries indexed by $i,j : n$. Using surjectivity of $e$, write $i=e(\operatorname{inl} s)$ or $i=e(\operatorname{inr} s)$, and similarly for $j$. In the four cases, the result follows from D11 and D12 applied to the equivalence `two e` and the element `leviTwo R a b g`.

---

## D50. `GlobalTheory.SmGL.det_emb₂`

This is a theorem. Its parameters are the same as for `emb₂`, plus $g : GL a R \times GL b R$.

It states:

$$
\det(\operatorname{emb}_2 R e\, g)
=
\det(g_1) \cdot \det(g_2)
$$

in $R^\times$.

The proof unfolds `emb₂` as the composition of `leviEmb` and `leviTwo`, applies D16 to compute the determinant of `leviEmb`, and then takes the product over the two Boolean indices. The product over `Bool` gives the two factors, and `mul_comm` is used to match the order.

---

## D51. `GlobalTheory.SmGL.mem_parab_two`

This is a theorem. Its parameters are:

- $R : \text{Type}$, `[CommRing R]`;
- $n : \text{Type}$ (implicit), `[Fintype n]`, `[DecidableEq n]`;
- $a,b : \text{Type}$ (implicit);
- implicit $e : a \oplus b \simeq n$;
- implicit $g : GL n R$.

It does not require `[Fintype a]`, `[DecidableEq a]`, `[Fintype b]`, or `[DecidableEq b]`.

It states:

$$
g \in \operatorname{parab} R(\operatorname{two} e)
\iff
\forall j : b,\; \forall i : a,\;
(g)_{e(\operatorname{inr} j),\, e(\operatorname{inl} i)}=0.
$$

The proof applies D6 with the index type `Bool` and the family `Two a b`. The only strict inequality between Boolean values is `false < true`. Therefore the only possible nonzero forbidden block is the one with row index `true` and column index `false`, i.e. the $(\operatorname{inr},\operatorname{inl})$ block. The four cases on the Boolean indices are checked.

---

## D52. `GlobalTheory.SmGL.mem_parabLower_two`

This is a theorem. Its parameters are the same as for D51.

It states:

$$
g \in \operatorname{parabLower} R(\operatorname{two} e)
\iff
\forall i : a,\; \forall j : b,\;
(g)_{e(\operatorname{inl} i),\, e(\operatorname{inr} j)}=0.
$$

The proof applies D29 with the index type `Bool` and the family `Two a b`. Again the only strict inequality is `false < true`, so the only forbidden block is the one with row index `false` and column index `true`, i.e. the $(\operatorname{inl},\operatorname{inr})$ block.

---

## D53. `GlobalTheory.SmGL.points`

This is a definition. Its parameter is a type $n : \text{Type}$ (explicit).

It defines an equivalence

$$
\operatorname{points} n : (\Sigma i : n,\; \operatorname{Unit}) \simeq n
$$

sending $\langle i, u\rangle$ to $i$. It is the standard equivalence from a sigma type with a unique fiber to the base, `Equiv.sigmaUnique`.

---

## D54. `GlobalTheory.SmGL.points_apply`

This is a theorem, tagged `[simp]`. Its parameters are $n : \text{Type}$ (implicit), $i : n$, and $u : \operatorname{Unit}$. It does not use `[Fintype n]` or `[DecidableEq n]`.

It states:

$$
\operatorname{points} n\,\langle i,u\rangle = i.
$$

The proof is by definitional equality (`rfl`).

---

## D55. `GlobalTheory.SmGL.leviTorus`

This is a definition. Its parameters are $R : \text{Type}$ with `[CommRing R]`, and $n : \text{Type}$ (explicit). It does not require finiteness of $n$.

It defines a multiplicative equivalence

$$
\operatorname{leviTorus} R n :
(n \to R^\times) \simeq^* \operatorname{Levi} R(\lambda \_ : n,\; \operatorname{Unit}).
$$

The forward map sends a function $t : n \to R^\times$ to the family $i \mapsto \operatorname{scalar}_{\operatorname{Unit}}(t i)$, i.e. the $1\times 1$ scalar matrix on the unique index of `Unit` with entry $t i$. The inverse sends a family $g : \forall i,\; GL(\operatorname{Unit}) R$ to the function $i \mapsto \det(g i)$. The left and right inverse laws and multiplicativity are checked by ext and simplification using the scalar matrix definition.

---

## D56. `GlobalTheory.SmGL.continuous_leviTorus`

This is a theorem. Its parameters are $R : \text{Type}$ with `[CommRing R]` and `[TopologicalSpace R]`, and $n : \text{Type}$.

It states that

$$
\operatorname{leviTorus} R n : (n \to R^\times) \to \operatorname{Levi} R(\lambda \_ : n,\; \operatorname{Unit})
$$

is continuous.

The proof uses `continuous_pi` over $i : n$. For each $i$, one uses `Units.continuous_iff`. The underlying value $t \mapsto \operatorname{scalar}_{\operatorname{Unit}}(t i)$ as a matrix has a single entry $t i$, which is continuous by continuity of the underlying value of units composed with evaluation at $i$. The inverse value $t \mapsto (\operatorname{scalar}_{\operatorname{Unit}}(t i))^{-1}$ has entry $(t i)^{-1}$, which is continuous by continuity of inversion on units composed with evaluation at $i$.

---

## D57. `GlobalTheory.SmGL.diagT`

This is a definition. Its parameters are $R : \text{Type}$ with `[CommRing R]`, $n : \text{Type}$ with `[Fintype n]` and `[DecidableEq n]`.

It defines a monoid homomorphism

$$
\operatorname{diagT} R n : (n \to R^\times) \to^* GL n R
$$

as the composition

$$
\operatorname{leviEmb} R(\operatorname{points} n)
\circ
\operatorname{leviTorus} R n.
$$

It sends a function $t : n \to R^\times$ to the diagonal matrix with entries $t i$.

---

## D58. `GlobalTheory.SmGL.val_diagT`

This is a theorem. Its parameters are the same as for `diagT`, plus $t : n \to R^\times$.

It states:

$$
(\operatorname{diagT} R n\, t : \operatorname{Matrix} n\, n\, R)
=
\operatorname{diagonal}(\lambda i,\; (t i : R)).
$$

The proof extends to entries $i,j$. If $i=j$, use D11 for the equivalence `points n` and the scalar definition from `leviTorus`; if $i\ne j$, use D12 to get zero, matching the off-diagonal entry of the diagonal matrix.

---

## D59. `GlobalTheory.SmGL.borel`

This is a definition. Its parameters are $R : \text{Type}$ with `[CommRing R]`, $n : \text{Type}$ with `[Fintype n]`, `[DecidableEq n]`, and `[LinearOrder n]`.

It defines the Borel subgroup

$$
\operatorname{borel} R n := \operatorname{parab} R(\operatorname{points} n) \le GL n R.
$$

It is the subgroup of upper triangular matrices with respect to the order on $n$.

---

## D60. `GlobalTheory.SmGL.unipB`

This is a definition. Its parameters are the same as for `borel`.

It defines the unipotent radical of the Borel subgroup:

$$
\operatorname{unipB} R n := \operatorname{unipRad} R(\operatorname{points} n) \le GL n R.
$$

It is the subgroup of unipotent upper triangular matrices.

---

## D61. `GlobalTheory.SmGL.unipBLower`

This is a definition. Its parameters are the same as for `borel`.

It defines the lower unipotent radical:

$$
\operatorname{unipBLower} R n := \operatorname{unipRadLower} R(\operatorname{points} n) \le GL n R.
$$

It is the subgroup of unipotent lower triangular matrices.

---

## D62. `GlobalTheory.SmGL.mem_borel`

This is a theorem. Its parameters are $R : \text{Type}$ with `[CommRing R]`, $n : \text{Type}$ with `[Fintype n]`, `[DecidableEq n]`, `[LinearOrder n]`, and $g : GL n R$ (implicit).

It states:

$$
g \in \operatorname{borel} R n
\iff
\forall i,j : n,\; j < i \implies (g)_{i,j}=0.
$$

The proof applies D5 with the equivalence `points n`. Since $\operatorname{blk}_{\operatorname{points} n}(i)=i$ by D54, the condition $\operatorname{blk}(j)<\operatorname{blk}(i)$ becomes $j<i$.

---

## D63. `GlobalTheory.SmGL.mem_unipB`

This is a theorem. Its parameters are the same as for D62.

It states:

$$
g \in \operatorname{unipB} R n
\iff
\bigl(\forall i,j : n,\; j < i \to (g)_{i,j}=0\bigr)
\ \text{and}\
\forall i : n,\; (g)_{i,i}=1.
$$

The proof applies D18 with the equivalence `points n`. The parabolic condition is exactly the first conjunct by D62. The diagonal-block condition for the constant family $\lambda \_ : n,\; \operatorname{Unit}$ says that for each $i : n$ and the unique element $() : \operatorname{Unit}$, the entry at $e\langle i,()\rangle, e\langle i,()\rangle$ equals the identity matrix entry, which is $1$. Since `points n ⟨i,()⟩ = i`, this is exactly $(g)_{i,i}=1$. Conversely, if all diagonal entries are $1$, the diagonal-block condition holds because `Unit` has only one element.
