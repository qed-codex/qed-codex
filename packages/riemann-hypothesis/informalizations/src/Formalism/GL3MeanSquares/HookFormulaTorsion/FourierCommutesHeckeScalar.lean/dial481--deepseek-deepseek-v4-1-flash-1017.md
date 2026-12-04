---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/FourierCommutesHeckeScalar.lean"
declarations: ["Formalism.HermitianLattices.LocalLatticeBases.odd_half_shift_sign_dichotomy_bound", "Formalism.HermitianLattices.LocalLatticeBases.exponent_loss_per_embedding", "Formalism.HermitianLattices.LocalLatticeBases.interlacing_degree_difference", "Formalism.HermitianLattices.LocalLatticeBases.fourier_commutes_hecke_scalar", "Formalism.HermitianLattices.LocalLatticeBases.hecke_kernel_scalar_invariance", "Formalism.HermitianLattices.LocalLatticeBases.quotient_length_embedding_bound", "Formalism.HermitianLattices.LocalLatticeBases.slope_kronecker_formula", "Formalism.HermitianLattices.LocalLatticeBases.primitive_orbit_functional_unique", "Formalism.HermitianLattices.LocalLatticeBases.length_bound_under_twist", "Formalism.HermitianLattices.LocalLatticeBases.joint_coefficient_formula", "Formalism.HermitianLattices.LocalLatticeBases.exponent_total_bound", "Formalism.HermitianLattices.LocalLatticeBases.kronecker_root_of_unity'", "Formalism.HermitianLattices.LocalLatticeBases.consecutive_ratio_power_bound", "Formalism.HermitianLattices.LocalLatticeBases.length_average_bound", "Formalism.HermitianLattices.LocalLatticeBases.commuting_operators", "Formalism.HermitianLattices.LocalLatticeBases.coset_decomposition", "Formalism.HermitianLattices.LocalLatticeBases.sum_zero_lattice_spanning", "Formalism.HermitianLattices.LocalLatticeBases.length_quotient_power_injective", "Formalism.HermitianLattices.LocalLatticeBases.length_quotient_twist_formula", "Formalism.HermitianLattices.LocalLatticeBases.linear_form_integrality_on_support", "Formalism.HermitianLattices.LocalLatticeBases.supportVolumeIndex_statement", "Formalism.HermitianLattices.LocalLatticeBases.weaker_displayed_bound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c1f520c50d7593dfb8d7b5c1065cc1b0c2eb26e3012566b908b6f291887f3851", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 22, "undecided": 0, "verified": 22, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.HermitianLattices.LocalLatticeBases` and opens `Finset`. It introduces no ambient variables, typeclass assumptions, notation, or noncomputable declarations at the top level. Every declaration in the module is a theorem with no explicit parameters; each theorem proves one closed proposition named in the reference material. The full names below are those of the theorem declarations, all within the namespace above.

---

## D1. `Formalism.HermitianLattices.LocalLatticeBases.odd_half_shift_sign_dichotomy_bound`

This theorem proves the closed proposition `OddHalfShiftSignDichotomyBound` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: one fixes an odd nonnegative integer $t$, a sign $\varepsilon\in\{1,-1\}$, and a real number $vchar$ with $|vchar|\le 2W+CN$. The proof splits into the two cases $\varepsilon=1$ and $\varepsilon=-1$. When $\varepsilon=1$, the expression $\frac{t+1}{2}+\varepsilon\frac{t+1}{2}$ equals $t+1$; when $\varepsilon=-1$, it equals $0$. This proves the first disjunctive alternative. In both cases, the absolute-value bound is reduced to two linear inequalities using the hypothesis $|vchar|\le 2W+CN$ and the nonnegativity of $t$, and then finished by linear arithmetic.

---

## D2. `Formalism.HermitianLattices.LocalLatticeBases.exponent_loss_per_embedding`

This theorem proves the closed proposition `ExponentLossPerEmbedding` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: for each $\tau\in\Psi$, the summand is bounded pointwise by $4W(\tau)+(C+1)N$. If the predicate `nonTopP τ` holds, this follows from $\nu(\tau)\le 2W(\tau)+t$ and $t\le N$; if not, it follows from $0\le W(\tau)$ and $N\ge0$. Summing these pointwise inequalities over $\Psi$ gives the desired upper bound. The right-hand side is then rearranged using distributivity of finite sums and the formula for summing a constant over a finite set.

---

## D3. `Formalism.HermitianLattices.LocalLatticeBases.interlacing_degree_difference`

This theorem proves the closed proposition `InterlacingDegreeDifference` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: let $\lambda: \operatorname{Fin}(n+1)\to\mathbb Z$ and $s: \operatorname{Fin}n\to\mathbb Z$ satisfy $s_i\le \lambda_{\operatorname{castSucc}i}$ and $\lambda_{\operatorname{succ}i}\le s_i$ for every $i$. Two identities are first established:

$$
\sum_i\lambda_i-\sum_i s_i
=\lambda_0+\sum_{i:\operatorname{Fin}n}(\lambda_{\operatorname{succ}i}-s_i),
$$

and

$$
\sum_i\lambda_i-\sum_i s_i
=\lambda_{\operatorname{last}n}+\sum_{i:\operatorname{Fin}n}(\lambda_{\operatorname{castSucc}i}-s_i).
$$

The first inequality follows because every summand $\lambda_{\operatorname{succ}i}-s_i$ is nonpositive. The second follows because every summand $\lambda_{\operatorname{castSucc}i}-s_i$ is nonnegative. For the third inequality, assuming $0<n$, one uses that the single summand at $i=0$ is at most the whole sum of nonnegative summands; combining this with $s_0\le W$ and $-W\le\lambda_{\operatorname{last}n}$ gives

$$
\lambda_0-2W\le \sum_i\lambda_i-\sum_i s_i.
$$

---

## D4. `Formalism.HermitianLattices.LocalLatticeBases.fourier_commutes_hecke_scalar`

This theorem proves the closed proposition `FourierCommutesHeckeScalar` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: assume the four commutation relations

$$
U'K=cKU,\qquad D'U'=a'\operatorname{id},\qquad UD=a\operatorname{id},\qquad KG=G'K.
$$

The proof computes

$$
a'(KDG)
=(a'\operatorname{id})(KDG)
=D'(U'K)DG
=cD'K(UD)G
=(ca)D'(KG)
=(ca)D'G'K.
$$

The equalities use, in order, the relation $D'U'=a'\operatorname{id}$, the relation $U'K=cKU$, the relation $UD=a\operatorname{id}$, and the relation $KG=G'K$.

---

## D5. `Formalism.HermitianLattices.LocalLatticeBases.hecke_kernel_scalar_invariance`

This theorem proves the closed proposition `HeckeKernelScalarInvariance` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: the proof unfolds the kernel expression `kerK` and uses the fact that multiplying $fW$ by a unit $c$ scales the vector `vecMul fW x` by $c$. Since multiplication by a unit is a bijection on the finite vector space, the sum over $f$ on one side can be reindexed by $c^{-1}$ or $c$, and the two sides reduce to the same pointwise expression. No earlier theorem of this module is used.

---

## D6. `Formalism.HermitianLattices.LocalLatticeBases.quotient_length_embedding_bound`

This theorem proves the closed proposition `QuotientLengthEmbeddingBound` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: for submodules $A,N\le M$, one considers the natural quotient map

$$
A/(N\cap A)\to M/N
$$

induced by the inclusion $A\to M$. This map is injective: its kernel is zero, as follows from the standard kernel description of quotient maps. Applying the order-preserving length inequality for an injective module map gives

$$
\operatorname{length}(A/(N\cap A))\le \operatorname{length}(M/N).
$$

---

## D7. `Formalism.HermitianLattices.LocalLatticeBases.slope_kronecker_formula`

This theorem proves the closed proposition `SlopeTensorProductAdditive` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: assume $A$ and $B$ have positive determinants. The determinant formula for the Kronecker product gives

$$
\det(A\otimes B)=\det(A)^{\#b}\det(B)^{\#a}.
$$

Taking real logarithms and using $\log(xy)=\log x+\log y$ and $\log(x^r)=r\log x$, the desired identity reduces to an algebraic identity involving the nonzero cardinalities $\#a$ and $\#b$. The proof finishes by clearing denominators and rearranging.

---

## D8. `Formalism.HermitianLattices.LocalLatticeBases.primitive_orbit_functional_unique`

This theorem proves the closed proposition `PrimitiveOrbitFunctionalUnique` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: assume $f\cdot e=1$. For the forward implication, suppose $g$ vanishes on the kernel of the linear functional $l\mapsto f\cdot l$ and satisfies $g\cdot e=1$. For each coordinate $j$, apply the kernel hypothesis to

$$
l=\operatorname{single}_j(1)-f_j e.
$$

Since $f\cdot l=0$, one gets $g\cdot l=0$. Using $g\cdot e=1$, this simplifies to $g_j-f_j=0$. Hence $g=f$. The reverse implication is immediate: if $g=f$, then the kernel condition is trivial and $g\cdot e=f\cdot e=1$.

---

## D9. `Formalism.HermitianLattices.LocalLatticeBases.length_bound_under_twist`

This theorem proves the closed proposition `LemmaB'_twist` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: from the assumption that all nonzero-indexed $\lambda_i$ satisfy $|\lambda_i|\le W$, applied at the last index, one obtains $W\ge0$ and, using $\lambda_{\operatorname{last}}=-b'$, the bound $b'\le W$. The desired quotient inequality is then multiplied by the positive number $k+2$. The sum is split at index $0$, using $\lambda_0=a$. Each remaining term $\lambda_i+b'$ is bounded by $2W$, because $i\ne0$ and $|\lambda_i|\le W$. Summing over the $k+1$ remaining indices and combining with $b'\le W$ gives the required inequality by linear arithmetic.

---

## D10. `Formalism.HermitianLattices.LocalLatticeBases.joint_coefficient_formula`

This theorem proves the closed proposition `Joint_coef` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: the proof first establishes a coefficient inequality. For each $\tau\in TT$, the hypothesis $4a_\tau<q$ implies $a_\tau/q\le1/4$. Using the algebraic identity

$$
m\left(\frac{a_\tau}{k}+3W_\tau+k\right)\left(1+\frac{2f}{q}\right)
=\frac{m}{k}a_\tau
+m(3W_\tau+k)\left(1+\frac{2f}{q}\right)
+\left(\frac{2mf}{k}\right)\frac{a_\tau}{q},
$$

and the bound $a_\tau/q\le1/4$, one proves

$$
\sum_{\tau\in TT} m\left(\frac{a_\tau}{k}+3W_\tau+k\right)\left(1+\frac{2f}{q}\right)
\le
\frac{m}{k}\sum_{\tau\in TT}a_\tau
+\sum_{\tau\in TT}\left(m(3W_\tau+k)\left(1+\frac{2f}{q}\right)+\frac{mf}{2k}\right).
$$

Multiplying by $L\ge0$ and using the four given numerical inequalities, together with the algebraic rearrangement

$$
-\left(1-\frac{m+1}{k}\right)\left(\sum a_\tau\right)L
=-\left(\sum a_\tau\right)L
+\frac{\sum a_\tau}{k}L
+\frac{m}{k}\left(\sum a_\tau\right)L,
$$

the desired inequality follows by linear arithmetic.

---

## D11. `Formalism.HermitianLattices.LocalLatticeBases.exponent_total_bound`

This theorem proves the closed proposition `ExponentTotalBound` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: set

$$
A=\sum_{\tau\in\Psi}W_\tau,\qquad
B=\sum_{\tau\in TT}(bp_\tau+N).
$$

First one proves

$$
\sum_{\tau\in VV}(t+1+2W_\tau+C_2N)\le (C_2+4)B.
$$

Indeed, for $\tau\in VV\subseteq TT$, the bounds $t+1\le N$, $W_\tau\le 2bp_\tau$, and $bp_\tau\ge0$ give the pointwise estimate; summing over $VV$ and using the subset $VV\subseteq TT$ gives the claim. Multiplying by $m(m+1)/2$ and using $m\ge1$ yields a quadratic bound. Separately, $m e_1\le m(4A+C_1 fN)$ follows from $e_1\le 4A+C_1 fN$ and $m\ge0$, and $C_1 fN\,m\le C_1 fN\,m^2$ follows from $m\ge1$. Combining these estimates with nonnegativity of the relevant factors gives the stated total bound by linear arithmetic.

---

## D12. `Formalism.HermitianLattices.LocalLatticeBases.kronecker_root_of_unity'`

This theorem proves the closed proposition `KroneckerRootOfUnity` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: let $K$ be a number field and $\alpha\in K$ integral over $\mathbb Z$, nonzero, with $|\sigma(\alpha)|\le1$ for every embedding $\sigma:K\to\mathbb C$. By the Mathlib theorem `NumberField.Embeddings.pow_eq_one_of_norm_le_one`, there is a positive integer $n$ with $\alpha^n=1$. Thus $\alpha$ is a root of unity in $K$. The final hypothesis of the proposition says every root of unity in $K$ is $1$ or $-1$, so $\alpha=1$ or $\alpha=-1$.

---

## D13. `Formalism.HermitianLattices.LocalLatticeBases.consecutive_ratio_power_bound`

This theorem proves the closed proposition `ConsecutiveRatioPowerBound` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: from $N\ge2$, $f\ge1$, and $2fN+1<q$, one obtains the integer inequality $4f+2\le q$, hence its real version. Let $x=1/(q-2)$, so $x>0$, $x\le1/4$, and

$$
\frac{q-1}{q-2}=1+x.
$$

Bernoulli’s inequality gives

$$
1+f(-x)\le(1-x)^f.
$$

Since $(1+x)^f(1-x)^f=(1-x^2)^f\le1$, one gets

$$
(1+x)^f\bigl(1+f(-x)\bigr)\le1.
$$

The algebra identity

$$
\left(1+\frac{2f}{q}\right)\bigl(1+f(-x)\bigr)-1
=\frac{f(q-4-2f)}{q(q-2)}
$$

has nonnegative right-hand side, so

$$
1\le \left(1+\frac{2f}{q}\right)\bigl(1+f(-x)\bigr).
$$

Since $1+f(-x)>0$, combining the inequalities yields

$$
\left(\frac{q-1}{q-2}\right)^f\le 1+\frac{2f}{q}.
$$

---

## D14. `Formalism.HermitianLattices.LocalLatticeBases.length_average_bound`

This theorem proves the closed proposition `LemmaB'_avg` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: let $S$ be invariant under permutations of $\operatorname{Fin}k$ and let the multiplicity function $mult$ be permutation-invariant. For any two indices $i,j$, reindexing the sum over $S$ by the transposition swapping $i$ and $j$ shows

$$
\sum_{w\in S}mult(w)w_i=\sum_{w\in S}mult(w)w_j.
$$

Summing this equality over all $i$, the left side becomes

$$
\sum_{w\in S}mult(w)\sum_i w_i
=\sum_{w\in S}mult(w)\,n,
$$

using the hypothesis $\sum_i w_i=n$ for each $w\in S$. The right side is $k$ times the common value at $j$. This gives

$$
k\sum_{w\in S}mult(w)w_j=n\sum_{w\in S}mult(w).
$$

---

## D15. `Formalism.HermitianLattices.LocalLatticeBases.commuting_operators`

This theorem proves the closed proposition `HeckeProductCommutation` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: assume

$$
U_{j+1}K_j=c_j K_jU_j
$$

for all $j$. First, by induction on $p$, one proves

$$
K_jU_j^p=((c_j)^{-1})^p\,U_{j+1}^pK_j.
$$

The base case $p=0$ is immediate; the induction step uses the assumed commutation relation and associativity of scalar multiplication. Next, by induction on $m$, one proves

$$
\operatorname{chainK}_m\circ U_0^{m+p}
=
\left(\prod_{j<m}(c_j)^{-1\,m-j+p}\right)
\left(U_m^p\circ \operatorname{chainUK}_m\right).
$$

The induction step uses the previous identity at $j=m$ and the product decomposition over the range $0,\dots,m$. Setting $p=0$ gives exactly the claimed formula.

---

## D16. `Formalism.HermitianLattices.LocalLatticeBases.coset_decomposition`

This theorem proves the closed proposition `SupportCosetStructure` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: fix a nonzero $fW$. Choose an index $i_0$ with $fW_{i_0}\ne0$. Define an integer matrix $x_0$ whose $i_0$-th row has entries given by the integer representative of $f_j/fW_{i_0}$ in $\mathbb Z/q\mathbb Z$, and whose other rows are zero. Then `compF fW x0 = f`, because only the $i_0$-th row contributes. The proof shows:
1. For any integer matrix $x$, `compF fW x = f` if and only if `compF fW (x-x0)=0`, using additivity of `compF`.
2. `compF fW (q • x0)=0`, because $q=0$ in $\mathbb Z/q\mathbb Z$.
3. If `compF fW x = f` and $l$ satisfies $\sum_j f_j l_j=0$ in $\mathbb Z/q\mathbb Z$, then

$$
\sum_i fW_i\,(x\operatorname{mulVec}l)_i=0.
$$

This last identity follows by interchanging the two finite sums, which gives

$$
\sum_i fW_i(x\operatorname{mulVec}l)_i
=
\sum_j (\operatorname{compF} fW x)_j l_j
=
\sum_j f_j l_j=0.
$$

---

## D17. `Formalism.HermitianLattices.LocalLatticeBases.sum_zero_lattice_spanning`

This theorem proves the closed proposition `SumZeroLatticeSpanning` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: fix $n$. The first claim is that every integer vector $v:\operatorname{Fin}(n+1)\to\mathbb Z$ with $\sum_i v_i=0$ is the sum

$$
\sum_{i:\operatorname{Fin}n}v_i\bigl(e_i-e_{\operatorname{last}n}\bigr),
$$

where $e_i$ is the standard basis vector at the casted index $i$. This is checked coordinatewise. At a non-last coordinate $j$, only the $j$-th term contributes, giving $v_j$. At the last coordinate, the right side is $-\sum_{i:\operatorname{Fin}n}v_i$, which equals $v_{\operatorname{last}n}$ because the total sum is zero.

The second claim is that the determinant of the Gram matrix of the vectors $e_i-e_{\operatorname{last}n}$ over $\mathbb Q$ is $n+1$. Its entries are $\delta_{ij}+1$, so the matrix is the identity plus the all-ones rank-one matrix. The determinant of such a rank-one update is $1+n$, giving $n+1$.

---

## D18. `Formalism.HermitianLattices.LocalLatticeBases.length_quotient_power_injective`

This theorem proves the closed proposition `LengthQuotientPowerInjective` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: let $U$ be an injective endomorphism of an $R$-module $M$. The proof is by induction on $m$. For $m=0$, the range of $U^0$ is all of $M$, so the quotient has length zero. For the induction step, one uses the exact sequence of quotient maps associated to the inclusion

$$
\operatorname{range}(U^m)\le U^{-1}(\operatorname{range}(U^{m+1}))
$$

and

$$
\operatorname{range}(U^{m+1})\le \operatorname{range}(U).
$$

Injectivity of $U$ is used to prove the needed injectivity of the first quotient map. Surjectivity and exactness are checked by quotient induction. The length additivity theorem `Module.length_eq_add_of_exact` then gives

$$
\operatorname{length}(M/\operatorname{range}(U^{m+1}))
=
\operatorname{length}(M/\operatorname{range}(U^m))
+
\operatorname{length}(M/\operatorname{range}(U)).
$$

Combining this with the induction hypothesis and $(m+1)\bullet L=m\bullet L+L$ yields the claimed formula.

---

## D19. `Formalism.HermitianLattices.LocalLatticeBases.length_quotient_twist_formula`

This theorem proves the closed proposition `LengthQuotientTwistFormula` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: let $T\in R$ act injectively on $M$. On a submodule $N\le M$, define the endomorphism $V=T\cdot\operatorname{id}$. The proof first checks that $V$ is injective, using the injectivity of multiplication by $T$ on $M$. It also checks that for $x\in N$,

$$
(V^c x:M)=T^c x
$$

by induction on $c$. Applying the earlier theorem `LengthQuotientPowerInjective` to $N$ and $V$ gives

$$
\operatorname{length}(N/\operatorname{range}(V^c))
=
c\bullet \operatorname{length}(N/\operatorname{range}(V)).
$$

It remains to compare the quotient of $M$ by the image of $N$ under $T^c$ with the quotient by $N$. This is done by an exact sequence involving the inclusion of $N$ into $M$ and the map $T^c\cdot\operatorname{id}$. The required injectivity, surjectivity, and exactness are verified by quotient induction. Length additivity then yields

$$
\operatorname{length}(M/N\cdot T^c)
=
\operatorname{length}(M/N)
+
\operatorname{length}(N/\operatorname{range}(T\cdot\operatorname{id}_N)),
$$

with the $c$-multiple supplied by the earlier theorem.

---

## D20. `Formalism.HermitianLattices.LocalLatticeBases.linear_form_integrality_on_support`

This theorem proves the closed proposition `LinearFormIntegralityOnSupport` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: first, for any integer matrix $x$ and integer vector $l$, the proof establishes the modular identity

$$
\sum_i fW_i\,(x\operatorname{mulVec}l)_i
=
\sum_j (\operatorname{compF} fW x)_j l_j
$$

in $\mathbb Z/q\mathbb Z$, by expanding `compF` and interchanging the two finite sums.

For the first conjunct, suppose `compF fW x = f`, $l$ satisfies $\sum_j f_j l_j=0$, and $\eta$ is integral on the kernel of the modular functional defined by $fW$. The modular identity shows that $\mu=x\operatorname{mulVec}l$ lies in that kernel. Hence $\sum_i\eta_i\mu_i$ is an integer, which is the desired conclusion.

For the second conjunct, assume $n\ge2$, $fW\ne0$, and $f\ne0$. Choose indices $i_0$ with $fW_{i_0}\ne0$, $j_0$ with $f_{j_0}\ne0$, and $j_1\ne j_0$. Define $x$ to have a single $1$ in position $(i_0,j_1)$, define $l$ by $l_{j_1}=1$, $l_{j_0}=-((f_{j_1}/f_{j_0}) : \mathbb Z/q\mathbb Z).\mathrm{val}$, and $l_j=0$ otherwise, and define $\eta_i=(fW_i).\mathrm{val}/q$. The proof checks that $\sum_j f_jl_j=0$. It also checks that $\eta$ is integral on the kernel of $fW$: if $\sum_i fW_i\mu_i=0$ in $\mathbb Z/q\mathbb Z$, then the corresponding integer sum is divisible by $q$, so dividing by $q$ gives an integer. Finally, the value

$$
\sum_i\eta_i(x\operatorname{mulVec}l)_i
=
\frac{(fW_{i_0}).\mathrm{val}}{q}
$$

is not an integer, because otherwise $fW_{i_0}$ would vanish in $\mathbb Z/q\mathbb Z$, contradicting the choice of $i_0$.

---

## D21. `Formalism.HermitianLattices.LocalLatticeBases.supportVolumeIndex_statement`

This theorem proves the closed proposition `SupportVolumeIndex` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: the proof uses the general finite-module fact that if $\varphi:A\to B$ is a surjective linear map over $\mathbb Z/q\mathbb Z$, then

$$
\#\{x\in A:\varphi(x)=0\}\cdot \#B=\#A.
$$

This follows by identifying the fiber at zero with the kernel and using that the quotient by the kernel is isomorphic to $B$. The cardinality of the matrix space $\operatorname{Mat}_{n'\times n}(\mathbb Z/q\mathbb Z)$ is $q^{n'n}$, and the cardinality of a vector space $(\operatorname{Fin}k\to\mathbb Z/q\mathbb Z)$ is $q^k$.

For the first equality, fix a nonzero $x_0:\operatorname{Fin}n\to\mathbb Z/q\mathbb Z$. The linear map $x\mapsto x\operatorname{mulVec}x_0$ from matrices to vectors of length $n'$ is surjective: choose a nonzero coordinate $j_0$ of $x_0$, put the desired vector in column $j_0$ divided by $x_{0,j_0}$, and set all other columns to zero. Applying the general fact gives

$$
\#\{x:x\operatorname{mulVec}x_0=0\}\cdot q^{n'}=q^{n'n}.
$$

For the second equality, fix a nonzero $fW:\operatorname{Fin}n'\to\mathbb Z/q\mathbb Z$. The linear map $x\mapsto \operatorname{vecMul} fW\,x$ from matrices to vectors of length $n$ is surjective: choose a nonzero coordinate $i_0$ of $fW$, put the desired vector in row $i_0$ divided by $fW_{i_0}$, and set all other rows to zero. Applying the general fact gives

$$
\#\{x:\operatorname{vecMul} fW\,x=0\}\cdot q^n=q^{n'n}.
$$

---

## D22. `Formalism.HermitianLattices.LocalLatticeBases.weaker_displayed_bound`

This theorem proves the closed proposition `NonintegralMatrixPreservesThirdOverlattice` from the reference material. It has no explicit hypotheses beyond that proposition.

Proof description: the proposition fixes the rational $1\times2$ matrix $x=(1,1/3)$ and the vector $e_1=(1/3,0)$. The proof establishes the three conjuncts.

1. For every integer vector $l:\operatorname{Fin}2\to\mathbb Z$ and integer $c$, one must find an integer vector $\mu:\operatorname{Fin}1\to\mathbb Z$ and an integer $d$ such that

$$
x\operatorname{mulVec}(l+c e_1)=\mu+d(1/3).
$$

Since $x$ has one row, the left side is

$$
l_0+\frac{c}{3}+\frac{l_1}{3}
=
l_0+\frac{c+l_1}{3}.
$$

Thus one may take $\mu_0=l_0$ and $d=c+l_1$.

2. One must show that $(x\operatorname{mulVec}e_1)_i-1/3$ is an integer for the only index $i$. But $x\operatorname{mulVec}e_1=1/3$, so the difference is $0$, an integer.

3. One must show that not all entries of $x$ are integers. The entry in the first row and second column is $1/3$. If it were an integer $z$, then $3z=1$ in $\mathbb Z$, which is impossible; hence the matrix is not integral.
