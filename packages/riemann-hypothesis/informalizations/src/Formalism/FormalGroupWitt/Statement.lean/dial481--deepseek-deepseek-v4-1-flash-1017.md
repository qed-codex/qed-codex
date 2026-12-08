---
module: "src/Formalism/FormalGroupWitt/Statement.lean"
declarations: ["Formalism.FG.vX", "Formalism.FG.vY", "Formalism.FG.atXv", "Formalism.FG.atYv", "Formalism.FG.v3", "Formalism.FG.IsHomV", "Formalism.FG.IsIdMod2", "Formalism.FG.IsLogV", "Formalism.FG.IsFunEqTypeV", "Formalism.FG.IntegralMat", "Formalism.FG.FunEqHomV", "Formalism.FG.FunEqCongrV", "Formalism.FG.shiftMat", "Formalism.FG.WittCharZero", "Formalism.FG.WittTeichRoot", "Formalism.FG.WeightInvariance", "Formalism.FG.LetterWeights", "Formalism.FG.GamSum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "26340e58ee023d2b7f9b3a537903d31377baae4c07510e096ebb0cc984aede36", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 13, "verified": 18, "wrong": 2}
---

# Setting

The module is a `noncomputable` section. It opens `PowerSeries`, and also opens `Formalism.G` and `Formalism.LT`. It has universe parameters `u`, `v`, `w`, and works inside the namespace `Formalism.FG`.

For an index type $I$ and coefficient ring $R$, I write $\mathrm{MvPS}_{I}(R)$ for the type `MvPowerSeries I R`. For $i:I$, $X_i$ denotes the corresponding variable `MvPowerSeries.X i`; for $a:R$, $C(a)$ denotes the constant series. If $P:\mathrm{MvPS}_{I}(R)$ and $\phi:I\to \mathrm{MvPS}_{J}(R)$, then $\operatorname{subst}_{\phi}(P)$ denotes the substitution replacing each variable $i$ by $\phi(i)$. The coefficient at a finitely supported exponent $d:I\to_{0}\mathbb N$ is written $\operatorname{coeff}_{d}(P)$, and $\operatorname{constantCoeff}(P)$ is the constant coefficient. The total degree of $d$ is $d.\mathrm{degree}=\sum_i d(i)$.

The section `Laws` has implicit section variables

$$
R:\mathrm{Type}\ u,\quad [\mathrm{CommRing}\ R],\quad \iota:\mathrm{Type}\ v,\quad [\mathrm{DecidableEq}\ \iota].
$$

Thus D1–D10 are stated using these ambient variables, with any further parameters listed below. The section `FunEq` has the implicit variable $K:\mathrm{Type}\ u$ with $[\mathrm{NormedField}\ K]$; it is used by D13–D14.

All declarations are noncomputable. Concrete types such as $\mathbb Z$, $\mathbb Q$, $\mathbb R$, $\mathrm{Fin}\ n$, $\mathrm{ZMod}\ m$, $\mathbb Z_[l]$, $\mathbb Q_[l]$, and the Witt-vector types are the usual Type-0 types; the universe-polymorphic type parameters are exactly the explicitly displayed `Type u`, `Type v`, `Type w` parameters.

## D1. `Formalism.FG.vX`

Using the implicit Laws variables $R,\iota$, with explicit $i:\iota$, this abbreviation is the variable of $\mathrm{MvPS}_{\mathrm{Fin}\,2\times \iota}(R)$ indexed by $(0,i)$:

$$
vX(i)=X_{(0,i)}.
$$

## D2. `Formalism.FG.vY`

Using the implicit Laws variables $R,\iota$, with explicit $i:\iota$, this abbreviation is the variable of $\mathrm{MvPS}_{\mathrm{Fin}\,2\times \iota}(R)$ indexed by $(1,i)$:

$$
vY(i)=X_{(1,i)}.
$$

## D3. `Formalism.FG.atXv`

Using the implicit Laws variables $R,\iota$, with explicit $g:\mathrm{MvPS}_{\iota}(R)$, this definition is the substitution

$$
\operatorname{subst}_{i\mapsto vX(i)}(g)\in \mathrm{MvPS}_{\mathrm{Fin}\,2\times \iota}(R).
$$

Thus every variable $X_i$ of $g$ is replaced by the corresponding variable $X_{(0,i)}$.

## D4. `Formalism.FG.atYv`

Using the implicit Laws variables $R,\iota$, with explicit $g:\mathrm{MvPS}_{\iota}(R)$, this definition is

$$
\operatorname{subst}_{i\mapsto vY(i)}(g)\in \mathrm{MvPS}_{\mathrm{Fin}\,2\times \iota}(R),
$$

so every variable $X_i$ of $g$ is replaced by $X_{(1,i)}$.

## D5. `Formalism.FG.v3`

Using the implicit Laws variables $R,\iota$, with explicit $a:\mathrm{Fin}\,3$ and $i:\iota$, this abbreviation is the variable of $\mathrm{MvPS}_{\mathrm{Fin}\,3\times \iota}(R)$ indexed by $(a,i)$:

$$
v3(a,i)=X_{(a,i)}.
$$

## D6. `Formalism.FG.IsFGL`

Using the implicit Laws variables $R,\iota$, with explicit

$$
F:\iota\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \iota}(R),
$$

the proposition `IsFGL F` is the conjunction of the following five conditions.

1. For every $i:\iota$, $\operatorname{constantCoeff}(F_i)=0$.

2. For every $i:\iota$ and every $x=(a,j):\mathrm{Fin}\,2\times \iota$,

$$
\operatorname{coeff}_{\operatorname{single}(x,1)}(F_i)
=
\begin{cases}
1,& j=i,\\
0,& j\neq i.
\end{cases}
$$

Thus the linear coefficient of both $X_{(0,i)}$ and $X_{(1,i)}$ in $F_i$ is $1$, and all other linear coefficients vanish.

3. For every $i:\iota$, substituting into $F_i$ the family

$$
x\mapsto
\begin{cases}
X_x,& x_1=0,\\
0,& x_1=1
\end{cases}
$$

gives $vX(i)$.

4. For every $i:\iota$, substituting into $F_i$ the family

$$
x\mapsto
\begin{cases}
X_x,& x_1=1,\\
0,& x_1=0
\end{cases}
$$

gives $vY(i)$.

5. For every $i:\iota$, two substitutions into $F_i$ agree. For $x=(b,j):\mathrm{Fin}\,2\times \iota$, define

$$
\Phi(x)=
\begin{cases}
\operatorname{subst}_{(c,k)\mapsto v3(\operatorname{castSucc}(c),k)}(F_j),& b=0,\\
v3(2,j),& b=1,
\end{cases}
$$

and

$$
\Psi(x)=
\begin{cases}
v3(0,j),& b=0,\\
\operatorname{subst}_{(c,k)\mapsto v3(c.\mathrm{succ},k)}(F_j),& b=1.
\end{cases}
$$

Here $\operatorname{castSucc}:\mathrm{Fin}\,2\to\mathrm{Fin}\,3$ sends $0\mapsto0$, $1\mapsto1$, and $\mathrm{succ}$ sends $0\mapsto1$, $1\mapsto2$. The required equality is

$$
\operatorname{subst}_{\Phi}(F_i)=\operatorname{subst}_{\Psi}(F_i).
$$

## D7. `Formalism.FG.IsCommV`

Using the implicit Laws variables $R,\iota$, with explicit

$$
F:\iota\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \iota}(R),
$$

the proposition `IsCommV F` states that for every $i:\iota$,

$$
\operatorname{subst}_{x=(b,j)\mapsto X_{(\operatorname{rev}(b),j)}}(F_i)=F_i,
$$

where $\operatorname{rev}:\mathrm{Fin}\,2\to\mathrm{Fin}\,2$ swaps $0$ and $1$. Thus each $F_i$ is unchanged when the two $\mathrm{Fin}\,2$-coordinates are interchanged.

## D8. `Formalism.FG.IsHomV`

Using the implicit Laws variables $R,\iota$, with explicit

$$
F,G:\iota\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \iota}(R),
\qquad
e:\iota\to \mathrm{MvPS}_{\iota}(R),
$$

the proposition `IsHomV F G e` is the conjunction:

1. For every $i:\iota$, $\operatorname{constantCoeff}(e_i)=0$.

2. For every $i:\iota$,

$$
\operatorname{subst}_{F}(e_i)
=
\operatorname{subst}_{\Phi}(G_i),
$$

where for $x=(b,k):\mathrm{Fin}\,2\times \iota$,

$$
\Phi(x)=
\begin{cases}
\operatorname{atXv}(e_k),& b=0,\\
\operatorname{atYv}(e_k),& b=1.
\end{cases}
$$

Equivalently, on the left the variables of $e_i$ are replaced by the family $F$, while on the right the two variable families of $G_i$ are replaced by $e_k(X)$ and $e_k(Y)$.

## D9. `Formalism.FG.IsIdMod2`

Using the implicit Laws variables $R,\iota$, with explicit

$$
f:\iota\to \mathrm{MvPS}_{\iota}(R),
$$

the proposition `IsIdMod2 f` is the conjunction:

1. For every $j:\iota$, $\operatorname{constantCoeff}(f_j)=0$.

2. For every $j,i:\iota$,

$$
\operatorname{coeff}_{\operatorname{single}(i,1)}(f_j)
=
\begin{cases}
1,& i=j,\\
0,& i\neq j.
\end{cases}
$$

Thus every $f_j$ has zero constant term and linear part equal to the identity matrix.

## D10. `Formalism.FG.IsLogV`

Using the implicit Laws variables $R,\iota$, with explicit

$$
F:\iota\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \iota}(R),
\qquad
f:\iota\to \mathrm{MvPS}_{\iota}(R),
$$

the proposition `IsLogV F f` is the conjunction:

1. For every $i:\iota$, $\operatorname{constantCoeff}(F_i)=0$.

2. `IsIdMod2 f`.

3. For every $j:\iota$,

$$
\operatorname{subst}_{F}(f_j)
=
\operatorname{atXv}(f_j)+\operatorname{atYv}(f_j).
$$

That is, substituting the family $F$ into $f_j$ gives $f_j(X)+f_j(Y)$.

## D11. `Formalism.FG.AddLawExample`

Let

$$
F:\mathrm{Fin}\,2\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \mathrm{Fin}\,2}(\mathbb Z),
\qquad
F_i=vX(i)+vY(i),
$$

where the abbreviations $vX,vY$ are taken with coefficient ring $\mathbb Z$ and index type $\mathrm{Fin}\,2$. Let $X$ denote the family $i\mapsto X_i$ in $\mathrm{MvPS}_{\mathrm{Fin}\,2}(\mathbb Z)$. The proposition `AddLawExample` is

$$
\operatorname{IsFGL}(F)
\land
\operatorname{IsCommV}(F)
\land
\operatorname{IsHomV}(F,F,X)
\land
\operatorname{IsLogV}(F,X).
$$

## D12. `Formalism.FG.NotLawExample`

Let

$$
F:\mathrm{Fin}\,1\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \mathrm{Fin}\,1}(\mathbb Z),
\qquad
F_i=vX(i)+2\,vY(i).
$$

The proposition `NotLawExample` is

$$
\neg\,\operatorname{IsFGL}(F).
$$

## D13. `Formalism.FG.IsFunEqTypeV`

Implicit parameters are $K:\mathrm{Type}\ u$ with $[\mathrm{NormedField}\ K]$, $\iota:\mathrm{Type}\ v$ with $[\mathrm{Fintype}\ \iota]$, and $\tau:\mathrm{Type}\ w$. Explicit parameters are

$$
p,q:\mathbb N,\quad hq:q\neq 0,\quad \sigma:K\to^+ K,\quad
M:\iota\to\iota\to K,\quad
g:\iota\to \mathrm{MvPS}_{\tau}(K).
$$

The proposition `IsFunEqTypeV p q hq σ M g` states that for every $j:\iota$,

$$
\operatorname{IntegralMv}\left(
g_j-(p:K)^{-1}\sum_{k:\iota} M_{j k}\cdot
\operatorname{expand}_{q,hq}\bigl(\operatorname{map}_{\sigma}(g_k)\bigr)
\right)
$$

holds. Here the sum is finite over $\iota$, scalar multiplication is by $K$, and `expand` is `MvPowerSeries.expand q hq`.

## D14. `Formalism.FG.IntegralMat`

Implicit parameters are $K:\mathrm{Type}\ u$ with $[\mathrm{NormedField}\ K]$ and $\iota:\mathrm{Type}\ v$. The explicit parameter is

$$
M:\iota\to\iota\to K.
$$

The proposition `IntegralMat M` states

$$
\forall j,k:\iota,\quad \|M_{j k}\|\le 1.
$$

## D15. `Formalism.FG.FunEqGroupV`

The proposition `FunEqGroupV` states the following. For every $K:\mathrm{Type}\ u$ with $[\mathrm{NormedField}\ K]$, $[\mathrm{IsUltrametricDist}\ K]$, and $[\mathrm{CharZero}\ K]$, every $p,q:\mathbb N$ with $hq:q\neq0$, and every ring homomorphism $\sigma:K\to^+K$, if

$$
\operatorname{FunctionalEquationSetting}(K,p,q,\sigma)
$$

holds, then for every $\iota:\mathrm{Type}\ v$ with $[\mathrm{Fintype}\ \iota]$ and $[\mathrm{DecidableEq}\ \iota]$, every $M:\iota\to\iota\to K$ with `IntegralMat M`, and every

$$
f:\iota\to\mathrm{MvPS}_{\iota}(K),
$$

if `IsIdMod2 f` and `IsFunEqTypeV p q hq σ M f`, then there exists

$$
F:\iota\to\mathrm{MvPS}_{\mathrm{Fin}\,2\times\iota}(K)
$$

such that:

1. $\forall i:\iota,\ \operatorname{IntegralMv}(F_i)$;

2. `IsFGL F`;

3. `IsCommV F`;

4. `IsLogV F f`;

5. for every $F':\iota\to\mathrm{MvPS}_{\mathrm{Fin}\,2\times\iota}(K)$, if
   

$$
\forall i,\ \operatorname{constantCoeff}(F'_i)=0
$$

   and
   

$$
\forall j,\ \operatorname{subst}_{F'}(f_j)
   =\operatorname{atXv}(f_j)+\operatorname{atYv}(f_j),
$$

   then $F'=F$.

## D16. `Formalism.FG.FunEqHomV`

The proposition `FunEqHomV` states the following. For every $K:\mathrm{Type}\ u$ with $[\mathrm{NormedField}\ K]$, $[\mathrm{IsUltrametricDist}\ K]$, and $[\mathrm{CharZero}\ K]$, every $p,q:\mathbb N$ with $hq:q\neq0$, and every $\sigma:K\to^+K$, if `FunctionalEquationSetting K p q σ` holds, then for every $\iota:\mathrm{Type}\ v$ with $[\mathrm{Fintype}\ \iota]$ and $[\mathrm{DecidableEq}\ \iota]$, every $M:\iota\to\iota\to K$ with `IntegralMat M`, and every $f:\iota\to\mathrm{MvPS}_{\iota}(K)$ with `IsIdMod2 f` and `IsFunEqTypeV p q hq σ M f`, the following holds: for every $\tau:\mathrm{Type}\ w$ with $[\mathrm{Finite}\ \tau]$ and every

$$
g:\iota\to\mathrm{MvPS}_{\tau}(K),
$$

if $\forall j,\ \operatorname{constantCoeff}(g_j)=0$ and `IsFunEqTypeV p q hq σ M g`, then there exists

$$
h:\iota\to\mathrm{MvPS}_{\tau}(K)
$$

such that:

1. $\forall i:\iota,\ \operatorname{constantCoeff}(h_i)=0$;

2. $\forall i:\iota,\ \operatorname{IntegralMv}(h_i)$;

3. $\forall j:\iota,\ \operatorname{subst}_{h}(f_j)=g_j$.

## D17. `Formalism.FG.FunEqCongrV`

The proposition `FunEqCongrV` states the following. For every $K:\mathrm{Type}\ u$ with $[\mathrm{NormedField}\ K]$, $[\mathrm{IsUltrametricDist}\ K]$, and $[\mathrm{CharZero}\ K]$, every $p,q:\mathbb N$ with $hq:q\neq0$, and every $\sigma:K\to^+K$, if `FunctionalEquationSetting K p q σ` holds, then for every $\iota:\mathrm{Type}\ v$ with $[\mathrm{Fintype}\ \iota]$ and $[\mathrm{DecidableEq}\ \iota]$, every $M:\iota\to\iota\to K$ with `IntegralMat M`, and every $f:\iota\to\mathrm{MvPS}_{\iota}(K)$ with `IsIdMod2 f` and `IsFunEqTypeV p q hq σ M f`, the following holds. For every $\tau:\mathrm{Type}\ w$ with $[\mathrm{Finite}\ \tau]$ and every

$$
\alpha,\beta:\iota\to\mathrm{MvPS}_{\tau}(K),
$$

if all $\alpha_i$ and $\beta_i$ have zero constant coefficient, and all $\alpha_i$ and $\beta_i$ are integral (`IntegralMv`), then for every $r:\mathbb N$ with $1\le r$,

$$
\Bigl(\forall i:\iota,\ \operatorname{DivByMv}((p:K)^r)(\alpha_i-\beta_i)\Bigr)
$$

if and only if

$$
\Bigl(\forall j:\iota,\ \operatorname{DivByMv}((p:K)^r)
\bigl(\operatorname{subst}_{\alpha}(f_j)-\operatorname{subst}_{\beta}(f_j)\bigr)\Bigr).
$$

## D18. `Formalism.FG.shiftLog`

Parameters are $K:\mathrm{Type}\ u$ with $[\mathrm{Field}\ K]$, and explicit $l,m:\mathbb N$, $j:\mathrm{ZMod}\ m$. The result is

$$
\mathrm{shiftLog}(K,l,m,j)\in \mathrm{MvPS}_{\mathrm{ZMod}\ m}(K).
$$

For each exponent $n:\mathrm{ZMod}\ m\to_0\mathbb N$, its coefficient is

$$
\sum_{e\in \{0,1,\dots,n.\mathrm{degree}\}}
\begin{cases}
((l:K)^e)^{-1},&
n=\operatorname{single}\bigl(j-(e:\mathrm{ZMod}\ m),\,(l^2)^e\bigr),\\
0,& \text{otherwise}.
\end{cases}
$$

Here $e$ is a natural number, $j-e$ is computed in $\mathrm{ZMod}\ m$, and the exponent vector $\operatorname{single}(j-e,(l^2)^e)$ has value $(l^2)^e$ at $j-e$ and zero elsewhere.

## D19. `Formalism.FG.shiftMat`

Parameters are $K:\mathrm{Type}\ u$ with $[\mathrm{Field}\ K]$, and explicit $m:\mathbb N$, $j,k:\mathrm{ZMod}\ m$. The definition is

$$
\operatorname{shiftMat}(K,m,j,k)=
\begin{cases}
1,& k=j-1,\\
0,& k\neq j-1.
\end{cases}
$$

## D20. `Formalism.FG.ShiftFunEq`

The proposition `ShiftFunEq` states: for every $K:\mathrm{Type}\ u$ with $[\mathrm{Field}\ K]$ and $[\mathrm{CharZero}\ K]$, every $l:\mathbb N$ with $hl:l.\mathrm{Prime}$, every $m:\mathbb N$ with $[\mathrm{NeZero}\ m]$, and every ring homomorphism $\sigma:K\to^+K$, the following conjunction holds.

1. `IsIdMod2 (shiftLog K l m)`.

2. For every $j:\mathrm{ZMod}\ m$,

$$
\operatorname{shiftLog}(K,l,m,j)
-(l:K)^{-1}
\sum_{k:\mathrm{ZMod}\ m}
\operatorname{shiftMat}(K,m,j,k)\cdot
\operatorname{expand}_{l^2,h}
\bigl(\operatorname{map}_{\sigma}(\operatorname{shiftLog}(K,l,m,k))\bigr)
=
X_j,
$$

where $h$ is the required proof $l^2\neq0$, obtained from primality of $l$. The equality is in $\mathrm{MvPS}_{\mathrm{ZMod}\ m}(K)$.

## D21. `Formalism.FG.ShiftGroup`

The proposition `ShiftGroup` states: for every $l:\mathbb N$ with $[ \mathrm{Fact}\ l.\mathrm{Prime}]$ and every $m:\mathbb N$ with $[\mathrm{NeZero}\ m]$, there exists

$$
F:\mathrm{ZMod}\ m\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \mathrm{ZMod}\ m}(\mathbb Z_[l])
$$

such that:

1. `IsFGL F`;

2. `IsCommV F`;

3. `IsLogV` holds for the family $i\mapsto \operatorname{map}_{\mathrm{Coe}}(F_i)$ over $\mathbb Q_[l]$ and the family $\operatorname{shiftLog}(\mathbb Q_[l],l,m)$. Here $\mathrm{Coe}$ is `PadicInt.Coe.ringHom`.

## D22. `Formalism.FG.iterV`

Implicit parameters are $R:\mathrm{Type}\ u$ with $[\mathrm{CommRing}\ R]$ and $\iota:\mathrm{Type}\ v$. Explicit parameters are

$$
e:\iota\to\mathrm{MvPS}_{\iota}(R),\qquad n:\mathbb N.
$$

Let $T$ be the endomorphism of families $a:\iota\to\mathrm{MvPS}_{\iota}(R)$ defined by

$$
T(a)_i=\operatorname{subst}_{a}(e_i).
$$

Then

$$
\operatorname{iterV}(e,n)=T^n(X),
$$

where $X$ is the identity family $i\mapsto X_i$.

## D23. `Formalism.FG.ShiftHeight`

The proposition `ShiftHeight` states: for every $l:\mathbb N$ with $[\mathrm{Fact}\ l.\mathrm{Prime}]$, every $m:\mathbb N$ with $[\mathrm{NeZero}\ m]$, and every

$$
F:\mathrm{ZMod}\ m\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \mathrm{ZMod}\ m}(\mathbb Z_[l]),
$$

if

$$
\operatorname{IsLogV}\bigl(i\mapsto \operatorname{map}_{\mathrm{Coe}}(F_i)\bigr)
(\operatorname{shiftLog}(\mathbb Q_[l],l,m))
$$

holds, then there exists

$$
e:\mathrm{ZMod}\ m\to \mathrm{MvPS}_{\mathrm{ZMod}\ m}(\mathbb Z_[l])
$$

such that:

1. `IsHomV F F e`;

2. for every $j:\mathrm{ZMod}\ m$,

$$
\operatorname{subst}_{k\mapsto \operatorname{map}_{\mathrm{Coe}}(e_k)}
(\operatorname{shiftLog}(\mathbb Q_[l],l,m,j))
=
(l:\mathbb Q_[l])\cdot \operatorname{shiftLog}(\mathbb Q_[l],l,m,j);
$$

3. for every $j:\mathrm{ZMod}\ m$ and every exponent $n:\mathrm{ZMod}\ m\to_0\mathbb N$, the coefficient of

$$
e_j-X_{j-1}^{\,l^2}
$$

at $n$ is divisible by $(l:\mathbb Z_[l])$;

4. for every $j:\mathrm{ZMod}\ m$ and every exponent $n:\mathrm{ZMod}\ m\to_0\mathbb N$, the coefficient of

$$
\operatorname{iterV}(e,m)_j-X_j^{\,l^{2m}}
$$

at $n$ is divisible by $(l:\mathbb Z_[l])$. Here the iteration parameter is the same $m$ as the number of variables.

## D24. `Formalism.FG.ShiftTeich`

The proposition `ShiftTeich` states: for every $l:\mathbb N$ with $[\mathrm{Fact}\ l.\mathrm{Prime}]$, every $m:\mathbb N$ with $[\mathrm{NeZero}\ m]$, and every

$$
F:\mathrm{ZMod}\ m\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \mathrm{ZMod}\ m}(\mathbb Z_[l]),
$$

if

$$
\operatorname{IsLogV}\bigl(i\mapsto \operatorname{map}_{\mathrm{Coe}}(F_i)\bigr)
(\operatorname{shiftLog}(\mathbb Q_[l],l,m))
$$

holds, then for every $R:\mathrm{Type}\ u$ with $[\mathrm{CommRing}\ R]$, $[\mathrm{IsDomain}\ R]$, and $[\mathrm{CharZero}\ R]$, every ring homomorphism $\varphi:\mathbb Z_[l]\to^+R$, and every $w:R$ satisfying

$$
w^{(l^2)^m}=w,
$$

the family

$$
e_j=C\bigl(w^{(l^2)^{j.\mathrm{val}}}\bigr)\cdot X_j
\qquad (j:\mathrm{ZMod}\ m)
$$

satisfies

$$
\operatorname{IsHomV}
\bigl(i\mapsto \operatorname{map}_{\varphi}(F_i)\bigr)
\bigl(i\mapsto \operatorname{map}_{\varphi}(F_i)\bigr)
(e).
$$

## D25. `Formalism.FG.zlToW`

Parameter is $l:\mathbb N$ with $[\mathrm{Fact}\ l.\mathrm{Prime}]$. The definition is a ring homomorphism

$$
\mathbb Z_[l]\longrightarrow \operatorname{WittVector}\bigl(l,\operatorname{AlgebraicClosure}(\mathrm{ZMod}\ l)\bigr).
$$

It is the composition of the inverse of the canonical Witt-vector equivalence between $\mathbb Z_[l]$ and Witt vectors over $\mathrm{ZMod}\ l$ with the map on Witt vectors induced by the algebra map

$$
\mathrm{ZMod}\ l\to \operatorname{AlgebraicClosure}(\mathrm{ZMod}\ l).
$$

The exact direction is the composite whose source is $\mathbb Z_[l]$ and whose target is the Witt-vector ring over the algebraic closure.

## D26. `Formalism.FG.WittCharZero`

The proposition `WittCharZero` states: for every $l:\mathbb N$ with $[\mathrm{Fact}\ l.\mathrm{Prime}]$,

$$
\operatorname{CharZero}\Bigl(\operatorname{WittVector}\bigl(l,\operatorname{AlgebraicClosure}(\mathrm{ZMod}\ l)\bigr)\Bigr).
$$

## D27. `Formalism.FG.WittTeichRoot`

The proposition `WittTeichRoot` states: for every $l:\mathbb N$ with $[\mathrm{Fact}\ l.\mathrm{Prime}]$ and every $d:\mathbb N$ with $1\le d$, there exists an element

$$
\zeta\in \operatorname{WittVector}\bigl(l,\operatorname{AlgebraicClosure}(\mathrm{ZMod}\ l)\bigr)
$$

such that $\zeta$ is a primitive $l^d-1$-st root of unity:

$$
\operatorname{IsPrimitiveRoot}(\zeta,l^d-1).
$$

## D28. `Formalism.FG.ShiftTeichWitt`

The proposition `ShiftTeichWitt` states: for every $l:\mathbb N$ with $[\mathrm{Fact}\ l.\mathrm{Prime}]$, every $m:\mathbb N$ with $[\mathrm{NeZero}\ m]$, and every

$$
F:\mathrm{ZMod}\ m\to \mathrm{MvPS}_{\mathrm{Fin}\,2\times \mathrm{ZMod}\ m}(\mathbb Z_[l]),
$$

if

$$
\operatorname{IsLogV}\bigl(i\mapsto \operatorname{map}_{\mathrm{Coe}}(F_i)\bigr)
(\operatorname{shiftLog}(\mathbb Q_[l],l,m))
$$

holds, then there exists

$$
\zeta\in \operatorname{WittVector}\bigl(l,\operatorname{AlgebraicClosure}(\mathrm{ZMod}\ l)\bigr)
$$

such that:

1. $\operatorname{IsPrimitiveRoot}(\zeta,l^{2m}-1)$;

2. the family

$$
e_j=C\bigl(\zeta^{(l^2)^{j.\mathrm{val}}}\bigr)\cdot X_j
\qquad (j:\mathrm{ZMod}\ m)
$$

satisfies

$$
\operatorname{IsHomV}
\bigl(i\mapsto \operatorname{map}_{\operatorname{zlToW}(l)}(F_i)\bigr)
\bigl(i\mapsto \operatorname{map}_{\operatorname{zlToW}(l)}(F_i)\bigr)
(e).
$$

## D29. `Formalism.FG.GaussLogShift`

The proposition `GaussLogShift` states: for every $K:\mathrm{Type}\ u$ with $[\mathrm{NormedField}\ K]$, $[\mathrm{IsUltrametricDist}\ K]$, and $[\mathrm{CharZero}\ K]$, every $l:\mathbb N$ with $l.\mathrm{Prime}$, if

$$
\|(l:K)\|<1,
$$

then for every $m:\mathbb N$ with $[\mathrm{NeZero}\ m]$ and every real $c$ with $0<c$ and

$$
c^{l^2-1}\le \|(l:K)\|,
$$

one has for every $j:\mathrm{ZMod}\ m$:

$$
\operatorname{HasGauss}(c,\operatorname{shiftLog}(K,l,m,j))
$$

and

$$
\operatorname{gauss}(c,\operatorname{shiftLog}(K,l,m,j))=c.
$$

Here `HasGauss` and `gauss` are the declarations `Formalism.G.HasGauss` and `Formalism.G.gauss`.

## D30. `Formalism.FG.GaussExpShift`

The proposition `GaussExpShift` states: for every $K:\mathrm{Type}\ u$ with $[\mathrm{NormedField}\ K]$, $[\mathrm{IsUltrametricDist}\ K]$, and $[\mathrm{CharZero}\ K]$, every $l:\mathbb N$ with $l.\mathrm{Prime}$, if

$$
\|(l:K)\|<1,
$$

then for every $m:\mathbb N$ with $[\mathrm{NeZero}\ m]$ and every real $c$ with $0<c$ and

$$
c^{l^2-1}\le \|(l:K)\|,
$$

the following holds. For every

$$
g:\mathrm{ZMod}\ m\to\mathrm{MvPS}_{\mathrm{ZMod}\ m}(K),
$$

if

1. $\forall j,\ \operatorname{constantCoeff}(g_j)=0$;

2. $\forall j,\ \operatorname{subst}_{g}(\operatorname{shiftLog}(K,l,m,j))=X_j$;

then for every $j:\mathrm{ZMod}\ m$,

$$
\operatorname{HasGauss}(c,g_j)
\quad\text{and}\quad
\operatorname{gauss}(c,g_j)=c.
$$

## D31. `Formalism.FG.WeightInvariance`

The proposition `WeightInvariance` states: for every $R:\mathrm{Type}\ u$ with $[\mathrm{CommRing}\ R]$ and $[\mathrm{IsDomain}\ R]$, every $\iota:\mathrm{Type}\ v$ with $[\mathrm{Fintype}\ \iota]$, every $N:\mathbb N$, and every unit $\zeta:R^\times$, if

$$
\operatorname{IsPrimitiveRoot}(\zeta,N),
$$

then for every weight function $wt:\iota\to\mathbb Z$ and every $P:\mathrm{MvPS}_{\iota}(R)$, if $P$ is invariant under the diagonal substitution

$$
i\mapsto C\bigl((\zeta^{wt(i)}:R^\times):R\bigr)\cdot X_i,
$$

that is,

$$
\operatorname{subst}_{i\mapsto C((\zeta^{wt(i)}:R^\times):R)\cdot X_i}(P)=P,
$$

then for every exponent $n:\iota\to_0\mathbb N$, if

$$
\operatorname{coeff}_{n}(P)\neq0,
$$

then

$$
(N:\mathbb Z)\mid \sum_{i:\iota} (n_i:\mathbb Z)\cdot wt(i).
$$

## D32. `Formalism.FG.LetterWeights`

The proposition `LetterWeights` states: for every $R:\mathrm{Type}\ u$ with $[\mathrm{CommRing}\ R]$ and $[\mathrm{IsDomain}\ R]$, every $l,d:\mathbb N$ with $[\mathrm{NeZero}\ d]$, if $l$ is prime and $d$ is even, then for every unit $\zeta:R^\times$ that is a primitive root of unity of order $l^d-1$,

$$
\operatorname{IsPrimitiveRoot}(\zeta,l^d-1),
$$

and for every $P:\mathrm{MvPS}_{\mathrm{ZMod}\ d}(R)$, if $P$ is invariant under the substitution

$$
s\mapsto
C\left(\left(\zeta^{\left((\text{if }s.\mathrm{val}\%2=0\text{ then }1\text{ else }-1\right)\cdot (l:\mathbb Z)^{s.\mathrm{val}}}:R^\times\right):R\right)\cdot X_s,
$$

that is,

$$
\operatorname{subst}_{s\mapsto C(\zeta^{w(s)})\cdot X_s}(P)=P,
$$

where

$$
w(s)=\bigl(\text{if }s.\mathrm{val}\%2=0\text{ then }1\text{ else }-1\bigr)\cdot (l:\mathbb Z)^{s.\mathrm{val}},
$$

then for every exponent $n:\mathrm{ZMod}\ d\to_0\mathbb N$, if

$$
\operatorname{coeff}_{n}(P)\neq0,
$$

then

$$
\bigl((l^d-1:\mathbb N):\mathbb Z\bigr)
\mid
\sum_{s:\mathrm{ZMod}\ d} (n_s:\mathbb Z)\cdot w(s).
$$

## D33. `Formalism.FG.GamSum`

The proposition `GamSum` states: for every natural number $l$ with $2\le l$, the following conjunction holds:

1. The real series

$$
\sum_{i=0}^{\infty}\frac{1}{l^{2i+1}}
$$

has sum

$$
\frac{l}{l^2-1}.
$$

In other words,

$$
\operatorname{HasSum}
\left(i\mapsto \bigl((l:\mathbb R)^{2i+1}\bigr)^{-1}\right)
\left(\frac{l:\mathbb R}{(l:\mathbb R)^2-1}\right).
$$

2. The real identity

$$
\frac{1}{(l:\mathbb R)^2-1}
+
\frac{l:\mathbb R}{(l:\mathbb R)^2-1}
=
\frac{1}{(l:\mathbb R)-1}
$$

holds.
