---
module: "src/Lib/General/Algebra/PerfectAlgebras.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c425d0f26ba437b157875592d74c28e79e34e1eddee32f828281a8c214e2ea3e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 30, "undecided": 13, "verified": 4, "wrong": 13}
---

# Setting

- The module is a `noncomputable section`. Every ring, algebra and type named below lies in `Type` (not an arbitrary universe), except where a universe is stated.
- D1 is declared outside the namespace but has the full name `New.Variety.eq_C_of_toLaurent_eq`. Everything else is in the namespace `New.Variety`.
- The variable $p\in\mathbb N$ is implicit and has no hypothesis of its own. Where the class "$p$ is prime" (`ThePrime p`) is in scope, $p$ is the prime. A declaration takes `p` or the primality instance as an argument only if its statement uses it. D13 does not use the primality instance and omits it.
- Notation:
  - $R[X]$ is the polynomial ring and $R[T;T^{-1}]$ the Laurent polynomial ring.
  - $\iota(P)$ denotes the image of $P\in R[X]$ in Laurent polynomials (`toLaurent`).
  - $\mathrm{inv}$ is the ring automorphism of $R[T;T^{-1}]$ with $T^n\mapsto T^{-n}$ (`invert`).
  - $C$ is the constant polynomial. The polynomial $g-fX$ is `C g - C f * X`.
  - $\mathrm{cst}:B\to B[X]$ is the constant-polynomial algebra map.
  - $R[G]$ is the additive monoid algebra.
  - $\otimes_S$ is the tensor product.
- "Perfect" means that $x\mapsto x^p$ is bijective (`PerfectRing A p`).
- `frobPow hp f`, for a ring in which $p=0$, is the ring endomorphism $x\mapsto x^{p^f}$.
- In the section `PerfectAlgebras` there is a variable block: $S$ is a commutative ring in `Type`, and `[ThePrime p]` holds. `CommAlg S` is the category of commutative $S$-algebras in `Type`, which lies in `Type 1`.
- In the section `EtalePerfect` there is a variable block: `[ThePrime p]`, and explicit `C D : Type`, both commutative rings, with `[Algebra C D]`.

---

## D1. `New.Variety.eq_C_of_toLaurent_eq`

**Statement.** Let $k$ be a commutative ring in `Type` and $P,Q\in k[X]$. If $\iota(P)=\mathrm{inv}(\iota(Q))$, then there is $c\in k$ with $P=C(c)$ and $Q=C(c)$.

**Proof.**
1. Write $Q=\sum_{i\le \deg Q}Q_iX^i$. The hypothesis becomes $\iota(P)=\sum_i Q_iT^{-i}$.
2. Apply the truncation map from Laurent polynomials to polynomials, which keeps the nonnegative-exponent part. Only the $i=0$ term survives, so $P=C(Q_0)$.
3. For $Q$: the claim $Q=C(Q_0)$ is equivalent, by injectivity of $\iota$ and then of $\mathrm{inv}$, to $\mathrm{inv}(\iota(P))$-type rewriting. Using the hypothesis and $P=C(Q_0)$, a `simp` closes it.
4. Take $c=Q_0$.

---

## D2. `New.Variety.PerfectAlg` (abbrev)

For $S$ a commutative ring in `Type` (explicit) and `[ThePrime p]`, $\mathrm{PerfectAlg}\,S$ is a type in `Type 1`. It is the full subcategory of `CommAlg S` on the algebras $A$ whose underlying ring is perfect.

---

## D3. `New.Variety.instPerfectRingCarrierObjCommAlg` (instance)

For an object $b$ of $\mathrm{PerfectAlg}\,S$, the underlying ring of $b$ is perfect. This is the membership property of the full subcategory.

---

## D4. `New.Variety.MaxIdealFlat` (abbrev)

With `[ThePrime p]`, this is the type (in `Type`) whose elements are the elements of the maximal ideal of the local ring $\mathcal O^\flat$ (`OFlat`).

---

## D5. `New.Variety.PadicTest.perfectTilt` (def)

With `[ThePrime p]`, this is a functor from `PadicTest` to $\mathrm{PerfectAlg}\,\mathcal O^\flat$. It is the tilt functor `PadicTest.tilt` into `CommAlg OFlat`, lifted through the full-subcategory inclusion. The required fact, that each tilt is perfect, is the first component of `PadicTest.isPerfectTorsionFree_tilt`.

---

## D6. `New.Variety.natCast_eq_zero_of_algebra_oFlat`

**Statement.** If $S$ is a commutative ring with an $\mathcal O^\flat$-algebra structure, then $p=0$ in $S$.

**Proof.** The element $p\in S$ is the image of $p\in\mathcal O^\flat$ under the structure map. That is $0$, because $\mathcal O^\flat$ has characteristic $p$.

---

## D7. `New.Variety.coe_frobPow_one`

**Statement.** If $p=0$ in $S$ (hypothesis `hp`), the underlying function of `frobPow hp 1` is $x\mapsto x^p$.

**Proof.** By extensionality and simplification, using `frobPow_apply` and $p^1=p$.

---

## D8. `New.Variety.bijective_frobPow_one`

**Statement.** If $p=0$ in $S$ and $S$ is perfect, then `frobPow hp 1` is bijective.

**Proof.** Rewrite with D7 and use `PerfectRing.bijective_frobenius`.

---

## D9. `New.Variety.perfectRing_of_bijective_frobPow`

**Statement.** If $p=0$ in $S$ and `frobPow hp 1` is bijective, then $S$ is perfect.

**Proof.** Perfectness means that $x\mapsto x^p$ is bijective. Rewrite the hypothesis with D7.

---

## D10. `New.Variety.perfectRing_monoidAlgebra`

**Statement.** Let $G$ be an additive commutative monoid in `Type` with a $\mathbb Q_{\ge0}$-module structure. Then $\mathcal O^\flat[G]$ is perfect.

**Proof.**
1. Define a ring automorphism $e$ of $\mathcal O^\flat[G]$ as the product of two automorphisms:
   - One is induced on the index monoid by multiplication by $p\in\mathbb Q_{\ge0}$ on $G$ (`mapDomainRingEquiv`). It is an additive automorphism because $p\neq0$.
   - The other applies the Frobenius automorphism of the perfect ring $\mathcal O^\flat$ to coefficients (`mapRingEquiv`).
2. By D6, $p=0$ in $\mathcal O^\flat[G]$. Show that $e$ agrees with `frobPow` at exponent $1$, by checking the two families of generators. On constants, this is the definition of Frobenius. On monomials, the $p$-th power of the monomial at $g$ is the monomial at $p\cdot g$, since $p$ times $g$ in the additive monoid is scalar multiplication by $p$.
3. Hence `frobPow` is bijective, since $e$ is. Apply D9.

---

## D11. `New.Variety.isReduced_of_perfectRing`

**Statement.** A perfect ring $S$ is reduced.

**Proof.** Use the criterion that a ring is reduced as soon as $x^n=0$ implies $x=0$ for one fixed $n>1$. Take $n=p$. Frobenius is injective since it is bijective, and $x^p=0=0^p$, so $x=0$.

---

## D12. `New.Variety.surjective_toLaurent_add_invert`

**Statement.** For a commutative ring $S$ in `Type`, the map
$$S[X]\times S[X]\to S[T;T^{-1}],\qquad (P,Q)\mapsto \iota(P)+\mathrm{inv}(\iota(XQ))$$
is surjective.

**Proof.** Induct on the Laurent polynomial, treating sums and monomials $aT^n$.
- Sums: add the preimages componentwise. The map is additive.
- Monomial $aT^n$ with $n\ge0$: use the preimage $(aX^n,0)$.
- Monomial $aT^{-(m+1)}$: use $(0,aX^m)$, because $\mathrm{inv}(\iota(X\cdot aX^m))=aT^{-(m+1)}$.

---

## D13. `New.Variety.natCast_eq_zero_of_algebra`

**Statement.** Let $p=0$ in $S$. For any commutative ring $B$ in `Type` that is an $S$-algebra, $p=0$ in $B$. The primality of $p$ is not needed.

**Proof.** $p\in B$ is the image of $p\in S$ under the structure map. That is the image of $0$, which is $0$.

---

## D14. `New.Variety.PerfectAlg.isClosedUnderColimitsOfShape_widePushoutShape`

**Statement.** Assume $p=0$ in $S$, and let $J$ be any type (any universe). Then the property of `CommAlg S` "the underlying ring is perfect" is closed under colimits of shape `WidePushoutShape J`.

**Proof.**
1. Take a colimit cocone with cocone point $A$ over a diagram of perfect algebras. By D13, $p=0$ in every algebra $B$.
2. Let $F:\mathrm{CommAlg}\,S\to\mathrm{CommRingCat}$ be the forgetful functor. It is the equivalence of `CommAlg S` with the under-category of $S$ followed by the forgetful functor from the under-category. Define a natural endomorphism $\tau$ of $F$ whose component at $B$ is the Frobenius `frobPow _ 1`. Naturality is checked automatically.
3. Whiskering $\tau$ along the diagram gives an isomorphism, because each component is bijective by D8. This uses `isoOfAppBijective`.
4. $F$ preserves the colimit, so $\tau$ is an isomorphism at the cocone point (`isIso_app_coconePt_of_preservesColimit`).
5. So Frobenius on $A$ is bijective, and $A$ is perfect by D9.

---

## D15. `New.Variety.exists_perfection_quotient`

**Statement.** Assume $p=0$ in $S$. Let $B$ be a commutative $S$-algebra in `Type` and $t\in B$. There are $c\in\mathrm{PerfectAlg}\,S$ and an $S$-algebra map $e:B\to c$ with these properties:
1. For every perfect $S$-algebra $d$ and every $S$-algebra map $\varphi:B\to d$ with $\varphi(t)=0$, there is an $S$-algebra map $\psi:c\to d$ with $\psi\circ e=\varphi$.
2. If $r,s\in B$ satisfy $e(r)=e(s)$, then there is $n$ with $t\mid r^{p^n}-s^{p^n}$.
3. $e(t)=0$.
4. For each $y\in c$ there are $n$ and $r\in B$ with $e(r)=y^{p^n}$.

**Proof.**
1. Let $Q=B/(t)$ with quotient map $\pi$. Then $\pi(r)=0\iff t\mid r$. For $\varphi$ killing $t$ there is a descended map $Q\to d$.
2. If $Q$ is a subsingleton, take $c=Q$ and $e=\pi$.
   - $Q$ is perfect since Frobenius on a subsingleton is bijective.
   - Property 1 holds by the descended map.
   - Property 2 holds with $n=0$, since $r-s=0$ in $Q$.
   - Property 3 holds since $t\mid t$.
   - Property 4 is trivial.
3. If $Q$ is nontrivial, it has characteristic $p$, by D13 and the characterisation of characteristic by a prime being $0$. Let $c$ be the perfect closure of $Q$ at $p$. It is an $S$-algebra via $S\to Q\to c$. Let $\iota:Q\to c$ be the canonical map and $e=\iota\circ\pi$. It is perfect by an existing instance.
   - Property 1: if $d$ is subsingleton, it is trivial. Otherwise the universal property of the perfect closure (`PerfectClosure.lift`) extends the descended map to a ring map $c\to d$. It is compatible with $S$.
   - Property 2: equality in the perfect closure means $\pi(r)^{p^n}=\pi(s)^{p^n}$ for some $n$, hence $t\mid r^{p^n}-s^{p^n}$.
   - Property 3: $\pi(t)=0$.
   - Property 4: the perfect closure is $p$-radical over $Q$, so $y^{p^n}=\iota(q)$ for some $n,q$. Lift $q$ to $B$ by surjectivity of $\pi$.

---

## D16. `New.Variety.perfectRing_of_pow_surjective`

**Statement.** Assume $p=0$ in $S$ and $S$ is reduced. If $x\mapsto x^p$ is surjective on $S$, then $S$ is perfect.

**Proof.** The ring map `frobPow hp 1` has trivial kernel, since $x^p=0$ forces $x=0$ in a reduced ring. So it is injective. Rewrite with D7 and add the surjectivity hypothesis.

---

## D17. `New.Variety.perfectRing_tensor`

**Statement.** Assume $p=0$ in $S$ and $S$ is perfect. For perfect $S$-algebras $B,D$, the tensor product $B\otimes_SD$ is perfect.

**Proof.**
1. The tensor product with its two coprojections is a binary coproduct in `CommAlg S`. Together with the initial object $S$ (`CommAlgCat.isInitialSelf`), it forms a pushout square, which is a colimit of wide-pushout shape over `WalkingPair`.
2. By D14 with $J=\mathrm{WalkingPair}$, perfect algebras are closed under such colimits.
3. The diagram objects are $S$, $B$ and $D$. They are perfect by hypothesis and by the membership property, checked by cases on the three objects of the shape.

---

## D18. `New.Variety.injective_rTensor_of_field_maps_factor`

**Statement.** Assume $p=0$ in $S$ and $S$ is perfect. Let $B$ be a perfect $S$-algebra, $A$ a commutative $S$-algebra in `Type`, and $i:B\to A$ an $S$-algebra map. Assume the following factorization property (`h_factor`): for every field $k$ in `Type` that is an $S$-algebra and every $S$-algebra map $a:B\to k$, there are a perfect $S$-algebra $K$, an injective $S$-algebra map $\eta:k\to K$, and an $S$-algebra map $\psi:A\to K$ with $\psi\circ i=\eta\circ a$. Then for every perfect $S$-algebra $D$, the map $i\otimes\mathrm{id}_D:B\otimes_SD\to A\otimes_SD$ is injective.

**Proof.**
1. Let $x$ be in the kernel. By D17 and D11, $B\otimes_SD$ is reduced.
2. It suffices to show that $x$ is nilpotent, i.e. lies in every prime ideal $J$.
3. Fix $J$, and let $\varphi:B\otimes D\to\kappa(J)$ be the map to the residue field.
4. Apply `h_factor` to $\varphi$ composed with the left inclusion $B\to B\otimes D$. This gives $K,\eta,\psi$ with $\eta$ injective and $\psi(i\,b)=\eta(\varphi(b\otimes1))$.
5. Show by induction on tensors that for all $u$,
   $$\eta(\varphi(u))=\bigl(\psi\cdot(\eta\circ\varphi\circ\text{right inclusion})\bigr)\bigl((i\otimes\mathrm{id})u\bigr),$$
   where the right side is the product map $A\otimes_SD\to K$ built from $\psi$ and $\eta\circ\varphi\circ\text{right inclusion}$ (`productMap`). On pure tensors use the relation of step 4 and multiplicativity. Sums are immediate.
6. For $u=x$ the right side is $0$, since $(i\otimes\mathrm{id})x=0$. So $\eta(\varphi x)=0$, hence $\varphi(x)=0$ by injectivity of $\eta$. So $x\in J$.

---

## D19. `New.Variety.invert_toLaurent_C_sub_C_mul_X`

**Statement.** For a commutative ring $R$ in `Type` and $f,g\in R$,
$$\mathrm{inv}\bigl(\iota(g-fX)\bigr)=-\,\iota(f-gX)\cdot T^{-1}.$$

**Proof.** First, $T\cdot T^{-1}=1$. Expand both sides, using that $\iota$ and $\mathrm{inv}$ are ring maps, that $\iota(X)=T$, that $\mathrm{inv}$ fixes constants, and that $\mathrm{inv}(T)=T^{-1}$. What remains is a ring identity, which follows from $TT^{-1}=1$ times the coefficient $-g$ (`linear_combination`).

---

## D20. `New.Variety.exists_C_of_toLaurent_sub_invert_eq`

**Statement.** Let $R$ be a commutative ring in `Type`, $f,g\in R$ and $P,Q,U,V\in R[X]$. Assume
$$\iota(P)-\mathrm{inv}(\iota(Q))=\iota(f-gX)\cdot\bigl(\iota(U)+\mathrm{inv}(\iota(V))\,T^{-1}\bigr).$$
Then there is $c\in R$ with
$$P-(f-gX)U=C(c)\quad\text{and}\quad Q-(g-fX)V=C(c).$$

**Proof.** Apply D1 to $P-(f-gX)U$ and $Q-(g-fX)V$. It remains to show $\iota(P-(f-gX)U)=\mathrm{inv}(\iota(Q-(g-fX)V))$, in three steps.
1. The left side equals $\iota(P)-\iota(f-gX)\,\iota(U)$.
2. By D19 and the hypothesis (a linear combination), this equals $\mathrm{inv}(\iota Q)-\mathrm{inv}(\iota(g-fX))\,\mathrm{inv}(\iota V)$.
3. This is the right side, since $\mathrm{inv}\circ\iota$ is a ring map.

---

## D21. `New.Variety.exists_injective_algHom_perfect`

**Statement.** Assume $p=0$ in $S$. For a field $k$ in `Type` that is an $S$-algebra, there are a perfect $S$-algebra $K$ and an injective $S$-algebra map $k\to K$.

**Proof.** Apply D15 with $B=k$ and $t=0$. This gives $K$ and $\eta$ with property 2. If $\eta(u)=0$, then $\eta(u)=\eta(0)$, so $0\mid u^{p^n}-0$ for some $n$, i.e. $u^{p^n}=0$. As $k$ is a field, $u=0$.

---

## D22. `New.Variety.bijective_pow_prime_pow`

**Statement.** For a perfect $S$-algebra $A$ and $n\in\mathbb N$, the map $x\mapsto x^{p^n}$ on $A$ is bijective.

**Proof.** It is the $n$-fold iterate of Frobenius, which is bijective for a perfect ring (`PerfectRing.pow`, `bijective_frobenius`).

---

## D23. `New.Variety.exists_blowup_gluing_maps`

(A technical directive makes `Finset.sum` irreducible for this lemma. It has no mathematical content.)

**Statement.** Let $B,B_1,B_2,B_0$ be perfect $S$-algebras (implicit) and $f,g\in B$ (explicit). Let $E_1:B[X]\to B_1$, $E_2:B[X]\to B_2$ and $E_0:B[T;T^{-1}]\to B_0$ be $S$-algebra maps. Assume:
- `h_rel`: $E_0(\iota(f-gX))=0$.
- `h_lift₁`: for every $S$-algebra map $\varphi:B[X]\to B_0$ with $\varphi(f-gX)=0$ there is an $S$-algebra map $\psi:B_1\to B_0$ with $\psi\circ E_1=\varphi$.
- `h_lift₂`: the same with $g-fX$, $B_2$ and $E_2$.

Then there are $S$-algebra maps $j_1:B_1\to B_0$ and $j_2:B_2\to B_0$ such that for all $P\in B[X]$,
$$j_1(E_1P)=E_0(\iota P),\qquad j_2(E_2P)=E_0(\mathrm{inv}(\iota P)).$$

**Proof.**
1. Apply `h_lift₁` to $\varphi=E_0\circ\iota$. Its hypothesis is `h_rel`. This gives $j_1$.
2. Apply `h_lift₂` to $\varphi=E_0\circ\mathrm{inv}\circ\iota$. Its hypothesis is $E_0(\mathrm{inv}(\iota(g-fX)))=0$. This follows from D19 and `h_rel`. This gives $j_2$.
3. The two identities are the pointwise forms of these factorizations.

---

## D24. `New.Variety.surjective_blowup_difference`

**Statement.** Assume $p=0$ in $S$. Let $B,B_1,B_2,B_0$ be perfect $S$-algebras (implicit). Let $E_1,E_2,E_0$ be as in D23 and $j_1:B_1\to B_0$, $j_2:B_2\to B_0$ be $S$-algebra maps. Assume:
- $j_1(E_1P)=E_0(\iota P)$ for all $P\in B[X]$.
- $j_2(E_2P)=E_0(\mathrm{inv}(\iota P))$ for all $P\in B[X]$.
- For every $w\in B_0$ there are $n$ and $r\in B[T;T^{-1}]$ with $E_0(r)=w^{p^n}$.

Then the $S$-linear map $B_1\times B_2\to B_0$, $(y,z)\mapsto j_1(y)-j_2(z)$, is surjective.

**Proof.**
1. For $w\in B_0$ get $n,r$ from the third hypothesis.
2. By D12, write $r=\iota(P)+\mathrm{inv}(\iota(XQ))$.
3. By D22 choose $y\in B_1$ and $z\in B_2$ with $y^{p^n}=E_1P$ and $z^{p^n}=E_2(XQ)$.
4. Claim: $(y,-z)$ maps to $w$. Its image is $j_1y+j_2z$. By injectivity of the $p^n$-power on $B_0$ (D22), compare $p^n$-th powers.
5. Since $p=0$ (D13), $(j_1y+j_2z)^{p^n}=(j_1y)^{p^n}+(j_2z)^{p^n}$ (`add_pow_prime_pow_eq`).
6. This equals $j_1(E_1P)+j_2(E_2(XQ))$, which is $E_0(\iota P)+E_0(\mathrm{inv}\,\iota(XQ))=E_0(r)=w^{p^n}$, by the first two hypotheses.

---

## D25. `New.Variety.exists_eq_of_blowup_glue_eq`

**Statement.** Let $B,B_1,B_2,B_0$ be perfect $S$-algebras (implicit), $f,g\in B$, and $E_1,E_2,E_0,j_1,j_2$ as above. Assume:
- $j_1(E_1P)=E_0(\iota P)$ and $j_2(E_2P)=E_0(\mathrm{inv}\,\iota P)$ for all $P\in B[X]$.
- `h_rel₁`: $E_1(f-gX)=0$.
- `h_rel₂`: $E_2(g-fX)=0$.
- `h_root₁`: for each $y\in B_1$ there are $n$ and $P\in B[X]$ with $E_1P=y^{p^n}$.
- `h_root₂`: for each $z\in B_2$ there are $n$ and $Q\in B[X]$ with $E_2Q=z^{p^n}$.
- `h_ker₀`: for $r,s\in B[T;T^{-1}]$ with $E_0r=E_0s$, there is $n$ with $\iota(f-gX)\mid r^{p^n}-s^{p^n}$.
- Implicit $y\in B_1$ and $z\in B_2$ with $j_1y=j_2z$.

Then there is $r\in B$ with $E_1(C\,r)=y$ and $E_2(C\,r)=z$.

**Proof.**
1. By `h_root₁` get $n,P$ with $E_1P=y^{p^n}$. By `h_root₂` applied to $z^{p^n}$ get $m,Q$ with $E_2Q=(z^{p^n})^{p^m}$.
2. Then $E_0(\iota(P)^{p^m})=E_0(\mathrm{inv}\,\iota Q)$. This follows by simplification from the identities for $j_1,j_2$, the relations for $P$ and $Q$, and $j_1y=j_2z$.
3. By `h_ker₀` there are $N$ and $W$ with $(\iota(P)^{p^m})^{p^N}-(\mathrm{inv}\,\iota Q)^{p^N}=\iota(f-gX)\cdot W$.
4. By D12 write $W=\iota U+\mathrm{inv}(\iota(XV))$. Since $\mathrm{inv}(\iota(XV))=T^{-1}\,\mathrm{inv}(\iota V)$, this is the hypothesis of D20 for $P'=(P^{p^m})^{p^N}$, $Q'=Q^{p^N}$, $U$, $V$.
5. D20 gives $c\in B$ with $P'-(f-gX)U=C(c)$ and $Q'-(g-fX)V=C(c)$.
6. By D22 pick $r$ with $r^{p^{n+m+N}}=c$.
7. Apply $E_1$ to the first equation. By `h_rel₁` the multiple of $f-gX$ dies, and $E_1P=y^{p^n}$. This gives $E_1(C\,r)^{p^{n+m+N}}=y^{p^{n+m+N}}$.
8. Apply $E_2$ to the second equation. By `h_rel₂` and $E_2Q=z^{p^{n+m}}$, this gives $E_2(C\,r)^{p^{n+m+N}}=z^{p^{n+m+N}}$.
9. By injectivity of $p^{n+m+N}$-th powers on $B_1$ and $B_2$ (D22), $E_1(C\,r)=y$ and $E_2(C\,r)=z$.

---

## D26. `New.Variety.exists_factor_through_blowup_charts`

**Statement.** Assume $p=0$ in $S$. Let $B,B_1,B_2$ be perfect $S$-algebras (implicit), $f,g\in B$, and $E_1:B[X]\to B_1$, $E_2:B[X]\to B_2$ be $S$-algebra maps. Assume:
- `h_lift₁`: for every perfect $S$-algebra $K$ and $S$-algebra map $\varphi:B[X]\to K$ with $\varphi(f-gX)=0$, there is $\psi:B_1\to K$ with $\psi\circ E_1=\varphi$.
- `h_lift₂`: the same with $g-fX$, $B_2$ and $E_2$.
- A field $k$ in `Type` that is an $S$-algebra, and an $S$-algebra map $a:B\to k$.

Then there are a perfect $S$-algebra $K$, an injective $S$-algebra map $\eta:k\to K$, and an $S$-algebra map $\psi:B_1\times B_2\to K$ such that
$$\psi\circ\bigl(b\mapsto(E_1(C\,b),E_2(C\,b))\bigr)=\eta\circ a.$$

**Proof.**
1. D21 gives $K$ and an injective $\eta$.
2. A field is a valuation ring, so there is $w\in k$ with either $a(g)\,w=a(f)$ or $a(f)\,w=a(g)$.
3. First case. Let $\varphi:B[X]\to K$ be the map extending $\eta\circ a$ and sending $X$ to $\eta(w)$ (`aevalTower`). It kills $f-gX$ because $a(f)-a(g)w=0$. By `h_lift₁` it factors as $\psi\circ E_1$. Use $\psi\circ\mathrm{fst}$ on $B_1\times B_2$. Evaluating the factorization on constants gives the identity.
4. Second case. Symmetric, with `h_lift₂` and $\psi\circ\mathrm{snd}$.

---

## D27. `New.Variety.exists_perfect_blowup_charts`

**Statement.** Assume $p=0$ in $S$ and $S$ is perfect. Let $B$ be a perfect $S$-algebra and $f,g\in B$. Then there are perfect $S$-algebras $B_1,B_2,B_0$, $S$-algebra maps $i_1:B\to B_1$ and $i_2:B\to B_2$, and an $S$-linear map $j:B_1\times B_2\to B_0$ such that:
1. $i_1(g)\mid i_1(f)$.
2. $i_2(f)\mid i_2(g)$.
3. $j$ is surjective.
4. The sequence $B\xrightarrow{(i_1,i_2)}B_1\times B_2\xrightarrow{j}B_0$ is exact at the middle term.
5. For every perfect $S$-algebra $D$, the map $(i_1,i_2)\otimes\mathrm{id}_D$ is injective.

**Proof.**
1. Apply D15 three times:
   - With $t=f-gX\in B[X]$, get $B_1,E_1$, the universal property `lift₁`, $E_1t=0$ and the root property `root₁`.
   - With $t=g-fX$, get $B_2,E_2$, `lift₂`, $E_2t=0$ and `root₂`.
   - With $t=\iota(f-gX)\in B[T;T^{-1}]$, get $B_0,E_0$, the divisibility property `ker₀`, $E_0t=0$ and `root₀`.
2. D23 gives $j_1,j_2$.
3. Put $i_1=E_1\circ\mathrm{cst}$, $i_2=E_2\circ\mathrm{cst}$ and $j(y,z)=j_1y-j_2z$.
4. Item 1: $i_1(f)=i_1(g)\cdot E_1(X)$, from $E_1(f-gX)=0$.
5. Item 2: $i_2(g)=i_2(f)\cdot E_2(X)$, from $E_2(g-fX)=0$.
6. Item 3: D24 with `root₀`.
7. Item 4, exactness:
   - If $j(y,z)=0$, then $j_1y=j_2z$. D25 gives $r\in B$ with $(y,z)=(i_1r,i_2r)$.
   - Conversely $j$ kills the image of $B$, since $j_1(E_1(C\,r))=E_0(\iota C\,r)=j_2(E_2(C\,r))$.
8. Item 5: D18 applied to the map $(i_1,i_2):B\to B_1\times B_2$. Its factorization hypothesis is supplied by D26.

---

## D28. `New.Variety.exists_etale_lift`

**Statement.** In the section `EtalePerfect`, let $B$ be a commutative ring (any universe) that is an étale $D$-algebra. Assume $C\to D$ is surjective. Then there is a commutative $C$-algebra $T$ that is étale over $C$ and such that $D\otimes_CT\cong B$ as $D$-algebras (the type of such isomorphisms is nonempty).

**Proof.**
1. Give $B$ the $C$-algebra structure through $D$.
2. Étale means standard smooth of relative dimension $0$ (`iff_isStandardSmoothOfRelativeDimension_zero`). So there is a submersive presentation $P$ of $B$ over $D$, with generator index type $\iota$ and relation index type $\sigma$ finite, and dimension $0$.
3. By surjectivity of $C\to D$, the coefficients of $P$ come from $C$. So there is a $C$-model of $P$ with a presentation $Q$ over $C$, and a $D$-algebra isomorphism $\varphi:D\otimes_C\mathrm{Model}\cong B$.
4. $\varphi(1\otimes Q.\mathrm{jacobian})$ is a unit. The Jacobian of $Q$ is the determinant of its Jacobi matrix, which by definition is the Jacobian of $P$ with coefficients from $C$. Evaluated at the generators, it is the Jacobian of $P$, a unit.
5. Let $T$ be the localization of the model's presentation ring away from $Q.\mathrm{jacobian}$.
   - $T$ is étale over $C$. Compose $Q$ with the localization-away presentation. The Jacobian is a unit in $T$, and a count of cardinalities (a cardinality of a sum) gives dimension $0$. Apply the standard-smooth characterization in the other direction.
   - $D\otimes_CT\cong\mathrm{Localization.Away}(1\otimes Q.\mathrm{jacobian})$ by `tensorProductEquivTMulRight`. This is $\cong D\otimes_C\mathrm{Model}$ since $1\otimes Q.\mathrm{jacobian}$ is a unit (`atUnit`), by pulling the unit property back along $\varphi$. Composing with $\varphi$ gives the isomorphism to $B$.

---

## D29. `New.Variety.bijective_of_etale_of_inverse_up_to_pow`

**Statement.** With `[ThePrime p]`, explicit $C,D$, and $D$ étale over $C$, let $E$ be a commutative ring in `Type` and $f:D\to E$ a ring homomorphism. Assume:
- $f\circ(C\to D)$ is an étale ring map.
- $p=0$ in $D$.
- $s:E\to D$ is a ring map with $s(f(x))=x^p$ for all $x\in D$ and $f(s(x))=x^p$ for all $x\in E$.

Then $f$ is bijective.

**Proof.**
1. Make $E$ a $D$-algebra via $f$ and a $C$-algebra via $f\circ(C\to D)$. Then $E$ is étale over $C$ and $D$ is étale over $C$, so $E$ is étale over $D$ (cancellation).
2. $E$ is faithfully flat over $D$ (`Module.FaithfullyFlat.of_comap_surjective`). For a prime $P\subset D$, the prime $s^{-1}(P)$ pulls back under $f$ to $P$, since $s(f(x))=x^p\in P$ iff $x\in P$ ($P$ prime, $p>0$).
3. In $E\otimes_DE$, $p=0$ by D13, and the Frobenius equals the composite of the multiplication map $E\otimes_DE\to E$, then $s$, then the structure map $D\to E\otimes_DE$. Check on both tensor factors using $f(s\,x)=x^p$ and the fact that elements coming from $D$ pass across the tensor sign.
4. Let $\mathrm{elem}$ be the canonical element of $E\otimes_DE$ from formal unramifiedness. It satisfies: multiplication sends it to $1$ (`lmul_elem`), and $(1\otimes y)\,\mathrm{elem}=(y\otimes1)\,\mathrm{elem}$ for all $y$ (`one_tmul_mul_elem`). By step 3, $\mathrm{elem}^p$ equals the Frobenius of elem, which is the image of $s(1)=1$, so $\mathrm{elem}^p=1$.
5. Since $\mathrm{elem}^p=1$ with $p\ne0$, elem is a unit.
6. Injectivity of $f$ follows from faithful flatness (`FaithfulSMul.algebraMap_injective`).
7. Surjectivity: for $y\in E$, cancel the unit in the relation of step 4 to get $y\otimes1=1\otimes y$. By effective descent for faithfully flat algebras (`IsEffective.of_faithfullyFlat`), $y$ comes from $D$.

---

## D30. `New.Variety.perfectRing_of_etale`

**Statement.** With `[ThePrime p]`, explicit $C,D$ and $D$ étale over $C$, if $C$ is perfect and $p=0$ in $C$, then $D$ is perfect.

**Proof.**
1. By D13, $p=0$ in $D$.
2. The Frobenius of $D$ composed with $C\to D$ equals $C\to D$ composed with the Frobenius of $C$ (checked pointwise).
3. The right side is étale. Frobenius of $C$ is bijective by D8, hence étale, and $C\to D$ is étale. Étale ring maps are stable under composition.
4. So $\mathrm{frobPow}_D\circ(C\to D)$ is étale.
5. Apply D29 with $E=D$, $f=\mathrm{frobPow}_D$ at exponent $1$, and $s=\mathrm{id}_D$. Both conditions on $s$ read $x^p=x^p$, by D7. So `frobPow` at exponent $1$ is bijective on $D$.
6. D9 gives that $D$ is perfect.
