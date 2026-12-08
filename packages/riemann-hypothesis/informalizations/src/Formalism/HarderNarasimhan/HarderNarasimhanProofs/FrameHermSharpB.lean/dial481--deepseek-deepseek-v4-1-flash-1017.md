---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/FrameHermSharpB.lean"
declarations: ["Formalism.HN.frameB_share", "Formalism.HN.frameB_count_lt", "Formalism.HN.frameB_hnStep", "Formalism.HN.slopeNormalisingConstant", "Formalism.HN.frameB_muDef", "Formalism.HN.frameB_muMaxDef", "Formalism.HN.frameB_muMinDef", "Formalism.HN.frameB_rkK_top", "Formalism.HN.frameB_sum_sl", "Formalism.HN.frameB_integral"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "06c6039c4c8ae091c8fa03ae3aabff748b58493291d27a2b8d2bdf5619cd2780", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 1, "verified": 10, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.HN`. It opens the namespaces `Module`, `NumberField`, `Finset`, and `Formalism.CorankShareLayerCake.FR`. All types appearing in the declarations below are small, i.e. live in `Type 0`; in particular, the theorem D3 proves the small-universe instance of `Formalism.HN.HNStep` with all three type universes set to `0`.

For D5–D9 there is a common ambient context: small types `K`, `V`, `ι` with assumptions
`Field K`, `NumberField K`, `StarRing K`, `AddCommGroup V`, `Module K V`,
`Module (𝓞 K) V`, `IsScalarTower (𝓞 K) K V`, `Fintype ι`, and `DecidableEq ι`.
Here `𝓞 K` is the ring of integers of `K`. In D9 one also assumes `Nontrivial V`. The parameters `K`, `V`, `ι` and all these instance assumptions are implicit in the declarations; only the parameters explicitly listed in each declaration are explicit.

The reference definitions used include `zl`, `IsLat`, `rk`, `deg`, `slope`, `muMax`, `muMin`, `hnStep`, `slopeList`, `muDef`, `muMaxDef`, `muMinDef`, `rkK`, `logDisc`, `realize`, and `HNStep`. We write the natural logarithm as $\log$.

## D1. `Formalism.HN.frameB_share` (theorem)

Let `I` be a small type with `Fintype I`. Let $m:I\to\mathbb N$ and let $x$ assign to each $i:I$ a function

$$
x_i:\operatorname{Fin}(m_i)\to\mathbb R.
$$

Let $s,u,\tau\in\mathbb R$. Assume:
1. $0<u$;
2. $0\le\tau$;
3. $\bigl(\sum_{i:I} m_i\bigr)s \le \sum_{i:I}\sum_{j:\operatorname{Fin}(m_i)} x_i(j)$;
4. for every $i:I$ and $j:\operatorname{Fin}(m_i)$, $x_i(j)\le s+u$.

Then

$$
\sum_{i:I}
\#\{\,j:\operatorname{Fin}(m_i)\mid x_i(j)<s-\tau\,\}
\le
\left(\sum_{i:I}m_i\right)\frac{u}{u+\tau},
$$

where the cardinalities are regarded as real numbers.

Proof: For each fixed $i$, split the sum $\sum_j x_i(j)$ into the terms with $x_i(j)<s-\tau$ and the remaining terms. The first group contributes at most $s-\tau$ per term, and the second group at most $s+u$ per term. If $c_i$ is the number of terms in the first group, then the number of remaining terms is $m_i-c_i$, so

$$
\sum_j x_i(j)
\le
c_i(s-\tau)+(m_i-c_i)(s+u).
$$

Summing over $i$ and simplifying gives

$$
\sum_i\sum_j x_i(j)
\le
\left(\sum_i m_i\right)(s+u)
-
\left(\sum_i c_i\right)(u+\tau).
$$

Combining this with hypothesis 3 yields

$$
\left(\sum_i m_i\right)s
\le
\left(\sum_i m_i\right)(s+u)
-
\left(\sum_i c_i\right)(u+\tau),
$$

hence

$$
\left(\sum_i c_i\right)(u+\tau)
\le
\left(\sum_i m_i\right)u.
$$

Since $u>0$ and $\tau\ge0$, we have $u+\tau>0$, so dividing gives the stated inequality. The proof uses finite-sum splitting and finite-cardinality identities; no earlier `Formalism.HN` theorem is invoked.

## D2. `Formalism.HN.frameB_count_lt` (theorem)

Let `R`, `V`, and `E` be small types with `Ring R`, `AddCommGroup V`, `Module R V`, `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`. Let $\rho:V\to E$ be an additive homomorphism, let $L\le V$ be an `R`-submodule, assume `IsLat ρ L`, and let $\theta\in\mathbb R$. Then

$$
\#\{\,j:\operatorname{Fin}(\operatorname{rk}\rho L)\mid
\operatorname{slopeList}\rho L\,j<\theta\,\}
=
(\operatorname{rk}\rho L)_{\mathbb R}
-
(\operatorname{rk}\rho(\operatorname{hnStep}\rho L\,\theta))_{\mathbb R},
$$

where the left cardinality is regarded as a real number.

Proof: By the second component of `Formalism.HN.polygon_slopes_characterization` applied to $\rho,L,\operatorname{IsLat}\rho L$, the number of indices $j$ with $\theta\le \operatorname{slopeList}\rho L\,j$ equals the real rank of $\operatorname{hnStep}\rho L\,\theta$. For a finite set of size $\operatorname{rk}\rho L$, the number of indices satisfying $<\theta$ plus the number satisfying $\ge\theta$ is $\operatorname{rk}\rho L$. Subtracting the known equality gives the stated formula. The proof uses `Formalism.HN.polygon_slopes_characterization` and the finite-cardinality complement identity.

## D3. `Formalism.HN.frameB_hnStep` (theorem)

This theorem has no explicit parameters and no hypotheses. It proves the proposition `Formalism.HN.HNStep` with all three type universe parameters set to `0`; equivalently, it proves the small-universe instance of the universal statement in the reference definition of `HNStep`.

Proof: The proof is the direct application of `Formalism.HN.hnStep_of` to six reference results, in this order:
`Formalism.HN.degree_supermodular` (giving `DegSupermod`),
`Formalism.HN.slope_characterization` (giving `MuChar`),
`Formalism.HN.maximal_slope_ratio` (giving `RatioMax`),
`Formalism.HN.finite_supremum_slopes` (giving `FinSup`),
`Formalism.HN.real_saturation_property` (giving `SatR`),
`Formalism.HN.saturation_basic_properties` (giving `SatBasic`).
The conclusion of `hnStep_of` is exactly `HNStep`, so the theorem follows immediately.

## D4. `Formalism.HN.slopeNormalisingConstant` (def)

This is a noncomputable definition. The explicit parameter is a small type $K$, with implicit assumptions `Field K` and `NumberField K`. It defines the real number

$$
\operatorname{slopeNormalisingConstant}(K)
=
-\log 2
+
\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]},
$$

where

$$
\operatorname{logDisc}(K)
=
\log\left|\operatorname{disc}(K)\right|
$$

and $[K:\mathbb Q]=\operatorname{finrank}_{\mathbb Q}K$. More explicitly,

$$
\operatorname{slopeNormalisingConstant}(K)
=
-\log 2
+
\frac{\log\left|\operatorname{disc}(K)\right|}
{\operatorname{finrank}_{\mathbb Q}K}.
$$

## D5. `Formalism.HN.frameB_muDef` (theorem)

Under the Hermitian section context of Setting, let $b$ be a `K`-basis of $V$ indexed by $\iota$, let

$$
X:\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}_{\iota,\iota}(\mathbb C),
$$

and let $L\le V$ be an `𝓞 K`-submodule. Then

$$
\operatorname{muDef}(b,X,L)
=
2\,\operatorname{slope}(\operatorname{realize}(b,X),L)
+
\operatorname{slopeNormalisingConstant}(K).
$$

Here the reference definition of `muDef` is

$$
\operatorname{muDef}(b,X,L)
=
2\,\operatorname{slope}(\operatorname{realize}(b,X),L)
-\log 2
+
\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
$$

Proof: Unfold `muDef` and `slopeNormalisingConstant`; the two expressions differ only by rearrangement of the same real summands, so the equality follows by ring arithmetic.

## D6. `Formalism.HN.frameB_muMaxDef` (theorem)

Under the Hermitian section context of Setting, let $b$ be a `K`-basis of $V$ indexed by $\iota$, let $X$ be as above, and let $L\le V$ be an `𝓞 K`-submodule. Then

$$
\operatorname{muMaxDef}(b,X,L)
=
2\,\operatorname{muMax}(\operatorname{realize}(b,X),L)
+
\operatorname{slopeNormalisingConstant}(K).
$$

Here the reference definition of `muMaxDef` is

$$
\operatorname{muMaxDef}(b,X,L)
=
2\,\operatorname{muMax}(\operatorname{realize}(b,X),L)
-\log 2
+
\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
$$

Proof: Unfold `muMaxDef` and `slopeNormalisingConstant`; the equality is a rearrangement of real summands, closed by ring arithmetic.

## D7. `Formalism.HN.frameB_muMinDef` (theorem)

Under the Hermitian section context of Setting, let $b$ be a `K`-basis of $V$ indexed by $\iota$, let $X$ be as above, and let $L\le V$ be an `𝓞 K`-submodule. Then

$$
\operatorname{muMinDef}(b,X,L)
=
2\,\operatorname{muMin}(\operatorname{realize}(b,X),L)
+
\operatorname{slopeNormalisingConstant}(K).
$$

Here the reference definition of `muMinDef` is

$$
\operatorname{muMinDef}(b,X,L)
=
2\,\operatorname{muMin}(\operatorname{realize}(b,X),L)
-\log 2
+
\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
$$

Proof: Unfold `muMinDef` and `slopeNormalisingConstant`; the equality is a rearrangement of real summands, closed by ring arithmetic.

## D8. `Formalism.HN.frameB_rkK_top` (theorem)

Under the Hermitian section context of Setting, let $b$ be a `K`-basis of $V$ indexed by $\iota$, let $L\le V$ be an `𝓞 K`-submodule, and assume that the `K`-linear span of the underlying set of $L$ is all of $V$. Then

$$
\operatorname{rkK}(L)=\#\iota.
$$

Here the reference definition of `rkK` is

$$
\operatorname{rkK}(L)
=
\operatorname{finrank}_{K}\bigl(\operatorname{span}_{K}(L)\bigr),
$$

and $\#\iota$ is the cardinality of $\iota$.

Proof: Unfold `rkK`. The hypothesis identifies the `K`-span of $L$ with the top submodule $V$. Then use that the `K`-finrank of the top submodule is the `K`-dimension of $V$, and that the `K`-dimension of $V$ equals the cardinality of the basis $b$, hence $\#\iota$. The proof uses `finrank_top` and `Module.finrank_eq_card_basis`.

## D9. `Formalism.HN.frameB_ne_bot` (theorem)

Under the Hermitian section context of Setting, assume additionally `Nontrivial V`. Let $L\le V$ be an `𝓞 K`-submodule, and assume that the `K`-linear span of the underlying set of $L$ is all of $V$. Then

$$
L\ne \bot.
$$

Proof: Suppose $L=\bot$. Then the underlying set of $L$ is the zero submodule, so its `K`-span is $\bot$. The hypothesis would then give $\bot=\top$ in the submodule lattice of $V$. Since $V$ is nontrivial, the bottom and top submodules are distinct, a contradiction. The proof uses `bot_ne_top`.

## D10. `Formalism.HN.frameB_sum_sl` (theorem)

Let `R`, `V`, and `E` be small types with `Ring R`, `AddCommGroup V`, `Module R V`, `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`. Let $\rho:V\to E$, let $L\le V$ be an `R`-submodule, assume `IsLat ρ L`, assume $\operatorname{rk}\rho L\ne0$, and let $a\in\mathbb R$. Then

$$
\sum_{j:\operatorname{Fin}(\operatorname{rk}\rho L)}
\left(2\,\operatorname{slopeList}\rho L\,j+a\right)
=
(\operatorname{rk}\rho L)_{\mathbb R}
\left(2\,\operatorname{slope}\rho L+a\right).
$$

Proof: Split the sum:

$$
\sum_j(2\,\operatorname{slopeList}_j+a)
=
2\sum_j\operatorname{slopeList}_j
+
(\operatorname{rk}\rho L)a.
$$

By the third component of `Formalism.HN.polygon_slopes_characterization`, the sum of the entries of `slopeList ρ L` is $\deg\rho L$. Thus the left side equals

$$
2\,\deg\rho L+(\operatorname{rk}\rho L)a.
$$

By definition, $\operatorname{slope}\rho L=\deg\rho L/\operatorname{rk}\rho L$. Since $\operatorname{rk}\rho L\ne0$, dividing is legitimate, and rearranging gives

$$
2\,\deg\rho L+(\operatorname{rk}\rho L)a
=
(\operatorname{rk}\rho L)(2\,\operatorname{slope}\rho L+a).
$$

The proof uses `Formalism.HN.polygon_slopes_characterization`, finite-sum distributivity, and the definition of `slope`.

## D11. `Formalism.HN.frameB_integral` (theorem)

Let $u,HH\in\mathbb R$. Assume $0<u$ and $0\le HH$. Then

$$
\int_{0}^{HH}4\,\frac{u}{u+\tau}\,d\tau
=
4u\,\log\!\left(1+\frac{HH}{u}\right).
$$

Proof: First evaluate the reciprocal integral

$$
\int_{0}^{HH}\frac{1}{u+\tau}\,d\tau
=
\log\!\left(\frac{u+HH}{u}\right).
$$

This follows by the change of variables $\tau\mapsto u+\tau$ and the standard integral of $x^{-1}$ on a positive interval, using $0<u$ and $0\le HH$. Then rewrite

$$
1+\frac{HH}{u}=\frac{u+HH}{u}.
$$

Finally pull out the constant factor $4u$ from the integral and identify the remaining integrand with $(u+\tau)^{-1}$ by ring arithmetic. The result is the stated formula.
