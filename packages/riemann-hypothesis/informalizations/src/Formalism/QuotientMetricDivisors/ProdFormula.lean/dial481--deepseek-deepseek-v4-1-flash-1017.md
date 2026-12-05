---
module: "src/Formalism/QuotientMetricDivisors/ProdFormula.lean"
declarations: ["Formalism.DivisionValues.DetCS", "Formalism.DivisionValues.IdxChange", "Formalism.DivisionValues.ValBasic", "Formalism.DivisionValues.GramChange", "Formalism.DivisionValues.ImageLcv", "Formalism.DivisionValues.JwGram", "Formalism.DivisionValues.FinsumConj", "Formalism.DivisionValues.LocBasisEx"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7b352093f75bdd049318f167e6bb00f70441d6b8df7f5ff38a0d550d4132f49d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 4, "verified": 8, "wrong": 0}
---

# Setting

This module is contained in the namespace `Formalism.DivisionValues` and in a `noncomputable section`. It opens `Module`, `NumberField`, and `IsDedekindDomain`, and uses the scoped notations of `Matrix` and `ComplexOrder`.

All declarations D1–D12 are definitions of closed constants of type `Prop`; none has explicit parameters. Every variable, typeclass assumption, and hypothesis is quantified inside the proposition. Whenever a declaration quantifies $K:\mathrm{Type}$, this means $K$ lies in `Type` (universe $0$), not in a higher universe.

Below, write $\mathfrak o_K$ for the ring of integers $\mathcal O_K$ of $K$, $\mathcal H_K$ for the height-one spectrum `HeightOneSpectrum (𝓞 K)`, and $\mathcal V_K$ for the set of infinite places `InfinitePlace K`. Also write

$$
v_w(a)=vw(w,a),\qquad \ell_w=lw(w),\qquad \operatorname{conjPl}(w)=\text{conjPl}(w).
$$

The symbols $vw,lw,lcv,gram,gramR,idx,jw,matLat,detRatio,IsLocBasis,IsCMSub,IsRatHerm$ are the prior definitions named in the reference material; their definitions are not repeated here. The notation $\sum^{f}_{w}$ denotes the finite-sum notation written in Lean as `∑ᶠ w, ...`; when a finite-support assertion is present, it says that the corresponding summand has finite support.

## D1. `Formalism.DivisionValues.ProdFormula`

`ProdFormula` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, `StarRing K`, and `IsTotallyComplex K`. For every $a\in K$ with $a\ne 0$, the set

$$
\{\,w\in\mathcal H_K \mid \ell_w\,v_w(a)\ne 0\,\}
$$

is finite, and

$$
\frac{2}{[K:\mathbb Q]}\sum_{v\in\mathcal V_K}\log\|v(a)\|
=
\sum^{f}_{w\in\mathcal H_K}\ell_w\,v_w(a),
$$

where $v(a)$ means `v.embedding a`, and $v_w(a)$ is cast to a real number in the product $\ell_w v_w(a)$.

## D2. `Formalism.DivisionValues.DetCS`

`DetCS` is the proposition asserting the following. For every $n,D\in\mathbb N$, every positive definite complex $n\times n$ matrix $H_c$, and all complex $D\times n$ matrices $A,B$,

$$
\left|\det(A H_c B^H)\right|^2
\le
\Re\bigl(\det(A H_c A^H)\bigr)\,
\Re\bigl(\det(B H_c B^H)\bigr).
$$

Here $B^H$ denotes conjugate transpose and $\Re$ denotes the real part of a complex number.

## D3. `Formalism.DivisionValues.LcvBasis`

`LcvBasis` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, `StarRing K`, and `IsTotallyComplex K`. Let $d\in\mathbb N$, let

$$
X:\mathcal V_K\to M_d(\mathbb C)
$$

have unit determinant at every $v\in\mathcal V_K$, let $L\le K^d$ be a submodule over $\mathfrak o_K$ satisfying `Submodule.IsLattice K L`, and let

$$
e:\operatorname{Fin}d\to K^d
$$

be $K$-linearly independent. Then the set

$$
\left\{\,w\in\mathcal H_K \mid
\ell_w\,\operatorname{idx}_w\!\left(\operatorname{span}_{\mathfrak o_K}(\operatorname{range}e),L\right)\ne 0
\,\right\}
$$

is finite, and

$$
\operatorname{lcv}_X(L)
=
\frac{2}{[K:\mathbb Q]}
\sum_{v\in\mathcal V_K}
\log\left(\Re\det \operatorname{gram}(X,v,e)\right)
+
2\sum^{f}_{w\in\mathcal H_K}
\ell_w\,
\operatorname{idx}_w\!\left(\operatorname{span}_{\mathfrak o_K}(\operatorname{range}e),L\right).
$$

The integer $\operatorname{idx}_w(\cdots)$ is cast to a real number in the finite sum.

## D4. `Formalism.DivisionValues.IdxChange`

`IdxChange` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, and `StarRing K`. Let $d\in\mathbb N$, let $L\le K^d$ be an $\mathfrak o_K$-submodule satisfying `Submodule.IsLattice K L`, and let $e:\operatorname{Fin}d\to K^d$ be $K$-linearly independent. For every $w\in\mathcal H_K$ and every matrix $\gamma\in M_d(K)$, if the family

$$
i\mapsto \sum_k \gamma_{k i}\,e_k
$$

satisfies `IsLocBasis L w`, then

$$
\operatorname{idx}_w\!\left(\operatorname{span}_{\mathfrak o_K}(\operatorname{range}e),L\right)
=
v_w(\det\gamma),
$$

and

$$
\operatorname{idx}_{\operatorname{conjPl}(w)}\!\left(\operatorname{span}_{\mathfrak o_K}(\operatorname{range}e),L\right)
=
v_{\operatorname{conjPl}(w)}(\det\gamma).
$$

## D5. `Formalism.DivisionValues.ValBasic`

`ValBasic` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, and `StarRing K`. For every $w\in\mathcal H_K$, all of the following hold:

1. For all nonzero $a,b\in K$,
   

$$
v_w(ab)=v_w(a)+v_w(b).
$$

2. For every $a\in K$,
   

$$
v_w(\operatorname{star} a)=v_{\operatorname{conjPl}(w)}(a).
$$

3. $\ell_{\operatorname{conjPl}(w)}=\ell_w$.
4. $\operatorname{conjPl}(\operatorname{conjPl}(w))=w$.
5. $v_w(1)=0$.
6. For every $a\in K$,
   

$$
v_w(a^{-1})=-v_w(a).
$$

7. For every $a\in\mathfrak o_K$, with $a$ coerced to $K$,
   

$$
0\le v_w(a).
$$

## D6. `Formalism.DivisionValues.GramChange`

`GramChange` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K` and `StarRing K`. For every $D,m\in\mathbb N$, every matrix $\Gamma\in M_D(K)$, every family $e:\operatorname{Fin}m\to K^D$, and every matrix $\gamma\in M_m(K)$,

$$
\operatorname{gramR}_\Gamma\!\left(i\mapsto \sum_k \gamma_{k i}\,e_k\right)
=
\operatorname{star}(\det\gamma)\cdot \det\gamma \cdot \operatorname{gramR}_\Gamma(e).
$$

## D7. `Formalism.DivisionValues.ImageLcv`

`ImageLcv` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, `StarRing K`, and `IsTotallyComplex K`. Let $d\in\mathbb N$, and let

$$
XS,XT:\mathcal V_K\to M_d(\mathbb C)
$$

have unit determinant at every infinite place. Let $\phi\in M_d(K)$ have unit determinant, and let $L\le K^d$ be an $\mathfrak o_K$-submodule satisfying `Submodule.IsLattice K L`. Then

$$
\operatorname{lcv}_{XT}(\operatorname{matLat}_\phi L)
=
\operatorname{lcv}_{XS}(L)
+
\frac{2}{[K:\mathbb Q]}
\sum_{v\in\mathcal V_K}
\log \operatorname{detRatio}(XS,XT,\phi,v).
$$

## D8. `Formalism.DivisionValues.IdxLcv`

`IdxLcv` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, `StarRing K`, and `IsTotallyComplex K`. Let $d\in\mathbb N$, and let

$$
X:\mathcal V_K\to M_d(\mathbb C)
$$

have unit determinant at every infinite place. Let $A,B\le K^d$ be $\mathfrak o_K$-submodules, both satisfying `Submodule.IsLattice K A` and `Submodule.IsLattice K B`. Then the set

$$
\{\,w\in\mathcal H_K \mid \ell_w\,\operatorname{idx}_w(A,B)\ne 0\,\}
$$

is finite, and

$$
\operatorname{lcv}_X(B)
=
\operatorname{lcv}_X(A)
+
2\sum^{f}_{w\in\mathcal H_K}
\ell_w\,\operatorname{idx}_w(A,B).
$$

The integer $\operatorname{idx}_w(A,B)$ is cast to a real number in the finite sum.

## D9. `Formalism.DivisionValues.RatHermLcv`

`RatHermLcv` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, `StarRing K`, and `IsTotallyComplex K`. Let $K_0\le K$ be a subfield such that `IsCMSub K0` holds. Let $d\in\mathbb N$, let $H\in M_d(K)$, and let

$$
X:\mathcal V_K\to M_d(\mathbb C)
$$

satisfy `IsRatHerm K0 H X`. For every $\mathfrak o_K$-submodule $T\le K^d$ satisfying `Submodule.IsLattice K T`, the set

$$
\{\,w\in\mathcal H_K \mid \ell_w\,\operatorname{jw}_w(H,T)\ne 0\,\}
$$

is finite, and

$$
\operatorname{lcv}_X(T)
=
-\sum^{f}_{w\in\mathcal H_K}
\ell_w\,\operatorname{jw}_w(H,T).
$$

The integer $\operatorname{jw}_w(H,T)$ is cast to a real number in the finite sum.

## D10. `Formalism.DivisionValues.JwGram`

`JwGram` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, `StarRing K`, and `IsTotallyComplex K`. Let $K_0\le K$ be a subfield such that `IsCMSub K0` holds. Let $d\in\mathbb N$, let $H\in M_d(K)$, and let

$$
X:\mathcal V_K\to M_d(\mathbb C)
$$

satisfy `IsRatHerm K0 H X`. Let $T\le K^d$ be an $\mathfrak o_K$-submodule satisfying `Submodule.IsLattice K T`. For every $w\in\mathcal H_K$ and every family

$$
f:\operatorname{Fin}d\to K^d,
$$

if `IsLocBasis T w f` holds, then

$$
\operatorname{jw}_w(H,T)
=
-v_w\bigl(\operatorname{gramR}_H(f)\bigr).
$$

## D11. `Formalism.DivisionValues.FinsumConj`

`FinsumConj` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, and `StarRing K`. For every function

$$
f:\mathcal H_K\to\mathbb R,
$$

one has

$$
\sum^{f}_{w\in\mathcal H_K} f(\operatorname{conjPl}(w))
=
\sum^{f}_{w\in\mathcal H_K} f(w).
$$

## D12. `Formalism.DivisionValues.LocBasisEx`

`LocBasisEx` is the proposition asserting the following. Let $K:\mathrm{Type}$ satisfy `Field K`, `NumberField K`, and `StarRing K`. For every $d\in\mathbb N$, every $\mathfrak o_K$-submodule $L\le K^d$ satisfying `Submodule.IsLattice K L`, and every $w\in\mathcal H_K$, there exists a family

$$
f:\operatorname{Fin}d\to K^d
$$

such that `IsLocBasis L w f` holds.
