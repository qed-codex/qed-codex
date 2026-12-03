---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/StandardLattice.lean"
declarations: ["Formalism.MainNotions.StandardLattice.pY", "Formalism.MainNotions.StandardLattice.qY"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a04beb802eda65e1c459e2c305542c6a214d007f954efd1a42be58e819ddb0c4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 116, "undecided": 112, "verified": 2, "wrong": 2}
---

# Setting

This module is in the noncomputable section, namespace `Formalism.MainNotions.StandardLattice`. It opens `NumberField`, `Formalism.BasicNotions`, `Finset`, and the scoped notation `ENNReal`. All definitions below are noncomputable.

Unless otherwise stated, explicitly introduced types such as $F,E,K,H,Y_i$ are ordinary Lean types in `Type`; the only universe-polymorphic type parameter is the $H$ in D34. The parameter $D$ always denotes an element of the reference structure `D7`, which itself lives in `Type 1`.

There are several ambient-variable blocks.

- In the `SW` block, used by D1–D13, the section parameters are:
  

$$
F,E : \text{Type},\quad [\text{Field }F],[\text{NumberField }F],
  [\text{Field }E],[\text{NumberField }E],[\text{Algebra }F\,E],
$$

  

$$
\sigma : E \to_a[F] E,\quad M:\mathbb N,\quad J:\operatorname{Matrix}(\operatorname{Fin}M,\operatorname{Fin}M,E).
$$

  Here $F,E,\sigma,M,J$ are explicit parameters; the typeclass assumptions are implicit. No `StarRing E` assumption is present in this block.
- In the `Vol` block, used by D14–D18, the ambient parameters are $F,E,\sigma,J$ as above, but $F,E,M$ are implicit section parameters and $\sigma,J$ are explicit.
- In the `DS` block, used by D33–D39, there are no ambient section variables; all parameters are listed locally.
- In the `Fam` block, used by D89–D112, the ambient parameters are an implicit real number $\varepsilon$ and an explicit family $Fm:\text{FamP}(\varepsilon)$. Every declaration in that block has these as section parameters.

The notation `HA (AF F) σ J`, `HFinIn (AF F) σ J`, `AF F`, `Ainf F`, `Af F`, `Fv F v`, `ratTup`, `qR`, `hE`, `BR`, `projInf`, `projFin`, `projV`, `IsPureFin`, `IsProdInfFin`, `IsCharAF`, `IsFibreFamily`, `IsContDensity`, `IsContDensityOn`, `SelfDual`, `AllSome`, `mass`, `IsOrthoLattice`, `massRatioRightSide`, etc. are the reference notions from the supplied reference material.

---

## D1. `Formalism.MainNotions.StandardLattice.OnH`

For explicit parameters $F,E,\sigma,M,J$ and an explicit predicate

$$
P:\operatorname{Measure}(\mathrm{HA}(\mathrm{AF}\,F,\sigma,J))\to \operatorname{Set}(\mathrm{HA}(\mathrm{AF}\,F,\sigma,J))\to \mathrm{Prop},
$$

the proposition `OnH F E σ M J P` is:

$$
(\exists \mu,\ \mu.\mathrm{IsHaarMeasure})\ \wedge
$$

for every measure $\mu$ on $\mathrm{HA}(\mathrm{AF}\,F,\sigma,J)$, if $\mu$ is a Haar measure, then

$$
(\exists \mathcal F,\ \operatorname{IsFundamentalDomain}(\mathrm{HFinIn}(\mathrm{AF}\,F,\sigma,J),\mathcal F,\mu))
$$

and for every set $\mathcal F$, if $\mathcal F$ is a fundamental domain for $\mathrm{HFinIn}(\mathrm{AF}\,F,\sigma,J)$ with respect to $\mu$, then $P(\mu,\mathcal F)$ holds.

## D2. `Formalism.MainNotions.StandardLattice.thSum`

In addition to the SW section parameters, let $n:\mathbb N$ be implicit, and let

$$
\Phi:(\operatorname{Fin} n\to \operatorname{Fin} M\to \mathrm{AF}\,F\otimes_F E)\to\mathbb C,
$$

$S\subseteq \operatorname{Fin} n\to \operatorname{Fin} M\to E$, and $h\in \mathrm{HA}(\mathrm{AF}\,F,\sigma,J)$ be explicit. Then

$$
\mathrm{thSum}(\Phi,S,h)
=
\sum'_{X\in S}\Phi\bigl(h^{-1}\bullet \mathrm{ratTup}_{F,\mathrm{AF}\,F}(X)\bigr).
$$

Here $X$ is coerced from $S$ to a tuple over $E$, `ratTup` includes its entries into $\mathrm{AF}\,F\otimes_F E$, and $h^{-1}$ acts on the second index by the matrix action of $\mathrm{HA}$.

## D3. `Formalism.MainNotions.StandardLattice.OnSD`

Let $\psi:\mathrm{AddChar}(\mathrm{AF}\,F,\mathbb C)$, $n:\mathbb N$, a type $Y_i$ with additive commutative group, topological space, and measurable space structures, a family of types $Y_v$ indexed by height-one primes $v$ of $\mathcal O_F$, with additive commutative group, topological space, and measurable space structures on each $Y_v$, characters

$$
\chi_i:Y_i\to Y_i\to\mathbb C,\qquad
\chi_v(v):Y_v(v)\to Y_v(v)\to\mathbb C
$$

for each $v$, and a predicate

$$
Q:\operatorname{Measure}(\operatorname{Fin}n\to\operatorname{Fin}M\to \mathrm{Ainf}\,F\otimes_F E)
\to \operatorname{Measure}(Y_i)
\to \bigl(\forall v,\operatorname{Measure}(\operatorname{Fin}n\to\operatorname{Fin}M\to F_v\otimes_F E)\bigr)
\to \bigl(\forall v,\operatorname{Measure}(Y_v(v))\bigr)\to\mathrm{Prop}
$$

be explicit. Define

$$
S_i(\mu_i):=\operatorname{SelfDual}\bigl(\mu_i,(X,Y)\mapsto \psi_{\mathrm{inf},F}(\psi)(\mathrm{BR}_{\mathrm{Ainf}\,F,\sigma,J}(X,Y))\bigr),
$$

$$
S_v(\mu_v):=\forall v,\ \operatorname{SelfDual}\bigl(\mu_v(v),(X,Y)\mapsto \psi_{v,F}(\psi,v)(\mathrm{BR}_{F_v,\sigma,J}(X,Y))\bigr).
$$

Then `OnSD F E σ M J ψ n Yi Yv χi χv Q` is the conjunction:

$$
(\exists \mu_i,\ S_i(\mu_i))
\wedge
(\exists \nu_i:\operatorname{Measure}(Y_i),\ \operatorname{SelfDual}(\nu_i,\chi_i))
\wedge
(\exists \mu_v,\ S_v(\mu_v))
\wedge
(\exists \nu_v,\forall v,\operatorname{SelfDual}(\nu_v(v),\chi_v(v)))
$$

and for all $\mu_i,\nu_i,\mu_v,\nu_v$, if $S_i(\mu_i)$, $\operatorname{SelfDual}(\nu_i,\chi_i)$, $S_v(\mu_v)$, and $\forall v,\operatorname{SelfDual}(\nu_v(v),\chi_v(v))$ hold, then $Q(\mu_i,\nu_i,\mu_v,\nu_v)$ holds.

## D4. `Formalism.MainNotions.StandardLattice.SW1a1`

`SW1a1 F E σ M J` is

$$
\mathrm{OnH}_{F,E,\sigma,M,J}\bigl((\mu,\mathcal F)\mapsto \mu(\mathcal F)<\top\bigr).
$$

## D5. `Formalism.MainNotions.StandardLattice.SW1a2`

`SW1a2 F E σ M J` is the proposition: if $3\le M$, then for all explicit $d:\mathbb N$, a basis $b$ of $E$ over $F$ indexed by $\operatorname{Fin}d$, and functions

$$
\Phi:(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{AF}\,F\otimes_F E)\to\mathbb C,
$$

$$
\Phi_i:(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{Ainf}\,F\otimes_F E)\to\mathbb C,
$$

$$
\Phi_f:(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{Af}\,F\otimes_F E)\to\mathbb C,
$$

if $\operatorname{IsSB}(\Phi_f)$, $\Phi_i$ is measurable, $\operatorname{RapidDecay}(b,\Phi_i)$, and $\operatorname{IsProdInfFin}(\Phi,\Phi_i,\Phi_f)$, then

$$
\mathrm{OnH}_{F,E,\sigma,M,J}\left((\mu,\mathcal F)\mapsto
\int^\ast_{h\in\mathcal F}
\sum'_{x:\operatorname{Fin}1\to\operatorname{Fin}M\to E}
\| \Phi(h^{-1}\bullet \mathrm{ratTup}(x))\|_{\mathrm e}\ d\mu
<\top
\right).
$$

Here $\|\cdot\|_{\mathrm e}$ is the ENNReal-valued norm used in the source.

## D6. `Formalism.MainNotions.StandardLattice.SW1b1`

`SW1b1 F E σ M J` is the proposition: if $3\le M$, then for all $\beta:F$, $d:\mathbb N$, basis $b$, and functions $\Phi,\Phi_i,\Phi_f,\Phi_v$ as in D5, with additionally $\Phi_v(v)$ for every height-one prime $v$, if

$$
\operatorname{Continuous}(\Phi_i),\quad
\operatorname{RapidDecay}(b,\Phi_i),\quad
\operatorname{IsPureFin}(b,\Phi_f,\Phi_v),\quad
\operatorname{IsProdInfFin}(\Phi,\Phi_i,\Phi_f),
$$

then there exists an additive character $\psi$ satisfying $\operatorname{IsCharAF}(F)$ such that

$$
\mathrm{OnH}_{F,E,\sigma,M,J}\left((\mu,\mathcal F)\mapsto
\mathrm{OnSD}_{F,E,\sigma,M,J}(\psi,1,\mathrm{Ainf}\,F,F_v,
 (s,t)\mapsto \psi_{\mathrm{inf},F}(\psi)(s t),
 (v,s,t)\mapsto \psi_{v,F}(\psi,v)(s t), Q)\right),
$$

where the predicate $Q(\mu_i,\nu_i,\mu_v,\nu_v)$ says that there exist functions

$$
F_i:\mathrm{Ainf}\,F\to\mathbb C,\qquad
F_l:\forall v,\ F_v(v)\to\mathbb C
$$

such that

$$
\operatorname{IsContDensity}(\mu_i, X\mapsto q_R(X(0)), \mathrm{id}, \nu_i, \Phi_i, F_i),
$$

$$
\forall v,\ \operatorname{IsContDensity}(\mu_v(v), X\mapsto q_R(X(0)), \mathrm{id}, \nu_v(v), \Phi_v(v), F_l(v)),
$$

$$
\operatorname{Multipliable}\left(v\mapsto F_l(v)(\mathrm{algebraMap}(F,F_v(v))(\beta))\right),
$$

and

$$
\operatorname{meanC}\left(\mu,\mathcal F,
 \mathrm{thSum}(\Phi,\{x\mid x(0)\ne0,\ h_E(x(0),x(0))=\mathrm{algebraMap}(F,E)(\beta)\})\right)
$$

equals

$$
F_i(\mathrm{algebraMap}(F,\mathrm{Ainf}\,F)(\beta))
\cdot
\prod'_v F_l(v)(\mathrm{algebraMap}(F,F_v(v))(\beta)).
$$

## D7. `Formalism.MainNotions.StandardLattice.SW1b2`

`SW1b2 F E σ M J` is the proposition: if $3\le M$, then for all $\beta:F$ with $\beta\ne0$, $d:\mathbb N$, basis $b$, functions

$$
\Phi:(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{AF}\,F\otimes_F E)\to\mathbb R_{\ge0}^\infty,
$$

$$
\Phi_i:(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{Ainf}\,F\otimes_F E)\to\mathbb R_{\ge0}^\infty,
$$

$$
\Phi_f:(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{Af}\,F\otimes_F E)\to\mathbb C,
$$

$$
\Phi_v:\forall v,\ (\operatorname{Fin}1\to\operatorname{Fin}M\to F_v\otimes_F E)\to\mathbb C,
$$

if $\Phi_i$ is measurable, $\operatorname{IsPureFin}(b,\Phi_f,\Phi_v)$, every real part of $\Phi_v(v)(Y)$ is nonnegative with zero imaginary part, and

$$
\forall X,\ \Phi(X)=\Phi_i(\operatorname{projInf}X)\cdot
\operatorname{ENNReal.ofReal}(\Re(\Phi_f(\operatorname{projFin}X))),
$$

then there exists $\psi$ with $\operatorname{IsCharAF}(F)$ such that

$$
\mathrm{OnH}\left((\mu,\mathcal F)\mapsto
\mathrm{OnSD}(\psi,1,\mathrm{Ainf}\,F,F_v,
 (s,t)\mapsto \psi_{\mathrm{inf}}(\psi)(s t),
 (v,s,t)\mapsto \psi_v(\psi,v)(s t), Q)\right),
$$

where $Q(\mu_i,\nu_i,\mu_v,\nu_v)$ says:
- there exists a fibre family

$$
f_i:\mathrm{Ainf}\,F\to\operatorname{Measure}(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{Ainf}\,F\otimes_F E)
$$

for $\mu_i$ over $q_R(X(0))$ with fibre base $\{c\mid \forall w,\ c(w)\ne0\}$, and
- there exists a family

$$
f_v:\forall v,\ F_v(v)\to\operatorname{Measure}(\operatorname{Fin}1\to\operatorname{Fin}M\to F_v\otimes_F E)
$$

such that for every $v$, $f_v(v)$ is a fibre family for $\mu_v(v)$ over $q_R(X(0))$ with fibre base $\{c\mid c\ne0\}$, and
- for every such pair $f_i,f_v$,

$$
\operatorname{Multipliable}\left(v\mapsto \int^\ast_X \operatorname{ENNReal.ofReal}(\Re(\Phi_v(v)(X)))\ d f_v(v)(\mathrm{algebraMap}(F,F_v(v))(\beta))\right)
$$

and

$$
\operatorname{meanL}\left(\mu,\mathcal F,
 h\mapsto
 \sum'_{x:\{x\mid x(0)\ne0,\ h_E(x(0),x(0))=\mathrm{algebraMap}(F,E)(\beta)\}}
 \Phi(h^{-1}\bullet \mathrm{ratTup}(x))\right)
$$

equals

$$
\left(\int^\ast_X \Phi_i(X)\ d f_i(\mathrm{algebraMap}(F,\mathrm{Ainf}\,F)(\beta))\right)
\cdot
\prod'_v \int^\ast_X \operatorname{ENNReal.ofReal}(\Re(\Phi_v(v)(X)))\ d f_v(v)(\mathrm{algebraMap}(F,F_v(v))(\beta)).
$$

## D8. `Formalism.MainNotions.StandardLattice.SW1c1`

`SW1c1 F E σ M J` is the proposition: for every $n:\mathbb N$ with $n+2\le M$, every $n\times n$ matrix $T$ over $E$ satisfying

$$
\forall a,c,\ \sigma(T_{c a})=T_{a c},
$$

with $\det T\ne0$, and every $d:\mathbb N$, basis $b$, and functions $\Phi,\Phi_i,\Phi_f,\Phi_v$ as in D5, if

$$
\operatorname{Continuous}(\Phi_i),\quad
\operatorname{RapidDecay}(b,\Phi_i),\quad
\operatorname{IsPureFin}(b,\Phi_f,\Phi_v),\quad
\operatorname{IsProdInfFin}(\Phi,\Phi_i,\Phi_f),
$$

then there exists $\psi$ with $\operatorname{IsCharAF}(F)$ such that

$$
\mathrm{OnH}\left((\mu,\mathcal F)\mapsto
\mathrm{OnSD}(\psi,n,\mathrm{HermR}(\mathrm{Ainf}\,F,\sigma,n),
 (v\mapsto \mathrm{HermR}(F_v(v),\sigma,n)),
 (S,S')\mapsto \psi_{\mathrm{inf}}(\psi)(\mathrm{pairHerm}(S,S')),
 (v,S,S')\mapsto \psi_v(\psi,v)(\mathrm{pairHerm}(S,S')), Q)\right),
$$

where $Q(\mu_i,\nu_i,\mu_v,\nu_v)$ says there exist

$$
g_i:\mathrm{HermR}(\mathrm{Ainf}\,F,\sigma,n)\to\mathbb C,\qquad
g_v(v):\mathrm{HermR}(F_v(v),\sigma,n)\to\mathbb C
$$

such that

$$
\operatorname{IsContDensityOn}(\mu_i,\operatorname{gramR},\operatorname{Subtype.val},\nu_i,
 \{S\mid \operatorname{IsUnit}(\det S)\},\Phi_i,g_i),
$$

$$
\forall v,\ 
\operatorname{IsContDensityOn}(\mu_v(v),\operatorname{gramR},\operatorname{Subtype.val},\nu_v(v),
 \{S\mid \operatorname{IsUnit}(\det S)\},\Phi_v(v),g_v(v)),
$$

$$
\operatorname{Multipliable}\left(v\mapsto g_v(v)(\mathrm{hermOf}(T))\right),
$$

and

$$
\operatorname{meanC}\left(\mu,\mathcal F,
 \mathrm{thSum}(\Phi,\{X\mid \operatorname{gramE}(X)=T\})\right)
=
g_i(\mathrm{hermOf}(T))\cdot\prod'_v g_v(v)(\mathrm{hermOf}(T)).
$$

## D9. `Formalism.MainNotions.StandardLattice.SW1c2`

`SW1c2 F E σ M J` is the proposition: for every $p:\mathbb N$ with $2p+1\le M$, every $d:\mathbb N$, basis $b$, and functions $\Phi,\Phi_i,\Phi_f,\Phi_v$ with the same continuity, rapid-decay, purity, and product hypotheses as in D8, there exists $\psi$ with $\operatorname{IsCharAF}(F)$ such that

$$
\mathrm{OnH}\left((\mu,\mathcal F)\mapsto
\mathrm{OnSD}(\psi,p,\mathrm{HermR}(\mathrm{Ainf}\,F,\sigma,p),
 (v\mapsto \mathrm{HermR}(F_v(v),\sigma,p)),
 (S,S')\mapsto \psi_{\mathrm{inf}}(\psi)(\mathrm{pairHerm}(S,S')),
 (v,S,S')\mapsto \psi_v(\psi,v)(\mathrm{pairHerm}(S,S')), Q)\right),
$$

where $Q(\mu_i,\nu_i,\mu_v,\nu_v)$ says:
- there exists a fibre family

$$
f_i:\mathrm{HermR}(\mathrm{Ainf}\,F,\sigma,p)\to
\operatorname{Measure}(\operatorname{Fin}p\to\operatorname{Fin}M\to \mathrm{Ainf}\,F\otimes_F E)
$$

for $\mu_i$ over $\operatorname{gramR}$ with fibre base $\{X\mid \operatorname{LinearIndependent}(\mathrm{Ainf}\,F\otimes_F E)(X)\}$, and
- there exists $f_v$ such that for every $v$,

$$
f_v(v):\mathrm{HermR}(F_v(v),\sigma,p)\to
\operatorname{Measure}(\operatorname{Fin}p\to\operatorname{Fin}M\to F_v(v)\otimes_F E)
$$

is a fibre family for $\mu_v(v)$ over $\operatorname{gramR}$ with fibre base $\{X\mid \operatorname{LinearIndependent}(F_v(v)\otimes_F E)(X)\}$, and
- for every such pair $f_i,f_v$,

$$
\operatorname{Multipliable}\left(v\mapsto \int_X \Phi_v(v)(X)\ d f_v(v)(0)\right)
$$

and

$$
\operatorname{meanC}\left(\mu,\mathcal F,
 \mathrm{thSum}(\Phi,\{X\mid \operatorname{LinearIndependent}_E(X)\ \wedge\ \operatorname{gramE}(X)=0\})\right)
=
\left(\int_X \Phi_i(X)\ d f_i(0)\right)
\cdot
\prod'_v \int_X \Phi_v(v)(X)\ d f_v(v)(0).
$$

## D10. `Formalism.MainNotions.StandardLattice.IsDxDq`

For explicit $\psi:\mathrm{AddChar}(\mathrm{AF}\,F,\mathbb C)$, $\beta:F$, and a measure

$$
\nu:\operatorname{Measure}(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{AF}\,F\otimes_F E),
$$

the proposition `IsDxDq F E σ M J ψ β ν` is the conjunction of:

1. $\nu\{y\mid q_R(y(0))\ne \mathrm{algebraMap}(F,\mathrm{AF}\,F)(\beta)\}=0$.

2. The predicate

$$
\mathrm{OnSD}(\psi,1,\mathrm{Ainf}\,F,F_v,
 (s,t)\mapsto \psi_{\mathrm{inf}}(\psi)(s t),
 (v,s,t)\mapsto \psi_v(\psi,v)(s t), Q)
$$

where $Q(\mu_i,\nu_i,\mu_v,\nu_v)$ says:
- there exists a fibre family $f_i:\mathrm{Ainf}\,F\to\operatorname{Measure}(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{Ainf}\,F\otimes_F E)$ for $\mu_i$ over $q_R(X(0))$ with fibre base $\{c\mid\forall w,c(w)\ne0\}$;
- there exists $f_v$ such that for every $v$, $f_v(v):F_v(v)\to\operatorname{Measure}(\operatorname{Fin}1\to\operatorname{Fin}M\to F_v(v)\otimes_F E)$ is a fibre family for $\mu_v(v)$ over $q_R(X(0))$ with fibre base $\{c\mid c\ne0\}$;
- for every such pair $f_i,f_v$, and every $d:\mathbb N$, basis $b$, and functions $\Phi,\Phi_i,\Phi_f,\Phi_v$, if

$$
\operatorname{Continuous}(\Phi_i),\quad
\operatorname{HasCompactSupport}(\Phi_i),\quad
\operatorname{IsPureFin}(b,\Phi_f,\Phi_v),\quad
\operatorname{IsProdInfFin}(\Phi,\Phi_i,\Phi_f),
$$

then

$$
\operatorname{Integrable}(\Phi,\nu),
$$

$$
\operatorname{Multipliable}\left(v\mapsto \int_X \Phi_v(v)(X)\ d f_v(v)(\mathrm{algebraMap}(F,F_v(v))(\beta))\right),
$$

and

$$
\int_y \Phi(y)\ d\nu
=
\left(\int_X \Phi_i(X)\ d f_i(\mathrm{algebraMap}(F,\mathrm{Ainf}\,F)(\beta))\right)
\cdot
\prod'_v \int_X \Phi_v(v)(X)\ d f_v(v)(\mathrm{algebraMap}(F,F_v(v))(\beta)).
$$

## D11. `Formalism.MainNotions.StandardLattice.Carries`

For explicit

$$
x:\operatorname{Fin}1\to\operatorname{Fin}M\to E,\quad
\mu:\operatorname{Measure}(\mathrm{HA}(\mathrm{AF}\,F,\sigma,J)),\quad
\mu':\operatorname{Measure}(\mathrm{Hstab}(\mathrm{AF}\,F,\sigma,J,x)),
$$

$$
\nu:\operatorname{Measure}(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{AF}\,F\otimes_F E),
$$

the proposition `Carries F E σ M J x μ μ' ν` says: for every measurable function $f:\mathrm{HA}\to\mathbb R_{\ge0}^\infty$ and every function

$$
s:(\operatorname{Fin}1\to\operatorname{Fin}M\to \mathrm{AF}\,F\otimes_F E)\to \mathrm{HA},
$$

if for every $y$ in the orbit of $\mathrm{ratTup}(x)$, i.e. if $y=g\bullet \mathrm{ratTup}(x)$ for some $g\in\mathrm{HA}$, one has

$$
s(y)\bullet \mathrm{ratTup}(x)=y,
$$

then

$$
\int^\ast_g f(g)\ d\mu
=
\int^\ast_y \int^\ast_{h'} f(s(y)\cdot h')\ d\mu'\ d\nu.
$$

## D12. `Formalism.MainNotions.StandardLattice.SW1c3`

`SW1c3 F E σ M J` is the proposition: if $3\le M$, then for every $x:\operatorname{Fin}1\to\operatorname{Fin}M\to E$ and $\beta:F$ with $\beta\ne0$ and

$$
h_E(x(0),x(0))=\mathrm{algebraMap}(F,E)(\beta),
$$

and assuming every $y$ with $q_R(y(0))=\mathrm{algebraMap}(F,\mathrm{AF}\,F)(\beta)$ lies in the orbit of $\mathrm{ratTup}(x)$ under $\mathrm{HA}$, one has: for every additive character $\psi$ satisfying $\operatorname{IsCharAF}(F)$,

$$
\mathrm{OnH}\left((\mu,\mathcal F)\mapsto
\mathrm{AllSome}(\operatorname{IsDxDq}(\psi,\beta))(\nu\mapsto
\mathrm{AllSome}(\mu'\mapsto \mu'.\mathrm{IsHaarMeasure}\wedge \operatorname{Carries}(x,\mu,\mu',\nu))(\mu'\mapsto
\mathrm{AllSome}(\mathcal F'\mapsto
\operatorname{IsFundamentalDomain}(\mathrm{HstabFin}(x),\mathcal F',\mu'))(\mathcal F'\mapsto
\mu'(\mathcal F')=\mu(\mathcal F))))
\right).
$$

## D13. `Formalism.MainNotions.StandardLattice.Conclusion1`

For an explicit $D:D7$ (unused in the body), `Conclusion1 D` is: for all types $F,E$ with the field, number-field, and algebra assumptions, and all $\sigma:E\to_a[F]E$, if $\operatorname{IsCMExt}(F,E,\sigma)$, then for every $M:\mathbb N$ and every matrix $J$ of size $M$ over $E$, if $\operatorname{IsHermND}(\sigma,J)$, then

$$
\mathrm{SW1a1}\wedge \mathrm{SW1a2}\wedge \mathrm{SW1b1}\wedge \mathrm{SW1b2}\wedge
\mathrm{SW1c1}\wedge \mathrm{SW1c2}\wedge \mathrm{SW1c3}.
$$

---

## D14. `Formalism.MainNotions.StandardLattice.intAf`

For an explicit type $F$ with `[Field F]` and `[NumberField F]`, `intAf F` is the subset of the finite adele ring $\mathrm{Af}\,F$ consisting of those $a$ such that for every height-one prime $v$ of $\mathcal O_F$,

$$
\operatorname{evalV}(F,v)(a)\in v.\mathrm{adicCompletionIntegers}(F).
$$

## D15. `Formalism.MainNotions.StandardLattice.latHat`

For explicit $F,E$ with field, number-field, and algebra assumptions, implicit $M:\mathbb N$, and explicit $L\subseteq \operatorname{Fin}M\to E$, `latHat F E L` is the additive subgroup of

$$
\operatorname{Fin}M\to \mathrm{Af}\,F\otimes_F E
$$

generated by all vectors of the form

$$
i\mapsto a\otimes_F x_i,
$$

where $a\in \mathrm{intAf}(F)$ and $x\in L$.

## D16. `Formalism.MainNotions.StandardLattice.finMat`

For implicit $F,E,M$, explicit $\sigma,J$, and explicit $h\in \mathrm{HA}(\mathrm{AF}\,F,\sigma,J)$, `finMat σ J h` is the $M\times M$ matrix over $\mathrm{Af}\,F\otimes_F E$ obtained from the matrix of $h$ under `HA.mat` by applying the projection

$$
\mathrm{sndA}(F):\mathrm{AF}\,F\to \mathrm{Af}\,F
$$

tensored with the identity on $E$ to every entry.

## D17. `Formalism.MainNotions.StandardLattice.infMat`

For implicit $F,E,M$, explicit $\sigma,J$, an explicit ring homomorphism

$$
\theta:\mathrm{Ainf}\,F\otimes_F E\to\mathbb C,
$$

and explicit $h\in \mathrm{HA}(\mathrm{AF}\,F,\sigma,J)$, `infMat θ h` is the $M\times M$ matrix over $\mathbb C$ obtained from the matrix of $h$ by applying the projection

$$
\mathrm{fstA}(F):\mathrm{AF}\,F\to \mathrm{Ainf}\,F
$$

tensored with the identity on $E$, and then applying $\theta$ to every entry.

## D18. `Formalism.MainNotions.StandardLattice.IsInfEmb`

For implicit $F,E$, explicit $\tau:E\to\mathbb C$ and $\theta:\mathrm{Ainf}\,F\otimes_F E\to\mathbb C$, `IsInfEmb τ θ` is the conjunction:

$$
\forall x:E,\quad \theta(1\otimes_F x)=\tau(x),
$$

and the map

$$
a:\mathrm{Ainf}\,F\mapsto \theta(a\otimes_F 1_E)
$$

is continuous.

---

## D19. `Formalism.MainNotions.StandardLattice.embOf`

For explicit $D:D7$ and $\rho:D.\text{what}_2.\text{Tau}$, `embOf D ρ` is the composite

$$
D.\text{host}.\mathrm{emb}\bigl((D.eTau\,\rho).1\bigr):D.\text{host}.E\to\mathbb C.
$$

## D20. `Formalism.MainNotions.StandardLattice.L0c`

For explicit $D:D7$, using the local CM star instance `D.host.cmStar`, `L0c D` is the function sending each $W:\mathrm{HSpace}(D.\text{host}.E)$ to the subset of $\operatorname{Fin}W.\mathrm{rank}\to D.\text{host}.E$ consisting of coordinate vectors $x$ such that

$$
\sum_i x_i\bullet W.\mathrm{frame}_i\in W.L_0.
$$

## D21. `Formalism.MainNotions.StandardLattice.IsVolMeas`

For explicit $D:D7$, `IsVolMeas D` is a function (under the local CM star instance) taking explicit $W:\mathrm{HSpace}(D.\text{host}.E)$, $P,Q:\mathbb N$, and a measure

$$
\mu:\operatorname{Measure}(\mathrm{HA}(\mathrm{AF}\,D.\text{host}.F,D.\text{sp}.\text{cm}.\text{sig},W.\mathrm{gram}))
$$

to a proposition. It states:

1. $\mu$ is a Haar measure.

2. There exists a family

$$
\theta_\rho:\mathrm{Ainf}(D.\text{host}.F)\otimes_{D.\text{host}.F}D.\text{host}.E\to\mathbb C
$$

for $\rho:D.\text{what}_2.\text{Tau}$ such that for every $\rho$, $\operatorname{IsInfEmb}(\mathrm{embOf}(D,\rho),\theta_\rho)$.

3. There exists a family of matrices

$$
A_\rho:\operatorname{Matrix}(\operatorname{Fin}P\oplus\operatorname{Fin}Q,\operatorname{Fin}W.\mathrm{rank},\mathbb C)
$$

such that for every $\rho$,

$$
A_\rho^{\mathsf H}\cdot J_{P,Q}\cdot A_\rho
=
W.\mathrm{gram}.\mathrm{map}(\mathrm{embOf}(D,\rho)).
$$

4. For every family $B_\rho\subseteq \mathrm{UpqT}(P,Q)$ of measurable sets, one has

$$
\mu\{h\mid \text{(lattice condition)}\ \wedge\ \forall\rho,\exists b\in B_\rho,\ 
 \mathrm{UpqT.mat}(b)\cdot A_\rho=A_\rho\cdot \mathrm{infMat}(\theta_\rho,h)\}
=
\prod_\rho D.\mathrm{cd}.\mathrm{cd}(P,Q)(B_\rho).
$$

The lattice condition is:

$$
\forall y,\quad
y\in \mathrm{latHat}(D.\text{host}.F,D.\text{host}.E,L0c(D,W))
\iff
(\mathrm{finMat}(D.\text{sp}.\text{cm}.\text{sig},W.\mathrm{gram},h)).\mathrm{mulVec}(y)
\in \mathrm{latHat}(D.\text{host}.F,D.\text{host}.E,L0c(D,W)).
$$

## D22. `Formalism.MainNotions.StandardLattice.VolTie`

For explicit $D:D7$, `VolTie D` is: under the local CM star instance, for every $W:\mathrm{HSpace}(D.\text{host}.E)$ and $P,Q:\mathbb N$, if $W$ has signature $(P,Q)$ and $W.\mathrm{SigOK}$, then

$$
\mathrm{AllSome}(\mathrm{IsVolMeas}(D,W,P,Q))(\mu\mapsto
\mathrm{AllSome}(\mathcal F\mapsto
\operatorname{IsFundamentalDomain}(\mathrm{HFinIn}(\mathrm{AF}\,D.\text{host}.F,D.\text{sp}.\text{cm}.\text{sig},W.\mathrm{gram}),\mathcal F,\mu))
(\mathcal F\mapsto
\mu(\mathcal F)=\operatorname{ENNReal.ofReal}(D.\mathrm{vol}(W)))).
$$

## D23. `Formalism.MainNotions.StandardLattice.Conclusion2`

For explicit $D:D7$, `Conclusion2 D` is: under the local CM star instance, for every $W:\mathrm{HSpace}(D.\text{host}.E)$ and $P,Q:\mathbb N$, if $W.\mathrm{SigOK}$, $W$ has signature $(P,Q)$, $3\le W.\mathrm{rank}$, and for $s:\mathrm{Bool}$ the corresponding positivity condition holds, i.e. if $s$ is true then $1\le P$, otherwise $1\le Q$, then there exists $x\in W.V$ such that

$$
W.h_T(x,x)=\begin{cases}1,&s=\text{true},\\-1,&s=\text{false},\end{cases}
$$

and there exist $W':\mathrm{HSpace}(D.\text{host}.E)$ and a linear map $\iota:W'.V\to W.V$ such that:

$$
\operatorname{HSpace.IsIsomEmb}(W',W,\iota),
$$

$$
\operatorname{range}(\iota)=\ker(W.h_T(x)),
$$

$W'.\mathrm{SigOK}$, the signature of $W'$ is

$$
(P-1,Q)\ \text{if }s=\text{true},\qquad (P,Q-1)\ \text{if }s=\text{false},
$$

and

$$
D.\mathrm{vol}(W)/D.\mathrm{vol}(W')
=
\operatorname{massRatioRightSide}(D.\text{host}.E,W.\mathrm{rank}).
$$

## D24. `Formalism.MainNotions.StandardLattice.VolumeEqMass₂`

For explicit $D:D7$, `VolumeEqMass₂ D` is, under the local CM star instance, the conjunction:

1. For every $W:\mathrm{HSpace}(D.\text{host}.E)$, if $W.\mathrm{SigOK}$ and $W$ has signature $(W.\mathrm{rank},0)$, then

$$
D.\mathrm{vol}(W)=\mathrm{massI}(D,W.\mathrm{rank}).
$$

2. For every $W:\mathrm{HSpace}(D.\text{host}.E)$ and $P,Q:\mathbb N$, if $W.\mathrm{SigOK}$, $W$ has signature $(P,Q)$, and $2\le P$, then

$$
D.\mathrm{vol}(W)=\mathrm{massI}(D,P+Q).
$$

## D25. `Formalism.MainNotions.StandardLattice.SiegelMassRatioCM`

`SiegelMassRatioCM` is the proposition: for every type $K$ with `[Field K]`, `[NumberField K]`, `[StarRing K]`, if $\operatorname{IsCMUnram}(K)$, then for every $M:\mathbb N$ with $3\le M$,

$$
\frac{\operatorname{mass}(\mathrm{stdForm}(K,M),\mathrm{stdLat}(K,M))}
{\operatorname{mass}(\mathrm{stdForm}(K,M-1),\mathrm{stdLat}(K,M-1))}
=
\operatorname{massRatioRightSide}(K,M).
$$

## D26. `Formalism.MainNotions.StandardLattice.SiegelMassRatioModels`

`SiegelMassRatioModels` is exactly the reference proposition `Formalism.HermitianLatticesTheory.SiegelMassRatio`.

## D27. `Formalism.MainNotions.StandardLattice.MassRatio₂`

For explicit $D:D7$, `MassRatio₂ D` is, under the local CM star instance: for every $M:\mathbb N$ with $3\le M$,

$$
\mathrm{massI}(D,M)/\mathrm{massI}(D,M-1)
=
\operatorname{massRatioRightSide}(D.\text{host}.E,M).
$$

## D28. `Formalism.MainNotions.StandardLattice.LogLValueZetaBound`

`LogLValueZetaBound` is: for every type $K$ with `[Field K]`, `[NumberField K]`, `[StarRing K]`, if $\operatorname{IsCMUnram}(K)$, then for every $M:\mathbb N$ with $2\le M$,

$$
|\log(\operatorname{lValEta}(K,M))|
\le
(\operatorname{fDeg} K:\mathbb R)\cdot \log(\mathrm{zetaR}(M)).
$$

## D29. `Formalism.MainNotions.StandardLattice.gram_det_kernel_dual_lattice`

For explicit $D:D7$, `gram_det_kernel_dual_lattice D` is, under the local CM star instance: for every $M:\mathbb N$ with $2\le M$,

$$
|\log(\operatorname{lValEta}(D.\text{host}.E,M))|
\le
(D.R.f:\mathbb R)\cdot \log(\mathrm{zetaR}(M)).
$$

## D30. `Formalism.MainNotions.StandardLattice.mass_ratio_of_general`

Statement: for every $D:D7$, if $h:\mathrm{SiegelMassRatioCM}$, then $\mathrm{MassRatio₂}(D)$.

Proof: introduce the local CM star instance. Given $M$ with $3\le M$, apply $h$ to the field $K=D.\text{host}.E$, using the CM unramified condition $D.\text{sp}.\text{cm}.\mathrm{cmUnram}$, and to $M$. This gives exactly the defining equality of $\mathrm{MassRatio₂}(D)$.

## D31. `Formalism.MainNotions.StandardLattice.prod_gap_eq_facProd`

Statement: for every $n:\mathbb N$,

$$
\prod_{a:\operatorname{Fin}n}\ \prod_{\substack{b:\operatorname{Fin}n\\a<b}}
((b:\mathbb R)-(a:\mathbb R))
=
\mathrm{facProd}(n).
$$

Proof: for $n=0$, both sides are computed by simplification. For $n=m+1$, use the Vandermonde determinant identity for the vector $i\mapsto (i:\mathbb R)$, and the identity that the Vandermonde determinant of $0,1,\dots,m$ equals the superfactorial. Rewrite the double product as a product over the strictly larger indices, combine with the Vandermonde determinant, use the definition of `facProd` and the product-of-factorials identity, then push casts and close by reflexivity.

## D32. `Formalism.MainNotions.StandardLattice.dimV_eq_fdegHC`

Statement: for $n:\mathbb N$, $\lambda:\operatorname{Fin}n\to\mathbb R$, if $\lambda$ is strictly antitone, then

$$
\mathrm{dimV}(\lambda)=\operatorname{fdegHC}(\lambda).
$$

Proof: unfold `dimV`, `fdegHC`, and `vand`; use D31 to replace the factorial denominator; then prove the remaining products equal by comparing each factor. For $a<b$, strict antitonicity gives $\lambda(a)>\lambda(b)$, so the absolute value in the numerator equals the positive difference.

## D33. `Formalism.MainNotions.StandardLattice.wtF`

For implicit $n:\mathbb N$ and explicit $\lambda:\operatorname{Fin}n\to\mathbb R$ and matrices $X,K_m:\operatorname{Matrix}(\operatorname{Fin}n,\operatorname{Fin}n,\mathbb C)$, `wtF λ X K_m` is

$$
\prod_{i:\operatorname{Fin}(n-1)}
\left(
\Re\left(
\mathrm{leadMinor}\bigl(K_m^{-1}\exp(X)K_m,\ i+1\bigr)
\right)
\right)^{
-(\lambda(i)-\lambda(i+1)+1)
}.
$$

The indices $i$ and $i+1$ are valid because $i<n-1$.

## D34. `Formalism.MainNotions.StandardLattice.rank1`

For a universe-polymorphic type $H$ with a normed additive commutative group and complex inner-product-space structure, and for explicit $x:H$, `rank1 x` is the continuous linear operator

$$
H\to H,\qquad z\mapsto \langle x,z\rangle_\mathbb C\, x.
$$

Equivalently, it is the composition of the continuous linear functional $z\mapsto \langle x,z\rangle$ with scalar multiplication by $x$.

## D35. `Formalism.MainNotions.StandardLattice.SmallPrimeLengthBound`

For explicit $D:D7$, `SmallPrimeLengthBound D` is: for every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\mathrm{Bool}$, and $\lambda:\operatorname{Fin}n\to\mathbb R$, if $\operatorname{IsHCParam}(\lambda)$, then for every type $H$ with `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`, `[CompleteSpace H]`, and every representation

$$
\sigma:\operatorname{Matrix}(\operatorname{Fin}n,\operatorname{Fin}n,\mathbb C)\to (H\to_L[\mathbb C]H),
$$

if $\operatorname{IsDS}(\varepsilon,\lambda,\sigma)$, then for every orthogonal projection $E:H\to_L[\mathbb C]H$ onto $\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)$, every highest unit $w$ for $(\varepsilon,\lambda,\sigma)$, every $h:\mathbb R$ satisfying the gap condition $\operatorname{GapAtLeast}(\varepsilon,\lambda,h)$ and

$$
120\, n\,(\min(n^+(\varepsilon),n^-(\varepsilon)))^{3/2}\le h,
$$

and every $X:\operatorname{Matrix}(\operatorname{Fin}n,\operatorname{Fin}n,\mathbb C)$ with $\operatorname{inP}(\varepsilon,X)$, one has

$$
E\circ_L\sigma(\exp X)\circ_L E
=
(\operatorname{finrank}_\mathbb C(\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)):\mathbb C)
\bullet
\int_{k\in \operatorname{KG}(\varepsilon)}
\left(
\mathrm{wtF}(\lambda,X,\operatorname{toMK}(k)):\mathbb C
\right)
\bullet
\operatorname{rank1}(\sigma(\operatorname{toMK}(k))(w))
\ d\mu_K(\varepsilon),
$$

and the operator $E\circ_L\sigma(\exp X)\circ_L E$ is positive.

## D36. `Formalism.MainNotions.StandardLattice.NonvanishingBesselPeriod`

For explicit $D:D7$, `NonvanishingBesselPeriod D` is: for every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\mathrm{Bool}$, and $\lambda:\operatorname{Fin}n\to\mathbb R$, if $\operatorname{IsHCParam}(\lambda)$, then for every type $H$ with `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`, `[CompleteSpace H]`, and every $\sigma:\operatorname{Matrix}(\operatorname{Fin}n,\operatorname{Fin}n,\mathbb C)\to(H\to_L[\mathbb C]H)$, if $\operatorname{IsDS}(\varepsilon,\lambda,\sigma)$, then there exists $d:\mathbb R$ such that

$$
\operatorname{IsFdeg}(\mu_G(\varepsilon),\sigma,d).
$$

## D37. `Formalism.MainNotions.StandardLattice.FamilyMassLastLine`

For explicit $D:D7$, `FamilyMassLastLine D` is: for every $n:\mathbb N$, $\varepsilon:\operatorname{Fin}n\to\mathrm{Bool}$, and $\lambda:\operatorname{Fin}n\to\mathbb R$, if $\operatorname{IsHCParam}(\lambda)$, then for every type $H$ with the usual normed inner-product-space and complete-space assumptions, and every representation $\sigma$, if $\operatorname{IsDS}(\varepsilon,\lambda,\sigma)$, then

$$
\operatorname{IsKTypeOf}(\varepsilon,\sigma,\operatorname{lowK}(\varepsilon,\lambda),\operatorname{lowKSub}(\varepsilon,\lambda,\sigma))
$$

and

$$
(\operatorname{finrank}_\mathbb C(\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)):\mathbb R)
=
dTau(\varepsilon,\lambda).
$$

## D38. `Formalism.MainNotions.StandardLattice.RepresentationDimensionGeneral`

For explicit $D:D7$ and $C_3:\mathbb R$, `RepresentationDimensionGeneral D C_3` is: for every $N:\mathbb N$, $\varepsilon:\operatorname{Fin}N\to\mathrm{Bool}$, $\lambda:\operatorname{Fin}N\to\mathbb R$, $ep_0,h_0:\mathbb R$, every type $H$ with `[NormedAddCommGroup H]` and `[InnerProductSpace ℂ H]`, every representation $\sigma$, and every $w:H$, with

$$
p:=\#\{a\mid \varepsilon(a)=\text{true}\},\qquad
q:=\#\{a\mid \varepsilon(a)=\text{false}\},
$$

if $\operatorname{IsHCParam}(\lambda)$, $\operatorname{GapAtLeast}(\varepsilon,\lambda,h_0)$,

$$
e^{-N}\le ep_0,\qquad ep_0<1/2,
$$

$$
C_3\min(p,q)(pq)^3N\log N/ep_0^2\le h_0,
$$

$\operatorname{IsDS}(\varepsilon,\lambda,\sigma)$, and $w\ne0$, then

$$
(1-ep_0)\operatorname{fdegHC}(\lambda)
\le
\operatorname{fdegOf}((D.s.\mathrm{cdScale}(N,\varepsilon):\mathrm{ENNReal})\bullet \mu_G(\varepsilon),\sigma,w)
$$

and

$$
\operatorname{fdegOf}((D.s.\mathrm{cdScale}(N,\varepsilon):\mathrm{ENNReal})\bullet \mu_G(\varepsilon),\sigma,w)
\le
4\,\operatorname{finrank}_\mathbb C(\operatorname{lowKSub}(\varepsilon,\lambda,\sigma))
\cdot
(C_3pqN\,\mathrm{lamAbs}(\lambda))^{pq}.
$$

## D39. `Formalism.MainNotions.StandardLattice.DsigEx`

For explicit $D:D7$, `DsigEx D` is: for every $\rho:D.\text{what}_2.\text{Tau}$, there exist a type $H$, a normed additive commutative group structure, an inner-product-space structure over $\mathbb C$, and a representation

$$
\sigma:\operatorname{Matrix}(\operatorname{Fin}(2D.R.rS+D.R.k+1),\operatorname{Fin}(2D.R.rS+D.R.k+1),\mathbb C)\to(H\to_L[\mathbb C]H)
$$

such that

$$
\operatorname{IsDS}(\operatorname{epsSH}(D.R),\operatorname{lamSH}(D.R,D.hc(\rho)),\sigma)
$$

and

$$
\operatorname{IsFdeg}((D.s.\mathrm{cdScale}(2D.R.rS+D.R.k+1,\operatorname{epsSH}(D.R)):\mathrm{ENNReal})\bullet \mu_G(\operatorname{epsSH}(D.R)),\sigma,D.\mathrm{dsig}(\rho)).
$$

## D40. `Formalism.MainNotions.StandardLattice.pY`

For explicit $D:D7$, $pY(D)=D.R.\mathrm{sigY0}.1$.

## D41. `Formalism.MainNotions.StandardLattice.qY`

For explicit $D:D7$, $qY(D)=D.R.\mathrm{sigY0}.2$.

## D42. `Formalism.MainNotions.StandardLattice.gap3`

For explicit $D:D7$, $C:\mathbb R$, $ep_0:\mathbb R$,

$$
\mathrm{gap3}(D,C,ep_0)
=
C\cdot \min(pY(D),qY(D))\cdot (pY(D)\,qY(D))^3
\cdot D.R.r\cdot \log(D.R.r)/ep_0^2,
$$

with the natural-number factors cast to real numbers.

## D43. `Formalism.MainNotions.StandardLattice.PointsLemma`

For explicit $D:D7$ and $C:\mathbb R$, `PointsLemma D C` is: for every $ep_0:\mathbb R$ with

$$
e^{-D.R.r}\le ep_0,\qquad ep_0<1/2,
$$

and every $\rho:D.\text{what}_2.\text{Tau}$, if

$$
\operatorname{GapAtLeast}(\mathrm{rowSgn}(D),\mathrm{rowLam}(D,\rho),\mathrm{gap3}(D,C,ep_0)),
$$

then

$$
(1-ep_0)\mathrm{dimV}(\mathrm{rowLam}(D,\rho))\le D.\mathrm{dsig}(\rho)
$$

and

$$
D.\mathrm{dsig}(\rho)
\le
4\,dTau(\mathrm{rowSgn}(D),\mathrm{rowLam}(D,\rho))
\cdot
(C\,pY(D)\,qY(D)\,D.R.r\,\mathrm{lamAbs}(\mathrm{rowLam}(D,\rho)))^{pY(D)qY(D)}.
$$

## D44. `Formalism.MainNotions.StandardLattice.Conclusion4a`

For explicit $D:D7$, `Conclusion4a D` is: for every $i:\operatorname{Fin}2$, if $3\le D.\text{host}.g(i)$, then all four inequalities hold:

$$
(D.\text{host}.g(i):\mathbb R)^{D.R.k(D.R.k+1)/2}/2
\le \mathrm{idxColLoc}(D.\text{host}.g(i),D.R.k),
$$

$$
\mathrm{idxColLoc}(D.\text{host}.g(i),D.R.k)
\le (D.\text{host}.g(i):\mathbb R)^{D.R.k(D.R.k+1)/2},
$$

$$
(D.\text{host}.g(i):\mathbb R)^{(D.R.r^2+3D.R.k+1+2D.R.rS)/2}/2
\le \mathrm{idxRowLoc}(D.\text{host}.g(i),D.R.k,D.R.m),
$$

$$
\mathrm{idxRowLoc}(D.\text{host}.g(i),D.R.k,D.R.m)
\le (D.\text{host}.g(i):\mathbb R)^{(D.R.r^2+3D.R.k+1+2D.R.rS)/2}.
$$

## D45. `Formalism.MainNotions.StandardLattice.Conclusion4b`

For explicit $D:D7$, `Conclusion4b D` is the conjunction of the following three equalities:

$$
D.R.r=D.R.k+1+2D.R.rS,
$$

$$
2\,\mathrm{dimN}(D.R.k,D.R.m)
=
(D.R.r)^2-(D.R.k+1)^2-2D.R.rS
$$

as integers, and

$$
(D.R.r^2+3D.R.k+1+2D.R.rS)-D.R.k(D.R.k+1)
=
D.R.m(2D.R.k+D.R.m-1)
$$

as integers.

## D46. `Formalism.MainNotions.StandardLattice.PrimeSumLogBound`

For explicit $D:D7$, `PrimeSumLogBound D` is, under the local CM star instance: for every prime $g:\mathbb N$ and every linear automorphism

$$
A:(D.\text{sp}.X_0).V\simeq_{D.\text{host}.E}(D.\text{sp}.X_0).V
$$

preserving the hermitian form $h_T$, if $A^g=1$ and $A\ne1$, then

$$
g-1\le 2D.R.f\,D.R.k.
$$

## D47. `Formalism.MainNotions.StandardLattice.GBig`

For explicit $D:D7$, `GBig D` is

$$
\exists i:\operatorname{Fin}2,\quad 2D.R.f\,D.R.k<D.\text{host}.g(i)-1.
$$

## D48. `Formalism.MainNotions.StandardLattice.SplitsF`

For explicit $D:D7$ and $p:\mathbb N$, `SplitsF D p` is the conjunction:

$$
\#\{v:\mathrm{HeightOneSpectrum}(\mathcal O_{D.\text{host}.F})\mid
(p:\mathcal O_{D.\text{host}.F})\in v.\mathrm{asIdeal}\}=D.R.f,
$$

and for every such $v$,

$$
\#(\mathcal O_{D.\text{host}.F}/v.\mathrm{asIdeal})=p.
$$

## D49. `Formalism.MainNotions.StandardLattice.adm17`

For explicit $D:D7$ and $Lv:\mathrm{LevelData}(D)$, `adm17 D Lv` is, under the local CM star instance: if `GBig D`, then for every word $u:D.\text{what}_2.\text{Word}$, if $(Lv\,u).\mathrm{ProG}$, then for every $c:(D.\mathrm{mem}\,u).C.\mathrm{cls}(0)$,

$$
\mathrm{ratPts}(D.\text{sp}.\text{cm}.\text{sig},D.\text{sp}.\text{gram0},
 \mathrm{FiniteAdeleRing}(\mathcal O_{D.\text{host}.F},D.\text{host}.F))
\cap
(Lv\,u).U.\mathrm{map}(\mathrm{MulAut.conj}((Lv\,u).y(c)))
=
\bot.
$$

## D50. `Formalism.MainNotions.StandardLattice.Conclusion4p`

For explicit $D:D7$ and $Lv:\mathrm{LevelData}(D)$, `Conclusion4p D Lv` is, under the local CM star instance:

$$
\forall u:D.\text{what}_2.\text{Word},\quad (Lv\,u).\mathrm{ProG}.
$$

## D51. `Formalism.MainNotions.StandardLattice.SmallOrderPrimeLogSumBound`

For explicit $D:D7$ and $Lv:\mathrm{LevelData}(D)$ (unused), `SmallOrderPrimeLogSumBound D Lv` is:

$$
\mathrm{GBig}(D)\to \forall u:D.\text{what}_2.\text{Word},\quad (D.\mathrm{mem}\,u).C.\mathrm{StabZero}.
$$

## D52. `Formalism.MainNotions.StandardLattice.LevelIndexAtPlace`

For explicit $D:D7$, `LevelIndexAtPlace D` is: for every word $u$, every $v:(D.\mathrm{mem}\,u).A.v_T$, and every nonzero vector $\varphi:\operatorname{Fin}D.R.k\to (D.\mathrm{mem}\,u).A.F_v(v)$,

$$
\#\mathrm{GL}(\operatorname{Fin}D.R.k,(D.\mathrm{mem}\,u).A.F_v(v))
=
\#\{A:\mathrm{GL}(\operatorname{Fin}D.R.k,(D.\mathrm{mem}\,u).A.F_v(v))\mid
\mathrm{vecMul}(\varphi,A)=\varphi\}
\cdot
((D.\mathrm{mem}\,u).A.T^{D.R.k}-1).
$$

## D53. `Formalism.MainNotions.StandardLattice.ClassNumberFormula₂`

For explicit $D:D7$ and $Lv:\mathrm{LevelData}(D)$ (unused), `ClassNumberFormula₂ D Lv` is: if `GBig D`, if `SplitsF D (D.host.g i)` for both $i:\operatorname{Fin}2$, then for every word $u$ with `SplitsF D ((D.mem u).A.T)`,

$$
\#((D.\mathrm{mem}\,u).C.\mathrm{cls}(0))
=
\mathrm{massI}(D,D.R.k)\cdot
\mathrm{idxPi}(D,D.\text{host}.g(0),D.\text{host}.g(1))
\cdot
(((D.\mathrm{mem}\,u).A.T:\mathbb R)^{D.R.k}-1)^{D.R.f}.
$$

## D54. `Formalism.MainNotions.StandardLattice.Mu0Tie`

For explicit $D:D7$ and $u:D.\text{what}_2.\text{Word}$, `Mu0Tie D u` is: if $(D.\mathrm{mem}\,u).C.\mathrm{StabZero}$, then

$$
\dim_\mathbb C((D.\mathrm{mem}\,u).A.Mu0)
=
\#((D.\mathrm{mem}\,u).C.\mathrm{cls}(0))\cdot
\prod_{\rho:D.\text{what}_2.\text{Tau}}\mathrm{dimV}(uColR(D,u,\rho)),
$$

where the dimension is cast to $\mathbb R$.

## D55. `Formalism.MainNotions.StandardLattice.Conclusion4f`

For explicit $D:D7$ and $Lv:\mathrm{LevelData}(D)$ (unused), `Conclusion4f D Lv` is: if `GBig D`, if `SplitsF D (D.host.g i)` for both $i$, then for every word $u$, if `SplitsF D ((D.mem u).A.T)` and `Mu0Tie D u`, then

$$
\dim_\mathbb C((D.\mathrm{mem}\,u).A.Mu0)
=
\mathrm{duStarU}(D,u)
\cdot
(((D.\mathrm{mem}\,u).A.T:\mathbb R)^{D.R.k}-1)^{D.R.f}.
$$

## D56. `Formalism.MainNotions.StandardLattice.level_rank_of_trivial_stabilisers`

Statement: for $D:D7$, $Lv:\mathrm{LevelData}(D)$, if

$$
hd:\mathrm{SmallOrderPrimeLogSumBound}(D,Lv),\qquad
hn:\mathrm{ClassNumberFormula₂}(D,Lv),
$$

then $\mathrm{Conclusion4f}(D,Lv)$.

Proof: introduce `GBig D` and the two splitting hypotheses. For a word $u$, a splitting hypothesis for $(D.mem u).A.T$, and a proof of `Mu0Tie D u`, rewrite the dimension using `hM (hd hg u)` (the `Mu0Tie` equality under trivial stabilizers), then rewrite the cardinality factor using `hn hg hs u hT`. Finally unfold `duStarU` and `duStarP` and close by ring arithmetic.

## D57. `Formalism.MainNotions.StandardLattice.OrthonormalLatticeRankK`

For explicit $D:D7$, `OrthonormalLatticeRankK D` is, under the local CM star instance: there exists a submodule

$$
L\subseteq_{\mathcal O_{D.\text{host}.E}} (D.\text{sp}.X_0).V
$$

such that

$$
\operatorname{IsOrthoLattice}((D.\text{sp}.X_0).h_T,L,D.R.k).
$$

## D58. `Formalism.MainNotions.StandardLattice.DstarLow`

For explicit $D:D7$,

$$
\mathrm{DstarLow}(D)
=
(2/3)^{D.R.f}\cdot \mathrm{massI}(D,D.R.r)\cdot
\mathrm{idxSig}(D,D.\text{host}.g(0),D.\text{host}.g(1))
\cdot
\prod_{\rho}\mathrm{dimV}(\mathrm{rowLam}(D,\rho))
\le
\mathrm{DstarD}(D).
$$

## D59. `Formalism.MainNotions.StandardLattice.DstarLowerFromGap`

For explicit $D:D7$ and $C_3:\mathbb R$, `DstarLowerFromGap D C_3` is the implication

$$
(\forall \rho,\ \operatorname{GapAtLeast}(\mathrm{rowSgn}(D),\mathrm{rowLam}(D,\rho),\mathrm{gap3}(D,C_3,1/3)))
\longrightarrow
\mathrm{DstarLow}(D).
$$

## D60. `Formalism.MainNotions.StandardLattice.uN`

For explicit $D:D7$, $u:D.\text{what}_2.\text{Word}$, $\rho:D.\text{what}_2.\text{Tau}$, and $i:\mathbb N$,

$$
uN(D,u,\rho,i)=
\begin{cases}
((D.hcW(u,\rho)).u(i):\mathbb R),& i<D.R.k,\\
0,& \text{otherwise}.
\end{cases}
$$

## D61. `Formalism.MainNotions.StandardLattice.vN`

For explicit $D:D7$, $\rho:D.\text{what}_2.\text{Tau}$, and $i:\mathbb N$,

$$
vN(D,\rho,i)=
\begin{cases}
((D.hc(\rho)).v(i):\mathbb R),& i<D.R.k-1,\\
0,& \text{otherwise}.
\end{cases}
$$

## D62. `Formalism.MainNotions.StandardLattice.bN`

For explicit $D:D7$, $\rho:D.\text{what}_2.\text{Tau}$, and $j:\mathbb N$,

$$
bN(D,\rho,j)=
\begin{cases}
((D.hc(\rho)).b(j):\mathbb R),& j<D.R.m,\\
0,& \text{otherwise}.
\end{cases}
$$

## D63. `Formalism.MainNotions.StandardLattice.IsTop`

For explicit $D:D7$ and $\rho:D.\text{what}_2.\text{Tau}$, `IsTop D ρ` means

$$
(D.eTau(\rho)).1\in D.\text{host}.\mathrm{topPlaces}.
$$

## D64. `Formalism.MainNotions.StandardLattice.GapA`

For explicit $D:D7$, $sc:\mathrm{Scale}$, and $C_0:\mathbb R$, `GapA D sc C_0` is: for every $\rho:D.\text{what}_2.\text{Tau}$ and $j:\mathbb N$, if $j+1<D.R.m$, then

$$
(D.R.r)^{19}(D.R.f)^5 sc.L/C_0
\le
bN(D,\rho,j+1)-bN(D,\rho,j).
$$

## D65. `Formalism.MainNotions.StandardLattice.DataB`

For explicit $D:D7$, $sc:\mathrm{Scale}$, $C_0:\mathbb R$, $\Delta:\mathbb R$, and $w:\mathbb N\to D.\text{what}_2.\text{Tau}\to\mathbb R$, `DataB D sc C_0 Δ w` is the conjunction:

1. $\pi\le D.\text{host}.v$ and $\log(D.\text{host}.v)\le sc.L$.

2. $(D.R.f:\mathbb R)\le sc.x^{C_0}$.

3. $(D.R.m:\mathbb R)^2 sc.L\le D.R.k$ and $(D.R.k:\mathbb R)\le sc.x^{C_0}$.

4. For every $i:\operatorname{Fin}2$,

$$
((D.R.k:\mathbb R)sc.b)^8\le (D.\text{host}.g(i):\mathbb R)
$$

and

$$
\log(D.\text{host}.g(i):\mathbb R)\le C_0 sc.L.
$$

5. $1\le\Delta$.

6. For every $\rho$ and $i$, if $i<D.R.k-1$, then

$$
0\le vN(D,\rho,i)\le (D.R.k:\mathbb R)(4\Delta).
$$

7. For every $\rho$ and $i$, if $i+1<D.R.k-1$, then

$$
vN(D,\rho,i)-vN(D,\rho,i+1)=4\Delta.
$$

8. For every $u,\rho,l$, if $1\le l\le D.R.k-2$, then

$$
uN(D,u,\rho,l)=vN(D,\rho,l-1)-1/2
$$

or

$$
uN(D,u,\rho,l)=vN(D,\rho,l-1)-1/2-\Delta.
$$

9. For every $u,\rho$, if `IsTop D ρ`, then

$$
uN(D,u,\rho,0)\le 2sc.a
\quad\text{and}\quad
-sc.a\le uN(D,u,\rho,D.R.k-1).
$$

10. For every $u,\rho$, if not `IsTop D ρ`, then

$$
(D.R.k:\mathbb R)(4\Delta)\le uN(D,u,\rho,0)-vN(D,\rho,0),
$$

$$
uN(D,u,\rho,0)-vN(D,\rho,0)\le 2D.R.k(4\Delta),
$$

and

$$
uN(D,u,\rho,D.R.k-1)=vN(D,\rho,D.R.k-2)-1/2.
$$

11. For every $\rho,j$, if $j<D.R.m$, then

$$
0<w(j,\rho),\qquad
bN(D,\rho,j)<w(j,\rho),\qquad
|w(j,\rho)-bN(D,\rho,j)|\le bN(D,\rho,j)/sc.x.
$$

12. For every $\rho,j$, if $j+1<D.R.m$, then

$$
w(j,\rho)<bN(D,\rho,j+1).
$$

13. For every $\rho$,

$$
(D.R.k:\mathbb R)(4\Delta)\le bN(D,\rho,0)/sc.x
$$

and

$$
w(D.R.m-1,\rho)\le 2sc.b.
$$

14. `GapA D sc C_0`.

## D66. `Formalism.MainNotions.StandardLattice.PartFourSectionBData`

For explicit $D:D7$, $sc:\mathrm{Scale}$, and $C_3,C_0:\mathbb R$, `PartFourSectionBData D sc C_3 C_0` is: for every $\Delta:\mathbb R$ and $w:\mathbb N\to D.\text{what}_2.\text{Tau}\to\mathbb R$, if `DataB D sc C_0 Δ w`, then:

$$
\forall i:\operatorname{Fin}2,\quad 2D.R.f\,D.R.k<D.\text{host}.g(i)-1,
$$

$$
\forall\rho,\quad
\operatorname{GapAtLeast}(\mathrm{rowSgn}(D),\mathrm{rowLam}(D,\rho),\mathrm{gap3}(D,C_3,1/3)),
$$

$$
\forall u:D.\text{what}_2.\text{Word},\quad (D.\mathrm{mem}\,u).C.\mathrm{StabZero},
$$

and $\mathrm{DstarLow}(D)$.

## D67. `Formalism.MainNotions.StandardLattice.lowB`

For explicit $D:D7$, $sc:\mathrm{Scale}$, $C:\mathbb R$, and $w:\mathbb N\to D.\text{what}_2.\text{Tau}\to\mathbb R$,

$$
\mathrm{lowB}(D,sc,C,w)
=
\sum_{j=0}^{D.R.m-1}\frac1{D.R.f}
\sum_{\rho:D.\text{what}_2.\text{Tau}}
\log\left(\frac{w(j,\rho)\,D.\text{host}.v}{\pi}\right)
$$

$$
+\ (D.R.m)\sum_{i:\operatorname{Fin}2}\log(D.\text{host}.g(i))
-
C\left(sc.L+\frac{(D.R.m)^2 sc.L}{D.R.k}\right).
$$

## D68. `Formalism.MainNotions.StandardLattice.Conclusion5`

For explicit $D:D7$, $sc:\mathrm{Scale}$, $C_0,C:\mathbb R$, `Conclusion5 D sc C_0 C` is: for every $\Delta:\mathbb R$ and $w:\mathbb N\to D.\text{what}_2.\text{Tau}\to\mathbb R$, if `DataB D sc C_0 Δ w`, then for every word $u$,

$$
\mathrm{lowB}(D,sc,C,w)\le \mathrm{logXuD}(D,u)
$$

and

$$
\mathrm{logXuD}(D,u)\le C\,D.R.m\,sc.L.
$$

## D69. `Formalism.MainNotions.StandardLattice.TorusPairsWithVariant`

For explicit $D:D7$, $sc:\mathrm{Scale}$, $C_0,C:\mathbb R$, `TorusPairsWithVariant D sc C_0 C` is: for every $\Delta:\mathbb R$ and $w:\mathbb N\to D.\text{what}_2.\text{Tau}\to\mathbb R$, if `DataB D sc C_0 Δ w`, then for every $\Gamma:\mathbb R$ with $1\le\Gamma$ and every word $u$, if

$$
e^{\mathrm{logXuD}(D,u)}\Gamma^{-2/(D.R.f\,D.R.k)}
\le
((D.\mathrm{mem}\,u).A.T:\mathbb R)
$$

and

$$
((D.\mathrm{mem}\,u).A.T:\mathbb R)
\le
e^{\mathrm{logXuD}(D,u)}\Gamma^{-2/(D.R.f\,D.R.k)}
\left(1+\frac1{D.R.f\,D.R.k}\right),
$$

then

$$
\left|
\log\left(
\frac{\mathrm{duStarU}(D,u)\cdot(((D.\mathrm{mem}\,u).A.T:\mathbb R)^{D.R.k}-1)^{D.R.f}}
{\mathrm{DstarD}(D)\cdot \Gamma^{-2}}
\right)
\right|\le C,
$$

$$
\log((D.\mathrm{mem}\,u).A.T:\mathbb R)\le C\,D.R.m\,sc.L,
$$

and

$$
\mathrm{lowB}(D,sc,C,w)-\frac{2\log\Gamma}{D.R.f\,D.R.k}
\le
\log((D.\mathrm{mem}\,u).A.T:\mathbb R).
$$

## D70. `Formalism.MainNotions.StandardLattice.VandermondeVariationBound`

For explicit $D:D7$, $sc:\mathrm{Scale}$, $C_0,C:\mathbb R$, `VandermondeVariationBound D sc C_0 C` is: for every $\Delta$ and $w$, if `DataB D sc C_0 Δ w`, then

$$
\forall u,u',\rho,\quad
|\log(\mathrm{vand}(uColR(D,u,\rho)))-\log(\mathrm{vand}(uColR(D,u',\rho)))|
\le
C\,D.R.k\log(D.R.k),
$$

and

$$
\forall u,u',\quad
|\mathrm{logXuD}(D,u)-\mathrm{logXuD}(D,u')|
\le
C\log(D.R.k).
$$

## D71. `Formalism.MainNotions.StandardLattice.IntegralityFromMetric`

For explicit $D:D7$, `IntegralityFromMetric D` is `Conclusion1 D`.

## D72. `Formalism.MainNotions.StandardLattice.MassVolumeBoundsAll`

`MassVolumeBoundsAll` is the conjunction

$$
\mathrm{SiegelMassRatioCM}\wedge
\mathrm{SiegelMassRatioModels}\wedge
\mathrm{LogLValueZetaBound}.
$$

## D73. `Formalism.MainNotions.StandardLattice.VolumeMass`

For explicit $D:D7$, `VolumeMass D` is the conjunction

$$
\mathrm{Conclusion2}(D)\wedge
\mathrm{VolumeEqMass₂}(D)\wedge
\mathrm{MassRatio₂}(D)\wedge
\mathrm{gram\_det\_kernel\_dual\_lattice}(D).
$$

## D74. `Formalism.MainNotions.StandardLattice.AbsoluteConstantSecondPart`

For explicit $D:D7$, `AbsoluteConstantSecondPart D` is

$$
\mathrm{Conclusion1}(D)\to \mathrm{MassVolumeBoundsAll}.
$$

## D75. `Formalism.MainNotions.StandardLattice.HodgeTateFromSandwich`

For explicit $D:D7$, `HodgeTateFromSandwich D` is

$$
\mathrm{Conclusion1}(D)\to \mathrm{VolTie}(D)\to \mathrm{VolumeMass}(D).
$$

## D76. `Formalism.MainNotions.StandardLattice.Adm3`

For explicit $D:D7$, `Adm3 D` is

$$
\mathrm{SmallPrimeLengthBound}(D)\wedge
\mathrm{NonvanishingBesselPeriod}(D)\wedge
\mathrm{FamilyMassLastLine}(D).
$$

## D77. `Formalism.MainNotions.StandardLattice.TheoremThreeCompactDual`

For explicit $D:D7$ and $C_3:\mathbb R$, `TheoremThreeCompactDual D C_3` is

$$
\mathrm{Adm3}(D)\to \mathrm{cdScaleTie}(D)\to
\mathrm{RepresentationDimensionGeneral}(D,C_3).
$$

## D78. `Formalism.MainNotions.StandardLattice.TowerRallisLemma`

For explicit $D:D7$ and $C_3:\mathbb R$, `TowerRallisLemma D C_3` is

$$
\mathrm{RepresentationDimensionGeneral}(D,C_3)\to
\mathrm{FamilyMassLastLine}(D)\to
\mathrm{DsigEx}(D)\to
\mathrm{PointsLemma}(D,C_3).
$$

## D79. `Formalism.MainNotions.StandardLattice.StandardLatticeProperties`

For explicit $D:D7$, $Lv:\mathrm{LevelData}(D)$, and $C_3:\mathbb R$, `StandardLatticeProperties D Lv C_3` is the conjunction

$$
\mathrm{Conclusion4a}(D)\wedge
\mathrm{Conclusion4b}(D)\wedge
\mathrm{PrimeSumLogBound}(D)\wedge
\mathrm{Conclusion4p}(D,Lv)\wedge
\mathrm{SmallOrderPrimeLogSumBound}(D,Lv)\wedge
\mathrm{LevelIndexAtPlace}(D)
$$

$$
\wedge
\mathrm{ClassNumberFormula₂}(D,Lv)\wedge
\mathrm{Conclusion4f}(D,Lv)\wedge
\mathrm{OrthonormalLatticeRankK}(D)\wedge
\mathrm{DstarLowerFromGap}(D,C_3).
$$

## D80. `Formalism.MainNotions.StandardLattice.ThetaChernBoundOfLastLine`

For explicit $D:D7$, $Lv:\mathrm{LevelData}(D)$, and $C_3:\mathbb R$, `ThetaChernBoundOfLastLine D Lv C_3` is

$$
\mathrm{VolumeMass}(D)\to
\mathrm{PointsLemma}(D,C_3)\to
\mathrm{adm17}(D,Lv)\to
\mathrm{StandardLatticeProperties}(D,Lv,C_3).
$$

## D81. `Formalism.MainNotions.StandardLattice.PartFourSectionBStatement`

For explicit $D:D7$, $Lv:\mathrm{LevelData}(D)$, $sc:\mathrm{Scale}$, and $C_3,C_0:\mathbb R$, `PartFourSectionBStatement D Lv sc C_3 C_0` is

$$
\mathrm{StandardLatticeProperties}(D,Lv,C_3)\to
\mathrm{PartFourSectionBData}(D,sc,C_3,C_0).
$$

## D82. `Formalism.MainNotions.StandardLattice.Conclusion5₂`

For explicit $D:D7$, $sc:\mathrm{Scale}$, and $C_0,C:\mathbb R$, `Conclusion5₂ D sc C_0 C` is

$$
\mathrm{Conclusion5}(D,sc,C_0,C)\wedge
\mathrm{TorusPairsWithVariant}(D,sc,C_0,C)\wedge
\mathrm{VandermondeVariationBound}(D,sc,C_0,C).
$$

## D83. `Formalism.MainNotions.StandardLattice.GGFromIrreducibility`

For explicit $D:D7$, $sc:\mathrm{Scale}$, and $C_3,C_0,C:\mathbb R$, `GGFromIrreducibility D sc C_3 C_0 C` is

$$
\mathrm{VolumeMass}(D)\to
\mathrm{PointsLemma}(D,C_3)\to
\mathrm{Conclusion4a}(D)\to
\mathrm{Conclusion4b}(D)\to
\mathrm{PartFourSectionBData}(D,sc,C_3,C_0)\to
\mathrm{Conclusion5₂}(D,sc,C_0,C).
$$

## D84. `Formalism.MainNotions.StandardLattice.admitted`

For explicit $D:D7$ and $Lv:\mathrm{LevelData}(D)$, `admitted D Lv` is

$$
\mathrm{Adm3}(D)\wedge \mathrm{adm17}(D,Lv).
$$

## D85. `Formalism.MainNotions.StandardLattice.TiesP`

For explicit $D:D7$, `TiesP D` is

$$
\mathrm{VolTie}(D)\wedge \mathrm{cdScaleTie}(D)\wedge \mathrm{DsigEx}(D).
$$

## D86. `Formalism.MainNotions.StandardLattice.Conclusion₂`

For explicit $D:D7$, $Lv:\mathrm{LevelData}(D)$, $sc:\mathrm{Scale}$, and $C_3,C_0,C:\mathbb R$, `Conclusion₂ D Lv sc C_3 C_0 C` is the conjunction

$$
\mathrm{Conclusion1}(D)\wedge
\mathrm{MassVolumeBoundsAll}\wedge
\mathrm{VolumeMass}(D)\wedge
\mathrm{RepresentationDimensionGeneral}(D,C_3)\wedge
\mathrm{PointsLemma}(D,C_3)
$$

$$
\wedge
\mathrm{StandardLatticeProperties}(D,Lv,C_3)\wedge
\mathrm{PartFourSectionBData}(D,sc,C_3,C_0)\wedge
\mathrm{Conclusion5₂}(D,sc,C_0,C).
$$

## D87. `Formalism.MainNotions.StandardLattice.Stmt`

For explicit $D:D7$, $Lv:\mathrm{LevelData}(D)$, $sc:\mathrm{Scale}$, and $C_3,C_0,C:\mathbb R$, `Stmt D Lv sc C_3 C_0 C` is

$$
\mathrm{admitted}(D,Lv)\to \mathrm{TiesP}(D)\to
\mathrm{Conclusion₂}(D,Lv,sc,C_3,C_0,C).
$$

## D88. `Formalism.MainNotions.StandardLattice.stmt_of_items`

Statement: for $D:D7$, $Lv:\mathrm{LevelData}(D)$, $sc:\mathrm{Scale}$, $C_3,C_0,C:\mathbb R$, given

$$
h_1:\mathrm{IntegralityFromMetric}(D),\quad
h_{2a}:\mathrm{AbsoluteConstantSecondPart}(D),
$$

$$
h_2:\mathrm{HodgeTateFromSandwich}(D),\quad
h_{3a}:\mathrm{TheoremThreeCompactDual}(D,C_3),\quad
h_3:\mathrm{TowerRallisLemma}(D,C_3),
$$

$$
h_4:\mathrm{ThetaChernBoundOfLastLine}(D,Lv,C_3),\quad
h_{4B}:\mathrm{PartFourSectionBStatement}(D,Lv,sc,C_3,C_0),
$$

$$
h_5:\mathrm{GGFromIrreducibility}(D,sc,C_3,C_0,C),
$$

one obtains $\mathrm{Stmt}(D,Lv,sc,C_3,C_0,C)$.

Proof: destruct an `admitted` hypothesis into $h_{A3}:\mathrm{Adm3}(D)$ and $h_{17}:\mathrm{adm17}(D,Lv)$. Destruct a `TiesP` hypothesis into $h_V:\mathrm{VolTie}(D)$, $h_c:\mathrm{cdScaleTie}(D)$, and $h_d:\mathrm{DsigEx}(D)$. Then set

$$
p_2:=h_2(h_1,h_V):\mathrm{VolumeMass}(D),
$$

$$
p_{3a}:=h_{3a}(h_{A3},h_c):\mathrm{RepresentationDimensionGeneral}(D,C_3),
$$

$$
p_3:=h_3(p_{3a},h_{A3}.2.2,h_d):\mathrm{PointsLemma}(D,C_3),
$$

$$
p_4:=h_4(p_2,p_3,h_{17}):\mathrm{StandardLatticeProperties}(D,Lv,C_3),
$$

$$
p_{4B}:=h_{4B}(p_4):\mathrm{PartFourSectionBData}(D,sc,C_3,C_0).
$$

Finally assemble the tuple

$$
(h_1,\ h_{2a}(h_1),\ p_2,\ p_{3a},\ p_3,\ p_4,\ p_{4B},\
h_5(p_2,p_3,p_4.1,p_4.2.1,p_{4B})).
$$

---

## D89. `Formalism.MainNotions.StandardLattice.FamilyPartOne`

For the Fam section parameters (implicit $\varepsilon$, explicit $Fm:\mathrm{FamP}(\varepsilon)$), `FamilyPartOne Fm` is

$$
\forall x,\ \forall i:Fm.Ix(x),\quad \mathrm{Conclusion1}(Fm.D(x,i)).
$$

## D90. `Formalism.MainNotions.StandardLattice.FamilyMassVolumeBounds`

`FamilyMassVolumeBounds Fm` is

$$
\forall x,\ \forall i:Fm.Ix(x),\quad \mathrm{VolumeMass}(Fm.D(x,i)).
$$

## D91. `Formalism.MainNotions.StandardLattice.FamilyTheoremThreeGeneral`

For explicit $C_3:\mathbb R$, `FamilyTheoremThreeGeneral Fm C_3` is

$$
\forall x,\ \forall i:Fm.Ix(x),\quad
\mathrm{RepresentationDimensionGeneral}(Fm.D(x,i),C_3).
$$

## D92. `Formalism.MainNotions.StandardLattice.FamilyTheoremThree`

For explicit $C_3:\mathbb R$, `FamilyTheoremThree Fm C_3` is

$$
\forall x,\ \forall i:Fm.Ix(x),\quad
\mathrm{PointsLemma}(Fm.D(x,i),C_3).
$$

## D93. `Formalism.MainNotions.StandardLattice.FamilyPartFour`

For explicit $C_3:\mathbb R$, `FamilyPartFour Fm C_3` is

$$
\forall x,\ \forall hx:Fm.x_1<x,\ \forall i:Fm.Ix(x),\quad
\mathrm{StandardLatticeProperties}(Fm.D(x,i),(Fm.ex(x,hx,i)).\mathrm{lev},C_3).
$$

## D94. `Formalism.MainNotions.StandardLattice.FamilyPartFourSectionB`

For explicit $C_3:\mathbb R$, `FamilyPartFourSectionB Fm C_3` is

$$
\forall C_0:\mathbb R,\ \exists x_0:\mathbb R,\ \forall x,\quad
x_0\le x\to Fm.x_1<x\to
\forall i:Fm.Ix(x),\quad
\mathrm{PartFourSectionBData}(Fm.D(x,i),(Fm.L(x,i)).sc,C_3,C_0).
$$

## D95. `Formalism.MainNotions.StandardLattice.PartFiveFamilyBounds`

`PartFiveFamilyBounds Fm` is

$$
\forall C_0:\mathbb R,\ \exists C:\mathbb R,\ \exists x_0:\mathbb R,\ \forall x,\quad
x_0\le x\to Fm.x_1<x\to
\forall i:Fm.Ix(x),\quad
\mathrm{Conclusion5₂}(Fm.D(x,i),(Fm.L(x,i)).sc,C_0,C).
$$

## D96. `Formalism.MainNotions.StandardLattice.VolTieF`

`VolTieF Fm` is

$$
\forall x,\ \forall i:Fm.Ix(x),\quad \mathrm{VolTie}(Fm.D(x,i)).
$$

## D97. `Formalism.MainNotions.StandardLattice.DsigExF`

`DsigExF Fm` is

$$
\forall x,\ \forall i:Fm.Ix(x),\quad \mathrm{DsigEx}(Fm.D(x,i)).
$$

## D98. `Formalism.MainNotions.StandardLattice.FamilyTheoremThreeAdmitted`

`FamilyTheoremThreeAdmitted Fm` is

$$
\forall x,\ \forall i:Fm.Ix(x),\quad \mathrm{Adm3}(Fm.D(x,i)).
$$

## D99. `Formalism.MainNotions.StandardLattice.FamilyLevelConditionAdmitted`

`FamilyLevelConditionAdmitted Fm` is

$$
\forall x,\ \forall hx:Fm.x_1<x,\ \forall i:Fm.Ix(x),\quad
\mathrm{adm17}(Fm.D(x,i),(Fm.ex(x,hx,i)).\mathrm{lev}).
$$

## D100. `Formalism.MainNotions.StandardLattice.PeriodFamilyStatement`

`PeriodFamilyStatement Fm` is `FamilyPartOne Fm`.

## D101. `Formalism.MainNotions.StandardLattice.FamilyMassTheoremAll`

`FamilyMassTheoremAll Fm` is

$$
\mathrm{FamilyPartOne}(Fm)\to \mathrm{MassVolumeBoundsAll}.
$$

## D102. `Formalism.MainNotions.StandardLattice.DeterminantValueFamily`

`DeterminantValueFamily Fm` is

$$
\mathrm{FamilyPartOne}(Fm)\to \mathrm{VolTieF}(Fm)\to
\mathrm{FamilyMassVolumeBounds}(Fm).
$$

## D103. `Formalism.MainNotions.StandardLattice.FamilyTheoremThreeAll`

For explicit $C_3:\mathbb R$, `FamilyTheoremThreeAll Fm C_3` is

$$
\mathrm{FamilyTheoremThreeAdmitted}(Fm)\to
\mathrm{FamilyTheoremThreeGeneral}(Fm,C_3).
$$

## D104. `Formalism.MainNotions.StandardLattice.FlatLineDegreeFamilyStatement`

For explicit $C_3:\mathbb R$, `FlatLineDegreeFamilyStatement Fm C_3` is

$$
\mathrm{FamilyTheoremThreeGeneral}(Fm,C_3)\to
\mathrm{FamilyTheoremThreeAdmitted}(Fm)\to
\mathrm{DsigExF}(Fm)\to
\mathrm{FamilyTheoremThree}(Fm,C_3).
$$

## D105. `Formalism.MainNotions.StandardLattice.LiftNormFamilyStatement`

For explicit $C_3:\mathbb R$, `LiftNormFamilyStatement Fm C_3` is

$$
\mathrm{FamilyMassVolumeBounds}(Fm)\to
\mathrm{FamilyTheoremThree}(Fm,C_3)\to
\mathrm{FamilyLevelConditionAdmitted}(Fm)\to
\mathrm{FamilyPartFour}(Fm,C_3).
$$

## D106. `Formalism.MainNotions.StandardLattice.FamilySectionBStatement`

For explicit $C_3:\mathbb R$, `FamilySectionBStatement Fm C_3` is

$$
\mathrm{FamilyPartFour}(Fm,C_3)\to
\mathrm{FamilyPartFourSectionB}(Fm,C_3).
$$

## D107. `Formalism.MainNotions.StandardLattice.DegreeBoundFamilyStatement`

For explicit $C_3:\mathbb R$, `DegreeBoundFamilyStatement Fm C_3` is

$$
\mathrm{FamilyMassVolumeBounds}(Fm)\to
\mathrm{FamilyTheoremThree}(Fm,C_3)\to
\mathrm{FamilyPartFour}(Fm,C_3)\to
\mathrm{FamilyPartFourSectionB}(Fm,C_3)\to
\mathrm{PartFiveFamilyBounds}(Fm).
$$

## D108. `Formalism.MainNotions.StandardLattice.AdmF`

`AdmF Fm` is

$$
\mathrm{FamilyTheoremThreeAdmitted}(Fm)\wedge
\mathrm{FamilyLevelConditionAdmitted}(Fm).
$$

## D109. `Formalism.MainNotions.StandardLattice.TiesF`

`TiesF Fm` is

$$
\mathrm{VolTieF}(Fm)\wedge \mathrm{DsigExF}(Fm).
$$

## D110. `Formalism.MainNotions.StandardLattice.ConclusionOnFamily`

For explicit $C_3:\mathbb R$, `ConclusionOnFamily Fm C_3` is the conjunction

$$
\mathrm{FamilyPartOne}(Fm)\wedge
\mathrm{MassVolumeBoundsAll}\wedge
\mathrm{FamilyMassVolumeBounds}(Fm)\wedge
\mathrm{FamilyTheoremThreeGeneral}(Fm,C_3)
$$

$$
\wedge
\mathrm{FamilyTheoremThree}(Fm,C_3)\wedge
\mathrm{FamilyPartFour}(Fm,C_3)\wedge
\mathrm{FamilyPartFourSectionB}(Fm,C_3)\wedge
\mathrm{PartFiveFamilyBounds}(Fm).
$$

## D111. `Formalism.MainNotions.StandardLattice.KudlaFamilyStatement`

For explicit $C_3:\mathbb R$, `KudlaFamilyStatement Fm C_3` is

$$
\mathrm{AdmF}(Fm)\to \mathrm{TiesF}(Fm)\to
\mathrm{ConclusionOnFamily}(Fm,C_3).
$$

## D112. `Formalism.MainNotions.StandardLattice.stmtF_of_items`

Statement: for explicit $C_3:\mathbb R$, given

$$
h_1:\mathrm{PeriodFamilyStatement}(Fm),\quad
h_{2a}:\mathrm{FamilyMassTheoremAll}(Fm),\quad
h_2:\mathrm{DeterminantValueFamily}(Fm),
$$

$$
h_{3a}:\mathrm{FamilyTheoremThreeAll}(Fm,C_3),\quad
h_3:\mathrm{FlatLineDegreeFamilyStatement}(Fm,C_3),
$$

$$
h_4:\mathrm{LiftNormFamilyStatement}(Fm,C_3),\quad
h_{4B}:\mathrm{FamilySectionBStatement}(Fm,C_3),
$$

$$
h_5:\mathrm{DegreeBoundFamilyStatement}(Fm,C_3),
$$

one obtains $\mathrm{KudlaFamilyStatement}(Fm,C_3)$.

Proof: destruct an `AdmF` hypothesis into $h_{A3}:\mathrm{FamilyTheoremThreeAdmitted}(Fm)$ and $h_{17}:\mathrm{FamilyLevelConditionAdmitted}(Fm)$. Destruct a `TiesF` hypothesis into $h_V:\mathrm{VolTieF}(Fm)$ and $h_d:\mathrm{DsigExF}(Fm)$. Then set

$$
p_2:=h_2(h_1,h_V):\mathrm{FamilyMassVolumeBounds}(Fm),
$$

$$
p_{3a}:=h_{3a}(h_{A3}):\mathrm{FamilyTheoremThreeGeneral}(Fm,C_3),
$$

$$
p_3:=h_3(p_{3a},h_{A3},h_d):\mathrm{FamilyTheoremThree}(Fm,C_3),
$$

$$
p_4:=h_4(p_2,p_3,h_{17}):\mathrm{FamilyPartFour}(Fm,C_3),
$$

$$
p_{4B}:=h_{4B}(p_4):\mathrm{FamilyPartFourSectionB}(Fm,C_3).
$$

Finally assemble the tuple

$$
(h_1,\ h_{2a}(h_1),\ p_2,\ p_{3a},\ p_3,\ p_4,\ p_{4B},\
h_5(p_2,p_3,p_4,p_{4B})).
$$

---

## D113. `Formalism.MainNotions.StandardLattice.FactDuStar`

For explicit $D:D7$, `FactDuStar D` is

$$
\forall u:D.\text{what}_2.\text{Word},\quad
((D.\mathrm{mem}\,u).A.\mathrm{duStar}:\mathbb R)=\mathrm{duStarU}(D,u).
$$

## D114. `Formalism.MainNotions.StandardLattice.FactDstar`

For explicit $D:D7$, `FactDstar D` is

$$
D.\text{what}_2.\mathrm{Dstar}=\mathrm{DstarD}(D).
$$

## D115. `Formalism.MainNotions.StandardLattice.factDuStar_fam`

For implicit $\varepsilon:\mathbb R$, explicit $Fm:\mathrm{FamP}(\varepsilon)$, explicit $x:\mathbb R$, $hx:Fm.x_1<x$, and $i:Fm.Ix(x)$, one has

$$
\mathrm{FactDuStar}(Fm.D(x,i)).
$$

Proof: this is exactly the `duStar_def` field of the `Extra` structure instance $Fm.ex(x,hx,i)$, which states the same equality for all words $u$.

## D116. `Formalism.MainNotions.StandardLattice.factDstar_fam`

For implicit $\varepsilon:\mathbb R$, explicit $Fm:\mathrm{FamP}(\varepsilon)$, explicit $x:\mathbb R$, $hx:Fm.x_1<x$, and $i:Fm.Ix(x)$, one has

$$
\mathrm{FactDstar}(Fm.D(x,i)).
$$

Proof: this is exactly the `Dstar_def` field of the `Extra` structure instance $Fm.ex(x,hx,i)$, which states $D.\text{what}_2.\mathrm{Dstar}=\mathrm{DstarD}(D)$.
