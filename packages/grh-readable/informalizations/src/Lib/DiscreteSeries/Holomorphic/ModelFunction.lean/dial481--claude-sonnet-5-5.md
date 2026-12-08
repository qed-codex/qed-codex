---
module: "src/Lib/DiscreteSeries/Holomorphic/ModelFunction.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1d4bf7612ad2b2e6b24f1f170e0520ebc7722306879fb0759c8b32a42cba79d3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 11, "verified": 9, "wrong": 5}
---

# Account of the module (namespace `New`)

## Setting

Everything is in the namespace `New`. The module has two sections, `HolomorphicMinor` and `HolomorphicChamber`.

**Section `HolomorphicMinor`.**
- The namespaces `Finset`, `DiscreteSeries`, `Int`, `MeasureTheory`, `ComplexConjugate`, `Complex` and `Circle` are open.
- Ambient variables:
  - A finite type $n$ with decidable equality. It lies in `Type`, not in an arbitrary universe.
  - Signs $\varepsilon:n\to\mathbb Z^\times$ and an integer vector $o:n\to\mathbb Z$.
  - A finite type $\Phi$, also in `Type`.
  - A family of integer weights $u:\Phi\to(n\to\mathbb Z)$.
  - A function $F$ from $\Phi$-tuples of elements of $U(\operatorname{diag}\varepsilon)$ to $\mathbb C$.
- `USign ε` denotes $U(\operatorname{diag}\varepsilon)\subset GL_n(\mathbb C)$. Its elements are coerced to complex matrices when needed.
- Integrals over the unit additive circle use its probability Haar measure. Integrals over $\Phi$-tuples of group elements use the product of the volume measures.
- Throughout, for a weight $w$ put $c^{(w)}_i=2\sum_j|w_j|$ if $\varepsilon_i=1$, and $c^{(w)}_i=0$ otherwise. Write $c_\tau=c^{(u_\tau)}$.

**Section `HolomorphicChamber`.**
- Opened: `Matrix`, `Finset`, `Fintype`, `Int`, `Filter`, `Topology`, `ComplexOrder`, `DiscreteSeries`. Some theorems also open the $L^2$-operator norm on matrices; this affects only which norm is used, and the topology is the usual one.
- Inner section variables: the finite type $n$ with decidable equality (in `Type`), $\varepsilon$, $o$, and later $l:\mathrm{HCParam}\ \varepsilon$ (just an integer vector) and $h\in\mathbb N$.
- Nothing is declared noncomputable. The only new definition is the proposition `IsInCornerBlock`.

---

## D1. `New.holMinors_ite_sign`

**Statement.** Let $a\le b$ be integers and $g\in U(\operatorname{diag}\varepsilon)$. Let $w_i=a$ if $\varepsilon_i=1$ and $w_i=b$ otherwise. Then
$$\texttt{holMinors}\ \varepsilon\ w\ g=\frac{\det(g)^{b}}{\big(\text{principal minor of } g \text{ on } \{i:\varepsilon_i=1\}\big)^{\,b-a}}.$$

**Proof.**
1. Put $c=2\sum_j|w_j|\ge0$.
2. For $\varepsilon_i=1$ and $\varepsilon_j\neq1$, we have $w_j+[\varepsilon_j=1]c\le w_i+[\varepsilon_i=1]c$. This follows from `neg_sum_abs_le_and_le_sum_abs` applied to $w$ at $i$ and at $j$.
3. Adding $[\varepsilon_i=1](b-a)$ to $w_i+[\varepsilon_i=1]c$ gives $b+[\varepsilon_i=1]c$.
4. $\det g\ne0$, because $g$ is invertible.
5. By `weightMinors_add_ite` with predicate $\varepsilon_i=1$, exponent $b-a\ge0$ and the inequality of step 2, we get
   $$\mathrm{weightMinors}(w+c[\varepsilon=1])(g)\cdot\mathrm{pm}^{\,b-a}=\mathrm{weightMinors}(b+c[\varepsilon=1])(g).$$
   Here $\mathrm{pm}$ is the principal minor of step 1's predicate.
6. By `weightMinors_add_ite` for the constant weight $b$ and exponent $c$, together with `weightMinors_const` and `weightMinors_ite_eq_zpow`, we get
   $$\mathrm{weightMinors}(b+c[\varepsilon=1])(g)=\det(g)^b\cdot\mathrm{weightMinors}(c[\varepsilon=1])(g).$$
7. The denominator $\mathrm{weightMinors}(c[\varepsilon=1])(g)=\mathrm{pm}^{c}$ is nonzero.
8. Unfold `holMinors` and cross-multiply, using steps 5 and 6.

## D2. `New.holMinorsPi_one` (simp lemma)

**Statement.** `holMinorsPi ε u` evaluated at the tuple of identities equals $1$.

**Proof.** Unfold `holMinorsPi` and `holMinors`. Every factor is a quotient of `weightMinors` of the identity matrix, each equal to $1$.

## D3. `New.holMinorsPi_eq_div`

**Statement.** For $u:\Phi\to(n\to\mathbb Z)$ (explicit) and $h:\Phi\to U(\operatorname{diag}\varepsilon)$, with $c_\tau$ as in the Setting,
$$\texttt{holMinorsPi}\ \varepsilon\ u\ h=\frac{\prod_\tau\mathrm{weightMinors}(u_\tau+c_\tau)(h_\tau)}{\prod_\tau\mathrm{weightMinors}(c_\tau)(h_\tau)}.$$

**Proof.** Unfold the definitions, write $u_\tau+c_\tau$ as the pointwise sum, and use that a product of quotients is the quotient of the products.

## D4. `New.holMinorsPi_diagTorus_mul`

**Statement.** For $t:n\to\mathrm{Circle}$ and $h:\Phi\to U(\operatorname{diag}\varepsilon)$, multiplying every component of $h$ on the left by $\mathrm{diagTorus}\ \varepsilon\ t$ gives
$$\texttt{holMinorsPi}(\ldots)=\Big(\prod_\tau\prod_i t_i^{u_\tau(i)}\Big)\cdot\texttt{holMinorsPi}\ \varepsilon\ u\ h.$$

**Proof.**
1. For any weight $w$ and group element $g$, `weightMinors_diagonal_mul` (with $\det g\ne0$) gives $\mathrm{weightMinors}\ w\,(\mathrm{diag}(t)g)=\big(\prod_it_i^{w_i}\big)\mathrm{weightMinors}\ w\ g$.
2. Rewrite both sides as products over $\tau$ and fix $\tau$.
3. With $c=c_\tau$, $\prod_it_i^{u_i+c_i}=\prod_it_i^{u_i}\cdot\prod_it_i^{c_i}$, and the second factor is nonzero.
4. Unfold `holMinors`, apply step 1 to numerator and denominator, insert step 3, and clear denominators.

## D5. `New.IsPosFirstOrder.isKDominant_shift`

(The proof does not use decidable equality on $n$ or finiteness of $\Phi$.)

**Statement.** Suppose $o$ is a positive-first order for $\varepsilon$, meaning it is injective and puts every index of sign $+1$ before every index of sign $-1$. Suppose each $u_\tau$ is $K$-dominant for $(\varepsilon,o)$. Fix $\tau$. Then each of the following two vectors is $K$-dominant for the trivial sign vector $1$ and the order $o$:
- $i\mapsto u_\tau(i)+c_\tau(i)$;
- $i\mapsto c_\tau(i)$.

Dominance for $1$ means $w_j\le w_i$ whenever $o_i<o_j$.

**Proof.**
1. If $o_i<o_j$, then either $\varepsilon_i=\varepsilon_j$ or ($\varepsilon_i=1$ and $\varepsilon_j=-1$).
2. For all $i,j$, $u_\tau(j)\le u_\tau(i)+2\sum_k|u_\tau(k)|$, by `neg_sum_abs_le_and_le_sum_abs`.
3. Case analysis on $o_i<o_j$ and the signs:
   - Same sign, first vector: the shift is equal at $i$ and $j$, so this is dominance of $u_\tau$.
   - Signs $(1,-1)$, first vector: this is step 2.
   - Same sign, second vector: the two entries are equal.
   - Signs $(1,-1)$, second vector: the entry at $j$ is $0$ and the entry at $i$ is a nonnegative sum.

## D6. `New.isHolOfWeight_holMinorsPi`

**Statement.** If $o$ is a positive-first order for $\varepsilon$ and every $u_\tau$ is $K$-dominant for $(\varepsilon,o)$, then `holMinorsPi ε u` is holomorphic of weight $u$ for $(\varepsilon,o)$, with the default $\varepsilon'=1$ in the definition of `IsHolOfWeight`.

**Proof.**
1. By `isHolOfWeight_weightMinors` with $a=1$ and the first part of D5, $g\mapsto\prod_\tau\mathrm{weightMinors}(u_\tau+c_\tau)(g_\tau)$ is holomorphic of weight $u+c$. This gives a witness $G_1$.
2. Likewise, with the second part of D5, $g\mapsto\prod_\tau\mathrm{weightMinors}(c_\tau)(g_\tau)$ is holomorphic of weight $c$, with witness $G_2$.
3. Take $G_1/G_2$ as the witness. Fix $h$ and $b$ with each $b_\tau$ Borel-like for $o$, and put $z_\tau=h_\tau b_\tau$.
4. We have $G_1(z)=\prod_\tau\mathrm{diagChar}(u_\tau+c_\tau)(b_\tau)\cdot\prod_\tau\mathrm{weightMinors}(u_\tau+c_\tau)(h_\tau)$, and similarly for $G_2$ with $c$.
5. The diagonal entries of $b_\tau$ are nonzero (`IsBorelMatrix.diag_ne_zero`), and the weight-$c$ minors of $h_\tau$ are nonzero powers of nonzero quantities. Hence $G_2(z)\ne0$ and $G_1/G_2$ is analytic at $z$.
6. $\mathrm{diagChar}(u+c)=\mathrm{diagChar}(u)\cdot\mathrm{diagChar}(c)$.
7. By D3, `holMinorsPi ε u h` is the ratio of the two minor products. Combining, $(G_1/G_2)(z)=\prod_\tau\mathrm{diagChar}(u_\tau)(b_\tau)\cdot\texttt{holMinorsPi}\ \varepsilon\ u\ h$.

## D7. `New.IsHolOfWeight.circle_mean_holMinorsPi`

**Statement.** Assume $o$ is a positive-first order, every $u_\tau$ is $K$-dominant, $F$ is holomorphic of weight $u$, and $h:\Phi\to U(\operatorname{diag}\varepsilon)$. Write $\zeta_\theta$ for the point of the circle corresponding to $\theta$. Then
$$\int_{\theta}F\big(r_\theta\cdot h\big)\prod_\tau\prod_i\big((\zeta_\theta^{o_i})^{u_\tau(i)}\big)^{-1}\,d\theta=\texttt{holMinorsPi}\ \varepsilon\ u\ h\cdot F(1).$$
Here $r_\theta$ is the constant tuple whose entries are all $\mathrm{diagTorus}\ \varepsilon\ (i\mapsto\zeta_\theta^{o_i})$, and the inverses are taken in the circle and then coerced to $\mathbb C$.

**Proof.**
1. The map $g\mapsto\prod_\tau\mathrm{weightMinors}(c_\tau)(g_\tau)$ is holomorphic of weight $c$, by `isHolOfWeight_weightMinors` and D5. The weights $u+c$ are $1$-dominant by D5.
2. Put $\chi_w(\theta)=\prod_\tau\prod_i(\zeta_\theta^{o_i})^{w_\tau(i)}$.
3. The product $F\cdot\prod\mathrm{weightMinors}(c_\tau)$ is holomorphic of weight $u+c$ (`IsHolOfWeight.mul`). Apply `IsHolOfWeight.circle_mean_weightMinors` with $\varepsilon'=1$, the point $h$, the dominance of $u+c$ and the constant function $q=1$. This gives
   $$\int F(r_\theta h)\prod_\tau\mathrm{weightMinors}(c_\tau)((r_\theta h)_\tau)\,\chi_{u+c}(\theta)^{-1}d\theta=\prod_\tau\mathrm{weightMinors}(u_\tau+c_\tau)(h_\tau)\cdot F(1).$$
4. Rotation: $\prod_\tau\mathrm{weightMinors}(c_\tau)((r_\theta h)_\tau)=\chi_c(\theta)\prod_\tau\mathrm{weightMinors}(c_\tau)(h_\tau)$.
5. $\chi_c\chi_{u+c}^{-1}=\chi_u^{-1}$, since $\chi_{u+c}=\chi_u\chi_c$ and $\chi_c\neq0$.
6. $\prod_\tau\mathrm{weightMinors}(c_\tau)(h_\tau)\ne0$.
7. Use D3 to write `holMinorsPi` as the ratio. Convert the goal to an equation, replace the right-hand side using step 3, and pull out the constant factor from the integral. Then compare integrands pointwise by steps 4 and 5; the coerced inverse product over the circle equals $\chi_u(\theta)^{-1}$.

## D8. `New.IsHolOfWeight.integral_mul_conj_holMinorsPi`

**Statement.** Assume $o$ is a positive-first order, every $u_\tau$ is $K$-dominant, $F$ is holomorphic of weight $u$, and $h\mapsto F(h)\overline{\texttt{holMinorsPi}\ \varepsilon\ u\ h}$ is integrable on the product group. Then
$$\int F(h)\,\overline{\texttt{holMinorsPi}\ \varepsilon\ u\ h}\,dh=\Big(\int\|\texttt{holMinorsPi}\ \varepsilon\ u\ h\|^2dh\Big)F(1).$$
The inner integral is real and is cast to $\mathbb C$.

**Proof.**
1. Move the real integral into $\mathbb C$ and bring $F(1)$ inside the integral.
2. Apply `integral_eq_of_circle_mean` with the circle action $T_\theta(h)=r_\theta h$ (with $r_\theta$ as in D7).
   - Joint measurability of $T$ comes from continuity.
   - Each $T_\theta$ preserves the measure, being left multiplication (`measurePreserving_mul_left`).
   - Integrability is the hypothesis.
3. It remains to compute, for fixed $h$, the circle mean of $F(r_\theta h)\overline{\texttt{holMinorsPi}(r_\theta h)}$.
4. By D4, and since on the circle conjugation is inversion, $\overline{\texttt{holMinorsPi}(\mathrm{diagTorus}(t)\cdot h)}=\big(\prod_\tau\prod_i(t_i^{u_\tau(i)})^{-1}\big)\overline{\texttt{holMinorsPi}\ h}$.
5. So the mean equals $\Big(\int F(r_\theta h)\prod_\tau\prod_i((\zeta_\theta^{o_i})^{u_\tau(i)})^{-1}d\theta\Big)\overline{\texttt{holMinorsPi}\ h}$.
6. By D7 this is $\texttt{holMinorsPi}\ h\cdot F(1)\cdot\overline{\texttt{holMinorsPi}\ h}=\|\texttt{holMinorsPi}\ h\|^2F(1)$.

## D9. `New.IsHolOfWeight.eq_holMinorsPi_mul`

**Statement.** Assume $o$ is a positive-first order, every $u_\tau$ is $K$-dominant, $F$ is holomorphic of weight $u$, and $F(g^{-1})=\overline{F(g)}$ for all $g$. Then for all $h$, $F(h)=\texttt{holMinorsPi}\ \varepsilon\ u\ h\cdot F(1)$.

**Proof.**
1. *Left rotation.* For $t:n\to\mathrm{Circle}$ and $y$, let $\delta_t$ be the constant tuple of $\mathrm{diagTorus}\ \varepsilon\ t$. Then $F(\delta_t^{-1}y)=\big(\prod_\tau\prod_i(t_i^{u_\tau(i)})^{-1}\big)F(y)$. This is obtained by conjugating `IsHolOfWeight.apply_mul_diagTorus` applied to $y^{-1}$, using the hypothesis on inverses and conjugation equals inversion on the circle.
2. From step 1, $F(\delta_th)\prod_\tau\prod_i(t_i^{u_\tau(i)})^{-1}=F(h)$.
3. $F(h)$ equals its integral over the circle (total mass one), which equals $\int F(r_\theta h)\prod_\tau\prod_i((\zeta_\theta^{o_i})^{u_\tau(i)})^{-1}d\theta$ by step 2.
4. By D7 this equals $\texttt{holMinorsPi}\ \varepsilon\ u\ h\cdot F(1)$.

---

## D10. `New.IsInCornerBlock` (def)

**Definition.** Parameters: $\varepsilon:n\to\mathbb Z^\times$ (explicit), a sign $s\in\mathbb Z^\times$ and a matrix $y\in M_n(\mathbb C)$. The proposition says: for all $i,j$, if it is not the case that ($\varepsilon_i=s$ and $\varepsilon_j=-s$), then $y_{ij}=0$. Thus $y$ is supported on rows of sign $s$ and columns of sign $-s$.

## D11. `New.IsInCornerBlock.mul_mul`

**Statement.** If $y$ is in the corner block for $(\varepsilon,s)$, and $p,q$ lie in `blockDiagAlg ε`, then $pyq$ is in the corner block for $(\varepsilon,s)$.

**Proof.** Fix $(i,j)$ outside the corner. Each term $p_{ia}y_{ab}q_{bj}$ vanishes:
- If $\varepsilon_i\neq\varepsilon_a$, then $p_{ia}=0$.
- Otherwise, if $\varepsilon_b\ne\varepsilon_j$, then $q_{bj}=0$.
- Otherwise $\varepsilon_a=\varepsilon_i$ and $\varepsilon_b=\varepsilon_j$, so $(a,b)$ is also outside the corner and $y_{ab}=0$.

Expanding the products as sums gives $0$.

## D12. `New.IsInCornerBlock.conj_sub_one`

**Statement.** If $x-1$ is in the corner block for $(\varepsilon,s)$ and $k\in K=$ `maxCompactU ε`, then $k^{\mathsf H}xk-1$ is also in that corner block.

**Proof.**
1. $k$ is block diagonal (`mem_maxCompactU`).
2. Since $k^{-1}=k^{\mathsf H}$ (`maxCompactU.coe_inv`), $k^{\mathsf H}xk-1=k^{-1}(x-1)k$.
3. Apply D11 with $p=k^{-1}$ (block diagonal by `blockDiagAlg.inv_mem`) and $q=k$.

## D13. `New.IsInCornerBlock.isBorelMatrix_and_diagChar_eq_one`

**Statement.** Suppose $x-1$ is in the corner block for $(\varepsilon,s)$, $o$ is injective, and $o_i<o_j$ whenever $\varepsilon_i=s$ and $\varepsilon_j=-s$. Then $x$ is Borel-like for $o$ and, for every $w:n\to\mathbb Z$, $\mathrm{diagChar}\ w\ x=1$.

**Proof.**
1. $x_{ii}=1$ for all $i$. Otherwise $(i,i)$ would lie in the corner, forcing $o_i<o_i$.
2. $x$ is block triangular for $o$. If $o_j<o_i$, then $i\ne j$ and $(i,j)$ is not in the corner (that would give $o_i<o_j$), so $x_{ij}=0$.
3. By `det_eq_prod_diag_of_blockTriangular` (using injectivity of $o$) and step 1, $\det x=1\neq0$. So $x$ is Borel-like.
4. $\mathrm{diagChar}\ w\ x=\prod x_{ii}^{w_i}=1$.

## D14. `New.IsBorelMatrix.of_mem_blockDiagAlg`

**Statement.** Let $o,o':n\to\mathbb Z$ and $b$ be Borel-like for $o$ and block diagonal for $\varepsilon$. Suppose that whenever $\varepsilon_i=\varepsilon_j$ and $o'_j<o'_i$ we have $o_j<o_i$. Then $b$ is Borel-like for $o'$.

**Proof.** The determinant condition is inherited. For triangularity take $o'_j<o'_i$. If $\varepsilon_i=\varepsilon_j$, then $o_j<o_i$, so $b_{ij}=0$ by triangularity for $o$. If $\varepsilon_i\ne\varepsilon_j$, then $b_{ij}=0$ since $b$ is block diagonal.

## D15. `New.eventually_exists_eq_lower_mul_borel`

**Statement.** Take $\varepsilon,o$ explicit and a set $P$ of matrices that is a neighbourhood of $1$. Then for all $y$ in a neighbourhood of $1$: if $y\in\mathrm{blockDiagAlg}\ \varepsilon$, there are matrices $z,b$ with
- $z_{ij}=0$ unless ($o_j<o_i$ and $\varepsilon_i=\varepsilon_j$);
- $b$ block diagonal for $\varepsilon$ and Borel-like for $o$;
- $1+z\in P$ and $b\in P$;
- $y=(1+z)b$.

**Proof.**
1. Let $L$ be the real-linear version of `lowerMask ε o`. Then $LZ$ is supported on the strictly-lower in-block positions, $1+LZ$ is block diagonal, and $L(LZ)=LZ$ under the lower mask, i.e. lowerMask applied to $LZ$ equals lowerMask applied to $Z$.
2. Apply `exists_borel_chart` with $E(Z)=1+Z$, which is strictly differentiable at $0$ with identity derivative and $E(0)=1$. This gives a chart $\psi$ with $\psi(1)=0$ and identity derivative at $1$. Near $1$, for $y$ block diagonal, $1+(1-L)\psi(y)$ is Borel-like and block diagonal, $1+L\psi(y)$ is block diagonal, and $y=(1+L\psi(y))(1+(1-L)\psi(y))$.
3. By continuity of $\psi$ at $1$ and $\psi(1)=0$, for any real-linear $M$, eventually $1+M\psi(y)\in P$. Use this for $M=L$ and $M=1-L$.
4. Combine the three eventual statements, taking $z=L\psi(y)$ and $b=1+(1-L)\psi(y)$.

## D16. `New.eventually_exists_eq_corner_mul_mul_corner`

**Statement.** Take $\varepsilon$ explicit and $P$ a neighbourhood of $1$. Then for all $g$ near $1$ there are matrices $x',a,x$ with
- $x'-1$ in the $(-1)$-corner block;
- $a$ block diagonal and $a\in P$;
- $x-1$ in the $(+1)$-corner block;
- $g=x'ax$.

**Proof.**
1. The block-diagonal-part map is continuous and fixes $1$. So eventually its value at $b$ lies in $P$ and has nonzero determinant.
2. Apply D15 with sign vector $1$ (so every matrix is block diagonal), order $o_i=-\varepsilon_i$, and the above eventual set as $P$. For $g$ near $1$ get $g=(1+z)b$ with $z$ supported where $o_j<o_i$, $b$ block triangular for $o$, and the block-diagonal part $a$ of $b$ in $P$ with nonzero determinant.
3. For signs $s,t$, $-t<-s$ holds iff $s=-1$ and $t=1$. So $z$ is in the $(-1)$-corner.
4. $b-a$ is in the $(+1)$-corner. If $\varepsilon_i=\varepsilon_j$ the entry is zero by definition of the block part. Otherwise $(\varepsilon_i,\varepsilon_j)=(-1,1)$ and triangularity gives zero.
5. Take $x'=1+z$ and $x=a^{-1}b$. Then $g=x'ax$.
6. $x-1=a^{-1}(b-a)$, which is in the $(+1)$-corner by D11, since $a^{-1}$ is block diagonal (`blockDiagAlg.inv_mem`).

## D17. `New.IsKDominant.weightMinors_mul_mul_of_isBorelMatrix`

**Statement.** Let $o$ be injective and $v$ be $K$-dominant for the trivial sign vector and $o$. Let $b'$ be Borel-like for $-o$, $b$ Borel-like for $o$, and $\det y\ne0$. Then
$$\mathrm{weightMinors}\ v\,(b'yb)=\mathrm{diagChar}\ v\ b'\cdot\mathrm{diagChar}\ v\ b\cdot\mathrm{weightMinors}\ v\ y.$$

**Proof.**
1. $\det(b'y)\ne0$.
2. By `weightMinors_mul_borel` (with the sign vector $1$, for which every matrix is block diagonal), $\mathrm{weightMinors}(b'yb)=\mathrm{weightMinors}(b'y)\,\mathrm{diagChar}\ v\ b$.
3. By `weightMinors_oppBorel_mul`, $\mathrm{weightMinors}(b'y)=\mathrm{diagChar}\ v\ b'\cdot\mathrm{weightMinors}\ v\ y$.
4. Rearrange the product.

## D18. `New.holMinors_oppBorel_mul_mul_borel`

**Statement.** Let $o$ be a positive-first order for $\varepsilon$, $w$ be $K$-dominant for $(\varepsilon,o)$, $b'$ Borel-like for $-o$, $b$ Borel-like for $o$, and $\det y\ne0$. Then
$$\texttt{holMinors}\ \varepsilon\ w\,(b'yb)=\mathrm{diagChar}\ w\ b'\cdot\mathrm{diagChar}\ w\ b\cdot\texttt{holMinors}\ \varepsilon\ w\ y.$$

**Proof.**
1. Let $c=c^{(w)}$. By D5 (applied to the single weight $w$ indexed by a one-point type), $w+c$ and $c$ are both dominant for the trivial sign vector and $o$.
2. For a matrix $z$ with nonzero diagonal, $\mathrm{diagChar}(w+c)\,z=\mathrm{diagChar}\ w\ z\cdot\mathrm{diagChar}\ c\ z$, and $\mathrm{diagChar}\ c\ z\ne0$.
3. The diagonals of $b'$ and $b$ are nonzero, by `IsBorelMatrix.diag_ne_zero` (injectivity of $-o$ and $o$ comes from the positive-first hypothesis).
4. Unfold `holMinors` as the ratio of `weightMinors` of $w+c$ and of $c$. Apply D17 to numerator and denominator, then step 2, and cancel the common nonzero factor $\mathrm{diagChar}\ c\ b'\cdot\mathrm{diagChar}\ c\ b$.

## D19. `New.analyticAt_holMinors`

**Statement.** For any weight $w$ and $g\in U(\operatorname{diag}\varepsilon)$, the function $\texttt{holMinors}\ \varepsilon\ w$ on matrices is complex-analytic at $g$.

**Proof.** $\det g\ne0$. The function is a quotient of two `weightMinors`, each analytic at $g$ by `analyticAt_weightMinors`. The denominator is nonzero: by `weightMinors_ite_eq_zpow` it equals a nonnegative integer power of the principal minor on $\{\varepsilon_i=1\}$, which is nonzero by `U.principalMinor_sign_ne_zero`.

## D20. `New.USign.eq_of_analyticAt_of_eventually_eq`

**Statement.** Let $f,f'$ be complex-valued functions on matrices, both analytic at every point of $U(\operatorname{diag}\varepsilon)$. If $f=f'$ on a neighbourhood of $1$ in the group, then $f=f'$ at every $g$ in the group.

**Proof.**
1. By `exists_analytic_path` (with $\varepsilon'=1$), there is a path $c:\mathbb R\to U(\operatorname{diag}\varepsilon)$ with $c(0)=1$, $c(1)=g$, real-analytic as a matrix-valued map.
2. $c$ is continuous (`continuous_U_iff_matrix`).
3. For $q$ analytic at every group point, $t\mapsto q(c(t))$ is real-analytic on $\mathbb R$ (restrict scalars and compose).
4. The real-analytic functions $f\circ c$ and $f'\circ c$ agree near $t=0$, since $c(t)\to1$. By the identity theorem on $\mathbb R$ (`eq_of_eventuallyEq`) they agree everywhere.
5. Evaluate at $t=1$.

## D21. `New.HCParam.HasGap.isKDominant_lowestKType_of_order`

(Decidable equality on $n$ is not used.)

**Statement.** Let $l$ have a gap $h$. Assume that whenever $\varepsilon_i=\varepsilon_j$ and $o_i<o_j$, we have $l_j<l_i$. Then $l.\texttt{lowestKType}$ is $K$-dominant for $(\varepsilon,o)$.

**Proof.** Take $\varepsilon_i=\varepsilon_j$ and $o_i<o_j$. Then $l_j<l_i$, so $-l_i<-l_j$. Apply `HasGap.isKDominant_lowestKType`, which gives dominance of the lowest $K$-type for $(\varepsilon,-l)$.

## D22. `New.flenstedJensen_corner_mul_mul_corner`

**Statement.** Let $l$ have a gap $h$, and suppose $l_i<l_j$ whenever $\varepsilon_i=1$ and $\varepsilon_j=-1$. Let $x'-1$ be in the $(-1)$-corner, $\det a\ne0$, and $x-1$ in the $(+1)$-corner. Then
$$l.\texttt{flenstedJensen}\ 1\ (x'ax)=l.\texttt{flenstedJensen}\ 1\ a.$$

**Proof.**
1. $-\mathrm{paramAddRho}\ l$ is $1$-dominant for the order $l$ (`HasGap.isKDominant_neg_paramAddRho`).
2. The numerator of the integrand in `flenstedJensen 1 g` depends on $g$ only through $\mathrm{weightMinors}\,\Lambda(gk)$, and the denominator through $\mathrm{weightMinors}(-\mathrm{paramAddRho}\ l)(k^{\mathsf H}gk)$. The claim reduces to the following, for each $k\in K$:
   $$\mathrm{weightMinors}(-\mathrm{paramAddRho}\ l)(k^{\mathsf H}x'axk)=\mathrm{weightMinors}(-\mathrm{paramAddRho}\ l)(k^{\mathsf H}ak).$$
3. By D12 and D13, $k^{\mathsf H}x'k$ is Borel-like for $-l$ (its order is injective by `HasGap.neg`; the ordering condition comes from the hypothesis on $l$) and has all diagonal characters $1$. Likewise $k^{\mathsf H}xk$ is Borel-like for $l$ with trivial characters.
4. Since $k^{-1}=k^{\mathsf H}$, we have $k^{\mathsf H}(x'ax)k=(k^{\mathsf H}x'k)(k^{\mathsf H}ak)(k^{\mathsf H}xk)$.
5. Apply D17 with order $l$ (injective by the gap hypothesis) and $\det(k^{\mathsf H}ak)\ne0$. The extra factors are $1$.
6. Rewrite the integrand using step 5; the remaining parts coincide.

## D23. `New.eventually_flenstedJensen_eq_holMinors_of_mem_blockDiagAlg`

**Statement.** Let $l$ have a gap $h$, $o$ be a positive-first order, and suppose $l_j<l_i$ whenever $\varepsilon_i=\varepsilon_j$ and $o_i<o_j$. Then for all $a$ near $1$: if $a$ is block diagonal for $\varepsilon$, then $l.\texttt{flenstedJensen}\ 1\ a=\texttt{holMinors}\ \varepsilon\ (l.\texttt{lowestKType})\ a$.

**Proof.**
1. The accretive matrices form a neighbourhood of $1$.
2. By D21, $\Lambda=l.\texttt{lowestKType}$ is $K$-dominant for $(\varepsilon,o)$.
3. For equal signs, $l_j<l_i$ implies $o_i<o_j$ (injectivity of $o$ together with the hypothesis).
4. Apply D15 with $P$ the accretive set. For $a$ near $1$ and block diagonal, we get $a=(1+z)b$ with $z$ lower, $b$ block diagonal and Borel-like for $o$, $1+z$ accretive, and $a$ accretive.
5. $1+z$ is block diagonal. It is Borel-like for $-o$: its determinant is nonzero by accretivity, and triangularity follows from the support of $z$. By D14 it is Borel-like for $l$, and $b$ is Borel-like for $-l$.
6. $l.\texttt{flenstedJensen}\ 1\ 1=\texttt{holMinors}\ \varepsilon\ \Lambda\ 1$, from `dsCoeff_one` after unfolding.
7. By `flenstedJensen_triangular_mul_mul_triangular` applied to $(1+z)\cdot1\cdot b$,
   $$l.\texttt{flenstedJensen}\ 1\ ((1+z)b)=\mathrm{diagChar}\,\Lambda\,(1+z)\cdot\mathrm{diagChar}\,\Lambda\,b\cdot l.\texttt{flenstedJensen}\ 1\ 1.$$
8. By D18 with $y=1$, this equals $\texttt{holMinors}\ \varepsilon\ \Lambda\ ((1+z)b)$.

## D24. `New.dsCoeff_eq_holMinors_lowestKType`

**Statement.** Let $l$ have a gap $h$, $o$ be a positive-first order, and assume the two ordering conditions:
- $l_j<l_i$ whenever $\varepsilon_i=\varepsilon_j$ and $o_i<o_j$;
- $l_i<l_j$ whenever $\varepsilon_i=1$ and $\varepsilon_j=-1$.

Then for every $g\in U(\operatorname{diag}\varepsilon)$, $l.\texttt{dsCoeff}\ g=\texttt{holMinors}\ \varepsilon\ (l.\texttt{lowestKType})\ g$.

**Proof.**
1. Apply D20 with $f=l.\texttt{dsCoeff}$ (analytic at every group point by `analyticAt_dsCoeff`) and $f'=\texttt{holMinors}\ \varepsilon\ \Lambda$ (analytic by D19). It suffices to check equality for $g$ near $1$ in the group.
2. The coercion to matrices is continuous at $1$. So eventually $g$ is accretive and also lies in the neighbourhood supplied by D16, applied with $P$ the intersection of the accretive set with the eventual set of D23.
3. For such $g$, write $g=x'ax$ with $x'-1$ in the $(-1)$-corner, $a$ block diagonal, accretive, with $l.\texttt{flenstedJensen}\ 1\ a=\texttt{holMinors}\ \Lambda\ a$ (from D23), and $x-1$ in the $(+1)$-corner.
4. By D13, $x'$ is Borel-like for $-o$ and $x$ is Borel-like for $o$, both with trivial diagonal characters.
5. Chain of equalities:
   - $l.\texttt{dsCoeff}\ g=l.\texttt{flenstedJensen}\ 1\ g$, by `dsCoeff_eq_flenstedJensen` with $a=1$ (using that $g$ is accretive);
   - $=l.\texttt{flenstedJensen}\ 1\ a$, by D22 ($\det a\ne0$ since $a$ is accretive);
   - $=\texttt{holMinors}\ \Lambda\ a$, by step 3;
   - $=\texttt{holMinors}\ \Lambda\ g$, by D18 applied to $g=x'ax$ (using dominance of $\Lambda$ from D21) and the trivial characters.

## D25. `New.dsCoeff_eq_holMinors`

**Statement.** Let $n$ be finite, nonempty (as an instance hypothesis), with decidable equality, in `Type`. Let $\varepsilon:n\to\mathbb Z^\times$ and let $o$ be a positive-first order for $\varepsilon$. Let $A,\gamma\in\mathbb N$ and $w:n\to\mathbb Z$ be $K$-dominant for $(\varepsilon,o)$. Assume `HasHolGap`: $w_i+\gamma\le w_j$ whenever $\varepsilon_i=1$ and $\varepsilon_j=-1$. Assume $500|n|^3+A+|n|+1<\gamma$.

Define $l\in\mathrm{HCParam}\ \varepsilon$ by $l=2w+\mathrm{twoRho}(-o)\ \top$ (coordinatewise: $l_a=2w_a+\mathrm{twoRho}(-o)\top(a)$). Then both of the following hold:
- $l$ has gap $500|n|^3+A$ (`HasLargeGap A`);
- for every $g\in U(\operatorname{diag}\varepsilon)$, $l.\texttt{dsCoeff}\ g=\texttt{holMinors}\ \varepsilon\ w\ g$.

**Proof.**
1. Unfolding `twoRho`, $l_a=2w_a+\#\{j:o_a<o_j\}-\#\{j:o_j<o_a\}$. After this $l$ is treated abstractly.
2. *Order reversal.* If $\varepsilon_a=\varepsilon_b$ and $o_a<o_b$, then $l_b<l_a$. By `twoRho_lt_twoRho`, the rank term is strictly smaller at $b$ than at $a$, and $w_b\le w_a$ by dominance.
3. *Jump across signs.* If $\varepsilon_a\neq\varepsilon_b$ and $o_a<o_b$, then $\varepsilon_a=1$ and $\varepsilon_b=-1$. The holomorphic gap and the counting identity `card_lt_add_card_gt_add_one` (at $a$ and at $b$) give $2(\gamma-|n|)\le l_b-l_a$.
4. *Cross inequality.* From step 3 and $\gamma>|n|$, $l_a<l_b$ whenever $\varepsilon_a=1$ and $\varepsilon_b=-1$.
5. *Large gap.* The three fields of `HasGap` for threshold $500|n|^3+A$ are:
   - Injectivity of $l$. If $o_a\ne o_b$, use step 2 (same sign) or step 3 (different signs).
   - Parity: $l_a+|n|-1$ is even, by the counting identity at $a$.
   - Separation: when signs differ, $2(500|n|^3+A)\le|l_a-l_b|$, by step 3 and the bound on $\gamma$.
6. *Lowest $K$-type.* For each $i$, $\#\{o_i<o_j\}-\#\{o_j<o_i\}+\mathrm{twoRho}\,l\,(\varepsilon_a\ne\varepsilon_b)\,i-\mathrm{twoRho}\,l\,(\varepsilon_a=\varepsilon_b)\,i=0$. This is checked summand by summand over $j$, using steps 2 and 4. With `two_mul_lowestKType` and step 1, it gives $l.\texttt{lowestKType}=w$.
7. *Conclusion.* The first claim is step 5. For the second, apply D24 (using step 5, the positive-first order, step 2 and step 4) to get $l.\texttt{dsCoeff}\ g=\texttt{holMinors}\ \varepsilon\ (l.\texttt{lowestKType})\ g$, then rewrite using step 6.
