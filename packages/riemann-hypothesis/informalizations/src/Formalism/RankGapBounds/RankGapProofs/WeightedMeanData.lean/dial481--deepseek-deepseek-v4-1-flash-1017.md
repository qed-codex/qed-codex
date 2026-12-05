---
module: "src/Formalism/RankGapBounds/RankGapProofs/WeightedMeanData.lean"
declarations: ["Formalism.RankGapBounds.WeightedMeanData.sum_pos_of_pos", "Formalism.RankGapBounds.WeightedMeanData.wmean_mono", "Formalism.RankGapBounds.WeightedMeanData.wmean_const", "Formalism.RankGapBounds.WeightedMeanData.wmean_le_const", "Formalism.RankGapBounds.WeightedMeanData.sub_wmean_le", "Formalism.RankGapBounds.WeightedMeanData.umean_mono", "Formalism.RankGapBounds.WeightedMeanData.umean_mul", "Formalism.RankGapBounds.WeightedMeanData.umean_le_comb", "Formalism.RankGapBounds.WeightedMeanData.phi_bound", "Formalism.RankGapBounds.WeightedMeanData.Data.abelian₂", "Formalism.RankGapBounds.WeightedMeanData.Data.SDiv", "Formalism.RankGapBounds.WeightedMeanData.Data.EDiv", "Formalism.RankGapBounds.WeightedMeanData.Data.K5", "Formalism.RankGapBounds.WeightedMeanData.Data.K3", "Formalism.RankGapBounds.WeightedMeanData.Data.K7", "Formalism.RankGapBounds.WeightedMeanData.Data.K0"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b5568e954b6166ea2854668b2d6dc2a9a8181916991be9a333296f599302202b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 24, "undecided": 7, "verified": 16, "wrong": 1}
---

# Setting

The module is in the namespace `Formalism.RankGapBounds.WeightedMeanData`, inside a noncomputable section, with the real logarithm and related real functions available. All arithmetic in the statements is over the real numbers. Natural numbers such as $m$ and $f$ are coerced to real numbers when they appear in real expressions.

There are two ambient variable contexts.

First, in the “Means” part, there is a type $\iota$ with a finite-type instance. The declarations D1–D11 live in this context. The type $\iota$ lies in `Type`, not an arbitrary universe. Some of these declarations additionally assume that $\iota$ is nonempty.

Second, in the `Data` namespace, there are ambient types $U_0$, $W(u_0)$ for $u_0:U_0$, and $Top$, together with natural numbers $m,f$. The types $U_0$, $W(u_0)$, and $Top$ lie in `Type`, not arbitrary universes. Depending on the declaration, there may be finite-type and nonemptiness assumptions on $U_0$, on each $W(u_0)$, and on $Top$. A datum is denoted $D$, of type `Data U0 W Top m f`, and a constants object is denoted $C$, of type `Consts`. The reference definitions `ph`, `wmean`, `umean`, `Data.nT`, `Data.sumA`, `Data.logOm`, `Data.Ee`, `Data.s`, `Data.uF`, `Data.Tterm`, `Data.Lo`, `Data.LoP`, `Data.Main`, `Data.HidaSetting`, `Data.Vvar`, and the other fields of `Data` and `Consts` are used with their stated meanings.

---

## D1. `Formalism.RankGapBounds.WeightedMeanData.sum_pos_of_pos`

Let $\iota$ be a finite nonempty type and let $d:\iota\to\mathbb R$. Assume that $d_i>0$ for every $i:\iota$.

Conclusion:

$$
0<\sum_{i:\iota} d_i .
$$

Proof: apply the finite-sum positivity lemma to the pointwise positivity of $d$, using that the finite universal set is nonempty because $\iota$ is nonempty.

---

## D2. `Formalism.RankGapBounds.WeightedMeanData.wmean_mono`

Let $\iota$ be a finite type and let $d,X,Y:\iota\to\mathbb R$. Assume:
1. $d_i>0$ for every $i$;
2. $X_i\le Y_i$ for every $i$.

Conclusion:

$$
\operatorname{wmean}(d,X)\le \operatorname{wmean}(d,Y).
$$

Proof: expand the definition of `wmean`, rewrite division as multiplication by an inverse, apply the finite-sum monotonicity lemma to the pointwise inequalities $d_iX_i\le d_iY_i$, and multiply by the nonnegative inverse of $\sum_i d_i$.

---

## D3. `Formalism.RankGapBounds.WeightedMeanData.wmean_add`

Let $\iota$ be a finite type and let $d,X,Y:\iota\to\mathbb R$.

Conclusion:

$$
\operatorname{wmean}(d,X+Y)
=
\operatorname{wmean}(d,X)+\operatorname{wmean}(d,Y),
$$

where $(X+Y)_i=X_i+Y_i$.

Proof: expand `wmean`, distribute multiplication over addition, use additivity of finite sums, and then use the identity for adding fractions with a common denominator.

---

## D4. `Formalism.RankGapBounds.WeightedMeanData.wmean_const`

Let $\iota$ be a finite nonempty type and let $d:\iota\to\mathbb R$. Assume $d_i>0$ for every $i$. Let $c$ be a real number.

Conclusion:

$$
\operatorname{wmean}(d,\text{constant }c)=c.
$$

Proof: use D1 to show $\sum_i d_i\ne 0$. Expand `wmean`, multiply through by this nonzero sum, rewrite $\sum_i d_i c$ as $c\sum_i d_i$, and simplify by ring arithmetic.

---

## D5. `Formalism.RankGapBounds.WeightedMeanData.wmean_le_const`

Let $\iota$ be a finite nonempty type and let $d,X:\iota\to\mathbb R$. Assume:
1. $d_i>0$ for every $i$;
2. $c$ is a real number;
3. $X_i\le c$ for every $i$.

Conclusion:

$$
\operatorname{wmean}(d,X)\le c.
$$

Proof: apply D2 comparing $X$ with the constant function $i\mapsto c$, then use D4 to identify the weighted mean of the constant function with $c$, and finish by linear arithmetic.

---

## D6. `Formalism.RankGapBounds.WeightedMeanData.sub_wmean_le`

Let $\iota$ be a finite nonempty type and let $d,X,Y:\iota\to\mathbb R$. Assume:
1. $d_i>0$ for every $i$;
2. $c$ is a real number;
3. $c-Y_i\le X_i$ for every $i$.

Conclusion:

$$
c-\operatorname{wmean}(d,Y)\le \operatorname{wmean}(d,X).
$$

Proof: from the pointwise hypothesis, obtain $c\le X_i+Y_i$ for every $i$. Apply D2 comparing the constant function $c$ with $X+Y$. Use D3 to expand the weighted mean of the sum and D4 to evaluate the weighted mean of the constant function. Linear arithmetic gives the desired inequality.

---

## D7. `Formalism.RankGapBounds.WeightedMeanData.umean_mono`

Let $\iota$ be a finite type and let $X,Y:\iota\to\mathbb R$. Assume $X_i\le Y_i$ for every $i$.

Conclusion:

$$
\operatorname{umean}(X)\le \operatorname{umean}(Y).
$$

Proof: expand `umean`, rewrite division as multiplication by the inverse of the cardinality, apply finite-sum monotonicity to the pointwise inequalities, and multiply by the nonnegative inverse of the cardinality.

---

## D8. `Formalism.RankGapBounds.WeightedMeanData.umean_add`

Let $\iota$ be a finite type and let $X,Y:\iota\to\mathbb R$.

Conclusion:

$$
\operatorname{umean}(X+Y)
=
\operatorname{umean}(X)+\operatorname{umean}(Y).
$$

Proof: expand `umean`, use additivity of finite sums, and then use the identity for adding fractions with a common denominator.

---

## D9. `Formalism.RankGapBounds.WeightedMeanData.umean_mul`

Let $\iota$ be a finite type, let $c$ be a real number, and let $X:\iota\to\mathbb R$.

Conclusion:

$$
\operatorname{umean}(cX)=c\,\operatorname{umean}(X).
$$

Proof: expand `umean`, pull the scalar $c$ out of the finite sum, and use associativity of multiplication and division.

---

## D10. `Formalism.RankGapBounds.WeightedMeanData.umean_const`

Let $\iota$ be a finite nonempty type and let $c$ be a real number.

Conclusion:

$$
\operatorname{umean}(\text{constant }c)=c.
$$

Proof: nonemptiness implies that the cardinality of $\iota$ is nonzero as a real number. Expand `umean`, simplify the sum of the constant function over the universal finite set, multiply through by the nonzero cardinality, and use ring arithmetic.

---

## D11. `Formalism.RankGapBounds.WeightedMeanData.umean_le_comb`

Let $\iota$ be a finite nonempty type and let $X,A,B,P,E:\iota\to\mathbb R$. Let $p,q,K$ be real numbers. Assume that for every $i$,

$$
X_i\le A_i+B_i+pP_i+qE_i+K.
$$

Conclusion:

$$
\operatorname{umean}(X)
\le
\operatorname{umean}(A)+\operatorname{umean}(B)
+p\,\operatorname{umean}(P)+q\,\operatorname{umean}(E)+K.
$$

Proof: apply D7 to the pointwise inequality. Repeatedly use D8 to split means of sums, D9 to pull out the scalar multipliers $p$ and $q$, and D10 to evaluate the mean of the constant function $K$. Finish by linear arithmetic.

---

## D12. `Formalism.RankGapBounds.WeightedMeanData.phi_bound`

Let $u,H,X,b,U$ be real numbers. Assume:
1. $0\le u$;
2. $0<H$;
3. $H\le Xb$;
4. $0<b$;
5. $0<X$;
6. $u\le U$.

Conclusion:

$$
u\log\left(1+\frac{H}{u}\right)
\le
\log(1+X)\,(U+b).
$$

Proof: first note that $\log(1+X)>0$ and $1+X>0$. Split on whether $u=0$. If $u=0$, the left side is zero and the right side is nonnegative. If $u>0$, use the standard logarithmic bound $\log y\le y-1$ at suitable positive arguments to estimate

$$
\log\left(1+\frac{H}{u}\right)
\le
\log(1+X)+\left((1+H/u)(1+X)^{-1}-1\right).
$$

Multiply by $u$, simplify using $u(H/u)=H$, and use $u\le U$ and $H\le Xb$. The resulting estimate is exactly the stated inequality.

---

## D13. `Formalism.RankGapBounds.WeightedMeanData.Data.abelian₂`

Let $U_0,W,Top$ be types, let $m,f$ be natural numbers, let $D$ be a datum of type `Data U0 W Top m f`, let $C$ be a constants object, and let $u_0:U_0$. No finite-type assumption on $Top$, $U_0$, or $W(u_0)$ is needed for this definition.

Define

$$
A_2(D,C,u_0)
=
\sum_{j:\operatorname{Fin} m}\frac1f
\sum_{\rho:\operatorname{Fin} f}
\log\left(\frac{D.w(u_0,j,\rho)\,D.v}{\pi}\right)
+m\,D.lg
-C.cCount\left(D.L+\frac{m^2D.L}{D.k}\right)
-\frac{2D.logGam}{fD.k}.
$$

Here $m$ and $f$ are interpreted as real numbers in the arithmetic.

---

## D14. `Formalism.RankGapBounds.WeightedMeanData.Data.SDiv`

Let $U_0,W,Top$ be types, let $Top$ be finite, let $m,f$ be natural numbers, and let $D$ be a datum of type `Data U0 W Top m f`.

Define

$$
\operatorname{SDiv}(D)
=
\sum_{t:Top} m\left(\operatorname{ph}(D.aT(t))-D.aT(t)\,D.logOm\right),
$$

where $m$ is coerced to a real number.

---

## D15. `Formalism.RankGapBounds.WeightedMeanData.Data.EDiv`

Let $U_0,W,Top$ be types, let $Top$ be finite, let $m,f$ be natural numbers, let $D$ be a datum, and let $C$ be constants.

Define

$$
\operatorname{EDiv}(D,C)
=
C.cDiv\,D.nT\,D.a\,D.La
+
C.cDiv\,m\,(D.B0+D.Nc)\,D.x^{\,C.eDiv\,D.\varepsilon}.
$$

---

## D16. `Formalism.RankGapBounds.WeightedMeanData.Data.K5`

Let $U_0,W,Top$ be types, let $Top$ be finite, let $m,f$ be natural numbers, let $D$ be a datum, let $C$ be constants, and let $u_0:U_0$.

Define

$$
\begin{aligned}
K5(D,C,u_0)
&=
C.cSlope\,D.nT\,D.a\,D.La\left(1+\frac{m}{D.k}\right)
+m\left(D.sumA\,D.lg+C.cE\,D.B0\right) \\
&\qquad
+\operatorname{SDiv}(D)
-D.sumA\,A_2(D,C,u_0)
+\operatorname{EDiv}(D,C).
\end{aligned}
$$

---

## D17. `Formalism.RankGapBounds.WeightedMeanData.Data.K3`

Let $U_0,W,Top$ be types, let $Top$ be finite, let $m,f$ be natural numbers, let $D$ be a datum, and let $C$ be constants.

Define

$$
K3(D,C)
=
C.cSlope\,D.nT\,D.a\,D.La\left(2+\frac{m}{D.k}\right)
+D.Vvar(C)+C.cSl1\,m\,D.B0.
$$

---

## D18. `Formalism.RankGapBounds.WeightedMeanData.Data.K7`

Let $U_0,W,Top$ be types, let $Top$ be finite, let $m,f$ be natural numbers, let $D$ be a datum, and let $C$ be constants.

Define

$$
K7(D,C)
=
C.cSl1\,D.nT\,m
\left(\frac{D.a}{D.k}+D.b'\right)
\left(C.cCount\,m\,D.L\right)
+
C.cSl1\,m\,D.B0.
$$

---

## D19. `Formalism.RankGapBounds.WeightedMeanData.Data.K0`

Let $U_0,W,Top$ be types, let $Top$ be finite, let $m,f$ be natural numbers, let $D$ be a datum, and let $C$ be constants.

Define

$$
\begin{aligned}
K0(D,C)
&=
D.sumA\left(
C.cCount\left(D.L+\frac{m^2D.L}{D.k}\right)
+\frac{2D.logGam}{fD.k}
\right) \\
&\qquad
+\operatorname{EDiv}(D,C)
+m\,C.cE\,D.B0
+C.cSlope\,D.nT\,D.a\,D.La\left(1+\frac{m}{D.k}\right).
\end{aligned}
$$

---

## D20. `Formalism.RankGapBounds.WeightedMeanData.Data.nT_nonneg`

Let $Top$ be finite, let $m,f$ be natural numbers, and let $D$ be a datum.

Conclusion:

$$
0\le D.nT.
$$

Proof: $D.nT$ is the real coercion of the cardinality of $Top$. A natural number coerced to a real number is nonnegative.

---

## D21. `Formalism.RankGapBounds.WeightedMeanData.Data.sumA_nonneg`

Let $Top$ be finite, let $m,f$ be natural numbers, let $D$ be a datum, let $C$ be constants, and assume $D$ satisfies `HidaSetting C`.

Conclusion:

$$
0\le D.sumA.
$$

Proof: extract from the Hida setting the condition that $D.aT(t)\ge 0$ for every $t:Top$. Since $D.sumA$ is the finite sum of the numbers $D.aT(t)$, apply finite-sum nonnegativity.

---

## D22. `Formalism.RankGapBounds.WeightedMeanData.Data.sum_aT_mul`

Let $Top$ be finite, let $m,f$ be natural numbers, let $D$ be a datum, and let $g$ be a real number.

Conclusion:

$$
\sum_{t:Top} D.aT(t)\,g = D.sumA\,g.
$$

Proof: unfold $D.sumA$ as the finite sum of the $D.aT(t)$ and use distributivity of a finite sum over a common right factor $g$.

---

## D23. `Formalism.RankGapBounds.WeightedMeanData.Data.uF_nonneg`

Let $U_0,W,Top$ be types, let $m,f$ be natural numbers. Assume each $W(u_0)$ is finite and nonempty. Let $D$ be a datum, let $C$ be constants, assume $D$ satisfies `HidaSetting C`, and let $u_0:U_0$.

Conclusion:

$$
0\le D.uF(u_0).
$$

Recall

$$
D.uF(u_0)
=
\sup_{u:W(u_0)}\bigl(D.muMaxN(u_0,u)-D.h(u_0,u)\bigr)
-
D.s(u_0),
$$

where

$$
D.s(u_0)
=
\operatorname{wmean}\left(D.d(u_0,\cdot),\,
u\mapsto D.muN(u_0,u)-D.h(u_0,u)\right).
$$

Proof: from the Hida setting, obtain positivity of each $D.d(u_0,u)$ and the pointwise inequality

$$
D.muN(u_0,u)\le D.muMaxN(u_0,u).
$$

Thus, for every $u$,

$$
D.muN(u_0,u)-D.h(u_0,u)
\le
D.muMaxN(u_0,u)-D.h(u_0,u),
$$

and the right-hand side is at most the supremum over the nonempty finite type $W(u_0)$. Since the weights $D.d(u_0,u)$ are positive, apply D5 to show that the weighted mean $D.s(u_0)$ is at most that supremum. Therefore the difference defining $D.uF(u_0)$ is nonnegative.

---

## D24. `Formalism.RankGapBounds.WeightedMeanData.Data.key_identity`

Let $Top$ be finite, let $m,f$ be natural numbers, let $D$ be a datum, let $C$ be constants, let $u_0:U_0$. Assume:
1. $0<D.v$;
2. $0<f$;
3. $0<D.w(u_0,j,\rho)$ for every $j:\operatorname{Fin} m$ and $\rho:\operatorname{Fin} f$.

Conclusion:

$$
\begin{aligned}
&\operatorname{SDiv}(D)
-D.sumA\,A_2(D,C,u_0)
+m\,D.sumA\,D.lg \\
&\qquad =
D.Main(u_0)
+D.sumA\left(
C.cCount\left(D.L+\frac{m^2D.L}{D.k}\right)
+\frac{2D.logGam}{fD.k}
\right).
\end{aligned}
$$

Here $A_2(D,C,u_0)$ is the quantity defined in D13.

Proof: expand the definitions of $\operatorname{SDiv}$, $A_2$, and $D.Main$. The hypotheses $0<D.v$, $0<f$, and the positivity of all $D.w(u_0,j,\rho)$ ensure that the arguments of the logarithms are positive and that the denominators $f$ and $D.k$ may be handled by the usual logarithmic identities. In particular, use

$$
\log\left(\frac{\pi}{D.v}\right)
=
\log\pi-\log D.v
$$

and

$$
\log\left(\frac{D.w(u_0,j,\rho)\,D.v}{\pi}\right)
=
\log(D.w(u_0,j,\rho))+\log D.v-\log\pi.
$$

Also use that a constant sum over $\operatorname{Fin} m$ is $m$ times the constant and over $\operatorname{Fin} f$ is $f$ times the constant.

The proof establishes three intermediate identities. First, the double sum involving $\log(D.w(u_0,j,\rho)D.v/\pi)$ equals the corresponding double sum involving $\log(D.w(u_0,j,\rho))$ plus $m(\log D.v-\log\pi)$. Second, $\operatorname{SDiv}(D)$ equals

$$
m\sum_t D.aT(t)\bigl(\log(D.aT(t))-1-D.gam+D.LpL\bigr)
-m(\log\pi-\log D.v)D.sumA.
$$

Third, $D.Main(u_0)$ equals

$$
m\sum_t D.aT(t)\bigl(\log(D.aT(t))-1-D.gam+D.LpL\bigr)
-D.sumA\sum_j\frac1f\sum_\rho\log(D.w(u_0,j,\rho)).
$$

Combining these identities, the terms involving $\log D.v-\log\pi$ cancel, and the remaining correction terms contribute exactly

$$
D.sumA\left(
C.cCount\left(D.L+\frac{m^2D.L}{D.k}\right)
+\frac{2D.logGam}{fD.k}
\right).
$$

Thus the stated identity follows.
