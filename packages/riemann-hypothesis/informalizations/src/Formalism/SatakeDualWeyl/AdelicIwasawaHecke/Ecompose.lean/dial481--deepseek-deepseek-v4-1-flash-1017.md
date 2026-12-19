---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Ecompose.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module establishes two named propositions. The first is the commutativity of the local Hecke algebra of \(\mathrm{GL}_n\) over the completion of a number field at a finite place, with respect to the integral subgroup. The second is the Satake eigenvalue formula for the standard Hecke operator \(T_j\) acting on a spherical function. The central ideas are the Cartan decomposition for the commutativity statement and the spherical-coset/double-coset decomposition for the Satake formula. The module proves these by applying previously established results, rather than by redeveloping those decompositions.

Let \(F\) be a number field, let \(v\) be a finite place of \(F\), and let \(F_v\) be the corresponding adic completion. Write \(O_v\) for the adic-completion integers, viewed as a subring of \(F_v\), and let
\[
G=\mathrm{GL}_n(F_v),\qquad K_v=\mathrm{GL}_n(O_v),
\]
where \(K_v\) is embedded in \(G\) by applying the inclusion \(O_v\hookrightarrow F_v\) to matrix entries. Let \(q_v\) be the absolute norm of the prime ideal corresponding to \(v\); thus \(q_v\) is a positive natural number.

For \(x\in F_v\), the valuation of \(x\) takes values in the integers with zero adjoined. Define \(\operatorname{ord}_v(x)\in\mathbb Z\) by setting \(\operatorname{ord}_v(x)=0\) when the valuation of \(x\) is \(0\), and otherwise setting \(\operatorname{ord}_v(x)=-m\), where \(m\in\mathbb Z\) is the unique integer such that the valuation of \(x\) is the image of \(m\) under the canonical embedding of the additive integers into the multiplicative value group. A uniformizer is an element \(\varpi\in O_v\) with \(\operatorname{ord}_v(\varpi)=1\).

For a commutative ring \(k\), a subgroup \(H\) of a group \(\Gamma\), and a function \(f:\Gamma\to k\), we say that \(f\) is bi-invariant under \(H\) if
\[
f(a g b)=f(g)
\]
for all \(a,b\in H\) and all \(g\in\Gamma\). We say that \(f\) has finite double-coset support if there is a finite set \(S\subset\Gamma\) such that whenever \(f(g)\neq0\), there exist \(s\in S\) and \(a,b\in H\) with \(g=a s b\). The Hecke submodule \(\mathcal H_k(\Gamma,H)\) is the \(k\)-submodule of all functions \(\Gamma\to k\) that are bi-invariant under \(H\) and have finite double-coset support.

For \(f_1,f_2:\Gamma\to k\), their convolution is
\[
(f_1*f_2)(g)=\sum_{x\in \Gamma/H} f_1(\dot x)\, f_2(\dot x^{-1}g),
\]
where \(\dot x\) denotes a chosen representative of the coset \(x\), and the sum is taken over the cosets of \(H\). The Hecke condition makes this independent of the chosen representatives.

For the group \(G=\mathrm{GL}_n(F_v)\), the integral subgroup is \(K_v=\mathrm{GL}_n(O_v)\). A matrix \(b\in G\) is upper triangular if \(b_{ij}=0\) whenever \(j<i\). For \(\alpha=(\alpha_0,\dots,\alpha_{n-1})\in(\mathbb C^\times)^n\) and an upper triangular \(b\in G\), define
\[
\chi_\Delta(b)
=
\prod_{i=0}^{n-1}
\alpha_i^{\operatorname{ord}_v(b_{ii})}
q_v^{-\operatorname{ord}_v(b_{ii})(n-1-2i)/2},
\]
where \(q_v^z\) denotes the complex power of the positive real number \(q_v\). A function \(\phi:G\to\mathbb C\) is spherical with character \(\chi_\Delta\) if
\[
\phi(b g u)=\chi_\Delta(b)\phi(g)
\]
for all upper triangular \(b\in G\), all \(g\in G\), and all \(u\in K_v\).

For \(0\le j\le n\), let \(d_j\in G\) be the diagonal matrix whose first \(j\) diagonal entries are \(\varpi\) and whose remaining \(n-j\) diagonal entries are \(1\). The Hecke operator \(T_j:G\to\mathbb C\) is the characteristic function of the double coset \(K_v d_j K_v\): thus \(T_j(g)=1\) if \(g=a d_j b\) for some \(a,b\in K_v\), and \(T_j(g)=0\) otherwise. The Hecke action of \(T_j\) on a function \(\phi:G\to\mathbb C\) is
\[
(T_j\cdot \phi)(g)=\sum_{x\in G/K_v} T_j(\dot x)\,\phi(g\dot x).
\]
Finally, for \(0\le j\le n\), let \(e_j(\alpha_0,\dots,\alpha_{n-1})\) be the \(j\)-th elementary symmetric polynomial:
\[
e_j(\alpha_0,\dots,\alpha_{n-1})
=
\sum_{\substack{I\subset\{0,\dots,n-1\}\\ |I|=j}}
\prod_{i\in I}\alpha_i.
\]

<!-- lean: Formalism.UG.P.hecke_algebra_GL_commutative -->
**Theorem 1 (Commutativity of the local Hecke algebra of \(\mathrm{GL}_n\)).** Let \(F\) be a number field, \(v\) a finite place, \(n\) a natural number, and \(k\) a commutative ring. Let \(G=\mathrm{GL}_n(F_v)\) and \(K_v=\mathrm{GL}_n(O_v)\). If \(f_1,f_2\in\mathcal H_k(G,K_v)\), then
\[
f_1*f_2=f_2*f_1.
\]
Thus convolution is commutative on the Hecke submodule of \(G\) with respect to \(K_v\).

The proof invokes the Cartan decomposition for \(\mathrm{GL}_n\) over the nonarchimedean local field \(F_v\), together with the previously established consequence that a Cartan decomposition implies commutativity of the associated Hecke algebra. The module supplies the Cartan decomposition and applies that implication.

<!-- lean: Formalism.UG.P.satake_transform_hecke_operator_Tj -->
**Theorem 2 (Satake transform of the Hecke operator \(T_j\)).** Let \(F\) be a number field, \(v\) a finite place, \(n\) a natural number, and \(\varpi\in O_v\) a uniformizer. Let \(\alpha=(\alpha_0,\dots,\alpha_{n-1})\in(\mathbb C^\times)^n\). Let \(\phi:G\to\mathbb C\) be spherical with character \(\chi_\Delta\). Then for every integer \(j\) with \(0\le j\le n\),
\[
T_j\cdot \phi
=
q_v^{\,j(n-j)/2}\, e_j(\alpha_0,\dots,\alpha_{n-1})\,\phi.
\]
Equivalently, for every \(g\in G\),
\[
(T_j\cdot \phi)(g)
=
q_v^{\,j(n-j)/2}\,
e_j(\alpha_0,\dots,\alpha_{n-1})\,
\phi(g),
\]
where the power of \(q_v\) is the complex power of the positive real number \(q_v\).

The proof applies the spherical-coset computation. It uses the established existence of spherical functions and the double-coset decomposition of \(T_j\); the spherical condition evaluates the action on the double coset \(K_v d_j K_v\), and the resulting sum is the \(j\)-th elementary symmetric polynomial in the Satake parameters, multiplied by the central factor \(q_v^{j(n-j)/2}\).
