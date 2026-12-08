---
module: "src/Formalism/TorsionNormIteration/InvIntegralOfClass.lean"
declarations: ["Formalism.LT.DivByMv", "Formalism.LT.SolveExists", "Formalism.LT.InvIntegralOfClass", "Formalism.LT.FunEqLowCoeff", "Formalism.LT.IntegralSubst", "Formalism.LT.CoeffBound", "Formalism.LT.PowCongr", "Formalism.LT.FrobCongr"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c514f222bc6ddbe8af47fd0cf7e5f55f302ba914a042778bb7fd1d055c8c37d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 8, "wrong": 0}
---

# Setting

The module is a `noncomputable` section. It uses universe variables $u$ and $v$. Types such as $K$ and $R$ lie in `Type u`; index types such as $\iota$ lie in `Type v`. All declarations below are in the namespace `Formalism.LT`. The module opens `Formalism.G` and `PowerSeries`.

All listed declarations are definitions, not theorems or instances. D1 is a predicate with explicit arguments $x$ and $F$. D2–D8 are definitions of named propositions with no explicit term arguments, only universe parameters. In the statements below, square-bracket assumptions are typeclass arguments.

The predicates and settings `Formalism.G.IntegralPS`, `Formalism.G.IntegralMv`, `Formalism.G.DivBy`, `Formalism.G.IsFunEqType`, `Formalism.G.IsFunEqTypeMv`, and `Formalism.G.FunctionalEquationSetting` are imported from `Formalism.G` and are used as named in the reference material; they are not restated here. For a multi-index $d : \iota \to_0 \mathbb N$, $d.\mathrm{degree}$ is the total degree, i.e. the sum of the exponents. The notation $\|-\|$ is the norm on $K$.

## D1. `Formalism.LT.DivByMv`

This is a definition. For universes $u,v$, it has implicit type parameters $K : \mathrm{Type}\ u$ with `NormedField K`, and $\iota : \mathrm{Type}\ v$, and explicit parameters $x : K$ and $F : \mathrm{MvPowerSeries}\ \iota\ K$. It defines the proposition

$$
\forall d : \iota \to_0 \mathbb N,\quad
\|\mathrm{MvPowerSeries.coeff}\ d\ F\| \le \|x\|.
$$

There are no other hypotheses.

## D2. `Formalism.LT.SolveExists`

This is a definition of a proposition with no explicit term arguments. It states: for every commutative ring $R$ in `Type u`, every index type $\iota$ in `Type v` with `Finite ι`, every univariate power series $f : \mathrm{PowerSeries}\ R$, and every multivariate power series $G : \mathrm{MvPowerSeries}\ \iota\ R$, if

$$
\mathrm{constantCoeff}\ f = 0,\qquad
\mathrm{coeff}\ 1\ f = 1,\qquad
\mathrm{MvPowerSeries.constantCoeff}\ G = 0,
$$

then there exists $h : \mathrm{MvPowerSeries}\ \iota\ R$ such that

$$
\mathrm{MvPowerSeries.constantCoeff}\ h = 0
\quad\text{and}\quad
f.\mathrm{subst}\ h = G.
$$

No uniqueness is asserted.

## D3. `Formalism.LT.InvIntegralOfClass`

This is a definition of a proposition with no explicit term arguments. It states: for every $K : \mathrm{Type}\ u$ with `NormedField K` and `IsUltrametricDist K`, every index type $\iota : \mathrm{Type}\ v$ with `Finite ι`, every predicate

$$
C : \mathrm{MvPowerSeries}\ \iota\ K \to \mathrm{Prop},
$$

and every $f : \mathrm{PowerSeries}\ K$, suppose:

1. $\mathrm{constantCoeff}\ f = 0$.
2. $\mathrm{coeff}\ 1\ f = 1$.
3. $C$ is closed under subtraction: for all $a,b$, if $C(a)$ and $C(b)$, then $C(a-b)$.
4. For every $P : \mathrm{MvPowerSeries}\ \iota\ K$, if $\mathrm{MvPowerSeries.constantCoeff}\ P = 0$ and `IntegralMv P`, then $C(f.\mathrm{subst}\ P)$.
5. For every $D$ with $C(D)$, every natural number $N$ with $1 \le N$, and every condition that all coefficients of $D$ at multi-indices of total degree $< N$ vanish, every coefficient of $D$ at total degree $N$ has norm at most $1$. More precisely: if
   

$$
\forall d : \iota \to_0 \mathbb N,\quad d.\mathrm{degree} < N \implies \mathrm{MvPowerSeries.coeff}\ d\ D = 0,
$$

   then
   

$$
\forall d : \iota \to_0 \mathbb N,\quad d.\mathrm{degree} = N \implies
   \|\mathrm{MvPowerSeries.coeff}\ d\ D\| \le 1.
$$

Then for every $h : \mathrm{MvPowerSeries}\ \iota\ K$, if

$$
\mathrm{MvPowerSeries.constantCoeff}\ h = 0
\quad\text{and}\quad
C(f.\mathrm{subst}\ h),
$$

then `IntegralMv h`.

## D4. `Formalism.LT.FunEqLowCoeff`

This is a definition of a proposition with no explicit term arguments. It states: for every $K : \mathrm{Type}\ u$ with `NormedField K`, every index type $\iota : \mathrm{Type}\ v$, every $p,q : \mathbb N$, every proof $hq : q \ne 0$, and every ring homomorphism $\sigma : K \to^+ K$, if $2 \le q$, then for every $D : \mathrm{MvPowerSeries}\ \iota\ K$, if `IsFunEqTypeMv p q hq σ D`, then for every $N : \mathbb N$ with $1 \le N$, if all coefficients of $D$ at total degree $< N$ vanish, then every coefficient of $D$ at total degree exactly $N$ has norm at most $1$. That is, assuming

$$
\forall d : \iota \to_0 \mathbb N,\quad d.\mathrm{degree} < N \implies
\mathrm{MvPowerSeries.coeff}\ d\ D = 0,
$$

the conclusion is

$$
\forall d : \iota \to_0 \mathbb N,\quad d.\mathrm{degree} = N \implies
\|\mathrm{MvPowerSeries.coeff}\ d\ D\| \le 1.
$$

There is no finiteness assumption on $\iota$, no ultrametric assumption, and no characteristic-zero assumption.

## D5. `Formalism.LT.IntegralSubst`

This is a definition of a proposition with no explicit term arguments. It states: for every $K : \mathrm{Type}\ u$ with `NormedField K` and `IsUltrametricDist K`, every index type $\iota : \mathrm{Type}\ v$, every $f : \mathrm{PowerSeries}\ K$, and every $P : \mathrm{MvPowerSeries}\ \iota\ K$, if

$$
\text{IntegralPS f},\qquad
\mathrm{MvPowerSeries.constantCoeff}\ P = 0,\qquad
\text{IntegralMv P},
$$

then

$$
\text{IntegralMv (f.subst P)}.
$$

No finiteness assumption on $\iota$ is made.

## D6. `Formalism.LT.CoeffBound`

This is a definition of a proposition with no explicit term arguments. It states: for every $K : \mathrm{Type}\ u$ with `NormedField K`, `IsUltrametricDist K`, and `CharZero K`, every $p,q : \mathbb N$, and every $\sigma : K \to^+ K$, if

$$
\text{FunctionalEquationSetting K p q σ},
$$

then for every $f : \mathrm{PowerSeries}\ K$, if

$$
\mathrm{constantCoeff}\ f = 0
\quad\text{and}\quad
\text{IsFunEqType p q σ f},
$$

then for every $n : \mathbb N$, there exists $k : \mathbb N$ such that

$$
q^k \mid n
\quad\text{and}\quad
\|\mathrm{coeff}\ n\ f\| \cdot \|(p : K)\|^k \le 1.
$$

Here $(p : K)$ is the natural number $p$ cast into $K$, and divisibility is in $\mathbb N$. The natural number $k$ may depend on $n$.

## D7. `Formalism.LT.PowCongr`

This is a definition of a proposition with no explicit term arguments. It states: for every $K : \mathrm{Type}\ u$ with `NormedField K` and `IsUltrametricDist K`, every index type $\iota : \mathrm{Type}\ v$, and every $p : \mathbb N$, if $p$ is prime, then for every $A,B : \mathrm{MvPowerSeries}\ \iota\ K$, if

$$
\text{IntegralMv A}\quad\text{and}\quad \text{IntegralMv B},
$$

then for every $r : \mathbb N$ with $1 \le r$, if

$$
\text{DivByMv}\ ((p : K)^r)\ (A-B),
$$

then for every $j,m : \mathbb N$,

$$
\text{DivByMv}\ ((p : K)^{r+j})\ 
\bigl(A^{p^j \cdot m} - B^{p^j \cdot m}\bigr).
$$

The exponent is $(p^j)\cdot m$. The conclusion means every coefficient of the displayed difference has norm at most the norm of $(p:K)^{r+j}$.

## D8. `Formalism.LT.FrobCongr`

This is a definition of a proposition with no explicit term arguments. It states: for every $K : \mathrm{Type}\ u$ with `NormedField K`, `IsUltrametricDist K`, and `CharZero K`, every $p,q : \mathbb N$, every proof $hq : q \ne 0$, and every $\sigma : K \to^+ K$, if

$$
\text{FunctionalEquationSetting K p q σ},
$$

then for every index type $\iota : \mathrm{Type}\ v$ and every $A : \mathrm{MvPowerSeries}\ \iota\ K$, if

$$
\text{IntegralMv A},
$$

then

$$
\text{DivByMv}\ (p : K)\ 
\bigl(A^q - \mathrm{MvPowerSeries.expand}\ q\ hq\ 
(\mathrm{MvPowerSeries.map}\ \sigma\ A)\bigr).
$$

Here $\mathrm{MvPowerSeries.map}\ \sigma\ A$ applies $\sigma$ coefficientwise to $A$. The operation $\mathrm{MvPowerSeries.expand}\ q\ hq$ is the $q$-th expansion, substituting $X_i^q$ for each variable $X_i$. The conclusion says that every coefficient of the displayed difference has norm at most $\|(p : K)\|$.
