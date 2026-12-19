---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/LieOperatorConjHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is an elementary-matrix expansion for a complexified directional derivative on a sign-unitary matrix set. Under a directional linearity hypothesis, the extended operator $\mathcal E_\varepsilon$ is shown to be complex-linear in its matrix argument; consequently it expands as
\[
\mathcal E_\varepsilon(Z;f,g)=\sum_{a,b}Z_{ab}\,\mathcal B_{\varepsilon,a,b}(f,g).
\]
The central idea is to decompose the first and second complex parts of a matrix using the sign matrix $J_\varepsilon$, prove additivity and real homogeneity from the directional linearity hypothesis, and then obtain full complex homogeneity by splitting a complex scalar into real and imaginary parts.

Let $n\ge 0$, let $\varepsilon$ be a sign function on the index set, taking values $\pm1$, and put
\[
J_\varepsilon=\operatorname{diag}(\varepsilon(1),\dots,\varepsilon(n)).
\]
Thus $J_\varepsilon^*=J_\varepsilon$ and $J_\varepsilon^2=1$. For a complex matrix $Z$, write $Z^*$ for its conjugate transpose. Let $e_{ab}$ be the elementary matrix with $1$ in position $(a,b)$ and $0$ elsewhere, and set
\[
\operatorname{sgn}_\varepsilon(a,b)=
\begin{cases}
1,&\varepsilon(a)=\varepsilon(b),\\
-1,&\varepsilon(a)\ne\varepsilon(b).
\end{cases}
\]
Define the first and second complex parts of a matrix $Z$ by
\[
P_\varepsilon(Z)=\frac12\bigl(Z-J_\varepsilon Z^*J_\varepsilon\bigr),
\qquad
Q_\varepsilon(Z)=\frac{1}{2i}\bigl(Z+J_\varepsilon Z^*J_\varepsilon\bigr).
\]
Let
\[
\mathfrak g_\varepsilon=\{X:X^*J_\varepsilon+J_\varepsilon X=0\}
\]
be the set of $J_\varepsilon$-skew-Hermitian matrices, and let
\[
\mathcal U_\varepsilon=\{g:g^*J_\varepsilon g=J_\varepsilon\}
\]
be the corresponding sign-unitary set. A function $f$ from complex $n\times n$ matrices to a complex normed vector space $E$ is smooth on $\mathcal U_\varepsilon$ if for every $g_0\in\mathcal U_\varepsilon$ there are an open neighborhood $U$ of $g_0$ and a real $C^\infty$ function $F:U\to E$ such that $f(g)=F(g)$ for all $g\in U\cap\mathcal U_\varepsilon$.

For a matrix $X$, a function $f$, and a matrix $g$, define the directional derivative
\[
\mathcal R_X f(g)=\left.\frac{d}{dt}\right|_{t=0} f\bigl(g\exp(tX)\bigr),
\]
where $t$ is real, $tX$ means scalar multiplication by the complex number $t$, and $\exp$ is the matrix exponential. Define the extended complex directional derivative by
\[
\mathcal E_\varepsilon(Z;f,g)
=
\mathcal R_{P_\varepsilon(Z)}f(g)
+
i\,\mathcal R_{Q_\varepsilon(Z)}f(g),
\]
and set
\[
\mathcal B_{\varepsilon,a,b}(f,g)=\mathcal E_\varepsilon(e_{ab};f,g).
\]

Let $\mathcal L$ be the directional linearity hypothesis: for every $n$, every sign function $\varepsilon$, every complex normed vector space $E$, every $f,f'$ smooth on $\mathcal U_\varepsilon$, every $X,Y\in\mathfrak g_\varepsilon$, every $g\in\mathcal U_\varepsilon$, every real $r$, and every complex $c$, the following hold:
\[
\mathcal R_{X+Y}f(g)=\mathcal R_Xf(g)+\mathcal R_Yf(g),
\]
\[
\mathcal R_{(r)X}f(g)=(r)\mathcal R_Xf(g),
\]
and
\[
\mathcal R_X(f+c f')(g)=\mathcal R_Xf(g)+c\,\mathcal R_Xf'(g),
\]
where $(f+c f')(h)=f(h)+c f'(h)$.

Let $\mathcal S$ be the elementary expansion property: for every $n$, every sign function $\varepsilon$, every complex normed vector space $E$, every $f$ smooth on $\mathcal U_\varepsilon$, every $Z,g$ with $g\in\mathcal U_\varepsilon$, one has
\[
\mathcal E_\varepsilon(Z;f,g)
=
\sum_{a,b}Z_{ab}\,\mathcal B_{\varepsilon,a,b}(f,g).
\]

<!-- lean: Formalism.REAL.p0auxiliary_rdV_neg -->
**Lemma (Sign reversal in the directional derivative).** Let $E$ be a complex normed vector space, let $X$ be a complex $n\times n$ matrix, let $f$ be a function from matrices to $E$, and let $g$ be a matrix. Then
\[
\mathcal R_{-X}f(g)=-\mathcal R_Xf(g).
\]

*Proof.* Put $H(t)=f(g\exp(tX))$. Then $t\mapsto f(g\exp(t(-X)))$ equals $H(-t)$. The real derivative at $0$ of $H(-t)$ is $-H'(0)$. No smoothness or membership in $\mathcal U_\varepsilon$ is needed.

<!-- lean: Formalism.REAL.p0auxiliary_theta_single -->
**Lemma (Action on elementary matrices).** For every sign function $\varepsilon$ and all indices $a,b$,
\[
J_\varepsilon e_{ab}^*J_\varepsilon
=
\operatorname{sgn}_\varepsilon(a,b)\,e_{ba}.
\]

*Proof.* Since $e_{ab}^*=e_{ba}$, the $(i,j)$-entry of the left-hand side is $J_{\varepsilon,ib}J_{\varepsilon,aj}$. This vanishes unless $i=b$ and $j=a$, and then equals $\varepsilon(b)\varepsilon(a)$, which is $1$ when $\varepsilon(a)=\varepsilon(b)$ and $-1$ otherwise.

<!-- lean: Formalism.REAL.p0auxiliary_cpart1_add -->
**Lemma (Additivity of the first complex part).** For all complex matrices $Z,W$,
\[
P_\varepsilon(Z+W)=P_\varepsilon(Z)+P_\varepsilon(W).
\]

*Proof.* Conjugate transpose and matrix multiplication are additive, so
$J_\varepsilon(Z+W)^*J_\varepsilon=J_\varepsilon Z^*J_\varepsilon+J_\varepsilon W^*J_\varepsilon$.
Substituting into the definition of $P_\varepsilon$ and factoring $1/2$ gives the claim.

<!-- lean: Formalism.REAL.p0auxiliary_cpart2_add -->
**Lemma (Additivity of the second complex part).** For all complex matrices $Z,W$,
\[
Q_\varepsilon(Z+W)=Q_\varepsilon(Z)+Q_\varepsilon(W).
\]

*Proof.* The same additivity argument applies to the plus sign in the definition of $Q_\varepsilon$, and the scalar factor $1/(2i)$ distributes over the sum.

<!-- lean: Formalism.REAL.p0auxiliary_cpart1_real -->
**Lemma (Real homogeneity of the first complex part).** For every real number $r$ and every complex matrix $Z$,
\[
P_\varepsilon((r)Z)=(r)P_\varepsilon(Z).
\]

*Proof.* Since $r$ is real, $\overline r=r$, hence $((r)Z)^*=rZ^*$. Therefore
\[
P_\varepsilon((r)Z)
=
\frac12\bigl(rZ-rJ_\varepsilon Z^*J_\varepsilon\bigr)
=
(r)\frac12\bigl(Z-J_\varepsilon Z^*J_\varepsilon\bigr).
\]

<!-- lean: Formalism.REAL.p0auxiliary_cpart2_real -->
**Lemma (Real homogeneity of the second complex part).** For every real number $r$ and every complex matrix $Z$,
\[
Q_\varepsilon((r)Z)=(r)Q_\varepsilon(Z).
\]

*Proof.* Again $((r)Z)^*=rZ^*$ because $r$ is real, and the scalar $1/(2i)$ commutes with the real scalar $r$.

<!-- lean: Formalism.REAL.p0auxiliary_half_I -->
**Lemma (A reciprocal identity).** In $\mathbb C$,
\[
\frac{1}{2i}=-\frac12 i.
\]

*Proof.* Multiplying numerator and denominator by $i$ gives
$\frac{1}{2i}=\frac{i}{2i^2}=-\frac{i}{2}$.

<!-- lean: Formalism.REAL.p0auxiliary_cpart1_I -->
**Lemma (First complex part after multiplication by $i$).** For every complex matrix $Z$,
\[
P_\varepsilon(iZ)=-Q_\varepsilon(Z).
\]

*Proof.* Since $(iZ)^*=-iZ^*$,
\[
P_\varepsilon(iZ)
=
\frac12\bigl(iZ-J_\varepsilon(-iZ^*)J_\varepsilon\bigr)
=
\frac{i}{2}\bigl(Z+J_\varepsilon Z^*J_\varepsilon\bigr).
\]
By the reciprocal identity $\frac{1}{2i}=-\frac{i}{2}$, this is $-Q_\varepsilon(Z)$.

<!-- lean: Formalism.REAL.p0auxiliary_cpart2_I -->
**Lemma (Second complex part after multiplication by $i$).** For every complex matrix $Z$,
\[
Q_\varepsilon(iZ)=P_\varepsilon(Z).
\]

*Proof.* Using $(iZ)^*=-iZ^*$,
\[
Q_\varepsilon(iZ)
=
\frac{1}{2i}\bigl(iZ-iJ_\varepsilon Z^*J_\varepsilon\bigr)
=
\frac{i}{2i}\bigl(Z-J_\varepsilon Z^*J_\varepsilon\bigr)
=
P_\varepsilon(Z).
\]

<!-- lean: Formalism.REAL.p0auxiliary_ecV_add -->
**Theorem (Additivity of the extended complex directional derivative).** Assume $\mathcal L$. Let $E$ be a complex normed vector space, let $f$ be smooth on $\mathcal U_\varepsilon$, let $g\in\mathcal U_\varepsilon$, and let $Z,W$ be complex matrices. Then
\[
\mathcal E_\varepsilon(Z+W;f,g)
=
\mathcal E_\varepsilon(Z;f,g)+\mathcal E_\varepsilon(W;f,g).
\]

*Proof.* First note that $P_\varepsilon(Y),Q_\varepsilon(Y)\in\mathfrak g_\varepsilon$ for every matrix $Y$. Indeed, using $J_\varepsilon^*=J_\varepsilon$ and $J_\varepsilon^2=1$, one checks
$P_\varepsilon(Y)^*J_\varepsilon+J_\varepsilon P_\varepsilon(Y)=0$ and likewise for $Q_\varepsilon(Y)$.

By the additivity of the first and second complex parts,
\[
P_\varepsilon(Z+W)=P_\varepsilon(Z)+P_\varepsilon(W),
\qquad
Q_\varepsilon(Z+W)=Q_\varepsilon(Z)+Q_\varepsilon(W).
\]
Since $P_\varepsilon(Z),P_\varepsilon(W),Q_\varepsilon(Z),Q_\varepsilon(W)\in\mathfrak g_\varepsilon$ and $g\in\mathcal U_\varepsilon$, the first identity in $\mathcal L$ applies. Thus
\[
\mathcal R_{P_\varepsilon(Z+W)}f(g)
=
\mathcal R_{P_\varepsilon(Z)}f(g)+\mathcal R_{P_\varepsilon(W)}f(g),
\]
and similarly for $Q_\varepsilon$. Substituting into the definition of $\mathcal E_\varepsilon$ and regrouping gives the claim. The smoothness of $f$ and the membership $g\in\mathcal U_\varepsilon$ are used exactly to invoke $\mathcal L$.

<!-- lean: Formalism.REAL.p0auxiliary_ecV_real -->
**Theorem (Real homogeneity of the extended complex directional derivative).** Assume $\mathcal L$. Let $E$ be a complex normed vector space, let $f$ be smooth on $\mathcal U_\varepsilon$, let $g\in\mathcal U_\varepsilon$, let $r$ be real, and let $Z$ be a complex matrix. Then
\[
\mathcal E_\varepsilon((r)Z;f,g)
=
(r)\mathcal E_\varepsilon(Z;f,g).
\]

*Proof.* By real homogeneity of the two complex parts,
\[
P_\varepsilon((r)Z)=(r)P_\varepsilon(Z),
\qquad
Q_\varepsilon((r)Z)=(r)Q_\varepsilon(Z).
\]
As above, $P_\varepsilon(Z),Q_\varepsilon(Z)\in\mathfrak g_\varepsilon$. The second identity in $\mathcal L$ therefore gives
\[
\mathcal R_{P_\varepsilon((r)Z)}f(g)
=
(r)\mathcal R_{P_\varepsilon(Z)}f(g),
\qquad
\mathcal R_{Q_\varepsilon((r)Z)}f(g)
=
(r)\mathcal R_{Q_\varepsilon(Z)}f(g).
\]
Substituting and using that the real scalar $r$ commutes with $i$ in the complex scalar multiplication on $E$ yields the claim. The smoothness of $f$ and $g\in\mathcal U_\varepsilon$ are used to invoke $\mathcal L$.

<!-- lean: Formalism.REAL.p0auxiliary_ecV_I -->
**Theorem (Action of $i$ on the extended complex directional derivative).** Assume $\mathcal L$. Let $E$ be a complex normed vector space, let $f$ be any function from matrices to $E$, let $g$ be any matrix, and let $Z$ be a complex matrix. Then
\[
\mathcal E_\varepsilon(iZ;f,g)
=
i\,\mathcal E_\varepsilon(Z;f,g).
\]

*Proof.* By the two identities for multiplication by $i$,
\[
P_\varepsilon(iZ)=-Q_\varepsilon(Z),
\qquad
Q_\varepsilon(iZ)=P_\varepsilon(Z).
\]
Hence, using sign reversal in the directional derivative,
\[
\mathcal E_\varepsilon(iZ;f,g)
=
\mathcal R_{-Q_\varepsilon(Z)}f(g)
+
i\,\mathcal R_{P_\varepsilon(Z)}f(g)
=
-\mathcal R_{Q_\varepsilon(Z)}f(g)
+
i\,\mathcal R_{P_\varepsilon(Z)}f(g).
\]
On the other hand,
\[
i\,\mathcal E_\varepsilon(Z;f,g)
=
i\,\mathcal R_{P_\varepsilon(Z)}f(g)
+
i^2\,\mathcal R_{Q_\varepsilon(Z)}f(g)
=
i\,\mathcal R_{P_\varepsilon(Z)}f(g)
-
\mathcal R_{Q_\varepsilon(Z)}f(g),
\]
which is the same expression.

<!-- lean: Formalism.REAL.p0auxiliary_ecV_smul -->
**Theorem (Complex homogeneity of the extended complex directional derivative).** Assume $\mathcal L$. Let $E$ be a complex normed vector space, let $f$ be smooth on $\mathcal U_\varepsilon$, let $g\in\mathcal U_\varepsilon$, let $c$ be complex, and let $Z$ be a complex matrix. Then
\[
\mathcal E_\varepsilon(cZ;f,g)
=
c\,\mathcal E_\varepsilon(Z;f,g).
\]

*Proof.* Write $c=a+ib$ with $a,b$ real. Then
\[
cZ=aZ+b(iZ).
\]
By additivity of $\mathcal E_\varepsilon$,
\[
\mathcal E_\varepsilon(cZ;f,g)
=
\mathcal E_\varepsilon(aZ;f,g)
+
\mathcal E_\varepsilon(b(iZ);f,g).
\]
By real homogeneity,
\[
\mathcal E_\varepsilon(aZ;f,g)=a\,\mathcal E_\varepsilon(Z;f,g),
\qquad
\mathcal E_\varepsilon(b(iZ);f,g)=b\,\mathcal E_\varepsilon(iZ;f,g).
\]
By the action of $i$,
\[
\mathcal E_\varepsilon(iZ;f,g)=i\,\mathcal E_\varepsilon(Z;f,g).
\]
Therefore
\[
\mathcal E_\varepsilon(cZ;f,g)
=
a\,\mathcal E_\varepsilon(Z;f,g)
+
b i\,\mathcal E_\varepsilon(Z;f,g)
=
(a+ib)\mathcal E_\varepsilon(Z;f,g)
=
c\,\mathcal E_\varepsilon(Z;f,g).
\]
The additivity and real-homogeneity steps use the smoothness of $f$ and $g\in\mathcal U_\varepsilon$.

<!-- lean: Formalism.REAL.ecSumV_of -->
**Theorem (Elementary-matrix expansion).** If the directional linearity hypothesis $\mathcal L$ holds, then the elementary expansion property $\mathcal S$ holds. That is, for every $n$, every sign function $\varepsilon$, every complex normed vector space $E$, every $f$ smooth on $\mathcal U_\varepsilon$, every $g\in\mathcal U_\varepsilon$, and every complex matrix $Z$,
\[
\mathcal E_\varepsilon(Z;f,g)
=
\sum_{a,b}Z_{ab}\,\mathcal B_{\varepsilon,a,b}(f,g).
\]

*Proof.* Fix $n,\varepsilon,E,f,Z,g$ with $f$ smooth and $g\in\mathcal U_\varepsilon$. By the additivity theorem, the map
\[
T(Y)=\mathcal E_\varepsilon(Y;f,g)
\]
is additive on the space of complex matrices. The finite elementary-matrix decomposition
\[
Z=\sum_{a,b}Z_{ab}\,e_{ab}
\]
therefore gives
\[
T(Z)=\sum_{a,b}T(Z_{ab}\,e_{ab}).
\]
By the complex homogeneity theorem,
\[
T(Z_{ab}\,e_{ab})
=
Z_{ab}\,T(e_{ab})
=
Z_{ab}\,\mathcal B_{\varepsilon,a,b}(f,g).
\]
Substituting yields
\[
\mathcal E_\varepsilon(Z;f,g)
=
\sum_{a,b}Z_{ab}\,\mathcal B_{\varepsilon,a,b}(f,g),
\]
which is exactly $\mathcal S$. The hypotheses that $f$ is smooth on $\mathcal U_\varepsilon$ and $g\in\mathcal U_\varepsilon$ are used through the additivity and complex-homogeneity theorems.
