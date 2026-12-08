---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/GaussianIntegralFormula.lean"
declarations: ["Formalism.HermitianLattices.GenusMassVolumes.gaussian_integral_formula", "Formalism.HermitianLattices.GenusMassVolumes.gaussian_ray_integral'", "Formalism.HermitianLattices.GenusMassVolumes.exponential_tail_integral", "Formalism.HermitianLattices.GenusMassVolumes.joint_upper_bound", "Formalism.HermitianLattices.GenusMassVolumes.parameter_choice_bounds", "Formalism.HermitianLattices.GenusMassVolumes.joint_lower_bound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e05b67e6d927870b740d0a4a2b222def089827caff6af0e18509766d4537be12", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HermitianLattices.GenusMassVolumes`, with the `Finset` and `MeasureTheory` namespaces opened. It declares no ambient variables, structures, instances, or local notation; all quantifiers and hypotheses occur inside the six theorems. The six declarations are theorems, not definitions, and none is marked noncomputable. The only type variable occurring in the declarations is $\iota$ in D1, and it is required to lie in `Type` with a finite-type instance, not in an arbitrary universe.

The six theorem statements are respectively the propositions
`Formalism.HermitianLattices.GenusMassVolumes.ComplexGaussianIntegral`,
`Formalism.HermitianLattices.GenusMassVolumes.GaussianRayIntegral`,
`Formalism.HermitianLattices.GenusMassVolumes.ExponentialTailIntegral`,
`Formalism.HermitianLattices.GenusMassVolumes.DegreeLeMulPowSignatureBound`,
`Formalism.HermitianLattices.GenusMassVolumes.ThresholdConstantRescaledEpsilonBounds`, and
`Formalism.HermitianLattices.GenusMassVolumes.JointLowerBound`.
None of the six proofs invokes another of the six listed theorems.

## D1. `Formalism.HermitianLattices.GenusMassVolumes.gaussian_integral_formula`

This theorem proves `Formalism.HermitianLattices.GenusMassVolumes.ComplexGaussianIntegral`. Explicitly, for every finite type $\iota$ in `Type`, every function $w:\iota\to\mathbb R$, and every hypothesis $w_j>0$ for all $j\in\iota$, one has

$$
\int_{\mathbb C^\iota}
  \exp\!\left(-\sum_{j\in\iota} w_j\|z_j\|^2\right)\,dz
=
\prod_{j\in\iota}\frac{\pi}{w_j}.
$$

The integral is the volume integral on the finite product $\mathbb C^\iota$, and $\pi$ is the real constant.

Proof: The proof first rewrites, for each $z$, the exponential of the negative sum as the finite product of the one-variable functions $\exp(-w_j\|z_j\|^2)$. It then applies the finite-product integral formula `integral_fintype_prod_volume_eq_prod` to factor the integral over $\mathbb C^\iota$ into the product over $j$ of integrals over $\mathbb C$. For each coordinate, the one-dimensional Gaussian formula `GaussianFourier.integral_rexp_neg_mul_sq_norm` with coefficient $w_j>0$ gives $\pi/w_j$; the simplification uses `Complex.finrank_real_complex`.

## D2. `Formalism.HermitianLattices.GenusMassVolumes.gaussian_ray_integral'`

This theorem proves `Formalism.HermitianLattices.GenusMassVolumes.GaussianRayIntegral`. For all natural $n$ and real $t_0,Q$, if

$$
1\le n,\qquad 0<t_0,\qquad 0<Q,
$$

then

$$
\int_{0}^{\infty}
  t^{n-1}\exp\!\left(-\left(\frac{t}{t_0}\right)^2 Q\right)\,dt
=
\frac{t_0^n\,\Gamma(n/2)}{2\,Q^{n/2}}.
$$

Here the exponent $n-1$ is the natural-number exponent, $t_0^n$ is a natural power, $Q^{n/2}$ is the real power, and $\Gamma$ is the real Gamma function.

Proof: The proof applies the general integral formula
`integral_rpow_mul_exp_neg_mul_rpow` with parameters $p=2$, $q=(n:\mathbb R)-1$, and $b=Q/t_0^2$. The hypotheses needed there are $2>0$, $(n:\mathbb R)-1>-1$, and $Q/t_0^2>0$, all following from $1\le n$, $t_0>0$, and $Q>0$. It then identifies the integrand with

$$
t^{(n:\mathbb R)-1}\exp\!\left(-\frac{Q}{t_0^2}t^2\right)
$$

on $t>0$, using that $t^{n-1}=t^{(n:\mathbb R)-1}$ because $1\le n$, and that $t^2=t^{2:\mathbb R}$. Finally it simplifies the exponents and the factor $(t_0^2)^{n/2}=t_0^n$ using real-power identities, and cancels positive factors.

## D3. `Formalism.HermitianLattices.GenusMassVolumes.exponential_tail_integral`

This theorem proves `Formalism.HermitianLattices.GenusMassVolumes.ExponentialTailIntegral`. For all natural $n$ and real $\alpha$, if

$$
1\le n,\qquad (n:\mathbb R)\le \alpha,
$$

then

$$
\int_{1}^{\infty} s^{n-1}\exp(-\alpha s)\,ds
\le
\exp(-\alpha).
$$

The integral is over $s>1$, and $s^{n-1}$ uses the natural-number exponent.

Proof: Set $\beta=\alpha-(n-1)$. From $(n:\mathbb R)\le\alpha$, one has $\beta\ge1$, hence $-\beta<0$. The proof compares the integrand pointwise with the integrable majorant

$$
\exp(-(n-1))\exp(-\beta s).
$$

For $s>1$, it uses $s\le \exp(s-1)$, raises this to the power $n-1$, and multiplies by $\exp(-\alpha s)$; with $\beta=\alpha-(n-1)$, this gives

$$
s^{n-1}\exp(-\alpha s)
\le
\exp(-(n-1))\exp(-\beta s).
$$

The nonnegativity of the left integrand and the integrability of the majorant are supplied by `integral_mono_of_nonneg` together with `integrableOn_exp_mul_Ioi`. The majorant integral is computed by `integral_const_mul` and `integral_exp_mul_Ioi`, giving $\exp(-\alpha)/\beta$. Since $\beta\ge1$, this is at most $\exp(-\alpha)$.

## D4. `Formalism.HermitianLattices.GenusMassVolumes.joint_upper_bound`

This theorem proves `Formalism.HermitianLattices.GenusMassVolumes.DegreeLeMulPowSignatureBound`. For all natural $p,q,N$ and real $d,d_\tau,c,c_0,\lambda$, assume

$$
0<d,\quad 0<d_\tau,\quad 0<c,\quad 0<c_0,\quad 0<\lambda,\quad 1\le N,\quad \frac1c\le \pi^{pq},
$$

and

$$
c\left(\pi^{pq}\frac{(c_0/(2N\lambda))^{pq}}{(pq)!}\right)\frac{d_\tau}{4}
\le
\frac{d_\tau^2}{d}.
$$

Then

$$
d\le 4d_\tau\left(\frac{2}{c_0}\,(pq)\,N\,\lambda\right)^{pq}.
$$

Here $pq$ and $N$ are regarded as real numbers in the final expression, $(pq)!$ is the factorial of the natural number $pq$, and all powers shown with exponent $pq$ are natural powers.

Proof: Write $n=pq$. From $1/c\le\pi^n$ and $c>0$, the proof obtains $1\le c\pi^n$. It defines

$$
A=\left(\frac{c_0}{2N\lambda}\right)^n,\qquad
B=\left(\frac{2N\lambda}{c_0}\right)^n.
$$

Both are positive and $AB=1$. Using the second main hypothesis and $1\le c\pi^n$, it derives

$$
\frac{A}{n!}\frac{d_\tau}{4}\le \frac{d_\tau^2}{d}.
$$

Multiplying by $d>0$ and rearranging gives

$$
dA\le 4d_\tau n!.
$$

Multiplying by $B$ and using $AB=1$ gives

$$
d\le 4d_\tau n!\,B.
$$

Finally it uses `Nat.factorial_le_pow`, namely $n!\le n^n$, to get

$$
d\le 4d_\tau n^n B
=
4d_\tau\left(\frac{2}{c_0}\,n\,N\,\lambda\right)^n,
$$

which is the desired conclusion.

## D5. `Formalism.HermitianLattices.GenusMassVolumes.parameter_choice_bounds`

This theorem proves `Formalism.HermitianLattices.GenusMassVolumes.ThresholdConstantRescaledEpsilonBounds`. For all real $C_1,C_2$, if

$$
0<C_1,\qquad 1\le C_2,
$$

then there exists a real constant $C$ such that for all natural $p,q$ and real $\varepsilon_0,h_0$, if

$$
1\le p,\qquad 1\le q,\qquad 0<\varepsilon_0,\qquad \varepsilon_0<\frac12,
$$

and

$$
\frac{C\cdot \min(p,q)\cdot (pq)^3\cdot (p+q)\cdot \log(p+q)}{\varepsilon_0^2}
\le h_0,
$$

then, setting

$$
\varepsilon=\frac{\varepsilon_0}{C_2(pq)},
$$

one has

$$
C_1(2pq)\log(2pq)
\le
\frac{h_0\varepsilon^2}{4\min(p,q)}
$$

and

$$
C_1(p+q)\le \frac{\varepsilon h_0}{2}.
$$

All natural numbers inside real expressions are coerced to real numbers; logarithms are real natural logarithms.

Proof: Given $C_1>0$ and $C_2\ge1$, the proof chooses

$$
C=8C_1C_2^2.
$$

Fix $p,q,\varepsilon_0,h_0$ satisfying the hypotheses. Put

$$
m=\min(p,q),\qquad P=pq,\qquad N=p+q,\qquad L=\log N.
$$

From $p,q\ge1$ one has $m\ge1$, $P\ge1$, $N\ge2$, and $L>1/2$ (using `Real.log_two_gt_d9` and monotonicity of log). Also $2P\le N^2$, so $\log(2P)\le 2L$. The threshold hypothesis is equivalent to

$$
8C_1C_2^2\,m\,P^3\,N\,L\le h_0\varepsilon_0^2.
$$

For the first desired inequality, multiply by $4mC_2^2P^2>0$. The left side is bounded by using $\log(2P)\le2L$, giving

$$
C_1(2P)\log(2P)(4mC_2^2P^2)
\le
2(8C_1C_2^2mP^3L)
\le
8C_1C_2^2mP^3N L
\le h_0\varepsilon_0^2,
$$

where the middle inequality uses $N\ge2$. For the second desired inequality, multiply by $2C_2P\varepsilon_0>0$. Since $\varepsilon_0<1/2$,

$$
C_1N(2C_2P\varepsilon_0)\le C_1NC_2P.
$$

Also $1\le C_2mP^2$ and $L>1/2$, hence $1\le 8C_2mP^2L$, so

$$
C_1NC_2P
\le
(C_1NC_2P)(8C_2mP^2L)
=
8C_1C_2^2mP^3NL
\le h_0\varepsilon_0^2.
$$

Both conclusions follow after dividing by the positive factors.

## D6. `Formalism.HermitianLattices.GenusMassVolumes.joint_lower_bound`

This theorem proves `Formalism.HermitianLattices.GenusMassVolumes.JointLowerBound`. Let $N$ be a natural number, let $\lambda$ be a real-valued function on the finite set $\operatorname{Fin}(N)=\{0,\dots,N-1\}$, let $s$ be a Boolean sign function on $\operatorname{Fin}(N)$, and let $d,d_\tau,c,\varepsilon_0,Z$ be real numbers. Assume first that

$$
a<b \implies \lambda(b)<\lambda(a)
$$

for all indices $a,b$.

Define

$$
p=\#\{a:s(a)=\mathrm{true}\},\qquad
q=\#\{a:s(a)=\mathrm{false}\},
$$

and

$$
\nu(a,b)=\#\{e:a<e<b\ \text{and}\ s(e)\ne s(a)\}.
$$

Assume

$$
0<d,\quad 0<c,\quad 0<\varepsilon_0,\quad \varepsilon_0<1,\quad 0<Z,\quad Z\le(1-\varepsilon_0)^{-1},
$$

and the following three named hypotheses.

First,

$$
\frac1c
=
\pi^{pq}\,
\frac{\left(\prod_{i=0}^{p-1}i!\right)\left(\prod_{i=0}^{q-1}i!\right)}
{\prod_{i=0}^{N-1}i!}.
$$

Second,

$$
d_\tau
=
\frac{
\prod_{a\in\operatorname{Fin}(N)}
\prod_{\substack{b\in\operatorname{Fin}(N)\\ a<b\\ s(a)=s(b)}}
\bigl(\lambda(a)-\lambda(b)+\nu(a,b)\bigr)}
{\left(\prod_{i=0}^{p-1}i!\right)\left(\prod_{i=0}^{q-1}i!\right)}.
$$

Third,

$$
\frac1d
\le
\frac{c}{d_\tau}
\left(
\prod_{a\in\operatorname{Fin}(N)}
\prod_{\substack{b\in\operatorname{Fin}(N)\\ a<b\\ s(a)\ne s(b)}}
\frac{\pi}{\lambda(a)-\lambda(b)+(b.val-a.val)}
\right)Z.
$$

Here $b.val$ and $a.val$ are the underlying natural-number values, coerced to real numbers, and $\nu(a,b)$ is coerced to a real number. The conclusion is

$$
(1-\varepsilon_0)\,
\frac{
\prod_{a\in\operatorname{Fin}(N)}
\prod_{\substack{b\in\operatorname{Fin}(N)\\ a<b}}
\bigl(\lambda(a)-\lambda(b)\bigr)}
{\prod_{i=0}^{N-1}i!}
\le d.
$$

All products are finite products over the indicated filtered index sets, and $i!$ denotes the factorial of the natural number $i$, cast to a real number.

Proof: The proof first establishes a private auxiliary counting lemma, proved immediately before this theorem: for every $N$ and sign function $s$,

$$
\sum_{a\in\operatorname{Fin}(N)}
\#\{b:a<b,\ s(a)\ne s(b)\}
=
p\,q.
$$

This is proved by writing the count as a double sum of indicator functions for the two ordered sign patterns $(\mathrm{true},\mathrm{false})$ and $(\mathrm{false},\mathrm{true})$, and then using commutativity of finite sums.

Now set

$$
F_p=\prod_{i=0}^{p-1}i!,\qquad
F_q=\prod_{i=0}^{q-1}i!,\qquad
F_N=\prod_{i=0}^{N-1}i!,
$$

all positive. Define

$$
P_c=
\prod_{a}\prod_{\substack{b\\a<b\\s(a)=s(b)}}
(\lambda(a)-\lambda(b)+\nu(a,b)),
$$

$$
P_{c0}=
\prod_{a}\prod_{\substack{b\\a<b\\s(a)=s(b)}}
(\lambda(a)-\lambda(b)),
$$

$$
P_n=
\prod_{a}\prod_{\substack{b\\a<b\\s(a)\ne s(b)}}
(\lambda(a)-\lambda(b)+(b.val-a.val)),
$$

$$
P_{n0}=
\prod_{a}\prod_{\substack{b\\a<b\\s(a)\ne s(b)}}
(\lambda(a)-\lambda(b)).
$$

The strict decreasing hypothesis on $\lambda$ makes $\lambda(a)-\lambda(b)>0$ whenever $a<b$, so $P_{c0}>0$ and $P_{n0}>0$. Since $\nu(a,b)\ge0$, one has $P_{c0}\le P_c$. Since $b.val-a.val\ge0$ for $a<b$, one has $P_{n0}\le P_n$. Hence $P_c>0$ and $P_n>0$.

Splitting the product over all pairs $a<b$ according to whether $s(a)=s(b)$ or $s(a)\ne s(b)$, the proof obtains

$$
\prod_{a}\prod_{b:a<b}(\lambda(a)-\lambda(b))
=
P_{c0}P_{n0}.
$$

Using the counting lemma, the product of the constants $\pi$ over the opposite-sign pairs has $pq$ factors, so

$$
\prod_{a}\prod_{\substack{b:a<b\\s(a)\ne s(b)}}
\frac{\pi}{\lambda(a)-\lambda(b)+(b.val-a.val)}
=
\frac{\pi^{pq}}{P_n}.
$$

From the first named hypothesis, the proof derives

$$
c=\frac{F_N}{\pi^{pq}F_pF_q}.
$$

Together with the second named hypothesis $d_\tau=P_c/(F_pF_q)$, substitution into the third named hypothesis simplifies its right-hand side to

$$
\frac{F_N Z}{P_c P_n}.
$$

Thus

$$
\frac1d\le \frac{F_N Z}{P_c P_n}.
$$

Cross-multiplying positive quantities gives

$$
P_cP_n\le d\,F_N Z.
$$

Because $0<\varepsilon_0<1$, one has $1-\varepsilon_0>0$. Multiplying $Z\le(1-\varepsilon_0)^{-1}$ by $1-\varepsilon_0$ gives

$$
(1-\varepsilon_0)Z\le1.
$$

Now combine

$$
P_{c0}P_{n0}\le P_cP_n\le dF_NZ
$$

to get

$$
(1-\varepsilon_0)P_{c0}P_{n0}
\le
(1-\varepsilon_0)dF_NZ
=
dF_N\bigl((1-\varepsilon_0)Z\bigr)
\le dF_N.
$$

Dividing by $F_N>0$ and using the splitting identity for the all-pairs product gives exactly the desired conclusion.
