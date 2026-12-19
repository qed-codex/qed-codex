---
module: "src/Formalism/LogFactorialBounds/LocalFactorSplitDv.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Below we record five named propositions together with the associated Laguerre polynomial used in log-factorial bounds. The first proposition is a tame local-factor identity involving products of factors \(1-q^{-i}\). The second is a split local-factor identity: it counts a block-upper subset of a finite general linear group and relates its index to the same type of product. The remaining propositions are a coefficient bound for associated Laguerre polynomials, an exponential-power absorption inequality, and a logarithmic sum bound over finite sets of primes. Each proposition is stated as a definition without proof.

<!-- lean: Formalism.LogFactorialBounds.LocalFactorTameDv -->
**Definition 1 (Tame local-factor proposition).** For a nonzero real number \(w\) and natural numbers \(b,c\), write
\[
\Phi_w(b,c)=\prod_{h=b}^{c}(1-w^{-h}),
\]
the product over integers \(h\) with \(b\le h\le c\), taken to be \(1\) when \(b>c\). The proposition asserts that for every real \(q>1\), all natural numbers \(r,t,m\) with \(m\ge1\), and every real \(C\),
\[
\left(q^{r t m}\frac{\Phi_q(1,r+tm)}{\Phi_q(1,r)\Phi_q(1,tm)}\right)
\bigl(\Phi_q(t+1,r+tm)\bigr)^{-1}
\left(\frac{q^{-m t r}\Phi_q(1,r)C}{\bigl(\Phi_q(t+1,tm)\bigr)^{-1}}\right)
=C.
\]

<!-- lean: Formalism.LogFactorialBounds.LocalFactorSplitDv -->
**Definition 2 (Split local-factor proposition).** Let \(F\) be a finite field, let \(a,u\) be natural numbers, and let \(J'\) be a subgroup of \(\operatorname{GL}_a(F)\), the group of invertible \(a\times a\) matrices over \(F\). Put \(Q=\#F\). For an invertible \((a+u)\times(a+u)\) matrix \(A\) over \(F\), written in block form according to the decomposition into the first \(a\) and last \(u\) coordinates, let \(U_{a,u}(J')\) be the set of such \(A\) whose lower-left \(u\times a\) block is zero and whose upper-left \(a\times a\) block is the matrix of some element of \(J'\). Then the proposition asserts
\[
\frac{\#\operatorname{GL}_{a+u}(F)}{\#U_{a,u}(J')}
\left(\#J'\cdot Q^{-a^2}\cdot Q^{-a u}\right)
=\Phi_Q(u+1,a+u).
\]

<!-- lean: Formalism.LogFactorialBounds.laguerre -->
**Definition 3 (Associated Laguerre polynomial).** For natural numbers \(n,\alpha\) and real \(z\), define
\[
L_n^{(\alpha)}(z)=\sum_{k=0}^{n}(-1)^k\binom{n+\alpha}{n-k}\frac{z^k}{k!}.
\]

<!-- lean: Formalism.LogFactorialBounds.LaguerreCoeffBound -->
**Definition 4 (Laguerre coefficient bound proposition).** The proposition asserts that for all natural numbers \(i,j,D\) with \(i\le j\le D\) and every real \(s\ge0\),
\[
\exp(-s^2/2)\sqrt{\frac{i!}{j!}}\,s^{j-i}\,\bigl|L_i^{(j-i)}(s^2)\bigr|
\le
\exp(-s^2/2)\bigl(2(1+s^2)\bigr)^D.
\]

<!-- lean: Formalism.LogFactorialBounds.ExpPowAbsorb -->
**Definition 5 (Exponential-power absorption proposition).** For all positive real numbers \(R,P\),
\[
\exp(-\pi R)R^P\le \exp(-(\pi-1)R)P^P.
\]

<!-- lean: Formalism.LogFactorialBounds.PrimeSetLogSum -->
**Definition 6 (Prime-set logarithmic sum bound proposition).** For every natural number \(B\ge2\) and every finite set \(\mathcal S\) of natural numbers such that every element of \(\mathcal S\) is prime and \(\#\mathcal S\le B\),
\[
\sum_{p\in\mathcal S}\frac{\log p}{p-1}\le 10\log B.
\]
