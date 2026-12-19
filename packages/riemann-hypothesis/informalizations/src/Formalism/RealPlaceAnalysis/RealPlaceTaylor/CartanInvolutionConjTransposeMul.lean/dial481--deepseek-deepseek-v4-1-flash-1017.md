---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CartanInvolutionConjTransposeMul.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results compute the first-order behavior of the matrix exponential and use it to prove that the right derivative \(f\mapsto \frac{d}{dt}\big|_{t=0}f(g\exp(tX))\) is linear on the indefinite unitary Lie algebra. The central idea is that local smooth extensions of functions on the indefinite unitary group may be differentiated along the curve \(g\exp(tX)\), because exponentials of Lie algebra elements remain in the group. The final theorem uses the Cartan transform \(Z\mapsto J_\varepsilon Z^*J_\varepsilon\) to write every complex matrix as \(P+iQ\) with \(P,Q\) in the indefinite Lie algebra, and shows that for a matrix already in the Lie algebra the second part is zero.

Throughout, \(n\) is a nonnegative integer, all matrices are \(n\times n\) over \(\mathbb C\), and \(\varepsilon\) is a sign vector on the index set. We write \(J_\varepsilon\) for the diagonal matrix whose diagonal entry is \(1\) where \(\varepsilon\) is true and \(-1\) where \(\varepsilon\) is false. For a complex matrix \(A\), \(A^*\) denotes the conjugate transpose, and \(I\) denotes the identity matrix. The matrix exponential is taken in the complete normed complex algebra of matrices with the operator norm, also regarded as a real normed space. We write \(i\) for the imaginary unit and \(\overline{z}\) for complex conjugation.

Define
\[
\mathcal U_\varepsilon=\{g:g^*J_\varepsilon g=J_\varepsilon\},
\qquad
\mathfrak g_\varepsilon=\{X:X^*J_\varepsilon+J_\varepsilon X=0\}.
\]
For a complex matrix \(Z\), define
\[
c_{1,\varepsilon}(Z)=\frac12\bigl(Z-J_\varepsilon Z^*J_\varepsilon\bigr),
\qquad
c_{2,\varepsilon}(Z)=\frac1{2i}\bigl(Z+J_\varepsilon Z^*J_\varepsilon\bigr).
\]
A function \(f\) on matrices satisfies \(\mathcal S_\varepsilon(f)\) if for every \(g_0\in\mathcal U_\varepsilon\) there are an open neighborhood \(O\) of \(g_0\) and a real-\(C^\infty\) function \(F\) on \(O\) such that \(f=F\) on \(O\cap\mathcal U_\varepsilon\). For a complex matrix \(M\), a function \(f\), and a matrix \(g\), define
\[
\mathcal D(M,f,g)=\left.\frac{d}{dt}\right|_{t=0}f\bigl(g\exp(tM)\bigr),
\]
where \(t\) is real and \(tM\) means multiplication by the real scalar \(t\) embedded in \(\mathbb C\). We use the following four properties.

- The extension property (E): if \(O\) is open, \(g\in O\cap\mathcal U_\varepsilon\), \(F\) is real-\(C^\infty\) on \(O\), \(f=F\) on \(O\cap\mathcal U_\varepsilon\), and \(X\in\mathfrak g_\varepsilon\), then
  \[
  \mathcal D(X,f,g)=DF(g)(gX),
  \]
  where \(DF(g)\) is the real Fréchet derivative of \(F\) at \(g\).
- The left-invariance property (L): for all functions \(f\) and complex matrices \(M,h,g\),
  \[
  \mathcal D\bigl(M,x\mapsto f(hx),g\bigr)=\mathcal D(M,f,hg).
  \]
- The linearity property (Lin): for all \(n,\varepsilon\), functions \(f,f'\), matrices \(X,Y\in\mathfrak g_\varepsilon\), real \(r\), complex \(c\), and \(g\in\mathcal U_\varepsilon\), if \(\mathcal S_\varepsilon(f)\) and \(\mathcal S_\varepsilon(f')\) hold, then
  \[
  \mathcal D(X+Y,f,g)=\mathcal D(X,f,g)+\mathcal D(Y,f,g),
  \]
  \[
  \mathcal D(rX,f,g)=r\,\mathcal D(X,f,g),
  \]
  and
  \[
  \mathcal D\bigl(X,x\mapsto f(x)+cf'(x),g\bigr)
  =\mathcal D(X,f,g)+c\,\mathcal D(X,f',g).
  \]
- The complex-parts property (C): for every \(n,\varepsilon,Z\), with \(P=c_{1,\varepsilon}(Z)\) and \(Q=c_{2,\varepsilon}(Z)\), one has \(P,Q\in\mathfrak g_\varepsilon\), \(Z=P+iQ\), and if \(Z\in\mathfrak g_\varepsilon\) then \(P=Z\) and \(Q=0\).

<!-- lean: Formalism.REAL.hasDerivAt_matrix_exp_smul_at_zero -->
**Lemma 1 (Derivative of the matrix exponential at the origin).** Let \(n\) be a nonnegative integer and let \(A\) be a complex \(n\times n\) matrix. With the operator norm on matrices, the map
\[
t\mapsto \exp(tA),\qquad t\in\mathbb R,
\]
is differentiable at \(0\), and its derivative there is \(A\).

Indeed, the exponential on the complete normed complex algebra of matrices has derivative \(A\) in the direction \(A\) at the origin. Composing the real parameter \(t\mapsto t+i0\) with the complex exponential gives the stated real derivative.

<!-- lean: Formalism.REAL.tendsto_slope_exp_smul -->
**Lemma 2 (Slope limit of the matrix exponential).** For every \(n\) and every complex \(n\times n\) matrix \(A\),
\[
\lim_{\substack{t\to0\\ t\ne0}}
\frac{\exp(tA)-I}{t}=A.
\]
This is the slope form of Lemma 1: differentiability at \(0\) with derivative \(A\) is equivalent to convergence of the difference quotients to \(A\).

<!-- lean: Formalism.REAL.tendsto_slope_mul_exp_smul -->
**Lemma 3 (Left multiplication preserves the exponential slope).** For every \(n\) and complex \(n\times n\) matrices \(B,A\),
\[
\lim_{\substack{t\to0\\ t\ne0}}
\frac{B\exp(tA)-B}{t}=BA.
\]
Left multiplication by \(B\) is continuous and linear, so it commutes with the limit in Lemma 2. More explicitly,
\[
\frac{B\exp(tA)-B}{t}
=B\left(\frac{\exp(tA)-I}{t}\right),
\]
whose limit is \(BA\).

<!-- lean: Formalism.REAL.hasDerivAt_mul_exp_smul_zero -->
**Lemma 4 (Derivative of a left-translated matrix exponential).** For every \(n\) and complex \(n\times n\) matrices \(B,A\), the map
\[
t\mapsto B\exp(tA)
\]
has derivative \(BA\) at \(0\).

This follows from Lemma 3 and the slope criterion for differentiability.

<!-- lean: Formalism.REAL.indefinite_unitary_mul_mem -->
**Lemma 5 (Multiplication in the indefinite unitary group).** Let \(a,b\in\mathcal U_\varepsilon\). Then \(ab\in\mathcal U_\varepsilon\).

By definition \(a^*J_\varepsilon a=J_\varepsilon\) and \(b^*J_\varepsilon b=J_\varepsilon\). Hence
\[
(ab)^*J_\varepsilon(ab)
=b^*(a^*J_\varepsilon a)b
=b^*J_\varepsilon b
=J_\varepsilon.
\]

<!-- lean: Formalism.REAL.lie_algebra_add_mem -->
**Lemma 6 (The indefinite Lie algebra is closed under addition).** If \(X,Y\in\mathfrak g_\varepsilon\), then \(X+Y\in\mathfrak g_\varepsilon\).

Using the defining equations for \(X\) and \(Y\),
\[
(X+Y)^*J_\varepsilon+J_\varepsilon(X+Y)
=(X^*J_\varepsilon+J_\varepsilon X)+(Y^*J_\varepsilon+J_\varepsilon Y)=0.
\]

<!-- lean: Formalism.REAL.lie_algebra_real_smul_mem -->
**Lemma 7 (The indefinite Lie algebra is closed under real scalar multiplication).** If \(X\in\mathfrak g_\varepsilon\) and \(r\in\mathbb R\), then \(rX\in\mathfrak g_\varepsilon\), where \(rX\) means multiplication of \(X\) by the real scalar \(r\) embedded in \(\mathbb C\).

Since \(r\) is real, it is fixed by complex conjugation. Thus
\[
(rX)^*J_\varepsilon+J_\varepsilon(rX)
=r(X^*J_\varepsilon+J_\varepsilon X)=0.
\]

<!-- lean: Formalism.REAL.right_derivative_extends -->
**Theorem 8 (Local smooth extensions compute the right derivative).** Let \(O\) be open, let \(g\in O\cap\mathcal U_\varepsilon\), let \(F\) be real-\(C^\infty\) on \(O\), let \(f\) agree with \(F\) on \(O\cap\mathcal U_\varepsilon\), and let \(X\in\mathfrak g_\varepsilon\). Then
\[
\mathcal D(X,f,g)=DF(g)(gX).
\]

Set \(\gamma(t)=g\exp(tX)\). By Lemma 4, \(\gamma'(0)=gX\), and clearly \(\gamma(0)=g\). Since \(O\) is open and \(g\in O\), continuity of \(\gamma\) gives \(\gamma(t)\in O\) for all sufficiently small \(t\). Since \(g\in\mathcal U_\varepsilon\) and \(X\in\mathfrak g_\varepsilon\), the standard exponential property gives \(\exp(tX)\in\mathcal U_\varepsilon\) for real \(t\); hence Lemma 5 gives \(\gamma(t)\in\mathcal U_\varepsilon\) for all sufficiently small \(t\). Therefore, near \(0\),
\[
f(\gamma(t))=F(\gamma(t)).
\]
The smoothness of \(F\) on the open set \(O\) and \(g\in O\) imply that \(F\) is differentiable at \(g\). The chain rule gives
\[
\left.\frac{d}{dt}\right|_{t=0}F(\gamma(t))=DF(g)(gX).
\]
Replacing \(F\) by \(f\) near \(0\) does not change the derivative, so the displayed identity holds.

<!-- lean: Formalism.REAL.right_derivative_left_invariant -->
**Lemma 9 (Left invariance of the right derivative).** For every function \(f\) and complex matrices \(M,h,g\),
\[
\mathcal D\bigl(M,x\mapsto f(hx),g\bigr)=\mathcal D(M,f,hg).
\]
Indeed,
\[
h\bigl(g\exp(tM)\bigr)=(hg)\exp(tM)
\]
by associativity of matrix multiplication, so the two functions of \(t\) whose derivatives are being taken are identical.

<!-- lean: Formalism.REAL.rdLin_of -->
**Theorem 10 (Extension property implies linearity).** If the extension property (E) holds, then the linearity property (Lin) holds.

Let \(f,f'\) satisfy \(\mathcal S_\varepsilon(f)\) and \(\mathcal S_\varepsilon(f')\), let \(X,Y\in\mathfrak g_\varepsilon\), and let \(g\in\mathcal U_\varepsilon\). Choose local smooth extensions \(F\) of \(f\) and \(F'\) of \(f'\) around \(g\).

For additivity, Lemma 6 gives \(X+Y\in\mathfrak g_\varepsilon\). The extension property applied to \(X+Y\) gives
\[
\mathcal D(X+Y,f,g)=DF(g)(gX+gY).
\]
The real derivative \(DF(g)\) is linear, so this equals \(DF(g)(gX)+DF(g)(gY)\), which by the extension property applied to \(X\) and \(Y\) is \(\mathcal D(X,f,g)+\mathcal D(Y,f,g)\).

For real scalar multiplication, Lemma 7 gives \(rX\in\mathfrak g_\varepsilon\). The extension property gives
\[
\mathcal D(rX,f,g)=DF(g)(g(rX))=r\,DF(g)(gX),
\]
because \(DF(g)\) is real-linear and \(r\in\mathbb R\). The last term is \(r\,\mathcal D(X,f,g)\).

For the complex linear combination \(x\mapsto f(x)+cf'(x)\), the function \(F+cF'\) on the intersection of the two neighborhoods is real-\(C^\infty\) and agrees with \(f+cf'\) on the corresponding intersection with \(\mathcal U_\varepsilon\). Applying the extension property to this combined function gives
\[
DF(g)(gX)+c\,DF'(g)(gX),
\]
which by the extension property applied separately to \(f\) and \(f'\) is
\[
\mathcal D(X,f,g)+c\,\mathcal D(X,f',g).
\]

<!-- lean: Formalism.REAL.right_derivative_linear -->
**Corollary 11 (Linearity of the right derivative).** The linearity property (Lin) holds.

This follows from Theorem 8, which gives the extension property (E), and Theorem 10, which derives (Lin) from (E).

<!-- lean: Formalism.REAL.signature_mul_signature_mul -->
**Lemma 12 (The signature matrix squares to the identity).** For every \(n\), sign vector \(\varepsilon\), and complex \(n\times n\) matrix \(N\),
\[
J_\varepsilon(J_\varepsilon N)=N.
\]
Equivalently, \(J_\varepsilon^2=I\). This is immediate because \(J_\varepsilon\) is diagonal with every diagonal entry equal to \(1\) or \(-1\).

<!-- lean: Formalism.REAL.cartan_involution_conjTranspose_mul -->
**Lemma 13 (Conjugate transpose of the Cartan transform).** For every \(n\), sign vector \(\varepsilon\), and complex \(n\times n\) matrix \(Z\),
\[
\bigl(J_\varepsilon Z^*J_\varepsilon\bigr)^*J_\varepsilon
=J_\varepsilon Z.
\]
Since \(J_\varepsilon\) is self-adjoint and \(J_\varepsilon^2=I\),
\[
\bigl(J_\varepsilon Z^*J_\varepsilon\bigr)^*
=J_\varepsilon ZJ_\varepsilon.
\]
Multiplying on the right by \(J_\varepsilon\) and using Lemma 12 gives \(J_\varepsilon Z\).

<!-- lean: Formalism.REAL.signature_mul_cartan_involution -->
**Lemma 14 (Left multiplication by the signature after the Cartan transform).** For every \(n\), sign vector \(\varepsilon\), and complex \(n\times n\) matrix \(Z\),
\[
J_\varepsilon\bigl(J_\varepsilon Z^*J_\varepsilon\bigr)
=Z^*J_\varepsilon.
\]
Indeed,
\[
J_\varepsilon\bigl(J_\varepsilon Z^*J_\varepsilon\bigr)
=(J_\varepsilon J_\varepsilon)Z^*J_\varepsilon
=Z^*J_\varepsilon
\]
by Lemma 12.

<!-- lean: Formalism.REAL.star_one_half -->
**Lemma 15 (The scalar one half is real).** In the complex numbers,
\[
\overline{\frac12}=\frac12.
\]
The real number \(1/2\) is fixed by complex conjugation.

<!-- lean: Formalism.REAL.star_one_div_two_I -->
**Lemma 16 (Conjugate of one over twice the imaginary unit).** In the complex numbers,
\[
\overline{\frac{1}{2i}}=-\frac{1}{2i}.
\]
Since \(\overline{i}=-i\),
\[
\overline{\frac{1}{2i}}
=\frac{1}{2\overline{i}}
=-\frac{1}{2i}.
\]

<!-- lean: Formalism.REAL.complex_parts_mem_lie_algebra_holds -->
**Theorem 17 (The complex parts lie in the indefinite Lie algebra).** The complex-parts property (C) holds. Thus for every \(n\), sign vector \(\varepsilon\), and complex \(n\times n\) matrix \(Z\), if
\[
P=c_{1,\varepsilon}(Z),\qquad Q=c_{2,\varepsilon}(Z),
\]
then \(P,Q\in\mathfrak g_\varepsilon\), \(Z=P+iQ\), and if \(Z\in\mathfrak g_\varepsilon\), then \(P=Z\) and \(Q=0\).

Let \(T=J_\varepsilon Z^*J_\varepsilon\). By Lemma 13,
\[
T^*J_\varepsilon=J_\varepsilon Z,
\]
and by Lemma 14,
\[
J_\varepsilon T=Z^*J_\varepsilon.
\]
Using Lemma 15 to move the scalar \(1/2\) through conjugation,
\[
P^*J_\varepsilon+J_\varepsilon P
=\frac12\bigl(Z^*J_\varepsilon-T^*J_\varepsilon+J_\varepsilon Z-J_\varepsilon T\bigr)
=\frac12\bigl(Z^*J_\varepsilon-J_\varepsilon Z+J_\varepsilon Z-Z^*J_\varepsilon\bigr)
=0.
\]
Thus \(P\in\mathfrak g_\varepsilon\). Using Lemma 16,
\[
Q^*J_\varepsilon+J_\varepsilon Q
=-\frac{1}{2i}\bigl(Z^*J_\varepsilon+T^*J_\varepsilon\bigr)
+\frac{1}{2i}\bigl(J_\varepsilon Z+J_\varepsilon T\bigr)
=0,
\]
so \(Q\in\mathfrak g_\varepsilon\). For the decomposition,
\[
P+iQ
=\frac12(Z-T)+\frac{i}{2i}(Z+T)
=\frac12(Z-T)+\frac12(Z+T)
=Z.
\]
Finally, if \(Z\in\mathfrak g_\varepsilon\), then \(Z^*J_\varepsilon+J_\varepsilon Z=0\). Multiplying on the left by \(J_\varepsilon\) and using Lemma 12 gives
\[
T=J_\varepsilon Z^*J_\varepsilon=-Z.
\]
Hence
\[
P=\frac12(Z-(-Z))=Z,
\qquad
Q=\frac{1}{2i}(Z+(-Z))=0.
\]
