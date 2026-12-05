---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/LogRatioUpperBoundOfUpperPlace.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.zetaR_le_two", "Formalism.LogVandermondeBounds.StandardLattice.log_zetaR_le", "Formalism.LogVandermondeBounds.StandardLattice.log_fact_le", "Formalism.LogVandermondeBounds.StandardLattice.log_ratio_upper_bound_of_upper_place"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e9ba7dc71f679fb95f0ac021d23126b3fb563cc1b97aaaea7d8d804de2dca509", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.LogVandermondeBounds.StandardLattice`, and it opens the finite-set notation from `Finset`. It introduces no global variables, no section assumptions, and no new definitions. The four declarations are lemmas/theorems concerning natural numbers and real numbers; there are no universe-polymorphic types or universe parameters. The module itself marks no declaration noncomputable.

The names `UpperPlace`, `LogRatioUpperBound`, `PlaceData`, `zetaR`, `dTau`, `dimVN`, `rowPar`, and related reference definitions are used as named objects from the reference material; they are not redefined here.

## D1. `Formalism.LogVandermondeBounds.StandardLattice.zetaR_le_two`

For each natural number $M$ (implicit parameter), if $2 \le M$, then

$$
\operatorname{zetaR}(M) \le 2.
$$

The hypothesis $2 \le M$ is explicit.

Proof. The proof first obtains the convergent series

$$
\sum_{n\ge 0} \frac{1}{(n+1)^2}=\frac{\pi^2}{6},
$$

using `hasSum_zeta_two` together with the shifted-index result `hasSum_nat_add_iff'`. For every $n$, since $n+1\ge 1$, the termwise inequality

$$
\frac{1}{(n+1)^M}\le \frac{1}{(n+1)^2}
$$

holds. Hence the series defining $\operatorname{zetaR}(M)$ is summable by comparison with the nonnegative convergent $p=2$ series (`Summable.of_nonneg_of_le`). Summing the termwise inequality gives

$$
\operatorname{zetaR}(M)\le \frac{\pi^2}{6}.
$$

Finally $\pi^2/6\le 2$ follows from the numerical bound `Real.pi_lt_d2` and positivity of $\pi$. Thus $\operatorname{zetaR}(M)\le 2$.

## D2. `Formalism.LogVandermondeBounds.StandardLattice.log_zetaR_le`

For each natural number $M$ (implicit parameter), if $2 \le M$, then

$$
\log(\operatorname{zetaR}(M)) \le 2.
$$

The hypothesis $2 \le M$ is explicit.

Proof. The proof first notes that $\operatorname{zetaR}(M)$ is nonnegative, since it is a sum of nonnegative terms. Then `Real.log_le_self` gives

$$
\log(\operatorname{zetaR}(M))\le \operatorname{zetaR}(M).
$$

Combining this with D1, `zetaR_le_two`, yields

$$
\log(\operatorname{zetaR}(M))\le 2.
$$

## D3. `Formalism.LogVandermondeBounds.StandardLattice.log_fact_le`

For natural numbers $M$ and $k$ (implicit parameters), assume

$$
M-1 \le 2k
$$

and

$$
1 \le k.
$$

Then

$$
\log\bigl(((M-1)!)_{\mathbb R}\bigr)
\le 2k\,\log(2k).
$$

Here $M-1$ is natural-number subtraction, and the factorial is first regarded as a natural number and then coerced to a real number. The two assumptions are explicit.

Proof. The proof establishes the natural-number inequality

$$
(M-1)! \le (2k)^{2k}.
$$

It proceeds in three steps: first $(M-1)!\le (M-1)^{M-1}$ by `Nat.factorial_le_pow`; second $(M-1)^{M-1}\le (2k)^{M-1}$ using $M-1\le 2k$ and `Nat.pow_le_pow_left`; third $(2k)^{M-1}\le (2k)^{2k}$ using $M-1\le 2k$, $1\le 2k$, and `Nat.pow_le_pow_right`. Casting this inequality to the reals and using positivity of the factorial, `Real.log_le_log` gives

$$
\log((M-1)!) \le \log((2k)^{2k}).
$$

Finally `Real.log_pow` rewrites the right-hand side as $2k\log(2k)$.

## D4. `Formalism.LogVandermondeBounds.StandardLattice.log_ratio_upper_bound_of_upper_place`

Let `UpperPlace` and `LogRatioUpperBound` be the propositions from the reference material. The theorem states:

$$
\text{UpperPlace} \implies \text{LogRatioUpperBound}.
$$

The hypothesis `UpperPlace` is explicit; there are no other theorem-level parameters.

Proof. The proof assumes `UpperPlace` and unfolds `LogRatioUpperBound`. It fixes real numbers $\varepsilon,C_0,C_3$ satisfying

$$
0<\varepsilon,\qquad \varepsilon<\frac1{52},\qquad 0\le C_0,\qquad 1\le C_3,
$$

and chooses the constant

$$
C=30+\frac{7C_0}{\varepsilon}+3C_0+\log C_3.
$$

It then fixes $x\ge 1$ and all further parameters and hypotheses appearing in `LogRatioUpperBound`. Write

$$
L=x^\varepsilon.
$$

The proof records the basic estimates

$$
x>0,\qquad L\ge 1,\qquad L>0,
$$

$$
\log x\le \frac{L}{\varepsilon},
$$

using $\log(x^\varepsilon)=\varepsilon\log x$ and $\log y\le y-1$, and

$$
\log k\le C_0\frac{L}{\varepsilon},
$$

using $k\le x^{C_0}$. It also obtains

$$
\log(2k)\le 1+C_0\frac{L}{\varepsilon}
$$

from $\log(2k)=\log 2+\log k$ and $\log 2<1$. From $(m)^2L\le k$ and $L\ge 1$, together with $m\ge 2$, it derives $m\le k$.

For each $\rho<f$, the proof applies the hypothesis `UpperPlace` to the data

$$
x,\ \Delta,\ C_3,\ k,\ m,\ u_\rho,\ v_\rho,\ b_\rho,\ w_\rho.
$$

The hypotheses needed by `UpperPlace` are available from the `LogRatioUpperBound` assumptions: $2\le m$, $m$ even, $2\le k$, $m\le k$, $1\le \Delta$, $1\le C_3$, the relevant `PlaceData`, and the separation condition on $u_\rho$. This yields positivity of

$$
\operatorname{dimVN}(u_\rho,k)
\quad\text{and}\quad
\operatorname{dTau}\bigl(k,m,\operatorname{rowPar}(k,v_\rho,b_\rho)\bigr),
$$

together with the upper-place logarithmic estimate

$$
\log\!\left(4\,\operatorname{dTau}\bigl(k,m,\operatorname{rowPar}(k,v_\rho,b_\rho)\bigr)
\prod_{\text{factors}}\right)
-\log(\operatorname{dimVN}(u_\rho,k))
\le km\bigl(\log C_3+5\log(2k)+5x^\varepsilon+10\bigr).
$$

Next the proof bounds the three contributions to $\log(D_{\star}/d_{\star})$.

First, from the product formula for `massr` in terms of `massk`, the absolute-value bounds on `Lval M`, D2, and D3, it shows that for every

$$
M\in [k+1,\,k-1+m+1)
$$

the corresponding factor

$$
\frac{\bigl(((M-1)!)\,(v_E/\pi)^M\bigr)^f}{\sqrt{(2v_E)^f}}\,Lval(M)
$$

is positive and has logarithm at most

$$
f\bigl(2k\log(2k)+2kx^\varepsilon+2\bigr).
$$

Here D2 is applied because $M\ge 2$, and D3 is applied because $M-1\le 2k$. The interval contains at most $m$ indices. Summing and using $k\ge 1$ gives

$$
\log(\text{massr})-\log(\text{massk})
\le fkm\bigl(2\log(2k)+2x^\varepsilon+2\bigr).
$$

Second, taking logarithms in the inequality

$$
\frac{\text{Isig}}{\text{Ipi}}
\le 2^{2f}(g_1g_2)^{fm(2k+m-1)/2},
$$

and using $\log 2<1$, $\log g_1\le C_0L$, $\log g_2\le C_0L$, and $m-1\le k$, gives

$$
\log(\text{Isig})-\log(\text{Ipi})
\le fkm\bigl(2+3C_0x^\varepsilon\bigr).
$$

Third, for each $\rho<f$, the hypotheses giving positivity and the upper bound for `dsig ρ` combine with the upper-place estimate. Taking logarithms and subtracting $\log(\operatorname{dimVN}(u_\rho,k))$ yields

$$
\log(\text{dsig}_\rho)-\log(\operatorname{dimVN}(u_\rho,k))
\le km\bigl(\log C_3+5\log(2k)+5x^\varepsilon+10\bigr).
$$

Summing over $\rho<f$ gives the same bound multiplied by $f$.

The relevant products are positive, so the product formulas for $D_{\star}$ and $d_{\star}$ allow the logarithm of the quotient to be split as

$$
\log(D_{\star}/d_{\star})
=
\bigl(\log(\text{massr})-\log(\text{massk})\bigr)
+
\bigl(\log(\text{Isig})-\log(\text{Ipi})\bigr)
+
\sum_{\rho<f}\bigl(\log(\text{dsig}_\rho)-\log(\operatorname{dimVN}(u_\rho,k))\bigr).
$$

Adding the three estimates gives

$$
\log(D_{\star}/d_{\star})
\le fkm\bigl(7\log(2k)+7x^\varepsilon+14+3C_0x^\varepsilon+\log C_3\bigr).
$$

Using $\log(2k)\le 1+C_0x^\varepsilon/\varepsilon$, $x^\varepsilon\ge 1$, and $\log C_3\le (\log C_3)x^\varepsilon$, the bracketed expression is at most

$$
C\,x^\varepsilon.
$$

Therefore

$$
\log(D_{\star}/d_{\star})
\le (fk)\,(C\,m\,x^\varepsilon).
$$

Since $fk>0$, dividing by $fk$ gives

$$
\frac{1}{fk}\log(D_{\star}/d_{\star})
\le C\,m\,x^\varepsilon,
$$

which is exactly the required inequality for the chosen constant $C$.
