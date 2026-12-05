---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/ComplexifiedDerivativeCommutator.lean"
declarations: ["Formalism.REAL.rdSmooth_of", "Formalism.REAL.lie_algebra_bracket_mem", "Formalism.REAL.rdBracket_of", "Formalism.REAL.lie_algebra_add_mem_matrix", "Formalism.REAL.lie_algebra_neg_mem", "Formalism.REAL.lie_algebra_sub_mem", "Formalism.REAL.lie_algebra_signature_conj", "Formalism.REAL.complex_parts_unique", "Formalism.REAL.real_part_sub", "Formalism.REAL.imaginary_part_sub", "Formalism.REAL.commutator_complex_expand", "Formalism.REAL.right_derivative_neg", "Formalism.REAL.right_derivative_add", "Formalism.REAL.right_derivative_sub", "Formalism.REAL.complexified_derivative_zero", "Formalism.REAL.complexified_derivative_commutator", "Formalism.REAL.eabGl_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d1f70b374a226472fc7addfc9acc809dc45d342a78826d986c98ac6e7ac41a12", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 4, "verified": 17, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.REAL`. It opens `Matrix` and the scoped `ContDiff` notation, and locally installs the instances `Matrix.normedAddCommGroup` and `Matrix.normedSpace`, so that every matrix space $M_n(\mathbb C)=\mathrm{Matrix}(\mathrm{Fin}\,n)(\mathrm{Fin}\,n)(\mathbb C)$ is treated as a real normed vector space.

Throughout, $n$ is a natural number, usually implicit, and $\varepsilon:\mathrm{Fin}\,n\to\mathrm{Bool}$. All matrix types, function types, continuous-linear-map types, and `WithTop ℕ∞` occurring below are ordinary types in `Type`; no extra universe parameters are introduced.

Write $A^*$ for conjugate transpose, $J_\varepsilon$ for `Formalism.REAL.Jm ε`, and $I$ for `Complex.I`. Write $X\in G_\varepsilon$ for `Formalism.REAL.inG ε X`, and $g\in UJ_\varepsilon$ for `Formalism.REAL.inUJ ε g`. Also write $c_1^\varepsilon(Z),c_2^\varepsilon(Z)$ for `cpart1 ε Z`, `cpart2 ε Z`; $Rd_X f(g)$ for `Rd X f g`; $Ec_\varepsilon Z f(g)$ for `Ec ε Z f g`; and $Eab_\varepsilon a b f(g)$ for `Eab ε a b f g`. The propositions `SmoothOnG`, `CpartMem`, `RdExt`, `RdSmooth`, `RdLin`, `RdBracket`, and `EabGl` are used as defined in the reference material.

---

## D1. `Formalism.REAL.mulRightRealCLM`

For each natural number $n$ (implicit) and each matrix $X\in M_n(\mathbb C)$ (explicit), this noncomputable definition gives a continuous real-linear map

$$
M_n(\mathbb C)\longrightarrow M_n(\mathbb C),
$$

where both copies are regarded as real normed vector spaces. It is the continuous linear map associated with the real-linear map of right multiplication by $X$, so its underlying map is

$$
h\longmapsto hX.
$$

---

## D2. `Formalism.REAL.mulRightCLM_apply`

For every $n$ (implicit) and every $X,h\in M_n(\mathbb C)$ (explicit),

$$
\bigl(\mathrm{mulRightRealCLM}(X)\bigr)(h)=hX.
$$

The proof is by reflexivity: the definition is exactly the continuous linear map whose underlying map is right multiplication by $X$.

---

## D3. `Formalism.REAL.withTop_enat_infty_add_one_le_infty`

In the type `WithTop ℕ∞`, the top element satisfies

$$
\infty+1\le \infty.
$$

The proof is by simplification.

---

## D4. `Formalism.REAL.rdSmooth_of`

Assume `RdExt` holds. Then `RdSmooth` holds. Unfolded, this says: for every $n,\varepsilon,f,X$, if $f$ is smooth on $UJ_\varepsilon$ and $X\in G_\varepsilon$, then the function

$$
g\longmapsto Rd_X f(g)
$$

is smooth on $UJ_\varepsilon$.

Proof: fix $g_0\in UJ_\varepsilon$. From smoothness of $f$, choose an open neighborhood $U$ of $g_0$ and a $C^\infty$ function $F$ on $U$ representing $f$ on $U\cap UJ_\varepsilon$. Define a new local representative by

$$
F_X(k)=DF(k)(kX),
$$

where $DF(k)$ is the Fréchet derivative of $F$ at $k$. The derivative $DF$ is $C^\infty$ on $U$, using the inequality D3 and `fderiv_of_isOpen`. The map $k\mapsto kX$ is $C^\infty$ because it is the continuous linear map D1 `mulRightRealCLM X`. Applying the continuous-linear-map evaluation operation `clm_apply` gives that $F_X$ is $C^\infty$ on $U$. For $k\in U\cap UJ_\varepsilon$, the defining property `RdExt` gives

$$
Rd_X f(k)=DF(k)(kX)=F_X(k).
$$

Thus $Rd_X f$ has the required local smooth representatives.

---

## D5. `Formalism.REAL.lie_algebra_bracket_mem`

For every $n,\varepsilon$ and matrices $X,Y$, if $X\in G_\varepsilon$ and $Y\in G_\varepsilon$, then

$$
XY-YX\in G_\varepsilon.
$$

Proof: unfold the defining condition of $G_\varepsilon$. From $X\in G_\varepsilon$ obtain

$$
X^*J_\varepsilon=-(J_\varepsilon X),
$$

and from $Y\in G_\varepsilon$ obtain

$$
Y^*J_\varepsilon=-(J_\varepsilon Y).
$$

Using associativity and these two identities, compute

$$
Y^*X^*J_\varepsilon=J_\varepsilon YX,
\qquad
X^*Y^*J_\varepsilon=J_\varepsilon XY.
$$

Then expand the conjugate transpose of $XY-YX$, substitute these two identities, and simplify the resulting matrix expression to zero.

---

## D6. `Formalism.REAL.rdBracket_of`

Assume `RdExt` and `RdSmooth`. Then `RdBracket` holds. Unfolded, for every $n,\varepsilon,f,X,Y,g$, if $f$ is smooth on $UJ_\varepsilon$, $X,Y\in G_\varepsilon$, and $g\in UJ_\varepsilon$, then

$$
Rd_X(Rd_Y f)(g)-Rd_Y(Rd_X f)(g)
=
Rd_{XY-YX}f(g).
$$

The proof uses the `RdExt` hypothesis. The `RdSmooth` hypothesis is part of the statement, but the written argument does not invoke it.

Proof outline: choose a local $C^\infty$ representative $F$ of $f$ near $g$. For $Z\in G_\varepsilon$ and $k$ in the chosen neighborhood with $k\in UJ_\varepsilon$, `RdExt` gives

$$
Rd_Z f(k)=DF(k)(kZ).
$$

The maps $k\mapsto DF(k)(kZ)$ are $C^\infty$ on the neighborhood, using `fderiv_of_isOpen`, D3, D1, and `clm_apply`. Since $F$ is $C^\infty$ at $g$, its second derivative is symmetric at $g$. For any $Z,W$, the derivative of $k\mapsto DF(k)(kZ)$ at $g$ in direction $W$ is

$$
D^2F(g)(W,gZ)+DF(g)(WZ),
$$

obtained from the product/CLM rule with D1. Applying `RdExt` twice gives

$$
Rd_X(Rd_Y f)(g)
=
D\bigl(k\mapsto DF(k)(kY)\bigr)(g)(gX),
$$

$$
Rd_Y(Rd_X f)(g)
=
D\bigl(k\mapsto DF(k)(kX)\bigr)(g)(gY).
$$

Also, using D5 and `RdExt`,

$$
Rd_{XY-YX}f(g)=DF(g)\bigl(g(XY-YX)\bigr).
$$

Substitute the derivative formula into the first two expressions. The mixed second-derivative terms are equal by symmetry of the second derivative at $g$. The remaining first-order terms combine exactly to $DF(g)(gXY-gYX)$, matching the right-hand side.

---

## D7. `Formalism.REAL.lie_algebra_add_mem_matrix`

If $A\in G_\varepsilon$ and $B\in G_\varepsilon$, then

$$
A+B\in G_\varepsilon.
$$

Proof: unfold the defining condition, use additivity of conjugate transpose and distributivity of matrix multiplication over addition, and regroup

$$
(A^*J_\varepsilon+J_\varepsilon A)+(B^*J_\varepsilon+J_\varepsilon B).
$$

Both summands are zero by the hypotheses, so the sum is zero.

---

## D8. `Formalism.REAL.lie_algebra_neg_mem`

If $A\in G_\varepsilon$, then

$$
-A\in G_\varepsilon.
$$

Proof: unfold the condition, use that conjugate transpose, left multiplication, and right multiplication commute with negation, rewrite the sum as the negative of the original sum, and use the hypothesis.

---

## D9. `Formalism.REAL.lie_algebra_sub_mem`

If $A\in G_\varepsilon$ and $B\in G_\varepsilon$, then

$$
A-B\in G_\varepsilon.
$$

Proof: write $A-B=A+(-B)$. By D8, $-B\in G_\varepsilon$, and then D7 gives $A+(-B)\in G_\varepsilon$.

---

## D10. `Formalism.REAL.lie_algebra_signature_conj`

If $X\in G_\varepsilon$, then

$$
J_\varepsilon X^* J_\varepsilon=-X.
$$

Proof: from $X\in G_\varepsilon$ obtain

$$
X^*J_\varepsilon=-(J_\varepsilon X).
$$

Multiply on the left by $J_\varepsilon$, associate the product as

$$
J_\varepsilon(X^*J_\varepsilon),
$$

substitute the identity, move the negative sign out, and use $J_\varepsilon^2=1$ from `Jm_mul_self`. This leaves $-X$.

---

## D11. `Formalism.REAL.complex_parts_unique`

If $P\in G_\varepsilon$ and $Q\in G_\varepsilon$, then

$$
c_1^\varepsilon(P+I\,Q)=P,
\qquad
c_2^\varepsilon(P+I\,Q)=Q.
$$

Here $I\,Q$ denotes scalar multiplication of the matrix $Q$ by $I$.

Proof: first compute the conjugate transpose of $P+I\,Q$, multiply by $J_\varepsilon$ on both sides, and use D10 for $P$ and $Q$. This gives

$$
J_\varepsilon(P+I\,Q)^*J_\varepsilon=-P+I\,Q.
$$

Now unfold the definitions of $c_1^\varepsilon$ and $c_2^\varepsilon$, substitute this identity, and simplify. For $c_1^\varepsilon$, the algebra yields $P$. For $c_2^\varepsilon$, note that

$$
P+I\,Q+(-P+I\,Q)=2I\,Q,
$$

and division by $2I$ gives $Q$.

---

## D12. `Formalism.REAL.real_part_sub`

For every $n,\varepsilon$ and matrices $Z,W$,

$$
c_1^\varepsilon(Z-W)=c_1^\varepsilon(Z)-c_1^\varepsilon(W).
$$

Proof: unfold the definition of $c_1^\varepsilon$, use additivity of conjugate transpose on subtraction, distribute matrix multiplication over subtraction, and simplify the scalar multiple.

---

## D13. `Formalism.REAL.imaginary_part_sub`

For every $n,\varepsilon$ and matrices $Z,W$,

$$
c_2^\varepsilon(Z-W)=c_2^\varepsilon(Z)-c_2^\varepsilon(W).
$$

Proof: identical in structure to D12, using the definition of $c_2^\varepsilon$, conjugate transpose on subtraction, distributivity, and scalar simplification.

---

## D14. `Formalism.REAL.commutator_complex_expand`

For every $n$ and matrices $X_1,X_2,Y_1,Y_2$,

$$
\begin{aligned}
&(X_1+I\,X_2)(Y_1+I\,Y_2)-(Y_1+I\,Y_2)(X_1+I\,X_2)\\
&=
\bigl((X_1Y_1-Y_1X_1)-(X_2Y_2-Y_2X_2)\bigr)
+
I\,\bigl((X_1Y_2-Y_2X_1)+(X_2Y_1-Y_1X_2)\bigr).
\end{aligned}
$$

Proof: expand both products using distributivity and the fact that scalar multiplication by $I$ commutes with matrix multiplication, collect the real and imaginary parts, and use $I^2=-1$ to simplify the coefficient of the $X_2Y_2$ terms.

---

## D15. `Formalism.REAL.right_derivative_neg`

Assume `RdLin` holds. For every $n,\varepsilon,f,B,g$, if $f$ is smooth on $UJ_\varepsilon$, $B\in G_\varepsilon$, and $g\in UJ_\varepsilon$, then

$$
Rd_{-B}f(g)=-Rd_B f(g).
$$

Proof: apply the second part of `RdLin` with $X=Y=B$, real scalar $r=-1$, and complex scalar $c=0$. This gives

$$
Rd_{((-1)_{\mathbb R}\bullet B)}f(g)=(-1)_{\mathbb C}\,Rd_B f(g).
$$

The left scalar multiple is $-B$, and the right scalar multiple is $-Rd_B f(g)$.

---

## D16. `Formalism.REAL.right_derivative_add`

Assume `RdLin` holds. For every $n,\varepsilon,f,A,B,g$, if $f$ is smooth on $UJ_\varepsilon$, $A,B\in G_\varepsilon$, and $g\in UJ_\varepsilon$, then

$$
Rd_{A+B}f(g)=Rd_A f(g)+Rd_B f(g).
$$

Proof: apply the first part of `RdLin` with $X=A$, $Y=B$, $r=0$, and $c=0$.

---

## D17. `Formalism.REAL.right_derivative_sub`

Assume `RdLin` holds. For every $n,\varepsilon,f,A,B,g$, if $f$ is smooth on $UJ_\varepsilon$, $A,B\in G_\varepsilon$, and $g\in UJ_\varepsilon$, then

$$
Rd_{A-B}f(g)=Rd_A f(g)-Rd_B f(g).
$$

Proof: rewrite $A-B=A+(-B)$. By D8, $-B\in G_\varepsilon$. Apply D16 with $A$ and $-B$, then apply D15 to rewrite $Rd_{-B}f(g)$ as $-Rd_B f(g)$, and simplify to subtraction.

---

## D18. `Formalism.REAL.complexified_derivative_sub`

Assume `CpartMem` and `RdLin` hold. For every $n,\varepsilon,f,g,Z,W$, if $f$ is smooth on $UJ_\varepsilon$ and $g\in UJ_\varepsilon$, then

$$
Ec_\varepsilon(Z-W)f(g)
=
Ec_\varepsilon Z f(g)-Ec_\varepsilon W f(g).
$$

Proof: from `CpartMem`, both $c_1^\varepsilon(Z)$ and $c_2^\varepsilon(Z)$ lie in $G_\varepsilon$, and similarly for $W$. Use D12 and D13 to replace the real and imaginary parts of $Z-W$ by differences. Then use D17 twice, once for the $c_1$-term and once for the $c_2$-term, to split the two right derivatives. Finally unfold $Ec$ and simplify the resulting scalar expression.

---

## D19. `Formalism.REAL.complexified_derivative_zero`

For every $n,\varepsilon,f,g$,

$$
Ec_\varepsilon 0 f(g)=0.
$$

Proof: unfold the definitions of $Ec$, $c_1^\varepsilon$, $c_2^\varepsilon$, and $Rd$, and simplify. Both components of $0$ vanish.

---

## D20. `Formalism.REAL.complexified_derivative_commutator`

Assume `CpartMem`, `RdLin`, `RdBracket`, and `RdSmooth`. For every $n,\varepsilon,f,Z,W,g$, if $f$ is smooth on $UJ_\varepsilon$ and $g\in UJ_\varepsilon$, then

$$
Ec_\varepsilon Z\bigl(Ec_\varepsilon W f\bigr)(g)
-
Ec_\varepsilon W\bigl(Ec_\varepsilon Z f\bigr)(g)
=
Ec_\varepsilon (ZW-WZ)f(g).
$$

Proof outline: write

$$
Z=Z_1+I\,Z_2,\qquad W=W_1+I\,W_2,
$$

where $Z_1=c_1^\varepsilon(Z)$, $Z_2=c_2^\varepsilon(Z)$, $W_1=c_1^\varepsilon(W)$, and $W_2=c_2^\varepsilon(W)$. By `CpartMem`, all four matrices lie in $G_\varepsilon$. By definition,

$$
Ec_\varepsilon Z f(g)=Rd_{Z_1}f(g)+I\,Rd_{Z_2}f(g).
$$

Using `RdLin`, expand

$$
Rd_V(Ec_\varepsilon W' f)(g)
=
Rd_V(Rd_{W'_1}f)(g)+I\,Rd_V(Rd_{W'_2}f)(g)
$$

for $V\in G_\varepsilon$.

Apply D14 to expand $ZW-WZ$ in terms of $Z_1,Z_2,W_1,W_2$. By D5, D9, and D7, the two bracketed expressions appearing in that expansion lie in $G_\varepsilon$; by D11 they are exactly the two complex parts of $ZW-WZ$. Then D16 and D17 split the derivatives according to addition and subtraction. For each of the four bracket pairs, use `RdBracket` to replace

$$
Rd_A(Rd_B f)(g)-Rd_B(Rd_A f)(g)
$$

by $Rd_{AB-BA}f(g)$. The remaining scalar coefficients are combined using $I^2=-1$.

---

## D21. `Formalism.REAL.eabGl_of`

Assume `CpartMem`, `RdLin`, `RdBracket`, and `RdSmooth`. Then `EabGl` holds. Unfolded, for every $n,\varepsilon,f,a,b,c,d,g$, if $f$ is smooth on $UJ_\varepsilon$ and $g\in UJ_\varepsilon$, then

$$
\begin{aligned}
&Eab_\varepsilon a b\bigl(Eab_\varepsilon c d f\bigr)(g)
-
Eab_\varepsilon c d\bigl(Eab_\varepsilon a b f\bigr)(g)\\
&=
\bigl(\text{if }b=c\text{ then }Eab_\varepsilon a d f(g)\text{ else }0\bigr)
-
\bigl(\text{if }d=a\text{ then }Eab_\varepsilon c b f(g)\text{ else }0\bigr).
\end{aligned}
$$

Here $Eab_\varepsilon a b f(g)$ is defined using $Ec$ with the elementary matrix $E_{ab}=\mathrm{Matrix.single}\,a\,b\,1$.

Proof: unfold the definition of $Eab$. Apply D20 with

$$
Z=E_{ab},\qquad W=E_{cd}.
$$

The left-hand side becomes the desired difference of two $Eab$-expressions. For the right-hand side, compute

$$
E_{ab}E_{cd}-E_{cd}E_{ab}
=
\bigl(\text{if }b=c\text{ then }E_{ad}\text{ else }0\bigr)
-
\bigl(\text{if }d=a\text{ then }E_{cb}\text{ else }0\bigr).
$$

Use D18 to split $Ec$ of this difference into a difference of $Ec$-terms. Then split the two equality conditions $b=c$ and $d=a$. In the zero cases, D19 makes the corresponding term vanish; in the remaining cases, the terms are exactly the two $Eab$-terms on the right-hand side.
