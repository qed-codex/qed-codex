---
module: "src/Formalism/SizeWindowBrackets/ChainSlopeWindows/ExistsNsmulMem.lean"
declarations: ["Formalism.LFunctionChainParameters.slopeLatticeData.smul_comm_integers_field", "Formalism.LFunctionChainParameters.slopeLatticeData.mem_idealSmul", "Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_le_span", "Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_mono_right", "Formalism.LFunctionChainParameters.slopeLatticeData.smul_mem_idealSmul", "Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_mul", "Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_one", "Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_coeIdeal", "Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_fg", "Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_inv_cancel", "Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_cancel_inv", "Formalism.LFunctionChainParameters.slopeLatticeData.span_idealSmul", "Formalism.LFunctionChainParameters.slopeLatticeData.rkK_idealSmul", "Formalism.LFunctionChainParameters.slopeLatticeData.absNorm_pos", "Formalism.LFunctionChainParameters.slopeLatticeData.finPl_ne_bot", "Formalism.LFunctionChainParameters.slopeLatticeData.finPl_coe_ne_zero", "Formalism.LFunctionChainParameters.slopeLatticeData.idealPow_ne_zero", "Formalism.LFunctionChainParameters.slopeLatticeData.locLen", "Formalism.LFunctionChainParameters.slopeLatticeData.locLen_subsingleton", "Formalism.LFunctionChainParameters.slopeLatticeData.locLen_quot_self", "Formalism.LFunctionChainParameters.slopeLatticeData.index_eq_length", "Formalism.LFunctionChainParameters.slopeLatticeData.slope_pair_of_slopes", "Formalism.LFunctionChainParameters.slopeLatticeData.length_at_span", "Formalism.LFunctionChainParameters.slopeLatticeData.HalfUnit", "Formalism.LFunctionChainParameters.slopeLatticeData.WUnit", "Formalism.LFunctionChainParameters.slopeLatticeData.halfUnit_of_le_one", "Formalism.LFunctionChainParameters.slopeLatticeData.halfUnit_mul", "Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_one", "Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_mul", "Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_inv", "Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_pow", "Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_zpow", "Formalism.LFunctionChainParameters.slopeLatticeData.idealPow_add", "Formalism.LFunctionChainParameters.slopeLatticeData.local_ideal_pow", "Formalism.LFunctionChainParameters.slopeLatticeData.slope_local", "Formalism.LFunctionChainParameters.slopeLatticeData.weighted_mean_lemma_of_slopes"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4eaa6d7b1cc9ba865be817d2f2099e8a97e81bb35e47f34e923dc416df057e24", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 77, "undecided": 31, "verified": 36, "wrong": 10}
---

# Setting

Let $K$ be a field with a number-field structure, let $O_K$ be its ring of integers, and let

$$
\operatorname{FinPl}(K)=\{w\subseteq O_K\mid w\text{ is a maximal ideal}\}.
$$

For $w\in\operatorname{FinPl}(K)$, write

$$
R_{\mathrm{loc}}(w)=\operatorname{Localization.AtPrime}(w.1).
$$

Let

$$
\mathrm{FI}=\operatorname{FractionalIdeal}(\operatorname{nonZeroDivisors}(O_K),K).
$$

We use the reference definitions `idealSmul`, `idealPow`, `ell`, `sgSum`, `modLat`, `lenAt`, `locScal`, `rkK`, `ht`, `muDef`, `muMaxDef`, and the reference propositions `SlopeRelationsIndex`, `IndexLen`, `SlopeRelationsLength`, `SlopesHypothesisFinitePlaces`, `LenAtSpan`, `LocIdealPow`, `SlopeRelationsLocal`, and `LemmaUFinitePlaceFamily`.

The module is noncomputable. It works inside the namespace `Formalism.LFunctionChainParameters.slopeLatticeData`, opens `Module`, `NumberField`, `Formalism.HN`, and `Formalism.HermitianLatticesTheory`, and all type parameters are in `Type` (universe $0$), not in an arbitrary universe.

We shall refer to the following ambient contexts:

- **Alg context:** $K$ is a field and number field; $V$ is an additive commutative group with a $K$-module structure and an $O_K$-module structure. The **AlgTower context** additionally assumes the scalar-tower compatibility between $O_K$, $K$, and $V$.
- **Ht context:** $K$ is a field, number field, star ring, and totally complex; $V$ is an additive commutative group with $K$-module and $O_K$-module structures, compatible by a scalar tower; $\iota$ is a finite type with decidable equality; $b$ is a $K$-basis of $V$; $X$ assigns to every infinite place a complex $\iota\times\iota$ matrix; and $h_X$ says every $X(v)$ has unit determinant.
- **Max context:** the same as the Ht context.
- **Len context:** $K$ is a field and number field; $V$ is an additive commutative group with an $O_K$-module structure.
- **Local context:** $K$ is a field and number field; $V$ has $K$-module, $O_K$-module, and scalar-tower structures.

---

## D1. `Formalism.LFunctionChainParameters.slopeLatticeData.smul_comm_integers_field`

In the AlgTower context, for $r\in O_K$, $a\in K$, and $x\in V$,

$$
r\cdot(a\cdot x)=a\cdot(r\cdot x).
$$

Proof: rewrite both $O_K$-scalars through the algebra map $O_K\to K$, use associativity of scalar multiplication, and commute the two elements of $K$.

## D2. `Formalism.LFunctionChainParameters.slopeLatticeData.mem_idealSmul`

In the Alg context without the scalar tower, let $I\subseteq K$ be an $O_K$-submodule, $L\subseteq V$ an $O_K$-submodule, $a\in K$, and $x\in V$. If $a\in I$ and $x\in L$, then

$$
a\cdot x\in\operatorname{idealSmul}(I,L).
$$

Proof: $a\cdot x$ is one of the spanning generators of the $O_K$-span defining $\operatorname{idealSmul}$.

## D3. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_le_span`

In the AlgTower context, for an $O_K$-submodule $I\subseteq K$ and an $O_K$-submodule $L\subseteq V$,

$$
\operatorname{idealSmul}(I,L)\le \left(\operatorname{span}_K L\right)\big|_{O_K}.
$$

Proof: use the universal property of the span. A generator $a\cdot x$ with $a\in I$, $x\in L$ lies in the restricted $K$-span because $x$ does and the $K$-span is closed under $K$-scalars.

## D4. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_mono_right`

In the Alg context without the scalar tower, for an $O_K$-submodule $I\subseteq K$ and $O_K$-submodules $L\le L'$ of $V$,

$$
\operatorname{idealSmul}(I,L)\le\operatorname{idealSmul}(I,L').
$$

Proof: the set of spanning generators for $L$ is contained in that for $L'$.

## D5. `Formalism.LFunctionChainParameters.slopeLatticeData.smul_mem_idealSmul`

In the AlgTower context, let $I',J\subseteq K$ be $O_K$-submodules, $L\subseteq V$, and $a\in K$. Assume

$$
\forall c\in J,\quad a c\in I'.
$$

If $y\in\operatorname{idealSmul}(J,L)$, then

$$
a\cdot y\in\operatorname{idealSmul}(I',L).
$$

Proof: induct over the spanning set defining $\operatorname{idealSmul}(J,L)$. On a generator $c\cdot x$, use $a(c x)=(a c)x$ and the hypothesis. The zero, addition, and $O_K$-scalar cases use D1.

## D6. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_mul`

In the AlgTower context, for $O_K$-submodules $I,J\subseteq K$ and $L\subseteq V$,

$$
\operatorname{idealSmul}(I\cdot J,L)
=
\operatorname{idealSmul}(I,\operatorname{idealSmul}(J,L)).
$$

Proof: prove both inclusions. The forward inclusion reduces $c\in I\cdot J$ to products $ab$ with $a\in I$, $b\in J$, then $(ab)x=a(bx)$. The reverse inclusion uses D5 with multiplication by $a$.

## D7. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_one`

In the AlgTower context, for every $O_K$-submodule $L\subseteq V$,

$$
\operatorname{idealSmul}(1,L)=L.
$$

Proof: both inclusions. Elements of the unit submodule of $K$ are algebra-map images from $O_K$; conversely, D2 with $1\in 1$ gives $x=1\cdot x\in\operatorname{idealSmul}(1,L)$.

## D8. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_coeIdeal`

In the AlgTower context, for an ideal $J\subseteq O_K$ and an $O_K$-submodule $L\subseteq V$,

$$
\operatorname{idealSmul}\big((J:\mathrm{FI})\text{ regarded as a submodule of }K,\;L\big)
=
J\cdot L.
$$

Proof: both inclusions. A generator $a x$ with $a$ in the coerced ideal has $a$ equal to an algebra-map image of some $r\in J$, giving $a x\in J\cdot L$. Conversely, every $r\cdot x$ with $r\in J$ lies in the `idealSmul` by D2.

## D9. `Formalism.LFunctionChainParameters.slopeLatticeData.lsm`

In the AlgTower context, for $c\in K$,

$$
\mathrm{lsm}(c):V\to V
$$

is the $O_K$-linear endomorphism obtained by restricting scalars from the $K$-linear map $x\mapsto c\cdot x$. Thus $\mathrm{lsm}(c)(x)=c\cdot x$.

## D10. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_spanSingleton`

In the AlgTower context, for $c\in K$ and an $O_K$-submodule $L\subseteq V$,

$$
\operatorname{idealSmul}\big(\operatorname{spanSingleton}(c),L\big)
=
L.\mathrm{map}(\mathrm{lsm}(c)).
$$

Proof: both inclusions. A generator $a x$ with $a$ in the singleton span has $a$ equal to an algebra-map image of $r c$; then $a x=c\cdot(r x)$, an image under $\mathrm{lsm}(c)$. Conversely, $c x$ lies in the `idealSmul` because $c$ belongs to its own singleton span.

## D11. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_fg`

In the AlgTower context, if $I\in\mathrm{FI}$ and $L\subseteq V$ is finitely generated, then

$$
\operatorname{idealSmul}(I,L)\text{ is finitely generated}.
$$

Proof: write $I=\operatorname{spanSingleton}(a)\cdot J$. Use D6, D8, and D10 to express the result as $J\cdot L$ followed by the map $\mathrm{lsm}(a)$. Since $O_K$ is Noetherian, $J\cdot L$ is finitely generated, and its image is finitely generated.

## D12. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_inv_cancel`

In the AlgTower context, if $I\in\mathrm{FI}$ and $I\ne0$, then for every $L\subseteq V$,

$$
\operatorname{idealSmul}\big(I^{-1},\operatorname{idealSmul}(I,L)\big)=L.
$$

Proof: use D6 to combine the two `idealSmul` operations into multiplication by $I^{-1}I$, then cancel $I^{-1}I=1$, and apply D7.

## D13. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_cancel_inv`

In the AlgTower context, if $I\ne0$, then

$$
\operatorname{idealSmul}\big(I,\operatorname{idealSmul}(I^{-1},L)\big)=L.
$$

Proof: same as D12, using D6, $II^{-1}=1$, and D7.

## D14. `Formalism.LFunctionChainParameters.slopeLatticeData.span_idealSmul`

In the AlgTower context, if $I\ne0$, then

$$
\operatorname{span}_K\big(\operatorname{idealSmul}(I,L)\big)
=
\operatorname{span}_K(L).
$$

Proof: one inclusion is D3. For the other, apply D3 to $I^{-1}$ and $\operatorname{idealSmul}(I,L)$, then use D12 to replace the double `idealSmul` by $L$.

## D15. `Formalism.LFunctionChainParameters.slopeLatticeData.rkK_idealSmul`

In the AlgTower context, if $I\ne0$, then

$$
\operatorname{rkK}\big(\operatorname{idealSmul}(I,L)\big)
=
\operatorname{rkK}(L).
$$

Proof: unfold `rkK` and apply D14.

## D16. `Formalism.LFunctionChainParameters.slopeLatticeData.rkK_pos`

Assume $K$ is a field and number field, $V$ is an additive commutative group with $K$-module and $O_K$-module structures, and $V$ is finite-dimensional over $K$. If $L\subseteq V$ is nonzero, then

$$
0<\operatorname{rkK}(L).
$$

Proof: if the $K$-span of $L$ had rank $0$, it would be the bottom submodule, forcing $L=\bot$, a contradiction.

## D17. `Formalism.LFunctionChainParameters.slopeLatticeData.ne_bot_of_rkK_pos`

In the Alg context without the scalar tower, if $0<\operatorname{rkK}(L)$, then $L\ne\bot$. Proof: if $L=\bot$, then its $K$-span is $\bot$ and has rank $0$.

## D18. `Formalism.LFunctionChainParameters.slopeLatticeData.fg_of_le`

Assume $K$ is a field and number field and $V$ is an additive commutative group with an $O_K$-module structure. If $M\subseteq V$ is finitely generated and $N\le M$, then $N$ is finitely generated. Proof: view $M$ as a finite $O_K$-module and use that $O_K$ is Noetherian.

## D19. `Formalism.LFunctionChainParameters.slopeLatticeData.ht_pos`

In the Ht context, if $L\subseteq V$ is finitely generated, then

$$
0<\operatorname{ht}(b,X,L).
$$

Proof: apply the second component of `place_lattice_structure` to $L$ and its finite generation.

## D20. `Formalism.LFunctionChainParameters.slopeLatticeData.ht_index`

In the Ht context, if $M\subseteq V$ is finitely generated, $N\le M$, and $\operatorname{rkK}(N)=\operatorname{rkK}(M)$, then

$$
\operatorname{ht}(b,X,N)
=
\operatorname{ht}(b,X,M)\,
\left(N.\mathrm{toAddSubgroup}.\mathrm{relIndex}(M.\mathrm{toAddSubgroup}):\mathbb R\right).
$$

Proof: obtain finite-dimensionality from the basis; use D18 to make $N$ finitely generated; choose a $K$-linearly independent spanning set for $N$; apply the second part of `height_gram_determinant` to this spanning lattice, to $N$, and to $M$. Multiplicativity of relative indices gives the product formula; the common positive factor is cancelled using D19.

## D21. `Formalism.LFunctionChainParameters.slopeLatticeData.muDef_eq_log`

In the Ht context, if $L\subseteq V$ is finitely generated and $L\ne\bot$, then

$$
\operatorname{muDef}(b,X,L)
=
-\frac{2\log(\operatorname{ht}(b,X,L))}
{(\operatorname{finrank}_{\mathbb Q}K)\cdot(\operatorname{rkK}L)}.
$$

Proof: use `size_maximal_slope` to get $\operatorname{muDef}=-2\log(\operatorname{size})$; expand `size`, use `Real.log_rpow`, D19, D16, D22, and `sizeMu_finrank_eq`.

## D22. `Formalism.LFunctionChainParameters.slopeLatticeData.finrank_pos'`

For $K$ a field and number field,

$$
0<(\operatorname{finrank}_{\mathbb Q}K:\mathbb R).
$$

Proof: cast `Module.finrank_pos` to the reals.

## D23. `Formalism.LFunctionChainParameters.slopeLatticeData.muDef_index`

In the Ht context, if $M\subseteq V$ is finitely generated, $N\le M$, $N\ne\bot$, and $\operatorname{rkK}(N)=\operatorname{rkK}(M)$, then

$$
\operatorname{muDef}(b,X,N)
=
\operatorname{muDef}(b,X,M)
-
\frac{2\log\!\left(N.\mathrm{toAddSubgroup}.\mathrm{relIndex}(M.\mathrm{toAddSubgroup}):\mathbb R\right)}
{(\operatorname{finrank}_{\mathbb Q}K)\cdot(\operatorname{rkK}M)}.
$$

Proof: use D18 to make $N$ finitely generated; apply D20 to compare heights; apply D21 to both sides; use `Real.log_mul` and D19 for positivity, then rearrange.

## D24. `Formalism.LFunctionChainParameters.slopeLatticeData.ht_ideal`

In the Ht context, if $L\subseteq V$ is finitely generated and $J\subseteq O_K$ is a nonzero ideal, then

$$
\operatorname{ht}(b,X,J\cdot L)
=
\operatorname{ht}(b,X,L)\,
(\operatorname{Ideal.absNorm}J:\mathbb R)^{\operatorname{rkK}L}.
$$

Proof: use `twist_span_smul` to show $\operatorname{rkK}(J\cdot L)=\operatorname{rkK}L$; apply D20 to $J\cdot L\le L$; use `twist_index` to identify the relative index.

## D25. `Formalism.LFunctionChainParameters.slopeLatticeData.ht_fractional`

In the Ht context, if $L\subseteq V$ is finitely generated and $I\in\mathrm{FI}$ is nonzero, then

$$
\operatorname{ht}(b,X,\operatorname{idealSmul}(I,L))
=
\operatorname{ht}(b,X,L)\,
\left((\operatorname{FractionalIdeal.absNorm}I:\mathbb Q):\mathbb R\right)^{\operatorname{rkK}L}.
$$

Proof: write $I=\operatorname{spanSingleton}(a)\cdot J$ with $a\ne0$ and $J\ne0$; use D24, D11, D15, and multiplicativity of the fractional-ideal absolute norm. Cancel the nonzero factor using D26.

## D26. `Formalism.LFunctionChainParameters.slopeLatticeData.absNorm_pos`

For $K$ a field and number field and $I\in\mathrm{FI}$, if $I\ne0$, then

$$
0<\left((\operatorname{FractionalIdeal.absNorm}I:\mathbb Q):\mathbb R\right).
$$

Proof: use `FractionalIdeal.absNorm_nonneg` and `FractionalIdeal.absNorm_eq_zero_iff`; cast the positive rational to real.

## D27. `Formalism.LFunctionChainParameters.slopeLatticeData.muDef_fractional`

In the Ht context, if $L\subseteq V$ is finitely generated, $L\ne\bot$, and $I\in\mathrm{FI}$ is nonzero, then

$$
\operatorname{muDef}(b,X,\operatorname{idealSmul}(I,L))
=
\operatorname{muDef}(b,X,L)
-
\frac{2\log\!\left((\operatorname{FractionalIdeal.absNorm}I:\mathbb Q):\mathbb R\right)}
{\operatorname{finrank}_{\mathbb Q}K}.
$$

Proof: use D15 and D17 to see the twisted lattice is nonzero; apply D21 to both lattices and D25 to compare heights; use D26 and logarithm laws, then rearrange.

## D28. `Formalism.LFunctionChainParameters.slopeLatticeData.muDef_le_muMaxDef`

In the Max context, let $b,X$ and assume $X(v)$ has unit determinant for all $v$. If $L\subseteq V$ is finitely generated, $Q\le L$, and $Q\ne\bot$, then

$$
\operatorname{muDef}(b,X,Q)\le\operatorname{muMaxDef}(b,X,L).
$$

Proof: use the first part of `place_lattice_structure` for $L$, then `slope_characterization` to show that the slope of any nonzero $Q\le L$ is at most $\operatorname{muMax}(L)$. Rewrite using the definitions and the positive rank of $Q$.

## D29. `Formalism.LFunctionChainParameters.slopeLatticeData.muMaxDef_le`

In the Max context, let $b,X$, let $L\ne\bot$, and let $B$ be real. If every nonzero $Q\le L$ satisfies $\operatorname{muDef}(b,X,Q)\le B$, then

$$
\operatorname{muMaxDef}(b,X,L)\le B.
$$

Proof: unfold `muMaxDef` and `muMax`; rewrite each hypothesis into an upper bound for the corresponding slope, then apply `csSup_le`.

## D30. `Formalism.LFunctionChainParameters.slopeLatticeData.muMaxDef_mono`

In the Max context, let $b,X$ with unit determinants. If $M$ is finitely generated, $N\le M$, and $N\ne\bot$, then

$$
\operatorname{muMaxDef}(b,X,N)\le\operatorname{muMaxDef}(b,X,M).
$$

Proof: apply D29 to $N$. Any nonzero $Q\le N$ also satisfies $Q\le M$, so D28 gives $\operatorname{muDef}(Q)\le\operatorname{muMaxDef}(M)$.

## D31. `Formalism.LFunctionChainParameters.slopeLatticeData.muMaxDef_fractional_le`

In the Max context, let $b,X$ with unit determinants. If $L$ is finitely generated, $L\ne\bot$, and $I\ne0$, then

$$
\operatorname{muMaxDef}(b,X,\operatorname{idealSmul}(I,L))
\le
\operatorname{muMaxDef}(b,X,L)
-
\frac{2\log\!\left((\operatorname{FractionalIdeal.absNorm}I:\mathbb Q):\mathbb R\right)}
{\operatorname{finrank}_{\mathbb Q}K}.
$$

Proof: apply D29 to the twisted lattice. For nonzero $Q\le\operatorname{idealSmul}(I,L)$, set $Q'=\operatorname{idealSmul}(I^{-1},Q)$; show $Q'\le L$, $Q'\ne\bot$, and $Q=\operatorname{idealSmul}(I,Q')$. Apply D27 to $Q'$ and D28 to get $\operatorname{muDef}(Q')\le\operatorname{muMaxDef}(L)$, then rearrange.

## D32. `Formalism.LFunctionChainParameters.slopeLatticeData.finPl_ne_bot`

For $w\in\operatorname{FinPl}(K)$,

$$
w.1\ne\bot.
$$

Proof: if $w.1=\bot$, then the maximal ideal is the bottom ideal, so $O_K$ would be a field, contradicting `NumberField.RingOfIntegers.not_isField` via `Ring.isField_iff_maximal_bot`.

## D33. `Formalism.LFunctionChainParameters.slopeLatticeData.finPl_coe_ne_zero`

For $w\in\operatorname{FinPl}(K)$,

$$
(w.1:\mathrm{FI})\ne0.
$$

Proof: use `FractionalIdeal.coeIdeal_ne_zero` and D32.

## D34. `Formalism.LFunctionChainParameters.slopeLatticeData.idealPow_ne_zero`

For $n:\operatorname{FinPl}(K)\to_0\mathbb Z$,

$$
\operatorname{idealPow}(n)\ne0.
$$

Proof: unfold `idealPow` as a finite product of integer powers of nonzero fractional ideals; use D33 and `zpow_ne_zero`.

## D35. `Formalism.LFunctionChainParameters.slopeLatticeData.log_absNorm_idealPow`

For $n:\operatorname{FinPl}(K)\to_0\mathbb Z$, a finite set $U$ of finite places, and $n.\mathrm{support}\subseteq U$,

$$
\log\!\left((\operatorname{FractionalIdeal.absNorm}(\operatorname{idealPow} n):\mathbb Q):\mathbb R\right)
=
\sum_{w\in U} (n(w):\mathbb R)\,
\log(\operatorname{Ideal.absNorm}(w.1):\mathbb R).
$$

Proof: rewrite the absolute norm of the finite product as a product of absolute norms raised to integer exponents; apply `Real.log_prod` and `Real.log_zpow`; extend the sum from the support to $U$, where the added terms vanish.

## D36. `Formalism.LFunctionChainParameters.slopeLatticeData.sgSum_eq`

For $\sigma,\tau:\operatorname{FinPl}(K)\to_0\mathbb Z$,

$$
\operatorname{sgSum}(\sigma,\tau)
=
-\frac{2\log((\operatorname{absNorm}(\operatorname{idealPow}(-\sigma)):\mathbb Q):\mathbb R)}
{\operatorname{finrank}_{\mathbb Q}K}
-
\frac{2\log((\operatorname{absNorm}(\operatorname{idealPow}\tau):\mathbb Q):\mathbb R)}
{\operatorname{finrank}_{\mathbb Q}K}.
$$

Proof: apply D35 to $-\sigma$ and $\tau$ with the common finite set $\sigma.\mathrm{support}\cup\tau.\mathrm{support}$; unfold `sgSum` and `ell`; split and rearrange the sums.

## D37. `Formalism.LFunctionChainParameters.slopeLatticeData.slope_formula`

No explicit parameters. The theorem asserts the proposition `SlopeRelationsIndex`. Its proof introduces the quantified field $K$, module $V$, finite index type, basis, matrices, two finitely supported integer functions, and two submodules. It sets $M_1=\operatorname{idealSmul}(\operatorname{idealPow}\tau,M)$. It uses D34 for nonzero fractional powers, D11 for finite generation, D15 for rank invariance, and D16 for positivity. The `muMaxDef` inequality uses D4, D30, D31, logarithm-of-product, and D36. The `muDef` equality unfolds `modLat`, applies D27 with $-\sigma$, D23 to $N\le M_1$, D15, D27 with $\tau$, and D36.

## D38. `Formalism.LFunctionChainParameters.slopeLatticeData.slope_twisted_lattice`

In the Ht context, let $b,X$ have unit determinants, let $\sigma,\tau:\operatorname{FinPl}(K)\to_0\mathbb Z$, and let $M\subseteq V$ be finitely generated and nonzero. Then

$$
\operatorname{muDef}\!\left(b,X,
\operatorname{modLat}\sigma\big(\operatorname{idealSmul}(\operatorname{idealPow}\tau,M)\big)\right)
=
\operatorname{muDef}(b,X,M)+\operatorname{sgSum}(\sigma,\tau).
$$

Proof: apply D37 with $N=\operatorname{idealSmul}(\operatorname{idealPow}\tau,M)$. The inclusion $N\le N$ is reflexive and the rank equality is D15. Take the second conclusion of D37; the relative index of $N$ in itself is $1$, so its logarithm vanishes.

## D39. `Formalism.LFunctionChainParameters.slopeLatticeData.locLen`

Let $R$ be a commutative ring, $w\subseteq R$ a prime ideal, and $Q$ an $R$-module. Then

$$
\operatorname{locLen}(w,Q)
$$

is the length, as an extended natural, of the localized module $Q$ at the complement of $w$, regarded as a module over $R_{\mathrm{loc}}(w)=\operatorname{Localization.AtPrime}(w)$.

## D40. `Formalism.LFunctionChainParameters.slopeLatticeData.locLen_exact`

Let $R$ be a commutative ring, $w$ a prime ideal, and let

$$
0\to N\xrightarrow{f} M\xrightarrow{g} P\to 0
$$

be an exact sequence of $R$-modules with $f$ injective and $g$ surjective. Then

$$
\operatorname{locLen}(w,M)
=
\operatorname{locLen}(w,N)+\operatorname{locLen}(w,P).
$$

Proof: localize at the complement of $w$; the localized sequence remains exact with injective and surjective localized maps; apply additivity of module lengths.

## D41. `Formalism.LFunctionChainParameters.slopeLatticeData.locLen_congr`

Let $w$ be prime and let $e:M\simeq N$ be an $R$-linear equivalence. Then

$$
\operatorname{locLen}(w,M)=\operatorname{locLen}(w,N).
$$

Proof: localize $e$ and $e^{-1}$; both localized maps are injective. Apply length monotonicity under injective maps in both directions and use antisymmetry.

## D42. `Formalism.LFunctionChainParameters.slopeLatticeData.locLen_subsingleton`

If $Q$ is a subsingleton $R$-module, then

$$
\operatorname{locLen}(w,Q)=0.
$$

Proof: the localized module is subsingleton, so its length is zero.

## D43. `Formalism.LFunctionChainParameters.slopeLatticeData.locLen_quot_ne`

Let $w,m$ be maximal ideals with $w\ne m$. Then

$$
\operatorname{locLen}(w,R/m)=0.
$$

Proof: since $m\not\le w$, choose $s\in m\setminus w$. In the localization at $w$, $s$ becomes a unit, while its image in $R/m$ is zero, so the localized quotient is subsingleton.

## D44. `Formalism.LFunctionChainParameters.slopeLatticeData.locLen_quot_self`

For a maximal ideal $m$,

$$
\operatorname{locLen}(m,R/m)=1.
$$

Proof: show that the localization of $R/m$ at $m$ is a simple module. It is nonzero, and every nonzero element generates it because elements outside $m$ become units. Apply the characterization of length one for simple modules.

## D45. `Formalism.LFunctionChainParameters.slopeLatticeData.card_eq_prod_locLen`

Let $R$ be a commutative ring. For every natural number $n$ and every finite $R$-module $Q$ with $\operatorname{Nat.card}Q=n$, there exists a finitely supported function

$$
k:\{p\subseteq R\mid p\text{ is maximal}\}\to_0\mathbb N
$$

such that for every maximal ideal $w$,

$$
\operatorname{locLen}(w,Q)=(k(w):\mathbb N_\infty),
$$

and

$$
\operatorname{Nat.card}Q
=
\prod_{w} \operatorname{Nat.card}(R/w)^{k(w)}.
$$

Proof: strong induction on $n$. If $Q$ is a subsingleton, take $k=0$. Otherwise choose a nonzero simple quotient $Q/Q_1$, isomorphic to $R/m_0$ for some maximal $m_0$. Apply induction to $Q_1$ to get $k_1$, and set $k=k_1+\mathrm{single}(m_0,1)$. Use D40 for the exact sequence $0\to Q_1\to Q\to Q/Q_1\to0$, D41 for the isomorphism with $R/m_0$, D43 for other maximal ideals, D44 for $m_0$, and multiplicativity of cardinalities for the submodule $Q_1$.

## D46. `Formalism.LFunctionChainParameters.slopeLatticeData.index_finsupp`

In the Len context, let $A,B\subseteq V$ be $O_K$-submodules and assume

$$
B.\mathrm{toAddSubgroup}.\mathrm{relIndex}(A.\mathrm{toAddSubgroup})\ne0.
$$

Then there exists $k:\operatorname{FinPl}(K)\to_0\mathbb N$ such that for every $w\in\operatorname{FinPl}(K)$,

$$
\operatorname{lenAt}(w,A,B)=(k(w):\mathbb N_\infty),
$$

and

$$
B.\mathrm{toAddSubgroup}.\mathrm{relIndex}(A.\mathrm{toAddSubgroup})
=
\prod_{w} \operatorname{Ideal.absNorm}(w.1)^{k(w)}.
$$

Proof: consider the finite quotient $A/(B\cap A)$. Apply D45 with $R=O_K$. Identify $\operatorname{Nat.card}(O_K/w)$ with $\operatorname{Ideal.absNorm}(w.1)$.

## D47. `Formalism.LFunctionChainParameters.slopeLatticeData.index_eq_length`

No explicit parameters. The theorem asserts the proposition `IndexLen`. Proof: apply D46 to obtain $k$. Each `lenAt` is the coercion of a natural number, hence not $\top$. The support is finite because it is contained in the finite support of $k$. The product formula follows from D46 and comparison with the finitary product over the support of $k$.

## D48. `Formalism.LFunctionChainParameters.slopeLatticeData.relIndex_ne_zero`

In the Ht context, let $b,X$ have unit determinants. If $M$ is finitely generated, $N\le M$, and $\operatorname{rkK}N=\operatorname{rkK}M$, then

$$
N.\mathrm{toAddSubgroup}.\mathrm{relIndex}(M.\mathrm{toAddSubgroup})\ne0.
$$

Proof: if the relative index were zero, D20 would give $\operatorname{ht}(N)=0$. But D18 makes $N$ finitely generated, so D19 gives $\operatorname{ht}(N)>0$, a contradiction.

## D49. `Formalism.LFunctionChainParameters.slopeLatticeData.slope_via_lengths`

No explicit parameters. The theorem asserts the proposition `SlopeRelationsLength`. Proof: apply D37 to get the `muMaxDef` inequality and the `muDef` equality with a relative-index term. Use D48 to know the relative index is nonzero, then D46 to write it as a finite product with exponents $k(w)$. The hypothesis on $\beta$ gives $k(w)=\operatorname{rkK}(M)\beta(w)$. Rewrite the logarithm of the relative index as a finite sum using D35-type logarithm manipulations.

## D50. `Formalism.LFunctionChainParameters.slopeLatticeData.slope_pair_of_slopes`

No explicit parameters. The theorem asserts the proposition `SlopesHypothesisFinitePlaces`. Proof: introduce the finite-place family and all hypotheses. For each index $u$, apply D49 to the data at $u$. The two numerical conclusions of D49 give the two components needed for the `WeightedMeanLemmas.Slopes2` statement. The hypothesis $\operatorname{sgSum}(\sigma_u,\tau_u)=Sg_0-dr_u$ is used to rewrite the right-hand sides.

## D51. `Formalism.LFunctionChainParameters.slopeLatticeData.length_at_span_localized`

Let $R$ be a commutative ring, $V$ an $R$-module, $w$ a prime ideal, and suppose $V$ is also a module over $S=\operatorname{Localization.AtPrime}(w)$ with compatible scalar tower from $R$. Let $A,B\subseteq V$ be $R$-submodules with $B\le A$. Let $A''$ be an $S$-submodule of $V$ equal to the localization of $A$ at $w$ via the canonical localized submodule using the identity map. Then

$$
\operatorname{locLen}\big(w,A/(B\cap A)\big)
=
\operatorname{length}_S\left(
A''\big/\left(\operatorname{span}_S(B)\cap A''\right)
\right).
$$

Proof: substitute the equality defining $A''$. Identify the localization of $B\cap A$ with the preimage of the $S$-span of $B$. Use the canonical isomorphism between the localized quotient and the quotient of the localized submodules, and invariance of length under this isomorphism.

## D52. `Formalism.LFunctionChainParameters.slopeLatticeData.length_at_span`

No explicit parameters. The theorem asserts the proposition `LenAtSpan`. Proof: introduce $K,V,w$, the local module and scalar tower, and $A,B$ with $B\le A$. Apply D51 with $A''=\operatorname{span}_{R_{\mathrm{loc}}(w)}(A)$. The required equality of $A''$ with the localized submodule follows from `Submodule.localized'_eq_span`.

## D53. `Formalism.LFunctionChainParameters.slopeLatticeData.slope_via_lengths_ideal`

In the Ht context, let $b,X$ have unit determinants, let $\tau:\operatorname{FinPl}(K)\to_0\mathbb Z$, let $M\subseteq V$ be finitely generated and nonzero, and let $J\subseteq O_K$ be a nonzero ideal. Then

$$
\sum_{w\in\operatorname{FinPl}(K)}^{\mathrm{fin}}
2\,\ell(w)\,
\frac{\left(\operatorname{lenAt}\big(w,
\operatorname{idealSmul}(\operatorname{idealPow}\tau,M),
J\cdot \operatorname{idealSmul}(\operatorname{idealPow}\tau,M)
\big).\mathrm{toNat}:\mathbb R\right)}
{\operatorname{rkK}M}
=
\frac{2\log(\operatorname{Ideal.absNorm}J:\mathbb R)}
{\operatorname{finrank}_{\mathbb Q}K}.
$$

Proof: set $M_1=\operatorname{idealSmul}(\operatorname{idealPow}\tau,M)$. Apply D37 with $\sigma=0$ and $N=J\cdot M_1$ to get an equality for `muDef`. Apply D49 with

$$
\beta(w)=\frac{\operatorname{lenAt}(w,M_1,J\cdot M_1).\mathrm{toNat}}{\operatorname{rkK}M}.
$$

Compare the two expressions for `muDef`; use `twist_index` to identify the relative index, D15 for the rank, and simplify logarithms and field expressions.

## D54. `Formalism.LFunctionChainParameters.slopeLatticeData.HalfUnit`

For $K$ a field and number field, an ideal $w\subseteq O_K$, and $J\in\mathrm{FI}$, the proposition `HalfUnit(w,J)` means:

$$
\exists t\in O_K,\quad t\notin w\ \wedge\
\forall x\in J,\ \exists y\in O_K,\quad
\operatorname{alg}(y)=\operatorname{alg}(t)\,x.
$$

Here $x\in J$ is regarded as an element of $K$, and $\operatorname{alg}:O_K\to K$ is the algebra map. No primality of $w$ is assumed.

## D55. `Formalism.LFunctionChainParameters.slopeLatticeData.WUnit`

For $K$, $w\subseteq O_K$, and $J\in\mathrm{FI}$,

$$
\operatorname{WUnit}(w,J)
\iff
J\ne0\ \wedge\ \operatorname{HalfUnit}(w,J)\ \wedge\
\operatorname{HalfUnit}(w,J^{-1}).
$$

No primality of $w$ is assumed.

## D56. `Formalism.LFunctionChainParameters.slopeLatticeData.halfUnit_of_le_one`

Let $w$ be a prime ideal and $J\in\mathrm{FI}$ with $J\le1$. Then `HalfUnit(w,J)` holds. Proof: take $t=1$, which is not in the prime ideal $w$. For $x\in J\le1$, use the characterization of elements of the unit fractional ideal to write $x$ as the image of some $y\in O_K$; then $y$ witnesses the required condition.

## D57. `Formalism.LFunctionChainParameters.slopeLatticeData.halfUnit_mul`

Let $w$ be prime. If `HalfUnit(w,I)` and `HalfUnit(w,J)`, then `HalfUnit(w,I*J)`. Proof: choose witnesses $t_1,t_2\notin w$ for $I,J$. Then $t_1t_2\notin w$ because $w$ is prime. For an element of $I*J$, use induction on products; products multiply the witnesses and sums add them.

## D58. `Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_one`

For a prime ideal $w$,

$$
\operatorname{WUnit}(w,1)
$$

holds. Proof: $1\ne0$; both `HalfUnit(w,1)` and `HalfUnit(w,1^{-1})` follow from D56 because $1\le1$.

## D59. `Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_mul`

For a prime ideal $w$, if `WUnit(w,I)` and `WUnit(w,J)`, then `WUnit(w,I*J)`. Proof: the product is nonzero; the first `HalfUnit` follows from D57; the second follows from D57 applied to the inverses, using $(I*J)^{-1}=I^{-1}*J^{-1}$.

## D60. `Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_inv`

For any ideal $w$, if `WUnit(w,I)`, then `WUnit(w,I^{-1})`. No primality is needed. Proof: $I^{-1}\ne0$ because $I\ne0$; the two `HalfUnit` components are swapped, using $I^{-1}{}^{-1}=I$.

## D61. `Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_pow`

For a prime ideal $w$, if `WUnit(w,I)`, then for every $k\in\mathbb N$,

$$
\operatorname{WUnit}(w,I^k).
$$

Proof: induction on $k$, using D58 for $k=0$ and D59 for the successor step.

## D62. `Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_zpow`

For a prime ideal $w$, if `WUnit(w,I)`, then for every $k\in\mathbb Z$,

$$
\operatorname{WUnit}(w,I^k).
$$

Proof: write $k=n$ or $k=-n$. Use D61 for nonnegative $n$, and D60 together with D61 for the negative case.

## D63. `Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_other`

For distinct finite places $w,w'\in\operatorname{FinPl}(K)$,

$$
\operatorname{WUnit}(w.1,(w'.1:\mathrm{FI}))
$$

holds. Proof: $w'.1\ne0$ by D33. The first `HalfUnit` follows from D56 because an integral ideal is contained in $1$. For the inverse, use $w'\not\le w$ to choose $t\in w'\setminus w$. Then $t\notin w$, and for $x\in(w')^{-1}$, one has $t x\in w'(w')^{-1}=1$.

## D64. `Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_self`

Let $w\in\operatorname{FinPl}(K)$ and $\varpi\in O_K$ with $\varpi\in w.1$ and $\varpi\notin w.1^2$. Then

$$
\operatorname{WUnit}\left(w.1,\;
(w.1:\mathrm{FI})\cdot
\big(\operatorname{spanSingleton}(\operatorname{alg}(\varpi))\big)^{-1}
\right)
$$

holds. Proof: set $P=\operatorname{spanSingleton}(\operatorname{alg}\varpi)$. Show $P\le w.1$, hence $P\cdot(w.1)^{-1}\le1$. Construct the first `HalfUnit` by finding $t\in O_K$ whose image lies in $P\cdot(w.1)^{-1}$ but $t\notin w.1$; the condition $\varpi\notin w.1^2$ is used to rule out all such $t$ lying in $w.1$. The second `HalfUnit` follows from D56 and the inequality $P\cdot(w.1)^{-1}\le1$.

## D65. `Formalism.LFunctionChainParameters.slopeLatticeData.idealPow_add`

For $m,n:\operatorname{FinPl}(K)\to_0\mathbb Z$,

$$
\operatorname{idealPow}(m+n)
=
\operatorname{idealPow}(m)\operatorname{idealPow}(n).
$$

Proof: unfold `idealPow` as a finite product. Use additivity of finitely supported products and $z^{a+b}=z^a z^b$, where the base ideals are nonzero by D33.

## D66. `Formalism.LFunctionChainParameters.slopeLatticeData.wUnit_idealPow`

Let $w\in\operatorname{FinPl}(K)$, $\varpi\in w.1$, $\varpi\notin w.1^2$, and $n:\operatorname{FinPl}(K)\to_0\mathbb Z$. Then

$$
\operatorname{WUnit}\left(w.1,\;
\operatorname{idealPow}(n)\cdot
\left(\operatorname{spanSingleton}(\operatorname{alg}\varpi)^{n(w)}\right)^{-1}
\right)
$$

holds. Proof: use induction on the finitely supported function $n$. The zero case is D58. The addition case uses D65, additivity of evaluation, $z^{a+b}=z^a z^b$, and D59. The single-generator case splits: if the generator is $w$, use D64 and D62; otherwise use D63 and D62.

## D67. `Formalism.LFunctionChainParameters.slopeLatticeData.spanSingleton_zpow`

For $x\in K$ and $k\in\mathbb Z$,

$$
\big(\operatorname{spanSingleton}(x)\big)^k
=
\operatorname{spanSingleton}(x^k).
$$

Proof: split $k\ge0$ and $k<0$. In the nonnegative case use the power rule for singleton fractional ideals; in the negative case also use the inverse rule for singleton fractional ideals.

## D68. `Formalism.LFunctionChainParameters.slopeLatticeData.idealSmul_le_span_loc`

In the Local context, let $w\subseteq O_K$ be prime, suppose $V$ is a module over $S=\operatorname{Localization.AtPrime}(w)$ with compatible scalar tower from $O_K$, let $J\in\mathrm{FI}$, and assume `HalfUnit(w,J)`. Then for every $L\subseteq V$,

$$
\operatorname{idealSmul}(J,L)
\le
\left(\operatorname{span}_S(L)\right)\big|_{O_K}.
$$

Proof: take $t\notin w$ witnessing `HalfUnit`. For a generator $a x$ with $a\in J$, $x\in L$, choose $y$ with $\operatorname{alg}(y)=\operatorname{alg}(t)a$. Then $t(a x)=y x$. Since $t$ becomes a unit in $S$, $a x$ lies in the $S$-span of $L$.

## D69. `Formalism.LFunctionChainParameters.slopeLatticeData.span_loc_idealSmul`

Under the hypotheses of D68, if $J\in\mathrm{FI}$ satisfies `WUnit(w,J)`, then

$$
\operatorname{span}_S\big(\operatorname{idealSmul}(J,L)\big)
=
\operatorname{span}_S(L).
$$

Proof: one inclusion is D68 using the first `HalfUnit` of `WUnit`. For the reverse, apply D68 to $J^{-1}$ and to $\operatorname{idealSmul}(J,L)$. Since $J\ne0$, D12 gives $\operatorname{idealSmul}(J^{-1},\operatorname{idealSmul}(J,L))=L$. Thus $L$ is contained in the $S$-span of $\operatorname{idealSmul}(J,L)$, and taking spans gives the other inclusion.

## D70. `Formalism.LFunctionChainParameters.slopeLatticeData.local_ideal_pow`

No explicit parameters. The theorem asserts the proposition `LocIdealPow`. Proof: introduce $K,V,w,\varpi,n,M$ and the local module structures. Let $P=\operatorname{spanSingleton}(\operatorname{alg}\varpi)$. Use D66 to show

$$
\operatorname{WUnit}\left(w.1,\operatorname{idealPow}(n)P^{-n(w)}\right).
$$

Factor

$$
\operatorname{idealPow}(n)
=
\big(\operatorname{idealPow}(n)P^{-n(w)}\big)P^{n(w)}.
$$

Apply D6 to split the `idealSmul` and D10 to identify the action of $P^{n(w)}$. Use D69 to replace the `WUnit` factor by the same $S$-span as $M$. Finally use D67 to identify $P^{n(w)}$ with $\operatorname{spanSingleton}(\operatorname{alg}\varpi^{n(w)})$.

## D71. `Formalism.LFunctionChainParameters.slopeLatticeData.locScal_one`

In the Local context, let $w\in\operatorname{FinPl}(K)$, suppose $V$ is a module over $R_{\mathrm{loc}}(w)$, and let $L\subseteq V$. Then

$$
\operatorname{locScal}(w,1,L)
=
\operatorname{span}_{R_{\mathrm{loc}}(w)}(L).
$$

Proof: unfold `locScal`; multiplication by $1$ is the identity, so the image of $L$ is $L$.

## D72. `Formalism.LFunctionChainParameters.slopeLatticeData.le_of_loc`

In the Local context, suppose $V$ is a module over $R_{\mathrm{loc}}(w)$ for every finite place $w$, with compatible scalar towers from $O_K$. Let $A,B\subseteq V$ be $O_K$-submodules. If for every $w$,

$$
\operatorname{span}_{R_{\mathrm{loc}}(w)}(A)
\le
\operatorname{span}_{R_{\mathrm{loc}}(w)}(B),
$$

then $A\le B$.

Proof: take $x\in A$ and suppose $x\notin B$. Let $I=B.\mathrm{colon}\{x\}$. If $I\ne\top$, choose a maximal ideal $m\supseteq I$ and set $w=\langle m,\text{maximality}\rangle$. Since $x\in\operatorname{span}_{R_{\mathrm{loc}}(w)}(B)$, localized membership gives $s\in m$ with $s x\in B$. Then $s\in I\subseteq m$, contradiction. Hence $I=\top$, so $1\in I$, meaning $x\in B$.

## D73. `Formalism.LFunctionChainParameters.slopeLatticeData.length_congr_sub`

Let $V$ be an additive commutative group, $R$ a commutative ring, and $V$ an $R$-module. If $A_1=A_2$ are $R$-submodules and $B\le A_1$ is an $R$-submodule, then

$$
\operatorname{length}_R(A_1/(B\cap A_1))
=
\operatorname{length}_R(A_2/(B\cap A_2)).
$$

Proof: substitute the equality $A_1=A_2$.

## D74. `Formalism.LFunctionChainParameters.slopeLatticeData.slope_local`

No explicit parameters. The theorem asserts the proposition `SlopeRelationsLocal`. Proof: introduce all data. Use D70 to identify localizations of $\operatorname{idealSmul}(\operatorname{idealPow} n,L)$ with the corresponding `locScal` submodules. Use D72 to deduce the global inclusion

$$
N\le \operatorname{idealSmul}(\operatorname{idealPow}\tau,M)
$$

from the given local inequalities, and use D72 and the local equalities to prove $N'=\operatorname{modLat}\sigma N$. Use D52 to identify the local lengths with `lenAt` values. Then apply D49 to the global inclusion and rank equality, and rewrite $N'$ to obtain the required `muMaxDef` inequality and `muDef` equality.

## D75. `Formalism.LFunctionChainParameters.slopeLatticeData.rlocToK`

For $K$ a field and number field and $w\in\operatorname{FinPl}(K)$,

$$
\mathrm{rlocToK}(w):R_{\mathrm{loc}}(w)\to K
$$

is the ring hom obtained by localizing the algebra map $O_K\to K$ at the complement of the prime ideal $w.1$. Equivalently, it is the unique localization lift extending $\operatorname{alg}:O_K\to K$, using that every element outside $w.1$ maps to a nonzero element of $K$, hence to a unit.

## D76. `Formalism.LFunctionChainParameters.slopeLatticeData.slope_local_nonvacuous`

In the Local context, for $\sigma,\tau:\operatorname{FinPl}(K)\to_0\mathbb Z$ and $M\subseteq V$, there exist module structures on $V$ over $R_{\mathrm{loc}}(w)$ for all $w$, compatible scalar towers from $O_K$, a choice $\varpi:\operatorname{FinPl}(K)\to O_K$, and submodules $N,N'\subseteq V$ such that

$$
\forall w,\quad \varpi(w)\in w.1\ \wedge\ \varpi(w)\notin w.1^2,
$$

$$
\operatorname{rkK}N=\operatorname{rkK}M,
$$

$$
\forall w,\quad
\operatorname{locScal}(w,1,N)
\le
\operatorname{locScal}(w,\operatorname{alg}(\varpi(w))^{\tau(w)},M),
$$

and

$$
\forall w,\quad
\operatorname{locScal}(w,1,N')
=
\operatorname{locScal}(w,\operatorname{alg}(\varpi(w))^{-\sigma(w)},N).
$$

Proof: define the local module structure via `Module.compHom V (rlocToK w)` and the scalar tower using the lift equation for `rlocToK`. Choose $\varpi(w)\in w.1\setminus w.1^2$. Set

$$
N=\operatorname{idealSmul}(\operatorname{idealPow}\tau,M),
\qquad
N'=\operatorname{modLat}\sigma N.
$$

The rank equality follows from D15. The local inequalities and equality follow from D70 and D71.

## D77. `Formalism.LFunctionChainParameters.slopeLatticeData.weighted_mean_lemma_of_slopes`

No explicit parameters. The theorem asserts the proposition `LemmaUFinitePlaceFamily`. Proof: introduce the finite nonempty family and all data. Apply `WeightedMeanLemmas.weighted_mean_claimU` to the index type $J$, with the given data and the function $u\mapsto\operatorname{rkK}(M_u)$. The needed `WeightedMeanLemmas.Slopes2` hypothesis is supplied by D50. The remaining side condition is positivity of each $\operatorname{rkK}(M_u)$, which follows from D16 because $M_u\ne\bot$ and each $V_u$ is finite-dimensional over $K$ via the basis $b_u$.
