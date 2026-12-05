---
module: "src/Formalism/MirabolicMackeyTheory/StatementT.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.NormaliserPair", "Formalism.EigenvalueLevelCeiling.LevelPair", "Formalism.EigenvalueLevelCeiling.ShareNum", "Formalism.EigenvalueLevelCeiling.UnipNum", "Formalism.EigenvalueLevelCeiling.BudgetNum", "Formalism.EigenvalueLevelCeiling.errGood", "Formalism.EigenvalueLevelCeiling.UnitChange"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "472426e0bab0804a61b7dbc92fa68a44efe05a2e49fea338c7eb648433236e38", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 6, "verified": 7, "wrong": 5}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.EigenvalueLevelCeiling`. It opens `Module`, `NumberField`, `IsDedekindDomain`, and `Formalism.DivisionValues`. The notation `𝓞 K` denotes the ring of integers of a number field `K`; `HeightOneSpectrum (𝓞 K)` denotes the type of height-one prime spectra of `𝓞 K`. Finite sets are finite sets of naturals or of height-one spectra as indicated. Sums over such sets are finite sums, and `Real.log` is the real logarithm. All types explicitly written as `Type` in the source lie in the lowest universe `Type`, not in a higher universe.

In D1–D3 the ambient variable is `K : Type` with instances `[Field K]`, `[NumberField K]`, and `[StarRing K]`. In those three definitions `K` and its instances are implicit, while the height-one place `w` is explicit. The later closed propositions each quantify their own `K : Type` with the same three instances. The reference definitions `conjPl`, `vw`, `lw`, `idx`, and `matLat` are used as in the reference material.

---

## D1. `Formalism.EigenvalueLevelCeiling.plc`

For `K : Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, and for an explicit place `w : HeightOneSpectrum (𝓞 K)`, `plc w` is the natural number defined as the characteristic of the quotient ring

$$
\mathfrak o_K / w.\mathrm{asIdeal},
$$

i.e. the ring characteristic of `𝓞 K ⧸ w.asIdeal`. Thus `plc w : ℕ`.

---

## D2. `Formalism.EigenvalueLevelCeiling.ramw`

In the same context, for an explicit place `w : HeightOneSpectrum (𝓞 K)`, `ramw w` is the integer

$$
\operatorname{vw}\bigl(w, (\operatorname{plc} w)_{\mathbb K}\bigr),
$$

where the natural number `plc w` is regarded as an element of `K` by the canonical natural cast. Thus `ramw w : ℤ`.

---

## D3. `Formalism.EigenvalueLevelCeiling.ellw`

In the same context, for an explicit place `w : HeightOneSpectrum (𝓞 K)`, `ellw w` is the real number

$$
\frac{(\operatorname{plc} w)_{\mathbb R}}{\sqrt{(\operatorname{ramw} w)_{\mathbb R}}},
$$

where the numerator and denominator are obtained by casting the natural and integer quantities to real numbers. Thus `ellw w : ℝ`. No positivity assumptions are part of this definition.

---

## D4. `Formalism.EigenvalueLevelCeiling.RamBasic`

`RamBasic` is a closed proposition, with no outer parameters. It states that for every `K : Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, and every `w : HeightOneSpectrum (𝓞 K)`, all of the following hold:

1. `plc w` is a prime natural number;
2. $1 \le \operatorname{ramw} w$, with the order on integers;
3. $\operatorname{plc}(\operatorname{conjPl} w)=\operatorname{plc} w$;
4. $\operatorname{ramw}(\operatorname{conjPl} w)=\operatorname{ramw} w$;
5. 

$$
\frac{2}{(\operatorname{ellw} w)^2}
   =
   (\operatorname{ramw} w)_{\mathbb R}\cdot
   \frac{2}{(\operatorname{plc} w)_{\mathbb R}^{\,2}}.
$$

---

## D5. `Formalism.EigenvalueLevelCeiling.PlaceSum`

`PlaceSum` is a closed proposition. It states that for every `K : Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, every finite set

$$
S \subseteq \operatorname{HeightOneSpectrum}(\mathfrak o_K),
$$

and every function $X:\mathbb N\to\mathbb R$, if $0\le X(p)$ for every natural number $p$, then

$$
\sum_{w\in S} \operatorname{lw}(w)\cdot
\bigl((\operatorname{ramw} w)_{\mathbb R}\cdot X(\operatorname{plc} w)\bigr)
\le
\sum_{p\in S.\mathrm{image}(\operatorname{plc})}
\log(p_{\mathbb R})\cdot X(p).
$$

Here the second sum is over the finite image of `S` under `plc`.

---

## D6. `Formalism.EigenvalueLevelCeiling.DepthCases`

`DepthCases` is a closed proposition. It states that for every real numbers $e,e_c,F$, all five of the following assertions hold:

1. For every $a:\mathbb R$, if
   

$$
e\le F+a+1,\qquad e_c\le F+a+1,
$$

   then
   

$$
e+e_c-2F\le 2a+2.
$$

2. If $e=0$, $e_c=0$, and $0\le F$, then
   

$$
e+e_c-2F\le 0.
$$

3. For every $s,T,\beta:\mathbb R$, if
   

$$
e\le s+T+1,\qquad e_c\le s+T+1,\qquad -(2\beta)\le F,\qquad F\le 0,
$$

   then
   

$$
e+e_c-2F\le 2(s+T+1)+4\beta.
$$

4. For every $s,T:\mathbb R$, if
   

$$
e\le s+T+1,\qquad e_c\le s+T+1,\qquad F=0,
$$

   then
   

$$
e+e_c-2F\le 2s+2T+2.
$$

5. For every $T,\eta,\eta_c,g_2:\mathbb R$, if
   

$$
e\le 2T-\eta,\qquad e_c\le 2T-\eta_c,\qquad \eta+\eta_c=-(2F),
$$

   then
   

$$
e+e_c-2F+2g_2\le 4T+2g_2.
$$

---

## D7. `Formalism.EigenvalueLevelCeiling.NormaliserPair`

`NormaliserPair` is a closed proposition. It states that for every `K : Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, every place `w : HeightOneSpectrum (𝓞 K)`, every nonzero $\pi:K$, and every natural numbers $D_p,D_m$,

$$
\begin{aligned}
&\operatorname{vw}\!\left(w,\ \operatorname{star}(\pi)^{D_p}\pi^{D_m}\right)
+
\operatorname{vw}\!\left(\operatorname{conjPl} w,\ \operatorname{star}(\pi)^{D_p}\pi^{D_m}\right)\\
&\qquad =
\bigl((D_p)_{\mathbb Z}+(D_m)_{\mathbb Z}\bigr)\cdot
\operatorname{vw}\!\left(w,\ \pi\,\operatorname{star}(\pi)\right).
\end{aligned}
$$

Here `star` is the star operation of the star ring structure on `K`.

---

## D8. `Formalism.EigenvalueLevelCeiling.LevelPair`

`LevelPair` is a closed proposition. For all real numbers

$$
e_n,e_{nc},T,v_s,v_{sc},\eta,\eta_c,f_{rn},D_p,D_m,F,
$$

assume

$$
\begin{aligned}
&e_n\le T+1,\qquad e_{nc}\le T+1,\qquad 1\le T,\qquad 0\le f_{rn},\\
&v_s=\eta+f_{rn},\qquad v_{sc}=\eta_c+f_{rn},\\
&\eta+\eta_c=D_p+D_m,\qquad F=-(D_p+D_m)/2.
\end{aligned}
$$

Then the conjunction of the following four statements holds:

$$
e_n-v_s\le 2T-\eta,
$$

$$
e_{nc}-v_{sc}\le 2T-\eta_c,
$$

$$
\eta+\eta_c=-(2F),
$$

$$
(e_n-v_s)+(e_{nc}-v_{sc})-2F\le 4T.
$$

---

## D9. `Formalism.EigenvalueLevelCeiling.ShareNum`

`ShareNum` is a closed proposition. For all real numbers

$$
d_K,d_0,d,U,\delta_q,e_p,y,d_{\mathrm{el}},
$$

assume

$$
\begin{aligned}
&0<U,\qquad 0<\delta_q,\qquad 0\le d_K,\qquad 0\le d_0,\\
&0\le e_p,\qquad e_p\le y,\qquad y\le 1/8,\\
&0\le d_{\mathrm{el}},\qquad d_{\mathrm{el}}\le 1/4,\\
&(1-e_p)d_K\le U d_0,\qquad (1-y)U\le \delta_q,\qquad (1-d_{\mathrm{el}})d_0\le d.
\end{aligned}
$$

Then

$$
\frac{d_K}{\delta_q}\le 2d.
$$

---

## D10. `Formalism.EigenvalueLevelCeiling.UnipNum`

`UnipNum` is a closed proposition. For all real numbers $f,r,d,d_K,\delta_q$, assume

$$
0\le f,\qquad 1\le r,\qquad 0\le d,\qquad \frac{d_K}{\delta_q}\le 3d.
$$

Then

$$
\frac{f\,r\,(r-1)}{2}\left(d+\frac{d_K}{\delta_q}\right)
\le
2f r^2 d.
$$

---

## D11. `Formalism.EigenvalueLevelCeiling.BudgetNum`

`BudgetNum` is a closed proposition. For all real numbers $d_K,\delta_q,D,B$, assume

$$
0<\delta_q,\qquad 0<D,\qquad 0\le B,\qquad \frac{d_K}{\delta_q}\le 3D.
$$

Then

$$
\frac{2\cdot(2\cdot(d_K B))}{\delta_q D}\le 12B.
$$

---

## D12. `Formalism.EigenvalueLevelCeiling.errGood`

`errGood` is a function with all parameters explicit:

$$
Y,X_2,A_1,A_2,k_w,T:\mathbb R,\qquad
\theta,\mathrm{add}:\mathbb N\to\mathbb R,\qquad p:\mathbb N.
$$

It returns a real number defined piecewise as follows. If $(p)_{\mathbb R}\le Y$, then

$$
2\left(
\frac{A_1}{p_{\mathbb R}}
+k_w\,\theta(p)
+T\,\mathrm{add}(p)
+
\begin{cases}
\dfrac{A_2}{p_{\mathbb R}^{\,2}}, & X_2<p_{\mathbb R},\\
0, & \text{otherwise},
\end{cases}
\right)+2.
$$

If $(p)_{\mathbb R}>Y$, it returns $0$. Thus

$$
\operatorname{errGood}(Y,X_2,A_1,A_2,k_w,T,\theta,\mathrm{add},p):\mathbb R.
$$

---

## D13. `Formalism.EigenvalueLevelCeiling.PrimeSums`

`PrimeSums` is a proposition-valued definition with explicit parameters

$$
Y,X_2,T,C_{\theta},C_{\mathrm{add}}:\mathbb R,\qquad
\theta,\mathrm{add}:\mathbb N\to\mathbb R.
$$

It is the conjunction of the following five statements.

1. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $p_{\mathbb R}\le Y$, then

$$
\sum_{p\in Q}\frac{\log(p_{\mathbb R})}{p_{\mathbb R}}\le \log Y.
$$

2. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $p_{\mathbb R}\le Y$, then

$$
\sum_{p\in Q}\log(p_{\mathbb R})\le 1.02\,Y.
$$

3. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime and $X_2<p_{\mathbb R}$, then

$$
\sum_{p\in Q}\frac{\log(p_{\mathbb R})}{p_{\mathbb R}^{\,2}}
\le \frac{2.04}{X_2}.
$$

4. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime, then

$$
\sum_{p\in Q}\theta(p)\log(p_{\mathbb R})\le C_{\theta}.
$$

5. For every finite set $Q\subseteq\mathbb N$, if every $p\in Q$ is prime, then

$$
T\sum_{p\in Q}\mathrm{add}(p)\log(p_{\mathbb R})\le C_{\mathrm{add}}.
$$

---

## D14. `Formalism.EigenvalueLevelCeiling.ErrSumGood`

`ErrSumGood` is a closed proposition. It states that for every finite set $P_I\subseteq\mathbb N$ all of whose elements are prime, for all real numbers

$$
Y,X_2,A_1,A_2,k_w,T,C_{\theta},C_{\mathrm{add}},
$$

and for all functions $\theta,\mathrm{add}:\mathbb N\to\mathbb R$, if

$$
\begin{aligned}
&1<Y,\qquad 0<X_2,\qquad 0\le A_1,\qquad 0\le A_2,\qquad 0\le k_w,\qquad 0\le T,\\
&\forall p,\ 0\le \theta(p),\qquad \forall p,\ 0\le \mathrm{add}(p),\\
&\operatorname{PrimeSums}(Y,X_2,T,C_{\theta},C_{\mathrm{add}},\theta,\mathrm{add}),
\end{aligned}
$$

then

$$
\begin{aligned}
&\sum_{p\in P_I}\log(p_{\mathbb R})\,
\operatorname{errGood}(Y,X_2,A_1,A_2,k_w,T,\theta,\mathrm{add},p)\\
&\qquad\le
2\left(
A_1\log Y+k_w C_{\theta}+C_{\mathrm{add}}
+\frac{2.04\,A_2}{X_2}+1.02\,Y
\right).
\end{aligned}
$$

---

## D15. `Formalism.EigenvalueLevelCeiling.OnSum`

`OnSum` is a closed proposition. It states that for every `K : Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, every finite set

$$
S\subseteq\operatorname{HeightOneSpectrum}(\mathfrak o_K),
$$

every finite set $B_{\mathrm{ad}}\subseteq\mathbb N$, and every function

$$
e_b:\mathbb N\to\mathbb R
$$

with $0\le e_b(p)$ for all $p$, the following holds. For all real numbers

$$
Y,X_2,A_1,A_2,k_w,T,C_{\theta},C_{\mathrm{add}},
$$

and all functions $\theta,\mathrm{add}:\mathbb N\to\mathbb R$, assume

$$
\begin{aligned}
&1<Y,\qquad 0<X_2,\qquad 0\le A_1,\qquad 0\le A_2,\qquad 0\le k_w,\qquad 0\le T,\\
&\forall p,\ 0\le \theta(p),\qquad \forall p,\ 0\le \mathrm{add}(p),\\
&\operatorname{PrimeSums}(Y,X_2,T,C_{\theta},C_{\mathrm{add}},\theta,\mathrm{add}).
\end{aligned}
$$

Then for every function

$$
\mathrm{errl}:\operatorname{HeightOneSpectrum}(\mathfrak o_K)\to\mathbb R,
$$

if for every $w\in S$,

$$
\mathrm{errl}(w)\le
\begin{cases}
e_b(\operatorname{plc} w), & \operatorname{plc} w\in B_{\mathrm{ad}},\\
\operatorname{errGood}(Y,X_2,A_1,A_2,k_w,T,\theta,\mathrm{add},\operatorname{plc} w), & \operatorname{plc} w\notin B_{\mathrm{ad}},
\end{cases}
$$

then

$$
\begin{aligned}
&\sum_{w\in S}\operatorname{lw}(w)\bigl((\operatorname{ramw} w)_{\mathbb R}\,\mathrm{errl}(w)\bigr)\\
&\qquad\le
2\left(
A_1\log Y+k_w C_{\theta}+C_{\mathrm{add}}
+\frac{2.04\,A_2}{X_2}+1.02\,Y
\right)
+
\sum_{p\in B_{\mathrm{ad}}}\log(p_{\mathbb R})\,e_b(p).
\end{aligned}
$$

---

## D16. `Formalism.EigenvalueLevelCeiling.AbsorbOn`

`AbsorbOn` is a closed proposition. For all real numbers

$$
C,C_b,L,x_e,f,m,b,k,w_s,S_e,Y,X_2,\mathrm{bad},
$$

assume

$$
\begin{aligned}
&1\le C,\qquad 0\le C_b,\qquad 1\le L,\qquad L\le x_e,\qquad 1\le f,\qquad 1\le m,\qquad 0<b,\\
&1\le k,\qquad \log k\le L,\qquad 0\le w_s,\qquad w_s\le 2fb,\qquad 0\le S_e,\\
&k S_e L\le m b,\qquad 1<Y,\qquad \log Y\le 2L,\qquad Y\le m b,\qquad k\le X_2,\\
&\mathrm{bad}\le C_b\,(f m b L).
\end{aligned}
$$

Then

$$
\begin{aligned}
&2\Bigl(
C(\log k\cdot m\cdot w_s+f k S_e)\log Y
+C k w_s\frac{C}{k}
+C(mb)
+\frac{2.04\,C k w_s}{X_2}
+1.02\,Y
\Bigr)
+\mathrm{bad}+12(fmb)\\
&\qquad\le
(4C^2+25C+C_b+12)\,x_e\,(fmbL).
\end{aligned}
$$

---

## D17. `Formalism.EigenvalueLevelCeiling.UnitChange`

`UnitChange` is a closed proposition. For all real numbers

$$
\rho,x,y,d,r,k,\delta,\varepsilon,
$$

if $0<\rho$ and $0<\delta$, then

$$
(x+y)d+\frac{r+ky}{\delta}+\varepsilon
=
\rho\left(
\left(\frac{x}{\rho}+\frac{y}{\rho}\right)d
+
\frac{\frac{r}{\rho}+k\left(\frac{y}{\rho}\right)}{\delta}
+
\frac{\varepsilon}{\rho}
\right).
$$

---

## D18. `Formalism.EigenvalueLevelCeiling.OnExport`

`OnExport` is a closed proposition. It states the following.

For every `K : Type` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, every natural number $D$ with $0<D$, every type $\mathrm{Tup}$, every map

$$
\mu:\operatorname{HeightOneSpectrum}(\mathfrak o_K)\to\mathrm{Tup},
$$

every type $J$ with a finite-type instance, and every map $d:J\to\mathbb N$ satisfying $d(j)=D$ for all $j$, consider the following data:

- for each $j\in J$, an $\mathfrak o_K$-submodule
  

$$
M_j\subseteq \mathrm{Fin}(d(j))\to K;
$$

- for each $j\in J$ and $t:\mathrm{Tup}$, an $\mathfrak o_K$-submodule
  

$$
T_j(t)\subseteq \mathrm{Fin}(d(j))\to K;
$$

- for each $j\in J$ and $t:\mathrm{Tup}$, a matrix
  

$$
\theta_j(t)\in \mathrm{Matrix}_{d(j)\times d(j)}(K);
$$

- a finite set $S\subseteq\operatorname{HeightOneSpectrum}(\mathfrak o_K)$;
- functions
  

$$
e_0,r_0,\varepsilon_0,F_0,\mathrm{errl},J_x:
  \operatorname{HeightOneSpectrum}(\mathfrak o_K)\to J\to\mathbb R;
$$

- functions
  

$$
vU_0,g_q:\operatorname{HeightOneSpectrum}(\mathfrak o_K)\to\mathbb R;
$$

- functions
  

$$
dK,EA,Rb,EJ:J\to\mathbb R;
$$

- real numbers $\delta_q,E_3$.

Assume $0<\delta_q$. The proposition requires that the following ten hypotheses hold.

1. For all $w\in S$ and $j\in J$,

$$
\begin{aligned}
&(\operatorname{idx}(w,M_j,\operatorname{matLat}(\theta_j(\mu w),T_j(\mu w))))_{\mathbb R}\\
&\qquad\le
(\operatorname{ramw} w)_{\mathbb R}
\left(
(e_0(w,j)+vU_0(w))(d(j))_{\mathbb R}
+\frac{r_0(w,j)+dK(j)vU_0(w)}{\delta_q}
+\varepsilon_0(w,j)
\right).
\end{aligned}
$$

2. For all $w\in S$ and $j\in J$,

$$
\begin{aligned}
&(\operatorname{idx}(\operatorname{conjPl} w,M_j,\operatorname{matLat}(\theta_j(\mu w),T_j(\mu w))))_{\mathbb R}\\
&\qquad\le
(\operatorname{ramw}(\operatorname{conjPl} w))_{\mathbb R}
\Bigl(
(e_0(\operatorname{conjPl} w,j)+vU_0(\operatorname{conjPl} w))(d(j))_{\mathbb R}\\
&\qquad\qquad
+\frac{r_0(\operatorname{conjPl} w,j)+dK(j)vU_0(\operatorname{conjPl} w)}{\delta_q}
+\varepsilon_0(\operatorname{conjPl} w,j)
\Bigr).
\end{aligned}
$$

3. For every $j\in J$,

$$
\frac{dK(j)}{\delta_q}\le 3\,D_{\mathbb R}.
$$

4. For every $w\in S$,

$$
0\le vU_0(w),\qquad
vU_0(\operatorname{conjPl} w)=vU_0(w),\qquad
4vU_0(w)\le g_q(w).
$$

5. For every $w\in S$ and $j\in J$,

$$
e_0(w,j)+e_0(\operatorname{conjPl} w,j)-2F_0(w,j)+2g_q(w)
\le \mathrm{errl}(w,j).
$$

6. For every $w\in S$,

$$
\sum_{j\in J}\bigl(\varepsilon_0(w,j)+\varepsilon_0(\operatorname{conjPl} w,j)\bigr)
\le \frac{1}{(\operatorname{plc} w)_{\mathbb R}^{\,2}}.
$$

7. For every $j\in J$,

$$
\sum_{w\in S}\operatorname{lw}(w)\,
\bigl((\operatorname{ramw} w)_{\mathbb R}\,\mathrm{errl}(w,j)\bigr)
\le EA(j).
$$

8. For every $j\in J$ and every finite set $S'\subseteq\operatorname{HeightOneSpectrum}(\mathfrak o_K)$,

$$
\sum_{w\in S'}\operatorname{lw}(w)\,
\bigl((\operatorname{ramw} w)_{\mathbb R}\,r_0(w,j)\bigr)
\le Rb(j).
$$

9. For every $j\in J$,

$$
\sum_{w\in S}\operatorname{lw}(w)\,J_x(w,j)\le EJ(j).
$$

10.

$$
\sum_{w\in S}\operatorname{lw}(w)\,
\left((\operatorname{ramw} w)_{\mathbb R}\,
\frac{2}{(\operatorname{plc} w)_{\mathbb R}^{\,2}}\right)
\le E_3.
$$

Under these hypotheses, the conclusion is the conjunction of the following three statements.

(A) For every $w\in S$,

$$
\begin{aligned}
&\sum_{j\in J}\Bigl(
(\operatorname{idx}(w,M_j,\operatorname{matLat}(\theta_j(\mu w),T_j(\mu w))))_{\mathbb R}\\
&\qquad\qquad
+(\operatorname{idx}(\operatorname{conjPl} w,M_j,\operatorname{matLat}(\theta_j(\mu w),T_j(\mu w))))_{\mathbb R}
\Bigr)\\
&\qquad\le
\left(
\left(
\sum_{j\in J}
\Bigl[
2\,(\operatorname{ramw} w)_{\mathbb R}\,F_0(w,j)
+(\operatorname{ramw} w)_{\mathbb R}
\left(
\mathrm{errl}(w,j)
+\frac{r_0(w,j)+r_0(\operatorname{conjPl} w,j)}{\delta_q\,D_{\mathbb R}}
\right)
\Bigr]
\right)
+\frac{2}{(\operatorname{ellw} w)^2}
\right)
D_{\mathbb R}.
\end{aligned}
$$

(B) For every $j\in J$,

$$
\begin{aligned}
&\sum_{w\in S}\operatorname{lw}(w)\,
\left(
(\operatorname{ramw} w)_{\mathbb R}
\left(
\mathrm{errl}(w,j)
+\frac{r_0(w,j)+r_0(\operatorname{conjPl} w,j)}{\delta_q\,D_{\mathbb R}}
\right)
+J_x(w,j)
\right)\\
&\qquad\le
EA(j)+\frac{2\,Rb(j)}{\delta_q\,D_{\mathbb R}}+EJ(j).
\end{aligned}
$$

(C)

$$
\sum_{w\in S}\operatorname{lw}(w)\,
\frac{2}{(\operatorname{ellw} w)^2}
\le E_3.
$$
