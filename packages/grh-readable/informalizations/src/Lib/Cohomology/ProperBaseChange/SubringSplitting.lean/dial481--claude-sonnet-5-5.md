---
module: "src/Lib/Cohomology/ProperBaseChange/SubringSplitting.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6ff81d9210632b0cf4215ebcce60d299753d796d975be3ec573fa0051e0c3572", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 37, "undecided": 19, "verified": 9, "wrong": 9}
---

# Setting

The module lives in the section `SubringSplitting`, inside the namespace `New.Variety`. The following namespaces are open: `CategoryTheory`, `CommRingCat`, `Subring`, `Ideal.Quotient`, `IsLocalization`, `Away`, `PrimeSpectrum`, `Fact`, `LocallyConstant`, `IsLocalRing`, `Ideal`, `LocalSubring`.

Ambient variables:
- $\ell\in\mathbb N$ is implicit, with the instance `ThePrime ℓ`.
- $K$ is a field. It lies in `Type`, not in an arbitrary universe.
- $S,T,U$ are implicit subrings of $K$.
- `h : Fact (S ≤ T)` is an instance variable.
- $D$ is an implicit commutative ring object (`CommRingCat`, used at universe $0$, as `locConstSpec` requires).
- $J$ is an explicit ideal of $D$.
- $\gamma : D\to K$ is an explicit ring homomorphism.

A declaration only takes the variables it mentions. Several lemmas rebind some of them, for example writing `{γ}` implicitly or `{ℓ}` explicitly. Nothing is marked noncomputable.

The set `absIntegrallyClosedSubrings γ` (D1) is used as a type. It carries the order induced from the order on `Subring K`, so it is a preorder and hence a thin category. The notation $B.\mathrm{val}$ denotes the underlying subring of $K$. $B\le B'$ means $B.\mathrm{val}\le B'.\mathrm{val}$, and $B<B'$ is the strict version.

Throughout, `locConstSpec ⟨ZMod ℓ⟩` is the functor sending a ring $A$ to the group of locally constant functions $\operatorname{Spec}A\to\mathbb Z/\ell$. On morphisms it pulls back along `PrimeSpectrum.comap`.

Right after D13 the module declares a local (unnamed) instance. If $K$ is algebraically closed and $S$ is absolutely integrally closed, then $S$ is integrally closed in $K$. It is proved from injectivity of $S\to K$ and `mem_range_of_isIntegralElem`.

---

## D1. `New.Variety.absIntegrallyClosedSubrings`

Parameters: $K$ a field (implicit, in `Type`), $D$ (implicit), and $\gamma : D\to+*K$ (explicit). It is a definition of a `Set (Subring K)`:
$$\{B\subseteq K \text{ subring} : \gamma(D)\le B \ \wedge\ \text{IsAbsIntegrallyClosed}(B)\}.$$

## D2. `New.Variety.absIntegrallyClosedSubrings.range_le`

For $B\in$ `absIntegrallyClosedSubrings γ` (with $\gamma$ implicit), $\gamma.\mathrm{range}\le B.\mathrm{val}$. The proof is the first component of the membership proof.

## D3. `New.Variety.absIntegrallyClosedSubrings.isAbsIntegrallyClosed`

For $B\in$ `absIntegrallyClosedSubrings γ`, `IsAbsIntegrallyClosed B.val` holds. The proof is the second component of the membership proof.

## D4. `New.Variety.absIntegrallyClosedSubrings.toRingHom`

For $B\in$ `absIntegrallyClosedSubrings γ` it is the ring homomorphism $D\to B.\mathrm{val}$ obtained by restricting the codomain of $\gamma$ to $B.\mathrm{val}$. This is legitimate because $\gamma(D)\le B$ by D2.

## D5. `New.Variety.absIntegrallyClosedSubrings.extendedIdeal`

This is an abbreviation with explicit arguments $J$, $\gamma$, $B$. It is the ideal of $B.\mathrm{val}$ given by the image $J\cdot B$, i.e. `Ideal.map` of $J$ along the codomain-restricted $\gamma$.

## D6. `New.Variety.absIntegrallyClosedSubrings.extendedIdeal_eq_map_toRingHom`

`extendedIdeal J γ B = Ideal.map (toRingHom B) J`. The proof is `rfl`.

## D7. `New.Variety.absIntegrallyClosedSubrings.quotientFunctor`

Arguments: $J$, $\gamma$. It is a functor from the preorder `absIntegrallyClosedSubrings γ` to `CommRingCat`.
- On objects, $B\mapsto B.\mathrm{val}/\text{extendedIdeal}(J,\gamma,B)$.
- On a morphism $l : B\to B'$, it is the quotient map induced by the inclusion $B.\mathrm{val}\hookrightarrow B'.\mathrm{val}$ (from `l.le`). This is well defined because the extended ideal of $B$ maps into that of $B'$, by `map_le_of_le_comap le_comap_map`.

## D8. `New.Variety.absIntegrallyClosedSubrings.quotientFunctor_map_mk`

For $l : B\to B'$ and $x\in B.\mathrm{val}$, the map $(\text{quotientFunctor }J\ \gamma).\mathrm{map}(l)$ sends the class of $x$ modulo the extended ideal of $B$ to the class of the inclusion of $x$ modulo the extended ideal of $B'$. The proof is `rfl`.

## D9. `New.Variety.absIntegrallyClosedSubrings.map_extendedIdeal`

If $B\le B'$ then `Ideal.map (inclusion h_le) (extendedIdeal J γ B) = extendedIdeal J γ B'`. The proof is `Ideal.map_map` applied to $J$.

## D10. `New.Variety.absIntegrallyClosedSubrings.exists_mem_extendedIdeal_dvd`

Hypotheses: `[PreValuationRing D]`, $B$, a ring $E$ in `Type`, a ring homomorphism $\psi:B.\mathrm{val}\to E$, an element $x\in E$, and $x\in \text{map}\ \psi\ (\text{extendedIdeal}\ J\ \gamma\ B)$.

Conclusion: there is $i\in$ extendedIdeal $J\gamma B$ with $\psi(i)\mid x$.

Proof: let $\iota$ be `toRingHom B`. By `Ideal.map_map`, $x\in \text{map}(\psi\circ\iota)\,J$. Apply `exists_map_dvd_of_mem_map` (valid since $D$ is a pre-valuation ring) to get $d\in J$ with $(\psi\circ\iota)(d)\mid x$. Take $i=\iota(d)$, which lies in the extended ideal.

## D11. `New.Variety.absIntegrallyClosedSubrings.isUnit_natCast_of_isUnit`

Implicit $\gamma$ and $\ell\in\mathbb N$. If $(\ell:D)$ is a unit, then for every $B$ the element $(\ell:B.\mathrm{val})$ is a unit. The proof maps the unit through `toRingHom B`.

## D12. `New.Variety.instAlgebraSubtypeMemSubring_lib`

Given `Fact (S ≤ T)`, it is an `Algebra S T` instance whose structure map is the inclusion ring homomorphism $S\to T$.

## D13. `New.Variety.instIsScalarTowerSubtypeMemSubring_lib`

Given `Fact (S ≤ T)`, `Fact (T ≤ U)` and `Fact (S ≤ U)`, it is an instance of `IsScalarTower S T U`. The proof is that the composite of the algebra maps equals the algebra map $S\to U$, definitionally.

## D14. `New.Variety.IsAbsIntegrallyClosed.isLocalization_away`

Hypotheses, in order:
- subrings $S,T\le K$ with `Fact (S ≤ T)`;
- `hS`: $S$ is absolutely integrally closed;
- $x\in S$;
- $y\in K$ with $y\in T$;
- `h_inv`: $x\,y=1$ in $K$;
- `h_min`: for every subring $U$ of $K$ that is absolutely integrally closed, contains $S$ and contains $y$, one has $T\le U$.

Conclusion: `IsLocalization.Away x T`, i.e. $T$ is the localization of $S$ at $x$, using the `Algebra S T` instance.

Proof:
1. $x$ is a unit in $K$ with inverse $y$. So the inclusion $S\to K$ extends to $\varphi:S[1/x]\to K$, with $\varphi(r)=r$ on $S$ and $\varphi(1/x)=y$.
2. The range of $\varphi$ is absolutely integrally closed. Indeed $S[1/x]$ is (by `of_isLocalization`), and a surjective image is (by `of_surjective`).
3. The range contains $S$ and $y$. So `h_min` gives $T\le\varphi.\mathrm{range}$.
4. Verify the localization axioms:
   - $x$ becomes a unit in $T$, with inverse $y$.
   - Every $z\in T$ is $\varphi(u)$ for some $u\in S[1/x]$. Writing $u=r/x^n$ gives $z x^n=r$ with $r\in S$.
   - If two elements of $S$ become equal in $T$, they are equal in $S$ by injectivity of the inclusion, so exponent $0$ works.

## D15. `Subring.isUnit_of_inv_mem`

For a field $F$, a subring $S\le F$, $a\in S$ with $a\ne0$ in $F$ and $a^{-1}\in S$: $a$ is a unit of $S$. The inverse is $a^{-1}$, using `mul_inv_cancel₀`.

## D16. `Subring.exists_notMem_and_inv_notMem_of_not_isUnit`

For a field $F$, a subring $S$, and $b\in S$ with $b$ not a unit and $1-b$ not a unit: there is $t\in F$ with $t\notin S$, $t^{-1}\notin S$ and $b(1-t)=1$ in $F$.

Proof:
1. $b\ne0$ and $1-b\ne0$, since otherwise $1-b$ or $b$ would be a unit.
2. Take $t=1-b^{-1}$. Then $b(1-t)=1$.
3. If $t\in S$, then $b^{-1}=1-t\in S$, so $b$ is a unit by D15, a contradiction.
4. If $t^{-1}\in S$, use the identity $(1-b)^{-1}=1-(1-b^{-1})^{-1}$. It gives $(1-b)^{-1}\in S$, so $1-b$ is a unit by D15, a contradiction.

## D17. `New.Variety.IsAbsIntegrallyClosed.exists_notMem_and_inv_notMem`

Hypotheses: `[IsAlgClosed K]`, `hS`: $S$ absolutely integrally closed, $I$ an ideal of $S$, and `h_not_val`: not every $x\in K$ has $x\in S$ or $x^{-1}\in S$.

Conclusion: there is $t\in K$ with $t\notin S$, $t^{-1}\notin S$, and either
- some $b\in S$ has $b(1-t)=1$ and `IsLineChartCase I b`, or
- `IsAbsIntegrallyClosedLocal S` holds.

Proof, by contradiction (assume neither alternative can be realised for any such $t$):
1. If `IsLineChartCase I b`, then $b$ or $1-b$ is a unit. Otherwise D16 produces $t$ with $b(1-t)=1$, which realises the first alternative.
2. For $r\in I$ there is $\varepsilon\in S$ with $\varepsilon+r\varepsilon^2=1$.
   - By `exists_pow_sub_mul_eq` with $n=2$, $c=1$, choose $\rho\in S$ with $\rho^2-\rho=r$. Then $\rho(\rho-1)=r\in I$, so `IsLineChartCase I ρ` holds by its left disjunct.
   - By step 1, $\rho$ or $1-\rho$ is a unit. Take $\varepsilon$ to be the inverse of $\rho$ or of $1-\rho$ respectively. The relation $\varepsilon+r\varepsilon^2=1$ is checked by explicit linear combinations.
3. Hence $S$ is a local ring: if $a+b=1$ then $b=1-a$, and `IsLineChartCase I a` holds by its right disjunct (step 2). So $a$ or $1-a$ is a unit by step 1. Together with the domain structure inherited from $K$ and `hS`, this gives `IsAbsIntegrallyClosedLocal S`.
4. From `h_not_val`, obtain $t\notin S$ with $t^{-1}\notin S$. The second alternative then holds for it, contradicting the assumption.

## D18. `New.Variety.integralClosureAdjoin`

Arguments (explicit): a subring $S\le K$ and $s\in K$. It is the subring of $K$ consisting of elements integral over the subring $S\sqcup \mathrm{closure}\{s\}$. This is the integral closure of $S\sqcup\mathrm{closure}\{s\}$ in $K$, converted to a subring.

## D19. `New.Variety.integralClosureAdjoin_le_iff`

Hypotheses: $s\in K$ and `[IsIntegrallyClosedIn U K]` for a subring $U$. Conclusion: $\text{integralClosureAdjoin}\ S\ s\le U \iff S\le U\wedge s\in U$.

Proof: use `integralClosure_subring_le_iff`, then `sup_le_iff`, then `Subring.closure_le` and the singleton-subset characterisation.

## D20. `New.Variety.isAbsIntegrallyClosed_integralClosureAdjoin`

Assuming `[IsAlgClosed K]`, for any $S$ and $s$, `integralClosureAdjoin S s` is absolutely integrally closed. The proof unfolds the definition and uses `IsAbsIntegrallyClosed.of_isIntegrallyClosedIn K`. The algebraically closed field $K$ is absolutely integrally closed, and an integral closure in $K$ is integrally closed in $K$.

## D21. `New.Variety.le_integralClosureAdjoin`

Assuming `[IsAlgClosed K]`: $S\le\text{integralClosureAdjoin}\ S\ s$. Proof: by D20 and the local instance, D19 applies with $U=\text{integralClosureAdjoin}\ S\ s$ and `le_rfl`. Take its first component.

## D22. `New.Variety.mem_integralClosureAdjoin`

Assuming `[IsAlgClosed K]`: $s\in\text{integralClosureAdjoin}\ S\ s$. Same proof as D21, taking the second component.

## D23. `New.Variety.IsAbsIntegrallyClosed.isLocalization_away_integralClosureAdjoin`

Hypotheses: `[IsAlgClosed K]`, $S$ absolutely integrally closed (`hS`), $t\in K$, `Fact (S ≤ integralClosureAdjoin S t)`, $b\in S$, and $b(1-t)=1$.

Conclusion: `IsLocalization.Away b (integralClosureAdjoin S t)`.

Proof: apply D14 with $T=\text{integralClosureAdjoin}\ S\ t$ and $y=1-t$.
- $1-t\in T$ by D22 and closure under subtraction.
- For minimality, let $U$ be absolutely integrally closed with $S\le U$ and $1-t\in U$. Then $t=1-(1-t)\in U$, so $T\le U$ by D19.

## D24. `New.Variety.isIntegral_adjoin_pair_of_le_sup`

Hypotheses: $S,T\le K$ with `Fact (S ≤ T)`, elements $s,t\in T$, and
$$T\le \text{integralClosureAdjoin}\ S\ s\ \sqcup\ \text{integralClosureAdjoin}\ S\ t$$
(with $s,t$ viewed in $K$). Then for every $x\in T$, $x$ is integral over the $S$-subalgebra of $T$ generated by $\{s,t\}$.

Proof:
1. Let $L$ be that subalgebra, and $N$ the integral closure of $L$ in $K$.
2. $S\le N$.
3. For $u\in L$, $\text{integralClosureAdjoin}\ S\ u\le N$ by D19.
4. Since $s,t\in L$, the supremum of the two integral closures lies in $N$.
5. Hence $x$ is integral over $L$ as an element of $K$. Then `tower_bot` along the injective map $T\to K$ gives integrality of $x$ in $T$.

## D25. `New.Variety.mem_range_algebraMap_prod_of_inf_eq`

Hypotheses: subrings $S,S_1,S_2,T$ of $K$ with `Fact` assumptions $S\le S_1$, $S\le S_2$, $S_1\le T$, $S_2\le T$; `h_inf`: $S_1\sqcap S_2=S$; $x\in S_1$ and $y\in S_2$ with equal images in $T$.

Conclusion: $(x,y)$ lies in the range of the algebra map $S\to S_1\times S_2$.

Proof: the images in $K$ coincide, so $x\in S_1\sqcap S_2=S$. Then $(x,y)$ is the image of $x$ viewed in $S$.

## D26. `New.Variety.exists_locallyConstant_of_fibers`

Types $X,X_1,X_2,Z$ are in arbitrary universes, with topologies on $X,X_1,X_2$. Maps $f_1:X_1\to X$ and $f_2:X_2\to X$ are arbitrary (no continuity assumed). Hypotheses:
- every $p\in X$ lies in the range of $f_1$ or of $f_2$;
- $x$ is a locally constant function $X_1\to Z$ and $y$ is a locally constant function $X_2\to Z$;
- for each $c\in Z$ there is an open $W\subseteq X$ with $x^{-1}\{c\}=f_1^{-1}W$ and $y^{-1}\{c\}=f_2^{-1}W$.

Conclusion: there is a locally constant $f:X\to Z$ with $f(f_1p)=x(p)$ for all $p\in X_1$ and $f(f_2p)=y(p)$ for all $p\in X_2$.

Proof:
1. Choose $W_c$ for each $c$.
2. For each $p\in X$ there is a $c$ with ($c=k\iff p\in W_k$) for all $k$. If $p=f_1p_1$ take $c=x(p_1)$. If $p=f_2p_2$ take $c=y(p_2)$.
3. Choose such a value $f(p)$. Then $f^{-1}\{c\}=W_c$ is open, so $f$ is locally constant.
4. The compatibility with $x$ and $y$ follows from $p_1\in x^{-1}\{x(p_1)\}=f_1^{-1}W_{x(p_1)}$, and likewise for $y$.

## D27. `New.Variety.IsMayerVietorisExact`

A structure in `Prop`. Parameters:
- $P$, a type in an arbitrary universe, with a `Preorder`;
- a functor $F:P\to\mathrm{Ab}$ (explicit);
- implicit $a,b_1,b_2,c\in P$;
- explicit $l_1:a\le b_1$, $l_2:a\le b_2$, $h_1:b_1\le c$, $h_2:b_2\le c$.

Fields, in order. Write $F(l)$ for the map induced by the order relation $l$.
1. `eq_zero`: for $f\in F(a)$, if $F(l_1)f=0$ and $F(l_2)f=0$, then $f=0$.
2. `exists_glue`: for $x\in F(b_1)$ and $y\in F(b_2)$ with $F(h_1)x=F(h_2)y$, there is $f\in F(a)$ with $F(l_1)f=x$ and $F(l_2)f=y$.
3. `exists_eq_sub`: for every $z\in F(c)$ there are $x\in F(b_1)$ and $y\in F(b_2)$ with $z=F(h_1)x-F(h_2)y$.

## D28. `New.Variety.absIntegrallyClosedSubrings.exists_valuationSubring_mem_range_comap`

Arguments: $J$, $\gamma$, $B$, and a prime $p$ of $B.\mathrm{val}/\text{extendedIdeal}(J,\gamma,B)$ (an element of `PrimeSpectrum` of the object of `quotientFunctor J γ` at $B$).

Conclusion: there is a valuation subring $V$ of $K$ with $B.\mathrm{val}\le V$, such that for every $B'$ and $l:B\le B'$ with $B'.\mathrm{val}\le V$, the prime $p$ lies in the range of `PrimeSpectrum.comap` of the map $(\text{quotientFunctor }J\ \gamma).\mathrm{map}(l)$.

Proof:
1. Let $q$ be the preimage of $p$ in $B.\mathrm{val}$.
2. The local subring `ofPrime B.val q` (localization of $B$ at $q$ inside $K$) is dominated by some valuation subring $V$ of $K$ (`exists_le_valuationSubring`). So $B\le V$, and the inclusion of the localization is a local homomorphism.
3. For $a\in B$: $a$ lies in the maximal ideal of $V$ iff $a\in q$.
4. Now take $B'\le V$ with $B\le B'$.
   - The extended ideal of $B'$ lies in the preimage of $\mathfrak m_V$ under $B'\to V$. Elements of $J$ map into $q$, because $q$ is the preimage of $p$ and the extended ideal of $B$ lies in the kernel of the quotient map.
   - So there is an induced map $B'/\text{ext}\to V/\mathfrak m_V$. Take the preimage of the zero ideal, a prime of $B'/\text{ext}$.
   - Its image under the comap of the quotient functor map equals $p$, checked on classes $\bar a$: $\bar a\in p\iff a\in q\iff a\in\mathfrak m_V$.

## D29. `New.Variety.absIntegrallyClosedSubrings.IsSplitting`

A structure in `Prop`, with $\gamma$ implicit and four elements $B,B_1,B_2,B_3$ of `absIntegrallyClosedSubrings γ`. Fields, in order:
1. `lt_left`: $B<B_1$.
2. `lt_right`: $B<B_2$.
3. `eq_sup`: $B_3.\mathrm{val}=B_1.\mathrm{val}\sqcup B_2.\mathrm{val}$.
4. `le_or_le`: for every valuation subring $V$ of $K$ with $B.\mathrm{val}\le V$, either $B_1.\mathrm{val}\le V$ or $B_2.\mathrm{val}\le V$.

## D30. `New.Variety.absIntegrallyClosedSubrings.IsSplitting.left_le`

If `IsSplitting B B₁ B₂ B₃` then $B_1\le B_3$. The proof uses `le_sup_left` and `eq_sup`.

## D31. `New.Variety.absIntegrallyClosedSubrings.IsSplitting.right_le`

If `IsSplitting B B₁ B₂ B₃` then $B_2\le B_3$. The proof uses `le_sup_right` and `eq_sup`.

## D32. `New.Variety.absIntegrallyClosedSubrings.IsSplitting.inf_eq`

Assuming `[IsAlgClosed K]` and `IsSplitting B B₁ B₂ B₃`: $B_1.\mathrm{val}\sqcap B_2.\mathrm{val}=B.\mathrm{val}$.

Proof:
- "$\ge$" follows from `lt_left` and `lt_right`.
- For "$\le$": $B$ is absolutely integrally closed (D3), hence integrally closed in $K$. So $B.\mathrm{val}$ equals the intersection of the valuation subrings containing it (`eq_iInf_of_isIntegrallyClosedIn`). For each such $V$, `le_or_le` gives that $B_1$ or $B_2$ lies in $V$, hence so does $B_1\sqcap B_2$.

## D33. `New.Variety.absIntegrallyClosedSubrings.IsSplitting.mem_range_comap_or`

For `IsSplitting B B₁ B₂ B₃` and a prime $p$ of the quotient ring at $B$: $p$ lies in the range of `PrimeSpectrum.comap` of the quotient-functor map for $B<B_1$, or in the range of that for $B<B_2$.

Proof: take $V$ from D28. By `le_or_le`, $B_1\le V$ or $B_2\le V$. Apply D28's second conclusion with $B'=B_1$, respectively $B_2$.

## D34. `New.Variety.absIntegrallyClosedSubrings.isSplitting_of_integralClosureAdjoin`

Hypotheses: `[IsAlgClosed K]`, $t\in K$, $t\notin B.\mathrm{val}$, $t^{-1}\notin B.\mathrm{val}$, $B_1.\mathrm{val}=\text{integralClosureAdjoin}\ B.\mathrm{val}\ t$, $B_2.\mathrm{val}=\text{integralClosureAdjoin}\ B.\mathrm{val}\ t^{-1}$, and $B_3.\mathrm{val}=B_1.\mathrm{val}\sqcup B_2.\mathrm{val}$.

Conclusion: `IsSplitting B B₁ B₂ B₃`.

Proof:
- The strict inequalities $B<B_1$ and $B<B_2$: $B\le B'$ by D21, and $s\in B'$ (D22) while $s\notin B$ for $s=t,t^{-1}$.
- `eq_sup` is the hypothesis.
- For `le_or_le`: given a valuation subring $V\supseteq B$, $V$ is absolutely integrally closed (as a local abs. int. closed domain), hence integrally closed in $K$. By D19, $B_1\le V$ iff $t\in V$ (given $B\le V$), and $B_2\le V$ iff $t^{-1}\in V$. The valuation subring property gives $t\in V$ or $t^{-1}\in V$.

## D35. `New.Variety.absIntegrallyClosedSubrings.IsSplitting.eq_zero_of_map_eq_zero`

Arguments: `h_split : IsSplitting B B₁ B₂ B₃`, $J$ explicit, and $f$ an element of $(\text{quotientFunctor }J\ \gamma\ ⋙\ \text{locConstSpec}\langle\mathbb Z/\ell\rangle)(B)$, i.e. a locally constant function $\operatorname{Spec}(B/\text{ext})\to\mathbb Z/\ell$. Hypotheses: the images of $f$ under the functor maps for $B<B_1$ and for $B<B_2$ are both $0$. Conclusion: $f=0$.

Proof: extensionality at a prime $p$. By D33, $p=\mathrm{comap}(p_1)$ or $p=\mathrm{comap}(p_2)$. Evaluate the vanishing hypothesis at $p_1$, respectively $p_2$.

## D36. `New.Variety.absIntegrallyClosedSubrings.IsSplitting.exists_map_eq_and_map_eq`

Hypotheses, writing $\Phi=\text{quotientFunctor }J\ \gamma\ ⋙\ \text{locConstSpec}\langle\mathbb Z/\ell\rangle$ and $Q(\cdot)$ for the quotient rings:
- `h_split`.
- `h_clopen`: for clopen $X_1\subseteq\operatorname{Spec}Q(B_1)$ and $X_2\subseteq\operatorname{Spec}Q(B_2)$, if their preimages in $\operatorname{Spec}Q(B_3)$ under the comaps of the maps $B_1\le B_3$ and $B_2\le B_3$ coincide, then there is an open $W\subseteq\operatorname{Spec}Q(B)$ with $X_1$ the preimage of $W$ under the comap for $B<B_1$ and $X_2$ the preimage of $W$ under the comap for $B<B_2$.
- $x\in\Phi(B_1)$ and $y\in\Phi(B_2)$ with $\Phi(B_1\le B_3)(x)=\Phi(B_2\le B_3)(y)$.

Conclusion: there is $f\in\Phi(B)$ with $\Phi(B<B_1)(f)=x$ and $\Phi(B<B_2)(f)=y$.

Proof: apply D26 with $X=\operatorname{Spec}Q(B)$, $X_i=\operatorname{Spec}Q(B_i)$, $f_i$ the comap maps, and the cover property from D33. The fibre hypothesis for value $c$ comes from `h_clopen` applied to the fibres $x^{-1}\{c\}$ and $y^{-1}\{c\}$. These are clopen since $x,y$ are locally constant, and their preimages agree because of the equality in $\Phi(B_3)$. The resulting $f$ satisfies both identities by function extensionality.

## D37. `New.Variety.absIntegrallyClosedSubrings.exists_isSplitting_isMayerVietorisExact`

Hypotheses: `[IsAlgClosed K]`, `[PreValuationRing D]`, `hℓ`: $(\ell:D)$ is a unit, $B\in$ `absIntegrallyClosedSubrings γ`, and `hB`: not every $x\in K$ has $x\in B$ or $x^{-1}\in B$.

Conclusion: there exist $B_1,B_2,B_3$ in `absIntegrallyClosedSubrings γ` and `h_split : IsSplitting B B₁ B₂ B₃` such that `IsMayerVietorisExact` holds for the functor $\text{quotientFunctor }J\ \gamma\ ⋙\ \text{locConstSpec}\langle\mathbb Z/\ell\rangle$ with $a=B$, $b_1=B_1$, $b_2=B_2$, $c=B_3$, and the order relations given by `h_split.lt_left.le`, `h_split.lt_right.le`, `h_split.left_le`, `h_split.right_le`.

Proof:
1. **Choosing $t$.** By D3, $B$ is absolutely integrally closed. Apply D17 with the ideal `extendedIdeal J γ B` to get $t\notin B$ with $t^{-1}\notin B$, and either a line-chart element $b$ with $b(1-t)=1$ or `IsAbsIntegrallyClosedLocal B.val`. Note $t\ne0$.
2. **The three rings.** Define
   - $S_1=\text{integralClosureAdjoin}\ B\ t$,
   - $S_2=\text{integralClosureAdjoin}\ B\ t^{-1}$,
   - $S_3=S_1\sqcup S_2$,
   - $t_1=t\in S_1$ and $t_2=t^{-1}\in S_2$.

   $S_1,S_2$ are absolutely integrally closed (D20). The inclusions $B\le S_i$ and $S_i\le S_3$ hold by D21 and sup. The rings $S_1,S_2$ contain $\gamma(D)$ via $B$.
3. **Localizations.** $S_3$ is the localization of $S_1$ at $t_1$ and of $S_2$ at $t_2$, by two applications of D14.
   - For $S_1$: take $x=t_1$ and $y=t^{-1}\in S_2\le S_3$. Minimality: if $U$ is abs. integrally closed with $S_1\le U$ and $t^{-1}\in U$, then $S_2\le U$ by D19, so $S_3\le U$.
   - The case of $S_2$ is symmetric.

   Hence $S_3$ is absolutely integrally closed, as a localization of $S_1$ (`of_isLocalization`).
4. **Elements of the set.** Set $B_i=S_i$ as elements of `absIntegrallyClosedSubrings γ`. By D34, `IsSplitting B B₁ B₂ B₃`.
5. **Inputs for the later lemmas.**
   - $t_1t_2=1$ in $S_3$.
   - In the first case, the same $b$ satisfies $b(1-t_1)=1$ and $(b-1)(t_2-1)=1$. The latter is a field computation from $b(1-t)=1$. Also $S_1$ is the localization of $B$ at $b$ (D23) and `IsLineChartCase` holds. Together this is the `h_cases` hypothesis. The second case is `IsAbsIntegrallyClosedLocal B.val`.
   - By D9, the extended ideals satisfy $\text{ext}(B)\cdot B_i=\text{ext}(B_i)$ for $i=1,2,3$. This yields the compatibility relations of the extended ideals under the structure maps $S_1\to S_3$ and $S_2\to S_3$.
   - Integrality: every $x\in S_3$ is integral over $B[t_1,t_2]$, by D24 with `le_rfl`.
   - Gluing of elements: if $x\in S_1$ and $y\in S_2$ have equal image in $S_3$, then $(x,y)$ lies in the image of $B$, by D25 using D32.
6. **The three Mayer–Vietoris fields.**
   - `eq_zero` is D35.
   - `exists_glue` is D36. Its `h_clopen` hypothesis is proved as follows.
     - Given clopen $X_1,X_2$ with equal preimages, the lemma `exists_eq_basicOpen_of_isClopen_of_preimage_eq` (applied to `extendedIdeal J γ B`, $t_1$, $t_2$, the above data, and D10) gives $k\in B$ with $X_1$ and $X_2$ both equal to the basic open sets of the image of $k$.
     - Take $W$ to be the basic open set of the class of $k$ in $B/\text{ext}$. It is open, and it exhibits $X_1,X_2$ as the required preimages.
   - `exists_eq_sub` is `exists_eq_locConstSpec_map_sub_map`, applied with the same data and with the unit property of $\ell$ in $B$ from D11.
