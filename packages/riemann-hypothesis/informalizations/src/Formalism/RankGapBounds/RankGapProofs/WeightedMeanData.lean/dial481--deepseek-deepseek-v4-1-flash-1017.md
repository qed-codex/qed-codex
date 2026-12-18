---
module: "src/Formalism/RankGapBounds/RankGapProofs/WeightedMeanData.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The module develops finite weighted and unweighted averaging inequalities, proves a logarithmic comparison estimate, defines a collection of auxiliary quantities for a Hida-type data structure, and culminates in an algebraic identity relating a divergence-type sum to a main term and explicit counting/error constants. The central result is the key identity for the data object \(D\): under positivity of \(v_D\), \(f\), and the logarithmic weights \(\omega_D(u_0,j,\rho)\), the quantity
\[
S_{\mathrm{Div},D}-A_D A_2(D,C,u_0)+m A_D\ell_{g,D}
\]
equals
\[
\mathrm{Main}_D(u_0)+A_D\left(c_{\mathrm{Count},C}\left(L_D+\frac{m^2L_D}{k_D}\right)+\frac{2\log\Gamma_D}{f k_D}\right).
\]
The proof is an elementary rearrangement using the laws of logarithms. 

## Finite Means

Let \(I\) be a finite index set. For a weight function \(\delta:I\to\mathbb R\) and functions \(\alpha,\beta:I\to\mathbb R\), define the weighted mean by
\[
M_\delta(\alpha)=\frac{\sum_{i\in I}\delta_i\alpha_i}{\sum_{i\in I}\delta_i},
\]
and the unweighted mean by
\[
\mathcal U(\alpha)=\frac{1}{|I|}\sum_{i\in I}\alpha_i.
\]
The displayed formulas are the formal real expressions used in the source; in the intended applications the index set is nonempty and the relevant weights are positive, so the denominators are nonzero. When a denominator vanishes, the formal totalized convention is understood.

**Lemma 1 (Positivity of total weight).** If \(I\) is nonempty and \(\delta_i>0\) for every \(i\in I\), then
\[
\sum_{i\in I}\delta_i>0.
\]
Indeed, this is a finite sum of positive terms over a nonempty index set.

**Lemma 2 (Monotonicity of weighted mean).** If \(\delta_i>0\) for all \(i\) and \(\alpha_i\le\beta_i\) for all \(i\), then
\[
M_\delta(\alpha)\le M_\delta(\beta).
\]
For nonempty \(I\), the total weight \(\sum_i\delta_i\) is positive by Lemma 1, and the numerator inequality \(\sum_i\delta_i\alpha_i\le\sum_i\delta_i\beta_i\) follows by multiplying the pointwise inequalities by the positive weights and summing. Division by the positive total weight preserves the inequality. In the empty formal case the assertion is the trivial totalized one.

**Lemma 3 (Additivity of weighted mean).** For any finite \(I\),
\[
M_\delta(\alpha+\beta)=M_\delta(\alpha)+M_\delta(\beta).
\]
This follows from linearity of finite sums and the identity
\[
\frac{\sum_i\delta_i(\alpha_i+\beta_i)}{\sum_i\delta_i}
=
\frac{\sum_i\delta_i\alpha_i}{\sum_i\delta_i}
+
\frac{\sum_i\delta_i\beta_i}{\sum_i\delta_i},
\]
with the formal convention when the denominator vanishes.

**Lemma 4 (Weighted mean of a constant).** If \(I\) is nonempty and \(\delta_i>0\) for all \(i\), then for every real \(c\),
\[
M_\delta(c)=c.
\]
Indeed, \(\sum_i\delta_i c=c\sum_i\delta_i\), and the positive total weight is nonzero by Lemma 1.

**Lemma 5 (Upper bound for weighted mean).** If \(I\) is nonempty, \(\delta_i>0\) for all \(i\), and \(\alpha_i\le c\) for all \(i\), then
\[
M_\delta(\alpha)\le c.
\]
Apply Lemma 2 to \(\alpha\) and the constant function \(c\), then use Lemma 4. The positivity of the weights is used exactly to justify monotonicity.

**Lemma 6 (Difference bound for weighted mean).** If \(I\) is nonempty, \(\delta_i>0\) for all \(i\), and \(c-\beta_i\le\alpha_i\) for all \(i\), then
\[
c-M_\delta(\beta)\le M_\delta(\alpha).
\]
The pointwise hypothesis gives \(c\le \alpha_i+\beta_i\). By Lemma 2 applied to the constant function \(c\) and \(\alpha+\beta\),
\[
c=M_\delta(c)\le M_\delta(\alpha+\beta).
\]
Using Lemma 3, \(M_\delta(\alpha+\beta)=M_\delta(\alpha)+M_\delta(\beta)\), hence \(c-M_\delta(\beta)\le M_\delta(\alpha)\).

**Lemma 7 (Monotonicity of unweighted mean).** If \(\alpha_i\le\beta_i\) for all \(i\), then
\[
\mathcal U(\alpha)\le\mathcal U(\beta).
\]
Summing the pointwise inequalities gives \(\sum_i\alpha_i\le\sum_i\beta_i\), and multiplying by the nonnegative factor \(1/|I|\) preserves the inequality.

**Lemma 8 (Additivity of unweighted mean).** For any finite \(I\),
\[
\mathcal U(\alpha+\beta)=\mathcal U(\alpha)+\mathcal U(\beta).
\]
This is immediate from linearity of finite sums.

**Lemma 9 (Homogeneity of unweighted mean).** For any real \(c\),
\[
\mathcal U(c\alpha)=c\,\mathcal U(\alpha).
\]
Again this follows from linearity of finite sums.

**Lemma 10 (Unweighted mean of a constant).** If \(I\) is nonempty, then for every real \(c\),
\[
\mathcal U(c)=c.
\]
The sum of the constant function is \(|I|c\), and \(|I|\ne0\).

**Lemma 11 (Combination bound for unweighted mean).** Suppose \(I\) is nonempty, \(\xi,\eta,\theta,\upsilon,\chi:I\to\mathbb R\), and \(p,q,\kappa\in\mathbb R\). If
\[
\xi_i\le \eta_i+\theta_i+p\upsilon_i+q\chi_i+\kappa
\]
for every \(i\), then
\[
\mathcal U(\xi)\le
\mathcal U(\eta)+\mathcal U(\theta)+p\,\mathcal U(\upsilon)+q\,\mathcal U(\chi)+\kappa.
\]
Apply Lemma 7 to the pointwise inequality, then use additivity, homogeneity, and the constant-value formula from Lemmas 8–10.

## A Logarithmic Comparison Estimate

**Lemma 12 (Logarithmic bound).** Let \(u,r,x,\beta,U\) be real numbers satisfying
\[
u\ge0,\qquad r>0,\qquad r\le x\beta,\qquad \beta>0,\qquad x>0,\qquad u\le U.
\]
Then
\[
u\log\left(1+\frac{r}{u}\right)\le \log(1+x)(U+\beta),
\]
where the left side is interpreted as \(0\) when \(u=0\).

If \(u=0\), the left side is \(0\), while \(x>0\) gives \(\log(1+x)>0\), and \(U\ge u=0\) together with \(\beta>0\) gives \(U+\beta>0\), so the inequality is immediate.

Assume now \(u>0\). The elementary inequality
\[
\log y\le \log(1+x)+\frac{y}{1+x}-1\qquad (y>0)
\]
follows from \(\log z\le z-1\) applied to \(z=y/(1+x)\). Taking \(y=1+r/u\) gives
\[
u\log\left(1+\frac{r}{u}\right)
\le
u\log(1+x)+\frac{u}{1+x}+\frac{r}{1+x}-u.
\]
Here \(u>0\) was used to form \(r/u\), and \(r>0\) ensures \(1+r/u>0\). Since \(u\ge0\),
\[
-u+\frac{u}{1+x}\le 0.
\]
Since \(r\le x\beta\) and \(1/(1+x)>0\),
\[
\frac{r}{1+x}\le \beta\frac{x}{1+x}
=\beta\left(1-\frac{1}{1+x}\right).
\]
For \(x>0\), one has
\[
1-\frac{1}{1+x}\le \log(1+x),
\]
so, because \(\beta>0\),
\[
\beta\left(1-\frac{1}{1+x}\right)\le \beta\log(1+x).
\]
Finally, \(u\le U\) and \(\log(1+x)>0\) give
\[
u\log(1+x)\le U\log(1+x).
\]
Combining these estimates yields
\[
u\log\left(1+\frac{r}{u}\right)
\le U\log(1+x)+\beta\log(1+x)
=\log(1+x)(U+\beta).
\]

## Hida-Type Data and Auxiliary Quantities

Let \(\Lambda\) be a finite type, let \(W:\Lambda\to\mathrm{Type}\) be a family of finite nonempty types, let \(\mathcal T\) be a finite type, and let \(m,f\) be natural numbers. A data object \(D\) carries real parameters
\[
x_D,\ \varepsilon_D,\ a_D,\ b_D,\ b'_D,\ k_D,\ L_D,\ L^a_D,\ B_{0,D},\ N_{c,D},\ \gamma_D,\ L^{pL}_D,\ v_D,\ \ell_{g,D},\ \log\Gamma_D,
\]
a function \(a_{T,D}:\mathcal T\to\mathbb R\), and a function
\[
\omega_D:\Lambda\to\mathrm{Fin}(m)\to\mathrm{Fin}(f)\to\mathbb R.
\]
It also carries functions
\[
d_D,\ T_D,\ \mu_D,\ \mu^{\max}_D,\ h_D : \prod_{u_0\in\Lambda} \bigl(W(u_0)\to\mathbb R\bigr)
\]
and real scalars \(\delta_D,\eta_D,\epsilon_D\in\mathbb R\) (corresponding to the fields `d`, `T`, `muN`, `muMaxN`, `h`, `delBar`, `etaBar`, and `eBar`), from which one defines for each \(u_0\in\Lambda\) the weighted mean
\[
s_D(u_0)=M_{d_D(u_0,\cdot)}\bigl(u\mapsto \mu_D(u_0,u)-h_D(u_0,u)\bigr)
\]
and the quantity
\[
\mathrm{uF}_D(u_0)=\sup_{u\in W(u_0)}\bigl(\mu^{\max}_D(u_0,u)-h_D(u_0,u)\bigr)-s_D(u_0).
\]

A constants object \(C\) supplies real numbers
\[
c_{\mathrm{Div},C},\quad e_{\mathrm{Div},C},\quad c_{E,C},\quad c_{H,C},\quad c_{\mathrm{Count},C},\quad c_{\mathrm{Slope},C},\quad c_{\mathrm{Sl1},C}.
\]

Define
\[
N_T(D)=|\mathcal T|,
\qquad
A_D=\sum_{t\in\mathcal T}a_{T,D}(t).
\]
Let
\[
\Phi(y)=y\log y-y,
\qquad
\mathrm{logOm}_D=\gamma_D+\log\left(\frac{\pi}{v_D}\right)-L^{pL}_D.
\]
Define the imported variance-type expression
\[
V_D(C)
=
2m\,c_{E,C}B_{0,D}
+
c_{H,C}\bigl(N_T(D)a_D L^a_D+m B_{0,D}\bigr)
+
A_D\bigl(c_{\mathrm{Count},C}\log k_D\bigr),
\]
where \(m\) is viewed as a real scalar. Define
\[
A_2(D,C,u_0)
=
\sum_{j=1}^{m}\frac1f\sum_{\rho=1}^{f}
\log\left(\frac{\omega_D(u_0,j,\rho)v_D}{\pi}\right)
+
m\ell_{g,D}
-
c_{\mathrm{Count},C}\left(L_D+\frac{m^2L_D}{k_D}\right)
-
\frac{2\log\Gamma_D}{f k_D}.
\]
Define
\[
S_{\mathrm{Div},D}
=
\sum_{t\in\mathcal T}
m\left(\Phi(a_{T,D}(t))-a_{T,D}(t)\mathrm{logOm}_D\right),
\]
and
\[
E_{\mathrm{Div},D,C}
=
c_{\mathrm{Div},C}N_T(D)a_D L^a_D
+
c_{\mathrm{Div},C}m(B_{0,D}+N_{c,D})x_D^{e_{\mathrm{Div},C}\varepsilon_D},
\]
where the last term uses real exponentiation. The auxiliary constants are then
\[
K_5(D,C,u_0)
=
c_{\mathrm{Slope},C}N_T(D)a_D L^a_D\left(1+\frac{m}{k_D}\right)
+
m\bigl(A_D\ell_{g,D}+c_{E,C}B_{0,D}\bigr)
+
S_{\mathrm{Div},D}
-
A_D A_2(D,C,u_0)
+
E_{\mathrm{Div},D,C},
\]
\[
K_3(D,C)
=
c_{\mathrm{Slope},C}N_T(D)a_D L^a_D\left(2+\frac{m}{k_D}\right)
+
V_D(C)
+
c_{\mathrm{Sl1},C}m B_{0,D},
\]
\[
K_7(D,C)
=
c_{\mathrm{Sl1},C}N_T(D)m\left(\frac{a_D}{k_D}+b'_D\right)
\bigl(c_{\mathrm{Count},C}mL_D\bigr)
+
c_{\mathrm{Sl1},C}m B_{0,D},
\]
and
\[
K_0(D,C)
=
A_D\left(
c_{\mathrm{Count},C}\left(L_D+\frac{m^2L_D}{k_D}\right)
+
\frac{2\log\Gamma_D}{f k_D}
\right)
+
E_{\mathrm{Div},D,C}
+
m c_{E,C}B_{0,D}
+
c_{\mathrm{Slope},C}N_T(D)a_D L^a_D\left(1+\frac{m}{k_D}\right).
\]
The imported main term used in the key identity is
\[
\mathrm{Main}_D(u_0)
=
\sum_{j=1}^{m}\sum_{t\in\mathcal T}
a_{T,D}(t)
\left(
\log a_{T,D}(t)-1-\gamma_D+L^{pL}_D
-
\frac1f\sum_{\rho=1}^{f}\log\omega_D(u_0,j,\rho)
\right).
\]

A data object \(D\) and constants \(C\) satisfy the Hida setting, written \(\mathcal H(D,C)\), if
\[
0<x_D,\quad 0<b_D,\quad 0\le a_D,\quad 0\le b'_D,\quad 0<k_D,\quad 0<v_D,\quad 0<f,
\]
\[
0\le a_{T,D}(t)\ \text{for all }t,\qquad
0<\omega_D(u_0,j,\rho)\ \text{for all }u_0,j,\rho,
\]
\[
0<d_D(u_0,u),\qquad
0<T_D(u_0,u),\qquad
\mu_D(u_0,u)\le\mu^{\max}_D(u_0,u)
\ \text{for all }u_0,u,
\]
and
\[
0\le c_{\mathrm{Sl1},C},\qquad
\delta_D<1,\qquad
0\le\eta_D,\qquad
0\le\epsilon_D,\qquad
\epsilon_D\le \frac14.
\]

## Nonnegativity and Summation Lemmas

**Lemma 13 (Nonnegativity of \(N_T\)).** For any data object \(D\),
\[
N_T(D)\ge0.
\]
Indeed, \(N_T(D)=|\mathcal T|\) is the cardinality of a finite type, viewed as a real number, and is nonnegative.

**Lemma 14 (Nonnegativity of \(A_D\)).** If \(\mathcal H(D,C)\) holds, then
\[
A_D\ge0.
\]
The Hida setting includes \(a_{T,D}(t)\ge0\) for every \(t\in\mathcal T\), and \(A_D=\sum_t a_{T,D}(t)\) is a finite sum of nonnegative terms.

**Lemma 15 (Factoring a constant from the \(a_T\)-sum).** For every real \(g\),
\[
\sum_{t\in\mathcal T}a_{T,D}(t)g=A_D g.
\]
This is just the distributivity of finite sums:
\[
\sum_t a_{T,D}(t)g
=
\left(\sum_t a_{T,D}(t)\right)g
=
A_D g.
\]

**Lemma 16 (Nonnegativity of \(\mathrm{uF}_D\)).** Assume \(\mathcal H(D,C)\). For every \(u_0\in\Lambda\), one has \(\mathrm{uF}_D(u_0)\ge 0\).

Recall that
\[
\mathrm{uF}_D(u_0)
=
\sup_{u\in W(u_0)}
\bigl(\mu^{\max}_D(u_0,u)-h_D(u_0,u)\bigr)
-
s_D(u_0),
\]
where \(s_D(u_0)\) is the weighted mean of \(\mu_D(u_0,u)-h_D(u_0,u)\) with weights \(d_D(u_0,u)\). Under the Hida setting, \(d_D(u_0,u)>0\) and \(\mu_D(u_0,u)\le\mu^{\max}_D(u_0,u)\) for all \(u\in W(u_0)\). Hence each \(\mu_D(u_0,u)-h_D(u_0,u)\) is at most the corresponding \(\mu^{\max}_D(u_0,u)-h_D(u_0,u)\). Since \(W(u_0)\) is finite and nonempty, the supremum is a maximum, and Lemma 5 gives
\[
s_D(u_0)
\le
\sup_{u\in W(u_0)}
\bigl(\mu^{\max}_D(u_0,u)-h_D(u_0,u)\bigr).
\]
Therefore \(\mathrm{uF}_D(u_0)\ge0\). The proof uses the Hida-setting positivity of the weights \(d_D\) and the Hida-setting inequality \(\mu_D\le\mu^{\max}_D\).

## The Key Identity

**Theorem 17 (Key identity).** Let \(D\) be a data object, \(C\) a constants object, and \(u_0\in\Lambda\). Assume
\[
v_D>0,\qquad f>0,\qquad \omega_D(u_0,j,\rho)>0\ \text{for all }j,\rho.
\]
Then
\[
S_{\mathrm{Div},D}-A_D A_2(D,C,u_0)+m A_D\ell_{g,D}
=
\mathrm{Main}_D(u_0)
+
A_D\left(
c_{\mathrm{Count},C}\left(L_D+\frac{m^2L_D}{k_D}\right)
+
\frac{2\log\Gamma_D}{f k_D}
\right).
\]
The identity is an identity of the displayed rational expressions; in the intended Hida setting one also has \(k_D>0\), so ordinary real division applies.

The proof proceeds by expanding the definitions and applying the laws of logarithms. Since \(v_D>0\),
\[
\log\left(\frac{\pi}{v_D}\right)=\log\pi-\log v_D.
\]
Thus
\[
S_{\mathrm{Div},D}
=
m\sum_{t\in\mathcal T}
a_{T,D}(t)\bigl(\log a_{T,D}(t)-1-\gamma_D+L^{pL}_D\bigr)
-
m A_D(\log\pi-\log v_D),
\]
where Lemma 15 was used to factor \(A_D\) out of the last term.

For each \(j,\rho\), the hypotheses \(v_D>0\) and \(\omega_D(u_0,j,\rho)>0\), together with \(\pi>0\), give
\[
\log\left(\frac{\omega_D(u_0,j,\rho)v_D}{\pi}\right)
=
\log\omega_D(u_0,j,\rho)+\log v_D-\log\pi.
\]
Summing over \(\rho\) and then \(j\), and using \(f>0\) to cancel \(\frac1f\cdot f\) in the constant term, gives
\[
\sum_{j=1}^{m}\frac1f\sum_{\rho=1}^{f}
\log\left(\frac{\omega_D(u_0,j,\rho)v_D}{\pi}\right)
=
\sum_{j=1}^{m}\frac1f\sum_{\rho=1}^{f}\log\omega_D(u_0,j,\rho)
+
m(\log v_D-\log\pi).
\]
Therefore
\[
A_2(D,C,u_0)
=
\sum_{j=1}^{m}\frac1f\sum_{\rho=1}^{f}\log\omega_D(u_0,j,\rho)
+
m(\log v_D-\log\pi)
+
m\ell_{g,D}
-
c_{\mathrm{Count},C}\left(L_D+\frac{m^2L_D}{k_D}\right)
-
\frac{2\log\Gamma_D}{f k_D}.
\]
Substituting this expression and the expansion of \(S_{\mathrm{Div},D}\) into
\[
S_{\mathrm{Div},D}-A_D A_2(D,C,u_0)+m A_D\ell_{g,D},
\]
the terms \(m A_D(\log v_D-\log\pi)\) cancel, and the terms \(m A_D\ell_{g,D}\) also cancel. One obtains
\[
m\sum_{t\in\mathcal T}
a_{T,D}(t)\bigl(\log a_{T,D}(t)-1-\gamma_D+L^{pL}_D\bigr)
-
A_D\sum_{j=1}^{m}\frac1f\sum_{\rho=1}^{f}\log\omega_D(u_0,j,\rho)
+
A_D c_{\mathrm{Count},C}\left(L_D+\frac{m^2L_D}{k_D}\right)
+
A_D\frac{2\log\Gamma_D}{f k_D}.
\]
On the other hand, expanding \(\mathrm{Main}_D(u_0)\) and using \(\sum_t a_{T,D}(t)=A_D\) for each fixed \(j\) gives
\[
\mathrm{Main}_D(u_0)
=
m\sum_{t\in\mathcal T}
a_{T,D}(t)\bigl(\log a_{T,D}(t)-1-\gamma_D+L^{pL}_D\bigr)
-
A_D\sum_{j=1}^{m}\frac1f\sum_{\rho=1}^{f}\log\omega_D(u_0,j,\rho).
\]
Comparing the last two displays yields the claimed identity. The hypotheses \(v_D>0\) and \(\omega_D>0\) are used to split the logarithms, and \(f>0\) is used in the cancellation of the factor \(f\) in the constant term.
