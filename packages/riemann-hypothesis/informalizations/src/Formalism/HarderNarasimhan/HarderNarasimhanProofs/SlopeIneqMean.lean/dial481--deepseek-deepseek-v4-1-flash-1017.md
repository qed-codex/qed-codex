---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneqMean.lean"
declarations: ["Formalism.HN.slopeIneqMean_of", "Formalism.HN.slope_inequality_mean"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "32584f366bd303f06fdecb3a7e85c125524daed978da8154ee2cde0b4e9c6cfa", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 8, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable` section. It opens the namespaces `Module` and `NumberField`, and works inside the namespace `Formalism.HN`. Declarations D1–D8 are additionally in the subnamespace `Formalism.HN.PlaceOperatorNorms`; D9–D10 are in `Formalism.HN`.

In the subnamespace `PlaceOperatorNorms`, the ambient variables are types

$$
K,\ V,\ \iota,\ W,\ \kappa
$$

all lying in `Type` (universe $0$), with typeclass assumptions

$$
[Field\ K],\ [NumberField\ K],\ [StarRing\ K],
$$

$$
[AddCommGroup\ V],\ [Module\ K\ V],\ [Fintype\ \iota],\ [DecidableEq\ \iota],
$$

$$
[AddCommGroup\ W],\ [Module\ K\ W],\ [Fintype\ \kappa],\ [DecidableEq\ \kappa].
$$

Individual declarations use only the part of these assumptions that actually occurs in their statements; this is recorded below. Here `InfinitePlace K` means `NumberField.InfinitePlace K`, matrices are over $\mathbb C$, `Basis ι K V` is a $K$-basis of $V$, and $\mathfrak o_K$ denotes the ring of integers of $K$. The symbols `realize`, `fcoord`, `normAt`, `cnorm`, and `opNormAt` have the meanings from the reference material. All statements are mathematical propositions; the section is noncomputable.

D9 and D10 have no ambient type variables of their own; they are global propositions in `Formalism.HN`.

---

## D1. `Formalism.HN.PlaceOperatorNorms.realize_apply0`

Let $K,V,\iota$ satisfy

$$
[Field\ K],\ [NumberField\ K],\ [StarRing\ K],\ [AddCommGroup\ V],\ [Module\ K\ V],\ [Fintype\ \iota],\ [DecidableEq\ \iota].
$$

Let $b$ be a $K$-basis of $V$ indexed by $\iota$, let

$$
X : \operatorname{InfinitePlace}(K)\to \operatorname{Matrix}_{\iota,\iota}(\mathbb C),
$$

let $x\in V$, let $v$ be an infinite place of $K$, and let $i\in\iota$. Then

$$
\bigl(\operatorname{realize}(b,X)(x)\bigr)(v,i,0)
=
\operatorname{Re}\bigl(\operatorname{fcoord}(b,X,v,x)(i)\bigr).
$$

Here the left side is the coordinate of the Euclidean-space vector `realize b X x` at the triple $(v,i,0)$, where $0$ is the first element of `Fin 2`.

The proof unfolds the definitions of `realize` and `realizeRaw`. The map `realize` is the $L^2$-equivalence applied to the raw coordinate map, and `realizeRaw` uses the real part of the complex coordinate when the `Fin 2` coordinate is $0$. Simplification gives the stated equality.

---

## D2. `Formalism.HN.PlaceOperatorNorms.realize_apply1`

With the same assumptions and parameters as D1, but with $1$ the second element of `Fin 2`,

$$
\bigl(\operatorname{realize}(b,X)(x)\bigr)(v,i,1)
=
\operatorname{Im}\bigl(\operatorname{fcoord}(b,X,v,x)(i)\bigr).
$$

The proof is the same unfolding of `realize` and `realizeRaw`: at the second `Fin 2` coordinate, `realizeRaw` takes the imaginary part of the complex coordinate.

---

## D3. `Formalism.HN.PlaceOperatorNorms.norm_sq_realize`

Let $K,V,\iota$ satisfy

$$
[Field\ K],\ [NumberField\ K],\ [StarRing\ K],\ [AddCommGroup\ V],\ [Module\ K\ V],\ [Fintype\ \iota],\ [DecidableEq\ \iota].
$$

Let $b$ be a $K$-basis of $V$, let $X$ be as above, and let $x\in V$. Then

$$
\left\|\operatorname{realize}(b,X)(x)\right\|^2
=
\sum_{v\in\operatorname{InfinitePlace}(K)}
\operatorname{normAt}(b,X,v,x)^2 .
$$

The proof uses the Euclidean-space norm formula as the square root of a sum of squares, squares both sides using nonnegativity, and rewrites `normAt` as `cnorm` of `fcoord`. The sum over $v$ and $\iota$ is split as a product sum. For each $v$, the `Fin 2` sum is expanded into the two coordinates; D1 and D2 identify those coordinates with the real and imaginary parts of `fcoord`. The identity

$$
(\operatorname{Re} z)^2+(\operatorname{Im} z)^2=\|z\|^2
$$

then gives the result after a ring simplification.

---

## D4. `Formalism.HN.PlaceOperatorNorms.cnorm_eq`

Let $\kappa$ be a type with a `Fintype` instance, and let $u:\kappa\to\mathbb C$. Then

$$
\operatorname{cnorm}(u)
=
\left\|\operatorname{WithLp.toLp}(2,u)\right\|,
$$

where the norm on the right is taken in the Euclidean space `EuclideanSpace ℂ κ`. The proof unfolds `cnorm` and the Euclidean-space norm formula; both sides are the square root of $\sum_i \|u_i\|^2$.

---

## D5. `Formalism.HN.PlaceOperatorNorms.fcoord_map`

Let $K,V,\iota,W,\kappa$ satisfy

$$
[Field\ K],\ [AddCommGroup\ V],\ [Module\ K\ V],\ [Fintype\ \iota],\ [DecidableEq\ \iota],
$$

$$
[AddCommGroup\ W],\ [Module\ K\ W],\ [Fintype\ \kappa],\ [DecidableEq\ \kappa].
$$

Let $b$ be a basis of $V$, $b'$ a basis of $W$,

$$
X:\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}_{\iota,\iota}(\mathbb C),\qquad
X':\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}_{\kappa,\kappa}(\mathbb C),
$$

let

$$
h_X:\forall v,\ \operatorname{IsUnit}\bigl((X v).\det\bigr),
$$

let $v$ be an infinite place, let $\varphi:V\to W$ be $K$-linear, and let $x\in V$. Then

$$
\operatorname{fcoord}(b',X',v,\varphi(x))
=
\left((X'_v)^{-1}\cdot
\bigl(\operatorname{Mat}_{b,b'}(\varphi)\text{ with entries embedded by }v\bigr)
\cdot X_v\right)
\cdot
\operatorname{fcoord}(b,X,v,x).
$$

Here $\operatorname{Mat}_{b,b'}(\varphi)$ is the matrix of $\varphi$ with respect to $b,b'$, with entries mapped to $\mathbb C$ by the embedding $v$, and the final dot is matrix-vector multiplication. The equality is in $\kappa\to\mathbb C$.

The proof first shows the coordinate identity

$$
\operatorname{vecAt}(b',v,\varphi(x))
=
\bigl(\operatorname{Mat}_{b,b'}(\varphi)\text{ embedded by }v\bigr)
\cdot
\operatorname{vecAt}(b,v,x),
$$

using the matrix representation of $\varphi$ and the linearity of the embedding. Substituting this into the definition of `fcoord`, and using that $X_v$ is invertible by the hypothesis $h_X$, gives $(X_v)^{-1}X_v=I$ and hence the stated formula.

---

## D6. `Formalism.HN.PlaceOperatorNorms.normAt_map_le`

With the same type assumptions and parameters as D5, plus

$$
h_X:\forall v,\ \operatorname{IsUnit}\bigl((X v).\det\bigr),
$$

let $v$ be an infinite place, $\varphi:V\to W$ $K$-linear, and $x\in V$. Then

$$
\operatorname{normAt}(b',X',v,\varphi(x))
\le
\operatorname{opNormAt}(b,X,b',X',v,\varphi)\,
\operatorname{normAt}(b,X,v,x).
$$

The proof rewrites `normAt` as `cnorm` of `fcoord` and applies D5 to express the left-hand `fcoord` as the matrix

$$
(X'_v)^{-1}\operatorname{Mat}_{b,b'}(\varphi)X_v
$$

acting on `fcoord` of $x$. By D4, `cnorm` is the Euclidean norm. The definition of `opNormAt` is precisely the operator norm of the continuous linear map associated to this matrix, so the operator-norm inequality

$$
\|Au\|\le \|A\|\,\|u\|
$$

gives the result.

---

## D7. `Formalism.HN.PlaceOperatorNorms.opNormAt_smul`

Let $K,V,\iota,W,\kappa$ satisfy

$$
[Field\ K],\ [AddCommGroup\ V],\ [Module\ K\ V],\ [Fintype\ \iota],\ [DecidableEq\ \iota],
$$

$$
[AddCommGroup\ W],\ [Module\ K\ W],\ [Fintype\ \kappa],\ [DecidableEq\ \kappa].
$$

Let $b,X,b',X'$ be as above, let

$$
h_{X'}:\forall v,\ \operatorname{IsUnit}\bigl((X' v).\det\bigr),
$$

let $c:\operatorname{InfinitePlace}(K)\to\mathbb R$ satisfy $c(v)>0$ for every $v$, let $v$ be an infinite place, and let $\varphi:V\to W$ be $K$-linear. Then

$$
\operatorname{opNormAt}\bigl(b,X,b',(c\cdot X'),v,\varphi\bigr)
=
(c(v))^{-1}\,
\operatorname{opNormAt}(b,X,b',X',v,\varphi),
$$

where the scalar multiplication on $X'$ is by the complex number $c(v)\in\mathbb C$, and the inverse on the right is the real inverse of the positive number $c(v)$.

The proof uses that $(c(v)X'_v)^{-1}=c(v)^{-1}(X'_v)^{-1}$. In the matrix expression defining `opNormAt`, this pulls out a scalar factor $c(v)^{-1}$. The operator norm of a scalar multiple of a continuous linear map is the absolute value of the scalar times the original norm, and positivity of $c(v)$ makes that absolute value equal to $c(v)^{-1}$.

---

## D8. `Formalism.HN.PlaceOperatorNorms.opNormAt_pos`

With the same type assumptions as D7, let $b,X,b',X'$ be as above, assume

$$
h_X:\forall v,\ \operatorname{IsUnit}\bigl((X v).\det\bigr),\qquad
h_{X'}:\forall v,\ \operatorname{IsUnit}\bigl((X' v).\det\bigr),
$$

let $v$ be an infinite place, let $\varphi:V\to W$ be $K$-linear, and assume $\varphi\ne 0$. Then

$$
0<\operatorname{opNormAt}(b,X,b',X',v,\varphi).
$$

The proof rewrites positivity of the norm as nonvanishing of the associated continuous linear map. If the norm were zero, the continuous linear map, and hence the matrix

$$
(X'_v)^{-1}\operatorname{Mat}_{b,b'}(\varphi)X_v,
$$

would be zero. Multiplying on the left by $X'_v$ and on the right by $X_v$, using invertibility from $h_X$ and $h_{X'}$, gives that the embedded matrix of $\varphi$ is zero. Since the complex embedding is injective on entries, the matrix of $\varphi$ is zero; injectivity of the matrix representation then gives $\varphi=0$, contradicting the hypothesis.

---

## D9. `Formalism.HN.slopeIneqMean_of`

This theorem has three explicit hypotheses:

$$
h_1:\operatorname{Twist},\qquad
h_2:\operatorname{PlLat},\qquad
h_3:\operatorname{SlopeIneq}_{\{0,0,0,0,0\}},
$$

where the subscript means that all five universe parameters of `Formalism.HN.SlopeIneq` are specialized to universe $0$. The conclusion is

$$
\operatorname{SlopeIneqMean}.
$$

Thus, from a proof of `Twist`, a proof of `PlLat`, and the abstract slope inequality `SlopeIneq` at universe level $0$, one obtains the full `SlopeIneqMean` proposition.

The proof proceeds as follows.

1. To prove `SlopeIneqMean`, one takes arbitrary data $K,V,\iota,W,\kappa$, bases $b,b'$, matrices $X,X'$, determinant-unit hypotheses $h_X,h_{X'}$, a $K$-linear map $\varphi:V\to W$, an $\mathfrak o_K$-submodule $A\subseteq V$, and hypotheses $A$ is finitely generated and $A$ maps to a nonzero submodule under $\varphi$.

2. Since $A$ maps to a nonzero submodule, $\varphi\ne0$. D8 then gives

$$
0<\operatorname{opNormAt}(b,X,b',X',v,\varphi)
$$

for every infinite place $v$.

3. Set

$$
s=\frac{\operatorname{htMap}(b,X,b',X',\varphi)}{2}.
$$

Expanding `htMap` as

$$
\frac1{n_{\mathrm{Pl}}(K)}\sum_v \log\bigl(\operatorname{opNormAt}(\dots,v,\varphi)^2\bigr)
=
\frac2{n_{\mathrm{Pl}}(K)}\sum_v \log\bigl(\operatorname{opNormAt}(\dots,v,\varphi)\bigr),
$$

one obtains

$$
s=\frac1{n_{\mathrm{Pl}}(K)}\sum_v \log\bigl(\operatorname{opNormAt}(\dots,v,\varphi)\bigr).
$$

4. Define

$$
c(v)=\operatorname{opNormAt}(b,X,b',X',v,\varphi)\,e^{-s}.
$$

Then $c(v)>0$ for all $v$, and

$$
\frac1{n_{\mathrm{Pl}}(K)}\sum_v \log c(v)=0.
$$

5. Let $X''$ be the scaled family $X''(v)=c(v)X'(v)$. The determinants of $X''(v)$ are still units. By the `Twist` hypothesis $h_1$, with the average logarithmic shift equal to $0$, the `muMax` and `muMin` functions for `realize b' X''` agree with those for `realize b' X'` on every nonzero finitely generated submodule of $W$.

6. D7 gives

$$
\operatorname{opNormAt}(b,X,b',X'',v,\varphi)=e^s.
$$

Using D6, for every $x\in V$ and every $v$,

$$
\operatorname{normAt}(b',X'',v,\varphi(x))
\le
e^s\,\operatorname{normAt}(b,X,v,x).
$$

Squaring and summing over $v$, then applying D3 to both sides, yields

$$
\|\operatorname{realize}(b',X'')(\varphi(x))\|
\le
e^s\,\|\operatorname{realize}(b,X)(x)\|.
$$

7. Use the `PlLat` hypothesis $h_2$ to know that $A$ is a lattice for `realize b X`, and that any finitely generated submodule $M\subseteq W$ is a lattice for `realize b' X''`.

8. For any finitely generated $M\subseteq W$ with

$$
A.\operatorname{map}(\varphi)\le M,
$$

let $\psi:A\to M$ be the restriction of $\varphi$ to $A$, with codomain $M$. It is nonzero because $A.\operatorname{map}(\varphi)\ne\bot$, and its range mapped into $M$ is exactly $A.\operatorname{map}(\varphi)$. Apply the abstract `SlopeIneq` hypothesis $h_3$ to $\psi$ with constant $C=e^s$. This gives, for nonzero $\psi$,

$$
\operatorname{muMin}(\operatorname{realize} b X,A)-s
\le
\operatorname{muMin}(\operatorname{realize} b' X'',A.\operatorname{map}(\varphi)),
$$

and

$$
\operatorname{muMin}(\operatorname{realize} b X,A)
\le
\operatorname{muMax}(\operatorname{realize} b' X'',M)+s.
$$

If $\psi$ is injective, equivalently if $\varphi$ is injective on $A$, it also gives

$$
\operatorname{muMax}(\operatorname{realize} b X,A)
\le
\operatorname{muMax}(\operatorname{realize} b' X'',M)+s.
$$

9. Replace `X''` by `X'` using the twist equality from step 5 for the nonzero finitely generated submodules $A.\operatorname{map}(\varphi)$ and $B$. Then convert from `muMin`, `muMax`, and `htMap` to `muMinDef`, `muMaxDef` using

$$
\operatorname{muMinDef}=2\operatorname{muMin}-\log2+\frac{\log\operatorname{disc}(K)}{\operatorname{finrank}_{\mathbb Q}K},
$$

and the analogous formula for `muMaxDef`. Since `htMap` equals $2s$, the two required inequalities of `SlopeIneqMean` follow.

---

## D10. `Formalism.HN.slope_inequality_mean`

The theorem states

$$
\operatorname{SlopeIneqMean}.
$$

It is proved by applying D9. The three hypotheses of D9 are supplied as follows:

- $h_1:\operatorname{Twist}$ is obtained from `Formalism.HN.twist_of`, applied to
  `Formalism.HN.rescale_covolume_formula` (which gives `RescaleCovol`),
  `Formalism.HN.place_lattice_structure` (which gives `PlLat`), and a proof of `ShiftInvariance`.
- The required `ShiftInvariance` is obtained from `Formalism.HN.shiftInvariance_of`, applied to two copies of `Formalism.HN.slope_characterization` (each giving `MuChar`) and `Formalism.HN.polygon_slopes_characterization` (giving `HNSlopes`).
- $h_2:\operatorname{PlLat}$ is `Formalism.HN.place_lattice_structure`.
- $h_3:\operatorname{SlopeIneq}_{\{0,0,0,0,0\}}$ is `Formalism.HN.slope_inequality_general`, specialized to universe level $0$.

Applying D9 with these three inputs yields `SlopeIneqMean`.
