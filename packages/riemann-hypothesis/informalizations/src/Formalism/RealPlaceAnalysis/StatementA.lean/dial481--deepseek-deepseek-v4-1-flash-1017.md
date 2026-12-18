---
module: "src/Formalism/RealPlaceAnalysis/StatementA.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a statement-only formalization: it introduces the basic indexed commutation relations, signs, Casimir elements, weights, highest-weight conditions, correction functions, root functions, and tensor-product constructions, and then defines a collection of named propositions concerning them. The central idea is to model a finite family of operators satisfying general linear commutation relations, together with a two-color unitary sign and a highest-weight vector; the named propositions record Casimir identities, root and gap inequalities, tensor-product compatibility, an adjoint matrix realization, and several auxiliary analytic estimates. No proofs of these propositions are supplied in the module.

Throughout, for a natural number \(n\), let \(I_n=\{0,1,\dots,n-1\}\) with its natural order. A coloring is a function \(\varepsilon:I_n\to\{0,1\}\). For a complex vector space \(V\), let \(\operatorname{End}_{\mathbb C}(V)\) denote its complex-linear endomorphisms. For real functions on \(I_n\), addition, subtraction, and scalar multiplication are pointwise. We write \(\mathcal N(u)=\sum_{a\in I_n}u(a)^2\) for the squared Euclidean length of a real function \(u\). When \(V\) is a complex inner product space, we write \(\langle x,y\rangle\) for the complex inner product and \(\lVert x\rVert\) for the associated norm.

<!-- lean: Formalism.REAL.GlRel -->
**Definition 1 (General linear commutation relation).** Let \(A\) be a ring and let \((E_{ab})_{a,b\in I_n}\) be a family of elements of \(A\). The family satisfies the general linear commutation relation if for all \(a,b,c,d\in I_n\),
\[
E_{ab}E_{cd}-E_{cd}E_{ab}
=
\mathbf 1_{b=c}E_{ad}-\mathbf 1_{d=a}E_{cb},
\]
where \(\mathbf 1_{\text{condition}}\) is \(1\) when the condition holds and \(0\) otherwise.

<!-- lean: Formalism.REAL.sgn -->
**Definition 2 (Two-color sign).** For a coloring \(\varepsilon:I_n\to\{0,1\}\), define the sign
\[
\sigma_\varepsilon(a,b)=
\begin{cases}
1,&\varepsilon(a)=\varepsilon(b),\\
-1,&\varepsilon(a)\ne\varepsilon(b).
\end{cases}
\]

<!-- lean: Formalism.REAL.IsUnitary -->
**Definition 3 (Unitary family relative to a coloring).** Let \(V\) be a complex inner product space and let \((E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\). The family is \(\varepsilon\)-unitary if for all \(a,b\in I_n\) and all \(x,y\in V\),
\[
\langle E_{ab}x,y\rangle
=
\sigma_\varepsilon(a,b)\,\langle x,E_{ba}y\rangle,
\]
where the real sign \(\sigma_\varepsilon(a,b)\) is regarded as a complex scalar.

<!-- lean: Formalism.REAL.Cas -->
**Definition 4 (Casimir element).** For a ring \(A\) and a family \((E_{ab})_{a,b\in I_n}\) in \(A\), define the Casimir element
\[
\mathcal C(E)=\sum_{a,b\in I_n}E_{ab}E_{ba}.
\]

<!-- lean: Formalism.REAL.CasK -->
**Definition 5 (Same-color Casimir element).** For a coloring \(\varepsilon:I_n\to\{0,1\}\), define
\[
\mathcal K_\varepsilon(E)
=
\sum_{\substack{a,b\in I_n\\ \varepsilon(a)=\varepsilon(b)}} E_{ab}E_{ba}.
\]
Equivalently, in the sum over all pairs, the terms with \(\varepsilon(a)\ne\varepsilon(b)\) are omitted.

<!-- lean: Formalism.REAL.IsWeight -->
**Definition 6 (Weight vector).** Let \(V\) be a complex vector space and let \((E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\). A vector \(w\in V\) is a weight vector with real weight \(\mu:I_n\to\mathbb R\) if for every \(a\in I_n\),
\[
E_{aa}w=\mu(a)w,
\]
where \(\mu(a)\) is regarded as a complex scalar.

<!-- lean: Formalism.REAL.KHighest -->
**Definition 7 (Highest-weight vector).** With the same data as in Definition 6, a vector \(w\in V\) is a highest-weight vector with weight \(\mu\) relative to the coloring \(\varepsilon\) if it is a weight vector with weight \(\mu\), and in addition
\[
E_{ab}w=0
\]
whenever \(a<b\) and \(\varepsilon(a)=\varepsilon(b)\).

<!-- lean: Formalism.REAL.rhoC -->
**Definition 8 (Same-color correction function).** For a coloring \(\varepsilon:I_n\to\{0,1\}\), define
\[
\rho_C^\varepsilon(a)
=
\frac12\Bigl(
\#\{b\in I_n:a<b,\ \varepsilon(b)=\varepsilon(a)\}
-
\#\{b\in I_n:b<a,\ \varepsilon(b)=\varepsilon(a)\}
\Bigr).
\]

<!-- lean: Formalism.REAL.rhoN -->
**Definition 9 (Different-color correction function).** For a coloring \(\varepsilon:I_n\to\{0,1\}\), define
\[
\rho_N^\varepsilon(a)
=
\frac12\Bigl(
\#\{b\in I_n:a<b,\ \varepsilon(b)\ne\varepsilon(a)\}
-
\#\{b\in I_n:b<a,\ \varepsilon(b)\ne\varepsilon(a)\}
\Bigr).
\]

<!-- lean: Formalism.REAL.dot -->
**Definition 10 (Real dot product).** For \(u,v:I_n\to\mathbb R\), define
\[
u\cdot v=\sum_{a\in I_n}u(a)v(a).
\]

<!-- lean: Formalism.REAL.nsq -->
**Definition 11 (Squared Euclidean length).** For \(u:I_n\to\mathbb R\), define
\[
\mathcal N(u)=u\cdot u=\sum_{a\in I_n}u(a)^2.
\]

<!-- lean: Formalism.REAL.root -->
**Definition 12 (Root function).** For \(a,b\in I_n\), define the real function \(\alpha_{ab}:I_n\to\mathbb R\) by
\[
\alpha_{ab}(c)=\mathbf 1_{c=a}-\mathbf 1_{c=b}.
\]
Thus \(\alpha_{ab}\) has value \(1\) at \(a\), value \(-1\) at \(b\), and value \(0\) elsewhere, with the two contributions cancelling if \(a=b\).

<!-- lean: Formalism.REAL.WDCas -->
**Definition 13 (Weight-diagonal Casimir identity proposition).** The proposition \(\mathrm{WDCas}\) asserts the following. Let \(V\) be a complex inner product space, let \(\varepsilon:I_n\to\{0,1\}\), let \((E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\), let \(\mu:I_n\to\mathbb R\), and let \(w\in V\). Assume that \(E\) satisfies the general linear commutation relation of Definition 1, that \(E\) is \(\varepsilon\)-unitary, and that \(w\) is a highest-weight vector with weight \(\mu\). Then
\[
\langle w,\mathcal C(E)w\rangle
=
\Bigl[
\bigl(\mathcal N(\mu+\rho_C^\varepsilon)-\mathcal N(\rho_C^\varepsilon)\bigr)\lVert w\rVert^2
-
\sum_{\substack{a,b\in I_n\\ \varepsilon(a)\ne\varepsilon(b)}}\lVert E_{ab}w\rVert^2
\Bigr]_{\mathbb C},
\]
where the real scalar in brackets is regarded as a complex scalar.

<!-- lean: Formalism.REAL.WDRoot -->
**Definition 14 (Root difference identity proposition).** The proposition \(\mathrm{WDRoot}\) asserts the following. Let \(V\) be a complex inner product space, let \(\varepsilon:I_n\to\{0,1\}\), let \((E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\), let \(\mu:I_n\to\mathbb R\), and let \(w\in V\). Assume that \(E\) satisfies the general linear commutation relation and is \(\varepsilon\)-unitary, and that \(w\) is a weight vector with weight \(\mu\). Then for all \(a,b\in I_n\) with \(\varepsilon(a)\ne\varepsilon(b)\),
\[
\lVert E_{ab}w\rVert^2-\lVert E_{ba}w\rVert^2
=
(\mu(a)-\mu(b))\lVert w\rVert^2.
\]

<!-- lean: Formalism.REAL.WDBound -->
**Definition 15 (Weight-diagonal bound proposition).** The proposition \(\mathrm{WDBound}\) asserts the following. Let \(V\) be a complex inner product space, let \(\varepsilon:I_n\to\{0,1\}\), let \((E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\), let \(\mu:I_n\to\mathbb R\), and let \(w\in V\). Assume that \(E\) satisfies the general linear commutation relation, that \(E\) is \(\varepsilon\)-unitary, and that \(w\) is a highest-weight vector with weight \(\mu\). Then
\[
\operatorname{Re}\langle w,\mathcal C(E)w\rangle
\le
\bigl(
\mathcal N(\mu+\rho_C^\varepsilon-\rho_N^\varepsilon)
-
\mathcal N(\rho_C^\varepsilon-\rho_N^\varepsilon)
\bigr)\lVert w\rVert^2.
\]

<!-- lean: Formalism.REAL.WDKind -->
**Definition 16 (Weight-diagonal kind identity proposition).** The proposition \(\mathrm{WDKind}\) asserts the following. Let \(V\) be a complex inner product space, let \(\varepsilon:I_n\to\{0,1\}\), let \((E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\), let \(\lambda:I_n\to\mathbb R\), and let \(w\in V\). Assume that \(E\) satisfies the general linear commutation relation, that \(E\) is \(\varepsilon\)-unitary, that \(w\) is a highest-weight vector with weight
\[
\lambda+\rho_N^\varepsilon-\rho_C^\varepsilon,
\]
and that
\[
\mathcal C(E)w
=
\bigl(\mathcal N(\lambda)-\mathcal N(\rho_C^\varepsilon+\rho_N^\varepsilon)\bigr)w,
\]
where the real scalar is regarded as a complex scalar. Then
\[
2\sum_{\substack{a,b\in I_n\\ a<b,\ \varepsilon(a)\ne\varepsilon(b)}}
\lVert E_{ba}w\rVert^2
=
\bigl(
\mathcal N(\rho_C^\varepsilon+\rho_N^\varepsilon)
-
\mathcal N(\rho_C^\varepsilon-\rho_N^\varepsilon)
\bigr)\lVert w\rVert^2.
\]

<!-- lean: Formalism.REAL.RhoStd -->
**Definition 17 (Standard correction identity proposition).** The proposition \(\mathrm{RhoStd}\) asserts that for every \(n\), every coloring \(\varepsilon:I_n\to\{0,1\}\), and every \(a\in I_n\),
\[
\rho_C^\varepsilon(a)+\rho_N^\varepsilon(a)
=
\frac{n-1}{2}-a,
\]
where \(a\) is regarded as a real number.

<!-- lean: Formalism.REAL.RhoBound -->
**Definition 18 (Correction bound proposition).** The proposition \(\mathrm{RhoBound}\) asserts that for every \(n\) and every coloring \(\varepsilon:I_n\to\{0,1\}\),
\[
\mathcal N(\rho_C^\varepsilon+\rho_N^\varepsilon)
-
\mathcal N(\rho_C^\varepsilon-\rho_N^\varepsilon)
\le n^3.
\]

<!-- lean: Formalism.REAL.WDExclude -->
**Definition 19 (Weight-diagonal exclusion proposition).** The proposition \(\mathrm{WDExclude}\) asserts the following. Let \(V\) be a complex inner product space, let \(\varepsilon:I_n\to\{0,1\}\), let \((E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\), let \(\lambda:I_n\to\mathbb R\), let \(w\in V\), and let \(a,b\in I_n\). Assume that \(a<b\), that \(\varepsilon(a)\ne\varepsilon(b)\), that \(w\ne0\), that \(E\) satisfies the general linear commutation relation, and that \(E\) is \(\varepsilon\)-unitary. Assume also that \(w\) is a highest-weight vector with weight
\[
\lambda+\rho_N^\varepsilon-\rho_C^\varepsilon-\alpha_{ab},
\]
and that
\[
\mathcal C(E)w
=
\bigl(\mathcal N(\lambda)-\mathcal N(\rho_C^\varepsilon+\rho_N^\varepsilon)\bigr)w,
\]
where the real scalar is regarded as a complex scalar. Then
\[
2(\lambda(a)-\lambda(b))-2\le n^3.
\]

<!-- lean: Formalism.REAL.SumSq -->
**Definition 20 (Sum-of-squares identity proposition).** The proposition \(\mathrm{SumSq}\) asserts the following. Let \(V\) be a complex inner product space, let \(\varepsilon:I_n\to\{0,1\}\), let \((E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\), and let \(w\in V\). Assume that \(E\) is \(\varepsilon\)-unitary. Then
\[
\sum_{a,b\in I_n}\lVert E_{ab}w\rVert^2
=
\left\langle
w,
\bigl(2\mathcal K_\varepsilon(E)-\mathcal C(E)\bigr)w
\right\rangle,
\]
where the real sum on the left is regarded as a complex scalar.

<!-- lean: Formalism.REAL.CasKHighest -->
**Definition 21 (Same-color Casimir highest-weight proposition).** The proposition \(\mathrm{CasKHighest}\) asserts the following. Let \(V\) be a complex vector space, let \(\varepsilon:I_n\to\{0,1\}\), let \((E_{ab})_{a,b\in I_n}\) be a family of complex-linear endomorphisms of \(V\), let \(\mu:I_n\to\mathbb R\), and let \(w\in V\). Assume that \(E\) satisfies the general linear commutation relation and that \(w\) is a highest-weight vector with weight \(\mu\). Then
\[
\mathcal K_\varepsilon(E)w
=
\bigl(\mathcal N(\mu+\rho_C^\varepsilon)-\mathcal N(\rho_C^\varepsilon)\bigr)w,
\]
where the real scalar is regarded as a complex scalar.

<!-- lean: Formalism.REAL.CasCentral -->
**Definition 22 (Centrality proposition).** The proposition \(\mathrm{CasCentral}\) asserts the following. Let \(A\) be a ring, let \(\varepsilon:I_n\to\{0,1\}\), and let \((E_{ab})_{a,b\in I_n}\) be a family of elements of \(A\). Assume that \(E\) satisfies the general linear commutation relation. Then:
1. for all \(c,d\in I_n\),
\[
\mathcal C(E)E_{cd}=E_{cd}\mathcal C(E);
\]
2. for all \(c,d\in I_n\) with \(\varepsilon(c)=\varepsilon(d)\),
\[
\mathcal K_\varepsilon(E)E_{cd}=E_{cd}\mathcal K_\varepsilon(E).
\]

<!-- lean: Formalism.REAL.tens -->
**Definition 23 (Sum of tensor-product operators).** Let \(V\) and \(W\) be complex vector spaces, let \((E_{ab})_{a,b\in I_n}\) be complex-linear endomorphisms of \(V\), and let \((F_{ab})_{a,b\in I_n}\) be complex-linear endomorphisms of \(W\). Define, for each \(a,b\in I_n\), the endomorphism \(\mathcal T^{E,F}_{ab}\) of \(V\otimes_{\mathbb C}W\) by
\[
\mathcal T^{E,F}_{ab}
=
E_{ab}\otimes \operatorname{id}_W
+
\operatorname{id}_V\otimes F_{ab}.
\]

<!-- lean: Formalism.REAL.Om -->
**Definition 24 (Mixed tensor operator).** With the same data as in Definition 23 and a coloring \(\varepsilon:I_n\to\{0,1\}\), define the endomorphism \(\Omega_\varepsilon(E,F)\) of \(V\otimes_{\mathbb C}W\) by
\[
\Omega_\varepsilon(E,F)
=
\sum_{\substack{a,b\in I_n\\ \varepsilon(a)=\varepsilon(b)}}
E_{ab}\otimes F_{ba},
\]
with the terms for \(\varepsilon(a)\ne\varepsilon(b)\) omitted.

<!-- lean: Formalism.REAL.TensorCas -->
**Definition 25 (Tensor Casimir proposition).** The proposition \(\mathrm{TensorCas}\) asserts the following. Let \(V\) and \(W\) be complex vector spaces, let \(\varepsilon:I_n\to\{0,1\}\), let \((E_{ab})_{a,b\in I_n}\) be complex-linear endomorphisms of \(V\), and let \((F_{ab})_{a,b\in I_n}\) be complex-linear endomorphisms of \(W\). Assume that \(E\) and \(F\) each satisfy the general linear commutation relation. Then the family \(\mathcal T^{E,F}\) of Definition 23 also satisfies the general linear commutation relation, and
\[
\mathcal K_\varepsilon(\mathcal T^{E,F})
=
\mathcal K_\varepsilon(E)\otimes \operatorname{id}_W
+
\operatorname{id}_V\otimes \mathcal K_\varepsilon(F)
+
2\Omega_\varepsilon(E,F),
\]
as endomorphisms of \(V\otimes_{\mathbb C}W\).

<!-- lean: Formalism.REAL.adj -->
**Definition 26 (Adjoint matrix operators).** For \(a,b\in I_n\), let \(e_{ab}\in\mathbb C^{n\times n}\) be the matrix unit with entry \(1\) in row \(a\) and column \(b\) and all other entries \(0\). Define the complex-linear endomorphism \(\mathcal A_{ab}\) of \(\mathbb C^{n\times n}\) by
\[
\mathcal A_{ab}(X)
=
e_{ab}X - X e_{ab}
\qquad (X\in\mathbb C^{n\times n}),
\]
the commutator with \(e_{ab}\).

<!-- lean: Formalism.REAL.CasKp -->
**Definition 27 (Adjoint matrix highest-weight proposition).** The proposition \(\mathrm{CasKp}\) asserts the following. Let \(\varepsilon:I_n\to\{0,1\}\), let \(a_0,b_0\in I_n\), and assume that \(\varepsilon(a_0)\ne\varepsilon(b_0)\). Assume also that \(a_0\le c\) for every \(c\in I_n\) with \(\varepsilon(c)=\varepsilon(a_0)\), and that \(c\le b_0\) for every \(c\in I_n\) with \(\varepsilon(c)=\varepsilon(b_0)\). Then:
1. the family \((\mathcal A_{ab})_{a,b\in I_n}\) of Definition 26 satisfies the general linear commutation relation;
2. the matrix unit \(e_{a_0b_0}\) is a highest-weight vector for this family with weight \(\alpha_{a_0b_0}\);
3. 
\[
\mathcal K_\varepsilon(\mathcal A)e_{a_0b_0}
=
n\,e_{a_0b_0},
\]
where \(n\) is regarded as a complex scalar.

<!-- lean: Formalism.REAL.OmEigen -->
**Definition 28 (Mixed tensor eigenvalue identity proposition).** The proposition \(\mathrm{OmEigen}\) asserts that for every \(n\), every coloring \(\varepsilon:I_n\to\{0,1\}\), every \(\lambda:I_n\to\mathbb R\), and every \(a,b\in I_n\) with \(a\ne b\),
\[
\frac{
\begin{aligned}
&\bigl(\mathcal N(\lambda+\rho_N^\varepsilon-\rho_C^\varepsilon+\alpha_{ab}+\rho_C^\varepsilon)
-\mathcal N(\rho_C^\varepsilon)\bigr)
-n\\
&\quad
-\bigl(\mathcal N(\lambda+\rho_N^\varepsilon-\rho_C^\varepsilon+\rho_C^\varepsilon)
-\mathcal N(\rho_C^\varepsilon)\bigr)
\end{aligned}
}{2}
=
(\lambda(a)+\rho_N^\varepsilon(a))
-
(\lambda(b)+\rho_N^\varepsilon(b))
+1-\frac n2.
\]

<!-- lean: Formalism.REAL.UGap -->
**Definition 29 (Uniform gap proposition).** The proposition \(\mathrm{UGap}\) asserts the following. Let \(\varepsilon:I_n\to\{0,1\}\), let \(\lambda:I_n\to\mathbb R\), let \(g\in\mathbb R\), and let \(a,b\in I_n\). Assume that \(a<b\), that \(\varepsilon(a)\ne\varepsilon(b)\), and that
\[
g\le \lambda(a)-\lambda(b).
\]
Then
\[
g-2n
\le
(\lambda(a)+\rho_N^\varepsilon(a))
-
(\lambda(b)+\rho_N^\varepsilon(b))
+1-\frac n2.
\]

<!-- lean: Formalism.REAL.GrowthIter -->
**Definition 30 (Iterated growth estimate proposition).** The proposition \(\mathrm{GrowthIter}\) asserts the following. Let \(V\) be a normed complex vector space, let \(X\) be a complex-linear endomorphism of \(V\), let \((U_j)_{j\in\mathbb N}\) be a sequence of complex subspaces of \(V\), and let \(B,\gamma\in\mathbb R\) with \(0\le B\) and \(0\le\gamma\). Assume that for every \(j\in\mathbb N\) and every \(w\in U_j\),
\[
Xw\in U_{j+1}
\quad\text{and}\quad
\lVert Xw\rVert\le \gamma(B+j)\lVert w\rVert.
\]
Then for every \(j,k\in\mathbb N\) and every \(w\in U_j\),
\[
\lVert X^k w\rVert
\le
\gamma^k(B+j+k)^k\lVert w\rVert.
\]

<!-- lean: Formalism.REAL.TaylorRadius -->
**Definition 31 (Taylor radius summability proposition).** The proposition \(\mathrm{TaylorRadius}\) asserts that for all real numbers \(\kappa,m,t\) with \(0\le\kappa\), \(0\le m\), \(0\le t\), and
\[
\kappa t\,e<1,
\]
where \(e=\exp(1)\), the series
\[
\sum_{k=0}^{\infty}
\frac{(\kappa t)^k(m+k)^k}{k!}
\]
is summable.

<!-- lean: Formalism.REAL.volU -->
**Definition 32 (Recursive volume constants).** Define a sequence \((v_i)_{i\in\mathbb N}\) of real numbers by
\[
v_0=1,
\qquad
v_{i+1}=v_i\frac{2\pi^{i+1}}{i!}
\quad(i\in\mathbb N),
\]
where \(i!\) is regarded as a real number.

<!-- lean: Formalism.REAL.VolConst -->
**Definition 33 (Volume constant identity proposition).** The proposition \(\mathrm{VolConst}\) asserts that for every \(n\in\mathbb N\),
\[
v_n\prod_{i=0}^{n-1} i!
=
(2\pi)^n\pi^{n(n-1)/2},
\]
where \((v_i)\) is the sequence of Definition 32 and the product is over \(i=0,1,\dots,n-1\).

<!-- lean: Formalism.REAL.QuadraticInequalityBound -->
**Definition 34 (Quadratic inequality bound proposition).** The proposition \(\mathrm{QuadraticInequalityBound}\) asserts that for all real numbers \(A,p,t\) and every \(n\in\mathbb N\), if \(0<A\), \(0\le p\), \(0\le t\), and
\[
\frac{A p^2}{2}\le 4n^4tp,
\]
then
\[
p\le \frac{8n^4t}{A}.
\]
