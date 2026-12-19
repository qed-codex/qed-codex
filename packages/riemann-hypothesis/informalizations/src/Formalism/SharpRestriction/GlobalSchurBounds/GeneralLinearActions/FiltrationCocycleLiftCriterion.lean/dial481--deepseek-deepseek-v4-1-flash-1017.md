---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/FiltrationCocycleLiftCriterion.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module is an analytic-number-theoretic vocabulary for Dirichlet characters. Its main result is the identity \(G(y)=\mathrm{Gfun}(y)\) for every real \(y\), proved by observing that on the summation range \(1\le n\le\lfloor y\rfloor_{\mathbb N}\) the cutoff \(\max\{y/n-1,0\}\) equals \(y/n-1\). All other declarations are definitions: von Mangoldt weights, a logarithmic derivative at \(1\), several character sums, Kronecker-symbol character families, and predicates isolating real and \(E\)-type characters.

Throughout, \(\Lambda(n)\) denotes the von Mangoldt function: \(\Lambda(n)=\log p\) if \(n=p^r\) for a prime \(p\) and \(r\ge1\), and \(\Lambda(n)=0\) otherwise. We write \(\gamma\) for the Euler–Mascheroni constant, and \(\lfloor y\rfloor_{\mathbb N}\) for the greatest natural number not exceeding \(y\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.abelian₂ -->
**Definition 1 (Real von Mangoldt weights).** For \(n\in\mathbb N\), define
\[
\Lambda_{\mathbb R}(n)=\Lambda(n)
\]
viewed as a real number.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.logDerivativeAtOne -->
**Definition 2 (Logarithmic derivative at one of a Dirichlet L-function).** Let \(N_{\mathrm{ld}}\) be a nonzero natural number and let \(\chi_{\mathrm{ld}}\) be a Dirichlet character modulo \(N_{\mathrm{ld}}\). Define
\[
\operatorname{LogDer}_1(\chi_{\mathrm{ld}})
=\frac{L'(\chi_{\mathrm{ld}},1)}{L(\chi_{\mathrm{ld}},1)},
\]
where \(L(\chi_{\mathrm{ld}},s)\) is the Dirichlet L-function of \(\chi_{\mathrm{ld}}\) and the derivative is with respect to \(s\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.G -->
**Definition 3 (The counting function \(G\)).** For \(y\in\mathbb R\),
\[
G(y)=\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}\Lambda_{\mathbb R}(n)\max\{y/n-1,0\}
-y\bigl(\log y-1-\gamma\bigr).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.sumLamChi -->
**Definition 4 (Weighted character sum).** Let \(N_{\Sigma}\) be a natural number, let \(\chi_{\Sigma}\) be a Dirichlet character modulo \(N_{\Sigma}\), and let \(y_{\Sigma}\in\mathbb R\). Define
\[
\Sigma_{\chi_{\Sigma}}(y_{\Sigma})
=\sum_{n=1}^{\lfloor y_{\Sigma}\rfloor_{\mathbb N}}
\Lambda_{\mathbb R}(n)\chi_{\Sigma}(n)\max\{y_{\Sigma}/n-1,0\},
\]
where \(\chi_{\Sigma}(n)\) means the value of \(\chi_{\Sigma}\) on the class of \(n\) modulo \(N_{\Sigma}\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.gChi -->
**Definition 5 (The auxiliary function \(g_\chi\)).** Let \(N_g\) be a nonzero natural number, let \(\chi_g\) be a Dirichlet character modulo \(N_g\), and let \(y_g\in\mathbb R\). Let \(1\) denote the trivial character. Define
\[
g_{\chi_g}(y_g)=
\begin{cases}
G(y_g), & \chi_g=1,\\[2mm]
\Sigma_{\chi_g}(y_g)+y_g\,\operatorname{LogDer}_1(\chi_g), & \chi_g\ne1.
\end{cases}
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.psi0 -->
**Definition 6 (The truncated Chebyshev character sum).** Let \(N_{\psi}\) be a natural number, let \(\chi_{\psi}\) be a Dirichlet character modulo \(N_{\psi}\), and let \(u_{\psi}\in\mathbb R\). Define
\[
\psi_{0,\chi_{\psi}}(u_{\psi})
=\sum_{n=1}^{\lfloor u_{\psi}\rfloor_{\mathbb N}}
\Lambda_{\mathbb R}(n)\chi_{\psi}(n)
-
\begin{cases}
u_{\psi}, & \chi_{\psi}=1,\\
0, & \chi_{\psi}\ne1.
\end{cases}
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.cn -->
**Definition 7 (Smooth cutoff coefficients).** For \(x_c\in\mathbb R\) and \(n_c\in\mathbb N\), define
\[
c_{n_c}(x_c)=\Lambda_{\mathbb R}(n_c)\min\{1,x_c/n_c\},
\]
with the totalized convention \(x_c/0=0\) when \(n_c=0\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.zz -->
**Definition 8 (The \(400\)-th power).** For \(x_Z\in\mathbb R\), define
\[
Z(x_Z)=x_Z^{400}.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.X1 -->
**Definition 9 (First exponential scale).** For \(x_1,\varepsilon_1\in\mathbb R\), define
\[
X_1(x_1,\varepsilon_1)=\exp\!\left(x_1^{\varepsilon_1/5}\right).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.X2 -->
**Definition 10 (Second exponential scale).** For \(x_2,\varepsilon_2\in\mathbb R\), define
\[
X_2(x_2,\varepsilon_2)=\exp\!\left(x_2^{\varepsilon_2/5}\,(\log x_2)^2\right).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.IsRealChar -->
**Definition 11 (Real-valued Dirichlet character).** Let \(N_r\) be a natural number and let \(\chi_r\) be a Dirichlet character modulo \(N_r\). We say that \(\chi_r\) is real-valued, written \(\operatorname{IsRealChar}(\chi_r)\), if
\[
\operatorname{Im}\chi_r(a)=0
\]
for every class \(a\in\mathbb Z/N_r\mathbb Z\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.GoodFor -->
**Definition 12 (Characters good on a box).** Let \(Q_{\mathrm{good}}\in\mathbb R\), let \(N_{\mathrm{good}}\) be a nonzero natural number, and let \(\chi_{\mathrm{good}}\) be a Dirichlet character modulo \(N_{\mathrm{good}}\). We say that \(\operatorname{GoodFor}(Q_{\mathrm{good}},\chi_{\mathrm{good}})\) holds if \(\chi_{\mathrm{good}}\) is primitive, \(\operatorname{IsRealChar}(\chi_{\mathrm{good}})\) holds, \(N_{\mathrm{good}}\le Q_{\mathrm{good}}\), and
\[
L(\chi_{\mathrm{good}},s)\ne0
\]
whenever \(s\in\mathbb C\) satisfies \(\operatorname{Re}s>1-\frac1{400}\) and \(\lvert\operatorname{Im}s\rvert\le Q_{\mathrm{good}}\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.Induces -->
**Definition 13 (A Dirichlet character induced by a function).** Let \(N_{\mathrm{ind}}\) be a natural number, let \(\chi_{\mathrm{ind}}\) be a Dirichlet character modulo \(N_{\mathrm{ind}}\), let \(f_{\mathrm{ind}}:\mathbb N\to\mathbb C\), and let \(B_{\mathrm{ind}}\in\mathbb N\). We say that \(\operatorname{Induces}(\chi_{\mathrm{ind}},f_{\mathrm{ind}},B_{\mathrm{ind}})\) holds if \(\chi_{\mathrm{ind}}\) is primitive and for every \(a\in\mathbb N\) coprime to \(B_{\mathrm{ind}}\),
\[
\chi_{\mathrm{ind}}(a)=f_{\mathrm{ind}}(a).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.kron2 -->
**Definition 14 (The quadratic Kronecker factor modulo \(8\)).** For \(D_2\in\mathbb Z\), define
\[
\kappa_2(D_2)=
\begin{cases}
0, & D_2\equiv0\pmod 2,\\
1, & D_2\equiv1\ \text{or}\ 7\pmod 8,\\
-1, & \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.kronSym -->
**Definition 15 (The Kronecker symbol along the odd part).** For \(D_{\mathrm{sym}}\in\mathbb Z\) and \(n_{\mathrm{sym}}\in\mathbb N\), let \(v_2(n_{\mathrm{sym}})\) be the exponent of \(2\) in \(n_{\mathrm{sym}}\). Define
\[
\operatorname{Kr}^{\mathrm{sym}}(D_{\mathrm{sym}},n_{\mathrm{sym}})
=
\left(\frac{D_{\mathrm{sym}}}{n_{\mathrm{sym}}/2^{v_2(n_{\mathrm{sym}})}}\right)
\kappa_2(D_{\mathrm{sym}})^{v_2(n_{\mathrm{sym}})},
\]
where the parenthesized symbol is the Jacobi symbol.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.kron -->
**Definition 16 (The complex Kronecker symbol).** For \(D_{\mathrm{Kr}}\in\mathbb Z\) and \(a_{\mathrm{Kr}}\in\mathbb N\), define
\[
\operatorname{Kr}(D_{\mathrm{Kr}},a_{\mathrm{Kr}})
=\operatorname{Kr}^{\mathrm{sym}}(D_{\mathrm{Kr}},a_{\mathrm{Kr}}),
\]
viewed as a complex number.

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.chDir -->
**Definition 17 (The character attached to \(-d\)).** For \(d_{\mathrm{ch}}\in\mathbb N\), define
\[
C_{d_{\mathrm{ch}}}(a)=\operatorname{Kr}(-d_{\mathrm{ch}},a)
\qquad(a\in\mathbb N).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.psDir -->
**Definition 18 (The character attached to \(-q\)).** For \(q_{\mathrm{ps}}\in\mathbb N\), define
\[
P_{q_{\mathrm{ps}}}(a)=\operatorname{Kr}(-q_{\mathrm{ps}},a)
\qquad(a\in\mathbb N).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.chi8 -->
**Definition 19 (The character attached to \(2\)).** Define
\[
\chi_8(a)=\operatorname{Kr}(2,a)
\qquad(a\in\mathbb N).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.chi0 -->
**Definition 20 (The four basic character products).** For \(q_0,d_0\in\mathbb N\), an index \(i_0\in\{0,1,2,3\}\), and \(a_0\in\mathbb N\), define
\[
\chi_{q_0,d_0,i_0}(a_0)=
\begin{cases}
1, & i_0=0,\\
C_{d_0}(a_0), & i_0=1,\\
P_{q_0}(a_0), & i_0=2,\\
C_{d_0}(a_0)P_{q_0}(a_0), & i_0=3.
\end{cases}
\]

An even Dirichlet character is one whose value at the class of \(-1\) is \(1\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.IsCharE -->
**Definition 21 (Characters of \(E\)-type).** Let \(n_{\mathrm{char}},q_{\mathrm{char}},d_{\mathrm{char}}\in\mathbb N\), let \(N_{\mathrm{char}}\) be a natural number, and let \(\chi_{\mathrm{char}}\) be a Dirichlet character modulo \(N_{\mathrm{char}}\). We say that \(\operatorname{IsCharE}(n_{\mathrm{char}},q_{\mathrm{char}},d_{\mathrm{char}},\chi_{\mathrm{char}})\) holds if \(\chi_{\mathrm{char}}\) is primitive and there exist an index \(i_{\mathrm{char}}\in\{0,1,2,3\}\) and an even Dirichlet character \(\xi_{\mathrm{char}}\) modulo \(4n_{\mathrm{char}}\) such that for every \(a_{\mathrm{char}}\in\mathbb N\) coprime to \(4n_{\mathrm{char}}q_{\mathrm{char}}d_{\mathrm{char}}\),
\[
\chi_{\mathrm{char}}(a_{\mathrm{char}})
=
\chi_{q_{\mathrm{char}},d_{\mathrm{char}},i_{\mathrm{char}}}(a_{\mathrm{char}})\,
\xi_{\mathrm{char}}(a_{\mathrm{char}}).
\]

For an imported local-ring datum \(D\), let \(R_D\) be its rank datum and \(H_D\) its host datum. The host provides natural numbers \(Q_D\), \(q_D\), and \(d_D\); set \(c_D=Q_Dq_Dd_D\). Let \(G_D\) be the finite group \(G_0\times \mathrm{Multiplicative}(A_D)\), where \(G_0=(\mathbb Z^\times)^2\) and \(A_D\) is the additive group on \(\mathrm{Fin}(\operatorname{ord}_D)\) specified by the frame underlying \(R_D\). The host also provides a group homomorphism \(\alpha_D:(\mathbb Z/c_D\mathbb Z)^\times\to G_D\). For \(a\) coprime to \(c_D\), write \(\overline a\) for its unit class modulo \(c_D\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.IsCharED -->
**Definition 22 (Characters of \(E_D\)-type).** Let \(D_{\mathrm{ED}}\) be an imported local-ring datum, let \(N_{\mathrm{ED}}\) be a natural number, and let \(\chi_{\mathrm{ED}}\) be a Dirichlet character modulo \(N_{\mathrm{ED}}\). We say that \(\operatorname{IsCharED}(D_{\mathrm{ED}},\chi_{\mathrm{ED}})\) holds if \(\chi_{\mathrm{ED}}\) is primitive and there exists a group homomorphism
\[
\psi_{\mathrm{ED}}:G_{D_{\mathrm{ED}}}\to\mathbb C^\times
\]
such that for every \(a_{\mathrm{ED}}\in\mathbb N\) coprime to \(c_{D_{\mathrm{ED}}}\),
\[
\chi_{\mathrm{ED}}(a_{\mathrm{ED}})
=
\psi_{\mathrm{ED}}\bigl(\alpha_{D_{\mathrm{ED}}}(\overline{a_{\mathrm{ED}}})\bigr).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.oddQS -->
**Definition 23 (The odd part of \(Q\)).** For an imported local-ring datum \(D_{\mathrm{odd}}\), let \(Q^{\mathrm{odd}}_{D_{\mathrm{odd}}}\) be the largest divisor of \(Q_{D_{\mathrm{odd}}}\) that is coprime to \(2\).

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.BoxE -->
**Definition 24 (Box condition for \(E_D\)-type characters).** Let \(D_{\mathrm{box}}\) be an imported local-ring datum and let \(x_{\mathrm{box}},\varepsilon_{\mathrm{box}}\in\mathbb R\). The predicate \(\operatorname{BoxE}(D_{\mathrm{box}},x_{\mathrm{box}},\varepsilon_{\mathrm{box}})\) holds if for every nonzero modulus \(N_{\mathrm{box}}\) and every Dirichlet character \(\chi_{\mathrm{box}}\) modulo \(N_{\mathrm{box}}\) satisfying \(\operatorname{IsCharED}(D_{\mathrm{box}},\chi_{\mathrm{box}})\) and \(\operatorname{IsRealChar}(\chi_{\mathrm{box}})\), the following two implications hold:

if \(d_{D_{\mathrm{box}}}\mid N_{\mathrm{box}}\), then
\[
\operatorname{GoodFor}\!\left(
8\,Q^{\mathrm{odd}}_{D_{\mathrm{box}}}\,
X_1(x_{\mathrm{box}},\varepsilon_{\mathrm{box}})\,
X_2(x_{\mathrm{box}},\varepsilon_{\mathrm{box}}),
\chi_{\mathrm{box}}
\right);
\]
if \(q_{D_{\mathrm{box}}}\mid N_{\mathrm{box}}\) and \(d_{D_{\mathrm{box}}}\nmid N_{\mathrm{box}}\), then
\[
\operatorname{GoodFor}\!\left(
8\,Q^{\mathrm{odd}}_{D_{\mathrm{box}}}\,
X_1(x_{\mathrm{box}},\varepsilon_{\mathrm{box}}),
\chi_{\mathrm{box}}
\right).
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.NE -->
**Definition 25 (The \(E\)-type modulus product).** For an imported local-ring datum \(D_{\mathrm{NE}}\), define
\[
N_{\mathrm{NE}}(D_{\mathrm{NE}})
=
Q_{D_{\mathrm{NE}}}\,q_{D_{\mathrm{NE}}}\,d_{D_{\mathrm{NE}}}
=
c_{D_{\mathrm{NE}}}.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.TailSum -->
**Definition 26 (Tail-sum convergence).** Let \(N_{\mathrm{tail}}\) be a natural number, let \(\chi_{\mathrm{tail}}\) be a Dirichlet character modulo \(N_{\mathrm{tail}}\), let \(z_{\mathrm{tail}}\in\mathbb R\), and let \(S_{\mathrm{tail}}\in\mathbb C\). The predicate \(\operatorname{TailSum}(\chi_{\mathrm{tail}},z_{\mathrm{tail}},S_{\mathrm{tail}})\) holds if
\[
\sum_{n=\lfloor z_{\mathrm{tail}}\rfloor_{\mathbb N}+1}^{M}
\Lambda_{\mathbb R}(n)\frac{\chi_{\mathrm{tail}}(n)}{n}
\longrightarrow S_{\mathrm{tail}}
\qquad(M\to\infty).
\]

Recall that the imported function \(\mathrm{Gfun}\) is
\[
\mathrm{Gfun}(y)
=
\sum_{n=1}^{\lfloor y\rfloor_{\mathbb N}}
\Lambda_{\mathbb R}(n)\left(\frac{y}{n}-1\right)
-y\log y+(1+\gamma)y.
\]

<!-- lean: Formalism.MainNotions.GlobalTheoryTheory.G_eq_Gfun -->
**Theorem 27 (The \(G\) identity).** For every \(y\in\mathbb R\),
\[
G(y)=\mathrm{Gfun}(y).
\]

**Proof.** Let \(n\) satisfy \(1\le n\le\lfloor y\rfloor_{\mathbb N}\). Then \(n>0\), and \(n\le\lfloor y\rfloor_{\mathbb N}\) together with \(n\ge1\) implies \(y\ge1\), hence \(\lfloor y\rfloor_{\mathbb N}\le y\) and therefore \(n\le y\). Thus \(y/n-1\ge0\), so
\[
\max\{y/n-1,0\}=y/n-1.
\]
Consequently the first sum in \(G(y)\) equals the first sum in \(\mathrm{Gfun}(y)\). Expanding
\[
-y(\log y-1-\gamma)=-y\log y+(1+\gamma)y
\]
then gives \(G(y)=\mathrm{Gfun}(y)\). \(\square\)
