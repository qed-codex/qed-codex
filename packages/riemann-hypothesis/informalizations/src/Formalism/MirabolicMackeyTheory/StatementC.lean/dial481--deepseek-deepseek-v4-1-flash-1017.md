---
module: "src/Formalism/MirabolicMackeyTheory/StatementC.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.PrimeSumsC", "Formalism.EigenvalueLevelCeiling.ErrSumGoodC", "Formalism.EigenvalueLevelCeiling.OnSumC", "Formalism.EigenvalueLevelCeiling.ThetaLog4", "Formalism.EigenvalueLevelCeiling.PrimeSumsLog4", "Formalism.EigenvalueLevelCeiling.ErrSumGoodLog4", "Formalism.EigenvalueLevelCeiling.OnSumLog4", "Formalism.EigenvalueLevelCeiling.TailC", "Formalism.EigenvalueLevelCeiling.TailLog4", "Formalism.EigenvalueLevelCeiling.PrimeSumsG", "Formalism.EigenvalueLevelCeiling.ErrSumGoodG", "Formalism.EigenvalueLevelCeiling.OnSumG", "Formalism.EigenvalueLevelCeiling.DepthSums", "Formalism.EigenvalueLevelCeiling.PrimeSumsFree", "Formalism.EigenvalueLevelCeiling.ErrSumGoodFree", "Formalism.EigenvalueLevelCeiling.OnSumFree"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fd729851a21b6dc1204c6897bc92ea87a61678847e3bd6d19316d2a277613f5a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 4, "verified": 16, "wrong": 0}
---

# Setting

All declarations live in the namespace `Formalism.EigenvalueLevelCeiling`. The module is a noncomputable section. It opens `Module`, `NumberField`, `IsDedekindDomain`, and, inside the namespace, `Formalism.DivisionValues`; hence the unqualified name `lw` in the source refers to `Formalism.DivisionValues.lw`. The names `plc`, `ramw`, and `errGood` are cited from `Formalism.EigenvalueLevelCeiling`. There are no global variables or global hypotheses. Every declaration in the module is a definition of a proposition, not a theorem or instance. Therefore the statements below are the full content; no proofs are attached.

In D3, D8, D14, and D19, the field $K$ is an explicit variable of type `Type` in the lowest universe, with instance assumptions `[Field K]`, `[NumberField K]`, and `[StarRing K]`. The notation $\mathcal O_K$ denotes `NumberField.RingOfIntegers K`, and $\operatorname{HeightOneSpectrum}(\mathcal O_K)$ is the height-one spectrum of $\mathcal O_K$. Whenever a natural number appears inside a real logarithm, a real power, or an inequality with real parameters, it is coerced to $\mathbb R$. The notation $\log$ means `Real.log`. The symbols $th$ and $add$ always denote functions $\mathbb N\to\mathbb R$.

## D1. `Formalism.EigenvalueLevelCeiling.PrimeSumsC`

`PrimeSumsC` has explicit parameters $c,Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}}\in\mathbb R$ and $th,add:\mathbb N\to\mathbb R$, in that order. It is the conjunction of the following five conditions.

1. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $p\le Y$, then
   

$$
\sum_{p\in Q}\frac{\log p}{p}\le \log Y.
$$

2. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $p\le Y$, then
   

$$
\sum_{p\in Q}\log p\le cY.
$$

3. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $X_2<p$, then
   

$$
\sum_{p\in Q}\frac{\log p}{p^2}\le \frac{2c}{X_2}.
$$

4. For every finite set $Q\subseteq\mathbb N$ all of whose elements are prime,
   

$$
\sum_{p\in Q} th(p)\log p\le C_{\mathrm{th}}.
$$

5. For every finite set $Q\subseteq\mathbb N$ all of whose elements are prime,
   

$$
T\sum_{p\in Q} add(p)\log p\le C_{\mathrm{add}}.
$$

## D2. `Formalism.EigenvalueLevelCeiling.ErrSumGoodC`

`ErrSumGoodC` is a proposition with no parameters. It states: for every $c\in\mathbb R$ and every finite set $PI\subseteq\mathbb N$ all of whose elements are prime, for every real $Y,X_2,A_1,A_2,kw,T,C_{\mathrm{th}},C_{\mathrm{add}}$ and every $th,add:\mathbb N\to\mathbb R$, if

$$
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le kw,\quad 0\le T,
$$

if $th(p)\ge0$ for all $p$ and $add(p)\ge0$ for all $p$, and if

$$
\operatorname{PrimeSumsC}(c,Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds, then

$$
\sum_{p\in PI}\log p\cdot \operatorname{errGood}(Y,X_2,A_1,A_2,kw,T,th,add,p)
\le
2\left(A_1\log Y+kw\,C_{\mathrm{th}}+C_{\mathrm{add}}+\frac{2cA_2}{X_2}+cY\right).
$$

## D3. `Formalism.EigenvalueLevelCeiling.OnSumC`

`OnSumC` is a proposition with no parameters. It states: for every $c\in\mathbb R$, every field $K$ of type `Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, every finite set $S$ of height-one primes of $\mathcal O_K$, every finite set $Bad\subseteq\mathbb N$, and every $eb:\mathbb N\to\mathbb R$ with $eb(p)\ge0$ for all $p$, for every real

$$
Y,X_2,A_1,A_2,kw,T,C_{\mathrm{th}},C_{\mathrm{add}}
$$

and every $th,add:\mathbb N\to\mathbb R$, if

$$
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le kw,\quad 0\le T,
$$

if $th(p)\ge0$ and $add(p)\ge0$ for all $p$, and if

$$
\operatorname{PrimeSumsC}(c,Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds, then for every function

$$
\operatorname{errl}:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb R,
$$

if for every $w\in S$

$$
\operatorname{errl}(w)\le
\begin{cases}
eb(\operatorname{plc}(w)), & \operatorname{plc}(w)\in Bad,\\
\operatorname{errGood}(Y,X_2,A_1,A_2,kw,T,th,add,\operatorname{plc}(w)), & \operatorname{plc}(w)\notin Bad,
\end{cases}
$$

then

$$
\sum_{w\in S}\operatorname{lw}(w)\bigl(\operatorname{ramw}(w)\cdot \operatorname{errl}(w)\bigr)
\le
2\left(A_1\log Y+kw\,C_{\mathrm{th}}+C_{\mathrm{add}}+\frac{2cA_2}{X_2}+cY\right)
+\sum_{p\in Bad}\log p\cdot eb(p).
$$

Here $\operatorname{ramw}(w)\in\mathbb Z$ is coerced to $\mathbb R$ in the product.

## D4. `Formalism.EigenvalueLevelCeiling.AbsorbOnC`

`AbsorbOnC` is a proposition with no parameters. Its explicit real parameters are, in order,

$$
c,C,C_b,L,x_e,f,m,b,k,w_s,S_e,Y,X_2,bad.
$$

It asserts that if, in this order,

$$
0\le c,\quad 1\le C,\quad 0\le C_b,\quad 1\le L,\quad L\le x_e,\quad 1\le f,\quad 1\le m,
$$

$$
0<b,\quad 1\le k,\quad \log k\le L,\quad 0\le w_s,\quad w_s\le 2fb,\quad 0\le S_e,
$$

$$
kS_eL\le mb,\quad 1<Y,\quad \log Y\le 2L,\quad Y\le mb,\quad k\le X_2,\quad bad\le C_b(fmbL),
$$

then

$$
\begin{aligned}
&2\Bigl(C(\log k\cdot m\cdot w_s+f k S_e)\log Y
+C k w_s(C/k)+C(mb)\\
&\qquad+\frac{2c(Ckw_s)}{X_2}+cY\Bigr)
+bad+12fmb\\
&\le
\bigl(4C^2+(14+10c)C+C_b+12\bigr)x_e(fmbL).
\end{aligned}
$$

## D5. `Formalism.EigenvalueLevelCeiling.ThetaLog4`

`ThetaLog4` is a proposition with no parameters. It states: for every $Y\in\mathbb R$ with $0\le Y$, and for every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $p\le Y$, then

$$
\sum_{p\in Q}\log p\le (\log 4)Y.
$$

## D6. `Formalism.EigenvalueLevelCeiling.PrimeSumsLog4`

`PrimeSumsLog4` has explicit parameters $Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}}\in\mathbb R$ and $th,add:\mathbb N\to\mathbb R$, in that order. It is the conjunction of the following four conditions.

1. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $p\le Y$, then
   

$$
\sum_{p\in Q}\frac{\log p}{p}\le \log Y.
$$

2. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $X_2<p$, then
   

$$
\sum_{p\in Q}\frac{\log p}{p^2}\le \frac{2\log 4}{X_2}.
$$

3. For every finite set $Q\subseteq\mathbb N$ all of whose elements are prime,
   

$$
\sum_{p\in Q}th(p)\log p\le C_{\mathrm{th}}.
$$

4. For every finite set $Q\subseteq\mathbb N$ all of whose elements are prime,
   

$$
T\sum_{p\in Q}add(p)\log p\le C_{\mathrm{add}}.
$$

## D7. `Formalism.EigenvalueLevelCeiling.ErrSumGoodLog4`

`ErrSumGoodLog4` is a proposition with no parameters. It states: for every finite set $PI\subseteq\mathbb N$ all of whose elements are prime, for every real $Y,X_2,A_1,A_2,kw,T,C_{\mathrm{th}},C_{\mathrm{add}}$ and every $th,add:\mathbb N\to\mathbb R$, if

$$
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le kw,\quad 0\le T,
$$

if $th(p)\ge0$ and $add(p)\ge0$ for all $p$, and if

$$
\operatorname{PrimeSumsLog4}(Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds, then

$$
\sum_{p\in PI}\log p\cdot \operatorname{errGood}(Y,X_2,A_1,A_2,kw,T,th,add,p)
\le
2\left(A_1\log Y+kw\,C_{\mathrm{th}}+C_{\mathrm{add}}+\frac{2(\log 4)A_2}{X_2}+(\log 4)Y\right).
$$

## D8. `Formalism.EigenvalueLevelCeiling.OnSumLog4`

`OnSumLog4` is a proposition with no parameters. It states: for every field $K$ of type `Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, every finite set $S$ of height-one primes of $\mathcal O_K$, every finite set $Bad\subseteq\mathbb N$, and every $eb:\mathbb N\to\mathbb R$ with $eb(p)\ge0$ for all $p$, for every real

$$
Y,X_2,A_1,A_2,kw,T,C_{\mathrm{th}},C_{\mathrm{add}}
$$

and every $th,add:\mathbb N\to\mathbb R$, if

$$
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le kw,\quad 0\le T,
$$

if $th(p)\ge0$ and $add(p)\ge0$ for all $p$, and if

$$
\operatorname{PrimeSumsLog4}(Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds, then for every function

$$
\operatorname{errl}:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb R,
$$

if for every $w\in S$

$$
\operatorname{errl}(w)\le
\begin{cases}
eb(\operatorname{plc}(w)), & \operatorname{plc}(w)\in Bad,\\
\operatorname{errGood}(Y,X_2,A_1,A_2,kw,T,th,add,\operatorname{plc}(w)), & \operatorname{plc}(w)\notin Bad,
\end{cases}
$$

then

$$
\sum_{w\in S}\operatorname{lw}(w)\bigl(\operatorname{ramw}(w)\cdot \operatorname{errl}(w)\bigr)
\le
2\left(A_1\log Y+kw\,C_{\mathrm{th}}+C_{\mathrm{add}}+\frac{2(\log 4)A_2}{X_2}+(\log 4)Y\right)
+\sum_{p\in Bad}\log p\cdot eb(p).
$$

## D9. `Formalism.EigenvalueLevelCeiling.AbsorbOnLog4`

`AbsorbOnLog4` is a proposition with no parameters. Its explicit real parameters are, in order,

$$
C,C_b,L,x_e,f,m,b,k,w_s,S_e,Y,X_2,bad.
$$

It asserts that if, in this order,

$$
1\le C,\quad 0\le C_b,\quad 1\le L,\quad L\le x_e,\quad 1\le f,\quad 1\le m,\quad 0<b,
$$

$$
1\le k,\quad \log k\le L,\quad 0\le w_s,\quad w_s\le 2fb,\quad 0\le S_e,\quad kS_eL\le mb,
$$

$$
1<Y,\quad \log Y\le 2L,\quad Y\le mb,\quad k\le X_2,\quad bad\le C_b(fmbL),
$$

then

$$
\begin{aligned}
&2\Bigl(C(\log k\cdot m\cdot w_s+f k S_e)\log Y
+C k w_s(C/k)+C(mb)\\
&\qquad+\frac{2(\log 4)(Ckw_s)}{X_2}+(\log 4)Y\Bigr)
+bad+12fmb\\
&\le
\bigl(4C^2+28C+C_b+12\bigr)x_e(fmbL).
\end{aligned}
$$

## D10. `Formalism.EigenvalueLevelCeiling.TailC`

`TailC` is a proposition with no parameters. It states: for every $c\in\mathbb R$, if for every $Y\in\mathbb R$ with $0\le Y$ and every finite set $Q\subseteq\mathbb N$ all of whose elements are prime and satisfy $p\le Y$, one has

$$
\sum_{p\in Q}\log p\le cY,
$$

then for every $X_2\in\mathbb R$ with $0<X_2$, and every finite set $Q\subseteq\mathbb N$ all of whose elements are prime and satisfy $X_2<p$, one has

$$
\sum_{p\in Q}\frac{\log p}{p^2}\le \frac{2c}{X_2}.
$$

## D11. `Formalism.EigenvalueLevelCeiling.TailLog4`

`TailLog4` is a proposition with no parameters. It states: for every $X_2\in\mathbb R$ with $0<X_2$, and every finite set $Q\subseteq\mathbb N$ all of whose elements are prime and satisfy $X_2<p$,

$$
\sum_{p\in Q}\frac{\log p}{p^2}\le \frac{2\log 4}{X_2}.
$$

## D12. `Formalism.EigenvalueLevelCeiling.PrimeSumsG`

`PrimeSumsG` has explicit parameters $c_0,c,Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}}\in\mathbb R$ and $th,add:\mathbb N\to\mathbb R$, in that order. It is the conjunction of the following five conditions.

1. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $p\le Y$, then
   

$$
\sum_{p\in Q}\frac{\log p}{p}\le \log Y+c_0.
$$

2. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $p\le Y$, then
   

$$
\sum_{p\in Q}\log p\le cY.
$$

3. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $X_2<p$, then
   

$$
\sum_{p\in Q}\frac{\log p}{p^2}\le \frac{2c}{X_2}.
$$

4. For every finite set $Q\subseteq\mathbb N$ all of whose elements are prime,
   

$$
\sum_{p\in Q}th(p)\log p\le C_{\mathrm{th}}.
$$

5. For every finite set $Q\subseteq\mathbb N$ all of whose elements are prime,
   

$$
T\sum_{p\in Q}add(p)\log p\le C_{\mathrm{add}}.
$$

## D13. `Formalism.EigenvalueLevelCeiling.ErrSumGoodG`

`ErrSumGoodG` is a proposition with no parameters. It states: for every $c_0,c\in\mathbb R$ and every finite set $PI\subseteq\mathbb N$ all of whose elements are prime, for every real $Y,X_2,A_1,A_2,kw,T,C_{\mathrm{th}},C_{\mathrm{add}}$ and every $th,add:\mathbb N\to\mathbb R$, if

$$
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le kw,\quad 0\le T,
$$

if $th(p)\ge0$ and $add(p)\ge0$ for all $p$, and if

$$
\operatorname{PrimeSumsG}(c_0,c,Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds, then

$$
\sum_{p\in PI}\log p\cdot \operatorname{errGood}(Y,X_2,A_1,A_2,kw,T,th,add,p)
\le
2\left(A_1(\log Y+c_0)+kw\,C_{\mathrm{th}}+C_{\mathrm{add}}+\frac{2cA_2}{X_2}+cY\right).
$$

## D14. `Formalism.EigenvalueLevelCeiling.OnSumG`

`OnSumG` is a proposition with no parameters. It states: for every $c_0,c\in\mathbb R$, every field $K$ of type `Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, every finite set $S$ of height-one primes of $\mathcal O_K$, every finite set $Bad\subseteq\mathbb N$, and every $eb:\mathbb N\to\mathbb R$ with $eb(p)\ge0$ for all $p$, for every real

$$
Y,X_2,A_1,A_2,kw,T,C_{\mathrm{th}},C_{\mathrm{add}}
$$

and every $th,add:\mathbb N\to\mathbb R$, if

$$
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le kw,\quad 0\le T,
$$

if $th(p)\ge0$ and $add(p)\ge0$ for all $p$, and if

$$
\operatorname{PrimeSumsG}(c_0,c,Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds, then for every function

$$
\operatorname{errl}:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb R,
$$

if for every $w\in S$

$$
\operatorname{errl}(w)\le
\begin{cases}
eb(\operatorname{plc}(w)), & \operatorname{plc}(w)\in Bad,\\
\operatorname{errGood}(Y,X_2,A_1,A_2,kw,T,th,add,\operatorname{plc}(w)), & \operatorname{plc}(w)\notin Bad,
\end{cases}
$$

then

$$
\sum_{w\in S}\operatorname{lw}(w)\bigl(\operatorname{ramw}(w)\cdot \operatorname{errl}(w)\bigr)
\le
2\left(A_1(\log Y+c_0)+kw\,C_{\mathrm{th}}+C_{\mathrm{add}}+\frac{2cA_2}{X_2}+cY\right)
+\sum_{p\in Bad}\log p\cdot eb(p).
$$

## D15. `Formalism.EigenvalueLevelCeiling.AbsorbOnG`

`AbsorbOnG` is a proposition with no parameters. Its explicit real parameters are, in order,

$$
c_0,c,C,C_b,L,x_e,f,m,b,k,w_s,S_e,Y,X_2,bad.
$$

It asserts that if, in this order,

$$
0\le c_0,\quad 0\le c,\quad 1\le C,\quad 0\le C_b,\quad 1\le L,\quad L\le x_e,\quad 1\le f,\quad 1\le m,
$$

$$
0<b,\quad 1\le k,\quad \log k\le L,\quad 0\le w_s,\quad w_s\le 2fb,\quad 0\le S_e,\quad kS_eL\le mb,
$$

$$
1<Y,\quad \log Y\le 2L,\quad Y\le mb,\quad k\le X_2,\quad bad\le C_b(fmbL),
$$

then

$$
\begin{aligned}
&2\Bigl(C(\log k\cdot m\cdot w_s+f k S_e)(\log Y+c_0)
+C k w_s(C/k)+C(mb)\\
&\qquad+\frac{2c(Ckw_s)}{X_2}+cY\Bigr)
+bad+12fmb\\
&\le
\bigl(4C^2+(14+6c_0+10c)C+C_b+12\bigr)x_e(fmbL).
\end{aligned}
$$

## D16. `Formalism.EigenvalueLevelCeiling.DepthSums`

`DepthSums` has explicit parameters $T,C_{\mathrm{th}},C_{\mathrm{add}}\in\mathbb R$ and $th,add:\mathbb N\to\mathbb R$, in that order. It is the conjunction of two conditions.

1. For every finite set $Q\subseteq\mathbb N$ all of whose elements are prime,
   

$$
\sum_{p\in Q}th(p)\log p\le C_{\mathrm{th}}.
$$

2. For every finite set $Q\subseteq\mathbb N$ all of whose elements are prime,
   

$$
T\sum_{p\in Q}add(p)\log p\le C_{\mathrm{add}}.
$$

## D17. `Formalism.EigenvalueLevelCeiling.PrimeSumsFree`

`PrimeSumsFree` is a proposition with no parameters. It states: for every real $Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}}$ and every $th,add:\mathbb N\to\mathbb R$, if

$$
1\le Y,\quad 0<X_2,
$$

and if

$$
\operatorname{DepthSums}(T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds, then

$$
\operatorname{PrimeSumsG}(\log 4,\log 4,Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds.

## D18. `Formalism.EigenvalueLevelCeiling.ErrSumGoodFree`

`ErrSumGoodFree` is a proposition with no parameters. It states: for every finite set $PI\subseteq\mathbb N$ all of whose elements are prime, for every real $Y,X_2,A_1,A_2,kw,T,C_{\mathrm{th}},C_{\mathrm{add}}$ and every $th,add:\mathbb N\to\mathbb R$, if

$$
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le kw,\quad 0\le T,
$$

if $th(p)\ge0$ and $add(p)\ge0$ for all $p$, and if

$$
\operatorname{DepthSums}(T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds, then

$$
\sum_{p\in PI}\log p\cdot \operatorname{errGood}(Y,X_2,A_1,A_2,kw,T,th,add,p)
\le
2\left(A_1(\log Y+\log 4)+kw\,C_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2(\log 4)A_2}{X_2}+(\log 4)Y\right).
$$

## D19. `Formalism.EigenvalueLevelCeiling.OnSumFree`

`OnSumFree` is a proposition with no parameters. It states: for every field $K$ of type `Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, every finite set $S$ of height-one primes of $\mathcal O_K$, every finite set $Bad\subseteq\mathbb N$, and every $eb:\mathbb N\to\mathbb R$ with $eb(p)\ge0$ for all $p$, for every real

$$
Y,X_2,A_1,A_2,kw,T,C_{\mathrm{th}},C_{\mathrm{add}}
$$

and every $th,add:\mathbb N\to\mathbb R$, if

$$
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le kw,\quad 0\le T,
$$

if $th(p)\ge0$ and $add(p)\ge0$ for all $p$, and if

$$
\operatorname{DepthSums}(T,C_{\mathrm{th}},C_{\mathrm{add}},th,add)
$$

holds, then for every function

$$
\operatorname{errl}:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb R,
$$

if for every $w\in S$

$$
\operatorname{errl}(w)\le
\begin{cases}
eb(\operatorname{plc}(w)), & \operatorname{plc}(w)\in Bad,\\
\operatorname{errGood}(Y,X_2,A_1,A_2,kw,T,th,add,\operatorname{plc}(w)), & \operatorname{plc}(w)\notin Bad,
\end{cases}
$$

then

$$
\sum_{w\in S}\operatorname{lw}(w)\bigl(\operatorname{ramw}(w)\cdot \operatorname{errl}(w)\bigr)
\le
2\left(A_1(\log Y+\log 4)+kw\,C_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2(\log 4)A_2}{X_2}+(\log 4)Y\right)
+\sum_{p\in Bad}\log p\cdot eb(p).
$$

## D20. `Formalism.EigenvalueLevelCeiling.AbsorbOnFree`

`AbsorbOnFree` is a proposition with no parameters. Its explicit real parameters are, in order,

$$
C,C_b,L,x_e,f,m,b,k,w_s,S_e,Y,X_2,bad.
$$

It asserts that if, in this order,

$$
1\le C,\quad 0\le C_b,\quad 1\le L,\quad L\le x_e,\quad 1\le f,\quad 1\le m,\quad 0<b,
$$

$$
1\le k,\quad \log k\le L,\quad 0\le w_s,\quad w_s\le 2fb,\quad 0\le S_e,\quad kS_eL\le mb,
$$

$$
1<Y,\quad \log Y\le 2L,\quad Y\le mb,\quad k\le X_2,\quad bad\le C_b(fmbL),
$$

then

$$
\begin{aligned}
&2\Bigl(C(\log k\cdot m\cdot w_s+f k S_e)(\log Y+\log 4)
+C k w_s(C/k)+C(mb)\\
&\qquad+\frac{2(\log 4)(Ckw_s)}{X_2}+(\log 4)Y\Bigr)
+bad+12fmb\\
&\le
\bigl(4C^2+37C+C_b+12\bigr)x_e(fmbL).
\end{aligned}
$$
