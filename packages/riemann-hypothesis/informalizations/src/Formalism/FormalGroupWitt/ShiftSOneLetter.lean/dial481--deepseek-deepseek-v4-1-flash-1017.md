---
module: "src/Formalism/FormalGroupWitt/ShiftSOneLetter.lean"
declarations: ["Formalism.FG.shiftLogS", "Formalism.FG.ShiftSOne", "Formalism.FG.ShiftSFunEq", "Formalism.FG.ShiftSGroup", "Formalism.FG.ShiftSHeight", "Formalism.FG.ShiftSTeich", "Formalism.FG.ShiftSTeichWitt", "Formalism.FG.GaussLogShiftS", "Formalism.FG.GaussExpShiftS"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0ae5dd038d15a7be317bc1b864d2c9091e1f95e5ff12893ce64a72964f2539a9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 4, "verified": 9, "wrong": 0}
---

# Setting

This module is in a `noncomputable` section. It uses universes $u$ and $v$, namespace `Formalism.FG`, and opens `PowerSeries`, `Formalism.G`, and `Formalism.LT`. Thus names such as `shiftLog`, `shiftMat`, `IsIdMod2`, `IntegralMv`, `FunctionalEquationSetting`, `HasGauss`, and `gauss` are used unqualified in the source.

Throughout, $K$ is a type in universe $u$ when it appears, and $\iota$ is a type in universe $v$ when it appears; these are universe-polymorphic parameters, not restricted to `Type 0`. For an index type $I$, $MvPowerSeries(I,K)$ denotes multivariate formal power series with coefficients in $K$. We write $X_i$ for the $i$-th variable, $C(a)$ for the constant series with coefficient $a$, $\operatorname{coeff}_n(F)$ for the coefficient of exponent vector $n$, and $\operatorname{constantCoeff}(F)$ for the constant coefficient. For an exponent vector $n$, $\deg n$ is its total degree, and $\operatorname{single}(i,d)$ is the exponent vector with value $d$ at $i$ and $0$ elsewhere. For a family $h$, $\operatorname{subst}_h$ denotes substitution using the family $h$. All definitions below are noncomputable. No structures, classes, theorems, or instances are declared; every declaration is a definition, some defining a proposition.

---

## D1. `Formalism.FG.shiftLogS`

This defines, for $K$ a field in universe $u$, natural numbers $l,m$, an integer $\varepsilon$, and $j\in \mathbb Z/m\mathbb Z$, a multivariate power series

$$
\operatorname{shiftLogS}(K,l,\varepsilon,m,j)\in MvPowerSeries(\mathbb Z/m\mathbb Z,K).
$$

Its explicit parameters are $K$, $l$, $\varepsilon$, $m$, and $j$. The field structure on $K$ is an implicit instance.

For an exponent vector $n:\mathbb Z/m\mathbb Z\to_0\mathbb N$, the coefficient is

$$
(\operatorname{shiftLogS}(K,l,\varepsilon,m,j))(n)
=
\sum_{e=0}^{\deg n}
\begin{cases}
\big((\varepsilon_K\cdot l_K)^e\big)^{-1},&
n=\operatorname{single}\big(j-e,\,(l^2)^e\big),\\
0,&\text{otherwise}.
\end{cases}
$$

Here $\varepsilon_K$ is the integer $\varepsilon$ cast to $K$, $l_K$ is $l$ cast to $K$, $j-e\in\mathbb Z/m\mathbb Z$, and the inverse is taken in $K$.

---

## D2. `Formalism.FG.ltLogS`

This defines, for $K$ a field in universe $u$, $l:\mathbb N$, $\varepsilon:\mathbb Z$, an index type $\iota$ in universe $v$ with decidable equality, and $r:\iota$, a multivariate power series

$$
\operatorname{ltLogS}(K,l,\varepsilon,r)\in MvPowerSeries(\iota,K).
$$

The explicit parameters are $K$, $l$, $\varepsilon$, and $r$. The index type $\iota$ and its decidable equality instance are implicit.

For an exponent vector $n:\iota\to_0\mathbb N$, the coefficient is

$$
(\operatorname{ltLogS}(K,l,\varepsilon,r))(n)
=
\sum_{e=0}^{\deg n}
\begin{cases}
\big((\varepsilon_K\cdot l_K)^e\big)^{-1},&
n=\operatorname{single}\big(r,\,(l^2)^e\big),\\
0,&\text{otherwise}.
\end{cases}
$$

Again $\varepsilon_K$ and $l_K$ are the casts of $\varepsilon$ and $l$ to $K$.

---

## D3. `Formalism.FG.ShiftSOne`

This is the proposition asserting that, for every field $K$ in universe $u$ and every $l,m:\mathbb N$,

$$
\operatorname{shiftLogS}(K,l,1,m)
=
\operatorname{shiftLog}(K,l,m),
$$

where $1$ is the integer $\varepsilon=1$. Both sides are families indexed by $\mathbb Z/m\mathbb Z$ with values in $MvPowerSeries(\mathbb Z/m\mathbb Z,K)$. There are no explicit term parameters; all quantifiers are inside the proposition. The definition has universe parameter $u$.

---

## D4. `Formalism.FG.ShiftSOneLetter`

This is the proposition asserting that, for every field $K$ in universe $u$, every $l:\mathbb N$, and every $\varepsilon:\mathbb Z$,

$$
\operatorname{shiftLogS}(K,l,\varepsilon,1,0)
=
\operatorname{ltLogS}(K,l,\varepsilon,(0:\mathbb Z/1\mathbb Z)).
$$

The left side has $m=1$ and $j=0\in\mathbb Z/1\mathbb Z$; the right side uses the index type $\mathbb Z/1\mathbb Z$ and $r=0$. The equality is in $MvPowerSeries(\mathbb Z/1\mathbb Z,K)$. There are no explicit term parameters. The definition has universe parameter $u$.

---

## D5. `Formalism.FG.ShiftSFunEq`

This is the proposition with the following quantified data, in order:

- a field $K$ in universe $u$, with characteristic zero;
- $l:\mathbb N$ and a proof $hl:l$ is prime;
- $\varepsilon:\mathbb Z$;
- a hypothesis $\varepsilon=1$ or $\varepsilon=-1$;
- $m:\mathbb N$ with $m\ne0$;
- a ring homomorphism $\sigma:K\to K$.

It asserts two things. First,

$$
\operatorname{IsIdMod2}\big(\operatorname{shiftLogS}(K,l,\varepsilon,m)\big).
$$

Second, for every $j\in\mathbb Z/m\mathbb Z$,

$$
\begin{aligned}
&\operatorname{shiftLogS}(K,l,\varepsilon,m,j)
-
(l_K)^{-1}
\sum_{k\in\mathbb Z/m\mathbb Z}
\big(\varepsilon_K\cdot \operatorname{shiftMat}(K,m,j,k)\big)
\bullet
\operatorname{expand}_{l^2}\!\Big(
\operatorname{map}_{\sigma}\big(\operatorname{shiftLogS}(K,l,\varepsilon,m,k)\big)
\Big)\\
&\qquad = X_j .
\end{aligned}
$$

Here $\operatorname{shiftMat}$ is from the reference material, $\operatorname{map}_\sigma$ is coefficientwise application of $\sigma$, and $\operatorname{expand}_{l^2}$ is the expansion operator with the required proof $l^2\ne0$, supplied by primality of $l$. The scalar $\bullet$ is scalar multiplication on formal power series. The sum is over the finite type $\mathbb Z/m\mathbb Z$. The definition has universe parameter $u$ and no explicit term parameters.

---

## D6. `Formalism.FG.ShiftSGroup`

This is the proposition asserting that, for every natural number $l$ with $l$ prime, every integer $\varepsilon$ satisfying $\varepsilon=1$ or $\varepsilon=-1$, and every $m:\mathbb N$ with $m\ne0$, there exists a family

$$
F:\mathbb Z/m\mathbb Z\to MvPowerSeries(\mathrm{Fin}\,2\times \mathbb Z/m\mathbb Z,\mathbb Z_[l])
$$

such that

$$
\operatorname{IsFGL}(F)
\land
\operatorname{IsCommV}(F)
\land
\operatorname{IsLogV}\!\left(
\big(\operatorname{map}_{\operatorname{PadicInt.Coe.ringHom}}(F_i)\big)_i,\,
\operatorname{shiftLogS}(\mathbb Q_[l],l,\varepsilon,m)
\right).
$$

The first argument of `IsLogV` is the family obtained from $F$ by mapping coefficients from $\mathbb Z_[l]$ to $\mathbb Q_[l]$ via `PadicInt.Coe.ringHom`. This definition has no universe parameters and no explicit term parameters; all quantification is inside the proposition.

---

## D7. `Formalism.FG.ShiftSHeight`

This is the proposition with quantified data, in order:

- $l:\mathbb N$ with $l$ prime;
- a hypothesis $l\ne 2$;
- $\varepsilon:\mathbb Z$;
- a hypothesis $\varepsilon=1$ or $\varepsilon=-1$;
- $m:\mathbb N$ with $m\ne0$;
- a family
  

$$
F:\mathbb Z/m\mathbb Z\to MvPowerSeries(\mathrm{Fin}\,2\times \mathbb Z/m\mathbb Z,\mathbb Z_[l]);
$$

- a hypothesis
  

$$
\operatorname{IsLogV}\!\left(
  \big(\operatorname{map}_{\operatorname{PadicInt.Coe.ringHom}}(F_i)\big)_i,\,
  \operatorname{shiftLogS}(\mathbb Q_[l],l,\varepsilon,m)
  \right).
$$

It asserts the existence of a family

$$
e:\mathbb Z/m\mathbb Z\to MvPowerSeries(\mathbb Z/m\mathbb Z,\mathbb Z_[l])
$$

such that:

1. $\operatorname{IsHomV}(F,F,e)$.
2. For every $j\in\mathbb Z/m\mathbb Z$,
   

$$
\operatorname{subst}_{\operatorname{map}_{\operatorname{PadicInt.Coe.ringHom}}\circ e}
   \big(\operatorname{shiftLogS}(\mathbb Q_[l],l,\varepsilon,m,j)\big)
   =
   l_{\mathbb Q_[l]}\bullet
   \operatorname{shiftLogS}(\mathbb Q_[l],l,\varepsilon,m,j).
$$

3. For every $j\in\mathbb Z/m\mathbb Z$ and every exponent vector $n:\mathbb Z/m\mathbb Z\to_0\mathbb N$,
   

$$
l_{\mathbb Z_[l]}
   \mid
   \operatorname{coeff}_n\!\left(
   e_j
   -
   C(\varepsilon_{\mathbb Z_[l]})\,X_{j-1}^{\,l^2}
   \right).
$$

4. For every $j\in\mathbb Z/m\mathbb Z$ and every exponent vector $n:\mathbb Z/m\mathbb Z\to_0\mathbb N$,
   

$$
l_{\mathbb Z_[l]}
   \mid
   \operatorname{coeff}_n\!\left(
   \operatorname{iterV}(e,m)_j
   -
   C\big((\varepsilon_{\mathbb Z_[l]})^m\big)\,X_j^{\,l^{2m}}
   \right).
$$

Here $\operatorname{iterV}$ is from the reference material, and divisibility is in $\mathbb Z_[l]$. This definition has no universe parameters and no explicit term parameters.

---

## D8. `Formalism.FG.ShiftSTeich`

This is the proposition with quantified data, in order:

- $l:\mathbb N$ with $l$ prime;
- $\varepsilon:\mathbb Z$;
- a hypothesis $\varepsilon=1$ or $\varepsilon=-1$;
- $m:\mathbb N$ with $m\ne0$;
- a family
  

$$
F:\mathbb Z/m\mathbb Z\to MvPowerSeries(\mathrm{Fin}\,2\times \mathbb Z/m\mathbb Z,\mathbb Z_[l]);
$$

- a hypothesis
  

$$
\operatorname{IsLogV}\!\left(
  \big(\operatorname{map}_{\operatorname{PadicInt.Coe.ringHom}}(F_i)\big)_i,\,
  \operatorname{shiftLogS}(\mathbb Q_[l],l,\varepsilon,m)
  \right);
$$

- a commutative ring $R$ in universe $u$, with $R$ an integral domain and characteristic zero;
- a ring homomorphism $\varphi:\mathbb Z_[l]\to R$;
- an element $w:R$;
- a hypothesis $w^{(l^2)^m}=w$.

It asserts

$$
\operatorname{IsHomV}\!\left(
\big(\operatorname{map}_{\varphi}(F_i)\big)_i,\,
\big(\operatorname{map}_{\varphi}(F_i)\big)_i,\,
\big(C(w^{(l^2)^{j.\mathrm{val}}})\,X_j\big)_j
\right),
$$

where $j.\mathrm{val}$ is the natural representative of $j\in\mathbb Z/m\mathbb Z$. This definition has universe parameter $u$ and no explicit term parameters.

---

## D9. `Formalism.FG.ShiftSTeichWitt`

This is the proposition with quantified data, in order:

- $l:\mathbb N$ with $l$ prime;
- $\varepsilon:\mathbb Z$;
- a hypothesis $\varepsilon=1$ or $\varepsilon=-1$;
- $m:\mathbb N$ with $m\ne0$;
- a family
  

$$
F:\mathbb Z/m\mathbb Z\to MvPowerSeries(\mathrm{Fin}\,2\times \mathbb Z/m\mathbb Z,\mathbb Z_[l]);
$$

- a hypothesis
  

$$
\operatorname{IsLogV}\!\left(
  \big(\operatorname{map}_{\operatorname{PadicInt.Coe.ringHom}}(F_i)\big)_i,\,
  \operatorname{shiftLogS}(\mathbb Q_[l],l,\varepsilon,m)
  \right).
$$

It asserts the existence of

$$
\zeta:\operatorname{WittVector}\big(l,\operatorname{AlgebraicClosure}(\mathbb Z/l\mathbb Z)\big)
$$

such that

$$
\operatorname{IsPrimitiveRoot}(\zeta,l^{2m}-1)
$$

and

$$
\operatorname{IsHomV}\!\left(
\big(\operatorname{map}_{\operatorname{zlToW}(l)}(F_i)\big)_i,\,
\big(\operatorname{map}_{\operatorname{zlToW}(l)}(F_i)\big)_i,\,
\big(C(\zeta^{(l^2)^{j.\mathrm{val}}})\,X_j\big)_j
\right).
$$

Here `zlToW` is from the reference material, and $j.\mathrm{val}$ is the natural representative of $j\in\mathbb Z/m\mathbb Z$. This definition has no universe parameters and no explicit term parameters.

---

## D10. `Formalism.FG.GaussLogShiftS`

This is the proposition with quantified data, in order:

- a normed field $K$ in universe $u$, with an ultrametric norm and characteristic zero;
- $l:\mathbb N$;
- a hypothesis $l$ is prime;
- a hypothesis $\|l_K\|<1$;
- $\varepsilon:\mathbb Z$;
- a hypothesis $\varepsilon=1$ or $\varepsilon=-1$;
- $m:\mathbb N$ with $m\ne0$;
- $c:\mathbb R$;
- a hypothesis $0<c$;
- a hypothesis $c^{l^2-1}\le \|l_K\|$;
- $j\in\mathbb Z/m\mathbb Z$.

It asserts

$$
\operatorname{HasGauss}\big(c,\operatorname{shiftLogS}(K,l,\varepsilon,m,j)\big)
\land
\operatorname{gauss}\big(c,\operatorname{shiftLogS}(K,l,\varepsilon,m,j)\big)=c.
$$

The predicates `HasGauss` and `gauss` are from the reference material. This definition has universe parameter $u$ and no explicit term parameters.

---

## D11. `Formalism.FG.GaussExpShiftS`

This is the proposition with quantified data, in order:

- a normed field $K$ in universe $u$, with an ultrametric norm and characteristic zero;
- $l:\mathbb N$;
- a hypothesis $l$ is prime;
- a hypothesis $\|l_K\|<1$;
- $\varepsilon:\mathbb Z$;
- a hypothesis $\varepsilon=1$ or $\varepsilon=-1$;
- $m:\mathbb N$ with $m\ne0$;
- $c:\mathbb R$;
- a hypothesis $0<c$;
- a hypothesis $c^{l^2-1}\le \|l_K\|$;
- a family $g:\mathbb Z/m\mathbb Z\to MvPowerSeries(\mathbb Z/m\mathbb Z,K)$;
- a hypothesis $\operatorname{constantCoeff}(g_j)=0$ for every $j$;
- a hypothesis
  

$$
\operatorname{subst}_g\big(\operatorname{shiftLogS}(K,l,\varepsilon,m,j)\big)=X_j
$$

  for every $j$.

It asserts that for every $j\in\mathbb Z/m\mathbb Z$,

$$
\operatorname{HasGauss}(c,g_j)
\land
\operatorname{gauss}(c,g_j)=c.
$$

This definition has universe parameter $u$ and no explicit term parameters.

---

## D12. `Formalism.FG.BridgeLT`

This is the proposition with quantified data, in order:

- a normed field $K$ in universe $u$, with an ultrametric norm and characteristic zero;
- $l:\mathbb N$;
- a ring homomorphism $\tau:K\to K$;
- a hypothesis $\operatorname{FunctionalEquationSetting}(K,l,l^2,\tau)$;
- $\varepsilon:\mathbb Z$;
- a hypothesis $\varepsilon=1$ or $\varepsilon=-1$;
- $m:\mathbb N$ with $m\ne0$;
- an index type $\iota$ in universe $v$, with finitely many elements and decidable equality;
- a matrix $M:\mathbb Z/m\mathbb Z\to\iota\to K$;
- a hypothesis $\|M_{j,r}\|\le 1$ for all $j,r$;
- a hypothesis $\tau(M_{j,r})=M_{j+1,r}$ for all $j,r$, with $j+1\in\mathbb Z/m\mathbb Z$.

It asserts the existence of a family

$$
h:\mathbb Z/m\mathbb Z\to MvPowerSeries(\iota,K)
$$

such that:

1. $\operatorname{constantCoeff}(h_j)=0$ for every $j$.
2. $\operatorname{IntegralMv}(h_j)$ for every $j$.
3. For every $j$ and $r$,
   

$$
\operatorname{coeff}_{\operatorname{single}(r,1)}(h_j)=M_{j,r}.
$$

4. For every $j$,
   

$$
\operatorname{subst}_h\big(\operatorname{shiftLogS}(K,l,\varepsilon,m,j)\big)
   =
   \sum_{r\in\iota} C(M_{j,r})\,\operatorname{ltLogS}(K,l,\varepsilon,r).
$$

The sum over $\iota$ is finite. This definition has universe parameters $u,v$ and no explicit term parameters.

---

## D13. `Formalism.FG.BridgeLTIso`

This is the proposition with quantified data, in order:

- a normed field $K$ in universe $u$, with an ultrametric norm and characteristic zero;
- $l:\mathbb N$;
- a ring homomorphism $\tau:K\to K$;
- a hypothesis $\operatorname{FunctionalEquationSetting}(K,l,l^2,\tau)$;
- $\varepsilon:\mathbb Z$;
- a hypothesis $\varepsilon=1$ or $\varepsilon=-1$;
- $m:\mathbb N$ with $m\ne0$;
- an index type $\iota$ in universe $v$, with finitely many elements and decidable equality;
- matrices $M:\mathbb Z/m\mathbb Z\to\iota\to K$ and $N:\iota\to\mathbb Z/m\mathbb Z\to K$;
- a hypothesis $\|M_{j,r}\|\le 1$ for all $j,r$;
- a hypothesis $\|N_{r,j}\|\le 1$ for all $r,j$;
- a hypothesis $\tau(M_{j,r})=M_{j+1,r}$ for all $j,r$;
- a hypothesis
  

$$
\sum_{r\in\iota} M_{j,r}N_{r,k}
  =
  \begin{cases}
  1,&j=k,\\
  0,&j\ne k,
  \end{cases}
$$

  for all $j,k\in\mathbb Z/m\mathbb Z$;
- a hypothesis
  

$$
\sum_{j\in\mathbb Z/m\mathbb Z} N_{r,j}M_{j,s}
  =
  \begin{cases}
  1,&r=s,\\
  0,&r\ne s,
  \end{cases}
$$

  for all $r,s\in\iota$;
- a family $h:\mathbb Z/m\mathbb Z\to MvPowerSeries(\iota,K)$;
- a hypothesis $\operatorname{constantCoeff}(h_j)=0$ for every $j$;
- a hypothesis
  

$$
\operatorname{subst}_h\big(\operatorname{shiftLogS}(K,l,\varepsilon,m,j)\big)
  =
  \sum_{r\in\iota} C(M_{j,r})\,\operatorname{ltLogS}(K,l,\varepsilon,r)
$$

  for every $j$.

It asserts the existence of a family

$$
h':\iota\to MvPowerSeries(\mathbb Z/m\mathbb Z,K)
$$

such that:

1. $\operatorname{constantCoeff}(h'_r)=0$ for every $r$.
2. $\operatorname{IntegralMv}(h'_r)$ for every $r$.
3. For every $r$,
   

$$
\operatorname{subst}_{h'}\big(\operatorname{ltLogS}(K,l,\varepsilon,r)\big)
   =
   \sum_{j\in\mathbb Z/m\mathbb Z} C(N_{r,j})\,\operatorname{shiftLogS}(K,l,\varepsilon,m,j).
$$

4. For every $j$,
   

$$
\operatorname{subst}_{h'}(h_j)=X_j,
$$

   where $X_j$ is the $j$-th variable in $MvPowerSeries(\mathbb Z/m\mathbb Z,K)$.
5. For every $r$,
   

$$
\operatorname{subst}_h(h'_r)=X_r,
$$

   where $X_r$ is the $r$-th variable in $MvPowerSeries(\iota,K)$.

The sums over $\iota$ and over $\mathbb Z/m\mathbb Z$ are finite. This definition has universe parameters $u,v$ and no explicit term parameters.
