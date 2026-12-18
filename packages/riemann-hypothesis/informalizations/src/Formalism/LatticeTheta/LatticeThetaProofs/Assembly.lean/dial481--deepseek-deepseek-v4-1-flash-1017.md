---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/Assembly.lean"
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

This module assembles several abstract analytic properties of lattices in a finite-dimensional real inner product space. The central result is that five structural properties—existence of discrete dual lattices, summability of rapidly decaying lattice sums, periodization of decaying functions, unfolding of Fourier coefficients, and reconstruction of periodic functions by lattice Fourier series—together imply the full Poisson decay formula. From that and a Gaussian Fourier-transform identity, the module derives Poisson summation for Schwartz functions, summability and positivity of theta series, the shifted theta inversion formula, and finally the classical theta inversion formula.

The results are conditional implications: they do not prove the structural lattice properties themselves, but show how those properties combine to yield the Poisson and theta identities.

## Setting and notation

Throughout, \(V\) is a finite-dimensional real inner product space, with inner product \(\langle\cdot,\cdot\rangle\) and norm \(\lVert\cdot\rVert\), equipped with its Borel measurable structure and Lebesgue measure. Write
\[
d=\dim_{\mathbb R}V.
\]
A lattice in \(V\) is a discrete \(\mathbb Z\)-submodule \(\Lambda\subset V\) whose real span is \(V\). For a lattice \(\Lambda\), its dual lattice is
\[
\Lambda^\vee=\{\mu\in V:\langle \mu,\lambda\rangle\in\mathbb Z\text{ for all }\lambda\in\Lambda\}.
\]
A fundamental domain for \(\Lambda\) is a measurable set \(D\subset V\) such that the translates \(\lambda+D\), \(\lambda\in\Lambda\), partition \(V\) up to measure zero. The covolume \(\operatorname{covol}(\Lambda)\) is the volume of any such fundamental domain. The Fourier transform of an integrable function \(f:V\to\mathbb C\) is normalized by
\[
\mathcal Ff(\xi)=\int_V f(y)e^{-2\pi i\langle \xi,y\rangle}\,dy.
\]
For a complex-valued function \(u\), the notation
\[
u(v)=O(\lVert v\rVert^{-b})\quad\text{at infinity}
\]
means that there are constants \(M,R>0\) such that \(\lVert u(v)\rVert\le M\lVert v\rVert^{-b}\) whenever \(\lVert v\rVert\ge R\).

For a lattice \(\Lambda\) and \(t>0\), define the theta series and shifted theta series by
\[
\theta_\Lambda(t)=\sum_{\lambda\in\Lambda}e^{-\pi t\lVert\lambda\rVert^2},
\qquad
\Theta_{\Lambda,t}(x)=\sum_{\lambda\in\Lambda}e^{-\pi t\lVert\lambda+x\rVert^2}.
\]
Let \(\iota:\mathbb R\to\mathbb C\) denote the usual inclusion of the real numbers into the complex numbers.

The following structural properties are used.

- **Dual-lattice property.** For every lattice \(\Lambda\), the dual \(\Lambda^\vee\) is discrete, and, with that discreteness, it is again a lattice.
- **Lattice-summability decay.** For every lattice \(\Lambda\), every \(g:V\to\mathbb C\), and every \(b>d\), if \(g(v)=O(\lVert v\rVert^{-b})\) at infinity, then \(\sum_{\lambda\in\Lambda}g(\lambda)\) is summable.
- **Periodization.** For every lattice \(\Lambda\), every continuous \(f:V\to\mathbb C\), and every \(b>d\), if \(f(v)=O(\lVert v\rVert^{-b})\) at infinity, then \(f\) is integrable; for every \(x\in V\), the series
  \[
  P_f(x)=\sum_{\lambda\in\Lambda}f(\lambda+x)
  \]
  is summable; the function \(P_f\) is continuous; and \(P_f(\lambda_0+x)=P_f(x)\) for every \(\lambda_0\in\Lambda\) and \(x\in V\).
- **Coefficient unfolding.** For every lattice \(\Lambda\), every integrable \(f:V\to\mathbb C\), every fundamental domain \(D\) of \(\Lambda\), and every \(\mu\in\Lambda^\vee\),
  \[
  \int_D P_f(y)e^{-2\pi i\langle \mu,y\rangle}\,dy=\mathcal Ff(\mu).
  \]
- **Lattice Fourier series.** For every lattice \(\Lambda\), every continuous \(\Lambda\)-periodic \(G:V\to\mathbb C\), and every fundamental domain \(D\) of \(\Lambda\), if the coefficient sequence
  \[
  a_\mu=\int_D G(y)e^{-2\pi i\langle \mu,y\rangle}\,dy
  \]
  is summable over \(\mu\in\Lambda^\vee\), then for every \(x\in V\),
  \[
  \sum_{\mu\in\Lambda^\vee}\operatorname{covol}(\Lambda)^{-1}a_\mu e^{2\pi i\langle \mu,x\rangle}=G(x)
  \]
  as a convergent lattice sum.
- **Poisson decay.** For every lattice \(\Lambda\), every continuous \(f:V\to\mathbb C\), and every \(b>d\), if both \(f\) and \(\mathcal Ff\) are \(O(\lVert v\rVert^{-b})\) at infinity, then for every \(x\in V\),
  \[
  \sum_{\mu\in\Lambda^\vee}\mathcal Ff(\mu)e^{2\pi i\langle \mu,x\rangle}
  \]
  is summable, and
  \[
  \sum_{\lambda\in\Lambda}f(\lambda+x)
  =
  \operatorname{covol}(\Lambda)^{-1}
  \sum_{\mu\in\Lambda^\vee}\mathcal Ff(\mu)e^{2\pi i\langle \mu,x\rangle}
  \]
  as a convergent lattice sum.
- **Schwartz decay.** For every Schwartz function \(f:V\to\mathbb C\) and every real \(b\), both \(f\) and \(\mathcal Ff\) are \(O(\lVert v\rVert^{-b})\) at infinity.
- **Poisson–Schwartz.** For every lattice \(\Lambda\), every Schwartz function \(f:V\to\mathbb C\), and every \(x\in V\),
  \[
  \sum_{\mu\in\Lambda^\vee}\mathcal Ff(\mu)e^{2\pi i\langle \mu,x\rangle}
  \]
  is summable, and
  \[
  \sum_{\lambda\in\Lambda}f(\lambda+x)
  =
  \operatorname{covol}(\Lambda)^{-1}
  \sum_{\mu\in\Lambda^\vee}\mathcal Ff(\mu)e^{2\pi i\langle \mu,x\rangle}
  \]
  as a convergent lattice sum.
- **Gaussian Fourier property.** For every \(t>0\), the complex Gaussian
  \[
  g_t(v)=e^{-\pi t\lVert v\rVert^2}
  \]
  is continuous, decays faster than every power at infinity, and for every \(w\in V\),
  \[
  \mathcal Fg_t(w)=\iota(t^{-d/2})e^{-\pi\lVert w\rVert^2/t}.
  \]
- **Theta summability.** For every lattice \(\Lambda\), every \(t>0\), and every \(x\in V\), the real series \(\Theta_{\Lambda,t}(x)\) is summable.
- **Theta positivity.** For every lattice \(\Lambda\) and every \(t>0\), one has \(\theta_\Lambda(t)\ge 1\).
- **Shifted theta inversion.** For every lattice \(\Lambda\), every \(t>0\), and every \(x\in V\), the complex series
  \[
  \sum_{\mu\in\Lambda^\vee}e^{-\pi\lVert \mu\rVert^2/t}e^{2\pi i\langle \mu,x\rangle}
  \]
  is summable, and
  \[
  \iota(\Theta_{\Lambda,t}(x))
  =
  \operatorname{covol}(\Lambda)^{-1}\iota(t^{-d/2})
  \sum_{\mu\in\Lambda^\vee}e^{-\pi\lVert \mu\rVert^2/t}e^{2\pi i\langle \mu,x\rangle}.
  \]
- **Theta inversion.** For every lattice \(\Lambda\) and every \(t>0\),
  \[
  \theta_\Lambda(1/t)
  =
  \operatorname{covol}(\Lambda)^{-1}t^{d/2}\theta_{\Lambda^\vee}(t).
  \]

<!-- lean: Formalism.H.norm_exp_two_pi_I_mul -->
**Lemma 1 (Unit modulus of a pure phase).** For every real \(r\),
\[
\left\lVert e^{2\pi i r}\right\rVert=1.
\]

Indeed, \(2\pi i r=i(2\pi r)\), and the exponential of a purely imaginary real number has modulus \(1\).

<!-- lean: Formalism.H.poissonDecay_of -->
**Theorem 1 (Poisson decay from five structural properties).** Assume the dual-lattice property, lattice-summability decay, periodization, coefficient unfolding, and lattice Fourier series. Then Poisson decay holds.

Proof. Fix a lattice \(\Lambda\), a continuous \(f:V\to\mathbb C\), a real \(b>d\), and \(x\in V\). Assume \(f\) and \(\mathcal Ff\) are both \(O(\lVert v\rVert^{-b})\) at infinity. By the dual-lattice property, \(\Lambda^\vee\) is a lattice. Consider the phase-modified Fourier transform
\[
v\mapsto \mathcal Ff(v)e^{2\pi i\langle v,x\rangle}.
\]
By Lemma 1, its complex norm equals \(\lVert \mathcal Ff(v)\rVert\), since \(\langle v,x\rangle\) is real. Hence this phase-modified function is also \(O(\lVert v\rVert^{-b})\) at infinity. Applying lattice-summability decay to the lattice \(\Lambda^\vee\), to this phase-modified function, and to the exponent \(b\), we obtain that
\[
\sum_{\mu\in\Lambda^\vee}\mathcal Ff(\mu)e^{2\pi i\langle \mu,x\rangle}
\]
is summable. This proves the first part of Poisson decay.

For the summation identity, apply periodization to \(f\). Since \(f\) is continuous, \(b>d\), and \(f\) has the required decay, periodization gives that \(f\) is integrable, that
\[
P_f(x)=\sum_{\lambda\in\Lambda}f(\lambda+x)
\]
is summable for every \(x\), that \(P_f\) is continuous, and that \(P_f(\lambda_0+x)=P_f(x)\) for every \(\lambda_0\in\Lambda\). Choose a \(\mathbb Z\)-basis of \(\Lambda\) and let \(D\) be its associated fundamental domain. Coefficient unfolding, applied to \(f\), to this fundamental domain \(D\), and to each \(\mu\in\Lambda^\vee\), gives
\[
\int_D P_f(y)e^{-2\pi i\langle \mu,y\rangle}\,dy=\mathcal Ff(\mu).
\]
Separately, lattice-summability decay applied to \(\Lambda^\vee\) and to \(\mathcal Ff\) shows that the sequence \(\mathcal Ff(\mu)\) is summable over \(\mu\in\Lambda^\vee\). Hence the Fourier coefficients of \(P_f\) are summable. The lattice Fourier series property, applied to the continuous \(\Lambda\)-periodic function \(P_f\), to the fundamental domain \(D\), and to these coefficients, yields for every \(x\)
\[
\sum_{\mu\in\Lambda^\vee}\operatorname{covol}(\Lambda)^{-1}\mathcal Ff(\mu)e^{2\pi i\langle \mu,x\rangle}
=
P_f(x)
=
\sum_{\lambda\in\Lambda}f(\lambda+x)
\]
as a convergent lattice sum. Rearranging the scalar factor \(\operatorname{covol}(\Lambda)^{-1}\) gives exactly the Poisson decay identity. \(\square\)

<!-- lean: Formalism.H.poissonSchwartz_of -->
**Theorem 2 (Poisson summation for Schwartz functions).** If Poisson decay holds and Schwartz decay holds, then Poisson–Schwartz holds.

Proof. Fix a lattice \(\Lambda\), a Schwartz function \(f:V\to\mathbb C\), and \(x\in V\). Set \(b=d+1\), so \(b>d\). By Schwartz decay, both \(f\) and \(\mathcal Ff\) are \(O(\lVert v\rVert^{-(d+1)})\) at infinity. Schwartz functions are continuous. Therefore Poisson decay applies to \(f\) with this exponent \(b=d+1\), and it gives precisely the summability of the coefficient series and the Poisson summation identity for \(f\) at \(x\). \(\square\)

<!-- lean: Formalism.H.thetaSummable_of -->
**Theorem 3 (Summability of theta series).** If periodization and the Gaussian Fourier property hold, then theta summability holds.

Proof. Fix a lattice \(\Lambda\), a real \(t>0\), and \(x\in V\). Let
\[
g_t(v)=e^{-\pi t\lVert v\rVert^2}.
\]
The Gaussian Fourier property gives that \(g_t\) is continuous and that \(g_t(v)=O(\lVert v\rVert^{-b})\) at infinity for every real \(b\). Choose \(b=d+1\), so \(b>d\). Applying periodization to \(g_t\), to this exponent \(b\), and to the given decay, we obtain in particular that the complex series
\[
\sum_{\lambda\in\Lambda}g_t(\lambda+x)
=
\sum_{\lambda\in\Lambda}e^{-\pi t\lVert \lambda+x\rVert^2}
\]
is summable. Since complexification is an isometric embedding of \(\mathbb R\) into \(\mathbb C\), the corresponding real series is summable. Thus \(\Theta_{\Lambda,t}(x)\) is summable. \(\square\)

<!-- lean: Formalism.H.thetaPos_of -->
**Theorem 4 (Positivity of the theta function).** If theta summability holds, then theta positivity holds.

Proof. Fix a lattice \(\Lambda\) and \(t>0\). Theta summability applied to \(x=0\) shows that
\[
\sum_{\lambda\in\Lambda}e^{-\pi t\lVert \lambda\rVert^2}
\]
is summable. Every summand is nonnegative. Since the zero vector belongs to \(\Lambda\), the term with \(\lambda=0\) equals \(1\). Therefore the sum \(\theta_\Lambda(t)\) is at least that single term, so \(\theta_\Lambda(t)\ge 1\). \(\square\)

<!-- lean: Formalism.H.thetaShiftInversion_of -->
**Theorem 5 (Shifted theta inversion).** If Poisson decay, periodization, and the Gaussian Fourier property hold, then shifted theta inversion holds.

Proof. Fix a lattice \(\Lambda\), \(t>0\), and \(x\in V\). Let \(g_t(v)=e^{-\pi t\lVert v\rVert^2}\). The Gaussian Fourier property gives that \(g_t\) is continuous, that \(g_t\) decays faster than every power at infinity, and that
\[
\mathcal Fg_t(w)=\iota(t^{-d/2})e^{-\pi\lVert w\rVert^2/t}
\]
for every \(w\in V\). Set \(b=d+1\), so \(b>d\). The function \(w\mapsto e^{-\pi\lVert w\rVert^2/t}\) is the Gaussian \(g_{1/t}\). Since \(1/t>0\), the Gaussian Fourier property for \(1/t\) gives that this function decays faster than every power at infinity. Multiplying by the nonzero scalar \(\iota(t^{-d/2})\) preserves the \(O(\lVert w\rVert^{-b})\) bound. Hence \(\mathcal Fg_t\) is \(O(\lVert w\rVert^{-b})\) at infinity.

Poisson decay now applies to \(g_t\) with exponent \(b\). It gives that
\[
\sum_{\mu\in\Lambda^\vee}\mathcal Fg_t(\mu)e^{2\pi i\langle \mu,x\rangle}
\]
is summable, and that
\[
\sum_{\lambda\in\Lambda}g_t(\lambda+x)
=
\operatorname{covol}(\Lambda)^{-1}
\sum_{\mu\in\Lambda^\vee}\mathcal Fg_t(\mu)e^{2\pi i\langle \mu,x\rangle}.
\]
Substituting the Fourier transform formula gives
\[
\mathcal Fg_t(\mu)=\iota(t^{-d/2})e^{-\pi\lVert \mu\rVert^2/t}.
\]
Since \(t>0\), the scalar \(\iota(t^{-d/2})\) is nonzero. Multiplying the summable series by its inverse shows that
\[
\sum_{\mu\in\Lambda^\vee}e^{-\pi\lVert \mu\rVert^2/t}e^{2\pi i\langle \mu,x\rangle}
\]
is summable. For the identity, use that the left-hand series is the complexification of \(\Theta_{\Lambda,t}(x)\), then rearrange the scalar factors \(\operatorname{covol}(\Lambda)^{-1}\) and \(\iota(t^{-d/2})\). This yields
\[
\iota(\Theta_{\Lambda,t}(x))
=
\operatorname{covol}(\Lambda)^{-1}\iota(t^{-d/2})
\sum_{\mu\in\Lambda^\vee}e^{-\pi\lVert \mu\rVert^2/t}e^{2\pi i\langle \mu,x\rangle},
\]
which is shifted theta inversion. \(\square\)

<!-- lean: Formalism.H.thetaInversion_of -->
**Theorem 6 (Theta inversion).** If shifted theta inversion holds, then theta inversion holds.

Proof. Fix a lattice \(\Lambda\) and \(t>0\). Apply shifted theta inversion to the same lattice, to the parameter \(1/t>0\), and to the shift \(x=0\). This gives
\[
\iota(\Theta_{\Lambda,1/t}(0))
=
\operatorname{covol}(\Lambda)^{-1}\iota((1/t)^{-d/2})
\sum_{\mu\in\Lambda^\vee}e^{-\pi\lVert \mu\rVert^2/(1/t)}e^{2\pi i\langle \mu,0\rangle}.
\]
Now \(\Theta_{\Lambda,1/t}(0)=\theta_\Lambda(1/t)\), because \(\lambda+0=\lambda\). Also \(\langle \mu,0\rangle=0\), so \(e^{2\pi i\langle \mu,0\rangle}=1\), and
\[
e^{-\pi\lVert \mu\rVert^2/(1/t)}=e^{-\pi t\lVert \mu\rVert^2}.
\]
Thus the sum on the right is the theta series of the dual lattice:
\[
\sum_{\mu\in\Lambda^\vee}e^{-\pi t\lVert \mu\rVert^2}
=
\theta_{\Lambda^\vee}(t).
\]
Finally, since \(t>0\),
\[
(1/t)^{-d/2}=t^{d/2}.
\]
Comparing the resulting equality after complexification gives the real identity
\[
\theta_\Lambda(1/t)
=
\operatorname{covol}(\Lambda)^{-1}t^{d/2}\theta_{\Lambda^\vee}(t).
\]
This is theta inversion. \(\square\)
