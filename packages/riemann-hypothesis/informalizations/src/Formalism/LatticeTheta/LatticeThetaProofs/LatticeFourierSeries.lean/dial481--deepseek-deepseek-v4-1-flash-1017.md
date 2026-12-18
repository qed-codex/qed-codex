---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/LatticeFourierSeries.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a Fourier inversion theorem for a continuous function on a finite-dimensional real inner product space that is periodic under a full lattice. Under a summability hypothesis on the lattice Fourier coefficients, the Fourier series over the dual lattice converges to the function at every point, with normalization by the reciprocal covolume. The central idea is to choose an integral basis of the lattice, identify the quotient by the lattice with a unit torus, and apply the standard Fourier inversion theorem on that torus. The module first proves an auxiliary periodicity lemma for the integrands defining the coefficients.

Throughout, \(V\) is a finite-dimensional real inner product space with a Borel measurable structure, and \(\langle\cdot,\cdot\rangle\) denotes its real inner product. For a \(\mathbb Z\)-submodule \(\Lambda\subset V\), its dual lattice is
\[
\Lambda^\vee=\{\mu\in V:\langle \mu,l\rangle\in\mathbb Z\ \text{for every }l\in\Lambda\}.
\]
A function \(G:V\to\mathbb C\) is \(\Lambda\)-periodic if \(G(l+x)=G(x)\) for all \(l\in\Lambda\) and \(x\in V\). An additive fundamental domain \(D\) for \(\Lambda\) is a set whose translates \(D+l\), \(l\in\Lambda\), tile \(V\) up to null sets. When \(\Lambda\) is a full lattice, its covolume \(\operatorname{covol}(\Lambda)\) is the volume of any such fundamental domain; it is nonzero.

<!-- lean: Formalism.H.coeff_integrand_periodic -->
**Lemma 1 (Periodicity of Fourier-coefficient integrands).** Let \(\Lambda\subset V\) be a \(\mathbb Z\)-submodule, let \(G:V\to\mathbb C\) be \(\Lambda\)-periodic, let \(\mu\in\Lambda^\vee\), let \(l\in\Lambda\), and let \(y\in V\). Then
\[
G(l+y)\,e^{-2\pi i\langle \mu,l+y\rangle}
=
G(y)\,e^{-2\pi i\langle \mu,y\rangle}.
\]

Proof. By the periodicity hypothesis, \(G(l+y)=G(y)\). Since \(\mu\) belongs to the dual lattice and \(l\) belongs to \(\Lambda\), there is an integer \(n\) such that \(\langle\mu,l\rangle=n\). Using real bilinearity of the inner product in its second argument,
\[
\langle\mu,l+y\rangle=\langle\mu,l\rangle+\langle\mu,y\rangle=n+\langle\mu,y\rangle.
\]
Therefore
\[
e^{-2\pi i\langle \mu,l+y\rangle}
=
e^{-2\pi i n}\,e^{-2\pi i\langle \mu,y\rangle}
=
e^{-2\pi i\langle \mu,y\rangle},
\]
because \(n\in\mathbb Z\) and \(e^{-2\pi i n}=1\). Multiplying by \(G(l+y)=G(y)\) gives the claimed identity.

<!-- lean: Formalism.H.lattice_fourier_series -->
**Theorem 2 (Lattice Fourier series).** Let \(V\) be a finite-dimensional real inner product space with a Borel measurable structure. Let \(\Lambda\subset V\) be a discrete \(\mathbb Z\)-submodule that is a full real lattice in \(V\), so that its covolume is nonzero. Let \(G:V\to\mathbb C\) be continuous and \(\Lambda\)-periodic. Let \(D\) be an additive fundamental domain for \(\Lambda\) with respect to volume. For each \(\mu\in\Lambda^\vee\), define
\[
a(\mu)=\int_D G(y)\,e^{-2\pi i\langle \mu,y\rangle}\,dy.
\]
Assume that the family \((a(\mu))_{\mu\in\Lambda^\vee}\) is summable. Then for every \(x\in V\), the family
\[
\left(
\frac{1}{\operatorname{covol}(\Lambda)}\,
a(\mu)\,
e^{2\pi i\langle \mu,x\rangle}
\right)_{\mu\in\Lambda^\vee}
\]
has sum \(G(x)\). Equivalently,
\[
\sum_{\mu\in\Lambda^\vee}
\frac{1}{\operatorname{covol}(\Lambda)}\,
a(\mu)\,
e^{2\pi i\langle \mu,x\rangle}
=
G(x)
\]
for every \(x\in V\).

Proof. The discrete full-lattice hypothesis gives a \(\mathbb Z\)-basis \(e_1,\dots,e_r\) of \(\Lambda\) which, regarded as vectors in \(V\), is also a real basis of \(V\). Hence \(\Lambda\) is the integer span of \(e_1,\dots,e_r\), and the quotient \(V/\Lambda\) is identified with the unit torus \(\mathbb T^r=\mathbb R^r/\mathbb Z^r\) by writing points of \(V\) in the basis \(e_1,\dots,e_r\) and reducing coordinates modulo \(\mathbb Z\).

Because \(G\) is \(\Lambda\)-periodic, it descends to a function \(g\) on \(\mathbb T^r\) by
\[
g(\pi(x))=G(x),
\]
where \(\pi:V\to V/\Lambda\cong\mathbb T^r\) is the quotient map. The continuity of \(G\) and the quotient construction imply that \(g\) is continuous on \(\mathbb T^r\).

Let \(D_0\) be the standard coordinate parallelepiped
\[
D_0=\left\{\sum_{i=1}^r t_i e_i:0\le t_i<1\right\}.
\]
This is an additive fundamental domain for \(\Lambda\). By Lemma 1, for every \(\mu\in\Lambda^\vee\), the integrand
\[
y\mapsto G(y)e^{-2\pi i\langle \mu,y\rangle}
\]
is \(\Lambda\)-periodic. Therefore its integral over the given fundamental domain \(D\) equals its integral over \(D_0\). Under the coordinate identification \(D_0\cong\mathbb T^r\), the volume scaling is exactly the covolume, so for the integer vector \(m\in\mathbb Z^r\) corresponding to \(\mu\in\Lambda^\vee\) through the dual-basis pairing, one has
\[
a(\mu)=\operatorname{covol}(\Lambda)\,\widehat g(m),
\]
where
\[
\widehat g(m)=\int_{\mathbb T^r} g(t)e^{-2\pi i\langle m,t\rangle}\,dt
\]
is the \(m\)-th Fourier coefficient of \(g\).

The assumed summability of the family \((a(\mu))_{\mu\in\Lambda^\vee}\), together with the nonzero covolume supplied by the full-lattice hypothesis, implies that the Fourier coefficients \(\widehat g(m)\) are summable on \(\mathbb Z^r\). We now use the standard Fourier inversion theorem on the unit torus: if \(h\) is continuous on \(\mathbb T^r\) and its Fourier coefficients are summable, then for every \(t\in\mathbb T^r\),
\[
\sum_{m\in\mathbb Z^r}\widehat h(m)e^{2\pi i\langle m,t\rangle}=h(t).
\]
Applying this theorem to \(g\) at the torus point corresponding to \(x\) gives
\[
\sum_{m\in\mathbb Z^r}\widehat g(m)e^{2\pi i\langle m,\pi(x)\rangle}=g(\pi(x))=G(x).
\]
Transporting the sum back through the bijection between \(\mathbb Z^r\) and \(\Lambda^\vee\), and using \(a(\mu)=\operatorname{covol}(\Lambda)\widehat g(m)\), turns the left-hand side into
\[
\sum_{\mu\in\Lambda^\vee}
\frac{1}{\operatorname{covol}(\Lambda)}\,
a(\mu)\,
e^{2\pi i\langle \mu,x\rangle}.
\]
Thus the desired Fourier series has sum \(G(x)\). This proves the theorem.
