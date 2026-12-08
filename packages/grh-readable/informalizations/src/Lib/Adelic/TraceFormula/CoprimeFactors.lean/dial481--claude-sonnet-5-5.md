---
module: "src/Lib/Adelic/TraceFormula/CoprimeFactors.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c961db2b90c724df61b5f0ccd2c56c170e34f1ac18482b650caaf55793aeaaf9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 49, "undecided": 18, "verified": 15, "wrong": 16}
---

# Account of the module (namespace `New`)

## Setting

- Everything lives in the namespace `New`. The namespaces `NumberField`, `Polynomial`, `Matrix`, `Topology`, `Filter`, `Pointwise`, `Multiplicative` and `MeasureTheory` are open.
- $GL_n(R)$ is the unit group of the matrix ring $M_n(R)$. For $g\in GL_n(R)$, write $\bar g$ for its underlying matrix.
- "Semiconjugacy $a:x\to y$" means $ax=ya$.
- "Idempotent" means $e^2=e$.
- For a subring $O\subseteq k$, $M_n(O)$ denotes the matrices with all entries in $O$.
- $\chi_y$ is the characteristic polynomial. $p(y)$ is a polynomial $p$ evaluated at a matrix $y$.
- $\mathrm{rad}_\varepsilon$ denotes `radicalHom`, a homomorphism from the additive group of $M_n(k)$ into $GL_n(k)$. Its range is "the radical range". It is given by $Y\mapsto 1+\varepsilon Y(1-\varepsilon)$, as in the reference material.
- Only `atSplitContinuous` (D30) is declared `noncomputable`. Nothing else is marked.

**Section Levi.**
- The variables are $n,k$ in `Type` (not an arbitrary universe), with `Fintype n`, `DecidableEq n`, `CommRing k`.
- There is an implicit matrix $\varepsilon\in M_n(k)$ and an implicit subring $O\subseteq k$.
- $\varepsilon$ is made explicit in D1. $O$ is an explicit argument in D7.

**Section ColumnSpace.** The variables are $n,k$ in `Type`, `Fintype n`, `DecidableEq n`, `CommRing k`, and implicit matrices $a,b\in M_n(k)$.

**Section Projector.**
- The variables are $n,F$ in `Type`, `Fintype n`, `DecidableEq n`, and $F$ a field.
- From D23 on there are also implicit polynomials $A,B,u,v\in F[X]$ and an implicit matrix $y\in M_n(F)$.

**Section Topology.** The variables are $n,F$ in `Type`, `Fintype n`, `DecidableEq n`. Matrices carry the product topology.

**Section Place.**
- The variables are $E,n$ in `Type`, with $E$ a number field that is a CM field, `Fintype n`, `DecidableEq n`.
- There is an implicit finite place $w$ of $E$ and an explicit hypothesis $hw$ that $w$ is split. $hw$ appears as an argument only in declarations that use it.
- The namespace `New.TestFunction` is open.
- After D38 there are implicit polynomials $A,B,u,v$ over the local field $E_w$.
- D42, D44 and D45 omit the CM hypothesis.

---

## D1. `New.blockDiagonalGroup`

Definition. For an explicit matrix $\varepsilon\in M_n(k)$, it is the subgroup of $GL_n(k)$ of those $h$ with $\bar h\varepsilon=\varepsilon\bar h$. The identity, products and inverses lie in it because commuting elements are closed under these operations.

## D2. `New.mem_blockDiagonalGroup`

For $h\in GL_n(k)$: $h\in\texttt{blockDiagonalGroup}(\varepsilon)\iff \bar h\varepsilon=\varepsilon\bar h$. This is true by definition.

## D3. `New.mem_range_radicalHom`

Hypotheses: $\varepsilon$ idempotent, $u\in GL_n(k)$.
Conclusion: $u$ is in the range of $\mathrm{rad}_\varepsilon$ iff $\bar u-1\in$ `upperBlocks`$(\varepsilon)$, i.e. $\varepsilon(\bar u-1)=\bar u-1$ and $(\bar u-1)\varepsilon=0$.

Proof.
- (⇒) If $u=\mathrm{rad}_\varepsilon(Y)$ then $\bar u-1=\varepsilon Y(1-\varepsilon)$. This lies in `upperBlocks` by `mul_mul_one_sub_mem_upperBlocks`.
- (⇐) Take the preimage $\bar u-1$. By `coe_radicalHom_of_mem` its image has matrix $1+(\bar u-1)=\bar u$.

## D4. `New.conj_mem_range_radicalHom`

Hypotheses: $\varepsilon$ idempotent, $h,u\in GL_n(k)$, $h$ block diagonal for $\varepsilon$, $u$ in the radical range.
Conclusion: $h^{-1}uh$ is in the radical range.

Proof.
- For any block-diagonal $g$ one has $\varepsilon(\bar g\varepsilon)=\bar g\varepsilon$, from commutation and idempotence.
- Also $\overline{h^{-1}uh}-1=\bar h^{-1}(\bar u-1)\bar h$.
- By D3, $\bar u-1$ lies in `upperBlocks`. Multiplying on the left by $\bar h^{-1}$ (`mul_mem_upperBlocks_left`) and on the right by $\bar h$ (`mul_mem_upperBlocks_right`) keeps it there.
- Conclude by D3.

## D5. `New.diagonal_blocks_mul_radical`

Hypotheses: $\varepsilon$ idempotent, $h$ block diagonal, $u$ in the radical range.
Conclusion: $\varepsilon\,\overline{hu}\,\varepsilon+(1-\varepsilon)\,\overline{hu}\,(1-\varepsilon)=\bar h$.

Proof.
- By D3, $\varepsilon(\bar u-1)=\bar u-1$ and $(\bar u-1)\varepsilon=0$, so $\bar u\varepsilon=\varepsilon$.
- Commutation gives $\varepsilon\bar h\bar u\varepsilon=\bar h\varepsilon$ and $(1-\varepsilon)\bar h\bar u=\bar h(1-\varepsilon)$.
- With idempotence of $\varepsilon$ and $1-\varepsilon$, the sum is $\bar h\varepsilon+\bar h(1-\varepsilon)=\bar h$.

## D6. `New.mem_intGL_of_mul_radical`

Hypotheses: $\varepsilon$ idempotent with $\varepsilon\in M_n(O)$; $h,u\in GL_n(k)$ with $h$ block diagonal and $u$ in the radical range; $hu\in GL_n(O)$ (that is, `intGL n O`).
Conclusion: $h\in GL_n(O)$.

Proof.
- Claim: if $g$ is block diagonal, $v$ is in the radical range, and $\overline{gv}$ has entries in $O$, then $\bar g$ has entries in $O$. By D5, $\bar g$ is a sum of products of $\overline{gv}$ with $\varepsilon$ and $1-\varepsilon$. Both $\varepsilon$ and $1-\varepsilon$ have entries in $O$, and $M_n(O)$ is closed under sums and products.
- Apply the claim to $(h,u)$.
- Next, $(hu)^{-1}=h^{-1}\cdot(h\,u^{-1}h^{-1})$. The second factor is in the radical range by D4 (applied to $h^{-1}$ and $u^{-1}$). The inverse of $hu$ has entries in $O$, so the claim applies to $h^{-1}$.
- Conclude by `mem_intGL`.

## D7. `New.iwasawaSet`

Definition. Parameters: $\varepsilon$ idempotent (hypothesis, explicit) and a subring $O\subseteq k$ (explicit). The set is the pointwise product $GL_n(O)\cdot\mathrm{range}(\mathrm{rad}_\varepsilon)\subseteq GL_n(k)$, i.e. all $au$ with $a\in GL_n(O)$ and $u$ in the radical range.

## D8. `New.mul_radical_mem_iwasawaSet_iff`

Hypotheses: $\varepsilon$ idempotent; $g,m\in GL_n(k)$ with $m$ in the radical range.
Conclusion: $gm\in$ Iwasawa set $\iff g\in$ Iwasawa set.

Proof.
- (⇒) If $gm=au$, then $g=a(um^{-1})$ and $um^{-1}$ is in the range.
- (⇐) If $g=au$, then $gm=a(um)$ and $um$ is in the range.

## D9. `New.mul_mem_iwasawaSet_iff`

Hypotheses: $\varepsilon$ idempotent, $\varepsilon\in M_n(O)$, $g$ in the Iwasawa set, $h$ block diagonal.
Conclusion: $gh$ is in the Iwasawa set iff $h\in GL_n(O)$.

Proof. Write $g=au$. By D4, $h^{-1}uh$ is in the radical range.
- (⇐) $gh=(ah)(h^{-1}uh)$.
- (⇒) Suppose $auh=a'u'$. Then $h\cdot(h^{-1}uh\,u'^{-1})=a^{-1}a'\in GL_n(O)$. The second factor on the left is in the radical range. Apply D6.

## D10. `New.semiconjBy_radicalHom_sub`

Hypotheses: $\varepsilon$ idempotent; a matrix $e$ with $\varepsilon e=e$ and $e\varepsilon=\varepsilon$.
Conclusion: with $R=\overline{\mathrm{rad}_\varepsilon(\varepsilon-e)}$, one has $R\varepsilon=eR$.

Proof.
- $\varepsilon-e$ lies in `upperBlocks`: $\varepsilon(\varepsilon-e)=\varepsilon-e$ and $(\varepsilon-e)\varepsilon=0$.
- Also $e^2=e$.
- $R\varepsilon=\varepsilon$ by `coe_radicalHom_mul_idempotent`.
- $eR=e(1+\varepsilon-e)=e+\varepsilon-e=\varepsilon$, using `coe_radicalHom_of_mem`.

## D11. `New.radicalHom_sub_eq`

Hypotheses: $\varepsilon$ idempotent; $u$ in the radical range; a matrix $e$ with $\bar u\varepsilon=e\bar u$.
Conclusion: $\mathrm{rad}_\varepsilon(\varepsilon-e)=u$.

Proof.
- From D3, $\varepsilon(\bar u-1)=\bar u-1$ and $(\bar u-1)\varepsilon=0$. Hence $\bar u\varepsilon=\varepsilon$ and $(\bar u-1)^2=0$ (`mul_eq_zero_of_mem_upperBlocks`).
- A noncommutative ring identity combining these relations with the semiconjugacy, followed by cancelling the unit $\bar u$ on the right, gives $\varepsilon-e=\bar u-1$.
- Conclude by `coe_radicalHom_of_mem`.

---

## D12. `New.columnSpace`

Definition. For $a\in M_n(k)$, it is the set $\{aM: M\in M_n(k)\}$.

## D13. `New.columnSpace_eq_smul`

Hypotheses: $g,u\in GL_n(k)$ with $a\bar u=\bar g b$.
Conclusion: columnSpace$(a)=g\cdot$columnSpace$(b)$, where $g$ acts by pointwise left multiplication.

Proof, by double inclusion.
- $aN=\bar g\,(b\,\bar u^{-1}N)$, since $a=\bar g b\bar u^{-1}$.
- Conversely $\bar g bN=a(\bar uN)$.

## D14. `New.mul_eq_of_columnSpace_eq`

Hypotheses: $a$ idempotent; columnSpace$(b)=$ columnSpace$(a)$.
Conclusion: $ab=b$.

Proof. Since $b=b\cdot1$ is in columnSpace$(b)$, it lies in columnSpace$(a)$. So $b=aM$ for some $M$. Then $ab=a^2M=aM=b$.

## D15. `New.columnSpace_coordProjector_map`

For a finset $T\subseteq n$ and a permutation $\sigma$ of $n$ (ring $k$ implicit):
columnSpace(coordProjector$(\sigma(T))$) $=P_\sigma\cdot$columnSpace(coordProjector$(T)$), where $P_\sigma$ is `permGL` $\sigma$.

Proof. A coordinatewise check gives $\mathrm{coordProjector}(\sigma T)\,\bar P_\sigma=\bar P_\sigma\,\mathrm{coordProjector}(T)$. Apply D13 with $g=u=P_\sigma$.

---

## D16. `New.isConj_mul_self_of_mem_range_radicalHom`

Hypotheses: $F$ a field of characteristic zero; $\varepsilon\in M_n(F)$ idempotent; $m\in GL_n(F)$ in the radical range.
Conclusion: $m$ and $m\cdot m$ are conjugate in $GL_n(F)$.

Proof.
- $1+\varepsilon$ is invertible with inverse $1-\tfrac12\varepsilon$.
- By D3, $\varepsilon(\bar m-1)=\bar m-1$ and $(\bar m-1)\varepsilon=0$, and then $(\bar m-1)^2=0$.
- A noncommutative linear combination gives $(1+\varepsilon)\bar m=\bar m^2(1+\varepsilon)$. So $m^2=(1+\varepsilon)m(1+\varepsilon)^{-1}$.

## D17. `New.columnSpace_diagonal`

Hypotheses: $d:n\to F$ and a finset $T$ with $i\in T\iff d_i\ne0$.
Conclusion: columnSpace(diagonal $d$) $=$ columnSpace(coordProjector $T$).

Proof. Let $t_i=d_i$ if $d_i\neq0$ and $t_i=1$ otherwise, a family of units. Then $\mathrm{coordProjector}(T)\cdot\mathrm{diag}(t)=\mathrm{diag}(d)$, checked coordinatewise. Apply D13 with $g=1$ and $u=$ `diagGL` $t$.

## D18. `New.exists_columnSpace_eq_smul_coordProjector`

Hypotheses: $O\subseteq F$ an (implicit) subring that is a valuation pair; $e\in M_n(F)$; a finset $T$ with $|T|=\mathrm{rank}(e)$.
Conclusion: there is $a\in GL_n(O)$ with columnSpace$(e)=a\cdot$columnSpace(coordProjector $T$).

Proof.
- The Smith normal form for valuation pairs gives $e=a\,\mathrm{diag}(d)\,b$ with $a,b\in GL_n(O)$.
- Rank is unchanged by invertible factors, so $|T|=\#\{i:d_i\ne0\}$.
- Choose a permutation $\sigma$ with $\sigma(T)=\{i:d_i\ne0\}$.
- Take $a\cdot P_\sigma$, which lies in $GL_n(O)$ by `permGL_mem_intGL`.
- Chain: D13 (with $u=b^{-1}$) gives columnSpace$(e)=a\cdot$columnSpace(diag $d$). Then D17 and D15 give the rest, and the action is composed via `mul_smul`.

## D19. `New.rank_coordProjector`

For a finset $T$ of $n$, the rank of coordProjector $T$ over $F$ is $|T|$. This follows from the rank of a diagonal matrix.

## D20. `New.exists_mem_iwasawaSet_semiconjBy`

Hypotheses: $O\subseteq F$ an (implicit) valuation-pair subring; $e\in M_n(F)$ idempotent; a finset $T$ with $|T|=\mathrm{rank}(e)$.
Conclusion: there is $g$ in the Iwasawa set for $P_T=$ coordProjector $T$ and $O$ with $\bar g\,P_T=e\,\bar g$.

Proof.
- Take $a$ from D18 and put $e'=a^{-1}ea$. Then $ae'=ea$ and $e'$ is idempotent.
- By D13 (with $a^{-1}$), D18, and `inv_smul_smul`, columnSpace$(e')=$ columnSpace$(P_T)$.
- D14 then gives $P_Te'=e'$ and $e'P_T=P_T$.
- Let $g=a\cdot\mathrm{rad}_{P_T}(P_T-e')$. It lies in the Iwasawa set.
- D10 gives $\overline{\mathrm{rad}}P_T=e'\overline{\mathrm{rad}}$. Composing with $a$ gives the result.

## D21. `New.exists_mul_mem_iwasawaSet`

Hypotheses: $O$ a valuation-pair subring of $F$; a finset $T$; $g\in GL_n(F)$.
Conclusion: there is $h$ block diagonal for $P_T$ with $gh$ in the Iwasawa set of $P_T$ and $O$.

Proof.
- Put $e=\bar gP_T\bar g^{-1}$. It is idempotent and $\bar gP_T=e\bar g$.
- Its rank is $|T|$, by D19 and invariance of rank under invertible factors.
- D20 gives $u$ in the Iwasawa set with $\bar uP_T=e\bar u$.
- Take $h=g^{-1}u$. It commutes with $P_T$, and $gh=u$.

---

## D22. `New.trace_aeval_eq_sum_roots`

Hypotheses: $F$ algebraically closed, $y\in M_n(F)$, $p\in F[X]$.
Conclusion: $\mathrm{tr}\,p(y)=\sum p(r)$, the sum over the multiset of roots $r$ of $\chi_y$.

Proof. Induction on $p$ via `Polynomial.induction_on'`. Additivity handles sums. For a monomial $cX^m$, use `trace_pow_eq_sum_roots` and pull out the scalar.

## D23. `New.isIdempotentElem_aeval_of_charpoly_eq`

Hypotheses: $uA+vB=1$ in $F[X]$; $\chi_y=AB$.
Conclusion: $(vB)(y)$ is idempotent.

Proof. In $F[X]$, $(vB)^2=vB-uv\chi_y$, using $vB(uA+vB)=vB$ and $\chi_y=AB$. Apply evaluation at $y$. The term $\chi_y(y)$ vanishes by Cayley–Hamilton.

## D24. `New.trace_aeval_eq_natDegree`

Same hypotheses as D23.
Conclusion: $\mathrm{tr}\,(vB)(y)=\deg A$, as an element of $F$.

Proof. Pass to the algebraic closure via $f:F\to\overline F$.
- By `map_aeval_matrix`, D22, `charpoly_map`, and the roots of a product, $f(\mathrm{tr})$ is the sum of $(vB)(r)$ over the roots of $AB$.
- At a root of $A$, $vB=1-uA$ takes the value $1$. At a root of $B$, $vB$ takes the value $0$.
- So the sum is the number of roots of $A$, which is $\deg A$ since $\overline F$ is algebraically closed.
- Injectivity of $f$ finishes.

## D25. `New.rank_aeval_eq_natDegree`

Hypotheses: $F$ of characteristic zero; $uA+vB=1$; $\chi_y=AB$.
Conclusion: $\mathrm{rank}\,(vB)(y)=\deg A$.

Proof. Cast to $F$, which is injective on $\mathbb N$ in characteristic zero. The trace of an idempotent equals its rank (`trace_eq_rank_of_isIdempotentElem`, with idempotence from D23). Apply D24.

## D26. `New.exists_finset_card_eq_natDegree`

Hypotheses: $A$ and $B$ non-units; $\chi_y=AB$.
Conclusion: there is a finset $T\subseteq n$ with $T\ne\emptyset$, $T\neq$ univ, and $|T|=\deg A$.

Proof.
- $\chi_y$ is monic, so $A,B\ne0$.
- Nonzero non-units have positive degree.
- $\deg A+\deg B=\deg\chi_y=|n|$.
- Choose a subset of the full finset with $\deg A$ elements. Since $0<\deg A<|n|$ it is neither empty nor everything.

---

## D27. `New.isClosed_setOf_charpoly_eq`

Hypotheses: $F$ a commutative topological ring that is Hausdorff; $P\in F[X]$.
Conclusion: $\{M\in M_n(F):\chi_M=P\}$ is closed.

Proof.
- The $i$-th coefficient of $\chi_M$ is the evaluation, at the entries of $M$, of the $i$-th coefficient of the universal characteristic polynomial (`charpoly.univ_coeff_eval₂Hom`). It is continuous in $M$.
- The set is the intersection over $i$ of closed sets where the $i$-th coefficient equals that of $P$.

## D28. `New.isOpenEmbedding_coe_generalLinearGroup`

Hypothesis: $F$ a complete normed field.
Conclusion: $g\mapsto\bar g$ from $GL_n(F)$ to $M_n(F)$ is an open embedding.

Proof. The matrix space is complete (`Pi.complete`), with the uniformity of the operator-norm metric, which is locally in scope. Apply `Units.isOpenEmbedding_val`.

## D29. `New.eventually_exists_semiconjBy_of_isIdempotentElem`

Hypotheses: $F$ a complete normed field; a type $Y$ in `Type` with a filter $l$; a family $e:Y\to M_n(F)$; a matrix $e_0$; $e\to e_0$ along $l$; $e_0$ idempotent; $e(y)$ is idempotent eventually along $l$; a set $O\subseteq GL_n(F)$ that is a neighbourhood of $1$.
Conclusion: eventually along $l$ there is $g\in O$ with $\bar g e_0=e(y)\bar g$.

Proof.
- Using $e_0^2=e_0$ and $(1-e_0)^2=1-e_0$, the matrix $e(y)e_0+(1-e(y))(1-e_0)$ tends to $1$.
- By D28 the image of $O$ in matrices is a neighbourhood of $1$. So eventually this matrix equals $\bar g$ for some $g\in O$, while $e(y)$ is idempotent.
- For such $g$: $\bar ge_0=e(y)e_0$ and $e(y)\bar g=e(y)e_0$. The first uses $e_0(1-e_0)=0$ and the second uses $e(y)(1-e(y))=0$.

---

## D30. `New.atSplitContinuous` (noncomputable)

Definition. With $hw$ explicit, it is the continuous group homomorphism $GL_n(E_w)\to G_f$ (where $G_f=$ `Gf E n`) whose underlying homomorphism is `ofSplitPlace` $hw$, with continuity given by `continuous_ofSplitPlace`.

## D31. `New.atSplitContinuous_apply`

For $g\in GL_n(E_w)$, `atSplitContinuous hw` applied to $g$ equals `ofSplitPlace hw` applied to $g$. This holds by definition.

## D32. `New.ofSplitPlace_conj_eq_mul`

Write $\iota$ for `ofSplitPlace hw`. Hypotheses: $y\in G_f$; $a,b\in GL_n(E_w)$; with $g=$ the component of $y$ at $w$, $a(gb)=ga$.
Conclusion: $\iota(a)^{-1}\,y\,\iota(a)=y\,\iota(b)$.

Proof.
- Let $c=y\,\iota(g)^{-1}$. Its component at $w$ is $1$ (`atPlace_ofSplitPlace`), so it lies in `Gf.trivialOn n {w}`.
- By `Gf.commute_supportedOn_trivialOn`, $c$ commutes with $\iota(a^{-1})$, which lies in the group supported on $\{w\}$.
- $y=c\,\iota(g)$, so the left side equals $c\,\iota(a^{-1}ga)$.
- The hypothesis gives $a^{-1}ga=gb$. So the left side is $c\,\iota(g)\iota(b)=y\,\iota(b)$.

## D33. `New.charpolyLocus`

Definition. The argument $n$ is explicit, and $P\in E_w[X]$. It is the set of $y\in G_f$ whose component at $w$, viewed as a matrix over $E_w$, has characteristic polynomial $P$.

## D34. `New.mem_charpolyLocus`

$y\in$ charpolyLocus$(n,P)\iff\chi_{y_w}=P$. This holds by definition.

## D35. `New.blockLocus`

Definition. The argument $n$ is explicit, then $P,p\in E_w[X]$ and $\varepsilon\in M_n(E_w)$. It is the set of $y\in$ charpolyLocus$(n,P)$ with $p(\bar y_w)=\varepsilon$, where $\bar y_w$ is the matrix of the component at $w$.

## D36. `New.semiconjBy_aeval_atPlace_conj`

Hypotheses: $g\in GL_n(E_w)$, $x\in G_f$, $p\in E_w[X]$. Let $x'=\iota(g)^{-1}x\,\iota(g)$.
Conclusion: $\bar g\;p(\bar x'_w)=p(\bar x_w)\;\bar g$.

Proof. The matrix relation $\bar g\bar x'_w=\bar x_w\bar g$ follows from `atPlace_ofSplitPlace` and multiplicativity of the component map. Apply `aeval_semiconj`.

## D37. `New.conj_mem_blockLocus_iff`

Hypotheses: $P,p,\varepsilon$, $g\in GL_n(E_w)$, $x\in G_f$.
Conclusion: $\iota(g)^{-1}x\,\iota(g)\in$ blockLocus$(n,P,p,\varepsilon)$ iff $x\in$ charpolyLocus$(n,P)$ and $\bar g\varepsilon=p(\bar x_w)\bar g$.

Proof, one conjunct at a time.
- The charpoly condition is invariant under conjugation (`charpoly_units_conj'`) together with `atPlace_ofSplitPlace`.
- For the other, rewrite with the relation of D36 and cancel the unit $g$.

## D38. `New.continuous_aeval_atPlace`

For $p\in E_w[X]$, the map $y\mapsto p(\bar y_w)$ from $G_f$ to $M_n(E_w)$ is continuous. This follows from continuity of polynomial evaluation, of the coercion from units to matrices, and of `Gf.continuous_atPlace`.

## D39. `New.isSlice_blockLocus`

Hypotheses: $uA+vB=1$ in $E_w[X]$; a finset $T$ with $|T|=\deg A$.
Conclusion: blockLocus$(n,AB,vB,P_T)$ is a slice, in the sense of `IsSlice`, for the homomorphism `atSplitContinuous hw`, subgroup $H=$ blockDiagonalGroup$(P_T)$, and closed set $C=$ charpolyLocus$(n,AB)$. Write $X$ for the block locus.

Fields.
- `isClosed_subgroup`: $H$ is the equalizer of two continuous maps, $h\mapsto\bar hP_T$ and $h\mapsto P_T\bar h$.
- `isClosed`: $C$ is the preimage of the closed set of D27 under the continuous map $y\mapsto\bar y_w$.
- `mem_iff`:
  - (⇐) By D37, a conjugate in $X$ forces $x\in C$.
  - (⇒) For $x\in C$, the matrix $e=(vB)(\bar x_w)$ is idempotent (D23). Its rank is $\deg A=|T|$ (D25). D20, applied with the valuation pair `LocInt w` (via `isValuationPair_valuationSubring`), gives $g$ with $\bar gP_T=e\bar g$. D37 then puts the conjugate by $g$ in $X$.
- `conj_mem_iff`: for $y\in X$ and $g$, apply D31 and D37. Since $(vB)(\bar y_w)=P_T$ and $y\in C$, the condition becomes $\bar gP_T=P_T\bar g$, i.e. $g\in H$.
- `eventually_exists_conj_mem`:
  - The map $x\mapsto(vB)(\bar x_w)$ is continuous (D38) with value $P_T$ at $y\in X$, so it tends to $P_T$ along the neighbourhood filter of $y$ within $C$.
  - It is eventually idempotent by D23.
  - Apply D29, then D37.

## D40. `New.exists_testFunction_eq_indicator_of_isCompact`

Hypotheses: $V\subseteq GL_n(E_w)$ open and compact; $\varphi$ a test function on $G_f$.
Conclusion: there is a test function $\Psi$ on $GL_n(E_w)\times G_f$ with
$$\Psi(g,y)=\mathbf 1_V(g)\,\varphi(\iota(g)\,y\,\iota(g)^{-1})\quad\text{for all }g,y.$$

Proof. Check that the right-hand function is a test function.
- It is locally constant: the indicator of the open compact $V$ composed with the first projection is locally constant, and $\varphi$ composed with a continuous map is locally constant.
- Its support lies in the image of the compact set $V\times\operatorname{tsupport}\varphi$ under the continuous map $(g,y)\mapsto(g,\iota(g)^{-1}y\,\iota(g))$. Hence it has compact support.

## D41. `New.exists_testFunction_eq_indicator`

Hypotheses: $\varepsilon\in M_n(E_w)$ idempotent; $p\in E_w[X]$; a test function $\varphi$ on $G_f$ such that $\varphi(\iota(k)\,x\,\iota(k)^{-1})=\varphi(x)$ for all $k\in GL_n(O_w)$ and $x\in G_f$.
Conclusion: there is a test function $\Psi$ on $GL_n(E_w)\times G_f$ such that, for every $y$ with $p(\bar y_w)=\varepsilon$ and every $g$,
$$\Psi(g,y)=\mathbf 1_{\mathcal I}(g)\,\varphi(\iota(g)\,y\,\iota(g)^{-1}),$$
where $\mathcal I$ is the Iwasawa set for $\varepsilon$ and the subring $O_w=$ `LocInt w`.

Proof.
- Let $\rho(x)=\mathrm{rad}_\varepsilon(\varepsilon-p(\bar x_w))$. It is continuous by `continuous_radicalHom` and D38.
- Let $V=GL_n(O_w)\cdot\rho(\operatorname{tsupport}\varphi)$. It is open (`isOpen_localIntGL`) and compact (`isCompact_localIntGL` plus compactness of the support).
- Take $\Psi$ from D40 for $V$, and fix $y$ with $p(\bar y_w)=\varepsilon$.
  - If the $\varphi$-factor vanishes, both sides are $0$.
  - Suppose $g=kr\in\mathcal I$ with $k\in GL_n(O_w)$ and $r$ radical, and let $x=\iota(r)y\,\iota(r)^{-1}$. Then $\varphi(x)\ne0$, by invariance under $k$. D36 gives $\bar r\varepsilon=p(\bar x_w)\bar r$. D11 gives $\rho(x)=r$. So $kr\in V$ and both indicators are $1$.
  - If $g\notin\mathcal I$, then $g\notin V$, because $V\subseteq\mathcal I$ ($\rho(x)$ is always in the radical range). Both sides vanish.

## D42. `New.integral_indicator_iwasawaSet_mul`

No CM hypothesis. Hypotheses: a finset $T$; a left-invariant measure $\nu$ on the subgroup $H=$ blockDiagonalGroup$(P_T)$, regarded as a type; $g\in GL_n(E_w)$; $c\in\mathbb C$.
Conclusion:
$$\int_H \mathbf 1_{\mathcal I}(gh)\,c\;d\nu(h)=\nu^{\mathbb R}\bigl(H\cap GL_n(O_w)\bigr)\cdot c,$$
where $\mathcal I$ is the Iwasawa set for $P_T$ and $O_w$, and $H\cap GL_n(O_w)$ is the preimage in $H$ of $GL_n(O_w)$.

Proof.
- D21 gives $h_0\in H$ with $gh_0\in\mathcal I$.
- Translate the integral by $h_0$ using left invariance.
- By D9 (the entries of $P_T$ lie in $O_w$), $gh_0h\in\mathcal I$ iff $h\in GL_n(O_w)$.
- So the integrand is $c$ times the indicator of the open subgroup $H\cap GL_n(O_w)$, which is measurable. Integrating gives the claim.

## D43. `New.isImage_blockLocus_smul`

Hypotheses: a finset $T$; $P,p\in E_w[X]$; a left-invariant measure $\nu$ on $H=$ blockDiagonalGroup$(P_T)$; a test function $\varphi$ on $G_f$; a test function $\Psi$ on $GL_n(E_w)\times G_f$ satisfying: for every $y$ with $p(\bar y_w)=P_T$ and every $g$, $\Psi(g,y)=\mathbf 1_{\mathcal I}(g)\,\varphi(\iota(g)y\,\iota(g)^{-1})$, with $\mathcal I$ the Iwasawa set for $P_T$ and $O_w$.
Conclusion: $c\varphi$ is an image of $\Psi$, in the sense of `IsImage`, for `atSplitContinuous hw`, $\nu$, and $X=$ blockLocus$(n,P,p,P_T)$. Here $c=\nu^{\mathbb R}(H\cap GL_n(O_w))$, viewed in $\mathbb C$.

Proof. Fix $g$ and $y\in X$.
- Rewrite $c\,\varphi(\iota(g)y\,\iota(g)^{-1})$ using D42 with the constant $\varphi(\iota(g)y\,\iota(g)^{-1})$.
- For each $h\in H$, the conjugate $\iota(h)^{-1}y\,\iota(h)$ lies in $X$, by D37 ($y\in C$ and $h\in H$).
- So the hypothesis on $\Psi$ applies at that point.
- Both integrands agree pointwise, by simplifying the indicator.

## D44. `New.measureReal_subgroupOf_localIntGL_ne_zero`

No CM hypothesis. Hypotheses: $H$ a closed subgroup of $GL_n(E_w)$; $\nu$ a Haar measure on $H$.
Conclusion: $\nu^{\mathbb R}(H\cap GL_n(O_w))\neq0$.

Proof.
- This subset of $H$ is compact: it is the preimage of the compact $GL_n(O_w)$ under the closed embedding $H\to GL_n(E_w)$.
- So its measure is finite, and the real measure is nonzero iff the measure is nonzero.
- The subset is an open subgroup, hence a nonempty open set. A Haar measure gives it positive measure.

## D45. `New.map_mul_right_eq_self_of_mem_range_radicalHom`

No CM hypothesis. Hypotheses: $\mu$ a Haar measure on $GL_n(E_w)$ that is inner regular; $\varepsilon\in M_n(E_w)$ idempotent; $m$ in the radical range.
Conclusion: the pushforward of $\mu$ under $x\mapsto xm$ is $\mu$.

Proof.
- By D16, $m$ is conjugate to $m^2$. The modular character is conjugation invariant (`Measure.modularCharacter.map_isConj`), so $\Delta(m)=\Delta(m)^2$.
- Since $\Delta(m)>0$, the real-valued modular function equals $1$ at $m$.
- Apply `Measure.map_right_mul_eq_modularCharacterFun_smul`.

## D46. `New.exists_conj_eq_mul_radicalHom`

Hypotheses: $\varepsilon$ idempotent; $p\in E_w[X]$; $y\in G_f$ with $p(\bar y_w)=\varepsilon$; $Z$ in the multiplicative form of $M_n(E_w)$.
Conclusion: there is $m$ in the radical range with $\iota(m)\,y\,\iota(m)^{-1}=y\,\iota(\mathrm{rad}_\varepsilon(Z))$.

Proof.
- Put $x=y_w\cdot\mathrm{rad}_\varepsilon(Z)$.
- Apply `semiconjBy_radicalHom_aeval_sub` with $Y=1$. The two required relations hold since $p(\bar y_w)=\varepsilon$ and $\varepsilon^2=\varepsilon$. It gives a radical element $r=\mathrm{rad}_\varepsilon(p(x)-p(y_w))$ with $r\,x=y_w\,r$.
- Take $m=r^{-1}$, which is in the range.
- D32, applied with $a=r$ and $b=\mathrm{rad}_\varepsilon(Z)$, yields the identity (after rewriting $\iota(m)=\iota(r)^{-1}$).

## D47. `New.sum_indicator_iwasawaSet_mul_eq_zero`

Hypotheses:
- $\varepsilon$ idempotent; a finite type $\iota_0$ (in `Type`); a family $\kappa:\iota_0\to$ (multiplicative $M_n(E_w)$); a function $\varphi:G_f\to\mathbb C$.
- Invariance: $\varphi(\iota(k)x\,\iota(k)^{-1})=\varphi(x)$ for $k\in GL_n(O_w)$ and all $x$.
- Sum condition: for every $x$, $\sum_i\varphi(x\,\iota(\mathrm{rad}_\varepsilon(\kappa_i)))=0$.
- $y\in G_f$; a family $m:\iota_0\to GL_n(E_w)$ with every $m_i$ in the radical range; and $\iota(m_i)y\,\iota(m_i)^{-1}=y\,\iota(\mathrm{rad}_\varepsilon(\kappa_i))$ for all $i$.

Conclusion: for every $g\in GL_n(E_w)$, $\sum_iF(gm_i)=0$, where $F=\mathbf 1_{\mathcal I}\cdot(g'\mapsto\varphi(\iota(g')y\,\iota(g')^{-1}))$ and $\mathcal I$ is the Iwasawa set for $\varepsilon$ and $O_w$.

Proof, by cases.
- If $g\notin\mathcal I$, no $gm_i$ is in $\mathcal I$ (D8), so every term is $0$.
- If $g=ku$ with $k\in GL_n(O_w)$ and $u=\mathrm{rad}_\varepsilon(Y)$, each $gm_i\in\mathcal I$ (D8), so the indicator drops out. Rewrite the target using the sum condition at the point $\iota(u)y\,\iota(u)^{-1}$. For each $i$, write conjugation by $kum_i$ as conjugation by $k$ of ($u$ conjugating the $m_i$-conjugate of $y$). Use invariance for $k$, then the conjugation hypothesis. Finally use that $\iota(\mathrm{rad}_\varepsilon(\kappa_i))$ commutes with $\iota(u)$, since the additive group of matrices is commutative. Then each term equals the corresponding term of the sum condition.

## D48. `New.integral_indicator_iwasawaSet_eq_zero`

Hypotheses: $\mu$ an inner-regular Haar measure on $GL_n(E_w)$; $\varepsilon$ idempotent; $p\in E_w[X]$; a finite nonempty type $\iota_0$; $\kappa$ and $\varphi$ with the invariance and sum conditions of D47; $y\in G_f$ with $p(\bar y_w)=\varepsilon$; the function $F$ of D47 is $\mu$-integrable.
Conclusion: $\int F\,d\mu=0$.

Proof.
- For each $i$, D46 provides a radical-range $m_i$ with the conjugation property. Fix a choice.
- D47 gives $\sum_iF(gm_i)=0$ for all $g$.
- By D45, right multiplication by $m_i$ preserves $\mu$. So $\int F(gm_i)\,d\mu=\int F\,d\mu$, and $F(\cdot\,m_i)$ is integrable.
- Hence $|\iota_0|\int F=\sum_i\int F(gm_i)=\int\sum_iF(gm_i)=0$.
- As $\iota_0$ is nonempty, $|\iota_0|\ne0$ in $\mathbb C$, so $\int F=0$.

## D49. `New.eq_zero_of_coprime_factors`

Hypotheses, in order ($hw$ explicit; $A,B,u,v\in E_w[X]$ implicit):
- $A,B$ coprime;
- $A$ is not a unit;
- $B$ is not a unit;
- a linear form $I$ on the test functions on $G_f$;
- conjugation invariance: $I(f(g^{-1}\,\cdot\,g))=I(f)$, i.e. invariance under the translation by $(g,g)$, for all $g\in G_f$ and test functions $f$;
- support condition: if a test function $f$ vanishes at every $y$ with $\chi_{y_w}=AB$, then $I(f)=0$;
- a test function $\varphi$ that is cuspidal at $w$ (`IsCuspidalAt hw φ`).

Conclusion: $I(\varphi)=0$.

Proof.
1. Coprimality gives $u,v$ with $uA+vB=1$.
2. Take $j=$ `atSplitContinuous hw` and $C=$ charpolyLocus$(n,AB)$. Then $I$ is an invariant distribution on $C$ for $j$: the first field comes from conjugation invariance applied to $\iota(g)$, and the second is the support condition.
3. If $C$ is empty, $\varphi$ vanishes on $C$ trivially, so $I(\varphi)=0$.
4. Otherwise pick $y_0\in C$. D26 gives a finset $T$, nonempty and not everything, with $|T|=\deg A$.
5. Cuspidality (`IsCuspidalAt.exists_sum_translate_eq_zero`) gives a finite nonempty index type $\iota_0$ and a family $\kappa$ such that $\sum_i$ of the translates of $\varphi$ by $(1,\iota(\mathrm{rad}_{P_T}(\kappa_i)k))$ vanishes for every $k\in GL_n(O_w)$.
6. Let $\psi$ be the mean of $\varphi$ over $GL_n(O_w)$ for the conjugation representation of $j$ (`compactMean`).
   - $\psi$ is invariant under conjugation by $\iota(k)$, $k\in GL_n(O_w)$ (`apply_compactMean` with $k^{-1}$).
   - $\sum_i\psi(x\,\iota(\mathrm{rad}_{P_T}(\kappa_i)))=0$ for every $x$, from `sum_compactMean_conjugate_eq_zero`.
7. Let $H=$ blockDiagonalGroup$(P_T)$ and $X=$ blockLocus$(n,AB,vB,P_T)$. D39 gives that $X$ is a slice. In particular $H$ is closed, hence locally compact.
8. D41, with $\varepsilon=P_T$, $p=vB$, and the function $\psi$, gives $\Psi$ equal to the Iwasawa-indicator expression on $y\in X$.
9. Let $\mathrm{vol}=$ the real Haar measure on $H$ of $H\cap GL_n(O_w)$. It is nonzero by D44.
10. D43 gives that $\mathrm{vol}\cdot\psi$ is an image of $\Psi$ with respect to Haar measure on $H$.
11. For $y\in X$, $\int\Psi(g,y)\,dg=0$ by D48 (Haar measure on $GL_n(E_w)$). Integrability comes from `TestFunction.integrable_prodMk_left`.
12. `IsInvariantDistribution.eq_zero_of_isImage`, with the compact open $GL_n(O_w)$, gives $I(\mathrm{vol}\cdot\psi)=0$.
13. By linearity and `IsInvariantDistribution.map_compactMean`, $\mathrm{vol}\cdot I(\varphi)=0$. Since $\mathrm{vol}\neq0$, $I(\varphi)=0$.
