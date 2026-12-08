---
module: "src/Lib/Cohomology/ProjectiveLine/TiltedLineFormula.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "226b260111cd031204b44953292b2868510b2ac0971816ab61e67a70a2e13eb0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 11, "verified": 8, "wrong": 2}
---

# Account of the module (declarations D1–D21)

## Setting

Everything lies in the namespace `New.Variety`. The module has two parts.

**Part 1 (D1–D10).** The ambient variables are:
- a category $D$ with $D:\mathrm{Type}\,1$ and morphisms in $\mathrm{Type}$ (that is, $\mathrm{Category}.\{0,1\}$);
- a natural number $\ell$;
- a commutative ring $A$ with $A:\mathrm{Type}$ (not a higher universe);
- a functor $g:D\to\mathrm{TestOver}\,A$.

The notation $\mathrm{AbFunctor}$, $H$, $\mathrm{TotalH}$, $\mathrm{freeAb}$, $\mathrm{reprBy}$, $\mathrm{restrictAlong}$, $\mathrm{comp}$, $\mathrm{homClass}$, $\mathrm{pullbackAlong}$ is that of the reference material. Several namespaces are open, among them `TotalH`, `IsLocalRing`, `Finsupp`, `Ideal`. Only D1 is marked noncomputable.

**Part 2 (D11–D21).** This part sits in a section called "TiltedLineFormula", where a transparency option for definitional unfolding is switched off. It has its own variables.
- $C:\mathrm{Type}\,1$ with morphisms in $\mathrm{Type}$.
- Three functors $W',W,Z_0:C\to\mathrm{Ab}$ (objects of $\mathrm{AbFunctor}\,C$).
- Two short complexes $S,T$ in $\mathrm{AbFunctor}\,C$.

From D16 on, a further block of variables is introduced.
- A natural number $\ell$.
- A commutative ring $A:\mathrm{Type}$ with `InvertsPrime A ℓ`.
- A functor $g:C\to\mathrm{TestOver}\,A$.
- $M:\mathrm{TorsionCoeff}\,g$ and $\Theta:\mathrm{Theory}\,g$.
- A functor $S:\mathrm{AbFunctor}\,C$ with flat values. From D16 on, $S$ is this functor and no longer a short complex.

A theory $\Theta$ is used as a torsion coefficient, so $\Theta.\mathrm{functor}$, $\Theta.\mathrm{etaAt}$, $\Theta.\mathrm{cupClass}$, $\Theta.\mathrm{lineBasis}$ etc. refer to its underlying torsion coefficient. Several lemmas are preceded by "seal" commands that only prevent unfolding of the abelian-group structure on $H$. They have no mathematical content.

Throughout, $\mathrm{Ext}$-classes written as total classes are the corresponding elements of $\mathrm{TotalH}=\bigoplus_n H^n$ concentrated in one degree.

---

## D1. `New.Variety.IdealFamily.ideal­OfMaximalIdeal` — `New.Variety.IdealFamily.ofMaximalIdeal` (def, noncomputable)

Assumption: $A$ is a local ring (the ring $A:\mathrm{Type}$ is implicit).

It is an `IdealFamily` over the functor sending a test $c$ over $A$ to its underlying ring.
- The ideal at $c$ is the extension of the maximal ideal $\mathfrak m_A$ along the structure map $A\to c$.
- For a morphism $f:c\to c'$, the compatibility requirement is that the image of the ideal at $c$ generates the ideal at $c'$. It is proved by composing extensions of ideals (`Ideal.map_map`) and using that $f$ commutes with the structure maps from $A$.

## D2. `New.Variety.IsDetectedAtPoints.isOpen_setOf_map_eq_zero` (theorem)

Hypotheses, in order:
- $F:\mathrm{AbFunctor}\,D$ and `IsDetectedAtPoints g F`;
- a test $c$ over $A$ and $n\in\mathbb N$;
- a class $x\in H^n(\mathbb Z[g\circ\mathrm{Hom}(c,-)],F)$.

Conclusion: the set of primes $P\in\mathrm{Spec}\,c$ at which $x$ restricts to zero is open. "Restricts to zero at $P$" means that the pullback of $x$ along the map induced by $c\to\kappa(P)$ (`residueTest c P`) vanishes.

Proof: this is the first half of the first field of the structure `IsDetectedAtPoints`.

## D3. `New.Variety.IsDetectedAtPoints.eq_zero_of_setOf_map_eq_zero_eq_univ` (theorem)

The hypotheses are those of D2, plus the assumption that the set of primes of D2 is all of $\mathrm{Spec}\,c$. Conclusion: $x=0$.

Proof: this is the second half of the first field of `IsDetectedAtPoints`.

## D4. `New.Variety.IsDetectedAtPoints.isCohomEquiv_of_isField` (theorem)

Hypotheses: $F:\mathrm{AbFunctor}\,D$ with `IsDetectedAtPoints g F`; tests $V,k$ over $A$ whose underlying rings are fields; and a morphism $\varphi:V\to k$.

Conclusion: the map $\mathbb Z[g\circ h_k]\to\mathbb Z[g\circ h_V]$ induced by $\varphi$ is a cohomological equivalence for $F$ (`IsCohomEquiv`). That is, it induces bijections on $H^n(-,F)$ for all $n$.

Proof: this is the second field of `IsDetectedAtPoints`.

## D5. `New.Variety.TotalH.comp_homClass_sectionEquiv` (theorem)

Hypotheses: $G:\mathrm{AbFunctor}\,D$, objects $e,e'$ of $D$, a morphism $\varphi:e\to e'$, and $t\in G(e)$.

Conclusion. Write $\sigma_e:G(e)\simeq\mathrm{TotalH}(\mathbb Z[h_e],G)$ for `sectionEquiv`. Then
$$\mathrm{homClass}\big(\mathbb Z[h_{e'}\to h_e]\big)\cdot\sigma_e(t)=\sigma_{e'}(G(\varphi)\,t),$$
where the dot is the Yoneda composition $\mathrm{comp}$ and $h_{e'}\to h_e$ is $\mathrm{reprMap}\,\varphi$.

Proof.
1. Show that composing $\mathbb Z[\mathrm{reprMap}\,\varphi]$ with the map $\mathbb Z[h_e]\to G$ corresponding to $t$ gives the map $\mathbb Z[h_{e'}]\to G$ corresponding to $G(\varphi)t$. This is the Yoneda correspondence `homReprEquiv`, with right-unit for composition.
2. Apply `homClass_comp` to rewrite the composite of homogeneous degree-zero classes, then use step 1.

## D6. `New.Variety.isLerayHirschBasis_of_forall_isField` (theorem)

Hypotheses, in order:
- `InvertsPrime A ℓ`; $F:\mathrm{AbFunctor}\,D$; an index type $I$ in an arbitrary universe; degrees $d:I\to\mathbb N$;
- `IsDetectedAtPoints g F`;
- classes $\theta_i\in H^{d_i}\big(g^{*}\mathcal L,\,F\big)$, where $\mathcal L=\mathrm{locConstAlong}(\mathrm{id})$ is the coefficient of locally constant $\mathbb Z/\ell$-valued functions on tests and $g^{*}$ is restriction along $g$;
- a test $c$ over $A$;
- for every test $k$ with a morphism $c\to k$ and $k$ a field, the Leray–Hirsch property holds for $\theta$ at $S=\mathbb Z[h_k]$.

Conclusion: the Leray–Hirsch property for $\theta$ holds at $\mathbb Z[h_c]$, that is, the Leray–Hirsch map $\bigoplus_i\mathrm{TotalH}(S,\mathcal L)\to\mathrm{TotalH}(g^{*}S,F)$ is bijective.

Proof. Write $L(e)$ for the group of locally constant functions $\mathrm{Spec}\,e\to\mathbb Z/\ell$ (universe-lifted). Let $s_e$ be the isomorphism $I\to_0 L(e)\simeq I\to_0\mathrm{TotalH}(\mathbb Z[h_e],\mathcal L)$ induced coordinatewise by `sectionEquiv`.
1. For a prime $P$ of $c$, take the residue field $\kappa=\kappa(P)$ as a test.
   - The constants map $I\to_0\mathbb Z/\ell\to I\to_0L(\kappa)$ is bijective, since $\kappa$ is a domain (`bijective_const_of_isDomain`).
   - By hypothesis the Leray–Hirsch map at $\mathbb Z[h_\kappa]$ is bijective.
   - Composing gives a bijection $E_P$ from $I\to_0\mathbb Z/\ell$ to the target group at $\kappa$.
2. Let $r_P$ be the map on $\mathbb Z[h_\kappa]\to\mathbb Z[h_c]$ induced by $c\to\kappa$, and let $\mathrm{ev}_P$ be evaluation of a family of locally constant functions at $P$.
3. Key identity. Pulling the Leray–Hirsch image of $s_c(m)$ back along $g^{*}r_P$ gives $E_P(\mathrm{ev}_P m)$. This follows from `lerayHirsch_mapRange_comp` with `map_homClass`, together with D5 applied to the residue map.
4. It suffices to show that $\mathrm{LH}\circ s_c$ is bijective. Given $y$ in the target, put $\mathrm{coef}(P)=E_P^{-1}(\text{pullback of }y\text{ along }g^{*}r_P)$. Then $\mathrm{coef}(P)=\mathrm{ev}_P(m)$ iff $y-\mathrm{LH}(s_cm)$ restricts to zero at $P$ in every degree.
5. $\mathrm{coef}$ is locally constant. Near $P$, choose $m$ with constant coefficients $\mathrm{coef}(P)$. The difference $z=y-\mathrm{LH}(s_cm)$ has finitely many nonzero degrees, and by D2 the vanishing locus in each degree is open and contains $P$. So $z$ vanishes at all nearby $Q$, hence $\mathrm{coef}(Q)=\mathrm{coef}(P)$.
6. The range of $\mathrm{coef}$ is finite, so the union of the supports of its values is a finite set $t\subset I$. Define $m\in I\to_0L(c)$ by $m_i=(P\mapsto\mathrm{coef}(P)_i)$.
7. Existence: $y-\mathrm{LH}(s_cm)$ restricts to zero at every prime in every degree, so it is zero by D3.
8. Uniqueness: if $m'$ also maps to $y$, then $\mathrm{coef}(P)=\mathrm{ev}_P(m')$ for all $P$, so $m'=m$.

## D7. `New.Variety.exists_isLerayHirschBasis_of_isCohomDense` (theorem)

Hypotheses, in order:
- `InvertsPrime A ℓ`; a torsion coefficient $M$ along $g$;
- `IsDetectedAtPoints g M.functor`;
- density: the subfunctor $\mathrm{whisker}$ of the "bottom locus" of D1 along $g$ is cohomologically dense for $M.\mathrm{functor}$;
- a pair $j=\langle n,x\rangle$ with $x\in H^n(g^{*}\mathcal L,M.\mathrm{functor})$.

Conclusion: there is a set $b$ of such pairs $\langle m,z\rangle$ (arbitrary degree, with $z\in H^m(g^{*}\mathcal L,M.\mathrm{functor})$) with two properties.
- If $\mathrm{pullbackAlong}(\mathrm{oneLocConst})$ applied to the total class of $x$ is nonzero, then $j\in b$.
- For every test $c$ at which the bottom locus of D1 is nonempty (i.e. $\mathfrak m_A$ becomes $0$ in $c$), the family indexed by $b$ with value the second component is a Leray–Hirsch basis at $\mathbb Z[h_c]$.

Proof.
1. Since $\ell$ kills all of $\mathrm{TotalH}(N,M.\mathrm{functor})$ (`nsmul_totalH_eq_zero`), each such group is a $\mathbb Z/\ell$-vector space.
2. Define $u(\langle m,z\rangle)=\mathrm{pullbackAlong}(\mathrm{oneLocConst})(\text{total class of }z)\in\mathrm{TotalH}(\mathbb Z[\mathrm{pt}],M.\mathrm{functor})$.
3. The set $\{j\}\cap\mathrm{supp}(u)$ is linearly independent (trivially, being empty or a single nonzero vector). Extend it, using `exists_linearIndepOn_extension`, to an independent family $b$ that spans and contains it.
4. The linear-combination map $b\to_0\mathbb Z/\ell\to\mathrm{TotalH}(\mathbb Z[\mathrm{pt}],M.\mathrm{functor})$, $(a_i)\mapsto\sum a_iu(i)$, is bijective.
   - Injectivity is the independence of $b$.
   - Surjectivity: the pullback along $\mathrm{oneLocConst}$ is surjective (`pullbackAlong_oneLocConst_surjective`). Every homogeneous class of the source lies in the span of $u(b)$, and the span is closed under sums, by induction on the direct sum.
5. Given a test $c$ in the bottom locus, apply D6. It suffices to treat a field $k$ with a map $c\to k$.
6. Let $k_0$ be the residue field of $A$, as a test. The quotient map gives $k_0\to c$ (as $\mathfrak m_A$ dies in $c$), and the composite with $c\to k$ gives $\psi:k_0\to k$. Maps out of $k_0$ are unique.
7. By density and uniqueness of maps out of $k_0$, the map $g\circ h_{k_0}\to\mathrm{pt}$ gives a cohomological equivalence (`isCohomEquiv_of_fromPreimage`, `IsCohomEquiv.of_bijective`).
8. By D4 for $\psi$ and `comp_iff`, the composite $\alpha:\mathbb Z[g\circ h_k]\to\mathbb Z[g\circ h_{k_0}]\to\mathbb Z[\mathrm{pt}]$ is a cohomological equivalence.
9. Let $e:\mathbb Z/\ell\simeq\mathrm{TotalH}(\mathbb Z[h_k],\mathcal L)$ be the constants map (bijective since $k$ is a domain) followed by `sectionEquiv`.
10. Then $\mathrm{map}(e(1))=\mathrm{homClass}(\alpha\gg\mathrm{oneLocConst})$, and $\mathrm{comp}(\mathrm{map}(e(a)),\text{class of }z)=\mathrm{pullbackAlong}\,\alpha\,(a\cdot u(z))$.
11. Hence the Leray–Hirsch map at $\mathbb Z[h_k]$ fits in a commutative square with the bijective linear-combination map, the bijection induced by $e$, and the bijection $\mathrm{pullbackAlong}\,\alpha$. `Comparison.bijective_iff_of_comm_sq` gives the claim.

## D8. `New.Variety.TestOver.hasCoveringPoints` (instance)

For every commutative ring $A:\mathrm{Type}$, the inclusion of tests over $A$ into commutative $A$-algebras satisfies `HasCoveringPoints`. That is, for every $A$-algebra $B$ admitting a map to some test, there are a test $c'$ and a map $y:B\to c'$ such that every map $B\to c''$ to a test is $\iota(f)\circ y$ for some morphism $f:c'\to c''$.

Proof.
1. Apply `Envelope.exists_natTrans_isTest_and_factors` to the one-element family $\{B\}$. It gives a functor $E$ on rings, each of whose values is a test ring, and a transformation $\eta$ such that every ring map from $B$ to a test ring factors through $\eta_B:B\to E(B)$.
2. Make $E(B)$ an $A$-algebra via $A\to B\xrightarrow{\eta_B}E(B)$. Let $c'$ be this test and $y=\eta_B$ (an $A$-algebra map).
3. For a test $c''$ and $\varphi:B\to c''$, write $\varphi=\psi\circ\eta_B$ with $\psi:E(B)\to c''$. Then $\psi$ is an $A$-algebra map because $\varphi$ is. So $\varphi=\iota(\psi)\circ y$.

## D9. `New.Variety.isAffinelyCovered_projLinePow` (theorem)

Hypotheses: an index type $J:\mathrm{Type}$ (and $A$ implicit). Conclusion: the functor on $A$-algebras sending $B$ to $\mathrm{projLinePow}\,J$ of the underlying ring, i.e. $B\mapsto(\mathbb P^1(B))^J$, is `IsAffinelyCovered` along the inclusion of tests over $A$ into $A$-algebras. This means it is separated and, for some algebra $B_0$ and point $y_0$, every point over every test is a pullback of $y_0$.

Proof.
1. Separatedness: the diagonal-closedness of `isProperOver_projLinePow J` gives, for $x,y$, an ideal $I$ with the characterising property. It is transported along the forgetful functor from $A$-algebras to rings.
2. Cover: take $B_0=A[X_{\mathrm{inl}\,i},X_{\mathrm{inr}\,i}:i\in J]$ and the point $y_0$ whose $i$-th coordinate is the class of the pair $(X_{\mathrm{inl}\,i},X_{\mathrm{inr}\,i})$.
3. For a test $c$ and a point $x$, send $X_{\mathrm{inl}\,i},X_{\mathrm{inr}\,i}$ to the two components of a chosen representative of $x_i$, giving an $A$-algebra map $\psi:B_0\to c$. It carries $y_0$ to $x$ coordinatewise.

## D10. `New.Variety.isDetectedAtPoints_projLine` (theorem)

Hypothesis: `InvertsPrime A ℓ`. Conclusion: the functor on tests over $A$ given by $c\mapsto\mathbb P^1(c)$ (via `testOfPoint A projLine`), with coefficients the locally constant $\mathbb Z/\ell$-valued functions along that same functor, is detected at points (`IsDetectedAtPoints`).

Proof.
1. Let $p:\mathrm{projLinePow}\,\mathrm{Unit}\to h_{\mathbb Z}$ be the structure map; it is proper by `isProperOver_projLinePow Unit`.
2. Identify $\mathrm{projLinePow}\,\mathrm{Unit}\cong\mathrm{projLine}$ by the natural bijection of $\mathrm{Unit}\to X$ with $X$.
3. The square whose horizontal maps are the inverse isomorphism and whose vertical maps are identities is a pullback. By `IsProperOver.of_isPullback` (with $\psi=\mathrm{id}$), the composite $\mathrm{iso}^{-1}\gg p$ is proper.
4. Let $I$ be the ideal family which is $0$ everywhere on the elements of $\mathrm{projLine}\times\mathrm{Spec}A$. Its pulled-back bottom locus is everything, so it is dense (`IsCohomDense.of_top_le`).
5. Apply `IdealFamily.isDetectedAtPoints_of_proper` with the identity natural transformation as $\beta$; it is bijective at every object.

---

## D11. `New.Variety.TotalH.bijective_of_two_triangles` (theorem)

Setting: five additive groups $K,P,I,W,B$ (any universes), and maps
- $a:B\to W$ (a plain function), $b:W\to I$, $c:I\to B$, $d:I\to P$, $f:K\to I$ additive homomorphisms, $e:P\to K$ (a plain function).

"Exact$(u,v)$" means $v(y)=0\iff y\in\mathrm{range}\,u$.

Hypotheses:
- (first triangle) Exact$(a,b)$, Exact$(b,c)$, Exact$(c,a)$;
- (second triangle) Exact$(d,e)$, Exact$(e,f)$, Exact$(f,d)$;
- $d\circ b$ is bijective.

Conclusion: $c\circ f$ is bijective.

Proof.
1. $e\equiv0$. Every $p\in P$ is $d(b(w))$ by surjectivity of $d\circ b$, and Exact$(d,e)$ gives $e(d(b w))=0$.
2. Injectivity of $c\circ f$. Suppose $c(fx)=0$.
   - By Exact$(b,c)$, $fx=bw$ for some $w$.
   - By Exact$(f,d)$, $d(fx)=0$, so $d(bw)=0$, so $w=0$ by injectivity of $d\circ b$.
   - Then $fx=0$, so by Exact$(e,f)$, $x=e(p)$ for some $p$, hence $x=0$ by step 1.
3. Surjectivity. Let $y\in B$.
   - By Exact$(a,b)$, $b(a(y))=0$, so $d(b(a y))=0$, hence $a(y)=0$ by injectivity.
   - By Exact$(c,a)$, $y=c(r)$ for some $r\in I$.
   - Choose $w$ with $d(bw)=d(r)$. Then $d(r-bw)=0$, so $r-bw=f(x)$ by Exact$(f,d)$.
   - Then $c(fx)=c(r)-c(bw)=y$, since $c\circ b=0$ by Exact$(b,c)$.

## D12. `New.Variety.IsTodaCancellation` (structure, a `Prop`)

Parameters.
- Implicit: functors $X,Y,B,K:\mathrm{AbFunctor}\,C$, together with the ambient $W',W,Z_0$.
- Explicit, in order: $i:W'\to W$; $\delta:W\to W$; $q:W\to X$; a class $\eta\in H^2(X,Y)$; $\varepsilon:Z_0\to Y$; $j:B\to X$; $y:Z_0\to K$; $\omega\in\mathrm{TotalH}(B,K)$.

Fields, in order:
1. `exists_lift`. For all $Q,R:\mathrm{AbFunctor}\,C$ and maps $g:W\to Q$, $r:Q\to R$, $s:X\to R$ with $i\gg g=0$, $\delta\gg g=0$ and $g\gg r=q\gg s$, there is $t:B\to Q$ with $t\gg r=j\gg s$.
2. `pullback_eq`. Let $E:\mathrm{Type}\,1$ be a category with morphisms in $\mathrm{Type}$, let $\Phi:\mathrm{AbFunctor}\,C\to\mathrm{AbFunctor}\,E$ be an exact functor, and let $F:\mathrm{AbFunctor}\,E$ be such that $H^n(\Phi(\mathrm{coker}\,i),F)$ is a subsingleton for every $n$. Let $m\in\mathrm{TotalH}(\Phi Y,F)$ and $s\in\mathrm{TotalH}(\Phi K,F)$. Suppose
   $$(\Phi j)^{*}\big(\Phi(\eta)\cdot m\big)=\Phi(\omega)\cdot s,$$
   where $(\Phi j)^{*}$ is `pullbackAlong` and $\cdot$ is `comp`. Then $(\Phi\varepsilon)^{*}m=(\Phi y)^{*}s$.
3. `surjective`. For such $\Phi$ and $F$ with the same acyclicity assumption, the map $s\mapsto\Phi(\omega)\cdot s$, $\mathrm{TotalH}(\Phi K,F)\to\mathrm{TotalH}(\Phi B,F)$, is surjective.

## D13. `New.Variety.IsTodaCancellation.pullbackAlong_comp_map_eq` (theorem)

Hypotheses:
- a structure `IsTodaCancellation i δ q η ε j y ω`;
- an exact functor $\Phi:\mathrm{AbFunctor}\,C\to\mathrm{AbFunctor}\,E$;
- $F,N:\mathrm{AbFunctor}\,E$, with $H^n(\Phi(\mathrm{coker}\,i),F)$ a subsingleton for all $n$;
- $\tau:N\to\Phi Z_0$, $m\in\mathrm{TotalH}(\Phi Y,F)$, $s\in\mathrm{TotalH}(\Phi K,F)$, and the equation $(\Phi j)^{*}(\Phi\eta\cdot m)=\Phi\omega\cdot s$.

Conclusion: $(\tau\gg\Phi\varepsilon)^{*}m=(\tau\gg\Phi y)^{*}s$.

Proof: split each pullback of a composite into two pullbacks (`pullbackAlong_pullbackAlong`), then apply the `pullback_eq` field.

## D14. `New.Variety.isCohomEquiv_pushout_desc` (theorem)

Hypotheses:
- a monomorphism $i:W'\to W$, endomorphisms $\delta':W'\to W'$ and $\delta:W\to W$, with $\delta'\gg i=i\gg\delta$;
- an exact functor $\Phi:\mathrm{AbFunctor}\,C\to\mathrm{AbFunctor}\,E$ and $F:\mathrm{AbFunctor}\,E$ such that $H^n(\Phi(\mathrm{coker}\,i),F)$ is a subsingleton for all $n$.

Conclusion: $\Phi$ of the map $\mathrm{pushout}(\delta',i)\to W$ induced by $i$ and $\delta$ is a cohomological equivalence for $F$.

Proof.
1. For any mono $g$ with $\Phi(\mathrm{coker}\,g)$ acyclic for $F$, $\Phi g$ is a cohomological equivalence. This follows from `isCohomEquiv_iff_subsingleton` applied to the short exact sequence $0\to\mathrm{src}\to\mathrm{tgt}\to\mathrm{coker}\to0$ mapped by $\Phi$.
2. The pushout square is a pushout. The induced map from $\mathrm{coker}\,i$ to $\mathrm{coker}$ of the pushout inclusion $\mathrm{inl}$ is an isomorphism (`isIso_cokernel_map_of_isPushout`).
3. Hence $\Phi(\mathrm{coker}\,\mathrm{inl})$ is also acyclic, using surjectivity of $H^k$ along $\Phi$ of the inverse isomorphism. By step 1, $\Phi(\mathrm{inl})$ is a cohomological equivalence.
4. The composite $\mathrm{inl}\gg\mathrm{desc}$ equals $i$, and $\Phi i$ is an equivalence by step 1. So `IsCohomEquiv.comp_iff` shows that $\Phi(\mathrm{desc})$ is one.

## D15. `New.Variety.exists_isTodaCancellation` (theorem)

Hypotheses, in order:
- a monomorphism $i:W'\to W$; $\delta':W'\to W'$, $\delta:W\to W$ with $\delta'\gg i=i\gg\delta$;
- $z:Z_0\to W$ with $z\gg\delta=0$;
- $S$ and $T$ short exact (the short complexes of the Setting);
- maps $f:W\to S.X_2$, $\alpha:W'\to T.X_2$, $\kappa:W\to T.X_1$, $n:S.X_1\to T.X_3$, $\alpha_1:W'\to S.X_1$;
- $\alpha_1\gg S.f=i\gg f$; $\delta\gg f=0$; $\delta'\gg\alpha=i\gg\kappa\gg T.f$; $\alpha_1\gg n=\alpha\gg T.g$.

Conclusion: there exist $B,K:\mathrm{AbFunctor}\,C$, $j:B\to S.X_3$, $y:Z_0\to K$ and $\omega\in\mathrm{TotalH}(B,K)$ such that the structure `IsTodaCancellation` holds with data
- $i$ and $\delta$ as given;
- $q=f\gg S.g$;
- $\eta=$ the composite (Yoneda product) of the extension class of $S$ in $H^1(S.X_3,S.X_1)$ with the pullback along $n$ of the extension class of $T$ in $H^1(T.X_3,T.X_1)$, giving a class in $H^2(S.X_3,T.X_1)$;
- $\varepsilon=z\gg\kappa$;
- $j,y,\omega$ as produced.

Proof.
1. Let $\sigma:\mathrm{pushout}(\delta',i)\to W$ be the map induced by $i,\delta$. Let $\iota:\mathrm{coim}\,\sigma\to W$ be the canonical mono, and let $\pi:\mathrm{pushout}\to\mathrm{coim}\,\sigma$ be the canonical epi.
2. Two short exact sequences arise.
   - $c_1$: $\mathrm{coim}\,\sigma\xrightarrow{\iota}W\to\mathrm{coker}\,\iota$.
   - $c_2$: $\ker\sigma\to\mathrm{pushout}\xrightarrow{\pi}\mathrm{coim}\,\sigma$.
3. Put $B=\mathrm{coker}\,\iota$, $K=\ker\sigma$, and $\omega=c_1.\mathrm{extClass}\cdot c_2.\mathrm{extClass}$ (a product of two degree-1 classes, viewed in $\mathrm{TotalH}(B,K)$).
4. Since $S.f$ and $T.f$ are monos, a square-lifting argument produces $\beta:\mathrm{coim}\,\sigma\to S.X_1$ with $\pi\gg\beta=\mathrm{desc}(\alpha_1,0)$ and $\beta\gg S.f=\iota\gg f$.
5. Let $j:\mathrm{coker}\,\iota\to S.X_3$ be induced by $f\gg S.g$ (well defined because $\iota\gg f\gg S.g=0$).
6. Let $\tau=\mathrm{desc}(\alpha,\kappa\gg T.f):\mathrm{pushout}\to T.X_2$. Then $\tau\gg T.g=\pi\gg\beta\gg n$.
7. By exactness of $T$ at $T.X_2$, lift $u:\ker\sigma\to T.X_1$ with $u\gg T.f=\ker\iota\gg\tau$.
8. Let $y:Z_0\to\ker\sigma$ be the lift of $z\gg\mathrm{inr}$. Then $y\gg u=z\gg\kappa$.
9. Naturality of extension classes (`extClass_naturality`) gives two relations.
   - $c_1.\mathrm{extClass}\cdot\mathrm{mk}_0(\beta)=\mathrm{mk}_0(j)\cdot S.\mathrm{extClass}$.
   - $c_2.\mathrm{extClass}\cdot\mathrm{mk}_0(u)=\mathrm{mk}_0(\beta\gg n)\cdot T.\mathrm{extClass}$.
10. Bijectivity claim. For every exact $\Phi$ and acyclic $F$, the map $s\mapsto\Phi(\omega)\cdot s$ is bijective.
    - The composite of pullbacks along $\Phi\pi$ and $\Phi\iota$ is the pullback along $\Phi\sigma$ (using $\pi\gg\iota=\sigma$, `Abelian.coimage.fac`). It is bijective by D14.
    - Apply D11 to the exact triangles (`exact_triangle`) of $\Phi c_1$ and $\Phi c_2$, with this composite in the role of $d\circ b$.
    - Unfold with `map_comp_assoc` and `Ext.mapExactFunctor_extClass`.
11. Class identity. Using step 9 and associativity, $\omega\cdot\mathrm{homClass}(u)=\mathrm{homClass}(j)\cdot\eta$.
12. The three fields.
    - `exists_lift`. Given $g$ with $i\gg g=0$ and $\delta\gg g=0$, one gets $\iota\gg g=0$ by a coequalizer argument on the pushout. So $g$ factors through $\mathrm{coker}\,\iota$, and the factorisation gives $t$ satisfying the required identity (using $j$).
    - `pullback_eq`. Apply $\Phi$ to the identity of step 11. By `comp_assoc_of_sq` and injectivity from step 10, $(\Phi u)^{*}m=s$. Then use $y\gg u=z\gg\kappa$.
    - `surjective`. This is the surjectivity of step 10.

## D16. `New.Variety.TorsionCoeff.sliceEquiv_mulClass` (theorem)

Hypotheses: $M:\mathrm{TorsionCoeff}\,g$, $S$ with flat values, and $v\in\mathrm{TotalH}(S,M.\mathrm{functor})$.

Conclusion. Let $\pi=\mathrm{elementsProj}(\mathrm{projLineAlong}\,g)$ be the projection from the category of elements of the projective line over the tests of $g$. Let $\eta_g$ denote the total class of `etaClass g`. Then
$$\mathrm{sliceEquiv}\big(M.\mathrm{mulClass}(\eta_g)(v)\big)=\big(\pi^{*}v\big)\cdot M.\mathrm{cupClass},$$
where $\pi^{*}v$ is the image of $v$ under restriction along $\pi$.

Proof.
1. Restriction along $\pi$ of $M.\mathrm{mulClass}(\eta_g)(v)$ equals $M.\mathrm{onElements}.\mathrm{mulClass}(\eta_{\pi g})(\pi^{*}v)$. This uses `mulClass_naturality` with the identity class as $T$, together with `map_restrictAlong_etaClass` and the fact that taking the product with the identity class of $M.\mathrm{functor}$ is the plain restriction (`comp_id`).
2. By definition, `sliceEquiv` is the restriction along $\pi$ followed by pullback along $\mathrm{tensorPoint}$ of the free-abelian-group map of the tautological section.
3. Apply `mulClass_eq_comp_etaAt` to the pulled-back class: the result is the product of $\pi^{*}v$ with the class `etaAt` at the tautological section, which by definition is $M.\mathrm{cupClass}$.

## D17. `New.Variety.etaAt_swap` (theorem)

Hypotheses:
- a theory $\Theta$ along $g$ and $x\in\mathrm{TotalH}\big(S\otimes\mathbb Z[\mathrm{projLineAlong}\,g],\Theta.\mathrm{functor}\big)$;
- `h_inf`: the pullback of $x$ along $\mathrm{tensorPoint}$ of the free-abelian-group map of $\mathrm{basePt}\,g$ vanishes;
- two sections $q,r$ of $\mathrm{projLineAlong}\,g$.

Conclusion. Write $t_q=\mathrm{tensorPoint}(\mathrm{freeAbSectionMap}\,q)$ for $S\to S\otimes\mathbb Z[\mathrm{projLineAlong}\,g]$, and $\mathrm{etaAt}(q)$ for the total class of $\Theta.\mathrm{etaAt}$ at $\mathrm{freeAbSectionMap}\,q$. Then
$$(t_q^{*}x)\cdot\mathrm{etaAt}(r)=(t_r^{*}x)\cdot\mathrm{etaAt}(q).$$

Proof. Let $o(q,r)=(t_q^{*}x)\cdot\mathrm{etaAt}(r)$.
1. First prove $o(q,q)+o(q,r)=o(r,q)+o(r,r)$.
   - By `exists_etaClass_supported_diagonal`, there are an ideal family $J$ and a class $\xi$ with: $q_c=r_c$ whenever $J_c=0$, and the pullback of $\xi$ along the projection to $\mathbb Z[\mathrm{pt}]/\mathbb Z[\text{top locus of }J]$ equals the pullback of $\eta$ along $\mathrm{freeAbSectionMap}\,q+\mathrm{freeAbSectionMap}\,r$.
   - For every section $a$ with $t_a=t_r$ at all $c$ having $J_c=0$, the sum $o(a,q)+o(a,r)$ equals one fixed expression: a pullback along $\mathrm{tensorPoint}$ of the quotient map, of a pullback of $\Theta.\mathrm{mulClass}(\xi)\,x$. This uses `Theory.mulClass_congr_of_eq_on_zeros` and `mulClass_eq_comp_etaAt`.
   - Apply this with $a=r$ (trivially) and with $a=q$ (the hypothesis holds because $q_c=r_c$ where $J_c=0$, so the two tensor points agree there). Equating gives the relation.
2. $o(q,q)=0$ for every $q$.
   - By `comp_etaAt_basePt`, $o(q,\mathrm{base})=0$.
   - Also $o(\mathrm{base},r)=0$ for every $r$, because $t_{\mathrm{base}}^{*}x=0$ by `h_inf`.
   - Apply step 1 with $r=\mathrm{base}$.
3. Substituting $o(q,q)=0=o(r,r)$ into step 1 gives the claim.

## D18. `New.Variety.isLerayHirschBasis_lineBasis_of_injective` (theorem)

Hypotheses (write $\pi=\mathrm{elementsProj}(\mathrm{projLineAlong}\,g)$ and $L=\mathbb Z[\mathrm{projLineAlong}\,g]$):
- `h_inj`: the map $v\mapsto\Theta.\mathrm{mulClass}(\eta_g)(v)$ from $\mathrm{TotalH}(S,\Theta.\mathrm{functor})$ to $\mathrm{TotalH}(S\otimes L,\Theta.\mathrm{functor})$ is injective.
- `h_image`: for every $x\in\mathrm{TotalH}(S\otimes L,\Theta.\mathrm{functor})$, if
  $$\Theta.\mathrm{onElements}.\mathrm{mulClass}(\eta_{\pi g})\big(\mathrm{sliceEquiv}\,x\big)=(\pi^{*}x)\cdot\Theta.\mathrm{cupClass},$$
  then $x$ lies in the image of $\Theta.\mathrm{mulClass}(\eta_g)$.

Conclusion: the classes $\Theta.\mathrm{lineBasis}$ (indexed by $\mathrm{Bool}$; $1$ in degree $0$ and $\eta$ in degree $2$) satisfy the Leray–Hirsch property at $S$.

Proof.
1. Let $\mathrm{at}_\infty$ be pullback along $\mathrm{tensorPoint}$ of the free-abelian-group map of $\mathrm{basePt}\,g$. Let $\mathrm{pull}=\mathrm{sliceEquiv}^{-1}\circ\pi^{*}$.
2. Exactness in the middle of $\Theta.\mathrm{mulClass}(\eta_g)$ followed by $\mathrm{at}_\infty$.
   - The composite is zero, by `mulClass_eq_comp_etaAt` and `comp_etaAt_basePt`.
   - For the range, if $\mathrm{at}_\infty x=0$, apply `h_image`. Its hypothesis is an equality in the elements category, which is checked after applying the injective `sliceEquiv`, as follows.
3. Let $\pi_1=\pi$ and $\pi_2=\mathrm{elementsProj}(\mathrm{projLineAlong}(\pi_1 g))$. Let $a$, $b$ be the two canonical sections of the projective line along $\pi_2\pi_1g$. Let $x'$ be the double restriction of $x$.
4. $x'$ satisfies the vanishing hypothesis of D17 (from $\mathrm{at}_\infty x=0$ and `map_pullbackAlong`). Then a chain of equalities combines `sliceEquiv_mulClass` for $\Theta.\mathrm{onElements}$, `map_pullbackAlong`, D17 for $\Theta.\mathrm{onElements}.\mathrm{onElements}$ (swapping $a$ and $b$), `comp_assoc`, and `map_etaAt_onElements`. It yields exactly the required equality.
5. Splitting.
   - Let $r$ be restriction along the section functor $\mathrm{sectionLift}(\mathrm{id},\mathrm{basePt}\,g)$.
   - Then $r(\pi^{*}x)=x$ (by `map_map` and `map_id`), $r(\mathrm{sliceEquiv}\,x)=\mathrm{at}_\infty x$, and $\mathrm{at}_\infty(\mathrm{pull}\,x)=x$.
6. Thus the exact sequence has injective first map and a section for the last map, so it splits (`Exact.splitSurjectiveEquiv`). This gives a $\mathbb Z$-linear equivalence $\mathrm{TotalH}(S,\Theta.\mathrm{functor})^2\simeq\mathrm{TotalH}(S\otimes L,\Theta.\mathrm{functor})$.
7. Identify finitely supported families indexed by $\mathrm{Bool}$ with pairs. The Leray–Hirsch map for $\Theta.\mathrm{lineBasis}$ corresponds, via $\mathrm{sliceEquiv}$ (bijective), to this splitting equivalence up to the order of the two summands. Unfolding `lerayHirsch`, `lineBasis`, `sliceEquiv_mulClass` and commutativity of addition gives commutativity of the comparison square, and `Comparison.bijective_iff_of_comm_sq` concludes.

## D19. `New.Variety.hasLineFormula_of_isTodaCancellation` (theorem)

Hypotheses (with $\Theta$ the theory of the Setting):
- implicit objects $B,K$, $i:W'\to W$, $\delta:W\to W$, $q:W\to\mathbb Z[\mathrm{projLineAlong}\,g]$, $j:B\to\mathbb Z[\mathrm{projLineAlong}\,g]$, $y:\mathbb Z[\mathrm{pt}]\to K$, $\omega\in\mathrm{TotalH}(B,K)$;
- a Toda cancellation for the data $i,\delta,q$, the class `etaClass g`, the section `tateGen g` (in the role of $\varepsilon$), and $j,y,\omega$;
- for every $S$ with flat values and every $n$, $H^n(S\otimes\mathrm{coker}\,i,\Theta.\mathrm{functor})$ is a subsingleton.

Conclusion: `Θ.HasLineFormula`, i.e. the Leray–Hirsch property for $\Theta.\mathrm{lineBasis}$ at every $S$.

Proof. By `isLerayHirschBasis_of_reprBy` it suffices to treat $S=\mathbb Z[h_c]$. Then apply D18, which needs two things.

*Injectivity.*
1. Suppose $\Theta.\mathrm{mulClass}(\eta_g)(v)=0$. Put $\Phi=\mathrm{abTensor}(\mathbb Z[h_c])$ and $m=(\text{tensor-with-}v\text{ map})\cdot\Theta.\mathrm{tateAction}$, i.e. $m=\mathrm{map}(\mathrm{abTensor.flip}\ -)(v)\cdot\Theta.\mathrm{tateAction}$.
2. The hypothesis of `pullback_eq` holds with $s=0$. By D13 with $\tau=\mathrm{tensorPoint}(\mathrm{id})$, the pullback of $m$ along $\mathrm{tensorPoint}(\mathrm{tateGen})$ is zero.
3. By `pullbackAlong_tensorPoint_comp_tateAction`, that pullback equals $v$. So $v=0$.

*Range condition (`h_image`).* Let $x$ satisfy the hypothesis.
1. By the `surjective` field at $\Phi=\mathrm{abTensor}\,S$ (with acyclicity from the hypothesis for $S$), choose $w$ with $\Phi(\omega)\cdot w=(\Phi j)^{*}x$.
2. Claim: $x=\Theta.\mathrm{mulClass}(\eta_g)\big(\mathrm{tensorPoint}(y)^{*}w\big)$. Since `sliceEquiv` is injective, verify the claim after applying it, over the category of elements with $\Phi'=\mathrm{restrictAlong}\,\pi\gg\mathrm{abTensor}(\pi^{*}S)$.
3. Define $m=\mathrm{map}(\mathrm{abTensor.flip}(\mathrm{tateModule}(\pi g)))(\mathrm{sliceEquiv}\,x)\cdot\Theta.\mathrm{onElements}.\mathrm{tateAction}$ and $s=(\pi^{*}w)\cdot\Theta.\mathrm{cupClass}$.
4. The hypothesis of `pullback_eq` for these holds. The proof uses `map_restrictAlong_etaClass`, the hypothesis on $x$, and the restricted version of the defining relation of $w$.
5. Acyclicity of $\Phi'(\mathrm{coker}\,i)$ for $\Theta.\mathrm{onElements}.\mathrm{functor}$.
   - A natural isomorphism interchanges tensor factors: $(S\otimes L)\otimes\mathrm{coker}\,i\cong(S\otimes\mathrm{coker}\,i)\otimes L$.
   - The hypothesis for $S\otimes L$ makes the first side acyclic. Via this isomorphism and `sliceEquiv`, the total group is a subsingleton, hence so is each $H^n$ (the direct-sum summands inject).
6. A calculation chain finishes. First rewrite with `sliceEquiv_mulClass`, `map_pullbackAlong` and `comp_assoc`. Then use D13 to replace $y$ by $\mathrm{tateGen}$. Finally apply `pullbackAlong_tensorPoint_comp_tateAction` for $\Theta.\mathrm{onElements}$. The result is $\mathrm{sliceEquiv}\,x$.

## D20. `New.Variety.exists_isTodaCancellation_etaClass` (theorem)

Hypotheses: the ambient `InvertsPrime A ℓ` and an algebra structure $A\to\mathbb C_\ell$. Let $G=\mathrm{genericTestOver}\,A$, the functor from $\ell$-adic tests to tests over $A$ sending a test with ring $R$ to $R[1/\ell]$. The objects `twoDiscs`, `gluing`, `tiltPointsSum pointOrTorus`, `origin` of `PerfectLine` are taken at the default parameter (the identity endofunctor).

Conclusion: there exist
- $\delta:\mathbb Z[\mathrm{twoDiscs}]\to\mathbb Z[\mathrm{twoDiscs}]$;
- $q:\mathbb Z[\mathrm{twoDiscs}]\to\mathbb Z[\mathrm{projLineAlong}\,G]$;
- $B,K:\mathrm{AbFunctor}\,\mathrm{PadicTest}$ and $j:B\to\mathbb Z[\mathrm{projLineAlong}\,G]$;
- $y:\mathbb Z[\mathrm{pt}]\to K$ and $\omega\in\mathrm{TotalH}(B,K)$,

such that these data form a Toda cancellation (D12) with:
- $W'=\mathbb Z[\mathrm{tiltPointsSum}\ \mathrm{pointOrTorus}]$ and $W=\mathbb Z[\mathrm{twoDiscs}]$;
- $i=\mathrm{gluing}$;
- $\eta=\mathrm{etaClass}\,G$ and $\varepsilon=\mathrm{tateGen}\,G$.

Proof. There are two private helper lemmas.

*Helper 1.* There is a multiplicative character $\chi:\mathbb Q\to\mathrm{OFlat}$ whose untilt $\chi(s)^\sharp$, viewed in $\mathbb C_\ell$, equals the image of $\mathrm{compatibleRootsOfUnity}(s)$ under $A\to\mathbb C_\ell$. This follows from `exists_tilt_lift_of_character`, applied to the character $s\mapsto$ image of $\mathrm{compatibleRootsOfUnity}(s)$, which takes the value $1$ at $s=1$ (the first component of the property of `compatibleRootsOfUnity`).

*Helper 2 (the squares lemma).* Suppose given $\chi$ and maps
- $f:\mathbb Z[\mathrm{twoDiscs}]\to X_2$, where $X_2$ is the middle term of the extension of the cocycle $\mathrm{projLine.cocycle}\,G$;
- $\alpha:\mathbb Z[\mathrm{tiltPointsSum}\ \mathrm{pointOrTorus}]\to\mathrm{kummerSeq}(G).X_2$;
- $\kappa:\mathbb Z[\mathrm{twoDiscs}]\to\mathrm{kummerSeq}(G).X_1$ (the Tate module),

satisfying four equations.
- (torus) $\alpha\gg\mathrm{kummerSeq}.g\gg\mathrm{extension}.f=\mathrm{gluing}\gg f$;
- (disc) $\mathrm{oneSub}(\mathrm{discTwist}\ \chi)\gg f=0$;
- (kummer) $\mathrm{oneSub}(\mathrm{pointOrTorusTwist}\ \chi)\gg\alpha=\mathrm{gluing}\gg\kappa\gg\mathrm{kummerSeq}.f$;
- (generator) $\mathrm{origin}\langle\mathrm{true}\rangle\gg\kappa=\mathrm{tateGen}\,G$.

Then the conclusion of D20 holds with $\delta=\mathrm{oneSub}(\mathrm{discTwist}\ \chi)$ and $q=f\gg\mathrm{extension}.g$.

Proof of Helper 2.
- Apply D15 with $S$ the cocycle extension (short exact by `Cocycle.shortExact_extension`) and $T=\mathrm{kummerSeq}(G)$ (short exact by `shortExact_kummerSeq`). Take $i=\mathrm{gluing}$, $\delta'=\mathrm{oneSub}(\mathrm{pointOrTorusTwist}\ \chi)$, $\delta=\mathrm{oneSub}(\mathrm{discTwist}\ \chi)$, $z=\mathrm{origin}\langle\mathrm{true}\rangle$, $n=\mathrm{id}$, $\alpha_1=\alpha\gg\mathrm{kummerSeq}.g$.
- The commutation hypothesis is `oneSub_comp_gluing`, and $z\gg\delta=0$ follows from `discTwist_comp_evalZero`.
- The class produced by D15 is $S.\mathrm{extClass}\cdot H.\mathrm{map}(\mathrm{id})(T.\mathrm{extClass})$, which equals $\mathrm{etaClass}\,G$ by `H.map_id` and the definition of `etaClass`. Also $z\gg\kappa=\mathrm{tateGen}\,G$ by the generator equation.

*Main construction.* Choose $\chi$ by Helper 1. Write $R=\mathrm{ringOf}\,G$.
1. For each ring $B$ and $x\in B\times B$, choose a unit $\varepsilon$ with $(1+x_1x_2,x_2)=\varepsilon\cdot\mathrm{unimodularRow}[x]$ (`exists_unit_smul_unimodularRow`). Set $F_c(x)=(\varepsilon,[x])\in X_2(c)$, where $X_2(c)=\mathrm{Gm}$-units times free abelian group on the line points.
2. $F$ is natural in $c$, by `add_rowUnit_eq`.
3. Let $\rho_c:\mathrm{tilt}(c)\to c.\mathrm{GenericRing}$ be the Teichmüller map followed by the algebra map. It is natural in $c$ (`untilt_tiltMap`), and $\rho_c(\mathrm{algebraMap}\ s)=\mathrm{genericStructureMap}(s^\sharp)$.
4. Define $f$ via `freeAb.desc`. On the generator $(b,y)$ of $\mathbb Z[\mathrm{twoDiscs}]$, put $X=\rho_c(y(T^1))$. Then $f=F_c(0,0)-F_c(X-1,1)$ if $b$ is the first disc, and $f=F_c(0,0)-F_c(0,X)$ if it is the second.
5. For $t$ in the torus summand, let $\mathrm{pow}_c(t)$ be the homomorphism $\mathbb Q\to$ units, $s\mapsto\rho_c(t(T^s))$. Put $\alpha=\mathrm{projFirst}\gg\mathrm{desc}(\mathrm{pow})$ and $\kappa=\mathrm{projFirst}\gg\mathbb Z[\mathrm{toUnit}]\gg\mathrm{tateGen}$.
6. The generator equation holds immediately.
7. The torus equation is checked on generators.
   - For the point summand, both sides vanish.
   - For the torus summand, set $X=\rho(y(T))$ and $X'=\rho(y(T^{-1}))$. The rows of $v+F(0,X')$ and of $F(X-1,1)$ are unit multiples of the unimodular rows of the same point. `eq_and_eq_of_smul_unimodularRow_eq` forces the units and the points to be equal.
8. The disc and kummer equations are checked on generators using the properties of $\chi$.
   - Disc: simplify using the formula for $\rho_c$ on constants, the choice of $\chi$, and $\mathrm{compatibleRootsOfUnity}(1)=1$.
   - Kummer, torus summand: $\rho_c$ of the character-twisted element equals the root-of-unity factor times $\rho_c$ of the original element. This uses the formula for the lift of a character, the choice of $\chi$, and $\rho_c$ on constants.
9. Apply Helper 2.

## D21. `New.Variety.hasLineFormula_tiltTheory` (theorem)

Hypotheses: an $\mathrm{OFlat}$-module $M$; an algebra structure $A\to\mathbb C_\ell$ (with `InvertsPrime A ℓ` ambient); and the acyclicity hypothesis `IsAcyclicOnPerfect` for the coefficient $\mathrm{moduleCoeff}(\mathrm{tensorCoeff}\,M)$.

Conclusion: the theory $\mathrm{tiltTheory}\,A\,M$ has the line formula (`HasLineFormula`).

Proof.
1. Obtain the Toda cancellation data $\delta,q,B,K,j,y,\omega$ from D20.
2. Let $\Theta=\mathrm{tiltTheory}\,A\,M$. Its coefficient functor is the tilt followed by $\mathrm{moduleCoeff}(\mathrm{tensorCoeff}\,M)$.
3. For $S$ with flat values and every $n$, $H^n(S\otimes\mathrm{coker}(\mathrm{gluing}),\Theta.\mathrm{functor})$ is a subsingleton. This follows from `subsingleton_H_cokernel_gluing`. Its hypothesis, that for every test $c$ the map $\mathrm{gluing}$ at $\mathrm{tensorLeft}(\mathrm{tilt}\,c)$ is a cohomological equivalence for $\Theta.\mathrm{functor}$, is supplied by the third component of `isCohomEquiv_gluing_tilt c`.
4. Apply D19 with the data of step 1 and the acyclicity of step 3.
