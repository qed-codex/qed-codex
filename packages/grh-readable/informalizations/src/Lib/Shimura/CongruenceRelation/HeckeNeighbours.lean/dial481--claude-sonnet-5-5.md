---
module: "src/Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0808be170531d96992e55579b8c3088fce585caa0b3716094fdc82d5369b418d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 32, "undecided": 8, "verified": 1, "wrong": 23}
---

# Account of the module

## Setting

Notation used throughout this account.
- $\mathcal O=\mathcal O_E$ is the ring of integers of $E$.
- $\tau(v)$ is `torsionClass v`, the class of an adelic vector $v$ in the torsion module $\mathrm{AdelicTorsion}(E,n)$.
- $k_w$ is `ResField w`, the residue field at $w$.
- $q$ is `w.val.q`, the absolute norm of the place $w$.
- $r_C=\dim_{k_w}C$ for a subspace $C$.
- $H_C=(\texttt{invHeckeIsogeny}\ w\ C)^{-1}$, an element of $GL_n(\mathbb A_f^E)$. $H_C v$ is its matrix–vector product with $v$.
- For morphisms, "$a;\psi$" means $a$ followed by $\psi$.
- "$\mu\cdot\mathrm{id}_A$" is multiplication by $\mu$ on a group scheme $A$.

**Namespaces.** Everything lies in `New.Variety` except D31 (`New.PEL.IsGoodAt.exists_coprime`) and D32 (`New.Variety.UniversalFamily.exists_ne_bot_factorsThrough_sup`), whose full names are used in their headings.

- The first part of the file (D1–D7) opens `NumberField`, `Matrix`, `IsDedekindDomain`, `HeightOneSpectrum`, `Submodule`, `Nat`, `Set`, `QuadField`, `GeneralLinearGroup`.
- The second part (D8 onward) additionally opens `Module`, `CategoryTheory`, `FiniteField`, `Over`, `New`, `CartesianMonoidalCategory`, `ThetaObject`, `Obj`, `Pic`, `IsGroupBaseChange`, `Category`, `AddSubgroup`, `AlgebraicGeometry`.
- The notation for the monoidal unit of `Over S` is in scope in the twisted-reduction section.

**Ambient variables.**
- D1: types $E,n:\mathrm{Type}$, $E$ a number field, $n$ a finite type. No decidable equality on $n$.
- D2–D7: $E,n:\mathrm{Type}$, $E$ a field with `CMBase` structure, $n$ finite with decidable equality. Also a PEL datum $D$ over $E$, a natural number $d_0$ with `HasQuadSubfield d₀ E`, a vector $v:n\to\mathbb A_f^E$, a split place $w$, and a subspace $C\subseteq k_w^{\,n}$. D2 does not use finiteness or decidable equality of $n$.
- D8 onward: $E,k:\mathrm{Type}$, $E$ a `CMBase` field, $k$ a field, $D$ a PEL datum over $E$.
- Later subsections add a scheme $Z$, a morphism $\tau_Z:Z\to\mathrm{Spec}\,\mathcal O$, and a theta family $X$ for $D$ over $Z$. The subsections then add the following.
  - "Hecke isogeny torsion": a number $d_0$ with a quadratic subfield structure, a commutative ring $V:\mathrm{Type}$, two objects $y,y'$ of the family over $\mathrm{Spec}\,V$ with full level structures $e,e'$, a morphism $\psi:y.\mathrm{groupScheme}\to y'.\mathrm{groupScheme}$, a split place $w$, and a subspace $C$ of $k_w^{\,D.\mathrm{Index}}$.
  - "Multiplier": $k$ algebraically closed, objects $x_0,x,x'$ over $\mathrm{Spec}\,k$, $\mu\in\mathbb N$, and linear isogenies $g:x_0.\mathrm{gs}\to x.\mathrm{gs}$, $g':x_0.\mathrm{gs}\to x'.\mathrm{gs}$.
  - "Twisted reduction": a commutative ring $V:\mathrm{Type}$, then $\pi:V\to k$, a prime $l$ with `CharP k l`, $f\in\mathbb N$, objects $y,y'$ over $\mathrm{Spec}\,V$ and $x_0,x$ over $\mathrm{Spec}\,k$.

**Universe requirements.** The following lie in `Type`: $E$, $n$, $k$, $V$, the groups $G,H$ in D8, the module $N$ in D10, the local algebras $B$, and the index types $\iota,\iota'$ and $J$.

**Conventions.**
- A multiplier $m\in\mathbb N$ acting on an element of a module is the natural-number action.
- For $a\in\mathcal O$ acting on morphisms of group schemes, $a\cdot g$ is the module action on the group of morphisms.
- Only D21 is a noncomputable definition. D22 is a `Prop`-valued structure.
- The proof of D32 uses two private helper lemmas, described inside that proof.

---

## D1. `New.Variety.exists_residue_torsion_emb`

**Statement.** Let $w$ be a nonzero prime of $\mathcal O$. There is an $\mathcal O$-linear map $\rho:k_w^{\,n}\to\mathrm{AdelicTorsion}(E,n)$ such that:
1. $\rho$ is injective.
2. The range of $\rho$ is the submodule of elements killed by the ideal $w$ (`torsionBySet … w.asIdeal`).
3. For each $x\in k_w^{\,n}$ there is $v\in(\mathbb A_f^E)^n$ with $\rho(x)=\tau(v)$ such that, for every $n\times n$ matrix $g$ over $\hat{\mathcal O}$, $\tau(gv)=0$ if and only if $x$ lies in `residueKer` of the matrix of components of $g$ at $w$.

**Proof.**
- First, for $x\in\hat{\mathcal O}^n$, the class of the vector with entries $\varpi_w^{-1}\cdot x_i$ (the inverse uniformiser placed at $w$) is zero iff the reductions of all $x_i$ at $w$ vanish. This uses `mem_Ô`, splitting off the place $w$, and `v_uniformizer_inv_mul_le_one_iff`.
- Let $p:\mathcal O^n\to k_w^{\,n}$ be coordinatewise reduction. It is surjective by `algebraMap_ResField_surjective`.
- Let $f:\mathcal O^n\to\mathrm{AdelicTorsion}$ send $c$ to $\tau(\varpi_w^{-1}c)$. By the first step, $\ker f=\ker p$.
- $\rho$ is the map $k_w^{\,n}\cong\mathcal O^n/\ker p\to\mathrm{AdelicTorsion}$ induced by $f$. It is injective and satisfies $\rho(p c)=f(c)$.
- *Range.* The image of $\rho$ is killed by $w$. Both sets are finite of cardinality $q^{|n|}$, by `card_torsionBySet_adelicTorsion`, `card_ResField` and injectivity. So they coincide.
- *Third property.* Write $x=p(c)$ and let $v=\varpi_w^{-1}c$. The equivalence is the first step applied to $gc$.

## D2. `New.Variety.smul_torsionClass_eq_zero_iff`

**Statement.** For $a\in\mathcal O$ and $v:n\to\mathbb A_f^E$:
$a\cdot\tau(v)=0\iff$ for every index $i$ and every finite place $u$, $\mathrm{intValuation}_u(a)\cdot|v_i(u)|_u\le 1$.

**Proof.** Move the scalar inside using `map_smul` and apply `torsionClass_eq_zero`. The condition becomes $a v_i\in\hat{\mathcal O}$ for all $i$. The component at $u$ of the image of $a$ is the image of $a$ in $E_u$. Then use `mem_Ô`, `Algebra.smul_def` and `v_algebraMap_eq_intValuation`.

## D3. `New.Variety.invHeckeIsogeny_inv_at_eq_basicCosetRep`

**Statement.** Let $I\in\mathcal O$ with `IsSafe I w.val`. Then the matrix of components at $w$ of $H_C$ equals the underlying matrix of `basicCosetRep C`.

**Proof.**
- `IsSafe` yields `IsSplitPrimeToDisc` for the place below $w$. By `isSplit_and_prime_q` that place is split, so it differs from its conjugate.
- Unfold `invHeckeIsogeny` as a central-scalar factor times `conjAtSplit` of the transpose of `basicCosetRep C`. Push evaluation at $w$ through the inverse and product, using `val_map_apply` and the monoid-hom laws.
- The scalar factor evaluates to $1$ at $w$ by `evalAt_centralScalar_of_ne`.
- `conjAtSplit` evaluates to the inverse transpose, by `evalAt_conjAtSplit`.
- Unfolding `invTransposeGL` and `transposeGL` finishes.

## D4. `New.Variety.invHeckeIsogeny_inv_mulVec_of_ne`

**Statement.** Let $u$ be a finite place with $u\ne w$ and such that the place of the quadratic subfield below $u$ differs from the conjugate of the one below $w$. Then for each $i$, the component at $u$ of $(H_C v)_i$ equals $v_i(u)$.

**Proof.**
- Evaluation at $u$ is a ring map, so it commutes with matrix–vector product.
- By `below_star` and `star_star`, $\bar u\ne w$.
- Unfold `invHeckeIsogeny`. At $u$ the central scalar is $1$ by `evalAt_centralScalar_of_ne` and the `conjAtSplit` factor is $1$ by `evalAt_conjAtSplit_of_ne`. Simplify.

## D5. `New.Variety.isScalarFrame_invHeckeIsogeny`

**Statement.** The matrix `invHeckeIsogeny w C` is a scalar frame for the rational number $c=q^{r_C}$. That is, $c>0$ and it is a frame for the scalar matrix $c\cdot 1$ over $E$.

**Proof.**
- Using `finIdeleAbs_adeleNorm` and `norm_locField_eq_q_zpow`, show $q^{r_C}$ equals the idelic absolute value of the norm of $(\texttt{uniformizerNorm}^{r_C})^{-1}$.
- `centralScalar_mem_GU` then says the central scalar $\mathrm{centralScalar}(\texttt{uniformizerNorm}^{r_C})^{-1}$ is a scalar frame for $q^{r_C}$.
- The factor `conjAtSplit w (transposeGL (basicCosetRep C))` is a frame for the form $1\cdot 1$, with unit $\varepsilon=1$.
- Combine by `IsFrameFor.mul_iff` and `one_smul`.

## D6. `New.Variety.torsionClass_inv_mulVec_eq_of_mem_levelTorsion`

**Statement.** Let $C$ be a subspace of $k_w^{\,D.\mathrm{Index}}$ and $v$ a vector of adeles (both explicit arguments). Assume `IsSafe D.level w` and $\tau(v)\in D.\mathrm{levelTorsion}$. Then $\tau(H_C v)=\tau(v)$.

**Proof.**
- Rewrite the hypothesis with D2 as a valuation bound.
- By `torsionClass_eq_iff` and `Subring.mem_iInf`, it suffices to show $(H_Cv)_i-v_i$ is integral at each $u$.
- *Case $D.\mathrm{level}\in u$.* Then $u\ne w$ by safety. The last clause of `IsSafe` gives that the place below $u$ is not the conjugate of the place below $w$. By D4 the two components agree, so the difference is zero.
- *Case $D.\mathrm{level}\notin u$.* The intValuation of the level at $u$ is $1$, so every $v_j$ is integral at $u$. The entries of $H_C$ lie in $\hat{\mathcal O}$ by `invHeckeIsogeny_mem_GUPlus`. So $(H_Cv)_i$ is a sum of products of integral elements, hence integral, and so is the difference.

## D7. `New.Variety.mem_torsionBySet_of_pow_smul_eq_zero_of_torsionClass_inv_mulVec_eq_zero`

**Statement.** Take $C$ and $v$ explicit, then assume the following.
- $D.\beta$ is the image of `betaK d₀` under the structure map $\mathcal O_{K_0}\to\mathcal O$.
- `IsSafe D.level w`.
- $b\in\mathbb Z$, with $D.\beta-b$ and $\overline{D.\beta}-b$ coprime, and $D.\beta-b\in w$.
- $N\in\mathbb N$ with $(D.\beta-b)^N\cdot\tau(v)=0$.
- $\tau(H_Cv)=0$.

Then $\tau(v)$ is killed by the ideal $w$.

**Proof.** Translate with D2 to valuation bounds. Take $a\in w$, an index $i$ and a place $u$. We must show $\mathrm{intValuation}_u(a)\,|v_i(u)|\le1$.
- *Case $u=w$.* By D3, $v_i(w)$ is the $i$-th entry of $(\texttt{basicCosetRep}\,C)^{-1}$ applied to the vector of components at $w$ of $H_Cv$. The entries of $(\texttt{basicCosetRep}\,C)^{-1}$ have valuation at most $e^{1}$ (membership in the basic double coset). The components of $H_Cv$ are integral since $\tau(H_Cv)=0$. By `v_matrix_mul_le` the product has valuation at most $e^1$. The intValuation of $a$ is at most $e^{-1}$ by `intValuation_le_pow_iff_mem`. So the total is at most $1$.
- *Case $u\ne w$ and $D.\beta-b\in u$.* The place below $u$ is not the conjugate of the place below $w$. Otherwise $\texttt{betaK}-b$ lies in both. Transported by the hypothesis on $\beta$ and `star_beta`, this puts $\bar\beta-b$ in $w$, contradicting coprimality with $\beta-b\in w$. So D4 identifies $v_i(u)$ with the $u$-component of $H_Cv$, which is integral.
- *Case $D.\beta-b\notin u$.* Then $\mathrm{intValuation}_u(\beta-b)=1$, and the $N$-th power hypothesis gives that $v_i(u)$ is integral.

---

## D8. `New.Variety.mul_card_preimage_singleton`

**Statement.** Let $G,H$ be additive commutative groups in `Type` with $G$ finite, $\Phi:G\to H$ an additive homomorphism, $n\in\mathbb N$, and $a\in H$ with decidable membership in the range. Then
$$n\cdot|\Phi^{-1}\{a\}|=\begin{cases}n\,|G|/|\mathrm{range}\,\Phi|& a\in\mathrm{range}\,\Phi\\0&\text{otherwise.}\end{cases}$$

**Proof.**
- If $a\notin\mathrm{range}$, the fibre is empty.
- If $a=\Phi(v)$, the fibre is in bijection with $\ker\Phi$ (`fiberEquivKer`). Use `index_ker` to identify the index of the kernel with $|\mathrm{range}|$, and $|G|=|\ker|\cdot\text{index}$ (`card_mul_index`). The index is nonzero, so the division is exact.

## D9. `New.Variety.q_pow_smul_torsionClass_eq_zero`

**Statement.** Assume a quadratic subfield structure. Let $w$ be split, $C$ a subspace of $k_w^{\,D.\mathrm{Index}}$ and $v$ an adelic vector. If $\tau(H_Cv)=0$, then $q^{r_C}\cdot\tau(v)=0$ (natural-number action).

**Proof.**
- By D5, `invHeckeIsogeny w C` is a scalar frame for $c=q^{r_C}$. Extract a unit $\varepsilon$ of $\hat{\mathbb Z}$ with $x^{H}(c\cdot 1)x=\varepsilon\cdot 1$.
- Let $A=(x^{-1})^{H}\cdot(\varepsilon\cdot1)$. Its entries lie in $\hat{\mathcal O}$, using `star_mem_Ô` and, for the entries of $x^{-1}$, `invHeckeIsogeny_mem_GUPlus`.
- By `torsionClass_mulVec_eq_zero`, $\tau(A\,H_C v)=0$.
- By `mulVec_mulVec` and `gram_inv_of_gram_eq`, $A\,H_C=c\cdot1$ after rewriting. So $c\cdot\tau(v)=0$.

## D10. `New.Variety.pow_smul_conj_pow_smul_eq_zero`

**Statement.** Assume a quadratic subfield structure and $D.\beta=\mathrm{image}(\texttt{betaK})$. Let $l\in\mathbb N$ with `CharP k l`, $\rho:\mathcal O\to k$ a ring map, $b\in\mathbb Z$ with $D.\beta-b\in\ker\rho$. Let $N$ be an additive commutative group in `Type` with an $\mathcal O$-module structure, $n\in\mathbb N$, $s\in N$ with $l^n s=0$. Then
$(D.\beta-b)^n\cdot(\overline{D.\beta}-b)^n\cdot s=0$.

**Proof.**
- By `absNorm_span_eq_mul_star`, `star_beta` and the hypothesis on $\beta$, the integer $|N_{K_0/\mathbb Q}(\texttt{betaK}-b)|$, viewed in $\mathcal O$, equals $(\beta-b)(\bar\beta-b)$.
- This product lies in $\ker\rho$. By `CharP.intCast_eq_zero_iff`, $l$ divides the norm in $\mathbb Z$; write the norm as $l\,i$.
- Then $(\beta-b)^n(\bar\beta-b)^n s=(l\,i)^n s=i^n\,(l^ns)=0$.

## D11. `New.Variety.iterateFrobenius_comp_eq_of_ker_eq`

**Statement.** Let $w$ be a finite place, $\rho:\mathcal O\to k$ a ring map with $w=\ker\rho$, and $l,f,r\in\mathbb N$ with $l$ prime, `CharP k l` and $l^f=q^r$. Then $(\mathrm{Frob}_l^{\,f})\circ\rho=\rho$.

**Proof.** For $c\in\mathcal O$, $c^{q^r}-c\in w$, since the residue field has $q$ elements (`card_ResField`, `algebraMap_ResField_eq_zero`, `pow_card_pow`). Apply $\rho$ and use $w=\ker\rho$ and $l^f=q^r$ to get $\rho(c)^{l^f}=\rho(c)$.

## D12. `New.Variety.comp_nsmul_id_eq_zero_of_torsionPoint`

**Statement.** Let $V$ be a valuation subring of $\mathbb C$, $y,y'$ objects over $\mathrm{Spec}\,V$, $e$ a full level structure on $y$, $\psi:y.\mathrm{gs}\to y'.\mathrm{gs}$ an isogeny and $\mu\in\mathbb N$. Assume: whenever $e.\mathrm{torsionPoint}(s);\psi=0$, then $\mu s=0$. Then for any $T$ over $\mathrm{Spec}\,V$ and any $a:T\to y.\mathrm{gs}$ with $a;\psi=0$, we get $a;(\mu\cdot\mathrm{id})=0$.

**Proof.** By `eq_zero_iff_factors_zero_section` it suffices to factor through the zero section. Apply `ker_factors_of_torsionPoint` to $\psi$ with $r=\mu\cdot\mathrm{id}$. Its hypothesis at a torsion class $s$ with $e.\mathrm{torsionPoint}(s);\psi=0$ is checked with the trivial factor $\mathrm{id}$: since $\mu s=0$, the point $e.\mathrm{torsionPoint}(s);(\mu\cdot\mathrm{id})=e.\mathrm{torsionPoint}(\mu s)=0$, using `map_nsmul`, `comp_nsmul` and the description of $0$.

## D13. `New.Variety.torsionPoint_comp_eq_of_mem_levelTorsion`

**Statement.** Let $V$, $y,y'$, $e,e'$, $\psi$, $w$, $C$ be as in the Hecke-isogeny subsection. Assume the **compatibility hypothesis (H)**: for every adelic vector $v$,
$$e.\mathrm{torsionPoint}(\tau(v));\psi=e'.\mathrm{torsionPoint}(\tau(H_Cv)).$$
Assume also `IsSafe D.level w.val`. Then for every $s\in D.\mathrm{levelTorsion}$, $e.\mathrm{torsionPoint}(s);\psi=e'.\mathrm{torsionPoint}(s)$.

**Proof.** Induct on $s$ using `torsionClass_induction`, so $s=\tau(v)$. Rewrite with (H), then apply D6.

## D14. `New.Variety.nsmul_eq_zero_of_torsionPoint_comp_eq_zero`

**Statement.** Under (H), if $e.\mathrm{torsionPoint}(s);\psi=0$, then $q^{r_C}\cdot s=0$.

**Proof.** Induct to $s=\tau(v)$. By (H) and injectivity of $e'.\mathrm{torsionPoint}$ (`map_eq_zero_iff`), $\tau(H_Cv)=0$. Apply D9.

## D15. `New.Variety.mem_torsionBySet_of_pow_smul_eq_zero_of_torsionPoint_comp_eq_zero`

**Statement.** Assume (H), the hypothesis on $\beta$ in terms of `betaK`, `IsSafe D.level w.val`, an integer $b$ with $D.\beta-b$ and $\bar D.\beta-b$ coprime and $D.\beta-b\in w$. Let $s$ be a torsion class and $N\in\mathbb N$ with $(D.\beta-b)^N s=0$ and $e.\mathrm{torsionPoint}(s);\psi=0$. Then $s$ is killed by the ideal $w$.

**Proof.** Induct to $s=\tau(v)$; as in D14, $\tau(H_Cv)=0$. Apply D7.

## D16. `New.Variety.torsionPoint_comp_of_heckeIsogeny`

**Statement.** Under the hypotheses of D15 (without $s$, $N$), for every torsion class $s$ the conjunction of the following holds:
1. If $s\in D.\mathrm{levelTorsion}$, then $e.\mathrm{torsionPoint}(s);\psi=e'.\mathrm{torsionPoint}(s)$.
2. If $e.\mathrm{torsionPoint}(s);\psi=0$, then $q^{r_C}s=0$.
3. For every $N$, if $(D.\beta-b)^Ns=0$ and $e.\mathrm{torsionPoint}(s);\psi=0$, then $s$ is killed by $w$.

**Proof.** The three components are D13, D14, D15.

## D17. `New.Variety.torsionPoint_comp_eq_zero_iff_mem`

**Statement.** Assume (H) and `IsSafe D.level w.val`. Let $\sigma:k_w^{\,D.\mathrm{Index}}\to\mathrm{AdelicTorsion}$ be $\mathcal O$-linear and $\mathrm{rep}$ a map from $k_w^{\,D.\mathrm{Index}}$ to adelic vectors with $\sigma(v)=\tau(\mathrm{rep}\,v)$ for all $v$. Assume further that for every $v$ and every integral matrix $g$ over $\hat{\mathcal O}$, $\tau(g\,\mathrm{rep}(v))=0$ iff $v\in\texttt{residueKer}$ of the matrix of components of $g$ at $w$. Then for $v\in k_w^{\,D.\mathrm{Index}}$:
$e.\mathrm{torsionPoint}(\sigma v);\psi=0\iff v\in C$.

**Proof.**
- By `invHeckeIsogeny_mem_GUPlus`, form the matrix $M$ over $\hat{\mathcal O}$ with the entries of $H_C$. Then $M$ maps to $H_C$ under the coercion, and its components at $w$ form the matrix of components of $H_C$ at $w$.
- Rewrite with $\sigma=\tau\circ\mathrm{rep}$, (H) and injectivity of $e'.\mathrm{torsionPoint}$. The condition becomes $\tau(M\,\mathrm{rep}(v))=0$.
- Apply the `residueKer` hypothesis, then D3 to identify the matrix at $w$ with `basicCosetRep C`. Finally `basicCosetRep_mem_and_residueKer_eq` gives $\texttt{residueKer}(\texttt{basicCosetRep}\,C)=C$.

---

## D18. `New.Variety.pairing_smul_eq_of_comp_eq_smul`

**Setting.** $k$ algebraically closed; $g,g'$ are linear isogenies out of $x_0.\mathrm{gs}$ (the argument that $g'$ is an isogeny is omitted).

**Statement.** Assume:
- $g^*(\text{class of }x)=\mu\cdot(\text{class of }x_0)$, and $g'^*(\text{class of }x')=\mu\cdot(\text{class of }x_0)$ in Picard groups;
- a morphism $j:x.\mathrm{gs}\to x'.\mathrm{gs}$ and $c\in\mathcal O$ with $g;j=c\cdot g'$.

Then for every $T$ over $\mathrm{Spec}\,k$, $u:T\to x.\mathrm{gs}$ and $v:T\to x_0.\mathrm{gs}$:
$$\langle u;(c\cdot\mathrm{id}),\ v;g\rangle_{x}=\langle u;j,\ v;g'\rangle_{x'},$$
where $\langle\cdot,\cdot\rangle$ is the Picard pairing of the line bundle class of the indicated object.

**Proof.** Apply `pairing_eq_of_fpqc_cover` with the trivial base change (`IsPullback.id_horiz`), the cover $g$, and the maps $c\cdot\mathrm{id}$, $g$, $j$, $g'$. The required equation on points of $x_0$ follows by simplification from $g;j=c\cdot g'$, the two class equations, `IsLinear.smul_comp` and `pairing_comp`.

## D19. `New.Variety.exists_factor_of_conj_pow_smul_factors`

**Statement.** Let $l,n\in\mathbb N$, $l$ prime, `CharP k l`, $b\in\mathbb Z$. Assume:
- $D.\beta-b$ and $\bar D.\beta-b$ are coprime;
- $x$ has spanning coordinates (`HasSpanningCoords`);
- the two class equations of D18;
- *(killing)* for every noetherian local $k$-algebra $B$ and every $u:\mathrm{Spec}\,B\to x_0.\mathrm{gs}$ with $u;g'=0$, one has $u;(l^n\cdot\mathrm{id})=0$;
- $\nu:x.\mathrm{gs}\to x'.\mathrm{gs}$ with $g;\nu=(\bar D.\beta-b)^n\cdot g'$;
- an additive $\nu':x'.\mathrm{gs}\to x.\mathrm{gs}$ with $g';\nu'=(\bar D.\beta-b)^n\cdot g$.

Then there is an additive $j:x'.\mathrm{gs}\to x.\mathrm{gs}$ with $g';j=g$.

**Proof.** Apply `exists_isAdditive_comp_eq_of_isIsogeny` to $g'$ and $g$. We must show: for a noetherian local finite $k$-algebra $B$ and $u:\mathrm{Spec}\,B\to x_0.\mathrm{gs}$ with $u;g'=0$, also $u;g=0$.
- By $\nu'$, $u;((\bar\beta-b)^n\cdot g)=0$.
- Next show $u;((\beta-b)^n\cdot g)=0$. Apply `HasSpanningCoords.eq_zero_of_pairing_eq_zero` with the identity base change. Its torsion hypothesis, $l^nu=0$, follows from the killing hypothesis. Its pairing hypothesis follows from D18 applied with $\nu$ and $c=(\bar\beta-b)^n$, the symmetry of the pairing, and the adjointness `pairing_pow_smul_adjoint`.
- Coprimality of the $n$-th powers (`IsCoprime.pow`) gives $c_1,c_2\in\mathcal O$ with $c_1(\beta-b)^n+c_2(\bar\beta-b)^n=1$. Apply this to $u;g$ to conclude $u;g=0$.

## D20. `New.Variety.eq_of_comp_eq_of_pull_picClass_eq`

**Setting.** $g$ is linear; $g'$ is an isogeny.

**Statement.** Assume:
- $x'$ has spanning coordinates;
- the class equations of D18;
- $x'.\mathrm{baseHom}=x.\mathrm{baseHom}$;
- an additive $j:x'.\mathrm{gs}\to x.\mathrm{gs}$ with $g';j=g$;
- $x'.\mathrm{levelPoints}(s);j=x.\mathrm{levelPoints}(s)$ for every $s\in D.\mathrm{levelTorsion}$.

Then $x'=x$, and $j.\mathrm{left};x.\mathrm{toFamily}.\mathrm{left}=x'.\mathrm{toFamily}.\mathrm{left}$.

**Proof.**
- $j$ is linear: $g'.\mathrm{left}$ is epi, and `IsLinear.smul_id_comp` for $g$ gives the compatibility with each $c\in\mathcal O$ after precomposing with $g'$.
- The pairings agree: $\langle u,v\rangle_{x'}=\langle u;j,v;j\rangle_x$. This follows from `pairing_eq_of_fpqc_cover` with cover $g'$, together with D18 for $c=1$ and $g';j=1\cdot g$.
- Conclude with `HasSpanningCoords.eq_and_comp_toFamily_eq_of_hom`, using base-hom equality, level compatibility and `id_comp`.

---

## D21. `New.Variety.frobeniusTwist` (noncomputable definition)

**Parameters.** A ring map $\pi:V\to k$, a natural number $l$, a prime-ness fact for $l$, `CharP k l`, and $f\in\mathbb N$. Here $\pi,l,f$ are explicit and the two instances are implicit.

**Value.** A natural transformation from the functor $\mathrm{Over.map}(\mathrm{Spec}(\mathrm{Frob}_l^{\,f}\circ\pi))$ to $\mathrm{Over.map}(\mathrm{Spec}\,\pi)$, both functors from schemes over $\mathrm{Spec}\,k$ to schemes over $\mathrm{Spec}\,V$. At an object $T$, the component is the morphism over $\mathrm{Spec}\,V$ whose underlying scheme map is the absolute $l^f$-Frobenius of $T.\mathrm{left}$ (`absFrobenius f T`).

It is a morphism over $\mathrm{Spec}\,V$ because the absolute Frobenius commutes with morphisms and satisfies $\mathrm{Frob};T.\mathrm{hom}=T.\mathrm{hom};\mathrm{Spec}(\mathrm{Frob}_l^{\,f})$, by `absFrobenius_comm` and `comp_absFrobenius`; compose with $\mathrm{Spec}\,\pi$. Naturality follows from `absFrobenius_comm`.

## D22. `New.Variety.IsTwistedReduction` (structure, valued in `Prop`)

**Parameters.**
- `hx₀`: $x_0$ is the pullback of $y$ along $\mathrm{Spec}\,\pi$;
- `hx`: $x$ is the pullback of $y'$ along $\mathrm{Spec}(\mathrm{Frob}_l^{\,f}\circ\pi)$;
- $\psi:y.\mathrm{gs}\to y'.\mathrm{gs}$;
- $g:x_0.\mathrm{gs}\to x.\mathrm{gs}$.

**Fields.**
1. `pointEquiv_comp`: for $T$ over $\mathrm{Spec}\,k$ and $u:T\to x_0.\mathrm{gs}$,
   $$\mathrm{pe}_x(u;g)=(\mathrm{frobeniusTwist}\ \pi\ l\ f)_T;\ \mathrm{pe}_{x_0}(u);\ \psi,$$
   where $\mathrm{pe}$ denotes the `pointEquiv` of the group base change.
2. `isLinear`: $g$ is $\mathcal O$-linear.
3. `pullSection_comp`: for each section $a:\mathbb 1\to y.\mathrm{gs}$ over $\mathrm{Spec}\,V$, $\mathrm{pull}_{x_0}(a);g=\mathrm{pull}_x(a;\psi)$.

## D23. `New.Variety.exists_isTwistedReduction`

**Statement.** Let $\mathrm{hx}_0,\mathrm{hx},\psi$ be explicit with $\psi$ linear. Then there exists $g:x_0.\mathrm{gs}\to x.\mathrm{gs}$ with `IsTwistedReduction hx₀ hx ψ g`.

**Proof.** Apply `exists_hom_baseChange` to the two group base changes, with the natural transformation `frobeniusTwist π l f` and $\chi=\psi$. Its three conclusions are exactly the three fields.

## D24. `New.Variety.IsTwistedReduction.pull_picClass_eq_nsmul`

**Statement.** If $g$ is a twisted reduction of $\psi$ and $\psi^*(\text{class of }y')=r\cdot(\text{class of }y)$, then $g^*(\text{class of }x)=(l^f r)\cdot(\text{class of }x_0)$.

**Proof.**
- Split the product with `mul_nsmul`.
- The factor $l^f$ is handled by `picClass_pull_absFrobenius`, applied to the linear system of $x_0$ (from `isProjEmbedding`).
- Rewrite the bundles of $x,x_0$ as pullbacks (`lineBundle_eq_pull`).
- Apply $\mathrm{Pic.pull}$ to both sides of `pointEquiv_comp` at $T=x_0.\mathrm{gs}$, $u=\mathrm{id}$.
- Simplify with `pull_picClass`, `pull_comp`, the hypothesis, `pointEquiv_apply` and the definition of the twist.

## D25. `New.Variety.IsTwistedReduction.surjective`

**Statement.** Let $k$ be algebraically closed, $g$ a twisted reduction of $\psi$, $\pi$ surjective and $\psi.\mathrm{left}$ surjective. Then $g.\mathrm{left}$ is surjective.

**Proof.**
- The map $\mathrm{hx.schemeMap.left}$ is a closed immersion: it is a base change (pullback square of `hx.isGroupBaseChange`) of the spectrum of the surjection $\mathrm{Frob}_l^{\,f}\circ\pi$. That map is surjective by `bijective_iterateFrobenius` and `hπ`. Use `IsClosedImmersion.isStableUnderBaseChange`.
- For a point $c'$ of $x.\mathrm{gs}$, choose $a$ in $y.\mathrm{gs}$ with $\psi(a)=\mathrm{schemeMap}(c')$.
- Compare images in $\mathrm{Spec}\,V$ and use `Scheme.exists_preimage_of_isPullback` for the square of `hx₀` to get $c$ in $x_0.\mathrm{gs}$ over $a$.
- By `pointEquiv_comp` (at $T=x_0.\mathrm{gs}$, $u=\mathrm{id}$), `absFrobenius_apply` and `pointEquiv_apply`, $\mathrm{schemeMap}(g(c))=\mathrm{schemeMap}(c')$. Injectivity of the closed embedding gives $g(c)=c'$.

## D26. `New.Variety.IsTwistedReduction.comp_nsmul_id_eq_zero`

**Statement.** Assume $g$ is a twisted reduction of $\psi$, $x_0$ has spanning coordinates, $\mu\in\mathbb N$, $g^*(\text{class of }x)=\mu\cdot(\text{class of }x_0)$, and:
- *(kernel hypothesis)* for every $T$ over $\mathrm{Spec}\,V$ and $a:T\to y.\mathrm{gs}$ with $a;\psi=0$, one has $a;(\mu\cdot\mathrm{id})=0$.

Let $B$ be a noetherian local commutative $k$-algebra in `Type` and $u:\mathrm{Spec}\,B\to x_0.\mathrm{gs}$ with $u;g=0$. Then $u;(\mu\cdot\mathrm{id})=0$.

**Proof.** Apply `HasSpanningCoords.eq_zero_of_pairing_eq_zero` to the point $u;(\mu\cdot\mathrm{id})$ with exponent $0$ and the arrow $(\mathrm{frobeniusTwist})_{\mathrm{Spec}\,B}$.
- *Vanishing after the twist.* By `pointEquiv.map_eq_zero_iff`, it suffices that the twisted $\mathrm{pe}(u)$ composed with $\psi$ is zero; this follows from `pointEquiv_comp` and $u;g=0$. Then use the kernel hypothesis and `nsmul_id_comp` for base changes.
- *Pairing vanishing.* Use the parallelogram law for $x_0$ (from `hasClassLaws`) through `nsmul_pairing_eq_pairing_nsmul`. By the class equation and `pairing_comp`, $(\mu\cdot\text{class})$-pairing of $a,c$ is $\langle a;g,c;g\rangle_x$. Then use $u;g=0$ and `comp_nsmul`.

## D27. `New.Variety.exists_isTwistedReduction_isIsogeny`

**Statement.** Let $k$ be algebraically closed, $\pi$ surjective, $\mathrm{hx}_0$ and $\psi$ explicit with $\psi$ an isogeny and linear. Let $r,M\in\mathbb N$ with $M\ne0$, $\psi^*(\text{class of }y')=r\cdot(\text{class of }y)$ and $l^fr=M$. Then there exist an object $x$ over $\mathrm{Spec}\,k$, a proof `hx` that $x$ is the pullback of $y'$ along $\mathrm{Spec}(\mathrm{Frob}_l^{\,f}\circ\pi)$, and a morphism $g:x_0.\mathrm{gs}\to x.\mathrm{gs}$ such that: $g$ is a twisted reduction of $\psi$, $g^*(\text{class of }x)=M\cdot(\text{class of }x_0)$, and $g$ is an isogeny.

**Proof.**
- Choose $x$ by `exists_isPullbackAlong`.
- Choose $g$ by D23.
- The class equation is D24 together with $l^fr=M$.
- For `IsIsogeny g`, apply `isIsogeny_of_locallyQuasiFinite`. Quasi-finiteness comes from `locallyQuasiFinite_of_pull_picClass` (using `x₀.isProjEmbedding`, $M\ne0$ and the class equation). Surjectivity is D25.

---

## D28. `New.Variety.IsTwistedReduction.exists_comp_eq_smul`

**Hypotheses.**
- $k$ algebraically closed; $V$ a valuation subring of $\mathbb C$; $\pi:V\to k$; $l,f,f'\in\mathbb N$ with $l$ prime and `CharP k l`.
- Objects $y,y_1,y_2$ over $\mathrm{Spec}\,V$ and $x_0,x_1,x_2$ over $\mathrm{Spec}\,k$, with pullback data $\mathrm{hx}_0$ (along $\pi$), $\mathrm{hx}_1$ (along $\mathrm{Frob}_l^{\,f}\circ\pi$, to $y_1$), $\mathrm{hx}_2$ (along $\mathrm{Frob}_l^{\,f'}\circ\pi$, to $y_2$).
- Isogenies $\psi:y.\mathrm{gs}\to y_1.\mathrm{gs}$, $\psi':y.\mathrm{gs}\to y_2.\mathrm{gs}$ and $g:x_0.\mathrm{gs}\to x_1.\mathrm{gs}$, $g':x_0.\mathrm{gs}\to x_2.\mathrm{gs}$ ($g'$ not assumed an isogeny).
- $g$ is a twisted reduction of $\psi$ and $g'$ is a twisted reduction of $\psi'$.
- A full level structure $e$ on $y$.
- An integer $b$ with $D.\beta-b\in\ker(x_0.\mathrm{baseHom})$ and $D.\beta-b$, $\bar D.\beta-b$ coprime.
- Index types $\iota,\iota'$ in `Type` and injective families $c:\iota\to\mathrm{AdelicTorsion}$, $c':\iota'\to\mathrm{AdelicTorsion}$, with all values killed by $\ker(x_0.\mathrm{baseHom})$.
- $\upsilon\in\mathcal O$ and $n\in\mathbb N$.
- *(into)* whenever $e.\mathrm{torsionPoint}(s);\psi=0$, then $\upsilon s$ is in the range of $c$.
- *(kills)* $e.\mathrm{torsionPoint}(c'_i);\psi'=0$ for all $i$.
- *(killed)* for every noetherian local $k$-algebra $B$ and every $u:\mathrm{Spec}\,B\to x_0.\mathrm{gs}$ with $u;g=0$, one has $(D.\beta-b)^n\cdot\upsilon\cdot u=0$.
- *(count)* for every point $a$ of $y.\mathrm{gs}$ over the base change $\mathrm{Spec}\,V\leftarrow\mathrm{Spec}\,k$ (a morphism from $(\mathrm{Over.map}\ \mathrm{Spec}\,\pi)(\mathrm{specOver}\ k\ k)$), $l^f\cdot\mathrm{sectionCount}(e,c,a)=l^{f'}\cdot\mathrm{sectionCount}(e,c',a)$.

**Conclusion.** There is an additive $\nu:x_1.\mathrm{gs}\to x_2.\mathrm{gs}$ with $g;\nu=\upsilon\cdot g'$.

**Proof.** Apply `exists_isAdditive_comp_eq_of_isIsogeny` to $g$ and $\upsilon\cdot g'$. Take $B$ a local finite noetherian $k$-algebra and $u$ with $u;g=0$.
- Let $a=\upsilon\cdot\mathrm{pe}(u)$. By the hypothesis (killed), $(D.\beta-b)^na=0$.
- Pick a $k$-algebra map $\mathrm{res}:B\to k$ (`nullstellensatz_exists_le_ker`).
- By `exists_isLocalEquation_pow_sectionCount`, choose $\theta\in B$ with $\mathrm{res}\,\theta=0$ such that, for every injective family of torsion vectors killed by $\ker(x_0.\mathrm{baseHom})$, $\theta$ to the power $\mathrm{sectionCount}$ at the specialised point $a_0$ is a local equation. Here $a_0$ is the composition of $a$ with the base change of the specialisation.
- In characteristic $l$, $l=0$ in $B$ (`natCast_eq_zero_of_over_charP`). Vanishing along the $r$-fold Frobenius is the same as vanishing after the Frobenius twist (`vanishesAlong_iff`, `comp_absFrobenius`).
- The twisted point is killed by $\psi$ (from `pointEquiv_comp` for $g$ and $u;g=0$). The local-equation property (`map_eq_zero`, with *into*) then yields $(\theta^{\mathrm{sectionCount}(e,c,a_0)})^{l^f}=0$.
- By *count*, $(\theta^{\mathrm{sectionCount}(e,c',a_0)})^{l^{f'}}=0$.
- The `vanishesAlong` property of the local equation for $c'$ (with *kills*) gives that the $f'$-twist of $a;\psi'$ vanishes.
- Unfolding with `pointEquiv_comp` for $g'$, `map_smul` and `ModuleObj.comp_smul` gives $u;(\upsilon\cdot g')=0$.

## D29. `New.Variety.IsTwistedReduction.eq_of_conj_pow_smul_factors`

**Setting.** As in D28 but with exponents $f_1,f_2$ and $n$, morphisms $\psi_1:y\to y_1$, $\psi_2:y\to y_2$, $g_1:x_0\to x_1$, $g_2:x_0\to x_2$ (group-scheme level). Here $g_1,g_2$ are linear isogenies and $g_i$ is a twisted reduction of $\psi_i$.

**Further hypotheses.**
- Full level structures $e,e_1,e_2$ on $y,y_1,y_2$.
- For $i=1,2$ and every $s\in D.\mathrm{levelTorsion}$, $e.\mathrm{torsionPoint}(s);\psi_i=e_i.\mathrm{torsionPoint}(s)$.
- $x_1$ and $x_2$ have spanning coordinates.
- $g_i^*(\text{class of }x_i)=l^n\cdot(\text{class of }x_0)$ for $i=1,2$.
- For every noetherian local $k$-algebra $B$ and $u:\mathrm{Spec}\,B\to x_0.\mathrm{gs}$ with $u;g_2=0$, one has $u;(l^n\cdot\mathrm{id})=0$.
- $x_2.\mathrm{baseHom}=x_1.\mathrm{baseHom}$.
- An integer $b$ with $D.\beta-b$, $\bar D.\beta-b$ coprime.
- $\nu:x_1.\mathrm{gs}\to x_2.\mathrm{gs}$ with $g_1;\nu=(\bar D.\beta-b)^n\cdot g_2$.
- An additive $\nu':x_2.\mathrm{gs}\to x_1.\mathrm{gs}$ with $g_2;\nu'=(\bar D.\beta-b)^n\cdot g_1$.

**Conclusion.** There is $j:x_2.\mathrm{gs}\to x_1.\mathrm{gs}$ with $g_2;j=g_1$, $x_2=x_1$, and $j.\mathrm{left};x_1.\mathrm{toFamily}.\mathrm{left}=x_2.\mathrm{toFamily}.\mathrm{left}$.

**Proof.**
- D19 (with $x=x_1$, $x'=x_2$, $g=g_1$, $g'=g_2$) provides an additive $j$ with $g_2;j=g_1$.
- Level compatibility $x_2.\mathrm{levelPoints}(s);j=x_1.\mathrm{levelPoints}(s)$: rewrite level points by `levelPoints_eq_pullSection` for $x_1$ and $x_2$, use `levelPoints_eq` for $e_1,e_2$, `pullSection_comp` for the two twisted reductions, $g_2;j=g_1$, and the level hypotheses on $\psi_1,\psi_2$.
- Conclude with D20 (using rigidity of $x_2$).

## D30. `New.Variety.exists_apply_eq_conj_pow_smul_of_comp_eq_zero`

**Statement.** Assume a quadratic subfield structure, $D.\beta$ the image of `betaK`, $l\in\mathbb N$ with `CharP k l`, $\rho:\mathcal O\to k$, $b\in\mathbb Z$ with $D.\beta-b\in\ker\rho$. Let $V$ be a commutative ring in `Type`, $y,y'$ objects over $\mathrm{Spec}\,V$, $e$ a full level structure on $y$, $\psi:y.\mathrm{gs}\to y'.\mathrm{gs}$ linear, $w$ a split place, $C$ a subspace of $k_w^{\,D.\mathrm{Index}}$, $\sigma:k_w^{\,D.\mathrm{Index}}\to\mathrm{AdelicTorsion}$ $\mathcal O$-linear, and $M\in\mathbb N$. Assume:
- for every torsion class $s$ and $N$ with $(D.\beta-b)^Ns=0$ and $e.\mathrm{torsionPoint}(s);\psi=0$, one has $s\in\mathrm{range}\,\sigma$;
- for every $s$ with $e.\mathrm{torsionPoint}(s);\psi=0$, one has $l^Ms=0$;
- for every $v$, $e.\mathrm{torsionPoint}(\sigma v);\psi=0$ iff $v\in C$.

Then for every $s$ with $e.\mathrm{torsionPoint}(s);\psi=0$ there is $v\in C$ with $\sigma(v)=(\bar D.\beta-b)^M\cdot s$.

**Proof.** The vector $(\bar\beta-b)^Ms$ is also killed by $\psi$. By D10 (with $l^Ms=0$) it is killed by $(\beta-b)^M$. So the first hypothesis gives $v$ with $\sigma(v)=(\bar\beta-b)^Ms$, and the third shows $v\in C$.

## D31. `New.PEL.IsGoodAt.exists_coprime`

**Statement.** For a PEL datum $D$ over a `CMBase` field $E$, an ideal $w$ of $\mathcal O$ with `D.IsGoodAt w`, there is $b\in\mathbb Z$ with $D.\beta-b\in w$ such that $D.\beta-b$ and $\bar D.\beta-b$ are coprime.

**Proof.** Unfold `IsGoodAt`: it provides a prime $p$, an integer $b$, the membership $\beta-b\in w$ and the coprimality. Return $b$ with these two facts.

## D32. `New.Variety.UniversalFamily.exists_ne_bot_factorsThrough_sup`

**Setting.** $E,k$ in `Type`, naturals $d,d_0$, $E$ a `CMBase` field with `HasQuadSubfield d₀ E`, $D$ a PEL datum, $R$ a subalgebra of $\mathcal O$ in $E$, and $U$ a universal family for $D$ over $R$.

**Hypotheses, in order.**
1. $D.\beta$ is the image of `betaK d₀`.
2. $V$ is a valuation subring of $\mathbb C$, $z$ a moduli point with $d$ marked vectors, and $s:\mathrm{Spec}\,V\to(\text{fibre power of }U.\mathrm{family}\text{ indexed by }\mathrm{NonzeroTorsion}\ 1\ \oplus\ \mathrm{Fin}\ d)$ with `IsPointOf 1 z s`.
3. $w$ is a split place; $k$ is an algebraically closed field.
4. $\pi:V\to k$ is surjective.
5. $x_0$ is an object of $U.\mathrm{family}$ over $\mathrm{Spec}\,k$, and the pullback of $s$ followed by the fibre-power structure map along $\mathrm{Spec}\,\pi$ is $x_0$.
6. $w$, viewed as an ideal, equals $\ker(x_0.\mathrm{baseHom})$.
7. $D$ is good at $w$.
8. `IsSafe D.level w`.
9. $l$ is prime with `CharP k l`.
10. $m$ maps subspaces of $k_w^{\,D.\mathrm{Index}}$ to naturals; $\alpha$ maps subspaces to morphisms $\mathrm{Spec}\,V\to$ the fibre power.
11. For each subspace $A$, $l^{m(A)}=q^{\,D.\mathrm{rank}-\dim A}$.
12. For each subspace $A$, `IsPointOf 1` holds for the translate of $z$ by `invHeckeIsogeny w A` (with its `GUPlus` membership, default multipliers) and $\alpha(A)$.

**Conclusion.** There is a subspace $W\ne\bot$ such that the assignment $A\mapsto\mathrm{Spec}(\mathrm{Frob}_l^{\,m(A)}\circ\pi);\alpha(A)$ factors through $A\mapsto A\sqcup W$. That is, whenever $A'\sqcup W=A\sqcup W$, the two morphisms agree.

**Proof.**
1. *Torus models.* Unpack hypothesis 2: an object $y$ with a torus model $e$ on a period map, and $s$ is the associated point. For each $A$, `ThetaFamily.isPointOf_iff` applied to hypothesis 12 gives an object $y'_A$, a period map, a torus model $e'_A$, and $\alpha(A)$ as the associated point.
2. *Isogenies.* For each $A$, apply `exists_isogeny` to $e$ and $e'_A$ with $z=1$, the matrix $k=H_A$ (integral by `invHeckeIsogeny_mem_GUPlus`) and multiplier $q^{\dim A}$ (scalar frame by D5). This gives, for each $A$, a linear isogeny $\psi_A$ with equal base homomorphisms, $\psi_A^*(\text{class})=q^{\dim A}\cdot(\text{class})$, the torsion-point formula (H) of D13, and the period compatibility on real vectors.
3. *Torsion data.* D31 gives $b$ with $\beta-b\in w$ and coprimality. D1 (at $n=D.\mathrm{Index}$, place $w$) gives $\sigma$, its injectivity and range, $\mathrm{rep}$ and the two compatibility properties.
4. *Hecke torsion lemmas.* D16 (for each $A$) gives level compatibility, annihilation by $q^{\dim A}$, and the place-torsion property. After replacing the range of $\sigma$ using step 3 and hypothesis 6, the place-torsion property lands in $\mathrm{range}\,\sigma$.
5. *Choice of $W$.* Rewriting with hypothesis 6, `exists_param_pow_card_eq_zero` (applied to the goodness hypothesis, the full level structure of $y$ and hypothesis 5) provides a nonzero torsion class in $\mathrm{range}\,\sigma$, say $\sigma(t)$, whose torsion section becomes zero after specialisation to $k$. Put $W=k_w\cdot t$. It is $\ne\bot$ since $\sigma(t)\ne0$.
6. *Twisted reductions.* Hypothesis 11 gives $l^{m(B)}\cdot q^{\dim B}=l^{m(\bot)}$ for every $B$ (via `pow_sub_mul_pow` and $\dim B\le D.\mathrm{rank}$). For each $B$, D27 (with $r=q^{\dim B}$, $M=l^{m(\bot)}$, $f=m(B)$, $\psi=\psi_B$) gives an object $x_B$, its pullback proof, and an isogeny $g_B$ that is a twisted reduction of $\psi_B$ and satisfies $g_B^*(\text{class of }x_B)=l^{m(\bot)}\cdot(\text{class of }x_0)$. Linearity of $g_B$ comes from the twisted-reduction field `isLinear`.
7. *Kernel and torsion statements.* $e.\mathrm{torsionPoint}(\sigma v);\psi_C=0\iff v\in C$ is D17. For every $s$ killed by $\psi_C$, $l^{m(\bot)}s=0$, by the factorisation in step 6 and the annihilation by $q^{\dim C}$ from D16.
8. *Counting and base homomorphisms.* Given $A'\sqcup W=A\sqcup W$, the private helper `pow_mul_sectionCount_eq_of_sup_span_eq` gives the count equality
   $$l^{m(A)}\,\mathrm{sectionCount}(\sigma|_A,a)=l^{m(A')}\,\mathrm{sectionCount}(\sigma|_{A'},a).$$
   It is proved by writing the count as the fibre cardinality of the homomorphism $\Phi_B$ sending $v\in B$ to the specialised torsion section of $\sigma(v)$, applying D8 with the identity $l^{m(B)}q^{\dim B}=l^{m(\bot)}$ (and `card_ResField`), and observing that the images of $\Phi_A$ and $\Phi_{A'}$ coincide because $t$ specialises to zero and $A'\sqcup W=A\sqcup W$. Also $x_B.\mathrm{baseHom}=x_0.\mathrm{baseHom}$ for all $B$: use `baseHom_eq_comp` for $x_B$ and $x_0$, equality of base homs of $\psi_B$, associativity of composition, and D11 with hypothesis 6 and hypothesis 11.
9. *Factorisation.* The private helper `exists_comp_eq_and_eq_of_sectionCount_eq` (with rigidity from `hasSpanningCoords_of_specMap_comp_eq` for $x_0$ and each $x_B$) uses D30, D28 and D29, the vanishing statement D26 in combination with D12 (to pass from $\psi_B$-killing to $l^M$-killing), and D10. It produces $j:x_{A'}.\mathrm{gs}\to x_A.\mathrm{gs}$ with $g_{A'};j=g_A$, $x_{A'}=x_A$, and $j.\mathrm{left};x_A.\mathrm{toFamily}.\mathrm{left}=x_{A'}.\mathrm{toFamily}.\mathrm{left}$.
10. *Conclusion.* By `fibrePower_ext_iff`, two morphisms into the fibre power agree iff they have the same composite to the base and the same composites with each projection. Unfold the points $\alpha(A)$ via the models, the definition of `ModuliPoint.act`, and the period compatibility of the $\psi_B$. Use `pullSection_comp` for the twisted reductions, `comp_toFamily` and the equalities from step 9 (including $x_{A'}=x_A$). Both sides then have the same base composite, the same torsion-section coordinates and the same marked-vector coordinates, so they coincide.
