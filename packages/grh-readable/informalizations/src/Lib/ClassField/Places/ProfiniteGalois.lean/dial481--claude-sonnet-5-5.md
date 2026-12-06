---
module: "src/Lib/ClassField/Places/ProfiniteGalois.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3475ddf5c810856252c25ee976dc0dd047339e8fe39495bb0d6798836760fc02", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 8, "verified": 11, "wrong": 6}
---

# Setting

Everything lives in the namespace `New`. The following namespaces are opened throughout: `Function`, `MulSemiringAction`, `InfiniteGalois`, `Subgroup`, `Units`, `IntermediateField`, `IsScalarTower`, `Module`, `Fact`, `Subtype`, `DFunLike`, `MulAction`, `Topology`, `algebraMap`. The notation $\mathrm{Gal}(\Omega/K)$ means the group of $K$-algebra automorphisms of $\Omega$ with its Krull topology.

The first two declarations use the fixed field `New.Ω`, the algebraic closure of $\mathbb Q$. This is a concrete type in `Type` (not in an arbitrary universe).

The rest of the module is abstract. There are two blocks of ambient variables, each in arbitrary universes (`Type*`).

**First block (a `section`).**
- Types $\Gamma, K, \Omega$.
- $\Gamma$ is a group with a topology, with no compatibility assumed.
- $K,\Omega$ are fields with an algebra structure $K\to\Omega$.
- $H,U$ are subgroups of $\Gamma$.
- It is assumed that $H$ is closed (named hypothesis `h`).
- It is assumed that $U$ is open, in the form of a `Fact`.
- Here $\Omega$ shadows `New.Ω`.

**Second block (for the remaining declarations).**
- The same $\Gamma,K,\Omega$, with the same data.
- A multiplicative semiring action of $\Gamma$ on $\Omega$.
- The hypothesis `G : IsProGalois Γ K Ω`. It is included as a hypothesis of every lemma from D8 on, and its fields are used freely (`faithful`, `isInvariant`, `isOpen_stabilizer`). Here `IsProGalois` extends `IsGaloisGroup`, `IsGalois`, topological group, compact and totally disconnected, with open stabilisers.
- Subgroups $H,U$ of $\Gamma$ as before, $H$ closed and $U$ open.
- A second system $\Gamma',L,\Omega'$: a topological group $\Gamma'$, fields $L,\Omega'$ with $L\to\Omega'$ an algebra, and a semiring action of $\Gamma'$ on $\Omega'$.
- A ring homomorphism $j:\Omega\to\Omega'$.

Later `variable` lines make $\Gamma,\Gamma'$ explicit (D11–D14) and then implicit again. They also add $K\to L$ and $L\to\Omega$ algebra structures. They add a semiring action of $\Gamma'$ on $\Omega$ itself, `[MulSemiringAction Γ' Ω]`, and an `IsScalarTower K L Ω` hypothesis. They add `J : IsProGalois Γ' L Ω`, and a monoid homomorphism $\varphi:\Gamma'\to\Gamma$. Which of these are used is stated for each lemma. Nothing is declared separately as noncomputable except D2.

---

## D1. `New.instIsAlgClosureΩOfCharZero`

For any field $K$ (arbitrary universe) with `CharZero K` and an algebra structure $K\to$ `New.Ω`, this is an instance of `IsAlgClosure K Ω`.
- The field `isAlgClosed` is the existing instance that `New.Ω` is algebraically closed.
- The field `isAlgebraic` is obtained from `New.instIsAlgebraicRatΩ` ($\Omega$ is algebraic over $\mathbb Q$). Algebraicity over $\mathbb Q$ passes to algebraicity over $K$ by `Algebra.IsAlgebraic.tower_top`, taking the intermediate base to be $K$ over $\mathbb Q$.

## D2. `New.Ω.fieldEmb`

This is a noncomputable definition. Its parameters are an explicit type $K$ (any universe), `[Field K]`, and `[NumberField K]`. It is a ring homomorphism $K\to$ `New.Ω`, namely a chosen element of the type of such homomorphisms, taken via `Classical.ofNonempty`. The nonemptiness is supplied by instance inference.

## D3. `New.instFactIsOpenCoeSubgroup_lib`

This is an instance, in the first block. For an explicit open subgroup $U$ (an `OpenSubgroup`) of the topological group $\Gamma$, it gives the `Fact` that the underlying subgroup is open. The proof is $\langle U.\text{isOpen}\rangle$.

## D4. `New.instIsProGaloisAlgEquivOfIsGalois`

Assume `IsGalois K Ω`. Then `IsProGalois Gal(Ω/K) K Ω` holds, where $\mathrm{Gal}(\Omega/K)$ acts on $\Omega$ in the natural way. Only the field `isOpen_stabilizer` needs to be supplied, and it is the library fact `stabilizer_isOpen_of_isIntegral`. The remaining fields come from instances.

## D5. `New.instIsClosedCoeSubgroupOfContinuousMul_lib`

Assume `ContinuousMul Γ`. Together with the ambient `Fact` that $U$ is open, this is an instance that $U$ is a closed subset of $\Gamma$. The proof is `Subgroup.isClosed_of_isOpen`, applied to the fact `out`.

## D6. `New.instCompactSpaceSubtypeMemSubgroup_lib`

Assume `CompactSpace Γ`. Together with the ambient hypothesis that $H$ is closed, the subtype $H$ with the subspace topology is a compact space. The proof is that a closed subset of a compact space is compact, which converts to `CompactSpace` via `isCompact_iff_compactSpace`.

## D7. `New.instIsProGaloisSubtypeMemSubgroupIntermediateFieldFixedFieldOf`

In the second block, with $G$ and $H$ closed in scope, this is an instance of `IsProGalois H (fixedFieldOf H) Ω`. The group is the subgroup $H$ with its subspace topology and its induced action on $\Omega$. The base field is `New.fixedFieldOf H`, the intermediate field of $\Omega/K$ fixed by $H$.

The instance is built from the anonymous constructor, so the Galois-group, Galois, topological-group, compactness and totally-disconnected parts come from instance inference. The only explicit datum is `isOpen_stabilizer`. For $x\in\Omega$, the stabiliser of $x$ in $H$ is the preimage under the inclusion $H\to\Gamma$ of the stabiliser in $\Gamma$. That is open by `G.isOpen_stabilizer x`, and it stays open by continuity of the inclusion (`IsOpen.preimage_val`).

## D8. `New.isLocallyConstant_smul`

**Statement.** For $x\in\Omega$, the map $\Gamma\to\Omega$, $g\mapsto g\cdot x$, is locally constant.

**Proof.** The stabiliser of $x$ is open (`G.isOpen_stabilizer x`). Hence the coset space $\Gamma/\mathrm{Stab}(x)$ is discrete (`QuotientGroup.discreteTopology`). The orbit map from the quotient to $\Omega$ (`MulAction.ofQuotientStabilizer`) is locally constant, since its domain is discrete (`IsLocallyConstant.of_discrete`). Composing with the quotient map gives the claim.

## D9. `New.isClosed_setOf_smul`

**Statement.** For $x\in\Omega$ and any predicate $P$ on $\Omega$, the set $\{g\in\Gamma : P(g\cdot x)\}$ is closed.

**Proof.** Its complement is the preimage of $\{y: \neg P(y)\}$ under the locally constant map of D8, hence open. The conclusion follows from `isOpen_compl_iff`.

## D10. `New.continuous_of_equivariant_emb`

**Statement.** Assume `IsProGalois Γ' L Ω'`. Let $\varphi:\Gamma'\to\Gamma$ be an arbitrary function, with $j:\Omega\to\Omega'$ the ring homomorphism in scope. Assume that for all $g\in\Gamma'$ and $x\in\Omega$, $j(\varphi(g)\cdot x)=g\cdot j(x)$. Then $\varphi$ is continuous.

**Proof.**
1. Give $\Omega$ the discrete uniform structure.
2. The map $\Gamma\to(\Omega\to\Omega)$, $g\mapsto(x\mapsto g\cdot x)$, is continuous into the product, because each coordinate is locally constant (D8). It is injective by faithfulness of the action (`G.faithful`). Since $\Gamma$ is compact, it is a closed embedding.
3. It therefore suffices to show that for each $x$ the map $g'\mapsto\varphi(g')\cdot x$ is locally constant.
4. The map $g'\mapsto j(\varphi(g')\cdot x)=g'\cdot j(x)$ is locally constant by D8 for $\Gamma'$ (this uses the `IsProGalois Γ' L Ω'` hypothesis).
5. Since $j$ is injective, local constancy descends to $g'\mapsto\varphi(g')\cdot x$ (`IsLocallyConstant.desc`).

## D11. `New.toAlgAut_surjective`

**Statement.** Here $\Gamma$ is explicit. The canonical homomorphism `toAlgAut Γ K Ω` $:\Gamma\to\mathrm{Gal}(\Omega/K)$ is surjective.

**Proof.**
1. The homomorphism is continuous. This is D10 applied with $\Gamma$ (in D10's roles) replaced by $\mathrm{Gal}(\Omega/K)$ (which is pro-Galois by D4), $\Gamma'$ by $\Gamma$, $j=\mathrm{id}$ and $\varphi$ the homomorphism. The equivariance hypothesis holds by `rfl`.
2. Its range is compact, hence closed. This gives a closed subgroup $S$ of $\mathrm{Gal}(\Omega/K)$.
3. Let $\sigma$ be given. By the Galois correspondence `fixingSubgroup_fixedField S` (equality of $S$ with the fixing subgroup of its fixed field), it is enough to show that $\sigma$ fixes every $x$ in the fixed field of $S$.
4. Such an $x$ is fixed by every $g\in\Gamma$, since $g$ acts through the image of `toAlgAut`.
5. By `G.isInvariant`, $x=\mathrm{algebraMap}(y)$ for some $y\in K$.
6. Then $\sigma x=x$, because $\sigma$ commutes with the algebra map.

## D12. `New.DiscreteUnits.ofBase_bijective`

**Statement.** Here $\Gamma$ is explicit. The homomorphism `DiscreteUnits.ofBase Γ Ω` : $\mathrm{Additive}(K^\times)\to(\text{invariants of } \texttt{unitsRep})$ is bijective. The `SMulCommClass Γ K Ω` it needs is supplied by instances.

**Proof.**
- *Injective.* The map is induced by $K^\times\to\Omega^\times$, which is injective because `algebraMap K Ω` is injective (`Units.map_injective`). The injectivity of the codomain-restricted map follows by `coind_injective`.
- *Surjective.* Take an invariant $x$ and let $u\in\Omega^\times$ be the underlying unit. Invariance says $g\cdot u=u$ for every $g$. By `G.isInvariant`, $u=\mathrm{algebraMap}(y)$ for some $y\in K$. Then $y\ne0$, because $u$ is a unit. The unit `mk0 y` maps to $x$, with equality checked by injectivity of `Units.val` after `Units.ext`.

## D13. `New.exists_apply_smul_eq_of_comp_algebraMap_eq`

**Statement.** Here $\Gamma$ is explicit. Let $j,j':\Omega\to\Omega'$ be ring homomorphisms. Assume $j\circ\mathrm{algebraMap}_{K\Omega}=j'\circ\mathrm{algebraMap}_{K\Omega}$. Then there is $g\in\Gamma$ with $j(g\cdot x)=j'(x)$ for all $x\in\Omega$.

**Proof.**
1. Regard $\Omega'$ as a $K$-algebra via $j\circ\mathrm{algebraMap}$, and as an $\Omega$-algebra via $j$.
2. Then $j'$ becomes a $K$-algebra homomorphism $\Omega\to\Omega'$ by the hypothesis.
3. Use the surjectivity of the inverse of the equivalence `Normal.algHomEquivAut K Ω' Ω`. This gives $\sigma\in\mathrm{Gal}(\Omega/K)$ with $j\circ\sigma=j'$.
4. By D11 choose $g\in\Gamma$ acting as $\sigma$. Then $j(g\cdot x)=j'(x)$.

## D14. `New.exists_galois_restrict`

**Statement.** Here $\Gamma,\Gamma'$ are explicit. Assume `IsProGalois Γ' L Ω'`. Assume $g\cdot j(\mathrm{algebraMap}(x))=j(\mathrm{algebraMap}(x))$ for all $g\in\Gamma'$ and $x\in K$. Then there is a continuous monoid homomorphism $\varphi:\Gamma'\to\Gamma$ with $j(\varphi(g)\cdot x)=g\cdot j(x)$ for all $g\in\Gamma'$ and $x\in\Omega$.

**Proof.**
1. For each $g\in\Gamma'$, apply D13 with $j$ and $j'=(\text{action of } g \text{ as a ring map})\circ j$. The agreement hypothesis is exactly the fixing hypothesis. This yields $\sigma\in\Gamma$ with $j(\sigma\cdot x)=g\cdot j(x)$ for all $x$. Choose such an element $f(g)$.
2. $f$ is multiplicative. Both $f(gg')$ and $f(g)f(g')$ satisfy the same defining relation. Since $j$ is injective, they act identically, so they are equal by faithfulness (`G.faithful`).
3. Continuity of $f$ is D10.

## D15. `New.isClosedEmbedding_of_smul_eq_smul`

**Context.** The ambient data are the second block together with `J : IsProGalois Γ' L Ω`, where $\Gamma'$ acts on $\Omega$ itself. The algebra structure $K\to L$ and the scalar tower are not needed. Let $\varphi:\Gamma'\to\Gamma$ be a monoid homomorphism, with no continuity assumed.

**Statement.** If $\varphi(g)\cdot x=g\cdot x$ for all $g,x$, then $\varphi$ is a closed embedding.

**Proof.** $\varphi$ is injective: if $\varphi g=\varphi g'$ then $g,g'$ act identically on $\Omega$, so $g=g'$ by `J.faithful`. $\varphi$ is continuous by D10 with $j=\mathrm{id}_\Omega$. A continuous injective map from the compact group $\Gamma'$ is a closed embedding (`Continuous.isClosedEmbedding`).

## D16. `New.range_eq_fixingSubgroup_of_smul_eq_smul`

**Statement.** Same context as D15 (no $K\to L$ structure needed). If $\varphi(g)\cdot x=g\cdot x$ for all $g,x$, then
$$\varphi(\Gamma')=\operatorname{fixingSubgroup}_\Gamma\big(\operatorname{range}(\mathrm{algebraMap}_{L\Omega})\big).$$

**Proof.** The proof is by antisymmetry.
- *$\subseteq$.* Each $\varphi(g)$ acts as $g$ and $g$ fixes the image of $L$. This is a simp computation with `mem_fixingSubgroup_iff` and the hypothesis.
- *$\supseteq$.* Let $g$ fix the image of $L$.
  1. Apply D13 with the roles $\Gamma\mapsto\Gamma'$, $K\mapsto L$, $\Omega'=\Omega$, $j=\mathrm{id}$ and $j'$ the action of $g$. This gives $g'\in\Gamma'$ acting as $g$ on $\Omega$.
  2. Then $\varphi(g')\cdot x=g'\cdot x=g\cdot x$ for all $x$.
  3. By faithfulness of the $\Gamma$-action, $\varphi(g')=g$.

## D17. `New.index_range_eq_finrank_of_smul_eq_smul`

**Statement.** Here the algebra structures $K\to L$, $L\to\Omega$ and `IsScalarTower K L Ω` are in force. If $\varphi(g)\cdot x=g\cdot x$ for all $g,x$, then the index of $\varphi(\Gamma')$ in $\Gamma$ equals $\mathrm{finrank}_K L$.

**Proof.**
1. Rewrite the range by D16.
2. Identify $L$ with its image field in $\Omega$ via the $K$-algebra map $L\to\Omega$ (`equivFieldRange`). This gives $\mathrm{finrank}_K L=\mathrm{finrank}_K(\text{image of } L)$.
3. Apply the infinite-Galois-theory formula `finrank_eq_fixingSubgroup_index`: the finrank equals the index of the fixing subgroup in $\mathrm{Gal}(\Omega/K)$.
4. Pull the index back along the surjection `toAlgAut Γ` of D11 (`index_comap_of_surjective`).
5. The remaining equality holds by `rfl`.

## D18. `New.isClosedEmbedding_galois_restrict`

**Statement.** Same context as D17. The hypothesis $h_\varphi:\forall g\,x,\ \varphi g\cdot x=g\cdot x$ has default proof by `tauto`. The conclusion is the conjunction of three statements:
- $\varphi$ is a closed embedding;
- $\varphi(\Gamma')=\operatorname{fixingSubgroup}_\Gamma(\operatorname{range}(\mathrm{algebraMap}_{L\Omega}))$;
- $[\Gamma:\varphi(\Gamma')]=\mathrm{finrank}_K L$.

**Proof.** The three components are D15, D16 and D17.

## D19. `New.isOpenEmbedding_galois_restrict`

**Statement.** Same context as D17, with the extra hypothesis `Module.Finite K L`, and with $\varphi(g)\cdot x=g\cdot x$ as an explicit hypothesis. Then $\varphi$ is an open embedding.

**Proof.**
1. By D15, $\varphi$ is a closed embedding.
2. By D17, the index of the range equals $\mathrm{finrank}_K L$. This is positive, so the range has finite index. The positivity is `finrank_pos` for the finite extension.
3. A closed subgroup of finite index is open (`isOpen_of_isClosed_of_finiteIndex`).
4. The range is closed because $\varphi$ is a closed embedding. So $\varphi$ is an embedding with open range, hence an open embedding.

## D20. `New.fixedFieldOf_fixingSubgroup`

**Statement.** Here $\Gamma$ is implicit. For an intermediate field $L$ of $\Omega/K$ (bound locally, shadowing the earlier field variable),
$$\text{fixedFieldOf}\big(\operatorname{fixingSubgroup}_\Gamma(L)\big)=L.$$

**Proof.** Compare with the fixed field of the fixing subgroup of $L$ inside $\mathrm{Gal}(\Omega/K)$, which equals $L$ by `fixedField_fixingSubgroup`. Ext on elements $x$ and simplify with the surjectivity of `toAlgAut` (D11), which converts quantification over $\Gamma$ into quantification over $\mathrm{Gal}(\Omega/K)$, and with `mem_fixingSubgroup_iff`.

## D21. `New.eq_fixingSubgroup_of_isProGalois`

**Statement.** The algebra structures $K\to L$, $L\to\Omega$ and the scalar tower are in force. Let $V$ be a subgroup of $\Gamma$ (implicit) with `J : IsProGalois V L Ω`, where $V$ acts on $\Omega$ by restriction. Then
$$V=\operatorname{fixingSubgroup}_\Gamma(\operatorname{range}(\mathrm{algebraMap}_{L\Omega}))\ \wedge\ [\Gamma:V]=\mathrm{finrank}_K L.$$

**Proof.** Apply D18 to $\varphi=V.\text{subtype}$ (the hypothesis holds by `rfl`). Use that the range of the subtype is $V$ to rewrite the second and third components. The first component is not used.

## D22. `New.fixingSubgroup_fixedFieldOf`

**Statement.** For the closed subgroup $H$ (explicit),
$$\operatorname{fixingSubgroup}_\Gamma\big(\text{fixedFieldOf}(H)\big)=H.$$

**Proof.**
1. Apply D21 with $L=$ fixedFieldOf $H$ and $V=H$. This is possible by the instance D7. It yields $H=\operatorname{fixingSubgroup}(\operatorname{range}(\mathrm{algebraMap}))$.
2. The range of the algebra map $\text{fixedFieldOf}(H)\to\Omega$ equals the underlying set of the fixed field (`fieldRange_val`).
3. Rewrite and use symmetry.

## D23. `New.finrank_fixedFieldOf`

**Statement.** For the closed subgroup $H$ (explicit),
$$\mathrm{finrank}_K\,\text{fixedFieldOf}(H)=[\Gamma:H].$$

**Proof.** This is the second component of D21, applied with $L=$ fixedFieldOf $H$ and $V=H$, read in the reverse direction.

## D24. `New.finiteDimensional_fixedFieldOf`

**Statement.** This is an instance. For the open subgroup $U$ (given as a `Fact`, and closed by D5), `FiniteDimensional K (fixedFieldOf U)` holds.

**Proof.** The index of $U$ is positive, because an open subgroup of the compact group $\Gamma$ has finite quotient (`Subgroup.quotient_finite_of_isOpen`). By D23 the finrank equals the index, hence is positive. Then `FiniteDimensional.of_finrank_pos` applies.

## D25. `New.instNumberFieldSubtypeMemIntermediateFieldFixedFieldOf`

**Statement.** This is an instance. If $K$ is a number field (`NumberField K`), then `fixedFieldOf U` is a number field for the open subgroup $U$.

**Proof.** `NumberField.of_module_finite K _`, using the finite-dimensionality over $K$ from D24.
