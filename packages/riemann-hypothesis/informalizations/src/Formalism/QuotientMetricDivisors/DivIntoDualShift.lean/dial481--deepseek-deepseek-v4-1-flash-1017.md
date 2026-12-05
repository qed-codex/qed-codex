---
module: "src/Formalism/QuotientMetricDivisors/DivIntoDualShift.lean"
declarations: ["Formalism.DivisionValues.MuLcv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "39ebe89dcedae2ab462202fa2481ef4dde5de30e5d489694553fed8f59e95863", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 11, "verified": 1, "wrong": 5}
---

# Setting

This module lies in the namespace `Formalism.DivisionValues`. It is a noncomputable section. It opens the namespaces `Module`, `NumberField`, and `IsDedekindDomain`, and uses scoped notation for `Matrix` and `nonZeroDivisors`.

The ambient type $K$ in the first block of definitions is a type in Lean’s `Type` (universe $0$), equipped with `Field K`, `NumberField K`, and `StarRing K`. The ring of integers of $K$ is written $\mathcal O_K$. The notation $\mathcal O_K^\circ$ denotes the nonzero divisors of $\mathcal O_K$, and $\operatorname{FracIdeal}(\mathcal O_K^\circ,K)$ denotes the fractional ideals of $K$ with respect to those nonzero divisors. Height-one spectra of $\mathcal O_K$ are written $w$, and $w.\mathrm{asIdeal}$ is the corresponding prime ideal. The space $\operatorname{Fin} d \to K$ is the usual $K$-vector space of $d$-tuples, also regarded as an $\mathcal O_K$-module.

I write $v_w(a)$ for the referenced function `vw w a`, $lw(w)$ for the referenced real number `lw w`, $\operatorname{lcv}(X,N)$ for the referenced `lcv X N`, and $\operatorname{loc}_w(L)$ for the referenced localization `localization₂ w.asIdeal L`. In D8–D14, $\operatorname{muDef}(X,N)$ abbreviates the referenced value `Formalism.HN.muDef (Pi.basisFun K (Fin d)) X N`. The notation $\sum_w$ and $\prod_w$ means finitary sum/product over all height-one spectra; $\sum_{w:\operatorname{Above}(p,w)}$ means the same over the subtype of height-one spectra satisfying `Above p w`.

Every occurrence of a type variable $K$ in this module is a `Type` in universe $0$, not a type in an arbitrary universe. All declarations are noncomputable. There are no theorem or instance declarations in this module; the later declarations are proposition-valued definitions.

## D1. `Formalism.DivisionValues.smulLat`

For an ambient $K$ with `Field`, `NumberField`, and `StarRing`, and for a natural number $d$ (implicit parameter), this defines, for an explicit element $a\in K$ and an explicit $\mathcal O_K$-submodule

$$
N\subseteq \operatorname{Fin} d \to K,
$$

the $\mathcal O_K$-submodule $\operatorname{smulLat}(a,N)$. It is the image of $N$ under the map $x\mapsto a\cdot x$ on $\operatorname{Fin} d\to K$, regarded as an $\mathcal O_K$-linear map by restriction of scalars from $K$. Thus

$$
\operatorname{smulLat}(a,N)=\{\,a\cdot x \mid x\in N\,\}
$$

as an $\mathcal O_K$-submodule. The parameters are $d$ implicit, and $a,N$ explicit.

## D2. `Formalism.DivisionValues.IsShiftAt`

For the same ambient $K$, a natural number $d$ (implicit), an explicit height-one spectrum $w$, explicit $\mathcal O_K$-submodules $N,N'\subseteq \operatorname{Fin} d\to K$, and an explicit integer $s$, the proposition $\operatorname{IsShiftAt}(w,N,N',s)$ says: there exists a nonzero $a\in K$ such that

$$
v_w(a)=-s
$$

and such that the localizations at the prime ideal $w.\mathrm{asIdeal}$ agree:

$$
\operatorname{loc}_w(N')=\operatorname{loc}_w(\operatorname{smulLat}(a,N)).
$$

The parameters are $d$ implicit, and $w,N,N',s$ explicit.

## D3. `Formalism.DivisionValues.IsShift`

For the same ambient $K$, a natural number $d$ (implicit), explicit submodules $N,N'$, and an explicit function

$$
\sigma:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to \mathbb Z,
$$

the proposition $\operatorname{IsShift}(N,N',\sigma)$ says:

$$
\forall w,\quad \operatorname{IsShiftAt}(w,N,N',\sigma(w)).
$$

The parameters are $d$ implicit, and $N,N',\sigma$ explicit.

## D4. `Formalism.DivisionValues.shiftIdeal`

For an explicit function

$$
\sigma:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb Z,
$$

this defines a fractional ideal

$$
\operatorname{shiftIdeal}(\sigma)\in \operatorname{FracIdeal}(\mathcal O_K^\circ,K).
$$

It is the finitary product over all height-one spectra $w$ of the fractional ideal associated to the prime ideal $w.\mathrm{asIdeal}$, raised to the integer power $-\sigma(w)$:

$$
\operatorname{shiftIdeal}(\sigma)
=
\prod_w (w.\mathrm{asIdeal})^{-\sigma(w)}.
$$

The ambient $K$ is implicit; $\sigma$ is explicit.

## D5. `Formalism.DivisionValues.Above`

For an explicit natural number $p$ and an explicit height-one spectrum $w$, the proposition $\operatorname{Above}(p,w)$ says that the image of $p$ in $\mathcal O_K$ belongs to the prime ideal $w.\mathrm{asIdeal}$:

$$
\operatorname{Above}(p,w)
\iff
(p:\mathcal O_K)\in w.\mathrm{asIdeal}.
$$

The ambient $K$ is implicit; $p$ and $w$ are explicit.

## D6. `Formalism.DivisionValues.ShiftAtIndep`

This is a proposition-valued definition with no parameters. It states that for every type $K$ in `Type` with `Field`, `NumberField`, and `StarRing`, for every natural number $d$, every height-one spectrum $w$, every pair of $\mathcal O_K$-submodules $N,N'\subseteq \operatorname{Fin} d\to K$, and every integer $s$, both of the following hold:

1. There exists a nonzero $a\in K$ with $v_w(a)=-s$.
2. The statement $\operatorname{IsShiftAt}(w,N,N',s)$ is equivalent to the statement that for every nonzero $a\in K$ with $v_w(a)=-s$,

$$
\operatorname{loc}_w(N')=\operatorname{loc}_w(\operatorname{smulLat}(a,N)).
$$

Thus the proposition is

$$
\begin{aligned}
&(\exists a\in K,\ a\ne0\land v_w(a)=-s)\\
&\land\Bigl(
\operatorname{IsShiftAt}(w,N,N',s)
\iff
\forall a\in K,\ a\ne0\to v_w(a)=-s\to
\operatorname{loc}_w(N')=\operatorname{loc}_w(\operatorname{smulLat}(a,N))
\Bigr).
\end{aligned}
$$

## D7. `Formalism.DivisionValues.ShiftIndex`

This proposition states: for every $K$ with `Field`, `NumberField`, and `StarRing`, every $d$, every pair of submodules $N,N'\subseteq \operatorname{Fin} d\to K$, if $N$ satisfies `Submodule.IsLattice K N`, then for every height-one spectrum $w$ and every integer $s$, if $\operatorname{IsShiftAt}(w,N,N',s)$ holds, then

$$
\operatorname{idx}(w,N,N')=-d\cdot s,
$$

where $d$ is regarded as an integer. There is no lattice assumption on $N'$.

## D8. `Formalism.DivisionValues.MuLcv`

This proposition states: for every $K$ with `Field`, `NumberField`, `StarRing`, and `IsTotallyComplex`, for every natural number $d$ with $0<d$, for every family of complex matrices

$$
X:\operatorname{InfinitePlace}(K)\to M_d(\mathbb C),
$$

if every determinant $\det(X_v)$ is a unit, then for every $\mathcal O_K$-submodule $N\subseteq \operatorname{Fin} d\to K$ satisfying `Submodule.IsLattice K N`,

$$
\operatorname{muDef}(X,N)
=
-\frac{\operatorname{lcv}(X,N)}{d},
$$

where $d$ is coerced to a real number in the division. The basis used in $\operatorname{muDef}$ is `Pi.basisFun K (Fin d)`.

## D9. `Formalism.DivisionValues.ShiftMu`

This proposition states: for every $K$ with `Field`, `NumberField`, `StarRing`, and `IsTotallyComplex`, every natural number $d$, every family of complex matrices

$$
X:\operatorname{InfinitePlace}(K)\to M_d(\mathbb C)
$$

with every determinant $\det(X_v)$ a unit, and every pair of $\mathcal O_K$-submodules $N,N'\subseteq \operatorname{Fin} d\to K$ which are both lattices (`Submodule.IsLattice K N` and `Submodule.IsLattice K N'`), for every integer-valued function

$$
\sigma:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb Z,
$$

if $\operatorname{IsShift}(N,N',\sigma)$ holds, then both of the following hold:

1.

$$
\operatorname{lcv}(X,N')
=
\operatorname{lcv}(X,N)
-
2d\sum_w lw(w)\,\sigma(w),
$$

where $d$ and the integer $\sigma(w)$ are coerced to real numbers.

2. If $0<d$, then $\sigma$ has finite support and

$$
\operatorname{muDef}(X,N')
=
\operatorname{muDef}(X,N)
+
2\sum_w lw(w)\,\sigma(w).
$$

The first equality is asserted unconditionally under the preceding hypotheses; the second statement is under the additional implication $0<d$.

## D10. `Formalism.DivisionValues.ShiftEx`

This proposition states: for every $K$ with `Field`, `NumberField`, and `StarRing`, every natural number $d$, and every $\mathcal O_K$-submodule $N\subseteq \operatorname{Fin} d\to K$, if $N$ is a lattice, then for every integer-valued function

$$
\sigma:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb Z
$$

with finite support, the following three statements hold:

1. $\operatorname{IsShift}\bigl(N, S_\sigma, \sigma\bigr)$, where

$$
S_\sigma
=
\operatorname{idealSmul}\bigl((\operatorname{shiftIdeal}\sigma)_{\mathcal O_K},N\bigr),
$$

and $\operatorname{shiftIdeal}\sigma$ is viewed as an $\mathcal O_K$-submodule of $K$.
2. $S_\sigma$ is a lattice: `Submodule.IsLattice K Sσ`.
3. For every $\mathcal O_K$-submodule $N'\subseteq \operatorname{Fin} d\to K$, if $\operatorname{IsShift}(N,N',\sigma)$, then $N'=S_\sigma$.

## D11. `Formalism.DivisionValues.LwSumPrime`

This proposition states: for every $K$ with `Field`, `NumberField`, `StarRing`, and `IsTotallyComplex`, and every natural number $p$, if $p$ is prime, then all of the following hold:

1. The set $\{w:\operatorname{Above}(p,w)\}$ of height-one spectra above $p$ is finite.
2. There exists at least one height-one spectrum $w$ with $\operatorname{Above}(p,w)$.
3. For every height-one spectrum $w$,

$$
\operatorname{Above}(p,w)
\iff
0<v_w(p),
$$

where $p$ is viewed as an element of $K$.
4. For every height-one spectrum $w$,

$$
0<lw(w).
$$

5. 

$$
\sum_w lw(w)\,v_w(p)=\log p,
$$

where $p$ in $v_w(p)$ is viewed in $K$, and $p$ in $\log p$ is viewed in $\mathbb R$.
6. 

$$
\sum_{w:\operatorname{Above}(p,w)} lw(w)\le \log p.
$$

7. For every integer $e$, if every height-one spectrum $w$ above $p$ satisfies $v_w(p)=e$, then

$$
\sum_{w:\operatorname{Above}(p,w)} lw(w)=\frac{\log p}{e},
$$

with $e$ coerced to a real number.

## D12. `Formalism.DivisionValues.RoundingSum`

This proposition states: for every $K$ with `Field`, `NumberField`, `StarRing`, and `IsTotallyComplex`, every real-valued function

$$
\sigma:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb R,
$$

and every finite set $S\subseteq\mathbb N$, if every $p\in S$ is prime, and if for every height-one spectrum $w$ such that

$$
\lfloor\sigma(w)\rfloor\ne\sigma(w)
$$

(where the integer floor is coerced back to $\mathbb R$) there exists $p\in S$ with $\operatorname{Above}(p,w)$, then the following four statements hold. Put

$$
F(w)=lw(w)\bigl(\sigma(w)-\lfloor\sigma(w)\rfloor\bigr).
$$

Then:

1. $F$ has finite support.
2. 

$$
0\le 2\sum_w F(w).
$$

3. 

$$
2\sum_w F(w)
\le
\sum_{p\in S} 2\sum_{w:\operatorname{Above}(p,w)} lw(w).
$$

4. 

$$
\sum_{p\in S} 2\sum_{w:\operatorname{Above}(p,w)} lw(w)
\le
\sum_{p\in S} 2\log p.
$$

## D13. `Formalism.DivisionValues.RoundingCost`

This proposition states: for every $K$ with `Field`, `NumberField`, `StarRing`, and `IsTotallyComplex`, every natural number $d$ with $0<d$, every family of complex matrices

$$
X:\operatorname{InfinitePlace}(K)\to M_d(\mathbb C)
$$

with every determinant $\det(X_v)$ a unit, every pair of $\mathcal O_K$-submodules $N,N'\subseteq \operatorname{Fin} d\to K$ which are both lattices, every real-valued function

$$
\sigma:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb R,
$$

and every finite set $S\subseteq\mathbb N$, assume:

- every $p\in S$ is prime;
- for every height-one spectrum $w$, if $\lfloor\sigma(w)\rfloor\ne\sigma(w)$ (with floor coerced to $\mathbb R$), then there exists $p\in S$ with $\operatorname{Above}(p,w)$;
- $\operatorname{IsShift}(N,N',w\mapsto\lfloor\sigma(w)\rfloor)$.

Then:

1. $\sigma$ has finite support.
2. 

$$
\operatorname{muDef}(X,N')
\le
\operatorname{muDef}(X,N)
+
2\sum_w lw(w)\,\sigma(w).
$$

3. 

$$
\operatorname{muDef}(X,N)
+
2\sum_w lw(w)\,\sigma(w)
-
\sum_{p\in S}2\log p
\le
\operatorname{muDef}(X,N').
$$

## D14. `Formalism.DivisionValues.RoundingUp`

This proposition is the ceiling analogue of D13. For every $K$ with `Field`, `NumberField`, `StarRing`, and `IsTotallyComplex`, every natural number $d$ with $0<d$, every family of complex matrices

$$
X:\operatorname{InfinitePlace}(K)\to M_d(\mathbb C)
$$

with every determinant a unit, every pair of lattices $N,N'\subseteq \operatorname{Fin} d\to K$, every real-valued function

$$
\sigma:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb R,
$$

and every finite set $S\subseteq\mathbb N$, assume:

- every $p\in S$ is prime;
- for every height-one spectrum $w$, if $\lceil\sigma(w)\rceil\ne\sigma(w)$ (with ceiling coerced to $\mathbb R$), then there exists $p\in S$ with $\operatorname{Above}(p,w)$;
- $\operatorname{IsShift}(N,N',w\mapsto\lceil\sigma(w)\rceil)$.

Then:

1. $\sigma$ has finite support.
2. 

$$
\operatorname{muDef}(X,N)
+
2\sum_w lw(w)\,\sigma(w)
\le
\operatorname{muDef}(X,N').
$$

3. 

$$
\operatorname{muDef}(X,N')
\le
\operatorname{muDef}(X,N)
+
2\sum_w lw(w)\,\sigma(w)
+
\sum_{p\in S}2\log p.
$$

## D15. `Formalism.DivisionValues.RoundingTheta`

This proposition states: for every real number $Y$, if $0\le Y$, then

$$
\sum_{\substack{p\in\mathbb N\\0\le p\le \lfloor Y\rfloor_{\mathbb N}\\ p\text{ prime}}}
2\log p
\le
3Y.
$$

Equivalently, the sum is over natural numbers in `Finset.range (⌊Y⌋₊ + 1)` that are prime, where $\lfloor Y\rfloor_{\mathbb N}$ is the natural-number floor of $Y$, and each $p$ is coerced to $\mathbb R$ in $\log p$.

## D16. `Formalism.DivisionValues.ShiftPairing`

This proposition states: for every $K$ with `Field`, `NumberField`, and `StarRing`, every natural number $d$, every height-one spectrum $w$, every pair of submodules $N,N'\subseteq \operatorname{Fin} d\to K$, and every integer $s$, if

$$
\operatorname{IsShiftAt}(w,N,N',s)
$$

holds, then for every $K$-linear functional

$$
f:(\operatorname{Fin} d\to K)\to K,
$$

if for every $\varphi\in N$,

$$
f(\varphi)=0
\quad\text{or}\quad
s\le v_w(f(\varphi)),
$$

then for every $\varphi\in N'$,

$$
f(\varphi)=0
\quad\text{or}\quad
0\le v_w(f(\varphi)).
$$

## D17. `Formalism.DivisionValues.DivIntoDualShift`

This proposition states the following. For every $K$ with `Field`, `NumberField`, and `StarRing`, every natural numbers $d,D$, every $\mathcal O_K$-submodule

$$
R\subseteq \operatorname{Fin} D\to K,
$$

every $K$-bilinear map

$$
B:(\operatorname{Fin} d\to K)\to_L (\operatorname{Fin} D\to K)\to_L K
$$

(linear in the first variable, valued in linear maps in the second), every function

$$
n:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb N,
$$

every family of $\mathcal O_K$-submodules

$$
M_w\subseteq \operatorname{Fin}(n(w))\to K,
$$

every family of matrices

$$
\pi_w\in M_{D\times n(w)}(K),
\qquad
\iota_w\in M_{D\times D}(K),
$$

every family of $K$-bilinear maps

$$
P_w:(\operatorname{Fin} d\to K)\to_L(\operatorname{Fin}(n(w))\to K)\to_L K,
$$

and every family of scalars

$$
\zeta_w\in K,
$$

assume:

1. $\zeta_w\ne0$ for every $w$.
2. $v_w(\zeta_w)=0$ for every $w$.
3. For every $w$, every $\varphi\in\operatorname{Fin} d\to K$, and every $F\in\operatorname{Fin}(n(w))\to K$,

$$
P_w(\varphi,F)
=
\zeta_w\cdot B\bigl(\varphi,\iota_w(\pi_w F)\bigr),
$$

where $\pi_w F$ and then $\iota_w(-)$ are matrix-vector products.

Then for every pair of $\mathcal O_K$-submodules $N,N'\subseteq \operatorname{Fin} d\to K$, every real-valued function

$$
\sigma:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb R,
$$

and every integer-valued function

$$
\tau:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to\mathbb Z,
$$

assume:

4. For every $w$, every $\varphi\in N$, and every $F\in M_w$,

$$
P_w(\varphi,F)=0
\quad\text{or}\quad
\sigma(w)\le v_w(P_w(\varphi,F)),
$$

where the integer valuation is coerced to $\mathbb R$.
5. For every $w$,

$$
\tau(w)\le \lceil\sigma(w)\rceil.
$$

6. $\operatorname{IsShift}(N,N',\tau)$.
7. For every $w$,

$$
\operatorname{loc}_w(R)
=
\operatorname{loc}_w\bigl(\operatorname{matLat}(\iota_w,\operatorname{matLat}(\pi_w,M_w))\bigr),
$$

using the referenced `matLat`.

Under these assumptions, for every $\varphi\in N'$ and every $x\in R$, the element $B(\varphi,x)\in K$ lies in the image of the algebra map

$$
\mathcal O_K\longrightarrow K.
$$

That is, $B(\varphi,x)\in \operatorname{Set.range}(\operatorname{algebraMap}(\mathcal O_K,K))$.
