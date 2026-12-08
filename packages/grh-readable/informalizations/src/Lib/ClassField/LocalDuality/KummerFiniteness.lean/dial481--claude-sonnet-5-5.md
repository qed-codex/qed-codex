---
module: "src/Lib/ClassField/LocalDuality/KummerFiniteness.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ea45fc47f83b7b00f8c36ce5aef570c9cf43353ab605973b98a675cee11776a5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 6, "verified": 4, "wrong": 0}
---

# Setting

The module has two sections.

**Section `LocalPowerIndex`.** It opens the namespaces `Ideal`, `Quotient`, `Nat`, `Polynomial`, `Valuation`, `IsLocalRing`, `Function.Exact` (as a namespace) `Module` and `LinearMap`. The first six declarations are stated with full names `New.…`. Inside their statements and proofs, names from namespace `New` (`IsLocalGalois`, `IsUniformiser`, `valRingBelow`, `cokerKerIndex`, `unitsModule`, …) are resolved in `New`.

**Section `LocalFiniteness`.** It opens `Nat`, `Function`, `HasEnoughRootsOfUnity`, `NeZero`, `LinearMap`, `CommGroup` and `Ideal`. It sits inside the namespace `New.IsLocalGalois`. It has the following ambient variables:

- Types `Γ k Ω : Type`, all in `Type` and not in an arbitrary universe.
- `Γ` is a group with a topology.
- `k` and `Ω` are fields, and `Ω` is a `k`-algebra.
- `Γ` acts on `Ω` by ring automorphisms (`MulSemiringAction`).
- `A : ValuationSubring Ω`, implicit.

No definition in the module is noncomputable, since the module contains only theorems.

**Notation.**

- $v$ denotes `A.valuation`, the multiplicative valuation of $\Omega$ attached to $A$, with values in `A.ValueGroup`.
- For a field $L$ with an algebra map to $\Omega$, $w$ denotes the comap of $v$ to $L$.
- $\mathcal O_L$ denotes `valRingBelow L A`, the valuation ring $A\cap L$ of $L$.
- `IsLocalGalois Γ L A` is a class (a Prop) asserting the following:
  - $\Gamma$ is the pro-Galois group of $\Omega/L$.
  - $\Omega$ is algebraically closed of characteristic 0.
  - Every element of $\Gamma$ stabilises $A$.
  - $\mathcal O_L$ is a discrete valuation ring with finite residue field.
- `cokerKerIndex f` is $\#\mathrm{coker} f/\#\ker f \in\mathbb Q$ (zero if either group is infinite). An integer $l$ is read as multiplication by $l$ on a module.
- `DiscreteUnits Ω` is $\Omega^\times$ written additively.

---

## D1. `New.exists_root_near_one`

**Statement.** Let $\Omega$ be a field in an arbitrary universe, algebraically closed, and let $A$ be a valuation subring of $\Omega$. Let $l\in\mathbb N$, $a\in\Omega$ and $r\in$ `A.ValueGroup` be implicit, with $r\ne 0$. Assume $v(a-1)\le v(l)\cdot r$. Then there exists $z\in\Omega$ with $a=z^l$ and $v(z-1)\le r$.

**Proof.** Argue by contradiction: assume every $l$-th root $z$ of $a$ has $v(z-1)>r$.

1. Then $a\neq 1$. Otherwise $z=1$ would be a root with $v(z-1)=0\le r$.
2. Put $P=C(a)-X^l$. Since $\Omega$ is algebraically closed, $P$ splits. Because $P(1)=a-1\ne 0$, the logarithmic derivative formula gives $P'(1)/P(1)=\sum_{z\in \mathrm{roots}(P)}1/(1-z)$.
3. Each root $z$ has $v(z-1)>r$, so $v(1/(1-z))<r^{-1}$. Each summand therefore lies in the additive subgroup $\{x: v(x)<r^{-1}\}$, and so does the sum.
4. Since $P'(1)=-l$ and $P(1)=a-1$, this says $v(l)/v(a-1)<r^{-1}$. Hence $v(l)\,r<v(a-1)$, contradicting the hypothesis.

---

## D2. `New.exists_local_root_near_one`

**Statement.** The parameters are as follows.

- Explicit: `Γ : Type*`.
- Implicit: types $L,\Omega:$ `Type`.
- Structure on them: $\Gamma$ is a group with a topology, $L,\Omega$ are fields, $\Omega$ is an $L$-algebra, and $\Gamma$ acts on $\Omega$ by ring automorphisms.
- Explicit: `A : ValuationSubring Ω`.
- Instance: `hLocal : IsLocalGalois Γ L A`.
- Implicit: $l\in\mathbb N$ with `NeZero l`, $a\in L$, and $r\in$ `A.ValueGroup`.
- Hypotheses, in order: `hr : r ≠ 0`, `hr_lt : r < v(l)`, and `ha : v(algebraMap a − 1) ≤ v(l)·r`.

The conclusion is that there is $x\in L$ with $a=x^l$ and $v(\mathrm{algebraMap}(x)-1)\le r$.

**Proof.**

1. $\Omega$ is algebraically closed, since `hLocal` extends `IsAlgClosed`. Apply D1 to the image of $a$ to get $z\in\Omega$ with $\mathrm{algebraMap}(a)=z^l$ and $v(z-1)\le r$.
2. Then $v(z)=1$. Indeed $v(z-1)\le r<v(l)\le 1$, so $v(z-1)<v(1)$ and $v(z)=v(1)=1$ by the ultrametric property. Hence $z\ne0$.
3. $z$ is fixed by every $g\in\Gamma$.
   - Elements of $\Gamma$ lie in the decomposition group, so they preserve $v$. Hence $v(g\cdot(z-1))\le r$.
   - Therefore $v(g z/z-1)<v(l)$, because $v(z)=1$ and $r<v(l)$.
   - Also $(gz/z)^l=1$, since $g\cdot z^l=z^l$.
   - By `New.eq_of_pow_eq_one_of_val_sub_lt`, $gz/z=1$.
4. By the Galois-group invariance property (`hLocal.isInvariant`), $z=\mathrm{algebraMap}(x)$ for some $x\in L$. Injectivity of $\mathrm{algebraMap}$ gives $a=x^l$, and the valuation bound is the one already established for $z$.

---

## D3. `New.IsLocalGalois.finite_quotient_span_singleton`

**Statement.** Let $\Gamma,L,\Omega:$ `Type`, with the usual structure and an implicit valuation subring $A$ of $\Omega$. Let `hLocal : IsLocalGalois Γ L A` be an explicit hypothesis, and let $x\in\mathcal O_L$ be implicit with $x\ne0$. Then the quotient $\mathcal O_L/(x)$ is finite.

**Proof.** $\mathcal O_L$ is a DVR with finite residue field, both by `hLocal`. In a DVR a nonzero principal ideal is a power of the maximal ideal, so $(x)=\mathfrak m^k$. A quotient by an ideal is finite (given finite residue field) iff the ideal contains some power of the maximal ideal. That criterion is met here.

---

## D4. `New.eq_one_of_pow_eq_one_of_valuation_sub_lt`

**Statement.** Let $L,\Omega:$ `Type` be fields with $\Omega$ an $L$-algebra, and let $A$ be a valuation subring of $\Omega$. Let $l\in\mathbb N$ and $u\in L$ be implicit. Assume $u^l=1$ and $v(\mathrm{algebraMap}(u)-1)<v(l)$. Then $u=1$.

**Proof.** Apply `New.eq_of_pow_eq_one_of_val_sub_lt` to $x=\mathrm{algebraMap}(u)$ (so $x^l=1$) and $y=1$. This gives $\mathrm{algebraMap}(u)=1$, and the injectivity of $\mathrm{algebraMap}$ gives $u=1$.

---

## D5. `New.IsLocalGalois.exists_surjective_ord`

**Statement.** The data are as follows.

- Types $\Gamma,L,\Omega:$ `Type` with the usual structure, and an implicit valuation subring $A$.
- `hLocal : IsLocalGalois Γ L A`, explicit.
- $\pi\in L^\times$ implicit, with `hπ : IsUniformiser A π.val`.
- $Y:$ `Type`, implicit, an additive commutative group.
- `y : Y ≃+ Additive Lˣ`, explicit.

The conclusion is that there is an additive map $f:Y\to\mathbb Z$ that is surjective and satisfies the following. For all $a\in Y$ and $n\in\mathbb Z$,
$$w\big((y\,a).\mathrm{toMul}\big)=w(\pi)^n\iff f(a)=n,$$
where $w=v\circ\mathrm{algebraMap}$ as a valuation on $L$.

**Proof.**

1. For each $a$, `hπ.exists_valuationVia_eq_zpow` supplies an integer $n$ with $w((y a)\text{ as an element of }L)=w(\pi)^n$. This uses that the unit is nonzero. Choose such an integer $\mathrm{ord}(a)$.
2. Since $w(\pi)>0$ and $w(\pi)<1$ (so $w(\pi)\ne 1$), $n\mapsto w(\pi)^n$ is injective. Hence $\mathrm{ord}(a)=n$ whenever $w((y a))=w(\pi)^n$.
3. $\mathrm{ord}$ is additive, by multiplicativity of $w$, `zpow_add₀`, and uniqueness of the exponent.
4. Take $f=\mathrm{ord}$ as an additive hom.
   - Surjectivity: $n$ is the image of $y^{-1}(n\cdot\pi)$, where $\pi$ is viewed in $\mathrm{Additive}\,L^\times$.
   - The iff: the forward direction is uniqueness of the exponent, and the reverse is `h_ord`.

---

## D6. `New.cokerKerIndex_local_units`

**Statement.** The data are as follows.

- Types $\Gamma,L,\Omega:$ `Type` with the usual structure and an implicit valuation subring $A$.
- `hLocal : IsLocalGalois Γ L A`, explicit.
- $l\in\mathbb N$ explicit, with `NeZero l`.
- $Y:$ `Type`, implicit, an additive commutative group.
- `y : Y ≃+ Additive Lˣ`, explicit.

Then `cokerKerIndex (l : End ℤ Y) ≠ 0`, and
$$\mathrm{cokerKerIndex}(l\cdot\mathrm{id}_Y)=l\cdot\#\big(\mathcal O_L/(l)\big)\quad\text{in }\mathbb Q.$$

**Proof.**

1. **Setup.**
   - Get a uniformiser $\pi$ (`exists_isUniformiser`). $L$ has characteristic 0, since it embeds in $\Omega$.
   - $\mathcal O_L/(l)$ is finite by D3.
   - Let $w=v\circ\mathrm{algebraMap}$. Then $w(l\pi)<v(l)$. Moreover, $x/(l\pi)\in\mathcal O_L\iff w(x)\le w(l\pi)$.
2. **The order map.** By D5 get a surjective $f_0:Y\to\mathbb Z$ with the iff property. Let $f$ be the $\mathbb Z$-linear map. Elements of $\ker f$ correspond to units of $w$-valuation 1.
3. **The subgroup $V$.** Let $V\subseteq\ker f$ be the subgroup of $a$ with $((y a)-1)/(l\pi)\in\mathcal O_L$. This is a subgroup because of the valuation estimates.
4. **A map into $V$.** For $x$ with $w(x)\le w(l\pi)$, set $\mathrm{oneAdd}(x)=y^{-1}(1+x)\in V$. This has valuation 1 by the ultrametric property.
5. **$\ker f/V$ is finite.** Map $\ker f/V$ injectively into $\mathcal O_L/(l\pi)$ by $a\mapsto$ class of $y(\mathrm{out}\,a)$. This target is finite by D3. Injectivity: if two images agree, then $l\pi\mid u_a-u_b$, hence the quotient class is trivial.
6. **Multiplication by $l$ on $V$ is injective.** If $a\in V$ has $l a=0$, then $u^l=1$ and $w(u-1)\le w(l\pi)<v(l)$. By D4, $u=1$.
7. **The reduction map.**
   - The identity $\frac{st-1}{l\pi}-\big(\frac{s-1}{l\pi}+\frac{t-1}{l\pi}\big)=l\cdot\frac{s-1}{l\pi}\frac{t-1}{l\pi}\pi$ makes $\mathrm{red}:V\to\mathcal O_L/(l)$, $a\mapsto\big[\frac{u_a-1}{l\pi}\big]$, additive.
   - `red` is surjective: given $x$, use $\mathrm{oneAdd}(x\,l\pi)$.
   - The sequence $V\xrightarrow{l}V\xrightarrow{\mathrm{red}}\mathcal O_L/(l)$ is exact. The composite is zero because the class of $l$ is zero in the quotient. If $\mathrm{red}(a)=0$, then $v(u-1)\le v(l)\,w(l\pi)$, and D2 applies with $r=w(l\pi)$. It yields $x$ with $u=x^l$ and $w(x-1)\le w(l\pi)$, and then $a=l\cdot\mathrm{oneAdd}(x-1)$.
8. **Index on $V$.** Exactness and surjectivity give $\mathrm{coker}(l|_V)\cong\mathcal O_L/(l)$, and the kernel is trivial. So $\mathrm{cokerKerIndex}(l|_V)=\#(\mathcal O_L/(l))$, which is nonzero.
9. **Index on $\ker f$.** Comparing $V\hookrightarrow\ker f$ (finite cokernel) via `cokerKerIndex_natCast_eq_of_ne_zero`, the index of $l$ on $\ker f$ equals the same number.
10. **Conclusion.** Apply `cokerKerIndex_mul_of_exact` to $0\to\ker f\to Y\xrightarrow{f}\mathbb Z\to0$. Together with `cokerKerIndex_eq_pow_finrank` for $\mathbb Z$ (index $l$), this gives index on $Y$ $=\#(\mathcal O_L/(l))\cdot l$, and it is nonzero.

---

## D7. `New.IsLocalGalois.card_kummer_cocycles`

**Statement.** In the namespace and variables of the Setting, assume `[hLocal : IsLocalGalois Γ k A]`, and let $n:\mathbb N$ be explicit with `NeZero n`. Let $c$ be the cardinality (`Nat.card`) of the kernel of multiplication by $n$ on $Z^1(\Gamma,\mathrm{Ω}^\times)$. Here $Z^1$ is `Z1 (unitsModule Γ).ρ`, the $\mathbb Z$-module of continuous 1-cocycles $\Gamma\to$ `DiscreteUnits Ω`. Then $0<c$ and $c=n^2\cdot\#\big(\mathcal O_k/(n)\big)$. The statement is a `let` of $c$ followed by a conjunction.

**Proof.**

1. The coboundary map $\Omega^\times\to Z^1$ is surjective by Hilbert 90 (`hilbert90_unitsRep`).
2. Let $K=$ the $\Gamma$-invariants of `unitsRep`. By `DiscreteUnits.ofBase_bijective`, $K\simeq\mathrm{Additive}\,k^\times$. D6 (for this equivalence, inverted) gives that the index of $n$ on $K$ is nonzero and equals $n\cdot\#(\mathcal O_k/(n))$.
3. The sequence $K\hookrightarrow\Omega^\times\xrightarrow{\text{coboundary}}Z^1$ is exact, and the coboundary is surjective. By `cokerKerIndex_mul_of_exact`, the index of $n$ on $\Omega^\times$ is the product of the indices on $K$ and on $Z^1$.
4. Multiplication by $n$ is surjective on $\Omega^\times$, because $\Omega$ is algebraically closed (`exists_nsmul`). It is also surjective on $Z^1$, since the composite $\Omega^\times\to Z^1$ is surjective and $n$ commutes with it.
5. So both cokernels are trivial. The kernel of $n$ on $\Omega^\times$ is the group of $n$-th roots of unity, of order $n$ (`natCard_rootsOfUnity`). The identity from step 3 becomes $1/n=n\,\#(\mathcal O_k/(n))\cdot(1/c)$ in $\mathbb Q$.
6. Hence $c\ne0$ (otherwise $1/n=0$). Solving gives $c=n^2\#(\mathcal O_k/(n))$, and positivity follows.

---

## D8. `New.IsLocalGalois.finite_ker_natCast_Z1_unitsModule`

**Statement.** Assume `[IsLocalGalois Γ k A]` and let $n:\mathbb N$ be explicit with `NeZero n`. Then the kernel of multiplication by $n$ on `Z1 (unitsModule Γ).ρ` is finite.

**Proof.** By D7 the cardinality is positive, hence nonzero, so the kernel is finite (`Nat.finite_of_card_ne_zero`).

---

## D9. `New.IsLocalGalois.card_ker_natCast_Z1_unitsModule`

**Statement.** Assume `[IsLocalGalois Γ k A]` and let $n:\mathbb N$ be explicit with `NeZero n`. Then
$$\#\ker\big(n\text{ on }Z^1(\Gamma,\Omega^\times)\big)=n^2\cdot\#\big(\mathcal O_k/(n)\big).$$

**Proof.** This is the second component of D7.

---

## D10. `New.IsLocalGalois.finite_Z1`

**Statement.** Assume `[IsLocalGalois Γ k A]`. Let $R:$ `Type` be a commutative ring (strict-implicit binder), and let $M$ be a discrete $\Gamma$-module over $R$ with `Finite M` (i.e. the underlying type is finite). Then the module of continuous 1-cocycles `Z1 M.ρ` is finite.

**Proof.**

1. **An open normal subgroup acting trivially.**
   - The action of $\Gamma$ on the (finite, discrete, hence compact) Cartier dual $\mathrm{Hom}(M,\Omega^\times)$ is continuous.
   - By `exists_openNormalSubgroup_apply_eq`, there is an open normal subgroup $U$ with $u\cdot f=f$ for all $u\in U$ and all $f$.
   - This means $f(u\,x)=u\cdot f(x)$ for $u\in U$, $x\in M$ and $f\in\mathrm{Hom}(M,\Omega^\times)$.
2. **Apply D7 to $U$.**
   - $U$ is the pro-Galois group over the fixed field of $U$. By `IsLocalGalois.of_finite`, its `isLocalGalois` field provides an `IsLocalGalois` structure for $U$.
   - D7 for $U$ and $n=\#M$ (nonzero) gives a positive cardinality for the $n$-torsion of $Z^1(U,\Omega^\times)$. Fix an equivalence $e$ of this torsion with a `Fin` type.
3. **The restriction map.** For $z\in Z^1(M)$ and $f\in\mathrm{Hom}(M,\Omega^\times)$, define $\mathrm{res}(z)(f)=e(u\mapsto f(z(u)))$.
   - The map $u\mapsto f(z(u))$ is continuous, since $z$ is.
   - It is a $U$-cocycle: the cocycle relation of $z$ together with the equivariance of step 1 gives $f(z(gg'))=f(z g)+g\cdot f(z g')$.
   - It is killed by $n$, because $n$ kills $M$.
4. **An injection into a finite set.** Define $z\mapsto\big(q\mapsto z(\mathrm{out}\,q)\text{ for }q\in\Gamma/U,\ \mathrm{res}(z)\big)$. Its target is the product of the finite sets $\Gamma/U\to M$ and $\mathrm{Hom}(M,\Omega^\times)\to\mathrm{Fin}$. Both are finite, since $\Gamma/U$ is finite ($U$ is open) and $\mathrm{Hom}(M,\Omega^\times)$ is finite.
5. **Injectivity.** Suppose $y,z$ have the same image.
   - For $u\in U$, $f(y(u))=f(z(u))$ for all $f$, from equality of $\mathrm{res}$ and injectivity of $e$. Characters $M\to\Omega^\times$ separate points of $M$, so $y(u)=z(u)$.
   - Any $g\in\Gamma$ is $g=\mathrm{out}(gU)\cdot u$ with $u\in U$. The cocycle relation expresses $y(g)$ through $y(\mathrm{out}(gU))$ and $y(u)$, and the same for $z$.
   - These agree, so $y=z$.

Hence `Z1 M.ρ` is finite.
