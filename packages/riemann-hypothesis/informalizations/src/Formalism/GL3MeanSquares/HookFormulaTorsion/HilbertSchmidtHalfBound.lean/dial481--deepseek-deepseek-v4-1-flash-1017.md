---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/HilbertSchmidtHalfBound.lean"
declarations: ["Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.t2vol", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.cumU", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.alphaT", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.hsHalf", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.normSymm", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.qLower", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.qUpper", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.tailRay", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.natIneq", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.zBound", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsumA", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsumB", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsums", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.sinhMid", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.sinhAll", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.yBound", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.bb", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.cc", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.inner", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.countFree", "Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.nCard", "Formalism.HermitianLattices.CumulantEstimateDefs.hecke_character_sums", "Formalism.HermitianLattices.CumulantEstimateDefs.volume_eq_siegel_mass", "Formalism.HermitianLattices.CumulantEstimateDefs.quadratic_form_lower_bound", "Formalism.HermitianLattices.CumulantEstimateDefs.quadratic_form_upper_bound", "Formalism.HermitianLattices.CumulantEstimateDefs.cumulant_upper_bound", "Formalism.HermitianLattices.CumulantEstimateDefs.hyperbolic_sine_bound", "Formalism.HermitianLattices.CumulantEstimateDefs.height_parameter_bound", "Formalism.HermitianLattices.CumulantEstimateDefs.exponent_alpha_bound", "Formalism.HermitianLattices.CumulantEstimateDefs.tail_along_ray_bound", "Formalism.HermitianLattices.CumulantEstimateDefs.partition_function_bound", "Formalism.HermitianLattices.CumulantEstimateDefs.hilbert_schmidt_half_bound", "Formalism.HermitianLattices.CumulantEstimateDefs.lattice_rank_cardinality"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "08f400e6412f87551c93499dc32d1b2c7cfb248f0ae0675b545bbe4b63681e99", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 37, "undecided": 1, "verified": 33, "wrong": 3}
---

# Setting

The declarations D1–D25 are in the namespace  
`Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates`.  
The declarations D26–D37 are in the parent namespace  
`Formalism.HermitianLattices.CumulantEstimateDefs`.

There are no ambient variables or global assumptions. The module uses the standard finite-sum notation, matrices over a finite index type, complex norms, the standard additive character of `ZMod`, the real functions $e^x$, $\log x$, $\sinh x$, $\cosh x$, integrals over $(t_0,\infty)$, and cardinalities of finite types and finite sets. In D19 the field type is a type in `Type` (universe 0). The definitions `bb` and `cc` are computable; no declaration is marked noncomputable. For a matrix $X$, $X_{ij}$ denotes its $(i,j)$-entry. The symbol $\delta_{ij}$ denotes the Kronecker delta: $1$ when $i=j$, and $0$ otherwise.

---

## D1. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.t2vol`

This theorem has type `VolumeDependsOnSumOfRecurrence`.

The proof unfolds that proposition. It fixes functions $\mathrm{vol}:\mathbb N^2\to\mathbb R$ and $\rho:\mathbb N\to\mathbb R$, assumes the two recurrence relations for $\mathrm{vol}$, fixes $P,Q$ with $2\le P$, and proves $\mathrm{vol}(P,Q)=\mathrm{vol}(P+Q,0)$. It inducts on $Q$, generalizing $P$. The case $Q=0$ is immediate. In the successor step it applies the second recurrence to pass from $Q$ to $Q+1$, applies the induction hypothesis, and then applies the first recurrence with arguments $P+Q$ and $0$. The needed arithmetic side conditions are discharged by natural-number inequalities.

---

## D2. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.cumU`

This theorem has type `CumulantUpperBound`.

The proof unfolds that proposition. It fixes a finite type $\iota$, functions $P,y:\iota\to\mathbb R$, and assumes $P_j\ge0$, $\sum_j P_j=1$, $\sum_j P_j y_j=0$, and $|y_j|\le1$ for all $j$. It sets $S=\sum_j P_j e^{y_j}$. Since $|y_j|\le1$, one has $e^{y_j}\ge e^{-1}$, and using $\sum_j P_j=1$ this gives $S>0$. Under $|y_j|\le1$, the exponential Taylor remainder bound gives $e^{y_j}\le1+y_j+y_j^2$. Multiplying by $P_j$, summing, and using the mean-zero and total-mass hypotheses gives

$$
S\le 1+0+\sum_j P_j y_j^2.
$$

Finally $\log S\le S-1$, so

$$
\log S\le \sum_j P_j y_j^2.
$$

---

## D3. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.alphaT`

This theorem has type `DecayExponentLowerBound`.

The proof unfolds that proposition, fixes $C\ge0$, and chooses

$$
A_1=3,\qquad A_2=2C+2.
$$

For $C_1\ge A_1$, $C_2\ge A_2$, $p,q\ge1$, $0<\varepsilon_0<1/2$, and

$$
C_1(2pq)\log(2pq)\le Q_0,
$$

it sets

$$
\varepsilon=\frac{\varepsilon_0}{C_2pq}.
$$

Using $\log 2>0.693\ldots$, it obtains $\log(2pq)>2/3$. Together with $C_1\ge3$, this yields $Q_0\ge4pq$. It also uses $p+q\le2pq$, $C_2>0$, and the resulting estimates

$$
C\varepsilon\le \frac14,\qquad
C\varepsilon Q_0\le \frac{Q_0}{4},\qquad
2(p+q)\varepsilon\le \frac{Q_0}{4}.
$$

These imply

$$
\frac{Q_0}{2}\le (1-C\varepsilon)Q_0-2(p+q)\varepsilon.
$$

The second required inequality $(2pq)\le Q_0/2$ follows from $Q_0\ge4pq$.

---

## D4. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.hsHalf`

This theorem has type `HilbertSchmidtHalfBound`.

It proves that for a natural number $d$ and a complex $d\times d$ matrix $A$, if $A-\frac12 I$ is positive semidefinite, then

$$
\frac d4\le \sum_{i=1}^d\sum_{j=1}^d \|A_{ij}\|^2.
$$

For each diagonal index $i$, positive semidefiniteness gives $\operatorname{Re}(A_{ii}-1/2)\ge0$, hence $\operatorname{Re}(A_{ii})\ge1/2$. Therefore $\|A_{ii}\|\ge1/2$, so $\|A_{ii}\|^2\ge1/4$. Summing over $i$ gives

$$
\frac d4\le \sum_i \|A_{ii}\|^2.
$$

For each $i$, the diagonal term is one summand in the nonnegative row sum $\sum_j\|A_{ij}\|^2$, so

$$
\sum_i\|A_{ii}\|^2\le \sum_i\sum_j\|A_{ij}\|^2.
$$

Combining the inequalities proves the result.

---

## D5. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.halfSum`

Let $N:\mathbb N$, let $\mathrm{sg}:\operatorname{Fin}N\to\operatorname{Bool}$, and let $f:\operatorname{Fin}N\to\operatorname{Fin}N\to\mathbb R$. Assume

$$
f(a,b)=f(b,a)
$$

for all $a,b$, and

$$
\mathrm{sg}(a)=\mathrm{sg}(b)\implies f(a,b)=0.
$$

Then

$$
\sum_{a}\sum_{b} f(a,b)
=
2\sum_{a}\sum_{\substack{b\in\operatorname{Fin}N\\ b<a,\ \mathrm{sg}(a)\ne\mathrm{sg}(b)}} f(a,b).
$$

The proof splits $f(a,b)$ into its lower-triangular, upper-triangular, and diagonal parts. The diagonal vanishes because equal signs force zero. Symmetry of $f$ and swapping the order of summation make the upper-triangular double sum equal to the lower-triangular one. In the lower-triangular sum, terms with equal signs vanish, leaving exactly the filtered sum.

---

## D6. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.normSymm`

Let $N:\mathbb N$, let $X$ be a complex $\operatorname{Fin}N\times\operatorname{Fin}N$ matrix, assume $X$ is Hermitian, and let $a,b\in\operatorname{Fin}N$. Then

$$
\|X_{ab}\|^2=\|X_{ba}\|^2.
$$

The proof uses the Hermitian relation $X_{ba}=\overline{X_{ab}}$ and the fact that the complex norm is unchanged by conjugation.

---

## D7. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.qLower`

This theorem has type `QuadraticFormLowerBound`.

The proof unfolds that proposition. For $N$, $\lambda:\operatorname{Fin}N\to\mathbb R$, $\mathrm{sg}:\operatorname{Fin}N\to\operatorname{Bool}$, a complex matrix $X$, and $h_0:\mathbb R$, it assumes $X$ is Hermitian, $X_{ab}=0$ whenever $\mathrm{sg}(a)=\mathrm{sg}(b)$, and $h_0\le\lambda_b-\lambda_a$ whenever $b<a$ and the signs differ. It applies D5 to $f(a,b)=\|X_{ab}\|^2$, using D6 for symmetry and the zero-on-equal-signs hypothesis. This rewrites

$$
h_0\frac{\sum_{a,b}\|X_{ab}\|^2}{2}
$$

as a sum over filtered pairs with $b<a$ and different signs. For each such pair,

$$
h_0\le \lambda_b-\lambda_a+(\operatorname{val}(a)-\operatorname{val}(b)),
$$

because $b<a$ implies $\operatorname{val}(b)<\operatorname{val}(a)$. Multiplying by the nonnegative factor $\|X_{ab}\|^2$ and summing proves the lower bound.

---

## D8. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.qUpper`

This theorem has type `QuadraticFormUpperBound`.

The proof unfolds that proposition. For $N$, $\lambda$, $\mathrm{sg}$, $X$, and $\lambda_{\mathrm{abs}}:\mathbb R$, it assumes $X$ is Hermitian, $X_{ab}=0$ whenever the signs agree, and $|\lambda_a-\lambda_b|\le\lambda_{\mathrm{abs}}$ for all $a,b$. As in D7, it applies D5 to $f(a,b)=\|X_{ab}\|^2$. For each filtered pair with $b<a$ and different signs, one has

$$
\lambda_b-\lambda_a\le|\lambda_a-\lambda_b|\le\lambda_{\mathrm{abs}},
$$

and also $\operatorname{val}(a)-\operatorname{val}(b)\le\operatorname{val}(a)<N$. Hence

$$
\lambda_b-\lambda_a+(\operatorname{val}(a)-\operatorname{val}(b))
\le \lambda_{\mathrm{abs}}+N.
$$

Multiplying by $\|X_{ab}\|^2$ and summing over the filtered pairs gives the upper bound.

---

## D9. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.tailRay`

This theorem has type `TailAlongRay`.

The proof unfolds that proposition. It fixes $n:\mathbb N$ and $t_0,\alpha,Q_0:\mathbb R$, and assumes $1\le n$, $0<t_0$, $n\le\alpha$, and $Q_0/2\le\alpha$. Write $n=m+1$. The goal is to prove that

$$
t\mapsto t^m e^{-\alpha t/t_0}
$$

is integrable on $(t_0,\infty)$ and that

$$
\int_{t_0}^{\infty} t^m e^{-\alpha t/t_0}\,dt
\le t_0^{m+1}e^{-Q_0/2}.
$$

For $t>t_0$, put $s=t/t_0\ge1$. The proof uses

$$
s^m\le e^{m(s-1)}
$$

and

$$
m(s-1)-\alpha s\le (1-\alpha)-s,
$$

which follows from $m+1\le\alpha$. Thus

$$
t^m e^{-\alpha t/t_0}
\le t_0^m e^{1-\alpha}e^{-t/t_0}.
$$

The right-hand side is integrable on $(t_0,\infty)$ because it is a constant times an exponential with negative coefficient, giving integrability by domination. Integrating the majorant gives

$$
\int_{t_0}^{\infty} t_0^m e^{1-\alpha}e^{-t/t_0}\,dt
= t_0^{m+1}e^{-\alpha}
\le t_0^{m+1}e^{-Q_0/2},
$$

using $Q_0/2\le\alpha$.

---

## D10. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.natIneq`

Let $p,q:\mathbb N$, assume $1\le p$, $1\le q$, and assume it is not the case that both $p=1$ and $q=1$. Then

$$
p+q+1\le 2pq.
$$

If $2\le p$, then $p\le pq$ and $2q\le pq$, so the inequality follows by arithmetic. If $p<2$, then $p=1$; the exceptional case $p=q=1$ is excluded, so $q\ge2$, and $p+q+1=q+2\le2q=2pq$.

---

## D11. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.zBound`

This theorem has type `PartitionFunctionBound`.

The proof unfolds that proposition. For $C'\ge0$, it chooses $A=8C'+1$. Given $C''\ge A$, $p,q\ge1$, and $\varepsilon_0$ with

$$
e^{-(p+q)}\le\varepsilon_0<1/2,
$$

it defines

$$
\delta=\frac{C'\varepsilon_0}{C''pq}.
$$

Since $C''\ge8C'+1$, one gets $8C'/C''\le1$, hence

$$
pq\,\delta=\frac{C'\varepsilon_0}{C''}\le\frac{\varepsilon_0}{8}.
$$

Thus $0\le\delta\le\varepsilon_0/8<1$, proving the first required inequality. Let

$$
Y=(1-\delta)^{pq}.
$$

The Bernoulli inequality gives

$$
Y\ge1-pq\,\delta\ge1-\varepsilon_0/8,
$$

and also $0<Y\le1$. Put $U=(1-\varepsilon_0)^{-1}$ and $V=Y^{-1}$. The identity

$$
U-V=UV\bigl(Y-(1-\varepsilon_0)\bigr)
$$

holds. Since $Y\ge1-\varepsilon_0/8$, the last factor is at least $7\varepsilon_0/8$, and since $U,V\ge1$, one gets $U-V\ge7\varepsilon_0/8$. If $p,q$ are not both $1$, D10 gives $p+q+1\le2pq$, so

$$
e^{-2pq}\le e^{-(p+q+1)}
=e^{-(p+q)}e^{-1}
\le\varepsilon_0/2,
$$

and hence $V+e^{-2pq}\le U$. If $p=q=1$, then $\varepsilon_0\ge e^{-2}$ and also $\varepsilon_0\ge1/8$; using $U\ge8/7$ and the previous lower bound for $U-V$ gives $U-V\ge\varepsilon_0\ge e^{-2}$, so again $V+e^{-2pq}\le U$. Rewriting $V$ as $\bigl((1-\delta)^{-1}\bigr)^{pq}$ proves the second required inequality.

---

## D12. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsumA`

Let $n:\mathbb N$ with $n\ne0$, and let $t\in\mathbb Z/n\mathbb Z$. Let $\chi_n$ denote the standard additive character of $\mathbb Z/n\mathbb Z$, regarded as complex-valued. Then

$$
\sum_{b\in\mathbb Z/n\mathbb Z}\chi_n(bt)
=
\begin{cases}
n,& t=0,\\
0,& t\ne0.
\end{cases}
$$

The proof uses the standard sum-shift formula for the standard additive character and the fact that this character is primitive. It splits on whether $t=0$ and simplifies using the cardinality of $\mathbb Z/n\mathbb Z$.

---

## D13. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsumB`

Let $p:\mathbb N$ be prime, and let $t\in\mathbb Z/p\mathbb Z$. Let $\chi_p$ denote the standard additive character of $\mathbb Z/p\mathbb Z$. Then

$$
\sum_{c\in(\mathbb Z/p\mathbb Z)^\times}\chi_p(ct)
=
\begin{cases}
p-1,& t=0,\\
-1,& t\ne0.
\end{cases}
$$

The proof identifies the units of $\mathbb Z/p\mathbb Z$ with the nonzero elements, rewrites the sum over units as a sum over all nonzero residues, and applies D12. It then evaluates the zero-multiplication case and splits on $t$, finishing by ring arithmetic.

---

## D14. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsums`

This theorem has type `SW_hecke_charsums`.

The proof unfolds that proposition and supplies exactly the conjunction of D12 and D13: the first component is the character sum over all residues modulo $n$, and the second component is the character sum over the units modulo a prime $p$.

---

## D15. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.factIneq`

For every $n:\mathbb N$,

$$
6^n n! \le (2n+1)!.
$$

The proof is by induction on $n$. The base case is immediate. In the successor step, rewrite $6^{n+1}(n+1)!$ as $6(n+1)(6^n n!)$ and apply the induction hypothesis. It remains to check

$$
6(n+1)\le (2n+3)(2n+2),
$$

which is elementary. Multiplying by the nonnegative factorial factor proves the successor case.

---

## D16. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.sinhMid`

For every real $x>0$,

$$
\sinh x\le x\exp(x^2/6).
$$

The proof compares the power series for $\sinh x$ with the series for $x\exp(x^2/6)$. The $n$-th $\sinh$ term is

$$
\frac{x^{2n+1}}{(2n+1)!},
$$

while the corresponding term from $x\exp(x^2/6)$ is

$$
x\frac{(x^2/6)^n}{n!}
=
\frac{x^{2n+1}}{6^n n!}.
$$

The termwise comparison follows from D15, which gives $6^n n!\le(2n+1)!$. Summing the termwise inequality via the summability of the two series gives the result.

---

## D17. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.sinhAll`

This theorem has type `SinhBounds`.

For every real $x>0$, it proves

$$
x\le\sinh x,\qquad
\sinh x\le x\exp(x^2/6),\qquad
\sinh x\le x\exp x.
$$

The lower bound follows from the power series for $\sinh x$: the $n=0$ term is $x$, and all other terms are nonnegative. The middle inequality is D16. For the upper bound, compare the $\sinh$ series termwise with the series for $x\cosh x$; the needed term inequality follows from $(2n)!\le(2n+1)!$. Thus $\sinh x\le x\cosh x$. Finally, $\cosh x\le\exp x$ because $\cosh x=(e^x+e^{-x})/2$ and $e^{-x}\le e^x$ for $x>0$. Combining gives $\sinh x\le x\exp x$.

---

## D18. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.yBound`

This theorem has type `EigenvalueSumBound`.

Let $N:\mathbb N$, let $X$ be a complex $\operatorname{Fin}N\times\operatorname{Fin}N$ matrix, and assume $X$ is Hermitian. Let $\lambda_i$ be the Hermitian eigenvalues of $X$. The proof first shows

$$
\sum_i\lambda_i^2=\sum_{a,b}\|X_{ab}\|^2.
$$

One side comes from the spectral theorem: $X$ is unitarily conjugate to the diagonal matrix of its eigenvalues, so the trace of $X^*X$ is the sum of the squares of the eigenvalues. The other side uses $X_{ba}=\overline{X_{ab}}$ and computes the trace of $X^*X$ entrywise as $\sum_{a,b}\|X_{ab}\|^2$.

Then the Cauchy–Schwarz inequality is applied to the vectors

$$
a_i=\begin{cases}1,&\lambda_i\ne0,\\0,&\lambda_i=0,\end{cases}
\qquad
b_i=|\lambda_i|.
$$

This gives

$$
\sum_i|\lambda_i|
\le
\sqrt{\sum_i a_i^2}\sqrt{\sum_i b_i^2}.
$$

The first sum is the number of nonzero eigenvalues, equal to the matrix rank of $X$. The second sum is $\sum_i|\lambda_i|^2=\sum_i\lambda_i^2$, which was identified with $\sum_{a,b}\|X_{ab}\|^2$. This proves the claimed eigenvalue sum bound.

---

## D19. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.cardUni`

Let $F$ be a field in `Type` with a finite type structure, let $r:\mathbb N$, and let $\mathrm{blk}:\operatorname{Fin}r\to\mathbb N$. Consider the subtype of matrices

$$
\mathcal M
=
\left\{
A\in M_r(F):
\forall i,j,\ \mathrm{blk}(j)\le\mathrm{blk}(i)
\implies A_{ij}=\delta_{ij}
\right\}.
$$

Then

$$
\operatorname{Nat.card}(\mathcal M)
=
|F|^{\#\{(i,j)\in\operatorname{Fin}r\times\operatorname{Fin}r:
\mathrm{blk}(i)<\mathrm{blk}(j)\}}.
$$

The proof constructs an equivalence between $\mathcal M$ and arbitrary functions from the subtype of pairs $(i,j)$ with $\mathrm{blk}(i)<\mathrm{blk}(j)$ to $F$. A matrix is recovered from such a function by assigning the function value on free pairs with $\mathrm{blk}(i)<\mathrm{blk}(j)$, and assigning the forced value $\delta_{ij}$ on all other pairs. The inverse and the two inverse laws are checked by extensionality and case analysis. The cardinality of a function type is $|F|$ raised to the cardinality of its domain.

---

## D20. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.bb`

This is a computable definition. For natural numbers $k,rS,i$,

$$
\mathrm{bb}(k,rS,i)=
\begin{cases}
i,& i<rS,\\
rS,& i<rS+(k+1),\\
i-k,& \text{otherwise}.
\end{cases}
$$

There are no assumptions on the parameters.

---

## D21. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.cc`

This is a computable definition. For natural numbers $k,rS,j$,

$$
\mathrm{cc}(k,rS,j)=
\begin{cases}
j,& j<rS,\\
rS,& j<rS+(k+1),\\
j,& \text{otherwise}.
\end{cases}
$$

There are no assumptions on the parameters.

---

## D22. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.inner`

Let $k,rS,j:\mathbb N$, and assume

$$
j<rS+(k+1)+rS.
$$

Then

$$
\#\{i<rS+(k+1)+rS:\mathrm{bb}(k,rS,i)<\mathrm{bb}(k,rS,j)\}
=
\mathrm{cc}(k,rS,j).
$$

The proof shows that the filtered range on the left equals the initial range $\{0,1,\dots,\mathrm{cc}(k,rS,j)-1\}$. This is proved by extensionality: for each $i$, the inequality $\mathrm{bb}(k,rS,i)<\mathrm{bb}(k,rS,j)$ is equivalent to $i<\mathrm{cc}(k,rS,j)$, by splitting into the cases defining the piecewise functions. The cardinality of an initial range is then immediate.

---

## D23. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.total`

For all natural numbers $k,rS$,

$$
\sum_{j=0}^{rS+(k+1)+rS-1}\mathrm{cc}(k,rS,j)
=
rS(2k+1+2rS).
$$

The proof splits the range into the three consecutive blocks

$$
[0,rS),\qquad [rS,rS+(k+1)),\qquad [rS+(k+1),rS+(k+1)+rS).
$$

On the first block $\mathrm{cc}(k,rS,j)=j$; on the middle block $\mathrm{cc}(k,rS,j)=rS$; on the last block $\mathrm{cc}(k,rS,j)=j$. The middle sum is constant, and the first and last sums are arithmetic sums over initial segments. Combining the three block sums gives the stated value.

---

## D24. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.countFree`

Let $k,rS,r:\mathbb N$, and assume

$$
r=rS+(k+1)+rS.
$$

Then

$$
\#\{(i,j)\in\operatorname{Fin}r\times\operatorname{Fin}r:
\mathrm{bb}(k,rS,i_{\mathrm{val}})<\mathrm{bb}(k,rS,j_{\mathrm{val}})\}
=
rS(2k+1+2rS).
$$

The proof substitutes the expression for $r$. It rewrites the cardinality of the filtered product as a double sum counting, for each $j$, the number of $i$ satisfying the inequality. After swapping the order of summation, the inner count for a fixed $j$ is evaluated by D22 as $\mathrm{cc}(k,rS,j_{\mathrm{val}})$. Summing these values over $j$ and applying D23 gives the result.

---

## D25. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.nCard`

This theorem has type `UnipotentRadicalCard`.

The proof unfolds that proposition. It fixes a field $F$ in `Type` with a finite type structure and decidable equality, and natural numbers $k,m$ with $2\le m$ and $m$ even. Write $m=2(t+1)$. Then

$$
m/2-1=t,\qquad r=k+m-1=t+(k+1)+t.
$$

The block function appearing in the proposition is represented by $i\mapsto \mathrm{bb}(k,t,i_{\mathrm{val}})$ on $\operatorname{Fin}r$. Applying D19 to this block function shows that the number of matrices in the unipotent radical is

$$
|F|^{N},
$$

where $N$ is the number of pairs $(i,j)$ with $\mathrm{bb}(k,t,i)<\mathrm{bb}(k,t,j)$. D24 identifies

$$
N=t(2k+1+2t).
$$

The claimed dimension is

$$
\frac{r^2-(k+1)^2-2t}{2}.
$$

Using $r=t+(k+1)+t$, the identity

$$
r^2=(k+1)^2+2t(2k+1+2t)+2t
$$

shows that this dimension equals $N$. The first conjunct $r=t+(k+1)+t$ is immediate from the rewriting. This proves both the block decomposition and the cardinality formula.

---

## D26. `Formalism.HermitianLattices.CumulantEstimateDefs.hecke_character_sums`

This theorem has type `SW_hecke_charsums`. It is proved immediately by invoking D14 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsums`.

---

## D27. `Formalism.HermitianLattices.CumulantEstimateDefs.volume_eq_siegel_mass`

This theorem has type `VolumeDependsOnSumOfRecurrence`. It is proved immediately by invoking D1 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.t2vol`.

---

## D28. `Formalism.HermitianLattices.CumulantEstimateDefs.quadratic_form_lower_bound`

This theorem has type `QuadraticFormLowerBound`. It is proved immediately by invoking D7 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.qLower`.

---

## D29. `Formalism.HermitianLattices.CumulantEstimateDefs.quadratic_form_upper_bound`

This theorem has type `QuadraticFormUpperBound`. It is proved immediately by invoking D8 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.qUpper`.

---

## D30. `Formalism.HermitianLattices.CumulantEstimateDefs.cumulant_upper_bound`

This theorem has type `CumulantUpperBound`. It is proved immediately by invoking D2 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.cumU`.

---

## D31. `Formalism.HermitianLattices.CumulantEstimateDefs.hyperbolic_sine_bound`

This theorem has type `SinhBounds`. It is proved immediately by invoking D17 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.sinhAll`.

---

## D32. `Formalism.HermitianLattices.CumulantEstimateDefs.height_parameter_bound`

This theorem has type `EigenvalueSumBound`. It is proved immediately by invoking D18 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.yBound`.

---

## D33. `Formalism.HermitianLattices.CumulantEstimateDefs.exponent_alpha_bound`

This theorem has type `DecayExponentLowerBound`. It is proved immediately by invoking D3 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.alphaT`.

---

## D34. `Formalism.HermitianLattices.CumulantEstimateDefs.tail_along_ray_bound`

This theorem has type `TailAlongRay`. It is proved immediately by invoking D9 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.tailRay`.

---

## D35. `Formalism.HermitianLattices.CumulantEstimateDefs.partition_function_bound`

This theorem has type `PartitionFunctionBound`. It is proved immediately by invoking D11 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.zBound`.

---

## D36. `Formalism.HermitianLattices.CumulantEstimateDefs.hilbert_schmidt_half_bound`

This theorem has type `HilbertSchmidtHalfBound`. It is proved immediately by invoking D4 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.hsHalf`.

---

## D37. `Formalism.HermitianLattices.CumulantEstimateDefs.lattice_rank_cardinality`

This theorem has type `UnipotentRadicalCard`. It is proved immediately by invoking D25 `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.nCard`.
