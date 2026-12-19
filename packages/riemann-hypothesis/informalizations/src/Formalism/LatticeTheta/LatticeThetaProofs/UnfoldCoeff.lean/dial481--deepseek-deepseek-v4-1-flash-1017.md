---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/UnfoldCoeff.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves an unfolding formula for Fourier coefficients of lattice-periodic sums. The main result is that, for a finite-dimensional real inner product space \(V\), a Z-lattice \(\Lambda\subset V\), an integrable function \(f:V\to\mathbb C\), a fundamental domain \(D\) for the translation action of \(\Lambda\), and a vector \(\mu\) in the dual lattice, the integral over \(D\) of the periodic sum of \(f\) multiplied by the character \(e^{-2\pi i\langle\mu,y\rangle}\) equals the Fourier transform of \(f\) at \(\mu\). The central idea is that the dual-lattice condition makes the character invariant under translations by \(\Lambda\), so the character can be moved inside the lattice sum and then the fundamental-domain integration identities replace the sum of integrals over \(D\) by an integral over all of \(V\).

Throughout, \(V\) is a finite-dimensional real inner product space with its Borel \(\sigma\)-algebra and Lebesgue volume. A Z-lattice in \(V\) is a discrete additive subgroup whose real span is \(V\). For a \(\mathbb Z\)-submodule (additive subgroup) \(\Lambda\subset V\), its dual submodule is
\[
\Lambda^\ast=\{\mu\in V:\langle\mu,l\rangle\in\mathbb Z \text{ for all } l\in\Lambda\}.
\]
A set \(D\subset V\) is a fundamental domain for \(\Lambda\) if \(D\) is null-measurable (with respect to Lebesgue volume), the translates \(l+D\), \(l\in\Lambda\), cover \(V\) up to null sets, and they are pairwise disjoint up to null sets. The Fourier transform is taken with the convention
\[
\widehat f(\mu)=\int_V f(x)e^{-2\pi i\langle x,\mu\rangle}\,dx;
\]
since the real inner product is symmetric, this is the same as using \(\langle\mu,x\rangle\) in the exponent.

<!-- lean: Formalism.H.unfoldCoeff_char_periodic -->
**Lemma 1 (Periodicity of the dual character).** Let \(\Lambda\subset V\) be a \(\mathbb Z\)-submodule (additive subgroup) of \(V\) and let \(\mu\in\Lambda^\ast\). For every \(l\in\Lambda\) and \(y\in V\),
\[
e^{-2\pi i\langle\mu,l+y\rangle}=e^{-2\pi i\langle\mu,y\rangle}.
\]

Proof. By definition of the dual submodule \(\Lambda^\ast\), there is an integer \(k\) with \(\langle\mu,l\rangle=k\). The inner product is additive in its second argument, so \(\langle\mu,l+y\rangle=k+\langle\mu,y\rangle\). Hence the left-hand exponent is \(-2\pi i(k+\langle\mu,y\rangle)\). Splitting the exponential gives \(e^{-2\pi i\langle\mu,y\rangle}e^{-2\pi i k}\), and \(e^{-2\pi i k}=1\) because \(k\in\mathbb Z\). This proves the equality.

<!-- lean: Formalism.H.unfoldCoeff_main -->
**Theorem 2 (Unfolding of Fourier coefficients).** Let \(V\) be a finite-dimensional real inner product space with Borel \(\sigma\)-algebra and Lebesgue volume. Let \(\Lambda\subset V\) be a Z-lattice, let \(f:V\to\mathbb C\) be integrable, let \(D\subset V\) be a fundamental domain for the translation action of \(\Lambda\), and let \(\mu\in\Lambda^\ast\). Then
\[
\int_D \left(\sum_{l\in\Lambda} f(l+y)\right)e^{-2\pi i\langle\mu,y\rangle}\,dy
=\widehat f(\mu).
\]

Proof. Define \(\chi(x)=e^{-2\pi i\langle\mu,x\rangle}\). By Lemma 1, \(\chi(l+y)=\chi(y)\) for all \(l\in\Lambda\) and \(y\in V\). Define \(g(x)=f(x)\chi(x)\). The character \(\chi\) is continuous and hence Borel measurable, and \(|\chi(x)|=1\). Therefore \(|g(x)|=|f(x)|\), and the integrability of \(f\) implies that \(g\) is integrable.

For every \(y\in V\), pulling the constant \(\chi(y)\) inside the sum and using periodicity gives
\[
\left(\sum_{l\in\Lambda} f(l+y)\right)\chi(y)
=\sum_{l\in\Lambda} f(l+y)\chi(l+y)
=\sum_{l\in\Lambda} g(l+y).
\]
Thus the integral on the left of the theorem equals \(\int_D \sum_{l\in\Lambda} g(l+y)\,dy\).

The fundamental-domain identity applied to the nonnegative measurable function \(x\mapsto\lVert g(x)\rVert\), together with translation invariance of Lebesgue volume, gives
\[
\sum_{l\in\Lambda}\int_D \lVert g(l+y)\rVert\,dy
=\int_V \lVert g(x)\rVert\,dx.
\]
The right-hand side is finite because \(g\) is integrable. Hence the series of integrals of the norms is finite. Each translate \(y\mapsto g(l+y)\) is integrable on \(D\), so this finiteness justifies interchanging the integral and the sum:
\[
\int_D \sum_{l\in\Lambda} g(l+y)\,dy
=\sum_{l\in\Lambda}\int_D g(l+y)\,dy.
\]
Applying the fundamental-domain integral identity to the integrable function \(g\), again using the disjoint cover by translates and the absolute convergence just established, gives
\[
\sum_{l\in\Lambda}\int_D g(l+y)\,dy
=\int_V g(x)\,dx.
\]
Finally,
\[
\int_V g(x)\,dx
=\int_V f(x)e^{-2\pi i\langle\mu,x\rangle}\,dx
=\widehat f(\mu),
\]
by the definition of the Fourier transform, using the symmetry of the real inner product to match the convention. This completes the proof.

<!-- lean: Formalism.H.unfolding_fourier_coefficient -->
**Theorem 3 (Unfolding-coefficient property).** For every finite-dimensional real inner product space \(V\) with its Borel \(\sigma\)-algebra and Lebesgue volume, the unfolding-coefficient property holds: for every Z-lattice \(\Lambda\subset V\), every integrable \(f:V\to\mathbb C\), every fundamental domain \(D\) for \(\Lambda\), and every \(\mu\in\Lambda^\ast\), the identity of Theorem 2 is valid.

Proof. This is the quantified form of Theorem 2: introduce an arbitrary Z-lattice, an arbitrary integrable function, an arbitrary fundamental domain, and an arbitrary dual vector, and apply the unfolding formula established there.
