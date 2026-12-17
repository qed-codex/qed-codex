---
module: "src/Formalism/AlphaUniqueness/Statement.lean"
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

This exposition describes a statement-only formalism for unitary quadratic functions on abelian groups, their polar forms, Gauss sums, and primary torsion subgroups. Aside from the structure fields of a unitary quadratic function and the subgroup-closure verification for primary torsion, no theorems are proved in this module; all seven main results are stated as propositions. The central construction is the phase-valued polar form
$$P_q(x,y)=q(x+y)\overline{q(x)}\,\overline{q(y)},$$
together with an alternating double-sum quadratic refinement in characteristic two. The source also records several global assertions: an absolute-value criterion for nondegeneracy of a Gauss sum, a quadratic Gauss-sum sign formula under a prime-order trace condition and square primary components, a determinant sign identity for families of unitary matrices, a combined square-class unitary product identity, and three assertions concerning existence, uniqueness, and invariance of the characteristic-two refinement.

## Unitary quadratic functions and primary torsion

Let \(A\) be an abelian group. For a function \(q:A\to\mathbb C\), define its polar form \(P_q:A\times A\to\mathbb C\) by
$$P_q(x,y)=q(x+y)\overline{q(x)}\,\overline{q(y)}.$$
The function \(q\) is called unitary quadratic if:

1. \(\lVert q(a)\rVert=1\) for every \(a\in A\);
2. \(q(-a)=q(a)\) for every \(a\in A\);
3. \(P_q(x+x',y)=P_q(x,y)P_q(x',y)\) for all \(x,x',y\in A\).

The three defining clauses of a unitary quadratic function immediately give the corresponding projections:

- For every \(a\in A\), \(\lVert q(a)\rVert=1\).
- For every \(a\in A\), \(q(-a)=q(a)\).
- For all \(x,x',y\in A\), \(P_q(x+x',y)=P_q(x,y)P_q(x',y)\).

The function \(q\) is nondegenerate if, for every \(y\in A\),
$$\bigl(\forall x\in A,\ P_q(x,y)=1\bigr)\quad\Longrightarrow\quad y=0.$$

For a finite type \(B\) and a function \(f:B\to\mathbb C\), the Gauss sum is
$$\mathcal G(f)=\sum_{b\in B} f(b).$$

For an abelian group \(C\) and a natural number \(p\), the \(p\)-primary torsion subgroup \(C[p^\infty]\) is
$$C[p^\infty]=\{\,c\in C:\ p^k c=0\ \text{for some }k\ge 0\,\}.$$
It is an additive subgroup: if \(p^a x=0\) and \(p^b y=0\), then \(p^{a+b}\) kills both \(x\) and \(y\), hence kills \(x+y\); and if \(p^a x=0\), then \(p^a(-x)=0\).

## Global assertions on Gauss sums and determinants

The source records the following four assertions. They are stated as propositions, not proved in the source.

**Absolute-value criterion for nondegeneracy.** For every finite abelian group \(D\) and every unitary quadratic function \(v:D\to\mathbb C\), the function \(v\) is nondegenerate if and only if
$$\lVert \mathcal G(v)\rVert^2=\#D,$$
where the cardinality \(\#D\) is regarded as a real number.

**Quadratic Gauss-sum sign formula.** Let \(E\) be a finite abelian group, let \(w:E\to\mathbb C\) be a unitary quadratic function, let \(\ell\) be a natural number, and let \(\tau:E\to E\) be an additive endomorphism. Suppose:

- \(\ell\) is prime and \(\ell\equiv 1\pmod 4\);
- \(w\) is nondegenerate;
- \(w(\tau e)=w(e)\) for every \(e\in E\);
- \(\sum_{i=0}^{\ell-1}\tau^i(e)=0\) for every \(e\in E\);
- for every prime \(\pi\ne\ell\), the cardinality \(\#(E[\pi^\infty])\) is a perfect square.

Then
$$\mathcal G(w)^2=\#E$$
as an identity in \(\mathbb C\), with \(\#E\) viewed as a complex number.

**Determinant sign identity.** Let \(T\) be a finite set, let \(n\) be a natural number, and let \(g:T\to \mathrm U(n)\) be a map into the group of \(n\times n\) complex unitary matrices. Assume that
$$\det\!\bigl(I-g(t)^{-1}\bigr)\ne 0$$
for every \(t\in T\). Define the phase
$$\Phi_g=
\frac{\operatorname{incl}\!\left(\left\lVert \prod_{t\in T}\det\!\bigl(I-g(t)^{-1}\bigr)\right\rVert\right)}
{\prod_{t\in T}\det\!\bigl(I-g(t)^{-1}\bigr)},$$
where the numerator is the real modulus of the complex product, included into \(\mathbb C\). Then
$$\Phi_g^2=(-1)^{n\,\#T}\prod_{t\in T}\det(g(t)).$$

**Square-class unitary product identity.** Let \(S\) be a finite set, let \(m\) be a natural number, and let \(h:S\to \mathrm U(m)\) be a map into the group of \(m\times m\) complex unitary matrices. Assume that \(\det(I-h(k)^{-1})\ne 0\) for every \(k\in S\), and suppose that \(\#S\) is even. Define
$$\Psi_h=
\frac{\operatorname{incl}\!\left(\left\lVert \prod_{k\in S}\det\!\bigl(I-h(k)^{-1}\bigr)\right\rVert\right)}
{\prod_{k\in S}\det\!\bigl(I-h(k)^{-1}\bigr)}.$$
Now let \(F\) be a finite abelian group, let \(z:F\to\mathbb C\) be a unitary quadratic nondegenerate function, let \(r\) be a prime with \(r\equiv 1\pmod 4\), and let \(\rho:F\to F\) be an additive endomorphism. Suppose:

- \(z(\rho f)=z(f)\) for every \(f\in F\);
- \(\sum_{i=0}^{r-1}\rho^i(f)=0\) for every \(f\in F\);
- for every prime \(\varpi\ne r\), the cardinality \(\#(F[\varpi^\infty])\) is a perfect square.

Then
$$\left(
\Psi_h\cdot
\frac{\mathcal G(z)}{\operatorname{incl}\!\left(\sqrt{\#F}\right)}
\right)^2
=
\prod_{k\in S}\det(h(k)),
$$
where \(\sqrt{\#F}\) is the real square root, viewed as a complex number.

## Characteristic-two quadratic refinement

Let \(L\) be an abelian group, let
$$\psi:L\times L\to\mathbb Z/2\mathbb Z$$
be biadditive, let \(\sigma:L\to L\) be an additive endomorphism, and let \(s\) be a natural number. Define the alpha form
$$\alpha_{\psi,\sigma,s}(x)
=
\sum_{i=0}^{s-1}\sum_{j=i+1}^{s-1}
\psi(\sigma^i x,\sigma^j x)
\in\mathbb Z/2\mathbb Z.$$
Equivalently, the sum is over all pairs \(0\le i<j<s\).

The source records three assertions about this form (again stated as propositions, not proved in this module).

**Refinement assertion.** For every abelian group \(L\), biadditive \(\psi\), additive endomorphism \(\sigma\), and odd natural number \(s\), suppose:

- \(\psi(x,x)=0\) for every \(x\in L\);
- \(\psi(\sigma x,\sigma y)=\psi(x,y)\) for all \(x,y\in L\);
- \(\sum_{i=0}^{s-1}\sigma^i(x)=0\) for every \(x\in L\).

Then for all \(x,y\in L\),
$$\alpha_{\psi,\sigma,s}(x+y)
=
\alpha_{\psi,\sigma,s}(x)+\alpha_{\psi,\sigma,s}(y)+\psi(x,y),$$
and for every \(x\in L\),
$$\alpha_{\psi,\sigma,s}(\sigma x)=\alpha_{\psi,\sigma,s}(x).$$

**Uniqueness assertion.** Under the same hypotheses on \(L,\psi,\sigma,s\), if a function \(q':L\to\mathbb Z/2\mathbb Z\) satisfies
$$q'(x+y)=q'(x)+q'(y)+\psi(x,y)$$
for all \(x,y\in L\), and also \(q'(\sigma x)=q'(x)\) for every \(x\in L\), then \(q'=\alpha_{\psi,\sigma,s}\) as functions.

**Invariance assertion.** Under the same hypotheses on \(L,\psi,\sigma,s\), let \(\gamma:L\to L\) be an additive endomorphism such that
$$\gamma(\sigma x)=\sigma(\gamma x)$$
for every \(x\in L\), and
$$\psi(\gamma x,\gamma y)=\psi(x,y)$$
for all \(x,y\in L\). Then
$$\alpha_{\psi,\sigma,s}(\gamma x)=\alpha_{\psi,\sigma,s}(x)$$
for every \(x\in L\).
