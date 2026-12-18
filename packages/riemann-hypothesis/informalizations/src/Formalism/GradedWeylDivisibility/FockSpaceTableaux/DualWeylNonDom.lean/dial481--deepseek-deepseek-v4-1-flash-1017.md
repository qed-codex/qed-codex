---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylNonDom.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(R\) be a commutative ring, and let \(I_r=\{0,\dots,r-1\}\) and \(I_n=\{0,\dots,n-1\}\) be ordered finite index sets of sizes \(r\) and \(n\). Write
\[
P_{r,n}=R[x_{i,s}\mid i\in I_r,\ s\in I_n]
\]
for the polynomial ring in \(r n\) variables, arranged in \(r\) rows and \(n\) columns. We also use an extended polynomial ring
\[
Q_{r,n}=R[z,y_{i,s}\mid i\in I_r,\ s\in I_n],
\]
with one additional variable \(z\). For \(l,j\in I_n\), define the column-addition algebra map \(\Phi_{l j}:P_{r,n}\to Q_{r,n}\) on generators by
\[
\Phi_{l j}(x_{i,s})=
\begin{cases}
y_{i,j}+z\,y_{i,l}, & s=j,\\
y_{i,s}, & s\ne j.
\end{cases}
\]
Let \(\iota:P_{r,n}\to Q_{r,n}\) be the evident inclusion \(x_{i,s}\mapsto y_{i,s}\), and let \(\partial_z\) be the derivative on \(Q_{r,n}\) with respect to \(z\), treating the \(y_{i,s}\) as constants.

We shall use three \(R\)-linear derivations on \(P_{r,n}\), determined by their values on generators and extended by Leibniz:
\[
\delta_{l j}(x_{i,s})=
\begin{cases}
x_{i,l}, & s=j,\\
0, & s\ne j,
\end{cases}
\qquad
\eta_s(x_{i,t})=
\begin{cases}
x_{i,t}, & t=s,\\
0, & t\ne s,
\end{cases}
\qquad
\rho_{l j}(x_{i,t})=
\begin{cases}
x_{i,j}, & t=l,\\
0, & t\ne l.
\end{cases}
\]
Thus \(\delta_{l j}\) lowers column \(j\) to column \(l\), \(\rho_{l j}\) raises column \(l\) to column \(j\), and \(\eta_s\) is the Euler derivation counting the total degree in column \(s\). For a derivation \(D\), write \(D^k\) for its \(k\)-fold iterate, with \(D^0\) the identity. A polynomial is weighted homogeneous of weight \(\nu=(\nu_s)_{s\in I_n}\in\mathbb N^{I_n}\) if every monomial has total degree \(\nu_s\) in the variables of column \(s\).

The main result is the vanishing of the dual Weyl submodule for non-dominant weights over a commutative domain \(R\) of characteristic zero: if there are columns \(l<j\) with \(\nu_l<\nu_j\), then the submodule of weighted homogeneous polynomials of column weight \(\nu\) satisfying the column-invariance conditions \(\Phi_{l'j'}(f)=\iota(f)\) for all \(l'<j'\) is zero. The proof uses the Euler eigenvalues of \(\rho_{l j}^k f\), together with an explicit formula for \(\delta_{l j}\) on those iterates, to force the original polynomial to vanish.

<!-- lean: Formalism.GradedWeylDivisibility.ndEv -->
**Definition 1 (Evaluation at the extra variable).** The evaluation map
\[
\epsilon:Q_{r,n}\to P_{r,n}
\]
is the \(R\)-algebra homomorphism defined by \(\epsilon(z)=0\) and \(\epsilon(y_{i,s})=x_{i,s}\) for all \(i,s\).

<!-- lean: Formalism.GradedWeylDivisibility.ndEv_colAddGen -->
**Lemma 2.** For all \(l,j\in I_n\) and all \(g\in P_{r,n}\),
\[
\epsilon(\Phi_{l j}(g))=g.
\]

*Proof.* The composite \(\epsilon\circ\Phi_{l j}\) is an \(R\)-algebra endomorphism of \(P_{r,n}\). On a generator \(x_{i,s}\), if \(s=j\), then
\[
\epsilon(\Phi_{l j}(x_{i,s}))
=\epsilon(y_{i,j}+z y_{i,l})
=x_{i,j}+0\cdot x_{i,l}
=x_{i,j},
\]
and if \(s\ne j\), then \(\epsilon(\Phi_{l j}(x_{i,s}))=\epsilon(y_{i,s})=x_{i,s}\). Thus the composite agrees with the identity on all generators, hence on all of \(P_{r,n}\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ndEv_pderiv_colAddGen -->
**Lemma 3.** For all \(l,j\in I_n\) and all \(g\in P_{r,n}\),
\[
\epsilon\bigl(\partial_z(\Phi_{l j}(g))\bigr)=\delta_{l j}(g).
\]

*Proof.* Let \(D(g)=\epsilon(\partial_z(\Phi_{l j}(g)))\). Then \(D\) is \(R\)-linear because \(\Phi_{l j}\), \(\partial_z\), and \(\epsilon\) are \(R\)-linear, and for any \(g_1,g_2\in P_{r,n}\), because \(\Phi_{l j}\) and \(\epsilon\) are \(R\)-algebra homomorphisms, \(\partial_z\) is a derivation, and \(\epsilon\circ\Phi_{l j}=\mathrm{id}\) by Lemma 2, we have
\[
\begin{aligned}
D(g_1 g_2)
&=\epsilon\bigl(\Phi_{l j}(g_1)\,\partial_z(\Phi_{l j}(g_2))+\Phi_{l j}(g_2)\,\partial_z(\Phi_{l j}(g_1))\bigr)\\
&=\epsilon(\Phi_{l j}(g_1))\,D(g_2)+\epsilon(\Phi_{l j}(g_2))\,D(g_1)\\
&=g_1\,D(g_2)+g_2\,D(g_1).
\end{aligned}
\]
Thus \(D\) is an \(R\)-linear derivation on \(P_{r,n}\), so it suffices to check the identity on generators \(x_{i,s}\). If \(s=j\), then
\[
\partial_z(\Phi_{l j}(x_{i,s}))
=\partial_z(y_{i,j}+z y_{i,l})
=y_{i,l},
\]
so applying \(\epsilon\) gives \(x_{i,l}=\delta_{l j}(x_{i,s})\). If \(s\ne j\), then \(\Phi_{l j}(x_{i,s})=y_{i,s}\) does not involve \(z\), so the derivative is \(0=\delta_{l j}(x_{i,s})\). Hence the two derivations agree on generators, and therefore everywhere. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.nd_pderiv_none_rename -->
**Lemma 4.** For all \(g\in P_{r,n}\),
\[
\partial_z(\iota(g))=0.
\]

*Proof.* The image \(\iota(g)\) is a polynomial in the \(y_{i,s}\) only and has no occurrence of \(z\). Hence its derivative with respect to \(z\) is zero. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ndE_eq_zero -->
**Lemma 5.** Let \(l,j\in I_n\) and \(f\in P_{r,n}\). If
\[
\Phi_{l j}(f)=\iota(f),
\]
then
\[
\delta_{l j}(f)=0.
\]

*Proof.* By Lemma 3,
\[
\delta_{l j}(f)=\epsilon\bigl(\partial_z(\Phi_{l j}(f))\bigr).
\]
Using the assumed equality \(\Phi_{l j}(f)=\iota(f)\) and Lemma 4,
\[
\epsilon\bigl(\partial_z(\Phi_{l j}(f))\bigr)
=\epsilon\bigl(\partial_z(\iota(f))\bigr)
=\epsilon(0)=0.
\]
Thus \(\delta_{l j}(f)=0\). \(\square\)

In the next three statements, natural numbers used as coefficients are identified with their images in \(R\).

<!-- lean: Formalism.GradedWeylDivisibility.nd_iter_Eul_l -->
**Lemma 6.** Let \(l\ne j\), let \(f\in P_{r,n}\), and let \(\alpha\in R\) satisfy
\[
\eta_l(f)=\alpha f.
\]
Then for every \(k\ge 0\),
\[
\eta_l\bigl(\rho_{l j}^k f\bigr)
=(\alpha-k)\,\rho_{l j}^k f.
\]

*Proof.* Since the commutator of two \(R\)-linear derivations is an \(R\)-linear derivation, checking on generators for \(l\ne j\) gives
\[
\eta_l(\rho_{l j}g)
=\rho_{l j}(\eta_l g)-\rho_{l j}(g)
\]
for all \(g\in P_{r,n}\). The base case \(k=0\) is the hypothesis \(\eta_l(f)=\alpha f\). If the formula holds for \(k\), then using the commutation identity with \(g=\rho_{l j}^k f\),
\[
\begin{aligned}
\eta_l(\rho_{l j}^{k+1}f)
&=\eta_l(\rho_{l j}(\rho_{l j}^k f))\\
&=\rho_{l j}\bigl(\eta_l(\rho_{l j}^k f)\bigr)
-\rho_{l j}(\rho_{l j}^k f)\\
&=\rho_{l j}\bigl((\alpha-k)\rho_{l j}^k f\bigr)
-\rho_{l j}^{k+1}f\\
&=(\alpha-k)\rho_{l j}^{k+1}f-\rho_{l j}^{k+1}f\\
&=(\alpha-(k+1))\rho_{l j}^{k+1}f.
\end{aligned}
\]
This proves the formula by induction. The hypothesis \(l\ne j\) is used in the commutation identity. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.nd_iter_Eul_j -->
**Lemma 7.** Let \(l\ne j\), let \(f\in P_{r,n}\), and let \(\beta\in R\) satisfy
\[
\eta_j(f)=\beta f.
\]
Then for every \(k\ge 0\),
\[
\eta_j\bigl(\rho_{l j}^k f\bigr)
=(\beta+k)\,\rho_{l j}^k f.
\]

*Proof.* Since the commutator of two \(R\)-linear derivations is an \(R\)-linear derivation, checking on generators for \(l\ne j\) gives
\[
\eta_j(\rho_{l j}g)
=\rho_{l j}(\eta_j g)+\rho_{l j}(g)
\]
for all \(g\in P_{r,n}\). The base case \(k=0\) is \(\eta_j(f)=\beta f\). If the formula holds for \(k\), then
\[
\begin{aligned}
\eta_j(\rho_{l j}^{k+1}f)
&=\eta_j(\rho_{l j}(\rho_{l j}^k f))\\
&=\rho_{l j}\bigl(\eta_j(\rho_{l j}^k f)\bigr)
+\rho_{l j}(\rho_{l j}^k f)\\
&=(\beta+k)\rho_{l j}^{k+1}f+\rho_{l j}^{k+1}f\\
&=(\beta+(k+1))\rho_{l j}^{k+1}f.
\end{aligned}
\]
The hypothesis \(l\ne j\) is again used in the commutation identity. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.nd_iter_E -->
**Lemma 8.** Let \(l\ne j\), let \(f\in P_{r,n}\), and let \(c_\ell,c_j\in R\) satisfy
\[
\eta_l(f)=c_\ell f,\qquad
\eta_j(f)=c_j f,\qquad
\delta_{l j}(f)=0.
\]
Then for every \(k\ge 0\),
\[
\delta_{l j}\bigl(\rho_{l j}^{k+1}f\bigr)
=(k+1)\bigl(c_\ell-c_j-k\bigr)\,
\rho_{l j}^{k}f.
\]

*Proof.* Since the commutator of two \(R\)-linear derivations is an \(R\)-linear derivation, checking on generators for \(l\ne j\) gives the commutation identity
\[
\delta_{l j}(\rho_{l j}g)
=\rho_{l j}(\delta_{l j}g)+\eta_l(g)-\eta_j(g)
\]
for all \(g\in P_{r,n}\). For \(k=0\), using \(\delta_{l j}(f)=0\),
\[
\delta_{l j}(\rho_{l j}f)
=\rho_{l j}(\delta_{l j}f)+\eta_l(f)-\eta_j(f)
=0+c_\ell f-c_j f
=(c_\ell-c_j)f,
\]
which is the claimed formula for \(k=0\). Suppose the formula holds for \(k\). Then
\[
\begin{aligned}
\delta_{l j}(\rho_{l j}^{k+2}f)
&=\delta_{l j}(\rho_{l j}(\rho_{l j}^{k+1}f))\\
&=\rho_{l j}\bigl(\delta_{l j}(\rho_{l j}^{k+1}f)\bigr)
+\eta_l(\rho_{l j}^{k+1}f)
-\eta_j(\rho_{l j}^{k+1}f).
\end{aligned}
\]
By the induction hypothesis and Lemmas 6 and 7,
\[
\delta_{l j}(\rho_{l j}^{k+1}f)
=(k+1)(c_\ell-c_j-k)\rho_{l j}^k f,
\]
\[
\eta_l(\rho_{l j}^{k+1}f)
=(c_\ell-(k+1))\rho_{l j}^{k+1}f,
\qquad
\eta_j(\rho_{l j}^{k+1}f)
=(c_j+(k+1))\rho_{l j}^{k+1}f.
\]
Substituting and simplifying in \(R\),
\[
\delta_{l j}(\rho_{l j}^{k+2}f)
=(k+2)\bigl(c_\ell-c_j-(k+1)\bigr)\rho_{l j}^{k+1}f,
\]
which is the formula for \(k+1\). Thus the formula holds for all \(k\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.nd_main -->
**Theorem 9 (Non-dominance criterion).** Let \(R\) be a commutative domain of characteristic zero. Let \(\nu\in\mathbb N^{I_n}\), and let \(l,j\in I_n\) satisfy \(l<j\) and \(\nu_l<\nu_j\). If \(f\in P_{r,n}\) is weighted homogeneous of weight \(\nu\) and satisfies
\[
\Phi_{l j}(f)=\iota(f),
\]
then \(f=0\).

*Proof.* The inequality \(l<j\) gives \(l\ne j\). Since \(f\) is weighted homogeneous of weight \(\nu\), the Euler derivation \(\eta_s\) acts on each monomial by its total degree in column \(s\), so
\[
\eta_l(f)=\nu_l f,\qquad
\eta_j(f)=\nu_j f.
\]
By Lemma 5, the invariance \(\Phi_{l j}(f)=\iota(f)\) implies
\[
\delta_{l j}(f)=0.
\]
Set
\[
G_k=\rho_{l j}^k f\qquad(k\ge 0).
\]
Lemma 6 with \(\alpha=\nu_l\) gives
\[
\eta_l(G_k)=(\nu_l-k)G_k.
\]
Taking \(k=\nu_l+1\), we obtain
\[
\eta_l(G_{\nu_l+1})=-G_{\nu_l+1}.
\]
We claim that \(G_{\nu_l+1}=0\). Indeed, in the monomial basis the operator \(\eta_l\) is diagonal, and its eigenvalue on a monomial is the total degree \(d\) of that monomial in column \(l\), a nonnegative integer. If a polynomial \(h\) satisfies \(\eta_l(h)=-h\), decompose \(h\) into its column-\(l\) homogeneous components \(h_d\), where \(d\ge 0\). Then
\[
(d+1)h_d=0.
\]
Because \(R\) has characteristic zero, the positive integer \(d+1\) is nonzero in \(R\); because \(R\) is a domain, the polynomial ring \(P_{r,n}\) is torsion-free over \(R\), so \(h_d=0\). Hence every component is zero and \(h=0\). Thus \(G_{\nu_l+1}=0\).

Now use Lemma 8 with \(c_\ell=\nu_l\) and \(c_j=\nu_j\). For every \(k\ge 0\),
\[
\delta_{l j}(G_{k+1})
=(k+1)(\nu_l-\nu_j-k)G_k.
\]
If \(G_{k+1}=0\), then
\[
(k+1)(\nu_l-\nu_j-k)G_k=0.
\]
The scalar factor is nonzero: \(k+1\) is a positive integer, hence nonzero in characteristic zero, and \(\nu_l-\nu_j-k\) is a negative integer because \(\nu_l<\nu_j\), hence also nonzero in characteristic zero. Since \(R\) is a domain and \(P_{r,n}\) is torsion-free over \(R\), we get \(G_k=0\). Starting from \(G_{\nu_l+1}=0\), this downward step successively gives
\[
G_{\nu_l}=0,\quad G_{\nu_l-1}=0,\quad \dots,\quad G_0=0.
\]
But \(G_0=f\), so \(f=0\). This uses the domain and characteristic-zero hypotheses in the eigenvalue and scalar-cancellation steps, the inequality \(l<j\) only to ensure \(l\ne j\), and the strict weight inequality \(\nu_l<\nu_j\) to make the downward scalar factors nonzero. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleNonDominant -->
**Theorem 10 (Non-dominant dual Weyl module vanishes).** Let \(R\) be a commutative domain of characteristic zero, let \(r,n\ge 0\), and let \(\nu\in\mathbb N^{I_n}\). Define the dual Weyl submodule
\[
W_{r,n,\nu}
=\left\{
f\in P_{r,n}
:\ f\text{ is weighted homogeneous of weight }\nu,\ 
\Phi_{l j}(f)=\iota(f)\text{ for all }l<j
\right\}.
\]
If there exist \(l<j\) with \(\nu_l<\nu_j\), then \(W_{r,n,\nu}=0\).

*Proof.* Let \(f\in W_{r,n,\nu}\). By definition, \(f\) is weighted homogeneous of weight \(\nu\) and satisfies \(\Phi_{l j}(f)=\iota(f)\) for every \(l<j\). Choose \(l<j\) with \(\nu_l<\nu_j\). Theorem 9 then gives \(f=0\). Hence the only element of \(W_{r,n,\nu}\) is zero, so \(W_{r,n,\nu}=0\). This is precisely the non-dominance assertion for the dual Weyl submodule. \(\square\)
