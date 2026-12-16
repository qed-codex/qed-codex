---
module: "src/Lib/Cohomology/Hodge/Kunneth.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b99ce14f91d3827c973e1b1ac8def36b20c0e5a65a02afb23cc674b135459504", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 1, "wrong": 1}
---

# Setting

All declarations are in the namespace `New.Variety`. The module opens the namespaces `CategoryTheory`, `MonoidalCategory`, `TensorProduct`, `Abelian`, `Function`, `Finsupp`, `AddSubmonoid`, `Module`, `Basis`, `Algebra.TensorProduct`, `CommAlgCat`, `CartesianMonoidalCategory`, `TotalH`, `Ext`, `Comparison`, `IsCohomEquiv`, `Eqv` and `Finset`. No `variable` line is in force. Both declarations carry their own binders.

Every ground ring `k` is a field and lies in `Type`, not in a higher universe. In D2, `k` also has characteristic zero.

In the notation of the reference material:
- `HodgeTest k : Type 1` is the category of pairs $(A, A^\iota)$.
- `CommAlg k` is the category of small commutative $k$-algebras.
- `AbFunctor C` is the category of functors $C \to$ abelian groups (valued in `AddCommGrpCat.{1}`).
- `TotalH N F` is $\bigoplus_n \mathrm{Ext}^n(N,F)$.
- `hodgeCoeff` is the Hodge coefficient functor $(A,M)\mapsto \bigwedge_A M$.
- `HodgeH N q` is $\mathrm{Ext}^q$ from $\mathrm{sqZeroExt}\mathbin{⋙}N$ to `hodgeCoeff`.

The module contains the two statements D1 and D2 and some private auxiliary declarations used in the proofs. The private declarations are `formCoord`, `formTensor`, `pullbackAlong_cross_sectionEquiv`, `cross_comp_eq_comp_cross` and `bijective_lerayHirsch_reprBy`. The private definitions are noncomputable. I describe them only inside the proofs.

## D1. `New.Variety.exists_basis_forms_lerayHirsch`

**Statement.** Let `k : Type` be a field and let `c : HodgeTest k` be explicit. Write $A=c.\mathrm{baseAlg}$ and $M=A^{c.\mathrm{Index}}$.

There exist a type `J : Type` and a $k$-basis `b : Basis J k (⋀_A M)` of the exterior algebra of $A^{c.\mathrm{Index}}$ over $A$, regarded as a $k$-vector space. For every `c' : HodgeTest k`, the following map is bijective.

- The functor is $\Phi = $ `abTensor.flip.obj (freeAb.obj (reprBy c))`. It sends $S$ to $S\otimes_{\mathbb Z}\mathbb Z[h_c]$, where $h_c=\mathrm{Hom}(c,-)$. It is exact because the values of $\mathbb Z[h_c]$ are flat.
- Both the coefficient functor $G$ and the target coefficient $F$ are `hodgeCoeff`.
- For each $j\in J$, the class $\theta_j\in\mathrm{Ext}^0(\Phi\,\mathrm{hodgeCoeff},\,\mathrm{hodgeCoeff})$ is `mk₀` of a morphism $\mathrm{hodgeCoeff}\otimes\mathbb Z[h_c]\to \mathrm{hodgeCoeff}$.
- That morphism is the composite of two maps:
  - first, $\mathrm{hodgeCoeff}\otimes\varphi_j$, where $\varphi_j:\mathbb Z[h_c]\to\mathrm{hodgeCoeff}$ corresponds under `homReprEquiv c hodgeCoeff` (the Yoneda/additive-Yoneda equivalence) to the element $b_j\in\bigwedge_A M$;
  - then the multiplication pairing `exteriorAlg.mulPairing`.
- All the degrees $d_j$ are $0$.
- The map is `lerayHirsch θ (freeAb.obj (reprBy c'))`. It goes from finitely supported families $J\to \mathrm{TotalH}(\mathbb Z[h_{c'}],\mathrm{hodgeCoeff})$ to $\mathrm{TotalH}(\mathbb Z[h_{c'}]\otimes\mathbb Z[h_c],\mathrm{hodgeCoeff})$.
- It sends a family $(w_j)$ to $\sum_j \theta_j\circ\Phi(w_j)$.

**Proof.**

1. **The basis.** Take $J=\text{ofVectorSpaceIndex}(k,A)\times\mathrm{Finset}(c.\mathrm{Index})$. Let $b$ be the product basis obtained from a $k$-basis of $A$ and the $A$-basis `c.formBasis` of wedge monomials, via `smulTower`.

2. **The coproduct test.** Fix $c'$. Put $p=(c'.\mathrm{baseAlg}\otimes_k A,\;c'.\mathrm{Index}\oplus_\ell c.\mathrm{Index})$. Let $l:c'\to p$ and $q:c\to p$ be the evident maps.
   - On algebras they are `includeLeft` and `includeRight`.
   - On modules they are `semilinearOfBasis` sending the basis vectors to the corresponding standard vectors.
   - The point $(l,q)$ of $h_{c'}\times h_c$ gives a pointwise bijection from $h_p$. For this, `existsUnique_tensor_desc` produces the algebra map, `semilinearOfBasis` produces the module part, and `HodgeTest.hom_ext` gives existence and uniqueness.
   - Hence $\pi:\mathbb Z[h_p]\to \mathbb Z[h_{c'}]\otimes\mathbb Z[h_c]$, namely `freeAb.map` of this isomorphism followed by `freeAb.prod`, is an isomorphism. By `IsCohomEquiv.of_isIso` and `bijective_pullbackAlong`, pullback along $\pi$ is bijective on `TotalH`.

3. **Wedge products of basis vectors.** By `exteriorMap_formBasis`, `exteriorMap l` and `exteriorMap q` send wedge monomials to wedge monomials of $p$. Disjointness and `ExteriorAlgebra.basis_mul_of_disjoint` give, for finsets $S\subseteq c'.\mathrm{Index}$ and $T\subseteq c.\mathrm{Index}$, a unit $\varepsilon_{S,T}\in\{\pm1\}\subset\mathbb Z^\times$ with
$$\mathrm{ext}(l)(e_S)\cdot \mathrm{ext}(q)(e_T)=\varepsilon_{S,T}\, e_{S\sqcup T}.$$

4. **Coordinates.** The auxiliary `formCoord` identifies finitely supported coefficient families with $\mathrm{TotalH}(\mathbb Z[h_a],\mathrm{hodgeCoeff})$. It reindexes a wedge basis, twists it by units, and composes with `sectionEquiv`. The auxiliary `formTensor` is the $k$-linear equivalence
$$J\to_0 (\mathrm{Finset}\,c'.\mathrm{Index}\to_0 A')\;\simeq\;(\mathrm{Finset}\,c'.\mathrm{Index}\times \mathrm{Finset}\,c.\mathrm{Index})\to_0 A'\otimes_k A.$$
Here $A'=c'.\mathrm{baseAlg}$, and `b` is used on the $A$ side. A commuting square (`bijective_iff_of_comm_sq`) shows that the Leray–Hirsch map composed with pullback along $\pi$ corresponds to `formTensor`, which is bijective. Cancelling the bijection $\pi^*$ gives bijectivity of the Leray–Hirsch map (`of_comp_iff'`).

5. **The square commutes.** It is checked on single-term families $(i,T),S\mapsto r$, using additivity (`induction_linear`). The computation uses `lerayHirsch_single` and the scalar identity $l(r)\,q(i)=r\otimes i$. It also uses the private lemma `pullbackAlong_cross_sectionEquiv`, which computes
$$\pi^*\bigl(\Phi(\text{section class of }x)\text{ then the product with section class of }y\bigr)=\text{section class of }\mathrm{ext}(l)x\cdot\mathrm{ext}(q)y .$$
The wedge-product units $\varepsilon$ from step 3 and the identities `smulTower_apply`, `exteriorMap_smul` and `ofVectorSpace_apply_self` finish the check.

## D2. `New.Variety.kunneth`

**Statement.** Let `k : Type` be a field of characteristic zero. Let `X : CommAlg k ⥤ Type 1` be a functor and `d n : ℕ`. Assume `[HasAtlas d X]`. Let `z : HodgeH (freeAb.obj (X ⊗ X)) n`, where $X\otimes X$ is the product functor.

Then $z$ lies in the additive submonoid generated by the set of all elements $w\in \mathrm{HodgeH}(\mathbb Z[X\otimes X],n)$ for which there exist $a,b\in\mathbb N$ with $b+a=n$ and classes $x\in\mathrm{HodgeH}(\mathbb Z[X],a)$, $y\in \mathrm{HodgeH}(\mathbb Z[X],b)$ such that
$$w=\mathrm{HodgeH.map}(\texttt{freeAb.prod}\,X\,X)\bigl(\mathrm{cup}(\mu,x,y,e)\bigr).$$
Here $\mu$ is the multiplication pairing `(exteriorAlg (k := k)).mulPairing` on `hodgeCoeff`, $e$ is the equation $b+a=n$, and `cup` is the cup product of D1's ambient development. It requires flat values of the coefficient and of the first variable, which hold by the characteristic-zero flatness instance and the composite-flatness instance. The map `freeAb.prod X X : ℤ[X⊗X] ⟶ ℤ[X]⊗ℤ[X]` is the one sending $[(x,y)]$ to $[x]\otimes[y]$.

In words: Hodge cohomology of $\mathbb Z[X\times X]$ is additively generated by external cup products of Hodge classes of $X$.

**Proof.**

1. **A charting.** `HasAtlas.exists_isCharting` gives a subfunctor $V\subseteq X$ with `IsCharting V`. The first part of `IsCharting` says $V$ is Zariski-locally everything. The second part is a "built from charts" property for closed classes.

2. **The functor $N$.** Let $U=V$ whiskered along `HodgeTest.sqZeroExt`, a subfunctor of $\mathrm{sqZeroExt}\mathbin{⋙}X$. Let $N=\mathbb Z[U]$. By `IsZariskiLocallyTop.whisker` and `hasZariskiDescent_hodgeCoeff`, $U$ is `IsCohomDense` for `hodgeCoeff`.

3. **Dévissage.** Every closed class $P$ of functors on `HodgeTest k` that contains all $\mathbb Z[h_c]$ contains $N$. To see this, apply the second half of `IsCharting` to the closed class $P\circ(\text{restrict along sqZeroExt})$, given by `IsClosedClass.comap`. For a chart $b$ of $X$ with unit coordinates, take the universal point $u:R\to R\oplus R^d$ from `EtaleChart.exists_univPoint`. Its `pointMap` is bijective at every test. Then `IsClosedClass.freeAb_of_bijective` shows $P(\mathbb Z[\mathrm{Hom}(R,\mathrm{sqZeroExt}-)])$.

4. **The classes $\theta_i$.** Index by $i=(a,x)$ with $a\in\mathbb N$ and $x$ in a chosen $k$-basis of $H^a(N,\mathrm{hodgeCoeff})$ (`ofVectorSpace`). Put $\theta_i=$ the push along $\mu$ of `mapExactFunctor (abTensor.flip hodgeCoeff)` of $x$, a class in $\mathrm{Ext}^a(N\otimes\mathrm{hodgeCoeff},\mathrm{hodgeCoeff})$.

5. **Leray–Hirsch for $N$.** The Leray–Hirsch map for $\Phi=N\otimes-$ and the $\theta_i$ is bijective on $N$. This follows from `isClosedClass_isLerayHirschBasis`, the dévissage of step 3, and the private lemma `bijective_lerayHirsch_reprBy`, which proves bijectivity on each $\mathbb Z[h_c]$ as follows.
   - It reduces to the basis statement D1, using the `k`-basis $b$ and $J$ from D1.
   - It decomposes families via explicit equivalences `forms` and `classes`.
   - It checks the square on single terms.
   - The scalar factor is handled by `cross_comp_eq_comp_cross`, which uses that $\mu$ is balanced for the $k$-action.

6. **Comparing with $X\otimes X$.** Let $U_2=U^{-1}(\mathrm{fst})\sqcap U^{-1}(\mathrm{snd})$ inside $(\mathrm{sqZeroExt}\mathbin{⋙}X)\otimes(\mathrm{sqZeroExt}\mathbin{⋙}X)$. Let $\alpha:\mathbb Z[U_2]\to N\otimes N$ be the isomorphism $\mathbb Z[U_2]\cong\mathbb Z[U\times U]$ followed by `freeAb.prod`. By `of_isIso`, $\alpha^*$ is bijective, so $\alpha^*\circ$ (Leray–Hirsch map) is surjective on total Ext. By `IsCohomDense.preimage` and `IsCohomDense.inf`, the inclusion $\mathbb Z[U_2]\to\mathbb Z[\mathrm{sqZeroExt}\mathbin{⋙}(X\otimes X)]$ is a cohomological equivalence for `hodgeCoeff`. In particular, pullback $H^n(\ldots)\to H^n(\mathbb Z[U_2],\ldots)$ is injective. So it suffices to show that the image of $z$ under this pullback lies in the image of the closure.

7. **Surjectivity and induction.** The class $\iota^* z$ in degree $n$ equals $\alpha^*(\mathrm{LH}(w))$ for some finitely supported family $w$ of total classes. Induction on $w$ and on the direct-sum components reduces to $w$ supported at one index $(a,x)$ with a homogeneous class $y$ of degree $b$.
   - By density of $U$, lift the classes on $N$ to classes $x,y$ of $\mathrm{HodgeH}(\mathbb Z[X],-)$ using `IsCohomDense.isCohomEquiv`.
   - A commuting square of functors (`freeAb.hom_ext`), together with `cup_map` and the associativity lemma `comp_assoc_of_third_deg_zero`, yields the identity `h_cross`. It says that $\iota^*$ of $\mathrm{HodgeH.map}(\mathrm{prod})(\mathrm{cup}(\mu,x,y))$ equals $\alpha^*$ of the composite of $y$ with $\theta_{(a,x')}$.
   - If $n=b+a$, this term is exactly a generator of the stated set, hence lies in the closure.
   - If $n\neq b+a$, the degree-$n$ component of the term vanishes (`DirectSum.of_eq_of_ne`), so it contributes $0$.
   - Sums are handled by closure under addition.
