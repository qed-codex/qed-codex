---
module: "src/Lib/General/Analysis/GaussianIntegral.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6c2b90d088d12666650af7ec7c907f10b08d94ff5bf653141eed7505b04044c2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 5, "verified": 6, "wrong": 7}
---

# Account of the module

## Setting

The module has two parts.

**Part 1: namespace `New`.**
- The namespaces `Matrix`, `Norms.L2Operator`, `ComplexOrder` and `Fintype` are open.
- Variables: `m n` are types in an arbitrary universe (not restricted to `Type`), with `Fintype m`, `Fintype n` and `DecidableEq n`.
- `A : Matrix m n ℂ` is an implicit variable.
- The norm of a complex matrix, written ‖·‖ here, is the $L^2$ operator norm. It is the operator norm for the action on Euclidean space, supplied by the scoped instances of `Norms.L2Operator`.
- `ComplexOrder` gives the partial order on ℂ: $z\le w$ iff the real parts and imaginary parts compare accordingly.
- Positive (semi)definiteness of complex matrices refers to the usual Hermitian notions, `Matrix.PosDef` and `Matrix.PosSemidef`.

**Part 2: section `GaussianIntegral`.**
- The namespaces `MeasureTheory Matrix Complex Finset ComplexOrder MatrixOrder PiLp CStarAlgebra NNReal WithLp` are open.
- Variables: `ι : Type _` (any universe) with `Fintype ι`, an explicit variable `x : ι → ℂ`, and an implicit `A : Matrix ι ι ℂ`.
- The variable `x` becomes an explicit argument only in those lemmas whose statement mentions it (D13, D14, D15).
- The measure on `ι → ℂ` and on ℂ is, unless stated otherwise, Lebesgue measure `volume`.
- The declarations D9 through D18 lie in the namespace `New.Fock`, except D12, which is `New.lintegral_eq_norm_det_sq_mul_lintegral_mulVec` (it is declared with a root-prefixed name so it lands in `New`).
- Only `normalizedVolume` (D9) is marked noncomputable.

---

## D1. `New.l2_opNorm_single`

Assume `DecidableEq m`, and let $i\in m$, $j\in n$, $c\in\mathbb C$ be implicit. The statement is
$$\|\mathrm{single}\ i\ j\ c\| = \|c\|.$$
Here `single i j c` is the matrix with entry $c$ at position $(i,j)$ and $0$ elsewhere, and the left norm is the $L^2$ operator norm.

**Proof.** Since norms are nonnegative, it suffices to show the squares agree (`mul_self_inj`). The $C^*$-identity `l2_opNorm_conjTranspose_mul_self` gives $\|M^{\mathsf H}M\|=\|M\|\cdot\|M\|$. For $M=\mathrm{single}\ i\ j\ c$, the product $M^{\mathsf H}M$ is the diagonal matrix with the single nonzero entry $\|c\|^2$ at $(j,j)$ (rewritten using `diagonal_single`). The norm of a diagonal matrix is the sup norm of its diagonal (`Pi.norm_single` for the single-entry vector). A simplification then finishes.

## D2. `New.l2_opNorm_le_of_apply`

Let $M\in\mathbb R$ be implicit, and let $A$ be the ambient $m\times n$ complex matrix. Hypothesis: for all $i\in m$, $j\in n$, $\|A_{ij}\|\le M$. Conclusion:
$$\|A\|\le |m|\cdot|n|\cdot M,$$
where $|m|$ and $|n|$ are the cardinalities of the types, cast to ℝ.

**Proof.** Work classically. Write $A=\sum_i\sum_j \mathrm{single}\ i\ j\ (A_{ij})$ (`Matrix.matrix_eq_sum_single`). Apply the triangle inequality for finite sums twice (`norm_sum_le`). Replace each term's norm by $\|A_{ij}\|$ using D1, and then bound it by $M$ using the hypothesis. The resulting double sum of constants $M$ equals $|m||n|M$ by simplification.

## D3. `New.norm_apply_le_l2_opNorm`

For $i\in m$, $j\in n$ (explicit):
$$\|A_{ij}\|\le\|A\|.$$

**Proof.** A chain of inequalities.
1. $A_{ij}$ is the $i$-th coordinate of $A\,e_j$, where $e_j=\mathrm{Pi.single}\ j\ 1$ is the standard basis vector, viewed in the $L^2$ (`PiLp 2`) space.
2. A coordinate is bounded by the $L^2$ norm (`PiLp.norm_apply_le`).
3. By `l2_opNorm_mulVec` applied to `EuclideanSpace.single j 1`, which has norm 1, we get $\|A e_j\|_2\le\|A\|\,\|e_j\|=\|A\|$.

## D4. `New.one_le_re_of_mem_roots_charpoly_inv_mul`

Implicit: $\Theta,H : \mathrm{Matrix}\ n\ n\ \mathbb C$ and $l\in\mathbb C$. Hypotheses, in order:
- `hH`: $H$ is positive definite.
- `h_sub`: $\Theta+\Theta^{\mathsf H}-H$ is positive semidefinite.
- `hl`: $l$ lies in the multiset of roots of the characteristic polynomial of $H^{-1}(\Theta+\Theta)$. Note this is $\Theta+\Theta$, i.e. $2\Theta$.

Conclusion: $1\le \mathrm{Re}\, l$.

**Proof.**
1. From the root membership, $l$ is a root of the characteristic polynomial. Using `eval_charpoly` and the characterization of a vanishing determinant via a nonzero kernel vector (`exists_mulVec_eq_zero_iff`), we obtain $v\ne 0$ with $l v = H^{-1}(\Theta+\Theta)v$.
2. Multiply by $H$, using $\det H>0$ so that $H$ is invertible. This gives $l\,Hv=\Theta v+\Theta v$.
3. Since $H$ is positive definite and $v\neq0$, the quantity $v^\star H v$ has positive real part and zero imaginary part (`Complex.pos_iff`).
4. Take the real part of $v^\star(\cdot)$ of the eigen-equation. This yields $\mathrm{Re}(l)\,\mathrm{Re}(v^\star Hv)=2\,\mathrm{Re}(v^\star\Theta v)$.
5. Positive semidefiniteness of $\Theta+\Theta^{\mathsf H}-H$ gives $\mathrm{Re}(v^\star(\Theta+\Theta^{\mathsf H}-H)v)\ge0$. Simplifying with `add_mulVec`, `sub_mulVec`, `mulVec_conjTranspose`, `dotProduct_star` and `dotProduct_mulVec`, this reads $\mathrm{Re}(v^\star Hv)\le 2\,\mathrm{Re}(v^\star\Theta v)$.
6. Combine: $1\cdot \mathrm{Re}(v^\star Hv)\le \mathrm{Re}(l)\,\mathrm{Re}(v^\star Hv)$. Cancelling the positive factor (`le_of_mul_le_mul_right`) gives $1\le\mathrm{Re}\,l$.

## D5. `New.ostrowski_taussky`

Implicit: $\Theta,H:\mathrm{Matrix}\ n\ n\ \mathbb C$. Hypotheses: $H$ is positive semidefinite, and $\Theta+\Theta^{\mathsf H}-H$ is positive semidefinite. Conclusion:
$$\|\det H\|\le 2^{|n|}\,\|\det\Theta\|.$$

**Proof.**
- If $\det H=0$ the left side is 0 and the claim is immediate (simplification).
- Otherwise, set $M=H^{-1}(\Theta+\Theta)$. Since $H$ is positive semidefinite with nonzero determinant, it is positive definite (`PosSemidef.posDef_iff_det_ne_zero`).
- By D4 and $\mathrm{Re}\,l\le\|l\|$ (`Complex.re_le_norm`), every root $l$ of the characteristic polynomial of $M$ satisfies $1\le\|l\|$.
- The determinant is the product of the roots of the characteristic polynomial (`det_eq_prod_roots_charpoly`). A multiset-product induction (`Multiset.prod_induction`) shows that a product of elements each of norm $\ge1$ has norm $\ge1$. So $1\le\|\det M\|$.
- Separately, $\det M=\det(H)^{-1}\,2^{|n|}\det\Theta$, so $\|\det M\|=2^{|n|}\|\det\Theta\|/\|\det H\|$. This uses $\Theta+\Theta=2\cdot\Theta$ and `field` simplification.
- Thus $1\le 2^{|n|}\|\det\Theta\|/\|\det H\|$. Since $\|\det H\|>0$, `one_le_div` rearranges this to the claim.

## D6. `Matrix.IsAccretive`

A definition. Parameters: the implicit type `ι` (any universe, with no `Fintype ι` assumption) and an explicit matrix `A : Matrix ι ι ℂ`. It is a `Prop`:
$$A\text{ is accretive}\iff (A+A^{\mathsf H})\text{ is positive definite}.$$

## D7. `Matrix.PosDef.isAccretive`

Hypothesis: `hA`: $A$ is positive definite ($A$ implicit, `ι` implicit). The `Fintype ι` assumption is deliberately omitted from this lemma. Conclusion: $A$ is accretive.

**Proof.** $A^{\mathsf H}$ is positive definite (`PosDef.conjTranspose`), and a sum of positive definite matrices is positive definite (`PosDef.add`). So $A+A^{\mathsf H}$ is positive definite.

## D8. `Matrix.IsAccretive.det_ne_zero`

Assume `[Fintype ι]`, `[DecidableEq ι]`, and `hA : A.IsAccretive`. Conclusion: $\det A\ne0$.

**Proof.** Suppose $\det A=0$. Apply D5 with $H=A+A^{\mathsf H}$ and $\Theta=A$.
- $H$ is positive semidefinite since it is positive definite (`hA.posSemidef`).
- $\Theta+\Theta^{\mathsf H}-H=0$ is positive semidefinite (`PosSemidef.zero`, after simplification).

This gives $\|\det(A+A^{\mathsf H})\|\le 2^{|\iota|}\|\det A\|$. With $\det A=0$ the right side is 0, but $\det(A+A^{\mathsf H})>0$ by `hA.det_pos`, a contradiction.

## D9. `New.Fock.normalizedVolume`

A noncomputable definition. Parameter: an explicit type `ι : Type*` (any universe) with `[Fintype ι]`. It is a measure on `ι → ℂ`:
$$\text{normalizedVolume}\ \iota=(\pi^{-1})^{|\iota|}\cdot\mathrm{volume}.$$
The scalar $\pi^{-1}$ is the inverse of `NNReal.pi`, a nonnegative real. It acts by scalar multiplication of measures.

## D10. `New.Fock.instIsAddHaarMeasureForallComplexNormalizedVolume`

An instance: for the ambient `ι` with `Fintype ι`, `normalizedVolume ι` is an additive Haar measure on `ι → ℂ`.

**Proof.** Use `IsAddHaarMeasure.nnreal_smul`, which says that a nonzero nonnegative-real multiple of a Haar measure is Haar. Volume on `ι → ℂ` is Haar. The constant $(\pi^{-1})^{|\iota|}$ is nonzero because $\pi\neq0$ (`pi_ne_zero`).

## D11. `New.Fock.map_mulVec_addHaar_eq_smul`

Assume `[DecidableEq ι]`. Let $\mu$ be an implicit measure on `ι → ℂ` with `[μ.IsAddHaarMeasure]`, and let $u:\mathrm{Matrix}\ \iota\ \iota\ \mathbb C$ be implicit. Hypothesis `hu`: $\det u\ne0$. Conclusion:
$$\mu.\mathrm{map}\,(x\mapsto u\cdot x)=\big(\mathrm{ENNReal.ofReal}(\|\det u\|^2)\big)^{-1}\cdot\mu.$$

**Proof.**
- Let $f$ be $x\mapsto ux$ regarded as an ℝ-linear map of `ι → ℂ`, obtained by restricting scalars of `u.toLin'`.
- Its real determinant is $\|\det u\|^2$. This follows from `LinearMap.det_restrictScalars`, then `Algebra.norm_complex_eq` (the norm of a complex number as a real-algebra element is $|z|^2$) and `Complex.sq_norm`.
- Rewrite the goal as a statement about $\mu.\mathrm{map}\,f$. The theorem `map_linearMap_addHaar_eq_smul_addHaar` gives $\mu.\mathrm{map}\,f=\mathrm{ofReal}(|\det f|)^{-1}\cdot\mu$. Substituting the determinant and using $u$'s invertibility finishes.

## D12. `New.lintegral_eq_norm_det_sq_mul_lintegral_mulVec`

Assume `[DecidableEq ι]`. Explicit arguments: $u:\mathrm{Matrix}\ \iota\ \iota\ \mathbb C$, `hu : u.det ≠ 0`, and $g:(\iota\to\mathbb C)\to[0,\infty]$. Conclusion, with respect to Lebesgue measure on `ι → ℂ`:
$$\int^{-}_{y} g(y)=\mathrm{ENNReal.ofReal}(\|\det u\|^2)\cdot\int^{-}_y g(u\cdot y).$$

**Proof.**
- The map $y\mapsto uy$ is continuous (by `fun_prop`) and injective (`mulVec_injective_of_det_ne_zero`), hence a measurable embedding (`Continuous.measurableEmbedding`).
- Rewrite $\int^- g(uy)$ as $\int^- g$ against the pushforward measure (`MeasurableEmbedding.lintegral_map`, used backwards).
- Substitute D11 with $\mu=\mathrm{volume}$. The pushforward is $(\mathrm{ofReal}(\|\det u\|^2))^{-1}\cdot\mathrm{volume}$.
- Cancel the factor using `ENNReal.mul_inv_cancel_left`, valid since $\|\det u\|^2$ is positive and finite (using $\det u\ne0$).

## D13. `New.Fock.star_dotProduct_self_eq_sum`

For the explicit $x:\iota\to\mathbb C$:
$$x^\star\cdot x=\Big(\sum_{i}\|x_i\|^2\Big),$$
where the sum is a real number and is cast to ℂ on the right.

**Proof.** Unfold the dot product and use $\bar z z=\|z\|^2$ (`conj_mul'`).

## D14. `New.Fock.star_dotProduct_self_eq_norm_sq`

For $x:\iota\to\mathbb C$: $x^\star\cdot x=(\|x\|_2)^2$ as complex numbers. Here $\|x\|_2$ is the norm of $x$ transferred to the $L^2$ space (`toLp 2 x`), cast to ℂ.

**Proof.** Rewrite with D13, then use `ofReal_pow` and `norm_sq_eq_of_L2` (the squared $L^2$ norm equals $\sum\|x_i\|^2$).

## D15. `New.Fock.norm_sq_le_re_star_dotProduct_self`

For $x:\iota\to\mathbb C$, with $\|x\|$ the sup norm on `ι → ℂ`:
$$\|x\|^2\le\mathrm{Re}(x^\star\cdot x).$$

**Proof.** Rewrite via D14, `ofReal_pow` and `ofReal_re`, so the goal becomes $\|x\|^2\le\|\mathrm{toLp}\ 2\ x\|^2$. Apply `gcongr` to reduce to $\|x\|_\infty\le\|x\|_2$. This holds by `pi_norm_le_iff_of_nonneg` (the sup norm is at most a nonnegative bound iff each coordinate is), with each coordinate bounded by `PiLp.norm_apply_le`.

## D16. `New.Fock.exists_eq_conjTranspose_mul_diagonal_mul`

Assume `[DecidableEq ι]` and `hA : A.IsAccretive`. Conclusion: there exist an invertible matrix $p\in GL(\iota,\mathbb C)$ and $d:\iota\to\mathbb C$ such that
$$A=p^{\mathsf H}\cdot\mathrm{diagonal}(d)\cdot p\quad\text{and}\quad\forall i,\ 0<\mathrm{Re}(d_i).$$
Here $p$ is regarded as a matrix.

**Proof.**
1. $A+A^{\mathsf H}$ is strictly positive in the $C^*$-algebra order (`hA.isStrictlyPositive`). By `isStrictlyPositive_iff_eq_star_mul_self` it equals $b^\star b$ with $b$ a unit. Lift $b$ to $B\in GL$.
2. Let $H=(B^{-1})^\star\,(\mathrm{Im}\,A)\,B^{-1}$, where $\mathrm{Im}\,A$ is the self-adjoint imaginary part `imaginaryPart A`. $H$ is Hermitian because it is a conjugate of a self-adjoint element.
3. Let $U$ be the eigenvector unitary of $H$. The spectral theorem gives $H=U\,\mathrm{diagonal}(\lambda)\,U^\star$ with $\lambda_i$ the (real) eigenvalues, cast to ℂ.
4. Define $d_i=i\lambda_i+\tfrac12$. Then $\mathrm{diagonal}(d)=i\cdot\mathrm{diagonal}(\lambda)+\tfrac12\cdot 1$, and $\mathrm{Re}\,d_i=\tfrac12>0$.
5. Take $p=(U^{-1}\text{ as a unit})\cdot B$. The chain of equalities is:
   - $A=i\,\mathrm{Im}A+\tfrac12(A+A^{\mathsf H})$ (from the definition of imaginary part; the identity is checked by module arithmetic).
   - $=B^\star(iH+\tfrac12)B$ (using $A+A^{\mathsf H}=B^\star B$ and the definition of $H$).
   - $=B^\star\,U\,\mathrm{diagonal}(d)\,U^\star\,B$.
   - $=p^{\mathsf H}\,\mathrm{diagonal}(d)\,p$.

## D17. `New.Fock.integral_cexp_neg_star_mul`

Let $d\in\mathbb C$ be implicit with `hd : 0 < d.re`, and let $a\in\mathbb C$ be explicit. Then, with Lebesgue measure on ℂ,
$$\int_{\mathbb C}\exp\!\big(-(\bar z\,(d\,(z-a)))\big)\,dz=\pi/d,$$
where $\pi$ is the real number $\pi$, cast to ℂ and divided by $d$. Here $\bar z$ denotes `star z`.

**Proof.**
1. Define $c\in\mathbb C^{2}$ by $c=(da)\cdot(1,-i)$. Define $g(v)=\exp\big(-d\sum_{k<2}v_k^2+\sum_{k<2}c_kv_k\big)$ for $v\in\mathbb R^2$.
2. Exponent identity: for $z=x+iy$,
   $$-\bar z\,d(z-a)=-d(x^2+y^2)+(da\,x-i\,da\,y).$$
   This is verified by writing $\bar z=\mathrm{Re}z-\mathrm{Im}z\cdot i$ and using the linear combination of `re_add_im` and $i^2=-1$.
3. Also $\sum c_k^2=0$.
4. The integral over ℂ equals $\int g(\mathrm{measurableEquivPi}\,z)\,dz$ by the exponent identity. Since the equivalence $\mathbb C\simeq\mathbb R^2$ is measure preserving (`volume_preserving_equiv_pi`), this equals $\int_{\mathbb R^2}g$.
5. Apply the Gaussian Fourier-type formula `GaussianFourier.integral_cexp_neg_mul_sum_add` with $\mathrm{Re}\,d>0$. Its value involves $(\pi/d)^{2/2}\exp(\tfrac{1}{4d}\sum c_k^2)$, and the exponent vanishes by step 3. The result is $\pi/d$.

## D18. `New.Fock.integral_gauss`

Assume `[DecidableEq ι]`, `hA : A.IsAccretive`, and an explicit $a:\iota\to\mathbb C$. Then, integrating with respect to `normalizedVolume ι`,
$$\int_{x}\exp\!\big(-\,x^\star\cdot A(x-a)\big)\,d(\text{normalizedVolume}\ \iota)=(\det A)^{-1}.$$

**Proof.**
1. By D16, write $A=P^{\mathsf H}\,\mathrm{diagonal}(d)\,P$ with $P=p$ invertible and $\mathrm{Re}\,d_i>0$. Substitute.
2. Define $g_i(z)=\exp(-\bar z\,(d_i\,(z-(Pa)_i)))$ for $z\in\mathbb C$.
3. Factorization (`h_form`): for every $x$,
   $$\exp(-x^\star(P^{\mathsf H}\mathrm{diag}(d)P)(x-a))=\prod_i g_i((Px)_i).$$
   Proof: move $P$ across the dot product via `mulVec_mulVec` and `star_mulVec_dotProduct`, use `mulVec_sub`, expand the dot product with `mulVec_diagonal`, and combine the exponentials of a sum (`exp_sum`).
4. Product integral (`h_prod`): $\int_{y}\prod_i g_i(y_i)\,dy=\prod_i\pi/d_i$ (Lebesgue measure). This follows from the product formula `integral_fintype_prod_volume_eq_prod` and D17 applied to each factor.
5. Determinant (`h_det`): $\det(P^{\mathsf H}\mathrm{diag}(d)P)=\|\det P\|^2\prod_i d_i$. This uses $\bar w w=\|w\|^2$ (`mul_conj'`) and the determinant of a product.
6. Computation, in three steps.
   - The integral equals $\int\prod_i g_i(y_i)$ against the pushforward of `normalizedVolume ι` under $x\mapsto Px$. This uses `integral_map` (the map and the integrand are continuous, hence measurable) and the factorization of step 3.
   - Apply D11 with $\mu=\text{normalizedVolume}$ (an additive Haar measure by D10) and $\det P\ne0$. Unfold `normalizedVolume` as $\pi^{-|\iota|}\cdot\mathrm{volume}$, and use `NNReal.smul_def` and the product integral of step 4. This turns the integral into
     $$(\|\det P\|^2\pi^{|\iota|})^{-1}\prod_i\pi/d_i.$$
   - Since $\prod_i\pi/d_i=\pi^{|\iota|}/\prod_i d_i$, this equals $(\|\det P\|^2\prod_i d_i)^{-1}=(\det(P^{\mathsf H}\mathrm{diag}(d)P))^{-1}$, by step 5.
