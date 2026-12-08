---
module: "src/Lib/Adelic/Reduction/FiniteVolume.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5ac13b1bc8936441fa7c526aa2400265339cd2166fe81fb2fe0778d17452d3b8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 29, "undecided": 11, "verified": 3, "wrong": 15}
---

# Account of the module

## Setting

**Notation used throughout.**
- $\mathbb A=\mathbb A_E=(\text{InfinitePlace}(E)\to\mathbb C)\times\mathbb A_f(E)$.
- $\iota:E\to\mathbb A$ is the diagonal embedding `toAdele`. It is applied entrywise to matrices and elementwise to elements of $GL_n$.
- $r=$ `numInfPlaces E`, the number of infinite places.
- $\Delta=$ `rootDiscr E`.
- $\tau=$ `twoAtInfinity E`, the idele $\in\mathbb A^\times$ that is $2$ at every infinite place and $1$ at the finite places.
- $|\cdot|=$ `ideleAbs`, the idelic module on $\mathbb A^\times$.
- $D_x=$ `dyadicDiag x`, for $x:n\to\mathbb Z$. It is the diagonal element of $GL_n(\mathbb A)$ with entries $\tau^{x_i}$.
- $\mathcal B=\bar B(0,1)\times\hat O_E\subset\mathbb A$, the closed unit ball at the infinite places times the integral finite adeles.
- For a set $S$ of scalars, $S^{\mathrm{mat}}$ is the set of matrices all of whose entries lie in $S$.
- $\mathrm{Bases}(M,x,y)=$ `profileBases M x y` $=\{Y\in GL_n(E): y^{-1}\,\iota(Y)\,D_x^{-1}\in M\}$, for $M\subseteq GL_n(\mathbb A)$.
- $X^{*}$ is the conjugate transpose.
- `star` on $GL_n(\mathbb A)$ has underlying matrix the conjugate transpose of the underlying matrix.
- $\det A\in R^\times$ for $A\in GL_n(R)$, and "val" means the underlying matrix of an element of $GL_n$.

The module has four parts.

**Part 1 (D1–D4)** is in namespace `New.Core`, with `Matrix` and `Set` open. The variables are:
- $E$ a field with `CMType E`, which provides `NumberField`, `IsCMField` and the chosen complex embeddings;
- $n$ a finite type with decidable equality.

Both are in an arbitrary universe.

**Part 2 (D5–D12)** is in namespace `New`, with `Matrix`, `New`, `Core`, `Units`, `Set` open. The variables are the same as in Part 1. All definitions are noncomputable.

**Part 3 (D13–D15)** is in namespace `New`, with `MeasureTheory`, `Measure`, `NumberField` open.
- The variables are $E,n$, which must lie in `Type` (not in an arbitrary universe).
- The assumptions are: $E$ a number field with `IsCMField`, $n$ a finite type with decidable equality, and $s:n\to\mathbb Z^\times$ implicit.
- Instances of `MeasurableMul₂` and `MeasurableInv` are derived for the group `G E s`.

**Part 4 (D16–D29)** is in namespace `New`. The opens are `NumberField, Matrix, MeasureTheory, New.Core, Set, ENNReal, Finset, Fintype, Function`.
- For D16–D24 the variables are $E,n$ (in any universe), `CMType E`, $n$ finite with decidable equality, $s$ implicit, and a `Space E n s` called $V$ (included only where mentioned).
- From D25 on, $E,n$ must lie in `Type`, with the same assumptions.
- $\mathbb R_{\ge0}^\infty$ is `ENNReal`. Cardinalities `encard` live in $\mathbb N^\infty$ and are cast to `ENNReal` where multiplied by extended reals.

---

## D1. `New.Core.exists_mul_twoAtInfinity_pow_mul_eq_toAdele`

**Statement.** Let $a\in\mathbb A^\times$ and $N\in\mathbb N$ (both implicit). Assume
$$(2\Delta)^r<|a|\cdot(2^{2r})^N.$$
Then there exist $\xi\in E$ with $\xi\ne0$ and $b\in\mathcal B$ such that $a\cdot\tau^N\cdot b=\iota(\xi)$ in $\mathbb A$.

**Proof.**
1. Form $y=a\cdot D_{(N,\dots,N)}\in GL_1(\mathbb A)$. This is the scalar matrix $a$ times the $1\times 1$ dyadic diagonal matrix.
2. By `ideleAbs_det_dyadicDiag` the hypothesis says $((2\Delta)^r)^{\mathrm{card}(\mathrm{Fin}\,1)}<|\det y|$.
3. `exists_ne_zero_inv_mulVec_mem` gives a nonzero $\xi:\mathrm{Fin}\,1\to E$ such that every coordinate of $y^{-1}\iota(\xi)$ lies in $B(0,1)\times\hat O_E$.
4. Take $\xi_0$ and $b=(y^{-1}\iota(\xi))_0$. The open ball lies in the closed ball. Unfolding $y$ and the dyadic diagonal gives the identity.

## D2. `New.Core.isCompact_setOf_le_ideleAbs_det`

**Statement.** Let $M\subseteq \mathrm{Mat}_n(\mathbb A)$ be compact and $c>0$ real. Then the set $\{A\in GL_n(\mathbb A): A\in M,\ c\le|\det A|\}$ is compact.

**Proof.**
1. Choose $N$ with $(2\Delta)^r/c<(2^{2r})^N$, by `pow_unbounded_of_one_lt`.
2. Put $t=\tau^N$ and $B=\mathcal B$. $B$ is compact by `isCompact_closedBall_prod_integral`.
3. Let $F=\{\xi\in E:\iota(\xi)\in\{\det A\cdot t: A\in M\}\cdot B\}$.
   - This is the preimage of a compact set, because the set $\{\det A\cdot t: A\in M\}$ is compact.
   - By `finite_setOf_toAdele_mem`, $F$ is finite.
4. Let $T=B\cdot\iota(F^{-1})$, where $F^{-1}=\{\xi^{-1}:\xi\in F\}$. This is compact.
5. Let $K\subseteq\mathrm{Mat}_n(\mathbb A)\times\mathrm{Mat}_n(\mathbb A)^{\mathrm{op}}$ be the image of $M\times T$ under $(A,b)\mapsto(A,\mathrm{op}(tb\cdot\mathrm{adj}A))$. It is compact.
6. The preimage of $K$ under the closed embedding of the unit group into the product (`Units.isClosedEmbedding_embedProduct`) is compact. It therefore suffices to show that our set is closed and contained in it.
7. The set is closed since $M$ is closed and $|\det\cdot|$ is continuous.
8. For the containment, take $A$ in the set.
   - The hypothesis $c\le|\det A|$ and the choice of $N$ give the hypothesis of D1 for $a=\det A$.
   - D1 yields $\xi\ne0$ and $b\in B$ with $\det A\cdot t\cdot b=\iota(\xi)$. Hence $\xi\in F$.
   - Therefore $\det A\cdot(t\,b\,\iota(\xi)^{-1})=1$, so $A^{-1}=(t\,b\,\iota(\xi)^{-1})\cdot\mathrm{adj}A$.
   - So $A$ is sent into $K$ by the pair $(A,b\,\iota(\xi)^{-1})\in M\times T$.

## D3. `New.Core.exists_compact_gram_entry`

**Statement.** Let $M\subseteq GL_n(\mathbb A)$ and $K\subseteq\mathrm{Mat}_n(\mathbb A)$ be compact. Then there is a compact $B\subseteq\mathbb A$ with the following property. For all $J\in\mathrm{Mat}_n(E)$, $y\in GL_n(\mathbb A)$, $x:n\to\mathbb Z$, $Y\in GL_n(E)$, if
- $y^{*}\,\iota(J)\,y\in K$ and
- $Y\in\mathrm{Bases}(M,x,y)$,

then for all $i,j$: $\tau^{-(x_i+x_j)}\cdot\iota\big((Y^{*}JY)_{ij}\big)\in B$.

**Proof.**
1. For $i,j$ let $e_{ij}(A,C)=(A^{*}CA)_{ij}$. Take $B=\bigcup_{i,j}e_{ij}(M\times K)$. It is a finite union of continuous images of the compact $M\times K$.
2. Given the data, put $A=y^{-1}\iota(Y)D_x^{-1}$ and $C=y^{*}\iota(J)y$. Then $A\in M$ and $C\in K$.
3. By `gram_mul_of_gram_eq` and `gram_inv_of_gram_eq`,
   $$A^{*}CA=(D_x^{-1})^{*}\,\big(\iota(Y)^{*}\iota(J)\iota(Y)\big)\,D_x^{-1}.$$
4. Computing the $(i,j)$ entry at the infinite and finite components separately (the diagonal entries of $D_x^{-1}$ are $\tau^{-x_i}$, using compatibility of $\iota$ with powers, inverses and products) gives the element in question.

## D4. `New.Core.exists_isCompact_profileBases`

$E$ and $n$ are explicit arguments.

**Statement.** There are $M\subseteq GL_n(\mathbb A)$ and $c\in\mathbb Z$, with $M$ compact, such that for every $y\in GL_n(\mathbb A)$ there are $x:n\to\mathbb Z$ and $Y\in\mathrm{Bases}(M,x,y)$ with the property: if $1\le|\det y|$ then $\sum_ix_i\le c$.

**Proof.**
1. Let $C=\max\big((8\,r\,\mathrm{card}(n)\,\Delta)^{r\,\mathrm{card}(n)},1\big)$.
2. Let $M=\{A: A\in\mathcal B^{\mathrm{mat}},\ C^{-1}\le|\det A|\}$.
3. Let $c=\lfloor\log_{2^{2r}}C\rfloor$ (`Int.log`).
4. $M$ is compact by D2.
5. Given $y$, `exists_basis_frameLength_le_two_zpow` provides:
   - a matrix $Y_0$ of nonzero determinant whose columns lie in the frame lattice of $y$;
   - exponents $x$ with `frameLength` of each column at most $2^{x_j}$;
   - the bound $|\det y|\,(2^{2r})^{\sum x}\le C$ (after weakening via `le_max_left`).
6. Let $Z$ be the transpose of $Y_0$, as an element of $GL_n(E)$.
7. **Entries.** The $(i,j)$ entry of $y^{-1}\iota(Z)D_x^{-1}$ is $(y^{-1}\iota(Y_{0,j}))_i\cdot\tau^{-x_j}$.
   - Its infinite coordinates have norm at most $1$, by `norm_apply_le_frameLength`.
   - Its finite coordinate is integral.
   - So the matrix lies in $\mathcal B^{\mathrm{mat}}$.
8. **Determinant.** Its module is $(|\det y|(2^{2r})^{\sum x})^{-1}\ge C^{-1}$, by `ideleAbs_det_dyadicDiag` and `inv_anti₀`.
9. **Bound on $\sum x$.** If $1\le|\det y|$ then $(2^{2r})^{\sum x}\le C$. Hence $\sum x\le c$ by `Int.zpow_le_iff_le_log`.

---

## D5. `New.finitePartGL` (noncomputable abbrev)

For $g\in GL_n(\mathbb A)$ (explicit), `finitePartGL g` $\in GL_n(\mathbb A_f(E))$ is the image of $g$ under the map on $GL_n$ induced by the ring projection $\mathbb A\to\mathbb A_f(E)$ onto the second factor.

## D6. `New.formDual` (noncomputable def)

For $J,Y\in GL_n(E)$ (explicit), $\mathrm{formDual}(J,Y)=(Y^{*}J)^{-1}\in GL_n(E)$.

## D7. `New.projectionOff` (noncomputable def)

$E$ is explicit, as is $s:\mathrm{Finset}\ n$. The value is the diagonal matrix in $\mathrm{Mat}_n(E)$ whose $i$-th entry is $0$ if $i\in s$ and $1$ otherwise.

## D8. `New.formDualOff` (noncomputable def)

For $J,Y\in GL_n(E)$ and $s:\mathrm{Finset}\ n$ (all explicit), $\mathrm{formDualOff}(J,Y,s)=\mathrm{formDual}(J,Y)\cdot\mathrm{projectionOff}(E,s)\in\mathrm{Mat}_n(E)$.

## D9. `New.IsBoundedDualBasis` (structure, a `Prop`)

Explicit parameters, in order:
- $F\subseteq\mathrm{Mat}_n(E)$;
- $C\subseteq\mathrm{Mat}_n(\mathbb A)$;
- $C_f\subseteq GL_n(\mathbb A_f(E))$;
- $J\in GL_n(E)$;
- $y\in GL_n(\mathbb A)$;
- $Y\in GL_n(E)$;
- $s:\mathrm{Finset}\ n$.

Fields, in order. Write $Z=\mathrm{formDualOff}(J,Y,s)$.
1. `isotropic`: $(Y^{*}JY)_{ij}=0$ for all $i\in s$, $j\in s$.
2. `gram_mem`: $Z^{*}JZ\in F$.
3. `frame_mem`: $y^{-1}\cdot\iota(Z)\in C$.
4. `finitePart_mem`: $\mathrm{finitePartGL}\big(\iota(\mathrm{formDual}(J,Y)^{-1})\cdot y\big)\in C_f$.

## D10. `New.star_frame_mul_gram_eq_star_dyadicDiag_inv_mul`

**Statement.** For $J,Y\in GL_n(E)$, $y\in GL_n(\mathbb A)$, $x:n\to\mathbb Z$, in $GL_n(\mathbb A)$:
$$\mathrm{star}\big(y^{-1}\iota(Y)D_x^{-1}\big)\cdot\big(\mathrm{star}(y)\,\iota(J)\,y\big)=\mathrm{star}(D_x^{-1})\cdot\big(\iota(\mathrm{formDual}(J,Y)^{-1})\,y\big).$$

**Proof.** Compare underlying matrices. Unfold `formDual`, use associativity, identify `star` with the conjugate transpose, and use that the conjugate transpose commutes with inversion (`conjTranspose_nonsing_inv`).

## D11. `New.star_dyadicDiag_inv_mul_projectionOff`

**Statement.** For $x:n\to\mathbb Z$ and $s:\mathrm{Finset}\ n$, the matrix $\mathrm{star}(D_x^{-1})\cdot\iota(\mathrm{projectionOff}(E,s))$ is diagonal. Its $j$-th entry is $0$ if $j\in s$ and $\tau^{-x_j}$ if $j\notin s$.

**Proof.**
1. First show that $\mathrm{star}(D_x^{-1})$ is diagonal with entries $\tau^{-x_j}$. Unfold `dyadicDiag` and `twoAtInfinity`, identify `star` with the conjugate transpose, and check componentwise at the infinite and finite places.
2. Rewrite using `diagonal_map` (as $\iota(0)=0$) and the product of diagonal matrices.
3. Finish by case split on $j\in s$.

## D12. `New.exists_isBoundedDualBasis`

**Statement.** Let $K\subseteq GL_n(\mathbb A)$ be compact. Then there exist $F\subseteq\mathrm{Mat}_n(E)$, $C\subseteq\mathrm{Mat}_n(\mathbb A)$, $C_f\subseteq GL_n(\mathbb A_f(E))$ such that:
- $F$ is finite;
- $C$ and $C_f$ are compact;
- for all $J\in GL_n(E)$ and $y\in GL_n(\mathbb A)$ with $\mathrm{star}(y)\,\iota(J)\,y\in K$, there are $Y\in GL_n(E)$ and $s:\mathrm{Finset}\ n$ with `IsBoundedDualBasis F C Cf J y Y s`.

**Proof.**
1. Take $M$ from D4. It is compact.
2. Apply D3 to $M$ and to the set of underlying matrices of $K$, which is compact. This gives a compact set `entries`.
3. Apply `exists_eq_zero_of_zpow_mul_mem` to `entries`. This gives $c\in\mathbb Z$ such that, for $e<c$, if $\tau^{-e}\iota(a)\in$ `entries` then $a=0$.
4. Define the following sets.
   - $\Omega=\big(\bar B(0,2^{-\lfloor c/2\rfloor})\times\hat O_E\big)^{\mathrm{mat}}$.
   - $N=\{\mathrm{star}(m)\,S:(m,S)\in M\times K\}$, which is compact.
   - $C=\{B^{-1}\Delta:B\in N,\ \Delta\in\Omega\}$, which is compact.
   - $F=\{G:\exists(A,S)\in C\times K,\ A^{*}SA=\iota(G)\}$, where $S$ means its underlying matrix.
   - $C_f=\mathrm{finitePartGL}(N)$.
5. $F$ is finite by `finite_setOf_map_toAdele_mem` applied to the compact continuous image of $C\times K$. $C_f$ is compact as a continuous image of $N$.
6. Given $J,y$, D4 yields $x$ and $Y\in\mathrm{Bases}(M,x,y)$. Put $s=\{j:x_j<\lfloor c/2\rfloor\}$ and $Z=\mathrm{formDualOff}(J,Y,s)$.
7. **Isotropy.** For $i,j\in s$ we have $x_i+x_j<c$. The conclusion of D3 for the entry $(i,j)$, together with the property of $c$, forces $(Y^{*}JY)_{ij}=0$.
8. Let $B=\mathrm{star}(y^{-1}\iota(Y)D_x^{-1})\cdot(\mathrm{star}(y)\iota(J)y)$. It lies in $N$, and by D10 it equals $\mathrm{star}(D_x^{-1})\cdot(\iota(\mathrm{formDual}(J,Y)^{-1})\,y)$.
9. Let $A=y^{-1}\iota(Z)$. By D11 and cancellation, $BA$ is the diagonal matrix with entries $0$ on $s$ and $\tau^{-x_j}$ off $s$. For $j\notin s$ we have $\lfloor c/2\rfloor\le x_j$, so this matrix lies in $\Omega$.
10. Hence $A=B^{-1}(BA)\in C$.
11. A direct computation gives $A^{*}\,(\mathrm{star}(y)\iota(J)y)\,A=\iota(Z^{*}JZ)$. Hence $Z^{*}JZ\in F$.
12. The finite part of $B$ equals the finite part of $\iota(\mathrm{formDual}(J,Y)^{-1})\,y$, because $D_x$ is trivial at the finite places. This gives the fourth field with $B\in N$.

---

## D13. `New.instIsHaarMeasureGVolume` (instance)

**Statement.** For $E,n$ in `Type` with the Part 3 assumptions, the canonical measure `volume` on $G(E,s)=G_\infty(E,s)\times G_f(E,n)$ is a Haar measure.

**Proof.**
1. $G_\infty$ is a finite product over infinite places of the groups $U(\mathrm{diag}\,s)$. The volume on the product is Haar by `pi.isHaarMeasure`, because each factor has Haar volume (instance for hermitian involutions).
2. Combine with the Haar measure on $G_f$ by `prod.instIsHaarMeasure`.

## D14. `New.instSFiniteGVolume` (instance)

`volume` on $G(E,s)$ is s-finite. It is obtained directly by instance inference from the Haar measure structure.

## D15. `New.Space.quotMeasure` (noncomputable abbrev)

For $E,n$ in `Type`, with $E$ a field with `CMType E`, $s$ implicit and $V:\mathrm{Space}\ E\ n\ s$ explicit, $V.\mathrm{quotMeasure}$ is a measure on $G(E,s)$. It is `Subgroup.quotMeasure` of the subgroup $V.\Gamma\subseteq G(E,s)$ with its default measure `volume`. That is, `volume` weighted by the chosen cutoff for the action of $V.\Gamma$ with counting measure.

---

## D16. `New.Core.eq_of_add_smul_eq_of_hermitian`

($n$ is only a type here. The `Fintype` and `DecidableEq` assumptions are omitted.)

**Statement.** Let $\theta\in E$ with $\theta-\bar\theta$ a unit. Let $S,T,S',T'\in\mathrm{Mat}_n(E)$ be hermitian ($X^{*}=X$ for each). If $S+\theta T=S'+\theta T'$, then $(S,T)=(S',T')$.

**Proof.**
1. Apply the conjugate transpose to the hypothesis, using hermitianity: $S+\bar\theta T=S'+\bar\theta T'$.
2. Subtract the two equations: $(\theta-\bar\theta)T=(\theta-\bar\theta)T'$.
3. Cancel the unit: $T=T'$.
4. Then $S=S'$ by additive cancellation.

## D17. `New.Core.encard_hermitian_le`

**Statement.** Let $B\subseteq\mathrm{Mat}_n(\mathbb A)$ be compact. Then there is $C\in\mathbb R^\infty_{\ge0}$ with $C\ne\infty$ such that for every $x:n\to\mathbb Z$, the number of hermitian $T\in\mathrm{Mat}_n(E)$ for which the matrix $\big(\tau^{-(x_i+x_j)}\iota(T_{ij})\big)_{ij}$ lies in $B$ is at most
$$C\cdot\Big(2^{r}\Big)^{\sum_i\sum_j(x_i+x_j)^+},$$
where $a^+=\max(a,0)$ (`toNat`), cast to a real.

**Proof.**
1. Choose $\theta\in E$ with $\theta-\bar\theta$ a unit (`exists_isUnit_sub_star`).
2. Let $B'$ be the image of $B+\iota(\theta)B$ under the map `vec` from matrices to functions on $n\times n$. It is compact.
3. Apply `encard_le_of_dyadic_box` to $B'$, getting $C_0\ne\infty$.
4. Choose $C$ with $C^2=C_0$ (`rpow_left_surjective`). Then $C\ne\infty$.
5. Let $H$ be the set in question. It suffices to bound the cardinality of $H\times H$ by
   $$C_0\cdot\Big(\big(2^{r}\big)^{\sum_{p\in n\times n}(x_{p_1}+x_{p_2})^+}\Big)^2.$$
   Taking square roots (via `encard_prod` and rearrangement) then gives the claim.
6. Apply the dyadic box bound with index set $n\times n$, exponent vector $(i,j)\mapsto x_i+x_j$, and the map $(S,T)\mapsto \mathrm{vec}(S+\theta T)$.
7. This map is injective on $H\times H$, by D16 and bijectivity of `vec`.
8. The box membership condition holds because $\mathrm{vec}(S+\theta T)$ is a sum of an element of $B$ and $\iota(\theta)$ times an element of $B$, with the same scalings.

## D18. `New.Space.ideleAbs_det_x`

**Statement.** For $V:\mathrm{Space}\ E\ n\ s$, $|\det V.x|=1$.

**Proof.**
1. Let $J$ be the image of $V.J$ in $GL_n(\mathbb A)$. It is a unit by `V.isUnit_J`.
2. From the `gram_point` relation ($V.x^{*}\,\iota(V.J)\,V.x=\mathrm{stdForm}$) and the fact that the standard form squares to $1$, deduce $(\mathrm{star}(V.x)\,J\,V.x)^2=1$.
3. Apply $|\det(\cdot)|$ to this equation.
4. Simplify using multiplicativity, `ideleAbs_star`, `det_star`, and `ideleAbs_det_map_toAdele` (the module of the determinant of a rational matrix is $1$). The result is $|\det V.x|^2=1$.
5. Since $|\cdot|\ge0$, conclude by `pow_eq_one_iff_of_nonneg`.

## D19. `New.Core.unitBoxGL` (def)

$E,n$ explicit. It is the set
$$\{A\in GL_n(\mathbb A): A\in\mathcal B^{\mathrm{mat}}\ \text{and}\ 1\le|\det A|\}.$$

## D20. `New.Core.isCompact_unitBoxGL`

`unitBoxGL E n` is compact. This is D2 with $M=\mathcal B^{\mathrm{mat}}$ (compact by `isCompact_closedBall_prod_integral`) and $c=1$.

## D21. `New.Core.two_pow_sq_le_encard_profileBases`

(Pointwise multiplication of sets is in force.)

**Statement.** Let $M\subseteq GL_n(\mathbb A)$, $x:n\to\mathbb Z$, $y\in GL_n(\mathbb A)$, $Y\in GL_n(E)$ with $Y\in\mathrm{Bases}(M,x,y)$. Then in $\mathbb R^\infty_{\ge0}$:
$$\Big(2^{\,r\sum_{p\in n\times n}(x_{p_1}-x_{p_2})^+}\Big)^2\le\mathrm{ofReal}\Big(\big((2\Delta)^r\big)^{\mathrm{card}(n\times n)}\Big)\cdot\#\,\mathrm{Bases}(M\cdot\mathrm{unitBoxGL}(E,n),x,y).$$

**Proof.**
1. Let $D=D_{\,(x_{p_1}-x_{p_2})^+}\in GL_{n\times n}(\mathbb A)$.
2. Let $U=\{u:n\times n\to E:\ \text{every coordinate of } D^{-1}\iota(u)\in B(0,1)\times\hat O_E\}$.
3. **Claim:** $U\subseteq\{\mathrm{vec}(Y^{-1}Z-1): Z\in\mathrm{Bases}(M\cdot\mathrm{unitBoxGL},x,y)\}$.
4. **The claim implies the statement.** The left side equals $\mathrm{ofReal}(|\det D|)$, by `ideleAbs_det_dyadicDiag_natCast`. This is at most $\mathrm{ofReal}(\cdots)\cdot\#U$ by `minkowski_first D`. It is at most $\mathrm{ofReal}(\cdots)\cdot\#\mathrm{Bases}(\cdots)$ by the claim and `encard_image_le`.
5. **Proof of the claim.** Let $u\in U$.
   - If $x_{p_1}\le x_{p_2}$ then $u_p=0$. Indeed the coordinate has all archimedean norms $<1$ and is integral, so `eq_zero_of_forall_norm_lt_one` applies.
   - Hence $1+(\text{the matrix with entries }u)^{T}$ is unitriangular with respect to the ordering by $x$. Its determinant is $1$ by `det_eq_one_of_unitriangular`, so it defines $Z\in GL_n(E)$.
   - The conjugate $D_x\,\iota(Z)\,D_x^{-1}$ lies in `unitBoxGL E n`.
     - Its diagonal entries are $1$.
     - Its entries off the diagonal are either $0$ or a coordinate of $D^{-1}\iota(u)$, which lies in $\mathcal B$.
     - Its determinant is $1$.
   - Therefore $YZ\in\mathrm{Bases}(M\cdot\mathrm{unitBoxGL},x,y)$, and $\mathrm{vec}(Y^{-1}(YZ)-1)=u$.

## D22. `New.Space.exists_isCompact_gram_entry_mem`

**Statement.** Let $M\subseteq GL_n(\mathbb A)$ be compact and $s:n\to\mathbb Z^\times$ (explicit). Then there is a compact $S\subseteq\mathbb A$ such that for every $V:\mathrm{Space}\ E\ n\ s$, all $x:n\to\mathbb Z$, $Y\in GL_n(E)$ with $Y\in\mathrm{Bases}(M,x,V.x)$, and all $i,j$:
$$\tau^{-(x_i+x_j)}\cdot\iota\big((Y^{*}\,V.J\,Y)_{ij}\big)\in S.$$

**Proof.** Apply D3 with $K=\{\mathrm{stdForm}(E,s)\}$, which is compact. The hypothesis $V.x^{*}\iota(V.J)V.x\in K$ is exactly `V.gram_point`.

## D23. `New.Space.exists_perm_natAbs_add_le`

**Statement.** Let $M\subseteq GL_n(\mathbb A)$ be compact and $c\in\mathbb Z$. Then there is $B\in\mathbb N$ such that for all $V:\mathrm{Space}\ E\ n\ s$, $x:n\to\mathbb Z$, $Y\in GL_n(E)$ with $Y\in\mathrm{Bases}(M,x,V.x)$ and $\sum_ix_i\le c$, there is a permutation $\sigma$ of $n$ with $|x_{\sigma(i)}+x_i|\le B$ for all $i$.

**Proof.**
1. Take $S$ from D22 for $M$ and $s$, and $d$ from `exists_eq_zero_of_zpow_mul_mem` for $S$.
2. Take $B=(2c-\mathrm{card}(n)\,d)^++|d|$.
3. The matrix $Y^{*}\,V.J\,Y$ has nonzero determinant, because $Y$ and $V.J$ are invertible. Expanding the determinant over permutations gives $\sigma$ with all entries $(Y^{*}V.JY)_{\sigma(i),i}\ne0$.
4. Each such entry is nonzero, so $x_{\sigma(i)}+x_i\ge d$. Otherwise the defining property of $d$, with D22, would force the entry to vanish.
5. Sum the nonnegative quantities $x_{\sigma(j)}+x_j-d$ over $j$. Using $\sum_j x_{\sigma(j)}=\sum_j x_j\le c$, this gives
   $$x_{\sigma(i)}+x_i\le 2c-\mathrm{card}(n)d+d.$$
6. Together with the lower bound $d$ from step 4, this bounds the absolute value by $B$.

## D24. `New.Core.sum_toNat_neg_add_le`

($n$ finite, `DecidableEq` omitted.)

**Statement.** Let $m,B\in\mathbb N$ with $h_{\rm rank}$: if $n$ is nonempty then $2m<\mathrm{card}(n)$. Let $x:n\to\mathbb Z$, $\sigma$ a permutation of $n$, and suppose $|x_{\sigma(i)}+x_i|\le B$ for all $i$. Then in $\mathbb N$:
$$4\,m\sum_i(-x_i)^++2\sum_i\sum_j(x_i+x_j)^++\sum_i|x_i|\ \le\ 4\sum_i\sum_j(x_i-x_j)^++6\,(\mathrm{card}(n)+1)^2B.$$

**Proof.**
1. Termwise (using `gcongr`, `grind` and the pair bound) show
   $$\sum_i\Big(|x_i|+\sum_j2\big((-x_{\sigma(i)})^++(x_i+x_j)^+\big)\Big)\le\sum_i\Big((-x_i)^++(-x_{\sigma(i)})^++B+\sum_j\big((x_i-x_j)^++3(x_i-x_{\sigma(j)})^++5B\big)\Big).$$
2. From the rank hypothesis, $(2m+1)\sum_i(-x_i)^+\le\mathrm{card}(n)\sum_i(-x_i)^+$.
3. Distribute the sums, reindex by $\sigma$ (`Equiv.sum_comp`), and finish by linear arithmetic.

---

## D25. `New.Space.encard_profileBases_mul_le_lintegral`

(Pointwise product and inverse of sets are in force.)

**Statement.** Let $V:\mathrm{Space}\ E\ n\ s$ with $E,n$ in `Type`. Let $N\subseteq GL_n(\mathbb A)$, $x:n\to\mathbb Z$, $\mathcal T\subseteq\mathrm{Mat}_n(E)$, $A:\mathrm{Mat}_n(E)\to G(E,s)$, $r:\mathrm{Mat}_n(E)\to GL_n(E)$, $B\subseteq G(E,s)$. Write $\mathrm{Bases}_g=\mathrm{Bases}(N,x,(V.\mathrm{move}\,g).x)$. Hypotheses, in order:
1. `hB`: the preimage under $G.\mathrm{adeleMatrix}$ of the set of underlying matrices of $N\cdot N^{-1}$ is contained in $B$.
2. `h_gram`: for all $g$ and $Z\in\mathrm{Bases}_g$, $Z^{*}\,V.J\,Z\in\mathcal T$.
3. `h_basis`: for all $g$ and $Z\in\mathrm{Bases}_g$, writing $T=Z^{*}V.JZ$, we have $r(T)\in\mathrm{Bases}(N,x,(V.\mathrm{move}\,A(T)).x)$.
4. `h_gram_basis`: for all $g$ and $Z\in\mathrm{Bases}_g$, $r(T)^{*}\,V.J\,r(T)=T$ with $T=Z^{*}V.JZ$.

Conclusion: for every $w\in\mathbb R^\infty_{\ge0}$ and $g\in G(E,s)$,
$$\#\mathrm{Bases}_g\cdot w\le\int^{-}_{\gamma\in V.\Gamma}\ \sum_{T\in\mathcal T}\mathbf 1_{\{h:\,A(T)^{-1}h\in B\}}(\gamma\cdot g)\,w\ \ d(\text{counting measure}).$$

**Proof.**
1. For $T\in\mathcal T$ let $F_T$ be the function equal to $w$ on $\{h:A(T)^{-1}h\in B\}$ and $0$ elsewhere.
2. For $Z\in\mathrm{Bases}_g$ put $T(Z)=Z^{*}V.JZ\in\mathcal T$, by `h_gram`.
3. By `h_gram_basis` and the gram lemmas, $r(T(Z))Z^{-1}\in U(V.J)$.
4. Let $\gamma(Z)=V.\mathrm{ratEmbed}(r(T(Z))Z^{-1})\in V.\Gamma$.
5. The map $Z\mapsto(T(Z),\gamma(Z))$ is injective. `ratEmbed` is injective, and $r(T(Z))Z^{-1}$ together with $T(Z)$ determines $Z$.
6. $F_{T(Z)}(\gamma(Z)\cdot g)=w$. The adele matrix of $A(T)^{-1}\gamma(Z)g$ lies in $N\cdot N^{-1}$. This follows from `h_basis`, $Z\in\mathrm{Bases}_g$ and unfolding `move`, `ratEmbed`, `toRatCoords`, `G.adeleMatrix`, `U.map`. Then `hB` applies.
7. Hence the left side equals $\sum'_{Z\in\mathrm{Bases}_g}F_{T(Z)}(\gamma(Z)\cdot g)$.
8. This is at most $\sum'_{(T,\gamma)\in\mathcal T\times V.\Gamma}F_T(\gamma\cdot g)$, by `tsum_comp_le_tsum_of_injective`.
9. That sum equals the stated integral, by `lintegral_count`, `ENNReal.tsum_comm` and `ENNReal.tsum_prod'`.

## D26. `New.Space.lintegral_ne_top_of_le_encard_profileBases`

(Pointwise operations are in force.)

**Statement.** Let $N\subseteq GL_n(\mathbb A)$ be compact. Let $\omega:(n\to\mathbb Z)\to\mathbb R^\infty_{\ge0}$ with
$$\sum_{x:n\to\mathbb Z}2^{\,r\sum_i\sum_j(x_i+x_j)^+}\,\omega(x)\ne\infty.$$
Let $f:G(E,s)\to\mathbb R^\infty_{\ge0}$ with: for every $g$ there is $x$ such that $f(g)\le\#\mathrm{Bases}(N,x,(V.\mathrm{move}\,g).x)\cdot\omega(x)$. Then $\int^{-}f\,d(V.\mathrm{quotMeasure})\ne\infty$.

**Proof.**
1. Take $S$ from D22 for $N$ and $s$. Let $\mathrm{gram}(x)$ be the set of hermitian $T$ whose scaled matrix $(\tau^{-(x_i+x_j)}\iota(T_{ij}))$ lies in $S^{\mathrm{mat}}$. By D17 (with $S^{\mathrm{mat}}$ compact) there is $C\ne\infty$ with $\#\mathrm{gram}(x)\le C\cdot2^{\,r\sum_i\sum_j(x_i+x_j)^+}$.
2. Say $T$ *occurs* for $x$ if there are $g$ and $Z\in\mathrm{Bases}(N,x,(V.\mathrm{move}\,g).x)$ with $Z^{*}V.JZ=T$. For occurring pairs, choose by choice witnesses $A(x,T)$ and $r(x,T)$ with the properties needed for D25.
3. Let $B=G.\mathrm{adeleMatrix}^{-1}(\text{underlying matrices of }N N^{-1})$. It is compact, as the preimage of a compact set under the closed embedding `G.isClosedEmbedding_adeleMatrix`.
4. For $p=\langle x,T\rangle$ in the sigma type over $x$ and $T\in\mathrm{gram}(x)$, let $F_p$ be the function equal to $\omega(x)$ on $\{g:A(x,T)^{-1}g\in B\}$ and $0$ elsewhere. It is measurable.
5. **Key bound.** For all $g,x$:
   $$\#\mathrm{Bases}(N,x,(V.\mathrm{move}\,g).x)\cdot\omega(x)\le\int^{-}_{\gamma\in V.\Gamma}\sum'_pF_p(\gamma\cdot g)\,d(\text{count}).$$
   - This is D25 with $\mathcal T=\mathrm{gram}(x)$ and $w=\omega(x)$.
   - The hypotheses of D25 are verified from `conjTranspose_J`, D22 and the chosen $A,r$.
   - The sum over a single fibre is then bounded by the sum over the sigma type, by `tsum_comp_le_tsum_of_injective` and injectivity of `sigma_mk`.
6. **Chain of inequalities.**
   - $\int f\le\int\int\sum'_pF_p$, by the hypothesis on $f$ and step 5.
   - This equals $\sum'_p\int F_p\,d\,\mathrm{volume}$, by `lintegral_orbitMeasure_lintegral` and `lintegral_tsum`.
   - Each term is at most $\omega(x)\cdot\mathrm{volume}(B)$, by `lintegral_indicator_const_le` and `measure_preimage_mul`.
   - The sum equals $\big(\sum'_x\#\mathrm{gram}(x)\,\omega(x)\big)\mathrm{volume}(B)$.
   - By step 1 this is at most $C\cdot\big(\sum'_x2^{\cdots}\omega(x)\big)\cdot\mathrm{volume}(B)$.
7. The bound is finite: $C\ne\infty$, the sum is finite by hypothesis, and $\mathrm{volume}(B)<\infty$ since $B$ is compact.

## D27. `New.Space.exists_encard_le_of_mem_profileBases`

**Statement.** Let $t$ be a finite type (any universe), $M\subseteq GL_n(\mathbb A)$ compact, and $\Omega\subseteq\mathrm{Mat}_{n\times t}(\mathbb A)$ compact. Then there is $C\ne\infty$ in $\mathbb R^\infty_{\ge0}$ such that for all $g\in G(E,s)$, $x:n\to\mathbb Z$, $Y\in GL_n(E)$ with $Y\in\mathrm{Bases}(M,x,(V.\mathrm{move}\,g).x)$: the number of $\xi\in\mathrm{Mat}_{n\times t}(E)$ with $(V.\mathrm{toRatCoords}\,g)^{-1}\cdot\iota(\xi)\in\Omega$ is at most
$$C\cdot\Big(2^{\,r\sum_{p\in t\times n}(-x_{p_2})^+}\Big)^2.$$

**Proof.**
1. Let $B\subseteq(t\times n\to\mathbb A)$ be the image of $M\times\Omega$ under $(A,\eta)\mapsto\big((j,i)\mapsto(A^{-1}V.x^{-1}\eta)_{ij}\big)$. It is compact.
2. Apply `encard_le_of_dyadic_box` with index type $\mathrm{Mat}_{n\times t}(E)$ to obtain $C$.
3. The map $\xi\mapsto\mathrm{vec}(Y^{-1}\xi)$ is injective (composition of a bijection `vec` with left multiplication by the invertible $Y^{-1}$).
4. Use it in the box lemma, with exponent vector $p\mapsto-x_{p_2}$.
5. For $\xi$ in the set, take $A=(V.\mathrm{move}\,g).x^{-1}\,\iota(Y)\,D_x^{-1}$ and $\eta=(V.\mathrm{toRatCoords}\,g)^{-1}\iota(\xi)$. Then $A\in M$ because $Y\in\mathrm{Bases}$, and $\eta\in\Omega$.
6. The scaled coordinate vector of $\xi$ equals the image of $(A,\eta)$ in $B$. This is checked by unfolding `move`, `toRatCoords`, `dyadicDiag` and using multiplicativity of $\iota$, inverses and associativity.
7. Simplify the exponent to match the stated bound.

## D28. `New.Space.lintegral_encard_ne_top`

(Pointwise operations are in force.)

**Statement.** Let $t$ be a finite type, $\Omega\subseteq\mathrm{Mat}_{n\times t}(\mathbb A)$ compact, and suppose that if $n$ is nonempty then $2\,\mathrm{card}(t)<\mathrm{card}(n)$. Then
$$\int^{-}_{g\in G(E,s)}\#\{\xi\in\mathrm{Mat}_{n\times t}(E):(V.\mathrm{toRatCoords}\,g)^{-1}\iota(\xi)\in\Omega\}\ d(V.\mathrm{quotMeasure})\ne\infty.$$

**Proof.**
1. Take $M,c$ from D4 (with `exists_basis` the second property) and $B$ from D23 for $M$ and $c$.
2. Choose $q\in\mathbb R^\infty_{\ge0}$ with $q^2=2^r$. Then $1<q$.
3. Take $C_1$ from D27, called `few_ξ`. Let $C_2=C_1\cdot2^{\,r\cdot3(\mathrm{card}(n)+1)^2B}$.
4. Let $R=\mathrm{ofReal}\big(((2\Delta)^r)^{\mathrm{card}(n\times n)}\big)$ and $P(x)=2^{\,r\sum_i\sum_j(x_i+x_j)^+}$.
5. Define the weight $\omega(x)=\Big(\prod_iq^{-|x_i|}\Big)\cdot C_2R/P(x)$.
6. **Geometric series.** $\sum_{k\in\mathbb Z}q^{-|k|}<\infty$.
7. **Summability.** $\sum'_xP(x)\omega(x)<\infty$. This follows from `tsum_prod_le_prod_tsum` and finiteness of $C_2$, $R$ and the geometric sum.
8. **Application of D26.** Apply D26 with $N=M\cdot\mathrm{unitBoxGL}(E,n)$ (compact by D20), the weight $\omega$, and $f(g)=\#\{\xi\ldots\}$. For each $g$ we must give $x$ and the pointwise inequality, as follows.
9. Let $x$ and $Y\in\mathrm{Bases}(M,x,(V.\mathrm{move}\,g).x)$ come from `exists_basis` applied to $(V.\mathrm{move}\,g).x$.
   - By D18 applied to $V.\mathrm{move}\,g$ we have $|\det|=1\ge1$, so $\sum x_i\le c$.
   - D23 then gives a permutation $\sigma$ with $|x_{\sigma(i)}+x_i|\le B$.
10. Put $\nu=\big(2^{\,r\sum_{p\in t\times n}(-x_{p_2})^+}\big)^2$ and $T=\big(2^{\,r\sum_{p\in n\times n}(x_{p_1}-x_{p_2})^+}\big)^2$.
11. D21 gives $T\le R\cdot\#\mathrm{Bases}(M\cdot\mathrm{unitBoxGL},x,(V.\mathrm{move}\,g).x)$.
12. **Exponent inequality.** $C_1\,\nu\,P(x)\,q^{\sum|x_i|}\le C_2\,T$.
    - Rewrite both sides in powers of $q$, using $q^2=2^r$.
    - Compare the exponents using D24, with $m=\mathrm{card}(t)$, the rank hypothesis and the bound on $\sigma$.
    - Use $1<q$.
13. **Chain.**
    - The count of $\xi$ is at most $C_1\nu$, by D27.
    - This is at most $C_2T/q^{\sum|x_i|}/P(x)$, by the exponent inequality.
    - This is at most $\#\mathrm{Bases}(\ldots)\cdot\omega(x)$, by step 11 and an algebraic rearrangement of the definition of $\omega$.

## D29. `New.Space.isFiniteMeasure_quotMeasure` (instance)

**Statement.** For $V:\mathrm{Space}\ E\ n\ s$ with $E,n$ in `Type`, $V.\mathrm{quotMeasure}$ is a finite measure.

**Proof.**
1. Apply D28 with $t=$ `Empty` and $\Omega=$ the whole space, which is compact (`isCompact_univ`).
2. The rank hypothesis holds trivially: $\mathrm{card}(t)=0$, and if $n$ is nonempty then $\mathrm{card}(n)>0$.
3. For $t=\mathrm{Empty}$ the set of matrices $\xi$ is a single point and the membership condition is automatic. So the integrand is the constant $1$.
4. The integral is therefore the total mass of $V.\mathrm{quotMeasure}$. D28 says it is not $\infty$, so the measure is finite.
