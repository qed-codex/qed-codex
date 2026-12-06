---
module: "src/Lib/General/NumberTheory/CoefficientRings.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2b099b37add4dc83b995be39df2073cffcf8762bf8ddb4d99474ca1fb5b56b74", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 6, "verified": 3, "wrong": 10}
---

# Setting

All declarations live in the namespace `New`. The namespaces `PadicInt`, `IsDiscreteValuationRing`, `NeZero`, `IsLocalRing`, `Module`, `IntermediateField`, `minpoly`, `Finite` and `Nat` are open. Before the namespace, the instances `instSMulSubtypeMem`, `instMulActionSubtypeMem`, `moduleLeft`, `instDistribMulActionSubtypeMem`, `instSMulWithZeroSubtypeMem` and `instMulActionWithZeroSubtypeMem` from `Subalgebra` have their instance priority set to 10. Nothing is marked noncomputable.

Ambient variables for the first part, D1–D7:
- $R$ is in an arbitrary universe, with `[CommRing R]`.
- $\ell:\mathbb N$ is explicit, with `[ThePrime ℓ]`, so $\ell$ is prime.
- $X, Y$ are types in `Type`, not in an arbitrary universe.

After D7 the variables are changed. $\ell$ becomes implicit with `[ThePrime ℓ]`, and $O$ is an implicit variable of type `CoeffRing ℓ`.

Throughout, `length R M` is the module length, an element of $\mathbb N^\infty$. `ResidueField R` is the residue field of the local ring $R$. `Nat.card` is the cardinality, $0$ for infinite types. For $n\in\mathbb N^\infty$ with $n<\top$, `n.lift h` is the corresponding natural number.

---

## D1. `New.card_eq_pow_length`

**Statement.** Let $R$ be a ring with `[PadicIntegerRing R ℓ]`. Let $X$ be an additive commutative group with an $R$-module structure. Assume `hX : length R X < ⊤`. Then
$$\mathrm{card}\,X=\big(\mathrm{card}\ \mathrm{ResidueField}(R)\big)^{\,(\mathrm{length}_R X).\mathrm{lift}\ hX}.$$

**Proof.** Induct using the characterization `length_ne_top_iff` of modules of finite length (applied to `hX.ne`). There are two cases.
- **Subsingleton case.** Both sides equal $1$, since the length is $0$ and $\mathrm{card}\,X=1$ by `card_unique`.
- **Simple-quotient case.** Here $M$ has a submodule $N$ with $M/N$ simple and $N$ of finite length.
  - A simple module is isomorphic to $R/I$ for a maximal ideal $I$. Since $R$ is local, $I$ is the maximal ideal, so $M/N\simeq$ the residue field and $\mathrm{card}(M/N)=\mathrm{card}(\mathrm{ResidueField}\,R)$.
  - The exact sequence $0\to N\to M\to M/N\to 0$ gives $\mathrm{length}\,M=\mathrm{length}\,N+1$, because a simple module has length $1$.
  - Then $\mathrm{card}\,M=\mathrm{card}(M/N)\cdot\mathrm{card}\,N$ (`Submodule.card_eq_card_quotient_mul_card`), and the induction hypothesis for $N$ gives the formula. The exponent is increased by one using `pow_succ` and commutativity.

## D2. `New.PadicIntegerRing.finite_residueField`

**Statement.** For $R$ with `[PadicIntegerRing R ℓ]`, the residue field of $R$ is finite.

**Proof.** The residue field is the quotient of $R$ by the maximal ideal. Apply the `HasFiniteQuotients` property of $R$ (field `finiteQuotient`) to the maximal ideal. That ideal is nonzero by `not_a_field R`.

## D3. `New.length_eq_top_of_infinite`

**Statement.** Let `[PadicIntegerRing R ℓ]`, let $Y$ be an additive commutative group with an $R$-module structure, and assume `[Infinite Y]`. Then `length R Y = ⊤`.

**Proof.** The residue field is finite by D2. Suppose the length is not $\top$. Then by D1, $\mathrm{card}\,Y=(\mathrm{card}\ \mathrm{ResidueField})^{k}$, which is nonzero because the finite residue field has positive cardinality. But $\mathrm{card}\,Y=0$ since $Y$ is infinite, a contradiction.

## D4. `New.length_le_of_card_le`

**Statement.** Let `[PadicIntegerRing R ℓ]`, and let $X, Y$ be additive commutative groups with $R$-module structures. Assume `[Finite X]` and $\mathrm{card}\,X\le\mathrm{card}\,Y$. Then $\mathrm{length}_R X\le \mathrm{length}_R Y$.

**Proof.**
1. The residue field is finite (D2).
2. $Y$ is finite, since $\mathrm{card}\,Y\ge\mathrm{card}\,X>0$.
3. Hence both lengths are finite (`length_ne_top`).
4. By D1 applied to $X$ and $Y$, the hypothesis becomes $q^{a}\le q^{b}$, where $q$ is the residue field cardinality and $a,b$ are the lifted lengths. Since $q>1$ (`Finite.one_lt_card`), `pow_le_pow_iff_right₀` gives $a\le b$.
5. This is the claim after coercing back to $\mathbb N^\infty$.

## D5. `New.length_le_of_card_dvd`

**Statement.** Let `[PadicIntegerRing R ℓ]`, and let $X, Y$ be additive commutative groups with $R$-module structures. If $\mathrm{card}\,X\mid\mathrm{card}\,Y$, then $\mathrm{length}_R X\le\mathrm{length}_R Y$.

**Proof.** Split on whether $Y$ is finite or infinite.
- **$Y$ finite.** Then $\mathrm{card}\,Y\ne0$, so $\mathrm{card}\,X\neq 0$ by the divisibility, and $X$ is finite. Also $\mathrm{card}\,X\le\mathrm{card}\,Y$ by `Nat.le_of_dvd`. Apply D4.
- **$Y$ infinite.** Then $\mathrm{length}\,Y=\top$ by D3, so the inequality is trivial.

## D6. `New.length_le_of_card_dvd_or_le`

**Statement.** Under the same hypotheses on $R, X, Y$ as D5, assume
$$\mathrm{card}\,X\mid\mathrm{card}\,Y\quad\text{or}\quad(\mathrm{card}\,X\le\mathrm{card}\,Y\ \wedge\ X\text{ finite}).$$
Then $\mathrm{length}_R X\le \mathrm{length}_R Y$.

**Proof.** Case analysis on the disjunction. The first case is D5. The second is D4.

## D7. `New.CoeffRing`

**Definition.** An abbreviation, `CoeffRing ℓ : Type`, with explicit $\ell:\mathbb N$ and `[ThePrime ℓ]`. It is the set (as a subtype of `Subalgebra ℤ_[ℓ] (PadicAlgCl ℓ)`) of all $\mathbb Z_\ell$-subalgebras of $\overline{\mathbb Q_\ell}$ (`PadicAlgCl ℓ`) of the form
$$\mathcal A\ \sqcap\ K^{\mathbb Z_\ell},$$
as $K$ ranges over `FiniteGaloisIntermediateField ℚ_[ℓ] (PadicAlgCl ℓ)`, that is, finite Galois intermediate fields.
- $\mathcal A$ is the subalgebra over $\mathbb Z_\ell$ whose underlying subsemiring is the valuation integer ring of the normed field $\overline{\mathbb Q_\ell}$, that is, the elements of norm $\le1$. Its algebra-map closure proof uses `norm_algebraMap'` and the fact that $p$-adic integers have norm $\le 1$.
- $K^{\mathbb Z_\ell}$ is $K$'s underlying subalgebra with scalars restricted from $\mathbb Q_\ell$ to $\mathbb Z_\ell$.

So the elements of $O$ are the elements of $K$ with norm $\le 1$. The order on `CoeffRing ℓ` is the subalgebra order.

## D8. `New.instFaithfulSMulPadicIntPadicAlgCl_lib`

**Statement.** An instance: $\mathbb Z_\ell$ acts faithfully on $\overline{\mathbb Q_\ell}$, that is, `FaithfulSMul ℤ_[ℓ] (PadicAlgCl ℓ)`. Here $\ell$ is implicit with `[ThePrime ℓ]`.

**Proof.** Faithfulness is transitive along $\mathbb Z_\ell\to\mathbb Q_\ell\to\overline{\mathbb Q_\ell}$ (`FaithfulSMul.trans`).

## D9. `New.CoeffRing.exists_mem_iff`

**Statement.** For $O:$ `CoeffRing ℓ` (explicit), there is a finite Galois intermediate field $K$ of $\overline{\mathbb Q_\ell}/\mathbb Q_\ell$ such that for all $x\in\overline{\mathbb Q_\ell}$,
$$x\in O \iff \|x\|\le1\ \wedge\ x\in K.$$

**Proof.** Destructure $O$ as a subalgebra together with a witness $K$ giving it as in D7. Then the equivalence holds by definition, by reflexivity.

## D10. `New.CoeffRing.norm_le_one` (simp lemma)

**Statement.** For $x\in O$ (the subtype of the subalgebra $O$), $\|x\|\le1$, where the norm is that of the underlying element of $\overline{\mathbb Q_\ell}$.

**Proof.** Take $K$ from D9; the left-to-right direction of the equivalence applied to $x$ gives the first component.

## D11. `New.isIntegral_padicInt_of_norm_le_one`

**Statement.** If $x\in\overline{\mathbb Q_\ell}$ has $\|x\|\le1$, then $x$ is integral over $\mathbb Z_\ell$.

**Proof.**
1. The minimal polynomial $m$ of $x$ over $\mathbb Q_\ell$ is monic. Here $x$ is integral over $\mathbb Q_\ell$ because the extension is algebraic.
2. By `spectralValue_le_one_iff`, $\|x\|\le 1$ implies all coefficients of $m$ have norm $\le1$.
3. So $m$ comes from a polynomial $p\in\mathbb Z_\ell[X]$ (`Polynomial.int` with the subring $\mathbb Z_\ell$). By `Polynomial.int_eval₂_eq`, the evaluation of $p$ at $x$ through the algebra map equals $m(x)=0$. Also $p$ is monic by `Polynomial.int_monic_iff`.
4. Hence $x$ is a root of a monic polynomial over $\mathbb Z_\ell$.

## D12. `New.instFinitePadicIntSubtypePadicAlgClMemSubalgebraValSetRangeFiniteGaloisIntermediateFieldPadicMinMkIntegerNNRealValuationRestrictScalars_lib`

**Statement.** An instance: for $O:$ `CoeffRing ℓ`, $O$ is a finitely generated module over $\mathbb Z_\ell$, that is, `Module.Finite ℤ_[ℓ] O`.

**Proof.**
1. Take $K$ from D9.
2. The integral closure of $\mathbb Z_\ell$ in $K$ is a finite $\mathbb Z_\ell$-module (`IsIntegralClosure.finite`, with $\mathbb Q_\ell$ as fraction field and $K$ finite over it).
3. Compose its inclusion into $K$ with the inclusion of $K$ into $\overline{\mathbb Q_\ell}$ to get a $\mathbb Z_\ell$-algebra map `incl`. The image of the top submodule under `incl` is finitely generated.
4. This image contains the submodule underlying $O$. Each $x\in O$ has $\|x\|\le1$ and lies in $K$ (D9), and is integral over $\mathbb Z_\ell$ by D11, so it lies in the image.
5. A submodule of a finitely generated module over a Noetherian ring is finitely generated. Hence the submodule underlying $O$ is finitely generated, and `Module.Finite.of_fg` gives the result.

## D13. `New.CoeffRing.dvd_iff_norm_le`

**Statement.** For $x,y\in O$: $x\mid y$ in $O$ iff $\|y\|\le\|x\|$.

**Proof.** Take $K$ from D9.
- **($\Rightarrow$)** If $y=xc$ with $c\in O$, then $\|y\|=\|x\|\|c\|\le\|x\|$ because $\|c\|\le1$ (D10).
- **($\Leftarrow$)** Assume $\|y\|\le\|x\|$.
  - $\|y/x\|\le1$.
  - $y/x\in K$, since $x,y\in K$ and $K$ is a field.
  - So $y/x\in O$ by D9.
  - If $x=0$ then $y=0$ from the norm inequality, so $y=x\cdot (y/x)$ also holds in that case.
  - Hence $y=x\cdot(y/x)$ with $y/x\in O$.

## D14. `New.instDVRSubtypePadicAlgClMemSubalgebraPadicIntValSetRangeFiniteGaloisIntermediateFieldPadicMinMkIntegerNNRealValuationRestrictScalars`

**Statement.** An instance: for $O:$ `CoeffRing ℓ`, `DVR O`, that is, $O$ is a discrete valuation ring (a domain).

**Proof.**
1. $O$ is Noetherian, being finite over the Noetherian ring $\mathbb Z_\ell$ (D12).
2. Divisibility is total, because $\|y\|\le\|x\|$ or $\|x\|\le\|y\|$ and D13 applies. By `ValuationRing.iff_dvd_total`, $O$ is a valuation ring.
3. $O$ is not a field. This follows from `Ideal.ne_bot_of_liesOver_of_ne_bot` and `not_a_field ℤ_[ℓ]`, since $\mathbb Z_\ell$ is not a field.
4. A Noetherian valuation domain that is not a field is a DVR.

## D15. `New.CoeffRing.exists_mem_of_mem_adjoin`

**Statement.** For every finite set $s\subseteq\overline{\mathbb Q_\ell}$ there is $O:$ `CoeffRing ℓ` such that for every $x\in\mathbb Q_\ell[s]$ (the intermediate field generated by $s$) with $\|x\|\le1$, we have $x\in O$.

**Proof.** Take $O$ to be the ring obtained from the finite Galois intermediate field `.adjoin ℚ_[ℓ] s`, which is the Galois (normal) closure of $\mathbb Q_\ell[s]$ in $\overline{\mathbb Q_\ell}$. If $x\in\mathbb Q_\ell[s]$ and $\|x\|\le1$, then $x\in O$ by the definition of $O$ in D7, since $x$ lies in that closure (`le_normalClosure`).

## D16. `New.instContinuousSMulPadicIntPadicAlgCl_lib`

**Statement.** An instance: the action of $\mathbb Z_\ell$ on $\overline{\mathbb Q_\ell}$ is continuous, `ContinuousSMul ℤ_[ℓ] (PadicAlgCl ℓ)`.

**Proof.** It follows from `Subring.continuousSMul`, using that $\mathbb Z_\ell$ is the subring `subring ℓ` of $\mathbb Q_\ell$, which acts continuously on $\overline{\mathbb Q_\ell}$.

## D17. `New.instCompactSpaceSubtypePadicAlgClMemSubalgebraPadicIntValSetRangeFiniteGaloisIntermediateFieldPadicMinMkIntegerNNRealValuationRestrictScalars_lib`

**Statement.** An instance: for $O:$ `CoeffRing ℓ`, the space $O$, with the subspace topology from $\overline{\mathbb Q_\ell}$, is compact.

**Proof.** It is obtained directly from the general lemma `compactSpace ℤ_[ℓ] O`. The hypotheses it needs are available as instances: $O$ is finite over $\mathbb Z_\ell$ (D12) and the action is continuous (D16).

## D18. `New.instIsDirectedOrderCoeffRing`

**Statement.** An instance: `CoeffRing ℓ`, ordered by inclusion of subalgebras, is directed (`IsDirectedOrder`).

**Proof.** The map $K\mapsto K^{\mathbb Z_\ell}$ (restriction of scalars of the underlying subalgebra) is monotone. Therefore $K\mapsto\mathcal A\sqcap K^{\mathbb Z_\ell}$ is monotone, as the meet of a constant monotone map with a monotone map. The index type of finite Galois intermediate fields is directed, so the image of a monotone map out of it is directed. The range of this map, `CoeffRing ℓ`, is therefore a directed set, and `IsDirectedOrder` follows.

## D19. `New.CoeffRing.eventually_mem`

**Statement.** For $x\in\overline{\mathbb Q_\ell}$ with $\|x\|\le1$, eventually along `Filter.atTop` on `CoeffRing ℓ` we have $x\in O$. That is, there is $O_0$ such that $x\in O$ for all $O\ge O_0$.

**Proof.** Apply D15 to the singleton $\{x\}$ to get $O_0$. Since $x\in\mathbb Q_\ell[\{x\}]$ (by `subset_adjoin`) and $\|x\|\le1$, we get $x\in O_0$. For every $O'\ge O_0$, the inclusion $O_0\le O'$ gives $x\in O'$. This holds eventually, via `Filter.eventually_ge_atTop`.
