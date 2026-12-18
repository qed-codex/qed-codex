---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/GaussianIntegralFormula.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes six analytic and comparison estimates used in genus-mass volume bounds. The main results are a finite-dimensional complex Gaussian integral formula, an exponential tail estimate, a degree–factorial upper bound, a rescaled epsilon-threshold lemma, a joint lower bound for products of Vandermonde-type factors, and a one-dimensional Gaussian ray integral. The central ideas are coordinate factorization of Gaussian integrands, elementary comparison of powers with exponentials, explicit rearrangement of factorial and power expressions, and a sign-splitting double count for products over ordered pairs of indices.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.gaussian_integral_formula -->
**Theorem 1 (Complex Gaussian integral formula).** Let $\mathcal I$ be a finite index set. For each $j\in\mathcal I$, let $w_j>0$. Then
$$
\int_{\mathbb C^{\mathcal I}}
\exp\left(-\sum_{j\in\mathcal I} w_j \lVert z_j\rVert^2\right)\,dz
=
\prod_{j\in\mathcal I}\frac{\pi}{w_j},
$$
where $dz$ is Lebesgue measure on the finite-dimensional real vector space $\mathbb C^{\mathcal I}$.

Proof. The integrand is the product over $j$ of the functions $\exp(-w_j\lVert z_j\rVert^2)$. Since the integrand is nonnegative, the product integral over $\mathbb C^{\mathcal I}$ factors as the product of the coordinate integrals. For each coordinate, the complex Gaussian integral is
$$
\int_{\mathbb C} e^{-w_j\lVert x\rVert^2}\,dx=\frac{\pi}{w_j},
$$
viewing $\mathbb C$ as $\mathbb R^2$. The positivity $w_j>0$ ensures convergence and the displayed one-dimensional formula. Multiplying over the finite index set gives the result.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.exponential_tail_integral -->
**Theorem 2 (Exponential tail estimate).** For every integer $n_{\mathrm E}\ge1$ and every real $\alpha_{\mathrm E}\ge n_{\mathrm E}$,
$$
\int_{1}^{\infty} s^{\,n_{\mathrm E}-1} e^{-\alpha_{\mathrm E} s}\,ds
\le e^{-\alpha_{\mathrm E}}.
$$

Proof. Put $\beta_{\mathrm E}=\alpha_{\mathrm E}-(n_{\mathrm E}-1)$. The hypothesis $\alpha_{\mathrm E}\ge n_{\mathrm E}$ gives $\beta_{\mathrm E}\ge1$. For $s\ge1$, the inequality $s\le e^{s-1}$ implies
$$
s^{\,n_{\mathrm E}-1}\le e^{(n_{\mathrm E}-1)(s-1)}.
$$
Hence
$$
s^{\,n_{\mathrm E}-1}e^{-\alpha_{\mathrm E}s}
\le e^{-(n_{\mathrm E}-1)}e^{-\beta_{\mathrm E}s}.
$$
Integrating over $s>1$ and using $\beta_{\mathrm E}>0$,
$$
\int_{1}^{\infty} s^{\,n_{\mathrm E}-1} e^{-\alpha_{\mathrm E}s}\,ds
\le e^{-(n_{\mathrm E}-1)}\int_{1}^{\infty}e^{-\beta_{\mathrm E}s}\,ds
=
\frac{e^{-\alpha_{\mathrm E}}}{\beta_{\mathrm E}}
\le e^{-\alpha_{\mathrm E}},
$$
because $\beta_{\mathrm E}\ge1$. The comparison of integrals is justified by nonnegativity and integrability of the bounding exponential.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.joint_upper_bound -->
**Theorem 3 (Degree–factorial upper bound).** Let $p_{\mathrm U},q_{\mathrm U},N_{\mathrm U}$ be natural numbers with $N_{\mathrm U}\ge1$, and let $d_{\mathrm U},\delta_{\mathrm U},c_{\mathrm U},c_{0,\mathrm U},\lambda_{\mathrm U}$ be positive real numbers. Suppose
$$
\frac{1}{c_{\mathrm U}}\le \pi^{p_{\mathrm U}q_{\mathrm U}},
\qquad
c_{\mathrm U}
\left(
\pi^{p_{\mathrm U}q_{\mathrm U}}
\frac{\left(c_{0,\mathrm U}/(2N_{\mathrm U}\lambda_{\mathrm U})\right)^{p_{\mathrm U}q_{\mathrm U}}}
{(p_{\mathrm U}q_{\mathrm U})!}
\right)
\frac{\delta_{\mathrm U}}{4}
\le
\frac{\delta_{\mathrm U}^{\,2}}{d_{\mathrm U}}.
$$
Then
$$
d_{\mathrm U}
\le
4\delta_{\mathrm U}
\left(
\frac{2}{c_{0,\mathrm U}}\,(p_{\mathrm U}q_{\mathrm U})\,N_{\mathrm U}\,\lambda_{\mathrm U}
\right)^{p_{\mathrm U}q_{\mathrm U}}.
$$

Proof. Set $r_{\mathrm U}=p_{\mathrm U}q_{\mathrm U}$,
$$
A_{\mathrm U}=\left(\frac{c_{0,\mathrm U}}{2N_{\mathrm U}\lambda_{\mathrm U}}\right)^{r_{\mathrm U}},
\qquad
B_{\mathrm U}=\left(\frac{2N_{\mathrm U}\lambda_{\mathrm U}}{c_{0,\mathrm U}}\right)^{r_{\mathrm U}}.
$$
Then $A_{\mathrm U}B_{\mathrm U}=1$. The positivity of $c_{0,\mathrm U},\lambda_{\mathrm U}$ and $N_{\mathrm U}\ge1$ gives $A_{\mathrm U},B_{\mathrm U}>0$, and $r_{\mathrm U}!>0$. From $1/c_{\mathrm U}\le\pi^{r_{\mathrm U}}$ and $c_{\mathrm U}>0$ we get $1\le c_{\mathrm U}\pi^{r_{\mathrm U}}$. Combining this with the second hypothesis yields
$$
\frac{A_{\mathrm U}}{r_{\mathrm U}!}\frac{\delta_{\mathrm U}}{4}
\le
\frac{\delta_{\mathrm U}^{\,2}}{d_{\mathrm U}}.
$$
Using $d_{\mathrm U}>0$ and $\delta_{\mathrm U}>0$, rearrangement gives
$$
d_{\mathrm U}A_{\mathrm U}\le 4\delta_{\mathrm U}r_{\mathrm U}!.
$$
Therefore
$$
d_{\mathrm U}
=d_{\mathrm U}A_{\mathrm U}B_{\mathrm U}
\le 4\delta_{\mathrm U}r_{\mathrm U}!B_{\mathrm U}
\le 4\delta_{\mathrm U}r_{\mathrm U}^{r_{\mathrm U}}
\left(\frac{2N_{\mathrm U}\lambda_{\mathrm U}}{c_{0,\mathrm U}}\right)^{r_{\mathrm U}}
=
4\delta_{\mathrm U}
\left(
\frac{2}{c_{0,\mathrm U}}r_{\mathrm U}N_{\mathrm U}\lambda_{\mathrm U}
\right)^{r_{\mathrm U}},
$$
where we used the elementary factorial bound $r_{\mathrm U}!\le r_{\mathrm U}^{r_{\mathrm U}}$. This is the claimed inequality.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.parameter_choice_bounds -->
**Theorem 4 (Rescaled epsilon bounds).** For every real $C_1>0$ and $C_2\ge1$, there exists a real constant $C_\star$ such that for all natural $p_\star,q_\star$ and all real $\varepsilon_0,h_0$ with $p_\star,q_\star\ge1$, $0<\varepsilon_0<1/2$, and
$$
\frac{C_\star\,\min(p_\star,q_\star)\,(p_\star q_\star)^3\,(p_\star+q_\star)\log(p_\star+q_\star)}
{\varepsilon_0^2}
\le h_0,
$$
the number
$$
\varepsilon_\star=\frac{\varepsilon_0}{C_2\,p_\star q_\star}
$$
satisfies
$$
C_1(2p_\star q_\star)\log(2p_\star q_\star)
\le
\frac{h_0\,\varepsilon_\star^2}{4\min(p_\star,q_\star)}
$$
and
$$
C_1(p_\star+q_\star)
\le
\frac{\varepsilon_\star h_0}{2}.
$$
One may take $C_\star=8C_1C_2^2$.

Proof. Choose $C_\star=8C_1C_2^2$. Put
$$
P_\star=p_\star q_\star,\qquad
M_\star=\min(p_\star,q_\star),\qquad
S_\star=p_\star+q_\star,\qquad
L_\star=\log S_\star.
$$
Since $p_\star,q_\star\ge1$, we have $S_\star\ge2$ and $L_\star>1/2$. Also $2P_\star\le S_\star^2$, because $(p_\star-q_\star)^2\ge0$, hence
$$
\log(2P_\star)\le 2L_\star.
$$
The assumed inequality says
$$
8C_1C_2^2\,M_\star P_\star^3 S_\star L_\star
\le h_0\varepsilon_0^2.
$$
For the first bound, substituting $\varepsilon_\star$ reduces the desired inequality to
$$
8C_1C_2^2 M_\star P_\star^3\log(2P_\star)
\le h_0\varepsilon_0^2.
$$
This follows from $\log(2P_\star)\le2L_\star$ and $S_\star\ge2$. For the second bound, substituting $\varepsilon_\star$ reduces it to
$$
2C_1C_2P_\star S_\star\le h_0\varepsilon_0.
$$
Since $\varepsilon_0<1/2$, we have $h_0\varepsilon_0\ge2h_0\varepsilon_0^2$; the assumed inequality makes $h_0>0$. Hence
$$
h_0\varepsilon_0
\ge
16C_1C_2^2 M_\star P_\star^3 S_\star L_\star.
$$
Because $C_2\ge1$, $M_\star\ge1$, $P_\star\ge1$, and $L_\star>1/2$, the right-hand side is at least $2C_1C_2P_\star S_\star$. Rearranging gives the second displayed inequality.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.joint_lower_bound -->
**Theorem 5 (Joint lower bound).** Let $N_{\mathrm L}$ be a natural number. Let $\lambda_{\mathrm L}$ be a real-valued function on the ordered index set $\{0,\dots,N_{\mathrm L}-1\}$, and let $\sigma_{\mathrm L}$ assign to each index one of two signs $\mathsf T,\mathsf F$. Assume $\lambda_{\mathrm L}$ is strictly decreasing: if $a<b$, then $\lambda_{\mathrm L}(b)<\lambda_{\mathrm L}(a)$. Put
$$
r_{\mathrm L}=\#\{a:\sigma_{\mathrm L}(a)=\mathsf T\},
\qquad
s_{\mathrm L}=\#\{a:\sigma_{\mathrm L}(a)=\mathsf F\},
$$
and for indices $a,b$ put
$$
\nu_{\mathrm L}(a,b)
=
\#\{e:a<e<b,\ \sigma_{\mathrm L}(e)\ne\sigma_{\mathrm L}(a)\}.
$$
Let $d_{\mathrm L},\delta_{\mathrm L},c_{\mathrm L},\varepsilon_{\mathrm L},Z_{\mathrm L}$ be real numbers with
$$
0<d_{\mathrm L},\qquad
0<c_{\mathrm L},\qquad
0<\varepsilon_{\mathrm L}<1,\qquad
0<Z_{\mathrm L},\qquad
Z_{\mathrm L}\le(1-\varepsilon_{\mathrm L})^{-1}.
$$
Suppose
$$
\frac1{c_{\mathrm L}}
=
\pi^{r_{\mathrm L}s_{\mathrm L}}
\frac{
\left(\prod_{i=0}^{r_{\mathrm L}-1}i!\right)
\left(\prod_{i=0}^{s_{\mathrm L}-1}i!\right)}
{\prod_{i=0}^{N_{\mathrm L}-1}i!},
$$
$$
\delta_{\mathrm L}
=
\frac{
\prod_{a}\prod_{\substack{b>a\\ \sigma_{\mathrm L}(b)=\sigma_{\mathrm L}(a)}}
\left(\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)+\nu_{\mathrm L}(a,b)\right)}
{
\left(\prod_{i=0}^{r_{\mathrm L}-1}i!\right)
\left(\prod_{i=0}^{s_{\mathrm L}-1}i!\right)},
$$
and
$$
\frac1{d_{\mathrm L}}
\le
\frac{c_{\mathrm L}}{\delta_{\mathrm L}}
\left(
\prod_{a}\prod_{\substack{b>a\\ \sigma_{\mathrm L}(b)\ne\sigma_{\mathrm L}(a)}}
\frac{\pi}{\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)+(b_{\natural}-a_{\natural})}
\right)
Z_{\mathrm L},
$$
where $a_{\natural}$ and $b_{\natural}$ denote the underlying natural numbers of the indices $a$ and $b$. Then
$$
(1-\varepsilon_{\mathrm L})
\frac{
\prod_{a}\prod_{b>a}\left(\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)\right)}
{\prod_{i=0}^{N_{\mathrm L}-1}i!}
\le d_{\mathrm L}.
$$
Products over empty index sets are interpreted as $1$.

Proof. Define
$$
P_{\mathrm{same}}^+
=
\prod_{a}\prod_{\substack{b>a\\ \sigma_{\mathrm L}(b)=\sigma_{\mathrm L}(a)}}
\left(\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)+\nu_{\mathrm L}(a,b)\right),
$$
$$
P_{\mathrm{same}}
=
\prod_{a}\prod_{\substack{b>a\\ \sigma_{\mathrm L}(b)=\sigma_{\mathrm L}(a)}}
\left(\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)\right),
$$
$$
P_{\mathrm{opp}}^+
=
\prod_{a}\prod_{\substack{b>a\\ \sigma_{\mathrm L}(b)\ne\sigma_{\mathrm L}(a)}}
\left(\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)+(b_{\natural}-a_{\natural})\right),
$$
$$
P_{\mathrm{opp}}
=
\prod_{a}\prod_{\substack{b>a\\ \sigma_{\mathrm L}(b)\ne\sigma_{\mathrm L}(a)}}
\left(\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)\right).
$$
The strict decrease of $\lambda_{\mathrm L}$ makes every factor $\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)$ with $a<b$ positive, so $P_{\mathrm{same}},P_{\mathrm{opp}}>0$. Since $\nu_{\mathrm L}(a,b)\ge0$ and $b_{\natural}-a_{\natural}\ge0$ for $a<b$, we have
$$
P_{\mathrm{same}}\le P_{\mathrm{same}}^+,
\qquad
P_{\mathrm{opp}}\le P_{\mathrm{opp}}^+.
$$
Splitting the product over all pairs $a<b$ according to whether the signs agree or differ gives
$$
\prod_{a}\prod_{b>a}\left(\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)\right)
=
P_{\mathrm{same}}P_{\mathrm{opp}}.
$$
A double count of ordered pairs $(a,b)$ with $a<b$ and opposite signs gives
$$
\sum_a \#\{b>a:\sigma_{\mathrm L}(b)\ne\sigma_{\mathrm L}(a)\}
=
r_{\mathrm L}s_{\mathrm L}.
$$
Consequently
$$
\prod_{a}\prod_{\substack{b>a\\ \sigma_{\mathrm L}(b)\ne\sigma_{\mathrm L}(a)}}
\frac{\pi}{\lambda_{\mathrm L}(a)-\lambda_{\mathrm L}(b)+(b_{\natural}-a_{\natural})}
=
\frac{\pi^{r_{\mathrm L}s_{\mathrm L}}}{P_{\mathrm{opp}}^+}.
$$
Using the three displayed equations of the theorem, the inequality for $1/d_{\mathrm L}$ becomes
$$
\frac1{d_{\mathrm L}}
\le
\frac{F_{N_{\mathrm L}}Z_{\mathrm L}}{P_{\mathrm{same}}^+P_{\mathrm{opp}}^+},
$$
where $F_{N_{\mathrm L}}=\prod_{i=0}^{N_{\mathrm L}-1}i!$. Since all products and factorials are positive, this is equivalent to
$$
P_{\mathrm{same}}^+P_{\mathrm{opp}}^+
\le
d_{\mathrm L}F_{N_{\mathrm L}}Z_{\mathrm L}.
$$
Therefore
$$
P_{\mathrm{same}}P_{\mathrm{opp}}
\le
d_{\mathrm L}F_{N_{\mathrm L}}Z_{\mathrm L}.
$$
Because $0<\varepsilon_{\mathrm L}<1$, we have $1-\varepsilon_{\mathrm L}>0$, and from $Z_{\mathrm L}\le(1-\varepsilon_{\mathrm L})^{-1}$ we get
$$
(1-\varepsilon_{\mathrm L})Z_{\mathrm L}\le1.
$$
Multiplying the previous inequality by $1-\varepsilon_{\mathrm L}$ and dividing by $F_{N_{\mathrm L}}>0$ yields
$$
(1-\varepsilon_{\mathrm L})
\frac{P_{\mathrm{same}}P_{\mathrm{opp}}}{F_{N_{\mathrm L}}}
\le d_{\mathrm L},
$$
which is the claimed lower bound.

<!-- lean: Formalism.HermitianLattices.GenusMassVolumes.gaussian_ray_integral' -->
**Theorem 6 (Gaussian ray integral).** For every integer $n_{\mathrm G}\ge1$ and every real $t_0>0$, $Q>0$,
$$
\int_{0}^{\infty}
t^{\,n_{\mathrm G}-1}
\exp\left(-\left(\frac{t}{t_0}\right)^2 Q\right)\,dt
=
\frac{t_0^{\,n_{\mathrm G}}\,\Gamma(n_{\mathrm G}/2)}
{2\,Q^{\,n_{\mathrm G}/2}}.
$$

Proof. Use the standard gamma integral: for $\rho>0$, $\eta>-1$, and $\theta>0$,
$$
\int_{0}^{\infty} x^{\eta}e^{-\theta x^{\rho}}\,dx
=
\frac{\Gamma((\eta+1)/\rho)}{\rho\,\theta^{(\eta+1)/\rho}}.
$$
Take $\rho=2$, $\eta=n_{\mathrm G}-1$, and $\theta=Q/t_0^2$. The hypotheses $n_{\mathrm G}\ge1$, $t_0>0$, and $Q>0$ give $\eta>-1$ and $\theta>0$. Since $(t/t_0)^2Q=(Q/t_0^2)t^2$ and $t^{n_{\mathrm G}-1}=t^{(n_{\mathrm G})-1}$ for $t>0$, the standard formula gives
$$
\int_{0}^{\infty}
t^{\,n_{\mathrm G}-1}
e^{-(Q/t_0^2)t^2}\,dt
=
\frac{\Gamma(n_{\mathrm G}/2)}
{2\,(Q/t_0^2)^{n_{\mathrm G}/2}}
=
\frac{t_0^{\,n_{\mathrm G}}\,\Gamma(n_{\mathrm G}/2)}
{2\,Q^{\,n_{\mathrm G}/2}}.
$$
This is the claimed identity.
