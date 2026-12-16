---
module: "src/Lib/ClassField/Places/TameInertia.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "74a18aca0d8b7bf9acb2abe2657c3e3c5a8e318436025cbb87b9b09dbba5f12b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 17, "verified": 6, "wrong": 2}
---

# Setting

Everything is in the namespace `New`, with sub-namespaces `Cohomology`, `Selmer`, `IsLocalGalois`, `IsFrob` and `Period.IsWeilPair`. The module opens the namespaces `Polynomial`, `IsSepClosed`, `MulAction`, `Subgroup`, `Cohomology`, `Set`, `QuotientGroup` and `Finset`. There are no new definitions and nothing is declared noncomputable. The module has 24 theorems and one instance. No type is required to lie in `Type` specifically; the type variables below are universe-polymorphic.

**Notation.** For a valuation subring $A\subseteq\Omega$ I write $v$ for $A.\mathrm{valuation}$, and $v(x)$ for the value at $x$. I write $I$ for the inertia group of $A$ in $\Gamma$. Elements of $I$ are the $\sigma$ with `IsFrob A 1 σ`. I write $\mathrm{val}_k(x)$ for $v(\mathrm{algebraMap}\ x)$, i.e. `valuationVia k A x`.

**Reference notions.**
- `IsFrob A q σ` means: σ stabilises $A$, and $v(\sigma x - x^q)<1$ for every $x$ with $v(x)\le1$.
- `IsWeilPair s m` means `IsFrob (intQpBar p) (p^m) s⁻¹`.
- `IsLocalGalois Γ k A` is a profinite Galois group acting on an algebraically closed field of characteristic $0$. It stabilises $A$, $A\cap k$ is a discrete valuation ring, and its residue field is finite.

**Ambient variables of the first part (D1–D13).**
- $\Gamma$ is a group, $k$ and $\Omega$ are fields, and $\Omega$ is a $k$-algebra. $\Gamma$ acts on $\Omega$ by ring automorphisms. All three types are in arbitrary universes.
- $A$ is a valuation subring of $\Omega$.
- $\pi\in k^\times$ is a unit.
- Hypothesis variable `hπ`: $\pi$ is a uniformiser, i.e. `IsUniformiser A π.val`.
- $s\in\Gamma$, with hypothesis variable `hs` saying $s\in I$.
- $n\in\mathbb N$, with hypothesis variable `hn` saying $v(n)=1$.
- $y\in\Omega$, with hypothesis variable `hy` saying $y^n=\pi$ (image of $\pi$ in $\Omega$).

A hypothesis variable belongs to a declaration only if the statement mentions it or an `include` directive adds it. Where a declaration re-binds $s,n,y,hs,hn$ in its own signature, the new binder is meant.

**Later in the first part (from D6 on).** The variables `[TopologicalSpace Γ]` and `[IsLocalGalois Γ k A]` are in force, and `hπ` is included in every declaration. The variables $s,n,y,hn,hy$ are used only when a declaration says so.

**Selmer sections.**
- A prime $\ell$ with `Fact ℓ.Prime`.
- $\varphi\in G_\ell=\mathrm{Gal}(\overline{\mathbb Q}_\ell/\mathbb Q_\ell)$.
- $q,M\in\mathbb N$.
- $z\in\overline{\mathbb Q}_\ell$.

**Cyclotomic section.** $p\in\mathbb N$ with `ThePrime p`.

**Weil-pair section.**
- $p$ with `ThePrime p`.
- $m,m'\in\mathbb N$.
- A group $\Gamma$ in `Type*`.
- $s,t\in\Gamma$.
- A homomorphism $j:\Gamma\to G_p$.

**Last section.**
- $p$ with `ThePrime p`.
- $f\in\mathbb N$ with `NeZero f`.
- $g\in G_p$.

---

## D1. `New.Cohomology.valuation_smul_div_sub_one_lt_one`

**Statement.** Let $s\in I$ (explicit hypothesis) and $w\in\Omega$ with $v(w)=1$ (explicit). Then $v\big((s\cdot w)/w-1\big)<1$.

**Proof.**
1. $v(w)=1\ne 0$, so $w\neq0$.
2. Membership of $s$ in $I$ gives $v(s\cdot w-w^1)<1$.
3. Write $sw/w-1=(sw-w)/w$ and use $v(w)=1$.

## D2. `New.Cohomology.inertia_fixes_root_of_unit`

**Statement.** Let $s\in I$ and $n\in\mathbb N$ with $v(n)=1$. Let $w,u\in\Omega$ with $w^n=u$, $v(u)=1$ and $s\cdot u=u$. Then $s\cdot w=w$. All of these are explicit hypotheses.

**Proof.**
1. Replace $u$ by $w^n$.
2. $n\neq 0$, since $v(0)=0$. So $v(w^n)=1$ forces $v(w)=1$ and $w\ne0$.
3. $(sw/w)^n=s(w^n)/w^n=1$.
4. Apply `New.eq_of_val_sub_lt_one` to the two $n$-th roots of unity $sw/w$ and $1$. Its hypothesis $v(sw/w-1)<1$ is D1.
5. Hence $sw/w=1$, so $sw=w$.

## D3. `New.Cohomology.ne_zero_of_tame_root`

**Statement.** Let $n\in\mathbb N$ with $v(n)=1$ and $y\in\Omega$ with $y^n=\pi$. Then $y\ne0$ and `NeZero n`. Here `hn` and `hy` are explicit, and $n,y$ are implicit.

**Proof.**
1. $n\ne0$, since $v(0)\neq 1$.
2. If $y=0$ then $0=y^n=\pi$, impossible because $\pi$ is a unit and $n\ne0$.

From here to the end of the `Cohomology` namespace, `hs`, `hn`, `hy` are included in every declaration.

## D4. `New.Cohomology.smul_root_eq_ratio_mul`

**Hypotheses, in order.** `hs`, `hn`, `hy`, then an implicit $b\in\Omega$ and an explicit `hb`: $b^n=\pi$.

**Conclusion.** $s\cdot b=\dfrac{s\cdot y}{y}\,b$.

**Proof.**
1. $(y/b)^n=1$.
2. D2, with $w=y/b$ and $u=1$, shows $s$ fixes $y/b$. So $sy/sb=y/b$.
3. D3 applied to $y$ and to $b$ shows both are nonzero. Hence $sy$ and $sb$ are nonzero as well.
4. Rearranging gives the claim.

## D5. `New.Cohomology.inertia_pow_smul_div`

**Hypotheses, in order.** `hs`, `hn`, `hy`, an instance that $\Gamma$ and $k$ act on $\Omega$ with commuting actions, and an explicit $i\in\mathbb N$.

**Conclusion.** $\dfrac{s^i\cdot y}{y}=\Big(\dfrac{s\cdot y}{y}\Big)^i$.

**Proof.** Induction on $i$.
- For $i=0$ both sides are $1$, using $y\ne0$ from D3.
- For $i+1$:
  - $s^i y$ is again an $n$-th root of $\pi$, because the action fixes the image of $k$.
  - Write $s^{i+1}=s\cdot s^i$ and apply D4 with $b=s^iy$. This gives $s(s^iy)=\frac{sy}{y}\,s^iy$.
  - Divide by $y$ and use the induction hypothesis.

---

## D6. `New.IsLocalGalois.exists_valuation_pow_inertia_index`

**Hypotheses, in order.** `hπ`, the topology and `IsLocalGalois` instances, and an explicit `hy_ne`: $y\neq0$ (with $y$ implicit). Neither `hn` nor `hy` is part of this statement.

**Conclusion.** There is $d\in\mathbb Z$ with
$$v(y)^{[I:\mathrm{Stab}_I(y)]}=\mathrm{val}_k(\pi)^d .$$

**Proof.**
1. Every element of $I$ lies in the decomposition group, by the first component of `IsFrob`.
2. Apply `New.Cohomology.exists_val_eq_pow_index` to the group $I$. This gives an element $c$ fixed by $I$ with $v(c)=v(y)^{\text{index}}$.
3. $c\ne0$, since otherwise $0\ge v(y)^{\text{index}}>0$.
4. View $c$ as an element of the additively written unit group, fixed by $I$. `New.IsLocalGalois.exists_ordRat_eq_intCast` gives $\mathrm{ordRat}(c)=d$ for some integer $d$.
5. `New.IsUniformiser.valuation_pow_eq_zpow_iff_mul_ordRat_eq` with exponent $1$ gives $v(c)^1=\mathrm{val}_k(\pi)^d$.
6. Combine with step 2.

## D7. `New.Cohomology.exists_inertia_smul_eq_of_orbit_subset`

**Hypotheses, in order.** `hπ`, the instances, then implicit $x,y\in\Omega$, a finite set $T\subseteq\Omega$, and $n\in\mathbb N$. Then the explicit hypotheses:
- $|T|\le n$;
- $\mathrm{val}_k(\pi)=v(x)^n$;
- for every $g\in I$, $g x\in T$;
- $y\in T$.

**Conclusion.** There is $g\in I$ with $g x=y$.

**Proof.**
1. `New.IsUniformiser.valuationVia_lt_one` gives $\mathrm{val}_k(\pi)<1$. Hence $x\neq0$ and $v(x)\ne1$. For $n=0$ the valuation identity would force $\mathrm{val}_k(\pi)=1$. For $n>0$, $v(x)=1$ would do the same, and $x=0$ would give $\mathrm{val}_k(\pi)=0$, which is impossible.
2. The $I$-orbit of $x$ is a subset of $T$.
3. **$n$ divides the orbit size.**
   - D6 for $x$ gives $d$ with $v(x)^{\text{index}}=\mathrm{val}_k(\pi)^d=(v(x)^n)^d$.
   - Since $v(x)\ne0,1$, integer powers of $v(x)$ are injective, so index $=nd$.
   - The orbit size equals the index of the stabiliser, so $n$ divides it.
4. The orbit is finite and nonempty, so its size is at least $n\ge|T|$.
5. A subset of $T$ of size at least $|T|$ equals $T$. So $y$ lies in the orbit of $x$.

## D8. `New.IsLocalGalois.exists_inertia_smul_eq_of_pow_eq`

**Hypotheses, in order.** `hπ`, the instances, implicit $x,y\in\Omega$ and $n\in\mathbb N$, then explicit `hn_pos`: $0<n$; `hx`: $x^n=\pi$; `hy`: $y^n=x^n$.

**Conclusion.** There is $g\in I$ with $g x=y$.

**Proof.**
1. Let $R$ be the finite set of distinct $n$-th roots of $x^n$. It has at most $n$ elements, since the multiset of roots has at most $n$ elements.
2. From `hx`, $\mathrm{val}_k(\pi)=v(x)^n$.
3. For $g\in I$, $(gx)^n=g(\pi)=\pi=x^n$. So $gx\in R$.
4. $y\in R$.
5. Apply D7.

## D9. `New.IsFrob.conj_mem_inertiaGroup`

The topological hypotheses and `hπ` are omitted here.

**Statement.** Let $q\in\mathbb N$ and $\varphi\in\Gamma$ with $\mathrm{IsFrob}(A,q,\varphi)$, and let $s\in I$ (a subtype element). Then $\varphi s\varphi^{-1}\in I$.

**Proof.**
1. `IsFrob.conj` applied to $s$, which is `IsFrob A 1`, gives that $\varphi s\varphi^{-1}$ satisfies `IsFrob` for $\varphi\cdot A$ with $q=1$.
2. $\varphi$ stabilises $A$ by the first part of its hypothesis, so $\varphi\cdot A=A$.

**Auxiliary private lemmas.**

**(a)** Let $f:I\to P$ be a monoid homomorphism with $\mathrm{Stab}_I(y)\le\ker f$, and assume `hn`, `hy`. Let $s,g\in I$ and $i\in\mathbb N$ with $gy/y=(sy/y)^i$. Then $f(g)=f(s)^i$.
- Proof. D3 and D5 show $g$ and $s^i$ act the same way on $y$. So they agree modulo $\mathrm{Stab}_I(y)$, hence modulo $\ker f$.

**(b)** Let $f:I\to P$ be a homomorphism with open kernel and $f(g)^n=1$ for all $g$. Let $M$ satisfy $[I:\ker f]\mid n^M$, and let $y_1$ satisfy $y_1^{n^Mn}=\pi$. Then $\mathrm{Stab}_I(y_1)\le\ker f$.
- Take $r$ in the stabiliser. By `fixingSubgroup_fixedFieldOf` it suffices to show $r$ fixes the fixed field of $\ker f$. Suppose $x$ in that field has $rx-x\neq0$.
- $\ker f$ is normal, so $rx-x$ is fixed by $\ker f$. The index $j=[\,I:\mathrm{Stab}_I(rx-x)\,]$ then divides $n^Mn$; write $n^Mn=jm$ with $m\in\mathbb N$.
- D6 gives $d\in\mathbb Z$ with $v(rx-x)^j=\mathrm{val}_k(\pi)^d=v(y_1)^{n^Mnd}=(v(y_1)^{md})^j$, whence $v(rx-x)=v(y_1)^{md}$.
- Put $w=(rx-x)/y_1^{md}$. Then $v(w)=1$.
- Since $r^n\in\ker f$, $r^nx=x$. A telescoping computation gives $\sum_{i<n}\big((r^iw)/w-1\big)=-n$.
- Each summand has valuation $<1$ by D1, so the sum has valuation $<1$. But $v(-n)=1$, a contradiction.

## D10. `New.IsLocalGalois.stabilizer_le_ker_of_pow_eq_one`

**Hypotheses, in order.** `hπ` (re-bound), `hn`, `hy`, an implicit monoid $P$, an explicit homomorphism $f:I\to P$, `hf`: $\ker f$ open, `hP`: $f(g)^n=1$ for all $g\in I$, and the instances.

**Conclusion.** $\mathrm{Stab}_I(y)\le\ker f$.

**Proof.**
1. $I/\ker f$ is finite, because $\ker f$ is open. Every element of the quotient has order dividing $n$. So `IsPGroup.exists_card_dvd_pow` gives $M$ with $[I:\ker f]\mid n^M$.
2. Choose $y_1$ with $y_1^{n^M}=y$, which is possible since $\Omega$ is algebraically closed. Then $y_1^{n^Mn}=\pi$ and $v(n^Mn)=1$. D3 gives $y_1\ne0$ and `NeZero (n^M n)`.
3. Private lemma (b) gives $\mathrm{Stab}_I(y_1)\le\ker f$.
4. Let $r\in\mathrm{Stab}_I(y)$. Pick $\xi$ with $\xi^n=ry_1/y_1$.
5. Then $(\xi y_1)^{n^Mn}=y_1^{n^Mn}$, because $ry=y$.
6. D8 gives $t\in I$ with $ty_1=\xi y_1$.
7. D5 gives $t^ny_1/y_1=\xi^n=ry_1/y_1$. So $r^{-1}t^n\in\mathrm{Stab}_I(y_1)\le\ker f$. Hence $f(r)=f(t)^n=1$, so $r\in\ker f$.

## D11. `New.IsLocalGalois.exists_map_eq_pow_of_isPrimitiveRoot`

**Hypotheses, in order.** As in D10 (`hπ`, `hn`, `hy`, $P$, $f$, `hf`, `hP`), then explicit $s\in I$, `hs_prim`: $sy/y$ is a primitive $n$-th root of unity, and $g\in I$.

**Conclusion.** There is $i\in\mathbb N$ with $f(g)=f(s)^i$.

**Proof.**
1. $(gy/y)^n=1$.
2. As $sy/y$ is primitive, $gy/y=(sy/y)^i$ for some $i$.
3. Apply private lemma (a), with $\mathrm{Stab}_I(y)\le\ker f$ supplied by D10.

## D12. `New.IsLocalGalois.map_conj_eq_pow_of_isFrob`

**Hypotheses, in order.** As in D10, then an explicit $s\in I$, implicit $q\in\mathbb N$ and $\varphi\in\Gamma$, and `hφ`: $\mathrm{IsFrob}(A,q,\varphi)$.

**Conclusion.** $f(\varphi s\varphi^{-1})=f(s)^q$. The element $\varphi s\varphi^{-1}$ is regarded as an element of $I$ by D9.

**Proof.** Apply private lemma (a) with $g=\varphi s\varphi^{-1}$ and $i=q$, using D10. It remains to show $(\varphi s\varphi^{-1})y/y=(sy/y)^q$.
1. Apply D4 with $b=\varphi^{-1}y$, which is an $n$-th root of $\pi$. This gives $s b=(sy/y)\,b$.
2. Apply $\varphi$ to get $(\varphi s\varphi^{-1})y/y=\varphi\cdot(sy/y)$.
3. $\zeta=sy/y$ satisfies $\zeta^n=1$. By `IsFrob.cyclotomicCharMod_eq` and `cyclotomicCharMod_eq_iff`, $\varphi\zeta=\zeta^q$.

## D13. `New.IsLocalGalois.tame_inertia`

**Hypotheses, in order.** `hπ`, `hn`, `hy` (all included), an implicit monoid $P$, an explicit $f:I\to P$, `hf`: $\ker f$ open, `hP`: $f(g)^n=1$ for all $g\in I$, and the instances.

**Conclusion.** The conjunction of:
1. $\mathrm{Stab}_I(y)\le\ker f$;
2. for every $s\in I$, both of:
   - if $sy/y$ is a primitive $n$-th root of unity, then for every $g\in I$ there is $i\in\mathbb N$ with $f(g)=f(s)^i$;
   - for all $q\in\mathbb N$ and $\varphi\in\Gamma$ with $\mathrm{IsFrob}(A,q,\varphi)$, there is a proof that $\varphi s\varphi^{-1}\in I$ such that, with that membership, $f(\varphi s\varphi^{-1})=f(s)^q$.

**Proof.** Assemble D10 for part 1. For part 2, use D11 for the first item, and D9 (membership) together with D12 for the second.

---

## D14. `New.Selmer.isUniformiser_ell`

**Statement.** The element $\ell\in\mathbb Q_\ell$, taken as the value of the unit made from the nonzero element $\ell$, is a uniformiser for `intQpBar ℓ`. Equivalently, for all $x\in\mathbb Q_\ell$: $v(x)<1\iff v(x)\le v(\ell)$.

**Proof.** Fix $x$. Convert both valuation conditions to norm conditions on $\mathbb Q_\ell$ using `valuation_intQpBar_lt_one_iff` and `valuation_intQpBar_le_iff`. The statement is then the $p$-adic fact `norm_lt_pow_iff_norm_le_pow_sub_one` with exponent $0$.

## D15. `New.Selmer.valuation_natCast_eq_one`

**Statement.** If $\ell\nmid M$, then the valuation of `intQpBar ℓ` at the image of $M$ in $\overline{\mathbb Q}_\ell$ equals $1$.

**Proof.**
1. It suffices to show $v(M)\le1$ and $\neg\,v(M)<1$.
2. By `valuation_intQpBar_lt_one_iff` this becomes $\|M\|\ge1$ (and $\le1$).
3. Write $M$ as the image of $M\in\mathbb Q_\ell$. `PadicAlgCl.norm_extends` turns the claim into a statement about the $\ell$-adic norm of $M$ in $\mathbb Q_\ell$.
4. That statement follows from $\ell\nmid M$.

## D16. `New.Selmer.apply_eq_pow_of_isFrob`

**Statement.** Let $\varphi\in G_\ell$ with $\mathrm{IsFrob}(\mathrm{intQpBar}\,\ell,q,\varphi)$. If $\ell\nmid M$ and $z^M=1$, then $\varphi(z)=z^q$.

**Proof.**
1. $M\ne0$, because $\ell\mid0$. So `NeZero M`.
2. D15 gives $v(M)=1$.
3. `IsFrob.cyclotomicCharMod_eq` gives that the cyclotomic character modulo $M$ at $\varphi$ is $q$.
4. `cyclotomicCharMod_eq_iff` turns this into: $\varphi$ acts as the $q$-th power on every $M$-th root of unity.

## D17. `New.Selmer.exists_apply_eq_pow`

**Statement.** If $\ell\nmid M$ and $z^M=1$, then for every $g\in G_\ell$ there is $n\in\mathbb N$ with $g(z)=z^{\ell^n}$.

**Proof.**
1. `frobenius_spec` for `isLocalGalois_padic` gives a Frobenius $\varphi$ for the residue cardinality. That cardinality is $\ell$, by `residueCard_padic`. It also gives that the products $\varphi^n i$ ($n\in\mathbb N$, $i$ in inertia) are dense in $G_\ell$.
2. The set of $g$ with $g(z)=z^{\ell^n}$ for some $n$ is closed, by `isClosed_setOf_smul`.
3. For $g=\varphi^ni$: `IsFrob.pow` shows $\varphi^n$ is a Frobenius for $\ell^n$. Then `IsFrob.mul_iff`, using that $i$ is `IsFrob` for $1$, shows $\varphi^ni$ is a Frobenius for $\ell^n$.
4. D16 gives $g(z)=z^{\ell^n}$.
5. Conclude by induction over the dense range.

## D18. `New.Selmer.exists_cyclotomicGp_eq_of_isClosed`

**Statement.** Let $S\subseteq G_p$ be closed and $a\in\mathbb N$. Suppose that for every $k\in\mathbb N$ and every primitive $p^{k+1}$-th root of unity $\zeta$ in $\overline{\mathbb Q}_p$, there is $g\in S$ with $g(\zeta)=\zeta^a$. Then there is $g\in S$ such that the underlying $p$-adic integer of the cyclotomic character value $\chi(g)\in\mathbb Z_p^\times$ equals $a$.

**Proof.**
1. The map $g\mapsto\chi(g)$ is continuous by `continuous_cyclotomicChar`. $G_p$ is compact, so the map is closed. The image of $S$ is therefore closed.
2. It suffices to show $a$ lies in the closure of the image. Let $\varepsilon>0$.
3. Choose $k$ with $p^{-k}<\varepsilon$ and a primitive $p^{k+1}$-th root $\zeta$. Take $g\in S$ with $g(\zeta)=\zeta^a$.
4. `cyclotomicCharMod_eq_of_isPrimitiveRoot` gives the character modulo $p^{k+1}$ equal to $a$. `cyclotomicCharMod_eq_of_dvd` descends this to modulo $p^k$.
5. `pow_dvd_cyclotomicChar_sub_iff` gives $p^k\mid\chi(g)-a$. So $|\chi(g)-a|\le p^{-k}<\varepsilon$.

## D19. `New.Selmer.exists_inertia_cyclotomicGp_eq`

**Statement.** If $\gcd(p,a)=1$, there is $g$ in the inertia group of `intQpBar p` in $G_p$ whose cyclotomic character value has underlying $p$-adic integer equal to $a$.

**Proof.** Apply D18 with $S$ the inertia group, which is closed by `isClosed_inertiaGroup`. Fix $s$ and a primitive $p^{s+1}$-th root $\xi$.
1. Let $T=\{\zeta-1:\zeta\text{ a primitive }p^{s+1}\text{-th root of unity}\}$. Then $|T|\le\varphi(p^{s+1})$, using the count of primitive roots.
2. $a$ is coprime to $p^{s+1}$, so $\xi^a$ is again primitive and $\xi^a-1\in T$.
3. It suffices to find an inertia element $g$ with $g(\xi-1)=\xi^a-1$.
4. Apply D7 with the uniformiser of D14, $n=\varphi(p^{s+1})$ and $x=\xi-1$.
   - The valuation hypothesis $\mathrm{val}(p)=v(\xi-1)^n$ follows from `norm_zeta_sub_one_pow`, which gives $\|\xi-1\|^{\varphi(p^{s+1})}=\|p\|$, together with `valuation_intQpBar_le_iff`.
   - The orbit hypothesis holds because $g(\xi-1)=g\xi-1$ and $g\xi$ is again primitive.

---

## D20. `New.Period.IsWeilPair.mul`

**Statement.** If $(j s,m)$ and $(j t,m')$ are Weil pairs, then $(j(st),m+m')$ is a Weil pair.

**Proof.**
1. Unfold the definition. Write $p^{m+m'}=p^{m'}\cdot p^m$ and $j(st)^{-1}=(jt)^{-1}(js)^{-1}$.
2. Apply `IsFrob.mul_iff` with $(js)^{-1}$ a Frobenius for $p^m$. The product is a Frobenius for $p^m p^{m'}$ iff $(jt)^{-1}$ is one for $p^{m'}$, which is the second hypothesis.

## D21. `New.Period.IsWeilPair.pow`

**Statement.** If $(j s,m)$ is a Weil pair and $n\in\mathbb N$, then $(j(s^n),nm)$ is a Weil pair.

**Proof.**
1. Unfold the definition. Use $j(s^n)=(js)^n$ and $(x^n)^{-1}=(x^{-1})^n$.
2. Rewrite $p^{nm}=(p^m)^n$.
3. Conclude by `IsFrob.pow`.

## D22. `New.Period.IsWeilPair.eq_pow_of_isFrob`

**Statement.** Let $(js,m)$ be a Weil pair, $q\in\mathbb N$, and suppose $(js)^{-1}$ satisfies `IsFrob` for `intQpBar p` with parameter $q$. Then $q=p^m$.

**Proof.**
1. Choose a prime $l\ge p+1$. Then $p\nmid l$.
2. D15 gives that the valuation of `intQpBar p` at $l$ is $1$.
3. `IsFrob.cyclotomicChar_eq`, applied to the assumption and to the Weil-pair hypothesis, shows that the $l$-adic cyclotomic character of $(js)^{-1}$ equals both $q$ and $p^m$ in $\mathbb Z_l$.
4. Injectivity of the cast from $\mathbb N$ to $\mathbb Z_l$ gives $q=p^m$.

---

## D23. `New.Selmer.apply_eq_self_of_mem_inertiaGroup`

(The variable `NeZero f` is omitted here.)

**Statement.** Suppose $p\nmid f$, $g$ lies in the inertia group of `intQpBar p` in $G_p$, $\zeta\in\overline{\mathbb Q}_p$, and $\zeta^f=1$. Then $g(\zeta)=\zeta$. All of these are explicit hypotheses.

**Proof.** Membership in inertia is `IsFrob` with $q=1$. Apply D16 with $q=1$ and $M=f$, then simplify $\zeta^1=\zeta$.

## D24. `New.Selmer.instNeZeroNatHSubHPowOfNat_lib`

**Statement.** An instance: for `ThePrime p` and `NeZero f`, the natural number $p^f-1$ is nonzero (natural subtraction).

**Proof.** $p\ge2$ and $f>0$ give $p^f>1$.

## D25. `New.Selmer.not_dvd_pow_sub_one`

**Statement.** For `ThePrime p` and `NeZero f`, $p\nmid p^f-1$ (natural subtraction).

**Proof.**
1. $p\mid x$ iff the image of $x$ in $\mathbb Z/p$ is $0$.
2. Since $p^f\ge1$, the image of $p^f-1$ is $p^f-1=0^f-1=-1$ in $\mathbb Z/p$, using $f\ne0$.
3. $-1\ne0$ in $\mathbb Z/p$, because $p$ is prime.
