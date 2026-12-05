---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/DeterminantCauchySchwarz.lean"
declarations: ["Formalism.DivisionValues.one_le_det_one_add", "Formalism.DivisionValues.det_le_det_add", "Formalism.DivisionValues.determinant_cauchy_schwarz"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "04380c6a44cf397d0d3faf785c8595795e7241799ea767c005dc98a7d345f84a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.DivisionValues` and in a `noncomputable section`. It opens `Matrix` and the scoped notations `Matrix`, `ComplexOrder`, `MatrixOrder`, and `Matrix.Norms.L2Operator`. There are no global variables or assumptions: each declaration introduces its own parameters.

The first two declarations use the complex order from `ComplexOrder`. Thus for complex numbers $z,w$, $z\le w$ means $\operatorname{Re} z\le \operatorname{Re} w$ and $\operatorname{Im} z=\operatorname{Im} w$; similarly $z<w$ means $\operatorname{Re} z<\operatorname{Re} w$ and $\operatorname{Im} z=\operatorname{Im} w$.

In D1 and D2, $m$ is an arbitrary type in any universe, equipped with `Fintype` and `DecidableEq`. Matrices are finite square complex matrices. `Matrix.PosSemidef` and `Matrix.PosDef` are Mathlib’s positive semidefinite and positive definite matrix predicates. In D3, the norm is the complex norm.

## D1. `Formalism.DivisionValues.one_le_det_one_add`

Let $m$ be a finite type with decidable equality, and let $Z$ be a complex $m\times m$ matrix. If $Z$ is positive semidefinite, then

$$
1 \le \det(I_m+Z)
$$

in the complex order. Equivalently, $\det(I_m+Z)$ is real and its real part is at least $1$.

Proof: apply the spectral theorem to the positive semidefinite matrix $Z$. There is a unitary matrix $U$ and real nonnegative eigenvalues $\lambda_i$ such that

$$
Z=U\,\operatorname{diag}(\lambda_i)\,U^*.
$$

Then

$$
I_m+Z=U\,\operatorname{diag}(1+\lambda_i)\,U^*.
$$

The determinant is invariant under conjugation by a unitary matrix, so

$$
\det(I_m+Z)=\prod_i (1+\lambda_i).
$$

Since each $\lambda_i\ge 0$, each factor $1+\lambda_i\ge 1$, hence the real product is at least $1$. Coercing this real inequality to the complex order gives the stated conclusion.

## D2. `Formalism.DivisionValues.det_le_det_add`

Let $m$ be a finite type with decidable equality, and let $X,Y$ be complex $m\times m$ matrices. If $X$ and $Y$ are positive semidefinite, then

$$
\det X \le \det(X+Y)
$$

in the complex order.

Proof: first suppose $X$ is invertible. Let $S$ be the positive semidefinite square root of $X$, so $S=S^*$ and $S^2=X$. Since $X$ is invertible, $S$ is invertible. Put

$$
Z=S^{-1}YS^{-1}.
$$

Because $Z$ is obtained from the positive semidefinite matrix $Y$ by conjugation, $Z$ is positive semidefinite. A direct calculation gives

$$
X+Y=S(I_m+Z)S.
$$

Therefore

$$
\det(X+Y)=\det(S)\det(I_m+Z)\det(S)
=\det(X)\det(I_m+Z).
$$

By D1, $1\le \det(I_m+Z)$. Also $\det X\ge 0$ because $X$ is positive semidefinite. Multiplying the inequality $1\le \det(I_m+Z)$ by the nonnegative complex number $\det X$ yields

$$
\det X\le \det X\,\det(I_m+Z)=\det(X+Y).
$$

If $X$ is not invertible, then $\det X=0$. Since $X+Y$ is positive semidefinite, $\det(X+Y)\ge 0$. Hence $0\le \det(X+Y)$, which is exactly the desired inequality.

## D3. `Formalism.DivisionValues.determinant_cauchy_schwarz`

The theorem has no separate parameters; it establishes the proposition `Formalism.DivisionValues.DetCS`. In expanded form, it states: for all natural numbers $n,D$, for every positive definite complex $n\times n$ matrix $H$, and all complex $D\times n$ matrices $A,B$,

$$
\left\|\det(AHB^*)\right\|^2
\le
\operatorname{Re}\det(AHA^*)\,
\operatorname{Re}\det(BHB^*).
$$

Here $*$ denotes conjugate transpose.

Proof: write

$$
P=AHA^*,\qquad Q=AHB^*,\qquad R=BHB^*.
$$

The matrix $P$ is positive semidefinite. First assume $P$ is invertible. Then $P$ is positive definite, so $P^{-1}$ is positive semidefinite and Hermitian. Define

$$
K=B-Q^*P^{-1}A.
$$

Using that $H$ is Hermitian, one computes

$$
KHK^*=R-Q^*P^{-1}Q,
$$

hence

$$
R=Q^*P^{-1}Q+KHK^*.
$$

Both summands on the right are positive semidefinite: $Q^*P^{-1}Q$ by conjugation of $P^{-1}$, and $KHK^*$ by conjugation of $H$. Applying D2 to these two positive semidefinite matrices gives

$$
\det(Q^*P^{-1}Q)\le \det R.
$$

The determinant identities give

$$
\det(Q^*P^{-1}Q)
=
\overline{\det Q}\,(\det P)^{-1}\det Q.
$$

Since $P$ is positive definite, $\det P$ is a positive real number, say $p>0$. Thus the left side is the real number

$$
\frac{\|\det Q\|^2}{p}.
$$

Taking real parts of the inequality and multiplying by $p>0$ yields

$$
\|\det Q\|^2\le (\operatorname{Re}\det P)(\operatorname{Re}\det R),
$$

which is precisely

$$
\|\det(AHB^*)\|^2
\le
\operatorname{Re}\det(AHA^*)\,
\operatorname{Re}\det(BHB^*).
$$

Now suppose $P$ is not invertible. Then $\det P=0$. Choose a nonzero row vector $v$ with $vP=0$. Since $P=AHA^*$, this gives

$$
vA\,H\,(vA)^*=0.
$$

Positive definiteness of $H$ forces $vA=0$. Hence

$$
vQ=vAHB^*=0.
$$

Thus $Q$ has a nonzero left null vector, so $\det Q=0$. Therefore the left side of the desired inequality is $0$. Also $\det P=0$, so $\operatorname{Re}\det P=0$, and the right side is $0$. Hence the inequality holds.
