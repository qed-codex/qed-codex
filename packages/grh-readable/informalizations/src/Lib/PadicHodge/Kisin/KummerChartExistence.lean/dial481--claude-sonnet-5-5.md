---
module: "src/Lib/PadicHodge/Kisin/KummerChartExistence.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "966ec155b80f99ec49c6dd7350d8abd8c333b539f3c0dc06bc8215c390e57942", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 27, "undecided": 20, "verified": 5, "wrong": 2}
---

# Setting

The whole module lies in a noncomputable section, inside the namespace `New.Lift`. It has four parts.

**Part 1 (embedding of Witt vectors).**
- $p$ is a natural number carrying the class `ThePrime p`, so $p$ is prime.
- $\mathfrak f\in\mathbb N^+$, $g\in G_p=\mathrm{Gal}(\overline{\mathbb Q}_p/\mathbb Q_p)$, and $c\in\Lambda_{\mathfrak f}:=W(\mathbb F_{p^{\mathfrak f}})$ (this is `WittFq 𝔣`, the Witt vectors over the finite field `flatFq 𝔣` of $p^{\mathfrak f}$ elements inside $\mathcal O^\flat$). All of these are implicit variables of the lemmas.
- The namespaces `Period` and `WittVector` are open.
- $\theta:A_{\inf}\to\mathcal O_C$ is Fontaine's map.

**Part 2 (Frobenius group).**
- $\Gamma$ is an instance-implicit variable of type `GroupOverGp p`. This is a bundled group whose underlying type lies in `Type` (not an arbitrary universe), equipped with a homomorphism `toGp` to $G_p$ with open image.
- $f\in\mathbb N^+$ is implicit.
- The namespaces `Period`, `WittVector`, `MulSemiringAction`, `HasEnoughRootsOfUnity` and `OFlat` are open.
- After `FrobGroup.phi_pow_smul` the variable $\Gamma$ is omitted, so the later lemmas of this part do not depend on it.

**Part 3 (Kummer charts).**
- $p$ is an implicit `outParam` natural number with `ThePrime p`.
- $\Gamma$ (a `GroupOverGp p`) is an explicit `outParam` variable, included only in statements that mention it.
- The namespaces `Period`, `OFlat`, `Variety`, `PadicComplex`, `NeZero`, `PowerSeries`, `Ideal`, `WittVector`, `Selmer`, `IsLocalRing` and `PreTilt` are open.
- The instance `Fintype.ofFinite` is made a local instance of low priority.
- Later in this part $\Gamma$ becomes implicit and `k : KummerChart Γ` becomes an instance-implicit variable.

**Conventions.**
- $S$, $z$, $E$, `FixesThetaZ`, `IsChartOf`, `Chart` and the other chart notions are those of the reference material.
- For a group $\Gamma:\mathsf{Type}$ with an `OverGp` structure $\mathcal J$, the bundled object with underlying group $\Gamma$ and structure $\mathcal J$ is written $\langle\Gamma\rangle$. The structure map is $j=\mathcal J.\texttt{toGp}:\Gamma\to G_p$.
- $\varepsilon$ stands for `epsTilt`, and $[x]$ for the Teichmüller lift `teichmuller p x`.

## D1. `New.Lift.wittToQpBar`

This is a noncomputable definition, a $\mathbb Z_p$-algebra homomorphism $\Lambda_{\mathfrak f}\to\overline{\mathbb Q}_p$.

Let $\gamma:\Lambda_{\mathfrak f}\to\mathbb C_p$ be the $\mathbb Z_p$-algebra map obtained from the ring map $\theta\circ\mathrm{algebraMap}:\Lambda_{\mathfrak f}\to\mathcal O_C$ via `OC.toPadicIntAlgHom`. Here $\Lambda_{\mathfrak f}$ is algebraic over $\mathbb Z_p$, because it is a finite $\mathbb Z_p$-module. The definition is the homomorphism $\delta$ chosen by `New.Period.exists_algHom_lift` applied to $\gamma$, which satisfies $\gamma(r)=\delta(r)$ in $\mathbb C_p$ for all $r$.

## D2. `New.Lift.coe_wittToQpBar`

For $c\in\Lambda_{\mathfrak f}$, the image of `wittToQpBar c` in $\mathbb C_p$ is the underlying element of $\theta$ applied to the image of $c$ in $A_{\inf}$.

Proof: this is the symmetric form of the defining property of the chosen homomorphism in D1.

## D3. `New.Lift.wittToQpBar_injective`

The map `wittToQpBar` is injective.

Proof. It suffices to show the kernel is zero.
1. The kernel is the preimage of $(0)$, an ideal of $\Lambda_{\mathfrak f}$ lying over the zero ideal of $\mathbb Z_p$.
2. By `Ideal.eq_bot_of_liesOver_bot` that ideal is $\bot$, so the kernel is trivial.

## D4. `New.Lift.smul_algebraMap_wittFq_eq_iff`

For $g\in G_p$ and $c\in\Lambda_{\mathfrak f}$: $g$ fixes the image of $c$ in $A_{\inf}$ if and only if $g$ fixes `wittToQpBar c`.

Proof.
1. By `WittFq.exists_smul_algebraMap_eq`, choose $b\in\Lambda_{\mathfrak f}$ whose image in $A_{\inf}$ equals $g\cdot\mathrm{image}(c)$.
2. Show `wittToQpBar b` $=g(\texttt{wittToQpBar}\,c)$. Pass to $\mathbb C_p$, where the coercion from $\overline{\mathbb Q}_p$ is injective. Then use D2, the identity from step 1, `Period.theta_smul`, and the compatibility $g\cdot\bar x=\overline{g x}$.
3. The map $\Lambda_{\mathfrak f}\to A_{\inf}$ is injective, being `WittVector.map` of an injective inclusion.
4. Rewrite the left-hand side by step 1 and step 2. Then conclude using injectivity of `wittToQpBar` (D3) and of the algebra map.

## D5. `New.Lift.FrobGroup`

A definition. For `Γ : GroupOverGp p` (explicit), $\mathrm{FrobGroup}(\Gamma):=\mathbb Z^{\times}\times\Gamma$, the product of the integers written multiplicatively and the underlying group of $\Gamma$. It lies in `Type`, with the product group structure.

## D6. `New.Lift.FrobGroup.snd`

A definition ($\Gamma$ instance-implicit). It is the second projection $\mathrm{FrobGroup}(\Gamma)\to\Gamma$, as a monoid homomorphism.

## D7. `New.Lift.FrobGroup.φ`

A definition ($\Gamma$ instance-implicit). It is the element $(\text{generator }1\text{ of }\mathbb Z,\ 1_\Gamma)$ of $\mathrm{FrobGroup}(\Gamma)$.

## D8. `New.Lift.FrobGroup.inr`

A definition ($\Gamma$ instance-implicit). It is the monoid homomorphism $\Gamma\to\mathrm{FrobGroup}(\Gamma)$, $g\mapsto(1,g)$.

## D9. `New.Lift.instMulSemiringActionFrobGroupOFlat`

An instance making $\mathrm{FrobGroup}(\Gamma)$ act on $\mathcal O^\flat$ by ring automorphisms ($\Gamma$ instance-implicit).

It is the action obtained from a group homomorphism $\mathrm{FrobGroup}(\Gamma)\to\mathrm{Aut}(\mathcal O^\flat)$. That homomorphism is the non-commutative coproduct of two maps:
- $n\mapsto\mathrm{Frob}^n$, where Frob is the Frobenius automorphism $x\mapsto x^p$ of $\mathcal O^\flat$;
- $g\mapsto$ the automorphism of $\mathcal O^\flat$ induced by $j(g)\in G_p$.

The two images commute because Frobenius commutes with every ring automorphism. Thus $(n,g)\cdot x=\mathrm{Frob}^n(j(g)\cdot x)$.

## D10. `New.Lift.phi_smul_oFlat`

For $x\in\mathcal O^\flat$: $\varphi\cdot x=\mathrm{frobEnd}(x)\;(=x^p)$.

Proof. By definition of the action, $\varphi\cdot x=(1\cdot x)^p$. Then use `one_smul` and `OFlat.frobEnd_apply`.

## D11. `New.Lift.phi_smul_ainf`

For $x\in A_{\inf}=W(\mathcal O^\flat)$: $\varphi\cdot x=\mathrm{frobEnd}(x)$. The action on Witt vectors is coordinatewise.

Proof. Extensionality on Witt coordinates, then D10 on each coordinate.

## D12. `New.Lift.phi_smul_wittCFlat`

For $x\in W(C^\flat)$: $\varphi\cdot x$ equals the Witt vector Frobenius of $x$.

Proof.
1. The ring endomorphism of $C^\flat$ induced by $\varphi$ equals the $p$-power Frobenius. Since $C^\flat$ is the fraction field of $\mathcal O^\flat$, it suffices to check this on $\mathcal O^\flat$ (`IsFractionRing.ringHom_ext`). There it follows from D10 and `frobEnd_apply`.
2. Write the Witt vector Frobenius as `WittVector.map` of the Frobenius of $C^\flat$ (`frobenius_eq_map_frobenius`). Rewrite using step 1 and unfold the coordinatewise action.

## D13. `New.Lift.FrobGroup.phi_pow_smul`

For $n\in\mathbb N$ and $x\in A_{\inf}$: $\varphi^n\cdot x=\mathrm{frobEnd}^{[n]}(x)$, the $n$-th iterate.

Proof. Rewrite using D11, which identifies the two maps pointwise.

## D14. `New.Lift.isUnit_teichmuller_sub`

For $a\ne b$ in `flatFq f`, $[a]-[b]$ is a unit of $\Lambda_f$.

Proof. A Witt vector is a unit exactly when its constant coefficient is (`Ainf.isUnit_iff_isUnit_constantCoeff`). The constant coefficient of $[a]-[b]$ is $a-b\neq0$, a unit since `flatFq f` is a field.

## D15. `New.Lift.instHasEnoughRootsOfUnitySubtypeOFlatMemSubringFlatFqHSubNatHPowValOfNat`

An instance: the field `flatFq f` has enough roots of unity of order $p^{f}-1$ (the `NeZero` condition on $p^f-1$ comes from the library instance).

Proof. Apply `HasEnoughRootsOfUnity.of_card_le`. The needed inequality follows from `card_flatFq` (the field has $p^f$ elements) and `Nat.card_units` (its unit group has $p^f-1$ elements).

## D16. `New.Lift.exists_flatFq_teichmuller_eq`

Let $K$ be a field (any universe), $s:\Lambda_f\to K$ a ring homomorphism and $x\in K$. Assume that $x\ne0$ implies $x^{p^f-1}=1$. Then there is $a\in$ `flatFq f` with $s([a])=x$.

Proof.
1. By D15 choose a primitive $(p^f-1)$-th root of unity $g$ in `flatFq f`.
2. The multiplicative map $a\mapsto s([a])$ is injective. If $a\neq b$ had equal images, then $s([a]-[b])=0$, contradicting that $[a]-[b]$ is a unit (D14).
3. If $x=0$, take $a=0$.
4. If $x\ne0$, the image of $g$ is a primitive $(p^f-1)$-th root of unity. Since $x^{p^f-1}=1$, we have $x=(\text{image of }g)^i$ for some $i$. Take $a=g^i$.

## D17. `New.Lift.fixes_roots_iff_fixesLambda`

For $g\in G_p$ (with $f$ implicit): $g$ fixes every $\zeta\in\overline{\mathbb Q}_p$ with $\zeta^{p^f-1}=1$ if and only if `FixesLambda f g`, that is, $g$ fixes the image in $A_{\inf}$ of every element of $\Lambda_f$.

Proof.
- ($\Rightarrow$) Let $c\in\Lambda_f$.
  - For every $a\in$ `flatFq f`, $g$ fixes the image of $[a]$ in $A_{\inf}$. By D4 it suffices that $g$ fixes `wittToQpBar [a]`. This element is $0$ or satisfies $y^{p^f-1}=1$, because $a^{p^f}=a$ (a `grind` step using `pow_sub₀`). So the hypothesis applies.
  - Now argue coordinatewise. The $n$-th coordinate of the image of $c$ is $c.\mathrm{coeff}_n\in$ `flatFq f`, which is the $0$-th coordinate of the image of $[c.\mathrm{coeff}_n]$. Since $g$ fixes that Teichmüller image, it fixes each coordinate.
- ($\Leftarrow$) Let $\zeta^{p^f-1}=1$.
  1. By D16 with $s=$ `wittToQpBar` and $x=\zeta$, write $\zeta=\texttt{wittToQpBar}([a])$.
  2. Applying `FixesLambda` to $[a]$ and D4 (direction $\Leftarrow$... i.e. fixed in $A_{\inf}$ implies fixed in $\overline{\mathbb Q}_p$) gives $g\zeta=\zeta$.

## D18. `New.Lift.exists_smul_teichmuller_eq`

Hypotheses, in order:
- $C\le G_p$ a closed subgroup;
- $\pi\in\overline{\mathbb Q}_p$;
- `h_transitive`: for all $x,y\in\overline{\mathbb Q}_p$ and $n>0$, if $x^n=\pi$ and $y^n=x^n$, then some $g\in C$ has $g\cdot x=y$;
- $u,v\in\mathcal O^\flat$;
- $e\in\mathbb N$ with `NeZero e`;
- $hu$: the image of $(u^\sharp)^e$ in $\mathbb C_p$ equals $\pi$, where $\sharp$ denotes `untilt`;
- $hv$: $(v^\sharp)^e=(u^\sharp)^e$.

Conclusion: some $g\in C$ has $g\cdot[u]=[v]$.

Proof.
1. **Compatible roots.** For every $y\in\mathcal O^\flat$ with $(y^\sharp)^e=(u^\sharp)^e$ and every $n$, there is $x\in\overline{\mathbb Q}_p$ with $x^{p^ne}=\pi$ whose image in $\mathbb C_p$ is (the underlying element of) `untiltRoot n y`.
   - The element `untiltRoot n y` is a root in $\mathcal O_C$ of the monic polynomial $X^{p^ne}-\pi$.
   - Apply `IsAbsIntegrallyClosed.exists_root_map_eq`.
   - Fix such choices $b(y,n)$.
2. **Closed sets.** Put $X_n=C\cap\{g: g\cdot b(u,n)\text{ has image }\mathrm{untiltRoot}\,n\,v\}$. Each $X_n$ is closed, since $C$ is closed and `isClosed_setOf_smul` applies.
3. **Decreasing.** $X_{n+1}\subseteq X_n$: raise the defining equation to the $p$-th power and use the relation between `untiltRoot (n+1)` and `untiltRoot n` (`untilt_iterate_frobeniusEquiv_symm_pow`).
4. **Nonempty.** $b(v,n)$ and $b(u,n)$ have the same $p^ne$-th power. By `h_transitive` some $g\in C$ sends $b(u,n)$ to $b(v,n)$, so $g\in X_n$.
5. **Compactness.** $G_p$ is compact, so $\bigcap X_n\neq\emptyset$. Pick $g$ in it. Then $g\in C$.
6. **Conclusion.** For every $n$, $g\cdot\mathrm{untiltRoot}\,n\,u=\mathrm{untiltRoot}\,n\,v$. Reducing mod $p$ (`mk_untiltRoot`, `coeff_tiltMap`) shows all coordinates of $g\cdot u$ and $v$ in the perfection agree. So $g\cdot u=v$ (`Perfection.ext`). Conclude via compatibility of Teichmüller lifts with the action (`map_teichmuller`).

## D19. `New.Lift.KummerChart` (class)

A class in `Type`. Its parameter is `Γ : GroupOverGp p` (explicit, an `outParam`), with `p` implicit and `ThePrime p`. It extends `Chart` with parent field `chart`, so it contains the `Chart` fields: `f`, `seriesMap`, `unitSeries`, `not_isUnit_z`, `varpiFlat`, `e`, `associated_xi`, `seriesMap_X`. Further fields, in order:
1. `subgroup`: a subgroup of $\Gamma$.
2. `index_coprime`: the index of `subgroup` is coprime to $p$.
3. `fixes`: for each $g\in$ `subgroup`, the chart satisfies `FixesThetaZ` at $j(g)$ (so $j(g)$ fixes $\Lambda$ pointwise and fixes $\theta(z)$).
4. `isChartOf`: the chart is a chart of the composite homomorphism $\texttt{subgroup}\hookrightarrow\Gamma\xrightarrow{j}G_p$. That is, every element of $G_p$ fixing $\Lambda$ and $\theta(z)$ lies in the image of `subgroup`.
5. `nearOne_le`: the filter `nearOne Γ` is $\le$ the image of the top filter on `subgroup` under the inclusion. This says exactly that `subgroup` belongs to `nearOne Γ`.
6. `exists_smul_z`: for every $l\in\mathbb N$ there is $g\in$ `subgroup` with $j(g)\cdot z=[\varepsilon]^l\,z$ in $A_{\inf}$.

## D20. `New.Lift.KummerChart.thetaPhiInv_phi_pow`

A `simp` lemma, stated for any instance of `GroupOverGp p` (no Kummer chart is involved). For $a\in\mathbb N$ and $r\in A_{\inf}$: $\theta\circ\varphi^{-a}$ applied to $\varphi^a\cdot r$ equals $\theta(r)$. Formally, `thetaPhiInv a (φ^a • r) = theta r`.

Proof. Induction on $a$.
- $a=0$: `thetaPhiInv 0` is $\theta$ composed with the identity, so this is immediate.
- Step: write $\varphi^{a+1}=\varphi\cdot\varphi^a$, use `mul_smul` and D11 to get $\mathrm{frobEnd}(\varphi^a\cdot r)$. Then `thetaPhiInv_succ` reduces the index by one, and the induction hypothesis finishes.

## D21. `New.Lift.KummerChart.differentBound`

A natural number, defined for `k : KummerChart Γ` ($\Gamma$ implicit, $k$ instance-implicit). It is $0$ if $k.e=1$, and otherwise $v_p(k.e)+1$ (the $p$-adic valuation of $k.e$, plus one).

## D22. `New.Lift.KummerChart.IsUnramified`

A proposition about `k : KummerChart Γ`. It is the conjunction of:
- $k.E=k.z+p$ in the ring $S$;
- $k.e=1$;
- $k.\mathrm{differentBound}=0$.

## D23. `New.Lift.KummerChart.chart_isChartOf`

For $k$ a Kummer chart over $\Gamma$: the underlying chart is a chart of the structure homomorphism of $\Gamma$. That is, every $\sigma\in G_p$ fixing $\Lambda$ and $\theta(z)$ lies in the range of the structure map of $\Gamma$.

Proof. Given such $\sigma$, the field `isChartOf` gives $g\in$ `subgroup` with $j(g)=\sigma$. The element $g$ viewed in $\Gamma$ witnesses membership in the range.

## D24. `New.Lift.Chart.exists_smul_z_eq_of_transitive`

Stated in the namespace `New.Lift.Chart`. Hypotheses, in order:
- `c : Chart`;
- `Γ : Type` with a group structure and an `OverGp` structure $\mathcal J$;
- $\pi_0\in\overline{\mathbb Q}_p$ (implicit);
- `h_transitive`: for $x,y\in\overline{\mathbb Q}_p$ and $n>0$, if $x^n=\pi_0$ and $y^n=x^n$, then some $g$ in the range of $j$ has $g\cdot x=y$;
- `h_untilt`: the untilt of `c.varpiFlat`, viewed in $\mathbb C_p$, equals $\pi_0$;
- $l\in\mathbb N$.

Conclusion: there is $g\in\Gamma$ with $j(g)\cdot z=[\varepsilon]^l z$ in $A_{\inf}$.

Proof. Apply D18 with:
- $C=$ range of $j$, which is closed because it is open (by `isOpen_range`);
- $u=$ `c.varpiFlat`;
- $v=\varepsilon^l\cdot$ `c.varpiFlat`;
- $e=1$.

The hypothesis on $v$ holds because the untilt is multiplicative and the untilt of $\varepsilon$ is $1$. The hypothesis on $u$ comes from `h_untilt`. Then rewrite $z=[\texttt{varpiFlat}]$ (`z_eq_teichmuller`), use multiplicativity of the Teichmüller lift, and lift the resulting element of the range to $\Gamma$.

## D25. `New.Lift.associated_pow_neg_of_irreducible`

Hypotheses, in order:
- $V$ an open subgroup of $G_p$;
- $e\in\mathbb N$ (implicit);
- $L$: the instance that $V$ is a local Galois group over its fixed field $F=\mathrm{Fix}(V)$ for the valuation ring $\overline{\mathbb Z}_p$ of $\overline{\mathbb Q}_p$;
- `h_ord`: the normalised order map of $F$ equals $e$ times the normalised order map of $\mathbb Q_p$ (an equality of additive maps from the discrete units of $\Omega$ to $\mathbb Q$);
- $\pi$ (implicit) an element of the valuation ring $\mathcal O_F$ of $F$, with $\pi$ irreducible.

Conclusion: $\pi^e$ is associated to $-p$ in $\mathcal O_F$.

Proof.
1. $\mathcal O_F$ is a discrete valuation ring (from $L$), so the irreducible $\pi$ is a uniformiser (`isUniformiser_iff_irreducible`). By `IsUniformiser.ordRat_eq_one`, the normalised order of $\pi$ is $1$.
2. By `h_ord`, $e$ times the $\mathbb Q_p$-normalised order of $\pi$ equals $1$.
3. Apply `valuation_pow_eq_zpow_iff_mul_ordRat_eq` over $\mathbb Q_p$ with uniformiser $p$ (`isUniformiser_ell`) and `isLocalGalois_padic`. This gives that the valuation of $\pi^e$ equals that of $p$.
4. By `dvd_iff_valuationVia_le`, $\pi^e$ and $p$ divide each other, so they are associated. Finally $p$ and $-p$ are associated.

## D26. `New.Lift.KummerChart.IsChartFor` (structure)

A structure in `Prop`. Parameters: `Γ : Type` (explicit) with a group structure and an `OverGp` structure $\mathcal J$, and `k : KummerChart ⟨Γ⟩` (explicit). Fields, in order:
1. `fixes_thetaZ`: for every $g\in\Gamma$, `k.FixesThetaZ` holds at $j(g)$.
2. `e_mul_f_eq_index`: $k.e\cdot k.f=[G_p:\operatorname{range}j]$, with $k.f$ read as a natural number.
3. `isUnramified_of_inertia_le`: if the inertia group of $G_p$ (for $\overline{\mathbb Z}_p$) is contained in $\operatorname{range}j$, then `k.IsUnramified`.
4. `exists_isFrob`: there is $\varphi\in\operatorname{range}j$ that is a Frobenius element for $q=p^{k.f}$ (`IsFrob` for $\overline{\mathbb Z}_p$).

## D27. `New.Lift.exists_kummerChart`

For `Γ : Type` with a group structure and an `OverGp` structure $\mathcal J$: there is a Kummer chart $k$ over $\langle\Gamma\rangle$ with `KummerChart.IsChartFor Γ k`.

Write $F$ for `localFieldOf Γ`, the subfield of $\overline{\mathbb Q}_p$ fixed by $\operatorname{range}j$, and $V=\operatorname{range}j$.

1. **Local data.** Apply `IsLocalGalois.of_finite` to $\mathbb Q_p$, $\overline{\mathbb Z}_p$ and the open subgroup $V$ (open by `isOpen_range`). This gives $L$, the local Galois structure of $V$ over $F$, and numbers $e,f$ with:
   - $e f=[G_p:V]$;
   - residue cardinality of $F$ equals that of $\mathbb Q_p$ to the power $f$, i.e. $p^f$ (by `residueCard_padic`);
   - the order map of $F$ equals $e$ times that of $\mathbb Q_p$;
   - $e=1$ whenever inertia lies in $V$.
2. **$f\ne0$.** Otherwise the residue field would have one element, contradicting finiteness and `one_lt_card`. Lift $f$ to $\mathbb N^+$.
3. **Frobenius.** From `L.frobenius_spec` obtain $\varphi$ that is a Frobenius for $p^f$, together with density of $(n,s)\mapsto\varphi^n s$ for $n\in\mathbb N$ and $s$ in the inertia group of $V$.
4. **Uniformiser.** $\mathcal O_F$ is a DVR; pick an irreducible $\pi$. By D25, pick a unit $v$ with $\pi^e v=-p$.
5. **Normalising.** Arrange that $e=1\Rightarrow v=1$. If $e=1$, replace $\pi$ by $\pi v$ (irreducible) and $v$ by $1$.
6. **Fixing Λ.** Every $g\in V$ satisfies `FixesLambda f`.
   - By D17 it suffices to fix every $(p^f-1)$-th root of unity $\zeta$.
   - The set of $g$ with $g\zeta=\zeta$ is closed, so by density of the elements $\varphi^n s$ it suffices to treat those.
   - Such an element is a Frobenius for $(p^f)^n$ (by `IsFrob.pow` and `mul_iff`).
   - By `Selmer.apply_eq_pow_of_isFrob` and `not_dvd_pow_sub_one`, it sends $\zeta\mapsto\zeta^{(p^f)^n}$, which equals $\zeta$ since $(p^f)^n\equiv1\pmod{p^f-1}$.
7. **The map κ.** Let $\kappa:\mathcal O_F\to\mathcal O_C$ be the inclusion $F\subset\overline{\mathbb Q}_p\subset\mathbb C_p$ restricted to elements of norm $\le1$.
8. **A chart.** Apply `exists_chart_of_pow_mul_eq_neg` to $f$ and the unit $\kappa(v)$, with $x=\kappa(\pi)$; the hypothesis follows by applying $\kappa$ to $\pi^ev=-p$. This yields $\mathrm{ev}:\Lambda[[X]]\to\mathcal O_C$ with $\theta(\mathrm{ev}\,X)=\kappa\pi$, and a property `h_chart` producing charts from a unit series $A$ with $\theta(\mathrm{ev}\,A)=\kappa v$.
9. **Separatedness.** $\mathcal O_C$ is Hausdorff for $(\kappa\pi)$. By `eq_of_forall_pow_dvd_sub` it suffices to show $p^n\mid x-y$ for all $n$. This uses that $p$ is associated to $(\kappa\pi)^e$ and `smodEq_span_pow_iff_dvd`.
10. **The map τ.** Define a ring homomorphism $\tau:\Lambda_f\to\mathcal O_F$ as `wittToQpBar` with codomain restricted twice.
    - First restrict to $F$: image elements are fixed by $V$, by step 6 and D4.
    - Then restrict to $\mathcal O_F$: the image is $\theta$ of something, hence of norm $\le1$.
11. **Approximation.** For $x\in\mathcal O_F$ there are $n\in\Lambda[[X]]$ and $y\in\mathcal O_F$ with $\kappa x=\theta(\mathrm{ev}\,n)+\kappa\pi\cdot\kappa y$.
    - The residue of $x$ lies in a field with $p^f$ elements, so it is $0$ or a $(p^f-1)$-th root of unity.
    - By D16 for $s=\mathrm{residue}\circ\tau$, there is $a\in$ `flatFq f` with $\mathrm{residue}(\tau[a])=\mathrm{residue}(x)$.
    - So $x-\tau[a]$ lies in the maximal ideal $(\pi)$; write it as $\pi y$.
    - Take $n$ to be the constant series $[a]$, and use D2.
12. **Lifting.** `mem_range_of_approx`, applied to the additive map $\theta\circ\mathrm{ev}$ with $\pi:=X$ and $\pi':=\kappa\pi$, gives for each $x$ a $V(x)\in\Lambda[[X]]$ with $\theta(\mathrm{ev}\,V(x))=\kappa x$. Fix such a choice $V$.
13. **Unit series.** $V(v)-V(1)+1$ is a unit of $\Lambda[[X]]$.
    - Consider $1-(V(v)-V(1)+1)\,V(v^{-1})$. Under $\theta\circ\mathrm{ev}$ it maps to $1-\kappa v\,\kappa v^{-1}=0$, a nonunit; so it is a nonunit of the local ring.
    - By `isUnit_of_mem_nonunits_one_sub_self` the product $(V(v)-V(1)+1)\,V(v^{-1})$ is a unit, hence so is its first factor.
14. **The chart $c$.** Apply `h_chart` with this unit. It gives a chart $c$ with $c.f=f$, $c.\mathrm{seriesMap}=\mathrm{ev}$, untilt of $c.\mathrm{varpiFlat}$ equal to $\kappa\pi$, $c.e=e$ and $c.\mathrm{unitSeries}$ equal to the unit series.
15. **Fixing θ(z).** For all $g\in\Gamma$, `c.FixesThetaZ` holds at $j(g)$. Λ is fixed by step 6. $\theta(z)=\kappa\pi$ comes from $F$, hence is fixed (`mem_localFieldOf`).
16. **Seeing the range.** Any $\sigma\in G_p$ satisfying `c.FixesThetaZ` lies in $\operatorname{range}j$.
    - The range equals the fixing subgroup of its fixed field (`fixingSubgroup_fixedFieldOf`).
    - For $x\in F$, either $x$ or $x^{-1}$ lies in $\mathcal O_F$. For such an element, $V(x)$ gives an element of $S$ whose $\theta$ is $\kappa x$. Then `smul_theta_of_fixesThetaZ` shows $\sigma$ fixes $\kappa x$, hence $x$.
17. **Transitivity.** The hypothesis of D24 holds for $\pi_0=\pi$ viewed in $\overline{\mathbb Q}_p$. By `L.exists_inertia_smul_eq_of_pow_eq` with uniformiser $\pi$, there is an element of the inertia group of $V$ sending $x$ to $y$; it lies in $V$.
18. **Kummer condition.** By D24, for every $l$ there is $g\in\Gamma$ with $j(g)\cdot z=[\varepsilon]^lz$.
19. **The Kummer chart.** Define $k$ by:
    - `chart := c`;
    - `subgroup := ⊤`;
    - `index_coprime`: the index of $\top$ is $1$;
    - `fixes` from step 15;
    - `isChartOf` from step 16 (for $\top$ the range of the composite is $\operatorname{range}j$);
    - `nearOne_le`: the image of $\top$ is $\top$;
    - `exists_smul_z` from step 18.
20. **`IsChartFor`.**
    - `fixes_thetaZ` is step 15.
    - `e_mul_f_eq_index` is the relation $ef=[G_p:V]$ from step 1.
    - For `isUnramified_of_inertia_le`: if inertia lies in $V$, then $e=1$ and hence $v=1$. Unfolding $E$, the unit series equals $V(v)-V(1)+1=1$, so $E=z+p$. Also `differentBound` is $0$ since $e=1$.
    - `exists_isFrob` is witnessed by $\varphi$, which lies in $V$ and is a Frobenius for $p^f$ by step 3.
