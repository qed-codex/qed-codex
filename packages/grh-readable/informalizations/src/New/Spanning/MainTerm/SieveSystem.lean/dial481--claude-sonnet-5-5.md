---
module: "src/New/Spanning/MainTerm/SieveSystem.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "03f2981226195ee8733532dab537fde67410a64bfbca8282acc70b2515fac15f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 14, "verified": 3, "wrong": 2}
---

# Setting

- The whole module is inside `noncomputable section`, in `namespace New`. The opened namespaces are `MeasureTheory`, `Finset`, `Function`, `Matrix` and `ComplexOrder`. The complex order is the partial order on ℂ, where $0\le z$ means $z$ is real and nonnegative.
- Ambient variables:
  - Types $C, U, \tau$, each in `Type` (not an arbitrary universe).
  - $C$ is a commutative ring with a `MeasureSpace` structure; its measure is written `volume`.
  - $U$ is a topological space.
  - $\tau$ is a finite type.
- Later ambient variables, all implicit:
  - $u : C\to U$, $\iota : U\to C$, $n\in\mathbb N$, $J:\mathbb N\to(\mathbb N\to U)\to(\mathbb N\to U)\to\mathbb C$, $\psi : C\to\mathbb C$, $B_0\in\mathbb R$, $\Lambda:\mathbb N\to(\mathbb N\to U)\to\mathbb R$, $\beta : C\to\mathbb R$.
- Just before D18 the module adds `[TopologicalSpace C]` and `[FirstCountableTopology C]`. These are in force for D18 and D19 only.
- "Integrable" and "$\int$" on $C$ refer to `volume`.
- Elements of $\mathbb N\to U$ are sequences. `update p i x` denotes the sequence $p$ with its $i$-th entry replaced by $x$.

---

## D1. `New.dampedPower`

For $k\in\mathbb N$ and $r\in\mathbb R$ (both explicit), define
$$\mathrm{dampedPower}(k,r)=r^k\cdot(\min(1,r))^6\in\mathbb R .$$

## D2. `New.headWeight`

The explicit parameters are $R\in\mathbb R$, $K,i\in\mathbb N$ and $p:\mathbb N\to\mathbb C^\times$. The value is a real number:
$$\mathrm{headWeight}(R,K,i,p)=\prod_{l<i} w_l .$$
Here $\delta_l=\prod_{a<l+1}(p\,a:\mathbb C)$, that is, the product of the first $l+1$ values of $p$ viewed in ℂ. The factor is
$$w_l=\begin{cases}\big(\max(1,\|\delta_l\|^{-1})\big)^K & \text{if } \|\delta_l\|\le R,\\ 0&\text{otherwise.}\end{cases}$$

## D3. `New.headWeight_nonneg`

For all $R\in\mathbb R$, $K,i\in\mathbb N$ and $p:\mathbb N\to\mathbb C^\times$, we have $0\le \mathrm{headWeight}(R,K,i,p)$.

Proof: a product of nonnegative terms is nonnegative (`prod_nonneg`). Each factor is an `if` whose two branches are nonnegative: $0$, and a power of a max with $1$, which positivity shows is $\ge 0$.

## D4. `New.SieveSystem`

A structure valued in `Prop`. The explicit parameters are, in order:
- $u:C\to U$,
- $\iota:U\to C$,
- $n:\mathbb N$,
- $J:\mathbb N\to(\mathbb N\to U)\to(\mathbb N\to U)\to\mathbb C$,
- $\psi:C\to\mathbb C$,
- $E_n:\mathbb R$,
- $\Lambda:\mathbb N\to(\mathbb N\to U)\to\mathbb R$,
- $\beta:C\to\mathbb R$.

The implicit variables $C,U$ come from the Setting. The fields are:

1. `psi_zero`: $\psi(0)=1$.
2. `integrable_and_integral_update`: for all $i\in\mathbb N$, $p,q:\mathbb N\to U$ and $\xi\in C$, if $i\le n$ then the following holds. Let $f(c)=\psi(\xi c)\,J(i+1)\big(\mathrm{update}\,p\,i\,(u c)\big)\big(\mathrm{update}\,q\,i\,(u c)\big)$. Then:
   - $f$ is integrable;
   - if $\xi=0$ then $\int f=J\,i\,p\,q$;
   - if $\xi$ is a unit then $\|\int f\|\le\beta(\xi)\,\big(\Lambda\,i\,p\cdot\Lambda\,i\,q\big)$.
3. `posSemidef`: for every finite type $\kappa$ (in `Type`), every family $a:\kappa\to(\mathbb N\to U)$ and every $t\in U$, if $a_i(n)=t$ for all $i$, then the $\kappa\times\kappa$ complex matrix $\big(J(n+1)(a_i)(a_j)\big)_{i,j}$ is positive semidefinite.
4. `continuous`: the uncurried map $(p,q)\mapsto J(n+1)\,p\,q$ is continuous on $(\mathbb N\to U)\times(\mathbb N\to U)$.
5. `norm_bot_le`: $\|J\,0\,p\,q\|\le E_n$ for all $p,q$.
6. `norm_le_of_isUnit_sub`: for all $i$ and $p,q$, if $i<n$, then with $\xi=\iota(p_i)-\iota(q_i)$ the following holds. If $\xi$ is a unit then $\|J(i+1)\,p\,q\|\le \beta(\xi)\,\big(\Lambda(i+1)\,p\cdot\Lambda(i+1)\,q\big)$.

## D5. `New.norm_prod_mul_le_prod_mul`

For $\tau$ finite, $f:\tau\to\mathbb C$, $g:\tau\to\mathbb R$, $a\in\mathbb C$, $b\in\mathbb R$: if $\|f_v\|\le g_v$ for all $v$ (`hf`) and $\|a\|\le b$ (`ha`), then
$$\Big\|\Big(\prod_v f_v\Big)a\Big\|\le\Big(\prod_v g_v\Big)b.$$

Proof: use `norm_mul_le_of_le`. The norm of the product is $\le\prod\|f_v\|$ (`norm_prod_le`), and this is $\le\prod g_v$ by termwise comparison (gcongr with `hf`). Then combine with `ha`.

## D6. `New.posSemidef_prod_mul`

Let $\sigma,\kappa$ be types in `Type` with $\kappa$ finite. Let $A:\sigma\to\kappa\to\kappa\to\mathbb C$ and $B:\kappa\to\kappa\to\mathbb C$. Assume each matrix $(A_v(i,j))$ is positive semidefinite (`hA`), and $(B(i,j))$ is positive semidefinite (`hB`). Then for every finset $s\subseteq\sigma$, the matrix
$$\Big(\prod_{v\in s}A_v(i,j)\cdot B(i,j)\Big)_{i,j}$$
is positive semidefinite.

Proof: induction on $s$.
- For $s=\emptyset$, the product is $1$ and the matrix is $B$, so `hB` applies.
- For $s=\mathrm{insert}\ v\ s'$ with $v\notin s'$, rewrite the entry as $A_v(i,j)\cdot\big(\prod_{s'}A\cdot B\big)(i,j)$. This is the Hadamard (entrywise) product of the positive semidefinite $A_v$ with the matrix for $s'$, which is positive semidefinite by induction (`PosSemidef.hadamard`).

## D7. `New.headAt`

With $v\in\tau$ and $p:\mathbb N\to(\tau\to\mathbb C^\times)\times U$ as explicit arguments, $\mathrm{headAt}(v,p):\mathbb N\to\mathbb C^\times$ is $a\mapsto (p\,a).1\,v$. It is the $v$-th component of the first factor along the sequence $p$.

## D8. `New.SieveSystem.integrable_mul_update`

Given `K : SieveSystem u ι n J ψ B₀ Λ β` (explicit), $i\le n$ (`hi`), $p,q:\mathbb N\to U$ and $\xi\in C$: the function
$$c\mapsto\psi(\xi c)\,J(i+1)(\mathrm{update}\,p\,i\,(uc))(\mathrm{update}\,q\,i\,(uc))$$
is integrable.

Proof: first component of the field `integrable_and_integral_update`.

## D9. `New.SieveSystem.integrable_update`

Given `K`, $i\le n$, $p,q$: the function $c\mapsto J(i+1)(\mathrm{update}\,p\,i\,(uc))(\mathrm{update}\,q\,i\,(uc))$ is integrable.

Proof: apply D8 with $\xi=0$ and simplify using $0\cdot c=0$, $\psi(0)=1$ and $1\cdot x=x$.

## D10. `New.SieveSystem.integral_update`

Given `K`, $i\le n$, $p,q$:
$$\int_C J(i+1)(\mathrm{update}\,p\,i\,(uc))(\mathrm{update}\,q\,i\,(uc))\,dc=J\,i\,p\,q.$$

Proof: take the second component of `integrable_and_integral_update` at $\xi=0$, apply it to $0=0$, and simplify with $\psi(0)=1$.

## D11. `New.SieveSystem.norm_integral_mul_update_le`

Given `K`, $i\le n$, $p,q$, and $\xi\in C$ a unit (`hξ`):
$$\Big\|\int_C\psi(\xi c)\,J(i+1)(\mathrm{update}\,p\,i\,(uc))(\mathrm{update}\,q\,i\,(uc))\,dc\Big\|\le\beta(\xi)\,(\Lambda\,i\,p\cdot\Lambda\,i\,q).$$

Proof: third component of the field `integrable_and_integral_update`, applied to `hξ`.

## D12. `New.SieveSystem.pi`

Hypotheses, in order:
- `K : SieveSystem u ι n J ψ B₀ Λ β` (explicit);
- `SFinite (volume : Measure C)`, an instance;
- $\iota':\mathbb C^\times\to\mathbb C$;
- $\Lambda':\mathbb N\to(\mathbb N\to\mathbb C^\times)\to\mathbb R$;
- $J':\tau\to\mathbb N\to(\mathbb N\to\mathbb C^\times)\to(\mathbb N\to\mathbb C^\times)\to\mathbb C$;
- $B_0':\tau\to\mathbb R$;
- $\gamma:\tau\to\mathbb C\to\mathbb R$;
- `h_factor`: for each $v\in\tau$, a `SieveSystem` with data $u=$ `unitOrOne` (so $U=\mathbb C^\times$, $C=\mathbb C$), $\iota'$, $n$, $J'_v$, $\psi=$ `wave`, $E_n=B_0'_v$, $\Lambda'$, $\beta=\gamma_v$.

Conclusion: a `SieveSystem` on the ring $C'=(\tau\to\mathbb C)\times C$ and the space $U'=(\tau\to\mathbb C^\times)\times U$, with the same $n$ and the following data. Here $p,q:\mathbb N\to U'$, $x\in C'$, and $\mathrm{snd}\circ p$ is the second-component sequence.
- $u'=\mathrm{Prod.map}\,(x\mapsto \mathrm{unitOrOne}\circ x)\,u$.
- $\iota''=\mathrm{Prod.map}\,(y\mapsto \iota'\circ y)\,\iota$.
- $J''(i,p,q)=\Big(\prod_{v}J'_v\,i\,(\mathrm{headAt}\,v\,p)(\mathrm{headAt}\,v\,q)\Big)\cdot J\,i\,(\mathrm{snd}\circ p)(\mathrm{snd}\circ q)$.
- $\psi''(x)=\Big(\prod_v\mathrm{wave}(x.1\,v)\Big)\psi(x.2)$.
- $E''=\big(\prod_vB_0'_v\big)B_0$.
- $\Lambda''(i,p)=\Big(\prod_v\Lambda'\,i\,(\mathrm{headAt}\,v\,p)\Big)\Lambda\,i\,(\mathrm{snd}\circ p)$.
- $\beta''(x)=\Big(\prod_v\gamma_v(x.1\,v)\Big)\beta(x.2)$.

Proof, field by field:
- `psi_zero`: simplify, using $\psi(0)=1$ and unfolding `wave` (so $\mathrm{wave}(0)=\exp 0=1$).
- `integrable_and_integral_update`: fix $i\le n$, $p,q$, $\xi=(\xi_1,\xi_2)$. Define $g_v(z)=\mathrm{wave}(\xi_1(v)z)\,J'_v(i+1)(\mathrm{update}(\mathrm{headAt}\,v\,p)\,i\,(\mathrm{unitOrOne}\,z))(\dots q\dots)$ and $g_C(c)=\psi(\xi_2c)J(i+1)(\mathrm{update}(\mathrm{snd}\circ p)\,i\,(uc))(\dots q\dots)$. The integrand $f$ equals $x\mapsto\prod_vg_v(x.1\,v)\cdot g_C(x.2)$. By Fubini for the product measure (`integral_fintype_prod_volume_eq_prod`, `integral_prod_mul`, `volume_eq_prod`), $\int f=\big(\prod_v\int g_v\big)\int g_C$.
  - Integrability: use `integrable_mul_update` for each factor (D8) and for $K$, combined by the product-integrability lemmas `Integrable.fintype_prod` and `Integrable.mul_prod`.
  - $\xi=0$: each $\int g_v=J'_v\,i\,\cdot\,\cdot$ by `integral_update` for the factors, and $\int g_C=J\,i\,\cdot\,\cdot$ by D10. This uses $\mathrm{wave}(0)=1$ and $\psi(0)=1$. The product is then $J''(i,p,q)$.
  - $\xi$ a unit: $\xi$ is a unit iff each $\xi_1(v)$ and $\xi_2$ are units. Apply D5 with the factor bounds from D11 for each $v$ and for $K$. The resulting bound equals $\beta''(\xi)\,\Lambda''(i,p)\Lambda''(i,q)$ after rearranging products.
- `posSemidef`: apply D6 with $s$ the full set. For each $v$, `h_factor v` supplies positive semidefiniteness with common last entry $t.1\,v$; $K$ supplies it with common entry $t.2$.
- `continuous`: continuity of each factor, together with continuity of `headAt` and `Prod.snd`, gives continuity of the product (by `fun_prop`).
- `norm_bot_le`: D5 with the factor bounds `norm_bot_le`.
- `norm_le_of_isUnit_sub`: the unit condition splits componentwise; D5 with the factor bounds `norm_le_of_isUnit_sub` at $\mathrm{headAt}$ components and for $K$ at the snd-components. Rearrange products.

## D13. `New.SieveSystem.integrable_sum_update`

Given `K`, $i\le n$ and $a:\tau\to\mathbb N\to U$: the function
$$c\mapsto\sum_{p\in\tau}\sum_{q\in\tau}J(i+1)(\mathrm{update}\,(a\,p)\,i\,(uc))(\mathrm{update}\,(a\,q)\,i\,(uc))$$
is integrable.

Proof: a finite sum of integrable functions (`integrable_finsetSum`, twice), each integrable by D9.

## D14. `New.SieveSystem.integral_sum_update`

Same hypotheses as D13. Then
$$\int_C\sum_p\sum_qJ(i+1)(\mathrm{update}\,(a\,p)\,i\,(uc))(\mathrm{update}\,(a\,q)\,i\,(uc))\,dc=\sum_p\sum_qJ\,i\,(a\,p)(a\,q).$$

Proof: exchange the integral with the finite sums (`integral_finsetSum`, using integrability from D9), then apply D10 termwise.

## D15. `New.SieveSystem.norm_integral_mul_sum_update_le`

Given `K`, $i\le n$, $a:\tau\to\mathbb N\to U$ and $\xi\in C$ a unit:
$$\Big\|\int_C\psi(\xi c)\sum_p\sum_qJ(i+1)(\mathrm{update}\,(a\,p)\,i\,(uc))(\mathrm{update}\,(a\,q)\,i\,(uc))\,dc\Big\|\le\beta(\xi)\Big(\sum_p\Lambda\,i\,(a\,p)\Big)^2.$$

Proof, by a chain of equalities and inequalities:
1. Distribute $\psi$ over the sums and move the integral inside (integrability from D8), giving $\big\|\sum_p\sum_q\int\psi(\xi c)J(\dots)\big\|$.
2. Bound by the sum of norms, each $\le\beta(\xi)\Lambda\,i\,(a\,p)\Lambda\,i\,(a\,q)$ by D11 (`norm_sum_le_of_le` twice).
3. $\sum_p\sum_q\beta(\xi)\Lambda\,i\,(a\,p)\Lambda\,i\,(a\,q)=\beta(\xi)\big(\sum_p\Lambda\,i\,(a\,p)\big)^2$.

## D16. `New.SieveSystem.integrable_and_integral_sum_update`

Given `K`, $i\le n$ and `heads` $:\tau\to\mathbb N\to U$. Put $F(c)=\sum_p\sum_qJ(i+1)(\mathrm{update}\,(\mathrm{heads}\,p)\,i\,(uc))(\mathrm{update}\,(\mathrm{heads}\,q)\,i\,(uc))$. Then the conjunction holds:
- $F$ is integrable;
- $\int F=\sum_p\sum_qJ\,i\,(\mathrm{heads}\,p)(\mathrm{heads}\,q)$;
- for every unit $\xi$, $\|\int\psi(\xi c)F(c)\,dc\|\le\beta(\xi)\big(\sum_p\Lambda\,i\,(\mathrm{heads}\,p)\big)^2$.

Proof: the triple $(\text{D13},\text{D14},\text{D15})$ with $a=\mathrm{heads}$.

## D17. `New.SieveSystem.sum_nonneg`

Given `K`, $i\le n$, $a:\tau\to\mathbb N\to U$, $t\in U$ implicit, and `h_common`: $a_p(i)=t$ for all $p$. Then, in the complex order,
$$0\le\sum_p\sum_qJ(i+1)(a_p)(a_q).$$

Proof: downward induction on $i$ from $n$, with $a$ and $t$ generalized.
- Base $i=n$: by the field `posSemidef`, the matrix $(J(n+1)(a_p)(a_q))$ is positive semidefinite. Its quadratic form at the all-ones vector, which is $\sum_p\sum_qJ(n+1)(a_p)(a_q)$, is nonneg (`dotProduct_mulVec_nonneg`).
- Step: for the index $k<n$ (so $k+1\le n$), rewrite via D14 at index $k+1$. The sum $\sum_p\sum_qJ(k+1)(a_p)(a_q)$ equals the integral over $c$ of $\sum_p\sum_qJ(k+2)(\mathrm{update}\,(a_p)\,(k+1)\,(uc))(\dots)$. The integrand is $\ge0$ for each $c$ by the induction hypothesis applied to the family $\mathrm{update}\,(a_p)\,(k+1)\,(uc)$, whose common entry at index $k+1$ is $uc$ (`update_self`). Hence the integral is nonneg (`integral_nonneg`).

## D18. `New.SieveSystem.lowerSemicontinuousAt_sum`

Here $C$ carries the topology and first-countability from the Setting. Given `K`, $i\le n$, $b:C\to\tau\to\mathbb N\to U$, $c:C\to U$ (implicit), `h_common`: $b(y)(p)(i)=c(y)$ for all $y,p$, a point $x\in C$ (implicit), and `h_cont`: for each $p$, $y\mapsto b(y)(p)$ is continuous at $x$. Then the function
$$y\mapsto\mathrm{ENNReal.ofReal}\Big(\mathrm{Re}\sum_p\sum_qJ(i+1)(b\,y\,p)(b\,y\,q)\Big)$$
is lower semicontinuous at $x$. Here $C\to[0,\infty]$ is the codomain.

Proof: downward induction on $i$, generalizing $b,c$.
- Base $i=n$: $J(n+1)$ is jointly continuous (field `continuous`). The function is therefore continuous at $x$, as a composition of continuous maps (`fun_prop`), hence lower semicontinuous.
- Step, for $k<n$ (index $k+1\le n$): define $G(y,z)=\sum_p\sum_qJ(k+2)(\mathrm{update}\,(b\,y\,p)\,(k+1)\,(uz))(\dots)$.
  - For each $z$, $y\mapsto\mathrm{ofReal}(\mathrm{Re}\,G(y,z))$ is lower semicontinuous at $x$. This is the induction hypothesis applied to $b'(y)(p)=\mathrm{update}\,(b\,y\,p)\,(k+1)\,(uz)$, whose common entry is $uz$ and which is continuous at $x$.
  - For each $y$, $G(y,\cdot)$ is integrable (D13). It is pointwise $\ge0$ by D17. By D14 and `ofReal_integral_eq_lintegral_ofReal`,
    $$\mathrm{ofReal}\,\mathrm{Re}\sum\sum J(k+1)(b\,y\,\cdot)(b\,y\,\cdot)=\int^-_z\mathrm{ofReal}\,\mathrm{Re}\,G(y,z).$$
  - Using the characterization of lower semicontinuity as $f(x)\le\liminf_{y\to x}f(y)$ and the integral formula above, the goal becomes
    $$\int^-\mathrm{ofReal}\,\mathrm{Re}\,G(x,z)\le\liminf_{y\to x}\int^-\mathrm{ofReal}\,\mathrm{Re}\,G(y,z).$$
    This follows from the pointwise inequality $G(x,z)\le\liminf_y G(y,z)$ (`lintegral_mono`) and Fatou's lemma $\int^-\liminf\le\liminf\int^-$ (`lintegral_liminf_le'`). Measurability for Fatou comes from integrability of the real parts.

## D19. `New.SieveSystem.sum_nonneg_and_lowerSemicontinuousAt`

Given `K`, $i\le n$, `heads` $:C\to\tau\to\mathbb N\to U$, `entry` $:C\to U$ (implicit), and `h_common`: $\mathrm{heads}\,x\,p\,i=\mathrm{entry}\,x$ for all $x,p$. Put $F(x)=\sum_p\sum_qJ(i+1)(\mathrm{heads}\,x\,p)(\mathrm{heads}\,x\,q)$. Then:
- $0\le F(x)$ for all $x$;
- for all $x$, if each $y\mapsto\mathrm{heads}\,y\,p$ is continuous at $x$, then $y\mapsto\mathrm{ENNReal.ofReal}(\mathrm{Re}\,F(y))$ is lower semicontinuous at $x$.

Proof: the pair consisting of D17 applied to $\mathrm{heads}\,x$ and D18 with $b=\mathrm{heads}$.
