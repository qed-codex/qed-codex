---
module: "src/Formalism/SharpRestriction/GrowthBounds/IsResidueClassZero.lean"
declarations: ["Formalism.MainNotions.G.Consts", "Formalism.MainNotions.G.Consts.Nonneg", "Formalism.MainNotions.G.HH", "Formalism.MainNotions.G.hG", "Formalism.MainNotions.G.KG", "Formalism.MainNotions.G.rG", "Formalism.MainNotions.G.N1", "Formalism.MainNotions.G.Gp", "Formalism.MainNotions.G.cG", "Formalism.MainNotions.G.Nm", "Formalism.MainNotions.G.L1", "Formalism.MainNotions.G.L2", "Formalism.MainNotions.G.Nstar", "Formalism.MainNotions.G.La", "Formalism.MainNotions.G.rho", "Formalism.MainNotions.G.rhoB", "Formalism.MainNotions.G.CbLarge", "Formalism.MainNotions.G.rho_le_rhoB", "Formalism.MainNotions.G.InBand0", "Formalism.MainNotions.G.InBand", "Formalism.MainNotions.G.Qp", "Formalism.MainNotions.G.gam", "Formalism.MainNotions.G.c0num", "Formalism.MainNotions.G.IsResidueClassZero", "Formalism.MainNotions.G.IsSg", "Formalism.MainNotions.G.IsTopPl", "Formalism.MainNotions.G.IsThickPl", "Formalism.MainNotions.G.IsThinPl", "Formalism.MainNotions.G.Inst", "Formalism.MainNotions.G.fill", "Formalism.MainNotions.G.kaJ", "Formalism.MainNotions.G.fillG", "Formalism.MainNotions.G.NplusF", "Formalism.MainNotions.G.DIIf", "Formalism.MainNotions.G.DIf", "Formalism.MainNotions.G.tIIf", "Formalism.MainNotions.G.kapIIf", "Formalism.MainNotions.G.dMinus", "Formalism.MainNotions.G.c6f", "Formalism.MainNotions.G.kapLoc", "Formalism.MainNotions.G.al", "Formalism.MainNotions.G.winA", "Formalism.MainNotions.G.winB", "Formalism.MainNotions.G.fl", "Formalism.MainNotions.G.aL", "Formalism.MainNotions.G.bL", "Formalism.MainNotions.G.plGG", "Formalism.MainNotions.G.LatInst"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e01399b6d5ada8c958e04980fbeabdf6e62807db82f27e19c7b6c2e069e76cd6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 105, "undecided": 40, "verified": 48, "wrong": 17}
---

# Setting

The module is in the namespace `Formalism.MainNotions.G` and inside a `noncomputable section`; every definition below is noncomputable. It opens the scoped notation `BigOperators` and the namespaces `NumberField`, `Formalism.FrobeniusOrbits`, and `Formalism.BasicNotions`.

I use $\lceil x\rceil_{\mathbb N}$ for the natural ceiling (`⌈x⌉₊`) and $\lceil x\rceil_{\mathbb Z}$ for the integer ceiling (`⌈x⌉`). For an integer ceiling $\lceil x\rceil_{\mathbb Z}$, I write $\operatorname{toNat}(\lceil x\rceil_{\mathbb Z})$ for its conversion to a natural number. I write $\lfloor x\rfloor$ for the integer floor. Infinite sums $\sum'$ are over $\mathbb N$. I abbreviate $\operatorname{resChar}_D(w)=$ `D.what₂.places.resChar w`, and $\operatorname{lifts}(D)=$ `SizeData₂.lifts D`.

The structures `Consts` and `Inst D L` are small and live in `Type`. The structure `LatInst D` lives in `Type 1`, because its `Lv` field stores `Levels`, which is a `Type 1` family. The abbreviation `HH D` is a small type.

After declaration D38, the variables `D : D7` and `L : SizeData₂ D` are implicit section variables unless explicitly mentioned. Some definitions use classical choice or classical logic; this does not change their mathematical statements.

---

D1. `Formalism.MainNotions.G.Consts`

This is a structure in `Type` with the following fields, in order, all of type $\mathbb R$:
`La`, `rho`, `kII`, `tII`, `DII`, `szII`, `kII'`, `DI`, `kappaThresholdOne`, `kappaThresholdTwo`, `kI`, `dl1`, `dl2`, `Pr1`, `CN`.

D2. `Formalism.MainNotions.G.Consts.Nonneg`

For $K:\text{Consts}$, the proposition $K.\mathrm{Nonneg}$ is the conjunction, in order:

$$
0\le K.La,\quad
0\le K.rho,\quad
0\le K.kII,\quad
0\le K.tII,\quad
0\le K.DII,\quad
0\le K.szII,\quad
0\le K.kII',\quad
0\le K.DI,
$$

$$
0\le K.kappaThresholdOne,\quad
0\le K.kappaThresholdTwo,\quad
0\le K.kI,\quad
0\le K.dl1,\quad
0\le K.dl2,\quad
0\le K.Pr1,\quad
0\le K.CN.
$$

D3. `Formalism.MainNotions.G.HH`

For $D:D7$, this abbreviation defines

$$
HH(D):=D.R.A.
$$

It is a type.

D4. `Formalism.MainNotions.G.hG`

For $s:\text{Scale}$,

$$
hG(s)=2+8\,s.eps.
$$

This is a real number.

D5. `Formalism.MainNotions.G.KG`

For $s:\text{Scale}$,

$$
KG(s)=\left\lceil \frac{8\,(hG(s)+2)}{s.eps}\right\rceil_{\mathbb N}.
$$

This is a natural number.

D6. `Formalism.MainNotions.G.rG`

For $s:\text{Scale}$,

$$
rG(s)=KG(s)+1.
$$

This is a natural number.

D7. `Formalism.MainNotions.G.N1`

For $s:\text{Scale}$,

$$
N1(s)=\operatorname{orbitWindowCount}(rG(s),\,s.delta1,\,hG(s),\,s.x).
$$

This is a natural number.

D8. `Formalism.MainNotions.G.Gp`

For $s:\text{Scale}$,

$$
Gp(s)=\operatorname{goodG'}(rG(s),\,s.delta1,\,hG(s),\,s.x).
$$

This is a natural number.

D9. `Formalism.MainNotions.G.cG`

For $D:D7$ and $L:\text{SizeData}_2(D)$,

$$
cG(L)=4\,L.Sc.
$$

This is a real number.

D10. `Formalism.MainNotions.G.Nm`

For $D:D7$,

$$
Nm(D)=(D.R.N(D.R.m):\mathbb R).
$$

This is a real number.

D11. `Formalism.MainNotions.G.L1`

For $D:D7$, $s:\text{Scale}$, and $p:\mathbb N$,

$$
L1(D,s,p)=
\left\lceil
\log_p\!\left(\left((D.R.k:\mathbb R)\,s.x^{\mathrm{Scale}.A}\right)^4\right)
\right\rceil_{\mathbb N}.
$$

Here the logarithm is the real logarithm with base $p$, and $p$ is coerced to $\mathbb R$.

D12. `Formalism.MainNotions.G.L2`

For $D:D7$ and $s:\text{Scale}$,

$$
L2(D,s)=2\cdot \sup\{\,l\in\mathbb N\mid
\exists p:\mathbb N,\ p\text{ prime},\ D.host.cls(p)=\text{inertClass},\ l=L1(D,s,p)\,\}.
$$

The supremum is taken in $\mathbb N$.

D13. `Formalism.MainNotions.G.Nstar`

For $D:D7$ and $s:\text{Scale}$,

$$
Nstar(D,s)=2\,(D.R.n:\mathbb R)\,s.delta1.
$$

This is a real number.

D14. `Formalism.MainNotions.G.La`

For $K:\text{Consts}$ and $s:\text{Scale}$,

$$
La(K,s)=K.La\cdot (N1(s):\mathbb R)^2\cdot \log(s.a).
$$

This is a real number.

D15. `Formalism.MainNotions.G.rho`

For $D:D7$, $K:\text{Consts}$, and $s:\text{Scale}$,

$$
\rho(D,K,s)=
\frac{4\,Nstar(D,s)\,s.x^{s.eps}\,La(K,s)}{D.R.k}
+
\frac{K.rho\,(N1(s):\mathbb R)\,La(K,s)}{D.R.k}.
$$

All divisions are in $\mathbb R$.

D16. `Formalism.MainNotions.G.rhoB`

For $D:D7$, $K:\text{Consts}$, and $s:\text{Scale}$,

$$
\rho_B(D,K,s)=
\frac{4\,Nstar(D,s)\,s.x^{s.eps}\,La(K,s)}{D.R.k}
+
\frac{K.rho\,K.CN\,\log(s.x)\,La(K,s)}{D.R.k}.
$$

D17. `Formalism.MainNotions.G.CbLarge`

For $K:\text{Consts}$ and $s:\text{Scale}$,

$$
CbLarge(K,s)\quad\text{means}\quad (N1(s):\mathbb R)\le K.CN\,\log(s.x).
$$

This is a proposition.

D18. `Formalism.MainNotions.G.rho_le_rhoB`

Statement. For $D:D7$, $K:\text{Consts}$, $s:\text{Scale}$, if

$$
0\le K.rho,\qquad 0\le La(K,s),\qquad CbLarge(K,s),
$$

then

$$
\rho(D,K,s)\le \rho_B(D,K,s).
$$

Proof. The proof unfolds $\rho$ and $\rho_B$. The first summand is common. From $CbLarge(K,s)$, multiplying by the nonnegative $K.rho$ gives

$$
K.rho\,(N1(s):\mathbb R)\le K.rho\,(K.CN\log(s.x)).
$$

Multiplying by the nonnegative $La(K,s)$, dividing by the nonnegative real $(D.R.k:\mathbb R)$, and rearranging the right-hand side by ring identities yields the desired comparison of the second summands; linear arithmetic then gives the inequality.

D19. `Formalism.MainNotions.G.InBand0`

For $D:D7$, $K:\text{Consts}$, $s:\text{Scale}$, and $p:\mathbb N$, the proposition $InBand0(D,K,s,p)$ means

$$
s.p0(D.R.k)\le (p:\mathbb R),\qquad (p:\mathbb R)<s.X',
$$

and there exists $d:\mathbb N$ such that

$$
1\le d,\qquad
s.X'\,(1-\rho(D,K,s))\le (p:\mathbb R)^d,\qquad
(p:\mathbb R)^d\le s.X'\,(1+\rho(D,K,s)).
$$

D20. `Formalism.MainNotions.G.InBand`

This is the same definition as D19, with $\rho(D,K,s)$ replaced by $\rho_B(D,K,s)$:

$$
s.p0(D.R.k)\le (p:\mathbb R),\qquad (p:\mathbb R)<s.X',
$$

and there exists $d:\mathbb N$ such that

$$
1\le d,\qquad
s.X'\,(1-\rho_B(D,K,s))\le (p:\mathbb R)^d,\qquad
(p:\mathbb R)^d\le s.X'\,(1+\rho_B(D,K,s)).
$$

D21. `Formalism.MainNotions.G.Qp`

For $s:\text{Scale}$ and $p:\mathbb N$,

$$
Qp(s,p)=(p:\mathbb R)^{Gp(s)}.
$$

D22. `Formalism.MainNotions.G.gam`

For $p:\mathbb N$,

$$
gam(p)=\frac{(p:\mathbb R)}{(p:\mathbb R)^2-1}.
$$

D23. `Formalism.MainNotions.G.c0num`

For $D:D7$ and $L:\text{SizeData}_2(D)$,

$$
c0num(L)=2\,L.sc.b'+2\,cG(L).
$$

D24. `Formalism.MainNotions.G.frobSet`

For $D:D7$ and $p:\mathbb N$, $frobSet(D,p)$ is the set of $g:D.R.GG$ for which there exist a prime ideal $P$ of the ring of integers of $D.host.E$, a proof that $P$ lies over the ideal generated by $(p:\mathbb Z)$, and an automorphism $\sigma$ of $D.host.E$ over $\mathbb Q$, such that $\sigma$ is an arithmetic Frobenius at $P$ over $\mathbb Z$ and $D.host.galE(\sigma)=g$.

D25. `Formalism.MainNotions.G.hP`

For $D:D7$ and $p:\mathbb N$, $hP(D,p):HH(D)$ is defined by classical choice as follows. Choose an arbitrary element $g:D.R.GG$ satisfying $g\in frobSet(D,p)$ if one exists, using `Classical.epsilon`; otherwise the choice is arbitrary. Take the second coordinate of $g$ in the product $GG=G0\times MA$, and apply `D.R.iotaInv` to this element of $MA$. The result lies in $D.R.A=HH(D)$.

D26. `Formalism.MainNotions.G.IsResidueClassZero`

For $D:D7$ and $p:\mathbb N$, this abbreviation means

$$
D.host.cls(p)=\text{inertClass}.
$$

D27. `Formalism.MainNotions.G.IsSg`

For $D:D7$ and $p:\mathbb N$, this abbreviation means

$$
D.host.cls(p)=\text{signal}.
$$

D28. `Formalism.MainNotions.G.HEv`

For $D:D7$ and $p:\mathbb N$,

$$
HEv(D,p)\quad\text{means}\quad \operatorname{Even}(\operatorname{addOrderOf}(hP(D,p))).
$$

D29. `Formalism.MainNotions.G.IsCs`

For $D:D7$ and $p:\mathbb N$,

$$
IsCs(D,p)\quad\text{means}\quad
IsResidueClassZero(D,p)
\land \operatorname{Odd}(\operatorname{addOrderOf}(hP(D,p)))
\land hP(D,p)\ne 0.
$$

D30. `Formalism.MainNotions.G.HEv.ne_zero`

Statement. For $D:D7$, $p:\mathbb N$, and $h:HEv(D,p)$,

$$
hP(D,p)\ne 0.
$$

Proof. Assume $hP(D,p)=0$. Then its additive order is $1$ by `addOrderOf_zero`. The hypothesis $HEv(D,p)$ becomes $\operatorname{Even}(1)$, contradicting `Nat.not_even_one`.

D31. `Formalism.MainNotions.G.HEv.not_isCs`

Statement. For $D:D7$, $p:\mathbb N$, and $h:HEv(D,p)$,

$$
\neg\, IsCs(D,p).
$$

Proof. If $IsCs(D,p)$ held, its second conjunct would give $\operatorname{Odd}(\operatorname{addOrderOf}(hP(D,p)))$, contradicting the evenness in $h$.

D32. `Formalism.MainNotions.G.class_zero_trichotomy`

Statement. For $D:D7$, $p:\mathbb N$, if $IsResidueClassZero(D,p)$, then

$$
HEv(D,p)\ \lor\ hP(D,p)=0\ \lor\ IsCs(D,p).
$$

Proof. Split on whether $\operatorname{addOrderOf}(hP(D,p))$ is even. If it is even, the left disjunct holds. Otherwise split on whether $hP(D,p)=0$. If so, the middle disjunct holds. If not, then the order is odd and $hP(D,p)\ne 0$, so together with $IsResidueClassZero(D,p)$ the right disjunct $IsCs(D,p)$ holds.

D33. `Formalism.MainNotions.G.IsCs.three_le`

Statement. For $D:D7$, $p:\mathbb N$, if $IsCs(D,p)$, then

$$
3\le \operatorname{addOrderOf}(hP(D,p)).
$$

Proof. From $IsCs(D,p)$ we have that the order is odd and $hP(D,p)\ne 0$. If the order were $1$, then `addOrderOf_nsmul_eq_zero` gives $1\cdot hP(D,p)=0$, hence $hP(D,p)=0$, contradiction. Since the order is odd, write it as $2k+1$; because it is not $1$, we have $k\ge 1$, so the order is at least $3$.

D34. `Formalism.MainNotions.G.partner`

For $D:D7$, $p:\mathbb N$, $t:HH(D)$, and $e:\mathbb N$,

$$
partner(D,p,t,e)=
\bigl(\operatorname{decide}(IsSg(D,p)\land \operatorname{Odd}(e)),\ t+e\cdot hP(D,p)\bigr).
$$

The first coordinate is a Boolean, true exactly when $IsSg(D,p)$ and $e$ is odd; the second is an element of $HH(D)$ in additive notation.

D35. `Formalism.MainNotions.G.IsTopPl`

For $D:D7$ and $z:\mathbb B\times HH(D)$, $IsTopPl(D,z)$ means

$$
z.1=\text{false}\quad\text{and}\quad z.2\in D.host.TT.
$$

D36. `Formalism.MainNotions.G.IsThickPl`

For $D:D7$ and $z:\mathbb B\times HH(D)$, $IsThickPl(D,z)$ means

$$
z.1=\text{true}\quad\text{and}\quad
z.2\in D.host.T2.\mathrm{image}\bigl(s\mapsto D.R.dig(s)+D.host.u0\bigr).
$$

D37. `Formalism.MainNotions.G.IsThinPl`

For $D:D7$ and $z:\mathbb B\times HH(D)$,

$$
IsThinPl(D,z)\quad\text{means}\quad
\neg IsTopPl(D,z)\land \neg IsThickPl(D,z).
$$

D38. `Formalism.MainNotions.G.Inst`

For $D:D7$ and $L:\text{SizeData}_2(D)$, this is a structure in `Type` with the following fields, in order.

- `bs : HH(D) → HH(D) → HH(D)`.
- `bs_orb : ∀ h t, ∃ i:ℕ, bs(h,t)+i\cdot h=t`.
- `bs_step : ∀ h t, bs(h,t+h)=bs(h,t)`.
- `off : ℕ → (𝔹 × HH(D)) → ℝ`.
- `off_top : ∀ j z, IsTopPl(D,z) → L.sc.b'/L.sc.x \le off(j,z) \le L.sc.b'/L.sc.x+L.etaSz`.
- `off_thin : ∀ j z, IsThinPl(D,z) → L.sc.w''(D.R.n) \le off(j,z) \le L.sc.w''(D.R.n)+L.etaSz`.
- `off_thick : ∀ j z, IsThickPl(D,z) → L.sc.b \le off(j,z) \le L.sc.b+L.etaSz+1`.
- `kapI : ℕ → (n':ℕ) → \mathrm{Finset}(\mathrm{Fin}\,n') → (\mathrm{Fin}\,n'\to\mathbb Z) → (\mathrm{Fin}\,n'\to\mathbb Z) → ℝ`.
- `ep : ℕ → ℕ`.

D39. `Formalism.MainNotions.G.fill`

For $X:\text{Inst}(D,L)$, $b:HH(D)\to\mathbb Z$, $j:\mathbb N$, and $z:\mathbb B\times HH(D)$,

$$
fill(X,b,j,z)=
\begin{cases}
(b(z.2):\mathbb R),& z.1=\text{false}\ \text{and}\ z.2\in D.host.TT,\\
0,& \text{otherwise},
\end{cases}
\;+\; X.off(j,z).
$$

D40. `Formalism.MainNotions.G.kaJ`

For $D:D7$ and $j:\mathbb N$,

$$
kaJ(D,j)=\frac{(D.R.k:\mathbb R)+(2(j:\mathbb R)-1)((D.R.t:\mathbb R)+1)}{2}.
$$

D41. `Formalism.MainNotions.G.fillG`

For $X:\text{Inst}(D,L)$, $b:HH(D)\to\mathbb Z$, $j:\mathbb N$, and $z:\mathbb B\times HH(D)$,

$$
fillG(X,b,j,z)=fill(X,b,j,z)-kaJ(D,j).
$$

D42. `Formalism.MainNotions.G.stepP`

For $D:D7$ and $p:\mathbb N$,

$$
stepP(D,p)=
\begin{cases}
2\cdot hP(D,p),& IsSg(D,p),\\
hP(D,p),& \text{otherwise}.
\end{cases}
$$

The scalar multiplication is in the additive group $HH(D)$.

D43. `Formalism.MainNotions.G.nP`

For $D:D7$ and $p:\mathbb N$,

$$
nP(D,p)=
\begin{cases}
2\,\operatorname{addOrderOf}(2\cdot hP(D,p)),& IsSg(D,p),\\
\operatorname{addOrderOf}(hP(D,p)),& \text{otherwise}.
\end{cases}
$$

D44. `Formalism.MainNotions.G.reps`

For $X:\text{Inst}(D,L)$ and $p:\mathbb N$,

$$
reps(X,p)=\operatorname{image}_{t\mapsto X.bs(stepP(D,p),t)}\bigl(\mathrm{univ}:HH(D)\bigr).
$$

This is a finite set of elements of $HH(D)$.

D45. `Formalism.MainNotions.G.topsOn`

For $X:\text{Inst}(D,L)$, $p:\mathbb N$, and $t_0:HH(D)$,

$$
topsOn(X,p,t_0)=\{t\in D.host.TT\mid X.bs(stepP(D,p),t)=t_0\}.
$$

D46. `Formalism.MainNotions.G.Nv`

For $X:\text{Inst}(D,L)$, $p:\mathbb N$, and $t_0:HH(D)$,

$$
Nv(X,p,t_0)=\operatorname{card}(topsOn(X,p,t_0)).
$$

D47. `Formalism.MainNotions.G.topsPos`

For $D:D7$, $p:\mathbb N$, and $t_0:HH(D)$,

$$
topsPos(D,p,t_0)=
\{i\in\mathrm{Fin}(\operatorname{addOrderOf}(hP(D,p)))\mid
t_0+(i:\mathbb N)\cdot hP(D,p)\in D.host.TT\}.
$$

Here $i$ is coerced to $\mathbb N$ in the scalar multiplication.

D48. `Formalism.MainNotions.G.wPos`

For $D:D7$, $p:\mathbb N$, $t_0:HH(D)$, and $a:HH(D)\to\mathbb Z$,

$$
wPos(D,p,t_0,a):\mathrm{Fin}(\operatorname{addOrderOf}(hP(D,p)))\to\mathbb Z
$$

is the function

$$
i\mapsto a\bigl(t_0+(i:\mathbb N)\cdot hP(D,p)\bigr).
$$

D49. `Formalism.MainNotions.G.IsV`

For $X:\text{Inst}(D,L)$, $p:\mathbb N$, and $t:HH(D)$, $IsV(X,p,t)$ means there exists $i:\mathbb N$ such that

$$
i<nP(D,p),\qquad \operatorname{Even}(i),\qquad
X.bs(stepP(D,p),t)+i\cdot hP(D,p)=t.
$$

D50. `Formalism.MainNotions.G.Good`

For $X:\text{Inst}(D,L)$, $p:\mathbb N$, and $t_0:HH(D)$,

$$
Good(X,p,t_0)=
\operatorname{IsGoodOrbit}\bigl(
\operatorname{addOrderOf}(hP(D,p)),\,
topsPos(D,p,t_0),\,
L2(D,L.sc),\,
KG(L.sc),\,
rG(L.sc),\,
L.sc.delta1,\,
hG(L.sc),\,
L.sc.x
\bigr).
$$

D51. `Formalism.MainNotions.G.NplusF`

For $s:\text{Scale}$ and $n':\mathbb N$,

$$
NplusF(s,n')=40\,(n':\mathbb R)\,s.delta1.
$$

D52. `Formalism.MainNotions.G.DIIf`

For $K:\text{Consts}$, $L:\text{SizeData}_2(D)$, and $p,n':\mathbb N$,

$$
DIIf(K,L,p,n')=
\left\lceil
K.DII\,NplusF(L.sc,n')\,
\bigl((N1(L.sc):\mathbb R)^3+(rG(L.sc):\mathbb R)^5+(D.R.k:\mathbb R)^2\bigr)
\log_p(L.sc.a)
\right.
$$

$$
\left.
+2(rG(L.sc):\mathbb R)(n':\mathbb R)cG(L)
+(rG(L.sc):\mathbb R)NplusF(L.sc,n')\,c0num(L)
\right\rceil_{\mathbb N}.
$$

D53. `Formalism.MainNotions.G.DIf`

For $K:\text{Consts}$, $L:\text{SizeData}_2(D)$, and $p,n':\mathbb N$,

$$
DIf(K,L,p,n')=
\left\lceil
K.DI\,NplusF(L.sc,n')\,
\bigl(L.sc.x^{\mathrm{Scale}.A/2}\bigr)^2\,
\bigl((N1(L.sc):\mathbb R)^5+(D.R.k:\mathbb R)^3\bigr)
\log_p(L.sc.a)
\right\rceil_{\mathbb N}.
$$

D54. `Formalism.MainNotions.G.tIIf`

For $K:\text{Consts}$, $L:\text{SizeData}_2(D)$, and $p,n',N:\mathbb N$,

$$
tIIf(K,L,p,n',N)=
K.tII\,(rG(L.sc):\mathbb R)\,(N:\mathbb R)\,
\left(
\frac{La(K,L.sc)\,L.sc.a}{(p:\mathbb R)\,D.R.k}
+L.sc.a\,(p:\mathbb R)^{-(L1(D,L.sc,p):\mathbb R)}
+c0num(L)
+(D.R.k:\mathbb R)\,Qp(L.sc,p)
\right)
$$

$$
+2(rG(L.sc):\mathbb R)(n':\mathbb R)cG(L).
$$

D55. `Formalism.MainNotions.G.kapIIf`

For $K:\text{Consts}$, $L:\text{SizeData}_2(D)$, and $N:\mathbb N$,

$$
kapIIf(K,L,N)=
\min\left(1,\;
K.kII\,(N:\mathbb R)\,(rG(L.sc):\mathbb R)^2\,(D.R.k:\mathbb R)\,
L.sc.x^{-\mathrm{Scale}.A}
\right).
$$

D56. `Formalism.MainNotions.G.dMinus`

For $n':\mathbb N$, $TT:\mathrm{Finset}(\mathrm{Fin}\,n')$, and $y:\mathrm{Fin}\,n'$, $dMinus(TT,y)$ is the least natural number $d$ satisfying

$$
0<d,\qquad d\le n',\qquad
\mathrm{posAdd}(y,n'-d)\in TT,\qquad
\operatorname{IsTypeV}(\mathrm{posAdd}(y,n'-d)),
$$

if such a $d$ exists; otherwise it is $0$. The definition uses classical choice.

D57. `Formalism.MainNotions.G.c6f`

For $K:\text{Consts}$, $L:\text{SizeData}_2(D)$, and $p,n':\mathbb N$,

$$
c6f(K,L,p,n')=
8((DIf(K,L,p,n'):\mathbb R)+1)
+K.kappaThresholdTwo\,NplusF(L.sc,n')\,(D.R.k:\mathbb R)\log_p(L.sc.a)
$$

$$
+4\,NplusF(L.sc,n')\,cG(L)+2(n':\mathbb R)cG(L).
$$

D58. `Formalism.MainNotions.G.tIf`

For $K:\text{Consts}$, $L:\text{SizeData}_2(D)$, $p,n':\mathbb N$, $TT:\mathrm{Finset}(\mathrm{Fin}\,n')$, and $a,b:\mathrm{Fin}\,n'\to\mathbb Z$,

$$
tIf(K,L,p,n',TT,a,b)=
\sum_{\substack{y\in TT\\ \neg IsTypeV(y)}}
\begin{cases}
0,& dMinus(TT,y)=0,\\
\min\left((b(y):\mathbb R),\,
\dfrac{(a(\mathrm{posAdd}(y,n'-dMinus(TT,y))):\mathbb R)}
{(p:\mathbb R)^{dMinus(TT,y)}}\right),& dMinus(TT,y)\ne 0,
\end{cases}
$$

$$
+K.kappaThresholdOne\,(TT.\mathrm{card}:\mathbb R)\,(N1(L.sc):\mathbb R)
\left(
\frac{L.sc.a}{(p:\mathbb R)^2}
+\frac{La(K,L.sc)\,L.sc.a}{(p:\mathbb R)\,D.R.k}
\right)
$$

$$
+K.kappaThresholdTwo\,(TT.\mathrm{card}:\mathbb R)
\left(
Qp(L.sc,p)\,c6f(K,L,p,n')
+(D.R.k:\mathbb R)Qp(L.sc,p)
+(D.R.k:\mathbb R)\log_p(L.sc.a)
+cG(L)
\right)
+2(n':\mathbb R)cG(L).
$$

D59. `Formalism.MainNotions.G.kapLoc`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $p,n':\mathbb N$, $TT:\mathrm{Finset}(\mathrm{Fin}\,n')$, and $a,b:\mathrm{Fin}\,n'\to\mathbb Z$,

$$
kapLoc(X,K,p,n',TT,a,b)=
\begin{cases}
kapIIf(K,L,TT.\mathrm{card}),& (p:\mathbb R)<L.sc.p0(D.R.k),\\
X.kapI(p,n',TT,a,b),& \text{otherwise}.
\end{cases}
$$

D60. `Formalism.MainNotions.G.al`

For $L:\text{SizeData}_2(D)$, $a:HH(D)\to\mathbb Z$, and $s:HH(D)$,

$$
al(L,a,s)=(a(s):\mathbb R)-2\,cG(L).
$$

D61. `Formalism.MainNotions.G.capU`

For $X:\text{Inst}(D,L)$, $b:HH(D)\to\mathbb Z$, $p,j:\mathbb N$, $s:HH(D)$, and $e:\mathbb N$,

$$
capU(X,b,p,j,s,e)=fillG(X,b,j,partner(D,p,s,e))+cG(L).
$$

D62. `Formalism.MainNotions.G.IsDist`

For $D:D7$, $p:\mathbb N$, $s,s':HH(D)$, and $e:\mathbb N$, $IsDist(D,p,s,s',e)$ means

$$
0<e,\qquad partner(D,p,s,e)=(\text{false},s'),
$$

and for every $e':\mathbb N$,

$$
0<e' \land e'<e \implies partner(D,p,s,e')\ne(\text{false},s').
$$

D63. `Formalism.MainNotions.G.Excl`

For $D:D7$, $p:\mathbb N$, $s:HH(D)$, and $e:\mathbb N$, $Excl(D,p,s,e)$ means

$$
\operatorname{Odd}(e)\land
\exists s'\in D.host.TT,\ s'\ne s\land IsDist(D,p,s,s',e).
$$

D64. `Formalism.MainNotions.G.dl`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $p:\mathbb N$, and $t_0:HH(D)$,

$$
dl(X,K,p,t_0)=
K.dl1\,(nP(D,p):\mathbb R)\,Nm(D)^2\,\log_p(2L.sc.a)
$$

$$
+K.dl2\,(Nv(X,p,t_0):\mathbb R)\,\bigl(\log_p(2L.sc.a)\bigr)^2.
$$

D65. `Formalism.MainNotions.G.g0`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, $p,j:\mathbb N$, and $t_0:HH(D)$,

$$
g0(X,K,a,b,p,j,t_0)=
\sum_{s\in topsOn(X,p,t_0)}
\sum_{e=0}^{\infty}
\begin{cases}
\max\left(0,\dfrac{al(L,a,s)}{(p:\mathbb R)^e}-capU(X,b,p,j,s,e)\right),
& \operatorname{Odd}(e)\land \neg Excl(D,p,s,e),\\
0,& \text{otherwise},
\end{cases}
$$

minus $dl(X,K,p,t_0)$.

D66. `Formalism.MainNotions.G.gU`

For the same parameters,

$$
gU(X,K,a,b,p,j,t_0)=
gam(p)\sum_{s\in topsOn(X,p,t_0)} al(L,a,s)
$$

$$
-\sum_{\substack{s\in topsOn(X,p,t_0)\\ \neg IsV(X,p,s)}}
\sum_{e=0}^{\infty}
\begin{cases}
\min\left(\dfrac{al(L,a,s)}{(p:\mathbb R)^e},\,capU(X,b,p,j,s,e)\right),
& \operatorname{Odd}(e),\\
0,& \text{otherwise},
\end{cases}
$$

minus $dl(X,K,p,t_0)$.

D67. `Formalism.MainNotions.G.Pr`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $b:HH(D)\to\mathbb Z$, $p,j:\mathbb N$, and $t_0:HH(D)$:
if $L.sc.p0(D.R.k)\le (p:\mathbb R)$, then

$$
Pr(X,K,b,p,j,t_0)=
\sum_{\substack{s\in topsOn(X,p,t_0)\\ \neg IsV(X,p,s)}}
\bigl(fillG(X,b,j,(\text{false},s))-(b(s):\mathbb R)\bigr)
$$

$$
+K.Pr1\,(nP(D,p):\mathbb R)\,
\bigl(L.sc.w''(D.R.n)+L.etaSz+cG(L)+Nm(D)\bigr).
$$

Otherwise,

$$
Pr(X,K,b,p,j,t_0)=
(rG(L.sc):\mathbb R)\Bigl(
(Nv(X,p,t_0):\mathbb R)(2L.sc.b'+cG(L))
$$

$$
+(nP(D,p):\mathbb R)\bigl(L.sc.w''(D.R.n)+L.etaSz+cG(L)+Nm(D)\bigr)
\Bigr).
$$

D68. `Formalism.MainNotions.G.Dp`

For $K:\text{Consts}$, $L:\text{SizeData}_2(D)$, and $p:\mathbb N$,

$$
Dp(K,L,p)=
\begin{cases}
DIIf(K,L,p,nP(D,p)),& (p:\mathbb R)<L.sc.p0(D.R.k),\\
DIf(K,L,p,nP(D,p)),& \text{otherwise}.
\end{cases}
$$

D69. `Formalism.MainNotions.G.tv`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, $p:\mathbb N$, and $t_0:HH(D)$:
if $(p:\mathbb R)<L.sc.p0(D.R.k)$, then

$$
tv(X,K,a,b,p,t_0)=tIIf(K,L,p,nP(D,p),Nv(X,p,t_0)).
$$

Otherwise,

$$
tv(X,K,a,b,p,t_0)=
tIf\bigl(K,L,p,\operatorname{addOrderOf}(hP(D,p)),topsPos(D,p,t_0),
wPos(D,p,t_0,a),wPos(D,p,t_0,b)\bigr).
$$

D70. `Formalism.MainNotions.G.kapv`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, $p:\mathbb N$, and $t_0:HH(D)$,

$$
kapv(X,K,a,b,p,t_0)=
kapLoc\bigl(X,K,p,\operatorname{addOrderOf}(hP(D,p)),topsPos(D,p,t_0),
wPos(D,p,t_0,a),wPos(D,p,t_0,b)\bigr).
$$

D71. `Formalism.MainNotions.G.Cand`

For $D:D7$, $L:\text{SizeData}_2(D)$, $K:\text{Consts}$, and $p:\mathbb N$, $Cand(D,L,K,p)$ means

$$
p\text{ is prime},\qquad (p:\mathbb R)<L.sc.X',\qquad
IsResidueClassZero(D,p),
$$

$$
L.sc.x^{L.sc.eps/4}\le (\operatorname{addOrderOf}(hP(D,p)):\mathbb R),
$$

and

$$
L.sc.p0(D.R.k)\le (p:\mathbb R)\implies \neg InBand(D,K,L.sc,p).
$$

D72. `Formalism.MainNotions.G.goodReps`

For $X:\text{Inst}(D,L)$ and $p:\mathbb N$,

$$
goodReps(X,p)=\{t_0\in reps(X,p)\mid Good(X,p,t_0)\}.
$$

D73. `Formalism.MainNotions.G.Sig`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, and $p:\mathbb N$,

$$
Sig(X,K,a,b,p)=(D.R.m:\mathbb R)\sum_{t_0\in goodReps(X,p)} kapv(X,K,a,b,p,t_0).
$$

D74. `Formalism.MainNotions.G.VV`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, and $p:\mathbb N$,

$$
VV(X,K,a,b,p)=
\begin{cases}
goodReps(X,p),& Cand(D,L,K,p)\land Sig(X,K,a,b,p)\le L.sc.x^{-L.sc.eps},\\
\varnothing,& \text{otherwise}.
\end{cases}
$$

D75. `Formalism.MainNotions.G.ServedOrbitsContained`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, and $a,b:HH(D)\to\mathbb Z$,

$$
ServedOrbitsContained(X,K,a,b)
$$

means that for every $p:\mathbb N$, if $Cand(D,L,K,p)$ and

$$
Sig(X,K,a,b,p)\le L.sc.x^{-L.sc.eps},
$$

then

$$
goodReps(X,p)\subseteq VV(X,K,a,b,p).
$$

D76. `Formalism.MainNotions.G.served_orbits_in_set`

Statement. For every $X:\text{Inst}(D,L)$, $K:\text{Consts}$, and $a,b:HH(D)\to\mathbb Z$,

$$
ServedOrbitsContained(X,K,a,b).
$$

Proof. Given $p$, the candidate condition, and the signature bound, unfold $VV$. The two hypotheses make the defining condition of the piecewise definition true, so $VV(X,K,a,b,p)=goodReps(X,p)$. The desired inclusion then follows by equality and reflexivity of the subset relation on `goodReps`.

D77. `Formalism.MainNotions.G.winA`

For $D:D7$ and $s:\text{Scale}$,

$$
winA(D,s)=
\left[
\left\lceil s.a\right\rceil_{\mathbb Z},\,
\left\lfloor s.a+\frac{s.a}{(D.R.k:\mathbb R)\,s.x^{\mathrm{Scale}.A/2}}\right\rfloor
\right]_{\mathbb Z}.
$$

This is a finite set of integers.

D78. `Formalism.MainNotions.G.winB`

For $D:D7$, $K:\text{Consts}$, and $s:\text{Scale}$,

$$
winB(D,K,s)=
\left[
\left\lceil s.b'\right\rceil_{\mathbb Z},\,
\left\lfloor
s.b'+\frac{Nstar(D,s)\,s.x^{s.eps}\,La(K,s)\,s.b'}{D.R.k}
\right\rfloor
\right]_{\mathbb Z}.
$$

D79. `Formalism.MainNotions.G.box`

For $D:D7$ and $W:\mathrm{Finset}(\mathbb Z)$,

$$
box(D,W)=
\prod_{t:HH(D)}
\begin{cases}
W,& t\in D.host.TT,\\
\{0\},& t\notin D.host.TT.
\end{cases}
$$

Equivalently, it is the finite set of functions $f:HH(D)\to\mathbb Z$ such that $f(t)\in W$ for $t\in D.host.TT$ and $f(t)=0$ for $t\notin D.host.TT$.

D80. `Formalism.MainNotions.G.meanW`

For $D:D7$, $K:\text{Consts}$, $s:\text{Scale}$, and $F:(HH(D)\to\mathbb Z)\to(HH(D)\to\mathbb Z)\to\mathbb R$,

$$
meanW(D,K,s,F)=
\frac{
\sum_{a\in box(D,winA(D,s))}
\sum_{b\in box(D,winB(D,K,s))}
F(a,b)}
{\operatorname{card}(box(D,winA(D,s)))\cdot \operatorname{card}(box(D,winB(D,K,s))) }.
$$

The denominator is regarded as a real number.

D81. `Formalism.MainNotions.G.boxLoc`

For $n':\mathbb N$, $TT:\mathrm{Finset}(\mathrm{Fin}\,n')$, and $W:\mathrm{Finset}(\mathbb Z)$,

$$
boxLoc(n',TT,W)=
\prod_{i:\mathrm{Fin}\,n'}
\begin{cases}
W,& i\in TT,\\
\{0\},& i\notin TT.
\end{cases}
$$

It is the finite set of functions $f:\mathrm{Fin}\,n'\to\mathbb Z$ supported only on $TT$ with values in $W$.

D82. `Formalism.MainNotions.G.meanLoc`

For $D:D7$, $K:\text{Consts}$, $s:\text{Scale}$, $n':\mathbb N$, $TT:\mathrm{Finset}(\mathrm{Fin}\,n')$, and

$$
F:(\mathrm{Fin}\,n'\to\mathbb Z)\to(\mathrm{Fin}\,n'\to\mathbb Z)\to\mathbb R,
$$

$$
meanLoc(D,K,s,n',TT,F)=
\frac{
\sum_{a\in boxLoc(n',TT,winA(D,s))}
\sum_{b\in boxLoc(n',TT,winB(D,K,s))}
F(a,b)}
{\operatorname{card}(boxLoc(n',TT,winA(D,s)))\cdot
 \operatorname{card}(boxLoc(n',TT,winB(D,K,s))) }.
$$

D83. `Formalism.MainNotions.G.MeanKappaBound`

For $X:\text{Inst}(D,L)$ and $K:\text{Consts}$, $MeanKappaBound(X,K)$ means that for every $p:\mathbb N$, if $Cand(D,L,K,p)$, then for every $t_0\in goodReps(X,p)$,

$$
meanLoc\bigl(D,K,L.sc,\operatorname{addOrderOf}(hP(D,p)),topsPos(D,p,t_0),
a,b\mapsto kapLoc(X,K,p,\operatorname{addOrderOf}(hP(D,p)),topsPos(D,p,t_0),a,b)\bigr)
$$

$$
\le (Nv(X,p,t_0):\mathbb R)\,L.sc.x^{-12},
$$

and, if $(p:\mathbb R)<L.sc.p0(D.R.k)$, then for all $a,b:HH(D)\to\mathbb Z$,

$$
kapv(X,K,a,b,p,t_0)\le (Nv(X,p,t_0):\mathbb R)\,L.sc.x^{-12}.
$$

D84. `Formalism.MainNotions.G.Sv`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, $p:\mathbb N$, and $t_0:HH(D)$,

$$
Sv(X,K,a,b,p,t_0)
$$

is the real number obtained by coercing to $\mathbb R$ the integer ceiling

$$
\left\lceil
\sum_{j\in \operatorname{lifts}(D)}
\max\left(0,\,
gU(X,K,a,b,p,j,t_0)
-Pr(X,K,b,p,j,t_0)
-\max(g0(X,K,a,b,p,j,t_0),0)
\right)
\right\rceil_{\mathbb Z}.
$$

D85. `Formalism.MainNotions.G.tauP`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, and $p:\mathbb N$:
if $VV(X,K,a,b,p)=\varnothing$, then

$$
tauP(X,K,a,b,p)=0.
$$

Otherwise,

$$
tauP(X,K,a,b,p)=
(X.ep(p):\mathbb R)
+\sum_{t_0\in VV(X,K,a,b,p)}
(D.R.m:\mathbb R)\Bigl(
(\lceil tv(X,K,a,b,p,t_0)\rceil_{\mathbb N}:\mathbb R)
+(Dp(K,L,p):\mathbb R)+1
\Bigr).
$$

D86. `Formalism.MainNotions.G.ioP`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, and $p:\mathbb N$:
if $VV(X,K,a,b,p)$ is nonempty, then

$$
ioP(X,K,a,b,p)=
2\,Sig(X,K,a,b,p)\,
\sup_{t_0\in VV(X,K,a,b,p)} Sv(X,K,a,b,p,t_0),
$$

where the supremum is over the nonempty finite set $VV$. If $VV$ is empty, the value is $0$.

D87. `Formalism.MainNotions.G.gainP`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, $p,j:\mathbb N$:
if

$$
(IsResidueClassZero(D,p)\land hP(D,p)=0)
\ \lor\ L.sc.X''(D.R.n)<(p:\mathbb R),
$$

then

$$
gainP(X,K,a,b,p,j)=0.
$$

Otherwise,

$$
gainP(X,K,a,b,p,j)=
\sum_{t_0\in VV(X,K,a,b,p)}
\max\bigl(
gU(X,K,a,b,p,j,t_0)-Pr(X,K,b,p,j,t_0),\,
\max(g0(X,K,a,b,p,j,t_0),0)
\bigr)
$$

$$
+\sum_{t_0\in reps(X,p)\setminus VV(X,K,a,b,p)}
\max(g0(X,K,a,b,p,j,t_0),0).
$$

D88. `Formalism.MainNotions.G.TTP`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, $a,b:HH(D)\to\mathbb Z$, and $p:\mathbb N$:

$$
TTP(X,K,a,b,p)=
\begin{cases}
D.host.TT,& IsSg(D,p)\ \text{or}\ L.sc.X'\le (p:\mathbb R),\\
\{t\in D.host.TT\mid X.bs(stepP(D,p),t)\in VV(X,K,a,b,p)\},& \text{otherwise}.
\end{cases}
$$

D89. `Formalism.MainNotions.G.askG`

For $X:\text{Inst}(D,L)$, $a,b:HH(D)\to\mathbb Z$, $p,j:\mathbb N$, and $s:HH(D)$,

$$
askG(X,a,b,p,j,s)=
\sum_{e=0}^{\infty}
\begin{cases}
\max\left(0,\dfrac{(a(s):\mathbb R)}{(p:\mathbb R)^e}
-fillG(X,b,j,partner(D,p,s,e))\right),& \operatorname{Odd}(e),\\
0,& \text{otherwise}.
\end{cases}
$$

D90. `Formalism.MainNotions.G.askP`

For $X:\text{Inst}(D,L)$, $a,b:HH(D)\to\mathbb Z$, $p,j:\mathbb N$, and $s:HH(D)$,

$$
askP(X,a,b,p,j,s)=
\sum_{e=0}^{\infty}
\begin{cases}
\max\left(0,\dfrac{(a(s):\mathbb R)}{(p:\mathbb R)^e}
-fill(X,b,j,partner(D,p,s,e))\right),& \operatorname{Odd}(e),\\
0,& \text{otherwise}.
\end{cases}
$$

D91. `Formalism.MainNotions.G.lo`

For $K:\text{Consts}$, $L:\text{SizeData}_2(D)$, $C,bo:\mathbb R$, and $p:\mathbb N$, let $s=L.sc$. Define

$$
cp=C\,(cG(L)+L.etaSz)\,\log_p(2s.a).
$$

Define

$$
pr=
\begin{cases}
0,& \neg IsResidueClassZero(D,p),\\
C\,(rG(s):\mathbb R)\,s.b'\,\log(s.x),& IsResidueClassZero(D,p)\ \text{and}\ (p:\mathbb R)<s.p0(D.R.k),\\
s.b'/s.x+L.etaSz+C\,s.w''(D.R.n)\log(s.x)/s.delta1+bo,& IsResidueClassZero(D,p)\ \text{and}\ (p:\mathbb R)<s.X',\\
0,& \text{otherwise}.
\end{cases}
$$

Define

$$
orr=
\begin{cases}
C\log(s.x)\left(
\dfrac{La(K,s)\,s.a}{(p:\mathbb R)\,D.R.k}
+
\begin{cases}
s.a\,(p:\mathbb R)^{-(L1(D,s,p):\mathbb R)},& (p:\mathbb R)<s.p0(D.R.k),\\
s.a/(p:\mathbb R)^2,& \text{otherwise},
\end{cases}
\right),&
IsResidueClassZero(D,p)\land (p:\mathbb R)<s.X',\\
0,& \text{otherwise}.
\end{cases}
$$

Then

$$
lo(K,L,C,bo,p)=cp+pr+orr.
$$

D92. `Formalism.MainNotions.G.fl`

For $D:D7$, $s:\text{Scale}$, $C:\mathbb R$, and $p:\mathbb N$,

$$
fl(D,s,C,p)=
C\,(D.R.f:\mathbb R)\,Nm(D)^2\,\log_p(s.a)
+C\,(D.R.f:\mathbb R)\,\bigl(\log_p(s.a)\bigr)^2.
$$

D93. `Formalism.MainNotions.G.aL`

For $L:\text{SizeData}_2(D)$ and $t:HH(D)$,

$$
aL(L,t)=
\begin{cases}
L.aT(\langle t,h\rangle),& h:t\in D.host.TT,\\
0,& t\notin D.host.TT.
\end{cases}
$$

This is an integer.

D94. `Formalism.MainNotions.G.bL`

For $L:\text{SizeData}_2(D)$ and $t:HH(D)$,

$$
bL(L,t)=
\begin{cases}
L.bT(\langle t,h\rangle),& h:t\in D.host.TT,\\
0,& t\notin D.host.TT.
\end{cases}
$$

This is an integer.

D95. `Formalism.MainNotions.G.plGG`

For $D:D7$ and $z:\mathbb B\times HH(D)$,

$$
plGG(D,z)=
\begin{cases}
D.R.tau2(z.2),& z.1=\text{true},\\
D.R.tau1(z.2),& z.1=\text{false}.
\end{cases}
$$

D96. `Formalism.MainNotions.G.ParametersFill`

For $X:\text{Inst}(D,L)$, $K:\text{Consts}$, and $w:D.what₂.places.Pl$, let $p=\operatorname{resChar}_D(w)$. The proposition $ParametersFill(X,K,w)$ is the conjunction of the following seven assertions, in order.

1. For every $j\in \operatorname{lifts}(D)$, every $\tau:D.what₂.Tau$, and every $z:\mathbb B\times HH(D)$, if
   

$$
(D.eTau(\tau):D.R.GG)=plGG(D,z),
$$

   then
   

$$
fill(X,bL(L),j,z)=wj(D,j,\tau).
$$

2. For every $j:\mathbb N$, $t:D.host.TT$, and $e:\mathbb N$,
   

$$
L.wPart(j,t,p,e)=fill(X,bL(L),j,partner(D,p,t,e)).
$$

3. The image of the finite set $L.TTw(w)$ under the subtype embedding $D.host.TT\hookrightarrow HH(D)$ equals
   

$$
TTP(X,K,aL(L),bL(L),p).
$$

4. If $w\in L.supp$ and $(IsResidueClassZero(D,p)\lor IsSg(D,p))$, then for every $j\in\operatorname{lifts}(D)$,
   

$$
L.gain(j,w)=gainP(X,K,aL(L),bL(L),p,j).
$$

5. $L.tau(w)=tauP(X,K,aL(L),bL(L),p)$.

6. $L.io(w)=ioP(X,K,aL(L),bL(L),p)$.

7. $La(K,L.sc)=L.LaG$.

D97. `Formalism.MainNotions.G.vUnit`

For $p:\mathbb N$ and $G:\text{GAtP}(p)$,

$$
vUnit(G)=
\left(\operatorname{toNat}\bigl(\operatorname{addVal}_{G.O}((p:G.O))\bigr):\mathbb R\right).
$$

Here `addVal` is the additive valuation of the discrete valuation ring $G.O$, converted to a natural number and then to a real number.

D98. `Formalism.MainNotions.G.vGeLat`

Let $p:\mathbb N$, $G:\text{GAtP}(p)$, let $V$ be an additive commutative group with a $G.Kf$-module structure and a $G.O$-module structure, assume the $G.O$-module structure is compatible with the $G.Kf$-module structure (`IsScalarTower`), let $N$ be a $G.O$-submodule of $V$, let $F:V$, and let $g:\mathbb R$. Then $vGeLat(G,N,F,g)$ means there exists $\varpi:G.O$ such that

$$
\varpi\text{ is irreducible}
$$

and

$$
F\in \operatorname{scale}\left(
(\operatorname{algebraMap}_{G.O\to G.Kf}(\varpi))^{\lceil g\cdot vUnit(G)\rceil_{\mathbb Z}},
\,N
\right).
$$

The power is an integer power.

D99. `Formalism.MainNotions.G.LatInst`

For $D:D7$, this is a structure in `Type 1` with the following fields, in order.

- `vOf`: for every $u:D.what₂.Word$, every $w:D.what₂.places.Pl$, and every proof
  

$$
hg:GIdx(D.host,(D.mem(u)).A.T,\operatorname{resChar}_D(w)),
$$

  a function
  

$$
HH(D)\to \mathrm{Fin}\bigl((D.gat(u,w,hg)).P.nV\bigr).
$$

- `Fl`: for every $u,w,hg$, a filling
  

$$
\operatorname{Fills}(D.gat(u,w,hg)).
$$

- `Lv`: for every $u,w,hg$, levels
  

$$
\operatorname{Levels}(Fl(u,w,hg)).
$$

- `Ch`: for every $u,w,hg$, a chain
  

$$
\operatorname{Chain}(Lv(u,w,hg)).
$$

- `Vram`: for every $u,w,hg$, a submodule
  

$$
\operatorname{Submodule}_{(D.gat(u,w,hg)).O}\bigl((D.gat(u,w,hg)).Fn\bigr).
$$

D100. `Formalism.MainNotions.G.LatInst.vKge`

For $Y:\text{LatInst}(D)$, $u:D.what₂.Word$, $w:D.what₂.places.Pl$, a proof

$$
hg:GIdx(D.host,(D.mem(u)).A.T,\operatorname{resChar}_D(w)),
$$

$F:(D.gat(u,w,hg)).Fn$, and $g:\mathbb R$,

$$
Y.vKge(u,w,hg,F,g)
$$

means

$$
vGeLat\bigl(
D.gat(u,w,hg),\,
(Y.Lv(u,w,hg)).Int(D.R.m),\,
(Y.Ch(u,w,hg)).chainK(D.R.m,F),\,
g
\bigr).
$$

D101. `Formalism.MainNotions.G.LatTied`

For $hT:\text{GatTies}(D)$, $X:\text{Inst}(D,L)$, and $Y:\text{LatInst}(D)$, the proposition $LatTied(hT,X,Y)$ means the following. For every $u:D.what₂.Word$, $w:D.what₂.places.Pl$, and proof

$$
hg:GIdx(D.host,(D.mem(u)).A.T,\operatorname{resChar}_D(w)),
$$

put $p=\operatorname{resChar}_D(w)$. Then all of the following hold.

1. $(Y.Fl(u,w,hg)).mm=D.R.m$.
2. $(Y.Fl(u,w,hg)).t=D.R.t$.
3. $((Y.Fl(u,w,hg)).c:\mathbb R)\le cG(L)$.
4. $(D.gat(u,w,hg)).P.r=$
   

$$
\begin{cases}
   rG(L.sc),& (p:\mathbb R)<L.sc.p0(D.R.k),\\
   1,& \text{otherwise}.
   \end{cases}
$$

5. The function $Y.vOf(u,w,hg)$ is injective on $reps(X,p)$.
6. For every $v:\mathrm{Fin}((D.gat(u,w,hg)).P.nV)$, every $s:\mathrm{Fin}((D.gat(u,w,hg)).P.n'(v))$, and every $t:HH(D)$, if
   

$$
\bigl(D.eTau(hT.gat\_pos(u,w,hg,\langle v,s\rangle)):D.R.GG\bigr)
   =D.R.tau2(t),
$$

   then
   

$$
s\notin (Y.Fl(u,w,hg)).TT(v),
$$

   and for every $j\in\operatorname{lifts}(D)$,
   

$$
\bigl((Y.Fl(u,w,hg)).w(v,j,s):\mathbb R\bigr)
   =fillG(X,bL(L),j,(\text{true},t)).
$$

7. For every $t_0\in reps(X,p)$,
   

$$
(D.gat(u,w,hg)).P.n'(Y.vOf(u,w,hg,t_0))
   =\operatorname{addOrderOf}(hP(D,p)),
$$

   and for every
   

$$
s:\mathrm{Fin}\bigl((D.gat(u,w,hg)).P.n'(Y.vOf(u,w,hg,t_0))\bigr),
$$

   one has:
   

$$
\bigl(D.eTau(hT.gat\_pos(u,w,hg,\langle Y.vOf(u,w,hg,t_0),s\rangle)):D.R.GG\bigr)
   =D.R.tau1(t_0+s.val\cdot hP(D,p)),
$$

   

$$
s\in (Y.Fl(u,w,hg)).TT(Y.vOf(u,w,hg,t_0))
   \iff
   t_0+s.val\cdot hP(D,p)\in D.host.TT,
$$

   and if $s\in (Y.Fl(u,w,hg)).TT(Y.vOf(u,w,hg,t_0))$, then
   

$$
(Y.Fl(u,w,hg)).a(Y.vOf(u,w,hg,t_0),s)
   =aL(L,t_0+s.val\cdot hP(D,p)),
$$

   

$$
(Y.Fl(u,w,hg)).b(Y.vOf(u,w,hg,t_0),s)
   =bL(L,t_0+s.val\cdot hP(D,p)).
$$

   Finally, for every $j\in\operatorname{lifts}(D)$,
   

$$
\bigl((Y.Fl(u,w,hg)).w(Y.vOf(u,w,hg,t_0),j,s):\mathbb R\bigr)
   =fillG(X,bL(L),j,(\text{false},t_0+s.val\cdot hP(D,p))).
$$

D102. `Formalism.MainNotions.G.yProd`

For $Y:\text{LatInst}(D)$, $u:D.what₂.Word$, $w:D.what₂.places.Pl$, a proof $hg$ as above, a finite set $VV'\subseteq HH(D)$, and $F:(D.gat(u,w,hg)).Fn$, the element

$$
yProd(Y,u,w,hg,VV',F)
$$

is obtained as follows. For each $t_0\in VV'$, form the $D.R.m$-fold iterate of the map

$$
(D.gat(u,w,hg)).yv\bigl(Y.vOf(u,w,hg,t_0)\bigr).
$$

Compose these iterates over the list of elements of $VV'$, using the fold-right composition with identity as the base, and apply the resulting map to $F$.

D103. `Formalism.MainNotions.G.lowFE`

For $L:\text{SizeData}_2(D)$, $u:D.what₂.Word$, and $w:D.what₂.places.Pl$,

$$
lowFE(L,u,w)=
\sum_{j\in\operatorname{lifts}(D)}
\bigl((L.F(j,w):\mathbb R)-(L.E(u,j,w):\mathbb R)\bigr).
$$

D104. `Formalism.MainNotions.G.NP`

For $X:\text{Inst}(D,L)$, $Y:\text{LatInst}(D)$, $K:\text{Consts}$, $u:D.what₂.Word$, $w:D.what₂.places.Pl$, and a proof $hg$ as above, put

$$
p=\operatorname{resChar}_D(w),\qquad G=D.gat(u,w,hg),\qquad VV_p=VV(X,K,aL(L),bL(L),p).
$$

Then $NP(X,Y,K,u,w,hg)$ is the intersection of three $G.O$-submodules of $G.Fn$:

1. The $G.O$-span of the set of all $F'$ for which there exist $VV'\subseteq VV_p$ and $F\in G.M$ such that
   

$$
F'=
   yProd(Y,u,w,hg,VV',\,
   (p:G.O)^{\sum_{t_0\in VV_p\setminus VV'}
   \operatorname{toNat}(\lceil Sv(X,K,aL(L),bL(L),p,t_0)\rceil_{\mathbb Z})}
   \cdot F).
$$

2. The image of $G.M$ under scalar multiplication by
   

$$
(p:G.O)^{\operatorname{toNat}(\lceil tauP(X,K,aL(L),bL(L),p)\rceil_{\mathbb Z})}.
$$

3. The submodule $Y.Vram(u,w,hg)$.

D105. `Formalism.MainNotions.G.LatticeLengthsAtPlace`

For $X:\text{Inst}(D,L)$, $Y:\text{LatInst}(D)$, $K:\text{Consts}$, and $w:D.what₂.places.Pl$, the proposition $LatticeLengthsAtPlace(X,Y,K,w)$ is the conjunction of two assertions.

First, if $w\in L.supp$, then for every $u:D.what₂.Word$ and every proof

$$
hg:GIdx(D.host,(D.mem(u)).A.T,\operatorname{resChar}_D(w)),
$$

there exists $l:\mathbb N$ such that

$$
l=
\operatorname{length}_{(D.gat(u,w,hg)).O}
\left(
\frac{
((D.gat(u,w,hg)).M\sqcap Y.Vram(u,w,hg))
}{
(NP(X,Y,K,u,w,hg)).\mathrm{comap}\bigl(
((D.gat(u,w,hg)).M\sqcap Y.Vram(u,w,hg)).\mathrm{subtype}
\bigr)
}
\right),
$$

and

$$
(l:\mathbb R)=(L.lenMN(u,w):\mathbb R)\,vUnit(D.gat(u,w,hg)).
$$

Second, for every $u:D.what₂.Word$, if

$$
VV(X,K,aL(L),bL(L),\operatorname{resChar}_D(w))=\varnothing
$$

and

$$
\operatorname{resChar}_D(w)\ne (D.mem(u)).A.T,
$$

then

$$
L.lenMN(u,w)=0.
$$
