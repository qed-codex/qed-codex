---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CartanInvolutionConjTransposeMul.lean"
declarations: ["Formalism.REAL.hasDerivAt_matrix_exp_smul_at_zero", "Formalism.REAL.hasDerivAt_mul_exp_smul_zero", "Formalism.REAL.indefinite_unitary_mul_mem", "Formalism.REAL.lie_algebra_add_mem", "Formalism.REAL.right_derivative_extends", "Formalism.REAL.right_derivative_left_invariant", "Formalism.REAL.rdLin_of", "Formalism.REAL.right_derivative_linear", "Formalism.REAL.signature_mul_signature_mul", "Formalism.REAL.cartan_involution_conjTranspose_mul", "Formalism.REAL.signature_mul_cartan_involution", "Formalism.REAL.star_one_half", "Formalism.REAL.star_one_div_two_I", "Formalism.REAL.complex_parts_mem_lie_algebra_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "caae2808ea4ebec1f8ffffcd5cf23840d117363776bb3ef824554435b32b2ba4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 3, "verified": 14, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.REAL`. It opens `Matrix`, `Filter`, and `Topology`, and uses the scoped `ContDiff` notation. All declarations D1–D17 are theorems; no new definitions, structures, or classes are introduced.

Every theorem quantifies its own natural number $n$ and its own square complex matrix objects. The index set is $\operatorname{Fin}(n)$, and the matrix space is $M_n(\mathbb C)=\operatorname{Matrix}(\operatorname{Fin}(n),\operatorname{Fin}(n),\mathbb C)$. This matrix type and all sets/functions built from it lie in `Type`; there are no universe parameters. The scalar fields are $\mathbb R$ and $\mathbb C$, also in `Type`. A function $\varepsilon:\operatorname{Fin}(n)\to\mathrm{Bool}$ is a signature; write $J_\varepsilon$ for `Formalism.REAL.Jm ε`. Write $A^*$ for the conjugate transpose of a matrix $A$, and use the predicates `inUJ`, `inG`, `inK`, `inP`, `SmoothOnG`, etc. exactly as in the reference material.

The notation $\exp(tX)$ means `NormedSpace.exp ((t : ℂ) • X)`, where $t\in\mathbb R$ is first coerced to $\mathbb C$. The notation $\operatorname{slope}(f,0)$ means the difference quotient of a real-parameter function $f$ at $0$. The filter $\mathcal N^\times(0)$ is the punctured neighbourhood filter of $0$ in $\mathbb R$.

There are local analytic instances in force. In the section `F3ALinfty`, the instances `Matrix.linftyOpNormedRing`, `Matrix.linftyOpNormedAlgebra`, and `Matrix.linftyOpNormedSpace` equip the matrix space with the $\ell^\infty$ operator norm for D1. In the proof of D2, the same local instances are installed again. From D4 onward, the local instances `Matrix.normedAddCommGroup` and `Matrix.normedSpace` are in force, supplying the normed additive group and real normed-space structures used by derivatives and Fréchet derivatives.

## D1. `Formalism.REAL.hasDerivAt_matrix_exp_smul_at_zero`

For an implicit natural number $n$ and an explicit matrix $X\in M_n(\mathbb C)$, the function

$$
t\in\mathbb R\longmapsto \exp(tX)
$$

has derivative $X$ at $t=0$. Thus the derivative is taken with respect to the real variable $t$, not the complex scalar.

The proof uses `hasDerivAt_exp_smul_const` with scalar field $\mathbb C$, matrix $X$, and scalar $0$. It composes this with the derivative of the real-coercion map $\mathbb R\to\mathbb C$ at $0$, using `Complex.ofRealCLM.hasDerivAt`, and then simplifies the resulting derivative to $X$. The $\ell^\infty$ operator-norm instances mentioned in the Setting are the analytic structures used here.

## D2. `Formalism.REAL.tendsto_slope_exp_smul`

For an implicit natural number $n$ and an explicit matrix $X\in M_n(\mathbb C)$,

$$
\operatorname{slope}\bigl(t\mapsto \exp(tX),0\bigr)
$$

tends to $X$ along the punctured neighbourhood filter $\mathcal N^\times(0)$ of $0$ in $\mathbb R$. Equivalently, as $t\to 0$ with $t\neq 0$, the difference quotient $(\exp(tX)-1)/t$ tends to $X$.

The proof locally reinstates the $\ell^\infty$ normed-ring, normed-algebra, and normed-space instances, then applies the theorem `HasDerivAt.tendsto_slope` to D1.

## D3. `Formalism.REAL.tendsto_slope_mul_exp_smul`

For an implicit natural number $n$ and explicit matrices $g,X\in M_n(\mathbb C)$,

$$
\operatorname{slope}\bigl(t\mapsto g\exp(tX),0\bigr)
$$

tends to $gX$ along $\mathcal N^\times(0)$. Equivalently, as $t\to 0$ with $t\neq 0$, the difference quotient $(g\exp(tX)-g)/t$ tends to $gX$.

The proof takes D2 and multiplies the limit by the constant matrix $g$ on the left, using continuity of left multiplication by $g$. It then rewrites the slope of $t\mapsto g\exp(tX)$ as $g$ times the slope of $t\mapsto \exp(tX)$, using distributivity of matrix multiplication over subtraction and scalar multiplication.

## D4. `Formalism.REAL.hasDerivAt_mul_exp_smul_zero`

For an implicit natural number $n$ and explicit matrices $g,X\in M_n(\mathbb C)$, the function

$$
t\in\mathbb R\longmapsto g\exp(tX)
$$

has derivative $gX$ at $t=0$.

Before the proof, the local instances `Matrix.normedAddCommGroup` and `Matrix.normedSpace` are installed. The proof applies the equivalence between having a derivative at a point and having the slope tend to the derivative, using D3 as the slope limit.

## D5. `Formalism.REAL.indefinite_unitary_mul_mem`

For an implicit natural number $n$, an explicit signature $\varepsilon:\operatorname{Fin}(n)\to\mathrm{Bool}$, and implicit matrices $a,b\in M_n(\mathbb C)$, if `inUJ ε a` and `inUJ ε b`, then `inUJ ε (a*b)`. Thus the indefinite-unitary condition is closed under matrix multiplication.

The proof unfolds `inUJ`. It computes

$$
(ab)^*J_\varepsilon(ab)=b^*\bigl(a^*J_\varepsilon a\bigr)b
$$

using the conjugate-transpose identity $(ab)^*=b^*a^*$ and associativity of matrix multiplication. Rewriting with the two hypotheses `inUJ ε a` and `inUJ ε b` gives $J_\varepsilon$.

## D6. `Formalism.REAL.lie_algebra_add_mem`

For an implicit natural number $n$, an explicit signature $\varepsilon$, and implicit matrices $X,Y\in M_n(\mathbb C)$, if `inG ε X` and `inG ε Y`, then `inG ε (X+Y)`. Thus the condition `inG` is closed under addition.

The proof unfolds `inG`, expands the conjugate transpose of the sum and distributivity of matrix multiplication over addition, uses commutativity of addition in the middle, rewrites with the two hypotheses, and simplifies the zero terms.

## D7. `Formalism.REAL.lie_algebra_real_smul_mem`

For an implicit natural number $n$, an explicit signature $\varepsilon$, an implicit matrix $X\in M_n(\mathbb C)$, and an explicit real number $r$, if `inG ε X`, then `inG ε ((r:\mathbb C)\bullet X)`. Here the real scalar $r$ is viewed as a complex scalar and used to scale $X$ over $\mathbb C$.

The proof unfolds `inG`, applies the conjugate transpose to the scalar multiple, uses that complex conjugation fixes real numbers, distributes scalar multiplication over multiplication, rewrites with the hypothesis `inG ε X`, and simplifies the zero scalar multiple.

## D8. `Formalism.REAL.right_derivative_extends`

The theorem is exactly the proposition `Formalism.REAL.RdExt`.

To prove it, take all data appearing in `RdExt`: natural $n$, signature $\varepsilon$, functions $f,F:M_n(\mathbb C)\to\mathbb C$, an open set $U$, a point $g$, and a direction $X$, with the hypotheses that $U$ is open, $g\in U$, `inUJ ε g`, $F$ is $C^\infty$ on $U$ over $\mathbb R$, $f=F$ on $U\cap\{h:\text{inUJ ε h}\}$, and `inG ε X`. The goal is

$$
\operatorname{Rd}_X f(g)=\mathrm D F(g)(gX),
$$

where $\mathrm D F(g)$ is the real Fréchet derivative of $F$ at $g$.

The proof unfolds `Rd`. Let $\gamma(t)=g\exp(tX)$. By D4, $\gamma'(0)=gX$, and $\gamma(0)=g$. Since $F$ is smooth on the open neighbourhood $U$ of $g$, it is differentiable at $g$; the chain rule then gives that $F\circ\gamma$ has derivative $\mathrm D F(g)(gX)$ at $0$. Near $0$, $\gamma(t)$ remains in $U$ by continuity. Also $\gamma(t)$ satisfies `inUJ` at each nearby $t$: $g$ satisfies `inUJ`, $\exp(tX)$ satisfies `inUJ` by the reference theorem `exp_indefinite_unitary_holds` applied to `inG ε X`, and the product is `inUJ` by D5. Therefore $f\circ\gamma$ agrees eventually near $0$ with $F\circ\gamma$. Their derivatives at $0$ agree, giving the desired formula.

## D9. `Formalism.REAL.right_derivative_left_invariant`

The theorem is exactly the proposition `Formalism.REAL.RdLeft`.

For arbitrary $n$, $f$, $X$, $h$, and $g$, the two sides are

$$
\operatorname{Rd}_X\bigl(x\mapsto f(hx)\bigr)(g)
$$

and

$$
\operatorname{Rd}_X f(hg).
$$

After unfolding `Rd`, both are derivatives at $0$ of the same function, because

$$
h\bigl(g\exp(tX)\bigr)=(hg)\exp(tX)
$$

by associativity of matrix multiplication. Hence the two derivatives are equal.

## D10. `Formalism.REAL.rdLin_of`

For an explicit hypothesis $h$ of type `Formalism.REAL.RdExt`, the theorem concludes `Formalism.REAL.RdLin`.

The proof fixes all data in `RdLin`: $n$, $\varepsilon$, functions $f,f'$, matrices $X,Y,g$, a real scalar $r$, and a complex scalar $c$, with `SmoothOnG ε f`, `SmoothOnG ε f'`, `inG ε X`, `inG ε Y`, and `inUJ ε g`. Using the smoothness hypotheses, choose local smooth extensions $F$ on an open neighbourhood $U$ of $g$ and $F'$ on an open neighbourhood $U'$ of $g$, agreeing with $f$ and $f'$ on the respective indefinite-unitary parts.

The proof establishes the three identities required by `RdLin`.

1. Additivity in the direction: by D6, $X+Y$ is `inG`. Apply the extension property $h$ to $X+Y$. Use the already obtained formula for $X$ and the analogous formula for $Y$, then use distributivity $g(X+Y)=gX+gY$ and additivity of the Fréchet derivative.

2. Real homogeneity in the direction: by D7, $(r:\mathbb C)X$ is `inG`. Apply $h$ to this scaled direction. The matrix identity $g((r:\mathbb C)X)=(r:\mathbb C)(gX)$ and real-linear homogeneity of the Fréchet derivative give the required equality with complex multiplication by $r$.

3. Additivity and scalar multiplication in the function variable: the function $x\mapsto F(x)+cF'(x)$ is smooth on $U\cap U'$ and agrees with $x\mapsto f(x)+c f'(x)$ on the indefinite-unitary part. Apply $h$ to this combined function. The Fréchet derivative of $F+cF'$ at $g$ is $\mathrm D F(g)+c\,\mathrm D F'(g)$; evaluating on $gX$ and using the formulas for $f$ and $f'$ gives the third identity.

Thus all three clauses of `RdLin` hold.

## D11. `Formalism.REAL.right_derivative_linear`

The theorem is exactly the proposition `Formalism.REAL.RdLin`.

The proof applies D10, `rdLin_of`, to D8, `right_derivative_extends`. Hence linearity of the right derivative follows from the extension formula.

## D12. `Formalism.REAL.signature_mul_signature_mul`

For an implicit natural number $n$, an explicit signature $\varepsilon$, and an explicit matrix $A\in M_n(\mathbb C)$,

$$
J_\varepsilon (J_\varepsilon A)=A.
$$

Equivalently, two left multiplications by $J_\varepsilon$ cancel.

The proof uses associativity to rewrite the left side as $(J_\varepsilon J_\varepsilon)A$, then uses the reference identity `Jm_mul_self` that $J_\varepsilon^2=1$, and finally simplifies the identity matrix multiplication.

## D13. `Formalism.REAL.cartan_involution_conjTranspose_mul`

For an implicit natural number $n$, an explicit signature $\varepsilon$, and an explicit matrix $Z\in M_n(\mathbb C)$,

$$
\bigl(J_\varepsilon Z^* J_\varepsilon\bigr)^*J_\varepsilon
=
J_\varepsilon Z.
$$

The proof expands the conjugate transpose of the product $J_\varepsilon Z^* J_\varepsilon$, uses the reference identity `Jm_conjTranspose` that $J_\varepsilon^*=J_\varepsilon$, uses involution $Z^{**}=Z$, and then uses associativity and $J_\varepsilon^2=1$ to cancel the two rightmost $J_\varepsilon$'s.

## D14. `Formalism.REAL.signature_mul_cartan_involution`

For an implicit natural number $n$, an explicit signature $\varepsilon$, and an explicit matrix $Z\in M_n(\mathbb C)$,

$$
J_\varepsilon\bigl(J_\varepsilon Z^* J_\varepsilon\bigr)
=
Z^* J_\varepsilon.
$$

The proof reassociates the left side as $(J_\varepsilon J_\varepsilon)Z^*J_\varepsilon$ and applies D12, `signature_mul_signature_mul`, to cancel the first two $J_\varepsilon$'s.

## D15. `Formalism.REAL.star_one_half`

In the complex numbers, the star operation is complex conjugation, and

$$
\operatorname{star}\left(\frac12\right)=\frac12.
$$

The proof is a direct simplification of the complex conjugate of the real number $1/2$.

## D16. `Formalism.REAL.star_one_div_two_I`

In the complex numbers,

$$
\operatorname{star}\left(\frac{1}{2i}\right)
=
-\frac{1}{2i}.
$$

The proof uses the fact that complex conjugation sends $i$ to $-i$, together with elementary simplification.

## D17. `Formalism.REAL.complex_parts_mem_lie_algebra_holds`

The theorem is exactly the proposition `Formalism.REAL.CpartMem`.

The proof fixes $n$, $\varepsilon$, and $Z\in M_n(\mathbb C)$, and proves the four assertions of `CpartMem` in order.

1. First, `inG ε (cpart1 ε Z)`. The proof unfolds `inG` and the definition of `cpart1`. It applies conjugate transpose to the scalar multiple and to the subtraction, distributes multiplication, and uses D13 in the form $(J_\varepsilon Z^*J_\varepsilon)^*J_\varepsilon=J_\varepsilon Z$, and D14 in the form $J_\varepsilon(J_\varepsilon Z^*J_\varepsilon)=Z^*J_\varepsilon$. The scalar coefficient $1/2$ is fixed by conjugation by D15. The resulting sum cancels.

2. Second, `inG ε (cpart2 ε Z)`. The proof unfolds `inG` and the definition of `cpart2`. It applies conjugate transpose to the scalar multiple and to the addition, distributes multiplication, and again uses D13 and D14. The scalar coefficient $1/(2i)$ changes sign under conjugation by D16. The resulting terms cancel by commutativity and addition of opposites.

3. Third, the decomposition

$$
Z=\operatorname{cpart1}_\varepsilon(Z)+i\,\operatorname{cpart2}_\varepsilon(Z).
$$

The proof substitutes the defining formulas for the two complex parts, uses the scalar identity $i\cdot\frac{1}{2i}=\frac12$, combines the scalar multiples, and cancels the two $J_\varepsilon Z^*J_\varepsilon$ terms. Elementary scalar arithmetic then gives $Z$.

4. Fourth, if `inG ε Z`, then

$$
\operatorname{cpart1}_\varepsilon(Z)=Z
\quad\text{and}\quad
\operatorname{cpart2}_\varepsilon(Z)=0.
$$

From `inG ε Z`, the proof derives

$$
J_\varepsilon Z^* J_\varepsilon=-Z
$$

using associativity and D12. Substituting this into the definitions of `cpart1` and `cpart2`, the first becomes $\frac12(Z-(-Z))=Z$, and the second becomes $\frac{1}{2i}(Z+(-Z))=0$, using elementary scalar arithmetic.

Thus all clauses of `CpartMem` hold.
