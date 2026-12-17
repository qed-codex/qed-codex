---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/FactorialProductRearrangement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, \(\log\) denotes the natural logarithm, \(\pi\) is the circle constant, and natural numbers appearing in real expressions are regarded as real numbers. The module establishes four analytic estimates and one algebraic identity used in mass/volume comparisons for Hermitian lattices. The central idea is that an interlaced pair of positive real sequences gives monotone upper bounds, lower bounds, and telescoping logarithmic estimates; these feed into product comparisons and volume estimates. Separately, a factorial-product rearrangement converts a shifted product of factorials into a closed form, which yields the final initial-sum identity.

## Interlaced logarithmic estimates

Let \(m_{\mathrm B}\in\mathbb N\), and let \(B_j,W_j\) be real sequences indexed by \(j\in\mathbb N\).

**Lemma 1 (lower bounds from interlacing).** Suppose \(1\le B_0\), suppose \(B_j<W_j\) for every \(j<m_{\mathrm B}\), and suppose \(W_j<B_{j+1}\) for every \(j+1<m_{\mathrm B}\). Then \(1\le B_j\) for every \(j<m_{\mathrm B}\).

Indeed, \(B_{j+1}>W_j>B_j\), so the lower bound propagates by induction.

**Lemma 2 (monotonicity of the upper sequence).** Under the two interlacing inequalities above, if \(i\le j<m_{\mathrm B}\), then \(W_i\le W_j\).

Indeed, consecutive terms satisfy \(W_j<B_{j+1}<W_{j+1}\).

**Lemma 3 (logarithmic telescoping).** Suppose \(1\le B_0\) and the interlacing inequalities hold. For every \(n<m_{\mathrm B}\),
\[
\sum_{j=0}^{n}\bigl(\log W_j-\log B_j\bigr)
\le \log W_n-\log B_0 .
\]
The proof is by induction on \(n\), using \(W_j<B_{j+1}\) to compare \(\log W_j\) with \(\log B_{j+1}\).

**Lemma 4 (chain bounds).** Let \(m_{\mathrm B}\ge1\) and \(L_{\mathrm B}\in\mathbb R\). Assume \(1\le B_0\), the interlacing inequalities, and \(W_{m_{\mathrm B}-1}\le 2e^{L_{\mathrm B}}\). Then for every \(j<m_{\mathrm B}\),
\[
1\le B_j,\qquad 1<W_j,\qquad \log B_j\le L_{\mathrm B}+\log 2,
\]
and
\[
0\le \sum_{j=0}^{m_{\mathrm B}-1}\bigl(\log W_j-\log B_j\bigr)
\le L_{\mathrm B}+\log 2.
\]
The upper bound uses monotonicity \(W_j\le W_{m_{\mathrm B}-1}\le 2e^{L_{\mathrm B}}\), while the lower bound uses \(B_j\ge1\) and \(B_j<W_j\). The sum bound follows from Lemma 3 and the top estimate.

**Lemma 5 (log-volume ratio bounds).** If \(\pi\le V_{\mathrm B}\) and \(\log V_{\mathrm B}\le L_{\mathrm B}\), then
\[
0\le \log\frac{V_{\mathrm B}}{\pi}\le L_{\mathrm B},
\qquad 0\le L_{\mathrm B}.
\]
This uses \(\pi>0\), \(V_{\mathrm B}\ge\pi>1\), and monotonicity of the logarithm.

**Theorem 1 (Bracket sum bound).** For all \(k_{\mathrm B},m_{\mathrm B}\in\mathbb N\), all \(L_{\mathrm B},V_{\mathrm B},G_{\mathrm B}\in\mathbb R\), and all real sequences \(B_j,W_j\), suppose
\[
1\le k_{\mathrm B},\quad 1\le m_{\mathrm B},\quad \pi\le V_{\mathrm B},\quad
\log V_{\mathrm B}\le L_{\mathrm B},\quad 1\le G_{\mathrm B},
\]
\[
1\le B_0,\qquad
B_j<W_j\ \ (j<m_{\mathrm B}),\qquad
W_j<B_{j+1}\ \ (j+1<m_{\mathrm B}),
\]
and
\[
W_{m_{\mathrm B}-1}\le 2e^{L_{\mathrm B}}.
\]
Then
\[
m_{\mathrm B}\log\frac{V_{\mathrm B}}{\pi}-L_{\mathrm B}
\le
\left((m_{\mathrm B}-1)+\frac{m_{\mathrm B}(m_{\mathrm B}-1)}{2k_{\mathrm B}}\right)
\log\frac{V_{\mathrm B}}{\pi},
\]
\[
m_{\mathrm B}\log G_{\mathrm B}
\le
\left(m_{\mathrm B}+\frac{m_{\mathrm B}(m_{\mathrm B}-1)}{2k_{\mathrm B}}\right)
\log G_{\mathrm B},
\]
and
\[
\sum_{j=0}^{m_{\mathrm B}-1}\log W_j
-(L_{\mathrm B}+\log 2)
-\frac{m_{\mathrm B}(L_{\mathrm B}+\log 2)}{k_{\mathrm B}}
\le
\frac{k_{\mathrm B}-1}{k_{\mathrm B}}
\sum_{j=0}^{m_{\mathrm B}-1}\log B_j .
\]
The proof applies Lemmas 4 and 5. The hypotheses \(k_{\mathrm B}\ge1\) and \(m_{\mathrm B}\ge1\) make all denominators positive and the range nonempty when needed; \(G_{\mathrm B}\ge1\) gives \(\log G_{\mathrm B}\ge0\); and the interlacing plus top bound give the logarithmic chain estimates.

## Interlaced product comparison

**Theorem 2 (Interlaced product comparison).** For all \(L_{\mathrm C},V_{\mathrm C},a_{\mathrm C},A_{\mathrm C}\in\mathbb R\), all \(m_{\mathrm C}\in\mathbb N\), and all real sequences \(B'_j,W'_j\), suppose
\[
1\le m_{\mathrm C},\quad \pi\le V_{\mathrm C},\quad \log V_{\mathrm C}\le L_{\mathrm C},
\]
\[
1\le B'_0,\qquad
B'_j<W'_j\ \ (j<m_{\mathrm C}),\qquad
W'_j<B'_{j+1}\ \ (j+1<m_{\mathrm C}),
\]
\[
W'_{m_{\mathrm C}-1}\le 2e^{L_{\mathrm C}},
\qquad 0<a_{\mathrm C},
\qquad |\log a_{\mathrm C}|\le A_{\mathrm C}.
\]
Put \(\kappa_{\mathrm C}=\pi/V_{\mathrm C}\). Then
\[
\prod_{j=0}^{m_{\mathrm C}-1}\frac{W'_jV_{\mathrm C}}{\pi}
=
\left(\frac{(\kappa_{\mathrm C}^{-1})^{m_{\mathrm C}-1}\prod_{j=0}^{m_{\mathrm C}-1}B'_j}{a_{\mathrm C}}\right)
\left(\kappa_{\mathrm C}^{-1}a_{\mathrm C}\prod_{j=0}^{m_{\mathrm C}-1}\frac{W'_j}{B'_j}\right),
\]
and
\[
\left|
\log\left(\prod_{j=0}^{m_{\mathrm C}-1}\frac{W'_jV_{\mathrm C}}{\pi}\right)
-\log\left(\frac{(\kappa_{\mathrm C}^{-1})^{m_{\mathrm C}-1}\prod_{j=0}^{m_{\mathrm C}-1}B'_j}{a_{\mathrm C}}\right)
\right|
\le 2L_{\mathrm C}+\log 2+A_{\mathrm C}.
\]
The first identity is algebraic: write \((V_{\mathrm C}/\pi)^{m_{\mathrm C}}=(V_{\mathrm C}/\pi)^{m_{\mathrm C}-1}(V_{\mathrm C}/\pi)\) and rearrange. For the logarithmic estimate, Lemma 4 gives
\[
0\le \sum_{j=0}^{m_{\mathrm C}-1}\log\frac{W'_j}{B'_j}\le L_{\mathrm C}+\log 2,
\]
Lemma 5 gives \(0\le \log(V_{\mathrm C}/\pi)\le L_{\mathrm C}\), and the hypothesis \(|\log a_{\mathrm C}|\le A_{\mathrm C}\) controls the remaining term. Positivity of all products follows from \(B'_0\ge1\), the interlacing inequalities, and \(a_{\mathrm C}>0\).

## Volume parameter bounds

**Theorem 3 (Volume parameter bounds).** For all natural numbers \(e_{\mathrm V},q_{\mathrm V},d_{\mathrm V}\) with
\[
2\le e_{\mathrm V},\qquad 3\le q_{\mathrm V},\qquad 7\le d_{\mathrm V},
\]
define
\[
n_{\mathrm V}=2^{e_{\mathrm V}},\qquad
r_{\mathrm V}=2^{(e_{\mathrm V}+1)-2^{-e_{\mathrm V}}}\sqrt{q_{\mathrm V}d_{\mathrm V}},
\qquad
v_{\mathrm V}=\frac{r_{\mathrm V}}{2}.
\]
Then
\[
\pi\le v_{\mathrm V}
\]
and
\[
\log v_{\mathrm V}
\le
\log(2n_{\mathrm V})+\frac12\log(q_{\mathrm V}d_{\mathrm V}).
\]
The lower bound uses \(e_{\mathrm V}\ge2\), which gives \(e_{\mathrm V}+1-2^{-e_{\mathrm V}}\ge2\), hence \(2^{e_{\mathrm V}+1-2^{-e_{\mathrm V}}}\ge4\), and \(q_{\mathrm V}d_{\mathrm V}\ge21\), hence \(\sqrt{q_{\mathrm V}d_{\mathrm V}}\ge4\). Thus \(v_{\mathrm V}\ge8\ge\pi\). For the logarithmic bound, expand both sides: the left side is
\[
(e_{\mathrm V}-2^{-e_{\mathrm V}})\log 2+\frac12\log(q_{\mathrm V}d_{\mathrm V}),
\]
while the right side is
\[
(e_{\mathrm V}+1)\log 2+\frac12\log(q_{\mathrm V}d_{\mathrm V}),
\]
so the difference is \((1+2^{-e_{\mathrm V}})\log 2>0\).

## Logarithmic volume growth

**Theorem 4 (Log-volume growth).** For all \(\varepsilon_{\mathrm L},C_{\mathrm L},A_{\mathrm L}\in\mathbb R\) with
\[
0<\varepsilon_{\mathrm L},\qquad 0\le C_{\mathrm L},\qquad 0\le A_{\mathrm L},
\]
there exists \(x_0\in\mathbb R\) such that for every \(x\ge x_0\) and all real \(n_{\mathrm L},q_{\mathrm L},d_{\mathrm L}\) satisfying
\[
1\le n_{\mathrm L},\quad 1\le q_{\mathrm L},\quad 1\le d_{\mathrm L},
\]
\[
n_{\mathrm L}\le x^{C_{\mathrm L}},\qquad
\log q_{\mathrm L}\le A_{\mathrm L}x^{\varepsilon_{\mathrm L}/5},
\qquad
\log d_{\mathrm L}\le A_{\mathrm L}x^{\varepsilon_{\mathrm L}/5}(\log x)^2,
\]
one has
\[
\log(2n_{\mathrm L})+\frac12\log(q_{\mathrm L}d_{\mathrm L})
\le x^{\varepsilon_{\mathrm L}}.
\]
The proof takes
\[
K_{\mathrm L}=\log2+\frac{5C_{\mathrm L}}{\varepsilon_{\mathrm L}}
+\frac{A_{\mathrm L}}2+\frac{25A_{\mathrm L}}{2\varepsilon_{\mathrm L}^2},
\qquad
x_0=\max\left(1,(K_{\mathrm L}+1)^{5/\varepsilon_{\mathrm L}}\right).
\]
For \(x\ge x_0\), one has \(x\ge1\) and \(x^{\varepsilon_{\mathrm L}/5}\ge K_{\mathrm L}+1\). The elementary inequality \(\log y\le y-1\) for \(y>0\), applied to \(y=x^{\varepsilon_{\mathrm L}/5}\), gives
\[
\log x\le \frac5{\varepsilon_{\mathrm L}}x^{\varepsilon_{\mathrm L}/5}.
\]
Combining this with \(n_{\mathrm L}\le x^{C_{\mathrm L}}\), the bounds on \(\log q_{\mathrm L}\) and \(\log d_{\mathrm L}\), and \(C_{\mathrm L},A_{\mathrm L}\ge0\), yields
\[
\log(2n_{\mathrm L})+\frac12\log(q_{\mathrm L}d_{\mathrm L})
\le K_{\mathrm L}\bigl(x^{\varepsilon_{\mathrm L}/5}\bigr)^3.
\]
Since \(K_{\mathrm L}\le (x^{\varepsilon_{\mathrm L}/5})^2\), the right side is at most \((x^{\varepsilon_{\mathrm L}/5})^5=x^{\varepsilon_{\mathrm L}}\). The hypothesis \(\varepsilon_{\mathrm L}>0\) is used throughout in the exponent manipulations and in the logarithm inequality.

## Factorial rearrangement and the initial-sum identity

For a real sequence \(x:\mathbb N\to\mathbb R\) and \(N\in\mathbb N\), define the Vandermonde product and normalized dimension factor
\[
\operatorname{vandN}(x,N)=\prod_{0\le i<j<N}(x_i-x_j),
\qquad
\operatorname{dimVN}(x,N)=\frac{\operatorname{vandN}(x,N)}{\prod_{i=0}^{N-1}i!}.
\]

**Lemma 6 (triangular-number identity).** For every \(r\in\mathbb N\),
\[
\frac{(r+2)(r+1)}2=\frac{(r+1)r}{2}+(r+1).
\]

**Lemma 7 (factorial-product rearrangement).** Let \(f_{\mathrm F},k_{\mathrm F},j_{\mathrm F}\in\mathbb N\), let \(a_{\mathrm F},s_{\mathrm F}\in\mathbb R\) with \(s_{\mathrm F}\ne0\), and let \(\Lambda_{\mathrm F,M}\) be a real sequence. Then
\[
\left(\prod_{M=k_{\mathrm F}+1}^{k_{\mathrm F}+j_{\mathrm F}}
\frac{(((M-1)!)\,a_{\mathrm F}^{M})^{f_{\mathrm F}}}{s_{\mathrm F}}\,
\Lambda_{\mathrm F,M}\right)
\left(\prod_{i=0}^{k_{\mathrm F}-1}i!\right)^{f_{\mathrm F}}
s_{\mathrm F}^{j_{\mathrm F}}
=
\left(\prod_{M=k_{\mathrm F}+1}^{k_{\mathrm F}+j_{\mathrm F}}\Lambda_{\mathrm F,M}\right)
\left(a_{\mathrm F}^{j_{\mathrm F}k_{\mathrm F}+(j_{\mathrm F}+1)j_{\mathrm F}/2}\right)^{f_{\mathrm F}}
\left(\prod_{i=0}^{k_{\mathrm F}+j_{\mathrm F}-1}i!\right)^{f_{\mathrm F}}.
\]
The proof is by induction on \(j_{\mathrm F}\). The induction step multiplies by the new factor at \(M=k_{\mathrm F}+j_{\mathrm F}+1\), combines \(s_{\mathrm F}s_{\mathrm F}^{j_{\mathrm F}}=s_{\mathrm F}^{j_{\mathrm F}+1}\), and uses Lemma 6 to identify the new exponent.

**Theorem 5 (Initial-sum identity).** Let \(f_{\mathrm I},m_{\mathrm I},k_{\mathrm I}\in\mathbb N\), let \(V_{\mathrm I},G_{1,\mathrm I},G_{2,\mathrm I}\in\mathbb R\), let \(U_{\mathrm I}:\mathbb N\to\mathbb N\to\mathbb R\), let
\[
D^\star_{\mathrm I},d^\star_{\mathrm I},\mu_{k,\mathrm I},\mu_{r,\mathrm I},\Sigma_{\mathrm I},J_{\mathrm I}\in\mathbb R,
\]
and let \(\Lambda_{\mathrm I},\Delta_{\mathrm I}:\mathbb N\to\mathbb R\). Suppose
\[
1\le m_{\mathrm I},\quad 1\le k_{\mathrm I},\quad
0<V_{\mathrm I},\quad 0<G_{1,\mathrm I},\quad 0<G_{2,\mathrm I},\quad
0<\mu_{k,\mathrm I},\quad 0<J_{\mathrm I},
\]
and
\[
\forall \rho<f_{\mathrm I},\qquad 0<\texttt{vandN}(U_{\mathrm I,\rho},k_{\mathrm I}).
\]
Assume the defining relations
\[
\mu_{r,\mathrm I}
=
\mu_{k,\mathrm I}
\prod_{M=k_{\mathrm I}+1}^{k_{\mathrm I}+m_{\mathrm I}-1}
\frac{\bigl(((M-1)!)\,(V_{\mathrm I}/\pi)^M\bigr)^{f_{\mathrm I}}}
{\sqrt{(2V_{\mathrm I})^{f_{\mathrm I}}}}\,
\Lambda_{\mathrm I,M},
\]
\[
D^\star_{\mathrm I}
=
\mu_{r,\mathrm I}\,\Sigma_{\mathrm I}
\prod_{\rho=0}^{f_{\mathrm I}-1}\Delta_{\mathrm I,\rho},
\]
and
\[
d^\star_{\mathrm I}
=
\mu_{k,\mathrm I}\,J_{\mathrm I}
\prod_{\rho=0}^{f_{\mathrm I}-1}\texttt{dimVN}(U_{\mathrm I,\rho},k_{\mathrm I}).
\]
Then
\[
\frac{D^\star_{\mathrm I}}{d^\star_{\mathrm I}}
=
\left(\prod_{M=k_{\mathrm I}+1}^{k_{\mathrm I}+m_{\mathrm I}-1}\Lambda_{\mathrm I,M}\right)
\frac{\Sigma_{\mathrm I}/J_{\mathrm I}}
{(G_{1,\mathrm I}G_{2,\mathrm I})^{f_{\mathrm I}(k_{\mathrm I}m_{\mathrm I}+m_{\mathrm I}(m_{\mathrm I}-1)/2)}}
\prod_{\rho=0}^{f_{\mathrm I}-1}
\left[
\left(\left(\frac{\pi}{V_{\mathrm I}}\right)^{-1}\right)^{(m_{\mathrm I}-1)k_{\mathrm I}+m_{\mathrm I}(m_{\mathrm I}-1)/2}
(2V_{\mathrm I})^{-(m_{\mathrm I}-1)/2}
(G_{1,\mathrm I}G_{2,\mathrm I})^{k_{\mathrm I}m_{\mathrm I}+m_{\mathrm I}(m_{\mathrm I}-1)/2}
\frac{\Delta_{\mathrm I,\rho}\prod_{i=0}^{k_{\mathrm I}+m_{\mathrm I}-2}i!}
{\texttt{vandN}(U_{\mathrm I,\rho},k_{\mathrm I})}
\right].
\]
The proof applies Lemma 7 with \(j_{\mathrm F}=m_{\mathrm I}-1\), \(a_{\mathrm F}=V_{\mathrm I}/\pi\), and \(s_{\mathrm F}=\sqrt{(2V_{\mathrm I})^{f_{\mathrm I}}}\). The hypothesis \(m_{\mathrm I}\ge1\) ensures \(m_{\mathrm I}-1\) is a natural number and the upper product limit is correct; \(V_{\mathrm I}>0\) makes \(s_{\mathrm F}\ne0\). The imported definition of `dimVN` rewrites the product of `dimVN` factors as the product of `vandN` factors divided by the \(f_{\mathrm I}\)-th power of \(\prod_{i=0}^{k_{\mathrm I}-1}i!\). Finally,
\[
\left((2V_{\mathrm I})^{-(m_{\mathrm I}-1)/2}\right)^{f_{\mathrm I}}
\left(\sqrt{(2V_{\mathrm I})^{f_{\mathrm I}}}\right)^{m_{\mathrm I}-1}=1,
\]
which cancels the square-root factor from the rearrangement. Positivity of \(V_{\mathrm I},G_{1,\mathrm I},G_{2,\mathrm I},\mu_{k,\mathrm I},J_{\mathrm I}\), the `vandN` factors, and the factorial products justifies clearing all denominators.
