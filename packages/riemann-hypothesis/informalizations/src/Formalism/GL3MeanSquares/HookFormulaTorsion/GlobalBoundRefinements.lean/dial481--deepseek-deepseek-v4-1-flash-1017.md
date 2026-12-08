---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/GlobalBoundRefinements.lean"
declarations: ["Formalism.HermitianLattices.GlobalBoundRefinements.shortIntervalLowerBound", "Formalism.HermitianLattices.GlobalBoundRefinements.prime_divisor_count_absorption", "Formalism.HermitianLattices.GlobalBoundRefinements.shortIntervalImpliesProgressions_statement", "Formalism.HermitianLattices.GlobalBoundRefinements.parallelogram_maximum", "Formalism.HermitianLattices.GlobalBoundRefinements.prime_sums_short_interval_lower_bound_of_general", "Formalism.HermitianLattices.GlobalBoundRefinements.characters_cancel", "Formalism.HermitianLattices.GlobalBoundRefinements.triangular_sum_exponent_bound", "Formalism.HermitianLattices.GlobalBoundRefinements.dimension_mass_joint_bound", "Formalism.HermitianLattices.GlobalBoundRefinements.exponent_bounds", "Formalism.HermitianLattices.GlobalBoundRefinements.error_term_bound", "Formalism.HermitianLattices.GlobalBoundRefinements.discriminant_term_bound", "Formalism.HermitianLattices.GlobalBoundRefinements.hypotheses_of_third_theorem", "Formalism.HermitianLattices.GlobalBoundRefinements.valuation_formula", "Formalism.HermitianLattices.GlobalBoundRefinements.character_sum_lipschitz", "Formalism.HermitianLattices.GlobalBoundRefinements.rank_mul_pow_three_halves_le_fourth_power", "Formalism.HermitianLattices.GlobalBoundRefinements.kernel_description", "Formalism.HermitianLattices.GlobalBoundRefinements.inv_norm_sq_conj_ratio_pow_identities", "Formalism.HermitianLattices.GlobalBoundRefinements.moduli_minimum_bound", "Formalism.HermitianLattices.GlobalBoundRefinements.log_l_value_field_bound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "855616371fa527841886bca5a55c141b249c338a52f1eea4e7234e83407ec4c6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 0, "verified": 19, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.HermitianLattices.GlobalBoundRefinements`. It opens `Finset`, `Filter`, `Topology`, and `ArithmeticFunction`; later parts also open `Formalism.HermitianLattices.GL2PrimeSums`, `NumberField`, and `Formalism.LogVandermondeBounds.StandardLattice`.

No ambient variables are introduced for all declarations. The local propositions named below are those defined in the reference material under the same namespace. The module proves those propositions, sometimes with private auxiliary lemmas.

The following type parameters are required to lie in `Type` rather than an arbitrary universe: `T` in D4, `A` and `H` in D6, `ι` in D10, `Emb` in D13, `K` in D18, and `K` in D19. The other declarations have no explicit type-universe parameter.

## D1. `Formalism.HermitianLattices.GlobalBoundRefinements.shortIntervalLowerBound`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalLowerBound`. It has no additional explicit parameters; its type is exactly that named proposition.

**Proof.** Introduce positive constants $C_0, C_r, c_r, c_b$. Choose $C_m$ to be the maximum of $C_0$, $60$, and $2/c_b$, and take $c=1/100$. For given $B,G,\beta,\theta,\pi_1,\pi_2,\eta'$ satisfying the hypotheses, derive $B\ge1$, $\log B>0$, $B^{60}\le X$, $B^{C_0}\le X$, and $(2/c_b)\log B\le\log X$. Use the private lemma `exists_adjusted_exceptional_exponent` to replace $\beta$ by an adjusted $\beta'$ preserving all values of `Emain`, with the additional implication for $\theta=1$. Apply `Emain_lower_bound` for the lower bound on `Emain`. Apply the private lemma `exceptional_zero_contribution_bound` for the short-interval lower bound on $\pi_1(X(1+h))-\pi_1(X)$.

## D2. `Formalism.HermitianLattices.GlobalBoundRefinements.prime_divisor_count_absorption`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.PrimeDivisorCountAbsorption`. It has no additional explicit parameters.

**Proof.** Introduce positive $C_0,C_r,c_r,c_b$. Choose $C_m$ bounded below by $C_0$, $60$, $2/c_b$, $16c_r^2$, and $4800/C_r$. Derive the logarithmic inequalities $60\log B\le\log Y$, $C_m\le\log Y$, $16c_r^2\le\log Y$, and $4800/C_r\le\log Y$. Use `exists_adjusted_exceptional_exponent` and `Emain_lower_bound`. The private inequality `numerical_exponential_inequality` absorbs the contribution of $\eta'$ into the error term. Combining with the approximation hypothesis and the bound on $G\eta'(Y)$ gives the required comparison with error constant $2C_r$.

## D3. `Formalism.HermitianLattices.GlobalBoundRefinements.shortIntervalImpliesProgressions_statement`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalImpliesProgressions`. It has no additional explicit parameters.

**Proof.** Assume the local `ShortIntervalLowerBound`. For positive $C_0,C_r,c_r,c_b$ and a proof of `PrimeCountAsymptoticInProgressions`, obtain $C_0'$ and $c$ from the short-interval bound. Given $m,a$ with $m\ge3$ and $\gcd(a,m)=1$, extract $\theta,\beta,\eta'$ from the progression asymptotic. Set $B=4m$, $G=\varphi(m)$, let $\pi_1(Y)$ count primes $p\le Y$ with $p\equiv a\pmod m$, take $\pi_2=0$, and use the given $\eta'$. Check $1\le G\le B$. Apply the short-interval lower bound to the interval from $Y$ to $Y(1+h)$. Split the integers from $1$ to $\lfloor Y(1+h)\rfloor$ into the two intervals and use disjointness of the filtered prime sets to convert the cardinality difference into the cardinality of the short interval.

## D4. `Formalism.HermitianLattices.GlobalBoundRefinements.parallelogram_maximum`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.ParallelogramMax`. It has no additional explicit parameters.

**Proof.** For a finite additive commutative group $T$, functions $M_0,m:T\to\mathbb R$, assume $M_0(P+Q)+M_0(P-Q)-2M_0(P)=2m(Q)$ for all $P,Q$ with $Q\ne0$, and $M_0(0)=0$. Sum the identity over all $P$. The sums of $M_0(P+Q)$ and $M_0(P-Q)$ equal the sum of $M_0$ by translation equivalences. Since the cardinality of $T$ is positive, conclude $m(Q)=0$ for every $Q\ne0$. Choose a point maximizing $M_0$. For any $R$, if $R-P\ne0$, the parallelogram identity and $m(R-P)=0$ force $M_0(R)=M_0(P)$. Hence $M_0$ is constant; since $M_0(0)=0$, it is identically zero.

## D5. `Formalism.HermitianLattices.GlobalBoundRefinements.prime_sums_short_interval_lower_bound_of_general`

The theorem has one explicit hypothesis: a proof of the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.ShortIntervalLowerBound`. Its conclusion is `Formalism.HermitianLattices.GL2PrimeSums.ShortIntervalLowerBound`.

**Proof.** Assume the local short-interval lower bound. For the `GL2PrimeSums` version, take the auxiliary function $\eta'$ to be identically zero. Since $B\ge4$, one has $\log B\ge0$, so the required bound $0\le\eta'(Y)\le3\log B$ holds. The approximation hypothesis simplifies because adding zero does not change the sum $\pi_1(Y)+\pi_2(Y)+\eta'(Y)$. The conclusion follows directly.

## D6. `Formalism.HermitianLattices.GlobalBoundRefinements.characters_cancel`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.CharactersCancelScalar`. It has no additional explicit parameters.

**Proof.** Let $A,H$ be commutative groups, $\chi,m:A\to H$ homomorphisms, $M,M',g\in\mathbb Z$, and $\varpi\in A$, with $M'-M=g$. First record that $(\chi^n)(\varpi)=(\chi(\varpi))^n$ for every integer $n$. Compute

$$
(m\chi^{-M'})(\varpi)\,(m^{-1}\chi^M)(\varpi)=(\chi(\varpi))^{-g}.
$$

Taking inverses gives the first identity. Multiplying by $(\chi(\varpi))^{-g}$ and using cancellation gives the second identity.

## D7. `Formalism.HermitianLattices.GlobalBoundRefinements.triangular_sum_exponent_bound`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.TriangularSumExponentBound`. It has no additional explicit parameters.

**Proof.** For $m,n_T\in\mathbb N$ and real $t,f,N,S,e_1$, assume $e_1\le2S+fN$. Rewrite the sum over $j<m$ of the constant expression as $m$ times that expression. Multiply the hypothesis by $m\ge0$. A ring identity shows that

$$
m\Bigl(2S+fN+n_T\frac{t+1}{4}(m+1)\Bigr)
=
m(2S+fN)+n_T\frac{t+1}{2}\frac{m(m+1)}2.
$$

Combining the two inequalities gives the stated bound.

## D8. `Formalism.HermitianLattices.GlobalBoundRefinements.dimension_mass_joint_bound`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.DimensionMassJointBound`. It has no additional explicit parameters.

**Proof.** Let $f\in\mathbb N$, $D_*,m,I\in\mathbb R$, and $d,\dim V:\mathbb N\to\mathbb R$. Assume $m>0$, $I>0$, $0\le\dim V(\rho)$ for $\rho<f$, $(1-1/3)\dim V(\rho)\le d(\rho)$ for $\rho<f$, and
$D_*=mI\prod_{\rho<f}d(\rho)$.
Since $1-1/3=2/3$, the product inequality

$$
\prod_{\rho<f}\left(\frac23\dim V(\rho)\right)\le\prod_{\rho<f}d(\rho)
$$

follows from the product comparison principle. Rewriting the left product as $(2/3)^f\prod_{\rho<f}\dim V(\rho)$ and multiplying by the positive factor $mI$ gives the conclusion.

## D9. `Formalism.HermitianLattices.GlobalBoundRefinements.exponent_bounds`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.TableauExponentRange`. It has no additional explicit parameters.

**Proof.** Let $\mu$ be a Young diagram, $T$ a semistandard Young tableau, $j\in\mathbb Z$, and $L,F,s,\nu_1\in\mathbb Z$ with $F=L+\mu.\text{rowLen}(0)$, $\nu_1=F+s$, $s\ge0$, and $\nu_1\ge0$. Bound the number of cells of $\mu$ with entry $j$ by $\mu.\text{rowLen}(0)$. The map sending such a cell to its column index is injective because two cells in the same column with the same entry would violate the strict increase of semistandard tableaux down columns. The column index lies below the first row length because row lengths are antitone. The resulting cardinality bound, together with the defining relations and nonnegativity assumptions, yields

$$
L\le L+\#\{\text{cells with entry }j\}\le F
$$

and $\max(F,0)\le\nu_1$.

## D10. `Formalism.HermitianLattices.GlobalBoundRefinements.error_term_bound`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.ExponentBudgetLogBound`. It has no additional explicit parameters.

**Proof.** Let $\iota$ be a finite type, $W:\iota\to\mathbb R$, $n_T,m,t\in\mathbb N$, and $N,b,L,\ell,C_0\in\mathbb R$. Assume $0\le W(\tau)\le2b$ for all $\tau$, $n_T\le|\iota|$, $1\le m$, $1\le t$, $0\le N\le b$, $tm\le b$, and $0\le\ell\le C_0mL$. Define

$$
S=2\sum_{\tau\in\iota}W(\tau)+|\iota|N+n_T\frac{t+1}{4}(m+1).
$$

Use the hypotheses to prove $0\le S$ and $S\le6|\iota|b$. Multiplying $S$ by $\ell\le C_0mL$ gives both required inequalities, including the final factor $6C_0|\iota|bmL$.

## D11. `Formalism.HermitianLattices.GlobalBoundRefinements.discriminant_term_bound`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.DiscriminantTermBound`. It has no additional explicit parameters.

**Proof.** Let $k,m\in\mathbb N$ and $L,v_E\in\mathbb R$, with $1\le m\le k$, $\pi\le v_E$, and $\log v_E\le L$. Set $a=(m-1)/(2k)$. Then $0\le a\le1/2$. Also $v_E>0$, so $\log(2v_E)=\log2+\log v_E\ge0$, and $\log(2v_E)\le\log2+L$. Therefore

$$
-\frac{L+\log2}{2}\le -a\log(2v_E)\le0.
$$

## D12. `Formalism.HermitianLattices.GlobalBoundRefinements.hypotheses_of_third_theorem`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.RankThresholdInequalityEventually`. It has no additional explicit parameters.

**Proof.** Let $C,L\in\mathbb R$, $f,m,k\in\mathbb N$, with $0\le C$, $1\le L$, $1\le f$, $2\le m$, $m$ even, and $m\le k$. Set $r=k+m-1$, $p=k+m/2-1$, $q=m/2$. Show $r\ge3$, hence $\exp(-r)\le1/3$. Evenness gives $p+q=r$. Since $k\ge1$, one has $q\le p$, so $\min(p,q)=q$. For the last inequality, use $q\le r$, $p\le r$, so $pq\le r^2$ and $(pq)^3\le r^6$. Also $\log r\le r$ and $1\le f^5L$. Hence

$$
q(pq)^3r\log r\le r^9.
$$

Dividing by $(1/3)^2=1/9$ gives the required bound $9Cr^{19}f^5L$.

## D13. `Formalism.HermitianLattices.GlobalBoundRefinements.valuation_formula`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.BRValuation`. It has no additional explicit parameters.

**Proof.** Let `Emb` be a finite type, $\varphi,c$ permutations, $\kappa:\text{Emb}\to\mathbb Z/2$, and $\tau_0\in\text{Emb}$. Let $S$ be the cycle of $\tau_0$ under $\varphi$ and $T$ its image under $c$, assuming $S$ and $T$ are disjoint. Let $i\in\mathbb Z$ and $val,s':\text{Emb}\to\mathbb Z$. Assume $val=i$ on $S$, $val=-i$ on $T$, and $val=0$ outside $S\cup T$. Use the private sign-splitting sum lemma: write $val$ as the sum of its indicator contributions from $S$ and $T$, sum termwise over the set where $\kappa=0$, and rewrite the filtered universal sums as filtered sums over $S$ and $T$. This yields the stated signed-sum identity.

## D14. `Formalism.HermitianLattices.GlobalBoundRefinements.character_sum_lipschitz`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.LipschitzWeightedSums`. It has no additional explicit parameters.

**Proof.** The proposition is the conjunction of a complex estimate for `Gchi` and a real estimate for `Gone`.

For the complex part, assume $a:\mathbb N\to\mathbb C$, $S\in\mathbb C$, and $\sum_{n\le\lfloor y\rfloor}\|a_n\|\le2y$ for $y\ge0$. Derive the formula

$$
w\,\text{Gchi}(a,S,A/w)
=
\sum_{n\le\lfloor A/w\rfloor} a_n\left(\frac An-w\right)-AS
$$

for $w>0$. With $0<w_0\le w_1\le w_2\le A$, split the sum at $\lfloor A/w_2\rfloor$ and $\lfloor A/w_1\rfloor$. On the intermediate range, $w_1\le A/n<w_2$. Bound the difference by $\|a_n\|(w_2-w_1)$, sum the norms, and use the growth assumption to obtain $3A/w_0(w_2-w_1)$.

For the real part, assume $a_n\ge0$ and the same growth bound. Derive the analogous formula for $w\,\text{Gone}(a,A/w)$. Split the sum similarly. On the intermediate range the terms $A/n-w_1$ are nonnegative and at most $w_2-w_1$. Bound the logarithmic difference using $\log(w_2/w_1)\le(w_2-w_1)/w_0$. This again gives the bound $3A/w_0(w_2-w_1)$.

## D15. `Formalism.HermitianLattices.GlobalBoundRefinements.rank_mul_pow_three_halves_le_fourth_power`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.RankMulPowThreeHalvesLeFourthPower`. It has no additional explicit parameters.

**Proof.** Let $f,m,k\in\mathbb N$ and $L\in\mathbb R$, with $2\le m$, $1\le f$, $1\le k$, and $1\le L$. Set $r=k+m-1$. Show $m/2\le r$ and $r\ge1$. Therefore

$$
\left(\frac m2\right)^{3/2}\le r^{3/2}\le r^2.
$$

Multiplying by $r$ gives $r(m/2)^{3/2}\le r^3\le r^{19}$. Since $1\le f^5$ and $1\le L$, one has $r^{19}\le r^{19}f^5L$. Multiplying by $120$ gives the stated inequality.

## D16. `Formalism.HermitianLattices.GlobalBoundRefinements.kernel_description`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.IndicatorKernelSum`. It has no additional explicit parameters.

**Proof.** Let $q$ be prime, $n,n'\in\mathbb N$, $f_W:\text{Fin}(n')\to\mathbb Z$, $x_0:\text{Fin}(n)\to\mathbb Z$, and $x$ an $n'\times n$ rational matrix. Assume the vector $(x_0\bmod q)$ is nonzero. If some entry of $x$ is not an integer, both `UKcond` and `KUcond` are empty, so both cardinalities are zero. Otherwise choose integer representatives $X_{ij}$ for the entries of $x$. Show that the right-hand-side condition is equivalent to an integer congruence $z\equiv1\pmod q$. Use the private lemma characterizing integrality of $a/q-r.\text{val}/q$ by the congruence $a\equiv r\pmod q$. This proves that, when the right-hand side holds, each of the two subtypes has a unique element; when it fails, each is empty. Apply the private cardinality lemmas for unique and empty subtypes.

## D17. `Formalism.HermitianLattices.GlobalBoundRefinements.inv_norm_sq_conj_ratio_pow_identities`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.InvNormSqConjRatioPowIdentities`. It has no additional explicit parameters.

**Proof.** Let $z\in\mathbb C$ and $g\in\mathbb N$, with $z\ne0$. The conjugate of $z$ is nonzero and $\|z/\bar z\|=1$. Also $z^g$ and $\bar z^g$ are nonzero. The first identity follows by taking norms: the norm of $((\mathrm{normSq}\,z)^g)^{-1}$ is $((\mathrm{normSq}\,z)^g)^{-1}$, and the norm of $(z/\bar z)^g$ is $1$. For the second identity, use $\mathrm{normSq}\,z=z\bar z$, rewrite the powers, and simplify the quotient. The third identity is analogous, using the quotient $\bar z/z$.

## D18. `Formalism.HermitianLattices.GlobalBoundRefinements.moduli_minimum_bound`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.Ms_min`. It has no additional explicit parameters.

**Proof.** Let $K$ be a totally complex number field and $x$ a nonzero algebraic integer of $K$. Every infinite place has multiplicity $2$. The product formula for infinite places gives

$$
\prod_w w(x)^2=|\mathrm{Norm}_{\mathbb Q}(x)|.
$$

Since $x$ is a nonzero algebraic integer, its norm is a nonzero integer, so the absolute norm is at least $1$; hence the logarithm of the product is nonnegative. For each place, $1+\log(t)\le t$ for $t>0$. Applying this to $t=w(x)^2$, summing over all infinite places, and using nonnegativity of the total logarithmic product gives

$$
\#\{\text{infinite places}\}\le\sum_w w(x)^2.
$$

## D19. `Formalism.HermitianLattices.GlobalBoundRefinements.log_l_value_field_bound`

The theorem proves the local proposition `Formalism.HermitianLattices.GlobalBoundRefinements.LogLFunctionEulerBound`. It has no additional explicit parameters.

**Proof.** Let $K$ be a CM unramified number field and $M\ge2$. For every maximal ideal $P$, use the private result `euler_factor_log_bound` to prove `eulerFac` is positive. Use `partial_sums_log_euler_factor_le` to bound partial sums of the absolute logarithms; hence the family of absolute logarithms is summable. Therefore the logarithms themselves are summable. The identity `Real.rexp_tsum_eq_tprod` identifies the exponential of the sum of the logarithms with `lValEta`. This proves positivity and, via `Real.multipliable_of_summable_log`, multipliability. For the logarithmic bound, rewrite the logarithm of `lValEta` as the sum of the logarithms, apply the triangle inequality for sums, and use the partial-sum bound to obtain the estimate by $fDeg(K)\log(zetaR(M))$.
