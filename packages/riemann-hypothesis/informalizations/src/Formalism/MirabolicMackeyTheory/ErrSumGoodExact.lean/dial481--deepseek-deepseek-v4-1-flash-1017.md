---
module: "src/Formalism/MirabolicMackeyTheory/ErrSumGoodExact.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.ErrSumGoodExact", "Formalism.EigenvalueLevelCeiling.OnSumExact", "Formalism.EigenvalueLevelCeiling.AbsorbOnExact", "Formalism.EigenvalueLevelCeiling.LeadExact"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c00f067333a8ffb6a4380f7b9279dd2d78a32687efb9f48ffa7aa05400991e60", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module lies in a noncomputable section and in the namespace `Formalism.EigenvalueLevelCeiling`. It opens the namespaces `Module`, `NumberField`, `IsDedekindDomain`, and `Formalism.DivisionValues`. There are no ambient variables or assumptions outside the four declarations below.

For a number field $K$, $\mathcal O_K$ denotes its ring of integers, and $\operatorname{HeightOneSpectrum}(\mathcal O_K)$ denotes the type of height-one prime spectra. The declarations refer to the already-defined notions `DepthSums`, `errGood`, `plc`, `lw`, and `ramw` from the reference material. All logarithms are real logarithms. The only type-universe restriction occurs in D2: the number field $K$ is a type in `Type` (i.e. `Type 0`), not a universe-polymorphic variable.

All four declarations are definitions of propositions. They have no explicit parameters; every variable described below is universally quantified inside the proposition. Since they are definitions rather than theorems, there is no proof to describe.

---

## D1. `Formalism.EigenvalueLevelCeiling.ErrSumGoodExact`

This defines the proposition that, for every finite set $PI$ of natural numbers all of whose elements are prime, and for all real numbers

$$
Y,\ \mathrm{X2},\ \mathrm{A1},\ \mathrm{A2},\ \mathrm{kw},\ T,\ \mathrm{Cth},\ \mathrm{Cadd}
$$

and all functions $\theta,\alpha:\mathbb N\to\mathbb R$, if

$$
1<Y,\quad 0<\mathrm{X2},\quad 0\le \mathrm{A1},\quad 0\le \mathrm{A2},\quad 0\le \mathrm{kw},\quad 0\le T,
$$

$$
\forall p,\ 0\le \theta(p),\qquad \forall p,\ 0\le \alpha(p),
$$

and the proposition

$$
\operatorname{DepthSums}(T,\mathrm{Cth},\mathrm{Cadd},\theta,\alpha)
$$

holds, then

$$
\sum_{p\in PI} \log(p)\cdot \operatorname{errGood}(Y,\mathrm{X2},\mathrm{A1},\mathrm{A2},\mathrm{kw},T,\theta,\alpha,p)
\le
2\left(\mathrm{A1}\log Y+\mathrm{kw}\,\mathrm{Cth}+\mathrm{Cadd}
+\frac{2.04\,\mathrm{A2}}{\mathrm{X2}}+\log(4)\,Y\right).
$$

Here $p$ ranges over natural numbers and is cast to a real number inside $\log p$. The sum is a finite sum over $PI$.

This definition uses `DepthSums` and `errGood` from the reference material and no other earlier results. It has no proof.

---

## D2. `Formalism.EigenvalueLevelCeiling.OnSumExact`

This defines the following proposition. Let $K$ be a type in `Type` with the structure of a field, a number field, and a star ring. Let

$$
S\subseteq \operatorname{HeightOneSpectrum}(\mathcal O_K)
$$

be a finite set, let $Bad\subseteq\mathbb N$ be a finite set, and let $eb:\mathbb N\to\mathbb R$. Assume

$$
\forall p,\ 0\le eb(p).
$$

Next let

$$
Y,\ \mathrm{X2},\ \mathrm{A1},\ \mathrm{A2},\ \mathrm{kw},\ T,\ \mathrm{Cth},\ \mathrm{Cadd}
$$

be real numbers and let $\theta,\alpha:\mathbb N\to\mathbb R$. Assume

$$
1<Y,\quad 0<\mathrm{X2},\quad 0\le \mathrm{A1},\quad 0\le \mathrm{A2},\quad 0\le \mathrm{kw},\quad 0\le T,
$$

$$
\forall p,\ 0\le \theta(p),\qquad \forall p,\ 0\le \alpha(p),
$$

and

$$
\operatorname{DepthSums}(T,\mathrm{Cth},\mathrm{Cadd},\theta,\alpha).
$$

Let $errl:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb R$ satisfy, for every $w\in S$,

$$
errl(w)\le
\begin{cases}
eb(\operatorname{plc}(w)), & \text{if }\operatorname{plc}(w)\in Bad,\\[2mm]
\operatorname{errGood}(Y,\mathrm{X2},\mathrm{A1},\mathrm{A2},\mathrm{kw},T,\theta,\alpha,\operatorname{plc}(w)), & \text{otherwise}.
\end{cases}
$$

Then

$$
\sum_{w\in S} lw(w)\cdot\bigl(\operatorname{ramw}(w)\cdot errl(w)\bigr)
\le
2\left(\mathrm{A1}\log Y+\mathrm{kw}\,\mathrm{Cth}+\mathrm{Cadd}
+\frac{2.04\,\mathrm{A2}}{\mathrm{X2}}+\log(4)\,Y\right)
+\sum_{p\in Bad}\log(p)\cdot eb(p).
$$

In the term $\operatorname{ramw}(w)\cdot errl(w)$, the integer-valued $\operatorname{ramw}(w)$ is cast to a real number. The sums are finite sums over $S$ and $Bad$, respectively.

This definition uses `DepthSums`, `errGood`, `plc`, `lw`, and `ramw` from the reference material. It has no proof.

---

## D3. `Formalism.EigenvalueLevelCeiling.AbsorbOnExact`

This defines the following proposition. For all real numbers

$$
C,\ \mathrm{Cb},\ L,\ xe,\ f,\ m,\ b,\ k,\ ws,\ Se,\ Y,\ \mathrm{X2},\ bad,
$$

if the following hypotheses hold, in this order:

$$
1\le C,\quad 0\le \mathrm{Cb},\quad 1\le L,\quad L\le xe,\quad 1\le f,\quad 1\le m,\quad 0<b,
$$

$$
1\le k,\quad \log k\le L,\quad 0\le ws,\quad ws\le 2fb,\quad 0\le Se,\quad k\,Se\,L\le mb,
$$

$$
1<Y,\quad \log Y\le 2L,\quad Y\le mb,\quad k\le \mathrm{X2},\quad bad\le \mathrm{Cb}\,(fmbL),
$$

then

$$
\begin{aligned}
&2\Bigl(
C\bigl((\log k)\,m\,ws+f\,k\,Se\bigr)\log Y
+C\,k\,ws\,(C/k)
+C\,(mb)
+\frac{2.04\,(C\,k\,ws)}{\mathrm{X2}}
+\log(4)\,Y
\Bigr)
+bad+12(fmb)\\
&\qquad\le
\bigl(4C^2+25C+\mathrm{Cb}+12\bigr)\,xe\,(fmbL).
\end{aligned}
$$

All variables are real numbers. The variable $bad$ is a real number, distinct from the finite set $Bad$ appearing in D2.

This definition has no proof.

---

## D4. `Formalism.EigenvalueLevelCeiling.LeadExact`

This defines the following proposition. For all real numbers

$$
C,\ L,\ f,\ m,\ b,\ k,\ ws,\ Se,\ Y,\ \mathrm{X2},
$$

if the following hypotheses hold, in this order:

$$
1\le C,\quad 1\le f,\quad 1\le m,\quad 0<b,\quad 1\le k,\quad 0\le ws,\quad ws\le 2fb,
$$

$$
0\le Se,\quad k\,Se\,L\le mb,\quad 1<Y,\quad \log Y\le 2L,\quad Y\le mb,\quad k\le \mathrm{X2},
$$

then

$$
\begin{aligned}
&2\Bigl(
C\bigl((\log k)\,m\,ws+f\,k\,Se\bigr)\log Y
+C\,k\,ws\,(C/k)
+C\,(mb)
+\frac{2.04\,(C\,k\,ws)}{\mathrm{X2}}
+\log(4)\,Y
\Bigr)\\
&\qquad\le
4\,C\,L\,(\log k)\,m\,ws+\bigl(4C^2+17C\bigr)\,(fmb).
\end{aligned}
$$

All variables are real numbers.

This definition has no proof.
