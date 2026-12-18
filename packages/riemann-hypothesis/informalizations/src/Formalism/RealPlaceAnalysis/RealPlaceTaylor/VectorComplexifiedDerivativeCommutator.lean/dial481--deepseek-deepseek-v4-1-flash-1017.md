---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/VectorComplexifiedDerivativeCommutator.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central results of this module are the commutator formula for the complexified right derivative on the indefinite unitary group,
\[
D^c_Z(D^c_W f)(g)-D^c_W(D^c_Z f)(g)=D^c_{ZW-WZ}f(g),
\]
and its matrix-unit form, which gives the usual \(\mathfrak{gl}_n\)-commutation relations among the elementary complexified derivatives. The main idea is to reduce right derivatives along the indefinite unitary group to ordinary real Fréchet derivatives of local smooth extensions; then real linearity, smoothness closure, and symmetry of second Fréchet derivatives yield the bracket formula. The module also establishes the extension formula, left invariance, real linearity, smoothness closure, compatibility with continuous complex-linear maps, and the matrix-unit commutation relations.

## Notation and basic objects

Fix \(n\in\mathbb N\) and a sign pattern \(\varepsilon:\{1,\dots,n\}\to\{1,-1\}\). Let
\[
J_\varepsilon=\operatorname{diag}(\varepsilon(1),\dots,\varepsilon(n))
\]
be the corresponding diagonal sign matrix, and let \(M_n=M_n(\mathbb C)\) be the algebra of \(n\times n\) complex matrices. For \(X\in M_n\), write \(X^*\) for its conjugate transpose.

Define the real Lie algebra
\[
\mathfrak g_\varepsilon=\{X\in M_n:X^*J_\varepsilon+J_\varepsilon X=0\}
\]
and the indefinite unitary group
\[
\mathcal U_\varepsilon=\{g\in M_n:g^*J_\varepsilon g=J_\varepsilon\}.
\]
One checks directly that \(\mathfrak g_\varepsilon\) is closed under addition, real scalar multiplication, and the commutator \(X Y-Y X\). Also \(J_\varepsilon^2=1\).

Let \(E\) be a complex normed vector space. All derivatives below are real derivatives. For a function \(f:M_n\to E\), a matrix \(X\in M_n\), and \(g\in M_n\), define the right derivative
\[
D_X f(g)=\left.\frac{d}{dt}\right|_{t=0} f\bigl(g\exp(tX)\bigr),
\]
where \(\exp\) is the matrix exponential and \(t\in\mathbb R\). We write \(D_X f\) for the function \(g\mapsto D_X f(g)\).

A function \(f:M_n\to E\) is smooth on \(\mathcal U_\varepsilon\) if for every \(g_0\in\mathcal U_\varepsilon\) there are an open set \(U\subseteq M_n\) containing \(g_0\) and a real \(C^\infty\) map \(F:U\to E\) such that \(f=F\) on \(U\cap\mathcal U_\varepsilon\).

Define the two real-linear projections
\[
P_{1,\varepsilon}(Z)=\frac12\bigl(Z-J_\varepsilon Z^*J_\varepsilon\bigr),\qquad
P_{2,\varepsilon}(Z)=\frac1{2i}\bigl(Z+J_\varepsilon Z^*J_\varepsilon\bigr).
\]
Then \(P_{1,\varepsilon}(Z),P_{2,\varepsilon}(Z)\in\mathfrak g_\varepsilon\) and
\[
Z=P_{1,\varepsilon}(Z)+iP_{2,\varepsilon}(Z).
\]
For \(Z\in M_n\), define the complexified right derivative
\[
D^c_Z f(g)=D_{P_{1,\varepsilon}(Z)}f(g)+iD_{P_{2,\varepsilon}(Z)}f(g).
\]
For indices \(a,b\), let \(\operatorname{sm}_{ab}\) be the matrix unit with entry \(1\) in position \((a,b)\) and all other entries \(0\), and set
\[
\mathcal E_{ab}f(g)=D^c_{\operatorname{sm}_{ab}}f(g).
\]
Write \(\delta_{bc}\) for the Kronecker delta.

We shall use the following properties.

- Extension property \(\operatorname{Ext}\): whenever \(U\subseteq M_n\) is open, \(g\in U\cap\mathcal U_\varepsilon\), \(F:U\to E\) is real \(C^\infty\), \(f=F\) on \(U\cap\mathcal U_\varepsilon\), and \(X\in\mathfrak g_\varepsilon\), then
  \[
  D_X f(g)=dF_g(gX).
  \]
- Left invariance \(\operatorname{Left}\): for all \(h\in M_n\),
  \[
  D_X(f\circ L_h)(g)=D_X f(hg),
  \]
  where \(L_h(x)=hx\).
- Smoothness closure \(\operatorname{SmCl}\): if \(f\) is smooth on \(\mathcal U_\varepsilon\) and \(X\in\mathfrak g_\varepsilon\), then \(D_X f\) is smooth on \(\mathcal U_\varepsilon\).
- Real linearity \(\operatorname{Lin}\): for smooth \(f,f'\), \(X,Y\in\mathfrak g_\varepsilon\), \(g\in\mathcal U_\varepsilon\), \(r\in\mathbb R\), and \(c\in\mathbb C\),
  \[
  D_{X+Y}f(g)=D_X f(g)+D_Y f(g),
  \]
  \[
  D_{rX}f(g)=rD_X f(g),
  \]
  \[
  D_X(f+c f')(g)=D_X f(g)+cD_X f'(g).
  \]
- Bracket property \(\operatorname{Br}\): for smooth \(f\), \(X,Y\in\mathfrak g_\varepsilon\), and \(g\in\mathcal U_\varepsilon\),
  \[
  D_X(D_Y f)(g)-D_Y(D_X f)(g)=D_{XY-YX}f(g).
  \]
- Matrix-unit commutation \(\operatorname{MatComm}\): for smooth \(f\), \(g\in\mathcal U_\varepsilon\), and indices \(a,b,c,d\),
  \[
  \mathcal E_{ab}(\mathcal E_{cd}f)(g)-\mathcal E_{cd}(\mathcal E_{ab}f)(g)
  =\delta_{bc}\mathcal E_{ad}f(g)-\delta_{da}\mathcal E_{cb}f(g).
  \]
- Pair compatibility \(\operatorname{Pair}\): for complex normed spaces \(E,E'\), a continuous complex-linear map \(\varphi:E\to E'\), smooth \(f\), \(X\in\mathfrak g_\varepsilon\), and \(g\in\mathcal U_\varepsilon\), the function \(\varphi\circ f\) is smooth on \(\mathcal U_\varepsilon\) and
  \[
  \varphi\bigl(D_X f(g)\bigr)=D_X(\varphi\circ f)(g).
  \]

## Main results

<!-- lean: Formalism.REAL.vector_right_derivative_extends -->
**Theorem 1 (Extension formula for right derivatives).** The extension property \(\operatorname{Ext}\) holds. That is, if \(U\subseteq M_n\) is open, \(g\in U\cap\mathcal U_\varepsilon\), \(F:U\to E\) is real \(C^\infty\), \(f=F\) on \(U\cap\mathcal U_\varepsilon\), and \(X\in\mathfrak g_\varepsilon\), then
\[
D_X f(g)=dF_g(gX).
\]

**Proof.** Since \(g\in\mathcal U_\varepsilon\) and \(X\in\mathfrak g_\varepsilon\), the curve \(t\mapsto g\exp(tX)\) lies in \(\mathcal U_\varepsilon\) for all real \(t\). Near \(t=0\) it also lies in \(U\), because \(g\in U\) and \(U\) is open. On that neighborhood, \(f\) and \(F\) agree on \(\mathcal U_\varepsilon\), so the derivative of \(f(g\exp(tX))\) at \(0\) equals that of \(F(g\exp(tX))\). The derivative of \(t\mapsto g\exp(tX)\) at \(0\) is \(gX\), so the chain rule gives \(dF_g(gX)\). Hence \(D_X f(g)=dF_g(gX)\). \(\square\)

<!-- lean: Formalism.REAL.vector_right_derivative_left_invariant -->
**Theorem 2 (Left invariance of right derivatives).** The left invariance property \(\operatorname{Left}\) holds. For every \(h\in M_n\),
\[
D_X(f\circ L_h)(g)=D_X f(hg),
\]
where \(L_h(x)=hx\).

**Proof.** Both sides are the derivative at \(0\) of
\[
f\bigl(h\,g\exp(tX)\bigr),
\]
using associativity of matrix multiplication. \(\square\)

<!-- lean: Formalism.REAL.rdSmoothV_of -->
**Theorem 3 (Smoothness of right derivatives).** If the extension property \(\operatorname{Ext}\) holds, then the smoothness closure property \(\operatorname{SmCl}\) holds: for every smooth \(f\) on \(\mathcal U_\varepsilon\) and every \(X\in\mathfrak g_\varepsilon\), the function \(D_X f\) is smooth on \(\mathcal U_\varepsilon\).

**Proof.** Fix \(g_0\in\mathcal U_\varepsilon\). Choose an open set \(U\) containing \(g_0\) and a real \(C^\infty\) map \(F:U\to E\) extending \(f\) on \(U\cap\mathcal U_\varepsilon\). Define
\[
G(y)=dF_y(yX).
\]
Since \(F\) is real \(C^\infty\), the map \(y\mapsto dF_y\) is real \(C^\infty\), and \(y\mapsto yX\) is real linear and smooth; hence \(G\) is real \(C^\infty\) on \(U\). For \(y\in U\cap\mathcal U_\varepsilon\), the extension property gives
\[
D_X f(y)=dF_y(yX)=G(y).
\]
Thus \(D_X f\) agrees with the smooth extension \(G\) near \(g_0\). Since \(g_0\) was arbitrary, \(D_X f\) is smooth on \(\mathcal U_\varepsilon\). \(\square\)

<!-- lean: Formalism.REAL.rdLinV_of -->
**Theorem 4 (Real linearity of right derivatives).** If the extension property \(\operatorname{Ext}\) holds, then the real linearity property \(\operatorname{Lin}\) holds. Explicitly, for smooth \(f,f'\), \(X,Y\in\mathfrak g_\varepsilon\), \(g\in\mathcal U_\varepsilon\), \(r\in\mathbb R\), and \(c\in\mathbb C\),
\[
D_{X+Y}f(g)=D_X f(g)+D_Y f(g),
\]
\[
D_{rX}f(g)=rD_X f(g),
\]
\[
D_X(f+c f')(g)=D_X f(g)+cD_X f'(g).
\]

**Proof.** Choose a local real \(C^\infty\) extension \(F\) of \(f\) around \(g\), and a local real \(C^\infty\) extension \(F'\) of \(f'\) around \(g\).

For the first law, \(X+Y\in\mathfrak g_\varepsilon\), and the extension formula gives
\[
D_{X+Y}f(g)=dF_g(g(X+Y))=dF_g(gX)+dF_g(gY)=D_X f(g)+D_Y f(g).
\]
For the second law, \(rX\in\mathfrak g_\varepsilon\) for real \(r\), and
\[
D_{rX}f(g)=dF_g(g(rX))=r\,dF_g(gX)=rD_X f(g).
\]
For the third law, the function \(F+cF'\) is a real \(C^\infty\) extension of \(f+c f'\) near \(g\). Hence
\[
D_X(f+c f')(g)=d(F+cF')_g(gX)
=dF_g(gX)+c\,dF'_g(gX)
=D_X f(g)+cD_X f'(g).
\]
All three identities use the extension formula and the corresponding linearity of the Fréchet derivative. \(\square\)

<!-- lean: Formalism.REAL.rdBracketV_of -->
**Theorem 5 (Bracket property of right derivatives).** If the extension property \(\operatorname{Ext}\) and the smoothness closure property \(\operatorname{SmCl}\) hold, then the bracket property \(\operatorname{Br}\) holds. Thus for smooth \(f\), \(X,Y\in\mathfrak g_\varepsilon\), and \(g\in\mathcal U_\varepsilon\),
\[
D_X(D_Y f)(g)-D_Y(D_X f)(g)=D_{XY-YX}f(g).
\]

**Proof.** Choose a local real \(C^\infty\) extension \(F\) of \(f\) around \(g\). By smoothness closure, \(D_Y f\) and \(D_X f\) are smooth, and by the extension formula they are represented near \(g\) by
\[
G_Y(y)=dF_y(yY),\qquad G_X(y)=dF_y(yX).
\]
Applying the extension formula to \(D_Y f\) in the direction \(X\), and to \(D_X f\) in the direction \(Y\), gives
\[
D_X(D_Y f)(g)=dF_g(gXY)+d^2F_g(gX,gY),
\]
\[
D_Y(D_X f)(g)=dF_g(gYX)+d^2F_g(gY,gX).
\]
Because \(F\) is real \(C^\infty\), its second Fréchet derivative at \(g\) is symmetric, so the two second-derivative terms agree. Therefore
\[
D_X(D_Y f)(g)-D_Y(D_X f)(g)
=dF_g(gXY-gYX)
=dF_g(g(XY-YX)).
\]
Since \(X,Y\in\mathfrak g_\varepsilon\), the commutator \(XY-YX\) lies in \(\mathfrak g_\varepsilon\). The extension formula applied in the direction \(XY-YX\) gives
\[
dF_g(g(XY-YX))=D_{XY-YX}f(g).
\]
This proves the bracket formula. \(\square\)

<!-- lean: Formalism.REAL.vector_right_derivative_neg -->
**Theorem 6 (Negation in the direction).** Assume the real linearity property \(\operatorname{Lin}\). Let \(f\) be smooth on \(\mathcal U_\varepsilon\), let \(B\in\mathfrak g_\varepsilon\), and let \(g\in\mathcal U_\varepsilon\). Then
\[
D_{-B}f(g)=-D_B f(g).
\]

**Proof.** Apply the real scalar law in \(\operatorname{Lin}\) with \(X=B\) and \(r=-1\). \(\square\)

<!-- lean: Formalism.REAL.vector_right_derivative_add -->
**Theorem 7 (Additivity in the direction).** Assume the real linearity property \(\operatorname{Lin}\). Let \(f\) be smooth on \(\mathcal U_\varepsilon\), let \(A,B\in\mathfrak g_\varepsilon\), and let \(g\in\mathcal U_\varepsilon\). Then
\[
D_{A+B}f(g)=D_A f(g)+D_B f(g).
\]

**Proof.** This is the addition law in \(\operatorname{Lin}\) applied to \(X=A\) and \(Y=B\). \(\square\)

<!-- lean: Formalism.REAL.vector_right_derivative_sub -->
**Theorem 8 (Subtraction in the direction).** Assume the real linearity property \(\operatorname{Lin}\). Let \(f\) be smooth on \(\mathcal U_\varepsilon\), let \(A,B\in\mathfrak g_\varepsilon\), and let \(g\in\mathcal U_\varepsilon\). Then
\[
D_{A-B}f(g)=D_A f(g)-D_B f(g).
\]

**Proof.** Since \(B\in\mathfrak g_\varepsilon\), also \(-B\in\mathfrak g_\varepsilon\). By Theorem 7 and Theorem 6,
\[
D_{A-B}f(g)=D_{A+(-B)}f(g)=D_A f(g)+D_{-B}f(g)=D_A f(g)-D_B f(g).
\]
\(\square\)

<!-- lean: Formalism.REAL.vector_complexified_derivative_sub -->
**Theorem 9 (Subtraction for complexified derivatives).** Assume the real linearity property \(\operatorname{Lin}\). Let \(f\) be smooth on \(\mathcal U_\varepsilon\), let \(g\in\mathcal U_\varepsilon\), and let \(Z,W\in M_n\). Then
\[
D^c_{Z-W}f(g)=D^c_Z f(g)-D^c_W f(g).
\]

**Proof.** The projections satisfy
\[
P_{1,\varepsilon}(Z-W)=P_{1,\varepsilon}(Z)-P_{1,\varepsilon}(W),
\]
\[
P_{2,\varepsilon}(Z-W)=P_{2,\varepsilon}(Z)-P_{2,\varepsilon}(W).
\]
All four projected matrices lie in \(\mathfrak g_\varepsilon\). By the definition of \(D^c\) and Theorem 8,
\[
\begin{aligned}
D^c_{Z-W}f(g)
&=D_{P_{1,\varepsilon}(Z)-P_{1,\varepsilon}(W)}f(g)
+iD_{P_{2,\varepsilon}(Z)-P_{2,\varepsilon}(W)}f(g)\\
&=\bigl(D_{P_{1,\varepsilon}(Z)}f(g)-D_{P_{1,\varepsilon}(W)}f(g)\bigr)
+i\bigl(D_{P_{2,\varepsilon}(Z)}f(g)-D_{P_{2,\varepsilon}(W)}f(g)\bigr)\\
&=D^c_Z f(g)-D^c_W f(g).
\end{aligned}
\]
\(\square\)

<!-- lean: Formalism.REAL.vector_complexified_derivative_zero -->
**Theorem 10 (Vanishing of the complexified derivative in the zero direction).** For every \(f:M_n\to E\) and \(g\in M_n\),
\[
D^c_0 f(g)=0.
\]

**Proof.** Both projections of \(0\) vanish, so \(P_{1,\varepsilon}(0)=P_{2,\varepsilon}(0)=0\). Also \(D_0 f(g)\) is the derivative at \(0\) of the constant curve \(t\mapsto f(g)\), hence is \(0\). Therefore \(D^c_0 f(g)=0\). \(\square\)

<!-- lean: Formalism.REAL.vector_complexified_derivative_commutator -->
**Theorem 11 (Commutator formula for complexified derivatives).** Assume the real linearity property \(\operatorname{Lin}\), the bracket property \(\operatorname{Br}\), and the smoothness closure property \(\operatorname{SmCl}\). Let \(f\) be smooth on \(\mathcal U_\varepsilon\), let \(g\in\mathcal U_\varepsilon\), and let \(Z,W\in M_n\). Then
\[
D^c_Z(D^c_W f)(g)-D^c_W(D^c_Z f)(g)=D^c_{ZW-WZ}f(g).
\]

**Proof.** Write
\[
A=P_{1,\varepsilon}(Z),\quad B=P_{2,\varepsilon}(Z),\quad
C=P_{1,\varepsilon}(W),\quad H=P_{2,\varepsilon}(W).
\]
Then \(A,B,C,H\in\mathfrak g_\varepsilon\), \(Z=A+iB\), and \(W=C+iH\). Viewing each \(D_X\) as the operator \(f\mapsto D_X f\), the linearity property in the function variable shows that each \(D_X\) is complex-linear. Hence
\[
D^c_Z=D_A+iD_B,\qquad D^c_W=D_C+iD_H.
\]
Expanding the commutator gives
\[
\begin{aligned}
[D^c_Z,D^c_W]
&=(D_A+iD_B)(D_C+iD_H)-(D_C+iD_H)(D_A+iD_B)\\
&=(D_A D_C-D_C D_A)-(D_B D_H-D_H D_B)\\
&\quad+i\bigl((D_A D_H-D_H D_A)+(D_B D_C-D_C D_B)\bigr).
\end{aligned}
\]
Here products of operators are composed with the right factor applied first. The bracket property gives
\[
D_A D_C-D_C D_A=D_{AC-CA},\quad
D_B D_H-D_H D_B=D_{BH-HB},
\]
\[
D_A D_H-D_H D_A=D_{AH-HA},\quad
D_B D_C-D_C D_B=D_{BC-CB}.
\]
Therefore
\[
[D^c_Z,D^c_W]f
=D_{AC-CA-(BH-HB)}f+iD_{AH-HA+BC-CB}f.
\]
On the other hand,
\[
ZW-WZ=(AC-CA-(BH-HB))+i(AH-HA+BC-CB).
\]
The two matrices in the real and imaginary parts belong to \(\mathfrak g_\varepsilon\), so the projections of \(ZW-WZ\) recover them. Thus the last display is exactly \(D^c_{ZW-WZ}f(g)\). \(\square\)

<!-- lean: Formalism.REAL.eabGlV_of -->
**Theorem 12 (Matrix-unit commutation relations).** Assume the real linearity property \(\operatorname{Lin}\), the bracket property \(\operatorname{Br}\), and the smoothness closure property \(\operatorname{SmCl}\). Then the matrix-unit commutation property \(\operatorname{MatComm}\) holds: for smooth \(f\), \(g\in\mathcal U_\varepsilon\), and indices \(a,b,c,d\),
\[
\mathcal E_{ab}(\mathcal E_{cd}f)(g)-\mathcal E_{cd}(\mathcal E_{ab}f)(g)
=\delta_{bc}\mathcal E_{ad}f(g)-\delta_{da}\mathcal E_{cb}f(g).
\]

**Proof.** By Theorem 11 applied to \(Z=\operatorname{sm}_{ab}\) and \(W=\operatorname{sm}_{cd}\),
\[
\mathcal E_{ab}(\mathcal E_{cd}f)(g)-\mathcal E_{cd}(\mathcal E_{ab}f)(g)
=D^c_{\operatorname{sm}_{ab}\operatorname{sm}_{cd}-\operatorname{sm}_{cd}\operatorname{sm}_{ab}}f(g).
\]
The matrix units satisfy
\[
\operatorname{sm}_{ab}\operatorname{sm}_{cd}=\delta_{bc}\operatorname{sm}_{ad},
\qquad
\operatorname{sm}_{cd}\operatorname{sm}_{ab}=\delta_{da}\operatorname{sm}_{cb}.
\]
Hence the direction is
\[
\delta_{bc}\operatorname{sm}_{ad}-\delta_{da}\operatorname{sm}_{cb}.
\]
Using Theorem 9 for subtraction and Theorem 10 for the zero direction, this gives
\[
\delta_{bc}D^c_{\operatorname{sm}_{ad}}f(g)-\delta_{da}D^c_{\operatorname{sm}_{cb}}f(g)
=\delta_{bc}\mathcal E_{ad}f(g)-\delta_{da}\mathcal E_{cb}f(g).
\]
\(\square\)

<!-- lean: Formalism.REAL.rdVPair_of -->
**Theorem 13 (Compatibility with continuous complex-linear maps).** If the extension property \(\operatorname{Ext}\) holds, then the pair compatibility property \(\operatorname{Pair}\) holds. Thus for complex normed spaces \(E,E'\), a continuous complex-linear map \(\varphi:E\to E'\), smooth \(f\), \(X\in\mathfrak g_\varepsilon\), and \(g\in\mathcal U_\varepsilon\), the function \(\varphi\circ f\) is smooth on \(\mathcal U_\varepsilon\) and
\[
\varphi\bigl(D_X f(g)\bigr)=D_X(\varphi\circ f)(g).
\]

**Proof.** Let \(g_0\in\mathcal U_\varepsilon\), and choose a local real \(C^\infty\) extension \(F\) of \(f\) on an open set \(U\) containing \(g_0\). Since \(\varphi\) is continuous and complex-linear, it is real-linear and real \(C^\infty\); hence \(\varphi\circ F\) is a real \(C^\infty\) extension of \(\varphi\circ f\) on \(U\). Therefore \(\varphi\circ f\) is smooth on \(\mathcal U_\varepsilon\).

Now fix \(g\in\mathcal U_\varepsilon\) and \(X\in\mathfrak g_\varepsilon\). Applying the extension formula to \(f\) gives
\[
D_X f(g)=dF_g(gX).
\]
Applying it to \(\varphi\circ f\) with the extension \(\varphi\circ F\) gives
\[
D_X(\varphi\circ f)(g)=d(\varphi\circ F)_g(gX).
\]
By the chain rule for the continuous linear map \(\varphi\),
\[
d(\varphi\circ F)_g(gX)=\varphi\bigl(dF_g(gX)\bigr)=\varphi\bigl(D_X f(g)\bigr).
\]
This is the required identity. \(\square\)
