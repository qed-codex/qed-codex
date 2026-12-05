---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/LogRatioLowerBoundOfLogVandermondeGap.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.hasSum_inv_succ_sq", "Formalism.LogVandermondeBounds.StandardLattice.zetaR_nonneg_le_two", "Formalism.LogVandermondeBounds.StandardLattice.log_zetaR_le_one", "Formalism.LogVandermondeBounds.StandardLattice.sum_log_factorial", "Formalism.LogVandermondeBounds.StandardLattice.log_dimVN", "Formalism.LogVandermondeBounds.StandardLattice.place_bound", "Formalism.LogVandermondeBounds.StandardLattice.logRatioLowerBound_of_logVandermondeGap"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "732dbfd24626239c16ece3152251c3cfcea1ed458cce01ac0e51f7b316588e94", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.LogVandermondeBounds.StandardLattice` and opens `Finset`. There are no ambient variables, section variables, or typeclass assumptions. All numerical objects are the concrete types $\mathbb N$, $\mathbb R$, and functions $\mathbb N\to\mathbb R$; these are ordinary types, not universe-polymorphic variables. Finite sums are over `range` and `Ico`. The module itself contains only lemmas/theorems, not definitions, structures, classes, or instances, so none of its declarations is marked noncomputable. Some referenced objects such as `zetaR`, `dimVN`, and `rowPar` are noncomputable definitions, but this module only states properties about them.

D1. `Formalism.LogVandermondeBounds.StandardLattice.hasSum_inv_succ_sq` (theorem)

Statement: The series

$$
\sum_{n=0}^{\infty}\frac{1}{((n:\mathbb R)+1)^2}
$$

has sum $\frac{\pi^2}{6}$, in the `HasSum` sense.

Proof: It starts from the standard Mathlib identity for $\sum_{n\ge0}1/n^2=\pi^2/6$, called `hasSum_zeta_two`, and uses the index-shifting lemma `hasSum_nat_add_iff' 1` to shift the index by $1$. A final simplification gives the stated shifted series.

D2. `Formalism.LogVandermondeBounds.StandardLattice.zetaR_nonneg_le_two` (theorem)

Statement: For every natural number $M$ with $2\le M$,

$$
0\le \operatorname{zetaR}(M)\quad\text{and}\quad \operatorname{zetaR}(M)\le 2.
$$

Here $\operatorname{zetaR}(M)=\sum_{n=0}^{\infty}1/((n:\mathbb R)+1)^M$, as in the reference material.

Proof: For every $n$, the term $1/((n:\mathbb R)+1)^M$ is nonnegative. Since $(n:\mathbb R)+1\ge1$ and $M\ge2$,

$$
\frac1{((n:\mathbb R)+1)^M}\le \frac1{((n:\mathbb R)+1)^2}.
$$

Thus D1 gives summability of the comparison series and hence summability of the `zetaR` series. Nonnegativity of the sum follows from nonnegativity of every term. The inequality $\operatorname{zetaR}(M)\le \pi^2/6$ follows from the comparison test for `HasSum`. Finally $\pi^2/6\le2$ is obtained from positivity of $\pi$ and the standard upper bound `Real.pi_lt_d2` by elementary arithmetic.

D3. `Formalism.LogVandermondeBounds.StandardLattice.log_zetaR_le_one` (theorem)

Statement: For every natural number $M$ with $2\le M$,

$$
\log(\operatorname{zetaR}(M))\le 1.
$$

Proof: Apply D2 to get $0\le \operatorname{zetaR}(M)\le2$. If $\operatorname{zetaR}(M)=0$, then $\log 0=0\le1$. Otherwise $\operatorname{zetaR}(M)>0$, so monotonicity of the logarithm gives

$$
\log(\operatorname{zetaR}(M))\le \log 2.
$$

The standard inequality $\log t\le t-1$ for $t>0$, applied to $t=2$, gives $\log2\le1$. Hence the result.

D4. `Formalism.LogVandermondeBounds.StandardLattice.sum_log_factorial` (theorem)

Statement: For natural numbers $k,r$ with $k\le r$,

$$
\sum_{M\in \operatorname{Ico}(k+1,r+1)} \log\bigl(((M-1)!)_{\mathbb R}\bigr)
+
\sum_{i\in \operatorname{range} k} \log\bigl((i!)_{\mathbb R}\bigr)
=
\sum_{i\in \operatorname{range} r} \log\bigl((i!)_{\mathbb R}\bigr).
$$

Here each factorial is cast to a real number.

Proof: The proof is by induction on $r$ using $k\le r$. In the base case $r=k$, the first sum is empty and the two remaining sums are the same. In the successor step, from $r$ to $r+1$, the left-hand first sum is extended by the term with $M=r+1$, namely $\log(r!)$, and the right-hand sum over `range` is extended by the same term $\log(r!)$. The induction hypothesis and ring simplification finish the identity.

D5. `Formalism.LogVandermondeBounds.StandardLattice.log_dimVN` (theorem)

Statement: For every sequence $x:\mathbb N\to\mathbb R$ and every $N\in\mathbb N$, if

$$
0<\operatorname{vandN}(x,N),
$$

then

$$
0<\operatorname{dimVN}(x,N)
$$

and

$$
\log(\operatorname{dimVN}(x,N))
=
\log(\operatorname{vandN}(x,N))
-
\sum_{i\in \operatorname{range}N}\log\bigl((i!)_{\mathbb R}\bigr).
$$

Proof: Let

$$
F=\prod_{i\in \operatorname{range}N}(i!)_{\mathbb R}.
$$

Every factorial is positive, so $F>0$. Since $\operatorname{dimVN}(x,N)=\operatorname{vandN}(x,N)/F$ and $\operatorname{vandN}(x,N)>0$, the quotient is positive. Taking logarithms,

$$
\log(\operatorname{dimVN}(x,N))
=
\log(\operatorname{vandN}(x,N))-\log F.
$$

Using the logarithm of a product and positivity of each factorial gives $\log F=\sum_{i<N}\log((i!)_{\mathbb R})$.

D6. `Formalism.LogVandermondeBounds.StandardLattice.place_bound` (theorem)

Statement: Assume `VandPlace`. Let $\varepsilon,x,C_0\in\mathbb R$ with

$$
0<\varepsilon,\qquad 1\le x,\qquad 0\le C_0.
$$

Let $k,m\in\mathbb N$, $\Delta\in\mathbb R$, and $u,v,b,w:\mathbb N\to\mathbb R$. Assume

$$
2\le k,\qquad 1\le m,\qquad 1\le \Delta,\qquad (k:\mathbb R)\le x^{C_0},
$$

and assume

$$
\operatorname{PlaceData}\bigl(x,\Delta,x\exp(x^\varepsilon),\exp(x^\varepsilon),k,m,u,v,b,w\bigr).
$$

Then

$$
0<\operatorname{vandN}(u,k),
$$

$$
0<\operatorname{vandN}(\operatorname{rowPar}(k,v,b),k-1+m),
$$

$$
\forall j,\ j<m\implies 0<w(j),
$$

and

$$
(k:\mathbb R)\sum_{j\in\operatorname{range}m}\log(w(j))
\le
\log\bigl(\operatorname{vandN}(\operatorname{rowPar}(k,v,b),k-1+m)\bigr)
-\log\bigl(\operatorname{vandN}(u,k)\bigr)
+
k\,x^\varepsilon\left(20+\frac{2+2C_0}{\varepsilon}\right)
+
2m\,x^\varepsilon.
$$

Proof: The hypothesis `VandPlace` is applied to $\varepsilon,x,k,m,\Delta,u,v,b,w$ and the given `PlaceData` hypothesis. This directly supplies the two Vandermonde positivity facts and the gap inequality

$$
((k:\mathbb R)-1)\sum_{j<m}\log(b(j))
-2k\log(8x\exp(x^\varepsilon))
-2k(1+\log k)
\le
\log\operatorname{vandN}(\operatorname{rowPar}(k,v,b),k-1+m)
-\log\operatorname{vandN}(u,k).
$$

From the `PlaceData` hypothesis one uses its last four fields: bounds relating $b$ and $w$, monotonicity/step conditions on $b$, the lower bound $k(4\Delta)\le b(0)/x$, and the upper bound $w(m-1)\le2\exp(x^\varepsilon)$.

Set $L=x^\varepsilon$. The proof establishes $x>0$, $L\ge1$, $k>0$, $k\ge2$, the estimates

$$
\log x\le \frac{L}{\varepsilon},\qquad
\log k\le C_0\frac{L}{\varepsilon},\qquad
\log(8x\exp L)\le 7+\frac{L}{\varepsilon}+L,\qquad
\log2\le1.
$$

Since $k\ge2$ and $\Delta\ge1$, $k(4\Delta)\ge8$, and the bound $k(4\Delta)\le b(0)/x$ gives $b(0)\ge8x$, hence $b(0)\ge1$. The step conditions on $b$ show $b(0)\le b(j)$ for $j<m$, so all relevant $b(j)$ are positive. Then the bounds relating $w$ and $b$ show all $w(j)$ are positive. The same bounds show $w$ is nondecreasing on $j<m$, and the top bound gives $w(j)\le2\exp L$ for $j<m$. Consequently

$$
\log(b(j))\le1+L
$$

for $j<m$, and

$$
\sum_{j<m}\log(b(j))\le m(1+L).
$$

Also, a telescoping argument using $w(j)<b(j+1)$ for $j+1<m$ gives

$$
\sum_{j<m}(\log w(j)-\log b(j))
\le \log w(m-1)-\log b(0)
\le1+L.
$$

Writing

$$
\sum_{j<m}\log w(j)
=
\sum_{j<m}\log b(j)
+
\sum_{j<m}(\log w(j)-\log b(j)),
$$

combining with the `VandPlace` gap inequality and the estimates above yields the stated final inequality.

D7. `Formalism.LogVandermondeBounds.StandardLattice.logRatioLowerBound_of_logVandermondeGap` (theorem)

Statement: If `VandPlace` holds, then `LogRatioLowerBound` holds. Thus the theorem has one explicit hypothesis, a proof of `VandPlace`, and its conclusion is the proposition `LogRatioLowerBound`.

Proof: The proof unfolds `LogRatioLowerBound`. Let $\varepsilon,C_0\in\mathbb R$ satisfy

$$
0<\varepsilon,\qquad \varepsilon<\frac1{52},\qquad 0\le C_0.
$$

The condition $\varepsilon<1/52$ is not used later. Choose

$$
C=30+\frac{2+2C_0}{\varepsilon}.
$$

Now take $x\ge1$, set

$$
L=x^\varepsilon,\qquad B=\exp L,\qquad a=xB,
$$

and consider arbitrary data

$$
f,m,k,\ v_E,\Delta,g_1,g_2,\ u,v,b,w,\ D^\star,d^\star,\operatorname{mass}_k,\operatorname{mass}_r,\operatorname{Isig},\operatorname{Ipi},\operatorname{Lval}
$$

satisfying the hypotheses listed in the definition of `LogRatioLowerBound`. In particular, for each $\rho<f$ there is a `PlaceData` instance for $u(\rho),v(\rho),b(\rho),w(\rho)$.

The proof proceeds as follows.

1. For each $\rho<f$, apply D6 (`place_bound`) to the `PlaceData` instance for $(u(\rho),v(\rho),b(\rho),w(\rho))$. Let

$$
K=\frac{2+2C_0}{\varepsilon}.
$$

This gives positivity of the relevant Vandermonde determinants, positivity of each $w(\rho,j)$, and the inequality

$$
k\sum_{j<m}\log(w(\rho,j))
\le
\log\operatorname{vandN}(\operatorname{rowPar}(k,v(\rho),b(\rho)),k-1+m)
-\log\operatorname{vandN}(u(\rho),k)
+
kL(20+K)+2mL.
$$

Summing over $\rho<f$ gives a global upper bound for

$$
T=\sum_{\rho<f}\sum_{j<m}\log(w(\rho,j)).
$$

2. One records the basic positivity and size estimates for $v_E$:

$$
v_E>0,\qquad \ell:=\log\left(\frac{v_E}{\pi}\right)\ge0,\qquad \ell\le L,
$$

and also $\log(2v_E)\le1+L$, $\log2\le1$, and $\log(2/3)\ge-1/2$.

3. For each

$$
M\in\operatorname{Ico}(k+1,k-1+m+1),
$$

the hypothesis on $\operatorname{Lval}(M)$ gives

$$
0<\operatorname{Lval}(M),\qquad
|\log\operatorname{Lval}(M)|\le f\log(\operatorname{zetaR}(M)).
$$

Using D3, $\log(\operatorname{zetaR}(M))\le1$, so $\log\operatorname{Lval}(M)\ge -f$. The proof also shows each product

$$
\bigl((M-1)!\bigr)_{\mathbb R}\left(\frac{v_E}{\pi}\right)^M
$$

is positive, and the logarithm of the corresponding term appearing in the definition of $\operatorname{mass}_r$ is

$$
f\log\bigl(((M-1)!)_{\mathbb R}\bigr)
+
fM\ell-\frac f2\log(2v_E)
+
\log\operatorname{Lval}(M).
$$

Since $M\ge k$, $\ell\ge0$, and $\log(2v_E)\le1+L$, each such term is bounded below by

$$
f k\ell-\frac f2(1+L)-f.
$$

There are $m-1$ such $M$, so

$$
(m-1)\left(f k\ell-\frac f2(1+L)-f\right)
\le
\sum_{M}\left(fM\ell-\frac f2\log(2v_E)+\log\operatorname{Lval}(M)\right).
$$

4. Taking logarithms in the hypothesis defining $\operatorname{mass}_r$, and using positivity of all factors, gives an expression for $\log\operatorname{mass}_r$ involving

$$
f\sum_M\log\bigl(((M-1)!)_{\mathbb R}\bigr)
$$

and the sum just bounded. D4 (`sum_log_factorial`), applied with $k$ and $r=k-1+m$, is used to combine the factorial sums with the factorial sums that will arise from `dimVN`.

5. For each $\rho<f$, D5 (`log_dimVN`) is applied to both

$$
\operatorname{rowPar}(k,v(\rho),b(\rho)),\quad k-1+m
$$

and

$$
u(\rho),\quad k,
$$

using the positivity obtained from D6. Taking logarithms of the hypothesis

$$
\left(\frac23\right)^f\operatorname{mass}_r\operatorname{Isig}
\prod_{\rho<f}\operatorname{dimVN}(\operatorname{rowPar}(k,v(\rho),b(\rho)),k-1+m)
\le D^\star
$$

and of the defining equality for $d^\star$ gives lower bounds for $\log D^\star$ and an exact formula for $\log d^\star$. Subtracting these expressions, the factorial terms cancel by D4, leaving a lower bound for

$$
\log\left(\frac{D^\star}{d^\star}\right)
$$

in terms of

$$
f\log(2/3),\quad
\log\operatorname{mass}_r-\log\operatorname{mass}_k,\quad
\log\operatorname{Isig}-\log\operatorname{Ipi},
$$

and the sum over $\rho$ of the Vandermonde gap terms.

6. The hypothesis `hidx` is converted into a lower bound

$$
\log\operatorname{Isig}-\log\operatorname{Ipi}
\ge
-2f\log2+fkm(\log g_1+\log g_2),
$$

using $\log(2/3)$ and dropping the nonnegative extra term coming from $m(m-1)/2$.

7. Combining the bound from step 5, the lower bound for the $\operatorname{mass}_r$ sum from step 3, and the bound on $\log\operatorname{Isig}-\log\operatorname{Ipi}$ from step 6, one uses the summed place-bound inequality from step 1 to bound the Vandermonde gap sum below by

$$
kT-f\bigl(kL(20+K)+2mL\bigr).
$$

Elementary inequalities including $\ell\le L$, $m\le m^2$, $L\ge1$, $kL\ge1$, $\log2\le1$, $\log(2/3)\ge-1/2$, and $K\ge0$ absorb lower-order terms and yield

$$
\log\left(\frac{D^\star}{d^\star}\right)
\ge
kT+fkm\ell+fkm(\log g_1+\log g_2)
-
(30+K)\bigl(fkL+fm^2L\bigr).
$$

8. Finally, use

$$
\log\left(w(\rho,j)\frac{v_E}{\pi}\right)
=
\log(w(\rho,j))+\ell.
$$

The left-hand side of the desired inequality becomes

$$
\frac1f T+m\ell+m(\log g_1+\log g_2)
-
C\left(L+\frac{m^2L}{k}\right).
$$

Multiplying by $fk>0$, substituting $C=30+K$, and applying the lower bound from step 7 gives exactly the required inequality

$$
\sum_{j<m}\frac1f\sum_{\rho<f}\log\left(w(\rho,j)\frac{v_E}{\pi}\right)
+m(\log g_1+\log g_2)
-
C\left(L+\frac{m^2L}{k}\right)
\le
\frac1{fk}\log\left(\frac{D^\star}{d^\star}\right).
$$

This completes the proof.
