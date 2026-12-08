---
module: "src/Lib/DiscreteSeries/FlenstedJensen/PsiKTypes.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "dc5a94b25d342aa7edf645861c93022a7426e7497b493a28ca7de754f83797b8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 4, "verified": 8, "wrong": 1}
---

# Setting

- The module has two parts. The first lies in the namespace `New`, with `open Matrix MeasureTheory ComplexConjugate ComplexOrder U`. The second is a section `KTypeProjection` that reopens `New` and `New.DiscreteSeries`, together with `Norms.L2Operator`, `Matrix`, `MeasureTheory`, `ComplexConjugate` and `ComplexOrder`. The declarations D10–D13 are named `New.…` even though they sit in that second section outside the namespace block.
- Ambient variables in the first part: `n : Type` (it lies in `Type`, not an arbitrary universe) with `[Fintype n]` and `[DecidableEq n]`, `ε : n → ℤˣ`, `l : HCParam ε` (an integer vector indexed by `n`), and `h : ℕ`.
- Ambient variables in the second part: `n : Type` with `[Fintype n]`, `ε`, `l`, `h` as before. `[DecidableEq n]` is added only after D10 and its private helper, so D10 does not assume it.
- Notation: $\overline{z}$ is complex conjugation, $x^{H}$ is the conjugate transpose, and $\Lambda$ abbreviates `l.lowestKType`.
- The expression `weightMinors ν k` for `k : maxCompactU ε` means `weightMinors` of the underlying complex matrix of `k`. Likewise `x * k * b` inside `dsCoeff` is the product of the underlying matrices.
- `K = maxCompactU ε` carries the probability Haar measure `haarK ε`. The real number `kTypeNormSq` is coerced to ℂ where it occurs in a complex expression.
- Nothing in this module is a new definition. Every declaration is a theorem or instance.

## D1. `New.weightMinors_unitary_inv`

**Statement.** For `g : USign ε` and `w : n → ℤ`, with $g$ read as its underlying matrix,
$$\mathrm{weightMinors}\ w\ (g^{-1}) = \overline{\mathrm{weightMinors}\ w\ g}.$$
Here $g^{-1}$ is the matrix inverse.

**Proof.**
1. For every decidable predicate `p`, `U.principalMinor_coe_inv` gives $\mathrm{principalMinor}(g^{-1},p)=\overline{\mathrm{principalMinor}(g,p)}$.
2. Taking `p` true everywhere and using `principalMinor_of_forall` turns principal minors into determinants. This gives $\det g^{-1}=\overline{\det g}$.
3. Rewrite the right-hand side with `conj_weightMinors`.
4. Unfold `weightMinors` and use the minor identity and the determinant identity.

## D2. `New.weightMinors_unitary_neg`

**Statement.** For `g : USign ε` and `w : n → ℤ`, $\mathrm{weightMinors}(-w)\,g=\overline{\mathrm{weightMinors}\ w\ g}$.

**Proof.**
1. Rewrite with `weightMinors_neg`. Its hypothesis $\det g\ne0$ comes from `GeneralLinearGroup.det_ne_zero`. The left side becomes `weightMinors w g⁻¹`.
2. Apply D1.

## D3. `New.instSigmaCompactSpaceSubtypeGeneralLinearGroupComplexMemSubgroupU`

**Statement.** For every complex matrix `J : Matrix n n ℂ`, the topological group `U J` is a σ-compact space. The index type `n` is as in the Setting.

**Proof.** By instance inference from the topological instances already available for `U J`: Polish, locally compact, and the others recorded in the reference material.

## D4. `New.dsCoeff_one`

**Statement.** This is a simp lemma. For any `l : HCParam ε`, with no gap hypothesis, $l.\mathrm{dsCoeff}\,(1)=1$, where $1$ is the identity matrix.

**Proof.**
1. First show $\int_K m_\Lambda(k)\overline{m_\Lambda(k)}\,dk=\mathrm{kTypeNormSq}(\Lambda)$ as a complex number. This uses `RCLike.mul_conj`, the definition of `kTypeNormSq`, and `integral_complex_ofReal`.
2. Unfold `dsCoeff` and `flenstedJensen`. The block-diagonal part of $1$ is $1$.
3. The denominator weight minor of $k^{H}\cdot 1\cdot k$ becomes that of $1$, using `maxCompactU.coe_inv` ($k^{-1}=k^{H}$). So it equals $1$.
4. The numerator integral becomes the one in step 1.
5. Divide by `kTypeNormSq`, which is positive (`kTypeNormSq_pos`).

## D5. `New.dsCoeff_polar`

**Statement.** Assume `hg : l.HasGap h`, `p q : maxCompactU ε`, and `z : USign ε` with `hz` saying the underlying matrix of `z` is positive definite. Then
$$l.\mathrm{dsCoeff}\big(p\,z\,q^{-1}\big)=\frac{\displaystyle\int_K \frac{m_\Lambda(p u)\,\overline{m_\Lambda(q u)}}{m_{-\mathrm{paramAddRho}\,l}(u^{H} z u)}\,d\,\mathrm{haarK}(u)}{\mathrm{kTypeNormSq}(\Lambda)}.$$
Here $m_w=\mathrm{weightMinors}\ w$, and $p z q^{-1}$ is the product in `USign ε` with `p`, `q` coerced into it.

**Proof.** It is a direct application of `dsCoeff_eq_integral_of_eq_mul_mul_conjTranspose` with $z$ accretive.
- The membership of $p$ and $q$ in `blockDiagAlg ε` comes from `mem_maxCompactU`.
- Accretivity of $z$ is `hz.isAccretive`.
- The splitting $g=p z q^{H}$ follows from $q^{-1}=q^{H}$ (`maxCompactU.coe_inv`).

## D6. `New.dsCoeff_inv`

**Statement.** For `hg : l.HasGap h` and `g : USign ε`,
$$l.\mathrm{dsCoeff}(g^{-1})=\overline{l.\mathrm{dsCoeff}(g)},$$
with $g^{-1}$ the group inverse, coerced to a matrix.

**Proof.**
1. Write $g=kz$ with `k` in `maxCompactU ε` and `z` positive definite, using `exists_polar`.
2. Put $F(u)=m_\Lambda(ku)\,\overline{m_\Lambda(u)}/m_{-\mathrm{paramAddRho}\,l}(u^{H}zu)$.
3. D5 with $p=k$, $q=1$ gives $l.\mathrm{dsCoeff}(kz)=\int F/\mathrm{kTypeNormSq}$.
4. For the inverse, $(kz)^{-1}=1\cdot z^{-1}\cdot k^{-1}$. Apply D5 with $p=1$, $q=k$ and $z^{-1}$ in place of $z$, which is again positive definite.
5. The denominator identity $m_w(u^{-1}z^{-1}u)=\overline{m_w(u^{-1}zu)}$ comes from D1 applied to $u^{-1}zu$. After simplification the second integrand is $\overline{F(u)}$.
6. Conclude with `integral_conj`, `map_div₀`, and the fact that the real normalising constant is fixed by conjugation (`Complex.conj_ofReal`).

## D7. `New.dsCoeff_neg`

**Statement.** This is a simp lemma. For `hg : l.HasGap h` and `g : USign ε`, $(-l).\mathrm{dsCoeff}(g)=\overline{l.\mathrm{dsCoeff}(g)}$.

**Proof.**
1. Show $\mathrm{paramAddRho}(-l)=-\mathrm{paramAddRho}\,l$, using `two_mul_paramAddRho`, `hg.neg`, `twoRho_neg`, and the componentwise definition of negation.
2. Write $g=kz$ polar (`exists_polar`), with $F$ as in D6. D5 gives the positive-side formula for $l.\mathrm{dsCoeff}(kz)$.
3. Apply D5 to $-l$ (gap hypothesis `hg.neg`) with $p=k$, $q=1$.
4. Use D2 for the weight $-\mathrm{paramAddRho}\,l$ at $u^{-1}zu$, and for $\Lambda$ at $ku$. Simp lemmas about negation and `kTypeNormSq` finish the identification. The integrand becomes $\overline{F(u)}$.
5. Finish as in D6.

## D8. `New.dsCoeff_of_mem_blockDiagAlg`

**Statement.** Assume `hg : l.HasGap h`, a matrix `a` with `ha : a ∈ blockDiagAlg ε`, and `ha_det : a.det ≠ 0`. Then $l.\mathrm{dsCoeff}(a)=m_\Lambda(a)$, where $m_\Lambda=\mathrm{weightMinors}\ \Lambda$.

**Proof.**
1. Establish $\int_K m_\Lambda(au)\overline{m_\Lambda(u)}\,du=\mathrm{kTypeNormSq}(\Lambda)\cdot m_\Lambda(a)$.
   - Use `isHolOfWeight_weightMinors` for the one-element family indexed by `Unit`, with injective order `-l` (`hg.neg.injective`) and K-dominance of `lowestKType` (`hg.isKDominant_lowestKType`).
   - Combine it with `IsHolOfWeight.integral_mul_conj_weightMinors`.
   - Continuity of the integrand is discharged using $\det\ne0$.
2. Unfold `dsCoeff`. By `blockDiagPart_of_mem`, the block-diagonal part of `a` is `a`. By `nonsing_inv_mul`, $a^{-1}a=1$.
3. Unfold `flenstedJensen`. The denominator minors at $k^{H}\cdot1\cdot k$ equal $1$, using `maxCompactU.coe_inv`.
4. The integral from step 1 and division by the positive `kTypeNormSq` give the claim.

## D9. `New.dsCoeff_of_mem_maxCompactU`

**Statement.** Assume `hg : l.HasGap h`, `k : U (signMatrix ε)` and `hk : k ∈ maxCompactU ε`. Then $l.\mathrm{dsCoeff}(k)=m_\Lambda(k)$.

**Proof.** Apply D8 to the underlying matrix of `k`.
- Membership in `blockDiagAlg ε` comes from `mem_maxCompactU`.
- The determinant is nonzero by `GeneralLinearGroup.det_ne_zero`.

## D10. `New.exists_order_dotProduct_eq_natCast`

**Statement.** For $\beta:n\to\mathbb Z$ with the hypothesis "$\beta\ne0\Rightarrow\beta\notin l.\mathrm{rootCone}$", there exist $o:n\to\mathbb Z$ and $N:\mathbb N$ such that:
1. $l_j<l_i\Rightarrow o_i<o_j$ for all $i,j$;
2. $(N:\mathbb Z)=o\cdot\beta$ (dot product);
3. $N=0\iff\beta=0$.

**Proof.** Split on whether $\beta=0$.
- If $\beta=0$, take $o=-l$ and $N=0$. Property 1 is immediate and the other two are simp-trivial.
- Otherwise $\beta\notin\mathrm{rootCone}$, so by negating the defining condition there is an order-reversing $o$ with $\neg(o\cdot\beta\le0)$, that is $o\cdot\beta>0$.
- Take $N=\mathrm{toNat}(o\cdot\beta)$. Then $N=o\cdot\beta$ since the value is nonnegative, and $N\ne0$ as $\beta\ne0$.

## D11. `New.analyticAt_integral_conj_weightMinors_mul_dsCoeff`

**Statement.** Here `DecidableEq n` is available. For $\nu:n\to\mathbb Z$ and $x,b\in$ `USign ε`, the function
$$z\mapsto\int_K\overline{m_\nu(k)}\;l.\mathrm{dsCoeff}(x k z)\,d\,\mathrm{haarK}(k)$$
on `Matrix n n ℂ` is complex-analytic at (the underlying matrix of) $b$. No gap hypothesis is assumed.

**Proof.**
1. Let $\mathrm{param}(k)=(\overline{m_\nu(k)},\ xk)\in\mathbb C\times\mathrm{Matrix}$. It is continuous, with the determinant side conditions discharged.
2. Apply `IsAnalyticFamily.of_analyticAt` with $\iota=\mathrm{param}$ and the function $\Theta(z,y,g)=y\cdot l.\mathrm{dsCoeff}(g\cdot z)$.
3. For each $k$, $\Theta$ is analytic at $(b,\mathrm{param}(k))$. This uses `l.analyticAt_dsCoeff (x*k*b)` together with the closure properties of analytic functions.
4. Conclude with `IsAnalyticFamily.analyticAt_integral` for the finite measure `haarK ε`.

## D12. `New.integral_conj_weightMinors_lowestKType_mul_dsCoeff`

**Statement.** For `hg : l.HasGap h` and $x,b\in$ `USign ε`,
$$\int_K\overline{m_\Lambda(k)}\;l.\mathrm{dsCoeff}(xkb)\,d\,\mathrm{haarK}(k)=\mathrm{kTypeNormSq}(\Lambda)\cdot\big(l.\mathrm{dsCoeff}(x)\cdot l.\mathrm{dsCoeff}(b)\big).$$

**Proof.** Apply the private theorem `New.integral_conj_weightMinors_mul_dsCoeff_eq_mul_ite` (described under D13) with $\nu=\Lambda$.
- K-dominance of $\Lambda$ for $-l$ is `hg.isKDominant_lowestKType`.
- The cone hypothesis "$\nu\ne\Lambda\Rightarrow\dots$" is vacuous, discharged by `absurd rfl`.
- The indicator $[\nu=\Lambda]$ is $1$, and `simp` finishes.

## D13. `New.integral_conj_weightMinors_mul_dsCoeff_eq_zero`

**Statement.** Assume `hg : l.HasGap h`, $x,b\in$ `USign ε`, $\nu:n\to\mathbb Z$, `hν : IsKDominant ε (-l) ν`, and `h_cone : ν - l.lowestKType ∉ l.rootCone`. Then
$$\int_K\overline{m_\nu(k)}\;l.\mathrm{dsCoeff}(xkb)\,d\,\mathrm{haarK}(k)=0.$$

**Proof.**
1. Apply `integral_conj_weightMinors_mul_dsCoeff_eq_mul_ite`. The cone hypothesis is supplied for all $\nu\ne\Lambda$, so the integral equals $\mathrm{kTypeNormSq}\cdot(\mathrm{dsCoeff}\,x\cdot\mathrm{dsCoeff}\,b)\cdot[\nu=\Lambda]$.
2. The indicator is $0$. Indeed, if $\nu=\Lambda$ then $\nu-\Lambda=0$ would lie in `l.rootCone`, since $o\cdot0=0\le0$ for every $o$. This contradicts `h_cone`.
3. Hence the product is zero (`mul_zero`).

**The private theorem used in D12 and D13.** `New.integral_conj_weightMinors_mul_dsCoeff_eq_mul_ite` assumes `hg`, $x,b$, `hν : IsKDominant ε (-l) ν`, and `h_cone : ν ≠ Λ → ν - Λ ∉ rootCone`. It states
$$\int_K\overline{m_\nu(k)}\,l.\mathrm{dsCoeff}(xkb)\,dk=\mathrm{kTypeNormSq}(\Lambda)\,\mathrm{dsCoeff}(x)\,\mathrm{dsCoeff}(b)\cdot[\nu=\Lambda].$$

Its proof has two stages.

1. **Analytic path.** `exists_analytic_path` (with the sign choice $\varepsilon'=1$) gives a real-analytic path $c$ in `USign ε` with $c(0)=1$ and $c(1)=b$.
   - Define $P(s)$ as the left side and $Q(s)$ as the right side, both with $b$ replaced by $c(s)$.
   - $P$ is real-analytic by D11, composed with the path and restricted from ℂ to ℝ.
   - $Q$ is real-analytic by `analyticAt_dsCoeff`.
   - Using a local lemma stated next, $P=Q$ near $0$, since $c(s)\to1$ as $s\to0$.
   - The identity theorem for analytic functions on ℝ (`AnalyticOnNhd.eq_of_eventuallyEq`) then gives $P(1)=Q(1)$.

2. **Local lemma** (private `eventually_integral_conj_weightMinors_mul_dsCoeff`). For $b$ near $1$ in `USign ε`, the identity holds.
   - An order $o$ and a natural number $N$ are chosen by `exists_order_isKDominant_dotProduct_eq_natCast` (a private consequence of D10 plus order-reversal facts). The order $o$ is injective, $\nu$ is K-dominant for $o$, $-\mathrm{paramAddRho}\,l$ is K-dominant for $-o$, $N=o\cdot(\nu-\Lambda)$, and $N=0\iff\nu=\Lambda$.
   - For $b$ near $1$ (private `eventually_forall_accretive_circleFactorization`, via `eventually_exists_isCircleFactorization`), every $k^{H}bk$ factors through an entire curve $A$ and a triangular $C$ with accretivity bounds on the closed unit disc.
   - Set $G(j,k,y)=m_\Lambda(\mathrm{blockDiagPart}(x)\,j)\overline{m_\Lambda(k)}/m_{-\mathrm{paramAddRho}\,l}(S(\ldots)y)$ and $H(j,k)=m_\nu(kj^{-1})\,G(j,k,S(b,k))$. Here $S(y,k)=k^{H}yk$.
   - $H$ is integrable on $K\times K$ (`integrable_of_compactSpace`).
   - By `dsCoeff_eq_flenstedJensen`, $\overline{m_\nu(a)}\,\mathrm{dsCoeff}(xab)\cdot\mathrm{kTypeNormSq}=\int_K H(ak,k)\,dk$.
   - The circle average over the diagonal torus $k\mapsto k\,\mathrm{diagTorusK}(\theta^{o})$ is computed by the private theorem `integral_circle_weightMinors_div`. It uses `IsHolOfWeight.circle_mean_weightMinors` and the Cauchy-type mean-value result. It yields $\int H(j,k\tau_\theta)\,d\theta=G(j,j,1)F(k)[\nu=\Lambda]$, where $F(k)=m_\Lambda(k)\overline{m_\Lambda(k)}/m_{-\mathrm{paramAddRho}\,l}(S(b,k))$.
   - Next, `integral_eq_of_circle_mean` with right translation on $K\times K$ gives $\iint H=\iint G(j,j,1)F(k)[\nu=\Lambda]$.
   - `measurePreserving_mul_prod` and Fubini convert the iterated integral to the product integral.
   - The factorisation $\int G(j,j,1)\,dj\cdot\int F\,dk$ is identified, via the definitions of `dsCoeff` and `flenstedJensen`, with $\mathrm{kTypeNormSq}^2\,\mathrm{dsCoeff}(x)\,\mathrm{dsCoeff}(b)$.
   - Cancelling the nonzero factor $\mathrm{kTypeNormSq}$ finishes the proof.
