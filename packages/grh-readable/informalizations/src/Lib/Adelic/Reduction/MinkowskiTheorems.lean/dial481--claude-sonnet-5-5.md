---
module: "src/Lib/Adelic/Reduction/MinkowskiTheorems.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1e0ddfc7cbae27a96b64ee5a75b01df6a0e61c973df58a107da3b544595ce47f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 36, "undecided": 25, "verified": 2, "wrong": 9}
---

# Account of the module

## Setting

- The whole module is inside `noncomputable section`.
- It has two parts, "MinkowskiFirst" and "MinkowskiSecond", plus a final lemma stated outside both.
- The universe levels of `E` and `n` are arbitrary (`Type*`). Nothing is required to lie in `Type`.

**Part 1 (namespace `New`).**
- Open namespaces: `Set`, `ENNReal`, `Fintype`, `Matrix`, `MeasureTheory`, `Metric`, `NumberField`, `Measure`.
- Variables:
  - `E` is a field with a `CMType E` structure. This supplies the number field, CM field and chosen embeddings `Φ`, and implies that `E` is totally complex.
  - `n` is a finite type with decidable equality.
  - `y : GL n (𝔸 E)` is an explicit variable, where `𝔸 E` is the ring of adeles of the totally complex field `E`.
- Standing notation: `det` of a unit matrix is a unit of `𝔸 E`, and `ideleAbs` is the idelic module on `(𝔸 E)ˣ`. Matrices over `E` are sent to adelic matrices entrywise by `toAdele`.
- The volume on `𝔸 E` is the product of Lebesgue measure on `InfinitePlace E → ℂ` and the Haar measure on the finite adeles.
- `quotMeasure` is `AddSubgroup.quotMeasure` with the default measure `volume`.

**Part 2 (namespace `New.Core`).**
- Open namespaces: `NumberField`, `Finset`, `Fintype`, `Prod`, `Complex`, `Int`, `Matrix`, `Real`, `Function`, `Metric`.
- Variables: `E` explicit with `[Field E] [CMType E]`, and `{n}` with `[Fintype n] [DecidableEq n]`.
- `E` is then made implicit by `variable {E}`. `twoAtInfinity` is declared with its own explicit `E`.
- Later in part 2 the namespaces `MeasureTheory`, `ENNReal`, `Set` are opened, and `Pointwise` is opened for some lemmas. Pointwise opening means products and sums of sets are the elementwise ones, with `n → 𝔸 E` carrying the Pi multiplication and addition.
- `numInfPlaces E` is the number of infinite places of `E`.

---

## D1. `New.lintegral_encard_rat_points`

**Statement.** For `y : GL n (𝔸 E)` (explicit) and a measurable set `S ⊆ (n → 𝔸 E)`:
$$\mathrm{ofReal}(|\det y|)\cdot \mathrm{vol}(S)=\int^{-}_{x\in(n\to\mathbb A_E)}\#\{\xi:n\to E\mid y^{-1}\cdot(\mathrm{toAdele}\circ\xi+x)\in S\}\;d(\text{quotMeasure of ratVectors }E\,n).$$
Here `|det y|` is `ideleAbs` of `det y`, `·` is `mulVec`, `#` is `encard` valued in `ℝ≥0∞`, and the measure is `(ratVectors E n).quotMeasure`.

**Proof.**
1. The map $x\mapsto y^{-1}x$ is measure preserving from `volume` to $\mathrm{ofReal}(|\det y|)\cdot$`volume`. This uses `volume_map_mulVec_adele` applied to $y^{-1}$.
2. Compose with `measurePreserving_addOrbitMeasure`. The map $(x,\gamma)\mapsto y^{-1}(\gamma+x)$ is then measure preserving from `quotMeasure.prod count` on $(n\to\mathbb A_E)\times\mathrm{ratVectors}$ to the scaled volume.
3. Rewrite the left side as the scaled measure of $S$, equal to the measure of the preimage. Expand it with the product-measure formula.
4. For each $x$ the counting measure is evaluated on a discrete space.
5. The bijection $(n\to E)\simeq \mathrm{ratVectors}\,E\,n$ comes from injectivity of `toAdele`. Applying `encard_congr` identifies the two cardinalities.

## D2. `New.volume_pi_ball_prod_integral`

**Statement.** `DecidableEq n` is not assumed. For $r>0$:
$$\mathrm{vol}\Big(\prod_{i\in n}\big(\mathrm{ball}(0,r)\times\hat O_E\big)\Big)=\mathrm{ofReal}\Big(\big((r^2\pi\cdot 2/\mathrm{rootDiscr}\,E)^{\mathrm{numInfPlaces}\,E}\big)^{\mathrm{card}\,n}\Big).$$
The ball is in `InfinitePlace E → ℂ` and `Ô E` is the integral finite adeles.

**Proof.**
1. The ball in the product of copies of ℂ is the product of balls, each of volume $\pi r^2$. So its volume is $\mathrm{ofReal}(\pi r^2)^{\mathrm{numInfPlaces}}$.
2. Use `volume_Ô` and `volÔ_eq`, which gives $\mathrm{vol}\,\hat O=((\mathrm{rootDiscr}/2)^{\mathrm{numInf}})^{-1}$.
3. This gives the volume of one factor $\mathrm{ball}\times\hat O$ as $\mathrm{ofReal}((r^2\pi\cdot 2/\mathrm{rootDiscr})^{\mathrm{numInf}})$.
4. Take the product over $n$ with `volume_pi` and `pi_pi`. Positivity of `rootDiscr` comes from `rootDiscr_pos`.

## D3. `New.minkowski_first`

**Statement.** For `y : GL n (𝔸 E)`:
$$\mathrm{ofReal}(|\det y|)\le \mathrm{ofReal}\big(((2\,\mathrm{rootDiscr}\,E)^{\mathrm{numInfPlaces}\,E})^{\mathrm{card}\,n}\big)\cdot \#\{\xi:n\to E\mid\forall i,\ (y^{-1}\cdot\mathrm{toAdele}\circ\xi)_i\in \mathrm{ball}(0,1)\times\hat O_E\}.$$

**Proof.**
1. Set $\mathrm{box}=\mathrm{ball}(0,1/2)\times\hat O_E$ and $S=\prod_{i} \mathrm{box}$. Let $N$ be the `encard` on the right and $c=((2\,\mathrm{rootDiscr})^{\mathrm{numInf}})^{\mathrm{card}\,n}$.
2. For every $x$, the set $\{\xi\mid y^{-1}(\mathrm{toAdele}\circ\xi+x)\in S\}$ has `encard` at most $N$.
   - If it is empty, this is trivial.
   - Otherwise fix an element $\xi_0$. The map $\xi\mapsto\xi-\xi_0$ is injective and sends the set into the set counted by $N$. This is because the difference of two points of the half-ball box lies in the unit ball times $\hat O$, using $2\cdot 2^{-1}=1$ and linearity of `mulVec`.
3. By D1 applied to $S$, which is measurable as an open box, $\mathrm{ofReal}(|\det y|)\,\mathrm{vol}(S)$ is an integral of a function bounded by $N$. The measure is a probability measure, so the integral is $\le N$ (`lintegral_le_const`).
4. By D2 with $r=1/2$, together with the identity $2\,\mathrm{rootDiscr}\cdot(\tfrac14\pi\cdot 2/\mathrm{rootDiscr})=\pi$ and $\pi\ge2\ge1$, we get $1\le \mathrm{ofReal}(c)\,\mathrm{vol}(S)$.
5. Combine: $\mathrm{ofReal}|\det y|\le \mathrm{ofReal}(c)\,\mathrm{vol}(S)\,\mathrm{ofReal}|\det y|\le \mathrm{ofReal}(c)\,N$.

## D4. `New.exists_ne_zero_inv_mulVec_mem`

**Statement.** For `y : GL n (𝔸 E)`, if
$$((2\,\mathrm{rootDiscr}\,E)^{\mathrm{numInfPlaces}\,E})^{\mathrm{card}\,n}<|\det y|,$$
then there exists $\xi:n\to E$ such that $\forall i,\ (y^{-1}\cdot\mathrm{toAdele}\circ\xi)_i\in\mathrm{ball}(0,1)\times\hat O_E$, and $\xi\ne0$.

**Proof.**
1. By `ideleAbs_pos`, `ofReal` is strictly monotone on the hypothesis. With D3 this shows the set counted in D3 has `encard` $>1$ (a strict inequality $1<$ via `one_lt_of_lt_mul_right`).
2. `exists_ne_of_one_lt_encard` with the point $0$ yields a nonzero element of the set.

---

## D5. `New.Core.twoAtInfinity`

**Definition.** For `E` a field with `NumberField E` (explicit `E`), `twoAtInfinity E : (𝔸 E)ˣ`. It is the image of the unit $2\in\mathbb C^\times$ under the unit-group map induced by the unital multiplicative homomorphism $\mathbb C\to\mathbb A_E$, $z\mapsto((\text{const }z),1)$. So it is the idele with component $2$ at every infinite place and $1$ at all finite places.

## D6. `New.Core.sum_norm_sq_mulVec_of_isometry`

**Statement.** Let `m` be a finite type, $Q$ an $m\times n$ complex matrix with $Q^{H}Q=1$, and $v:n\to\mathbb C$. Then $\sum_{i:m}\|(Qv)_i\|^2=\sum_{i:n}\|v_i\|^2$.

**Proof.**
1. Show $\mathrm{star}(Qv)\cdot(Qv)=\mathrm{star}\,v\cdot v$, by `star_mulVec`, `mulVec_mulVec`, the hypothesis, and `one_mulVec`.
2. Rewrite dot products as sums of $\bar z z=\|z\|^2$, and compare through the injectivity of the coercion to ℂ.

## D7. `New.Core.ideleAbs_det_mkAdelicGL`

**Statement.** For $a:\text{InfinitePlace }E\to GL_n(\mathbb C)$ and $b\in GL_n(\mathbb A_f)$:
$$|\det \mathrm{mkAdelicGL}(a,b)|=\Big(\prod_w\|\det a_w\|^2\Big)\cdot \mathrm{finIdeleAbs}(\det b).$$

**Proof.** `simp` after unfolding `finIdeleAbs`, `ideleAbs`, the determinant formula, and how fst/snd commute with sums and products.

## D8. `New.Core.dyadicDiag`

**Definition.** For `E` a number field (implicit) and $x:n\to\mathbb Z$, `dyadicDiag x : GL n (𝔸 E)` is `diagGL` of the family $i\mapsto \mathrm{twoAtInfinity}(E)^{x_i}$. That is, it is the diagonal matrix with entries the ideles $2_\infty^{x_i}$.

## D9. `New.Core.profileBases`

**Definition.** Take $M\subseteq GL_n(\mathbb A_E)$, $x:n\to\mathbb Z$ and $y\in GL_n(\mathbb A_E)$, all explicit. Then `profileBases M x y` is the set of $Y\in GL_n(E)$ with
$$y^{-1}\cdot (Y\text{ mapped entrywise by toAdele})\cdot(\mathrm{dyadicDiag}\,x)^{-1}\in M.$$

## D10. `New.Core.isCompact_closedBall_prod_integral`

**Statement.** With an optional explicit $r:\mathbb R$ defaulting to $1$, the set $\overline{B}(0,r)\times\hat O_E\subseteq\mathbb A_E$ is compact.

**Proof.** The closed ball in the finite product of copies of ℂ is compact (`isCompact_closedBall`), and `Ô E` is compact (`isCompact_Ô`). Take the product.

## D11. `New.Core.ideleAbs_det_dyadicDiag`

**Statement.** For $x:n\to\mathbb Z$: $|\det(\mathrm{dyadicDiag}\,x)|=(2^{2\,\mathrm{numInfPlaces}\,E})^{\sum_i x_i}$, with an integer power in ℝ.

**Proof.**
1. `ideleAbs (twoAtInfinity E) = 2^(2·numInfPlaces)`. At each infinite place the squared norm of $2$ is $4=2^2$, and the finite components are $1$.
2. The determinant of the diagonal matrix is $\prod_i \mathrm{twoAtInfinity}^{x_i}$.
3. Apply multiplicativity of `ideleAbs` and `DiscreteSeries.zpow_sum_of_ne_zero`.

## D12. `New.Core.ideleAbs_det_dyadicDiag_natCast`

**Statement.** For $x:n\to\mathbb N$: $|\det\mathrm{dyadicDiag}(i\mapsto (x_i:\mathbb Z))|=\big((2^{\mathrm{numInfPlaces}\,E})^{\sum_i x_i}\big)^2$, with natural powers.

**Proof.** Rewrite with D11, `Nat.cast_sum` and `zpow_natCast`, then `ring`.

## D13. `New.Core.dyadicDiag_inv_mem`

**Statement.** For $x:n\to\mathbb N$, the matrix $(\mathrm{dyadicDiag}\,(x_i:\mathbb Z))^{-1}$ lies in `Set.matrix (closedBall 0 1 ×ˢ Ô E)`. That is, all its entries lie in $\overline B(0,1)\times\hat O_E$.

**Proof.** The matrix is diagonal, so the off-diagonal entries are $0$. The diagonal entries are $2^{-x_i}$ at the infinite places and the unit $1$ at the finite places. These are bounded by $1$ because $2^{x_i}\ge 1$ (`inv_le_one_of_one_le₀`). The proof uses `diagonal_mem_matrix_iff`.

## D14. `New.Core.dyadicDiag_inv_mulVec_apply`

**Statement.** For $x:n\to\mathbb Z$, $v:n\to\mathbb A_E$, $i:n$: $((\mathrm{dyadicDiag}\,x)^{-1}v)_i=(\mathrm{twoAtInfinity}(E)^{-x_i})\cdot v_i$, where the unit is coerced to $\mathbb A_E$.

**Proof.** Unfold `dyadicDiag` and `diagGL`, use `mulVec_diagonal`, and move the inverse inside entrywise.

## D15. `New.Core.ideleAbs_det_map_toAdele` (simp, down-direction)

**Statement.** For $Y\in GL_n(E)$: $|\det(Y\text{ mapped by toAdele})|=1$.

**Proof.** The determinant commutes with the ring map (`Y.map_det toAdele`). Then apply `ideleAbs_toAdele`.

## D16. `New.Core.exists_min_of_finite_le`

**Statement.** Let $S\subseteq V$ be nonempty and `len : V → ℝ`. Suppose for every real $r$ the set $\{v\in S\mid \mathrm{len}\,v\le r\}$ is finite. Then there is $v\in S$ with $\mathrm{len}\,v\le \mathrm{len}\,u$ for all $u\in S$.

**Proof.**
1. Pick $v_0\in S$.
2. The set $\{u\in S\mid \mathrm{len}\,u\le \mathrm{len}\,v_0\}$ is finite and nonempty, so it has a minimizer $v$ of `len`.
3. $v$ is also a minimizer over all of $S$.

## D17. `New.Core.exists_successive_minima`

**Statement.** Let $K$ be a field and $V$ a $K$-vector space. Let $L\subseteq V$ with $\mathrm{span}_K L=\top$, let `len : V → ℝ`, and suppose each sublevel set $\{v\in L\mid\mathrm{len}\,v\le r\}$ is finite. Let $k\le\dim_K V$. Then there is $y:\mathrm{Fin}\,k\to V$ such that:
- every $y_j\in L$;
- $y$ is linearly independent;
- for each $j$ and each $v\in L$ with $v\notin\mathrm{span}\{y_i\mid i<j\}$, we have $\mathrm{len}(y_j)\le\mathrm{len}(v)$.

**Proof.** Induction on $k$.
- For $k=0$ it is trivial.
- For $k+1$, take $y$ from the induction hypothesis for $k$.
  - The span of the range of $y$ has dimension $k<\dim V$, so it is a proper subspace. Hence $L$ minus this span is nonempty, since $L$ spans everything.
  - By D16 choose a minimizer $v$ of `len` on $L\setminus\mathrm{span}(\mathrm{range}\,y)$. The sublevel sets of this set are finite as subsets of those of $L$.
  - Append $v$: the new family is `Fin.snoc y v`. It lies in $L$ and is linearly independent, since $v\notin\mathrm{span}$.
  - The minimality condition at the last index follows from the choice of $v$. At earlier indices it follows from the induction hypothesis, using that the image of the initial segment under the snoc family equals that under $y$.

## D18. `New.Core.frameLattice`

**Definition.** For $z\in GL_n(\mathbb A_E)$, `frameLattice z : Set (n → E)` is the set of $\xi$ such that for every $i$, the finite component of $(z^{-1}\cdot(\mathrm{toAdele}\circ\xi))_i$ lies in $\hat O_E$.

## D19. `New.Core.frameLength`

**Definition.** For $z\in GL_n(\mathbb A_E)$ and $\xi:n\to E$, `frameLength z ξ : ℝ` is the $L^2$ (`PiLp 2`) norm of the vector indexed by pairs $(w,i)\in\text{InfinitePlace }E\times n$ with entries the infinite component at $w$ of $(z^{-1}\cdot\mathrm{toAdele}\circ\xi)_i$. So it is the square root of the sum over $(w,i)$ of $|\cdot|^2$.

## D20. `New.Core.norm_apply_le_frameLength`

**Statement.** For $z,\xi$, an infinite place $w$ and $i:n$: $\|((z^{-1}\cdot\mathrm{toAdele}\circ\xi)_i)_{\infty,w}\|\le\mathrm{frameLength}\,z\,\xi$.

**Proof.** `PiLp.norm_apply_le` at index $(w,i)$.

## D21. `New.Core.span_frameLattice`

**Statement.** $\mathrm{span}_E(\mathrm{frameLattice}\,z)=\top$.

**Proof.**
1. For arbitrary $\xi$, use `exists_forall_mul_mem_Ô` on the finite components of $(z^{-1}\cdot \mathrm{toAdele}\circ\xi)_i$. This gives a natural $N\neq0$ with all $N\cdot$ these components in $\hat O_E$.
2. Then $N\xi\in\mathrm{frameLattice}\,z$. This uses $\mathrm{toAdele}\circ(N\xi)=N\cdot\mathrm{toAdele}\circ\xi$ and linearity of `mulVec`.
3. Since $N\ne0$ in $E$, $\xi$ is in the span.

## D22. `New.Core.finite_frameLattice_of_frameLength_le`

**Statement.** For $z$ and real $r$, the set $\{\xi\in\mathrm{frameLattice}\,z\mid\mathrm{frameLength}\,z\,\xi\le r\}$ is finite.

**Proof.**
1. Let $K=z\cdot\prod_i(\overline B(0,r)\times\hat O_E)$. It is compact, being the continuous image of a compact set (D10).
2. `isCovolOneLattice_ratVectors.finite_preimage` shows $\{\xi\mid\mathrm{toAdele}\circ\xi\in K\}$ is finite.
3. The given set is contained in it, with witness $z^{-1}\mathrm{toAdele}\circ\xi$. Its infinite components lie in the closed ball by D20 and the sup-norm criterion, and its finite components are in $\hat O_E$ by membership in `frameLattice`.

## D23. `New.Core.frameLength_pos`

**Statement.** For $\xi\ne0$: $0<\mathrm{frameLength}\,z\,\xi$.

**Proof.**
1. Suppose not. By D20 every infinite coordinate of $z^{-1}\mathrm{toAdele}\circ\xi$ at a chosen infinite place $w$ vanishes. A place exists because `InfinitePlace E` is nonempty.
2. Multiplying by $z$ shows that the $w$-component of $\mathrm{toAdele}\circ\xi$ is $0$. That component is $\Phi_w(\xi_i)$, and $\Phi_w$ is an embedding, so $\xi_i=0$ for all $i$. This contradicts $\xi\ne0$.

## D24. `New.Core.sum_norm_sq_mulVec_lt_of_blockTriangular`

**Statement.** Assume `Nonempty n`. Let $\iota$ be linearly ordered, $wt:n\to\iota$, $X$ an $n\times n$ complex matrix, $b\in GL_n(\mathbb C)$ with:
- $b$ block-triangular with respect to $wt$;
- $(Xb)^H(Xb)=1$.

Let $c:n\to\mathbb C$ and $j:n$ satisfy $c_k\ne0\Rightarrow wt\,k\le wt\,j$. Let $\rho>0$ with $\|(b^{-1}c)_l\|<\rho$ whenever $wt\,l\le wt\,j$. Then $\sum_i\|(Xc)_i\|^2<\mathrm{card}\,n\cdot\rho^2$.

**Proof.**
1. Every coordinate of $b^{-1}c$ is $<\rho$ in norm. For $wt\,l\le wt\,j$ this is the hypothesis. For $wt\,l>wt\,j$ the coordinate vanishes, since $b^{-1}$ is block-triangular (`blockTriangular_inv_of_blockTriangular`) and $c_k\ne0$ forces $wt\,k\le wt\,j<wt\,l$.
2. $Xc=(Xb)(b^{-1}c)$. By D6 applied to $Xb$, $\sum_i\|(Xc)_i\|^2=\sum_l\|(b^{-1}c)_l\|^2$.
3. This is strictly less than $\sum_l\rho^2=\mathrm{card}\,n\cdot\rho^2$ (nonempty sum of strict inequalities).

## D25. `New.Core.frameLength_sq`

**Statement.** $\mathrm{frameLength}\,z\,\xi^2=\sum_{w}\sum_{i}\big\|\big((z\text{ mapped by evalInf }w)^{-1}\cdot(k\mapsto\Phi_w(\xi_k))\big)_i\big\|^2$.

**Proof.**
1. The $w$-component of $z^{-1}\mathrm{toAdele}\circ\xi$ equals $((z\text{ mapped by evalInf }w)^{-1}$ times $(\Phi_w\xi_k)_k)$. This holds because `evalInf w` is a ring hom commuting with `mulVec`, and with inverses of units (`map_inv`).
2. Expand the squared $L^2$ norm as a sum over pairs (`PiLp.norm_sq_eq_of_L2`, `sum_prod_type`).

## D26. `New.Core.frameLength_sq_lt_of_blockTriangular`

**Statement.** Assume `Nonempty n`, $g\in GL_n(\mathbb A_E)$, $\iota$ linearly ordered, $wt:n\to\iota$, and $b:\text{InfinitePlace }E\to GL_n(\mathbb C)$ with:
- each $b_w$ block-triangular for $wt$;
- for each $w$, $((g_w)^{-1}b_w)^H((g_w)^{-1}b_w)=1$, where $g_w$ is $g$ mapped by `evalInf w`.

Let $c:n\to E$ and $j:n$ with $c_k\ne0\Rightarrow wt\,k\le wt\,j$. Let $\rho>0$ with, for all $w$ and $l$ with $wt\,l\le wt\,j$, $\|(b_w^{-1}(\Phi_w c_k)_k)_l\|<\rho$. Then
$$\mathrm{frameLength}\,g\,c^2<\mathrm{numInfPlaces}\,E\cdot\mathrm{card}\,n\cdot\rho^2.$$

**Proof.**
1. Use D25.
2. For each $w$, apply D24 with $X=g_w^{-1}$ and the vector $(\Phi_w c_k)_k$. The support hypothesis transfers since $\Phi_w$ is injective on nonzero values.
3. Sum the strict bounds $\mathrm{card}\,n\cdot\rho^2$ over the nonempty set of places.

## D27. `New.Core.norm_det_eq_of_orthonormal_inv_mul`

**Statement.** For $A,b\in GL_n(\mathbb C)$ with $(A^{-1}b)^H(A^{-1}b)=1$: $\|\det A\|=\|\det b\|$.

**Proof.** The matrix $A^{-1}b$ is unitary, so its determinant is unitary and has norm $1$ (`CStarRing.norm_of_mem_unitary`, `det_of_mem_unitary`). Since $b=A(A^{-1}b)$, multiplicativity of the determinant gives the claim.

## D28. `New.Core.norm_det_sq_eq_of_orthonormal_inv_mul`

Same hypotheses as D27. Conclusion: $\|\det A\|^2=\|\det b\|^2$. Proof: rewrite with D27.

## D29. `New.Core.ideleAbs_det_mul_prod_eq`

**Statement.** Let $g\in GL_n(\mathbb A_E)$, $b:\text{InfinitePlace }E\to GL_n(\mathbb C)$, $D\in GL_n(\mathbb C)$, $c\in\mathbb R$, $\alpha:n\to\mathbb R$. Assume:
- for all $w$, $(g_w^{-1}b_w)^H(g_w^{-1}b_w)=1$, where $g_w$ is $g$ mapped by `evalInf w`;
- $c^{\mathrm{card}\,n}\|\det D\|^2=\prod_j\alpha_j^2$.

Then
$$|\det g|\prod_j\alpha_j^{2\,\mathrm{numInfPlaces}}=c^{\mathrm{numInf}\cdot\mathrm{card}\,n}\cdot|\det\,\mathrm{mkAdelicGL}((w\mapsto b_wD),\ g_{\rm fin})|,$$
where $g_{\rm fin}$ is $g$ mapped by the second projection to $\mathbb A_f$.

**Proof.**
1. Write $g=\mathrm{mkAdelicGL}(g_\infty,g_{\rm fin})$.
2. By D7 and D28, $|\det g|=\prod_w\|\det b_w\|^2\cdot\mathrm{finIdeleAbs}(\det g_{\rm fin})$.
3. By D7 again, $|\det\mathrm{mkAdelicGL}(b_wD,g_{\rm fin})|=\prod_w\|\det b_w\|^2\cdot(\|\det D\|^2)^{\mathrm{numInf}}\cdot\mathrm{finIdeleAbs}(\det g_{\rm fin})$.
4. Substituting the determinant hypothesis and rearranging gives the claim.

## D30. `New.Core.ideleAbs_det_mul_prod_le_of_le_frameLength`

**Statement.** Let $g\in GL_n(\mathbb A_E)$, $\iota$ linearly ordered, $wt:n\to\iota$ and $\alpha:n\to\mathbb R$. Assume:
- every $\alpha_j>0$;
- $wt\,l\le wt\,j\Rightarrow\alpha_l\le\alpha_j$;
- (`h_long`) for every $c\in\mathrm{frameLattice}\,g$ and every $j$ with $c_j\ne0$ and ($\forall k$, $c_k\ne0\Rightarrow wt\,k\le wt\,j$), we have $\alpha_j\le\mathrm{frameLength}\,g\,c$.

Then
$$|\det g|\prod_j\alpha_j^{2\,\mathrm{numInfPlaces}\,E}\le\big(2\cdot(\mathrm{numInfPlaces}\,E\cdot\mathrm{card}\,n)\cdot\mathrm{rootDiscr}\,E\big)^{\mathrm{numInfPlaces}\,E\cdot\mathrm{card}\,n}.$$

**Proof.**
1. If $n$ is empty, both sides are trivially compared by `simp`. Otherwise `n` is nonempty.
2. For each infinite place $w$, `exists_orthonormal_mul` gives a block-triangular $b_w$ with $(g_w^{-1}b_w)^H(g_w^{-1}b_w)=1$.
3. Let $R=\sqrt{\mathrm{numInf}\cdot\mathrm{card}\,n}>0$, so $R^2=\mathrm{numInf}\cdot\mathrm{card}\,n$. Let $D=\mathrm{diagGL}(\alpha_l/R)$, a diagonal matrix in $GL_n(\mathbb C)$. Let $\mathrm{box}=\mathrm{mkAdelicGL}((w\mapsto b_wD),g_{\rm fin})$.
4. Claim: any $c:n\to E$ with $\forall i,\ (\mathrm{box}^{-1}\mathrm{toAdele}\circ c)_i\in\mathrm{ball}(0,1)\times\hat O_E$ is $0$.
   - Suppose $c\ne0$. The infinite part gives $\|(b_w^{-1}(\Phi_wc_k)_k)_l\|<\alpha_l/R$ for all $w,l$.
   - The finite part gives $c\in\mathrm{frameLattice}\,g$.
   - Choose $j$ maximizing $wt$ on the support of $c$.
   - D26, with $\rho=\alpha_j/R$ and monotonicity of $\alpha$, gives $\mathrm{frameLength}\,g\,c^2<\alpha_j^2$.
   - This contradicts `h_long`.
5. By D4 contrapositively, $|\det\mathrm{box}|\le((2\,\mathrm{rootDiscr})^{\mathrm{numInf}})^{\mathrm{card}\,n}$.
6. D29 with $c=\mathrm{numInf}\cdot\mathrm{card}\,n$ applies, since $(\mathrm{numInf}\cdot\mathrm{card}\,n)^{\mathrm{card}\,n}\|\det D\|^2=\prod\alpha_j^2$. It gives $|\det g|\prod\alpha_j^{2\,\mathrm{numInf}}=(\mathrm{numInf}\cdot\mathrm{card}\,n)^{\mathrm{numInf}\cdot\mathrm{card}\,n}|\det\mathrm{box}|$.
7. Bound this by step 5 and simplify with `ring`.

## D31. `New.Core.minkowski_second_theorem`

**Statement.** For $z\in GL_n(\mathbb A_E)$ there is $y:\mathrm{Fin}(\mathrm{card}\,n)\to(n\to E)$ with:
1. $y$ is $E$-linearly independent;
2. every $y_j\in\mathrm{frameLattice}\,z$;
3. $j\mapsto\mathrm{frameLength}\,z\,(y_j)$ is monotone;
4. $|\det z|\prod_j\mathrm{frameLength}\,z\,(y_j)^{2\,\mathrm{numInf}}\le(2\cdot(\mathrm{numInf}\cdot\mathrm{card}\,n)\cdot\mathrm{rootDiscr})^{\mathrm{numInf}\cdot\mathrm{card}\,n}$.

**Proof.**
1. Apply D17 with $L=\mathrm{frameLattice}\,z$, `len = frameLength z`, using D21, D22 and $\mathrm{card}\,n\le\dim_E(n\to E)$. This gives $y$ with successive minima.
2. Monotonicity: if $i\le j$ then $y_j\notin\mathrm{span}\{y_k\mid k<i\}$ by linear independence, so $\mathrm{len}\,y_i\le\mathrm{len}\,y_j$.
3. For the inequality, index by $n$ through an equivalence $e:n\simeq\mathrm{Fin}(\mathrm{card}\,n)$. Form the matrix $Y\in GL_n(E)$ whose columns are the $y_{e\,a}$. It is invertible by linear independence.
4. Let $g=(Y\text{ mapped by toAdele})^{-1}\cdot z$. Then $|\det g|=|\det z|$ by D15, and $g^{-1}\mathrm{toAdele}\circ c=z^{-1}\mathrm{toAdele}\circ(Yc)$.
5. Apply D30 with $wt=e$ and $\alpha_a=\mathrm{frameLength}\,z\,(y_{e\,a})$.
   - $\alpha_a>0$ by D23.
   - $\alpha$ is monotone by step 2.
   - `h_long`: for $c\in\mathrm{frameLattice}\,g$ with maximal index $j$, the vector $Yc=\sum_kc_ky_{e k}$ lies in $\mathrm{frameLattice}\,z$. It is not in $\mathrm{span}\{y_i\mid i<e\,j\}$, since $c_j\ne0$ and the other summands lie in that span. The minimality property of $y_{e\,j}$ gives $\alpha_j\le\mathrm{frameLength}\,z\,(Yc)=\mathrm{frameLength}\,g\,c$.

## D32. `New.exists_basis_frameLength_le_two_zpow`

(Declared as `New.exists_basis_frameLength_le_two_zpow`, in the `New.Core` block.)

**Statement.** For $y\in GL_n(\mathbb A_E)$ there are a matrix $Y\in\mathrm{Matrix}\,n\,n\,E$ and $x:n\to\mathbb Z$ with:
- $\det Y\ne0$;
- every row $Y_j\in\mathrm{frameLattice}\,y$;
- $\mathrm{frameLength}\,y\,(Y_j)\le2^{x_j}$ (integer power in ℝ) for every $j$;
- $|\det y|\cdot(2^{2\,\mathrm{numInf}})^{\sum_jx_j}\le(8\cdot(\mathrm{numInf}\cdot\mathrm{card}\,n)\cdot\mathrm{rootDiscr}\,E)^{\mathrm{numInf}\cdot\mathrm{card}\,n}$.

**Proof.**
1. Take $v$ from D31, reindexed by an equivalence $e:n\simeq\mathrm{Fin}(\mathrm{card}\,n)$. Let $\mathrm{len}_j=\mathrm{frameLength}\,y\,(v_{e\,j})$, which is positive by D23. Let $Y$ have rows $v_{e\,j}$, and $x_j=\mathrm{clog}_2(\mathrm{len}_j)$, the integer ceiling logarithm.
2. $\det Y\ne0$ by linear independence of rows.
3. $\mathrm{len}_j\le2^{x_j}$ (`self_le_zpow_clog`) and $2^{x_j}\le2\,\mathrm{len}_j$ (`zpow_pred_clog_lt_self`).
4. Then
$$|\det y|\,(2^{2f})^{\sum x_j}=|\det y|\prod_j(2^{x_j})^{2f}\le|\det y|\prod_j(2\,\mathrm{len}_j)^{2f}=4^{f\,\mathrm{card}\,n}\,|\det y|\prod_j\mathrm{len}_j^{2f},$$
with $f=\mathrm{numInf}$.
5. Bound the last factor by D31. Since $4^{fN}(2fN\,\mathrm{rootDiscr})^{fN}=(8fN\,\mathrm{rootDiscr})^{fN}$ with $N=\mathrm{card}\,n$, this gives the claim.

## D33. `New.Core.tsum_prod_le_prod_tsum`

**Statement.** For $f:\alpha\to[0,\infty]$ and $n$ finite: $\sum'_{x:n\to\alpha}\prod_{i}f(x_i)\le\prod_{i\in n}\sum'_a f(a)$.

**Proof.**
1. Use `tsum_le_of_sum_le'`. For a finite set $s$ of functions, $s\subseteq\mathrm{piFinset}(i\mapsto s.\mathrm{image}(\mathrm{eval}\,i))$.
2. The sum over this `piFinset` of products equals the product of the sums (`prod_univ_sum`).
3. Each finite sum is at most the corresponding `tsum` (`ENNReal.sum_le_tsum`).

## D34. `New.Core.dyadicDiag_toNat_inv_mulVec_add_mem`

**Statement.** Let $B,F\subseteq(n\to\mathbb A_E)$ and $x:n\to\mathbb Z$. Let $u,v:n\to\mathbb A_E$ with:
- the vector $(i\mapsto\mathrm{twoAtInfinity}(E)^{-x_i}\cdot u_i)$ in $B$;
- $v\in F$.

Let $\mathrm{box}=\prod_i(\overline B(0,1)\times\hat O_E)$. Then
$$(\mathrm{dyadicDiag}(i\mapsto((x_i)^+:\mathbb Z)))^{-1}\cdot(u+v)\in\mathrm{box}\cdot B+\mathrm{box}\cdot F.$$

**Proof.**
1. Write $x^+=\mathrm{toNat}\,x$ pointwise. By D14 the vector equals $\big(\mathrm{twoAtInfinity}^{-x^++x}\big)\cdot\big(\mathrm{twoAtInfinity}^{-x}u\big)+\big(\mathrm{twoAtInfinity}^{-x^+}\big)\cdot v$, entrywise.
2. The first scalar vector lies in `box`, because $-x^++x\le0$ (`le_posPart`). The second lies in `box`, because $-x^+\le0$.
3. Hence the whole vector lies in $\mathrm{box}\cdot B+\mathrm{box}\cdot F$. That a scalar vector $(\mathrm{twoAtInfinity}^{m_i})$ with $m\le0$ lies in `box` holds because $2^{m_i}\le1$ at infinity and the finite components are $1\in\hat O_E$.

## D35. `New.Core.encard_le_of_dyadic_box`

**Statement.** For a compact $B\subseteq(n\to\mathbb A_E)$ and an arbitrary type $\alpha$, there is $C\in[0,\infty]$ with $C\ne\infty$ such that: for every $x:n\to\mathbb Z$, every set $S\subseteq\alpha$ and every $f:\alpha\to(n\to E)$ that is injective on $S$ and satisfies, for all $a\in S$,
$$(i\mapsto\mathrm{twoAtInfinity}(E)^{-x_i}\cdot\mathrm{toAdele}(f(a)_i))\in B,$$
we have $\#S\le C\cdot\mathrm{ofReal}\big(((2^{\mathrm{numInf}})^{\sum_i(x_i)^+})^2\big)$, with $(x_i)^+=\mathrm{toNat}(x_i)$ as a natural exponent.

**Proof.**
1. From `IsCovolOneLattice.exists_compact_cover (ratVectors E n)` obtain a compact $F$ such that every $v$ has some rational vector $\mathrm{toAdele}\circ\xi$ with $\mathrm{toAdele}\circ\xi+v\in F$.
2. Let $\mathrm{box}$ be as in D34 and $K=\mathrm{box}\cdot B+\mathrm{box}\cdot F$. It is compact, as a sum of products of compact sets (D10). Take $C=\mathrm{vol}(K)$, which is finite.
3. Let $D=\mathrm{dyadicDiag}(x^+)$. For each $v$, $\#S\le\#\{\eta\mid D^{-1}(\mathrm{toAdele}\circ\eta+v)\in K\}$. Take $\xi$ with $\mathrm{toAdele}\circ\xi+v\in F$. Then $a\mapsto f(a)+\xi$ is injective on $S$ and maps into this set, by D34 applied with $u=\mathrm{toAdele}\circ f(a)$ and the vector $\mathrm{toAdele}\circ\xi+v\in F$.
4. By D12 and D1 applied to $D$ and $K$ (measurable since compact), $\mathrm{vol}(K)\cdot\mathrm{ofReal}|\det D|$ equals the integral over the quotient measure of the counts above. This integral is at least $\inf_v$ of the counts (`iInf_le_lintegral`, a probability measure), which is at least $\#S$.

## D36. `New.Core.exists_eq_zero_of_zpow_mul_mem`

(Stated outside the namespace block, with `E` a field with `[CMType E]` implicit.)

**Statement.** For a compact $B\subseteq\mathbb A_E$ there is $c\in\mathbb Z$ such that for every integer $e<c$ and every $a\in E$: if $\mathrm{twoAtInfinity}(E)^{-e}\cdot\mathrm{toAdele}(a)\in B$, then $a=0$.

**Proof.**
1. Let $\mathrm{box}=\overline B(0,1)\times\hat O_E$ and $F=\{x\in E\mid\mathrm{toAdele}\,x\in\mathrm{box}\cdot B\}$. $F$ is finite by `finite_setOf_toAdele_mem` and compactness of $\mathrm{box}\cdot B$.
2. The set $F/F$ is finite, so some natural number $N$ has $(N:E)\notin F/F$. Take $c=-N$.
3. Suppose $e<-N$, $a\ne0$, and $\mathrm{twoAtInfinity}^{-e}\mathrm{toAdele}(a)\in B$.
4. For any natural $k$ with $k\cdot2^e\le1$: $k\cdot\mathrm{twoAtInfinity}^e\in\mathrm{box}$, so $k\cdot a\in F$. This uses that $\mathrm{twoAtInfinity}^{e}\cdot\mathrm{twoAtInfinity}^{-e}=1$ and `Set.mul_mem_mul`.
5. Now $N\cdot2^e\le2^N\cdot2^{-N}=1$, using $N<2^N$ and $e<-N$. Also $2^e\le1$, since $e\le0$. Hence $a\in F$ (case $k=1$) and $N a\in F$ (case $k=N$).
6. Then $N=(Na)/a\in F/F$, contradicting the choice of $N$.
