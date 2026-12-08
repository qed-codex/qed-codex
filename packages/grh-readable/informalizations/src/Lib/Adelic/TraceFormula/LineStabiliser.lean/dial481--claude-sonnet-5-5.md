---
module: "src/Lib/Adelic/TraceFormula/LineStabiliser.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f86c06badcf196cca5f2c2d163c273661654e431fdb64a5fc9a8fd7417051335", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 81, "undecided": 57, "verified": 3, "wrong": 21}
---

# Account of the module (namespace `New`)

## Setting

- The module lies in a noncomputable section, inside the namespace `New`.
- The namespaces `NumberField`, `Matrix`, `Finset`, `Valued`, `MonoidAlgebra`, `Variety`, `InnerProductSpace` and `DoubleCoset` are open.
- Notation used below:
  - $\mathbb C[G]$ is the group algebra of $G$ over $\mathbb C$.
  - $\langle x,y\rangle$ is the inner product of a complex inner product space.
  - $\#s$ is the cardinality of a finset.
  - $\sum^{f}$ is a finite sum over the support of the summand, equal to $0$ when the support is infinite.
  - $\rho.\mathrm{asAlgebraHom}:\mathbb C[G]\to\mathrm{End}(W)$ is the algebra map induced by a representation $\rho$.
  - $W^{K}=$ `levelSpace ρ K` is the space of $K$-fixed vectors; the character is trivial.
  - For a unit $g$ of a matrix ring, $g.1$ is its underlying matrix.
- **Section DoubleCoset.**
  - Variables: types $G,W,\iota$, all in `Type` (not an arbitrary universe).
  - $G$ is a group, $J\le G$ a subgroup, $t\in G$.
  - Write $JtJ$ for `doubleCoset t J J`.
  - Write $\mathbf 1_{JtJ}:G\to\mathbb C$ for its indicator function with value $1$.
- **Section Module.** Additionally, $W$ is an additive commutative group and a $\mathbb C$-module. The variables are $\rho$, a representation of $G$ on $W$ over $\mathbb C$, and $y\in W$.
- **Section LineStabilizer.**
  - Variables: types $E,n$ in `Type`. $E$ is a number field, $n$ is a finite type with decidable equality. $w$ is a finite place of $E$ and $i\in n$, both explicit at first.
  - A local instance makes `Prop` a linear order with $\mathrm{False}<\mathrm{True}$. This allows the level functions $j\mapsto (j\ne i)$ and $j\mapsto (j=i)$, valued in `Prop`, to be fed to `parabolic`.
  - Notation: $E_w$ is `LocField w`. $v$ is its valuation. $K_w=GL_n(\mathcal O_w)$ is `localIntGL n w`. $k_w$ is the residue field `ResField w`. $\mathrm{red}:K_w\to GL_n(k_w)$ is `reduceGL`. `residueOrZero` sends integral elements to their residue and others to $0$. $\varpi$ is the chosen uniformizer `uniformizer w`.
  - After D31, $w,i$ become implicit. Implicit variables $g,h\in GL_n(E_w)$ and $k,l\in K_w$ are added.
- **Sections Operators, FixedVectors, LineOperators.**
  - They use the same $E,n$ with instances, and $W$ is a $\mathbb C$-module in `Type`.
  - In Operators, $w,i$ are explicit and $n$ is explicit for D49 only.
  - In FixedVectors, $w,i,k,z,\xi,\rho,y$ are implicit.

---

## D1. `New.doubleCosetSum`

Explicit parameters: a subgroup $J\le G$ and $t\in G$. It is an element of $\mathbb C[G]$:
$$\sum^{f}_{q\in G/J}\ \mathrm{single}\big(\bar q,\ \mathbf 1_{JtJ}(\bar q)\big),$$
where $\bar q$ is the chosen representative (`q.out`) of the coset $q$.

## D2. `New.doubleCosetSum_eq_sum`

Hypothesis: the function $\mathbf 1_{JtJ}$ has finite coset support (`HasFiniteCosets J`). That is, only finitely many cosets $q$ have $\mathbf 1_{JtJ}(\bar q)\ne0$. Let $F$ be the finset of such cosets.

Conclusion: `doubleCosetSum J t` equals the ordinary sum over $q\in F$ of $\mathrm{single}(\bar q,\mathbf 1_{JtJ}(\bar q))$.

Proof: use `finsum_eq_sum_of_support_subset`. A coset outside $F$ has indicator value $0$, so its term is $\mathrm{single}(\cdot,0)=0$.

## D3. `New.doubleCosetSum_mem_spanOn`

Hypothesis: as in D2.

Conclusion: `doubleCosetSum J t` lies in `spanOn ℂ (JtJ)`, the span of the basis elements indexed by $JtJ$.

Proof: rewrite with D2 and use closure of a submodule under finite sums. For $q\in F$ the indicator is nonzero at $\bar q$, so $\bar q\in JtJ$ and the indicator equals $1$. The summand is then $\mathrm{single}(\bar q,1)$, a generator of the span.

## D4. `New.asAlgebraHom_doubleCosetSum`

Hypothesis: as in D2. The representation is $\rho$ on $W$.

Conclusion: $\rho.\mathrm{asAlgebraHom}(\texttt{doubleCosetSum}\ J\ t)=\texttt{heckeCoset}\ \rho\ J\ t$.

Proof: extensionality in $y$, then simplification using D2, the definition of `heckeCoset`, and `heckeFun_eq_sum_toFinset`.

## D5. `New.apply_of_mem_levelSpace`

Hypotheses: $y\in W^J$ and $g\in J$ (with $g$ implicit).

Conclusion: $\rho(g)y=y$.

Proof: apply `mem_levelSpace` to $\langle g,\text{membership}\rangle$. The character is trivial.

## D6. `New.apply_eq_of_inv_mul_mem`

Hypotheses: $y\in W^J$, $g,h\in G$ implicit, and $g^{-1}h\in J$.

Conclusion: $\rho(h)y=\rho(g)y$.

Proof: write $h=g\cdot(g^{-1}h)$, use multiplicativity of $\rho$, then D5.

## D7. `New.mul_mem_doubleCoset_iff_of_mem`

Hypothesis: $k\in J$, with $g,k\in G$ implicit.

Conclusion: $gk\in JtJ\iff g\in JtJ$.

Proof: unfold the double coset as $\{atb: a,b\in J\}$.
- ($\Rightarrow$) If $gk=atb$, then $g=at(bk^{-1})$ with $bk^{-1}\in J$.
- ($\Leftarrow$) If $g=atb$, then $gk=at(bk)$ with $bk\in J$.

## D8. `New.heckeCoset_eq_sum`

Hypotheses, in order:
- $y\in W^J$.
- A finset $s\subseteq\iota$ and a map $r:\iota\to G$ (implicit).
- (h_mem) $r(a)\in JtJ$ for all $a\in s$.
- (h_inj) For $a,b\in s$, if $r(a)^{-1}r(b)\in J$ then $a=b$.
- (h_cover) For every $j\in J$ there is $a\in s$ with $r(a)^{-1}(jt)\in J$.

Conclusion: `heckeCoset ρ J t` applied to $y$ equals $\sum_{a\in s}\rho(r(a))y$.

Proof:
1. By D7, $\mathbf 1_{JtJ}$ is right $J$-invariant.
2. If $\mathbf 1_{JtJ}(g)\ne0$, then $g=jtl$ with $j,l\in J$. Take $a\in s$ from h_cover for $j$. Then $r(a)^{-1}g=(r(a)^{-1}jt)\,l\in J$, so $g$ lies in the coset of $r(a)$.
3. Apply `heckeFun_eq_sum`. Injectivity on cosets comes from h_inj via `QuotientGroup.eq`.
4. On each $r(a)$ the indicator equals $1$ by h_mem.

## D9. `New.inner_sum_of_mem_doubleCoset`

Setting: $W$ is a normed additive commutative group and a complex inner product space.

Hypotheses, in order:
- $\rho$ is unitary: $\langle\rho(g)x,\rho(g)y\rangle=\langle x,y\rangle$ for all $g,x,y$.
- $x,y\in W^J$.
- A finset $s$ and map $r:\iota\to G$ with $r(a)\in JtJ$ for all $a\in s$.

Conclusion: $\big\langle\sum_{a\in s}\rho(r(a))x,\ y\big\rangle=\#s\cdot\langle\rho(t)x,y\rangle$.

Proof: expand the sum in the first slot of the inner product and write the right side as a sum of $\#s$ equal terms. Compare termwise. Write $r(a)=jtl$ with $j,l\in J$.
- Since $y$ is $J$-fixed (D5), $\langle\rho(r(a))x,y\rangle=\langle\rho(j)\rho(t)\rho(l)x,\rho(j)y\rangle$.
- By unitarity this is $\langle\rho(t)\rho(l)x,y\rangle$. By D5 for $x$ and $l$, this is $\langle\rho(t)x,y\rangle$.

---

## D10. `New.lineStabilizer`

Explicit $w$, $i$. A subgroup $K_i\le GL_n(E_w)$. It is the image, under the inclusion $K_w\hookrightarrow GL_n(E_w)$, of $\mathrm{red}^{-1}(P)$. Here $P$ is the parabolic subgroup `parabolic` for the level function $j\mapsto(j\ne i)$.

## D11. `New.hyperplaneStabilizer`

Same construction, with the level function $j\mapsto(j=i)$. The result is $H_i\le GL_n(E_w)$.

## D12. `New.lineElement`

Explicit $w$, $i$. It is $\lambda=\mathrm{diagGL}(t)\in GL_n(E_w)$, where $t_j=\varpi$ if $j=i$ and $t_j=1$ otherwise.

## D13. `New.lineStabilizer_le_localIntGL`

$K_i\le K_w$. This holds because $K_i$ is a `map` along the subgroup inclusion.

## D14. `New.isOpen_lineStabilizer`

$K_i$ is an open subgroup.

Proof: use `Subgroup.isOpen_mono` with the open subgroup `localCongruence n w 0`. By `mem_localCongruence_zero`, an element $g$ of it lies in $K_w$ with $\mathrm{red}(g)=1$. Since $1$ lies in the parabolic, $g\in K_i$.

## D15. Instance `New.instCompactSpaceSubtypeGeneralLinearGroupLocFieldMemSubgroupLineStabilizer`

$K_i$ is a compact space.

Proof: $K_i$ is open, hence closed (D14). It lies in the compact set $K_w$ (`isCompact_localIntGL`, D13). A closed subset of a compact set is compact, and compactness of a set is equivalent to compactness of the subtype.

## D16. `New.isHeckeFunction_indicator_doubleCoset`

For explicit $t\in GL_n(E_w)$, the indicator (valued $1$ in $\mathbb C$) of the double coset $K_itK_i$ is a Hecke function for $K_i$. That is, `IsHeckeFunction K_i` holds.

Proof: `isHeckeFunction_doubleCoset`, using openness (D14) and the compactness instance (D15).

## D17. `New.coe_lineElement`

The underlying matrix of $\lambda$ is diagonal with entry $\varpi$ at $i$ and $1$ elsewhere. Proof: simplify using `coe_diagGL`.

## D18. `New.coe_lineElement_inv`

The underlying matrix of $\lambda^{-1}$ is diagonal with entry $\varpi^{-1}$ at $i$ and $1$ elsewhere. Proof: simplify, using inverses under `diagGL`.

From now on $w,i$ are implicit and $g,h\in GL_n(E_w)$, $k,l\in K_w$ are implicit variables.

## D19. `New.v_le_one_of_mem_localIntGL`

If $g\in K_w$ and $a,b\in n$, then $v(g_{ab})\le1$. This is the first component of `mem_intGL`.

## D20. `New.reduceGL_mul`

$\mathrm{red}(kl)=\mathrm{red}(k)\,\mathrm{red}(l)$ for $k,l\in K_w$. This is the homomorphism property.

## D21. `New.reduceGL_inv`

$\mathrm{red}(k^{-1})=\mathrm{red}(k)^{-1}$.

## D22. `New.coe_reduceGL`

The matrix of $\mathrm{red}(k)$ is the entrywise application of `residueOrZero` to the matrix of $k$.

Proof: entrywise, via `residueOrZero_coe`, since entries of $k$ are integral (D19).

## D23. `New.reduceGL_apply_eq_zero_iff`

For $a,b\in n$: $\mathrm{red}(k)_{ab}=0\iff v(k_{ab})<1$.

Proof: D22 and `residueOrZero_eq_zero` (zero iff $v\ne1$). Since $v\le1$, $v\neq1$ is equivalent to $v<1$.

## D24. `New.coe_mem_lineStabilizer`

For $k\in K_w$: $k\in K_i\iff \mathrm{red}(k)\in P$ (the parabolic for $j\mapsto(j\ne i)$). This follows from injectivity of the inclusion (`Subgroup.mem_map_iff_mem`).

## D25. `New.coe_mem_hyperplaneStabilizer`

For $k\in K_w$: $k\in H_i\iff\mathrm{red}(k)\in P'$ (the parabolic for $j\mapsto(j=i)$).

## D26. `New.mem_lineStabilizer`

$g\in K_i\iff g\in K_w$ and $v(g_{ji})<1$ for all $j\ne i$.

Proof: for $g\in K_w$ combine D24, `mem_parabolic_ne` (column $i$ vanishes off the diagonal) and D23. Membership $K_i\subseteq K_w$ is D13.

## D27. `New.mem_hyperplaneStabilizer`

$g\in H_i\iff g\in K_w$ and $v(g_{ij})<1$ for all $j\ne i$. Proof: as in D26, using D25 and `mem_parabolic_eq`.

## D28. `New.inv_mul_mem_lineStabilizer`

$k^{-1}l\in K_i\iff$ there is $c\in k_w$ with $\mathrm{col}_i(\mathrm{red}\,l)=c\cdot\mathrm{col}_i(\mathrm{red}\,k)$.

Proof: rewrite the coercions of the product and inverse, then use D24, D20, D21 and `inv_mul_mem_parabolic_ne`.

## D29. `New.mul_inv_mem_hyperplaneStabilizer`

$lk^{-1}\in H_i\iff$ there is $c\in k_w$ with $\mathrm{row}_i(\mathrm{red}\,l)=c\cdot\mathrm{row}_i(\mathrm{red}\,k)$. Proof: as D28, with D25 and `mul_inv_mem_parabolic_eq`.

## D30. `New.v_mul_uniformizer_lt_one_iff`

For $x\in E_w$: $v(x\varpi)<1\iff v(x)\le1$.

Proof: use `v_uniformizer_inv_mul_le_one_iff`, commute the product, and cancel $\varpi^{-1}\varpi$.

## D31. `New.v_uniformizer_lt_one`

$v(\varpi)<1$. Proof: D30 with $x=1$.

## D32. `New.forall_entries`

No finiteness assumption on $n$. Here $i\in n$ is explicit and $p$ is an implicit binary predicate on $n\times n$.

Hypotheses: $p(i,i)$; $p(i,j)$ for $j\ne i$; $p(j,i)$ for $j\ne i$; $p(a,b)$ for all $a,b\ne i$; and $a,b\in n$.

Conclusion: $p(a,b)$. Proof: case split on $a=i$ and $b=i$.

## D33. `New.conj_lineElement_mem_lineStabilizer_iff`

$\lambda^{-1}g\lambda\in K_i\iff g\in H_i$.

Proof: put $g'=\lambda^{-1}g\lambda$. Its entries are $g'_{ab}=\epsilon_a\,g_{ab}\,\delta_b$, with $\epsilon_a=\varpi^{-1}$ if $a=i$ (else $1$) and $\delta_b=\varpi$ if $b=i$ (else $1$).
1. By D30 and `v_uniformizer_inv_mul_le_one_iff`:
   - $v(g'_{ii})\le1\iff v(g_{ii})\le1$.
   - For $j\ne i$, $v(g'_{ij})\le1\iff v(g_{ij})<1$.
   - For $j\ne i$, $v(g'_{ji})<1\iff v(g_{ji})\le1$.
   - For $a,b\ne i$, $v(g'_{ab})\le1\iff v(g_{ab})\le1$.
2. $\det g'=\det g$.
3. By `mem_intGL_iff_det`, membership in $K_w$ means all entries are integral and $v(\det)=1$.
4. Using D26 and D27, in each direction integrality of all entries follows from the four cases via D32.

## D34. `New.liftMatrix`

For $M\in\mathrm{Mat}_n(k_w)$ ($w$ implicit), `liftMatrix M` $\in K_w$ is `Function.invFun` of the map $k\mapsto(\mathrm{red}\,k).1$, evaluated at $M$. It is a chosen preimage when one exists.

## D35. `New.reduceGL_liftMatrix`

Hypothesis: $\det M\ne0$. Conclusion: the matrix of $\mathrm{red}(\mathrm{liftMatrix}\,M)$ is $M$.

Proof: by `reduceGL_surjective` applied to the element of $GL_n(k_w)$ with matrix $M$, $M$ lies in the range of $k\mapsto(\mathrm{red}\,k).1$. Then `Function.invFun_eq` applies.

## D36. `New.reduceGL_liftMatrix_val`

For $g\in GL_n(k_w)$: $\mathrm{red}(\mathrm{liftMatrix}(g.1))=g$. This is D35 with $\det g\ne0$, followed by `Units.ext`.

## D37. `New.raiseCosetRep`

For $i\in n$ and $\xi:n\to k_w$: $\mathrm{liftMatrix}(\text{the identity with row }i\text{ replaced by }\xi)^{-1}\cdot\lambda$, an element of $GL_n(E_w)$.

## D38. `New.lowerCosetRep`

For $i\in n$ and $z:n\to k_w$: $\lambda^{-1}\cdot\mathrm{liftMatrix}(\text{the identity with column }i\text{ replaced by }z)$.

Implicit variables $\xi,z:n\to k_w$ are added.

## D39. `New.reduceGL_liftMatrix_updateRow`

Hypothesis: $\xi_i=1$.

Conclusion: the reduction of $\mathrm{liftMatrix}(\mathrm{updateRow}\,1\,i\,\xi)$ has matrix $\mathrm{updateRow}\,1\,i\,\xi$.

Proof: D35. The determinant of that matrix is $\xi_i=1$ (`det_updateRow_one`).

## D40. `New.reduceGL_liftMatrix_updateCol`

Hypothesis: $z_i=1$. Conclusion: the analogous statement for $\mathrm{updateCol}\,1\,i\,z$. Proof: as D39, with `det_updateCol_one`.

## D41. `New.col_reduceGL_liftMatrix_updateCol`

Hypothesis: $z_i=1$. Conclusion: column $i$ of the reduction of $\mathrm{liftMatrix}(\mathrm{updateCol}\,1\,i\,z)$ is $z$. Proof: from D40, entrywise.

## D42. `New.raiseCosetRep_mem_doubleCoset`

Hypothesis: $\xi_i=1$.

Conclusion: $\mathrm{raiseCosetRep}\ i\ \xi\in K_i\lambda K_i$.

Proof: let $b=\mathrm{liftMatrix}(\mathrm{updateRow}\,1\,i\,\xi)$. Its reduction has column $i$ zero off the diagonal (D39, `mem_parabolic_ne`), so $b\in K_i$ (D24). Then $\mathrm{raiseCosetRep}=b^{-1}\lambda\cdot1$.

## D43. `New.lowerCosetRep_mem_doubleCoset`

Hypothesis: $z_i=1$.

Conclusion: $\mathrm{lowerCosetRep}\ i\ z\in K_i\lambda^{-1}K_i$.

Proof: let $b=\mathrm{liftMatrix}(\mathrm{updateCol}\,1\,i\,z)$. By D40, `mem_parabolic_eq` and D25, $b\in H_i$. By D33, $\lambda^{-1}b\lambda\in K_i$. Then $\mathrm{lowerCosetRep}=(\lambda^{-1}b\lambda)\cdot\lambda^{-1}\cdot1$.

## D44. `New.eq_of_eq_smul_of_apply_eq_one`

No finiteness or decidability assumption. Here $z,z':n\to k_w$ and $c\in k_w$ are implicit.

Hypotheses: $z_i=1$, $z'_i=1$, $z'=c\cdot z$.

Conclusion: $z=z'$.

Proof: substitute $z'$. Evaluating at $i$ gives $c=1$.

## D45. `New.raiseCosetRep_inv_mul_mem_lineStabilizer_iff`

Hypothesis: $\xi_i=1$, with $k\in K_w$.

Conclusion: $(\mathrm{raiseCosetRep}\,i\,\xi)^{-1}(k^{-1}\lambda)\in K_i\iff\exists c\in k_w,\ \xi=c\cdot\mathrm{row}_i(\mathrm{red}\,k)$.

Proof: with $b$ as in D42, the element equals $\lambda^{-1}(bk^{-1})\lambda$. Apply D33, then D29, then D39 together with $\mathrm{row}_i(\mathrm{updateRow}\,1\,i\,\xi)=\xi$.

## D46. `New.lowerCosetRep_inv_mul_mem_lineStabilizer_iff`

Hypothesis: $z_i=1$, with $k\in K_w$.

Conclusion: $(\mathrm{lowerCosetRep}\,i\,z)^{-1}(\lambda^{-1}k)\in K_i\iff\exists c\in k_w,\ \mathrm{col}_i(\mathrm{red}\,k)=c\cdot z$.

Proof: the product simplifies to $b^{-1}k$ with $b$ as in D43. Apply D28 and D41.

---

## Section Operators

## D47. `New.lineHecke`

$\mathrm{lineHecke}\ w\ i=\mathrm{doubleCosetSum}(K_i,\lambda)\in\mathbb C[GL_n(E_w)]$.

## D48. `New.lineHeckeLower`

$\mathrm{doubleCosetSum}(K_i,\lambda^{-1})\in\mathbb C[GL_n(E_w)]$.

## D49. `New.sphericalMeanElement`

Explicit $n$ and $w$. The element of $\mathbb C[GL_n(E_w)]$
$$\frac1{|GL_n(k_w)|}\ \sum^{f}_{g\in GL_n(k_w)}\mathrm{single}\big(\mathrm{liftMatrix}(g.1),\,1\big),$$
where $|GL_n(k_w)|$ is the `Nat.card`.

After this, $w$ is implicit and an explicit $\rho$ is a representation of $GL_n(E_w)$ on $W$ over $\mathbb C$.

## D50. `New.lineRaise`

Explicit $i,\rho$. It is `heckeCoset ρ K_i λ`, an endomorphism of $W$.

## D51. `New.lineLower`

Same with $\lambda^{-1}$.

## D52. `New.sphericalMean`

$\rho.\mathrm{asAlgebraHom}(\mathrm{sphericalMeanElement}\ n\ w)\in\mathrm{End}_{\mathbb C}(W)$.

## D53. `New.lineTranslate`

For $i,\rho$, $y\in W$ and $z:n\to k_w$: $\rho(k_0)\,y$. Here $k_0\in K_w$ is `Function.invFun` of $k\mapsto\mathrm{col}_i(\mathrm{red}\,k)$ at $z$, viewed in $GL_n(E_w)$. This is a chosen element whose reduction has $i$-th column $z$, if one exists.

## D54. `New.asAlgebraHom_lineHecke`

$\rho.\mathrm{asAlgebraHom}(\mathrm{lineHecke}\ w\ i)=\mathrm{lineRaise}\ i\ \rho$.

Proof: D4, with finite coset support supplied by the first component of D16 for $t=\lambda$.

## D55. `New.asAlgebraHom_lineHeckeLower`

$\rho.\mathrm{asAlgebraHom}(\mathrm{lineHeckeLower}\ w\ i)=\mathrm{lineLower}\ i\ \rho$. Same proof with $t=\lambda^{-1}$.

## D56. `New.asAlgebraHom_sphericalMeanElement`

$\rho.\mathrm{asAlgebraHom}(\mathrm{sphericalMeanElement}\ n\ w)=\mathrm{sphericalMean}\ \rho$. This holds by definition.

---

## Section FixedVectors

## D57. `New.lineRaise_mem`

If $y\in W^{K_i}$ then $\mathrm{lineRaise}\ i\ \rho\ y\in W^{K_i}$. Proof: `IsHeckeFunction.heckeFun_mem` applied to D16.

## D58. `New.lineLower_mem`

The same for $\mathrm{lineLower}$, using D16 with $t=\lambda^{-1}$.

## D59. `New.lineTranslate_eq_apply_of_col_eq_smul`

Hypotheses: $y\in W^{K_i}$; $z\ne0$; $c\in k_w$ implicit; $k\in K_w$ with $\mathrm{col}_i(\mathrm{red}\,k)=c\cdot z$.

Conclusion: $\mathrm{lineTranslate}\ i\ \rho\ y\ z=\rho(k)y$.

Proof:
1. By `exists_col_eq` some invertible matrix over $k_w$ has $i$-th column $z$. By surjectivity of $\mathrm{red}$ it is $\mathrm{red}(l)$ for some $l\in K_w$. So the element $k_0$ used in D53 has $\mathrm{col}_i(\mathrm{red}\,k_0)=z$.
2. By D28, $k_0^{-1}k\in K_i$.
3. Apply D6.

## D60. `New.lineTranslate_eq_self`

Hypotheses: $y\in W^{K_i}$; $z\ne0$; $z_j=0$ for all $j\ne i$.

Conclusion: $\mathrm{lineTranslate}\ i\ \rho\ y\ z=y$.

Proof: $z=c\cdot e_i$ for some $c$ (`exists_eq_smul_single_iff`). The identity $k=1$ has $\mathrm{col}_i(\mathrm{red}\,1)=c^{-1}\cdot z$. Apply D59 with $k=1$, noting $\rho(1)=\mathrm{id}$.

## D61. `New.apply_lineTranslate`

Hypotheses: $y\in W^{K_i}$; $z\ne0$; $k\in K_w$.

Conclusion: $\rho(k)\,\mathrm{lineTranslate}\ i\ \rho\ y\ z=\mathrm{lineTranslate}\ i\ \rho\ y\ \big((\mathrm{red}\,k)z\big)$.

Proof: choose $l\in K_w$ with $\mathrm{col}_i(\mathrm{red}\,l)=z$. Then $(\mathrm{red}\,k)z\ne0$ since $\mathrm{red}\,k$ is invertible. The column $i$ of $\mathrm{red}(kl)$ is $(\mathrm{red}\,k)z$. Apply D59 twice, once for $l$ and once for $kl$, and use multiplicativity of $\rho$.

## D62. `New.apply_sum_lineTranslate`

Hypotheses: $y\in W^{K_i}$; $k\in K_w$; finsets $S,S'$ of vectors in $k_w^n$ with $0\notin S$; and for every $z$, $z\in S\iff(\mathrm{red}\,k)z\in S'$.

Conclusion: $\rho(k)\sum_{z\in S}\mathrm{lineTranslate}\ i\ \rho\ y\ z=\sum_{z\in S'}\mathrm{lineTranslate}\ i\ \rho\ y\ z$.

Proof: push $\rho(k)$ inside the sum and reindex by $z\mapsto(\mathrm{red}\,k)z$. This map is injective because the matrix is a unit, hence bijective on a finite type. Apply D61 termwise.

## D63. `New.apply_liftMatrix_eq`

Hypotheses: $y\in W^{K_i}$; $g\in GL_n(k_w)$ implicit; $\mathrm{red}(k)=g$.

Conclusion: $\rho(\mathrm{liftMatrix}(g.1))\,y=\rho(k)\,y$.

Proof: D6 combined with D28 (with $c=1$), using D36 and the hypothesis.

## D64. `New.sphericalMean_apply`

Assume $GL_n(k_w)$ is given a `Fintype` structure. For $x\in W$:
$$\mathrm{sphericalMean}\ \rho\ x=\frac1{|GL_n(k_w)|}\sum_{g\in GL_n(k_w)}\rho(\mathrm{liftMatrix}(g.1))\,x.$$
Proof: simplify, turning the finsum into a finite sum.

## D65. `New.sphericalMean_eq_self`

Hypothesis: $y\in W^{K_w}$. Conclusion: $\mathrm{sphericalMean}\ \rho\ y=y$.

Proof: a `Fintype` structure exists as the group is finite. By D64 and D5 every term equals $y$.

## D66. `New.sphericalMean_mem`

Hypothesis: $y\in W^{K_i}$. Conclusion: $\mathrm{sphericalMean}\ \rho\ y\in W^{K_w}$.

Proof: for $k\in K_w$ and $g\in GL_n(k_w)$, the reduction of $k\cdot\mathrm{liftMatrix}(g)$ is $\mathrm{red}(k)g$ (D20, D36). So by D63, $\rho(k)\rho(\mathrm{liftMatrix}\,g)y=\rho(\mathrm{liftMatrix}(\mathrm{red}(k)g))y$. Then use D64 and reindex the sum by left multiplication by $\mathrm{red}(k)$.

## D67. `New.sphericalMean_apply_translate`

Hypotheses: $y\in W^{K_i}$; $k\in K_w$.

Conclusion: $\mathrm{sphericalMean}\ \rho\,(\rho(k)y)=\mathrm{sphericalMean}\ \rho\ y$.

Proof: as in D66, but the reduction of $\mathrm{liftMatrix}(g)\,k$ is $g\,\mathrm{red}(k)$. Reindex by right multiplication.

## D68. `New.lineRaise_eq_sum`

Assumptions: $k_w$ has `Fintype` and `DecidableEq` structures. Hypothesis: $y\in W^{K_i}$.

Conclusion: $\mathrm{lineRaise}\ i\ \rho\ y=\sum_{\xi:\ \xi_i=1}\rho(\mathrm{raiseCosetRep}\ i\ \xi)\,y$.

Proof: apply D8 with the index set $\{\xi:\xi_i=1\}$ and $r=\mathrm{raiseCosetRep}\ i$.
- Membership in $K_i\lambda K_i$: D42.
- Injectivity: if $r(\xi)^{-1}r(\eta)\in K_i$, then D45 (with $k=\mathrm{liftMatrix}(\mathrm{updateRow}\,1\,i\,\eta)$) gives $\xi=c\cdot\mathrm{row}_i$ of its reduction. By D39 this equals $c\cdot\eta$. D44 gives $\xi=\eta$.
- Covering: for $j\in K_i$ write $j=k^{-1}$ with $k\in K_i\cap K_w$. The corner $(\mathrm{red}\,k)_{ii}\ne0$ (`diag_ne_zero_of_col`). Take $\xi=(\mathrm{red}\,k)_{ii}^{-1}\cdot\mathrm{row}_i(\mathrm{red}\,k)$. Then $\xi_i=1$, and D45 applies.

## D69. `New.lineLower_eq_sum`

Same assumptions. Conclusion: $\mathrm{lineLower}\ i\ \rho\ y=\sum_{z:\ z_i=1}\rho(\mathrm{lowerCosetRep}\ i\ z)\,y$.

Proof: apply D8 with D43 and D46.
- Injectivity uses D41 and D44.
- Covering: for $j\in K_i$, D33 gives $\lambda j\lambda^{-1}\in H_i$. So $j\lambda^{-1}=\lambda^{-1}k$ with $k\in H_i\cap K_w$. The corner $(\mathrm{red}\,k)_{ii}\ne0$ (`diag_ne_zero_of_row`). Take $z=(\mathrm{red}\,k)_{ii}^{-1}\cdot\mathrm{col}_i(\mathrm{red}\,k)$ and apply D46.

## D70. `New.raiseCosetRep_apply_lineLower`

Assumptions: $k_w$ finite with decidable equality. Hypotheses: $y\in W^{K_i}$; $\xi_i=1$.

Conclusion: $\rho(\mathrm{raiseCosetRep}\,i\,\xi)\,\mathrm{lineLower}\ i\ \rho\ y=\sum_{z:\ \xi\cdot z=1}\mathrm{lineTranslate}\ i\ \rho\ y\ z$, where $\xi\cdot z$ is the dot product.

Proof: let $b=\mathrm{liftMatrix}(\mathrm{updateRow}\,1\,i\,\xi)$.
1. Show $\rho(\lambda)\,\mathrm{lineLower}\,y=\sum_{z_i=1}\mathrm{lineTranslate}\,y\,z$. Use D69. For each term, the column $i$ of the reduction of $\mathrm{liftMatrix}(\mathrm{updateCol}\,1\,i\,z)$ is $1\cdot z$ (D41), and $z\ne0$. So D59 gives $\mathrm{lineTranslate}\,y\,z=\rho(\mathrm{liftMatrix}(\ldots))y$, and $\lambda\cdot\lambda^{-1}g=g$.
2. Show $\rho(b)\sum_{\xi\cdot z=1}\mathrm{lineTranslate}\,y\,z=\sum_{z_i=1}\mathrm{lineTranslate}\,y\,z$. Use D62 with $S=\{\xi\cdot z=1\}$ and $S'=\{z_i=1\}$. By D39, $(\mathrm{red}\,b)z=(\mathrm{updateRow}\,1\,i\,\xi)z$ has $i$-th coordinate $\xi\cdot z$ and the other coordinates of $z$.
3. Write $\rho(b^{-1}\lambda)=\rho(b^{-1})\rho(\lambda)$, insert steps 1 and 2, and use $\rho(b^{-1})\rho(b)=\mathrm{id}$.

## D71. `New.sum_lineTranslate`

Same assumptions. Hypothesis: $y\in W^{K_i}$.

Conclusion: $\sum_{z\ne0}\mathrm{lineTranslate}\ i\ \rho\ y\ z=(q^{|n|}-1)\cdot\mathrm{sphericalMean}\ \rho\ y$, where $q=w.q$.

Proof:
1. The sum $\sigma$ lies in $W^{K_w}$. Apply D62 with $S=S'=\{z\ne0\}$, which is preserved by invertible matrices.
2. For each $z$, $\mathrm{sphericalMean}(\mathrm{lineTranslate}\,y\,z)=\mathrm{sphericalMean}\,y$ (D67).
3. The number of nonzero $z$ is $|k_w|^{|n|}-1=q^{|n|}-1$ (`card_ResField`, `Fintype.card_fun`).
4. By D65, $\sigma=\mathrm{sphericalMean}(\sigma)$. Push $\mathrm{sphericalMean}$ through the sum and use steps 2 and 3.

## D72. `New.lineRaise_lineLower`

Hypothesis: $y\in W^{K_i}$.

Conclusion:
$$\mathrm{lineRaise}\ i\ \rho\,(\mathrm{lineLower}\ i\ \rho\ y)=q^{\,|n|-2}\Big(y+(q^{|n|}-1)\,\mathrm{sphericalMean}\ \rho\ y\Big),$$
where $q=w.q$ is viewed in $\mathbb C$. The exponent $|n|-2$ is an integer, so a negative exponent is allowed.

Proof: a chain of equalities, working with a `Fintype` structure on $k_w$.
1. Apply D68 to $\mathrm{lineLower}\,y$, which lies in $W^{K_i}$ by D58. Then D70 turns it into $\sum_{\xi_i=1}\sum_{\xi\cdot z=1}\mathrm{lineTranslate}\,y\,z$.
2. Apply `sum_sum_dotProduct_eq_one_eq_smul`. Its hypothesis, that $\mathrm{lineTranslate}\,y\,z=y$ for nonzero $z$ supported on the line $i$, is D60. With `card_ResField`, this gives $q^{|n|-2}\big(y+\sum_{z\ne0}\mathrm{lineTranslate}\,y\,z\big)$.
3. Apply D71.

---

## Section LineOperators

## D73. `New.inner_lineRaise`

Setting: $W$ is a normed additive commutative group with a complex inner product, and $\rho$ is a representation of $GL_n(E_w)$.

Hypotheses: $\rho$ is unitary; $x,y\in W^{K_i}$.

Conclusion: $\langle\mathrm{lineRaise}\ i\ \rho\ x,\ y\rangle=\langle x,\ \mathrm{lineLower}\ i\ \rho\ y\rangle$.

Proof: work with a `Fintype` structure on $k_w$.
1. $\langle\rho(\lambda)x,y\rangle=\langle x,\rho(\lambda^{-1})y\rangle$, by unitarity and $\rho(\lambda)\rho(\lambda^{-1})=\mathrm{id}$.
2. By D68 and D9 (with D42), $\langle\mathrm{lineRaise}\,x,y\rangle=\#\{\xi:\xi_i=1\}\cdot\langle\rho(\lambda)x,y\rangle$.
3. By D69 and D9 (with D43, roles of $x,y$ swapped), $\langle\mathrm{lineLower}\,y,x\rangle=\#\{z:z_i=1\}\cdot\langle\rho(\lambda^{-1})y,x\rangle$.
4. Conclude with conjugate symmetry of the inner product. The two cardinalities are equal because the sets are the same.

Further implicit variables: $g,h\in GL_n(E_w)$.

## D74. `New.KeepsLineMod` (structure, a proposition)

Explicit parameters: $i\in n$ and $g\in GL_n(E_w)$. Fields, in order:
- `v_le_one`: $v(g_{ab})\le1$ for all $a,b$.
- `keepsLine`: `KeepsLine i` holds for the matrix obtained from $g$ by entrywise `residueOrZero`. That is, column $i$ of this matrix vanishes off the diagonal, and the principal block on indices $\ne i$ has nonzero determinant.

## D75. `New.KeepsLineMod.mul`

If $g$ and $h$ satisfy `KeepsLineMod i`, then so does $gh$.

Proof: integrality follows from `v_matrix_mul_le`, with bound $1\cdot1=1$. For `keepsLine`, `map_residueOrZero_mul` identifies the reduction of $gh$ with the product of the reductions. Then `KeepsLine.mul` applies.

## D76. `New.KeepsLineMod.residue_mul_apply_self`

For $g,h$ both `KeepsLineMod i`: $\mathrm{residueOrZero}((gh)_{ii})=\mathrm{residueOrZero}(g_{ii})\cdot\mathrm{residueOrZero}(h_{ii})$.

Proof: by `map_residueOrZero_mul` the left side is the $(i,i)$ entry of the product of the reductions. `KeepsLine.mul_apply_self` splits it.

## D77. `New.keepsLineMod_of_mem`

If $g\in K_i$ then `KeepsLineMod i g`.

Proof: integrality from D13 and D19. For the second field, rewrite via D22 and apply `keepsLine_of_mem_parabolic` with D24.

## D78. `New.keepsLineMod_lineElement`

`KeepsLineMod i λ`.

Proof: entries are $\varpi$ (valuation $<1$, D31), $1$ or $0$ (D17). The reduction is diagonal, since $\mathrm{residueOrZero}(0)=0$ and $\mathrm{residueOrZero}(1)=1$, so column $i$ vanishes off the diagonal. The block on indices $\ne i$ is the identity, with determinant $1$.

## D79. `New.keepsLineMod_of_mem_doubleCoset`

Hypothesis: $g\in K_i\lambda K_i$.

Conclusion: `KeepsLineMod i g` and $\mathrm{residueOrZero}(g_{ii})=0$.

Proof: write $g=j\lambda j'$ with $j,j'\in K_i$. D75 with D77 and D78 gives `KeepsLineMod`. The corner of $\lambda$ reduces to $0$, because $v(\varpi)\ne1$ (`residueOrZero_eq_zero`). Apply D76 twice, so the product of corners is $0$.

## D80. `New.spanOn_mono`

For a group $G$ in `Type` and sets $D\subseteq D'$: $\mathrm{spanOn}\ \mathbb C\ D\le\mathrm{spanOn}\ \mathbb C\ D'$. Proof: `Submodule.span_mono` with `Set.image_mono`.

## D81. `New.lineHecke_pow_mem_spanOn`

Explicit $w$, $i$; $m\in\mathbb N$ implicit.

Hypothesis: $0<m$.

Conclusion: $\mathrm{lineHecke}\ w\ i^{\,m}\in\mathrm{spanOn}\ \mathbb C\ T$, where $T$ is the set of $g\in GL_n(E_w)$ such that for every $k\in K_i$, `HasSimpleZero (g*k)` holds. That is, $gk$ has integral entries and $0$ is a root of multiplicity exactly one of the characteristic polynomial of its reduction.

Proof: let $D=\{g:\ \mathrm{KeepsLineMod}\ i\ g\ \text{and}\ \mathrm{residueOrZero}(g_{ii})=0\}$.
1. $\mathrm{lineHecke}\in\mathrm{spanOn}\ D$: combine D3, with finiteness from D16, and D80, using D79 for $K_i\lambda K_i\subseteq D$.
2. If $g\in D$ and $h$ satisfies `KeepsLineMod i`, then $gh\in D$, by D75 and D76 (the corner is $0\cdot\_=0$).
3. By induction on $m\ge1$, $\mathrm{lineHecke}^m\in\mathrm{spanOn}\ D$. The base case $m=1$ is step 1. The step uses `pow_succ` and `spanOn.mul`, with $D,D,D$ as the three sets. The closure hypothesis follows from step 2, since a member of $D$ satisfies `KeepsLineMod`.
4. Finally $D\subseteq T$. For $g\in D$ and $k\in K_i$, step 2 with D77 gives $gk\in D$. Hence its entries are integral and its reduction has `KeepsLine` structure with zero corner. `KeepsLine.rootMultiplicity_charpoly` then says $0$ is a simple root of the characteristic polynomial of the reduction. This is `HasSimpleZero (g*k)`. Conclude with D80.
