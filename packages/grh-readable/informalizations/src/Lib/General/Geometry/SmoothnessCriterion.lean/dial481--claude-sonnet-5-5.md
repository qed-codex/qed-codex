---
module: "src/Lib/General/Geometry/SmoothnessCriterion.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "94ae36b4e3100e7ac4c82da666c60579dbe86a8b77bab0f822d668c149f7831c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 4, "verified": 2, "wrong": 12}
---

# Setting

- Every declaration is a lemma, stated under its full name in the namespace `New.Variety`. No variables are declared once for all declarations, and nothing is marked noncomputable.
- Many namespaces are open, among them `CategoryTheory`, `AlgebraicGeometry`, `Spec`, `TrivSqZeroExt`, `Module`, `TensorProduct`, `MvPolynomial`, `KaehlerDifferential`, `IsLocalization.Away`, `Localization`, `New.PointFn`, `IsStandardSmoothOfRelativeDimension`.
- Notation used below:
  - $\Gamma(X,U)$ is the ring of sections of $\mathcal O_X$ over an open $U$.
  - $\Omega[B/R]$ is the Kähler differential module and $D=D^R_B$ the universal derivation.
  - `Away g` is the localization of a ring at the powers of $g$.
  - $\mathbb C[\varepsilon]$ is `TrivSqZeroExt ℂ ℂ`.
  - `of ℂ` is $\mathbb C$ as an object of `CommRingCat`.
  - `specMap φ` is $\operatorname{Spec}$ of a ring homomorphism $\varphi$.
- Type restrictions:
  - In D2, D4 and D10, the ring/field types in the `Type*` binder lists live in arbitrary universes.
  - In D3, $B$ must lie in `Type` (not an arbitrary universe).
  - In D9, $k$ lies in `Type`.
  - In D8, $S$ lies in `Type`.
  - In D18, $k$ lies in `Type`.
  - All objects of `CommRingCat` are in universe 0, and `ModuleCat k` is over $k:\text{Type}$.
  - The index type $\iota$ in D4 is in `Sort*`.
  - Lemmas D1, D5, D6, D7, D10 and D11 use `Type*` throughout for ring types.

---

## D1. `New.Variety.exists_etale_away_of_faithful`

**Statement.** Let $A,S,V$ be commutative rings (types in arbitrary universes), with:
- $A$ a domain, integrally closed;
- $V$ a domain;
- $A$-algebra structures on $S$ and $V$, an $S$-algebra structure on $V$, and `IsScalarTower A S V`;
- $V$ faithful over $A$ (`FaithfulSMul A V`).

Let $C$ be a `StandardEtalePair A` (explicit) and let $\pi : C.\mathrm{Ring}\to_A S$ be an $A$-algebra map that is surjective. Then there is $g\in S$ such that $g$ maps to a unit of $V$ and `Away g` is étale over $A$.

**Proof.**
1. $C.\mathrm{Ring}$ is standard étale over $A$ (an instance). Choose a standard étale presentation $P$ with generator $P.x$, monic $P.f$ and $P.g$.
2. Let $y\in V$ be the image of $P.x$ under $\pi$ followed by $S\to V$. Then $y$ satisfies the standard étale conditions: $P.f(y)=0$ and the derivative of $f$ at $y$ is a unit (it has the property `HasMap`, transported along $\pi$ and $S\to V$).
3. Since $A$ is an integrally closed domain and $y$ is a root of the monic $P.f$, a polynomial $a\in A[T]$ kills $y$ iff the minimal polynomial of $y$ divides $a$ (`minpoly.isIntegrallyClosed_dvd_iff`).
4. In particular $P.f=\mathrm{minpoly}\cdot q$ for some $q$. Differentiating and evaluating at $y$, $f'(y)=\mathrm{minpoly}'(y)\,q(y)$ is a unit, so $q(y)$ is a unit.
5. Claim: $q(P.x)\cdot c=0$ for every $c\in\ker\pi$.
   - Write $P.g(x)^n c=a(x)$ with $a\in A[T]$.
   - Then $a(y)=0$, so $a=\mathrm{minpoly}\cdot b$.
   - Hence $P.g(x)^n\cdot q(x)\,c=(P.f\,b)(x)=0$. Since $P.g(x)$ is a unit-power factor, this gives $q(x)c=0$.
6. Hence the induced map from $C.\mathrm{Ring}$ localized at $q(x)$ to `Away` of $\pi(q(x))$ in $S$ is injective (the kernel is killed by a power of $q(x)$), and surjective because $\pi$ is. So it is bijective.
7. Take $g=\pi(q(P.x))$. Its image in $V$ is $q(y)$, a unit. The localization of the standard étale algebra at $q(x)$ is étale, and `Away g` is isomorphic to it, hence étale over $A$.

---

## D2. `New.Variety.span_tmul_differential`

**Statement.** Let $R,B,k$ be types with $R,B$ commutative rings, $k$ a field, and algebra structures $R\to B$, $B\to k$ ($k$ is explicit). In $k\otimes_B\Omega[B/R]$ the $k$-linear span of the set $\{1\otimes D(b): b\in B\}$ (the range of $b\mapsto 1\otimes_B D(b)$) is all of $k\otimes_B \Omega[B/R]$.

**Proof.** The range of the composite equals the image of the range of $D$ under the map $\omega\mapsto 1\otimes\omega$. The $k$-span of an image under this base-change map is the base change of the $B$-span (`Submodule.baseChange_span`). The $B$-span of the range of $D$ is $\Omega[B/R]$ (`span_range_derivation`), whose base change is everything; `simp` closes the goal.

---

## D3. `New.Variety.exists_span_differentials`

**Statement.** Let $R,k$ be types and $B:\text{Type}$, with $R,B$ commutative rings, $k$ a field, algebras $R\to B$ and $B\to k$, and $B$ of finite type over $R$. Let $d:\mathbb N$ (implicit). Assume $\dim_k(k\otimes_B\Omega[B/R])\le d$ (`Module.finrank`). Then there exists $z:\mathrm{Fin}\,d\to B$ such that the $k$-span of $\{1\otimes D(z_i)\}_{i}$ is all of $k\otimes_B\Omega[B/R]$.

**Proof.**
1. Put $\mathrm{diff}(y)=1\otimes D(y)$.
2. By `exists_linearIndependent'` choose a type $\iota:\text{Type}$ and an injective family $x:\iota\to B$ such that $\mathrm{diff}\circ x$ is $k$-linearly independent and spans the same subspace as all of $\mathrm{diff}$.
3. By linear independence the cardinality of $\iota$ is at most the finrank, which is at most $d$. So there is an injection $e:\iota\hookrightarrow\mathrm{Fin}\,d$.
4. Since $e$ is injective, precomposition with $e$ is surjective, so there is $z:\mathrm{Fin}\,d\to B$ with $z\circ e=x$.
5. The span of $\{\mathrm{diff}(z_i)\}$ contains the span of $\mathrm{diff}\circ x$, which equals the span of all of $\mathrm{diff}$, which is $\top$ by D2.

---

## D4. `New.Variety.isUnramifiedAt_of_span_differentials`

**Statement.** Let $R,A,B,k$ be types and $\iota$ a `Sort*`. Assume:
- $R,A,B$ are commutative rings and $k$ is a field;
- algebra structures $R\to A$, $A\to B$, $R\to B$ with `IsScalarTower R A B`;
- an algebra structure $B\to k$;
- $B$ is of finite type over $A$.

Let $x:\iota\to A$ (explicit) with hypothesis `hx`: the $k$-span of $\{1\otimes D^{R}_B(\mathrm{algebraMap}_{A\to B}(x_i))\}_{i\in\iota}$ in $k\otimes_B\Omega[B/R]$ is everything. Conclusion: $A\to B$ is unramified at the prime $p=\ker(B\to k)$, i.e. the preimage of $\bot$ under $B\to k$, viewed as a prime ideal of $B$ (`IsUnramifiedAt A p.asIdeal`).

**Proof.**
1. The residue field of $p$ maps to $k$ (`toK`, lifted from $B\to k$, with every element outside $p$ going to a unit). This makes $k$ an algebra over $\kappa(p)$ and $B$-linearly compatible.
2. The unramified locus is the complement of the support of $\Omega[B/A]$. So it suffices to show $p\notin\operatorname{Supp}\Omega[B/A]$.
3. Suppose $p$ were in the support. Then $\kappa(p)\otimes_B\Omega[B/A]$ is nontrivial. By cancellation of base change, $k\otimes_B\Omega[B/A]\cong k\otimes_{\kappa(p)}(\kappa(p)\otimes_B\Omega[B/A])$ is nontrivial.
4. Let $pr:k\otimes_B\Omega[B/R]\to k\otimes_B\Omega[B/A]$ be the base change of the canonical surjection $\Omega[B/R]\to\Omega[B/A]$. It is surjective.
5. $pr$ kills each $1\otimes D^R(\mathrm{algebraMap}(x_i))$, since this maps to $1\otimes D^A(\mathrm{algebraMap}(x_i))=0$. By `hx` these elements span, so $pr=0$ (`ext_on_range`).
6. A zero map cannot be surjective onto a nontrivial module. Contradiction.

---

## D5. `New.Variety.isIntegrallyClosed_mvPolynomial_fin`

**Statement.** Let $R$ be an integrally closed domain (a commutative ring type). For $n:\mathbb N$ (explicit), $\mathrm{MvPolynomial}(\mathrm{Fin}\,n)\,R$ is integrally closed (as a ring, `IsIntegrallyClosed`).

**Proof.** Induction on $n$.
- $n=0$: the ring is isomorphic to $R$ (`isEmptyRingEquiv`), and integral closedness transfers along the ring isomorphism.
- $n+1$: the ring is isomorphic to $\mathrm{Polynomial}(\mathrm{MvPolynomial}(\mathrm{Fin}\,n)R)$ (`finSuccEquiv`). This is integrally closed using the induction hypothesis (the polynomial ring over an integrally closed domain is integrally closed), and integral closedness transfers along the isomorphism.

---

## D6. `New.Variety.isStandardSmoothOfRelativeDimension_of_mvPolynomial`

**Statement.** Let $R,S$ be commutative ring types, $d:\mathbb N$ implicit, $R$ nontrivial. Assume algebra structures $R\to S$ and $\mathrm{MvPolynomial}(\mathrm{Fin}\,d)R\to S$, with `IsScalarTower R (MvPolynomial (Fin d) R) S`. Assume $S$ is standard smooth of relative dimension $0$ over $\mathrm{MvPolynomial}(\mathrm{Fin}\,d)R$. Then $S$ is standard smooth of relative dimension $d$ over $R$.

**Proof.**
1. $\mathrm{MvPolynomial}(\mathrm{Fin}\,d)R$ is standard smooth over $R$, via `Algebra.IsStandardSmooth.of_basis_kaehlerDifferential` applied to the basis `mvPolynomialBasis` of its differentials.
2. Its relative dimension is $d$: by `IsStandardSmoothOfRelativeDimension.iff_of_isStandardSmooth` it is the rank of the differentials, which is the cardinality of the basis index set $\mathrm{Fin}\,d$.
3. Transitivity of relative dimension (`IsStandardSmoothOfRelativeDimension.trans` with dimensions $d$ and $0$) gives relative dimension $d+0=d$ of $S$ over $R$.

---

## D7. `New.Variety.exists_isStandardSmoothOfRelativeDimension_away`

**Statement.** Let $R,S,V$ be types, $d:\mathbb N$ implicit. Assume:
- $R$ an integrally closed domain, $S$ commutative, $V$ a domain;
- $R\to S$ and $P:=\mathrm{MvPolynomial}(\mathrm{Fin}\,d)R\to S$ algebras, with `IsScalarTower R P S`;
- a $P$-algebra structure on $V$ and an $S$-algebra structure on $V$, with `IsScalarTower P S V`.

Let `h_inj`: $P\to V$ is injective. Let $C$ be a `StandardEtalePair P` and $\pi:C.\mathrm{Ring}\to_P S$ a surjective $P$-algebra map. Then there exists $g\in S$ whose image in $V$ is a unit and such that `Away g` is standard smooth of relative dimension $d$ over $R$.

**Proof.**
1. From injectivity of $P\to V$, $V$ is faithful over $P$.
2. $P$ is integrally closed by D5.
3. Apply D1 (with $A=P$) to get $g$ with unit image in $V$ and `Away g` étale over $P$.
4. Étale is equivalent to standard smooth of relative dimension $0$ (`Etale.iff_isStandardSmoothOfRelativeDimension_zero`).
5. By D6, with $S$ replaced by `Away g`, `Away g` is standard smooth of relative dimension $d$ over $R$.

---

## D8. `New.Variety.specMap_comp_mono_eq_iff`

**Statement.** Let $X$ be a scheme, $B$ a `CommRingCat`, $S:\text{Type}$ a commutative ring, and $j:\operatorname{Spec}B\to X$ a monomorphism (explicit). For ring homomorphisms $\varphi,\psi:B\to S$ (explicit):
$$\operatorname{specMap}\varphi\circ j=\operatorname{specMap}\psi\circ j\iff\forall x\in B,\ \varphi x=\psi x.$$
Here $\operatorname{specMap}\varphi:\operatorname{Spec}S\to\operatorname{Spec}B$.

**Proof.** Cancel the monomorphism $j$; `Spec.map` is injective on morphisms; a morphism in `CommRingCat` is determined by its values (`ConcreteCategory.hom_ext_iff`).

---

## D9. `New.Variety.finrank_cotangent_le`

**Statement.** Let $d:\mathbb N$ (implicit), $X$ a scheme, $R,B$ objects of `CommRingCat`, $k:\text{Type}$ a field, with algebra structures $R\to B$, $B\to k$. Let $s:X\to\operatorname{Spec}R$ and $j:\operatorname{Spec}B\to X$ (both explicit), with $j$ a monomorphism, and `hj`: $j\circ s=\operatorname{specMap}(R\to B)$.

Hypothesis `h_tangent`: for every $k$-module $M$ (an object of `ModuleCat k`) and every $\tau:\operatorname{Spec}(k\oplus M^*)\to X$ (here $k\oplus M^*$ is `TrivSqZeroExt k (Dual k M)`, with $M^*$ the dual space), if
1. $\operatorname{sqZeroReduction}\circ\tau=\operatorname{specMap}(B\to k)\circ j$, i.e. the reduction $\operatorname{Spec}k\to\operatorname{Spec}(k\oplus M^*)$ followed by $\tau$ equals the point $\operatorname{Spec}k\to\operatorname{Spec}B\to X$;
2. $\tau\circ s=\operatorname{specMap}(k\to k\oplus M^*)\circ\operatorname{specMap}(B\to k)\circ j\circ s$;
3. for every $l\in M$, if $\operatorname{specMap}(\text{ring map }k\oplus M^*\to k\oplus k \text{ induced by the identity on }k\text{ and evaluation at }l)\circ\tau=\operatorname{specMap}(k\to k\oplus k)\circ\operatorname{specMap}(B\to k)\circ j$, then $l=0$;

then $\dim_k M\le d$.

Conclusion: $\dim_k(k\otimes_B\Omega[B/R])\le d$.

**Proof.**
1. Put $\mathrm{diff}(y)=1\otimes D(y)$, and $V=k\otimes_B\Omega[B/R]$. It satisfies the Leibniz rule $\mathrm{diff}(xy)=\bar x\,\mathrm{diff}(y)+\bar y\,\mathrm{diff}(x)$, where bars denote images in $k$.
2. Define a ring homomorphism $\tau_0:B\to k\oplus(V^{*})^{*}$ (trivial square-zero extension) by $x\mapsto \mathrm{inl}(\bar x)+\mathrm{inr}(\mathrm{ev}(\mathrm{diff}\,x))$. Multiplicativity follows from the Leibniz rule; additivity and unit from the properties of $D$.
3. Since $\dim V^*=\dim V$ (`Subspace.dual_finrank_eq`), rewrite the goal as $\dim V^*\le d$. Apply `h_tangent` with $M=V^*$ and $\tau=\operatorname{specMap}\tau_0\circ j$.
4. Conditions 1 and 2 reduce, by D8 (using that $j$ is mono) and `hj`, to equalities of ring homomorphisms. These are checked by simplification.
5. For condition 3, given $l\in V^*$ satisfying its hypothesis, D8 yields $l(\mathrm{diff}\,y)=0$ for all $y\in B$. Since the $\mathrm{diff}\,y$ span $V$ (D2), $l=0$ (`ext_on_range`).

---

## D10. `New.Variety.inl_fst_eq_of_formallyUnramified`

**Statement.** Let $A,B,K$ be commutative rings with an algebra structure $A\to B$ that is formally unramified. Let $\theta:B\to K\oplus K$ (`TrivSqZeroExt K K`) be a ring homomorphism with $\theta(\mathrm{algebraMap}\,a).\mathrm{snd}=0$ for all $a\in A$. Then for every $x\in B$: $\mathrm{inl}((\theta x).\mathrm{fst})=\theta x$, i.e. the second component of $\theta x$ vanishes.

**Proof.**
1. Make $K\oplus K$ an $A$-algebra via $\theta\circ(A\to B)$. Then $\theta$ is an $A$-algebra map $B\to K\oplus K$.
2. The map $\theta_0=\mathrm{inl}\circ\mathrm{fst}\circ\theta$ is also an $A$-algebra map, using the hypothesis on $\theta$ restricted to $A$.
3. $\theta_0$ and $\theta$ agree modulo the kernel ideal of the projection (an ideal of square zero), since $\mathrm{fst}$ of both agree. By formal unramifiedness (`FormallyUnramified.ext'`, with `kerIdeal_sq`) $\theta_0=\theta$.
4. Evaluate at $x$.

---

## D11. `New.Variety.eq_zero_of_fderiv_ofSection_eq_zero`

**Statement.** Let $A$ be a commutative ring type, $d:\mathbb N$ and $X$ a scheme (implicit). Let $W$ be an open of $X$ with an algebra structure $A\to\Gamma(X,W)$, and $f\in\Gamma(X,W)$ such that $A\to\text{Away } f$ is formally unramified (with the induced algebra structure). Let $\varphi:(\mathrm{Fin}\,d\to\mathbb C)\to(\operatorname{Spec}\mathbb C\to X)$ and $b,v\in\mathbb C^d$. Hypotheses:
- `hW`: $W$ is an affine open;
- `h_imm`: $\varphi$ is a holomorphic immersion at $b$ (`IsHolomorphicImmersionAt`);
- `hb`: $\varphi(b)$ lands in $W$;
- `hb_f`: $\varphi(b)$ lands in the open range of $\operatorname{specMap}(\Gamma(X,W)\to\text{Away } f)\circ hW.\mathrm{fromSpec}$;
- `hA`: for all $a\in A$, the derivative at $b$, in direction $v$, of $w\mapsto\mathrm{ofSection}(\mathrm{algebraMap}(a))(\mathbb C)(\varphi w)$ is $0$.

Conclusion: $v=0$.

**Proof.**
1. From `h_imm` we have holomorphy of $\varphi$ at $b$ and that $\varphi$ is constant to first order only in direction $0$.
2. By `HolomorphicAt.exists_isJet` there is a jet $\tau:\operatorname{Spec}\mathbb C[\varepsilon]\to X$ of $\varphi$ at $b$ for evaluation at $v$.
3. It suffices to show $\tau=\operatorname{specMap}(\mathbb C\to\mathbb C[\varepsilon])\circ\varphi(b)$. Then $v$ is first-order constant, since `IsFirstOrderConst` is exactly that jet equality, so $v=0$.
4. By `IsJet.landsIn` and `hb_f`, $\tau$ lands in the open range. By `landsIn_opensRange` it factors as $\operatorname{Spec}\theta\circ\operatorname{specMap}(\Gamma(X,W)\to\text{Away } f)\circ hW.\mathrm{fromSpec}$ with $\theta:\text{Away } f\to\mathbb C[\varepsilon]$.
5. For $a\in A$, the jet formula (`IsJet.ofSection_eq`, together with `ofSection_map_fromSpec`) gives $\theta(\text{image of }a)=\mathrm{inl}(\text{value at }\varphi b)+\mathrm{inr}(\text{derivative in direction }v)$. By `hA` the second component is $0$.
6. D10 then gives $\theta=\mathrm{inl}\circ\mathrm{fst}\circ\theta$.
7. Rewrite $\tau$ accordingly and use `IsJet.fst_comp`: $\operatorname{specMap}(\mathrm{fst})\circ\tau=\varphi(b)$. This yields $\tau=\operatorname{specMap}(\mathrm{inl})\circ\varphi(b)$.

---

## D12. `New.Variety.eq_zero_of_eventually_eval_eq_zero`

**Statement.** Let $R$ be a commutative ring and $d:\mathbb N$. Let $Z:\mathbb C^d\to\mathbb C^d$, $Z':\mathbb C^d\to_L\mathbb C^d$ a continuous $\mathbb C$-linear map, $b\in\mathbb C^d$, and $u:R\to\mathbb C$ an injective ring homomorphism. Assume $Z$ has strict Fréchet derivative $Z'$ at $b$, and $Z'$ has range $\top$. Let $Q\in\mathrm{MvPolynomial}(\mathrm{Fin}\,d)R$ be such that, for $w$ near $b$, $\mathrm{eval}_{Z(w)}(Q.\mathrm{map}\,u)=0$. Then $Q=0$.

**Proof.**
1. Apply `New.eq_zero_of_submersion` to $G=\mathrm{eval}(\cdot)(Q.\mathrm{map}\,u)$, which is analytic on the whole space, with $f=Z$. This shows $Q.\mathrm{map}\,u$ evaluates to $0$ at every point of $\mathbb C^d$.
2. Over the infinite domain $\mathbb C$, a polynomial vanishing as a function is zero (`MvPolynomial.funext`). So $Q.\mathrm{map}\,u=0$.
3. Since $u$ is injective, so is `MvPolynomial.map u`, whence $Q=0$.

---

## D13. `New.Variety.eq_zero_of_eventually_ofSection_eq_zero`

**Statement.** Let $R$ be a commutative ring, $d:\mathbb N$, $X$ a scheme, $W$ an open of $X$ with an algebra structure $P:=\mathrm{MvPolynomial}(\mathrm{Fin}\,d)R\to\Gamma(X,W)$, and $f\in\Gamma(X,W)$ with $P\to\text{Away } f$ formally unramified. Let $\varphi:\mathbb C^d\to(\operatorname{Spec}\mathbb C\to X)$, $b\in\mathbb C^d$, $u:R\to\mathbb C$ a ring homomorphism, $Z:\mathbb C^d\to\mathbb C^d$. Hypotheses:
- `hW`: $W$ is affine;
- `h_imm`: $\varphi$ is a holomorphic immersion at $b$;
- `hb`: $\varphi(b)$ lands in $W$;
- `hb_f`: $\varphi(b)$ lands in the open range of $\operatorname{specMap}(\Gamma(X,W)\to\text{Away } f)\circ hW.\mathrm{fromSpec}$;
- `hu`: $u$ is injective;
- `hZ`: $Z$ is analytic at $b$;
- `h_eval`: for every $P'\in P$, the function $w\mapsto\mathrm{ofSection}(\mathrm{algebraMap}\,P')(\mathbb C)(\varphi w)$ agrees near $b$ with $(y\mapsto\mathrm{eval}_y(P'.\mathrm{map}\,u))\circ Z$.

Let $Q\in P$ (implicit) with `hQ`: for $w$ near $b$, $\mathrm{ofSection}(\mathrm{algebraMap}\,Q)(\mathbb C)(\varphi w)=0$. Then $Q=0$.

**Proof.**
1. First show $Z$ is immersive at $b$: if $\mathrm{fderiv}\,Z\,b\,v=0$ then $v=0$.
   - Apply D11 with $A=P$. For each $P'$, `h_eval` gives equality of Fréchet derivatives at $b$ of the section function and of $\mathrm{eval}\circ Z$.
   - By the chain rule (evaluation of a polynomial is analytic, hence differentiable), the derivative in direction $v$ is the derivative of $\mathrm{eval}$ applied to $\mathrm{fderiv}\,Z\,b\,v=0$, hence $0$.
2. So $\mathrm{fderiv}\,Z\,b$ has trivial kernel, hence full range (finite-dimensional, `ker_eq_bot_iff_range_eq_top`). Analyticity gives a strict derivative.
3. Apply D12 with $Z'=\mathrm{fderiv}\,Z\,b$. The eventual vanishing of $\mathrm{eval}_{Z(w)}(Q.\mathrm{map}\,u)$ comes from combining `h_eval Q` with `hQ`.

---

## D14. `New.Variety.ofSection_eval...` — see D14 below

(Heading corrected:)

## D14. `New.Variety.ofSection_eq_zero_of_specializes`

**Statement.** Let $X$ be a scheme, $U$ an open, $q\in\Gamma(X,U)$, and $x,y:\operatorname{Spec}\mathbb C\to X$. Assume $x$ and $y$ land in $U$, and `hxy`: the point $x(\text{closed point})$ specializes to $y(\text{closed point})$ ($x(\ast)\rightsquigarrow y(\ast)$). Assume $\mathrm{ofSection}\,q\,(\mathbb C)\,x=0$. Then $\mathrm{ofSection}\,q\,(\mathbb C)\,y=0$.

**Proof.**
1. If $y$ lands in the basic open $X_q$, then $x$ does too. This is `landsIn_iff_mem` together with the fact that an open set containing the specialization $y(\ast)$ contains the generization $x(\ast)$ (`Specializes.mem_open`).
2. For a point landing in $U$, landing in $X_q$ is equivalent to $\mathrm{ofSection}\,q$ being a unit (`landsIn_basicOpen`).
3. If the value at $y$ were a unit (nonzero in the field $\mathbb C$), then $x$ would land in $X_q$ and the value at $x$ would be a unit, contradicting that it is $0$.

---

## D15. `New.Variety.ofSection_eval₂Hom_eventuallyEq`

**Statement.** Let $d:\mathbb N$, $X$ a scheme, $R$ in `CommRingCat`, $W$ an open of $X$, $s:X\to\operatorname{Spec}R$, $\rho:R\to\Gamma(X,W)$, $u:R\to\mathbb C$ (in `CommRingCat`), $\varphi:\mathbb C^d\to(\operatorname{Spec}\mathbb C\to X)$, $b\in\mathbb C^d$. Assume:
- `hW`: $W$ is affine;
- `hρ`: $\operatorname{Spec}\rho=hW.\mathrm{fromSpec}\circ s$;
- `hs`: $\varphi(w)\circ s=\operatorname{Spec}u$ for all $w$;
- `h_near`: for $w$ near $b$, $\varphi(w)$ lands in $W$.

Let $z:\mathrm{Fin}\,d\to\Gamma(X,W)$ and $Q\in\mathrm{MvPolynomial}(\mathrm{Fin}\,d)R$ (both explicit). Then, as functions of $w$, eventually near $b$:
$$\mathrm{ofSection}(\mathrm{eval}_2^{\rho,z}\,Q)(\mathbb C)(\varphi w)=\mathrm{eval}_{(\mathrm{ofSection}(z_i)(\mathbb C)(\varphi w))_i}(Q.\mathrm{map}\,u).$$
Here $\mathrm{eval}_2^{\rho,z}$ is the evaluation $R[X_1..X_d]\to\Gamma(X,W)$ using $\rho$ and $z$.

**Proof.** Restrict to $w$ where $\varphi(w)$ lands in $W$. Then $\rho\circ\mathrm{evalSection}(\varphi w)=u$: both have the same $\operatorname{Spec}$ by `hρ`, `hs` and `map_evalSection_fromSpec`, and `Spec.map` is injective. The claim then follows by unfolding `ofSection_eq` at a point landing in $W$ and using that ring homomorphisms commute with $\mathrm{eval}_2$ (`hom_eval₂`).

---

## D16. `New.Variety.eq_zero_of_ofSection_eq_zero`

**Statement.** Let $d:\mathbb N$, $X$ a scheme, $R$ in `CommRingCat`, $W$ an open of $X$, with an algebra structure $P:=\mathrm{MvPolynomial}(\mathrm{Fin}\,d)R\to\Gamma(X,W)$, $f\in\Gamma(X,W)$ with $P\to\text{Away } f$ formally unramified, $s:X\to\operatorname{Spec}R$, $\rho:R\to\Gamma(X,W)$, $u:R\to\mathbb C$, $\varphi:\mathbb C^d\to(\operatorname{Spec}\mathbb C\to X)$, $b\in\mathbb C^d$, $z:\mathrm{Fin}\,d\to\Gamma(X,W)$. Hypotheses, in order:
- `hW`: $W$ is affine;
- `hz`: for all $Q\in P$, $\mathrm{algebraMap}\,Q=\mathrm{eval}_2^{\rho,z}\,Q$;
- `hρ`: $\operatorname{Spec}\rho=hW.\mathrm{fromSpec}\circ s$;
- `hs`: $\varphi(w)\circ s=\operatorname{Spec}u$ for all $w$;
- `hu`: $u$ is injective;
- `h_imm`: $\varphi$ is a holomorphic immersion at $b$;
- `hb`: $\varphi(b)$ lands in $W$;
- `hb_f`: $\varphi(b)$ lands in the open range of $\operatorname{specMap}(\Gamma(X,W)\to\text{Away } f)\circ hW.\mathrm{fromSpec}$;
- `h_spec`: for $w$ near $b$, $\varphi(b)(\ast)\rightsquigarrow\varphi(w)(\ast)$;
- `hQ`: $Q\in P$ is such that $\mathrm{ofSection}(\mathrm{algebraMap}\,Q)(\mathbb C)(\varphi b)=0$.

Conclusion: $Q=0$.

**Proof.**
1. $\varphi$ is holomorphic at $b$. Applying this to the regular function $\mathrm{ofSection}\,0$ (`isRegularOn_ofSection`) shows $\varphi(w)$ lands in $W$ for $w$ near $b$.
2. The map $Z(w)=(\mathrm{ofSection}(z_i)(\mathbb C)(\varphi w))_i$ is analytic at $b$, since each coordinate is analytic by holomorphy.
3. Apply D13 with this $Z$.
   - The hypothesis `h_eval` comes from D15 and `hz`.
   - The eventual vanishing of $\mathrm{ofSection}(\mathrm{algebraMap}\,Q)(\varphi w)$ for $w$ near $b$ comes from D14 applied to $x=\varphi(b)$, $y=\varphi(w)$, using the landing in $W$, `h_spec` and `hQ`.

---

## D17. `New.Variety.exists_smooth_open_of_standardSmooth_away`

**Statement.** Let $d:\mathbb N$ and $X$ a scheme (implicit). Let $R,B,V$ be in `CommRingCat` with an algebra structure $R\to B$. Let $s:X\to\operatorname{Spec}R$ and $j:\operatorname{Spec}B\to X$ be an open immersion (explicit), with `hj`: $j\circ s=\operatorname{specMap}(R\to B)$. Let $g\in B$, with `h_smooth`: `Away g` is standard smooth of relative dimension $d$ over $R$. Let $\beta:B\to V$ with $\beta(g)$ a unit. Then there exists an open $U\subseteq X$ such that $\operatorname{Spec}\beta\circ j$ lands in $U$ and $U.\iota\circ s$ is smooth of relative dimension $d$ (`SmoothOfRelativeDimension d`).

**Proof.**
1. Let $c=\operatorname{specMap}(B\to\text{Away } g)\circ j$. Then $c\circ s=\operatorname{specMap}(R\to\text{Away } g)$ by `hj`. This morphism is smooth of relative dimension $d$, since the standard-smooth property of the algebra map yields the scheme-theoretic property via `Spec_iff` and local-ness of the property.
2. Take $U=c.\mathrm{opensRange}$. The morphism $\operatorname{Spec}\beta\circ j$ lands in $U$ (`landsIn_opensRange`) because it equals $\operatorname{Spec}(\mathrm{awayLift}\,\beta\,g)\circ c$. The equality of morphisms is checked by cancelling the monomorphism $j$ and comparing ring maps.
3. $U.\iota\circ s$ equals the inverse of the isomorphism onto the open range composed with $c\circ s$. It is therefore smooth of relative dimension $d$, because composing with an open immersion preserves this (`comp_of_isOpenImmersion`).

---

## D18. `New.Variety.exists_landsIn_smoothOfRelativeDimension`

**Statement.** Let $d:\mathbb N$, $X$ a scheme, $R$ in `CommRingCat`, $w_0\in\mathbb C^d$, $\mathrm{emb}:R\to\mathbb C$ (in `CommRingCat`), $k:\text{Type}$ a field, $\varphi:\mathbb C^d\to(\operatorname{Spec}\mathbb C\to X)$, $V$ a valuation subring of $\mathbb C$, $\mathrm{arc}:\operatorname{Spec}V\to X$, and $\vartheta:V\to k$ a ring homomorphism that is a local homomorphism (all of these implicit except $s$). Let $s:X\to\operatorname{Spec}R$ (explicit) be locally of finite type, with $R$ an integrally closed domain. Hypotheses, in order:
- `h_imm`: $\varphi$ is a holomorphic immersion at $w_0$;
- `h_arc_extends`: $\operatorname{specMap}(V\hookrightarrow\mathbb C)\circ\mathrm{arc}=\varphi(w_0)$;
- `h_over`: $\varphi(w)\circ s=\operatorname{Spec}(\mathrm{emb})$ for all $w$;
- `h_emb_inj`: $\mathrm{emb}$ is injective;
- `h_spec`: for $w$ near $w_0$, $\varphi(w_0)(\ast)\rightsquigarrow\varphi(w)(\ast)$;
- `h_tangent`: with $t:=\operatorname{specMap}\vartheta\circ\mathrm{arc}$, for every $k$-module $M$ and $\tau:\operatorname{Spec}(k\oplus M^*)\to X$: if $\operatorname{sqZeroReduction}\circ\tau=t$, and $\tau\circ s=\operatorname{specMap}(k\to k\oplus M^*)\circ t\circ s$, and for every $l\in M$ the condition "$\operatorname{specMap}(\text{ring map }k\oplus M^*\to k\oplus k\text{ induced by evaluation at }l)\circ\tau=\operatorname{specMap}(k\to k\oplus k)\circ t$ implies $l=0$", then $\dim_k M\le d$.

Conclusion: there exists an open $U\subseteq X$ such that $\mathrm{arc}$ lands in $U$ and $U.\iota\circ s$ is smooth of relative dimension $d$.

**Proof.**
1. **Affine chart.** Since $V$ is local, `exists_isAffineOpen_landsIn` gives an affine open $W$ with $\mathrm{arc}$ landing in $W$. Put $B=\Gamma(X,W)$.
   - Since $\operatorname{Spec}$ is full, there is $\rho:R\to B$ with $\operatorname{Spec}\rho=hW.\mathrm{fromSpec}\circ s$.
   - $\mathrm{arc}=\operatorname{Spec}\alpha\circ hW.\mathrm{fromSpec}$ for some $\alpha:B\to V$.
   - $\rho$ is of finite type, since $s$ is locally of finite type.
   - Make $B$ an $R$-algebra via $\rho$ and a $k$-algebra via $\vartheta\circ\alpha$.
2. **Cotangent bound.** Apply D9 with $j=hW.\mathrm{fromSpec}$ (a monomorphism) and `hj` from `hρ`, with `h_tangent` rewritten using the equality of the two points $\operatorname{Spec}k\to X$. This gives $\dim_k(k\otimes_B\Omega[B/R])\le d$.
3. **Differentials.** By D3 there is $z:\mathrm{Fin}\,d\to B$ with $\{1\otimes D(z_i)\}$ spanning.
4. **Unramified at the point.**
   - Let $A=\mathrm{MvPolynomial}(\mathrm{Fin}\,d)R$ and $q=\mathrm{aeval}\,z:A\to_R B$. This makes $B$ an $A$-algebra of finite type.
   - Apply D4 with $x=$ the variables $X_i$ to see that $A\to B$ is unramified at $\ker(B\to k)$.
   - From the unramified-at property one obtains $f\in B$ with nonzero image in $k$, and a `StandardEtalePair A` $C$ with a surjective $A$-algebra map $\pi:C.\mathrm{Ring}\to\text{Away } f$.
5. **Factor $\alpha$.** $\alpha(f)$ is a unit in $V$, since $\vartheta$ is local and $\vartheta(\alpha f)\ne0$ in the field $k$. So $\alpha=\mathrm{algebraMap}\circ\beta$ for a $\beta:\text{Away } f\to V$.
   - $\text{Away } f$ is formally unramified over $A$, as a quotient of the étale $C.\mathrm{Ring}$ (`FormallyUnramified.of_surjective`).
   - $\varphi(w_0)$ lands in $W$ and in the open range of the chart $\operatorname{specMap}(B\to\text{Away } f)\circ hW.\mathrm{fromSpec}$, via `h_arc_extends`.
6. **Injectivity of $A\to V$.** Take $Q$ in the kernel.
   - Then $\mathrm{ofSection}(q\,Q)$ vanishes at $\varphi(w_0)$, through `h_arc_extends` and `ofSection_map_fromSpec`.
   - D16 (with `hz` trivial, since the algebra map is $\mathrm{aeval}\,z$) gives $Q=0$.
7. **Smooth chart.**
   - D7 applies with $S=\text{Away } f$, $V:=V$ and `h_inj` from step 6. It gives $g\in\text{Away } f$ with unit image in $V$ and `Away g` standard smooth of relative dimension $d$ over $R$.
   - The chart $\operatorname{specMap}(B\to\text{Away } f)\circ hW.\mathrm{fromSpec}$ satisfies $\text{chart}\circ s=\operatorname{specMap}(R\to\text{Away } f)$.
   - D17 now gives an open $U$ with $\operatorname{Spec}\beta\circ\text{chart}=\mathrm{arc}$ landing in $U$ and $U.\iota\circ s$ smooth of relative dimension $d$.
