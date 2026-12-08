---
module: "src/Formalism/LocalRingCardinality/DataParamsT.lean"
declarations: ["Formalism.BasicNotions.logdE", "Formalism.BasicNotions.zBase", "Formalism.BasicNotions.ParamsT", "Formalism.BasicNotions.ParamsT.Cp_nonneg", "Formalism.BasicNotions.ParamsT.order_ge_max_linear_square", "Formalism.BasicNotions.ParamsT.nW_40", "Formalism.BasicNotions.ParamsT.nW_even", "Formalism.BasicNotions.ParamsT.nP_ge", "Formalism.BasicNotions.ParamsT.four_dvd_nP", "Formalism.BasicNotions.ParamsT.even_nP₂", "Formalism.BasicNotions.ParamsT.PP_pos"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6901299e6bd8ccf0e21cc4501d6f23e07be50dfea26bcbbbc8235a92f70dc210", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 0, "verified": 11, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.BasicNotions` and in a `noncomputable section`. It opens `NumberField` and `LevelStarExponents`. All declarations below live in that namespace.

Throughout, `D` denotes a term of the reference structure `Formalism.BasicNotions.D7`, `L` denotes a term of the reference structure `Formalism.BasicNotions.SizeData₂ D`, and `P` denotes a term of the reference structure `Formalism.BasicNotions.ParameterChoice' D L`. The notation `D.R` is the `Ranks` field of `D`, `D.host` is the host field, `L.sc` is the `Scale` field of `L`, `L.de2` is the thickness density field of `L`, and `P.CnW` is the parameter `CnW` of `P`. The reference definitions `D.R.f`, `D.R.r`, `D.R.k`, `D.R.m`, `D.R.t`, `D.R.N`, `nW`, `h0`, and `zBase` are used as in the reference material.

All casts from `ℕ` or `ℚ` to `ℝ` are described explicitly below; in the original some are implicit coercions. The symbol `^` with a real exponent denotes real power. The symbol `⌈·⌉₊` denotes the natural-number ceiling.

The structure `ParamsT` lies in `Type` (universe 0), not in a higher universe. The definitions `logdE` and `zBase` return real numbers. All theorems below are propositions.

---

## D1. `Formalism.BasicNotions.logdE`

For an explicit parameter `D : D7`, the definition is

$$
\operatorname{logdE}(D)
=
\log\left|\left(\operatorname{discr}(D.\mathrm{host}.E):\mathbb Z\right):\mathbb R\right|.
$$

Thus it is the natural logarithm of the absolute value of the discriminant of the number field `D.host.E`, regarded as an integer and then as a real number. The definition is noncomputable.

---

## D2. `Formalism.BasicNotions.zBase`

For an implicit parameter `D : D7` and an explicit parameter `L : SizeData₂ D`, the definition is

$$
\operatorname{zBase}(L)
=
(D.R.f:\mathbb R)\,(D.R.r:\mathbb R)\,L.\mathrm{sc}.L.
$$

Here `D.R.f` and `D.R.r` are natural numbers from the rank data, and `L.sc.L` is the real number `L` from the scale `L.sc`.

---

## D3. `Formalism.BasicNotions.ParamsT`

`ParamsT` is a structure with explicit parameters

$$
D : D7,\qquad L : SizeData₂ D,\qquad P : ParameterChoice' D L,
$$

and it lies in `Type`. Its fields, in order, are as follows.

1. `TO` : `ℕ`.
2. `nWn` : `ℕ`.
3. `nP` : `ℕ`.
4. `PP` : `ℝ`.
5. `Dp` : `ℕ`.
6. `s` : `ℕ`.
7. `CP` : `ℝ`.
8. `one_le_CP` : $1 \le CP$.
9. `eP` : `ℝ`.
10. `eP_ge` : $12 \le eP$.
11. `Cp` : `ℝ`.
12. `Cp_ge` : $1 \le Cp$.
13. `Cb` : `ℝ`.
14. `Cb_nonneg` : $0 \le Cb$.
15. `cTO` : `ℝ`.
16. `ChT` : `ℝ`.
17. `ChT_ge` : $1 \le ChT$.
18. `CbN` : `ℝ`.
19. `CbN_ge` : $1 \le CbN$.
20. `PP_eq` : $PP = CP \cdot (zBase L)^{eP}$, with real power.
21. `Dp_eq` : $Dp = D.R.f \cdot \binom{D.R.r}{2}$, where the binomial coefficient is the natural-number binomial coefficient.
22. `PP_poly` : $PP \le L.\mathrm{sc}.x^{L.Ct}$, with real exponent.
23. `Dp_poly` : $(Dp:\mathbb R) \le L.\mathrm{sc}.x^{L.Ct}$.
24. `TO_poly` : $(TO:\mathbb R) \le L.\mathrm{sc}.x^{L.Ct}$.
25. `nW_win` : 

$$
nW(L,P.CnW) \le (nWn:\mathbb R)
\quad\land\quad
(nWn:\mathbb R) < nW(L,P.CnW)+8.
$$

26. `nW_dvd` : $8 \mid nWn$.
27. `PP_nW` : 

$$
\bigl(2\,(D.R.f:\mathbb R)\,(D.R.m:\mathbb R)\bigr)^4\,(nWn:\mathbb R)\le PP.
$$

28. `nW_le` : $(nWn:\mathbb R)\le PP$.
29. `nW_lo` : 

$$
D.R.f\cdot D.R.r\cdot (D.R.r+1)\le nWn
\ \land\
(D.R.k-1)\cdot D.R.f+2\cdot D.R.r\le nWn
\ \land\
nP\le nWn.
$$

30. `split` : $D.R.r+D.R.t = nP + TO\cdot nWn$, in natural numbers.
31. `nP_eq` : $nP = 8\cdot D.R.f\cdot D.R.r+4$.
32. `TO_eq` : $TO = \left\lceil L.\mathrm{sc}.x^{cTO}\right\rceil_{\mathbb N}$.
33. `TO_ge` : 

$$
\frac{PP^4\,(Dp:\mathbb R)^3\,(D.R.k:\mathbb R)\,(D.R.f:\mathbb R)\,L.\mathrm{sc}.x^{Cp}}
{(D.R.m:\mathbb R)\,L.de2}
\le (TO:\mathbb R).
$$

34. `TO_PP` : $(TO:\mathbb R)\,PP\,L.\mathrm{sc}.x^{Cb}\le L.\mathrm{sc}.b$.
35. `TO_nW` : $(Dp+2)\,nWn+2\,D.R.r\le TO$, in natural numbers.
36. `TO_40` : $40\,(Dp+2)\le TO$, in natural numbers.
37. `TO_11D2` : $11\,Dp^2\le TO$, in natural numbers.
38. `order_ge_rank_bound` : 

$$
D.R.r+2\,(2\cdot 5^4\cdot D.R.r)\,(Dp+1)\le TO,
$$

in natural numbers.
39. `TO_PP'` : $(TO:\mathbb R)\,PP\le L.\mathrm{sc}.b^{1/2}$, with real exponent $1/2$.
40. `precision_cube_order_sq_le` : 

$$
PP^3\,(TO:\mathbb R)^2\,L.\mathrm{sc}.x^{Cb}\le L.\mathrm{sc}.b.
$$

41. `precision_cube_order_sq_le_sqrt` : 

$$
PP^3\,(TO:\mathbb R)^2\le L.\mathrm{sc}.b^{1/2}.
$$

42. `TO_Dk` : 

$$
(Dp:\mathbb R)\,(D.R.k:\mathbb R)/(D.R.m:\mathbb R)\le (TO:\mathbb R).
$$

43. `Del_TO` : 

$$
(TO:\mathbb R)^2\le ((D.s.Del:\mathbb Q):\mathbb R).
$$

44. `Del_gap` : 

$$
\bigl((TO:\mathbb R)+(Dp:\mathbb R)+2\bigr)
\bigl((TO:\mathbb R)+(Dp:\mathbb R)+2+2\,(D.R.N\,D.R.m:\mathbb R)\bigr)
\le ((D.s.Del:\mathbb Q):\mathbb R).
$$

45. `heightBound_ge_order_sq` : 

$$
4\,(TO:\mathbb R)^2+2\,(D.R.t:\mathbb R)\le h0(L).
$$

46. `heightBound_ge_precision_degree` : 

$$
PP\,(Dp:\mathbb R)\,(D.R.f:\mathbb R)\,(D.R.m:\mathbb R)^2
\,(D.R.N\,D.R.m:\mathbb R)\,(TO:\mathbb R)
\le h0(L).
$$

47. `heightBound_ge_precision_cubic` : 

$$
PP\,\bigl((D.R.f:\mathbb R)(D.R.m:\mathbb R)(D.R.k:\mathbb R)\bigr)^3
\,(D.R.k:\mathbb R)/(D.R.m:\mathbb R)
\le h0(L).
$$

48. `heightBound_ge_order_product` : 

$$
ChT\,(TO:\mathbb R)\,(D.R.N\,D.R.m:\mathbb R)\,(D.R.f:\mathbb R)^2
\,(D.R.m:\mathbb R)^2\,(D.R.k:\mathbb R)\,(Dp:\mathbb R)\,PP
\le h0(L).
$$

49. `log_bound_le_sqrt` : 

$$
(TO:\mathbb R)\,(Dp:\mathbb R)^2\,\log(L.\mathrm{sc}.b)\,L.\mathrm{sc}.x^{Cb}
\le L.\mathrm{sc}.b.
$$

50. `TD2'` : 

$$
(TO:\mathbb R)\,(Dp:\mathbb R)^2\,\log(L.\mathrm{sc}.b)
\le L.\mathrm{sc}.b^{1/2}.
$$

51. `b_ge` : 

$$
CbN\,(D.R.r:\mathbb R)\,(D.R.m:\mathbb R)\,(D.R.k:\mathbb R)\,PP^2\,(Dp:\mathbb R)^3
\le L.\mathrm{sc}.b.
$$

52. `s_odd` : $s$ is odd.
53. `s_lo` : $D.R.r+5 < s$, in natural numbers.
54. `s_hi` : $s \le D.R.r+7$, in natural numbers.

---

## D4. `Formalism.BasicNotions.ParamsT.Cp_nonneg`

For implicit `D : D7`, `L : SizeData₂ D`, `P : ParameterChoice' D L` and explicit `T : ParamsT D L P`, the theorem states

$$
0 \le T.Cp.
$$

The proof uses the field `T.Cp_ge`, which says $1 \le T.Cp$, and transitivity with $0\le 1$.

---

## D5. `Formalism.BasicNotions.ParamsT.order_ge_max_linear_square`

For implicit `D, L, P` and explicit `T : ParamsT D L P`, the theorem states

$$
4\,T.Dp+4\le T.TO
\quad\land\quad
T.Dp^2\le T.TO,
$$

with the arithmetic in `ℕ`.

For the first inequality, the proof uses `T.TO_40`, which gives $40(Dp+2)\le TO$, together with the elementary inequality $4Dp+4\le 40(Dp+2)$. For the second, it uses `T.TO_11D2`, which gives $11Dp^2\le TO$, together with the elementary inequality $Dp^2\le 11Dp^2$.

---

## D6. `Formalism.BasicNotions.ParamsT.nW_40`

For implicit `D, L, P` and explicit `T : ParamsT D L P`, the theorem states

$$
40 \le T.nWn.
$$

The proof first derives $2\le D.R.f$ from the reference theorem `Formalism.HC.Frame.ord_pos` and the definitions of `Ranks.f` and `Ranks.n`. It next derives $6\le D.R.r$ from `D.R.two_le_m`, `D.R.m_add_three_le_k`, and the definition of `Ranks.r`. These give

$$
2\cdot 6\cdot (6+1)\le D.R.f\cdot D.R.r\cdot (D.R.r+1).
$$

Since also $40\le 2\cdot 6\cdot 7$, and the first conjunct of `T.nW_lo` says

$$
D.R.f\cdot D.R.r\cdot (D.R.r+1)\le T.nWn,
$$

transitivity yields $40\le T.nWn$.

---

## D7. `Formalism.BasicNotions.ParamsT.nW_even`

For implicit `D, L, P` and explicit `T : ParamsT D L P`, the theorem states

$$
\operatorname{Even}(T.nWn).
$$

The proof uses `T.nW_dvd`, which says $8\mid T.nWn$. Since $2\mid 8$, we get $2\mid T.nWn$, and the equivalence between evenness and divisibility by $2$ gives the result.

---

## D8. `Formalism.BasicNotions.ParamsT.nP_ge`

For implicit `D, L, P` and explicit `T : ParamsT D L P`, the theorem states

$$
8\,D.R.f\,D.R.r+4 \le T.nP,
$$

with natural-number arithmetic. The proof is immediate from the equality `T.nP_eq`, which says

$$
T.nP = 8\,D.R.f\,D.R.r+4.
$$

---

## D9. `Formalism.BasicNotions.ParamsT.four_dvd_nP`

For implicit `D, L, P` and explicit `T : ParamsT D L P`, the theorem states

$$
4 \mid T.nP.
$$

The proof rewrites `T.nP` using `T.nP_eq`, so it suffices to show

$$
4\mid 8\,D.R.f\,D.R.r+4.
$$

The witness is $2\,D.R.f\,D.R.r+1$, and a ring calculation gives

$$
4\,(2\,D.R.f\,D.R.r+1)=8\,D.R.f\,D.R.r+4.
$$

---

## D10. `Formalism.BasicNotions.ParamsT.even_nP₂`

For implicit `D, L, P` and explicit `T : ParamsT D L P`, the theorem states

$$
\operatorname{Even}(T.nP).
$$

The proof uses the previous theorem `T.four_dvd_nP`, which gives $4\mid T.nP$. Since $2\mid 4$, we obtain $2\mid T.nP$, and hence $T.nP$ is even by the equivalence between evenness and divisibility by $2$.

---

## D11. `Formalism.BasicNotions.ParamsT.PP_pos`

For implicit `D, L, P`, explicit `T : ParamsT D L P`, and an explicit hypothesis

$$
hZ : 0 < zBase(L),
$$

the theorem states

$$
0 < T.PP.
$$

The proof rewrites `T.PP` using `T.PP_eq`, so

$$
T.PP = T.CP \cdot (zBase L)^{T.eP}.
$$

The field `T.one_le_CP` gives $0<T.CP$. The hypothesis `hZ` and positivity of real powers give $0<(zBase L)^{T.eP}$. Therefore the product is positive.
