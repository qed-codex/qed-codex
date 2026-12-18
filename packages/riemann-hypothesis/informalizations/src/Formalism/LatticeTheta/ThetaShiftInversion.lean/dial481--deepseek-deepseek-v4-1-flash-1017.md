---
module: "src/Formalism/LatticeTheta/ThetaShiftInversion.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $V$ be a finite-dimensional real inner product space, with inner product $\langle\cdot,\cdot\rangle$ and norm $\lVert\cdot\rVert$, and put $d=\dim_{\mathbb R}V$. The module proves the standard duality and theta-inversion package for full lattices in $V$. The main results are: the dual of a lattice is again a lattice and duality is an involution; theta series over a lattice converge and are at least $1$; the covolume of the dual lattice is the reciprocal covolume; Poisson summation holds for continuous functions with suitable polynomial decay and for Schwartz functions; and the shifted and unshifted theta inversion formulas hold. The central mechanism is to choose a $\mathbb Z$-basis of the lattice, compare it with the dual basis under the inner product, and then apply Poisson summation to Gaussian functions and their Fourier transforms.

## Setting and notation

A lattice in $V$ means a $\mathbb Z$-submodule $\Lambda\subset V$ that is discrete in the subspace topology and is full-rank over $\mathbb R$, i.e. its real span is all of $V$. When a lattice element is used inside a norm or inner product, it is regarded as a vector of $V$.

For a lattice $\Lambda$, its dual lattice is
\[
\Lambda^*=\{\,y\in V:\langle y,\lambda\rangle\in\mathbb Z\ \text{for every }\lambda\in\Lambda\,\}.
\]
This is a $\mathbb Z$-submodule of $V$. The covolume $\operatorname{cov}(\Lambda)$ is the volume of a fundamental domain for $\Lambda$ with respect to Lebesgue measure on $V$ determined by the inner product.

For $t>0$ and $x\in V$, the theta series and its shift are
\[
\Theta_\Lambda(t)=\sum_{\lambda\in\Lambda}e^{-\pi t\lVert\lambda\rVert^2},
\qquad
\Theta_\Lambda(t;x)=\sum_{\lambda\in\Lambda}e^{-\pi t\lVert\lambda+x\rVert^2}.
\]
For a complex-valued function $f$ on $V$, the Fourier transform is
\[
\widehat f(\xi)=\int_V f(v)e^{-2\pi i\langle \xi,v\rangle}\,dv,
\]
with Lebesgue measure. The Schwartz space $\mathcal S(V,\mathbb C)$ consists of smooth complex-valued functions all of whose derivatives decay faster than every inverse power of $\lVert v\rVert$.

For a real number $b$, the notation $f=O_{\mathrm{cocomp}}(\lVert\cdot\rVert^{-b})$ means that there are a constant $C\ge0$ and a compact set $K\subset V$ such that
\[
|f(v)|\le C\lVert v\rVert^{-b}
\]
for every $v\notin K$. In the statements involving covolume, Poisson summation, and theta inversion, $V$ is equipped with its Borel measurable structure.

<!-- lean: Formalism.H.dualIsLattice -->
**Theorem 1 (The dual of a lattice is a lattice).** Let $V$ be a finite-dimensional real inner product space. If $\Lambda\subset V$ is a discrete full-rank lattice, then $\Lambda^*$ is discrete and, with its discrete topology, is again a full-rank lattice in $V$.

Proof sketch. Choose a $\mathbb Z$-basis $e_1,\dots,e_d$ of $\Lambda$; its real span is $V$ because $\Lambda$ is full-rank. Let $e_1^*,\dots,e_d^*$ be the dual basis characterized by $\langle e_i,e_j^*\rangle=\delta_{ij}$. A vector $y\in V$ belongs to $\Lambda^*$ exactly when all the inner products $\langle e_i,y\rangle$ are integers, so $y$ is an integral combination of the $e_j^*$. Thus the $e_j^*$ form a $\mathbb Z$-basis of $\Lambda^*$. Since the $e_j^*$ are linearly independent over $\mathbb R$, their integer span is discrete and full-rank. This uses both the discreteness and the full-rank hypothesis on $\Lambda$.

<!-- lean: Formalism.H.dualDual -->
**Theorem 2 (Double dual).** Let $V$ be a finite-dimensional real inner product space. For every discrete full-rank lattice $\Lambda\subset V$,
\[
(\Lambda^*)^*=\Lambda.
\]

Proof sketch. With the same $\mathbb Z$-basis $e_i$ of $\Lambda$, the dual basis $e_i^*$ is a $\mathbb Z$-basis of $\Lambda^*$. Applying the same construction to $\Lambda^*$ gives back the original basis $e_i$, so the double dual is the $\mathbb Z$-span of the $e_i$, namely $\Lambda$.

<!-- lean: Formalism.H.thetaSummable -->
**Theorem 3 (Convergence of theta series).** Let $V$ be a finite-dimensional real inner product space, let $\Lambda\subset V$ be a discrete full-rank lattice, let $t>0$, and let $x\in V$. Then
\[
\sum_{\lambda\in\Lambda}e^{-\pi t\lVert\lambda+x\rVert^2}
\]
is summable.

Proof sketch. Equip $V$ with its Borel measurable structure. For $t>0$, the Gaussian Fourier-transform package provides polynomial decay $e^{-\pi t\lVert v\rVert^2}=O_{\mathrm{cocomp}}(\lVert\cdot\rVert^{-b})$ with $b>d$. Applying the Poisson-periodization lemma then yields summability of $\sum_{\lambda\in\Lambda}e^{-\pi t\lVert\lambda+x\rVert^2}$ for every $x\in V$.

<!-- lean: Formalism.H.thetaPos -->
**Theorem 4 (Positivity of theta).** Let $V$ be a finite-dimensional real inner product space, let $\Lambda\subset V$ be a discrete full-rank lattice, and let $t>0$. Then
\[
\Theta_\Lambda(t)\ge 1.
\]

Proof sketch. The term corresponding to $\lambda=0$ is $e^0=1$, and every other term is strictly positive. By Theorem 3 the series converges, so its sum is at least its $\lambda=0$ term, hence at least $1$. This uses $t>0$ and the convergence established in Theorem 3.

<!-- lean: Formalism.H.covolumeDual -->
**Theorem 5 (Covolume of the dual lattice).** Let $V$ be a finite-dimensional real inner product space with its Borel measurable structure. Let $\Lambda\subset V$ be a discrete full-rank lattice, and assume that $\Lambda^*$ is also discrete and full-rank. Then
\[
\operatorname{cov}(\Lambda^*)=\frac{1}{\operatorname{cov}(\Lambda)}.
\]

Proof sketch. Choose an orthonormal basis of $V$ and a $\mathbb Z$-basis $e_1,\dots,e_d$ of $\Lambda$. In orthonormal coordinates, $\operatorname{cov}(\Lambda)$ is the absolute value of the determinant of the matrix whose columns are the $e_i$. The dual basis $e_i^*$ is characterized by $\langle e_i,e_j^*\rangle=\delta_{ij}$, so its coordinate matrix is the inverse transpose of the coordinate matrix of the $e_i$. Taking determinants gives
\[
\operatorname{cov}(\Lambda^*)=\frac{1}{\operatorname{cov}(\Lambda)}.
\]
The Borel measurable structure is used to define Lebesgue measure and covolume; the discreteness and full-rank hypotheses ensure that both covolumes are finite and positive.

<!-- lean: Formalism.H.poissonDecay -->
**Theorem 6 (Poisson summation with polynomial decay).** Let $V$ be a finite-dimensional real inner product space with its Borel measurable structure, and let $\Lambda\subset V$ be a discrete full-rank lattice. Let $f:V\to\mathbb C$ be continuous, and let $b>d$ be a real number such that
\[
f=O_{\mathrm{cocomp}}(\lVert\cdot\rVert^{-b})
\qquad\text{and}\qquad
\widehat f=O_{\mathrm{cocomp}}(\lVert\cdot\rVert^{-b}).
\]
Then for every $x\in V$ the series
\[
\sum_{\mu\in\Lambda^*}\widehat f(\mu)e^{2\pi i\langle \mu,x\rangle}
\]
is summable, and
\[
\sum_{\lambda\in\Lambda}f(\lambda+x)
=
\frac{1}{\operatorname{cov}(\Lambda)}
\sum_{\mu\in\Lambda^*}\widehat f(\mu)e^{2\pi i\langle \mu,x\rangle}.
\]

Proof sketch. The decay condition with $b>d$ makes the lattice sum over $\Lambda$ absolutely convergent after shifting by $x$. Form the periodization of $f$ on the torus $V/\Lambda$; by the unfolding formula, its $\mu$-th Fourier coefficient is $\operatorname{cov}(\Lambda)^{-1}\widehat f(\mu)$ (for $\mu\in\Lambda^*$). Evaluating the resulting Fourier series at $x$ introduces the character $e^{2\pi i\langle \mu,x\rangle}$ and yields the displayed identity. The dual lattice is discrete by Theorem 1, and the same decay estimate with $b>d$ gives absolute convergence of the dual series. Continuity and the polynomial decay ensure that the periodization is integrable and that the Fourier expansion is legitimate.

<!-- lean: Formalism.H.poissonSchwartz -->
**Theorem 7 (Poisson summation for Schwartz functions).** Let $V$ be a finite-dimensional real inner product space with its Borel measurable structure, and let $\Lambda\subset V$ be a discrete full-rank lattice. For every Schwartz function $g\in\mathcal S(V,\mathbb C)$ and every $x\in V$, the series
\[
\sum_{\mu\in\Lambda^*}\widehat g(\mu)e^{2\pi i\langle \mu,x\rangle}
\]
is summable, and
\[
\sum_{\lambda\in\Lambda}g(\lambda+x)
=
\frac{1}{\operatorname{cov}(\Lambda)}
\sum_{\mu\in\Lambda^*}\widehat g(\mu)e^{2\pi i\langle \mu,x\rangle}.
\]

Proof sketch. A Schwartz function and its Fourier transform decay faster than every inverse power of $\lVert v\rVert$. Choose any $b>d$; then both decay estimates required in Theorem 6 hold. Applying that theorem gives the claimed summability and identity.

<!-- lean: Formalism.H.thetaShiftInversion -->
**Theorem 8 (Shifted theta inversion).** Let $V$ be a finite-dimensional real inner product space with its Borel measurable structure, and let $\Lambda\subset V$ be a discrete full-rank lattice. For every $t>0$ and $x\in V$, the series
\[
\sum_{\mu\in\Lambda^*}e^{-\pi\lVert\mu\rVert^2/t}e^{2\pi i\langle \mu,x\rangle}
\]
is summable, and
\[
\Theta_\Lambda(t;x)
=
\frac{1}{\operatorname{cov}(\Lambda)}\,
t^{-d/2}
\sum_{\mu\in\Lambda^*}
e^{-\pi\lVert\mu\rVert^2/t}
e^{2\pi i\langle \mu,x\rangle}.
\]

Proof sketch. Apply Poisson summation to the Gaussian
\[
\varphi_t(v)=e^{-\pi t\lVert v\rVert^2}.
\]
Its Fourier transform is
\[
\widehat{\varphi_t}(\mu)=t^{-d/2}e^{-\pi\lVert\mu\rVert^2/t}.
\]
Since $t>0$, this is a Schwartz Gaussian, so Theorem 6 applies. Summing $\varphi_t(\lambda+x)$ over $\lambda\in\Lambda$ gives $\Theta_\Lambda(t;x)$, and summing $\widehat{\varphi_t}(\mu)e^{2\pi i\langle \mu,x\rangle}$ over $\mu\in\Lambda^*$ gives the displayed dual series. This proves both summability and the identity.

<!-- lean: Formalism.H.thetaInversion -->
**Theorem 9 (Theta inversion).** Let $V$ be a finite-dimensional real inner product space with its Borel measurable structure, and let $\Lambda\subset V$ be a discrete full-rank lattice. For every $t>0$,
\[
\Theta_\Lambda\!\left(\frac1t\right)
=
\frac{1}{\operatorname{cov}(\Lambda)}
\,
t^{d/2}
\,
\Theta_{\Lambda^*}(t).
\]

Proof sketch. Take $x=0$ in Theorem 8 and replace the positive parameter there by $s=1/t$. Since $t>0$, also $s>0$. Then
\[
\Theta_\Lambda\!\left(\frac1t\right)
=
\frac{1}{\operatorname{cov}(\Lambda)}
\left(\frac1t\right)^{-d/2}
\sum_{\mu\in\Lambda^*}e^{-\pi t\lVert\mu\rVert^2}
=
\frac{1}{\operatorname{cov}(\Lambda)}
t^{d/2}
\Theta_{\Lambda^*}(t).
\]
The dual lattice is a lattice by Theorem 1, so the theta series for $\Lambda^*$ is meaningful and convergent by Theorem 3.
