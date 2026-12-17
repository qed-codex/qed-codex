---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/HilbertSchmidtHalfBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This exposition presents a package of analytic, spectral, character-theoretic, and combinatorial estimates used to control cumulants and related lattice-counting quantities. The central results are: a recurrence principle for volume functions, an upper bound for the cumulant generating function, a lower bound for the decay exponent, a tail integral estimate, symmetrized quadratic-form bounds, a partition-function estimate, sharp hyperbolic-sine inequalities, Hecke character-sum identities, an eigenvalue Hilbert–Schmidt bound, a Hilbert–Schmidt lower bound for matrices whose translate by half the identity is positive semidefinite, and a formula for the cardinality of matrices with a prescribed block zero pattern. The proofs are elementary: induction, character orthogonality, termwise series comparison, Cauchy–Schwarz, and a bijection counting free matrix entries.

## 1. Recurrence for volume functions

We say that a volume function has the recurrence property if the following holds. Let $V:\mathbb N\times\mathbb N\to\mathbb R$ and $\rho:\mathbb N\to\mathbb R$ satisfy
$$
V(u+1,v)=\rho(u+1+v)\,V(u,v)
$$
whenever $3\le u+1+v$, and
$$
V(u,v+1)=\rho(u+v+1)\,V(u,v)
$$
whenever $3\le u+(v+1)$. Then for all $u,v$ with $2\le u$,
$$
V(u,v)=V(u+v,0).
$$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.t2vol -->
**Theorem 1 (Volume recurrence).** Every pair of functions satisfying the two recurrence relations above satisfies $V(u,v)=V(u+v,0)$ for all $u,v$ with $2\le u$.

*Proof.* Fix $u$ with $2\le u$ and induct on $v$. For $v=0$ the assertion is immediate. For the induction step, the second recurrence, applied to $(u,v)$, gives
$$
V(u,v+1)=\rho(u+v+1)\,V(u,v).
$$
By the induction hypothesis, $V(u,v)=V(u+v,0)$. The first recurrence, applied to $(u+v,0)$, gives
$$
V(u+v+1,0)=\rho(u+v+1)\,V(u+v,0).
$$
Combining these identities yields $V(u,v+1)=V(u+v+1,0)$. The side conditions $3\le u+v+1$ hold because $u\ge2$. $\square$

## 2. Cumulant upper bound

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.cumU -->
**Theorem 2 (Cumulant upper bound).** Let $\mathcal I$ be a finite set, and let $w,y:\mathcal I\to\mathbb R$. Assume $w_j\ge0$ for all $j$, $\sum_j w_j=1$, $\sum_j w_j y_j=0$, and $|y_j|\le1$ for all $j$. Then
$$
\log\!\left(\sum_j w_j e^{y_j}\right)\le \sum_j w_j y_j^2.
$$

*Proof.* Since $|y_j|\le1$, we have $e^{y_j}\ge e^{-1}$. Hence
$$
\sum_j w_j e^{y_j}\ge e^{-1}\sum_j w_j=e^{-1}>0,
$$
so the logarithm is defined. For $|t|\le1$, the elementary Taylor bound $e^t\le1+t+t^2$ holds. Therefore
$$
\sum_j w_j e^{y_j}\le \sum_j w_j(1+y_j+y_j^2)
=1+\sum_j w_j y_j+\sum_j w_j y_j^2
=1+\sum_j w_j y_j^2,
$$
where the zero-mean hypothesis $\sum_j w_j y_j=0$ and $\sum_j w_j=1$ were used. Since $\log(1+u)\le u$ for $u>-1$, applied to $u=\sum_j w_j y_j^2\ge0$, we obtain
$$
\log\!\left(\sum_j w_j e^{y_j}\right)
\le \sum_j w_j y_j^2.
$$
$\square$

## 3. Decay exponent lower bound

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.alphaT -->
**Theorem 3 (Decay exponent lower bound).** For every $K\ge0$ there exist real numbers $A_1>0$ and $A_2\ge1$ such that the following holds. Let $K_1\ge A_1$, $K_2\ge A_2$, let $p,q\ge1$ be natural numbers, let $0<\varepsilon_0<1/2$, and let $Q_0$ satisfy
$$
K_1\,(2pq)\log(2pq)\le Q_0.
$$
Set $\varepsilon=\varepsilon_0/(K_2pq)$. Then
$$
\frac{Q_0}{2}\le(1-K\varepsilon)Q_0-2(p+q)\varepsilon
\quad\text{and}\quad
2pq\le\frac{Q_0}{2}.
$$

*Proof.* Choose $A_1=3$ and $A_2=2K+2$. Since $p,q\ge1$, we have $pq\ge1$ and $2pq\ge2$. Also $\log2>2/3$, hence $\log(2pq)>2/3$. From $K_1\ge3$ and the assumed lower bound for $Q_0$,
$$
Q_0\ge3\,(2pq)\log(2pq)\ge3\,(2pq)\frac23=4pq,
$$
so $2pq\le Q_0/2$. Also $\varepsilon_0<1/2$ and $K_2\ge2K+2$ give
$$
K\varepsilon\le\frac{K}{K_2}\cdot\frac{\varepsilon_0}{pq}
\le\frac12\cdot\frac{\varepsilon_0}{pq}<\frac14.
$$
Thus $K\varepsilon Q_0\le Q_0/4$. Moreover $p+q\le2pq$ because $p,q\ge1$, and since $K_2\ge 2K+2\ge 2$ we have $pq\varepsilon=\varepsilon_0/K_2\le\varepsilon_0/2$, giving
$$
2(p+q)\varepsilon\le4pq\varepsilon\le2\varepsilon_0<1\le pq\le\frac{Q_0}{4}.
$$
Adding these two estimates yields
$$
K\varepsilon Q_0+2(p+q)\varepsilon\le\frac{Q_0}{2},
$$
which is equivalent to the first displayed inequality. $\square$

## 4. Tail along a ray

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.tailRay -->
**Theorem 4 (Tail along a ray).** Let $\nu$ be a natural number with $\nu\ge1$, let $x_0>0$, and let $\alpha,Q_0$ be real numbers with $\nu\le\alpha$ and $Q_0/2\le\alpha$. Then the function
$$
\tau\mapsto \tau^{\nu-1}\exp\!\left(-\alpha\frac{\tau}{x_0}\right)
$$
is integrable on $(x_0,\infty)$, and
$$
\int_{x_0}^{\infty}\tau^{\nu-1}\exp\!\left(-\alpha\frac{\tau}{x_0}\right)\,d\tau
\le x_0^\nu\exp\!\left(-\frac{Q_0}{2}\right).
$$

*Proof.* Write $\nu=m+1$ with $m\ge0$. For $\tau>x_0$, put $s=\tau/x_0\ge1$. Then $\tau=x_0s$, and
$$
\tau^m e^{-\alpha\tau/x_0}=x_0^m s^m e^{-\alpha s}.
$$
Using $1+u\le e^u$ with $u=s-1$, we get $s^m\le e^{m(s-1)}$. Since $\alpha\ge m+1$,
$$
m(s-1)-\alpha s\le (1-\alpha)-s.
$$
Therefore
$$
\tau^m e^{-\alpha\tau/x_0}
\le x_0^m e^{1-\alpha}e^{-\tau/x_0}.
$$
The right-hand side is integrable on $(x_0,\infty)$, so comparison gives integrability of the left-hand side. Integrating the dominating function gives
$$
\int_{x_0}^{\infty}x_0^m e^{1-\alpha}e^{-\tau/x_0}\,d\tau
=x_0^{m+1}e^{-\alpha}.
$$
Since $Q_0/2\le\alpha$, we have $e^{-\alpha}\le e^{-Q_0/2}$, hence the desired bound. $\square$

## 5. Symmetrization and quadratic-form bounds

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.halfSum -->
**Lemma 5 (Symmetrization).** Let $N$ be a natural number, let $\sigma:\{0,\dots,N-1\}\to\{0,1\}$, and let $f$ be a real-valued function on pairs of indices. Assume $f(a,b)=f(b,a)$ for all $a,b$, and $f(a,b)=0$ whenever $\sigma(a)=\sigma(b)$. Then
$$
\sum_{a}\sum_{b} f(a,b)
=2\sum_{a}\sum_{\substack{b<a\\ \sigma(a)\ne\sigma(b)}} f(a,b).
$$

*Proof.* Split each ordered pair $(a,b)$ into the cases $b<a$, $a=b$, and $a<b$. The diagonal terms vanish because $\sigma(a)=\sigma(a)$. The terms with $a<b$ are transformed into terms with $b<a$ by symmetry $f(a,b)=f(b,a)$. Finally, the condition $\sigma(a)=\sigma(b)$ forces $f(a,b)=0$, so only pairs with different signs contribute. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.normSymm -->
**Lemma 6 (Hermitian symmetry of squared moduli).** Let $X$ be a Hermitian complex $N\times N$ matrix. Then for all indices $a,b$,
$$
\lVert X_{ab}\rVert^2=\lVert X_{ba}\rVert^2.
$$

*Proof.* Hermitian symmetry gives $X_{ba}=\overline{X_{ab}}$. The complex modulus is unchanged by conjugation, so the squared moduli agree. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.qLower -->
**Theorem 7 (Quadratic-form lower bound).** Let $N$ be a natural number, let $\lambda:\{0,\dots,N-1\}\to\mathbb R$, let $\sigma:\{0,\dots,N-1\}\to\{0,1\}$, let $X$ be a Hermitian complex $N\times N$ matrix, and let $h_0\in\mathbb R$. Assume:
1. $X_{ab}=0$ whenever $\sigma(a)=\sigma(b)$;
2. for all $a,b$ with $b<a$ and $\sigma(a)\ne\sigma(b)$, one has $h_0\le\lambda_b-\lambda_a$.

Then
$$
\frac{h_0}{2}\sum_{a,b}\lVert X_{ab}\rVert^2
\le
\sum_{a}\sum_{\substack{b<a\\ \sigma(a)\ne\sigma(b)}}
\bigl(\lambda_b-\lambda_a+(a-b)\bigr)\lVert X_{ab}\rVert^2,
$$
where $a-b$ denotes the difference of the integer labels.

*Proof.* By Lemma 5 applied to $f(a,b)=\lVert X_{ab}\rVert^2$, using Lemma 6 for symmetry and the zero same-sign hypothesis, the left-hand side equals
$$
h_0\sum_{a}\sum_{\substack{b<a\\ \sigma(a)\ne\sigma(b)}}\lVert X_{ab}\rVert^2.
$$
For every contributing pair, $b<a$ implies $a-b\ge1$, and the gap hypothesis gives $h_0\le\lambda_b-\lambda_a$. Hence $h_0\le\lambda_b-\lambda_a+(a-b)$. Multiplying by the nonnegative quantity $\lVert X_{ab}\rVert^2$ and summing gives the result. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.qUpper -->
**Theorem 8 (Quadratic-form upper bound).** Let $N$ be a natural number, let $\lambda:\{0,\dots,N-1\}\to\mathbb R$, let $\sigma:\{0,\dots,N-1\}\to\{0,1\}$, let $X$ be a Hermitian complex $N\times N$ matrix, and let $\Lambda\in\mathbb R$. Assume:
1. $X_{ab}=0$ whenever $\sigma(a)=\sigma(b)$;
2. $|\lambda_a-\lambda_b|\le\Lambda$ for all $a,b$.

Then
$$
\sum_{a}\sum_{\substack{b<a\\ \sigma(a)\ne\sigma(b)}}
\bigl(\lambda_b-\lambda_a+(a-b)\bigr)\lVert X_{ab}\rVert^2
\le
\frac{\Lambda+N}{2}\sum_{a,b}\lVert X_{ab}\rVert^2.
$$

*Proof.* By Lemma 5 and Lemma 6, the total Hilbert–Schmidt mass on the right is twice the filtered mass. For each contributing pair $b<a$, we have $\lambda_b-\lambda_a\le|\lambda_b-\lambda_a|\le\Lambda$. Also $a-b\le N-1<N$. Thus
$$
\lambda_b-\lambda_a+(a-b)\le\Lambda+N.
$$
Multiplying by $\lVert X_{ab}\rVert^2\ge0$ and summing over the filtered pairs, then using the symmetrization identity, gives the claimed bound. $\square$

## 6. Partition-function estimate

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.natIneq -->
**Lemma 9 (Elementary product inequality).** If $u,v\ge1$ are natural numbers and not both equal to $1$, then
$$
u+v+1\le2uv.
$$

*Proof.* If $u\ge2$, then $u\le uv$ and $2v\le uv$, so $u+v+1\le uv+uv=2uv$. If $u=1$, then the assumption that $u,v$ are not both $1$ gives $v\ge2$, and $u+v+1=v+2\le2v=2uv$. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.zBound -->
**Theorem 10 (Partition-function bound).** For every $K_0\ge0$ there exists $A_0\ge1$ such that for every $K_1\ge A_0$, every $p,q\ge1$, and every real $\eta_0$ with
$$
e^{-(p+q)}\le\eta_0<\frac12,
$$
one has
$$
K_0\frac{\eta_0}{K_1pq}<1
$$
and
$$
\left(\left(1-K_0\frac{\eta_0}{K_1pq}\right)^{-1}\right)^{pq}
+e^{-2pq}
\le(1-\eta_0)^{-1}.
$$

*Proof.* Take $A_0=8K_0+1$. Put
$$
\eta=K_0\frac{\eta_0}{K_1pq}.
$$
Since $K_1\ge8K_0+1$, we get $8K_0/K_1\le1$, and hence $pq\,\eta\le\eta_0/8$ and $\eta\le\eta_0/8$. In particular $\eta<1/16$, so $\eta<1$ and the inverse is defined. By the Bernoulli inequality $(1+x)^n\ge1+nx$ for $x\ge-1$ and $n\ge0$, applied with $x=-\eta$ and $n=pq$,
$$
(1-\eta)^{pq}\ge1-pq\,\eta\ge1-\frac{\eta_0}{8}.
$$
Set $Y=(1-\eta)^{pq}$. Then $1-\eta_0/8\le Y\le1$. We compute
$$
(1-\eta_0)^{-1}-Y^{-1}
=(1-\eta_0)^{-1}Y^{-1}\bigl(Y-(1-\eta_0)\bigr).
$$
Because $Y\ge1-\eta_0/8$, the last factor is at least $7\eta_0/8$, and the inverse factors are at least $1$. Thus
$$
(1-\eta_0)^{-1}-Y^{-1}\ge\frac{7\eta_0}{8}.
$$
If $p,q$ are not both $1$, Lemma 9 gives $2pq\ge p+q+1$, so
$$
e^{-2pq}\le e^{-(p+q+1)}=e^{-(p+q)}e^{-1}\le\frac{\eta_0}{2}\le\frac{7\eta_0}{8}.
$$
If $p=q=1$, then $e^{-2}\le\eta_0$ and $\eta_0\ge e^{-2}>1/8$. The same lower bound on the difference, together with $(1-\eta_0)^{-1}\ge8/7$, gives a difference at least $\eta_0\ge e^{-2}$. Therefore in all cases
$$
Y^{-1}+e^{-2pq}\le(1-\eta_0)^{-1}.
$$
Since $Y^{-1}=(1-\eta)^{-pq}$, this is the desired inequality. $\square$

## 7. Hyperbolic-sine bounds

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.factIneq -->
**Lemma 11 (Factorial comparison).** For every natural number $n$,
$$
6^n n!\le(2n+1)!.
$$

*Proof.* Induct on $n$. The case $n=0$ is immediate. For the step, using $(2(n+1)+1)!=(2n+3)(2n+2)(2n+1)!$ and $(n+1)!=(n+1)n!$, it suffices to compare
$$
6^{n+1}(n+1)! = 6\cdot 6^n\cdot(n+1)n!
$$
with $(2n+3)(2n+2)(2n+1)!$. The induction hypothesis bounds $6^n n!$ by $(2n+1)!$, and $6(n+1)\le(2n+3)(2n+2)$ for all $n\ge0$. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.sinhMid -->
**Lemma 12 (Middle hyperbolic-sine bound).** For every real $x>0$,
$$
\sinh x\le x\exp\!\left(\frac{x^2}{6}\right).
$$

*Proof.* Use the Taylor series
$$
\sinh x=\sum_{n=0}^{\infty}\frac{x^{2n+1}}{(2n+1)!},
\qquad
x\exp\!\left(\frac{x^2}{6}\right)
=\sum_{n=0}^{\infty}x\frac{(x^2/6)^n}{n!}
=\sum_{n=0}^{\infty}\frac{x^{2n+1}}{6^n n!}.
$$
Lemma 11 gives $6^n n!\le(2n+1)!$, so each term of the first series is at most the corresponding term of the second series. Since $x>0$, all terms are nonnegative, and termwise comparison gives the inequality. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.sinhAll -->
**Theorem 13 (Hyperbolic-sine bounds).** For every real $x>0$,
$$
x\le\sinh x,\qquad
\sinh x\le x\exp\!\left(\frac{x^2}{6}\right),\qquad
\sinh x\le x\exp x.
$$

*Proof.* The first inequality follows from the series for $\sinh x$ by dropping all terms beyond the first. The second is Lemma 12. For the third, compare termwise
$$
\sinh x=\sum_{n=0}^{\infty}\frac{x^{2n+1}}{(2n+1)!}
\le\sum_{n=0}^{\infty}\frac{x^{2n+1}}{(2n)!}
=x\cosh x,
$$
using $(2n)!\le(2n+1)!$. For $x>0$, $\cosh x=(e^x+e^{-x})/2\le e^x$, so $\sinh x\le x e^x$. $\square$

## 8. Hecke character sums

For a positive integer $n$, let $\psi_n$ be the standard additive character on the cyclic group $\mathbb Z/n\mathbb Z$, defined by
$$
\psi_n(t)=\exp\!\left(\frac{2\pi i\,\widetilde t}{n}\right),
$$
where $\widetilde t\in\{0,\dots,n-1\}$ is the representative of $t$.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsumA -->
**Theorem 14 (Character sum over a cyclic group).** For every positive integer $n$ and every $t\in\mathbb Z/n\mathbb Z$,
$$
\sum_{b\in\mathbb Z/n\mathbb Z}\psi_n(bt)=
\begin{cases}
n,&t=0,\\
0,&t\ne0.
\end{cases}
$$

*Proof.* If $t=0$, every term equals $1$, and there are $n$ terms. If $t\ne0$, the additive character $b\mapsto\psi_n(bt)$ is nontrivial. By orthogonality of characters on a finite abelian group, the sum of a nontrivial character over the group is zero. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsumB -->
**Theorem 15 (Character sum over units modulo a prime).** Let $\ell$ be a prime and let $t\in\mathbb Z/\ell\mathbb Z$. Then
$$
\sum_{c\in(\mathbb Z/\ell\mathbb Z)^\times}\psi_\ell(ct)=
\begin{cases}
\ell-1,&t=0,\\
-1,&t\ne0.
\end{cases}
$$

*Proof.* For a prime $\ell$, the units are exactly the nonzero elements of the field $\mathbb Z/\ell\mathbb Z$. If $t=0$, every term is $1$, and there are $\ell-1$ units. If $t\ne0$, Theorem 14 gives
$$
\sum_{x\in\mathbb Z/\ell\mathbb Z}\psi_\ell(xt)=0.
$$
The $x=0$ term equals $1$, so the sum over nonzero $x$, equivalently over units, equals $-1$. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.charsums -->
**Theorem 16 (Hecke character sums).** Both character-sum identities of Theorems 14 and 15 hold.

*Proof.* This is the conjunction of Theorem 14 and Theorem 15. $\square$

## 9. Eigenvalue sum bound

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.yBound -->
**Theorem 17 (Eigenvalue sum bound).** Let $H$ be a Hermitian complex $N\times N$ matrix with eigenvalues $\lambda_1,\dots,\lambda_N$. Then
$$
\sum_{i=1}^{N}|\lambda_i|
\le
\sqrt{\operatorname{rank}H}\,
\sqrt{\sum_{a,b}\lVert H_{ab}\rVert^2}.
$$

*Proof.* By the spectral theorem, $H$ is unitarily diagonalizable with real eigenvalues. Hence
$$
\operatorname{tr}(H^2)=\sum_i\lambda_i^2.
$$
On the other hand, since $H$ is Hermitian, $H_{ba}=\overline{H_{ab}}$, and therefore
$$
\operatorname{tr}(H^2)
=\sum_a (H^2)_{aa}
=\sum_a\sum_b H_{ab}H_{ba}
=\sum_{a,b}\lVert H_{ab}\rVert^2.
$$
Thus $\sum_i\lambda_i^2=\sum_{a,b}\lVert H_{ab}\rVert^2$. The rank of $H$ equals the number of nonzero eigenvalues. By the Cauchy–Schwarz inequality in the form
$$
\sum_i u_i v_i\le\left(\sum_i u_i^2\right)^{1/2}\left(\sum_i v_i^2\right)^{1/2},
$$
take $u_i=1$ if $\lambda_i\ne0$ and $u_i=0$ otherwise, and take $v_i=|\lambda_i|$. Then $\sum_i u_i^2=\operatorname{rank}H$ and $\sum_i v_i^2=\sum_i\lambda_i^2$, giving the claimed bound. $\square$

## 10. Hilbert–Schmidt half bound

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.hsHalf -->
**Theorem 18 (Hilbert–Schmidt half bound).** Let $M$ be a complex $d\times d$ matrix. If $M-\frac12 I$ is positive semidefinite, then
$$
\frac d4\le\sum_{i,j}\lVert M_{ij}\rVert^2.
$$

*Proof.* For each $i$, apply positive semidefiniteness to the coordinate vector $e_i$. This gives $\operatorname{Re}(M_{ii})-\frac12\ge0$, so $\operatorname{Re}(M_{ii})\ge\frac12$. Since the modulus dominates the real part,
$$
\lVert M_{ii}\rVert\ge\operatorname{Re}(M_{ii})\ge\frac12,
\qquad
\lVert M_{ii}\rVert^2\ge\frac14.
$$
Summing over the $d$ diagonal entries gives
$$
\frac d4\le\sum_i\lVert M_{ii}\rVert^2\le\sum_{i,j}\lVert M_{ij}\rVert^2.
$$
$\square$

## 11. Counting matrices with a prescribed block zero pattern

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.cardUni -->
**Lemma 19 (Cardinality of a prescribed matrix pattern).** Let $F$ be a finite field, let $r$ be a natural number, and let $B:\{0,\dots,r-1\}\to\mathbb N$. Let $\mathcal M(B)$ be the set of $r\times r$ matrices $A$ over $F$ such that for all $i,j$,
$$
B(j)\le B(i)\quad\Longrightarrow\quad A_{ij}=\delta_{ij},
$$
where $\delta_{ij}=1$ if $i=j$ and $0$ otherwise. Then
$$
|\mathcal M(B)|=|F|^{\#\{(i,j):B(i)<B(j)\}}.
$$

*Proof.* If $B(i)<B(j)$, the condition $B(j)\le B(i)$ is false, so the entry $A_{ij}$ is unrestricted. If $B(j)\le B(i)$, the entry is forced to be $\delta_{ij}$. Thus the free entries are exactly the pairs $(i,j)$ with $B(i)<B(j)$, and every assignment of field elements to these free positions determines a unique matrix in $\mathcal M(B)$. Hence the cardinality is $|F|$ raised to the number of free positions. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.bb -->
**Definition 20 (Block map $\beta$).** For natural numbers $k,s$ and an index $i$, define
$$
\beta_{k,s}(i)=
\begin{cases}
i,&i<s,\\
s,&s\le i<s+(k+1),\\
i-k,&i\ge s+(k+1).
\end{cases}
$$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.cc -->
**Definition 21 (Counting map $\gamma$).** For natural numbers $k,s$ and an index $j$, define
$$
\gamma_{k,s}(j)=
\begin{cases}
j,&j<s,\\
s,&s\le j<s+(k+1),\\
j,&j\ge s+(k+1).
\end{cases}
$$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.inner -->
**Lemma 22 (Inner count).** Let $L=s+(k+1)+s$. For every $j<L$,
$$
\#\{i<L:\beta_{k,s}(i)<\beta_{k,s}(j)\}=\gamma_{k,s}(j).
$$

*Proof.* Check the three blocks defining $\beta_{k,s}$ and $\gamma_{k,s}$. In the first block, both maps are the identity and the count is $j$. In the middle block, $\beta_{k,s}(j)=s$, and the indices with smaller $\beta$-value are exactly the first block, of size $s$. In the last block, $\beta_{k,s}(j)=j-k$; the indices with smaller $\beta$-value are the first block, the middle block, and the last-block indices less than $j$, giving total $s+(k+1)+(j-(s+k+1))=j=\gamma_{k,s}(j)$. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.total -->
**Lemma 23 (Total count).** With $L=s+(k+1)+s$,
$$
\sum_{j=0}^{L-1}\gamma_{k,s}(j)=s(2k+1+2s).
$$

*Proof.* Split the sum into the three blocks. On the first block, $\sum_{j=0}^{s-1}j=s(s-1)/2$. On the middle block of length $k+1$, each term equals $s$, contributing $s(k+1)$. On the last block, writing $j=s+(k+1)+x$ for $0\le x<s$, the terms are $s+(k+1)+x$, contributing $s(s+k+1)+s(s-1)/2$. Adding these three contributions gives $s(2k+1+2s)$. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.countFree -->
**Lemma 24 (Number of free positions).** Let $r=s+(k+1)+s$. Then
$$
\#\{(i,j)\in\{0,\dots,r-1\}^2:\beta_{k,s}(i)<\beta_{k,s}(j)\}
=s(2k+1+2s).
$$

*Proof.* For each fixed $j$, Lemma 22 gives the number of $i$ with $\beta_{k,s}(i)<\beta_{k,s}(j)$. Summing over all $j$ and applying Lemma 23 gives the result. $\square$

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.CumulantEstimates.nCard -->
**Theorem 25 (Unipotent-radical cardinality).** Let $F$ be a finite field, and let $k,m$ be natural numbers with $2\le m$ and $m$ even. Put
$$
r=k+m-1,\qquad s=\frac m2-1,\qquad
D=\frac{r^2-(k+1)^2-2s}{2}.
$$
Define the block label $B:\{0,\dots,r-1\}\to\mathbb N$ by
$$
B(i)=
\begin{cases}
i,&i<s,\\
s,&s\le i<s+(k+1),\\
i-k,&i\ge s+(k+1).
\end{cases}
$$
Then
$$
r=s+(k+1)+s
$$
and the number of $r\times r$ matrices $A$ over $F$ satisfying
$$
B(j)\le B(i)\quad\Longrightarrow\quad A_{ij}=\delta_{ij}
$$
equals $|F|^D$.

*Proof.* Since $m$ is even and $m\ge2$, $s=m/2-1$ is a nonnegative integer, and $r=k+2s+1=s+(k+1)+s$. The label $B$ is exactly $\beta_{k,s}$. By Lemma 19, the cardinality is $|F|$ raised to the number of pairs $(i,j)$ with $B(i)<B(j)$. By Lemma 24 this number is $s(2k+1+2s)$. Finally,
$$
r^2-(k+1)^2-2s
=(k+1+2s)^2-(k+1)^2-2s
=2s(2k+1+2s),
$$
so $D=s(2k+1+2s)$. Therefore the cardinality is $|F|^D$. $\square$

## 12. Outer restatements

The following theorems are the outer-namespace restatements of the results proved above.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.hecke_character_sums -->
**Theorem 26 (Outer form of Hecke character sums).** The two character-sum identities of Theorems 14 and 15 hold.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.volume_eq_siegel_mass -->
**Theorem 27 (Outer form of the volume recurrence).** Every pair of functions satisfying the two recurrence relations of Theorem 1 satisfies $V(u,v)=V(u+v,0)$ for all $u,v$ with $2\le u$.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.quadratic_form_lower_bound -->
**Theorem 28 (Outer form of the quadratic-form lower bound).** The lower bound of Theorem 7 holds for every Hermitian complex matrix, real eigenvalue function, sign function, and real constant satisfying the stated hypotheses.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.quadratic_form_upper_bound -->
**Theorem 29 (Outer form of the quadratic-form upper bound).** The upper bound of Theorem 8 holds for every Hermitian complex matrix, real eigenvalue function, sign function, and real bound satisfying the stated hypotheses.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.cumulant_upper_bound -->
**Theorem 30 (Outer form of the cumulant upper bound).** The cumulant inequality of Theorem 2 holds for every finite probability space with zero mean and $|y_j|\le1$.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.hyperbolic_sine_bound -->
**Theorem 31 (Outer form of the hyperbolic-sine bounds).** For every real $x>0$, the three inequalities of Theorem 13 hold.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.height_parameter_bound -->
**Theorem 32 (Outer form of the eigenvalue sum bound).** The eigenvalue sum bound of Theorem 17 holds for every Hermitian complex matrix.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.exponent_alpha_bound -->
**Theorem 33 (Outer form of the decay exponent lower bound).** The decay-exponent estimate of Theorem 3 holds with the stated choice of thresholds and the resulting inequalities.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.tail_along_ray_bound -->
**Theorem 34 (Outer form of the tail along a ray).** The integrability and integral estimate of Theorem 4 hold for every admissible exponent, scale, decay rate, and lower bound.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.partition_function_bound -->
**Theorem 35 (Outer form of the partition-function bound).** The partition-function estimate of Theorem 10 holds for every nonnegative constant $K_0$.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.hilbert_schmidt_half_bound -->
**Theorem 36 (Outer form of the Hilbert–Schmidt half bound).** The lower bound of Theorem 18 holds for every complex square matrix whose translate by half the identity is positive semidefinite.

<!-- lean: Formalism.HermitianLattices.CumulantEstimateDefs.lattice_rank_cardinality -->
**Theorem 37 (Outer form of the unipotent-radical cardinality).** The cardinality formula of Theorem 25 holds for every finite field and every admissible even parameter $m\ge2$.
