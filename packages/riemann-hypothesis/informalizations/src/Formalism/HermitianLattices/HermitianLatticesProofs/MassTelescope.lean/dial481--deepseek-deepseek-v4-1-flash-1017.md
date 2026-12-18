---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/MassTelescope.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies the standard Hermitian form and the standard integral lattice on finite powers of a number field, and proves the positivity and mass-telescoping properties needed for the Siegel mass formula. The main conditional theorem is the telescoping identity
\[
\mu_{r+1}=\mu_r\,R_K(r+1)\qquad(r\ge 2),
\]
where \(\mu_n\) is the mass of the standard rank-\(n\) lattice and \(R_K(M)\) is the explicit mass-ratio factor. The central idea is to identify the standard lattice as an orthogonal lattice with the standard basis, prove positivity of the trace form \(x\mapsto\operatorname{Tr}_{K/\mathbb Q}(H_n(x,x))\) under the CM-unramified hypothesis, and then apply the assumed Siegel mass-ratio statement to consecutive dimensions.

Let \(K\) be a field equipped with an involution \(a\mapsto a^*\). For a natural number \(n\), write elements of \(K^n\) as \(x=(x_1,\dots,x_n)\), and let \(e_i\) be the \(i\)-th standard basis vector. In the number-field results below, \(K\) is a number field and \(\mathcal O_K\) is its ring of integers.

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_form -->
**Definition 1 (Standard Hermitian form).** For \(n\ge 0\), define
\[
H_n:K^n\times K^n\to K,\qquad H_n(x,y)=\sum_{i=1}^n x_i^*y_i.
\]
This map is conjugate-linear in the first variable and linear in the second; equivalently, it is a Hermitian form for the involution on \(K\).

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_lat -->
**Definition 2 (Standard lattice).** For \(n\ge 0\), let
\[
\Lambda_n=\bigoplus_{i=1}^n \mathcal O_K e_i
=\left\{\sum_{i=1}^n a_i e_i : a_i\in \mathcal O_K\right\}.
\]
Thus \(\Lambda_n\) is the \(\mathcal O_K\)-submodule of \(K^n\) spanned by the standard basis.

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_form_apply -->
**Lemma 3 (Evaluation formula).** Let \(K\) be a number field with involution, \(n\ge 0\), and \(x,y\in K^n\). Then
\[
H_n(x,y)=\sum_{i=1}^n x_i^*y_i.
\]
This is exactly the defining formula for \(H_n\).

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_symm -->
**Lemma 4 (Hermitian symmetry).** For every \(n\ge 0\), the form \(H_n\) is Hermitian-symmetric:
\[
H_n(x,y)^*=H_n(y,x)
\]
for all \(x,y\in K^n\).

Indeed,
\[
H_n(x,y)^*
=\left(\sum_{i=1}^n x_i^*y_i\right)^*
=\sum_{i=1}^n y_i^*x_i
=H_n(y,x),
\]
using that the involution is additive and involutive and that \(K\) is commutative.

For a Hermitian form \(h\) on a finite-dimensional \(K\)-vector space \(U\) and an \(\mathcal O_K\)-submodule \(L\subset U\), say that \((h,L)\) is an orthogonal lattice of rank \(m\) if there is a \(K\)-basis \(b_1,\dots,b_m\) of \(U\) such that \(L\) is the \(\mathcal O_K\)-span of \(b_1,\dots,b_m\) and
\[
h(b_i,b_j)=\begin{cases}1,&i=j,\\0,&i\ne j.\end{cases}
\]

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_ortho -->
**Theorem 5 (The standard lattice is orthogonal).** For every \(n\ge 0\), the pair \((H_n,\Lambda_n)\) is an orthogonal lattice of rank \(n\). The standard basis \(e_1,\dots,e_n\) is a \(K\)-basis of \(K^n\), the lattice \(\Lambda_n\) is its \(\mathcal O_K\)-span by definition, and
\[
H_n(e_i,e_j)=\delta_{ij}.
\]
Indeed, the sum defining \(H_n(e_i,e_j)\) has the single nonzero term \(e_i(i)^*e_j(i)\) when \(i=j\), equal to \(1\), and has no nonzero common coordinate when \(i\ne j\).

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_isLattice -->
**Theorem 6 (The standard lattice is a full lattice).** For every \(n\ge 0\), \(\Lambda_n\) is an \(\mathcal O_K\)-lattice in \(K^n\): it is finitely generated over \(\mathcal O_K\) and its \(K\)-span is all of \(K^n\). Finite generation holds because \(\Lambda_n\) is spanned over \(\mathcal O_K\) by the finite set \(e_1,\dots,e_n\). The \(K\)-span is all of \(K^n\) because \(e_1,\dots,e_n\) is a \(K\)-basis.

A number field \(K\) with involution \(*\) is called CM-unramified if it is totally complex; every embedding \(\sigma:K\to\mathbb C\) of \(\mathbb Q\)-algebras satisfies
\[
\sigma(a^*)=\overline{\sigma(a)}
\]
for all \(a\in K\); and for every maximal ideal \(P\subset\mathcal O_K\), there exist \(\theta,t\in\mathcal O_K\) such that the image of \(t\) in \(K\) equals the image of \(\theta^*\) in \(K\), and \(\theta-t\notin P\). Let \(\operatorname{Tr}_{K/\mathbb Q}\) denote the field trace.

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_trace_pos -->
**Theorem 7 (Strict trace positivity).** Let \(K\) be CM-unramified. For every nonzero \(a\in K\),
\[
0<\operatorname{Tr}_{K/\mathbb Q}(a^*a).
\]
For each \(\mathbb Q\)-embedding \(\sigma:K\to\mathbb C\), the CM-unramified hypothesis gives
\[
\sigma(a^*a)=\sigma(a^*)\sigma(a)
=\overline{\sigma(a)}\,\sigma(a)
=|\sigma(a)|^2.
\]
Since \(a\ne 0\) and \(\sigma\) is injective, \(|\sigma(a)|^2>0\). The standard trace formula over all embeddings into \(\mathbb C\),
\[
\operatorname{Tr}_{K/\mathbb Q}(b)=\sum_{\sigma:K\hookrightarrow\mathbb C}\sigma(b),
\]
therefore expresses \(\operatorname{Tr}_{K/\mathbb Q}(a^*a)\) as a finite nonempty sum of positive real numbers, hence as a positive rational number.

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_trace_nonneg -->
**Theorem 8 (Trace nonnegativity).** Let \(K\) be CM-unramified. For every \(a\in K\),
\[
0\le \operatorname{Tr}_{K/\mathbb Q}(a^*a).
\]
If \(a=0\), then \(a^*a=0\) and the trace is \(0\). If \(a\ne0\), Theorem 7 gives strict positivity.

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_def -->
**Theorem 9 (Positive definiteness after trace).** Let \(K\) be CM-unramified, \(n\ge0\), and \(x\in K^n\) with \(x\ne0\). Then
\[
0<\operatorname{Tr}_{K/\mathbb Q}\bigl(H_n(x,x)\bigr).
\]
Indeed,
\[
H_n(x,x)=\sum_{i=1}^n x_i^*x_i,
\]
so additivity of the trace gives
\[
\operatorname{Tr}_{K/\mathbb Q}\bigl(H_n(x,x)\bigr)
=\sum_{i=1}^n \operatorname{Tr}_{K/\mathbb Q}(x_i^*x_i).
\]
Each summand is nonnegative by Theorem 8. Since \(x\ne0\), some coordinate \(x_i\) is nonzero, and the corresponding summand is strictly positive by Theorem 7. Hence the whole sum is positive.

For a Hermitian form \(h\) on a \(K\)-vector space \(U\) with compatible \(\mathcal O_K\)-module structure, let \(\operatorname{Isom}_h(U)\) be the group of \(K\)-linear automorphisms \(g\) of \(U\) satisfying \(h(gx,gy)=h(x,y)\) for all \(x,y\in U\), and for an \(\mathcal O_K\)-submodule \(M\subset U\) let \(\operatorname{Aut}_h(M)=\{g\in\operatorname{Isom}_h(U):g(M)=M\}\). For an ideal \(p\subset\mathcal O_K\), let \(\operatorname{hcompl}(p)\) be the multiplicative submonoid of \(\mathcal O_K\) generated by \(\{s\in\mathcal O_K: s\notin p\text{ and }\forall t\in\mathcal O_K,\ \iota_K(t)=\iota_K(s)^*\Rightarrow t\notin p\}\) (where \(\iota_K:\mathcal O_K\to K\) is the canonical inclusion), and define the Hermitian localization \(\operatorname{loc}_p(M)=\{x\in U:\exists s\in\operatorname{hcompl}(p),\ s\cdot x\in M\}\). Two \(\mathcal O_K\)-submodules \(L,M\subset U\) lie in the same genus if for every maximal ideal \(p\subset\mathcal O_K\) there exists \(g\in\operatorname{Isom}_h(U)\) with \(g(\operatorname{loc}_p(L))=\operatorname{loc}_p(M)\); the genus \(\operatorname{Gen}_h(L)\) is the set of \(\mathcal O_K\)-lattices \(M\subset U\) in the same genus as \(L\). A finite set \(s_0\) of \(\mathcal O_K\)-submodules is a set of class representatives for \(\operatorname{Gen}_h(L)\) if \(s_0\subseteq\operatorname{Gen}_h(L)\) and every \(M\in\operatorname{Gen}_h(L)\) satisfies \(g(N)=M\) for a unique \(N\in s_0\) and some \(g\in\operatorname{Isom}_h(U)\). Define \(\operatorname{mass}(h,L)\) to be
\[
\operatorname{mass}(h,L)=\sum_{M\in s_0}\frac{1}{\lvert\operatorname{Aut}_h(M)\rvert}
\]
for a chosen finite set \(s_0\) of class representatives for \(\operatorname{Gen}_h(L)\) when such a set exists (with \(\lvert\operatorname{Aut}_h(M)\rvert=0\) if \(\operatorname{Aut}_h(M)\) is infinite), and \(0\) otherwise. Put
\[
\mu_n=\operatorname{mass}(H_n,\Lambda_n).
\]
The basic mass lemma says that for a finite-dimensional \(K\)-vector space, a Hermitian-symmetric form \(h\), and an \(\mathcal O_K\)-lattice \(L\), if \(\operatorname{Tr}_{K/\mathbb Q}(h(x,x))>0\) for every nonzero vector \(x\), then \(\operatorname{mass}(h,L)>0\).

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_std_pos -->
**Theorem 10 (Positive mass of the standard lattice).** Let \(K\) be CM-unramified. For every \(n\ge0\),
\[
0<\mu_n=\operatorname{mass}(H_n,\Lambda_n).
\]
The form \(H_n\) is Hermitian-symmetric by Lemma 4, its trace is positive on every nonzero vector by Theorem 9, and \(\Lambda_n\) is an \(\mathcal O_K\)-lattice by Theorem 6. The basic mass lemma therefore gives positivity of the mass.

The Siegel mass-ratio statement is the following assertion. For every CM-unramified number field \(K\), every integer \(M\ge3\), every pair of finite-dimensional \(K\)-vector spaces \(U,U'\) with compatible \(\mathcal O_K\)-module structures, every Hermitian-symmetric forms \(h,h'\) on them, and every \(\mathcal O_K\)-lattices \(L\subset U\), \(L'\subset U'\), if \((h,L)\) is orthogonal of rank \(M\) and \((h',L')\) is orthogonal of rank \(M-1\), then
\[
\frac{\operatorname{mass}(h,L)}{\operatorname{mass}(h',L')}=R_K(M).
\]
Here \(R_K(M)\) is the explicit mass-ratio factor
\[
R_K(M)=
\frac{\left((M-1)!\,(v_{\mathrm{inv}}(K)/\pi)^M\right)^{f_{\deg}(K)}}
{\sqrt{(2v_{\mathrm{inv}}(K))^{f_{\deg}(K)}}}\,
\ell_\eta(K,M),
\]
where \(f_{\deg}(K)\) is the number of infinite places of \(K\),
\[
v_{\mathrm{inv}}(K)=\frac{\lvert\Delta_K\rvert^{1/(2f_{\deg}(K))}}{2}
\]
with \(\Delta_K\) the discriminant of \(K\), and \(\ell_\eta(K,M)=\prod_{P}e_P(K,M)\) is the Euler product over all maximal ideals \(P\subset\mathcal O_K\) with local factors
\[
e_P(K,M)=
\begin{cases}
\bigl(1-(-1)^M(\sqrt{N(P)})^{-M}\bigr)^{-1}, & P^*=P,\\
\bigl(1-N(P)^{-M}\bigr)^{-1/2}, & P^*\ne P,
\end{cases}
\]
where \(P^*=\langle r\in\mathcal O_K:\exists s\in P,\ \iota_K(r)=\iota_K(s)^*\rangle\) is the conjugate ideal of \(P\) under the involution on \(K\) and \(N(P)\) is the absolute norm of \(P\).

<!-- lean: Formalism.HermitianLatticesTheory.massTelescope_step -->
**Theorem 11 (Mass telescope).** Assume the Siegel mass-ratio statement and let \(K\) be CM-unramified. For every integer \(r\ge2\),
\[
\mu_{r+1}=\mu_r\,R_K(r+1).
\]
Set \(M=r+1\). Since \(r\ge2\), we have \(M\ge3\). Apply the Siegel mass-ratio statement to
\[
U=K^{r+1},\qquad U'=K^r,\qquad
h=H_{r+1},\qquad h'=H_r,\qquad
L=\Lambda_{r+1},\qquad L'=\Lambda_r.
\]
Lemma 4 gives that \(h\) and \(h'\) are Hermitian-symmetric. Theorem 5 gives that \((h,L)\) is orthogonal of rank \(r+1=M\), and that \((h',L')\) is orthogonal of rank \(r=M-1\). Hence the Siegel mass-ratio statement yields
\[
\frac{\mu_{r+1}}{\mu_r}=R_K(r+1).
\]
By Theorem 10, \(\mu_r>0\), so \(\mu_r\ne0\). Multiplying the displayed ratio identity by \(\mu_r\) gives
\[
\mu_{r+1}=\mu_r\,R_K(r+1).
\]
