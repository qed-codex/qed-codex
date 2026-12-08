---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/SumWeightsOverPrimeLeHalfDegree.lean"
declarations: ["Formalism.HermitianLattices.GenusMassVolumes.log_l_value_field_bound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6d9e8544726f2aa2d0a9dc07f372c93e0156c114366b49e2c250a489743fe19c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HermitianLattices.GenusMassVolumes`. It opens `Finset`, `NumberField`, and `Formalism.LogVandermondeBounds.StandardLattice`, and uses the notation `𝓞 K` for the ring of integers of a number field `K`.

The only public declaration is the theorem below. The theorem itself has no explicit parameters; all quantifiers are inside the proposition `Formalism.HermitianLattices.GenusMassVolumes.LogLFunctionEulerBound`, which quantifies a type `K : Type` (in `Type`, not an arbitrary universe) together with `[Field K]`, `[NumberField K]`, and `[StarRing K]`.

The source also contains several private, noncomputable auxiliary definitions and lemmas. They are not public declarations, but they are used in the proof of the theorem; their roles are described below.

---

## D1. `Formalism.HermitianLattices.GenusMassVolumes.log_l_value_field_bound`

### Statement

The theorem has type

`Formalism.HermitianLattices.GenusMassVolumes.LogLFunctionEulerBound`.

Explicitly, for every type `K` in `Type` equipped with `[Field K]`, `[NumberField K]`, and `[StarRing K]`, if `Formalism.HermitianLatticesTheory.IsCMUnram K` holds and `M : ℕ` satisfies `3 ≤ M`, then all three of the following hold:

1. The family
   

$$
P \mapsto \texttt{eulerFac } K\, M\, P
$$

   indexed by maximal ideals $P$ of $\mathcal O_K$, i.e. by the subtype
   $\{P : \operatorname{Ideal}(\mathcal O_K) \mid P.IsMaximal\}$, is multipliable.

2. 
   

$$
0 < \texttt{lValEta } K\, M.
$$

3. 
   

$$
\left|\log(\texttt{lValEta } K\, M)\right|
   \le
   (\texttt{fDeg } K : \mathbb R)\cdot \log(\texttt{zetaR } M),
$$

   where the logarithm and absolute value are the real ones, and `fDeg K` is coerced from `ℕ` to `ℝ`.

No other hypotheses occur in the theorem declaration.

### Proof

The proof proceeds in two stages: first it establishes summability and positivity of the logarithmically transformed Euler product; then it converts these facts into the three required conclusions.

Fix `K`, its field/number-field/star-ring structures, an assumption `hK : IsCMUnram K`, and `M : ℕ` with `hM : 3 ≤ M`. From `hM` one gets `2 ≤ M` and `1 ≤ M`.

#### 1. Pointwise positivity and logarithmic bounds for Euler factors

The proof uses the private lemma `euler_factor_log_bound`. For every maximal ideal $P$ of $\mathcal O_K$, under `IsCMUnram K` and `1 ≤ M`, it gives

$$
0 < \texttt{eulerFac } K\,M\,P
$$

and

$$
\left|\log(\texttt{eulerFac } K\,M\,P)\right|
\le
\texttt{idealPrimeWeight } K\,P
\cdot
\texttt{negLogOneSubInvPow } M\,(\texttt{residueCharacteristic } K\,P).
$$

Here the private definitions are:

- `residueCharacteristic K P = ringChar (𝓞 K ⧸ P)`, the characteristic of the residue field.
- `idealPrimeWeight K P = log(|Norm P|)/(2 log(residueCharacteristic K P))`.
- `negLogOneSubInvPow M p = -log(1 - (p^{-1})^M)`.

The proof of `euler_factor_log_bound` splits according to whether
`conjIdeal (K := K) P = P`.

- In the inert case `conjIdeal P = P`, the CM hypothesis supplies elements $\theta,t \in \mathcal O_K$ with
  

$$
\operatorname{algMap}(t)=\star(\operatorname{algMap}(\theta))
  \quad\text{and}\quad
  \theta-t\notin P.
$$

  The private lemma `inert_prime_norm_ge_sq` then proves
  

$$
\texttt{residueCharacteristic } K\,P^2 \le |\operatorname{Norm} P|.
$$

  Its proof uses `abs_norm_eq_prime_pow` to write $|\operatorname{Norm} P| = p^k$. If $k=1$, reduction modulo $P$ gives an integer $n$ with $\theta-n\in P$; the conjugation relation and `conjIdeal P = P` force $t-n\in P$, contradicting $\theta-t\notin P$. Hence $k\ge 2$, giving the desired square inequality. The analytic private lemma `euler_factor_inert_prime_bound` then bounds the inert Euler factor by `negLogOneSubInvPow M p`.

- In the split case `conjIdeal P ≠ P`, `abs_norm_eq_prime_pow` gives $|\operatorname{Norm} P| = p^k$ with $k\ge 1$, hence $p\le |\operatorname{Norm} P|$. The private analytic lemma `euler_factor_split_prime_bound` bounds the split Euler factor by
  

$$
\tfrac12\,\texttt{negLogOneSubInvPow } M\,p.
$$

In both cases, using $|\operatorname{Norm} P| = p^k$, one identifies the weight as $k/2$, and the two analytic bounds yield the stated pointwise estimate.

#### 2. Bounding finite sums of absolute logarithms

The proof then invokes the private lemma `partial_sums_log_euler_factor_le`. For `M ≥ 2` and every finite set $u$ of maximal ideals, it states

$$
\sum_{P\in u}
\left|\log(\texttt{eulerFac } K\,M\,P)\right|
\le
(\texttt{fDeg } K : \mathbb R)\cdot \log(\texttt{zetaR } M).
$$

The proof of this finite-sum bound is as follows.

First, the pointwise estimate from Step 1 gives

$$
\sum_{P\in u} |\log(\texttt{eulerFac } K\,M\,P)|
\le
\sum_{P\in u}
\texttt{idealPrimeWeight } K\,P
\cdot
\texttt{negLogOneSubInvPow } M\,(\texttt{residueCharacteristic } K\,P).
$$

Next, the finite set $u$ is fibered by the residue characteristic $p$. For a fixed prime $p$, the private lemma `sum_weights_over_prime_le_half_degree` gives

$$
\sum_{\substack{P\in u\\ \texttt{residueCharacteristic } K\,P = p}}
\texttt{idealPrimeWeight } K\,P
\le
\frac{[\mathbb Q : K]}{2}.
$$

This lemma uses the private result `prod_norm_dvd_prime_pow_degree`: for a finite set $T$ of maximal ideals all containing $p$,

$$
\prod_{P\in T} |\operatorname{Norm} P|
\mid
p^{[\mathbb Q : K]}.
$$

The divisibility comes from the product of the ideals dividing the principal ideal generated by $p$, together with multiplicativity of the ideal norm and the identity

$$
|\operatorname{Norm}(\operatorname{span}\{p\})| = p^{[\mathbb Q : K]}.
$$

Taking logarithms gives the desired bound on the sum of the weights. The residue characteristic is prime by `residue_characteristic_prime`, and the element $p$ lies in each relevant ideal by `residue_characteristic_mem`.

Under `IsCMUnram K`, the field is totally complex, so the private proof uses the standard relation between the number of infinite places and the degree to obtain

$$
\texttt{fDeg } K = \frac{[\mathbb Q : K]}{2}.
$$

The private analytic lemma `sum_neg_log_le_log_zeta` then gives, for every finite set $S$ of primes and `M ≥ 2`,

$$
\sum_{p\in S} \texttt{negLogOneSubInvPow } M\,p
\le
\log(\texttt{zetaR } M).
$$

This in turn relies on `euler_product_le_zeta`, which bounds the finite Euler product by `zetaR M`, using the Euler product formula for the smooth numbers and the identity

$$
\sum_{n\ge 0} (n^{-1})^M = \texttt{zetaR } M
$$

for `M ≥ 2` (`tsum_inv_pow_eq_zeta_real`).

Combining the fiberwise weight bound with `sum_neg_log_le_log_zeta` yields the finite-sum estimate.

#### 3. Summability of the logarithmic series

Since the terms $|\log(\texttt{eulerFac } K\,M\,P)|$ are nonnegative and all finite partial sums are bounded by the constant

$$
(\texttt{fDeg } K : \mathbb R)\log(\texttt{zetaR } M),
$$

the proof applies `summable_of_sum_le` to conclude that

$$
P \mapsto |\log(\texttt{eulerFac } K\,M\,P)|
$$

is summable over the subtype of maximal ideals. Then `Summable.of_abs` gives summability of

$$
P \mapsto \log(\texttt{eulerFac } K\,M\,P).
$$

#### 4. Construction of the three conclusions

The proof has already established:

- `0 < eulerFac K M P` for every maximal ideal $P$;
- the logarithms $\log(\texttt{eulerFac } K\,M\,P)$ are summable.

Therefore `Real.multipliable_of_summable_log` gives the first required conclusion:

$$
\text{Multipliable}\bigl(P \mapsto \texttt{eulerFac } K\,M\,P\bigr).
$$

For the second conclusion, `Real.rexp_tsum_eq_tprod` identifies the infinite product defining `lValEta K M` with

$$
\exp\left(\sum_{P} \log(\texttt{eulerFac } K\,M\,P)\right).
$$

Since the real exponential is positive, this proves

$$
0 < \texttt{lValEta } K\,M.
$$

For the third conclusion, the same identity gives

$$
\log(\texttt{lValEta } K\,M)
=
\sum_{P} \log(\texttt{eulerFac } K\,M\,P).
$$

The triangle inequality for summable series, `norm_tsum_le_tsum_norm`, gives

$$
\left|\sum_{P} \log(\texttt{eulerFac } K\,M\,P)\right|
\le
\sum_{P} \left|\log(\texttt{eulerFac } K\,M\,P)\right|.
$$

Finally, `habs.tsum_le_of_sum_le` applied to the finite-sum estimate from Step 2 bounds the right-hand side by

$$
(\texttt{fDeg } K : \mathbb R)\cdot \log(\texttt{zetaR } M).
$$

This completes the proof of

$$
\left|\log(\texttt{lValEta } K\,M)\right|
\le
(\texttt{fDeg } K : \mathbb R)\log(\texttt{zetaR } M).
$$

Thus the theorem proves exactly the proposition `Formalism.HermitianLattices.GenusMassVolumes.LogLFunctionEulerBound`.
