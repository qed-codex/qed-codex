---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/FirstSlotSliceSlotMixedCasimirZero.lean"
declarations: ["Formalism.REAL.compactCasimir_apply", "Formalism.REAL.casArr_of", "Formalism.REAL.positiveArraysInvariant_holds", "Formalism.REAL.symmetricSliceMixedCasimir_holds", "Formalism.REAL.nPos_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "434a1285bb4d6164b5b89c09353849b917bcb714beb8994746a243d9277b0ce6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 46, "undecided": 40, "verified": 5, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.REAL`. It uses the scoped complex inner-product notation and finite sums. All types denoted by $V,W,X,M,\iota$ are universe-polymorphic; no type is required to lie specifically in `Type`.

I write $\mathrm{Fin}(j)$ for the finite type with $j$ elements, and $I_{n,j}$ for the type of functions $\mathrm{Fin}(j)\to \mathrm{Fin}(n)\times \mathrm{Fin}(n)$. The reference abbreviation `Formalism.REAL.Arr V n j` is denoted $\mathrm{Arr}(V,n,j)$: it is the $L^2$-product type indexed by $I_{n,j}$ with values in $V$. For a function $\alpha$ and an index $i$, $\alpha[i\mapsto x]$ means the function obtained by replacing the $i$-th value by $x$. Inner products are complex inner products, written $\langle x,y\rangle$, and $\|x\|$ is the norm. Composition of endomorphisms is written $\circ$.

## D1. `Formalism.REAL.indexArray_ext`

Let $V$ be an additive commutative group and a complex module, and let $n,j$ be natural numbers. For implicit $F,G:\mathrm{Arr}(V,n,j)$, if the explicit hypothesis $h$ says $F(\alpha)=G(\alpha)$ for every $\alpha\in I_{n,j}$, then $F=G$.

Proof: this is the extensionality principle for the array type, obtained directly from the reference product extensionality result.

## D2. `Formalism.REAL.factorAction_apply`

With the same ambient $V,n,j$, let $i:\mathrm{Fin}(j)$, $c,d:\mathrm{Fin}(n)$, $F:\mathrm{Arr}(V,n,j)$, and $\alpha\in I_{n,j}$ be explicit. Then

$$
(\mathrm{factorAction}(i,c,d)(F))(\alpha)
=
\begin{cases}
F(\alpha[i\mapsto(d,(\alpha_i)_2)]),&(\alpha_i)_1=c,\\
0,&(\alpha_i)_1\ne c,
\end{cases}
-
\begin{cases}
F(\alpha[i\mapsto((\alpha_i)_1,c)]),&(\alpha_i)_2=d,\\
0,&(\alpha_i)_2\ne d.
\end{cases}
$$

Proof: unfold `factorAction`, split on the two coordinate equalities, and simplify using the definitions of `arrTo` and `arrOf`.

## D3. `Formalism.REAL.pointwiseAction_apply`

With ambient $V,n,j$, let $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $c,d:\mathrm{Fin}(n)$, $F:\mathrm{Arr}(V,n,j)$, and $\alpha\in I_{n,j}$ be explicit. Then

$$
(\mathrm{ptE}(E,c,d)(F))(\alpha)=E_{c,d}(F(\alpha)).
$$

Proof: direct by reflexivity.

## D4. `Formalism.REAL.permutePositions_apply`

With ambient $V,n,j$, let $\sigma$ be a permutation of $\mathrm{Fin}(j)$, $F:\mathrm{Arr}(V,n,j)$, and $\alpha\in I_{n,j}$ be explicit. Then

$$
(\mathrm{permArr}(V,n,\sigma)(F))(\alpha)
=
F\bigl(i\mapsto \alpha(\sigma(i))\bigr).
$$

Proof: direct by reflexivity.

## D5. `Formalism.REAL.firstPositionSlice_apply`

With ambient $V,n,j$, let $\alpha'\in I_{n,j}$, $F:\mathrm{Arr}(V,n,j+1)$, and $\beta:\mathrm{Fin}(1)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)$ be explicit. Then

$$
(\mathrm{sliceLin}(V,n,\alpha')(F))(\beta)
=
F(\mathrm{cons}(\beta(0),\alpha')),
$$

where $\mathrm{cons}$ prepends the first entry $\beta(0)$ to the tail $\alpha'$.

Proof: direct by reflexivity.

## D6. `Formalism.REAL.indexArray_sum_apply`

With ambient $V,n,j$, let $\iota$ be any type, $s$ a finite set of $\iota$, $f:\iota\to\mathrm{Arr}(V,n,j)$, and $\alpha\in I_{n,j}$ be explicit. Then

$$
\left(\sum_{i\in s} f_i\right)(\alpha)
=
\sum_{i\in s} f_i(\alpha).
$$

The type $\iota$ is implicit.

Proof: apply the reference `map_sum` to the coordinate projection map from arrays to their $\alpha$-value.

## D7. `Formalism.REAL.mem_admissibleArrays`

With ambient $V,n,j$, let $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $u:V$, and $F:\mathrm{Arr}(V,n,j)$ be explicit. Then

$$
F\in \mathrm{arrV0}(\varepsilon,E,u,j)
\iff
\forall \alpha\in I_{n,j},\quad
F(\alpha)\in
\begin{cases}
\mathrm{kSpan}(\varepsilon,E,u),&
\forall i,\ \varepsilon((\alpha_i)_1)\ne\varepsilon((\alpha_i)_2),\\
\bot,&\text{otherwise}.
\end{cases}
$$

Proof: unfold `arrV0` as an infimum of comaps, rewrite membership in an infimum and in a comap, and simplify.

## D8. `Formalism.REAL.sum_update_involution`

Let $j$ be implicit, let $X,M$ be types with $X$ finite and decidable equality, and let $M$ be an additive commutative monoid. Let $P:X\to\mathrm{Prop}$ be a decidable predicate. For explicit $i:\mathrm{Fin}(j)$, $\sigma:X\to X$, hypothesis $h_\sigma:\forall x,\ \sigma(\sigma(x))=x$, and $f:(\mathrm{Fin}(j)\to X)^2\to M$,

$$
\sum_{\alpha:\mathrm{Fin}(j)\to X}
\begin{cases}
f(\alpha[i\mapsto\sigma(\alpha_i)],\alpha),&P(\alpha_i),\\
0,&P(\alpha_i)\text{ false},
\end{cases}
=
\sum_{\beta:\mathrm{Fin}(j)\to X}
\begin{cases}
f(\beta,\beta[i\mapsto\sigma(\beta_i)]),&P(\sigma(\beta_i)),\\
0,&P(\sigma(\beta_i))\text{ false}.
\end{cases}
$$

Proof: the map $\alpha\mapsto\alpha[i\mapsto\sigma(\alpha_i)]$ is an involution by $h_\sigma$, hence a bijection. Reindex the finite sum along this bijection and simplify.

## D9. `Formalism.REAL.indexArray_inner`

Assume $V$ is a normed complex inner-product space, with $n,j$ natural. For explicit $F,G:\mathrm{Arr}(V,n,j)$,

$$
\langle F,G\rangle
=
\sum_{\alpha\in I_{n,j}}
\langle F(\alpha),G(\alpha)\rangle.
$$

Proof: apply the reference product inner-product formula.

## D10. `Formalism.REAL.inner_positionAction`

With the same normed inner-product assumptions, for explicit $i:\mathrm{Fin}(j)$, $c,d:\mathrm{Fin}(n)$, and $F,G:\mathrm{Arr}(V,n,j)$,

$$
\langle \mathrm{factorAction}(i,c,d)(F),G\rangle
=
\langle F,\mathrm{factorAction}(i,d,c)(G)\rangle.
$$

Proof: expand both sides using D9 and D2, use additivity of the inner product in each variable, and reindex the resulting finite sums by the involutions on the $i$-th coordinate determined by $c,d$. The proof uses a private auxiliary reindexing lemma for sums over functions under an involution, together with case splits on the coordinate equalities.

## D11. `Formalism.REAL.inner_totalPositionAction`

With the same ambient assumptions, for explicit $c,d:\mathrm{Fin}(n)$ and $F,G:\mathrm{Arr}(V,n,j)$,

$$
\langle \mathrm{positionsE}(V,n,j,c,d)(F),G\rangle
=
\langle F,\mathrm{positionsE}(V,n,j,d,c)(G)\rangle.
$$

Proof: unfold `positionsE` as a finite sum, use additivity of the inner product in each variable, and apply D10 termwise.

## D12. `Formalism.REAL.compactCasimir_apply`

Let $W$ be an additive commutative group and complex module, with $n$ natural. For explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $T:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(W)$, and $x:W$,

$$
\mathrm{CasK}_\varepsilon(T)(x)
=
\sum_a\sum_b
\begin{cases}
T_{a b}(T_{b a}(x)),&\varepsilon(a)=\varepsilon(b),\\
0,&\varepsilon(a)\ne\varepsilon(b).
\end{cases}
$$

Proof: unfold `CasK`, use that sums of endomorphisms apply pointwise, and split on $\varepsilon(a)=\varepsilon(b)$.

## D13. `Formalism.REAL.compactCasimir_add`

With the same $W,n$, let $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$ and $S,P:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(W)$. Suppose explicitly

$$
\forall a,b,c,d,\quad S_{a b}\circ P_{c d}=P_{c d}\circ S_{a b}.
$$

Then

$$
\mathrm{CasK}_\varepsilon(S+P)
=
\mathrm{CasK}_\varepsilon(S)
+
\mathrm{CasK}_\varepsilon(P)
+
2\sum_a\sum_b
\begin{cases}
S_{a b}\circ P_{b a},&\varepsilon(a)=\varepsilon(b),\\
0,&\varepsilon(a)\ne\varepsilon(b).
\end{cases}
$$

Proof: expand `CasK` of the pointwise sum. The mixed terms split into two double sums; the commutation hypothesis and swapping the summation indices show they are equal, so together they contribute the displayed factor $2$. The pure terms are `CasK S` and `CasK P`.

## D14. `Formalism.REAL.factorAction_mul_pointwiseAction`

Let $V$ be an additive commutative group and complex module, with $n,j$ natural. For explicit $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $i:\mathrm{Fin}(j)$, and $a,b,c,d:\mathrm{Fin}(n)$,

$$
\mathrm{factorAction}(i,a,b)\circ \mathrm{ptE}(E,c,d)
=
\mathrm{ptE}(E,c,d)\circ \mathrm{factorAction}(i,a,b).
$$

Proof: apply both sides to an arbitrary array $F$, use array extensionality D1, evaluate at an arbitrary index $\alpha$, and use D2 and D3 with case splits on the coordinate conditions.

## D15. `Formalism.REAL.totalPositionAction_mul_pointwiseAction`

With the same ambient assumptions, for explicit $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$ and $a,b,c,d:\mathrm{Fin}(n)$,

$$
\mathrm{positionsE}(V,n,j,a,b)\circ \mathrm{ptE}(E,c,d)
=
\mathrm{ptE}(E,c,d)\circ \mathrm{positionsE}(V,n,j,a,b).
$$

Proof: unfold `positionsE` as a sum, distribute composition over the sum, and apply D14 termwise.

## D16. `Formalism.REAL.sum_positionMixedCasimir`

With the same ambient assumptions, for explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$ and $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$,

$$
\sum_{i:\mathrm{Fin}(j)}\mathrm{OmS}(\varepsilon,E,i)
=
\sum_c\sum_d
\begin{cases}
\mathrm{positionsE}(V,n,j,c,d)\circ \mathrm{ptE}(E,d,c),
&\varepsilon(c)=\varepsilon(d),\\
0,&\varepsilon(c)\ne\varepsilon(d).
\end{cases}
$$

Proof: unfold `OmS` and `positionsE`, interchange the finite sums, split on $\varepsilon(c)=\varepsilon(d)$, and use distributivity of composition over sums.

## D17. `Formalism.REAL.compactSpan_invariant`

With ambient $V,n$, for explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $T:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, and $x:V$,

$$
\mathrm{KStable}(\varepsilon,T,\mathrm{kSpan}(\varepsilon,T,x)).
$$

Proof: take $y\in\mathrm{kSpan}(\varepsilon,T,x)$. By definition, `kSpan` is the intersection of all $T$-stable submodules containing $x$. For any such submodule $S$, stability gives $T_{a b}(y)\in S$ whenever $\varepsilon(a)=\varepsilon(b)$; hence the same holds for the intersection.

## D18. `Formalism.REAL.admissibleArrays_apply_mem`

With ambient $V,n,j$, let $\varepsilon,E,u,F$ be implicit, and let explicitly $h_F:F\in\mathrm{arrV0}(\varepsilon,E,u,j)$ and $\alpha\in I_{n,j}$. Then

$$
F(\alpha)\in \mathrm{kSpan}(\varepsilon,E,u).
$$

Proof: use D7. If every entry of $\alpha$ has unequal $\varepsilon$-values, the condition is exactly membership in `kSpan`. If not, D7 gives $F(\alpha)=0$, and $0$ lies in the span.

## D19. `Formalism.REAL.admissibleArrays_apply_eq_zero`

With ambient $V,n,j$, let $\varepsilon,E,u,F$ be implicit, and let explicitly $h_F:F\in\mathrm{arrV0}(\varepsilon,E,u,j)$, $\alpha\in I_{n,j}$, and the hypothesis

$$
\neg\ \forall i,\ \varepsilon((\alpha_i)_1)\ne\varepsilon((\alpha_i)_2).
$$

Then $F(\alpha)=0$.

Proof: apply D7, use the negative condition to select the zero-submodule branch, and rewrite membership in $\bot$.

## D20. `Formalism.REAL.compactCasimir_pointwiseAction_apply`

With ambient $V,n,j$, for explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $F:\mathrm{Arr}(V,n,j)$, and $\alpha\in I_{n,j}$,

$$
\mathrm{CasK}_\varepsilon(\mathrm{ptE}(E))(F)(\alpha)
=
\mathrm{CasK}_\varepsilon(E)(F(\alpha)).
$$

Here the left `CasK` is taken for the endomorphisms `ptE E` on arrays, and the right one for $E$ on $V$.

Proof: use D12 twice, use D6 to move the sum of arrays to its $\alpha$-coordinate, use D3 to evaluate the pointwise action, and split on $\varepsilon(a)=\varepsilon(b)$.

## D21. `Formalism.REAL.casArr_of`

The declaration has explicit hypothesis $h_k:\mathrm{KCasSpan}$ and concludes

$$
\mathrm{CasArr}.
$$

Proof: assume `KCasSpan`. Fix the data appearing in `CasArr`. For the first conjunct, write $\mathrm{arrE}(E,j)=\mathrm{positionsE}(V,n,j)+\mathrm{ptE}(E)$; apply D13 to this sum using the commutation D15. Replace the mixed double sum using D16. Then evaluate at an arbitrary admissible array and use D12/D20 together with $h_k$ applied to coordinate values in `kSpan`. For the second conjunct, unfold `CasK` of `positionsE` using D12, take the real part of the double sum, and show every term is nonnegative. For each nonzero term, D11 identifies the real inner product with a norm square, hence nonnegative.

## D22. `Formalism.REAL.update_comp_perm`

Let $j$ be implicit and $X$ any type. For explicit $\sigma$ a permutation of $\mathrm{Fin}(j)$, $\alpha:\mathrm{Fin}(j)\to X$, $i:\mathrm{Fin}(j)$, and $x:X$,

$$
\bigl(k\mapsto \alpha[i\mapsto x](\sigma(k))\bigr)
=
\bigl(k\mapsto \alpha(\sigma(k))\bigr)[\sigma^{-1}(i)\mapsto x].
$$

Proof: use function extensionality. If $k=\sigma^{-1}(i)$, both sides reduce to $x$; otherwise $\sigma(k)\ne i$, and both sides reduce to $\alpha(\sigma(k))$.

## D23. `Formalism.REAL.factorAction_mul_permuteFactors`

With ambient $V,n,j$, for explicit $\sigma$ a permutation of $\mathrm{Fin}(j)$, $i:\mathrm{Fin}(j)$, and $c,d:\mathrm{Fin}(n)$,

$$
\mathrm{factorAction}(i,c,d)\circ \mathrm{permArr}(V,n,\sigma)
=
\mathrm{permArr}(V,n,\sigma)\circ \mathrm{factorAction}(\sigma^{-1}(i),c,d).
$$

Proof: apply both sides to $F$, use array extensionality D1, evaluate at $\alpha$, and use D2 and D4. The permutation identity is D22, with the coordinate pair updated at $i$ on the left and at $\sigma^{-1}(i)$ on the right.

## D24. `Formalism.REAL.pointwiseAction_mul_permutePositions`

With ambient $V,n,j$, for explicit $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $\sigma$ a permutation of $\mathrm{Fin}(j)$, and $c,d:\mathrm{Fin}(n)$,

$$
\mathrm{ptE}(E,c,d)\circ \mathrm{permArr}(V,n,\sigma)
=
\mathrm{permArr}(V,n,\sigma)\circ \mathrm{ptE}(E,c,d).
$$

Proof: apply to $F$, use array extensionality, evaluate at $\alpha$, and observe both sides equal $E_{c,d}(F(\alpha\circ\sigma))$.

## D25. `Formalism.REAL.mixedCasimir_mul_permuteFactors`

With ambient $V,n,j$, for explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $\sigma$ a permutation of $\mathrm{Fin}(j)$, and $i:\mathrm{Fin}(j)$,

$$
\mathrm{OmS}(\varepsilon,E,i)\circ \mathrm{permArr}(V,n,\sigma)
=
\mathrm{permArr}(V,n,\sigma)\circ \mathrm{OmS}(\varepsilon,E,\sigma^{-1}(i)).
$$

Proof: unfold `OmS` as a finite sum, distribute composition over sums, and apply D24 and D23 termwise. Split on $\varepsilon(c)=\varepsilon(d)$ as needed.

## D26. `Formalism.REAL.indexArrayAction_mul_permutePositions`

With ambient $V,n,j$, for explicit $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $\sigma$ a permutation of $\mathrm{Fin}(j)$, and $a,b:\mathrm{Fin}(n)$,

$$
\mathrm{arrE}(E,j,a,b)\circ \mathrm{permArr}(V,n,\sigma)
=
\mathrm{permArr}(V,n,\sigma)\circ \mathrm{arrE}(E,j,a,b).
$$

Proof: unfold `arrE` as the sum of all `factorAction` terms plus `ptE`; distribute composition, apply D23 to the `factorAction` summands and D24 to the pointwise summand, and reindex the remaining sum along $\sigma^{-1}$.

## D27. `Formalism.REAL.mem_symmetricArrays`

With ambient $V,n,j$, for explicit $F:\mathrm{Arr}(V,n,j)$,

$$
F\in \mathrm{symSub}(V,n,j)
\iff
\forall \sigma\ \text{a permutation of }\mathrm{Fin}(j),\quad
\mathrm{permArr}(V,n,\sigma)(F)=F.
$$

Proof: unfold `symSub` as the infimum of kernels of $\mathrm{permArr}(V,n,\sigma)-1$. Membership in the infimum is exactly being fixed by every permutation, using $x-1=0\iff x=1$.

## D28. `Formalism.REAL.sum_fin_cons`

Let $j$ be implicit, let $X$ be a finite type, let $M$ be an additive commutative monoid, and let $f:(\mathrm{Fin}(j+1)\to X)\to M$ be explicit. Then

$$
\sum_{\alpha:\mathrm{Fin}(j+1)\to X} f(\alpha)
=
\sum_{\alpha':\mathrm{Fin}(j)\to X}
\sum_{\beta:\mathrm{Fin}(1)\to X}
f(\mathrm{cons}(\beta(0),\alpha')).
$$

Proof: use the reference equivalence between functions on $\mathrm{Fin}(j+1)$ and pairs consisting of a function on $\mathrm{Fin}(j)$ and an element of $X$; rewrite the sum over a product type and identify the sum over $\mathrm{Fin}(1)\to X$ with the single value $\beta(0)$.

## D29. `Formalism.REAL.firstPositionSlice_positionAction_zero`

With ambient $V,n,j$, for explicit $\alpha'\in I_{n,j}$, $c,d:\mathrm{Fin}(n)$, and $F:\mathrm{Arr}(V,n,j+1)$,

$$
\mathrm{sliceLin}(V,n,\alpha')(\mathrm{factorAction}(0,c,d)(F))
=
\mathrm{factorAction}(0,c,d)(\mathrm{sliceLin}(V,n,\alpha')(F)).
$$

On the left the index $0$ lies in $\mathrm{Fin}(j+1)$; on the right it lies in $\mathrm{Fin}(1)$.

Proof: use array extensionality, evaluate at $\beta$, and use D5 and D2 together with the reference update/cons identity at zero.

## D30. `Formalism.REAL.firstPositionSlice_pointwiseAction`

With ambient $V,n,j$, for explicit $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $\alpha'\in I_{n,j}$, $c,d:\mathrm{Fin}(n)$, and $F:\mathrm{Arr}(V,n,j+1)$,

$$
\mathrm{sliceLin}(V,n,\alpha')(\mathrm{ptE}(E,c,d)(F))
=
\mathrm{ptE}(E,c,d)(\mathrm{sliceLin}(V,n,\alpha')(F)).
$$

Proof: use array extensionality, evaluate at $\beta$, and use D5 and D3.

## D31. `Formalism.REAL.firstPositionSlice_positionMixedCasimir_zero`

With ambient $V,n,j$, for explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $\alpha'\in I_{n,j}$, and $F:\mathrm{Arr}(V,n,j+1)$,

$$
\mathrm{sliceLin}(V,n,\alpha')(\mathrm{OmS}(\varepsilon,E,0)(F))
=
\mathrm{OmS}(\varepsilon,E,0)(\mathrm{sliceLin}(V,n,\alpha')(F)).
$$

On the left the index $0$ lies in $\mathrm{Fin}(j+1)$; on the right it lies in $\mathrm{Fin}(1)$.

Proof: unfold `OmS` as a sum, distribute `sliceLin` over sums, and apply D29 and D30 termwise. Split on $\varepsilon(c)=\varepsilon(d)$.

## D32. `Formalism.REAL.firstPositionSlice_positionAction_succ_apply`

With ambient $V,n,j$, for explicit $\alpha'\in I_{n,j}$, $k:\mathrm{Fin}(j)$, $a,b:\mathrm{Fin}(n)$, $F:\mathrm{Arr}(V,n,j+1)$, and $\beta:\mathrm{Fin}(1)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)$, where $k^{+}\in\mathrm{Fin}(j+1)$ is the successor of $k$,

$$
\begin{aligned}
&\mathrm{sliceLin}(V,n,\alpha')(\mathrm{factorAction}(k^{+},a,b)(F))(\beta)\\
&=
\begin{cases}
F(\mathrm{cons}(\beta(0),\alpha'[k\mapsto(b,(\alpha'_k)_2)])),&
(\alpha'_k)_1=a,\\
0,&(\alpha'_k)_1\ne a,
\end{cases}\\
&\quad-
\begin{cases}
F(\mathrm{cons}(\beta(0),\alpha'[k\mapsto((\alpha'_k)_1,a)])),&
(\alpha'_k)_2=b,\\
0,&(\alpha'_k)_2\ne b.
\end{cases}
\end{aligned}
$$

Proof: use D5 to express the slice, D2 for `factorAction`, and simplify with the reference identities for successor and update under cons.

## D33. `Formalism.REAL.firstPositionSlice_positionAction_succ`

With ambient $V,n,j$, for explicit $\alpha'\in I_{n,j}$, $k:\mathrm{Fin}(j)$, $a,b:\mathrm{Fin}(n)$, and $F:\mathrm{Arr}(V,n,j+1)$,

$$
\begin{aligned}
&\mathrm{sliceLin}(V,n,\alpha')(\mathrm{factorAction}(k^{+},a,b)(F))\\
&=
\begin{cases}
\mathrm{sliceLin}(V,n,\alpha'[k\mapsto(b,(\alpha'_k)_2)])(F),&
(\alpha'_k)_1=a,\\
0,&(\alpha'_k)_1\ne a,
\end{cases}\\
&\quad-
\begin{cases}
\mathrm{sliceLin}(V,n,\alpha'[k\mapsto((\alpha'_k)_1,a)])(F),&
(\alpha'_k)_2=b,\\
0,&(\alpha'_k)_2\ne b.
\end{cases}
\end{aligned}
$$

The equality is in $\mathrm{Arr}(V,n,1)$, so the $0$ terms are zero arrays there.

Proof: use array extensionality, evaluate at $\beta$, apply D32, and compare both branches with D5.

## D34. `Formalism.REAL.kStable_iSup_iSup`

Let $W$ be an additive commutative group and complex module, and let $n$ be implicit. Let $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $T:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(W)$, an implicit type $\iota$, and a predicate $\kappa:\iota\to\mathrm{Prop}$ be explicit. Let $S:\forall i,\ \kappa(i)\to\mathrm{Submodule}_{\mathbb C}(W)$ and suppose explicitly

$$
\forall i,k,\quad \mathrm{KStable}(\varepsilon,T,S_i(k)).
$$

Then

$$
\mathrm{KStable}\left(\varepsilon,T,
\bigvee_i\bigvee_{k:\kappa(i)} S_i(k)\right).
$$

Proof: for $x$ in the supremum and $\varepsilon(a)=\varepsilon(b)$, show $T_{a b}(x)$ lies in the same supremum. It suffices to prove the supremum is contained in the comap of $T_{a b}$ over itself. Use the supremum universal property twice and the stability hypothesis.

## D35. `Formalism.REAL.raisingPart_invariant`

With ambient $V,n$, for explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $\Lambda:\mathrm{Fin}(n)\to\mathbb R$, and $u:V$,

$$
\mathrm{KStable}(\varepsilon,\mathrm{arrE}(E,1),\mathrm{Vplus}(\varepsilon,E,\Lambda,u)).
$$

Proof: unfold `Vplus` and `isoPart` as a supremum of `kSpan` terms. Apply D34 to this supremum, using D17 to show each `kSpan(ε, arrE(E,1), y)` is stable.

## D36. `Formalism.REAL.factorAction_mem_admissibleArrays`

With ambient $V,n,j$, let $\varepsilon,E,u,F$ be implicit. Let explicitly $h_F:F\in\mathrm{arrV0}(\varepsilon,E,u,j)$, $i:\mathrm{Fin}(j)$, implicit $a,b:\mathrm{Fin}(n)$, and explicit hypothesis $\varepsilon(a)=\varepsilon(b)$. Then

$$
\mathrm{factorAction}(i,a,b)(F)
\in
\mathrm{arrV0}(\varepsilon,E,u,j).
$$

Proof: use D7. For an index $\alpha$, use D2. If all entries of $\alpha$ have unequal $\varepsilon$-values, both possible updated arrays are admissible by D18, so their difference lies in `kSpan`. If not, D19 shows the relevant updated values vanish; the equality $\varepsilon(a)=\varepsilon(b)$ is used to propagate the failure of the mixed condition after the update.

## D37. `Formalism.REAL.pointwiseAction_mem_admissibleArrays`

With ambient $V,n,j$, let $\varepsilon,E,u,F$ be implicit, with explicit $h_F:F\in\mathrm{arrV0}(\varepsilon,E,u,j)$, implicit $a,b:\mathrm{Fin}(n)$, and explicit hypothesis $\varepsilon(a)=\varepsilon(b)$. Then

$$
\mathrm{ptE}(E,a,b)(F)
\in
\mathrm{arrV0}(\varepsilon,E,u,j).
$$

Proof: use D7. If all entries of $\alpha$ are mixed, apply D3 and then D17/D18: $E_{a,b}$ preserves `kSpan(ε,E,u)` when $\varepsilon(a)=\varepsilon(b)$. If not, D19 gives $F(\alpha)=0$, and $E_{a,b}(0)=0$.

## D38. `Formalism.REAL.admissibleArrays_invariant`

With ambient $V,n$, for explicit $\varepsilon:\mathrm{Fin}(n)\to\mathrm{Bool}$, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $u:V$, and $j:\mathbb N$,

$$
\mathrm{KStable}(\varepsilon,\mathrm{arrE}(E,j),\mathrm{arrV0}(\varepsilon,E,u,j)).
$$

Proof: take $F\in\mathrm{arrV0}(\varepsilon,E,u,j)$ and $\varepsilon(a)=\varepsilon(b)$. Unfold `arrE` as the sum of all `factorAction(i,a,b)` plus `ptE(E,a,b)`. Use D36 for each summand and D37 for the pointwise part, then use closure of submodules under sums and addition.

## D39. `Formalism.REAL.firstPositionSlice_indexArrayAction`

With ambient $V,n,j$, for explicit $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to\mathrm{End}_{\mathbb C}(V)$, $\alpha'\in I_{n,j}$, $a,b:\mathrm{Fin}(n)$, and $F:\mathrm{Arr}(V,n,j+1)$,

$$
\begin{aligned}
&\mathrm{sliceLin}(V,n,\alpha')(\mathrm{arrE}(E,j+1,a,b)(F))\\
&=
\mathrm{arrE}(E,1,a,b)(\mathrm{sliceLin}(V,n,\alpha')(F))
+
\sum_{k:\mathrm{Fin}(j)}
\mathrm{sliceLin}(V,n,\alpha')
(\mathrm{factorAction}(k^{+},a,b)(F)).
\end{aligned}
$$

The equality is in $\mathrm{Arr}(V,n,1)$.

Proof: unfold `arrE` as the sum over $\mathrm{Fin}(j+1)$ of `factorAction` plus `ptE`. Use the reference decomposition of a sum over $\mathrm{Fin}(j+1)$ into the zero term and successor terms. Apply D29 and D30 to the zero and pointwise terms, respectively, and simplify the finite sum.

## D40. `Formalism.REAL.positiveArraysInvariant_holds`

The declaration has no explicit parameters and concludes

$$
\mathrm{NStable}.
$$

Proof: fix all data and take $F\in\mathrm{Nset}(\varepsilon,E,\Lambda,u,j)$, so $F$ is admissible, symmetric, and every slice $\mathrm{sliceLin}(V,n,\alpha')(F)$ lies in `Vplus(ε,E,Λ,u)`. We must show $\mathrm{arrE}(E,j+1,a,b)(F)$ again lies in `Nset`.

Admissibility follows from D38. Symmetry follows from D26: `arrE` commutes with every `permArr`, and $F$ is fixed by all permutations, so is its image. For the slice condition, use D39 to write the slice of the image as the sum of $\mathrm{arrE}(E,1,a,b)$ applied to the slice of $F$ plus a sum of slices of successor `factorAction`s. The first term lies in `Vplus` by D35. Each summand in the remaining sum is rewritten using D33 as a difference of slices of $F$ at updated tails, each of which lies in `Vplus` by the membership hypothesis; zero terms also lie in `Vplus`. Thus the whole slice lies in `Vplus`.

## D41. `Formalism.REAL.inner_permutePositions`

Now assume $V$ is a normed complex inner-product space, with $n,j$ natural. For explicit $\sigma$ a permutation of $\mathrm{Fin}(j)$ and $F,G:\mathrm{Arr}(V,n,j)$,

$$
\langle \mathrm{permArr}(V,n,\sigma)(F),
\mathrm{permArr}(V,n,\sigma)(G)\rangle
=
\langle F,G\rangle.
$$

Proof: expand both sides using D9 and D4. Reindex the sum over $\alpha$ by the permutation of the index set induced by $\sigma^{-1}$; the summand is unchanged.

## D42. `Formalism.REAL.inner_eq_sum_firstPositionSlice`

With the same ambient assumptions, for explicit $F,G:\mathrm{Arr}(V,n,j+1)$,

$$
\langle F,G\rangle
=
\sum_{\alpha'\in I_{n,j}}
\langle \mathrm{sliceLin}(V,n,\alpha')(F),
\mathrm{sliceLin}(V,n,\alpha')(G)\rangle.
$$

Proof: use D9 and D28 to decompose a sum over $\mathrm{Fin}(j+1)\to\mathrm{Fin}(n)\times\mathrm{Fin}(n)$ into a sum over the tail $\alpha'$ and the first entry. Identify the first-entry part with the slice via D5, and apply D9 to the slices.

## D43. `Formalism.REAL.symmetricSliceMixedCasimir_holds`

The declaration has no explicit parameters and concludes

$$
\mathrm{OmSymSlice}.
$$

Proof: fix $\varepsilon,E,j,F$. The conclusion has two parts.

First, if $F$ is symmetric, then for every $i:\mathrm{Fin}(j+1)$,

$$
\langle F,\mathrm{OmS}(\varepsilon,E,i)(F)\rangle
=
\langle F,\mathrm{OmS}(\varepsilon,E,0)(F)\rangle.
$$

Use D25 with the transposition $s_{0i}$. Since $F$ is fixed by every permutation, D27 rewrites the left side. Then use D41 to show the inner product is unchanged after applying the same permutation to both arguments, reducing the index to $0$.

Second,

$$
\langle F,\mathrm{OmS}(\varepsilon,E,0)(F)\rangle
=
\sum_{\alpha'\in I_{n,j}}
\langle \mathrm{sliceLin}(V,n,\alpha')(F),
\mathrm{OmS}(\varepsilon,E,0)(\mathrm{sliceLin}(V,n,\alpha')(F))\rangle.
$$

This follows from D42 and D31, which moves the first-position mixed Casimir through the first-position slice.

## D44. `Formalism.REAL.re_inner_self_indexArray`

With $V$ normed complex inner product, $n,j$ natural, and explicit $F:\mathrm{Arr}(V,n,j)$,

$$
\operatorname{Re}\langle F,F\rangle
=
\|F\|^2.
$$

Proof: use the standard identity equating the real part of the self-inner product with the square of the norm.

## D45. `Formalism.REAL.norm_sq_eq_sum_firstPositionSlice`

With the same ambient assumptions, for explicit $F:\mathrm{Arr}(V,n,j+1)$,

$$
\|F\|^2
=
\sum_{\alpha'\in I_{n,j}}
\|\mathrm{sliceLin}(V,n,\alpha')(F)\|^2.
$$

Proof: rewrite $\|F\|^2$ as the real part of $\langle F,F\rangle$ using D44, expand the inner product by D42 as a sum of slice inner products, take real parts of the finite sum, and identify each slice inner product with its norm square by D44.

## D46. `Formalism.REAL.nPos_of`

The declaration has explicit hypotheses

$$
h_{\mathrm{ca}}:\mathrm{CasArr},\qquad
h_{\mathrm{s}}:\mathrm{OmSymSlice},\qquad
h_{\mathrm{p}}:\mathrm{OmPlus},
$$

and concludes

$$
\mathrm{NPos}.
$$

Proof: fix all data appearing in `NPos`: a normed complex inner-product space $V$, natural numbers $n,j$, $\varepsilon,E,\mathrm{lam},g,u$, and assume `GlRel E`, `IsUnitary ε E`, `KHighest ε E (LamOf ε lam) u`, finite-dimensionality of `kSpan ε E u`, the lower bound condition on `lam`, and $F\in\mathrm{Nset}(\varepsilon,E,\mathrm{LamOf}(\varepsilon,\mathrm{lam}),u,j)$.

From membership in `Nset`, obtain that $F$ is admissible, symmetric, and every slice of $F$ lies in `Vplus`. Apply $h_{\mathrm{ca}}$ with $\Lambda=\mathrm{LamOf}(\varepsilon,\mathrm{lam})$, $u$, and index $j+1$ to get the Casimir formula

$$
\begin{aligned}
&\mathrm{CasK}_\varepsilon(\mathrm{arrE}(E,j+1))(F)\\
&=
\mathrm{CasK}_\varepsilon(\mathrm{positionsE}(V,n,j+1))(F)
+
(ckv_\varepsilon(\mathrm{LamOf}(\varepsilon,\mathrm{lam})))\bullet F\\
&\quad+
2\bullet \sum_{i:\mathrm{Fin}(j+1)}\mathrm{OmS}(\varepsilon,E,i)(F).
\end{aligned}
$$

The second part of `CasArr` gives

$$
0\le
\operatorname{Re}
\langle F,\mathrm{CasK}_\varepsilon(\mathrm{positionsE}(V,n,j+1))(F)\rangle.
$$

Using $h_{\mathrm{s}}$ and symmetry of $F$, all inner products $\langle F,\mathrm{OmS}(\varepsilon,E,i)(F)\rangle$ are equal to the one with $i=0$, so the sum over $\mathrm{Fin}(j+1)$ equals $(j+1)$ times that single term. The second part of $h_{\mathrm{s}}$ rewrites the $i=0$ term as a sum over first-position slices. Applying $h_{\mathrm{p}}$ to each slice, which lies in `Vplus`, gives

$$
(g-2n)\|F\|^2
\le
\operatorname{Re}
\langle F,\mathrm{OmS}(\varepsilon,E,0)(F)\rangle.
$$

Finally, combine the Casimir formula with these two inequalities and D44/D45. The real part of the scalar term is $ckv_\varepsilon(\mathrm{LamOf}(\varepsilon,\mathrm{lam}))\|F\|^2$; the real part of the doubled `OmS` sum is $2(j+1)$ times the real part of the $0$ term. The nonnegativity of the `positionsE` Casimir term and the displayed lower bound for the $0$ term yield exactly

$$
\begin{aligned}
&\bigl(ckv_\varepsilon(\mathrm{LamOf}(\varepsilon,\mathrm{lam}))
+
2((j:\mathbb R)+1)(g-2n)\bigr)\|F\|^2\\
&\le
\operatorname{Re}
\langle F,\mathrm{CasK}_\varepsilon(\mathrm{arrE}(E,j+1))(F)\rangle,
\end{aligned}
$$

which is the required instance of `NPos`.
