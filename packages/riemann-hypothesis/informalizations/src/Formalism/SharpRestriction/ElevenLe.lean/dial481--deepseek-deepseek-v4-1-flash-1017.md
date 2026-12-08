---
module: "src/Formalism/SharpRestriction/ElevenLe.lean"
declarations: ["Formalism.MainNotions.szTh", "Formalism.MainNotions.szNst", "Formalism.MainNotions.szlA", "Formalism.MainNotions.szlStar", "Formalism.MainNotions.szCond", "Formalism.MainNotions.SizeN", "Formalism.MainNotions.SizeM", "Formalism.MainNotions.SizeK", "Formalism.MainNotions.SizeKRel", "Formalism.MainNotions.SizeT", "Formalism.MainNotions.SizeCond", "Formalism.MainNotions.SizeQD", "Formalism.MainNotions.SizeTT", "Formalism.MainNotions.SizeLa", "Formalism.MainNotions.SizeRho", "Formalism.MainNotions.SizeBot", "Formalism.MainNotions.SizeDe2", "Formalism.MainNotions.SizeLw", "Formalism.MainNotions.SizeEta", "Formalism.MainNotions.SizeNodes", "Formalism.MainNotions.SizeLstar", "Formalism.MainNotions.SizeDel", "Formalism.MainNotions.SizeW", "Formalism.MainNotions.SizeBm", "Formalism.MainNotions.SizeXpp", "Formalism.MainNotions.SizeG", "Formalism.MainNotions.SizeTu", "Formalism.MainNotions.SizePde", "Formalism.MainNotions.SizeWords", "Formalism.MainNotions.SizesAt", "Formalism.MainNotions.SizesAt.eleven_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3663297976784fe53fc3ecd4fdb510060d785d81c3485f8b1255af45b25edd6d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 31, "undecided": 0, "verified": 31, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.MainNotions`, with `open Formalism.BasicNotions`. Most declarations have an implicit parameter $D : \texttt{D7}$ and an explicit parameter $L : \texttt{SizeData₂}\ D$. Here `D7` lies in `Type 1`, and `SizeData₂ D` lies in `Type`. For readability, in formulas below write

$$
R:=D.R,\qquad H:=D.host,\qquad W:=D.what₂,\qquad S:=L.sc.
$$

Thus $R.n,R.m,R.k,R.t,R.f,R.r,R.rS,R.N(j)$ are the corresponding fields and functions of $D.R$, and $S.x,S.eps,S.delta1,S.L,S.b,S.b',S.w''(n),S.X''(n),S.ez$ are the corresponding fields and functions of $L.sc$. Natural numbers are coerced to real numbers whenever they occur in a real expression. All logarithms are real logarithms, all square roots are real square roots, and powers are real powers. All definitions D1–D30 are noncomputable.

---

D1. `Formalism.MainNotions.szTh`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this defines a real number

$$
\mathrm{szTh}(L)=\frac{S.eps}{100}.
$$

---

D2. `Formalism.MainNotions.szNst`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this defines

$$
\mathrm{szNst}(L)=2\cdot (R.n:\mathbb R)\cdot S.delta1.
$$

---

D3. `Formalism.MainNotions.szlA`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this defines

$$
\mathrm{szlA}(L)=
\frac{(R.k:\mathbb R)\cdot S.x^{S.eps}}{(R.m:\mathbb R)\cdot L.de2}.
$$

---

D4. `Formalism.MainNotions.szlStar`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this defines

$$
\mathrm{szlStar}(L)=
\frac{(R.m:\mathbb R)\cdot S.b}
{(R.n:\mathbb R)\cdot (R.t:\mathbb R)^2\cdot
 \bigl((R.N(R.m):\mathbb R)+(R.t:\mathbb R)\bigr)\cdot S.L^2
 +(R.k:\mathbb R)\cdot (R.n:\mathbb R)^2\cdot
 \bigl(L.Sc+(R.t:\mathbb R)+S.L\bigr)}.
$$

---

D5. `Formalism.MainNotions.szCond`

This has implicit $D:\texttt{D7}$ and an explicit parameter $\_L:\texttt{SizeData₂}\ D$, which is ignored. It defines

$$
\mathrm{szCond}(\_L)=(H.QS:\mathbb R)\cdot (H.q:\mathbb R)\cdot (H.d:\mathbb R).
$$

---

D6. `Formalism.MainNotions.SizeN`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is the proposition

$$
S.x^{\,2+8S.eps-\mathrm{szTh}(L)}\le (R.n:\mathbb R)
\ \land\
(R.n:\mathbb R)\le S.x^{\,2+8S.eps+\mathrm{szTh}(L)}.
$$

---

D7. `Formalism.MainNotions.SizeM`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is the proposition

$$
S.x^{-\mathrm{szTh}(L)}\cdot \sqrt{S.x\cdot S.delta1}\le (R.m:\mathbb R)
\ \land\
(R.m:\mathbb R)\le S.x^{\mathrm{szTh}(L)}\cdot \sqrt{S.x\cdot S.delta1}.
$$

---

D8. `Formalism.MainNotions.SizeK`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is the proposition

$$
S.x^{\,9/2+10S.eps-\mathrm{szTh}(L)}\le (R.k:\mathbb R)
\ \land\
(R.k:\mathbb R)\le S.x^{\,9/2+10S.eps+\mathrm{szTh}(L)}.
$$

---

D9. `Formalism.MainNotions.SizeKRel`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is the conjunction of the following fourteen inequalities:

$$
\begin{aligned}
& S.x^{\mathrm{szTh}(L)}\cdot (R.m:\mathbb R)^5\cdot (R.f:\mathbb R)\cdot S.L\cdot S.x^{S.eps}
  \le (R.k:\mathbb R),\\
& 8\cdot L.CGam\cdot (R.m:\mathbb R)^5\cdot (R.f:\mathbb R)\cdot S.L
  \le (R.k:\mathbb R),\\
& (R.k:\mathbb R)\le \sqrt{S.x}\cdot (R.n:\mathbb R)\cdot
  \mathrm{rankBudget}(R,S.x,S.eps),\\
& \sqrt{\frac{(R.k:\mathbb R)}{(R.m:\mathbb R)}}\le
  \mathrm{rankBudget}(R,S.x,S.eps),\\
& (R.m:\mathbb R)^2\cdot S.L\le (R.k:\mathbb R),\\
& (R.m:\mathbb R)\cdot \sqrt{S.x}\cdot \log(S.x)\le (R.k:\mathbb R),\\
& S.x^{\mathrm{szTh}(L)}\cdot (R.m:\mathbb R)^6\cdot S.L
  \le (R.k:\mathbb R)\cdot \log(R.k),\\
& S.x^{\mathrm{szTh}(L)}\cdot (R.m:\mathbb R)^3\cdot S.L\cdot \log(H.rdE)
  \le (R.k:\mathbb R)\cdot (\log(R.k))^2,\\
& \log(R.f)\le \sqrt{R.rS},\\
& (\log(R.f))^2\le (R.m:\mathbb R)^2\cdot S.L,\\
& S.x^{\mathrm{szTh}(L)}\cdot \log(\log(S.b))
  \le (R.r:\mathbb R)\cdot (R.f:\mathbb R)\cdot \log(R.r),\\
& S.x^{\mathrm{szTh}(L)}\cdot S.L\le (R.f:\mathbb R)\cdot \log(R.k),\\
& (R.f:\mathbb R)\le (R.m:\mathbb R)^2\cdot (R.n:\mathbb R),\\
& (R.f:\mathbb R)\le (R.r:\mathbb R)^2.
\end{aligned}
$$

---

D10. `Formalism.MainNotions.SizeT`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
1\le (R.t:\mathbb R)
\ \land\
(R.t:\mathbb R)\le S.x^{\,L.Ct+\mathrm{szTh}(L)}.
$$

---

D11. `Formalism.MainNotions.SizeCond`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
\mathrm{szCond}(L)^{36}\cdot (R.t:\mathbb R)^{150}\le \sqrt{S.b}.
$$

---

D12. `Formalism.MainNotions.SizeQD`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is the conjunction

$$
\begin{aligned}
& S.x^{S.ez/6}\le \log(H.q),\\
& S.x^{S.ez/5-S.ez/100}\le \log(H.q),\\
& \log(H.q)\le S.x^{S.eps/5+\mathrm{szTh}(L)},\\
& S.x^{S.ez/5-S.ez/100}\le \log(H.d),\\
& \log(H.d)\le S.x^{S.eps/5+\mathrm{szTh}(L)},\\
& |L.logDerivativeAtOne|\le S.x^{S.eps},\\
& 1\le H.rdE
  \ \land\
  H.rdE\le \frac{(H.QS:\mathbb R)}{2}\cdot
  \sqrt{(H.q:\mathbb R)\cdot (H.d:\mathbb R)}.
\end{aligned}
$$

---

D13. `Formalism.MainNotions.SizeTT`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
S.x^{-\mathrm{szTh}(L)}\cdot (R.n:\mathbb R)\cdot S.delta1
\le (H.TT.card:\mathbb R)
\ \land\
(H.TT.card:\mathbb R)\le \mathrm{szNst}(L).
$$

---

D14. `Formalism.MainNotions.SizeLa`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
S.x^{S.eps}\le L.LaG
\ \land\
L.LaG\le S.x^{S.eps+\mathrm{szTh}(L)}.
$$

---

D15. `Formalism.MainNotions.SizeRho`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
\frac{4\cdot \mathrm{szNst}(L)\cdot S.x^{S.eps}\cdot L.LaG}{(R.k:\mathbb R)}
+
\frac{S.x^{\mathrm{szTh}(L)}\cdot \log(S.x)\cdot L.LaG}{(R.k:\mathbb R)}
\le S.x^{-2}.
$$

---

D16. `Formalism.MainNotions.SizeBot`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
\forall t:H.TT,\qquad
(L.bT(t):\mathbb R)\le
S.b'+
\frac{\mathrm{szNst}(L)\cdot S.x^{S.eps}\cdot L.LaG\cdot S.b'}{(R.k:\mathbb R)}.
$$

---

D17. `Formalism.MainNotions.SizeDe2`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
S.x^{-S.eps}\le L.de2.
$$

---

D18. `Formalism.MainNotions.SizeLw`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
(H.Lw:\mathbb R)\le (\log S.x)^2.
$$

---

D19. `Formalism.MainNotions.SizeEta`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is the conjunction

$$
\begin{aligned}
& (R.t:\mathbb R)\le L.etaSz,\\
& L.etaSz\le
  \frac{S.b}{(R.t:\mathbb R)^3\cdot (R.f:\mathbb R)\cdot (R.k:\mathbb R)^3},\\
& \log(L.etaSz)\le S.x^{S.eps/4},\\
& (R.t:\mathbb R)\cdot L.etaSz\le \frac{S.w''(R.n)}{S.x},\\
& (R.m:\mathbb R)\cdot ((R.t:\mathbb R)+1)\cdot L.etaSz
  \le S.w''(R.n),\\
& (R.m:\mathbb R)\cdot (L.Sc+L.etaSz)
  \le S.w''(R.n)\cdot S.L,\\
& (R.N(R.m):\mathbb R)\cdot L.etaSz
  \le L.de2\cdot (R.m:\mathbb R)\cdot S.w''(R.n),\\
& L.etaSz^2\cdot (R.r:\mathbb R)\cdot S.L
  \le L.de2\cdot (R.m:\mathbb R)\cdot (S.w''(R.n))^2,\\
& (R.r:\mathbb R)\cdot (S.b'+L.Sc)\cdot \log(S.x)\cdot \mathrm{szlA}(L)
  \le L.de2\cdot (R.m:\mathbb R)\cdot S.b.
\end{aligned}
$$

---

D20. `Formalism.MainNotions.SizeNodes`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is the conjunction

$$
\begin{aligned}
& \frac{12S.b}{\mathrm{szlStar}(L)}+2(R.t:\mathbb R)+8
  \le \frac{L.etaSz}{(R.m:\mathbb R)},\\
& (R.k:\mathbb R)\cdot (R.t:\mathbb R)\cdot S.L
  \le \frac{L.etaSz}{(R.m:\mathbb R)},\\
& S.x^{\mathrm{szTh}(L)}\cdot (R.r:\mathbb R)^{19}\cdot
  (R.f:\mathbb R)^5\cdot S.L
  \le \frac{L.etaSz}{(R.m:\mathbb R)},\\
& 4(R.N(R.m):\mathbb R)^3+2(R.t:\mathbb R)+6
  \le \frac{L.etaSz}{(R.m:\mathbb R)},\\
& S.x^{\mathrm{szTh}(L)}\cdot (R.k:\mathbb R)\cdot
  (R.m:\mathbb R)^{9/2}
  \le \frac{L.etaSz}{(R.m:\mathbb R)},\\
& 2\bigl((R.r:\mathbb R)+(R.m:\mathbb R)(R.t:\mathbb R)\bigr)^3
  +(R.t:\mathbb R)+3
  \le \frac{L.etaSz}{(R.m:\mathbb R)},\\
& (R.N(R.m):\mathbb R)\cdot (R.m:\mathbb R)^{10}
  \le \frac{L.etaSz}{(R.m:\mathbb R)}.
\end{aligned}
$$

---

D21. `Formalism.MainNotions.SizeLstar`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
S.b'+L.Sc+L.etaSz+\frac{S.b}{\mathrm{szlStar}(L)}
< \mathrm{szlStar}(L)
$$

and

$$
2L.etaSz+(R.t:\mathbb R)+\frac{8S.b}{\mathrm{szlStar}(L)}+7
< \mathrm{szlStar}(L).
$$

---

D22. `Formalism.MainNotions.SizeDel`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is the conjunction

$$
\begin{aligned}
& (R.N(R.m):\mathbb R)\cdot (R.m:\mathbb R)^{10}
  \le (D.s.Del:\mathbb R),\\
& S.x^{\mathrm{szTh}(L)}\cdot (R.m:\mathbb R)\cdot (R.N(R.m):\mathbb R)
  \le (D.s.Del:\mathbb R),\\
& \log(D.s.Del:\mathbb R)\le \frac{S.x^{S.eps/4}}{2},\\
& (R.k:\mathbb R)\cdot L.Sc\le S.w''(R.n),\\
& S.x^{\mathrm{szTh}(L)}\cdot (R.m:\mathbb R)\cdot (R.k:\mathbb R)\cdot
  (D.s.Del:\mathbb R)\le S.w''(R.n),\\
& 4L.Sc\le \frac{L.LaG\cdot S.b'}{(R.k:\mathbb R)},\\
& 4S.x^{\mathrm{szTh}(L)}\cdot (R.k:\mathbb R)^2\cdot
  (D.s.Del:\mathbb R)\le L.LaG\cdot S.b',\\
& S.x^{\mathrm{szTh}(L)}\cdot (R.m:\mathbb R)\cdot \log(H.v)
  \le (R.k:\mathbb R).
\end{aligned}
$$

---

D23. `Formalism.MainNotions.SizeW`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
\sqrt{S.b}\le S.w''(R.n).
$$

---

D24. `Formalism.MainNotions.SizeBm`

This has implicit $D:\texttt{D7}$ and an explicit parameter $\_L:\texttt{SizeData₂}\ D$, which is ignored. It is the proposition

$$
\forall \tau:W.Tau,\ \forall h:0<R.m,\qquad
\bigl((D.hc(\tau)).b\langle R.m-1,\cdot\rangle:\mathbb R\bigr)
\le
2\bigl((D.hc(\tau)).b\langle 0,h\rangle:\mathbb R\bigr).
$$

Here the first index is the element $R.m-1$ of $\mathrm{Fin}(R.m)$, and the second is the element $0$ of $\mathrm{Fin}(R.m)$ with proof $h$.

---

D25. `Formalism.MainNotions.SizeXpp`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
\forall j\,\tau\,j'\,\tau',\quad
1\le j\to j\le R.m\to 1\le j'\to j'\le R.m\to
$$

$$
wj(D,j,\tau)\le S.X''(R.n)\cdot wj(D,j',\tau').
$$

Here $j,j':\mathbb N$, $\tau,\tau':W.Tau$, and $wj$ is `Formalism.BasicNotions.wj`.

---

D26. `Formalism.MainNotions.SizeG`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
\forall i,j:\mathrm{Fin}(2),\qquad
\bigl((R.k:\mathbb R)\cdot S.b\bigr)^8\le (H.g(i):\mathbb R)
$$

and

$$
(H.g(i):\mathbb R)\le 2(H.g(j):\mathbb R)
$$

and

$$
\log(H.g(i):\mathbb R)\le S.x^{\mathrm{szTh}(L)}\cdot S.L.
$$

---

D27. `Formalism.MainNotions.SizeTu`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
\forall u:W.Word,\qquad
\log\bigl((D.mem(u)).A.T:\mathbb R\bigr)
\le S.x^{\mathrm{szTh}(L)}\cdot (R.m:\mathbb R)\cdot S.L.
$$

---

D28. `Formalism.MainNotions.SizePde`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is

$$
\log(H.pde:\mathbb R)\le S.L
\ \land\
\log(H.pde':\mathbb R)\le S.L.
$$

---

D29. `Formalism.MainNotions.SizeWords`

This has implicit $D:\texttt{D7}$ and an explicit parameter $\_L:\texttt{SizeData₂}\ D$, which is ignored. It is the proposition, in $\mathbb N$,

$$
\operatorname{card}(W.Word)\le 2^{R.k-3},
$$

where the cardinality uses the Fintype instance $D.wordFin$ on $W.Word$, and the subtraction $R.k-3$ is natural-number subtraction.

---

D30. `Formalism.MainNotions.SizesAt`

For implicit $D:\texttt{D7}$ and explicit $L:\texttt{SizeData₂}\ D$, this is the right-associated conjunction, in the following order, of

$$
\mathrm{SizeN}(L),\ \mathrm{SizeM}(L),\ \mathrm{SizeK}(L),\ \mathrm{SizeKRel}(L),
$$

$$
\mathrm{SizeT}(L),\ \mathrm{SizeCond}(L),\ \mathrm{SizeQD}(L),\ \mathrm{SizeTT}(L),
$$

$$
\mathrm{SizeLa}(L),\ \mathrm{SizeRho}(L),\ \mathrm{SizeBot}(L),\ \mathrm{SizeDe2}(L),
$$

$$
\mathrm{SizeLw}(L),\ \mathrm{SizeEta}(L),\ \mathrm{SizeNodes}(L),\ \mathrm{SizeLstar}(L),
$$

$$
\mathrm{SizeDel}(L),\ \mathrm{SizeW}(L),\ \mathrm{SizeBm}(L),\ \mathrm{SizeXpp}(L),
$$

$$
\mathrm{SizeG}(L),\ \mathrm{SizePde}(L),\ \mathrm{SizeWords}(L),
$$

and finally

$$
11\le H.splitBound.
$$

Thus the final conjunct of $\mathrm{SizesAt}(L)$ is $11\le D.host.splitBound$.

---

D31. `Formalism.MainNotions.SizesAt.eleven_le`

The theorem has implicit $D:\texttt{D7}$ and implicit $L:\texttt{SizeData₂}\ D$, and explicit hypothesis

$$
S:\mathrm{SizesAt}(L).
$$

It concludes

$$
11\le D.host.splitBound.
$$

The proof is by extracting the final conjunct of the right-associated conjunction defining `SizesAt`. Concretely, it takes the repeated second projection of $S$ twenty-three times, reaching the last conjunct $11\le D.host.splitBound$. No other earlier named result is used.
