---
module: "src/Lib/Adelic/TraceFormula/ReduciblePolynomials.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "24e4c76a671923f1e7512fb3237703a0d92f4cb2c394ab51eeb8badb3e6d7daf", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 9, "verified": 1, "wrong": 2}
---

# Setting

- Everything lies in `namespace New`, inside a `noncomputable section`. The namespace `MeasureTheory`, `Matrix`, `Polynomial`, `Filter` and `Topology` are open, so `E[X]` denotes the polynomial ring $E[X]$.
- D1 is stated for a field $F$ in `Type`.
- From D2 on, the module lies in `namespace New.Space`. It fixes the following variables:
  - $E$ and $n$ are in `Type`. $E$ is a field with a `CMType E` structure, i.e. a CM number field with chosen place embeddings. $n$ is a finite type with decidable equality.
  - $s : n \to \mathbb{Z}^\times$ is implicit.
  - $V : \mathrm{Space}\ E\ n\ s$ is explicit.
  - $B : \mathbb{N}$ and $k : \mathrm{GInf}\ E\ s \to \mathbb{C}$ are implicit. They are included only in the declarations that mention them.
- After D3 the module adds the assumption `[Nonempty n]`. It is dropped again for D4 and is present for D5–D12.
- Notation and objects used:
  - $G = G_\infty \times G_f$ is `G E s`.
  - $\Gamma = V.\Gamma$ is the image of the rational unitary group under `V.ratEmbed`.
  - `V.quotMeasure` is the quotient measure on $G$.
  - `V.polyTerm k φ S γ x` is the value of $k\otimes\varphi$ at $x^{-1}\,\mathrm{ratEmbed}(\gamma)\,x$ if the characteristic polynomial of $\gamma$ lies in $S$, and $0$ otherwise.
  - `V.kernelTerm`, `TestFunction`, `IsCuspKernel`, `IsCuspidalAt`, `HasSimpleZero` and `Gf.atPlace` are as in the reference material.

## D1. `New.exists_isCoprime_mul_of_not_irreducible`

Let $F$ be a field in `Type` and $R \in F[X]$. Assume:

- $R$ is monic;
- $R$ is not irreducible;
- for all $Q \in F[X]$ and all $j \in \mathbb{N}$ with $1<j$, $R \neq Q^j$.

Then there exist $A, B \in F[X]$ with $A$ and $B$ coprime (`IsCoprime`), neither $A$ nor $B$ a unit, and $R = AB$.

Proof.
1. $R$ is not a unit. If it were, being monic it would equal $1 = 1^2$, contradicting the power hypothesis with $Q=1$, $j=2$.
2. Choose a monic irreducible factor $Q$ of $R$ (`exists_monic_irreducible_factor`).
3. Using `WfDvdMonoid.max_power_factor`, write $R = Q^i A$ with $Q \nmid A$.
4. Here $i\ne 0$, since otherwise $Q\mid R=A$.
5. Take the pair $(Q^i, A)$.
   - They are coprime, because $Q$ is irreducible and does not divide $A$, and coprimality passes to powers.
   - $Q^i$ is not a unit, since $i\neq0$ and $Q$ is not a unit.
6. Suppose $A$ were a unit.
   - $Q^i$ is monic and $R$ is monic, so $A$ is monic. A monic unit equals $1$, so $R=Q^i$.
   - If $i=1$, then $R=Q$ is irreducible, contradicting `h_red`.
   - If $i>1$, then $R=Q^i$ contradicts `h_pow`.

## D2. `New.Space.charpoly_atPlace_conj_ratEmbed`

Explicit arguments: a finite place $w$ of $E$, $\gamma \in U(V.J)$, and $x\in G$ (with $V$ as variable).

Statement: write $y=(x^{-1}\,\mathrm{ratEmbed}(\gamma)\,x)_f \in G_f$, the finite component. Then the characteristic polynomial of the matrix of $y$ at $w$ (i.e. $y.\mathrm{atPlace}\ w$, a matrix over the completion $E_w$) equals the characteristic polynomial of $\gamma$ (a matrix over $E$) with coefficients mapped by $E\to E_w$.

Proof.
1. Put $z = V.\mathrm{xFin}\cdot x_f \in GL_n(\mathbb{A}_f)$.
2. Using `coe_embFin`, $y = z^{-1}\,\iota(\gamma)\, z$ in $GL_n(\mathbb{A}_f)$, where $\iota$ maps entries via $E\to\mathbb{A}_f$.
3. The characteristic polynomial of the $E_w$-matrix is the characteristic polynomial of $y$ with coefficients mapped by `evalAt w` (`charpoly_map`).
4. By conjugation invariance (`charpoly_units_conj'`), this equals the mapped characteristic polynomial of $\iota(\gamma)$.
5. By `charpoly_map` and `Polynomial.map_map`, this is the characteristic polynomial of $\gamma$ mapped by $E\to E_w$.

## D3. `New.Space.tsum_polyTerm_ratEmbed_mul`

Arguments: $\varphi : G_f\to\mathbb{C}$ (any function), $S\subseteq E[X]$, $\delta\in U(V.J)$, $x\in G$, with $k$ implicit.

Statement: $\sum'_{\gamma\in U(V.J)} \mathrm{polyTerm}_{k,\varphi,S}(\gamma, \mathrm{ratEmbed}(\delta)\,x) = \sum'_{\gamma} \mathrm{polyTerm}_{k,\varphi,S}(\gamma, x)$.

Proof.
1. Reindex the left sum along the bijection $\gamma\mapsto\delta\gamma\delta^{-1}$ (the conjugation `MulAut.conj δ`).
2. Termwise comparison uses two facts:
   - the characteristic polynomial of $\delta\gamma\delta^{-1}$ equals that of $\gamma$;
   - $(\mathrm{ratEmbed}(\delta)x)^{-1}\,\mathrm{ratEmbed}(\delta\gamma\delta^{-1})\,(\mathrm{ratEmbed}(\delta)x) = x^{-1}\mathrm{ratEmbed}(\gamma)x$.
3. Unfolding `kernelTerm` with these two facts closes each term.

## D4. `New.Space.measurable_tsum_polyTerm`

Hypotheses: $k$ is measurable, $\varphi\in\mathrm{TestFunction}(G_f)$, $S \subseteq E[X]$. The `Nonempty n` assumption is not needed.

Conclusion: $x\mapsto\sum'_{\gamma\in U(V.J)}\mathrm{polyTerm}_{k,\varphi,S}(\gamma,x)$ is measurable on $G$.

Proof: by the automatic measurability tactic, which uses the measurability of the individual kernel terms (`measurable_kernelTerm`).

## D5. `New.Space.integrable_tsum_polyTerm`

Hypotheses, in order:
- $13\,|n|^3 \le B$;
- `IsCuspKernel B k`;
- $\varphi \in \mathrm{TestFunction}(G_f)$;
- $S\subseteq E[X]$.

Conclusion: $x\mapsto\sum'_\gamma \mathrm{polyTerm}_{k,\varphi,S}(\gamma,x)$ is integrable with respect to `V.quotMeasure`.

Proof.
1. `exists_norm_tsum_polyTerm_le` gives a constant $D$ bounding the norm of this sum for all $x$ and $S$.
2. By D4, applied with $k$ measurable (a cusp kernel is continuous), the function is a.e. strongly measurable.
3. A bounded measurable function is integrable (`Integrable.of_bound`) with respect to `V.quotMeasure`, which is a finite measure.

## D6. `New.Space.geometricSide`

Definition. Explicit parameters:
- `hB`: $13|n|^3\le B$;
- `he`: `IsCuspKernel B k`;
- $S\subseteq E[X]$.

The value is a $\mathbb{C}$-linear map $\mathrm{TestFunction}(G_f)\to\mathbb{C}$, given by
$$\varphi\mapsto\int_{G}\sum'_{\gamma\in U(V.J)}\mathrm{polyTerm}_{k,\varphi,S}(\gamma,x)\,d(V.\mathrm{quotMeasure})(x).$$

Linearity proofs.
- Additivity: split the integral of a sum using the integrability from D5 for $\varphi$ and $\psi$. Then split the series using summability (`summable_polyTerm`). Finally use that `kernelTerm` is additive in $\varphi$.
- Homogeneity: pull the scalar out of the integral and of the series, since `kernelTerm` is linear in $\varphi$.

## D7. `New.Space.geometricSide_apply`

Hypotheses: `hB`, `he`, $S$, $\varphi$. Statement: $\mathrm{geometricSide}(S)(\varphi) = \int_G\sum'_\gamma\mathrm{polyTerm}_{k,\varphi,S}(\gamma,x)\,d(V.\mathrm{quotMeasure})$. Proof: definitional (`rfl`).

## D8. `New.Space.geometricSide_coe_finset`

Hypotheses: `hB`, `he`, a finite set $F\subseteq E[X]$ (viewed as a set), and $\varphi$.

Statement: $\mathrm{geometricSide}(F)(\varphi)=\sum_{R\in F}\mathrm{geometricSide}(\{R\})(\varphi)$.

Proof.
1. Unfold using D7.
2. Exchange the finite sum with the integral, using the integrability of each singleton term from D5.
3. Pointwise in $x$, exchange the finite sum with the series using summability of each singleton series (`summable_polyTerm`, via `Summable.tsum_finsetSum`).
4. Termwise, the indicator of the finite set $F$ at the characteristic polynomial equals the sum of the indicators of the singletons.

## D9. `New.Space.hasSum_geometricSide`

Hypotheses: `hB`, `he`, $\varphi$.

Conclusion: the family $R\mapsto\mathrm{geometricSide}(\{R\})(\varphi)$, indexed by $R\in E[X]$, has sum $\mathrm{geometricSide}(\mathrm{univ})(\varphi)$.

Proof.
1. $E[X]$ is countable, via injectivity of the coefficient map.
2. For each $x$, the sums over $F$ of the terms tend, as the finite set $F\subseteq E[X]$ increases, to the full sum.
   - This is by dominated convergence for series (`tendsto_tsum_of_dominated_convergence`), with dominating family the norms of the terms for $S=\mathrm{univ}$, which is summable.
   - Each term is eventually constant, once $F$ contains its characteristic polynomial.
   - The domination holds because an indicator of a subset is bounded by the indicator of the full set.
3. The bound $D$ from `exists_norm_tsum_polyTerm_le` is uniform in $F$ and $x$. With a.e. measurability from D5, `tendsto_integral_filter_of_norm_le_const` gives $\mathrm{geometricSide}(F)(\varphi)\to\mathrm{geometricSide}(\mathrm{univ})(\varphi)$ along finite subsets.
4. By D8, the left sides are the finite partial sums of the family, which is exactly the `HasSum` statement.

## D10. `New.Space.geometricSide_translate`

Hypotheses: `hB`, `he`, $S$, $g\in G_f$, $\varphi$.

Statement: $\mathrm{geometricSide}(S)(\mathrm{translate}(g,g)\,\varphi)=\mathrm{geometricSide}(S)(\varphi)$.

Proof.
1. Termwise, $\mathrm{polyTerm}$ for the conjugated test function $x\mapsto \varphi(g^{-1}xg)$ equals $\mathrm{polyTerm}$ for $\varphi$ at $x\cdot(1,g)$. This uses `translate_apply`.
2. $\Gamma$ acts on $G$ by left multiplication, so the scalar-tower property holds.
3. The function $x\mapsto\sum'_\gamma\mathrm{polyTerm}(\gamma,x)$ is $\Gamma$-invariant. For $\delta=\mathrm{ratEmbed}(\delta_0)$ this is D3.
4. Apply `identDistrib_orbitMeasure_mul_right` with $g\mapsto (1,g)$, the invariant function, and its measurability (D4). Right translation by $(1,g)$ preserves the distribution of the function under the quotient measure, so the two integrals agree.

## D11. `New.Space.geometricSide_singleton_eq_zero_of_forall`

Hypotheses, in order:
- `hB`, `he`;
- a finite place $w$;
- $R\in E[X]$;
- $\varphi\in\mathrm{TestFunction}(G_f)$;
- `h_zero`: for every $y\in G_f$, if the characteristic polynomial of $y.\mathrm{atPlace}\ w$ equals $R$ mapped to $E_w[X]$, then $\varphi(y)=0$.

Conclusion: $\mathrm{geometricSide}(\{R\})(\varphi)=0$.

Proof. Every term $\mathrm{polyTerm}_{k,\varphi,\{R\}}(\gamma,x)$ is zero.
- If the characteristic polynomial of $\gamma$ is $R$, then by D2 the characteristic polynomial of the $w$-component of $x^{-1}\mathrm{ratEmbed}(\gamma)x$ is $R$ mapped to $E_w[X]$. So `h_zero` gives $\varphi=0$ at the finite component, and the term vanishes.
- Otherwise the indicator weight is zero.

Hence the integrand and so the integral are zero.

## D12. `New.Space.geometricSide_singleton_eq_zero`

Hypotheses, in order:
- `hB`: $13|n|^3\le B$;
- `hk`: `IsCuspKernel B k`;
- finite places $w, w'$;
- `hw`: $w$ is split;
- $\varphi\in\mathrm{TestFunction}(G_f)$;
- `h_cusp`: $\varphi$ is cuspidal at $w$ (`IsCuspidalAt hw φ`);
- `h_supp`: for all $g\in G_f$, $\varphi(g)\ne0$ implies `HasSimpleZero (g.atPlace w')`;
- $R\in E[X]$;
- `hR`: $R$ is not irreducible.

Conclusion: $\mathrm{geometricSide}(\{R\})(\varphi)=0$.

Proof, by contradiction. Assume it is nonzero.
1. By the contrapositive of D11, applied at the place $w'$, there is $y\in G_f$ whose characteristic polynomial at $w'$ equals $R$ mapped to $E_{w'}[X]$, and $\varphi(y)\neq0$.
2. $R$ is monic, because its image under the ring map is the characteristic polynomial of a matrix, which is monic (`monic_map_iff`).
3. $R$ is not a proper power $Q^j$ with $j>1$. If $R=Q^j$, then `HasSimpleZero.charpoly_ne_pow` for $y.\mathrm{atPlace}\ w'$ (simple zero from `h_supp`) gives a contradiction with the characteristic polynomial being $R$ mapped.
4. By D1, write $R=AC$ with $A$, $C$ coprime non-units.
5. Let $f:E\to E_w$ be the algebra map. Define $I=\mathrm{geometricSide}(\{AC\})$, which is $\mathbb{C}$-linear.
   - $I$ is invariant under simultaneous translation $(g,g)$, by D10.
   - $I(\psi)=0$ whenever $\psi$ vanishes at every $y$ with characteristic polynomial at $w$ equal to $f(A)f(C)$. This is D11 at the place $w$, using that mapping is multiplicative.
6. Apply `eq_zero_of_coprime_factors` at the split place $w$ with polynomials $f(A)$, $f(C)$. They are coprime, since coprimality passes through `mapRingHom f`. They are non-units, because their preimages $A,C$ are non-units (`isUnit_map`). Together with the cuspidality of $\varphi$ at $w$ this gives $I(\varphi)=0$, contradicting the assumption.
