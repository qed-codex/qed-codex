---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Heckecomm.lean"
declarations: ["Formalism.UG.P.heckecomm_theta_one", "Formalism.UG.P.heckecomm_theta_inv", "Formalism.UG.P.heckecomm_tr", "Formalism.UG.P.heckecomm_tr_val", "Formalism.UG.P.heckecomm_tr_mul", "Formalism.UG.P.heckecomm_tr_tr", "Formalism.UG.P.hecke_algebra_GL_comm_of_cartan"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1fb383c8f5bf395fca47a980cdbd1f2a4bd208e3fd7a38b0e2ef787e5c81c806", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 4, "verified": 7, "wrong": 0}
---

# Setting

This module is a noncomputable section. It lies in the namespace `Formalism.UG.P`, opens `NumberField`, `IsDedekindDomain`, and `Formalism.UG`, and uses declarations from the `Formalism.UG` namespace without qualification. All type parameters occurring in the listed declarations are in Lean’s `Type` (universe 0), not in an arbitrary universe.

We use the following notation. For a group $G$, $K\le G$, and $y\in G/K$, write $y.\mathrm{out}$ for the chosen representative of the coset $y$. A function $f:G\to k$ is $K$-bi-invariant when $f(a g b)=f(g)$ for all $a,b\in K$ and $g\in G$; this is the predicate `Formalism.UG.IsBiInv K f`. The convolution operation is `Formalism.UG.conv K`. For a commutative ring $R$, $GL_n(R)$ denotes the group of units of $n\times n$ matrices over $R$. The subgroup `Formalism.UG.GLint (Fin n) O` consists of the matrices in $GL_n(L)$ coming from $GL_n(O)$ under the coefficient inclusion $O\hookrightarrow L$. For a number field $F$, $\mathcal O_F$ denotes its ring of integers, $v$ a height-one spectrum of $\mathcal O_F$, $v.\mathrm{adicCompletion}(F)$ the corresponding adic completion, and `Formalism.UG.Ov F v` the relevant subring of integral elements.

## D1. `Formalism.UG.P.heckecomm_theta_one`

Let $G$ be a group and let $\theta:G\to G$ be an anti-multiplicative map, meaning

$$
\theta(xy)=\theta(y)\theta(x)
$$

for all $x,y\in G$. Then

$$
\theta(1)=1.
$$

Proof: apply the anti-multiplicativity to $1,1$. This gives $\theta(1)=\theta(1)\theta(1)$. Also $\theta(1)=\theta(1)\cdot 1$. Thus $\theta(1)\theta(1)=\theta(1)\cdot 1$, and left cancellation in the group gives $\theta(1)=1$.

## D2. `Formalism.UG.P.heckecomm_theta_inv`

Let $G$ be a group, $\theta:G\to G$ anti-multiplicative as in D1, and let $x\in G$. Then

$$
\theta(x^{-1})=(\theta x)^{-1}.
$$

Proof: use anti-multiplicativity on $x$ and $x^{-1}$:

$$
\theta(x^{-1})\theta(x)=\theta(xx^{-1})=\theta(1).
$$

By D1, $\theta(1)=1$. Hence $\theta(x^{-1})$ is a left inverse of $\theta(x)$, so it equals $(\theta x)^{-1}$.

## D3. `Formalism.UG.P.heckecomm_coset_inv`

Let $G$ be a group, $K\le G$, and $\theta:G\to G$. Assume:

1. $\theta$ is anti-multiplicative: $\theta(xy)=\theta(y)\theta(x)$ for all $x,y\in G$;
2. $\theta$ is involutive: $\theta(\theta x)=x$ for all $x\in G$;
3. $\theta$ maps $K$ into $K$: if $x\in K$, then $\theta x\in K$.

Let $h\in G$ and $y\in G/K$. Then, in $G/K$,

$$
\operatorname{class}\!\left(
\theta(h)\,
\left(
\theta\!\left(
\operatorname{out}\!\left(
\operatorname{class}\!\left(h\,(\theta(\operatorname{out} y))^{-1}\right)
\right)
\right)
\right)^{-1}
\right)
= y.
$$

Equivalently, if $q$ is the chosen representative of the coset of $h(\theta(\operatorname{out} y))^{-1}$, then the coset of $\theta(h)(\theta q)^{-1}$ is $y$.

Proof: choose $c\in K$ such that

$$
q=h(\theta(\operatorname{out} y))^{-1}c.
$$

Rewrite the desired coset equality using this representative and the quotient equality criterion. Use anti-multiplicativity, the inverse formula from D2, and involution to simplify. The remaining membership condition is exactly $\theta(c)\in K$, which follows from the hypothesis that $\theta$ preserves $K$. A final group calculation finishes the proof.

## D4. `Formalism.UG.P.heckecomm_gelfand`

Let $G$ be a group, $k$ a commutative ring, $K\le G$, and $\theta:G\to G$. Assume:

1. $\theta$ is anti-multiplicative: $\theta(xy)=\theta(y)\theta(x)$ for all $x,y\in G$;
2. $\theta$ is involutive: $\theta(\theta x)=x$ for all $x\in G$;
3. $\theta$ maps $K$ into $K$;
4. for every $g\in G$, there exist $a,b\in K$ such that
   

$$
\theta(g)=a\,g\,b.
$$

Let $f_1,f_2:G\to k$. If $f_1$ and $f_2$ are $K$-bi-invariant, then

$$
\operatorname{conv}_K(f_1,f_2)
=
\operatorname{conv}_K(f_2,f_1)
$$

as functions $G\to k$. Here $\operatorname{conv}_K$ is the reference convolution `Formalism.UG.conv K`.

Proof: first show that every $K$-bi-invariant function $f:G\to k$ satisfies $f(\theta x)=f(x)$. Indeed, by the double-coset hypothesis write $\theta x=a x b$ with $a,b\in K$, and use bi-invariance.

Next, the reference result `Formalism.UG.P.conv_biInv` says that the convolution of two $K$-bi-invariant functions is again $K$-bi-invariant. Fix $g\in G$. Applying the previous paragraph to the convolution rewrites the left-hand side at $g$ as the same convolution evaluated at $\theta(g)$.

Define a map on cosets

$$
e(y)=\operatorname{class}\!\left(g\,(\theta(\operatorname{out} y))^{-1}\right),
\qquad y\in G/K.
$$

Its proposed inverse is

$$
e^{-1}(y)=\operatorname{class}\!\left(\theta(g)\,(\theta(\operatorname{out} y))^{-1}\right).
$$

D3, applied first with $h=g$ and then with $h=\theta(g)$ together with involution, proves that these two maps are inverse bijections of $G/K$.

Reindex the sum defining $\operatorname{conv}_K(f_2,f_1)$ along this coset equivalence $e$. For each coset $y$, choose $c\in K$ representing the chosen representative of $e(y)$:

$$
\operatorname{out}(e(y))=g(\theta(\operatorname{out} y))^{-1}c.
$$

Using the bi-invariance of $f_1$ and $f_2$, the identity $f(\theta x)=f(x)$, anti-multiplicativity, involution, and D2, the corresponding summands agree. Therefore the two finite sums are equal for every $g$, giving equality of functions.

## D5. `Formalism.UG.P.heckecomm_tr`

Let $R$ be a commutative ring and $n$ a natural number. The definition is a function

$$
\operatorname{heckecomm\_tr}: GL_n(R)\to GL_n(R).
$$

For $g\in GL_n(R)$, the element $\operatorname{heckecomm\_tr}(g)$ is the unit of the matrix ring whose underlying matrix is the transpose

$$
(g)^T
$$

of the underlying matrix of $g$. Its inverse component is declared to be the transpose of the underlying matrix of $g^{-1}$, namely $(g^{-1})^T$. This gives a unit because transpose reverses multiplication:

$$
g^T (g^{-1})^T=(g^{-1}g)^T=1^T=1,
\qquad
(g^{-1})^T g^T=(g g^{-1})^T=1^T=1.
$$

The parameters $R$ and $n$ are implicit; the argument $g$ is explicit.

## D6. `Formalism.UG.P.heckecomm_tr_val`

Let $R$ be a commutative ring, $n$ a natural number, and $g\in GL_n(R)$. The underlying matrix of $\operatorname{heckecomm\_tr}(g)$ is exactly

$$
(g)^T.
$$

This is true by definitional equality.

## D7. `Formalism.UG.P.heckecomm_tr_mul`

Let $R$ be a commutative ring, $n$ a natural number, and $x,y\in GL_n(R)$. Then

$$
\operatorname{heckecomm\_tr}(xy)
=
\operatorname{heckecomm\_tr}(y)\operatorname{heckecomm\_tr}(x).
$$

Thus the map is anti-multiplicative.

Proof: compare the two sides as units of the matrix ring. It suffices to compare their underlying matrices. By D6, the underlying matrix of the left side is $(xy)^T$. By D6 and the multiplication rule in $GL_n(R)$, the underlying matrix of the right side is $y^T x^T$. These are equal by the standard identity $(xy)^T=y^T x^T$.

## D8. `Formalism.UG.P.heckecomm_tr_tr`

Let $R$ be a commutative ring, $n$ a natural number, and $x\in GL_n(R)$. Then

$$
\operatorname{heckecomm\_tr}(\operatorname{heckecomm\_tr}(x))=x.
$$

Thus the transpose map is an involution on $GL_n(R)$.

Proof: compare underlying matrices using D6. The underlying matrix of the double transpose is $(x^T)^T=x^T{}^T=x$.

## D9. `Formalism.UG.P.heckecomm_tr_mem`

Let $L$ be a field, $O\subseteq L$ a subring, $n$ a natural number, and $x\in GL_n(L)$. If

$$
x\in \operatorname{GLint}_n(O),
$$

then

$$
\operatorname{heckecomm\_tr}(x)\in \operatorname{GLint}_n(O).
$$

In other words, transposition preserves the subgroup of integral matrices.

Proof: since $x\in \operatorname{GLint}_n(O)$, choose $h\in GL_n(O)$ whose image under the coefficient inclusion $O\hookrightarrow L$ is $x$. Then $\operatorname{heckecomm\_tr}(h)\in GL_n(O)$, because transposition of an $O$-integral matrix is again $O$-integral. Its image under the coefficient inclusion is the transpose of the image of $h$, namely $\operatorname{heckecomm\_tr}(x)$. Hence $\operatorname{heckecomm\_tr}(x)$ lies in the image of $GL_n(O)$, which is exactly $\operatorname{GLint}_n(O)$.

## D10. `Formalism.UG.P.heckecomm_tr_dc`

Assume `Formalism.UG.CartanDecomp`. Let $F$ be a number field, $v$ a height-one spectrum of $\mathcal O_F$, $n$ a natural number, and

$$
g\in GL_n\bigl(v.\mathrm{adicCompletion}(F)\bigr).
$$

Then there exist

$$
a,b\in \operatorname{GLint}_n(\operatorname{Ov} F v)
$$

such that, after coercing $a$ and $b$ to $GL_n(v.\mathrm{adicCompletion}(F))$,

$$
\operatorname{heckecomm\_tr}(g)=a\,g\,b.
$$

Thus every transpose $g^T$ lies in the double coset $K g K$, where $K=\operatorname{GLint}_n(\operatorname{Ov} F v)$.

Proof: choose a uniformizer $\pi$ at $v$, using the reference result `v.valuation_exists_uniformizer F`. One checks that $\pi$ lies in $\operatorname{Ov} F v$ and satisfies `Formalism.UG.IsUnifV F v π`.

Apply the Cartan decomposition hypothesis to $g$ with this uniformizer. This gives an antitone exponent vector $r:\operatorname{Fin} n\to\mathbb Z$ and matrices $k_1,k_2\in\operatorname{GLint}_n(\operatorname{Ov} F v)$ such that

$$
g=k_1 D k_2,
$$

where $D$ is the diagonal matrix with diagonal entries $\pi^{r_i}$. Equivalently, set

$$
D=k_1^{-1}g k_2^{-1};
$$

then $D$ is that diagonal matrix. Since $D$ is diagonal, it is equal to its transpose, so by D5–D6,

$$
\operatorname{heckecomm\_tr}(D)=D.
$$

Using anti-multiplicativity from D7 and involution from D8,

$$
\operatorname{heckecomm\_tr}(g)
=
\operatorname{heckecomm\_tr}(k_1Dk_2)
=
\operatorname{heckecomm\_tr}(k_2)\operatorname{heckecomm\_tr}(D)\operatorname{heckecomm\_tr}(k_1)
=
\operatorname{heckecomm\_tr}(k_2)\,D\,\operatorname{heckecomm\_tr}(k_1).
$$

Substitute $D=k_1^{-1}g k_2^{-1}$:

$$
\operatorname{heckecomm\_tr}(g)
=
\bigl(\operatorname{heckecomm\_tr}(k_2)k_1^{-1}\bigr)
\,
g
\,
\bigl(k_2^{-1}\operatorname{heckecomm\_tr}(k_1)\bigr).
$$

By D9, $\operatorname{heckecomm\_tr}(k_1)$ and $\operatorname{heckecomm\_tr}(k_2)$ lie in $\operatorname{GLint}_n(\operatorname{Ov} F v)$. Since this is a subgroup, the two bracketed factors also lie in it. These are the required $a$ and $b$.

## D11. `Formalism.UG.P.hecke_algebra_GL_comm_of_cartan`

Assume `Formalism.UG.CartanDecomp`. Then `Formalism.UG.HeckeCommGL` holds.

Explicitly, `Formalism.UG.HeckeCommGL` asserts the following. For every number field $F$, every height-one spectrum $v$ of $\mathcal O_F$, every natural number $n$, every commutative ring $k$, and every pair of elements $f_1,f_2$ of the Hecke $k$-module

$$
\operatorname{Hecke}\bigl(k,\operatorname{GLint}_n(\operatorname{Ov} F v)\bigr),
$$

one has

$$
\operatorname{conv}_{K}(f_1,f_2)
=
\operatorname{conv}_{K}(f_2,f_1),
$$

where $K=\operatorname{GLint}_n(\operatorname{Ov} F v)$.

Proof: take arbitrary $F,v,n,k,f_1,f_2$ as above, with $f_1,f_2\in\operatorname{Hecke}(k,K)$. Membership in the Hecke module gives in particular that $f_1$ and $f_2$ are $K$-bi-invariant.

Apply D4 with

$$
G=GL_n\bigl(v.\mathrm{adicCompletion}(F)\bigr),\qquad
K=\operatorname{GLint}_n(\operatorname{Ov} F v),\qquad
\theta=\operatorname{heckecomm\_tr}.
$$

The hypotheses of D4 are supplied as follows:

1. anti-multiplicativity of $\theta$ is D7;
2. involutivity of $\theta$ is D8;
3. preservation of $K$ by $\theta$ is D9;
4. the double-coset condition $\forall g,\exists a,b\in K,\ \theta(g)=a g b$ is exactly D10, using the assumed Cartan decomposition.

D4 then gives $\operatorname{conv}_K(f_1,f_2)=\operatorname{conv}_K(f_2,f_1)$. Since the data were arbitrary, this proves `Formalism.UG.HeckeCommGL`.
