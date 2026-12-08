---
module: "src/Lib/General/NumberTheory/FrobeniusOrbits.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cf35fc4d9aaa3458eae6727a430e84f9344d57979f26195efcb1032014798e8e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 0, "verified": 10, "wrong": 6}
---

# Setting

- The module has two parts. The first declaration, D1, lives in the namespace `New.DiscreteSeries`. D2 to D8 form a section called "InertResidue". After that, D9 to D15 sit inside `namespace New`. D16 is stated as `New.sum_eq_add_sum_units`.
- In the section InertResidue the following namespaces are open: `Nat`, `NumberField`, `New`, `HasPrimitiveRoot5040`, `FiniteField`, `Ideal`, `Quotient`, `selfAdjoint`.
- No type is required to lie in `Type`. Every type variable is `Type*`, i.e. universe-polymorphic.
- Nothing is marked noncomputable, and all declarations are theorems.
- Number-field notation: $\mathcal O_E$ is the ring of integers `𝓞 E`. For a finite place $w$ (a nonzero prime ideal of $\mathcal O_E$), $w.q$ is the absolute norm of $w.\mathrm{asIdeal}$. The involution `star` is complex conjugation on a CM field. It is a ring involution on $\mathcal O_E$ (`New.instStarRingRingOfIntegers_lib`) and acts on finite places by `New.instInvolutiveStarFinPlace`. `w.IsSplit` means $\bar w\ne w$.
- For D6 to D8 the ambient variables are as follows.
  - $E$ is a field with `[NumberField E]` and `[IsCMField E]`.
  - $w$ is an implicit finite place of $E$.
  - D6 and D7 additionally assume `[HasPrimitiveRoot5040 E]`. D8 carries the same variables, including this assumption.
  - D3 and D4 use the same variables but without `HasPrimitiveRoot5040`.
  - D5 takes $E$ explicitly, with the first three assumptions only.
- In the `New` namespace part (D9 to D15) the variables are as follows.
  - $k$ and $K$ are fields, $k$ is `Finite`, and `[Algebra k K]` holds.
  - Polynomials $k[X]$ and `aeval`/`aroots` are used. `Polynomial`, `FiniteField`, `Nat`, `Multiset` are open.
  - A low-priority local instance `Fintype.ofFinite` is in force.
  - $q := \mathrm{Nat.card}\,k$ throughout.

## D1. `New.DiscreteSeries.zpow_sum_of_ne_zero`

Let $\iota, K$ be types, with $K$ a field. Let $s\in K$ with $hs : s\neq 0$. Let $t$ be a finite set (`Finset`) of $\iota$ and $f:\iota\to\mathbb Z$. Then, with integer powers,
$$s^{\sum_{i\in t} f(i)}=\prod_{i\in t}s^{f(i)}.$$

Proof: induction on $t$ by adding one element at a time (`Finset.cons_induction`).
- The empty case is by simplification.
- For $t' = \mathrm{cons}\ a\ t$, rewrite the sum and the product of a cons. Then apply `zpow_add₀` (using $s\ne0$), and finish with the induction hypothesis.

## D2. `New.card_selfAdjoint`

Let $k$ be a field with a `StarRing` structure, and `Finite`. Let $i\in k$ with $hi\_sq: i\cdot i=-1$ and $hi\_moved:\ \bar i\neq i$ (where $\bar x$ is `star x`). Write $S=\mathrm{selfAdjoint}\ k=\{x:\bar x=x\}$. Then
$$|S|^2=|k|\quad\text{and}\quad |S|\equiv 3 \pmod 4,$$
where the sizes are `Nat.card`.

Proof.
- First show $\bar i=-i$. Both $i$ and $\bar i$ square to $-1$, so $\bar i=\pm i$, and $\bar i\ne i$ rules out the plus sign. This is done by a `grind` call using `star_mul`, `star_neg`, `star_one`, `mul_self_eq_mul_self_iff`.
- Then $2\neq0$ in $k$: otherwise $-i=i$.
- For $|S|^2=|k|$: rewrite $|S|^2$ as $|S\times S|$ and give a bijection $S\times S\to k$ by $(x,y)\mapsto (x-iy)/2$. Its inverse is $z\mapsto (z+\bar z,\ iz+\overline{iz})$, both components being self-adjoint (`.add_star_self`).
  - The right-inverse identity is by `grind` with `star_mul'`.
  - For the left inverse, take self-adjoint $x,y$. Then $\overline{(x-iy)/2}=(x+iy)/2$, using $\bar i=-i$, and the components are recovered by `grind`.
- For $|S|\equiv3\pmod 4$: take a `Fintype` structure on $S$. Show $-1$ is not a square in $S$. Suppose $x\in S$ with $x\cdot x=-1$. Then $x x=ii$, so $x=\pm i$. Both are impossible since $\bar x=x$ while $\bar i\ne i$ and $\overline{-i}=i\ne -i$ (using $2\ne0$). Now use `isSquare_neg_one_iff` (a finite field has $-1$ a square iff its cardinality is not $\equiv 3 \bmod 4$). Together with double negation elimination and `Fintype.card_eq_nat_card`, this gives $|S|\%4=3$.

## D3. `New.two_notMem_of_star_eq`

Hypotheses: $\beta\in\mathcal O_E$ (implicit), $h\beta:\ \beta+\bar\beta=1$, $h\_even:\ 2\mid \beta\bar\beta$ in $\mathcal O_E$, and $hw:\ \bar w=w$. Conclusion: $2\notin w.\mathrm{asIdeal}$.

Proof. Assume $2\in w$.
- For every $x$, $\bar x\in w\iff x\in w$. This follows from `New.mem_star_place` and $hw$.
- Since $2\mid\beta\bar\beta$, we get $\beta\bar\beta\in w$ (`mem_of_dvd`).
- Since $w$ is prime, $\beta\in w$ or $\bar\beta\in w$. In either case $\beta\in w$, using the star-invariance.
- Then $\bar\beta\in w$ too, so $\beta+\bar\beta=1\in w$. This contradicts primality of $w$ (`one_notMem`).

## D4. `New.exists_sq_eq_q_of_star_eq`

Hypotheses: $i,\beta\in\mathcal O_E$ (implicit), $hi\_sq: i\cdot i=-1$, $hi\_star:\bar i=-i$, $h\beta:\beta+\bar\beta=1$, $h\_even:2\mid\beta\bar\beta$, $hw:\bar w=w$. Conclusion: there is $r\in\mathbb N$ with $r^2=w.q$ and $r\%4=3$.

Proof.
- Let $\kappa=\mathcal O_E/w$, a field via `Quotient.field`, and $\pi:\mathcal O_E\to\kappa$ the quotient map.
- Conjugation induces a ring endomorphism of $\kappa$ via `quotientMap`. It is well defined since $x\in w\Rightarrow \bar x\in w$ by `mem_star_place` and $hw$.
- It is an involution because star is an involution on $\mathcal O_E$ and $\pi$ is surjective. So $\kappa$ becomes a `StarRing` through `New.starRingOfInvolution`.
- $\pi(i)^2=-1$.
- $2\ne0$ in $\kappa$, by D3 together with the fact that $\pi(2) = 0$ iff $2\in w$.
- $\overline{\pi i}=-\pi i$, and hence $\overline{\pi i}\neq\pi i$ (by `grind`, using $2\ne0$).
- Rewrite $w.q$ as the cardinality of $\kappa$ (`absNorm_apply`, `Submodule.cardQuot_apply`).
- Apply D2 with $k=\kappa$ and $r=|\mathrm{selfAdjoint}\ \kappa|$.

## D5. `New.finite_prime_q_star_eq`

Let $E$ (explicit) be a number field with `IsCMField`. Then the set $\{w:\mathrm{FinPlace}\ E\mid w.q\text{ is prime}\wedge \bar w=w\}$ is finite.

Proof.
1. There is $y\in\mathcal O_E$ with $y-\bar y\ne0$. Otherwise every integer is fixed by conjugation. Every element of $E$ is a quotient of integers, so complex conjugation on $E$ would be the identity. This contradicts `IsCMField.complexConj_ne_one`.
2. The set of finite places $w$ with $y-\bar y\in w$ is finite. This is because $y-\bar y\ne0$ has finitely many prime divisors (`finite_factors`, `dvd_span_singleton`).
3. It suffices to show every $w$ in the set lies in this set. Let $q=w.q$ be prime and $\bar w=w$.
   - The residue field $\mathcal O_E/w$ has prime cardinality $q$. By `mem_zmultiples_of_prime_card` there is $n\in\mathbb Z$ with $\pi(y)=n\cdot1$. Hence $y-n\in w$.
   - Since $\bar w=w$, also $\overline{y-n}=\bar y-n\in w$.
   - Subtracting gives $y-\bar y\in w$.

## D6. `New.HasPrimitiveRoot5040.isSplit_of_two_mem`

Hypothesis: $h\_two: (2:\mathcal O_E)\in w.\mathrm{asIdeal}$, with $E$ having `HasPrimitiveRoot5040`. Conclusion: $w$ is split, i.e. $\bar w\ne w$.

Proof. Use `exists_mul_self_eq_neg_one_and_mul_star_eq_two` to get $\omega$ with $\omega+\bar\omega=1$ and $\omega\bar\omega=2$ (the $i$ part is discarded). Suppose $\bar w=w$. Then D3, applied with $\beta=\omega$ and $2\mid\omega\bar\omega$, gives $2\notin w$. This contradicts $h\_two$.

## D7. `New.HasPrimitiveRoot5040.exists_sq_eq_q_of_inert`

Hypothesis: $hw:\bar w=w$ (with `HasPrimitiveRoot5040 E`). Conclusion: $\exists r\in\mathbb N$, $r^2=w.q\wedge r\%4=3$.

Proof. Obtain $i,\omega$ from `exists_mul_self_eq_neg_one_and_mul_star_eq_two`, with $i^2=-1$, $\bar i=-i$, $\omega+\bar\omega=1$, $\omega\bar\omega=2$. Apply D4 with $\beta=\omega$ and $2\mid\omega\bar\omega$ taken from $\omega\bar\omega = 2$.

## D8. `New.isSplit_of_q_prime`

Hypothesis: $hq\_prime$: $w.q$ is prime (with `HasPrimitiveRoot5040 E`). Conclusion: $w.\mathrm{IsSplit}$.

Proof. Suppose $\bar w=w$. By D7 there is $r$ with $r^2=w.q$. Then the prime $w.q$ would be a square, which is impossible by `Nat.Prime.not_prime_pow` (exponent $2$).

## D9. `New.pow_pred_eq_one_iff` (simp lemma)

For $K$ a field, $x\in K$, $Q\in\mathbb N$ with $hQ: 2\le Q$:
$$x^{Q-1}=1\iff x\ne0\wedge x^Q=x.$$
Proof: by `grind`, using `pow_sub₀` and `zero_pow`.

## D10. `New.algebraMap_pow_card_pred_eq_one` (simp lemma)

For $a\in k^\times$ (a unit of the finite field $k$), $(\mathrm{algebraMap}\ k\ K\ a)^{|k|-1}=1$ in $K$. Proof: simplify, moving the power inside the algebra map (`map_pow`), and apply `pow_card_sub_one_eq_one`.

## D11. `New.root_pow_card_pow_eq_self_iff`

Hypotheses: $P\in k[X]$ irreducible, $x\in K$ with $\mathrm{aeval}\ x\ P=0$, and $n\in\mathbb N$ (implicit). Conclusion:
$$x^{q^n}=x\iff \deg P\mid n.$$
Proof: an irreducible $P$ has $\deg P\mid n$ iff $P\mid X^{q^n}-X$ (`Irreducible.natDegree_dvd_iff_dvd_X_pow_card_pow_sub_X`). Since $x$ is a root of $P$, $P\mid g$ iff $g(x)=0$ (`Irreducible.dvd_iff_aeval_eq_zero`). Here $g=X^{q^n}-X$, and then use `sub_eq_zero`.

## D12. `New.root_pow_card_pow_eq_iff_modEq`

Same hypotheses ($P$ irreducible, $x$ a root), with $a,b\in\mathbb N$. Conclusion:
$$x^{q^a}=x^{q^b}\iff a\equiv b\pmod{\deg P}.$$

Proof. First, $u^q=v^q\iff u=v$ in $K$, because the Frobenius algebra endomorphism is injective. Then induct on $(a,b)$ by `Nat.recDiagAux`.
- Case $a=0$, $b=n$: reduces by symmetry and `modEq_iff_dvd'` to D11.
- Case $b=0$: reduces to D11 via `modEq_zero_iff_dvd`.
- Step $(m+1,n+1)$: $x^{q^{m+1}}=(x^{q^m})^q$. Cancel Frobenius using injectivity, use the induction hypothesis, and use that adding $1$ to both sides preserves the congruence (`ModEq.add_iff_right`).

## D13. `New.aroots_eq_frobenius_orbit`

For $P$ irreducible and $x$ a root of $P$ in $K$: the multiset of roots of $P$ in $K$ (`P.aroots K`) equals the multiset $\{x^{q^i}: i\in\{0,\dots,\deg P-1\}\}$, i.e. the image of `range P.natDegree` under $i\mapsto x^{q^i}$.

Proof.
- Each $x^{q^i}$ is a root of $P$, because it is the image of $x$ under a power of the Frobenius algebra homomorphism (`aeval_algHom_apply`).
- The multiset $\{x^{q^i}\}$ has no duplicates. Indeed, `range` is nodup and the map is injective on it: if $x^{q^a}=x^{q^b}$ with $a,b<\deg P$, then D12 gives $a\equiv b\bmod\deg P$, so $a=b$ (`ModEq.eq_of_lt_of_lt`).
- A nodup multiset all of whose elements are roots is $\le$ `aroots` (`le_iff_subset`, with $P\ne0$).
- The cardinality of `aroots` is at most $\deg P$ (`card_roots'`). So the orbit multiset, which has $\deg P$ elements, equals `aroots` (`eq_of_le_of_card_le`).

## D14. `New.aroots_pow_eq_frobenius_orbit`

For $P$ irreducible, $x$ a root, and $j\in\mathbb N$ (implicit): both
$$(P^j).\mathrm{aroots}\ K=\{x^{q^i}: i\in \mathrm{range}(\deg(P^j))\}\quad\text{and}\quad x^{q^{\deg(P^j)}}=x.$$

Proof.
- By D11, $x^{q^{j\deg P}}=x$ for every $j$, since $\deg P\mid j\deg P$. Rewrite $\deg(P^j)=j\deg P$ (`natDegree_pow`). This gives the second claim.
- For the first claim, induct on $j$.
  - The case $j=0$ is by simplification.
  - For $j+1$: write $P^{j+1}=P^j\cdot P$. Then `aroots_mul` (nonzero since $P\ne0$) splits the multiset, and we apply the induction hypothesis and D13.
  - Split `range` of $(j+1)\deg P$ as $\deg P$ plus the shifted range (`range_add`). Use `map_map`, `pow_add`, `pow_mul` and the fixed-point fact $x^{q^{j\deg P}}=x$ to see that the second block equals the first orbit.

## D15. `New.exists_pow_card_pow_eq_of_root`

For $P$ irreducible and $x,y\in K$ both roots of $P$: there is $i<\deg P$ with $x^{q^i}=y$.

Proof. $y$ is in `P.aroots K` (`mem_aroots`, using $P\neq0$ and the root property). Rewrite this multiset using D13 and read off membership in the image of the range.

## D16. `New.sum_eq_add_sum_units`

Let $N\in\mathbb N$ with `Fact N.Prime`, let $V$ be an additive commutative monoid, and let $f:\mathbb Z/N\to V$. Then
$$\sum_{c\in\mathbb Z/N} f(c)=f(0)+\sum_{c\in(\mathbb Z/N)^\times} f(c),$$
where in the second sum $c$ is cast to $\mathbb Z/N$ via the unit's underlying value.

Proof. Use `Fintype.sum_eq_add_sum_subtype_ne` to separate the term at $0$ from the sum over nonzero elements. Then reindex that sum over the units by the equivalence `unitsEquivNeZero` (`Equiv.sum_comp`), valid since $N$ is prime.
