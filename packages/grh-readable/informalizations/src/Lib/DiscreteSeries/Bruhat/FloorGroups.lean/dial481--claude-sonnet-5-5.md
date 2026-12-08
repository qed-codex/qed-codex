---
module: "src/Lib/DiscreteSeries/Bruhat/FloorGroups.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "afcce157e4f3fa3fc32cb18bdc1b520f22ddb4c621f36675c46e86d9c153df0e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 91, "undecided": 39, "verified": 3, "wrong": 49}
---

# Account of the module `New.Floors.FloorGroups` and the following namespace `New`

## Setting

- The whole module is inside a `noncomputable section`.
- The first part lives in the namespace `New.Floors.FloorGroups`, with `Matrix`, `BesselIndex`, `Sum`, `Subgroup`, `Ring` and `Fintype` opened.
- Ambient variables of the first part:
  - $A$ is a commutative ring with a star-ring structure. It lies in `Type`, not in an arbitrary universe.
  - $\mathfrak s$ is a `Shape`. Its fields are $\varrho:\mathbb N$, a finite type $\kappa$ with decidable equality lying in `Type`, and a point $k_0\in\kappa$.
  - $T$ is a form over $A$ for $\mathfrak s$, i.e. a matrix in $A$ indexed by `MiddleIndex` $=\kappa\oplus\mathrm{Unit}$.
  - $l:\mathbb N$ is an explicit variable.
  - $a:\mathrm{Fin}\,\varrho$ is an implicit variable.
- Terminology:
  - `BesselIndex` $=\mathrm{Fin}\,\varrho\oplus(\kappa\oplus\mathrm{Unit})\oplus\mathrm{Fin}\,\varrho$.
  - $n=\varrho+1$.
  - `eStar a` $=\mathrm{inr}(\mathrm{inr}\,a)$.
  - $T.G$ is the unitary group `New.U` of `T.splitGram`, a subgroup of $GL(\text{BesselIndex},A)$. Its elements are written $g$, and "$g\,i\,j$" means the $(i,j)$ entry of the underlying matrix.
  - `level` is `New.BesselIndex.level`: $a$ on the first block, $\varrho$ on the middle block, $2\varrho-a$ on the last block.
  - A natural number $b$ attached to `Fin n` or `Fin ϱ` is coerced to $\mathbb N$.
- After the definitions `floorGroup`, `unipotentBelow` and `partialUnitriangularGroup` are exported from `New.Shape.Form`.
- Further variables from D18 on: implicit $l$; $g,s,\sigma,\tau:T.G$; $b:\mathrm{Fin}\,n$; $e,v:\text{BesselIndex}\to A$; $P:\mathbb N\to\mathrm{Prop}$; $p:\mathbb N\to A^\times$; $j:\mathbb N$. Several lemmas locally take $p:\mathbb N\to A$ instead.
- Some lemmas omit the `StarRing` assumption where it is not needed. These are D9, D45–D49 and D77.
- The second part lives in namespace `New`. It has $R$ a commutative star ring in `Type`, $\mathfrak s$, $T$ as above, $Q$ a subring of $R$, $g\in R^\times$, and $h,u,s:T.G$.

---

## D1. `New.Floors.FloorGroups.floorOf`

Definition, with $\mathfrak s$ implicit. It is a function $\text{BesselIndex}\to\mathbb N$ defined by cases:

- an index $\mathrm{inl}\,a$ or $\mathrm{eStar}\,a$ goes to $a$;
- an index $\mathrm{inr}(\mathrm{inl}(\mathrm{inl}\,\_))$, i.e. an $X_0$-basis index in $\kappa$, goes to $n=\varrho+1$;
- every other index (that of $z$) goes to $\varrho$.

The defining equations are simp lemmas.

## D2. `New.Floors.FloorGroups.oppositeIndex`

Definition, with $\mathfrak s$ implicit, a map $\text{BesselIndex}\to\text{BesselIndex}$. It sends $\mathrm{inl}\,a\mapsto\mathrm{eStar}\,a$ and $\mathrm{eStar}\,a\mapsto\mathrm{inl}\,a$, and fixes every other index. The defining equations are simp lemmas.

## D3. `New.Floors.FloorGroups.orbitPoint`

Definition. The parameters are $A,\mathfrak s,T$ implicit, then explicit $b:\mathrm{Fin}(\varrho+1)$ and $g:T.G$. It is a vector $\text{BesselIndex}\to A$:
$$\mathrm{orbitPoint}\;b\;g = g^{-1}\cdot e_{\mathrm{besselFrame}(b)},$$
that is, the matrix of $g^{-1}$ applied to the standard basis vector at the frame index of $b$.

## D4. `floorOf_level_cases`

For every $i$ in BesselIndex, either
- $\big(\mathrm{floorOf}\,i=\mathrm{level}\,i\ \lor\ \mathrm{level}\,i+\mathrm{floorOf}\,i=2\varrho\big)\wedge\mathrm{floorOf}\,i<\varrho$, or
- $\mathrm{level}\,i=\varrho\wedge\varrho\le\mathrm{floorOf}\,i\wedge\mathrm{floorOf}\,i\le n$.

Proof: split $i$ into the three blocks (and the two parts of the middle block), unfold `level`, and finish by linear arithmetic. The lemma is registered for `grind`.

## D5. `oppositeIndex_oppositeIndex`

$\mathrm{opp}(\mathrm{opp}\,i)=i$. Proof: case split on $i$, then reflexivity.

## D6. `floorOf_oppositeIndex`

$\mathrm{floorOf}(\mathrm{opp}\,i)=\mathrm{floorOf}\,i$. Proof: case split, then simp.

## D7. `level_oppositeIndex_add_level`

$\mathrm{level}(\mathrm{opp}\,i)+\mathrm{level}\,i=2\varrho$. Proof: case split.
- First block: $2\varrho-a+a=2\varrho$, by arithmetic.
- Middle: $\varrho+\varrho=2\varrho$.
- Last block: $a+(2\varrho-a)=2\varrho$.

## D8. `oppositeIndex_involutive_and_floorOf_level`

The conjunction of D5, D6 and D7 for a given $i$. Proof: the triple of those three lemmas.

## D9. `splitGram_eq_ite_oppositeIndex`

This is a simp lemma and does not need `StarRing`. For $i,j$ with $\mathrm{floorOf}\,i<\varrho$ or $\mathrm{floorOf}\,j<\varrho$:
$$T.\mathrm{splitGram}\;i\;j=\begin{cases}1&\mathrm{opp}\,i=j\\0&\text{else.}\end{cases}$$
Proof: revert $i,j$, unfold `splitGram` and the identity-matrix entries, and simp.

## D10. `weylOn`

Definition (classical decidability), with parameters $P:\mathbb N\to\mathrm{Prop}$ and $p:\mathbb N\to A$, valued in $T.G$.

For $q:\mathbb N\to A$ let $M(q)$ be the $\text{BesselIndex}^2$ matrix with entry $(i,j)$ defined as follows. Say $j$ is *swapped* if $P(\mathrm{floorOf}\,j)\wedge\mathrm{floorOf}\,j<\varrho\wedge\mathrm{IsUnit}(q(\mathrm{floorOf}\,j))$.
- If $j$ is swapped, the entry is $0$ unless $i=\mathrm{opp}\,j$. For $i=\mathrm{opp}\,j$ it is $q(\mathrm{floorOf}\,j)$ if $\mathrm{level}\,j<\varrho$, and $\mathrm{Ring.inverse}\big(\mathrm{star}\,q(\mathrm{floorOf}\,j)\big)$ otherwise.
- If $j$ is not swapped, the entry is $\delta_{ij}$.

The element of $T.G$ has matrix $M(p)$, inverse $M(\mathrm{star}\circ p)$ (pointwise star), and the proof that it preserves $\mathrm{splitGram}$.
- The two inverse identities are proved by entrywise computation, using D8 and `Ring.inverse_mul_cancel`.
- The isometry property is proved by entrywise computation, using D9, D8, `Ring.inverse_star` and `inverse_mul_cancel`.

## D11. `weylElem`

Definition. With $l$ explicit and $p:\mathbb N\to A^\times$:
$$\mathrm{weylElem}\,l\,p=\mathrm{weylOn}\,(\cdot<l)\,(k\mapsto (p\,k:A)).$$

## D12. `floorWeyl`

Definition. With $l$ explicit and $c\in A$:
$$\mathrm{floorWeyl}\,l\,c=\mathrm{weylOn}\,(\cdot=l)\,(\_\mapsto c).$$

## D13. `inverse_star_unit`

A simp lemma, applied before subterms. For $u\in A^\times$:
$$\mathrm{Ring.inverse}(\mathrm{star}\,u)=\mathrm{star}(u^{-1}).$$
Proof: `aesop`.

## D14. `New.Shape.Form.floorGroup`

Definition. With $l$ explicit, it is a subgroup of $T.G$: the preimage in $T.G$ of the group `agreeWithOneOn` for the relation $r(i,j)\iff\mathrm{floorOf}\,j<l$. The splitting condition holds because $r\,i\,j$ implies $r\,k\,j$ for any $k$. Concretely: matrices of $T.G$ agreeing with the identity at all entries $(i,j)$ with $\mathrm{floorOf}\,j<l$.

## D15. `New.Shape.Form.unipotentBelow`

Definition. With $l$ explicit, a subgroup of $T.G$: elements of $T.G$ lying in `unitriangular` for the level function $\mathrm{lev}(i)=\mathrm{level}\,i$ if $\mathrm{floorOf}\,i<l$, and $\varrho$ otherwise, over $A$.

## D16. `floorUnipotent`

Definition. With $l$ explicit, the subgroup $T.\mathrm{floorGroup}\,l\ \sqcap\ T.\mathrm{unipotentBelow}\,(l+1)$ of $T.G$.

## D17. `New.Shape.Form.partialUnitriangularGroup`

Definition. With $l$ explicit, a subgroup of $T.G$: elements agreeing with the identity at each $(i,j)$ satisfying
$$\mathrm{level}\,j\le\mathrm{level}\,i\ \wedge\ \big(\mathrm{floorOf}\,j<l\wedge\mathrm{level}\,j<l\ \ \lor\ \ n<l\big).$$
The splitting condition holds by an explicit argument.
- Suppose $r\,i\,j$.
- If $\mathrm{level}\,j\le\mathrm{level}\,k$, then $r\,k\,j$ holds.
- Otherwise $r\,i\,k$ holds, using $\mathrm{floorOf}\,k\le\mathrm{level}\,k+1$.

## D18. `mem_floorGroup`

$g\in\mathrm{floorGroup}\,l\iff\forall i\,j,\ \mathrm{floorOf}\,j<l\to g\,i\,j=\mathbf 1_{ij}$. Proof: by definition (`Iff.rfl`).

## D19. `floorGroup_apply_row`

Hypotheses: $g\in\mathrm{floorGroup}\,l$; $i,j$; $\mathrm{floorOf}\,i<l$; $\mathrm{floorOf}\,i<\varrho$. Conclusion: $g\,i\,j=\mathbf 1_{ij}$.

Proof: use the isometry property $(g^{H}\,\mathrm{splitGram}\,g)_{\mathrm{opp}\,i,\,j}=\mathrm{splitGram}_{\mathrm{opp}\,i,\,j}$. Since $\mathrm{floorOf}(\mathrm{opp}\,i)=\mathrm{floorOf}\,i$, D18 gives the columns of $g$ at $\mathrm{opp}\,i$ as identity columns. D5, D6, D9 then reduce the identity to the claim.

## D20. `apply_eq_one_apply_of_mem_floorGroup`

Hypotheses: $g\in\mathrm{floorGroup}\,l$; $i,j$; and either ($\mathrm{floorOf}\,i<l\wedge\mathrm{floorOf}\,i<\varrho$) or $\mathrm{floorOf}\,j<l$. Conclusion: $g\,i\,j=\mathbf 1_{ij}$. Proof: case split, using D19 for the first alternative and D18 for the second.

## D21. `mem_unipotentBelow`

$g\in\mathrm{unipotentBelow}\,l\iff\forall i\,j$, if $\mathrm{lev}_l(j)\le\mathrm{lev}_l(i)$ then $g\,i\,j=\mathbf 1_{ij}$, where $\mathrm{lev}_l(i)=$ (if $\mathrm{floorOf}\,i<l$ then $\mathrm{level}\,i$ else $\varrho$). Proof: `Iff.rfl`.

## D22. `mem_partialUnitriangularGroup`

$g\in\mathrm{pUG}\,l\iff\forall i\,j$, $\mathrm{level}\,j\le\mathrm{level}\,i\to\big(\mathrm{floorOf}\,j<l\wedge\mathrm{level}\,j<l\ \lor\ n<l\big)\to g\,i\,j=\mathbf 1_{ij}$. Proof: `forall₂_congr` with currying (`and_imp`). Here pUG is `partialUnitriangularGroup`.

## D23. `floorOf_besselFrame`

$\mathrm{floorOf}(\mathrm{besselFrame}\,b)=b$ for $b:\mathrm{Fin}\,n$. Proof: induction by `Fin.lastCases`, then simp. Along with D18, D21, D22, D20 and `level_besselFrame`, it is registered for `grind`.

## D24. `orbitPoint_eq_iff`

$\mathrm{orbitPoint}\,b\,g=e\iff g\cdot e=e_{\mathrm{besselFrame}\,b}$. Proof: `inv_smul_eq_iff` together with symmetry of equality.

## D25. `eq_besselFrame_of_floorOf_eq`

Hypotheses: $\mathrm{floorOf}\,i=b$ and $\mathrm{level}\,i\le b$. Conclusion: $i=\mathrm{besselFrame}\,b$. Proof: revert $i$, induct on $b$ by `Fin.lastCases`, simp with `level`, and finish by arithmetic.

## D26. `mem_partialUnitriangularGroup_succ_iff`

Hypothesis: $s\in\mathrm{floorGroup}\,b$. Conclusion:
$$s\in\mathrm{pUG}(b+1)\iff\mathrm{orbitPoint}\,b\,s=e_{\mathrm{besselFrame}\,b}.$$

Proof.
1. By D24, the right side says the frame-$b$ column of $s$ equals that of the identity.
2. Rewrite the left side by D22.
3. ($\Rightarrow$) For a row $i$: if $\mathrm{level}(\mathrm{frame}\,b)\le\mathrm{level}\,i$, use the unitriangularity hypothesis with $\mathrm{floorOf}\,j=b<b+1$ and $\mathrm{level}\,j=b$. Otherwise $\mathrm{floorOf}\,i<b$ and $\mathrm{floorOf}\,i<\varrho$, and D19 applies.
4. ($\Leftarrow$) For $i,j$ with $\mathrm{level}\,j\le\mathrm{level}\,i$ and the side condition: if $\mathrm{floorOf}\,j<b$, use D18. Otherwise $\mathrm{floorOf}\,j=b$ and $\mathrm{level}\,j\le b$, so $j=\mathrm{frame}\,b$ by D25, and the column hypothesis applies.

## D27. `inv_mul_mem_of_orbitPoint_eq`

Hypotheses: $\sigma,\tau\in\mathrm{floorGroup}\,b$ and $\mathrm{orbitPoint}\,b\,\sigma^{-1}=\mathrm{orbitPoint}\,b\,\tau^{-1}$. Conclusion: $\sigma^{-1}\tau\in\mathrm{pUG}(b+1)\sqcap\mathrm{floorGroup}\,b$.

Proof.
1. $\sigma^{-1}\tau\in\mathrm{floorGroup}\,b$ by closure.
2. The hypothesis gives $\tau e_b=\sigma e_b$, writing $e_b$ for $e_{\mathrm{besselFrame}\,b}$.
3. Then $(\sigma^{-1}\tau)e_b=\sigma^{-1}\tau e_b=\sigma^{-1}\sigma e_b=e_b$.
4. Apply D26 and D24, and `mem_inf`.

## D28. `New.mem_partialUnitriangularGroup_of_mem_besselU`

A simp lemma. If $g\in\mathrm{besselU}$ then $g\in\mathrm{pUG}\,l$ for any $l$. Proof: by D22, using `mem_besselU` (which gives $g\,i\,j=\mathbf 1_{ij}$ whenever $\mathrm{level}\,j\le\mathrm{level}\,i$).

## D29. `unipotentBelow_eq_besselU`

If $\varrho\le l$, then $\mathrm{unipotentBelow}\,l=T.\mathrm{besselU}$. Proof: ext, then `grind` with `mem_besselU`.

## D30. `unipotentBelow_le_besselU`

$\mathrm{unipotentBelow}\,l\le T.\mathrm{besselU}$ for every $l$. Proof: `grind`, using `mem_besselU`.

## D31. `unipotentBelow_le_partialUnitriangularGroup`

$T.\mathrm{unipotentBelow}\,j\le\mathrm{pUG}\,l$ for any $j,l$. Proof: D30 followed by D28.

## D32. `unipotentBelow_le_succ`

$\mathrm{unipotentBelow}\,j\le\mathrm{unipotentBelow}(j+1)$. Proof: `grind`.

## D33. `partialUnitriangularGroup_anti`

$l\mapsto T.\mathrm{pUG}\,l$ is antitone. Proof: `grind`.

## D34. `floorGroup_anti`

$l\mapsto T.\mathrm{floorGroup}\,l$ is antitone. Proof: `grind`.

## D35. `floorGroup_zero`

A simp lemma: $T.\mathrm{floorGroup}\,0=\top$. Proof: `grind`.

## D36. `floorGroup_eq_bot`

If $\varrho+2\le l$ then $T.\mathrm{floorGroup}\,l=\bot$. Proof: any $g$ in it has $g\,i\,j=\mathbf 1_{ij}$ for all $i,j$, using D18. This applies because D4 gives $\mathrm{floorOf}\,j\le n<l$.

## D37. `partialUnitriangularGroup_add_two_eq_besselU`

A simp lemma: $\mathrm{pUG}(\varrho+2)=T.\mathrm{besselU}$. Proof: ext, then `grind` with `mem_besselU`.

## D38. `partialUnitriangularGroup_inf_floorGroup_last`

$\mathrm{pUG}(\mathrm{top}+1)\sqcap\mathrm{floorGroup}(\mathrm{top})=T.\mathrm{floorGroup}\,n$, where $\mathrm{top}=\mathrm{last}\,\varrho$ is read as the natural number $\varrho$. Proof: ext, `grind` with `mem_inf`.

## D39. `New.mem_partialUnitriangularGroup_of_mem_floorGroup`

A simp lemma: $g\in\mathrm{floorGroup}\,l\Rightarrow g\in\mathrm{pUG}\,l$. Proof: by D22 and D18, since in the side condition $\mathrm{floorOf}\,j<l$ is derived from D4. Indeed, in the unitriangular hypothesis either $\mathrm{floorOf}\,j<l\wedge\mathrm{level}\,j<l$ or $n<l$, and in each case D4 gives $\mathrm{floorOf}\,j<l$.

## D40. `eq_one_of_mem_floorGroup_inf`

Hypotheses: $g\in\mathrm{floorGroup}\,l\sqcap\mathrm{unipotentBelow}\,j$ and ($j\le l\lor\varrho\le l$). Conclusion: $g=1$.

Proof: ext on entries $(\mathrm{row},\mathrm{col})$. If ($\mathrm{floorOf}\,\mathrm{row}<l\wedge\mathrm{floorOf}\,\mathrm{row}<\varrho$) or $\mathrm{floorOf}\,\mathrm{col}<l$, D20 applies. Otherwise the level inequality required by D21 is derived by `grind`.

## D41. `floorUnipotent_superdiag_eq_zero`

Hypotheses: $a:\mathrm{Fin}\,\varrho$; $s\in\mathrm{floorUnipotent}\,l$; $l\ne a$. Conclusion: $s\big(\mathrm{frame}(a.\mathrm{castSucc}),\mathrm{frame}(a.\mathrm{succ})\big)=0$.

Proof: the identity entry is $0$ since the two frame indices are distinct (injectivity of `besselFrame`). Split on $l>a$ or $l<a$.
- If $a<l$, D20 applies (the row has floor $a<l$ and $<\varrho$).
- Otherwise use D21 on the unipotentBelow$(l+1)$ component.

## D42. `conj_mem_unipotentBelow`

Hypotheses: $\sigma\in\mathrm{floorGroup}\,l$ and $g\in\mathrm{unipotentBelow}\,l$. Conclusion: $\sigma g\sigma^{-1}\in\mathrm{unipotentBelow}\,l$.

Proof: $\sigma^{-1}$ lies in the floor group, so its matrix is block triangular for the level function $\mathrm{lev}_l$ (by `grind` with `one_apply_ne`). Then apply `conj_mem_unitriangular` with $d=\sigma^{-1}$.

## D43. `conj_mem_floorUnipotent`

Hypotheses: $g\in\mathrm{floorUnipotent}\,l$; $\sigma:T.G$; $\sigma\in\mathrm{floorGroup}(l+1)$. Conclusion: $\sigma g\sigma^{-1}\in\mathrm{floorUnipotent}\,l$.

Proof: $\sigma\in\mathrm{floorGroup}\,l$ by D34. The floor-group component follows by closure. The unipotent component is D42 (with $l+1$ in place of $l$).

## D44. `superdiag_conj_eq`

Hypotheses: $g\in\mathrm{unipotentBelow}\,l$ and $s\in\mathrm{floorGroup}(l+1)$, with $a:\mathrm{Fin}\,\varrho$ implicit. Conclusion:
$$(sgs^{-1})\big(\mathrm{frame}\,a.\mathrm{castSucc},\mathrm{frame}\,a.\mathrm{succ}\big)=g\big(\mathrm{frame}\,a.\mathrm{castSucc},\mathrm{frame}\,a.\mathrm{succ}\big).$$

Proof.
- If $a<l$: the row of $s$ at frame $a.\mathrm{castSucc}$ is an identity row (D20, since the floor is $a<l+1$ and $<\varrho$). The column of $s^{-1}$ at frame $a.\mathrm{succ}$ is an identity column (D20 with the column floor $a+1<l+1$). So the matrix product collapses to the entry of $g$.
- Otherwise: use D42 for $s\in\mathrm{floorGroup}\,l$ (from D34), which gives that the conjugate lies in unipotentBelow, and `grind` finishes.

## D45. `splitGram_col`

A simp lemma, not needing `StarRing`. If $\mathrm{floorOf}\,i<\varrho$ then the $i$-th column of $T.\mathrm{splitGram}$ is $e_{\mathrm{opp}\,i}$. Proof: revert, simp with funext and `Pi.single_apply`.

## D46. `splitGram_mulVec_apply`

If $\mathrm{floorOf}\,i<\varrho$ then $(T.\mathrm{splitGram}\cdot e)_i=e_{\mathrm{opp}\,i}$. Proof: unfold `splitGram` and use `fromBlocks_mulVec`.

## D47. `vecMul_splitGram_apply`

If $\mathrm{floorOf}\,i<\varrho$ then $(e\cdot T.\mathrm{splitGram})_i=e_{\mathrm{opp}\,i}$. Proof: via `vecMul_fromBlocks`.

## D48. `splitGram_mulVec_and_vecMul_apply`

A simp lemma: the conjunction of D46 and D47.

## D49. `inclMatrix_val_mulVec`

For $u:\{i\mid l\le\mathrm{floorOf}\,i\}\to A$ and any $i$:
$$(\mathrm{inclMatrix}\,A\,\mathrm{Subtype.val}\cdot u)_i=\begin{cases}u\langle i,h\rangle&l\le\mathrm{floorOf}\,i\\0&\text{else.}\end{cases}$$
Proof: split on the condition, then simp using `mulVec_eq_sum`.

## D50. `inclMatrix_mulVec_floor_block`

Hypotheses: $l\le\varrho$; $s\in\mathrm{floorGroup}\,l$; $u:\{i\mid l\le\mathrm{floorOf}\,i\}\to A$. Conclusion:
$$\mathrm{incl}\cdot\big(s_{[\,l\le\mathrm{floorOf}\,]}\cdot u\big)=s\cdot(\mathrm{incl}\cdot u),$$
where $\mathrm{incl}=\mathrm{inclMatrix}\,A\,\mathrm{Subtype.val}$ and $s_{[\ldots]}$ is the square block of $s$ (`toSquareBlockProp`) on the indices with $l\le\mathrm{floorOf}$.

Proof: reassociate, use `mul_inclMatrix`, and reduce to the matrix identity $\mathrm{incl}\cdot s_{\text{rows}\ge l,\ \text{cols}\ge l}=s\cdot\mathrm{incl}$ entrywise. This comes down to $s\,i\,j=(\mathrm{incl}\cdot\text{column }j\text{ restricted})_i$. For $i$ with $l\le\mathrm{floorOf}\,i$ it is trivial. For $\mathrm{floorOf}\,i<l$ both sides are $0$, because $s\,i\,j=\mathbf 1_{ij}=0$ ($i\ne j$ as $j$ has floor $\ge l$), using D20.

## D51. `floorGroup_apply_besselFrame`

Hypotheses: $\sigma\in\mathrm{floorGroup}\,b$; $s\in\mathrm{pUG}(b+1)$; $i$. Conclusion:
$$\sigma\,i\,(\mathrm{frame}\,b)=\begin{cases}0&\mathrm{floorOf}\,i<b\\(\sigma s)\,i\,(\mathrm{frame}\,b)&\text{else.}\end{cases}$$

Proof.
- If $\mathrm{floorOf}\,i<b$ the entry is $\mathbf 1_{i,\mathrm{frame}\,b}=0$ (by `grind` with `one_apply_ne`).
- Otherwise, show termwise $\sigma\,i\,k\cdot\mathbf 1_{k,\mathrm{frame}\,b}=\sigma\,i\,k\cdot s\,k\,(\mathrm{frame}\,b)$. If $\mathrm{floorOf}\,k<b$, both vanish because $\sigma\,i\,k=\mathbf 1_{ik}$ and $k\ne$ frame. Otherwise `grind` applies the column property of $s$.
- Then sum.

## D52. `weylOn_apply_of_swapped`

Here $p:\mathbb N\to A$ is local. If $k$ satisfies $P(\mathrm{floorOf}\,k)\wedge\mathrm{floorOf}\,k<\varrho\wedge\mathrm{IsUnit}(p(\mathrm{floorOf}\,k))$, then
$$(\mathrm{weylOn}\,P\,p)\,i\,k=\begin{cases}\big(p(\mathrm{floorOf}\,k)\text{ if }\mathrm{level}\,k<\varrho\text{ else }\mathrm{Ring.inverse}(\mathrm{star}\,p(\mathrm{floorOf}\,k))\big)&i=\mathrm{opp}\,k\\0&\text{else.}\end{cases}$$
Proof: simp [weylOn, hk].

## D53. `weylOn_apply_of_not_swapped`

If the swapped condition fails at $k$, then $(\mathrm{weylOn}\,P\,p)\,i\,k=\mathbf 1_{ik}$. Proof: simp.

## D54. `floorWeyl_mem_floorGroup`

A simp lemma: $\mathrm{floorWeyl}\,l\,c\in T.\mathrm{floorGroup}\,l$. Proof: by D18 and D53. If $\mathrm{floorOf}\,i<l$ then $i$ is not swapped (the predicate $\cdot=l$ fails).

## D55. `commute_weylOn`

Hypotheses: $p:\mathbb N\to A$; $\forall a,P\,a\to a<l$; $s\in\mathrm{floorGroup}\,l$. Conclusion: $\mathrm{weylOn}\,P\,p$ commutes with $s$.

Proof: ext entry $(i,k)$. Let $i'$ be $\mathrm{opp}\,i$ if $i$ is swapped and $i$ otherwise, and likewise $k'$. By D52, D53 the entries of the Weyl element are given in a uniform ite form. The entries of $s$ in rows or columns that are fixed by $P$ are those of the identity (D20). The product $(\mathrm{weylOn}\cdot s)\,i\,k$ has a single nonzero summand at $i'$, and $(s\cdot\mathrm{weylOn})\,i\,k$ at $k'$. A case analysis using D8 compares the two.

## D56. `weylElem_zero`

A simp lemma: $\mathrm{weylElem}\,0\,p=1$. Proof: ext, using D53 (nothing is swapped when $P=\cdot<0$).

## D57. `weylElem_succ`

$\mathrm{weylElem}(l+1)\,p=\mathrm{floorWeyl}\,l\,(p\,l)\cdot\mathrm{weylElem}\,l\,p$.

Proof: ext on entries and case split on $k$.
- If $\mathrm{floorOf}\,k<l\wedge\mathrm{floorOf}\,k<\varrho$: $\mathrm{floorOf}(\mathrm{opp}\,k)\ne l$, and a simp computation gives agreement.
- Otherwise split on whether $\mathrm{floorOf}\,k=l\wedge\mathrm{floorOf}\,k<\varrho$, and simp.

## D58. `weylElem_update`

A simp lemma: for $c\in A^\times$, $\mathrm{weylElem}\,l\,(\mathrm{update}\,p\,l\,c)=\mathrm{weylElem}\,l\,p$. Proof: ext. For $k$ with floor below $l$, the update at $l$ is invisible; otherwise nothing is swapped.

## D59. `commute_weylElem`

For $s\in\mathrm{floorGroup}\,l$, $\mathrm{weylElem}\,l\,p$ commutes with $s$. Proof: D55 with $P=\cdot<l$, whose hypothesis is trivial.

## D60. `weylElem_star`

A simp lemma: $\mathrm{weylElem}\,l\,(\mathrm{star}\,p)=(\mathrm{weylElem}\,l\,p)^{-1}$, where $\mathrm{star}\,p$ is the pointwise star on units. Proof: ext, then reflexivity (the inverse of the construction in D10 is $M(\mathrm{star}\circ p)$).

## D61. `weylElem_left_comm`

For $s\in\mathrm{floorGroup}\,l$ and $g$: $\mathrm{weylElem}\,l\,p\cdot(s g)=s\cdot(\mathrm{weylElem}\,l\,p\cdot g)$. Proof: `Commute.left_comm` with D59.

## D62. `weylElem_inv_left_comm`

For $s\in\mathrm{floorGroup}\,l$ and $g$: $(\mathrm{weylElem}\,l\,p)^{-1}(s g)=s\,((\mathrm{weylElem}\,l\,p)^{-1}g)$. Proof: `Commute.inv_left.left_comm`.

## D63. `weylElem_mul_left_comm`

The conjunction of D61 and D62.

## D64. `frameGram_eq_form_orbitPoint`

For $\sigma,\tau:T.G$ and $b:\mathrm{Fin}\,n$, the $(b,b)$ entry of $T.\mathrm{frameGram}$ of (the matrix of) $\sigma\tau^{-1}$ equals
$$\mathrm{star}(\mathrm{orbitPoint}\,b\,\sigma)\cdot_{\text{dot}}\big(T.\mathrm{splitGram}\cdot\mathrm{orbitPoint}\,b\,\tau\big).$$

Proof: unfold `orbitPoint`. Since $e_{\mathrm{frame}\,b}=\sigma\cdot\mathrm{orbitPoint}\,b\,\sigma$ (D24), invariance of the form under $\sigma$ (`U.form_mulVec_mulVec`) transforms the right side. Then reassociate the `mulVec`s and unfold `frameGram`.

## D65. `frameGram_floorWeyl`

For $c\in A^\times$ and $a:\mathrm{Fin}\,\varrho$, with $\mathrm{floorWeyl}$ taking $a$ as a natural number:
$$T.\mathrm{frameGram}\big(\mathrm{floorWeyl}\,a\,c\big)\ (a.\mathrm{castSucc})\ (a.\mathrm{castSucc})=c.$$
Proof: unfold `frameGram`, `floorWeyl`, `weylOn`, `level` and the matrix product, and simp.

## D66. `leadingMinor_submatrix_mul_of_mem_partialUnitriangularGroup`

Hypotheses: $s\in\mathrm{pUG}\,l$; $j:\mathrm{Fin}(n+1)$ with $j\le l$; $M$ any $\text{BesselIndex}^2$ matrix over $A$. Conclusion: the leading minor of order $j$ of $(M s)$ restricted to frame×frame equals the leading minor of order $j$ of $M$ restricted to frame×frame.

Proof.
- Let $f(a)=\mathrm{frame}(a.\mathrm{castLE})$ for $a:\mathrm{Fin}\,j$. It is injective, with $\mathrm{level}(f\,a)=a=\mathrm{floorOf}(f\,a)$.
- Column property: for $b<j$ and $b\le\mathrm{level}\,i$, $s\,i\,(f\,b)=\mathbf 1_{i,f b}$, by D22.
- Every $i\notin\mathrm{range}\,f$ satisfies $b\le\mathrm{level}\,i$ for all $b:\mathrm{Fin}\,j$. Otherwise $\mathrm{floorOf}\,i=\mathrm{level}\,i<j$ (D4), and D25 puts $i$ in the range.
- Hence $(Ms)_{f,f}=M_{f,f}\,s_{f,f}$. The sum over all $i$ is reduced to the sum over $\mathrm{range}\,f$, since terms outside vanish.
- $\det s_{f,f}=1$ by `det_eq_one_of_unitriangular` with $\mathrm{lev}=\mathrm{Fin.val}$.
- Conclude by `det_eq_of_eq_mul_det_one`.

## D67. `leadingMinor_frameGram_partialUnitriangularGroup_mul`

Hypotheses: $s,s'\in\mathrm{pUG}\,l$; $\gamma:T.G$; $j:\mathrm{Fin}(n+1)$ with $j\le l$. Conclusion:
$$\mathrm{leadingMinor}\big(T.\mathrm{frameGram}(s^{-1}\gamma s')\big)\,j=\mathrm{leadingMinor}\big(T.\mathrm{frameGram}\,\gamma\big)\,j.$$

Proof.
- Using `U.form_mul_inv_eq`, $\mathrm{splitGram}\cdot s^{-1}\gamma s'=\big((\mathrm{splitGram}\,\gamma)^{H}s\big)^{H}s'$.
- Leading minors of the conjugate transpose are the star of the leading minors (`det_conjTranspose`).
- Apply D66 first with $s'$, then with $s$, undoing the conjugate transposes (using $\mathrm{star}\,\mathrm{star}=\mathrm{id}$).

## D68. `New.Filling.leadingMinor_frameGram_besselU_mul`

Hypotheses: $u,u'\in\mathrm{besselU}$; $\gamma:T.G$; $j:\mathrm{Fin}(\varrho+1+1)$. Conclusion: $\mathrm{leadingMinor}(T.\mathrm{frameGram}(u^{-1}\gamma u'))\,j=\mathrm{leadingMinor}(T.\mathrm{frameGram}\,\gamma)\,j$.

Proof: D67 with $l:=j$ (so the bound is `le_rfl`), where the membership in $\mathrm{pUG}\,l$ comes from D28.

## D69. `leadingMinor_frameGram_weylElem`

Hypotheses: $l\le\varrho$; $p:\mathbb N\to A^\times$; $j:\mathrm{Fin}(n+1)$ with $j\le l$. Conclusion:
$$\mathrm{leadingMinor}\big(T.\mathrm{frameGram}(\mathrm{weylElem}\,l\,p)\big)\,j=\Big(\prod_{a\in\mathrm{range}\,j}p\,a\Big)\ \text{as an element of }A.$$

Proof.
- For $a<j\le l\le\varrho$, $\mathrm{frame}(a.\mathrm{castLE})=\mathrm{inl}\,a$ (`besselFrame_castSucc`).
- The $j\times j$ block of the frame Gram matrix is diagonal with entries $p\,a$, by simp with `weylElem`, `weylOn`, `level` and the matrix product.
- The determinant of a diagonal matrix is the product, which equals the stated product over `range`.

## D70. `level_le_or_exists_eq_eStar`

For every $k$: $\mathrm{level}\,k\le\varrho$, or there is $b:\mathrm{Fin}\,\varrho$ with $k=\mathrm{eStar}\,b$ and $\mathrm{floorOf}\,k=b$. Proof: case split on $k$ and simp.

## D71. `unipotentBelow_mulVec_apply`

Hypotheses: $g\in\mathrm{unipotentBelow}\,j$; $v:\text{BesselIndex}\to A$ with $v(\mathrm{eStar}\,b)=0$ for all $b<j$; $i$ with ($j\le\mathrm{floorOf}\,i$ or $\varrho<\mathrm{level}\,i$). Conclusion: $(g\cdot v)_i=v_i$.

Proof: write $v=\mathbf 1\cdot v$ and compare termwise. For each $k$, $g\,i\,k\,v_k=\mathbf 1_{ik}v_k$, by D70 applied to $k$ and `grind`, using the unipotentBelow condition (D21) or the vanishing of $v$ at $\mathrm{eStar}\,b$ for $b<j$.

## D72. `partialUnitriangularGroup_apply_eStar`

Hypotheses: $s\in\mathrm{pUG}\,j$; $a:\mathrm{Fin}\,\varrho$ with $a<j$; $k$ with $k\ne\mathrm{eStar}\,b$ for all $b<a$. Conclusion: $s(\mathrm{eStar}\,a,k)=\mathbf 1_{\mathrm{eStar}\,a,k}$.

Proof.
- Column property of $s^{-1}\in\mathrm{pUG}\,j$: for $x$ with $a\le\mathrm{level}\,x$, $s^{-1}\,x\,(\mathrm{inl}\,a)=\mathbf 1_{x,\mathrm{inl}\,a}$ (D22).
- From the form identity $\mathrm{splitGram}\cdot s=(s^{-1})^{H}\cdot\mathrm{splitGram}$ (`U.form_mul_inv_eq`), the row is $s(\mathrm{eStar}\,a,k)=\sum_x\mathrm{star}\big(s^{-1}\,x\,(\mathrm{inl}\,a)\big)\,\mathrm{splitGram}\,x\,k$.
- Case split on $k$.
  - $k=\mathrm{inl}\,b$: only the term $x=\mathrm{eStar}\,b$ contributes, with $\mathrm{level}\ge a$.
  - $k$ in the middle block: the middle entries of the column $s^{-1}\,(\cdot,\mathrm{inl}\,a)$ vanish.
  - $k=\mathrm{eStar}\,b$: here $a\le b$, so only $x=\mathrm{inl}\,b$ contributes and equals the identity entry.

## D73. `partialUnitriangularGroup_mulVec_eStar`

Hypotheses: $s\in\mathrm{pUG}\,j$; $a<j$; $v(\mathrm{eStar}\,b)=0$ for all $b<a$. Conclusion: $(s\cdot v)_{\mathrm{eStar}\,a}=v_{\mathrm{eStar}\,a}$.

Proof: write $v=\mathbf 1\cdot v$ and compare termwise using D72. The term is either covered by D72, or $k=\mathrm{eStar}\,b$ with $b<a$ where $v_k=0$.

---

## D74. `New.Shape.Form.besselH`

Abbreviation (exported to `New`): the subgroup $T.\mathrm{floorGroup}\,n$ of $T.G$, with $n=\varrho+1$.

## D75. `New.Shape.Form.besselS`

Abbreviation (exported): the subgroup $T.\mathrm{partialUnitriangularGroup}\,n$ of $T.G$.

## D76. `New.instIsHermitianUnitBesselIndexSplitGramOfMiddleIndex`

Instance. If `IsHermitianUnit T` (i.e. $T$ is hermitian and a unit), then `T.splitGram` is `IsHermitianUnit` as well.
- Hermiticity: unfold `splitGram` (block matrix `hyperbolicGram`), use $T^{H}=T$, and the lemmas for the conjugate transposes of `fromBlocks`, `fromRows`, `fromCols`.
- Unit-ness: if $T'$ is the inverse matrix, with $T T'=1$ (`mul_val_inv`), then $\mathrm{splitGram}\,T\cdot\mathrm{splitGram}\,T'=1$ by `splitGram_mul_splitGram_eq_one`. So it is a unit (`IsUnit.of_mul_eq_one`).

## D77. `New.frameImage_mul_of_mem_agreeWithOneOn`

Does not need `StarRing`. Let $g\in GL(\text{BesselIndex},R)$ lie in `agreeWithOneOn` for the relation $r(\_,j)\iff\mathrm{floorOf}\,j<n$, and let $x$ be any matrix. Then $\mathrm{frameImage}(x\cdot g)=\mathrm{frameImage}\,x$.

Proof: ext on $(i,b)$. Each frame column has floor $b<n$ (D23), so the corresponding column of $g$ is the identity column. Then the product entry reduces to the entry of $x$.

## D78. `New.frameMatrix_mul_besselH`

For $s:T.G$ and $h\in\mathrm{besselH}$: $\mathrm{frameMatrix}(s h)=\mathrm{frameMatrix}\,s$. Proof: funext, using D77 on the frame columns.

## D79. `New.mem_besselFixer_of_mem_besselU0`

$u\in\mathrm{besselU0}\Rightarrow u\in\mathrm{besselFixer}$. Proof: second component of the intersection ($\mathrm{besselU0}=\mathrm{besselU}\sqcap\mathrm{besselFixer}$).

## D80. `New.mem_besselFixer_of_mem_besselH`

$h\in\mathrm{besselH}\Rightarrow h\in\mathrm{besselFixer}$. Proof: for $i$ and a frame column $j=\mathrm{frame}\,b$, apply D18 (since $\mathrm{floorOf}\,j=b<n$).

## D81. `New.mem_besselS_of_mem_besselFixer`

$s\in\mathrm{besselFixer}\Rightarrow s\in\mathrm{besselS}$.

Proof: use D22. For $i,j$ with the side condition, $j$ equals $\mathrm{frame}\langle\mathrm{floorOf}\,j,\_\rangle$ by D25, so the fixer property says the column equals that of the identity.

## D82. `New.Filling.mem_besselS_iff_frameImage`

$s\in\mathrm{besselS}\iff\forall i\ (a:\mathrm{Fin}(\varrho+1)),\ a\le\mathrm{level}\,i\to\mathrm{frameImage}\,s\,i\,a=\mathrm{frameImage}\,1\,i\,a$.

Proof: rewrite by D22.
- ($\Rightarrow$) Use $j=\mathrm{frame}\,a$ (with `level_besselFrame`, D23).
- ($\Leftarrow$) Every $j$ with the side condition is a frame index. Case split on $j$: $\mathrm{inl}\,a$ is frame of castSucc; $\kappa$-indices contradict the hypothesis ($\mathrm{floorOf}=n$ is not $<n$); $z$ is frame of last; $\mathrm{eStar}$ indices are excluded by arithmetic. Then apply the hypothesis.

## D83. `New.besselS_le_normalizer_besselU`

$T.\mathrm{besselS}\le\mathrm{normalizer}\,T.\mathrm{besselU}$.

Proof: using `le_normalizer_iff`, take $s\in\mathrm{besselS}$ and $u\in\mathrm{besselU}$.
1. The matrix of $s$ is block triangular for `level`. Take $i,j$ with $\mathrm{level}\,i>\mathrm{level}\,j$.
   - If $\mathrm{floorOf}\,j<n$ and $\mathrm{level}\,j<n$, D22 gives $s\,i\,j=\mathbf 1_{ij}=0$.
   - Otherwise $i$ must be $\mathrm{eStar}\,a$ with $\mathrm{floorOf}\,i=a$, by D70. Then D72 applies.
2. Hence $s^{-1}$ is block triangular (`(parabolic _).inv_mem`).
3. `conj_mem_unitriangular` with $d=s^{-1}$ shows $s u s^{-1}$ is in the unitriangular group, and so in besselU.

## D84. `New.simpleRootSum`

Definition. For $s:T.G$ (with $R$ a star ring, $\mathfrak s$ and $T$ implicit), it is an element of $R$:
$$\mathrm{simpleRootSum}\,s=\sum_{a:\mathrm{Fin}\,\varrho}s\big(\mathrm{frame}(a.\mathrm{castSucc}),\ \mathrm{frame}(a.\mathrm{succ})\big).$$

## D85. `New.simpleRootSum_mul`

Hypotheses: $h,u\in\mathrm{besselS}$. Conclusion: $\mathrm{simpleRootSum}(hu)=\mathrm{simpleRootSum}\,h+\mathrm{simpleRootSum}\,u$.

Proof: distribute the sum and compare termwise. Put $x=\mathrm{frame}(i.\mathrm{castSucc})$ and $y=\mathrm{frame}(i.\mathrm{succ})$. In $(hu)\,x\,y=\sum_k h\,x\,k\,u\,k\,y$ only $k=x$ and $k=y$ contribute, because of the unitriangularity of $h$ and $u$ (`Fintype.sum_eq_add`). So $(hu)\,x\,y=h\,x\,y\,u\,y\,y+h\,x\,x\,u\,x\,y$. Diagonal entries are $1$, so this is $h\,x\,y+u\,x\,y$.

## D86. `New.mem_unitaryLevel_splitGram_iff`

$u\in\mathrm{unitaryLevel}\,Q\,g\,T.\mathrm{splitGram}\iff u\in\mathrm{intGL}(\text{BesselIndex},Q)\wedge\mathrm{IsIntMatrix}\,Q\big(g^{-1}\cdot(u-1)\big)$ (entrywise, with $u$'s underlying matrix). Proof: `Iff.rfl`.

## D87. `New.inv_mul_simpleRootSum_mem`

Hypothesis: $u\in\mathrm{unitaryLevel}\,Q\,g\,T.\mathrm{splitGram}$. Conclusion: $g^{-1}\cdot\mathrm{simpleRootSum}\,u\in Q$.

Proof: distribute $g^{-1}$ over the sum and show each term lies in $Q$. The term $g^{-1}u\,x\,y$ with $x\ne y$ (distinct frame indices) equals the $(x,y)$ entry of $g^{-1}(u-1)$, which lies in $Q$ by D86 because the identity entry is $0$.

## D88. `New.simpleRootSum_eq_zero_of_mem_besselH`

$h\in\mathrm{besselH}\Rightarrow\mathrm{simpleRootSum}\,h=0$. Proof: each summand is an off-diagonal frame entry in a frame column, which is an identity column, hence $0$ (`grind` with `one_apply_ne`).

## D89. `New.besselH_apply_eq_or`

Hypotheses: $u\in\mathrm{besselU}$; $h\in\mathrm{besselH}$; indices $i,j$. Conclusion: $h\,i\,j=(uh)\,i\,j$ or $h\,i\,j=\mathbf 1_{ij}$.

Proof: simp with D20 (for $h$ in the floor group), `apply_inr_of_mem_besselU`, and the product formula. Columns of $h$ at floor $<n$ are identity columns. In the remaining columns, the rows of $u$ at $\mathrm{inr}\,i$ are identity rows.

## D90. `New.mem_unitaryLevel_of_besselU_mul`

Hypotheses: $u\in\mathrm{besselU}$; $h\in\mathrm{besselH}$; $uh\in\mathrm{unitaryLevel}\,Q\,g\,T.\mathrm{splitGram}$. Conclusion: $h\in\mathrm{unitaryLevel}\,Q\,g\,T.\mathrm{splitGram}$.

Proof.
1. $h^{-1}\in\mathrm{besselS}$, by D39 for $h^{-1}\in\mathrm{besselH}$. By D83, $h^{-1}$ normalizes besselU, so $h^{-1}u^{-1}h\in\mathrm{besselU}$.
2. $(uh)^{-1}=h^{-1}u^{-1}h\cdot h^{-1}$. By D89 applied to $h^{-1}\in\mathrm{besselH}$ and the besselU-element $h^{-1}u^{-1}h$, each entry of $h^{-1}$ equals that of $(uh)^{-1}$ or that of $\mathbf 1$.
3. Entries of $\mathbf 1$ lie in $Q$.
4. By D86 and `mem_intGL`, all entries of $uh$ and $(uh)^{-1}$ are in $Q$, and the congruence condition holds for $uh$.
5. To check the same for $h$, use D89 entrywise.
   - Entries of $h$ lie in $Q$ (equal to an entry of $uh$ or of $\mathbf 1$).
   - Entries of $h^{-1}$ lie in $Q$ (as in step 2).
   - $g^{-1}(h-1)\,i\,j$ is either the corresponding entry for $uh$, which lies in $Q$, or $g^{-1}\cdot 0=0$.
6. Conclude by D86.

## D91. `New.div_mem_unitaryLevel_of_besselU_mul`

Hypotheses: $h,h',u,u',y:T.G$; $h,h'\in T.\mathrm{besselH}$; $u,u'\in T.\mathrm{besselU}$; $u(hy)\in\mathrm{unitaryLevel}\,Q\,g\,T.\mathrm{splitGram}$; $u'(h'y)\in\mathrm{unitaryLevel}\,Q\,g\,T.\mathrm{splitGram}$. Conclusion: $h'/h\in\mathrm{unitaryLevel}\,Q\,g\,T.\mathrm{splitGram}$.

Proof.
1. $c=h'/h\in\mathrm{besselH}$ by closure (`div_mem`).
2. By D39 and D83, $c$ normalizes besselU, so $c\,u^{-1}c^{-1}\in\mathrm{besselU}$.
3. The identity $u'\,(c\,u^{-1}c^{-1})\,c=u'(h'y)/(u(hy))$ holds by group manipulation.
4. The right side lies in the unitaryLevel subgroup by closure under division of the two hypotheses.
5. Apply D90 with the besselU-element $u'(cu^{-1}c^{-1})$ (closure) and the besselH-element $c$.
