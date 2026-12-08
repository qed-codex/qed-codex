---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/OneAddInvPowLeExpOne.lean"
declarations: ["Formalism.HermitianLattices.GenusMassVolumes.mass_coefficients", "Formalism.HermitianLattices.GenusMassVolumes.log_mass_formula", "Formalism.HermitianLattices.GenusMassVolumes.mass_corollary", "Formalism.HermitianLattices.GenusMassVolumes.corollary_needs_degree", "Formalism.HermitianLattices.GenusMassVolumes.joint_variation_bound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "47e0a168b8635fa4f96555c7710eccc2d506fe1548a4b5afd21b5e0c167ac175", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HermitianLattices.GenusMassVolumes`. It uses the finite-set notation of Mathlib and the standard lattice functions from `Formalism.LogVandermondeBounds.StandardLattice`. There are no ambient variables, global hypotheses, or notation declarations that apply once for all; every variable is introduced inside the statement of the relevant theorem. All listed declarations are theorems proving the correspondingly named propositions from the reference material. There are no new structures, classes, instances, or noncomputable definitions among the listed declarations.

Two private auxiliary facts are used in the proofs.

1. For all natural numbers $k,j$,

$$
\sum_{M=k+1}^{k+j} M
=
jk+\frac{(j+1)j}{2},
$$

where the summand $M$ is regarded as a real number. Equivalently, this is the sum over natural $M$ with $k+1\le M<k+j+1$.

2. For every natural number $N\ge1$,

$$
\left(1+\frac1N\right)^N\le e.
$$

Throughout, $\log$ denotes the real logarithm, $\pi$ is the real number $\pi$, and $e=\exp(1)$.

---

## D1. `Formalism.HermitianLattices.GenusMassVolumes.mass_coefficients`

The theorem has no explicit parameters. It proves the proposition `BracketCoefficients` from the reference material. Unfolded, it states the following.

For all natural numbers $k,m$, if $1\le k$ and $1\le m$, then both equations hold:

$$
\frac{\sum_{M=k+1}^{k+m-1} M}{k}
=
(m-1)+\frac{m(m-1)}{2k},
$$

and

$$
\frac{m(2k+m-1)/2}{k}
=
m+\frac{m(m-1)}{2k}.
$$

In the first sum, each natural number $M$ is regarded as a real number.

Proof: write $m=j+1$, so $j=m-1$. The interval of summation becomes $M=k+1,\dots,k+j$. The private sum identity gives

$$
\sum_{M=k+1}^{k+j} M
=
jk+\frac{(j+1)j}{2}.
$$

Substituting $j=m-1$ and dividing by $k>0$, then simplifying algebraically, gives the first equation. The second equation is obtained by direct algebraic simplification, using $1\le k$.

---

## D2. `Formalism.HermitianLattices.GenusMassVolumes.log_mass_formula`

The theorem has no explicit parameters. It proves the proposition `LogMassFormula` from the reference material. Unfolded, it states the following.

Let $f,m,k\in\mathbb N$, let $vE,massk,massr\in\mathbb R$, and let $Lval:\mathbb N\to\mathbb R$. Assume:
- $1\le f$,
- $1\le m$,
- $1\le k$,
- $0<vE$,
- $0<massk$,
- for every $M$ with $k+1\le M\le k+m-1$, one has $0<Lval(M)$,
- and

$$
massr
=
massk
\prod_{M=k+1}^{k+m-1}
\frac{\left(((M-1)!)\,(vE/\pi)^M\right)^f}
{\sqrt{(2vE)^f}}
\,Lval(M),
$$

where $(M-1)!$ is regarded as a real number.

Then

$$
\begin{aligned}
\frac1{fk}\log\frac{massr}{massk}
={}&
\left((m-1)+\frac{m(m-1)}{2k}\right)\log\frac{vE}{\pi} \\
&+\frac1k
\sum_{M=k+1}^{k+m-1}
\log((M-1)!) \\
&-\frac{m-1}{2k}\log(2vE) \\
&+\frac1{fk}
\sum_{M=k+1}^{k+m-1}
\log(Lval(M)).
\end{aligned}
$$

Proof: write $m=j+1$, so the product is over $M=k+1,\dots,k+j$. Positivity of $vE/\pi$, of $2vE$, of the square root, of factorials, and of each $Lval(M)$ makes every factor positive. For each $M$ in the product, the logarithm of the corresponding factor is

$$
f\log((M-1)!)
+fM\log(vE/\pi)
-\frac f2\log(2vE)
+\log(Lval(M)).
$$

This uses the standard laws for logarithms of products, quotients, powers, and square roots. Since $massr/massk$ is the product of these factors, taking logarithms gives the sum of these expressions. The product has $j=m-1$ factors, and the private sum identity gives

$$
\sum_{M=k+1}^{k+j} M
=
jk+\frac{(j+1)j}{2}.
$$

Collecting terms and dividing by $fk$ yields the displayed formula.

---

## D3. `Formalism.HermitianLattices.GenusMassVolumes.mass_corollary`

The theorem has no explicit parameters. It proves the proposition `PowerProductTwoSidedBounds` from the reference material. Unfolded, it states the following.

Let $f,k\in\mathbb N$ and let $T,X,\Gamma,Dstar,dstar,dM,lo,hi\in\mathbb R$. Assume:
- $1\le f$,
- $1\le k$,
- $2f\le 2^k$,
- $2\le T$,
- $0<X$,
- $1\le \Gamma$,
- $0<Dstar$,
- $0<dstar$,
- $X^{fk}=Dstar/dstar$,
- $X\Gamma^{-2/(fk)}\le T$,
- $T\le X\Gamma^{-2/(fk)}\left(1+\frac1{fk}\right)$,
- $dM=dstar\,(T^k-1)^f$,
- $lo\le \log X$,
- $\log X\le hi$.

Then all four assertions hold:

$$
\frac{Dstar\,(\Gamma^{-1})^2}{2}\le dM,
$$

$$
dM\le e\,Dstar\,(\Gamma^{-1})^2,
$$

$$
\log T\le hi+\log 2,
$$

and

$$
lo-\frac{2\log\Gamma}{fk}\le \log T.
$$

Proof: put

$$
r=-\frac{2}{fk},\qquad Y=X\Gamma^r.
$$

From $X^{fk}=Dstar/dstar$ and $rfk=-2$, one obtains

$$
Y^{fk}=\frac{Dstar\,(\Gamma^{-1})^2}{dstar},
$$

hence

$$
dstar\,Y^{fk}=Dstar\,(\Gamma^{-1})^2.
$$

Since $\Gamma\ge1$ and $r\le0$, we have $Y\le X$. The lower bound on $T$ gives $Y\le T$, while the upper bound gives

$$
T\le Y\left(1+\frac1{fk}\right).
$$

Then

$$
(T^k-1)^f
\le (T^k)^f
=T^{fk}
\le \left(Y\left(1+\frac1{fk}\right)\right)^{fk}
=Y^{fk}\left(1+\frac1{fk}\right)^{fk}
\le Y^{fk}e,
$$

using the auxiliary exponential bound. Multiplying by $dstar$ gives the upper bound on $dM$.

For the lower bound, $Y\le T$ gives $Y^{fk}\le T^{fk}$. Also $2f\le2^k\le T^k$, so $f/T^k\le1/2$. By Bernoulli’s inequality,

$$
1-\frac{f}{T^k}\le \left(1-\frac1{T^k}\right)^f,
$$

and therefore

$$
\frac12\le \left(1-\frac1{T^k}\right)^f.
$$

Since $T^k-1=T^k(1-1/T^k)$, this yields

$$
\frac{Y^{fk}}2\le (T^k-1)^f.
$$

Multiplying by $dstar$ and using $dstar\,Y^{fk}=Dstar\,(\Gamma^{-1})^2$ gives the lower bound on $dM$.

For the logarithmic estimates, $Y\le X$ gives $\log Y\le\log X$. The upper bound on $T$ and $Y\le X$ give $T\le2X$, hence

$$
\log T\le \log 2+\log X\le \log 2+hi.
$$

Also

$$
\log Y=\log X+r\log\Gamma
=\log X-\frac{2\log\Gamma}{fk}.
$$

Using $\log Y\le\log T$ and $lo\le\log X$, we get

$$
lo-\frac{2\log\Gamma}{fk}\le\log T.
$$

---

## D4. `Formalism.HermitianLattices.GenusMassVolumes.corollary_needs_degree`

The theorem has no explicit parameters. It proves the proposition `MeanSquareRequiresDegreeBound` from the reference material. Unfolded, it states the following.

For every real number $c>0$, there exist natural numbers $f,k$ and real numbers $T,X,\Gamma,Dstar,dstar$ such that:

$$
1\le f,\quad 1\le k,\quad 2\le T,\quad 0<X,\quad 1\le\Gamma,\quad 0<Dstar,\quad 0<dstar,
$$

$$
X^{fk}=\frac{Dstar}{dstar},
$$

$$
X\Gamma^{-2/(fk)}\le T
\le X\Gamma^{-2/(fk)}\left(1+\frac1{fk}\right),
$$

and

$$
dstar\,(T^k-1)^f
<
c\,Dstar\,(\Gamma^{-1})^2.
$$

Proof: given $c>0$, choose $n\in\mathbb N$ such that

$$
\left(\frac12\right)^{n+1}<c,
$$

which is possible because powers of $1/2$ tend to $0$. Take

$$
f=n+1,\quad k=1,\quad T=2,\quad X=2,\quad \Gamma=1,\quad Dstar=2^{n+1},\quad dstar=1.
$$

The positivity and order conditions are immediate. Also

$$
X^{fk}=2^{n+1}=\frac{Dstar}{dstar},
$$

and

$$
X\Gamma^{-2/(fk)}=2\le T=2
\le 2\left(1+\frac1{n+1}\right)
=X\Gamma^{-2/(fk)}\left(1+\frac1{fk}\right).
$$

Finally,

$$
dstar\,(T^k-1)^f=1,
$$

while

$$
c\,Dstar\,(\Gamma^{-1})^2=c\,2^{n+1}.
$$

The inequality $1<c\,2^{n+1}$ follows by multiplying $\left(\frac12\right)^{n+1}<c$ by $2^{n+1}$. Thus the required strict inequality holds.

---

## D5. `Formalism.HermitianLattices.GenusMassVolumes.joint_variation_bound`

The theorem has no explicit parameters. It proves the proposition `NormalizedLogRatioVandermondeVariation` from the reference material. Unfolded, it states the following.

Let $f,k\in\mathbb N$, let $Dstar,massk,Ipi,V\in\mathbb R$, and let $u,u':\mathbb N\to\mathbb N\to\mathbb R$. Assume:
- $1\le f$,
- $1\le k$,
- $0<Dstar$,
- $0<massk$,
- $0<Ipi$,
- for every $\rho<f$,

$$
0<\operatorname{vandN}(u_\rho,k),\qquad
0<\operatorname{vandN}(u'_\rho,k),
$$

and

$$
\left|\log(\operatorname{vandN}(u_\rho,k))
-\log(\operatorname{vandN}(u'_\rho,k))\right|\le V.
$$

Then

$$
\begin{aligned}
&\left|
\frac1{fk}
\log\left(
\frac{Dstar}{massk\cdot Ipi\cdot \prod_{\rho=0}^{f-1} \operatorname{dimVN}(u_\rho,k)}
\right)
\right.\\
&\qquad\qquad
\left.
-
\frac1{fk}
\log\left(
\frac{Dstar}{massk\cdot Ipi\cdot \prod_{\rho=0}^{f-1} \operatorname{dimVN}(u'_\rho,k)}
\right)
\right|
\le \frac Vk.
\end{aligned}
$$

Proof: the product

$$
\prod_{i=0}^{k-1} i!
$$

is positive. Hence, whenever $0<\operatorname{vandN}(x,k)$, the definition of $\operatorname{dimVN}$ gives $0<\operatorname{dimVN}(x,k)$, and

$$
\log(\operatorname{dimVN}(x,k))
=
\log(\operatorname{vandN}(x,k))
-
\log\left(\prod_{i=0}^{k-1} i!\right).
$$

For any sequence $w$ with all required $\operatorname{vandN}(w_\rho,k)$ positive, the logarithm of the ratio equals

$$
\log Dstar-\log(massk\cdot Ipi)
-\sum_{\rho=0}^{f-1}\log(\operatorname{dimVN}(w_\rho,k)).
$$

Applying this to $u$ and $u'$, the $Dstar$ and $massk\cdot Ipi$ terms cancel. The difference of the two normalized logarithms becomes

$$
\frac1{fk}
\left(
-\left(
\sum_{\rho=0}^{f-1}\log(\operatorname{dimVN}(u_\rho,k))
-
\sum_{\rho=0}^{f-1}\log(\operatorname{dimVN}(u'_\rho,k))
\right)
\right).
$$

Using the formula for $\log(\operatorname{dimVN})$, the common factorial term cancels in each summand, so each summand is

$$
\log(\operatorname{vandN}(u_\rho,k))
-\log(\operatorname{vandN}(u'_\rho,k)).
$$

The hypothesis bounds the absolute value of each such summand by $V$. By the triangle inequality for finite sums,

$$
\left|
\sum_{\rho=0}^{f-1}\log(\operatorname{dimVN}(u_\rho,k))
-
\sum_{\rho=0}^{f-1}\log(\operatorname{dimVN}(u'_\rho,k))
\right|
\le fV.
$$

Multiplying by the positive factor $1/(fk)$ gives the desired bound $V/k$.
