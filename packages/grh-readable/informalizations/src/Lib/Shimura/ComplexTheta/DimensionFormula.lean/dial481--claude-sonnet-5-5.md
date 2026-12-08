---
module: "src/Lib/Shimura/ComplexTheta/DimensionFormula.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "588082af81890fb17f7e52ba201f081b3049758fe8106a3317eaf4512e1697a5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 24, "undecided": 17, "verified": 7, "wrong": 0}
---

# Account of the module

## Setting

The whole module sits inside a `noncomputable section`. Its main part is in `namespace New`, with these namespaces opened: `FourierTransform`, `Complex`, `Module`, `MeasureTheory`, `QuotientAddGroup`, `Fintype`, `Quotient`, `LinearMap.BilinForm`, `Submodule`, `Finset`, `ComplexConjugate`, `IsZLattice`. So `𝐞` is the Fourier character $t\mapsto e^{2\pi i t}$, `conj` is complex conjugation, and `I` is $i$.

**Ambient variables of the first part (D1–D16).**
- $V$ lies in `Type` (not a general universe) and carries `FinComplexSpace V`, a finite-dimensional complex normed space.
- $L$ is a $\mathbb Z$-submodule of $V$ with `IsFullRankLattice L`.
- $B$ is a `ThetaTori.LatticeForm L`, i.e. an `RealComplexForm V`, a continuous form $V\to_{\mathbb R}V\to_{\mathbb C}\mathbb C$, tagged with $L$.
- $\chi, f : V\to\mathbb C$.
- Instance hypotheses: `hB : IsAppellHumbert B χ` and `hp : IsPosRiemann B`.
- A hypothesis `hf : f ∈ B.thetaSpace χ`.

`hB` is included in every lemma of this part. The variable `hf` is omitted everywhere, and D14 takes its own explicit `hf`. The variable `hp` is omitted for D1, D2 and D3 (D3 also omits `IsFullRankLattice L`). From D4 on, `hp` is included in every lemma, including D5–D16.

**Standing notation.**
- $E=$ `riemannForm B`, the Riemann form $E(u,v)=\operatorname{Im}(B(u,v)-B(v,u))/2\pi$.
- `riemannPhase B u v` $=e^{2\pi i E(u,v)}$.
- `thetaShift B a` is the twisted translation $f\mapsto \big(z\mapsto e^{-(B(a,z)+B(a,a)/2)}f(z+a)\big)$.
- `thetaShiftEnd a` is its restriction to the theta space, for $a$ in the dual lattice.
- $Q:=B.\mathrm{dualLattice}\,/\,(L.\mathrm{submoduleOf}\ B.\mathrm{dualLattice})$ is the quotient of the dual lattice by $L$, which sits inside the dual lattice by `IsAppellHumbert.le_dualLattice`.

Several private helper definitions and lemmas occur inside the proofs. They are described where used.

**Second part (D17, D18)** is a separate section with the same kind of variables: $V:$ `Type`, $L$ full rank, $B$ a `LatticeForm L`, $\chi$. It opens `New`, `ThetaTori`, `thetaSpace`, `Complex`.

**Third part (D19–D24)** is in `namespace New`. It has variables $V,V',\iota :$ `Type`, with `FinComplexSpace V` and `FinComplexSpace V'`. It also has an explicit `B : RealComplexForm V`, an explicit `b : V →L[ℂ] V`, and an implicit $L$. From D22 on, $B$ is re-declared as a `LatticeForm L` and $b$, $x$, $y$, $f$ are implicit ($x,y:V$, $f:V\to\mathbb C$).

---

## D1. `New.IsAppellHumbert.summable_and_analyticAt_tsum`

**Statement.** Let $P$ be a complex finite-dimensional normed space (`FinComplexSpace P`, any universe) and $b\in P$. Let $T:P\to (V\to_{\mathbb R}V)$. Assume:
- (hT) for $c$ in a neighbourhood of $b$ in $P$, and every $x\in V$, the map $c'\mapsto T(c')x$ is complex-analytic at $c$;
- (hpos) for every $x\ne0$, $0<\operatorname{Re}B(x,T(b)x)$.

Let $p=(\xi_0,u_0,z_0)\in \mathrm{StrongDual}_{\mathbb C}V\times V\times V$ be explicit. Define, for $(c,\xi,u,z)$ and $l\in V$,
$$\mathrm{exponent}(c,\xi,u,z)(l)=\xi(u+T(c)l)-B(l,z)-B(l,T(c)l)/2,$$
and for $l\in L$
$$\mathrm{term}(q)(l)=\exp(\mathrm{exponent}(q)(l))/\chi(l).$$
The conclusion is that $\mathrm{term}(b,p)$ is summable over $L$, and that $q\mapsto\sum'_{l\in L}\mathrm{term}(q)(l)$ is complex-analytic at $(b,p)$ as a function on $P\times \mathrm{StrongDual}_{\mathbb C}V\times V\times V$.

**Proof.**
1. $T$ is continuous at $b$.
2. By compactness of the unit sphere in $\mathbb R\times V$, show: for $(r,c,\xi,u,z)$ near $(0,b,p)$ and all $(s,x)$ on the sphere,
 $$\operatorname{Re}\,\mathrm{exponent}(c,(sr)\cdot(\xi,u,z))(x)+sr\|x\|<s^2.$$
 At the centre this reduces to $-\operatorname{Re}B(x,T(b)x)/2<s^2$. If $x\neq0$ this follows from hpos. If $x=0$, then $s\ne0$ on the sphere.
3. Fixing the first variable by `curry_nhds` gives a `scale>0` with this property near $(b,p)$.
4. Take $y=\mathrm{normalize}(\text{scale}^{-1},l)$. This yields $\operatorname{Re}\,\mathrm{exponent}(q)(l)+\|l\|\le \text{scale}^{-2}$ near $(b,p)$.
5. Since $|\chi(l)|=1$ on $L$, $\|\mathrm{term}(q)(l)\|=e^{\operatorname{Re}\mathrm{exponent}}\le g(l):=e^{\text{scale}^{-2}}e^{-\|l\|}$.
6. $g$ is summable. The norm tends to infinity along the cofinite filter on the discrete $L$, so $e^{-\|l\|}=O(\|l\|^{-\mathrm{rank}-1})$, and `ZLattice.summable_norm_rpow` applies. This gives summability of $\mathrm{term}(b,p)$.
7. For analyticity, regard the sum as an integral against counting measure. By `eventually_differentiableAt_integral`, with domination by $g$ and differentiability of each term, the sum is eventually differentiable near $(b,p)$. The differentiability of each term uses the analyticity hypothesis hT. Then `analyticAt_of_eventually_differentiableAt` gives analyticity, and `integral_count_eq_tsum` converts back.

---

## D2. `New.IsAppellHumbert.poincareSeries_mem_thetaSpace_and_quotMean`

**Statement.** Assume `h_pos`: for all $x\ne0$, $0<\operatorname{Re}B(x,x)$. Then all of the following hold:
1. for all $x,y$, `hB.poincareTerm x y` is summable over $L$;
2. $(x,y)\mapsto$ `hB.poincareSeries x y` is continuous on $V\times V$;
3. for every $x$, $y\mapsto$ `poincareSeries x y` lies in `B.thetaSpace χ`;
4. `quotMean L (x ↦ poincareSeries x x)` $=\chi(0)^{-1}$;
5. there exists $w$ with `poincareSeries w w` $\ne 0$.

**Proof.**
1. Define $t(\xi,u,z)(l)=\exp(\xi(u+l)-B(l,z)-B(l,l)/2)/\chi(l)$.
2. Apply D1 with $P=\mathbb C$, $b=i$, $T$ the constant identity map. This gives, for each $p$, summability of $t(p)$ and analyticity of $q\mapsto\sum' t(q)$ at $p$, by composing with $q\mapsto(i,q)$.
3. Since $\mathrm{poincareTerm}(x,y)=t(B x,\,y-x,\,y)$, summability (1) follows.
4. Continuity (2) follows by composing the analytic map with the continuous map $(x,y)\mapsto(Bx,y-x,y)$.
5. Differentiability in $y$ for (3) is a composition in the same way.
6. For quasi-periodicity, for $m\in L$ one verifies termwise
 $$\mathrm{poincareTerm}(x,z+m)(l)=\chi(m)e^{B(m,z)+B(m,m)/2}\,\mathrm{poincareTerm}(x,z)(l+m),$$
 using the semicharacter law and `sub_eq_riemannForm`. Then `tsum_mul_left` and reindexing by the translation $l\mapsto m+l$ (`Equiv.tsum_eq`) finish.
7. For the mean (4): $\mathrm{poincareTerm}(x,x)(l)=\mathbf e(E(x,l))\,t(0)(l)$. Apply `IsDualFamily.tsum_coeff_eq_quotMean` to the dual family of `IsPosRiemann.isDualFamily` (obtained from `isPosRiemann_of_re_pos h_pos`), with index map $l\mapsto l\in$ dual lattice and $S=\{0\}$. The sum over $\{0\}$ is $t(0)(0)=\chi(0)^{-1}$.
8. For (5): if every `poincareSeries w w` vanished, the mean would be $0$, contradicting $(\chi 0)^{-1}\ne0$ (`IsAppellHumbert.ne_zero`).

---

## D3. `New.IsAppellHumbert.linearPart_symm`

**Statement.** (Here `IsFullRankLattice L` is not assumed.) For all $u,v\in V$:
$$B(Iu,v)+I\,B(u,v)=B(Iv,u)+I\,B(v,u).$$

**Proof.** Take the symmetry of $\operatorname{Re}B$ (`hB.re_symm`) at the pair $(Iu,Iv)$. Split the claimed identity into real and imaginary parts, using complex-linearity in the second argument. The statement then follows from the same symmetry.

---

## D4. `New.IsAppellHumbert.exists_mem_thetaSpace_ne_zero`

**Statement.** There exists $f\in$ `B.thetaSpace χ` with $f\neq 0$.

**Proof.**
1. Let $T=\frac I2\cdot(B\circ(\text{multiplication by }I\text{ in the first argument})+I\cdot B)$. This is symmetric by D3.
2. Hence $(B+T)$ has the same Riemann form as $B$, and $(B+T,\chi)$ is again Appell–Humbert data: $\operatorname{Re}$ is symmetric, and $\chi$ is unchanged on $L$.
3. One computes $\operatorname{Re}(B+T)(x,x)=\pi E(x,Ix)$, which is positive for $x\neq 0$ by `hp`.
4. Apply D2 to $(B+T,\chi)$: obtain $w$ with $K(w,w)\ne0$ and $K(w,\cdot)\in$ `thetaSpace χ (B+T)`.
5. By `exp_mul_mem_thetaSpace` (with equal Riemann forms and $\chi=\chi$), the function $z\mapsto e^{(B(z,z)-(B+T)(z,z))/2}K(w,z)$ lies in `B.thetaSpace χ`.
6. It is nonzero at $z=w$.

---

## D5. `New.IsAppellHumbert.finite_dualLattice_quotient`

**Statement.** $Q$ is finite.

**Proof.** Use the criterion `finiteQuotient_iff`. It reduces to equality of the $\mathbb Z$-ranks of the dual lattice and of $L$ viewed inside it. The dual lattice is full rank by `isFullRankLattice_dualLattice`, so its rank is `ZLattice.rank ℝ`. The rank of $L$ inside it is the same, by `submoduleOfEquivOfLe`.

---

## D6. `New.IsAppellHumbert.exists_injective_to_dual_quotient`

**Statement.** For $n\in\mathbb N$ and $s:\mathrm{Fin}\,n\to$ `B.thetaSpace χ` linearly independent over $\mathbb C$, there is a $\mathbb C$-linear map $\psi:(\mathrm{Fin}\,n\to\text{thetaSpace})\to(Q\to\mathbb C)$ which is injective.

**Proof.** The proof uses private helpers.
- `linearPartForm C` is $\frac I2(C\circ(I\cdot)+I\cdot C)$.
- `pairingIntegrand s t b x` $=\exp(\mathrm{linearPartForm}\,B(b,b)/2)\cdot\sum_i\overline{\mathrm{thetaShift}\,B\,x\,(s_i)(0)}\cdot\mathrm{thetaShift}\,B\,x\,(t_i)(b)$.
- `pairingMean s t b` is the `quotMean` over $V/L$ of $x\mapsto$ `pairingIntegrand s t b x`.

Properties of these helpers:
- The integrand is continuous and $L$-periodic in $x$. Indeed `thetaShift (l+x) g = c • thetaShift x g` with $|c|=1$, so the conjugate cancels.
- `pairingMean s t` is entire in $b$, by `isAnalyticFamily_of_differentiable` and `analyticAt_integral`.
- `pairingMean t s (-b)` $=\overline{\text{pairingMean } s\ t\ b}$.
- If `pairingMean s t 0 = 0` then `pairingMean t s b = 0` for all $b$. Indeed $b\mapsto\exp(-\text{pm}(s,t)(-b)\cdot\text{pm}(t,s)(b))$ is entire and bounded by $1$. By Liouville it is constant, equal to its value at $0$, which is $1$. Taking norms gives $\exp(-|m|^2)=1$, so $m=0$.

The map is $\psi(t)(q)=$ `pairingMean (thetaShiftEnd q.out ∘ s) t 0`, linear in $t$.

For injectivity, suppose $\psi(t)=0$.
1. For each $a$ in the dual lattice and each $b$, show $\text{quotMean}(x\mapsto\mathbf e(E(x,a))\cdot\text{pairingIntegrand}\,t\,s\,b\,x)=0$. Write $a=q.\mathrm{out}+l$ with $l\in L$, and use $\psi(t)(q)=0$.
2. The shift identities (`thetaShift_add_eq_smul_of_mem`, `thetaShift_comm`) relate the integrand for the shifted family at $b-a$ to a nonzero constant times $\mathbf e(E(x,a))\cdot$ the original integrand. The nonzero constant comes from `ne_zero`.
3. Apply `IsDualFamily.eq_zero_of_quotMean_mul_eq_zero` to the periodic integrand at $x-y$. This gives $\sum_i\overline{t_i(y)}\,s_i=0$ as a function.
4. By linear independence of $s$, all $t_i(y)=0$, so $t=0$.

---

## D7. `New.IsAppellHumbert.finite_thetaSpace`

**Statement.** `Module.Finite ℂ (B.thetaSpace χ)`.

**Proof.** Take a nonzero $f$ (D4), so the one-element family $\langle f\rangle$ is linearly independent. By D5, $Q$ is finite. By D6 with $n=1$, `Fin 1 → thetaSpace` injects linearly into $Q\to\mathbb C$, which is finite-dimensional. So `Fin 1 → thetaSpace` is finite, hence so is `thetaSpace`.

---

## D8. `New.IsAppellHumbert.finrank_thetaSpace_pos`

**Statement.** $0<\operatorname{finrank}_{\mathbb C}(B.\mathrm{thetaSpace}\,\chi)$.

**Proof.** D4 gives a nonzero element and D7 gives finiteness. Then `finrank_pos_iff_exists_ne_zero` applies.

---

## D9. `New.IsAppellHumbert.linearIndependent_thetaShiftEnd_out`

**Statement.** The family $q\mapsto$ `thetaShiftEnd q.out`, indexed by $q\in Q$ with values in $\mathrm{End}_{\mathbb C}(B.\mathrm{thetaSpace}\,\chi)$, is $\mathbb C$-linearly independent.

**Proof.**
1. Put $e(q,y)=$ `riemannPhase B q.out y`, for $y$ in the dual lattice. The map $q\mapsto e(q,\cdot)$ is injective. If $e(q,\cdot)=e(q',\cdot)$, then all characters $\mathbf e(E(-q+q',y))$ equal $1$, so by `IsDualFamily.mem_of_forall_eq_one` the difference lies in $L$, i.e. $q=q'$.
2. For $y$ in the dual lattice let $\mathrm{conj}_y$ be the operator $Y\mapsto S_{-y}\,Y\,S_y$ on $\mathrm{End}$, where $S_a=$ `thetaShiftEnd a`.
3. By `thetaShift_comm` and `thetaShift_thetaShift` (so $S_{-y}S_y=\mathrm{id}$), $S_{q.\mathrm{out}}$ lies in the joint eigenspace $\bigcap_y\mathrm{eigenspace}(\mathrm{conj}_y,e(q,y))$.
4. Each $S_{q.\mathrm{out}}$ is nonzero. Pick nonzero $f$ with $f(w)\ne0$ and evaluate at $w-q.\mathrm{out}$.
5. The joint eigenspaces for distinct eigencharacters are independent (`iSupIndep.iInf` of the eigenspace independence). Pulling back along the injective $e$, nonzero vectors in them are linearly independent.

---

## D10. `New.IsAppellHumbert.relIndex_dualLattice_eq_finrank_end`

**Statement.** The relative index of $L$ in the dual lattice (as additive subgroups) equals $\operatorname{finrank}_{\mathbb C}\mathrm{End}_{\mathbb C}(B.\mathrm{thetaSpace}\,\chi)$.

**Proof.**
1. The index is the cardinality of $Q$, which is finite by D5.
2. D9 gives $|Q|\le\operatorname{finrank}\mathrm{End}$.
3. Let $d=\operatorname{finrank}\Theta$ (finite by D7). Apply D6 to a $\mathbb C$-basis of $\Theta$, a family of $d$ elements. This gives $\operatorname{finrank}(\mathrm{Fin}\,d\to\Theta)\le\operatorname{finrank}(Q\to\mathbb C)$, i.e. $d^2\le|Q|$. Since $\operatorname{finrank}\mathrm{End}=d^2$, this gives $\operatorname{finrank}\mathrm{End}\le|Q|$.
4. The two inequalities give equality.

---

## D11. `New.IsAppellHumbert.span_range_thetaShiftEnd_eq_top`

**Statement.** The $\mathbb C$-span of the range of `thetaShiftEnd` (all $a$ in the dual lattice) is all of $\mathrm{End}_{\mathbb C}(B.\mathrm{thetaSpace}\,\chi)$.

**Proof.**
1. By D10, $|Q|=\operatorname{finrank}\mathrm{End}$.
2. D9's independent family of $|Q|$ vectors then spans $\mathrm{End}$ (`span_eq_top_of_card_eq_finrank`).
3. That family has range inside the range of `thetaShiftEnd`, so the larger span is also $\top$.

---

## D12. `New.IsAppellHumbert.finrank_thetaSpace_sq`

**Statement.** $(\operatorname{finrank}_{\mathbb C}\Theta)^2=$ the relative index of $L$ in the dual lattice.

**Proof.** D7 gives finiteness. Then D10 and $\operatorname{finrank}\mathrm{End}=d\cdot d$ (`finrank_linearMap`).

---

## D13. `New.IsAppellHumbert.finrank_sq_eq_relIndex`

**Statement.** The conjunction of D11, D12 and D8, in that order:
- $\operatorname{span}_{\mathbb C}(\mathrm{range}\ \text{thetaShiftEnd})=\top$;
- $(\operatorname{finrank}\Theta)^2=\text{relIndex}$;
- $0<\operatorname{finrank}\Theta$.

**Proof.** The triple of the three lemmas.

---

## D14. `New.IsAppellHumbert.thetaSpace_le_of_thetaShift_mem`

**Statement.** Let $f\in B.\mathrm{thetaSpace}\,\chi$ (explicit hypothesis `hf`) with $f\ne0$. Let $S$ be a $\mathbb C$-submodule of $V\to\mathbb C$ such that `thetaShift B a f ∈ S` for every $a$ in the dual lattice. Then $B.\mathrm{thetaSpace}\,\chi\le S$.

**Proof.**
1. Fix $g$ in the theta space. Choose a linear functional $\ell$ on $V\to\mathbb C$ with $\ell(f)=1$.
2. Let $A\in\mathrm{End}(\Theta)$ be the rank-one map $h\mapsto\ell(h)\,g$. Then $A f=g$.
3. Let $W\subseteq\mathrm{End}(\Theta)$ be the submodule of those $X$ with $Xf\in S$.
4. Each `thetaShiftEnd a` lies in $W$ by hypothesis.
5. By D11, $A$ lies in the span of these, hence in $W$. So $g=Af\in S$.

---

## D15. `New.IsAppellHumbert.schur_lemma`

**Statement.** Let $Q\in\mathrm{End}_{\mathbb C}(B.\mathrm{thetaSpace}\,\chi)$ commute with `thetaShiftEnd a` for every $a$ in the dual lattice. Then there is $c\in\mathbb C$ with $Q=c\cdot 1$.

**Proof.**
1. $Q$ commutes with everything in the span of the operators `thetaShiftEnd a`, which is all of $\mathrm{End}$ by D11.
2. So $Q$ is in the centre of $\mathrm{End}$, which consists of scalars.

---

## D16. `New.IsAppellHumbert.exists_nsmul_mem_of_mem_dualLattice`

**Statement.** There is $N\in\mathbb N$, $N\neq0$, such that $N\cdot a\in L$ for every $a$ in the dual lattice.

**Proof.** Take $N=$ the relative index of $L$ in the dual lattice. The membership is `nsmul_relIndex_mem`. Nonvanishing follows from D12 and D8, since the index is $(\operatorname{finrank}\Theta)^2>0$.

---

## D17. `New.ThetaTori.eq_zero_of_differentiable_of_mul_eq_zero`

**Statement.** For $f,g:V\to\mathbb C$ both complex-differentiable, with $f\cdot g=0$ (pointwise product) and $f\ne0$, we have $g=0$.

**Proof.**
1. Pick $z$ with $f(z)\neq0$.
2. By continuity $f\ne0$ near $z$, so $g=0$ near $z$.
3. $g$ is analytic everywhere (`analyticAt_of_eventually_differentiableAt`, as $V$ is finite-dimensional).
4. By the identity theorem (`AnalyticOnNhd.eq_of_eventuallyEq`) with the constant $0$, $g=0$ globally.

---

## D18. `New.IsAppellHumbert.exists_mem_thetaSpace_nsmul_apply_ne_zero`

**Statement.** Given Appell–Humbert data `hB : IsAppellHumbert B χ` (explicit), an instance `IsPosRiemann B`, a point $z\in V$ and $n\in\mathbb N$ with $n>1$: there exists $f\in(n\cdot B).\mathrm{thetaSpace}\,(\chi^n)$ with $f(z)\neq0$.

**Proof.**
1. Write $n=m+1$ with $m\neq0$.
2. Take a nonzero $f\in B.\mathrm{thetaSpace}\,\chi$ (D4), which is differentiable.
3. Suppose, for contradiction, that every element of $(m+1)\cdot B$'s theta space (with character $\chi^{m+1}$) vanishes at $z$.
4. For each $a\in V$, the function
 $$\mathrm{thetaShift}(m\cdot B)\,a\,(f^m)\cdot\mathrm{thetaShift}\,B\,(-m\cdot a)\,f$$
 lies in that space. The factors are in `thetaSpace (χ^m) (m•B)` (by `thetaSpace.pow`) and in `thetaSpace χ B`. They are twisted by `thetaShift_mem` into spaces with characters multiplied by riemannPhase factors. `thetaSpace.mul` multiplies them. The product of characters is $\chi^{m+1}$ by an explicit identity, using $\mathrm{riemannPhase}\,l\,(-ma)=\mathrm{riemannPhase}\,l\,a^{-m}$.
5. Evaluating at $z$ and unfolding, $(a\mapsto f(z+a))\cdot(a\mapsto f(z-ma))=0$ as functions of $a$.
6. The first factor is nonzero, being a translate of $f\ne0$. By D17 the second factor is zero.
7. But $a\mapsto z-ma$ is surjective ($m\ne0$), so $f=0$, a contradiction.

---

## D19. `New.ThetaTori.canonicalMultiplier`

**Definition.** For $B:\mathrm{RealComplexForm}\,V$ (explicit), $b:V\to_{\mathbb C}V$ (explicit) and $x\in V$ (explicit), with $V:$ `Type`:
$$\mathrm{canonicalMultiplier}\,B\,b\,x=\exp\big(\pi\, i\, E_B(b\,x,\,x)\big)\in\mathbb C,$$
where $E_B$ is `riemannForm B`. It is a def in a noncomputable section.

---

## D20. `New.ThetaTori.normalizedShift`

**Definition.** For $B$, $b$ as above and $x\in V$ (explicit), this is the $\mathbb C$-linear map $(V\to\mathbb C)\to(V\to\mathbb C)$ defined as
$$(\mathrm{canonicalMultiplier}\,B\,b\,x)^{-1}\cdot\mathrm{thetaShift}\,B\,x,$$
i.e. the twisted translation scaled by the inverse of the canonical multiplier.

---

## D21. `New.thetaShift_prod`

**Statement.** Let $\iota:$ `Type` be a `Fintype`. Let $B:\iota\to\mathrm{RealComplexForm}\,V$, $A:\iota\to(V'\to_{\mathbb C}V)$, $f:\iota\to(V\to\mathbb C)$ and $u\in V'$. Then
$$\mathrm{thetaShift}\Big(\sum_i\mathrm{pullForm}(A_i)(B_i)\Big)\,u\,\Big(\prod_i f_i\circ A_i\Big)=\prod_i\big(\mathrm{thetaShift}\,(B_i)\,(A_i u)\,(f_i)\big)\circ A_i.$$
The left side is a form on $V'$ and the products are pointwise products of functions on $V'$.

**Proof.** Extensionality in the point. Unfold `thetaShift_apply`, use `pullForm_apply_apply`, and apply the identities for $\exp$ of a sum, of a negative and of a finite sum (`exp_add`, `exp_neg`, `exp_sum`), together with `sum_div` and `prod_mul_distrib`.

---

## D22. `New.ThetaTori.mem_thetaSpace_iff_normalizedShift`

**Statement.** With $B:\mathrm{LatticeForm}\,L$ and $b$ implicit:
$$f\in B.\mathrm{thetaSpace}\,(\mathrm{canonicalMultiplier}\,B\,b)\iff \mathrm{Differentiable}_{\mathbb C}f\ \wedge\ \forall l\in L,\ \mathrm{normalizedShift}\,B\,b\,l\,f=f.$$

**Proof.** The differentiability halves coincide. For the remaining half, unfold both sides pointwise. The relation $f(z+l)=\chi(l)e^{B(l,z)+B(l,l)/2}f(z)$ is rearranged, by multiplying by the inverses of the multiplier and of the exponential. This is done with `exp_add`, `exp_neg`, `thetaShift_apply` and `funext_iff`.

---

## D23. `New.ThetaTori.isAppellHumbert_canonicalMultiplier`

**Statement.** With $B:\mathrm{LatticeForm}\,L$ and $b:V\to_{\mathbb C}V$, assume:
- (adj) $E(bu,w)=E(u,w)-E(u,bw)$ for all $u,w$;
- (re_symm) $\operatorname{Re}B(u,w)=\operatorname{Re}B(w,u)$ for all $u,w$;
- (h_int) for all $l,m\in L$, $E(bl,m)$ is an integer.

Then `IsAppellHumbert B (canonicalMultiplier B b)`.

**Proof.** The three fields of the structure:
1. Symmetry of $\operatorname{Re}B$ is `re_symm`.
2. $|\chi(l)|=1$: the multiplier is the exponential of a purely imaginary number ($\pi i$ times a real), so use `norm_exp`.
3. Semicharacter law: for $l,m\in L$, obtain an integer $n$ with $E(bl,m)=n$.
 - By bilinearity, adj at $(m,l)$, `riemannForm_swap` and $E(bl,m)=n$, show
 $$E(b(l+m),l+m)=E(bl,l)+E(bm,m)+E(m,l)+2n.$$
 - Hence $\chi(l+m)=\exp(\pi i\,(\ldots))$ and $\chi(l)\chi(m)e^{\pi iE(m,l)}$ are exponentials of numbers differing by $2\pi i n$.
 - They are equal by `exp_eq_exp_iff_exists_int`.

---

## D24. `New.IsAppellHumbert.normalizedShift_normalizedShift`

**Statement.** Let $B:\mathrm{LatticeForm}\,L$, $b:V\to_{\mathbb C}V$ with adj as in D23: $E(bu,w)=E(u,w)-E(u,bw)$. Let $h:$ `IsAppellHumbert B χ` be an explicit hypothesis. Then for $x,y\in V$ and $f:V\to\mathbb C$:
$$\mathrm{normalizedShift}\,B\,b\,x\,(\mathrm{normalizedShift}\,B\,b\,y\,f)=\mathrm{riemannPhase}\,B\,(b\,x)\,y\ \cdot\ \mathrm{normalizedShift}\,B\,b\,(x+y)\,f.$$

**Proof.**
1. From adj at $(y,x)$ and `riemannForm_swap`, $E(by,x)=E(bx,y)-E(x,y)$.
2. Use this to prove the scalar identity
 $$\mathrm{cm}(y)^{-1}\big(\mathrm{cm}(x)^{-1}e^{\pi iE(x,y)}\big)=\mathrm{riemannPhase}(bx,y)\cdot\mathrm{cm}(x+y)^{-1},$$
 where cm is `canonicalMultiplier B b`. This is done by writing everything as exponentials (`coe_fourierChar_eq_exp`, `exp_neg`, `exp_add`) and equating exponents by the previous relation.
3. Unfold `normalizedShift`, pull the scalars out by linearity, and apply `IsAppellHumbert.thetaShift_thetaShift`, which gives
 $$\mathrm{thetaShift}\,x\,(\mathrm{thetaShift}\,y\,f)=e^{\pi iE(x,y)}\cdot\mathrm{thetaShift}\,(x+y)\,f.$$
4. Combine with `smul_smul` and the scalar identity from step 2.
