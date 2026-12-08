---
module: "src/Lib/GaloisRep/Hilbert90/UnitaryGroups.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7df8bd4f3cc8f058af6b0151da8c8fb444e680162c2c388ae7b85f64e79be4d3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 6, "verified": 2, "wrong": 0}
---

# Setting

The module has two sections, both inside the namespace `New`. Nothing in it is noncomputable.

**First section (D1–D5).**
- The namespaces `Matrix`, `Polynomial`, `AdjoinRoot`, `Finset`, `Ideal`, `New.U` and `RingHom` are open.
- $O[X]$ denotes the polynomial ring over $O$, and $M^{\mathsf H}$ is the conjugate transpose of a matrix.
- Ambient variables:
  - types $O$ and $n$, each in an arbitrary universe, so neither is forced into `Type`;
  - $O$ is a commutative ring with a star-ring structure (an involution $x\mapsto \mathrm{star}\,x$);
  - $n$ is a finite type with decidable equality;
  - $\tau:O\to+*O$ is a ring endomorphism;
  - $p\in\mathbb N$.
- A declaration takes only those ambient variables and instances that its statement uses. D1 uses only the commutative ring structure of $O$; the star-ring assumption is explicitly dropped there.
- A universe parameter $w$ is introduced just before D2 and again just before D3. It is used only for the type $A:\mathrm{Type}\ w$ in D2 and D3.

**Second section (D6–D8).**
- The namespaces `AlgEquiv` and `Valued` are open.
- Ambient variables:
  - fields $K,L$ in arbitrary universes, with $L$ a number field;
  - an algebra structure of $L$ over $K$;
  - an implicit $\sigma\in\mathrm{Gal}(L/K)$;
  - an implicit finite adele $u\in\mathbb A_f(L)$.
- $\mathbb A_f(L)$ is the ring of finite adeles of $L$.
- $\mathrm{adeleMap}(f)$ is the induced ring map on finite adeles for a ring map $f$.
- $v$ is the valuation $\mathrm{Valued.v}$.
- $\sigma$ is regarded as the ring endomorphism of $L$ it underlies.

---

## D1. `New.exists_adjoinRoot_map_comp`

**Statement.** Let $Q\in O[X]$ (implicit), a ring endomorphism $g$ of $O$, and $s\in O[X]$ (both explicit). Assume $Q$ divides $(Q.\mathrm{map}\,g)\circ s$ (the polynomial $Q^g$ composed with $s$). Then there is a ring endomorphism $\theta$ of $\mathrm{AdjoinRoot}\,Q=O[X]/(Q)$ such that, for every $q\in O[X]$,
$$\theta(\bar q)=\overline{(q^{g})\circ s},$$
where the bar is the quotient map $\mathrm{mk}_Q$.

**Proof.**
1. The assignment $q\mapsto q^g\circ s$ is a ring endomorphism of $O[X]$, namely `Polynomial.mapRingHom g` followed by the composition-with-$s$ ring map.
2. The hypothesis says it sends the generator $Q$ of $(Q)$ into $(Q)$. So $(Q)$ is contained in the preimage of $(Q)$ under this endomorphism.
3. Hence the endomorphism descends to the quotient by `Ideal.quotientMap`. The displayed formula is the compatibility of this induced map with the quotient maps.

---

## D2. `New.IsTwistedRoot`

A structure with values in `Prop`.

**Parameters.** All are explicit except $A$.
- $\tau:O\to+*O$, $p\in\mathbb N$, $m\in O$, $k\in\mathbb N$.
- $A:\mathrm{Type}\ w$ is implicit, with $A$ a ring with star-ring structure and an $O$-algebra structure.
- $B\in A$.
- Polynomials $y,z,z'\in O[X]$.

No star structure on $O$ is assumed.

**Notation.** Write $G:=1+m\cdot(X^{1-k}\,y)\in O[X]$, where $1-k$ is subtraction in $\mathbb N$ and $m\cdot$ means multiplication by the constant polynomial $m$. Write $\mathrm{ev}_B$ for evaluation $O[X]\to A$ at $B$.

**Fields**, in order:
1. `aeval_map_eq`: $\mathrm{ev}_B(y^\tau)=\mathrm{ev}_B(y)$, where $y^\tau$ means the coefficientwise image under $\tau$.
2. `aeval_mul_eq_one`: if $\tau$ is tame at level $m$ (that is, `IsTameAtLevel τ p m`), then $\mathrm{ev}_B\big((1+m z')(1+m z)\big)=1$.
3. `aeval_twistedNorm_eq`: if $\tau$ is tame at level $m$, then $\mathrm{ev}_B(N)=\mathrm{ev}_B(G)$, where $N=\prod_{i=0}^{p-1}(1+m z)^{\tau^i}$ is the twisted norm of $1+mz$ in $O[X]$ under coefficientwise $\tau$, taken in order.
4. `pow_mul_star_eq_pow`: if $\mathrm{star}(B)\,(1+mB)^k=(-1)^kB$, then
$$\mathrm{ev}_B(G)^{\,1-k}\cdot(1+mB)\cdot \mathrm{star}\big(\mathrm{ev}_B(G)\big)=\mathrm{ev}_B(G)^{\,k}.$$

---

## D3. `New.exists_isTwistedRoot_of_charpoly_eq`

**Hypotheses**, in order:
- $O$ is a profinite ring in the sense of `IsProfiniteRing`;
- $m,c\in O$ (implicit);
- $\tau$ is tame at level $0$ with the given $p$;
- $\tau(c)=c$;
- $c-\mathrm{star}\,c$ is a unit;
- $\tau$ commutes with star;
- $Y$ is an $n\times n$ matrix over $O$ (implicit);
- $\mathrm{star}\,m=m$;
- $\tau(m)=m$;
- $Q\in O[X]$ (implicit) with $\chi_Y=Q$ (the characteristic polynomial of $Y$);
- $Q^\tau=Q$;
- $k\in\mathbb N$ (implicit) with $k\le1$;
- $Y^{\mathsf H}(1+mY)^k=(-1)^kY$;
- $1+mY$ is a unit.

**Conclusion.** There exist polynomials $y,z,z'\in O[X]$ with the following property. For every type $A:\mathrm{Type}\ w$ that is a ring with star-ring structure, an $O$-algebra, and a star-module over $O$, and for every $B\in A$ with $Q(B)=0$, the structure `IsTwistedRoot` holds for $\tau,p,m,k,B,y,z,z'$. The polynomials are chosen before $A$ and $B$, and do not depend on them.

**Proof.**

1. **Coprimality.** Because $1+mY$ is a unit, `isUnit_aeval_iff_isCoprime` shows that $Q=\chi_Y$ and $1+mX$ are coprime. So $aQ+w(1+mX)=1$ for some $a,w\in O[X]$. Also $Q$ is monic, being a characteristic polynomial.

2. **The map θ.** Apply D1 with $g=\tau$ and $s=X$. The divisibility hypothesis holds since $Q^\tau=Q$. This gives a ring endomorphism $\theta$ of $O[X]/(Q)$ with $\theta(\bar q)=\overline{q^\tau}$.

3. **The map ρ.**
   - A private lemma shows $\mathrm{ev}_Y\big(X(-w)^k\big)=Y^{\mathsf H}$. It uses the relation $Y^{\mathsf H}(1+mY)^k=(-1)^kY$, the vanishing $Q(Y)=0$ from Cayley–Hamilton, and, for $k=1$, the inverse $\mathrm{ev}_Y(w)$ of $1+mY$ coming from the Bézout identity.
   - `charpoly_dvd_charpoly_aeval_comp` together with $\chi_{Y^{\mathsf H}}=\chi_Y^{\mathrm{star}}$ gives that $Q$ divides $Q^{\mathrm{star}}\circ(X(-w)^k)$.
   - D1 with $g=\mathrm{star}$ and $s=X(-w)^k$ then yields $\rho$ on $O[X]/(Q)$ with $\rho(\bar q)=\overline{q^{\mathrm{star}}\circ(X(-w)^k)}$.

4. **Properties of θ and ρ.**
   - Two private lemmas show that $\theta$ and $\rho$ commute. This uses $\tau(m)=m$, the compatibility of $\tau$ with star, and the fact that $\theta$ fixes $\bar w$ (the inverse of $1+m\bar X$).
   - They also show $\rho^2=1$, using $\mathrm{star}\,m=m$. The case $k=1$ also uses the Bézout inverse.

5. **Profiniteness.** The ring $O[X]/(Q)$ is profinite by `IsProfiniteRing.of_addEquiv_pi`, applied to the coordinate equivalence of the power basis of the monic $Q$ with a finite product of copies of $O$.

6. **A fixed unit with the twisted relation.** This is a private lemma. Let $F=\{x:\theta x=x\}$ be the equalizer subring; it is profinite by `IsProfiniteRing.eqLocus`, since $\theta$ is tame at level $0$ (transferred from $\tau$ by `of_semiconj`).
   - $\rho$ restricts to an involution $r$ of $F$.
   - Let $N_k=\bar m\,\bar X^{\,1-k}\in F$. Then $r$ is tame at level $2$ at $N_k$, by `IsTameAtLevel.of_sq_eq_one_of_isUnit_sub`. This uses $r^2=1$, the fixedness of $N_k$ under $r$, and the unit $\gamma-r\gamma$ with $\gamma=\bar c$.
   - For $k=0$: the element $1+N_0$ is a unit fixed by $r$. By `exists_prod_range_pow_apply_eq` it is a norm $z\cdot r(z)$ of a unit $z\equiv1$ modulo $N_0$. Then $g=z^{-1}$ satisfies $g\,(1+N_0)\,r(g)=1$.
   - For $k=1$: $(1+N_0)\,r(1+N_0)=1$, and $N_1$ divides $N_0$. So `hilbert90_unit` for $r$ gives a unit $g\equiv1$ modulo $N_1$ with $(1+N_0)\,r(g)=g$.
   - In both cases $g-1=N_k\bar y$ for some $y\in O[X]$ with $\overline{y^\tau}=\bar y$. Thus
     $$g=\overline{1+m X^{1-k}y},\qquad \theta g=g,\qquad g^{1-k}(1+m\bar X)\rho(g)=g^k.$$

7. **Norm decomposition.** Since $g\equiv1$ modulo $m$ and $g$ is $\theta$-fixed, suppose $\tau$ is tame at level $m$.
   - The ring map `AdjoinRoot.of` satisfies a semiconjugacy $\theta\circ\mathrm{of}=\mathrm{of}\circ\tau$. Also $\theta^p=1$ because $\theta^i(\bar q)=\overline{q^{\tau^i}}$ and $\tau^p=1$. Hence by `of_semiconj`, $\theta$ is tame at level $\bar m$.
   - `exists_prod_range_pow_apply_eq` gives a unit $u=1+\overline{mz}$ with inverse $1+\overline{mz'}$ and $\prod_{i<p}\theta^i(u)=g$.
   - Because this depends on the tameness hypothesis, $z,z'$ are chosen as functions of it (by `choose!`). The conclusion then uses these fixed polynomials.

8. **Evaluation at $B$.** Given $A$, $B$ with $Q(B)=0$, evaluation at $B$ descends to an $O$-algebra map $f:O[X]/(Q)\to A$ with $f(\bar q)=\mathrm{ev}_B(q)$.
   - Field 1 follows from $\overline{y^\tau}=\bar y$.
   - Field 2 follows from $u\cdot u^{-1}=1$, with $z,z'$ as above.
   - Field 3 follows from `twistedNorm_map_eq_prod`, the formula $\theta^i(\bar q)=\overline{q^{\tau^i}}$, and the norm identity $\prod\theta^i(u)=g$.
   - Field 4 uses $f\circ\rho=\mathrm{star}\circ\mathrm{ev}_B$. This comes from `star_aeval` and the identity $\mathrm{ev}_B\big(X(-w)^k\big)=\mathrm{star}\,B$, which holds under the hypothesis of the field. Applying $f$ to the relation $g^{1-k}(1+m\bar X)\rho(g)=g^k$ then gives the claim.

---

## D4. `New.exists_fixed_orthonormal_frame`

**Hypotheses**, in order:
- $O$ is profinite;
- $c\in O$ (implicit);
- $\tau$ is tame at level $0$;
- $\tau(c)=c$;
- $c-\mathrm{star}\,c$ is a unit;
- $\tau$ commutes with star;
- $h$ is an $n\times n$ matrix over $O$ (implicit);
- $h$ is a unit;
- $h^{\mathsf H}=h$;
- $h^\tau=h$ (applying $\tau$ entrywise).

**Conclusion.** There exist matrices $g,W$ over $O$ with
$$g=1+W(h-1),\qquad g^\tau=g,\qquad g^{\mathsf H}hg=1.$$

**Proof.**
1. Apply D3 with $Y=h-1$, $Q=\chi_{h-1}$, $m=1$, $k=0$.
2. The condition $Q^\tau=Q$ holds because $\chi$ commutes with entrywise maps and $h$ is $\tau$-fixed.
3. The relation $Y^{\mathsf H}\cdot1=1\cdot Y$ holds since $h$ is Hermitian.
4. $1+1\cdot Y=h$ is a unit.
5. Also $\mathrm{star}\,1=1$ and $\tau(1)=1$.
6. Take $A$ to be the matrix ring and $B=h-1$. Cayley–Hamilton gives $Q(B)=0$. D3 yields $y$ with $y(h-1)^\tau=y(h-1)$ (via `map_aeval_matrix`) and the field-4 relation.
7. Put $W=y(h-1)^{\mathsf H}$ and $g=1+W(h-1)$.
   - $g^\tau=g$ follows from $\tau$-fixedness of $y(h-1)$ and of $h$, and the compatibility of $\tau$ with the conjugate transpose.
   - $g^{\mathsf H}hg=1$ is the conjugate-transpose form of the field-4 relation, using $h^{\mathsf H}=h$.

---

## D5. `New.unitary_hilbert90_at_level`

**Hypotheses**, in order:
- $O$ is profinite;
- $m,c\in O$ (implicit);
- $\tau$ is tame at level $0$;
- $\tau(c)=c$;
- $c-\mathrm{star}\,c$ is a unit;
- $\tau$ commutes with star;
- $s\in U(1)$, an element of the unitary group $\{g\in GL_n(O):g^{\mathsf H}g=1\}$;
- $Y$ is a matrix over $O$ (implicit);
- $\mathrm{star}\,m=m$;
- $\tau$ is tame at level $m$;
- the matrix of $s$ equals $1+mY$;
- the matrix of the twisted norm $\prod_{i<p}(\mathrm{mapEnd}\,h_\tau)^{i}(s)$ in $U(1)$ is the identity, where `mapEnd` applies $\tau$ entrywise.

**Conclusion.** There exist $g\in U(1)$ and a matrix $W$ with $s\cdot\mathrm{mapEnd}(g)=g$ and with the matrix of $g$ equal to $1+mW$.

**Proof.**
1. **Norm in $GL$.** `map_twistedNorm` along the inclusion $U(1)\to GL_n(O)$ shows that the twisted norm of $s$ in $GL_n(O)$ under $\tau$ is $1$.
2. **Hilbert 90 in $GL$.** `IsTameAtLevel.hilbert90_gl`, in its profinite alternative, gives $k\in GL_n(O)$ and $W$ with $s\,k^\tau=k$ and $k=1+mW$.
3. **A fixed Hermitian form.** Unitarity of $s$ and $s\,k^\tau=k$ give $(k^\tau)^{\mathsf H}k^\tau=k^{\mathsf H}k$. Hence the matrix $h=k^{\mathsf H}k$ is $\tau$-fixed. It is Hermitian and a unit.
4. **Orthonormal frame.** D4 applied to $h$ gives $g_0=1+V(h-1)$ that is $\tau$-fixed with $g_0^{\mathsf H}hg_0=1$.
5. **The unitary.** Then $kg_0$ is unitary; let $g\in U(1)$ be the element with this matrix, built by `U.of`.
   - $s\cdot\mathrm{mapEnd}(g)=g$ follows from $s\,k^\tau=k$ and $g_0^\tau=g_0$.
   - Since $\mathrm{star}\,m=m$ and $k=1+mW$, one computes $h-1=m(W+W^{\mathsf H}k)$. Hence
     $$kg_0=k+m\,kV(W+W^{\mathsf H}k)=1+m\big(W+kV(W+W^{\mathsf H}k)\big),$$
     which is the required form with the new $W$.

---

## D6. `New.adeleMap_gal_pow`

**Statement.** For $i\in\mathbb N$, the $i$-th power, in the monoid of ring endomorphisms of $\mathbb A_f(L)$, of $\mathrm{adeleMap}(\sigma)$ equals $\mathrm{adeleMap}(\sigma^i)$, where $\sigma^i$ is the power in $\mathrm{Gal}(L/K)$.

**Proof.** Induction on $i$.
- $i=0$: the left side is the identity. The right side is $\mathrm{adeleMap}$ of the identity of $L$ (as $\sigma^0=1$), which is the identity by `adeleMap_id`.
- Step: the $(i+1)$-th power is the composite of $\mathrm{adeleMap}(\sigma)^i$ and $\mathrm{adeleMap}(\sigma)$. By the induction hypothesis and `adeleMap_adeleMap` this is $\mathrm{adeleMap}$ of a composite of ring maps. That composite is $\sigma^{i+1}$ by the power-successor law in the Galois group.

---

## D7. `New.exists_dvd_dvd_mul_adeleMap_eq`

**Statement.** Let $a,b\in\mathbb A_f(L)$ (implicit) satisfy $u\cdot\mathrm{adeleMap}(\sigma)(a)=a$ and $u\cdot\mathrm{adeleMap}(\sigma)(b)=b$. Then there is $c\in\mathbb A_f(L)$ with $c\mid a$, $c\mid b$ and $u\cdot\mathrm{adeleMap}(\sigma)(c)=c$.

**Proof.**
1. **Definition of $c$.** Let $S=\{w:v(b_w)\le v(a_w)\}$ and
   $$c=b+\mathrm{idem}(S)\cdot(a-b).$$
   Then $c_w=a_w$ for $w\in S$ and $c_w=b_w$ otherwise (by `idem_apply`). Hence $v(a_w)\le v(c_w)$ and $v(b_w)\le v(c_w)$ for all $w$.
2. **Divisibility.** By `exists_eq_mul_iff_v_le`, an adele $x$ is a multiple of $c$ whenever $v(x_w)\le v(c_w)$ at every $w$. So $c\mid a$ and $c\mid b$.
3. **Componentwise equation.** It suffices to show $u_w\cdot(\mathrm{adeleMap}\,\sigma\ c)_w=c_w$ for each finite place $w$. Multiplicativity of components (`finAdele_mul_apply`) turns the hypotheses into $u_w(\mathrm{adeleMap}\,\sigma\ a)_w=a_w$ and the same for $b$. By `adeleMap_apply`, $(\mathrm{adeleMap}\,\sigma\ x)_w=\mathrm{locMap}(\sigma)(x_{w'})$ with $w'=\mathrm{comap}\,\sigma\,w$.
4. **Case $u_w=0$.** Then $a_w=b_w=0$, so $c_w=0$ and the equation is trivial.
5. **Case $u_w\ne0$.**
   - Since $\sigma$ is surjective, $\mathrm{locMap}(\sigma)$ preserves valuations (`v_locMap_eq_of_surjective`).
   - Taking valuations in the two componentwise equations, and using $v(u_w)\neq 0$, gives
     $$v(b_w)\le v(a_w)\iff v(b_{w'})\le v(a_{w'}).$$
   - So $c_w$ and $c_{w'}$ are chosen in the same way, and the equation for $c$ at $w$ reduces to the equation for $a$ or for $b$ at $w$.

---

## D8. `New.hilbert90_finite_idele`

**Statement.** Assume in addition that $K$ is a number field. Suppose
$$\prod_{i<\mathrm{ord}(\sigma)}\mathrm{adeleMap}(\sigma^i)(u)=1.$$
Then there exists $c\in\mathbb A_f(L)$ that is a unit and satisfies $u\cdot\mathrm{adeleMap}(\sigma)(c)=c$.

**Proof.**
1. **The semilinear map.** Let $\tau:\mathbb A_f(L)\to\mathbb A_f(L)$ be $x\mapsto u\cdot\mathrm{adeleMap}(\sigma)(x)$.
   - It is additive.
   - It is semilinear over $\sigma:L\to L$, because $\mathrm{adeleMap}(\sigma)$ is compatible with the algebra map from $L$ (`adeleMap_algebraMap`) and multiplication is commutative.
2. **Periodicity.** With $p=\mathrm{ord}(\sigma)$, $\tau^{p}(x)=x$ for all $x$.
   - `iterate_mul_apply` writes $\tau^p(x)$ as $\big(\prod_{i<p}\mathrm{adeleMap}(\sigma)^i(u)\big)\cdot\mathrm{adeleMap}(\sigma)^p(x)$.
   - By D6 and the hypothesis, the product is $1$.
   - Since $\sigma^p=1$, the second factor is $x$.
3. **A common denominator.** `isTameAtLevel_gal` says $\sigma$ is tame at level $1$ with $p=\mathrm{ord}(\sigma)$; this requires $\mathrm{Gal}(L/K)$ to be finite, which holds as $K,L$ are number fields. `IsTameAtLevel.exists_smul_mem_span_fixedPoints`, applied to $\tau$ and to the prime ideal $(0)$ of the field $L$ (where $1\notin(0)$), gives $r\ne0$ in $L$ such that $r\cdot x$ lies in the $L$-span of the fixed points of $\tau$ for every $x$.
4. **Divisors of span elements.** For every $x$ in the $L$-span of the fixed points of $\tau$ there exists $c$ with $c\mid x$ and $u\cdot\mathrm{adeleMap}(\sigma)(c)=c$. This is proved by span induction:
   - a fixed point $x$: take $c=x$;
   - $x=0$: take $c=0$;
   - a sum $x+y$: take witnesses $a,b$ for $x,y$ and apply D7 to get $c$ dividing both $a$ and $b$ with the fixed equation; then $c$ divides $x+y$;
   - a scalar multiple $\lambda x$ for $\lambda\in L$: the same witness $c$ divides $\lambda x$.
5. **Conclusion.** Since $r\cdot(r^{-1}\cdot1)=1$ lies in the span, $r^{-1}\cdot 1$ is in the span of fixed points, and so is $1$ itself (the span is an $L$-subspace). Step 4 gives $c\mid1$ with $u\cdot\mathrm{adeleMap}(\sigma)(c)=c$, and $c$ is a unit by `isUnit_of_dvd_one`.
