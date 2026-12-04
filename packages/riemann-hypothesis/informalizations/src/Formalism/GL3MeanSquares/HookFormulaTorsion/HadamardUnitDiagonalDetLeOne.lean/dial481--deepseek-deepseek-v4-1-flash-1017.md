---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/HadamardUnitDiagonalDetLeOne.lean"
declarations: ["Formalism.HermitianLattices.LatticeEstimates.moduli_minimum_bound", "Formalism.HermitianLattices.LatticeEstimates.moduli_entry_bound", "Formalism.HermitianLattices.LatticeEstimates.hadamard_unit_diagonal_det_le_one", "Formalism.HermitianLattices.LatticeEstimates.hadamard_inequality_bound", "Formalism.HermitianLattices.LatticeEstimates.moduli_intermediate_bound", "Formalism.HermitianLattices.LatticeEstimates.mean_value_inequality_radial", "Formalism.HermitianLattices.LatticeEstimates.block_cauchy_schwarz", "Formalism.HermitianLattices.LatticeEstimates.L1LeSqrtCardOfL2_statement", "Formalism.HermitianLattices.LatticeEstimates.third_zeta_minor_bound", "Formalism.HermitianLattices.LatticeEstimates.inverse_norm_le_of_integer_inner", "Formalism.HermitianLattices.LatticeEstimates.third_zeta_arithmetic_bound", "Formalism.HermitianLattices.LatticeEstimates.weight_positive_part_nonneg", "Formalism.HermitianLattices.LatticeEstimates.fourth_zeta_arithmetic_bound", "Formalism.HermitianLattices.LatticeEstimates.fifth_zeta_arithmetic_bound", "Formalism.HermitianLattices.LatticeEstimates.column_other_entries"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a241c140dbf5b9520b2dd73f615fdef33809686ce68c6424839c44f165c1d8cc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 0, "verified": 15, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.HermitianLattices.LatticeEstimates`. It opens `Finset`, `MeasureTheory`, `Matrix`, and `Real`; it opens the namespace `Formalism.HermitianLattices.TraceIntegrality`; it opens `Interlace`, `B0`, and `len` from `Formalism.LogVandermondeBounds.flipTwoThree`; and it uses the scoped notation of `ComplexOrder`.

There are no ambient variables or section assumptions. The module introduces no definitions, structures, classes, or instances: every listed declaration is a theorem. Consequently the module itself introduces no noncomputable data; all noncomputability it uses comes from referenced definitions and Mathlib.

Whenever a referenced proposition used below quantifies over a type, that type is at `Type` (universe 0), not at an arbitrary universe. This applies in particular to the number field `K` in `Ms_min`, the ring `R` and additive group `G` in `Ms_between`, the space `E` in `MeanValueInequalityRadial`, the index type `ι` in `WeightedCauchySchwarz` and `L1LeSqrtCardOfL2`, and the space `V` in `InverseNormLeOfIntegerInner`.

## D1. `Formalism.HermitianLattices.LatticeEstimates.moduli_minimum_bound`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `Ms_min`.

In the proof, one introduces a number field `K`, a nonzero element `x` of its ring of integers, and proves

$$
(\operatorname{finrank}_{\mathbb Q}K:\mathbb R)
\le \sum_{\varphi:K\to\mathbb C}\|\varphi(x)\|^2.
$$

The proof first shows

$$
\prod_{\varphi:K\to\mathbb C}\|\varphi(x)\|\ge 1
$$

by identifying the product of the embedded norms with the norm of the field-theoretic norm and using that the norm of a nonzero algebraic integer has absolute value at least $1$. It also notes that every factor $\|\varphi(x)\|$ is positive. Taking logarithms gives

$$
0\le \sum_\varphi \log(\|\varphi(x)\|^2).
$$

For each embedding, the elementary inequality $1+\log t\le t$ for $t>0$ gives

$$
1+\log(\|\varphi(x)\|^2)\le \|\varphi(x)\|^2.
$$

Summing over all embeddings and using that the number of complex embeddings is $\operatorname{finrank}_{\mathbb Q}K$, together with the nonnegativity of the logarithmic sum, yields the desired bound.

## D2. `Formalism.HermitianLattices.LatticeEstimates.moduli_entry_bound`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `Ms_entry`.

The proof introduces $f:\mathbb N$, real functions $p,q:\operatorname{Fin} f\to\mathbb R$, a complex function $z:\operatorname{Fin} f\to\mathbb C$, and $R_2:\mathbb R$, with hypotheses

$$
0\le p_\tau,\qquad 0\le q_\tau,\qquad \|z_\tau\|^2\le p_\tau q_\tau,\qquad
\sum_\tau p_\tau\le R_2,\qquad \sum_\tau q_\tau\le R_2.
$$

It proves

$$
\sum_\tau \|z_\tau\|^2\le R_2^2.
$$

Indeed,

$$
\sum_\tau \|z_\tau\|^2
\le \sum_\tau p_\tau q_\tau
\le \sum_\tau p_\tau\left(\sum_\sigma q_\sigma\right)
=\left(\sum_\tau p_\tau\right)\left(\sum_\sigma q_\sigma\right)
\le R_2^2.
$$

The middle estimate uses nonnegativity of $q$ to bound each $q_\tau$ by the total sum. The final inequality uses the two given bounds by $R_2$.

## D3. `Formalism.HermitianLattices.LatticeEstimates.hadamard_unit_diagonal_det_le_one`

This theorem has explicit parameters $N:\mathbb N$, a complex matrix

$$
H:\operatorname{Matrix}(\operatorname{Fin}N,\operatorname{Fin}N,\mathbb C),
$$

a proof `hH` that $H$ is positive semidefinite, and a proof `hd` that every diagonal entry satisfies $H_{cc}=1$. Its conclusion is

$$
\Re(\det H)\le 1.
$$

The proof uses the Hermitian eigenvalues of $H$. Since $H$ is positive semidefinite, all eigenvalues are nonnegative. The determinant is the product of the eigenvalues, and the trace is the sum of the eigenvalues. Because every diagonal entry is $1$, the trace is $N$, hence the sum of the eigenvalues is $N$. For each eigenvalue $\lambda_i$, the inequality $\lambda_i\le e^{\lambda_i-1}$ is applied. Multiplying over all eigenvalues gives

$$
\prod_i \lambda_i
\le \prod_i e^{\lambda_i-1}
= \exp\left(\sum_i(\lambda_i-1)\right)
= \exp(N-N)=1.
$$

The real part of the determinant equals this product of real eigenvalues, giving the result.

## D4. `Formalism.HermitianLattices.LatticeEstimates.hadamard_inequality_bound`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `Ms_hadamard`: for every $N$ and every positive semidefinite complex matrix $G$ indexed by $\operatorname{Fin}N$,

$$
\Re(\det G)\le \prod_c \Re(G_{cc}).
$$

The proof first records that each diagonal entry $G_{cc}$ has nonnegative real part and zero imaginary part. If some diagonal entry has real part zero, then that diagonal entry is zero. The positive semidefiniteness then forces the corresponding column/vector relation to make the determinant zero, while the product on the right also has a zero factor. Hence the inequality is trivial in that case.

Otherwise all diagonal real parts are positive. Define diagonal scaling entries

$$
s_c=\frac1{\sqrt{\Re(G_{cc})}},
$$

and let $D$ be the diagonal matrix with entries $s_c$. Then $D^*=D$, the matrix $D^*GD$ is positive semidefinite, and its diagonal entries are all $1$. Applying D3, `hadamard_unit_diagonal_det_le_one`, to $D^*GD$ gives

$$
\Re(\det(D^*GD))\le 1.
$$

Computing determinants gives

$$
\det(D^*GD)=\left(\prod_c s_c\right)^2\det G,
$$

and since $\prod_c s_c^2=\prod_c \Re(G_{cc})^{-1}$, this rearranges to

$$
\Re(\det G)\le \prod_c \Re(G_{cc}).
$$

## D5. `Formalism.HermitianLattices.LatticeEstimates.moduli_intermediate_bound`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `Ms_between`.

In the proof, one fixes a ring $R$, a finite additive commutative group $G$ with an $R$-module structure, and $r:\mathbb N$. The map

$$
(\operatorname{Fin}r\to G)\to
\{H:\text{submodule of }G\mid \exists s:\operatorname{Fin}r\to G,\ 
\operatorname{span}_R(\operatorname{range}s)=H\},
$$

sending $s$ to the submodule spanned by its range, is surjective by the defining property of the target subtype. The domain has cardinality $|\operatorname{Nat.card} G|^r$. Therefore the cardinality of the subtype is at most $|\operatorname{Nat.card} G|^r$. This is exactly the desired statement.

## D6. `Formalism.HermitianLattices.LatticeEstimates.mean_value_inequality_radial`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `MeanValueInequalityRadial`.

The proof introduces a finite-dimensional complex normed space $E$, a probability measure $\mu$ on $E$, and a differentiable function $F:E\to\mathbb C$. The measure is assumed invariant under all rotations $w\mapsto e^{i\theta}w$, and $\|F\|^2$ is assumed integrable. The conclusion is

$$
\|F(0)\|^2\le \int_E \|F(w)\|^2\,d\mu(w).
$$

For each fixed $w$, the function $\zeta\mapsto F(\zeta w)^2$ is holomorphic, so the circle mean value property gives

$$
\|F(0)\|^2
\le \frac1{2\pi}\int_0^{2\pi}\|F(e^{i\theta}w)\|^2\,d\theta.
$$

Integrating this pointwise inequality over $\mu$, using that $\mu$ is a probability measure, and then swapping the order of the interval integral and the $\mu$-integral by Fubini gives

$$
\|F(0)\|^2
\le \frac1{2\pi}\int_0^{2\pi}\int_E \|F(e^{i\theta}w)\|^2\,d\mu(w)\,d\theta.
$$

Rotation invariance of $\mu$ identifies each inner integral with $\int_E\|F(w)\|^2\,d\mu(w)$. The outer interval has length $2\pi$, so the factors cancel and yield the stated inequality. The proof uses integrability of the slices, product integrability, and `intervalIntegral_integral_swap`.

## D7. `Formalism.HermitianLattices.LatticeEstimates.block_cauchy_schwarz`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `WeightedCauchySchwarz`.

In the proof one fixes a finite type $\iota$, positive weights $w_e>0$, complex sequences $q_e,c_e$, and a positive real $O>0$. The triangle inequality gives

$$
\left\|\sum_e q_e w_e c_e\right\|
\le \sum_e \bigl(\|q_e\|\sqrt{w_e}\bigr)\bigl(\|c_e\|\sqrt{w_e}\bigr).
$$

Applying the Cauchy–Schwarz inequality `Finset.sum_mul_sq_le_sq_mul_sq` to the two real sequences $\|q_e\|\sqrt{w_e}$ and $\|c_e\|\sqrt{w_e}$, and using $(\|x_e\|\sqrt{w_e})^2=\|x_e\|^2w_e$, gives

$$
\left\|\sum_e q_e w_e c_e\right\|^2
\le \left(\sum_e \|q_e\|^2w_e\right)
\left(\sum_e \|c_e\|^2w_e\right).
$$

The displayed factor $O^{-1}\cdot O$ equals $1$, so the same bound has the form stated in `WeightedCauchySchwarz`.

## D8. `Formalism.HermitianLattices.LatticeEstimates.L1LeSqrtCardOfL2_statement`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `L1LeSqrtCardOfL2`.

The proof fixes a finite index type $\iota$ and a complex function $c:\iota\to\mathbb C$ with

$$
\sum_e \|c_e\|^2\le 1.
$$

It applies `sq_sum_le_card_mul_sum_sq` to the nonnegative real sequence $\|c_e\|$, obtaining

$$
\left(\sum_e \|c_e\|\right)^2
\le |\iota|\sum_e \|c_e\|^2
\le |\iota|.
$$

Since $\sum_e\|c_e\|\ge0$, taking square roots yields

$$
\sum_e \|c_e\|\le \sqrt{|\iota|}.
$$

## D9. `Formalism.HermitianLattices.LatticeEstimates.third_zeta_minor_bound`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `UnitaryMinorNormLeOne`.

The proof fixes $n,r:\mathbb N$, a unitary complex matrix $U$ of size $n$, and row/column maps $e,e':\operatorname{Fin}r\to\operatorname{Fin}n$. It proves

$$
\|\det(U_{e e'})\|\le 1,
$$

where $U_{e e'}$ is the submatrix with rows $e$ and columns $e'$.

If $e$ is not injective, two rows of the submatrix are equal, so its determinant is zero and the inequality is immediate. If $e$ is injective, consider

$$
A=(U_{e e'})^*U_{e e'}.
$$

This matrix is positive semidefinite. Applying D4, `hadamard_inequality_bound`, to $A$ gives

$$
\Re(\det A)\le \prod_c \Re(A_{cc}).
$$

One computes

$$
\Re(\det A)=\|\det(U_{e e'})\|^2.
$$

For each column index $c$,

$$
\Re(A_{cc})=\sum_a \|U_{e(a),e'(c)}\|^2.
$$

Because $U$ is unitary, each column of $U$ has squared norm $1$, so this sum is at most $1$. It is nonnegative. Hence the product of the diagonal real parts is at most $1$, giving

$$
\|\det(U_{e e'})\|^2\le 1.
$$

Taking square roots gives the claim.

## D10. `Formalism.HermitianLattices.LatticeEstimates.inverse_norm_le_of_integer_inner`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `InverseNormLeOfIntegerInner`.

The proof fixes a complex inner product space $V$, vectors $x,\varphi\in V$, and a nonzero integer $z$, with

$$
\langle x,\varphi\rangle = z.
$$

It proves

$$
\frac1{\|x\|}\le \|\varphi\|.
$$

Since $z\ne0$ is an integer, $\|z\|\ge1$, hence

$$
1\le \|\langle x,\varphi\rangle\|.
$$

By the Cauchy–Schwarz inequality `norm_inner_le_norm`,

$$
\|\langle x,\varphi\rangle\|\le \|x\|\|\varphi\|.
$$

Thus $1\le \|x\|\|\varphi\|$. The vector $x$ has positive norm because the inner product is nonzero. Dividing by $\|x\|$ gives the desired inequality.

## D11. `Formalism.HermitianLattices.LatticeEstimates.third_zeta_arithmetic_bound`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `InterlacingLogSquareBound`.

The proof introduces $n:\mathbb N$, an interlacing pair

$$
\lambda:\operatorname{Fin}(n+1)\to\mathbb Z,\qquad
\nu:\operatorname{Fin}n\to\mathbb Z,
$$

and reals $T,c,\rho$. It assumes $1\le T$, $c\ne0$,

$$
|c|\le (\operatorname{Wnum}\lambda)^{n\sum_i(\min(\operatorname{len}\lambda_i,B_0(\lambda,\nu))).\mathrm{toNat}},
$$

and

$$
0<\rho,\qquad
\rho^2\le T^{-\deg Z(\lambda,\nu)}\,\operatorname{weylDim}\lambda.
$$

It concludes

$$
\log((c\rho)^2)
\le \operatorname{MeanSquareTwistBound}\lambda\,\nu\,(\log T).
$$

The proof first notes $T>0$, hence $T^{-\deg Z(\lambda,\nu)}>0$, and uses the lower bound on $\rho^2$ to infer that $\operatorname{weylDim}\lambda>0$. Interlacing implies that each $\operatorname{len}\lambda_i$ and each $B_0(\lambda,\nu)$ is nonnegative, so the sum of the natural-number parts $\min(\operatorname{len}\lambda_i,B_0(\lambda,\nu)).\mathrm{toNat}$ is the same as the sum of the corresponding integer minima. Then it expands

$$
\log((c\rho)^2)=2\log|c|+\log(\rho^2).
$$

The bound on $|c|$ gives

$$
\log|c|
\le n\left(\sum_i \min(\operatorname{len}\lambda_i,B_0(\lambda,\nu)).\mathrm{toNat}\right)\log(\operatorname{Wnum}\lambda).
$$

The bound on $\rho^2$ gives

$$
\log(\rho^2)
\le -\deg Z(\lambda,\nu)\log T+\log(\operatorname{weylDim}\lambda).
$$

Substituting these into the expansion and comparing with the defining formula for `MeanSquareTwistBound` yields the inequality by linear arithmetic.

## D12. `Formalism.HermitianLattices.LatticeEstimates.weight_positive_part_nonneg`

The parameter $\kappa:\mathbb N$ is implicit. The explicit parameters are a function

$$
\lambda:\operatorname{Fin}(\kappa+1)\to\mathbb Z
$$

and a hypothesis $h$ that $\lambda$ is antitone. The conclusion is

$$
0\le \operatorname{wt}(\operatorname{plus}\lambda).
$$

Unfolding the definitions,

$$
\operatorname{wt}(\operatorname{plus}\lambda)
=
\sum_{i:\operatorname{Fin}(\kappa+1)}
\bigl(\lambda_i-\lambda_{\operatorname{last}\kappa}\bigr).
$$

Since $i\le \operatorname{last}\kappa$ and $\lambda$ is antitone, we have

$$
\lambda_{\operatorname{last}\kappa}\le \lambda_i.
$$

Thus every summand is nonnegative, and the sum is nonnegative.

## D13. `Formalism.HermitianLattices.LatticeEstimates.fourth_zeta_arithmetic_bound`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `MuMaxBoundOfAntitoneWeight`.

The proof introduces $\kappa:\mathbb N$, $\lambda:\operatorname{Fin}(\kappa+1)\to\mathbb Z$, and reals $\mu_{\max},d_{\min},c_c$. It assumes that $\lambda$ is antitone, $c_c>0$, $d_{\min}>0$,

$$
\left((\kappa+1)^{\operatorname{wt}(\operatorname{plus}\lambda).\mathrm{toNat}}\right)^{-1}
\le d_{\min},
$$

$$
c_c\le
\left((\operatorname{plus}\lambda)_0+\kappa+1\right)^{(\kappa+1)^2},
$$

and

$$
\mu_{\max}\le -\log d_{\min}+\log c_c.
$$

It concludes

$$
\mu_{\max}\le \operatorname{MeanSquareWeightBound}\lambda.
$$

The proof uses D12, `weight_positive_part_nonneg`, to know that $\operatorname{wt}(\operatorname{plus}\lambda)\ge0$, so its natural-number part agrees with its real value. Taking logarithms in the $d_{\min}$ inequality gives

$$
-\log d_{\min}
\le \operatorname{wt}(\operatorname{plus}\lambda)\log(\kappa+1).
$$

Taking logarithms in the $c_c$ inequality gives

$$
\log c_c
\le (\kappa+1)^2
\log\bigl((\operatorname{plus}\lambda)_0+\kappa+1\bigr).
$$

Adding these estimates and using the assumed upper bound on $\mu_{\max}$ yields the definition of `MeanSquareWeightBound`.

## D14. `Formalism.HermitianLattices.LatticeEstimates.fifth_zeta_arithmetic_bound`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `AntitoneWeightLogBoundExists`.

The proof fixes $C_0$ with $1\le C_0$ and chooses

$$
C=\frac{\log C_0}{\log 2}+4.
$$

It then proves the bound required by `AntitoneWeightLogBoundExists`.

The argument splits on whether $\kappa=0$.

If $\kappa=0$, then $\operatorname{wt}(\operatorname{plus}\lambda)=0$, $(\operatorname{plus}\lambda)_0=0$, and `MeanSquareWeightBound` is $0$. The assumed inequality becomes

$$
\mu\le -\lambda_{\operatorname{last}0}\log T,
$$

and the target bound reduces to

$$
-\lambda_{\operatorname{last}0}\log T
\le |\lambda_{\operatorname{last}0}|\log T,
$$

which follows from $\log T\ge0$.

If $\kappa>0$, D12 gives

$$
\operatorname{wt}(\operatorname{plus}\lambda)\ge0.
$$

Using the hypothesis

$$
\log \operatorname{Norm}\le
\log\left(C_0(\kappa+1)^3v^2\right),
$$

together with $v\ge1$, $\kappa+1\ge2$, and $C_0\ge1$, the proof derives

$$
\log \operatorname{Norm}+\log(\kappa+1)
\le C\log((\kappa+1)v).
$$

Multiplying by the nonnegative weight $\operatorname{wt}(\operatorname{plus}\lambda)$, adding the bound for `MeanSquareWeightBound`, and using

$$
-\lambda_{\operatorname{last}\kappa}\log T
\le |\lambda_{\operatorname{last}\kappa}|\log T
$$

gives the desired inequality.

## D15. `Formalism.HermitianLattices.LatticeEstimates.column_other_entries`

The theorem has no theorem-level parameters. Its statement is exactly the proposition `Col_other`.

In the proof one fixes $\kappa:\mathbb N$, $\lambda:\operatorname{Fin}(\kappa+1)\to\mathbb Z$, and $S:\mathbb Z$. The hypotheses are

$$
\kappa+1\le S,\qquad
0\le \lambda_{\operatorname{last}\kappa},\qquad
\lambda_0\le 3S,
$$

and, for every $i\ne0$,

$$
\lambda_i-\lambda_{\operatorname{last}\kappa}\le S+1.
$$

The conclusion is

$$
\operatorname{wt}(\operatorname{plus}\lambda)\le (\kappa+1+3)S.
$$

The proof unfolds `wt` and `plus` and splits the sum over $\operatorname{Fin}(\kappa+1)$ into the $0$-term and the remaining $\kappa$ terms. Each remaining term satisfies

$$
\lambda_i-\lambda_{\operatorname{last}\kappa}\le S+1,
$$

so their total is at most $\kappa(S+1)$. The $0$-term is

$$
\lambda_0-\lambda_{\operatorname{last}\kappa}
\le 3S
$$

because $\lambda_0\le3S$ and $\lambda_{\operatorname{last}\kappa}\ge0$. Thus

$$
\operatorname{wt}(\operatorname{plus}\lambda)
\le 3S+\kappa(S+1)
=(\kappa+3)S+\kappa.
$$

Since $S\ge\kappa+1$, we have $\kappa\le S$, hence

$$
(\kappa+3)S+\kappa\le(\kappa+4)S.
$$

This is the desired bound.
