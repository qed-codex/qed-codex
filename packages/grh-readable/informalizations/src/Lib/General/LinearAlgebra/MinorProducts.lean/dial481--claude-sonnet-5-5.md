---
module: "src/Lib/General/LinearAlgebra/MinorProducts.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "85e44b78a664a3a7ba8ef8de3d56ab6c5a35b8b24fba6c6ba47159273de397b7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 28, "undecided": 11, "verified": 1, "wrong": 16}
---

# Setting

- D1–D18 lie in the namespace `New`. Names beginning `DiscreteSeries.` therefore have full names `New.DiscreteSeries.…`.
- Opened namespaces: `Matrix`, `Finset`, `Complex`, `ComplexConjugate` (so $\overline{z}$ is complex conjugation), `Norms.L2Operator` and `DiscreteSeries`.
- Ambient variables for D1–D18:
  - $n$ is a type in `Type` (not an arbitrary universe), with `Fintype n` and `DecidableEq n`.
  - $w, o : n\to\mathbb Z$.
  - $x, b, b' \in \mathrm{Matrix}\ n\ n\ \mathbb C$.
  - $p : n \to \mathrm{Prop}$ with a decidability instance.
  - $c\in\mathbb Z$.
  - $d : n\to\mathbb C$.
  - Each declaration uses only the variables its statement mentions. D1 does not need `DecidableEq n`.
- $W(w,x)$ denotes `weightMinors w x`, the finite product over $t\in\mathbb Z$ of $\mu_t(x)/\delta_t(x)$.
  - $\mu_t(x)$ is the principal minor of $x$ on the index set $\{i : t\le w_i\}$.
  - $\delta_t(x)$ is $\det x$ if $t\le 0$ and $1$ otherwise.
- $\mathrm{pm}(x,p)$ denotes `principalMinor x p`, the determinant of the square submatrix of $x$ on the indices satisfying $p$.
- Nothing in D1–D18 is declared noncomputable. All are theorems or lemmas.
- Norms of complex numbers are absolute values.
- After `end New`, a section for the Fischer inequality opens `Matrix`, `ComplexOrder` and `Fin`. In it $n$ is a type in an arbitrary universe, with `Fintype n` and `DecidableEq n`. It contains D19–D21, whose declarations are stated in `New`.
- A final section reopens `New` and opens `Matrix`, `Finset`, `Set.powersetCard` and `ComplexOrder`. Its variables are $R, I, L, N, c$, all in `Type`, with $R$ a commutative ring, and $k\in\mathbb N$. Here $c$ is a type, not an integer. This section contains D22–D28.

---

## D1. `New.DiscreteSeries.neg_sum_abs_le_and_le_sum_abs`

For $w:n\to\mathbb Z$ and $i:n$ (both explicit), $n$ finite:
$$-\sum_j |w_j|\le w_i\quad\text{and}\quad w_i\le\sum_j|w_j|.$$

Proof. A single term of a sum of nonnegative terms is at most the sum (`single_le_sum`, with `abs_nonneg`). So $|w_i|\le\sum_j|w_j|$, and `abs_le` splits this into the two inequalities.

## D2. `New.weightMinors_transpose`

For implicit $w$ and $x$: $W(w,x^{\mathsf T})=W(w,x)$.

Proof. Unfold the definition and simplify. Principal minors are transpose-invariant (`New.principalMinor_transpose`), and so are determinants.

## D3. `New.conj_weightMinors`

$\overline{W(w,x)}=W(w,x^{\mathsf H})$, where $x^{\mathsf H}$ is the conjugate transpose.

Proof. Complex conjugation is a multiplicative equivalence, so it commutes with `finprod`. Unfold and simplify using:
- `New.principalMinor_conjTranspose`;
- $\det x^{\mathsf H}=\overline{\det x}$;
- the fact that conjugation commutes with the choice between $\det$ and $1$.

## D4. `New.weightMinors_neg`

Hypotheses: $\det x\ne0$, and $w$ explicit. Conclusion: $W(-w,x)=W(w,x^{-1})$.

Proof. Unfold both sides. Reindex the finite product on the left by the bijection $t\mapsto 1-t$ of $\mathbb Z$ (`finprod_comp_equiv` with `Equiv.subLeft`). Then compare factors termwise.
1. The set $\{i: 1-t\le -w_i\}$ equals $\{i:\neg(t\le w_i)\}$. So the left minor is the principal minor of $x$ on the complement of $\{t\le w\}$.
2. By `New.jacobi_complementary_minor` this equals $\det x\cdot\mathrm{pm}(x^{-1},\{t\le w\})$.
3. Use $\det x^{-1}=(\det x)^{-1}$ (`det_nonsing_inv`, `Ring.inverse_eq_inv'`).
4. The remaining check is the case split of $1-t\le0$ (that is, $1\le t$) against $t\le 0$.

## D5. `New.weightMinors_eq_det_zpow_mul_prod`

Hypotheses, in order: $\det x\ne0$; integers $a,b$; and $\forall i,\ a\le w_i\le b$. Conclusion:
$$W(w,x)=(\det x)^a\prod_{t\in(a,b]\cap\mathbb Z}\mathrm{pm}(x,\{t\le w\}),$$
with an integer power.

Proof.
1. If $t\le a$, the set $\{t\le w\}$ is all of $n$, so the minor is $\det x$ (`New.principalMinor_of_forall`).
2. If $b<t$, the set is empty, so the minor is $1$ (`New.DiscreteSeries.principalMinor_of_forall_not`).
3. So the multiplicative support of $t\mapsto\mu_t/\delta_t$ lies in $[-|a|,\max(|a|,b)]$. The integer intervals $(0,a]$, $(a,0]$ and $(a,b]$ also lie in it.
4. For every $t$, the factor $\mu_t/\delta_t$ equals
$$\frac{\det x \text{ if } t\in(0,a] \text{ else } 1}{\det x \text{ if } t\in(a,0] \text{ else } 1}\cdot\big(\mu_t \text{ if } t\in(a,b] \text{ else } 1\big).$$
5. Replace the `finprod` by a finite product over that interval (`finprod_eq_prod_of_mulSupport_subset`) and apply the factorisation.
6. Split the product. The determinant parts give $(\det x)^{\#(0,a]}/(\det x)^{\#(a,0]}=(\det x)^a$ (using `zpow_sub₀` and $\det x\neq 0$). The remaining part is the product over $(a,b]$.

## D6. `New.analyticAt_weightMinors`

Hypothesis: $\det x\neq0$. Conclusion: the function $y\mapsto W(w,y)$ on matrices is complex-analytic at $x$.

Proof. Put $S=\sum_j|w_j|$.
1. By continuity of $\det$, $\det y\ne0$ for all $y$ near $x$.
2. By D1 and D5 with $a=-S$ and $b=S$, near $x$ the function $W(w,\cdot)$ equals
$$y\mapsto(\det y)^{-S}\prod_{t\in(-S,S]}\mathrm{pm}(y,\{t\le w\}).$$
3. This function is complex-differentiable at each such $y$. Rewrite principal minors as determinants (`New.principalMinor_eq_det`), expand by the Leibniz formula (`det_apply'`), and use that polynomial expressions, and the negative power of a nonvanishing quantity, are differentiable.
4. `New.analyticAt_of_eventually_differentiableAt` gives analyticity of the explicit function at $x$. Transfer it to $W(w,\cdot)$ along the eventual equality.

## D7. `New.weightMinors_const` (simp lemma)

Hypotheses: $\det x\ne 0$, and $c\in\mathbb Z$ explicit. Conclusion: for the constant weight $c$, $W(c,x)=(\det x)^c$.

Proof. Apply D5 with $a=b=c$. The interval $(c,c]$ is empty, so its product is $1$.

## D8. `New.weightMinors_add_ite`

Hypotheses, in order: $\det x\ne0$; $0\le c$; and $\forall i,j,\ p_i\to\neg p_j\to w_j\le w_i$. Conclusion: with $w'_i=w_i+c$ if $p_i$ and $w'_i=w_i$ otherwise,
$$W(w',x)=W(w,x)\cdot\mathrm{pm}(x,p)^c.$$

Proof.
- *No index satisfies $p$.* Then $w'=w$, and $\mathrm{pm}(x,p)=1$ by `New.DiscreteSeries.principalMinor_of_forall_not`. Simplify.
- *Some index satisfies $p$.* Choose $m$ with $p_m$ minimising $w$ over $\{p\}$ (`exists_min_image`). Choose $B$ with $|w_i|\le B$ for all $i$.
- *Middle levels.* For $t\in(w_m,w_m+c]$, the set $\{t\le w'\}$ equals $\{p\}$, using the hypothesis on $w$. So $\prod_{t\in(w_m,w_m+c]}\mathrm{pm}(x,\{t\le w'\})=\mathrm{pm}(x,p)^c$.
- *Remaining levels.* The product over $(-B,B+c]\setminus(w_m,w_m+c]$ of $\mathrm{pm}(x,\{t\le w'\})$ equals $\prod_{t\in(-B,B]}\mathrm{pm}(x,\{t\le w\})$.
  - The bijection sends $t$ to $t$ if $t\le w_m$ and to $t-c$ otherwise. Its inverse is $t\mapsto t$ or $t\mapsto t+c$ correspondingly.
  - The minors agree levelwise.
- *Combine.* Apply D5 to $w'$ with bounds $-B$ and $B+c$, and to $w$ with bounds $-B$ and $B$. Split the product over $(-B,B+c]$ along the subset $(w_m,w_m+c]$ (`prod_sdiff`). Substitute the two product identities and use associativity.

## D9. `New.DiscreteSeries.weightMinors_ite_eq_zpow`

Hypotheses: $\det x\ne0$, $0\le c$. Conclusion: for the weight $i\mapsto c$ if $p_i$ and $0$ otherwise, $W(\cdot,x)=\mathrm{pm}(x,p)^c$.

Proof. Apply D8 with $w=0$; its hypothesis is trivial. By D7, $W(0,x)=(\det x)^0=1$. Simplify.

## D10. `New.weightMinors_diagonal_mul` (simp lemma)

Hypotheses: $\det x\ne0$ and $d_i\ne0$ for all $i$. Conclusion:
$$W\big(w,\operatorname{diag}(d)\,x\big)=\Big(\prod_i d_i^{w_i}\Big)\,W(w,x).$$

Proof. Put $S=\sum_j|w_j|$, so $-S\le w_i\le S$ by D1.
1. For each $i$, $d_i^{w_i}=d_i^{-S}\prod_{t\in(-S,S]}\big(d_i\text{ if }t\le w_i,\text{ else }1\big)$. The set of such $t$ is $(-S,w_i]$ with $w_i+S$ elements, and `zpow_add₀` uses $d_i\ne0$.
2. For each $t$,
$$\mathrm{pm}(\operatorname{diag}(d)x,\{t\le w\})=\Big(\prod_i(d_i\text{ if }t\le w_i,\text{ else }1)\Big)\mathrm{pm}(x,\{t\le w\}).$$
   - This uses `New.principalMinor_mul`. Its hypothesis holds because a diagonal matrix has no off-diagonal entries.
   - The minor of the diagonal factor is computed via `New.principalMinor_eq_det`.
3. $\det(\operatorname{diag}(d)x)=\prod_i d_i\det x\ne0$.
4. Express both sides by D5 on $[-S,S]$, using `det_mul` and `det_diagonal`. Insert steps 1 and 2, interchange the two finite products, and rearrange.

## D11. `New.weightMinors_one` (simp lemma)

$W(w,1)=1$. Proof: unfold and simplify using `New.principalMinor_one` and $\det 1=1$.

## D12. `New.weightMinors_diagonal` (simp lemma)

Hypothesis: $d_i\neq0$ for all $i$. Conclusion: $W(w,\operatorname{diag}(d))=\prod_i d_i^{w_i}$.

Proof. Apply D10 with $x=1$ and simplify with D11.

## D13. `New.DiscreteSeries.det_eq_prod_diag_of_blockTriangular`

Hypotheses: $o$ injective and $b$ block triangular for $o$ (that is, `b.BlockTriangular o`). Conclusion: $\det b=\prod_i b_{ii}$.

Proof. Pull back a linear order on $n$ along the injective $o$. Then $b$ is upper triangular for that order, and `det_of_isUpperTriangular` applies.

## D14. `New.IsBorelMatrix.mul`

If `IsBorelMatrix o b` and `IsBorelMatrix o b'`, then `IsBorelMatrix o (b * b')`. Recall that `IsBorelMatrix o b` means that $b$ is block triangular for $o$ (so $b_{ij}=0$ whenever $o_j<o_i$) and $\det b\ne0$.

Proof. Block triangularity of the product comes from `BlockTriangular.mul`. For the determinant, $\det(bb')=\det b\det b'\ne0$.

## D15. `New.IsBorelMatrix.inv`

If `IsBorelMatrix o b`, then `IsBorelMatrix o b⁻¹`.

Proof. Since $\det b$ is a unit, $b$ is invertible. Block triangularity of $b^{-1}$ is `blockTriangular_inv_of_blockTriangular`. Also $\det b^{-1}=(\det b)^{-1}\ne0$.

## D16. `New.IsBorelMatrix.diag_ne_zero`

Hypotheses: $o$ injective, `IsBorelMatrix o b`, and $i:n$. Conclusion: $b_{ii}\ne0$.

Proof. By D13, $\det b=\prod_i b_{ii}$, and this is nonzero. A product is nonzero only if each factor is (`prod_ne_zero_iff`).

## D17. `New.IsBorelMatrix.mul_apply_diag`

Hypotheses: $o$ injective, `IsBorelMatrix o b`, `IsBorelMatrix o b'`, and $i$. Conclusion: $(bb')_{ii}=b_{ii}b'_{ii}$.

Proof. In $\sum_k b_{ik}b'_{ki}$ only $k=i$ can contribute (`Fintype.sum_eq_single`). For $k\ne i$, injectivity gives $o_k\ne o_i$.
- If $o_k<o_i$ then $b_{ik}=0$.
- If $o_i<o_k$ then $b'_{ki}=0$.

## D18. `New.IsBorelMatrix.inv_apply_diag`

Hypotheses: $o$ injective, `IsBorelMatrix o b`, and $i$. Conclusion: $(b^{-1})_{ii}=(b_{ii})^{-1}$.

Proof. It suffices to show $(b^{-1})_{ii}\,b_{ii}=1$ (`eq_inv_of_mul_eq_one_left`). By D17, applied to $b^{-1}$ (a Borel matrix by D15) and $b$, this equals $(b^{-1}b)_{ii}$. By `nonsing_inv_mul` this is $1_{ii}=1$.

---

## D19. `New.fischer_det_inequality`

Here $n$ is in an arbitrary universe, and $m$ is a further implicit type in an arbitrary universe, with `Fintype m` and `DecidableEq m`. Hypotheses: $z$ a complex matrix indexed by $m\oplus n$ (implicit) with `z.PosSemidef`. Conclusion:
$$\|\det z\|\le\|\det z_{11}\|\cdot\|\det z_{22}\|,$$
where $z_{11}$ and $z_{22}$ are the diagonal blocks (`toBlocks₁₁`, `toBlocks₂₂`).

Proof.
1. Let $\Theta$ be the block matrix with diagonal blocks $z_{11}$ and $z_{22}$, upper-right block $2z_{12}$, and lower-left block $0$.
2. Check blockwise, using that $z$ is Hermitian, that $\Theta+\Theta^{\mathsf H}=z+z$.
3. Apply `New.ostrowski_taussky` with $H=z+z$, which is positive semidefinite. Then $\Theta+\Theta^{\mathsf H}-H=0$ is positive semidefinite. This gives $\|\det(z+z)\|\le2^{\operatorname{card}(m\oplus n)}\|\det\Theta\|$.
4. $\det(z+z)=2^{\operatorname{card}}\det z$, and, $\Theta$ being block triangular, $\det\Theta=\det z_{11}\det z_{22}$. Cancel $2^{\operatorname{card}}$.

## D20. `New.fischer_inequality`

Hypotheses, in order:
- $z$ a positive semidefinite matrix on $n$, with `hz`;
- explicit predicates $p, q : n\to\mathrm{Prop}$;
- implicit $r : n\to\mathrm{Prop}$, with decidability instances for $p,q,r$;
- $\forall i,\ p_i\to\neg q_i$;
- $\forall i,\ r_i\leftrightarrow(p_i\lor q_i)$.

Conclusion: $\|\mathrm{pm}(z,r)\|\le\|\mathrm{pm}(z,p)\|\,\|\mathrm{pm}(z,q)\|$.

Proof.
1. Build an equivalence $\sigma:\{i:r_i\}\simeq\{i:p_i\}\oplus\{i:q_i\}$. It is the subtype equivalence from the union hypothesis, followed by `subtypeOrEquiv` (which uses disjointness).
2. The submatrix of $z$ on $r$ is positive semidefinite (`PosSemidef.submatrix`). So is its reindexing along $\sigma$, whose determinant is unchanged (`det_reindex_self`).
3. Unfold `principalMinor` and apply D19 to the reindexed matrix. Its diagonal blocks are the submatrices of $z$ on $p$ and on $q$.

## D21. `New.hadamard_det_inequality`

Hypotheses: $k\in\mathbb N$ (implicit), $z$ a matrix on $\mathrm{Fin}\,k$ (implicit) with `hz : z.PosSemidef`. Conclusion: $\|\det z\|\le\prod_{i:\mathrm{Fin}\,k}\|z_{ii}\|$.

Proof. Induction on $k$.
- *Case $k=0$.* Both sides are $1$.
- *Step $k+1$.*
  1. Reindex $z$ along `finSumFinEquiv` to $z'$ on $\mathrm{Fin}\,k\oplus\mathrm{Fin}\,1$. This preserves the determinant (`det_submatrix_equiv_self`) and positive semidefiniteness.
  2. Apply D19 to $z'$.
  3. The $(2,2)$ block has determinant $z_{\mathrm{last},\mathrm{last}}$ (`det_unique`).
  4. The $(1,1)$ block is the submatrix of $z$ along `castSucc`. It is positive semidefinite, so the inductive hypothesis bounds its determinant norm by $\prod_{i:\mathrm{Fin}\,k}\|z_{i^+i^+}\|$.
  5. Multiply the bounds (`gcongr`) and recognise the product over $\mathrm{Fin}(k+1)$ via `prod_univ_castSucc`.

---

## D22. `New.enumSubset` (abbreviation)

Setting: $I$ is a linearly ordered type in `Type`, $k\in\mathbb N$, and $S$ (explicit) lies in `Set.powersetCard I k`, the subtype of $k$-element subsets of $I$. The value is a function $\mathrm{Fin}\,k\to I$. It is obtained by applying the inverse of the equivalence `ofFinEmbEquiv` (order embeddings $\mathrm{Fin}\,k\hookrightarrow_o I$ versus $k$-subsets) to $S$ and coercing to a function. It is the increasing enumeration of $S$, written $s^S_1<\dots<s^S_k$. It is an abbreviation, not noncomputable.

## D23. `New.alternatingMap_eq_sum_minors`

Setting: $I$ finite and linearly ordered, $R$ a commutative ring. Hypotheses: an alternating $k$-multilinear map $f:(I\to R)^k\to R$ and a matrix $X$ of size $I\times\mathrm{Fin}\,k$. Both are explicit. Write $X_S$ for the $k\times k$ matrix whose $a$-th row is row $s^S_a$ of $X$ (the submatrix of $X$ on the rows in $S$), and $e_i$ for the standard basis vector of $I\to R$. Conclusion:
$$f(X_{\cdot1},\dots,X_{\cdot k})=\sum_{S}\det(X_S)\,f\big(e_{s^S_1},\dots,e_{s^S_k}\big),$$
with $S$ over all $k$-subsets of $I$ and $X_{\cdot a}$ the $a$-th column.

Proof. Pass to the exterior power $\bigwedge^k(I\to R)$.
1. Let $\varphi$ be the linear map $\bigwedge^k(I\to R)\to R$ corresponding to $f$ (`exteriorPower.alternatingMapLinearEquiv`). Let $v$ be the wedge of the columns of $X$.
2. Let $B$ be the basis of the exterior power induced from the standard basis, indexed by $k$-subsets (`Module.Basis.exteriorPower` of `Pi.basisFun`).
3. The $S$-coordinate of $v$ is $\det X_S$. This uses `exteriorPower.basis_repr_apply`, `exteriorPower.ιMultiDual_apply_ιMulti` and `det_transpose`.
4. $\varphi(B_S)=f(e_{s^S_1},\dots,e_{s^S_k})$.
5. Then $f(\text{columns})=\varphi(v)=\varphi\big(\sum_S(\text{coord}_S v)\,B_S\big)$. Linearity with steps 3 and 4 gives the claim.

## D24. `New.det_mul_eq_sum_minors` (Cauchy–Binet)

Setting: $I$ finite and linearly ordered. Hypotheses: $A$ of size $\mathrm{Fin}\,k\times I$ and $X$ of size $I\times\mathrm{Fin}\,k$ over $R$. Conclusion:
$$\det(AX)=\sum_S\det(X_S)\,\det(A^S),$$
where $X_S$ is the rows of $X$ in $S$ and $A^S$ is the $k\times k$ matrix of the columns of $A$ in $S$, both in increasing order of $S$.

Proof.
1. Let $f$ be the alternating map "determinant of the rows" composed with $v\mapsto Av$ in each argument.
2. $\det(AX)=\det((AX)^{\mathsf T})$ equals $f$ applied to the columns of $X$.
3. $f(e_{s^S_1},\dots,e_{s^S_k})=\det(A^S)$, by transposing.
4. Apply D23 and substitute.

## D25. `New.exists_alternatingMap_det_fromCols`

Setting: $L$ finite with decidable equality; $c$ an arbitrary type in `Type` (no finiteness). Hypotheses: an equivalence $e:L\simeq\mathrm{Fin}\,k\oplus c$ and $Z$ of size $L\times c$. Conclusion: there exists an alternating $k$-multilinear map $f:(L\to R)^k\to R$ such that for every $Y$ of size $L\times\mathrm{Fin}\,k$,
$$\det\big([\,Y\mid Z\,]\text{ with its rows reordered by }e\big)=f(Y_{\cdot1},\dots,Y_{\cdot k}).$$
Here $[Y\mid Z]$ is the matrix with columns $Y$ then $Z$ (`fromCols`), and the reordering is `submatrix id e`.

Proof.
1. Let $g$ be the determinant-of-rows alternating map, with its arguments reindexed along $e$, so it is alternating in $\mathrm{Fin}\,k\oplus c$ arguments.
2. Define $f$ by fixing the $c$-indexed arguments to the columns of $Z$. This uses currying of $g$ along the sum and evaluating at $Z$'s columns. It is alternating in the $\mathrm{Fin}\,k$ arguments because it is a restriction of $g$ to those arguments.
3. The transpose of the reordered matrix has rows equal to $Y_{\cdot a}$ or $Z_{\cdot b}$ according to $e$. This is checked entrywise by cases on $e$.
4. Hence its determinant is $g(Y_{\cdot\bullet},Z_{\cdot\bullet})=f(Y_{\cdot\bullet})$.

## D26. `New.det_fromCols_eq_sum_minors`

Setting: $L$ finite with decidable equality; $N$ finite and linearly ordered. Hypotheses: $e:L\simeq\mathrm{Fin}\,k\oplus c$, a map $r:N\to L$, $X$ of size $N\times\mathrm{Fin}\,k$ and $Z$ of size $L\times c$. Let $M$ be the $L\times N$ matrix with $M_{\ell,j}=1$ if $\ell=r_j$ and $0$ otherwise (the identity with columns selected by $r$). For a $k$-subset $S$ of $N$, let $M^S$ be its columns indexed by $S$ in increasing order, that is, columns $r\circ s^S$ of the identity. Conclusion:
$$\det\big([\,MX\mid Z\,]\text{ rows reordered by }e\big)=\sum_S\det(X_S)\cdot\det\big([\,M^S\mid Z\,]\text{ rows reordered by }e\big).$$

Proof.
1. Take $f$ from D25 for $e$ and $Z$.
2. Let $F=f\circ M$ (compose $f$ with $v\mapsto Mv$ in each argument), an alternating map on $N\to R$.
3. $M e_j$ is the column of the identity indexed by $r_j$ (`mulVec_single_one`). So $F(e_{s^S_1},\dots,e_{s^S_k})=f$ of the columns of $M^S$.
4. Rewrite both sides with the defining property of $f$, so the left side is $F$ applied to the columns of $X$. Then apply D23 to $F$ and $X$.

## D27. `New.norm_det_fromCols_one_submatrix`

Setting: $R=\mathbb C$; $L$ and $c$ finite with decidable equality. Hypotheses: $e:L\simeq\mathrm{Fin}\,k\oplus c$; implicit $\iota:\mathrm{Fin}\,k\to L$ and $t:c\to L$ with the combined map $\mathrm{Fin}\,k\oplus c\to L$ bijective; and $Z$ of size $L\times c$. Let $1_\iota$ be the identity matrix with columns selected by $\iota$. Conclusion:
$$\big\|\det\big([\,1_\iota\mid Z\,]\text{ rows reordered by }e\big)\big\|=\big\|\det(Z_t)\big\|,$$
where $Z_t$ is the square submatrix of $Z$ on rows $t$.

Proof.
1. Let $\varepsilon:\mathrm{Fin}\,k\oplus c\simeq L$ be the equivalence given by the combined map.
2. The reordered matrix equals the block matrix $\begin{pmatrix}1&Z_\iota\\0&Z_t\end{pmatrix}$ (with $Z_\iota$ the rows $\iota$ of $Z$), reindexed by $e$ on both sides and then by the permutation $\varepsilon^{-1}$ followed by $e^{-1}$ on the rows. This is checked entrywise by cases on the sum constructors, using injectivity of the combined map.
3. Take determinants. The row permutation contributes a sign (`det_permute`), and reindexing by $e$ does nothing (`det_submatrix_equiv_self`). The block-triangular formula (`det_fromBlocks_zero₂₁`) gives $\det 1\cdot\det Z_t$. The sign has absolute value $1$ (`abs_unit_intCast`).

## D28. `New.sum_norm_det_fromCols_sq_le`

Setting: $R=\mathbb C$ in effect; $L$ finite with decidable equality; $c$ finite; $N$ finite and linearly ordered. Hypotheses: $e:L\simeq\mathrm{Fin}\,k\oplus c$, an embedding $r:N\hookrightarrow L$, and $Z$ of size $L\times c$. Conclusion:
$$\sum_{S}\Big\|\det\big([\,1_{r\circ s^S}\mid Z\,]\text{ rows reordered by }e\big)\Big\|^2\le\prod_{b:c}\sum_{x:L}|Z_{xb}|^2,$$
with $S$ over $k$-subsets of $N$ and $1_{r\circ s^S}$ the identity with columns selected by $r\circ s^S$.

Proof. Work classically.
1. Fix a linear order on $L$ pulled back from `Fintype.equivFin`. Let $\varepsilon:c\simeq\mathrm{Fin}(\operatorname{card}c)$, and let $Z'$ be $Z$ with columns reindexed by $\varepsilon^{-1}$. Then $\operatorname{card}c+k=\operatorname{card}L$, from $e$.
2. For a $k$-subset $S$ of $N$, let $T(S)$ be the complementary $(\operatorname{card}c)$-subset (`Set.powersetCard.compl`) of the image of $S$ under $r$ (`Set.powersetCard.map`). $T$ is injective.
3. For each $S$, the combined map from $\mathrm{Fin}\,k\oplus c$ to $L$ is bijective. It sends $\mathrm{inl}\ a$ to $r(s^S_a)$ and $\mathrm{inr}\ b$ to $s^{T(S)}_{\varepsilon(b)}$.
   - The domain and codomain have equal cardinality, so surjectivity suffices.
   - A point of $L$ either lies in $r(S)$, hence is hit by the left summand, or lies in $T(S)$, hence is hit by the right summand.
4. By D27 with $\iota=r\circ s^S$ and $t=s^{T(S)}\circ\varepsilon$, the $S$-term equals $\|\det Z'_{T(S)}\|^2$, where $Z'_U$ is the rows of $Z'$ in $U$. The reindexing by $\varepsilon$ uses `det_submatrix_equiv_self`.
5. By injectivity of $T$ and nonnegativity of the terms (`sum_image`, `sum_le_univ_sum_of_nonneg`), the sum is at most $\sum_U\|\det Z'_U\|^2$ over all $(\operatorname{card}c)$-subsets $U$ of $L$.
6. Cauchy–Binet (D24), with $A=Z'^{\mathsf H}$ and $X=Z'$, expresses $\det(Z'^{\mathsf H}Z')$ as $\sum_U\det(Z'_U)^{\ }\overline{\det Z'_U}$, using $\det(A^U)=\overline{\det Z'_U}$. Since $z\bar z=|z|^2$ and a sum of nonnegative reals has absolute value equal to the sum (`abs_sum_of_nonneg`), this equals $\|\det(Z'^{\mathsf H}Z')\|$.
7. $Z'^{\mathsf H}Z'$ is positive semidefinite (`posSemidef_conjTranspose_mul_self`). D21 bounds $\|\det\|$ by $\prod_b\|(Z'^{\mathsf H}Z')_{bb}\|$.
8. Each diagonal entry is $\sum_x|Z'_{xb}|^2$, a nonnegative real. Reindex the product along $\varepsilon$ (`Fintype.prod_equiv`) to get $\prod_{b:c}\sum_{x:L}|Z_{xb}|^2$.
