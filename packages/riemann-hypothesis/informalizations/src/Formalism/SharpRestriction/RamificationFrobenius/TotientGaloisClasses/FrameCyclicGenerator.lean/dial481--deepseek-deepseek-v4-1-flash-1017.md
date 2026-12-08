---
module: "src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/FrameCyclicGenerator.lean"
declarations: ["Formalism.HC.cycIso", "Formalism.HC.cycIso_one", "Formalism.HC.cycIso_apply"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cc8f35ca682429c740af8e2b3e2d3176de35e01086c2a0c690099895adf3ae41", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 39, "undecided": 33, "verified": 3, "wrong": 3}
---

# Setting

The whole module is in a noncomputable section. Its ambient namespace is `Formalism.HC`; the first eight declarations are in `Formalism.HC.Frame`, and the module opens `Formalism.FrobeniusOrbits` and `Formalism.TwoAdicCyclotomicDecomposition`. We write $\operatorname{Add}(G)$ for `Additive G` and $\operatorname{Mult}(G)$ for `Multiplicative G`. No custom notation is introduced.

In the initial section, the implicit ambient data are a type $A'$ in `Type` (universe $0$) with an implicit additive commutative group structure, and an implicit natural number $n$. The explicit parameters are $e:\mathbb N$, an equivalence $\varepsilon:\operatorname{Idx} n\simeq A'$, an additive homomorphism $h':A'\to \operatorname{Add}(\mathrm{HGrp}\, e)$, a proof $hs:\operatorname{Surjective} h'$, an element $a':A'$, and a proof

$$
hk:\quad \forall k\in\mathbb Z,\ h'(k\cdot a')=0\Rightarrow k\cdot a'=0 .
$$

Later, for `ofGroup` and its properties, the implicit hypothesis that $A'$ is finite (`Fintype A'`) is added. In the cyclic section, $e:\mathbb N$ and $a':\mathbb Z/2^e\mathbb Z$ are explicit variables. All types mentioned, such as `Frame`, `Idx n`, and `HGrp e`, are in `Type` (universe $0$) as stated.

## D1. `Formalism.HC.Frame.ofEquiv`

For the data above, `ofEquiv` constructs a frame $\Phi$ as follows. Its `e` field is $e$, and its `ord` field is $n$. The additive commutative group structure on $\operatorname{Idx} n$ is the transport of the given additive group structure on $A'$ along the equivalence $\varepsilon$. The field `h0` is the additive homomorphism

$$
\operatorname{Idx} n\to \operatorname{Add}(\mathrm{HGrp}\, e),\qquad x\mapsto h'(\varepsilon x).
$$

The field `projection_surjective_field` is the proof that this map is surjective, obtained from $hs$ and surjectivity of $\varepsilon$. The generator field `gen0` is $\varepsilon^{-1}(a')$. The field `zsmul_generator_eq_zero_of_projection` states that for every integer $k$, if $h_0(k\cdot \varepsilon^{-1}(a'))=0$, then $k\cdot \varepsilon^{-1}(a')=0$; this is proved from $hk$ by transporting $k$-scalar multiplication through the additive equivalence induced by $\varepsilon$. The explicit parameters are $e,\varepsilon,h',hs,a',hk$; the implicit parameters are $A'$, $n$, and the additive commutative group structure on $A'$.

## D2. `Formalism.HC.Frame.ofEquivIso`

For the same data, `ofEquivIso` is an additive equivalence

$$
(\texttt{ofEquiv}\, e\,\varepsilon\,h'\,hs\,a'\,hk).A \simeq A'
$$

whose underlying equivalence is $\varepsilon$. It is obtained by transporting the additive group structure along $\varepsilon$ and taking the induced additive equivalence. Its explicit parameters are again $e,\varepsilon,h',hs,a',hk$; the implicit parameters are $A'$, $n$, and the additive commutative group structure on $A'$.

## D3. `Formalism.HC.Frame.ofEquivIso_apply`

For every $t\in (\texttt{ofEquiv}\, e\,\varepsilon\,h'\,hs\,a'\,hk).A$,

$$
\texttt{ofEquivIso}\, e\,\varepsilon\,h'\,hs\,a'\,hk\;(t)=\varepsilon(t).
$$

The proof is by definitional equality (`rfl`).

## D4. `Formalism.HC.Frame.ofEquiv_h`

For every $t\in (\texttt{ofEquiv}\, e\,\varepsilon\,h'\,hs\,a'\,hk).A$,

$$
(\texttt{ofEquiv}\, e\,\varepsilon\,h'\,hs\,a'\,hk).h(t)
=
h'(\texttt{ofEquivIso}\, e\,\varepsilon\,h'\,hs\,a'\,hk\;t).
$$

The proof is by definitional equality: the `h` field is exactly the composition of $h'$ with the additive equivalence of D2.

## D5. `Formalism.HC.Frame.ofEquiv_generator`

The additive equivalence of D2 sends the generator `a0` of the constructed frame to $a'$:

$$
\texttt{ofEquivIso}\, e\,\varepsilon\,h'\,hs\,a'\,hk
\bigl((\texttt{ofEquiv}\, e\,\varepsilon\,h'\,hs\,a'\,hk).a0\bigr)=a'.
$$

The proof uses that `a0` is $\varepsilon^{-1}(a')$ and the underlying map of the equivalence is $\varepsilon$, so it is the standard inverse-image calculation.

## D6. `Formalism.HC.Frame.ofEquiv_order`

The additive order `n0` of the generator of the constructed frame equals the additive order of $a'$:

$$
(\texttt{ofEquiv}\, e\,\varepsilon\,h'\,hs\,a'\,hk).n0
=
\operatorname{addOrderOf}(a').
$$

The proof uses D5 to identify the image of the generator under the additive equivalence with $a'$. Additive order is preserved by the injective additive homomorphism underlying `ofEquivIso`, using `addOrderOf_injective`.

## D7. `Formalism.HC.Frame.ofGroup`

Assume additionally that $A'$ is finite, with implicit `Fintype A'`. Let $\varepsilon$ be the inverse of the chosen equivalence `Fintype.equivFin A'`, so

$$
\varepsilon:\operatorname{Idx}(\operatorname{Fintype.card} A')\simeq A'.
$$

Then `ofGroup` is `ofEquiv` applied with $n=\operatorname{Fintype.card} A'$ and this $\varepsilon$. Thus it is a frame whose `ord` is $\operatorname{Fintype.card} A'$, whose additive group is transported along the chosen finite enumeration, whose `h0` sends an index $x$ to $h'(\varepsilon x)$, whose generator is $\varepsilon^{-1}(a')$, and whose surjectivity and kernel conditions are inherited from $hs$ and $hk$. Its explicit parameters are $e,h',hs,a',hk$; the implicit parameters are $A'$, its additive commutative group structure, and `Fintype A'`.

## D8. `Formalism.HC.Frame.ofGroupIso`

For the same data, `ofGroupIso` is the additive equivalence

$$
(\texttt{ofGroup}\, e\,h'\,hs\,a'\,hk).A \simeq A'
$$

obtained from `ofEquivIso` using the same finite enumeration. Its underlying map is $\varepsilon=(\texttt{Fintype.equivFin }A')^{-1}$. Its explicit parameters are $e,h',hs,a',hk$; the implicit parameters are $A'$, its additive commutative group structure, and `Fintype A'`.

## D9. `Formalism.HC.Frame.ofGroup_e`

For all the data,

$$
(\texttt{ofGroup}\, e\,h'\,hs\,a'\,hk).e=e.
$$

The proof is by definitional equality.

## D10. `Formalism.HC.Frame.ofGroup_ord`

For all the data,

$$
(\texttt{ofGroup}\, e\,h'\,hs\,a'\,hk).ord
=
\operatorname{Fintype.card} A'.
$$

The proof is by definitional equality.

## D11. `Formalism.HC.Frame.ofGroup_h`

For every $t\in (\texttt{ofGroup}\, e\,h'\,hs\,a'\,hk).A$,

$$
(\texttt{ofGroup}\, e\,h'\,hs\,a'\,hk).h(t)
=
h'(\texttt{ofGroupIso}\, e\,h'\,hs\,a'\,hk\;t).
$$

The proof is by definitional equality.

## D12. `Formalism.HC.Frame.ofGroup_generator`

The additive equivalence of D8 sends the generator of the constructed frame to $a'$:

$$
\texttt{ofGroupIso}\, e\,h'\,hs\,a'\,hk
\bigl((\texttt{ofGroup}\, e\,h'\,hs\,a'\,hk).a0\bigr)=a'.
$$

The proof is the corresponding instance of D5.

## D13. `Formalism.HC.Frame.ofGroup_order`

The additive order of the generator of the constructed frame is the additive order of $a'$:

$$
(\texttt{ofGroup}\, e\,h'\,hs\,a'\,hk).n0
=
\operatorname{addOrderOf}(a').
$$

The proof is the corresponding instance of D6.

## D14. `Formalism.HC.cycIso`

For each natural number $e$, `cycIso e` is a multiplicative group isomorphism

$$
\operatorname{Mult}(\mathbb Z/2^e\mathbb Z)\simeq \mathrm{HGrp}\, e.
$$

It is chosen classically from the existence assertion in the ninth conjunct of the theorem `hostGroup e`. Apart from this choice, the defining property is D15. The parameter $e$ is explicit. The definition is noncomputable.

## D15. `Formalism.HC.cycIso_one`

For each $e$,

$$
\texttt{cycIso}\,e(\operatorname{ofAdd}1)
=
\texttt{hcl}\,e\,(\texttt{u5}\,(e+2)).
$$

The proof applies `Classical.choose_spec` to the witness chosen in D14 from `hostGroup e`.

## D16. `Formalism.HC.cycIso_apply`

For every $e$ and every $i\in\mathbb Z/2^e\mathbb Z$,

$$
\texttt{cycIso}\,e(\operatorname{ofAdd} i)
=
\bigl(\texttt{hcl}\,e\,(\texttt{u5}\,(e+2))\bigr)^{i.\mathrm{val}}.
$$

Here $i.\mathrm{val}$ is the natural representative of $i$. The proof uses an auxiliary nonzero-modulus instance for $2^e$, writes $\operatorname{ofAdd} i$ as the $i.\mathrm{val}$-th power of $\operatorname{ofAdd}1$ in multiplicative notation, applies the multiplicative homomorphism `cycIso e`, and then uses D15.

## D17. `Formalism.HC.cycHom`

For each $e$, `cycHom e` is the additive homomorphism

$$
\mathbb Z/2^e\mathbb Z\longrightarrow \operatorname{Add}(\mathrm{HGrp}\, e)
$$

whose underlying function sends $i$ to

$$
\operatorname{Additive.ofMul}\bigl(\texttt{cycIso}\,e(\operatorname{ofAdd} i)\bigr).
$$

It is additive because `cycIso e` is multiplicative and addition in the source corresponds to multiplication after applying `ofAdd`. The parameter $e$ is explicit.

## D18. `Formalism.HC.cycHom_apply`

For every $e$ and $i\in\mathbb Z/2^e\mathbb Z$,

$$
\texttt{cycHom}\,e(i)
=
\operatorname{Additive.ofMul}
\bigl(\bigl(\texttt{hcl}\,e\,(\texttt{u5}\,(e+2))\bigr)^{i.\mathrm{val}}\bigr).
$$

The proof unfolds `cycHom` and uses D16.

## D19. `Formalism.HC.cycHom_bijective`

For every $e$, the additive homomorphism `cycHom e` is bijective. The proof observes that its underlying function is the composite of the bijections `Multiplicative.ofAdd`, `cycIso e`, and `Additive.ofMul`, hence is bijective.

## D20. `Formalism.HC.idxZMod`

For each $n:\mathbb N$ with implicit hypothesis `NeZero n`, `idxZMod n` is an equivalence

$$
\operatorname{Idx} n\simeq \mathbb Z/n\mathbb Z.
$$

It is the underlying equivalence `ZMod.finEquiv n`. Thus an index $t:\operatorname{Idx} n$ is sent to the residue class whose natural representative is $t.\mathrm{val}$. The parameter $n$ is explicit; the nonzero hypothesis is implicit.

## D21. `Formalism.HC.idxZMod_val`

For each $n$ with `NeZero n` and each $t:\operatorname{Idx} n$,

$$
(\texttt{idxZMod}\,n(t)).\mathrm{val}
=
\operatorname{Fin.val}(t).
$$

The proof splits on $n$. The case $n=0$ is impossible by `NeZero n`; in the successor case the equality is definitional.

## D22. `Formalism.HC.cycHom_ker`

For every $e$, every $a'\in\mathbb Z/2^e\mathbb Z$, and every $k\in\mathbb Z$, if

$$
\texttt{cycHom}\,e(k\cdot a')=0,
$$

then $k\cdot a'=0$. The proof uses the injectivity part of D19: both $k\cdot a'$ and $0$ map to $0$ under `cycHom e`, so injectivity gives the conclusion.

## D23. `Formalism.HC.frameCyc`

For every $e$ and every $a'\in\mathbb Z/2^e\mathbb Z$, `frameCyc e a'` is the frame obtained by applying `ofEquiv` with

$$
n=2^e,\qquad
\varepsilon=\texttt{idxZMod}\,(2^e),\qquad
h'=\texttt{cycHom}\,e,\qquad
hs=\text{the surjectivity from D19},\qquad
hk=\text{the kernel condition from D22},
$$

and with generator $a'$. Hence its `ord` is $2^e$, its `h0` sends $x$ to $\texttt{cycHom}\,e(\texttt{idxZMod}\,(2^e)(x))$, and its generator is the inverse image of $a'$ under `idxZMod (2^e)`. The parameters $e$ and $a'$ are explicit.

## D24. `Formalism.HC.frameCycIso`

For every $e$ and $a'\in\mathbb Z/2^e\mathbb Z$, `frameCycIso e a'` is the additive equivalence

$$
(\texttt{frameCyc}\,e\,a').A\simeq \mathbb Z/2^e\mathbb Z
$$

obtained from `ofEquivIso` with the same data as in D23. Its underlying map is `idxZMod (2^e)`. The parameters $e$ and $a'$ are explicit.

## D25. `Formalism.HC.frameCyc_e`

For every $e$ and $a'\in\mathbb Z/2^e\mathbb Z$,

$$
(\texttt{frameCyc}\,e\,a').e=e.
$$

The proof is by definitional equality.

## D26. `Formalism.HC.frameCyc_ord`

For every $e$ and $a'\in\mathbb Z/2^e\mathbb Z$,

$$
(\texttt{frameCyc}\,e\,a').ord=2^e.
$$

The proof is by definitional equality.

## D27. `Formalism.HC.frameCyc_val`

For every $e$, every $a'\in\mathbb Z/2^e\mathbb Z$, and every $t\in(\texttt{frameCyc}\,e\,a').A$,

$$
(\texttt{frameCycIso}\,e\,a'(t)).\mathrm{val}=t.\mathrm{val}.
$$

The left-hand value is the natural representative in $\mathbb Z/2^e\mathbb Z$; the right-hand value is the finite-index value. The proof is D21 applied to $n=2^e$.

## D28. `Formalism.HC.frameCyc_h`

For every $e$, $a'\in\mathbb Z/2^e\mathbb Z$, and $t\in(\texttt{frameCyc}\,e\,a').A$,

$$
(\texttt{frameCyc}\,e\,a').h(t)
=
\operatorname{Additive.ofMul}
\bigl(\bigl(\texttt{hcl}\,e\,(\texttt{u5}\,(e+2))\bigr)^{t.\mathrm{val}}\bigr).
$$

The proof first identifies the left side with $\texttt{cycHom}\,e(\texttt{frameCycIso}\,e\,a'(t))$, then applies D18 and D27.

## D29. `Formalism.HC.frameCyc_h_injective`

For every $e$ and $a'\in\mathbb Z/2^e\mathbb Z$, the homomorphism

$$
(\texttt{frameCyc}\,e\,a').h
$$

is injective. The proof rewrites $h$ as the composite of `cycHom e` with `frameCycIso e a'`; injectivity of `cycHom e` from D19 and injectivity of the additive equivalence `frameCycIso e a'` give the result.

## D30. `Formalism.HC.frameCyclic_generator`

For every $e$ and $a'\in\mathbb Z/2^e\mathbb Z$,

$$
\texttt{frameCycIso}\,e\,a'
\bigl((\texttt{frameCyc}\,e\,a').a0\bigr)=a'.
$$

The proof is the corresponding instance of D5.

## D31. `Formalism.HC.frameCyclic_order`

For every $e$ and $a'\in\mathbb Z/2^e\mathbb Z$,

$$
(\texttt{frameCyc}\,e\,a').n0
=
\operatorname{addOrderOf}(a').
$$

The proof is the corresponding instance of D6.

## D32. `Formalism.HC.frameCyc_twoGroup`

For every $e$ and $a'\in\mathbb Z/2^e\mathbb Z$, the frame `frameCyc e a'` satisfies `TwoGroup`. The proof uses the witness $e$; D26 gives that its `ord` is $2^e$.

## D33. `Formalism.HC.cyclicFrame`

For every $e:\mathbb N$, `cyclicFrame e` is the frame

$$
\texttt{frameCyc}\,e\,1,
$$

where $1$ is the element $1$ of $\mathbb Z/2^e\mathbb Z$. The parameter $e$ is explicit.

## D34. `Formalism.HC.cyclicFramePow`

For every $e,j:\mathbb N$, `cyclicFramePow e j` is the frame

$$
\texttt{frameCyc}\,e\,(2^j),
$$

where $2^j$ is interpreted as a natural number cast into $\mathbb Z/2^e\mathbb Z$. The parameters $e$ and $j$ are explicit.

## D35. `Formalism.HC.cyclicFrame_order`

For every $e:\mathbb N$,

$$
(\texttt{cyclicFrame}\,e).n0=2^e.
$$

The proof unfolds `cyclicFrame` as `frameCyc e 1`, applies D31 to obtain the additive order of $1$ in $\mathbb Z/2^e\mathbb Z$, and then uses `ZMod.addOrderOf_one`.

## D36. `Formalism.HC.cyclicFrame_index`

For every $e:\mathbb N$,

$$
(\texttt{cyclicFrame}\,e).o=1.
$$

Since `o` is the quotient of `ord` by `n0`, the proof uses D26 for `ord` and D35 for `n0`, then divides $2^e$ by itself using positivity of $2^e$.

## D37. `Formalism.HC.cyclicFrame_digit`

For every $e,s:\mathbb N$,

$$
\texttt{frameCycIso}\,e\,1
\bigl((\texttt{frameCyc}\,e\,1).\mathrm{dig}(s)\bigr)
=
(s:\mathbb Z/2^e\mathbb Z).
$$

Here $\mathrm{dig}(s)=s\cdot a0$ is the $s$-fold additive multiple of the generator. The proof maps the natural scalar multiple through the additive equivalence `frameCycIso e 1`, uses D30 with $a'=1$ to identify the image of the generator with $1$, and then uses `nsmul_one` to identify $s\cdot 1$ with the cast of $s$.

## D38. `Formalism.HC.cyclicFramePow_order`

For every $e,j:\mathbb N$ with $j\le e$,

$$
(\texttt{cyclicFramePow}\,e\,j).n0=2^{e-j}.
$$

The proof unfolds `cyclicFramePow` as `frameCyc e (2^j)` and applies D31, so the goal is the additive order of the class of $2^j$ in $\mathbb Z/2^e\mathbb Z$. It identifies that class with a power of $2$, uses the formula `ZMod.addOrderOf_coe` for the additive order of a natural number in $\mathbb Z/n\mathbb Z$, computes

$$
\gcd(2^e,2^j)=2^j
$$

from $j\le e$, and finally divides powers of $2$.

## D39. `Formalism.HC.cyclicFramePow_index`

For every $e,j:\mathbb N$ with $j\le e$,

$$
(\texttt{cyclicFramePow}\,e\,j).o=2^j.
$$

Since `o` is `ord` divided by `n0`, the proof uses the definitional fact that the `ord` of `cyclicFramePow e j` is $2^e$, then substitutes D38 to get $n0=2^{e-j}$. It divides $2^e$ by $2^{e-j}$ and uses $e-(e-j)=j$.
