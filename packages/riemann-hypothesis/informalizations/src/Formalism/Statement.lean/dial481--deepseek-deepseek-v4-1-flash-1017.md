---
module: "src/Formalism/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces analytic notation for a Landau-type formulation for Dirichlet characters and records several named propositions without proof. The named propositions are definitions of statements; they are not proved in the module. The only proved fact recorded is that \(7\) is prime.

Throughout, \(N\) is a natural number and \(\chi\) is a complex-valued Dirichlet character modulo \(N\). The letter \(n\) denotes a natural number; \(x\), \(\sigma\), \(\sigma_0\), \(C\), and \(\varepsilon\) denote real numbers; and \(s\) denotes a complex number. For a complex number \(z\), write \(\Re z\) and \(\Im z\) for its real and imaginary parts. Let \(\Lambda\) denote the von Mangoldt function, \(L(\chi, s)\) the Dirichlet \(L\)-function attached to \(\chi\), \(L'(\chi, s)\) its complex derivative with respect to \(s\), \(\zeta\) the Riemann zeta function, \(\log\) the natural logarithm on \(\mathbb R\), and \(\gamma\) the Euler–Mascheroni constant. The Riemann Hypothesis is the statement that every complex number \(s\) satisfying \(\zeta(s)=0\), \(s\ne 1\), and \(s\notin\{-2,-4,-6,\dots\}\) has \(\Re(s)=1/2\). Division in formulas involving \(L(\chi, 1)\) follows the total division convention of the complex field, under which a quotient with zero denominator equals \(0\).

<!-- lean: Formalism.LamF -->
**Definition 1 (Weighted von Mangoldt coefficient).** For a natural number \(n\), define
\[
\lambda_\chi(n)=\Lambda(n)\bigl(1+\Re(\chi(n))\bigr).
\]
This is a real number.

<!-- lean: Formalism.S -->
**Definition 2 (Partial weighted harmonic sum).** For a real number \(x\), define
\[
S_\chi(x)=\sum_{n=1}^{\lfloor x\rfloor}\lambda_\chi(n)\left(\frac{x}{n}-1\right),
\]
where \(\lfloor x\rfloor\) is the natural-number floor of \(x\), the sum is over natural numbers \(n\) with \(1\le n\le \lfloor x\rfloor\), and the sum is empty when \(\lfloor x\rfloor<1\).

<!-- lean: Formalism.gammaF -->
**Definition 3 (Character Euler constant).** For nonzero \(N\), define
\[
\gamma_\chi=\gamma
+\Re\left(
\frac{L'(\chi, 1)}
{L(\chi, 1)}
\right),
\]
where the quotient uses the total division convention of \(\mathbb C\), so it is defined even when the denominator vanishes.

<!-- lean: Formalism.G -->
**Definition 4 (Landau test function).** For nonzero \(N\) and real \(x\), define
\[
G_\chi(x)=S_\chi(x)-x\log x+(1+\gamma_\chi)x.
\]

<!-- lean: Formalism.fact_prime_seven -->
**Theorem 1 (Seven is prime).** The natural number \(7\) is prime.

*Proof.* Verified directly by numerical arithmetic. \(\square\)

<!-- lean: Formalism.quadraticCharFour -->
**Definition 5 (Quadratic character modulo four).** Define \(\chi_4\) to be the complex-valued Dirichlet character modulo \(4\) obtained from the unique nonprincipal integer-valued Dirichlet character modulo \(4\) via the inclusion \(\mathbb Z \hookrightarrow \mathbb C\); explicitly, \(\chi_4(n)=1\) for \(n\equiv 1\pmod 4\), \(\chi_4(n)=-1\) for \(n\equiv 3\pmod 4\), and \(\chi_4(n)=0\) for even \(n\).

<!-- lean: Formalism.quadraticCharThree -->
**Definition 6 (Quadratic character modulo three).** Define \(\chi_3\) to be the complex-valued Dirichlet character modulo \(3\) obtained from the quadratic (Legendre) character on \(\mathbb Z/3\mathbb Z\) via the inclusion \(\mathbb Z \hookrightarrow \mathbb C\); explicitly, \(\chi_3(n)=1\) for \(n\equiv 1\pmod 3\), \(\chi_3(n)=-1\) for \(n\equiv 2\pmod 3\), and \(\chi_3(n)=0\) when \(3\mid n\).

<!-- lean: Formalism.quadraticCharacterMod7 -->
**Definition 7 (Quadratic character modulo seven).** Define \(\chi_7\) to be the complex-valued Dirichlet character modulo \(7\) obtained from the quadratic (Legendre) character on \(\mathbb Z/7\mathbb Z\) via the inclusion \(\mathbb Z \hookrightarrow \mathbb C\); explicitly, \(\chi_7(n)=1\) when \(n\) is a nonzero quadratic residue modulo \(7\), \(\chi_7(n)=-1\) when \(n\) is a quadratic nonresidue modulo \(7\), and \(\chi_7(n)=0\) when \(7\mid n\).

<!-- lean: Formalism.LandauStep -->
**Proposition 1 (Fixed-exponent Landau-step statement).** Stated without proof, this proposition asserts the following. Let \(N\) be a nonzero natural number and let \(\chi\) be a Dirichlet character modulo \(N\) such that \(\chi\ne 1\), where \(1\) is the principal character, and \(\Im(\chi(n))=0\) for every natural number \(n\). Let \(\sigma_0\) be a real number with \(0<\sigma_0<1\). Suppose that:

1. \(L(\chi, \sigma)\ne 0\) for every real \(\sigma\) with \(\sigma_0<\sigma<1\);
2. there exists a real number \(C\) such that for every real \(x\ge 1\),
\[
-C x^{\sigma_0}\le G_\chi(x).
\]

Then for every complex number \(s\) with \(\sigma_0<\Re(s)\), both
\[
\zeta(s)\ne 0
\quad\text{and}\quad
L(\chi, s)\ne 0.
\]

<!-- lean: Formalism.LandauStepEps -->
**Proposition 2 (Epsilon-exponent Landau-step statement).** Stated without proof, this proposition asserts the following. Let \(N\) be a nonzero natural number and let \(\chi\) be a Dirichlet character modulo \(N\) such that \(\chi\ne 1\), where \(1\) is the principal character, and \(\Im(\chi(n))=0\) for every natural number \(n\). Let \(\sigma_0\) be a real number with \(0\le \sigma_0<1\). Suppose that:

1. \(L(\chi, \sigma)\ne 0\) for every real \(\sigma\) with \(\sigma_0<\sigma<1\);
2. for every real \(\varepsilon>0\) there exists a real number \(C\) such that for every real \(x\ge 1\),
\[
-C x^{\sigma_0+\varepsilon}\le G_\chi(x).
\]

Then for every complex number \(s\) with \(\sigma_0<\Re(s)\), both
\[
\zeta(s)\ne 0
\quad\text{and}\quad
L(\chi, s)\ne 0.
\]

<!-- lean: Formalism.RHofG -->
**Proposition 3 (Lower bound for the Landau test function implying the Riemann Hypothesis).** Stated without proof, this proposition asserts the following for a nonzero natural number \(N\) and a Dirichlet character \(\chi\) modulo \(N\). Suppose that for every real \(\varepsilon>0\) there exists a real number \(C\) such that for every real \(x\ge 1\),
\[
-C x^{1/2+\varepsilon}\le G_\chi(x).
\]
Then the Riemann Hypothesis holds, and for every complex number \(s\) with \(1/2<\Re(s)\),
\[
L(\chi, s)\ne 0.
\]
