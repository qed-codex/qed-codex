---
module: "src/Lib/PadicComparison/Primitive/Periods.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "dcc47281f268523b1d11d480c875bb01fdd0c268c197b8d7b64026e2271ef708", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 1, "verified": 1, "wrong": 11}
---

# Setting

All declarations lie in the namespace `New.Variety`. The namespaces `CategoryTheory`, `TensorProduct`, `Functor`, `Period`, `PadicTest`, `AlgebraTensorModule`, `WittVector`, `PadicInt`, `ZMod` and `Comparison` are open. Nothing is stated as noncomputable for the whole module. The noncomputable declarations are marked individually below.

**Notation used in this account.** Composition of functors "first $F$, then $G$" is written $G\circ F$. This is a notational choice of mine.
- $L(A)$ denotes the $\mathbb F_p$-algebra of locally constant functions $\operatorname{Spec}A\to\mathbb F_p$, i.e. the value of `locConstAlg` at the underlying ring of a test ring $A$.
- $O^\flat$ is `OFlat` and $A_{\inf}=W(O^\flat)$.

**Ambient variables.**
- $p:\mathbb N$ is a prime (`ThePrime p`).
- $S$ is a commutative ring in `Type`. It carries an $A_{\inf}$-algebra structure (`[Algebra New.Period.Ainf S]`, omitted in D6) and a $\mathbb Z_p$-algebra structure (`[Algebra (PadicInt p) S]`, omitted in D7), and $\mathbb Z_p\to A_{\inf}\to S$ is a scalar tower (`[IsScalarTower (PadicInt p) New.Period.Ainf S]`, omitted in D6 and D7).
- $b$ is a commutative ring in an arbitrary universe, with an $\mathbb F_p$-algebra structure. It is only used if a declaration mentions it, and none of the declarations below does.
- $K$ is a commutative ring in `Type`, with:
  - an $S$-algebra structure, and $K$ flat over $S$ (`[Module.Flat S K]`, assumed only in D12 and D13; omitted in D6, D8, and D9);
  - a $\mathbb Z_p$-algebra structure, with $\mathbb Z_p\to S\to K$ a scalar tower.
- $\Psi:\mathsf{PadicTest}\to\mathsf{Mod}_K$ is an implicit functor.
- $\theta$ is a natural isomorphism from the functor $\mathsf{PadicTest}\to\mathsf{Mod}_K$ given by $c\mapsto K\otimes_S(\text{underlying }S\text{-module of }(\mathrm{periodAlg}\,S)(\mathrm{tilt}(c)))$ to $\Psi$. Here `periodAlg S` is applied to the tilt $\mathrm{tilt}(c)=c^\flat$, which is an $O^\flat$-algebra, and `tensorWith K K` denotes extension of scalars to $K$: $X\mapsto K\otimes_S X$ on $\mathsf{Mod}_S$ (and $X\mapsto K\otimes_{\mathbb Z_p} X$ on $\mathsf{Mod}_{\mathbb Z_p}$).

**Local instances.** The ring $b$ is made a $\mathbb Z_p$-algebra by pulling its $\mathbb F_p$-structure back along $\mathbb Z_p\to W(\mathbb F_p)\to\mathbb F_p$, the second map being the zeroth Witt coefficient. This instance is noncomputable. A second local instance makes $\mathbb Z_p,\mathbb F_p,b$ a scalar tower.

**Universes.** $S$ and $K$ lie in `Type`. The index types in the module-valued functors are in `Type` or `Type 1` as in the reference material: `TestRing` and `PadicTest` lie in `Type 1`. The types $Y$ in D11 lie in `Type`. In D1 the types $W,X,Y,Z$ are in arbitrary universes.

---

## D1. `New.Variety.IsReductionMod.comp_of_exact_of_comp`

Recall that "`IsReductionMod m f`" says that $f$ is surjective and that $f(x)=0$ exactly when $x=m\cdot y$ for some $y$.

**Statement.**
- Types: $W,X,Y,Z$, with $W$ carrying a scalar action of $\mathbb N$ and $X,Y,Z$ abelian groups.
- Data: a natural number $m$, additive maps $q:X\to Y$ and $\pi:X\to Z$, and a function $j:W\to X$.
- Hypotheses, in order:
  1. $q$ is a reduction mod $m$;
  2. the sequence $X\xrightarrow{m\cdot}X\xrightarrow{\pi}Z$ is exact, i.e. $\pi(x)=0\iff x\in mX$;
  3. $\pi\circ j$ is a reduction mod $m$.
- Conclusion: $q\circ j$ is a reduction mod $m$.

**Proof.**
1. From hypotheses 1 and 2, $q(x)=0\iff x\in mX\iff\pi(x)=0$ for every $x\in X$.
2. Kernel part. For $w\in W$, $q(jw)=0\iff\pi(jw)=0\iff w=m\cdot y$ for some $y$. The last equivalence is hypothesis 3.
3. Surjectivity. Given $y\in Y$, pick $x$ with $q(x)=y$. By surjectivity of $\pi\circ j$ pick $w$ with $\pi(jw)=\pi(x)$. Then $\pi(jw-x)=0$, so $q(jw-x)=0$ by step 1. Hence $q(jw)=y$.

---

## D2. `New.Variety.wittLocConst` (noncomputable abbrev)

The argument $p$ is explicit. It is a functor $\mathsf{TestRing}\to\mathsf{CommAlg}(\mathbb Z_p)$, defined as the composite of:
- the inclusion of test rings into commutative rings;
- `locConstAlg`;
- the Witt-vector functor `wittFunctor` with base $\mathbb Z_p$.

A test ring $A$ goes to $W(L(A))$, the $p$-typical Witt vectors of $L(A)$, viewed as a $\mathbb Z_p$-algebra.

---

## D3. `New.Variety.wittIncludeRight` (noncomputable def)

**Parameters.** $S$ is explicit, with its ambient instances. $p$ is implicit. $A:\mathsf{TestRing}$ is explicit.

**What it is.** A $\mathbb Z_p$-algebra homomorphism
$$W(L(A))\ \longrightarrow\ S\otimes_{A_{\inf}}W(O^\flat\otimes_{\mathbb F_p}L(A)).$$
The target is the value at $A$ of: the functor `oFlatLocConst`, then `wittFunctor`, then base change to $S$, then restriction of scalars to $\mathbb Z_p$. The functor `oFlatLocConst` sends $A$ to $O^\flat\otimes_{\mathbb F_p}L(A)$.

**Underlying ring map.** Let $\iota:L(A)\to O^\flat\otimes L(A)$ be $x\mapsto 1\otimes x$. The map is $w\mapsto 1\otimes W(\iota)(w)$. Here $W(\iota)$ is the Witt-vector map, and $B\mapsto 1\otimes B$ is the right inclusion into $S\otimes_{A_{\inf}}B$.

**$\mathbb Z_p$-linearity.** For $z\in\mathbb Z_p$, the Witt vector map $W(\iota)$ carries the image of $z$ in $W(L(A))$ to the image of $z$ in $A_{\inf}$ acting on $W(O^\flat\otimes L(A))$. This is checked coordinatewise, using that the right inclusion is an algebra map and that the cast $\mathbb Z_p\to\mathbb Z_p$ is the identity. Then the scalar tower $\mathbb Z_p,A_{\inf},S$ gives $1\otimes(\text{image of }z)=(\text{image of }z\text{ in }S)\otimes1$.

---

## D4. `New.Variety.wittLocConstBaseChange` (noncomputable def)

**Parameters.** $S$ is explicit.

**What it is.** A natural transformation of functors $\mathsf{TestRing}\to\mathsf{CommAlg}(S)$ from "$A\mapsto S\otimes_{\mathbb Z_p}W(L(A))$" to "$A\mapsto S\otimes_{A_{\inf}}W(O^\flat\otimes L(A))$". The source functor is `wittLocConst p` followed by base change to $S$. The target is `oFlatLocConst`, then `wittFunctor`, then base change to $S$.

It is the image, under the inverse of the bijection `baseChangeTranspose` (between $S$-algebra transformations out of a base change and $\mathbb Z_p$-algebra transformations), of the $\mathbb Z_p$-algebra transformation whose component at $A$ is `wittIncludeRight S A`. On components it is therefore $s\otimes w\mapsto s\cdot\mathrm{wittIncludeRight}(w)$.

---

## D5. `New.Variety.wittLocConstToPeriodAlg` (noncomputable def)

**Parameters.** $S$ is explicit.

**What it is.** A natural transformation of functors $\mathsf{TestRing}\to\mathsf{Mod}_S$ from the underlying module of $S\otimes_{\mathbb Z_p}W(L(A))$ to the underlying module of $(\mathrm{periodAlg}\,S)(O^\flat\otimes L(A))$. In the source, `tensorWith S S` is formed with respect to $\mathbb Z_p\to S$.

It is the transformation of underlying modules induced by the composite of two algebra transformations:
1. `wittLocConstBaseChange S`;
2. the canonical map `algCompletion.of S p` from $S\otimes_{A_{\inf}}W(O^\flat\otimes L(A))$ to its $p$-adic completion, which is $(\mathrm{periodAlg}\,S)(O^\flat\otimes L(A))$.

---

## D6. `New.Variety.wittLocConstCancelIso` (noncomputable def)

**Parameters.** $p$, $S$, $K$ are explicit, in this order, with the ambient instances except that `[Algebra New.Period.Ainf S]`, `[IsScalarTower (PadicInt p) New.Period.Ainf S]`, and `[Module.Flat S K]` are omitted.

**What it is.** A natural isomorphism of functors $\mathsf{TestRing}\to\mathsf{Mod}_K$
$$K\otimes_{\mathbb Z_p}W(L(A))\ \cong\ K\otimes_S\big(S\otimes_{\mathbb Z_p}W(L(A))\big).$$
The component at $A$ is the inverse of the cancellation isomorphism `cancelBaseChange` (for $\mathbb Z_p\to S\to K$, applied to the module $W(L(A))$), regarded as an isomorphism of $K$-modules. Naturality is checked on pure tensors and holds by reflexivity.

---

## D7. `New.Variety.wittToPeriodAlg` (noncomputable abbrev)

**Parameters.** $S$ is explicit (carrying `[CommRing S]` and `[Algebra New.Period.Ainf S]`; `[Algebra (PadicInt p) S]` and `[IsScalarTower (PadicInt p) New.Period.Ainf S]` are omitted), $B$ is an $O^\flat$-algebra (explicit), and $w\in W(B)$ is explicit.

**What it is.** An element of $(\mathrm{periodAlg}\,S)(B)$, the $p$-adic completion of $S\otimes_{A_{\inf}}W(B)$. It is the image of $1\otimes w$ under the canonical map into the completion with respect to the ideal generated by $p$.

---

## D8. `New.Variety.primitivePeriodMap` (noncomputable def)

**Parameters.** $K$ and $\theta$ are explicit. $p$, $S$, $\Psi$ are implicit. The flatness hypothesis `[Module.Flat S K]` is omitted.

**What it is.** A natural transformation of functors $\mathsf{PadicTest}\to\mathsf{Mod}_K$ from $c\mapsto K\otimes_{\mathbb Z_p}W(L(\mathrm{genericTest}(c)))$ to $\Psi$. Here `genericTest` sends a $p$-adic test with ring $R$ to the test ring $R[1/p]$.

It is the composite of three transformations.
1. The whiskering by `genericTest` of the following composite:
   - first the hom of `wittLocConstCancelIso p S K`;
   - then the transformation `wittLocConstToPeriodAlg S`, whiskered with `tensorWith K K` (i.e. $K\otimes_S -$).
   
   Its target is $c\mapsto K\otimes_S(\text{module of }(\mathrm{periodAlg}\,S)(O^\flat\otimes L(\mathrm{genericTest}\,c)))$.
2. The transformation `primitiveMap`, from $O^\flat\otimes_{\mathbb F_p}L(R[1/p])$ to $c^\flat$, whiskered with "underlying $S$-module of $\mathrm{periodAlg}\,S$, then $K\otimes_S -$" (`tensorWith K K`).
3. The hom of $\theta$.

---

## D9. `New.Variety.primitivePeriodMap_app_tmul`

The flatness hypothesis on $K$ over $S$ is omitted from this lemma.

**Statement.** For $c:\mathsf{PadicTest}$, $a\in K$ and $x\in W(L(\mathrm{genericTest}\,c))$,
$$\mathrm{primitivePeriodMap}(K,\theta)_c(a\otimes_{\mathbb Z_p} x)=\theta_c\Big(a\otimes_S\mathrm{wittToPeriodAlg}_S\big(c^\flat,\ W(\lambda_c)(x)\big)\Big).$$
Here $\lambda_c$ is the component at $c$ of `locConstToTilt`, regarded as a ring map $L(R[1/p])\to c^\flat$, and $W(\lambda_c)$ is the induced map on Witt vectors.

**Proof.** The statement reduces, by congruence along $y\mapsto\theta_c(a\otimes y)$, to an equality of two elements of $(\mathrm{periodAlg}\,S)(c^\flat)$.
1. Rewrite the left one using `adicMap_algebraMap`, which says that the completion map applied to the image of an element of the ring is the image of the mapped element.
2. This leaves an equality of pure tensors in $S\otimes_{A_{\inf}}W(c^\flat)$. The first factors agree since $1\cdot1=1$. The second factors agree because the scalar $1\in O^\flat$ acts trivially. This uses how the extension of `locConstToTilt` to $O^\flat$-algebras behaves on elements.

---

## D10. `New.Variety.isPerfectTorsionFree_oFlatLocConst`

**Statement.** For every test ring $A$, the $O^\flat$-algebra $O^\flat\otimes_{\mathbb F_p}L(A)$ is perfect and $p^\flat$ acts regularly on it, where $p^\flat=\xi\bmod p$.

**Proof.**
- Perfectness: apply `perfectRing_tensor` with $p=0$ in $\mathbb Z/p$ (`ZMod.natCast_self`) to the two perfect $\mathbb F_p$-algebras $O^\flat$ and $L(A)$. The second is perfect by `perfectRing_locConstAlg`.
- Regularity of $p^\flat$: by `IsSMulRegular.of_ne_zero`, using `pFlat_ne_zero`.

---

## D11. `New.Variety.IsReductionMod.comp_wittLocConstBaseChange`

**Statement.** The ring $S$, with its $A_{\inf}$- and $\mathbb Z_p$-algebra structures and the scalar tower, is restated. Hypotheses, in order:
- $A:\mathsf{TestRing}$;
- $Y:\mathrm{Type}$, an abelian group;
- an additive map $q$ from $S\otimes_{A_{\inf}}W(O^\flat\otimes L(A))$ to $Y$;
- $q$ is a reduction mod $p$.

Conclusion: $q\circ(\mathrm{wittLocConstBaseChange}\,S)_A$ is a reduction mod $p$.

**Proof.** Write $L=L(A)$.
1. By D10, $O^\flat\otimes L$ is perfect.
2. Let $g:W(L)\to L$ be the zeroth Witt coefficient, a $\mathbb Z_p$-algebra map. Let $f:A_{\inf}\to O^\flat$ be the structure map, as an $A_{\inf}$-linear map. Record the scalar tower $\mathbb Z_p,A_{\inf},O^\flat$ and the compatibility of the $\mathbb Z_p$- and $\mathbb F_p$-scalars on $O^\flat$ and $L$. The latter holds since $\mathbb Z_p\to\mathbb F_p$ is surjective.
3. By `isReductionMod_constantCoeff_and_isCompleteTorsionFree`, the zeroth coefficient is a reduction mod $p$ on $W(L)$, on $W(O^\flat\otimes L)$ and on $A_{\inf}=W(O^\flat)$. With `IsReductionMod.lTensor` we get:
   - $\mathrm{id}_S\otimes g$ is a reduction mod $p$;
   - $\mathrm{id}_S\otimes\mathrm{wittConstCoeff}(O^\flat\otimes L)$ is a reduction mod $p$.
4. By `IsReductionMod.bijective_rTensor`, the map $f\otimes_{\mathbb Z_p}L$ is bijective. The inputs are that $f$ (scalars restricted to $\mathbb Z_p$) is a reduction mod $p$ and that $p$ kills $L$.
5. Define the $S$-linear equivalence $E:S\otimes_{\mathbb Z_p}L\simeq S\otimes_{A_{\inf}}(O^\flat\otimes_{\mathbb F_p}L)$ as a composite:
   - the inverse of `cancelBaseChange` for $\mathbb Z_p,A_{\inf},S$ and the module $L$;
   - the map induced on the second factor by the bijection $f\otimes L$;
   - the identification of $O^\flat\otimes_{\mathbb Z_p}L$ with $O^\flat\otimes_{\mathbb F_p}L$ (`equivOfCompatibleSMul`).
6. Check on pure tensors: $\mathrm{wittConstCoeff}\circ(\mathrm{wittLocConstBaseChange}\,S)_A$ (after base change to $S$) equals $E\circ(g\text{ base-changed to }S)$. Both send $s\otimes x$ to $s\otimes(1\otimes g(x))$. In particular the underlying functions agree.
7. Apply D1 with $\pi=\mathrm{id}_S\otimes\mathrm{wittConstCoeff}(O^\flat\otimes L)$, $j=(\mathrm{wittLocConstBaseChange}\,S)_A$, and the given $q$.
   - Exactness of $\pi$ with respect to multiplication by $p$ is the kernel part of the reduction property from step 3.
   - $\pi\circ j=E\circ(\mathrm{id}_S\otimes g)$ by step 6. It is surjective, since $E$ is bijective and $\mathrm{id}\otimes g$ is surjective. Its kernel equals the kernel of $\mathrm{id}\otimes g$, since $E$ is injective, and that kernel is $p$ times the source by step 3.
   - So $\pi\circ j$ is a reduction mod $p$, and D1 gives the conclusion.

---

## D12. `New.Variety.primitivePeriodMap_isBijective`

**Statement.** The variables $p,S,K,\Psi,\theta$ are as in the Setting, restated with $K$ and $\theta$ explicit. Further hypotheses, in order:
- `hS`: $(S,K)$ is a period ring pair (`IsPeriodRingPair p S K`);
- implicit data $N$ (an abelian-group-valued functor on `TestRing`), $N'$ (one on `PadicTest`), and a natural transformation $\alpha:N'\to N\circ\mathrm{genericTest}$;
- `hN`: $N$ has flat base change;
- `hN'`: $N'$ has flat base change;
- `h_finite`: for every $n$, $H^n(N,\text{ellAdicCoeff})$ is a finitely generated $\mathbb Z_p$-module;
- `h_primitive`: the comparison map built from `primitiveMap`, $\alpha$ and the coefficient functor "almost coefficients of the $O^\flat$-module $O^\flat\otimes_{A_{\inf}}S$" is bijective in every degree (`CoeffCompBijective`).

Conclusion: the comparison $H^n(N,\ \cdot)\to H^n(N',\ \cdot)$ determined by `genericTest`, the transformation $\mathrm{primitivePeriodMap}(K,\theta)$ and $\alpha$ is bijective for all $n$.

**Proof.**
1. For $t\ne0$ in $\mathbb Z_p$, $t$ divides $p^{v(t)}$, by `unitCoeff_spec` (unit times power of $p$).
2. $S$ is a torsion-free $\mathbb Z_p$-module by `isTorsionFree_of_dvd_pow`, using the regularity of $p$ on $S$ (`hS.isSMulRegular_natCast`) and step 1. Over the discrete valuation ring $\mathbb Z_p$ this gives flatness of $S$ by instance.
3. $\mathbb Z_p$ is complete and torsion-free: $p$ is regular since it is nonzero, and completeness holds since the maximal ideal equals $(p)$.
4. For every test ring $A$, $W(L(A))$ is complete and torsion-free, by `isCompleteTorsionFree_wittVector`.
5. For every $A$, $(\mathrm{periodAlg}\,S)(O^\flat\otimes L(A))$ is complete and torsion-free, by `isCompleteTorsionFree_completion`. The regularity input comes from `isSMulRegular_tensor_witt` with `hS.regular` and D10.
6. For every $A$ and every reduction mod $p$ out of the module $(\mathrm{periodAlg}\,S)(O^\flat\otimes L(A))$, its composite with $(\mathrm{wittLocConstToPeriodAlg}\,S)_A$ is a reduction mod $p$. Precompose with the algebra map into the completion (`IsReductionMod.comp_algebraMap`), then apply D11.
7. By `h_finite` and `Module.rank_lt_aleph0`, each $H^n(N,\text{ellAdicCoeff})$ has $\mathbb Z_p$-rank below $\aleph_0$.
8. By `HasFlatBaseChange.isBijective_of_isReductionMod`, the comparison along the identity of `TestRing`, with coefficient map `wittLocConstToPeriodAlg S` and $\alpha=\mathrm{id}_N$, is bijective. The inputs are:
   - $W=\mathbb Z_p$, $\Theta=\mathrm{wittLocConst}\,p$, $X=\mathrm{oFlatLocConst}$ followed by $\mathrm{periodAlg}\,S$;
   - `hN`, steps 3–7, `irreducible_p`, and `hS.isCompleteTorsionFree`.
9. By `Comparison.IsBijective.baseChangeMap_bijective_iff` with `hN`, and the bijectivity of the base-change map from `hN S K K`, the statement of step 8 becomes bijectivity of the comparison with coefficient functor `tensorWith K K` ($K\otimes_S -$).
10. By `CoeffCompBijective.periodAlg_of_almostCoeff`, `h_primitive` gives bijectivity of the comparison for `primitiveMap`, $\alpha$ and the functor "underlying $S$-module of $\mathrm{periodAlg}\,S$, then $K\otimes_S -$" (`tensorWith K K`). The inputs are:
    - `hN`, `hS`;
    - `hN' S K K` applied to $\mathrm{tilt}$ followed by any $G$;
    - D10 and `PadicTest.isPerfectTorsionFree_tilt`.
11. By transitivity (`Comparison.IsBijective.trans`) of steps 9 and 10, with the composition law verified by reflexivity, the comparison for the composite transformation (the whiskered step 9 map followed by `primitiveMap`) is bijective.
12. Finally, `isBijective_iff_of_coeff_iso` transfers this to the comparison built from $\mathrm{primitivePeriodMap}(K,\theta)$. It is used with the isomorphism induced by `wittLocConstCancelIso` on coefficients, and the inverse of the isomorphism induced by $\theta$. The required commutative square holds by reflexivity, via `eq_comp_inv`.

---

## D13. `New.Variety.exists_primitive_period_comparison`

**Statement.** The variables $p,S,K,\Psi,\theta$ are as in the Setting, with $K$ and $\theta$ explicit, together with the hypothesis `hS` that $(S,K)$ is a period ring pair. The conclusion is that there is a natural transformation $\gamma$ from $c\mapsto K\otimes_{\mathbb Z_p}W(L(\mathrm{genericTest}\,c))$ to $\Psi$ with two properties.

1. For every $c$, $a\in K$ and $x\in W(L(\mathrm{genericTest}\,c))$,
$$\gamma_c(a\otimes_{\mathbb Z_p} x)=\theta_c\Big(a\otimes_S\mathrm{wittToPeriodAlg}_S\big(c^\flat,\ W(\lambda_c)(x)\big)\Big),$$
with $\lambda_c$ the component of `locConstToTilt` at $c$.

2. For all implicit $N$, $N'$ and $\alpha:N'\to N\circ\mathrm{genericTest}$ as in D12: if $N$ and $N'$ have flat base change, each $H^n(N,\text{ellAdicCoeff})$ is finitely generated over $\mathbb Z_p$, and the comparison for `primitiveMap`, $\alpha$ and the almost-coefficient functor of $O^\flat\otimes_{A_{\inf}}S$ is bijective in every degree, then the comparison determined by `genericTest`, $\gamma$ and $\alpha$ is bijective in every degree.

**Proof.** Take $\gamma=\mathrm{primitivePeriodMap}(K,\theta)$. Property 1 is D9 and property 2 is D12 applied with `hS`.
