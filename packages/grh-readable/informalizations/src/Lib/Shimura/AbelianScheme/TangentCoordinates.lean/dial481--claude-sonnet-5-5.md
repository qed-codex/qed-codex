---
module: "src/Lib/Shimura/AbelianScheme/TangentCoordinates.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "74d742c9c130fc6277d28f7504e59e67cd4de207be27dda9e89c92b49b31732d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 22, "verified": 1, "wrong": 10}
---

# Setting

The whole module is one `noncomputable section`. It has two parts.

**Part 1 (tangent coordinates).** This part lies in the namespace `New`. The namespaces `CategoryTheory`, `AlgebraicGeometry`, `TrivSqZeroExt`, `CommRingCat`, `Spec`, `Over`, `Matrix` and `IsLocalRing` are open. The declarations come in two stretches. The definitions D1–D9 come first, and the lemmas D10–D32 follow.

Ambient variables for the first stretch:
- schemes $S, X$;
- an object $A$ of `Over S` carrying a commutative group object structure (`AddObj A`);
- types $\iota, O, R, M$, all in `Type`;
- rings $B, C, C', D$ in `CommRingCat`. They are always rings in `Type` where they are used for points $\operatorname{Spec} C\to S$ or for `PointFn`;
- an open $V\subseteq A.\mathrm{left}$;
- a morphism $f:X\to S$;
- morphisms $t:\operatorname{Spec}C\to S$ and $s:\operatorname{Spec}B\to S$;
- a ring map $\psi:C\to C'$;
- a family $z:\iota\to\Gamma(A.\mathrm{left},V)$;
- a point $y:\mathrm{mk}\,t\to A$;
- commutative rings $O$ and $R$, with `ModuleObj O A`;
- `Fintype ι` and `DecidableEq ι`;
- an additive group $M$ with `Module R M`, `Module Rᵐᵒᵖ M` and `IsCentralScalar R M`.

A declaration uses only those variables that occur in it. For the lemmas D10 onwards, the same variables are re-declared as implicit, with `AddObj A`, `CommRing O` and `ModuleObj O A`. From D24 on, `Fintype ι` is also assumed.

Conventions used below:
- $\mathrm{mk}\,t$ is `Over.mk t`, that is, $\operatorname{Spec}C$ regarded as an $S$-scheme via $t$.
- For $y:\mathrm{mk}\,t\to A$, $y.\mathrm{left}:\operatorname{Spec}C\to A.\mathrm{left}$ is the underlying scheme morphism.
- The group $\mathrm{Hom}(\mathrm{mk}\,t,A)$ has the addition and zero coming from `AddObj A`, and the $O$-action coming from `ModuleObj O A`.
- For a section $s\in\Gamma(Y,U)$ and a ring-valued point $u:\operatorname{Spec}E\to Y$, write $\langle s\rangle_u\in E$ for `PointFn.ofSection s E u`. This is the pullback of $s$ along $u$ if $u$ lands in $U$, and $0$ otherwise.

**Part 2 (torsion).** This part has no namespace of its own, but D33 carries the full name `New.Variety.…`. The namespaces `CategoryTheory`, `AlgebraicGeometry`, `CartesianMonoidalCategory`, `IsLocalRing`, `Ideal`, `Ideal.Quotient`, `Spec` and `AddMonObj` are open. The ring $R$ and the ring $K$ in D33 lie in `Type`.

---

## D1. `New.exists_isAffineOpen_landsIn`

Let $X$ be a scheme and $B$ a local ring (`IsLocalRing B`), both implicit. Let $t:\operatorname{Spec}B\to X$ be explicit.

**Statement.** There is an open $V\subseteq X$ that is affine and such that $t$ lands in $V$ (`LandsIn t V`).

**Proof.** By `New.landsIn_iff_mem`, landing in $V$ is equivalent to $t(\text{closed point of }B)\in V$. Apply the Mathlib lemma `exists_isAffineOpen_mem_and_subset` to that point and the open $\top$.

---

## D2. `New.IsSqZeroExt`

A class (a `Prop`-valued structure) on a morphism $\psi:C\to C'$ in `CommRingCat`; $\psi$ is explicit. Fields, in order:
- `coe_surjective`: $\psi$ is surjective.
- `mul_eq_zero`: for all $a,b\in C$ (implicit binders), $\psi(a)=0$ and $\psi(b)=0$ imply $ab=0$.

So $\psi$ is a surjection whose kernel squares to zero.

---

## D3. `New.IsInfinitesimal`

A `Prop`-valued definition. Explicit arguments: $\psi:C\to C'$ and $y:\mathrm{mk}\,t\to A$. Implicit: $S,A,C,C',t$, with `AddObj A`.

**Definition.** Let $h:\mathrm{mk}(\operatorname{Spec}\psi\circ t)\to\mathrm{mk}\,t$ be the morphism over $S$ whose underlying morphism is $\operatorname{Spec}\psi:\operatorname{Spec}C'\to\operatorname{Spec}C$. Then `IsInfinitesimal ψ y` holds iff $h\gg y=0$ in $\mathrm{Hom}(\mathrm{mk}(\operatorname{Spec}\psi\circ t),A)$. Here $\operatorname{Spec}\psi\circ t$ means $t$ precomposed with $\operatorname{Spec}\psi$.

---

## D4. `New.tangentCoords`

A definition with values in $C$. Explicit arguments: $z:\iota\to\Gamma(A.\mathrm{left},V)$, $y:\mathrm{mk}\,t\to A$ and $i\in\iota$. Implicit: $S,A,\iota,V,C,t$, with `AddObj A`. No finiteness of $\iota$ is assumed.

**Definition.**
$$\mathrm{tangentCoords}\,z\,y\,i=\langle z_i\rangle_{y.\mathrm{left}}-\langle z_i\rangle_{0.\mathrm{left}},$$
where $0$ is the zero of $\mathrm{Hom}(\mathrm{mk}\,t,A)$. So $\mathrm{tangentCoords}\,z\,y$ is a vector in $C^\iota$.

---

## D5. `New.IsEtaleChart`

A `Prop`-valued definition. Implicit: $S,X,\iota$. Explicit: $f:X\to S$, an open $V\subseteq X$, and $z:\iota\to\Gamma(X,V)$.

**Definition.** The following holds for all rings $C,D$, all ring maps $\psi:C\to D$ with `IsSqZeroExt ψ`, and all $t:\operatorname{Spec}C\to S$ (all implicit). It holds for every $x:\operatorname{Spec}D\to X$ and every $l:\iota\to C$ satisfying three hypotheses:
- $x$ lands in $V$;
- $x\circ f=\operatorname{Spec}\psi\circ t$, meaning $x$ followed by $f$ equals $\operatorname{Spec}\psi$ followed by $t$;
- $\psi(l_i)=\langle z_i\rangle_x$ for every $i$.

Under these hypotheses there is exactly one morphism $y:\operatorname{Spec}C\to X$ over $S$ (a morphism $\mathrm{mk}\,t\to\mathrm{mk}\,f$) with two properties:
- $\operatorname{Spec}\psi$ followed by $y$ equals $x$;
- $\langle z_i\rangle_y=l_i$ for every $i$.

---

## D6. `New.Variety.sqZeroReduction`

An abbreviation, with $R,M\in$ `Type` explicit. The assumptions are `CommRing R`, `AddCommGroup M`, `Module R M`, `Module Rᵐᵒᵖ M` and `IsCentralScalar R M`.

**Definition.** It is the morphism $\operatorname{Spec}R\to\operatorname{Spec}(\mathrm{TrivSqZeroExt}\,R\,M)$ induced (via `specMap`) by the projection ring homomorphism $\mathrm{TrivSqZeroExt}\,R\,M\to R$ (`fstHom`).

---

## D7. `New.isSqZeroExt_fstHom`

An instance, with $R,M$ implicit and the assumptions of D6.

**Statement.** The projection $\mathrm{TrivSqZeroExt}\,R\,M\to R$, as a morphism of `CommRingCat`, satisfies `IsSqZeroExt`.

**Proof.** Surjectivity is `fst_surjective`. The product condition is closed by automation: two elements with zero first component multiply to zero.

---

## D8. `New.IsLieChart`

A `Prop`-valued definition. The object $A:\mathrm{Over}\,S$ is explicit. Assumptions: `AddObj A`, `CommRing O`, `ModuleObj O A`, `Fintype ι`. Further explicit arguments:
- $s:\operatorname{Spec}B\to S$;
- an open $V\subseteq A.\mathrm{left}$;
- $z:\iota\to\Gamma(A.\mathrm{left},V)$;
- $m:O\to\mathrm{Matrix}_{\iota\times\iota}(B)$.

**Definition.** `IsLieChart A s V z m` is the conjunction of two statements.

1. `IsEtaleChart A.hom V z`.
2. For every ring $C$, every $\varphi:B\to C$, and every $t:\operatorname{Spec}C\to S$ with $\operatorname{Spec}\varphi\circ s=t$ (that is, $\operatorname{Spec}\varphi$ followed by $s$ is $t$), both of the following hold.
   - (a) The zero point $0:\mathrm{mk}\,t\to A$ has $0.\mathrm{left}$ landing in $V$.
   - (b) For every ring $D$, every $\psi:C\to D$ with `IsSqZeroExt ψ`, and every $y:\mathrm{mk}\,t\to A$ with `IsInfinitesimal ψ y`:
     - (smul) for all $a\in O$, $\mathrm{tangentCoords}\,z\,(a\cdot y)=m(a)^\varphi\,\mathrm{tangentCoords}\,z\,y$. Here $m(a)^\varphi$ is $m(a)$ with $\varphi$ applied entrywise, acting as a matrix on a column vector;
     - (add) for every $x:\mathrm{mk}\,t\to A$ with `IsInfinitesimal ψ x`, $\mathrm{tangentCoords}\,z\,(y+x)=\mathrm{tangentCoords}\,z\,y+\mathrm{tangentCoords}\,z\,x$.

---

## D9. `New.HasSignature`

A `Prop`-valued definition. Implicit: $\iota,O,R\in$ `Type`, with `CommRing O`, `CommRing R`, `Fintype ι`, `DecidableEq ι`. Explicit: a ring homomorphism $\rho:O\to R$, elements $b,b'\in O$, and $m:O\to\mathrm{Matrix}_{\iota\times\iota}(R)$.

**Definition.** There exist vectors $X,\xi\in R^\iota$ and an index $k\in\iota$ such that:
- $X_k$ is a unit of $R$;
- for every $a\in O$, $m(a)X=\rho(a)X$;
- $m(b)-\rho(b')\,\mathbf 1=X\xi^{T}$, the rank-one matrix with entries $X_i\xi_j$.

---

## D10. `New.IsSqZeroExt.surjective_and_mul_eq_zero`

**Statement.** If `IsSqZeroExt ψ` for $\psi:C\to C'$, then $\psi$ is surjective, and for all $a,b\in C$ with $\psi a=0$ and $\psi b=0$ we have $ab=0$.

**Proof.** Pair the two fields of the class.

---

## D11. `New.IsSqZeroExt.isNilpotent_ker`

**Statement.** If `IsSqZeroExt ψ`, then the ideal $\ker\psi$ is nilpotent.

**Proof.** Take exponent $2$. The inclusion $\ker\cdot\ker\subseteq 0$ follows from D10 and `Ideal.mul_le`.

---

## D12. `New.IsSqZeroExt.surjective_specMap`

**Statement.** If `IsSqZeroExt ψ`, then $\operatorname{Spec}\psi$ is surjective.

**Proof.**
- Every element of $C'$ has a positive power (the first) in the range of $\psi$, by surjectivity.
- Every element of $\ker\psi$ is nilpotent, because its square is $0$ by D10.
- By `PrimeSpectrum.isHomeomorph_comap`, the map on prime spectra induced by $\psi$ is a homeomorphism, hence surjective.

---

## D13. `New.IsSqZeroExt.landsIn_of_comp`

**Statement.** Let `IsSqZeroExt ψ` with $\psi:C\to C'$, $y:\operatorname{Spec}C\to X$, and $V\subseteq X$ open. If $\operatorname{Spec}\psi$ followed by $y$ lands in $V$, then $y$ lands in $V$.

**Proof.** Landing means every point of the source is sent into $V$. Every point of $\operatorname{Spec}C$ is in the image of $\operatorname{Spec}\psi$ by D12, so the hypothesis gives the claim.

---

## D14. `New.exists_isEtaleChart`

**Statement.** Let $f:X\to S$ (implicit), $x\in X$, $d\in\mathbb N$ (implicit) and `SmoothOfRelativeDimension d f`. Then there exist an open $V\subseteq X$ and $z:\mathrm{Fin}\,d\to\Gamma(X,V)$ with $x\in V$ and `IsEtaleChart f V z`.

**Proof.**
1. Smoothness gives affine opens $U\subseteq S$ and $V\ni x$ with $V\subseteq f^{-1}U$ such that $\Gamma(S,U)\to\Gamma(X,V)$ is standard smooth of relative dimension $d$.
2. This yields an étale ring map $g:\Gamma(S,U)[T_1,\dots,T_d]\to\Gamma(X,V)$. Take $z_i=g(T_i)$.
3. Points of $V$ over points of $U$ correspond to ring maps. For $\rho:\Gamma(X,V)\to C$, $\sigma:\Gamma(S,U)\to C$ and $l\in C^d$, the induced point lies over the point induced by $\sigma$ and has coordinates $l$ iff $\rho\circ g=\mathrm{eval}_{\sigma,l}$.
4. Given the data $\psi,t,x,l$ of D5, write $t$ and $x$ through ring maps $\sigma$ and $\xi$. For $t$ use `landsIn_opensRange` and D13. For $x$ use `landsIn_opensRange` alone, since it already lands in $V$.
5. $g$ is formally smooth and $\ker\psi$ is nilpotent (D11). So `liftOfSurjective` gives an algebra lift $\rho:\Gamma(X,V)\to C$ of $\xi$, which provides the required $y$.
6. For uniqueness, any other candidate comes from a ring map $\rho'$ with the same reduction. Formal unramifiedness (`FormallyUnramified.ext'`) with nilpotent kernel gives $\rho'=\rho$.

---

## D15. `New.tangentCoords_zero`

A simp lemma.

**Statement.** $\mathrm{tangentCoords}\,z\,0=0$ for $0:\mathrm{mk}\,t\to A$.

**Proof.** Each coordinate is of the form $u-u$.

---

## D16. `New.HasSignature.of_points`

**Statement.** Assume `Fintype ι` and `DecidableEq ι`. Let:
- $\rho:O\to B$ be a ring homomorphism and $b,b'\in O$;
- $N$ be an index type (a `Sort`);
- $m:O\to\mathrm{Matrix}(B)$;
- $\sigma_n:B\to D$ (for $n\in N$) be ring maps;
- (`h_inj`) for every $r\in B$, if $\sigma_n(r)=0$ for all $n$, then $r=0$;
- (`h_points`) for every $n$, `HasSignature` holds for the homomorphism $\sigma_n\circ\rho$, the elements $b,b'$, and the matrix family $a\mapsto m(a)^{\sigma_n}$;
- $\varphi:B\to C$ with $C$ local;
- (`h_unit`) $\varphi(\rho b-\rho b')$ is a unit.

**Conclusion.** `HasSignature` holds for $\varphi\circ\rho$, $b,b'$, and $a\mapsto m(a)^\varphi$.

**Proof.**
1. For each $n$ choose the data $X^{(n)},\xi^{(n)},k_n$ of the signature at $\sigma_n$.
2. Choose $q\in\mathrm{Matrix}(B)$ with $q+\rho(b')\mathbf 1=m(b)$.
3. The rank-one condition gives $\sigma_n(q_{ij})=X^{(n)}_i\xi^{(n)}_j$.
4. The eigenvector condition for $b$ gives $\sum_j\sigma_n(q_{ij})X^{(n)}_j+\sigma_n(\rho b')X^{(n)}_i=\sigma_n(\rho b)X^{(n)}_i$.
5. *Trace identity:* $\rho b-\rho b'-\sum_iq_{ii}=0$. By `h_inj` it suffices to check this after each $\sigma_n$. After multiplying by the unit $X^{(n)}_{k_n}$, use step 4 and the identity $\sum_j\sigma_n(q_{k_nj})X^{(n)}_j=\sum_j\sigma_n(q_{jj})X^{(n)}_{k_n}$. The latter follows from step 3 and commutativity.
6. *Column identity:* $\sum_jm(a)_{ij}q_{jl}-\rho(a)q_{il}=0$, checked via `h_inj` from the eigenvector and rank equations.
7. *Minor identity:* $q_{ll}q_{ij}-q_{il}q_{lj}=0$, checked via `h_inj` from the rank equation.
8. By step 5, `h_unit` says $\sum_i\varphi(q_{ii})$ is a unit of the local ring $C$. By `exists_of_isUnit_sum`, some $\varphi(q_{ll})=c$ is a unit.
9. Put $X'_i=\varphi(q_{il})$, $\xi'_j=c^{-1}\varphi(q_{lj})$ and $k=l$.
   - $X'_l=c$ is a unit.
   - The eigenvector condition is step 6.
   - The rank-one condition follows from $c\,\varphi(q_{ij})=\varphi(q_{il})\varphi(q_{lj})$, which is step 7.

---

## D17. `New.IsInfinitesimal.smul`

**Statement.** If `IsInfinitesimal ψ y` and $c\in O$, then `IsInfinitesimal ψ (c • y)`.

**Proof.** Unfold the definition. Precomposition commutes with the $O$-action (`ModuleObj.comp_smul`), so $h\gg(c\cdot y)=c\cdot(h\gg y)=c\cdot 0=0$.

---

## D18. `New.IsInfinitesimal.map_comp_left`

**Statement.** If `IsInfinitesimal ψ y`, then $\operatorname{Spec}\psi$ followed by $y.\mathrm{left}$ equals $0.\mathrm{left}$, where $0$ is the zero of $\mathrm{Hom}(\mathrm{mk}(\operatorname{Spec}\psi\circ t),A)$.

**Proof.** Apply `.left` to the defining equation.

---

## D19. `New.IsInfinitesimal.precomp`

**Statement.** Let `IsInfinitesimal ψ y` with $\psi:C\to C'$. Let $\chi:C\to D$ and $t':\operatorname{Spec}D\to S$. Let $a:\mathrm{mk}\,t'\to\mathrm{mk}\,t$ with $a.\mathrm{left}=\operatorname{Spec}\chi$. Let $\varphi:D\to B$ and $\kappa:C'\to B$ satisfy $\chi\gg\varphi=\psi\gg\kappa$ in `CommRingCat` (diagrammatic order). Then `IsInfinitesimal φ (a ≫ y)`.

**Proof.**
1. Precompose D18 with $\operatorname{Spec}\kappa$. This gives $\operatorname{Spec}\kappa$ followed by $\operatorname{Spec}\psi$ followed by $y.\mathrm{left}$ equals $\operatorname{Spec}\kappa$ followed by $0.\mathrm{left}$.
2. The goal is an equation of morphisms over $S$, so it can be checked on `.left`. Using the hypothesis on $a$, the commuting square, the fact $a.\mathrm{left}\gg t=t'$ (`a.w`), and functoriality of $\operatorname{Spec}$, the goal becomes exactly the equation of step 1.

---

## D20. `New.IsEtaleChart.existsUnique_tangentCoords_eq`

**Statement.** Assume:
- `IsEtaleChart A.hom V z`;
- $0.\mathrm{left}$ lands in $V$ for the zero point of $\mathrm{Hom}(\mathrm{mk}\,t,A)$;
- `IsSqZeroExt ψ` with $\psi:C\to C'$;
- $l:\iota\to C$ with $\psi(l_k)=0$ for all $k$.

Then there is a unique $y:\mathrm{mk}\,t\to A$ with `IsInfinitesimal ψ y` and $\mathrm{tangentCoords}\,z\,y=l$.

**Proof.**
1. Apply the chart property with $x=\operatorname{Spec}\psi$ followed by $0.\mathrm{left}$, and the coordinate vector $l+(\langle z_k\rangle_{0.\mathrm{left}})_k$.
2. The hypotheses hold. Landing in $V$ follows from the zero-landing hypothesis. The compatibility with the structure morphisms is automatic. The coordinate compatibility follows from regularity of sections (`PointFn.isRegularOn_ofSection`), the landing hypothesis, and $\psi(l_k)=0$.
3. This yields a unique $y$ with $\operatorname{Spec}\psi\gg y.\mathrm{left}=\operatorname{Spec}\psi\gg 0.\mathrm{left}$ and $\langle z_k\rangle_{y.\mathrm{left}}=l_k+\langle z_k\rangle_{0.\mathrm{left}}$.
4. Rewrite the two conditions as `IsInfinitesimal ψ y` and $\mathrm{tangentCoords}\,z\,y=l$. The first uses extensionality of morphisms in `Over`. The second uses `sub_eq_iff_eq_add`.

---

## D21. `New.IsEtaleChart.tangentCoords_comp`

**Statement.** Assume:
- $0.\mathrm{left}$ lands in $V$;
- `IsInfinitesimal ψ y`;
- `IsSqZeroExt ψ`;
- $\chi:C\to D$ and $t':\operatorname{Spec}D\to S$;
- $a:\mathrm{mk}\,t'\to\mathrm{mk}\,t$ with $a.\mathrm{left}=\operatorname{Spec}\chi$.

Then $\mathrm{tangentCoords}\,z\,(a\gg y)=\chi\circ\mathrm{tangentCoords}\,z\,y$, coordinatewise. No chart hypothesis is used.

**Proof.**
1. $y.\mathrm{left}$ lands in $V$. Indeed $\operatorname{Spec}\psi\gg y.\mathrm{left}=0.\mathrm{left}$ by D18, which lands in $V$, and D13 applies.
2. Unfold `tangentCoords`. Use $a\gg 0=0$ (`comp_zero`), regularity of the value of sections under $\chi$ (`isRegularOn_ofSection`, at the two points $y.\mathrm{left}$ and $0.\mathrm{left}$, both landing in $V$), and the hypothesis on $a.\mathrm{left}$.

---

## D22. `New.IsEtaleChart.map_tangentCoords_eq_zero`

**Statement.** Assume a chart hypothesis (unused), zero-landing in $V$, `IsInfinitesimal ψ y`, and `IsSqZeroExt ψ`. Then $\psi(\mathrm{tangentCoords}\,z\,y\,k)=0$ for every $k\in\iota$.

**Proof.** Apply D21 with $\chi=\psi$ and $a=\operatorname{Spec}\psi$ regarded as a morphism over $S$. By the infinitesimality hypothesis $a\gg y=0$, so D21 and D15 give $0=\psi\circ\mathrm{tangentCoords}\,z\,y$.

---

## D23. `New.IsEtaleChart.eq_zero_of_tangentCoords_eq_zero`

**Statement.** Assume `IsEtaleChart A.hom V z`, zero-landing in $V$, `IsInfinitesimal ψ y`, `IsSqZeroExt ψ`, and $\mathrm{tangentCoords}\,z\,y=0$. Then $y=0$.

**Proof.** Apply the uniqueness in D20 with $l=0$. The vanishing of $\psi$ on $0$ is trivial. The point $y$ satisfies the condition by hypothesis. The point $0$ satisfies it because `IsInfinitesimal ψ 0` holds trivially and by D15.

---

## D24. `New.IsLieChart.isEtaleChart`

(With `Fintype ι` assumed.)

**Statement.** If `IsLieChart A s V z m`, then `IsEtaleChart A.hom V z`.

**Proof.** It is the first component.

---

## D25. `New.IsLieChart.zero_landsIn`

**Statement.** If `IsLieChart A s V z m`, $\varphi:B\to C$ and $\operatorname{Spec}\varphi\circ s=t$, then $0.\mathrm{left}$ lands in $V$ for $0:\mathrm{mk}\,t\to A$.

**Proof.** It is component 2(a) applied to the given equality.

---

## D26. `New.IsLieChart.tangentCoords_smul`

**Statement.** Let `IsLieChart A s V z m`, $\varphi:B\to C$ with $\operatorname{Spec}\varphi\circ s=t$, `IsSqZeroExt ψ` for $\psi:C\to C'$, `IsInfinitesimal ψ y` and $a\in O$. Then $\mathrm{tangentCoords}\,z\,(a\cdot y)=m(a)^\varphi\,\mathrm{tangentCoords}\,z\,y$.

**Proof.** It is the (smul) part of component 2(b).

---

## D27. `New.IsLieChart.tangentCoords_add`

**Statement.** With the setup of D26, let $y,x:\mathrm{mk}\,t\to A$ both be infinitesimal for $\psi$. Then $\mathrm{tangentCoords}\,z\,(y+x)=\mathrm{tangentCoords}\,z\,y+\mathrm{tangentCoords}\,z\,x$.

**Proof.** It is the (add) part of component 2(b).

---

## D28. `New.IsLieChart.of_isEtaleChart`

**Statement.** Let `IsEtaleChart A.hom V z`, $s:\operatorname{Spec}B\to S$ and $m:O\to\mathrm{Matrix}(B)$. Assume the following, each quantified over all $\varphi:B\to C$ and $t$ with $\operatorname{Spec}\varphi\circ s=t$:
- (`h_zero`) $0.\mathrm{left}$ lands in $V$;
- (`h_smul`) for every `IsSqZeroExt` map $\psi:C\to D$, every infinitesimal $y$, and every $a\in O$, the smul formula of D8 holds;
- (`h_add`) for every such $\psi$ and all infinitesimal $y,x$, the add formula of D8 holds.

Then `IsLieChart A s V z m`.

**Proof.** Assemble the tuple from the four hypotheses.

---

## D29. `New.exists_isLieChart`

**Statement.** Let $g\in\mathbb N$ (implicit) and `SmoothOfRelativeDimension g A.hom`. Let $B$ be a local ring and $s:\operatorname{Spec}B\to S$. Then there exist an open $V\subseteq A.\mathrm{left}$, a family $z:\mathrm{Fin}\,g\to\Gamma(A.\mathrm{left},V)$, and a family $m:O\to\mathrm{Matrix}_{g\times g}(B)$. These are such that, for every ring $C$, every $t:\operatorname{Spec}C\to S$ and every $\varphi:B\to C$ with $\operatorname{Spec}\varphi\circ s=t$, we have `IsLieChart A t V z` for the family $a\mapsto m(a)^\varphi$.

**Proof.**
1. Apply D14 at the point $0.\mathrm{left}(\text{closed point of }B)$ of $A.\mathrm{left}$, for $0:\mathrm{mk}\,s\to A$. This gives $V,z$ and a chart property. Then for every base change $\varphi$, the zero point lands in $V$ (`LandsIn.comp`).
2. *Universal points.* Let $E=\mathrm{TrivSqZeroExt}\,B\,(B^{g}\oplus B^{g}\to B)$ with the projection to $B$, which is `IsSqZeroExt` by D7. For each $c:\mathrm{Fin}\,g\to\mathrm{Fin}\,g\oplus\mathrm{Fin}\,g$, D20 gives a point $Y_c$ over $E$ that is infinitesimal and has $\mathrm{tangentCoords}\,z\,Y_c=\bigl(k\mapsto \mathrm{inr}(e_{c(k)})\bigr)$, with $e$ the standard basis vector.
3. For $a\in O$ put $b(a)=\mathrm{snd}\circ\mathrm{tangentCoords}\,z\,\bigl(a\cdot(Y_{\mathrm{inl}}+Y_{\mathrm{inr}})\bigr)$, a function $\mathrm{Fin}\,g\to(\mathrm{Fin}\,g\oplus\mathrm{Fin}\,g\to B)$. The point $a\cdot(Y_{\mathrm{inl}}+Y_{\mathrm{inr}})$ is infinitesimal by D17.
4. *Key formula.* Let $\varphi:B\to C$ and let $\psi:C\to C'$ be `IsSqZeroExt`. Let $y,y'$ over $\operatorname{Spec}\varphi\circ s$ be infinitesimal for $\psi$. Then the $k$-th coordinate of $\mathrm{tangentCoords}\,z\,(a\cdot(y+y'))$ is $\sum_{\nu}\varphi(b(a)_{k}(\nu))\,L_\nu$, where $L$ is the concatenation of $\mathrm{tangentCoords}\,z\,y$ and $\mathrm{tangentCoords}\,z\,y'$. The argument:
   - By D22 the entries of $L$ lie in $\ker\psi$. Hence products of any two $B$-linear combinations of the $L_\nu$ vanish, by the square-zero property.
   - This defines a ring map $E\to C$, $(r,v)\mapsto\varphi(r)+\sum_\nu v_\nu L_\nu$, and hence a morphism $q$ between the corresponding $S$-schemes.
   - By the uniqueness in D20, together with D19 and D21, one obtains $q\gg Y_{\mathrm{inl}}=y$ and $q\gg Y_{\mathrm{inr}}=y'$.
   - Apply D21 to $q$ and the infinitesimal point $a\cdot(Y_{\mathrm{inl}}+Y_{\mathrm{inr}})$. Since $q\gg a\cdot(\cdots)=a\cdot(y+y')$, this gives the formula. The first-component part is zero by D22 applied to the universal point.
5. Take $m(a)$ to be the matrix formed from the first $g$ columns of $b(a)$ (`toCols₁`).
6. Conclude by D28.
   - `h_zero` follows from step 1, after rewriting $\operatorname{Spec}(\varphi\circ\varphi_1)\circ s=t_1$.
   - `h_smul` follows from step 4 with $y'=0$ (using `comp_zero`).
   - `h_add` follows from step 4 with $a=1$, applied to the pairs $(y,x)$, $(y,0)$ and $(0,x)$. The dot-product decompositions agree.

---

## D30. `New.IsInfinitesimal.eq_zero_of_isUnit_and_nsmul_eq_zero_of_cast_eq_zero`

**Statement.** Let `IsInfinitesimal ψ y` with $\psi:C\to C'$, and `IsSqZeroExt ψ`. Let $g\in\mathbb N$ with `SmoothOfRelativeDimension g A.hom`. Let $B$ be local, $s:\operatorname{Spec}B\to S$, $t:\operatorname{Spec}C\to S$, $a:\mathrm{mk}\,t\to\mathrm{mk}\,s$, and $m\in\mathbb N$. Then both of the following hold:
- if $(m:C)$ is a unit and $m\cdot y=0$, then $y=0$;
- if $(m:C)=0$, then $m\cdot y=0$.

**Proof.**
1. Apply D29 with $O=\mathbb Z$, obtaining $V,z$ and a family of matrices. The morphism $a.\mathrm{left}$ is $\operatorname{Spec}\varphi$ for some $\varphi:B\to C$, and $\operatorname{Spec}\varphi\circ s=t$ by `a.w`. This gives a Lie chart at $t$.
2. Using $\varphi=\mathrm{id}$, D25 shows the zero section lands in $V$.
3. By D17 (for $\mathbb Z$ acting through $\mathbb N$), $k\cdot y$ is infinitesimal for every $k\in\mathbb N$.
4. By D27, $\mathrm{tangentCoords}\,z\,(k\cdot y+y)=\mathrm{tangentCoords}\,z\,(k\cdot y)+\mathrm{tangentCoords}\,z\,y$. By induction on $m$, $\mathrm{tangentCoords}\,z\,(m\cdot y)=(m:C)\cdot\mathrm{tangentCoords}\,z\,y$.
5. First claim. If $m\cdot y=0$, then $(m:C)\cdot\mathrm{tangentCoords}\,z\,y=0$ by D15. A unit scalar gives $\mathrm{tangentCoords}\,z\,y=0$, so $y=0$ by D23 (via D24).
6. Second claim. If $(m:C)=0$, then $\mathrm{tangentCoords}\,z\,(m\cdot y)=0$. The point $m\cdot y$ is infinitesimal, so D23 gives $m\cdot y=0$.

---

## D31. `New.IsInfinitesimal.eq_zero_of_nsmul_eq_zero`

**Statement.** Under the hypotheses of D30 (`IsInfinitesimal ψ y`, `IsSqZeroExt ψ`, smoothness of dimension $g$, $B$ local, $a:\mathrm{mk}\,t\to\mathrm{mk}\,s$), let $m\in\mathbb N$ with $(m:C)$ a unit and $m\cdot y=0$. Then $y=0$.

**Proof.** It is the first component of D30.

---

## D32. `New.IsInfinitesimal.nsmul_eq_zero`

**Statement.** Under the same hypotheses, let $m\in\mathbb N$ with $(m:C)=0$. Then $m\cdot y=0$.

**Proof.** It is the second component of D30.

---

## D33. `New.Variety.eq_zero_of_nsmul_eq_zero_of_comp_eq_zero`

**Statement.** Let $R,K\in$ `Type` and $g\in\mathbb N$. Let $R$ be a local commutative ring and $K$ a nontrivial commutative ring. Let $B:\mathrm{Over}(\operatorname{Spec}R)$ with `IsAbelianScheme B` and `SmoothOfRelativeDimension g B.hom`. Let $m\in\mathbb N$ with $(m:R)$ a unit. Let $x:\mathbb 1\to B$ be a section (the unit object of `Over (Spec R)` mapping to $B$) with $m\cdot x=0$. Let $s:\operatorname{Spec}K\to\operatorname{Spec}R$ with $\mathrm{toUnit}(\mathrm{mk}\,s)\gg x=0$. Then $x=0$.

**Proof.**
1. The zero section of $B$ is a closed immersion, since $B$ is separated. Apply `New.Variety.exists_ideal_le_ker_iff_factors` to it and to $x.\mathrm{left}$. This gives an ideal $I\subseteq R$ such that, for every ring map $\gamma:R\to B'$, $I\subseteq\ker\gamma$ iff $\operatorname{Spec}\gamma\gg x.\mathrm{left}$ factors through the zero section.
2. $I$ is finitely generated. This uses `New.Variety.locallyOfFinitePresentation_left` for the zero section, because the structure morphism of the unit object is the identity, which is locally of finite presentation.
3. The quotient map $R/I^2\to R/I$ is `IsSqZeroExt`. It is surjective, and a product of two elements of $I/I^2$ vanishes.
4. The pullback $\mathrm{toUnit}(\mathrm{specOver}\,R\,(R/I^2))\gg x$ is infinitesimal for this quotient map. By `New.Variety.eq_zero_iff_factors_zero_section` and step 1 applied to $\gamma=$ the quotient $R\to R/I$, its pullback to $\operatorname{Spec}(R/I)$ is zero.
5. Apply D30 (first component) with $a=\mathrm{toUnit}$ and this infinitesimal point. The element $m$ is a unit in $R/I^2$, being the image of a unit. Also $m\cdot(\text{pullback of }x)$ equals the pullback of $m\cdot x$, which is $0$. Hence the pullback of $x$ to $\operatorname{Spec}(R/I^2)$ is $0$.
6. By `eq_zero_iff_factors_zero_section` and step 1 with $\gamma=R\to R/I^2$, together with `mk_ker`, we get $I\subseteq I\cdot I$.
7. By the vanishing hypothesis and step 1, $I\subseteq\ker(R\to K)$, the ring map corresponding to $s$. This kernel is a proper ideal because $K$ is nontrivial. So it lies in the maximal ideal, hence in the Jacobson radical.
8. By Nakayama (`eq_bot_of_le_smul_of_le_jacobson_bot`, with $I$ finitely generated), $I=0$.
9. Step 1 with $\gamma=\mathrm{id}_R$ now says $x.\mathrm{left}$ factors through the zero section. By `eq_zero_iff_factors_zero_section`, $x=0$.
