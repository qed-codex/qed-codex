---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/LocalCountingBounds.lean"
declarations: ["Formalism.MainNotions.UnusedSlot34.SWa1", "Formalism.MainNotions.UnusedSlot34.ForAllCM", "Formalism.MainNotions.UnusedSlot34.PoincareBundleExtensionCond", "Formalism.MainNotions.UnusedSlot34.AtD", "Formalism.MainNotions.UnusedSlot34.CMFirstClauseA"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c27f2579053c845db2deb8ce0487a19efca5e28457f0aa45d8dd34dac7efc9c1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 32, "undecided": 21, "verified": 5, "wrong": 6}
---

# Setting

All declarations live in the namespace `Formalism.MainNotions.UnusedSlot34` and are in a `noncomputable section`.

For the first block D1–D9, the ambient variables are

$$
F,E:\mathsf{Type},\quad [\mathrm{Field}\ F],\ [\mathrm{NumberField}\ F],\ [\mathrm{Field}\ E],\ [\mathrm{NumberField}\ E],\ [\mathrm{Algebra}\ F\ E],
$$

together with

$$
\sigma:E\to_F E,\qquad M:\mathbb N,\qquad J:\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E).
$$

Here $F,E$ are types in `Type`; the field, number-field and algebra structures are typeclass arguments. The parameters $F,E,\sigma,M,J$ are explicit section parameters unless a declaration states otherwise. For D10 onward the ambient variables are introduced explicitly in each declaration.

We use the reference abbreviations $AF(F)$, $Ainf(F)$, $Af(F)$, and $Fv(F,v)$, and the reference notation $R\otimes_F E$ for `TensorProduct F R E`. Also $\mathrm{HA}(R,\sigma,J)$ denotes the reference group `HA R σ J`, and for $h\in \mathrm{HA}(AF(F),\sigma,J)$, $\mathrm{mat}(h)$ is its underlying general-linear matrix. The reference maps `actTup`, `ratTup`, `qR`, `hE`, `gramE`, `gramR`, `hermOf`, `thetaS`, `meanC`, `meanL`, and the predicates `IsHaarH`, `IsFDH`, `IsCharAF`, `SdW`, `SdR`, `SdHerm`, `IsContDensity`, `IsContDensityOn`, `IsFibreFamily`, `IsPureFin`, `IsProdInfFin`, `IsXbetaMeasure`, `IsCompatible`, `IsHermND`, `IsCMExt`, `AllSome` are used with their reference meanings.

For brevity below, write

$$
T_n(M;R)=\mathrm{Fin}\,n\to \mathrm{Fin}\,M\to R\otimes_F E,\qquad
E_n(M)=\mathrm{Fin}\,n\to \mathrm{Fin}\,M\to E.
$$

All definitions are noncomputable.

---

### D1. `Formalism.MainNotions.UnusedSlot34.thetaS`

For an implicit $n:\mathbb N$, and explicit parameters

$$
\Phi:T_n(M;AF(F))\to\mathbb C,\qquad S\subseteq E_n(M),\qquad h\in \mathrm{HA}(AF(F),\sigma,J),
$$

define

$$
\theta S(\Phi,S,h)
=
\sum'_{X\in S}
\Phi\!\left(
\mathrm{actTup}\bigl(AF(F),\mathrm{mat}(h^{-1}),\mathrm{ratTup}(X)\bigr)
\right).
$$

The sum is the possibly infinite sum in $\mathbb C$ over the subtype $S$. The tuple $X\in S$ is first regarded as an element of $E_n(M)$, embedded into $AF(F)\otimes_F E$, and then acted on by the inverse of the matrix attached to $h$.

---

### D2. `Formalism.MainNotions.UnusedSlot34.SWa1`

With the section parameters $F,E,\sigma,M,J$, define

$$
\mathrm{SWa1}
=
\operatorname{AllSome}
\bigl(\mathrm{IsHaarH}_{F,E,\sigma,M,J}\bigr)
\left(
\lambda \mu.\,
\operatorname{AllSome}
\bigl(\mathrm{IsFDH}_{F,E,\sigma,M,J}(\mu)\bigr)
\left(
\lambda \mathcal F.\, \mu(\mathcal F)<\top
\right)
\right).
$$

Thus: there exists a Haar measure $\mu$ on $\mathrm{HA}(AF(F),\sigma,J)$; and for every such Haar measure $\mu$, there exists a fundamental domain $\mathcal F$ for $\mathrm{HFinIn}(AF(F),\sigma,J)$; and every such fundamental domain has finite $\mu$-measure.

---

### D3. `Formalism.MainNotions.UnusedSlot34.SWa2`

Define

$$
\mathrm{SWa2}
=
3\le M\to
\forall (d:\mathbb N)\,(b:\mathrm{Basis}(\mathrm{Fin}\,d,F,E))\,
(\Phi:T_1(M;AF(F))\to\mathbb C)\,
(\Phi_{\inf}:T_1(M;Ainf(F))\to\mathbb C)\,
(\Phi_f:T_1(M;Af(F))\to\mathbb C),
$$

if

$$
\mathrm{IsSB}(\Phi_f),\quad
\mathrm{Measurable}(\Phi_{\inf}),\quad
\mathrm{RapidDecay}(b,\Phi_{\inf}),\quad
\mathrm{IsProdInfFin}(\Phi,\Phi_{\inf},\Phi_f),
$$

then

$$
\operatorname{AllSome}
\bigl(\mathrm{IsHaarH}_{F,E,\sigma,M,J}\bigr)
\left(
\lambda \mu.\,
\operatorname{AllSome}
\bigl(\mathrm{IsFDH}_{F,E,\sigma,M,J}(\mu)\bigr)
\left(
\lambda \mathcal F.\,
\int^-_{h\in\mathcal F}
\sum'_{x:\mathrm{Fin}\,1\to\mathrm{Fin}\,M\to E}
\mathrm{ENNReal.ofReal}
\left\|
\Phi\bigl(
\mathrm{actTup}(AF(F),\mathrm{mat}(h^{-1}),\mathrm{ratTup}(x))
\bigr)
\right\|
\,d\mu(h)
<\top
\right)
\right).
$$

Here $b$ is an $F$-basis of $E$ indexed by $\mathrm{Fin}\,d$. The lintegral is over $h$ in the fundamental domain $\mathcal F$, and the inner sum is over all $E$-valued $1\times M$ tuples.

---

### D4. `Formalism.MainNotions.UnusedSlot34.SWb1`

Define $\mathrm{SWb1}$ as follows. If $3\le M$, then for every

$$
\beta:F,\quad d:\mathbb N,\quad b:\mathrm{Basis}(\mathrm{Fin}\,d,F,E),
$$

and for every

$$
\Phi:T_1(M;AF(F))\to\mathbb C,\quad
\Phi_{\inf}:T_1(M;Ainf(F))\to\mathbb C,\quad
\Phi_f:T_1(M;Af(F))\to\mathbb C,\quad
\Phi_v:\forall v:\mathrm{HeightOneSpectrum}(\mathcal O_F),\ T_1(M;Fv(F,v))\to\mathbb C,
$$

assuming

$$
\mathrm{Continuous}(\Phi_{\inf}),\quad
\mathrm{RapidDecay}(b,\Phi_{\inf}),\quad
\mathrm{IsPureFin}(b,\Phi_f,\Phi_v),\quad
\mathrm{IsProdInfFin}(\Phi,\Phi_{\inf},\Phi_f),
$$

the following nested `AllSome` statement holds:

$$
\operatorname{AllSome}(\mathrm{IsHaarH}_{F,E,\sigma,M,J})(\lambda\mu.\,
\operatorname{AllSome}(\mathrm{IsFDH}_{F,E,\sigma,M,J}(\mu))(\lambda\mathcal F.\,
\operatorname{AllSome}(\mathrm{IsCharAF}(F))(\lambda\psi.\,
\operatorname{AllSome}(\mathrm{SdW}_{F,E,\sigma,M,J}(Ainf(F),\mathrm{psiInf}(F,\psi),1))(\lambda\mu_{\inf}.\,
\operatorname{AllSome}(\mathrm{SdR}(Ainf(F),\mathrm{psiInf}(F,\psi)))(\lambda\nu_{\inf}.\,
$$

$$
\operatorname{AllSome}
\bigl(
\lambda \mu_v:\forall v,\ \mathrm{Measure}(T_1(M;Fv(F,v))),\ 
\forall v,\ \mathrm{SdW}_{F,E,\sigma,M,J}(Fv(F,v),\mathrm{psiV}(F,\psi,v),1)(\mu_v(v))
\bigr)
(\lambda\mu_v.\,
\operatorname{AllSome}
\bigl(
\lambda \nu_v:\forall v,\ \mathrm{Measure}(Fv(F,v)),\ 
\forall v,\ \mathrm{SdR}(Fv(F,v),\mathrm{psiV}(F,\psi,v))(\nu_v(v))
\bigr)
(\lambda\nu_v.\,
\exists (g_{\inf}:Ainf(F)\to\mathbb C)\,(g_v:\forall v,\ Fv(F,v)\to\mathbb C),
$$

$$
\mathrm{IsContDensity}\bigl(\mu_{\inf},
\lambda X.\,qR(Ainf(F),\sigma,J)(X(0)),\,
\mathrm{id},\nu_{\inf},\Phi_{\inf},g_{\inf}\bigr)
$$

$$
\land\quad
\forall v,\ 
\mathrm{IsContDensity}\bigl(\mu_v(v),
\lambda X.\,qR(Fv(F,v),\sigma,J)(X(0)),\,
\mathrm{id},\nu_v(v),\Phi_v(v),g_v(v)\bigr)
$$

$$
\land\quad
\mathrm{Multipliable}\bigl(\lambda v.\,g_v(v)(\mathrm{algebraMap}_F^{Fv(F,v)}(\beta))\bigr)
$$

$$
\land\quad
\mathrm{meanC}\left(\mu,\mathcal F,
\theta S\!\left(\Phi,\{x:x(0)\ne0\ \text{and}\ hE(\sigma,J)(x(0),x(0))=\mathrm{algebraMap}_F^E(\beta)\},h\right)\right)
$$

$$
=
g_{\inf}(\mathrm{algebraMap}_F^{Ainf(F)}(\beta))
\cdot
\prod'_v g_v(v)(\mathrm{algebraMap}_F^{Fv(F,v)}(\beta))
\bigr)\bigr)\bigr)\bigr)\bigr).
$$

The final product is the reference multipliable product over the height-one primes $v$.

---

### D5. `Formalism.MainNotions.UnusedSlot34.SWb2`

Define $\mathrm{SWb2}$ as follows. If $3\le M$, then for every $\beta:F$ with $\beta\ne0$, every $d$, basis $b$, and functions

$$
\Phi:T_1(M;AF(F))\to\mathbb C,\quad
\Phi_{\inf}:T_1(M;Ainf(F))\to\mathbb C,\quad
\Phi_f:T_1(M;Af(F))\to\mathbb C,\quad
\Phi_v:\forall v,\ T_1(M;Fv(F,v))\to\mathbb C,
$$

assuming

$$
\mathrm{Measurable}(\Phi_{\inf}),\quad
\forall X,\ \Re(\Phi_{\inf}(X))\ge0\land \Im(\Phi_{\inf}(X))=0,
$$

$$
\mathrm{IsPureFin}(b,\Phi_f,\Phi_v),\quad
\forall v,Y,\ \Re(\Phi_v(v,Y))\ge0\land \Im(\Phi_v(v,Y))=0,\quad
\mathrm{IsProdInfFin}(\Phi,\Phi_{\inf},\Phi_f),
$$

the following nested `AllSome` statement holds:

$$
\operatorname{AllSome}(\mathrm{IsHaarH})(\lambda\mu.\,
\operatorname{AllSome}(\mathrm{IsFDH}(\mu))(\lambda\mathcal F.\,
\operatorname{AllSome}(\mathrm{IsCharAF})(\lambda\psi.\,
\operatorname{AllSome}(\mathrm{SdW}(Ainf(F),\mathrm{psiInf}(F,\psi),1))(\lambda\mu_{\inf}.\,
\operatorname{AllSome}(\mathrm{SdR}(Ainf(F),\mathrm{psiInf}(F,\psi)))(\lambda\nu_{\inf}.\,
$$

$$
\operatorname{AllSome}
(\lambda \mu_v:\forall v,\ \mathrm{Measure}(T_1(M;Fv(F,v))),\ 
\forall v,\ \mathrm{SdW}(Fv(F,v),\mathrm{psiV}(F,\psi,v),1)(\mu_v(v)))
(\lambda\mu_v.\,
\operatorname{AllSome}
(\lambda \nu_v:\forall v,\ \mathrm{Measure}(Fv(F,v)),\ 
\forall v,\ \mathrm{SdR}(Fv(F,v),\mathrm{psiV}(F,\psi,v))(\nu_v(v)))
(\lambda\nu_v.\,
$$

$$
\operatorname{AllSome}
\bigl(
\lambda \mathrm{fib}_{\inf}:Ainf(F)\to \mathrm{Measure}(T_1(M;Ainf(F))),\ 
\mathrm{IsFibreFamily}(\mu_{\inf},\lambda X.qR(Ainf(F),\sigma,J)(X(0)),\mathrm{id},
\mathrm{Set.univ},\nu_{\inf},\{c:Ainf(F)\mid \forall w,\ c(w)\ne0\},\mathrm{fib}_{\inf})
\bigr)
(\lambda\mathrm{fib}_{\inf}.\,
$$

$$
\operatorname{AllSome}
\bigl(
\lambda \mathrm{fib}_v:\forall v,\ Fv(F,v)\to \mathrm{Measure}(T_1(M;Fv(F,v))),\ 
\forall v,\ \mathrm{IsFibreFamily}(\mu_v(v),\lambda X.qR(Fv(F,v),\sigma,J)(X(0)),\mathrm{id},
\mathrm{Set.univ},\nu_v(v),\{c\mid c\ne0\},\mathrm{fib}_v(v))
\bigr)
(\lambda\mathrm{fib}_v.\,
$$

$$
\mathrm{Multipliable}\left(\lambda v.\,
\int^-_X \mathrm{ENNReal.ofReal}(\Re(\Phi_v(v,X)))
\,d(\mathrm{fib}_v(v)(\mathrm{algebraMap}_F^{Fv(F,v)}(\beta)))\right)
$$

$$
\land\quad
\mathrm{meanL}\left(\mu,\mathcal F,\ 
\lambda h.\,
\sum'_{x:\{x\in E_1(M)\mid x(0)\ne0\ \text{and}\ hE(\sigma,J)(x(0),x(0))=\mathrm{algebraMap}_F^E(\beta)\}}
\mathrm{ENNReal.ofReal}
\left(
\Re\left(
\Phi\bigl(\mathrm{actTup}(AF(F),\mathrm{mat}(h^{-1}),\mathrm{ratTup}(x))\bigr)
\right)
\right)
\right)
$$

$$
=
\left(
\int^-_X \mathrm{ENNReal.ofReal}(\Re(\Phi_{\inf}(X)))
\,d(\mathrm{fib}_{\inf}(\mathrm{algebraMap}_F^{Ainf(F)}(\beta)))
\right)
\cdot
\prod'_v
\int^-_X \mathrm{ENNReal.ofReal}(\Re(\Phi_v(v,X)))
\,d(\mathrm{fib}_v(v)(\mathrm{algebraMap}_F^{Fv(F,v)}(\beta)))
\bigr)\bigr)\bigr)\bigr)\bigr).
$$

---

### D6. `Formalism.MainNotions.UnusedSlot34.SWc1`

Define $\mathrm{SWc1}$ as follows. For every $n:\mathbb N$, if $n+2\le M$, then for every matrix

$$
T\in\mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,n,E)
$$

and every proof $h_T$ that

$$
\forall a\,b,\quad \sigma(T_{b a})=T_{a b},
$$

if $\det T\ne0$, then for every $d$, basis $b$, and functions

$$
\Phi:T_n(M;AF(F))\to\mathbb C,\quad
\Phi_{\inf}:T_n(M;Ainf(F))\to\mathbb C,\quad
\Phi_f:T_n(M;Af(F))\to\mathbb C,\quad
\Phi_v:\forall v,\ T_n(M;Fv(F,v))\to\mathbb C,
$$

assuming

$$
\mathrm{Continuous}(\Phi_{\inf}),\quad
\mathrm{RapidDecay}(b,\Phi_{\inf}),\quad
\mathrm{IsPureFin}(b,\Phi_f,\Phi_v),\quad
\mathrm{IsProdInfFin}(\Phi,\Phi_{\inf},\Phi_f),
$$

the following holds:

$$
\operatorname{AllSome}(\mathrm{IsHaarH})(\lambda\mu.\,
\operatorname{AllSome}(\mathrm{IsFDH}(\mu))(\lambda\mathcal F.\,
\operatorname{AllSome}(\mathrm{IsCharAF})(\lambda\psi.\,
\operatorname{AllSome}(\mathrm{SdW}(Ainf(F),\mathrm{psiInf}(F,\psi),n))(\lambda\mu_{\inf}.\,
\operatorname{AllSome}(\mathrm{SdHerm}(Ainf(F),\mathrm{psiInf}(F,\psi),n))(\lambda\nu_{\inf}.\,
$$

$$
\operatorname{AllSome}
(\lambda \mu_v:\forall v,\ \mathrm{Measure}(T_n(M;Fv(F,v))),\ 
\forall v,\ \mathrm{SdW}(Fv(F,v),\mathrm{psiV}(F,\psi,v),n)(\mu_v(v)))
(\lambda\mu_v.\,
\operatorname{AllSome}
(\lambda \nu_v:\forall v,\ \mathrm{Measure}(\mathrm{HermR}(Fv(F,v),\sigma,n)),\ 
\forall v,\ \mathrm{SdHerm}(Fv(F,v),\mathrm{psiV}(F,\psi,v),n)(\nu_v(v)))
(\lambda\nu_v.\,
$$

$$
\exists (g_{\inf}:\mathrm{HermR}(Ainf(F),\sigma,n)\to\mathbb C)
(g_v:\forall v,\ \mathrm{HermR}(Fv(F,v),\sigma,n)\to\mathbb C),
$$

$$
\mathrm{IsContDensityOn}\bigl(
\mu_{\inf},\ \mathrm{gramR}(Ainf(F),\sigma,J),\ \mathrm{Subtype.val},\ \nu_{\inf},\ 
\{S\mid \mathrm{IsUnit}(\det S)\},\ \Phi_{\inf},\ g_{\inf}\bigr)
$$

$$
\land\quad
\forall v,\ 
\mathrm{IsContDensityOn}\bigl(
\mu_v(v),\ \mathrm{gramR}(Fv(F,v),\sigma,J),\ \mathrm{Subtype.val},\ \nu_v(v),\ 
\{S\mid \mathrm{IsUnit}(\det S)\},\ \Phi_v(v),\ g_v(v)\bigr)
$$

$$
\land\quad
\mathrm{Multipliable}\bigl(\lambda v.\,g_v(v)(\mathrm{hermOf}(Fv(F,v),\sigma,T,h_T))\bigr)
$$

$$
\land\quad
\mathrm{meanC}\left(\mu,\mathcal F,
\theta S\!\left(\Phi,\{X\in E_n(M)\mid \mathrm{gramE}(\sigma,J)(X)=T\},h\right)\right)
$$

$$
=
g_{\inf}(\mathrm{hermOf}(Ainf(F),\sigma,T,h_T))
\cdot
\prod'_v g_v(v)(\mathrm{hermOf}(Fv(F,v),\sigma,T,h_T))
\bigr)\bigr)\bigr)\bigr)\bigr).
$$

The determinant conditions are taken after coercing the Hermitian matrix subtype to an ordinary square matrix over the indicated tensor algebra.

---

### D7. `Formalism.MainNotions.UnusedSlot34.SWc2`

Define $\mathrm{SWc2}$ as follows. For every $p:\mathbb N$, if $2p+1\le M$, then for every $d$, basis $b$, and functions

$$
\Phi:T_p(M;AF(F))\to\mathbb C,\quad
\Phi_{\inf}:T_p(M;Ainf(F))\to\mathbb C,\quad
\Phi_f:T_p(M;Af(F))\to\mathbb C,\quad
\Phi_v:\forall v,\ T_p(M;Fv(F,v))\to\mathbb C,
$$

assuming

$$
\mathrm{Continuous}(\Phi_{\inf}),\quad
\mathrm{RapidDecay}(b,\Phi_{\inf}),\quad
\mathrm{IsPureFin}(b,\Phi_f,\Phi_v),\quad
\mathrm{IsProdInfFin}(\Phi,\Phi_{\inf},\Phi_f),
$$

the following holds:

$$
\operatorname{AllSome}(\mathrm{IsHaarH})(\lambda\mu.\,
\operatorname{AllSome}(\mathrm{IsFDH}(\mu))(\lambda\mathcal F.\,
\operatorname{AllSome}(\mathrm{IsCharAF})(\lambda\psi.\,
\operatorname{AllSome}(\mathrm{SdW}(Ainf(F),\mathrm{psiInf}(F,\psi),p))(\lambda\mu_{\inf}.\,
\operatorname{AllSome}(\mathrm{SdHerm}(Ainf(F),\mathrm{psiInf}(F,\psi),p))(\lambda\nu_{\inf}.\,
$$

$$
\operatorname{AllSome}
(\lambda \mu_v:\forall v,\ \mathrm{Measure}(T_p(M;Fv(F,v))),\ 
\forall v,\ \mathrm{SdW}(Fv(F,v),\mathrm{psiV}(F,\psi,v),p)(\mu_v(v)))
(\lambda\mu_v.\,
\operatorname{AllSome}
(\lambda \nu_v:\forall v,\ \mathrm{Measure}(\mathrm{HermR}(Fv(F,v),\sigma,p)),\ 
\forall v,\ \mathrm{SdHerm}(Fv(F,v),\mathrm{psiV}(F,\psi,v),p)(\nu_v(v)))
(\lambda\nu_v.\,
$$

$$
\operatorname{AllSome}
\bigl(
\lambda \mathrm{fib}_{\inf}:\mathrm{HermR}(Ainf(F),\sigma,p)\to \mathrm{Measure}(T_p(M;Ainf(F))),\ 
\mathrm{IsFibreFamily}(\mu_{\inf},\mathrm{gramR}(Ainf(F),\sigma,J),\mathrm{Subtype.val},
\{X\mid \mathrm{LinearIndependent}_{Ainf(F)\otimes_F E}(X)\},\nu_{\inf},\mathrm{Set.univ},\mathrm{fib}_{\inf})
\bigr)
(\lambda\mathrm{fib}_{\inf}.\,
$$

$$
\operatorname{AllSome}
\bigl(
\lambda \mathrm{fib}_v:\forall v,\ \mathrm{HermR}(Fv(F,v),\sigma,p)\to \mathrm{Measure}(T_p(M;Fv(F,v))),\ 
\forall v,\ \mathrm{IsFibreFamily}(\mu_v(v),\mathrm{gramR}(Fv(F,v),\sigma,J),\mathrm{Subtype.val},
\{X\mid \mathrm{LinearIndependent}_{Fv(F,v)\otimes_F E}(X)\},\nu_v(v),\mathrm{Set.univ},\mathrm{fib}_v(v))
\bigr)
(\lambda\mathrm{fib}_v.\,
$$

$$
\mathrm{Multipliable}\left(\lambda v.\,
\int_X \Phi_v(v,X)\,d(\mathrm{fib}_v(v)(0))\right)
$$

$$
\land\quad
\mathrm{meanC}\left(\mu,\mathcal F,
\theta S\!\left(\Phi,\{X\in E_p(M)\mid \mathrm{LinearIndependent}_E(X)\ \text{and}\ \mathrm{gramE}(\sigma,J)(X)=0\},h\right)\right)
$$

$$
=
\left(\int_X \Phi_{\inf}(X)\,d(\mathrm{fib}_{\inf}(0))\right)
\cdot
\prod'_v
\int_X \Phi_v(v,X)\,d(\mathrm{fib}_v(v)(0))
\bigr)\bigr)\bigr)\bigr)\bigr).
$$

---

### D8. `Formalism.MainNotions.UnusedSlot34.SWc3`

Define $\mathrm{SWc3}$ as follows. If $3\le M$, then for every

$$
x:E_1(M),\qquad \beta:F,
$$

if $\beta\ne0$ and

$$
hE(\sigma,J)(x(0),x(0))=\mathrm{algebraMap}_F^E(\beta),
$$

and if the orbit condition

$$
\forall y:T_1(M;AF(F)),\quad
qR(AF(F),\sigma,J)(y(0))=\mathrm{algebraMap}_F^{AF(F)}(\beta)
\Longrightarrow
\exists g\in\mathrm{HA}(AF(F),\sigma,J),\quad
g\bullet \mathrm{ratTup}(AF(F),x)=y
$$

holds, then

$$
\operatorname{AllSome}(\mathrm{IsCharAF})(\lambda\psi.\,
\operatorname{AllSome}(\mathrm{IsHaarH})(\lambda\mu.\,
\operatorname{AllSome}(\mathrm{IsXbetaMeasure}_{F,E,\sigma,M,J}(\psi,\beta))(\lambda\nu_X.\,
$$

$$
\operatorname{AllSome}
\bigl(
\lambda \mu':\mathrm{Measure}(\mathrm{Hstab}(AF(F),\sigma,J,x)),\ 
\mu'.\mathrm{IsHaarMeasure}\land \mathrm{IsCompatible}_{F,E,\sigma,M,J}(x,\mu,\mu',\nu_X)
\bigr)
(\lambda\mu'.\,
$$

$$
\operatorname{AllSome}(\mathrm{IsFDH}(\mu))(\lambda\mathcal F.\,
\operatorname{AllSome}
\bigl(
\lambda \mathcal F':\mathrm{Set}(\mathrm{Hstab}(AF(F),\sigma,J,x)),\ 
\mathrm{IsFundamentalDomain}(\mathrm{HstabFin}(AF(F),\sigma,J,x),\mathcal F',\mu')
\bigr)
(\lambda\mathcal F'.\,\mu'(\mathcal F')=\mu(\mathcal F))
\bigr)\bigr)\bigr)\bigr).
$$

---

### D9. `Formalism.MainNotions.UnusedSlot34.SWc3G`

Let $G:\mathrm{GaugeFam}(F,E,\sigma)$. Define $\mathrm{SWc3G}(G)$ as follows. For every

$$
M:\mathbb N,\quad
J:\mathrm{Matrix}(\mathrm{Fin}(M+1),\mathrm{Fin}(M+1),E),\quad
J':\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E),
$$

$$
x:\mathrm{Fin}\,1\to \mathrm{Fin}(M+1)\to E,\quad
\beta:F,\quad
B:\mathrm{Matrix}(\mathrm{Fin}(M+1),\mathrm{Fin}\,M,E),
$$

if

$$
3\le M+1,\quad
\mathrm{IsHermND}(\sigma,J),\quad
\beta\ne0,\quad
hE(\sigma,J)(x(0),x(0))=\mathrm{algebraMap}_F^E(\beta),
$$

$$
\forall j,\ hE(\sigma,J)(x(0),i\mapsto B_{i j})=0,
$$

$$
J'=cT(\sigma,B)\cdot J\cdot B,\qquad
\mathrm{IsHermND}(\sigma,J'),
$$

and the orbit condition

$$
\forall y:\mathrm{Fin}\,1\to \mathrm{Fin}(M+1)\to AF(F)\otimes_F E,\quad
qR(AF(F),\sigma,J)(y(0))=\mathrm{algebraMap}_F^{AF(F)}(\beta)
\Longrightarrow
\exists g\in\mathrm{HA}(AF(F),\sigma,J),\quad
g\bullet \mathrm{ratTup}(AF(F),x)=y,
$$

then

$$
\mathrm{volHE}(G,M+1,J)=\mathrm{volHE}(G,M,J').
$$

Here $cT(\sigma,B)$ is the transpose of $B$ after applying $\sigma$, and $\mathrm{volHE}$ is the reference covolume-valued function associated to $G$.

---

### D10. `Formalism.MainNotions.UnusedSlot34.ForAllCM`

Let

$$
P:\forall (F,E:\mathsf{Type}),\ [\mathrm{Field}\ F],[\mathrm{NumberField}\ F],[\mathrm{Field}\ E],[\mathrm{Algebra}\ F\ E],
(\sigma:E\to_F E)\to (M:\mathbb N)\to \mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E)\to \mathrm{Prop}.
$$

Note that $P$ itself has no `NumberField E` argument in its type. Define

$$
\mathrm{ForAllCM}(P)
=
\forall (F,E:\mathsf{Type}),\ [\mathrm{Field}\ F],[\mathrm{NumberField}\ F],[\mathrm{Field}\ E],[\mathrm{NumberField}\ E],[\mathrm{Algebra}\ F\ E],
$$

$$
\forall \sigma:E\to_F E,\quad
\mathrm{IsCMExt}(F,E,\sigma)\to
\forall M:\mathbb N,\ \forall J:\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E),\quad
\mathrm{IsHermND}(\sigma,J)\to
P(F,E,\sigma,M,J).
$$

Thus `ForAllCM P` asserts $P$ for all CM extensions $\sigma:E\to_F E$ and all Hermitian nondegenerate square matrices $J$.

---

### D11. `Formalism.MainNotions.UnusedSlot34.PoincareBundleExtensionCond`

$$
\mathrm{PoincareBundleExtensionCond}=\mathrm{ForAllCM}(\mathrm{SWa1}).
$$

So it asserts, for every CM extension $F,E,\sigma$ and every Hermitian nondegenerate $J$, the proposition $\mathrm{SWa1}_{F,E,\sigma,M,J}$ of D2.

---

### D12. `Formalism.MainNotions.UnusedSlot34.ZeroGainValuation`

$$
\mathrm{ZeroGainValuation}=\mathrm{ForAllCM}(\mathrm{SWa2}).
$$

So it asserts $\mathrm{SWa2}_{F,E,\sigma,M,J}$ for every CM extension and every Hermitian nondegenerate $J$.

---

### D13. `Formalism.MainNotions.UnusedSlot34.projection_sandwich_lattice`

$$
\mathrm{projection\_sandwich\_lattice}=\mathrm{ForAllCM}(\mathrm{SWb1}).
$$

So it asserts $\mathrm{SWb1}_{F,E,\sigma,M,J}$ for every CM extension and every Hermitian nondegenerate $J$.

---

### D14. `Formalism.MainNotions.UnusedSlot34.MassRatio₂`

$$
\mathrm{MassRatio}_2=\mathrm{ForAllCM}(\mathrm{SWb2}).
$$

So it asserts $\mathrm{SWb2}_{F,E,\sigma,M,J}$ for every CM extension and every Hermitian nondegenerate $J$.

---

### D15. `Formalism.MainNotions.UnusedSlot34.LatticeChainWithoutLast`

$$
\mathrm{LatticeChainWithoutLast}=\mathrm{ForAllCM}(\mathrm{SWc1}).
$$

So it asserts $\mathrm{SWc1}_{F,E,\sigma,M,J}$ for every CM extension and every Hermitian nondegenerate $J$.

---

### D16. `Formalism.MainNotions.UnusedSlot34.CoveringRadiusFunction`

$$
\mathrm{CoveringRadiusFunction}=\mathrm{ForAllCM}(\mathrm{SWc2}).
$$

So it asserts $\mathrm{SWc2}_{F,E,\sigma,M,J}$ for every CM extension and every Hermitian nondegenerate $J$.

---

### D17. `Formalism.MainNotions.UnusedSlot34.DefiniteLiftChain`

$$
\mathrm{DefiniteLiftChain}=\mathrm{ForAllCM}(\mathrm{SWc3}).
$$

So it asserts $\mathrm{SWc3}_{F,E,\sigma,M,J}$ for every CM extension and every Hermitian nondegenerate $J$.

---

### D18. `Formalism.MainNotions.UnusedSlot34.Conclusion₂`

$$
\mathrm{Conclusion}_2
=
\mathrm{PoincareBundleExtensionCond}
\land
\mathrm{ZeroGainValuation}
\land
\mathrm{projection\_sandwich\_lattice}
\land
\mathrm{MassRatio}_2
\land
\mathrm{LatticeChainWithoutLast}
\land
\mathrm{CoveringRadiusFunction}
\land
\mathrm{DefiniteLiftChain}.
$$

This is the conjunction, in the displayed order, of D11–D17.

---

### D19. `Formalism.MainNotions.UnusedSlot34.AtD`

Let $D:D7$, and let

$$
P:\forall (F,E:\mathsf{Type}),\ [\mathrm{Field}\ F],[\mathrm{NumberField}\ F],[\mathrm{Field}\ E],[\mathrm{Algebra}\ F\ E],
(\sigma:E\to_F E)\to (M:\mathbb N)\to \mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E)\to \mathrm{Prop}
$$

be as in D10. With the local star-ring instance $D.\mathrm{host}.\mathrm{cmStar}$, define

$$
\mathrm{AtD}(D,P)
=
\forall M:\mathbb N,\quad
\forall J:\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,D.\mathrm{host}.E),\quad
\mathrm{IsHermND}(D.\mathrm{sp}.\mathrm{cm}.\mathrm{sig},J)\to
P(D.\mathrm{host}.F,D.\mathrm{host}.E,D.\mathrm{sp}.\mathrm{cm}.\mathrm{sig},M,J).
$$

Thus `AtD D P` specializes the predicate $P$ to the field, extension and CM involution carried by the data $D$, without separately assuming `IsCMExt`.

---

### D20. `Formalism.MainNotions.UnusedSlot34.CMFirstClauseA`

$$
\mathrm{CMFirstClauseA}(D)=\mathrm{AtD}(D,\mathrm{SWa1}).
$$

It is the specialization of $\mathrm{SWa1}$ to the CM involution $D.\mathrm{sp}.\mathrm{cm}.\mathrm{sig}$ over $D.\mathrm{host}.F,D.\mathrm{host}.E$, for all $M$ and all Hermitian nondegenerate $J$.

---

### D21. `Formalism.MainNotions.UnusedSlot34.CMFirstClauseB`

$$
\mathrm{CMFirstClauseB}(D)=\mathrm{AtD}(D,\mathrm{SWa2}).
$$

It is the specialization of $\mathrm{SWa2}$ to the data $D$.

---

### D22. `Formalism.MainNotions.UnusedSlot34.CMSecondClauseA`

$$
\mathrm{CMSecondClauseA}(D)=\mathrm{AtD}(D,\mathrm{SWb1}).
$$

It is the specialization of $\mathrm{SWb1}$ to the data $D$.

---

### D23. `Formalism.MainNotions.UnusedSlot34.CMSecondClauseB`

$$
\mathrm{CMSecondClauseB}(D)=\mathrm{AtD}(D,\mathrm{SWb2}).
$$

It is the specialization of $\mathrm{SWb2}$ to the data $D$.

---

### D24. `Formalism.MainNotions.UnusedSlot34.CMThirdClauseA`

$$
\mathrm{CMThirdClauseA}(D)=\mathrm{AtD}(D,\mathrm{SWc1}).
$$

It is the specialization of $\mathrm{SWc1}$ to the data $D$.

---

### D25. `Formalism.MainNotions.UnusedSlot34.CMThirdClauseB`

$$
\mathrm{CMThirdClauseB}(D)=\mathrm{AtD}(D,\mathrm{SWc2}).
$$

It is the specialization of $\mathrm{SWc2}$ to the data $D$.

---

### D26. `Formalism.MainNotions.UnusedSlot34.CMThirdClauseAtData`

$$
\mathrm{CMThirdClauseAtData}(D)=\mathrm{AtD}(D,\mathrm{SWc3}).
$$

It is the specialization of $\mathrm{SWc3}$ to the data $D$.

---

### D27. `Formalism.MainNotions.UnusedSlot34.CMClauses`

For $D:D7$,

$$
\mathrm{CMClauses}(D)
=
\mathrm{CMFirstClauseA}(D)
\land
\mathrm{CMFirstClauseB}(D)
\land
\mathrm{CMSecondClauseA}(D)
\land
\mathrm{CMSecondClauseB}(D)
\land
\mathrm{CMThirdClauseA}(D)
\land
\mathrm{CMThirdClauseB}(D)
\land
\mathrm{CMThirdClauseAtData}(D).
$$

This is the conjunction, in this order, of D20–D26.

---

### D28. `Formalism.MainNotions.UnusedSlot34.isCMExt_D`

This is a theorem. For every $D:D7$, with the local star-ring instance $D.\mathrm{host}.\mathrm{cmStar}$, the triple

$$
D.\mathrm{host}.F,\quad D.\mathrm{host}.E,\quad D.\mathrm{sp}.\mathrm{cm}.\mathrm{sig}
$$

satisfies

$$
\mathrm{IsCMExt}(D.\mathrm{host}.F,D.\mathrm{host}.E,D.\mathrm{sp}.\mathrm{cm}.\mathrm{sig}).
$$

The proof constructs the four components of `IsCMExt`: total realness of $D.\mathrm{host}.F$ from the field `D.sp.cm.totReal`; total complexness of $D.\mathrm{host}.E$ from the first component of `D.sp.cm.cmUnram`; the degree-two condition $\mathrm{finrank}_F E=2$ from `D.sp.cm.deg2`; and the conjugation compatibility

$$
\tau(\sigma(x))=\overline{\tau(x)}
$$

for every complex embedding $\tau$ and every $x$ from the second component of `D.sp.cm.cmUnram`.

---

### D29. `Formalism.MainNotions.UnusedSlot34.GaugeFamilyThirdClause`

For $D:D7$ and

$$
G:\mathrm{GaugeFam}(D.\mathrm{host}.F,D.\mathrm{host}.E,D.\mathrm{sp}.\mathrm{cm}.\mathrm{sig}),
$$

with the local star-ring instance $D.\mathrm{host}.\mathrm{cmStar}$, define

$$
\mathrm{GaugeFamilyThirdClause}(D,G)
=
\mathrm{SWc3G}_{D.\mathrm{host}.F,D.\mathrm{host}.E,D.\mathrm{sp}.\mathrm{cm}.\mathrm{sig}}(G).
$$

Thus it is the specialization of D9 to the field, extension and CM involution carried by $D$, with the gauge family $G$ over those data.

---

### D30. `Formalism.MainNotions.UnusedSlot34.Stmt`

For $D:D7$,

$$
\mathrm{Stmt}(D)=\mathrm{Conclusion}_2\land \mathrm{CMClauses}(D).
$$

So it combines the global conjunction D18 with the data-specific conjunction D27.

---

### D31. `Formalism.MainNotions.UnusedSlot34.ConclusionOnFamily`

For an implicit real number $\varepsilon$ and an explicit family $Fm:\mathrm{FamP}(\varepsilon)$, define

$$
\mathrm{ConclusionOnFamily}(Fm)
=
\forall x\ \forall i:Fm.Ix(x),\quad
\mathrm{Conclusion}_2\land \mathrm{CMClauses}(Fm.D(x,i)).
$$

Here `FamP ε` is the reference family structure, with index type $Fm.Ix(x)$ and data $Fm.D(x,i):D7$. Thus the conclusion holds for every member of the family.

---

### D32. `Formalism.MainNotions.UnusedSlot34.KudlaFamilyStatement`

For an implicit real number $\varepsilon$ and explicit $Fm:\mathrm{FamP}(\varepsilon)$,

$$
\mathrm{KudlaFamilyStatement}(Fm)=\mathrm{ConclusionOnFamily}(Fm).
$$

So `KudlaFamilyStatement` is definitionally the same proposition as `ConclusionOnFamily` for the given family.
