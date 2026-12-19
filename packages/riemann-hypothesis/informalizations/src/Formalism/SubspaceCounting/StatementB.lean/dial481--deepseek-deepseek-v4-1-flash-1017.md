---
module: "src/Formalism/SubspaceCounting/StatementB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up a combinatorial and probabilistic framework for cyclic subsets of a finite cyclic set, together with a family of Gaussian-binomial and subspace-counting statements. The central objects are cyclic windows, sparse-window conditions, “good runs” of selected even residues, a good-orbit property, and a conditional bad-set probability. The main named statements are a choice-of-tops probability bound, a tail-concavity estimate for log-binomial weights, the standard Gaussian-binomial recurrence, the subspace-count formula, the \(q\)-Vandermonde identities, and two “Type II” subspace-counting formulas for a linear map. The module is statement-only: all propositions below are definitions of propositions, and no proofs are supplied.

<!-- lean: Formalism.G0.window -->
**Definition (Cyclic window).** For natural numbers \(n_{\mathrm w},i_{\mathrm w},\ell_{\mathrm w}\), the cyclic window
\[
\operatorname{Win}(n_{\mathrm w},i_{\mathrm w},\ell_{\mathrm w})
=
\{(i_{\mathrm w}+t)\bmod n_{\mathrm w}: t=0,\ldots,\ell_{\mathrm w}-1\}
\]
is the set of residues obtained by taking \(\ell_{\mathrm w}\) consecutive steps starting at \(i_{\mathrm w}\) modulo \(n_{\mathrm w}\).

<!-- lean: Formalism.G0.CondA -->
**Proposition (Sparse-window condition A).** For natural numbers \(n_A,L_A,K_A\) and a finite set \(T_A\subseteq\mathbb N\), the property \(\mathcal A(n_A,T_A,L_A,K_A)\) asserts that for every \(i<n_A\),
\[
|T_A\cap \operatorname{Win}(n_A,i,L_A)|\le K_A.
\]
Thus every cyclic window of length \(L_A\) contains at most \(K_A\) points of \(T_A\).

<!-- lean: Formalism.G0.GoodRun -->
**Proposition (Good run).** For natural numbers \(n_R,L_R,R_R,i_R,e_R\) and a finite set \(T_R\subseteq\mathbb N\), the property \(\mathcal G_{\mathrm{run}}(n_R,T_R,L_R,R_R,i_R,e_R)\) asserts that there is a strictly increasing sequence
\[
u_0<u_1<\cdots<u_{R_R-1}
\]
of natural numbers such that:

1. \(u_l\le e_R\) for every \(l\);
2. \((i_R+u_l)\bmod n_R\in T_R\) and \((i_R+u_l)\bmod n_R\) is even for every \(l\);
3. for every consecutive pair \(l,l+1\),
\[
L_R<2(u_{l+1}-u_l),
\]
and no intermediate index \(d\) with \(u_l<d<u_{l+1}\) satisfies \((i_R+d)\bmod n_R\in T_R\).

Thus the selected points lie in \(T_R\), are even after the cyclic shift by \(i_R\), have gaps larger than \(L_R/2\), and are consecutive among the points of \(T_R\) inside the interval.

<!-- lean: Formalism.G0.CondB -->
**Proposition (Long-run condition B).** For natural numbers \(n_B,L_B,r_B,N_B\) and a finite set \(T_B\subseteq\mathbb N\), the property \(\mathcal B(n_B,T_B,L_B,r_B,N_B)\) asserts that for all \(i,e<n_B\), if
\[
N_B\le \#\{d:0\le d\le e,\ (i+d)\bmod n_B\in T_B\},
\]
then the good-run property \(\mathcal G_{\mathrm{run}}(n_B,T_B,L_B,3r_B,i,e)\) holds. In words, every cyclic interval containing at least \(N_B\) points of \(T_B\) contains a good run of length \(3r_B\).

<!-- lean: Formalism.G0.CondC -->
**Proposition (Cyclic gap condition C).** For natural numbers \(n_C,G_C\) and a finite set \(T_C\subseteq\mathbb N\), the property \(\mathcal C(n_C,T_C,G_C)\) asserts that for every \(i\in T_C\) there exists a positive integer \(d\) with
\[
1\le d\le G_C
\qquad\text{and}\qquad
(i+d)\bmod n_C\in T_C.
\]
Thus every point of \(T_C\) has another point of \(T_C\) within cyclic distance at most \(G_C\) in the positive direction.

<!-- lean: Formalism.G0.GoodOrbit -->
**Proposition (Good orbit).** For natural numbers \(n_O,L_O,K_O,r_O,N_O,G_O\) and a finite set \(T_O\subseteq\mathbb N\), the good-orbit property \(\mathcal G_{\mathrm{orbit}}(n_O,T_O,L_O,K_O,r_O,N_O,G_O)\) is the conjunction
\[
\mathcal A(n_O,T_O,L_O,K_O)
\;\wedge\;
\mathcal B(n_O,T_O,L_O,r_O,N_O)
\;\wedge\;
\mathcal C(n_O,T_O,G_O)
\;\wedge\;
N_O\le |T_O|.
\]

<!-- lean: Formalism.G0.probNotGood -->
**Definition (Bad-set probability conditioned at zero).** For natural numbers \(n_P,L_P,K_P,r_P,N_P,G_P\) and a real parameter \(\delta_P\), define
\[
\operatorname{BadProb}(n_P,\delta_P,L_P,K_P,r_P,N_P,G_P)
=
\sum_{\substack{T_P\subseteq\{0,\ldots,n_P-1\}\\0\in T_P,\ \neg\mathcal G_{\mathrm{orbit}}(n_P,T_P,L_P,K_P,r_P,N_P,G_P)}}
\delta_P^{\,|T_P|-1}(1-\delta_P)^{n_P-|T_P|}.
\]
The summand is the conditional Bernoulli weight of a set \(T_P\) given that \(0\in T_P\), restricted to sets that are not good orbits.

<!-- lean: Formalism.G0.binLower -->
**Definition (Lower binomial tail).** For natural numbers \(n_L,N_L\) and a real number \(\delta_L\),
\[
\operatorname{BinLow}(n_L,\delta_L,N_L)
=
\sum_{j=0}^{N_L-1}
\binom{n_L}{j}\delta_L^j(1-\delta_L)^{n_L-j}.
\]
This is the lower binomial tail summing the probabilities of fewer than \(N_L\) successes in \(n_L\) Bernoulli trials with parameter \(\delta_L\).

<!-- lean: Formalism.G0.ChoiceOfTops -->
**Proposition (Choice-of-tops bound).** For all natural numbers \(n_T,L_T,K_T,r_T,N_T,G_T\) and all real \(\delta_T\), if
\[
2\le n_T,\qquad n_T\text{ is even},\qquad 0\le\delta_T,\qquad 1\le L_T,
\]
\[
L_T\delta_T\le 1,\qquad 1\le r_T,\qquad 3r_T\le N_T,
\]
then
\[
\begin{aligned}
\operatorname{BadProb}(n_T,\delta_T,L_T,K_T,r_T,N_T,G_T)
&\le
n_T\binom{L_T}{K_T}\delta_T^{K_T}\\
&\quad+
n_T\left(1-\left(\frac12\right)^{3r_T}(1-L_T\delta_T)^{3r_T}\right)^{\lfloor N_T/(3r_T)\rfloor-1}\\
&\quad+
n_T(1-\delta_T)^{G_T}
+
\operatorname{BinLow}(n_T,\delta_T,N_T).
\end{aligned}
\]
Here \(\lfloor N_T/(3r_T)\rfloor\) denotes natural-number (floor) division; under \(3r_T\le N_T\) this quotient is at least \(1\), so the exponent \(\lfloor N_T/(3r_T)\rfloor-1\) is a natural number.

<!-- lean: Formalism.G0.fTail -->
**Definition (Log-binomial tail weight).** For natural numbers \(k_\Phi,y_\Phi\),
\[
\Phi(k_\Phi,y_\Phi)
=
\log\binom{y_\Phi+k_\Phi}{k_\Phi}.
\]

<!-- lean: Formalism.G0.tailSum -->
**Definition (Tail sum).** For a natural number \(N_\tau\), a vector \(x_\tau=(x_{\tau,0},\ldots,x_{\tau,N_\tau-1})\in\mathbb N^{N_\tau}\), and \(u_\tau\in\mathbb N\), define
\[
\operatorname{Tail}(x_\tau,u_\tau)
=
\sum_{\substack{0\le l<N_\tau\\ u_\tau\le l}} x_{\tau,l}.
\]
This is the sum of the entries of \(x_\tau\) from index \(u_\tau\) onward, with the empty sum when \(u_\tau\ge N_\tau\).

<!-- lean: Formalism.G0.TailConcavity -->
**Proposition (Tail concavity estimate).** Let \(N_C,k_C,X_C,u_C\) be natural numbers with \(u_C<N_C\), and let \(\alpha,\beta:\{0,\ldots,N_C-1\}\to\mathbb N\). Suppose:

1. \(k_C\le \beta_l\) for every \(l\);
2. \(4\beta_{l+1}\le \beta_l\) for every \(l\) with \(l+1<N_C\);
3. \(\operatorname{Tail}(\alpha,u)\le \operatorname{Tail}(\beta,u)\) for every natural \(u\);
4. \(\operatorname{Tail}(\alpha,u_C)+X_C\le \operatorname{Tail}(\beta,u_C)\).

Then
\[
\sum_{l=0}^{N_C-1}\Phi(k_C,\alpha_l)
\le
\sum_{l=0}^{N_C-1}\Phi(k_C,\beta_l)
-
\frac{X_C k_C}{4\beta_{u_C}}.
\]

<!-- lean: Formalism.G0.gaussBinom -->
**Definition (Gaussian binomial coefficient).** For a natural base \(b_G\), define the Gaussian binomial coefficient \(\operatorname{GB}_{b_G}(a_G,k_G)\) recursively by
\[
\operatorname{GB}_{b_G}(a_G,0)=1,
\qquad
\operatorname{GB}_{b_G}(0,k_G+1)=0,
\]
and
\[
\operatorname{GB}_{b_G}(a_G+1,k_G+1)
=
\operatorname{GB}_{b_G}(a_G,k_G)
+
b_G^{k_G+1}\operatorname{GB}_{b_G}(a_G,k_G+1).
\]

<!-- lean: Formalism.G0.countAbove -->
**Definition (Number of subspaces above a submodule).** Let \(F_\uparrow\) be a field, let \(W_\uparrow\) be a finite \(F_\uparrow\)-vector space, let \(A_\uparrow\le W_\uparrow\) be a submodule, and let \(j_\uparrow\in\mathbb N\). Define
\[
C^\uparrow_{F_\uparrow}(A_\uparrow,j_\uparrow)
=
\#\{U\le W_\uparrow: A_\uparrow\le U,\ \dim_{F_\uparrow}U=j_\uparrow\}.
\]
This counts the \(j_\uparrow\)-dimensional subspaces of \(W_\uparrow\) that contain \(A_\uparrow\).

<!-- lean: Formalism.G0.countBelow -->
**Definition (Number of subspaces below a submodule).** Let \(F_\downarrow\) be a field, let \(W_\downarrow\) be a finite \(F_\downarrow\)-vector space, let \(A_\downarrow\le W_\downarrow\) be a submodule, and let \(j_\downarrow\in\mathbb N\). Define
\[
C^\downarrow_{F_\downarrow}(A_\downarrow,j_\downarrow)
=
\#\{U\le W_\downarrow: U\le A_\downarrow,\ \dim_{F_\downarrow}U=j_\downarrow\}.
\]
This counts the \(j_\downarrow\)-dimensional subspaces of \(A_\downarrow\).

<!-- lean: Formalism.G0.SubspaceCount -->
**Proposition (Subspace count).** Let \(F_S\) be a finite field, let \(W_S\) be a finite \(F_S\)-vector space, and let \(k_S\in\mathbb N\). Then
\[
C^\downarrow_{F_S}(W_S,k_S)
=
\operatorname{GB}_{|F_S|}(\dim_{F_S}W_S,k_S).
\]
Thus the number of \(k_S\)-dimensional subspaces of \(W_S\) is the Gaussian binomial coefficient evaluated at the field cardinality.

<!-- lean: Formalism.G0.QVandermonde -->
**Proposition (\(q\)-Vandermonde identities).** For all natural numbers \(b_V,m_V,g_V,n_V\), both identities hold:
\[
\operatorname{GB}_{b_V}(m_V+g_V,n_V)
=
\sum_{l=0}^{n_V}
b_V^{\,l(m_V+l-n_V)}
\operatorname{GB}_{b_V}(m_V,n_V-l)
\operatorname{GB}_{b_V}(g_V,l),
\]
and
\[
\operatorname{GB}_{b_V}(m_V+g_V,n_V)
=
\sum_{l=0}^{n_V}
b_V^{\,(n_V-l)(g_V-l)}
\operatorname{GB}_{b_V}(m_V,n_V-l)
\operatorname{GB}_{b_V}(g_V,l).
\]
The subtractions in the exponents are natural-number subtractions.

<!-- lean: Formalism.G0.TypeIIUp -->
**Proposition (Type II upward subspace count).** Let \(F_U\) be a finite field, let \(P_U\) and \(Q_U\) be finite \(F_U\)-vector spaces, let \(\phi_U:P_U\to Q_U\) be an \(F_U\)-linear map, and let \(N_U,g_U,j_U\in\mathbb N\). Assume
\[
\dim_{F_U}P_U=N_U,
\qquad
\dim_{F_U}Q_U=N_U+g_U.
\]
Then, as an identity in integers,
\[
\begin{aligned}
C^\uparrow_{F_U}(\operatorname{im}\phi_U,j_U)
&=
\sum_{l=0}^{j_U}
|F_U|^{\,l(N_U+l-j_U)}
\operatorname{GB}_{|F_U|}(g_U,l)\\
&\qquad\cdot
\#\{U\le P_U: U\le\ker\phi_U,\ \dim_{F_U}U+(j_U-l)=N_U\}.
\end{aligned}
\]
The exponent \(N_U+l-j_U\) is a natural-number subtraction.

<!-- lean: Formalism.G0.TypeIIDown -->
**Proposition (Type II downward subspace count).** Let \(F_D\) be a finite field, let \(P_D\) and \(Q_D\) be finite \(F_D\)-vector spaces, let \(\phi_D:P_D\to Q_D\) be an \(F_D\)-linear map, and let \(N_D,g_D,j_D\in\mathbb N\). Assume
\[
\dim_{F_D}P_D=N_D,
\qquad
\dim_{F_D}Q_D=N_D+g_D.
\]
Then, as an identity in integers,
\[
\begin{aligned}
&\#\{U\le Q_D:\operatorname{im}\phi_D\le U,\ \dim_{F_D}U+j_D=N_D+g_D\}\\
&\qquad=
\sum_{l=0}^{j_D}
|F_D|^{\,(j_D-l)(g_D-l)}
\operatorname{GB}_{|F_D|}(g_D,l)
\,
C^\downarrow_{F_D}(\ker\phi_D,j_D-l).
\end{aligned}
\]
The exponent \(g_D-l\) is a natural-number subtraction.
