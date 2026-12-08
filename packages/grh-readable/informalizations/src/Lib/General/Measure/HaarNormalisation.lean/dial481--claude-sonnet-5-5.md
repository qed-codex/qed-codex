---
module: "src/Lib/General/Measure/HaarNormalisation.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9cc64f63c9770f785f5dbd57a38a86986f19a41c2635472e07700fe4e790feb7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 8, "verified": 2, "wrong": 2}
---

# Setting

Everything is in the namespace `New`, except D1, which is stated outside it (in a section with `MeasureTheory` open). Nothing is noncomputable, and no notation is introduced. The module has three parts.

**Part 1 (D1).** `MeasureTheory` is open. The type `G` lives in an arbitrary universe.

**Part 2 (D2–D4).** `MeasureTheory`, `AddSubgroup` and `Set` are open. The following variables are in force; `V` and `X` live in arbitrary universes.
- `V` is an additive commutative group with a measurable space structure and a topology. It is a topological additive group and a Borel space.
- `ν` is a measure on `V` that is invariant under left addition.
- `M` and `L` are additive subgroups of `V`.
- `X` is a normed additive commutative group that is also a normed space over ℝ.
- Each declaration uses only those variables it mentions, with the instance assumptions that depend on them. `ν.real S` means the real number `(ν S).toReal`.

**Part 3 (D5–D12).** `MeasureTheory`, `Real`, `GaussianFourier`, `Finset` and `Fintype` are open.
- `V` and `W` are in `Type`, not an arbitrary universe, and both carry `MeasureSpace` structures. The measure is written `volume`.
- `ι : Type` is a finite type.
- `q : V → ℝ`, `q' : W → ℝ` and `a, b : ℝ` are implicit variables.
- `volume` on `V` is σ-finite and `volume` on `W` is s-finite. These are ambient instance assumptions, used where needed (D8, D11, D12).

---

## D1. `New.addHaar_eq_of_integral_eq_one`

**Assumptions.**
- `G` is an additive group with a topology, and is a topological additive group.
- `G` is locally compact and second countable.
- `G` has a measurable space structure and is a Borel space.
- `μ, ν` are implicit measures on `G`, both additive Haar measures.
- `f : G → ℝ` is implicit.

**Statement.** If $\int f\,d\nu = 1$ and $\int f\,d\mu = 1$, then $\mu=\nu$.

**Proof.**
1. Uniqueness of additive Haar measure (`isAddLeftInvariant_eq_smul`) gives a nonnegative real $c$ (an `NNReal`) with $\mu=c\cdot\nu$. Substitute this for $\mu$.
2. By `integral_smul_nnreal_measure`, the integral of $f$ against $c\cdot\nu$ is $c$ times its integral against $\nu$. Using both hypotheses, this forces $c=1$.
3. Hence $\mu = 1\cdot\nu=\nu$.

---

## D2. `New.setIntegral_add_left_eq_self_of_mem`

**Statement.** Let `F : V → X` be explicit, let `m : V` be implicit, and let `hm : m ∈ M`. Then
$$\int_{M}F(m+x)\,d\nu(x)=\int_{M}F(x)\,d\nu(x).$$

**Proof.**
1. The preimage of `M` under $x\mapsto m+x$ is `M` itself, since `M` is a subgroup containing `m` (`add_mem_cancel_left`).
2. Translation by `m` preserves `ν` (`measurePreserving_add_left`) and is a measurable embedding (`measurableEmbedding_addLeft`).
3. Apply `MeasurePreserving.setIntegral_preimage_emb` to `F` and `M`. Rewrite with step 1.

---

## D3. `New.setIntegral_char`

**Hypotheses.** `hM`: `M` is open. `χ : V → ℂ` is implicit, with `h_add`: $\chi(x+y)=\chi(x)\chi(y)$ for all $x,y$.

**Statement.**
$$\int_M\chi\,d\nu=\begin{cases}(\nu.\mathrm{real}(M):\mathbb C)&\text{if }\chi(x)=1\ \forall x\in M,\\0&\text{otherwise.}\end{cases}$$
The case distinction uses classical decidability.

**Proof.**
- *χ trivial on M.* `M` is measurable because it is open. So the integrand can be replaced on `M` by the constant 1 (`setIntegral_congr_fun`), and simplification gives $\nu.\mathrm{real}(M)$.
- *Otherwise.* Choose $m\in M$ with $\chi(m)\ne1$ and let $I$ be the integral.
  - Move the factor $\chi(m)$ inside the integral and use `h_add` to get $\int_M\chi(m+x)\,d\nu$.
  - Apply D2 to this integral to get $\chi(m)\,I=I$.
  - Since $\chi(m)\neq 1$, `eq_zero_of_mul_eq_self_left` gives $I=0$.

---

## D4. `New.setIntegral_eq_finsum`

**Extra assumptions.** `ν` is finite on compact sets, `X` is complete, and `V` is Hausdorff.

**Hypotheses.**
- `hM`: `M` is compact.
- `hL`: `L` is open.
- `F : V → X` is implicit.
- `hF`: for all $x,y\in M$ with $-x+y\in L$, we have $F(y)=F(x)$.

**Statement.**
$$\int_M F\,d\nu=\nu.\mathrm{real}(L\cap M)\cdot\sideset{}{^{f}}\sum_{c\in M/(L\cap M)}F(\operatorname{out}(c)).$$
- The quotient is that of `M` by the subgroup `L.addSubgroupOf M` of `M`.
- $\operatorname{out}(c)\in M$ is the chosen representative of the coset, viewed in `V`.
- The sum is a `finsum`, and the product is scalar multiplication in `X`.

**Proof.**
1. By `IsCompact.relIndex_ne_zero_add` applied to `hM` and `hL`, the index is nonzero. So the quotient is a finite type.
2. For a coset $c$, put $G_c(x)=F(\operatorname{out}(c))$ if $-\operatorname{out}(c)+x\in L$, and $0$ otherwise.
3. On `M`, $F=\sum_cG_c$. For $x\in M$, let $c_0$ be its coset. Then $-\operatorname{out}(c)+x\in L$ iff $c=c_0$, so the sum collapses to $F(\operatorname{out}(c_0))$. This equals $F(x)$ by `hF`.
4. Each $G_c$ is integrable on `M`. A constant is integrable on the compact set `M`, which has finite measure. Its indicator over the translate of the measurable set `L` is measurable.
5. Each integral $\int_MG_c\,d\nu$ equals $\nu.\mathrm{real}(L\cap M)\cdot F(\operatorname{out}(c))$. D2, applied with the element $-\operatorname{out}(c)\in M$, removes the translation. Then compute the integral of an indicator.
6. Replace `F` by the sum on `M` (`setIntegral_congr_fun`). Exchange the finite sum and the integral (`integral_finsetSum`). Insert step 5. Convert the `finsum` to an ordinary finite sum (`finsum_eq_sum_of_fintype`) and pull out the scalar (`Finset.smul_sum`).

---

## D5. `New.lintegral_ofReal_eq_of_integral_eq`

**Assumptions.** `β : Type*` is a measurable space. `ν : Measure β`, `f : β → ℝ` and `v : ℝ` are implicit.

**Hypotheses.**
- `hv`: $\int f\,d\nu=v$.
- `hv_ne`: $v\ne0$.
- `hf`: $f\ge0$ almost everywhere with respect to `ν`.

**Statement.** $\int^-\mathrm{ofReal}(f)\,d\nu=\mathrm{ofReal}(v)$.

**Proof.** Since the integral is nonzero, `f` is integrable (`Integrable.of_integral_ne_zero`). Then `ofReal_integral_eq_lintegral_ofReal` identifies the lower integral of $\mathrm{ofReal}\circ f$ with $\mathrm{ofReal}$ of the integral. Rewrite with `hv`.

---

## D6. `New.lintegral_const_mul_rpow_mul_exp_neg_mul_Ioi`

**Hypotheses.** `b r K : ℝ` are implicit, with $b>0$, $r>0$, $K>0$.

**Statement.** With real powers,
$$\int^-_{(0,\infty)}\mathrm{ofReal}\big(K\,t^{b-1}e^{-rt}\big)\,dt=\mathrm{ofReal}\big(K\,(1/r)^{b}\,\Gamma(b)\big).$$

**Proof.** Apply D5 with $v=K(1/r)^b\Gamma(b)$.
- $v\neq0$ and the integrand is nonnegative on $(0,\infty)$, both by positivity. The almost-everywhere statement for the restricted measure holds because `Ioi` is measurable.
- The integral identity comes from pulling out `K` (`integral_const_mul`) and applying `integral_rpow_mul_exp_neg_mul_Ioi` with the positivity of `b` and `r`.

---

## D7. `New.HasGaussianIntegral` (class, valued in `Prop`)

**Parameters.**
- `V : Type`, implicit, with a `MeasureSpace` structure.
- `a : ℝ` and `q : V → ℝ`, both explicit and both marked as output parameters (`outParam`).

**Field** `integral_exp_eq`, with `t : ℝ` implicit. If $0<t$, then
$$\int_V e^{-t\,q(x)}\,d\mathrm{volume}(x)=(\pi/t)^{a}$$
(real power).

---

## D8. `New.lintegral_inv_add_rpow`

**Assumptions.** An instance `h : HasGaussianIntegral a q`, plus the ambient σ-finiteness of `volume` on `V`.

**Hypotheses.** `s c : ℝ` are implicit. In order:
- `hc`: $c>0$.
- `ha`: $a<s$.
- `hq_nonneg`: $q\ge0$ everywhere.
- `hs`: $s>0$.
- `hq`: $q$ is measurable. This is an auto-parameter, discharged by default with `fun_prop`.

**Statement.**
$$\int^-_V\mathrm{ofReal}\big((c+q(x))^{-1}{}^{\,s}\big)\,dx=\mathrm{ofReal}\Big(\tfrac{\pi^{a}}{\Gamma(s)}\,(1/c)^{s-a}\,\Gamma(s-a)\Big).$$
The base of the power is $(c+q(x))^{-1}$ and the exponent is $s$.

**Proof.** Let $F(x,t)=\Gamma(s)^{-1}\,t^{s-1}e^{-(c+q(x))t}$.
1. *Pointwise identity.* For each $x$, $c+q(x)>0$. Also $(c+q(x))^{-1\,s}=\Gamma(s)^{-1}\big((1/(c+q(x)))^s\Gamma(s)\big)$. Apply D6 with $b=s$, $r=c+q(x)$ and $K=\Gamma(s)^{-1}$. This gives $\mathrm{ofReal}((c+q(x))^{-1\,s})=\int^-_{t>0}\mathrm{ofReal}(F(x,t))\,dt$.
2. *Slice identity.* For $t>0$, $\int^-_V\mathrm{ofReal}(F(x,t))\,dx=\mathrm{ofReal}\big(\tfrac{\pi^a}{\Gamma(s)}t^{s-a-1}e^{-ct}\big)$. This comes from D5. The value is nonzero and $F\ge 0$, both by positivity.
   - Factor $F(x,t)=\Gamma(s)^{-1}t^{s-1}e^{-ct}\cdot e^{-t\,q(x)}$.
   - Integrate in $x$ using `integral_exp_eq`, which gives $(\pi/t)^a$.
   - Simplify with `div_rpow`, `sub_right_comm` and `rpow_sub`, then rearrange.
3. *Conclusion.* Rewrite the left side using step 1. Swap the two lower integrals (`lintegral_lintegral_swap`, with measurability by `fun_prop`). Replace the inner integral over $x$ using step 2 on $(0,\infty)$. Apply D6 with $b=s-a>0$ (from `ha`), $r=c$ and $K=\pi^a/\Gamma(s)$.

---

## D9. `New.instHasGaussianIntegralRealHDivOfNatHPow`

**Statement.** On $V=\mathbb R$ with Lebesgue measure, `HasGaussianIntegral` holds with $a=1/2$ and $q(x)=x^2$.

**Proof.** For $t>0$, `integral_gaussian` gives $\int e^{-tx^2}dx=\sqrt{\pi/t}$. Rewrite the square root as the power $1/2$ (`sqrt_eq_rpow`).

---

## D10. `New.instHasGaussianIntegralComplexOfNatRealHPowNorm`

**Statement.** On $V=\mathbb C$, `HasGaussianIntegral` holds with $a=1$ and $q(z)=\|z\|^2$.

**Proof.** For $t>0$, apply `integral_rexp_neg_mul_sq_norm` with $V=\mathbb C$. After simplification the exponent $1$ on $\pi/t$ is absorbed.

---

## D11. `New.instHasGaussianIntegralProdHAddRealFstSnd`

**Assumptions.** Instances `h : HasGaussianIntegral a q` on `V` and `h' : HasGaussianIntegral b q'` on `W`. The ambient σ-finiteness of `volume` on `V` and s-finiteness on `W` also apply.

**Statement.** `HasGaussianIntegral` holds on `V × W`, with parameters $a+b$ and $(v,w)\mapsto q(v)+q'(w)$. The measure on `V × W` is the product volume.

**Proof.** Let $t>0$.
1. Write $e^{-t(q(v)+q'(w))}=e^{-tq(v)}e^{-tq'(w)}$ (`mul_add`, `exp_add`). The volume on `V × W` is the product of the volumes (`Measure.volume_eq_prod`). By `integral_prod_mul`, the integral is the product $\int_Ve^{-tq}\cdot\int_We^{-tq'}$.
2. By `h.integral_exp_eq` and `h'.integral_exp_eq`, this equals $(\pi/t)^a(\pi/t)^b$. By `rpow_add`, valid since $\pi/t>0$, this is $(\pi/t)^{a+b}$.

---

## D12. `New.HasGaussianIntegral.pi`

**Assumptions.** An instance `h : HasGaussianIntegral a q` on `V`, a finite type `ι : Type`, and the ambient σ-finiteness of `volume` on `V`.

**Statement.** `HasGaussianIntegral` holds on `ι → V`, with parameters $a\cdot|\iota|$ (the cardinality cast to ℝ) and $x\mapsto\sum_{i}q(x_i)$. The measure is the product volume.

**Proof.** Let $t>0$.
1. Using `mul_sum` and `exp_sum`, rewrite $e^{-t\sum_iq(x_i)}$ as $\prod_ie^{-tq(x_i)}$.
2. Apply `integral_fintype_prod_volume_eq_pow` to $v\mapsto e^{-tq(v)}$, together with `h.integral_exp_eq`. The integral becomes $\big((\pi/t)^a\big)^{|\iota|}$.
3. Convert to $(\pi/t)^{a|\iota|}$ with `rpow_mul`, valid since $\pi/t\ge0$, and `rpow_natCast`.
