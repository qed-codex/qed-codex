---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/FrameTransport.lean"
declarations: ["Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.FrameRel", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.IsHaar", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.BasisInv", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.StepCompat", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.IsGauge"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "90fd12884a77fbea7ce726fbd504c569403bd6d678a348245deb1eaed165c630", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 4, "verified": 6, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace  
`Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes`.  
It opens the scoped tensor-product notation and the namespaces `NumberField`, `IsDedekindDomain`, `MeasureTheory`, and `Topology`.

All type variables appearing in the declarations are declared in `Type` (universe 0), not in an arbitrary universe. The basic data are types $F,E:\mathrm{Type}$, with assumptions

$$
[\mathrm{Field}\ F],\quad [\mathrm{NumberField}\ F],\quad [\mathrm{Field}\ E],\quad [\mathrm{Algebra}\ F\ E],
$$

and an $F$-algebra endomorphism $\sigma:E\to_{\mathrm{alg}[F]} E$. There is no `NumberField E` assumption.

After the structure `GaugeFam`, the module fixes implicit variables $F,E,\sigma$ with the above assumptions. The declarations D2–D6 and D8–D11 use these implicit variables; D1 and D7 bind $F,E,\sigma$ explicitly. D3–D6 also take an explicit gauge family $G$.

Write $i_R$ for the reference homomorphism `inclR R`, and for $g\in \mathrm{HA}(R,\sigma,J)$ write $A_J(g)$ for the underlying general-linear matrix `HA.mat R σ J g`, viewed as a matrix over $R\otimes_F E$. The notation $\mathrm{AF}(F)$, $\mathrm{Ainf}(F)$, $\mathrm{Af}(F)$, $\mathrm{HA}(R,\sigma,J)$, `HFinIn`, `Hstab`, `HstabFin`, `hE`, `IsHermND`, `IsFDH`, `IsHaarH`, `IsCharAF`, `IsXbetaMeasure`, `IsCompatible`, `AllSome`, `cT`, `covolume`, and `IsFundamentalDomain` refers to the corresponding reference declarations.

---

## D1. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam`

This is a structure with explicit parameters $F,E:\mathrm{Type}$, implicit typeclass assumptions

$$
[\mathrm{Field}\ F],\ [\mathrm{NumberField}\ F],\ [\mathrm{Field}\ E],\ [\mathrm{Algebra}\ F\ E],
$$

and explicit parameter $\sigma:E\to_{\mathrm{alg}[F]} E$.

It has one field:

- $\mu$: for every natural number $M$ and every $M\times M$ matrix $J$ over $E$, a measure on the type
  

$$
\mathrm{HA}(\mathrm{AF}(F),\sigma,J).
$$

  Thus the field has type
  

$$
\forall M:\mathbb N,\ \forall J:\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E),\ 
  \mathrm{Measure}\bigl(\mathrm{HA}(\mathrm{AF}(F),\sigma,J)\bigr).
$$

There are no further fields or conditions.

---

## D2. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.FrameRel`

This is a definition with ambient implicit $F,E,\sigma$, implicit natural numbers $M,M'$, and explicit parameters

$$
J:\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E),\quad
J':\mathrm{Matrix}(\mathrm{Fin}\,M',\mathrm{Fin}\,M',E),
$$

$$
B:\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M',E),\quad
g:\mathrm{HA}(\mathrm{AF}(F),\sigma,J),\quad
g':\mathrm{HA}(\mathrm{AF}(F),\sigma,J').
$$

It defines a proposition `FrameRel J J' B g g'`, namely the matrix equation over $\mathrm{AF}(F)\otimes_F E$:

$$
A_J(g)\cdot \bigl(B.\mathrm{map}(i_{\mathrm{AF}(F)})\bigr)
=
\bigl(B.\mathrm{map}(i_{\mathrm{AF}(F)})\bigr)\cdot A_{J'}(g'),
$$

where $B.\mathrm{map}(i_{\mathrm{AF}(F)})$ is the matrix obtained by applying $i_{\mathrm{AF}(F)}$ entrywise to $B$, and $A_J(g)$, $A_{J'}(g')$ are the underlying matrices of $g,g'$.

---

## D3. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.IsHaar`

Let $G:\mathrm{GaugeFam}(F,E,\sigma)$ be explicit. The definition `GaugeFam.IsHaar G` is the proposition:

For every natural number $M$ and every $M\times M$ matrix $J$ over $E$, if `IsHermND σ J` holds, then

$$
\mathrm{IsHaarH}(F,E,\sigma,M,J,G.\mu(M,J))
$$

holds. Equivalently, the measure assigned by $G$ to every Hermitian nonsingular matrix $J$ is a Haar measure on $\mathrm{HA}(\mathrm{AF}(F),\sigma,J)$.

---

## D4. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.BasisInv`

Let $G:\mathrm{GaugeFam}(F,E,\sigma)$ be explicit. The definition `GaugeFam.BasisInv G` is the proposition:

For every natural number $M$, every pair of $M\times M$ matrices $J,J'$ over $E$, and every $P\in \mathrm{GL}(M,E)$, if

$$
\mathrm{IsHermND}(\sigma,J)
$$

and

$$
J'=\operatorname{cT}_\sigma(P)\cdot J\cdot P
$$

(where $P$ is viewed as an $M\times M$ matrix over $E$, and $\operatorname{cT}_\sigma$ is transpose after applying $\sigma$), then the following `AllSome` statement holds:

- The first predicate is on a group isomorphism
  

$$
e:\mathrm{HA}(\mathrm{AF}(F),\sigma,J)\simeq_* \mathrm{HA}(\mathrm{AF}(F),\sigma,J')
$$

  and says that for every $g$ in the source,
  

$$
\mathrm{FrameRel}(J,J',P,g,e(g)).
$$

- The second predicate says that the pushforward measure satisfies
  

$$
(G.\mu(M,J)).\mathrm{map}(e)=G.\mu(M,J').
$$

Thus `AllSome` asserts that there exists such a compatible isomorphism $e$, and that every such compatible isomorphism pushes $G.\mu(M,J)$ to $G.\mu(M,J')$.

---

## D5. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.StepCompat`

Let $G:\mathrm{GaugeFam}(F,E,\sigma)$ be explicit. The definition `GaugeFam.StepCompat G` is the following proposition.

For every natural number $M$, every matrix

$$
J:\mathrm{Matrix}(\mathrm{Fin}(M+1),\mathrm{Fin}(M+1),E),
$$

every matrix

$$
J':\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E),
$$

every

$$
x:\mathrm{Fin}\,1\to \mathrm{Fin}(M+1)\to E,
$$

every $\beta:F$, and every matrix

$$
B:\mathrm{Matrix}(\mathrm{Fin}(M+1),\mathrm{Fin}\,M,E),
$$

assume the following hypotheses in order:

1. $3\le M+1$;
2. `IsHermND σ J`;
3. $\beta\ne 0$;
4. $h_E^\sigma(J)(x(0),x(0))=\mathrm{algebraMap}_F^E(\beta)$;
5. for every $j:\mathrm{Fin}\,M$,
   

$$
h_E^\sigma(J)(x(0),\,B_{\cdot,j})=0,
$$

   i.e. $x(0)$ is orthogonal to every column of $B$ under the Hermitian form;
6. $J'=\operatorname{cT}_\sigma(B)\cdot J\cdot B$;
7. `IsHermND σ J'`.

Under these hypotheses, the following nested `AllSome` statement holds:

- First, applied to the predicate `IsCharAF F` on additive characters $\psi:\mathrm{AF}(F)\to\mathbb C$: there exists such a character $\psi$, and every such $\psi$ satisfies the next statement.
- Next, applied to the predicate
  

$$
\nu_X\mapsto \mathrm{IsXbetaMeasure}(F,E,\sigma,M+1,J,\psi,\beta,\nu_X)
$$

  on measures $\nu_X$ on
  

$$
\mathrm{Fin}\,1\to \mathrm{Fin}(M+1)\to \mathrm{AF}(F)\otimes_F E,
$$

  there exists such a measure $\nu_X$, and every such $\nu_X$ satisfies the next statement.
- Next, applied to the predicate on a group isomorphism
  

$$
e:\mathrm{Hstab}(\mathrm{AF}(F),\sigma,J,x)\simeq_* \mathrm{HA}(\mathrm{AF}(F),\sigma,J')
$$

  saying that for every $g$ in the stabilizer,
  

$$
\mathrm{FrameRel}\bigl(J,J',B,\,(g:\mathrm{HA}(\mathrm{AF}(F),\sigma,J)),\,e(g)\bigr),
$$

  there exists such an isomorphism $e$, and every such $e$ satisfies
  

$$
\mathrm{IsCompatible}\bigl(F,E,\sigma,M+1,J,x,\,
  G.\mu(M+1,J),\,
  (G.\mu(M,J')).\mathrm{map}(e^{-1}),\,
  \nu_X\bigr).
$$

Here $e^{-1}$ denotes the inverse group isomorphism $e.\mathrm{symm}$, mapping $\mathrm{HA}(\mathrm{AF}(F),\sigma,J')$ back to the stabilizer subgroup.

---

## D6. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.GaugeFam.IsGauge`

Let $G:\mathrm{GaugeFam}(F,E,\sigma)$ be explicit. The definition `GaugeFam.IsGauge G` is the conjunction

$$
G.\mathrm{IsHaar}\ \wedge\ G.\mathrm{BasisInv}\ \wedge\ G.\mathrm{StepCompat}.
$$

That is, it asserts the three properties D3, D4, and D5 for the same gauge family $G$.

---

## D7. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.FrameTransport`

This is a definition with explicit parameters $F,E:\mathrm{Type}$, typeclass assumptions

$$
[\mathrm{Field}\ F],\ [\mathrm{NumberField}\ F],\ [\mathrm{Field}\ E],\ [\mathrm{Algebra}\ F\ E],
$$

and explicit $\sigma:E\to_{\mathrm{alg}[F]} E$. It defines a proposition `FrameTransport F E σ`.

The proposition says: for every natural number $M$, every matrix

$$
J:\mathrm{Matrix}(\mathrm{Fin}(M+1),\mathrm{Fin}(M+1),E),
$$

every matrix

$$
J':\mathrm{Matrix}(\mathrm{Fin}\,M,\mathrm{Fin}\,M,E),
$$

every $x:\mathrm{Fin}\,1\to \mathrm{Fin}(M+1)\to E$, every $\beta:F$, and every

$$
B:\mathrm{Matrix}(\mathrm{Fin}(M+1),\mathrm{Fin}\,M,E),
$$

if the following hypotheses hold:

1. `IsHermND σ J`;
2. $\beta\ne 0$;
3. $h_E^\sigma(J)(x(0),x(0))=\mathrm{algebraMap}_F^E(\beta)$;
4. for every $j:\mathrm{Fin}\,M$,
   

$$
h_E^\sigma(J)(x(0),B_{\cdot,j})=0;
$$

5. $J'=\operatorname{cT}_\sigma(B)\cdot J\cdot B$;
6. `IsHermND σ J'`;

then for every group isomorphism

$$
e:\mathrm{Hstab}(\mathrm{AF}(F),\sigma,J,x)\simeq_*
\mathrm{HA}(\mathrm{AF}(F),\sigma,J')
$$

such that for every $g$ in the stabilizer,

$$
\mathrm{FrameRel}\bigl(J,J',B,\,(g:\mathrm{HA}(\mathrm{AF}(F),\sigma,J)),\,e(g)\bigr),
$$

and for every measure $\mu''$ on $\mathrm{HA}(\mathrm{AF}(F),\sigma,J')$, if

$$
\mathrm{IsHaarH}(F,E,\sigma,M,J',\mu'')
$$

holds, then:

1. the pushforward measure $(\mu''.\mathrm{map}(e^{-1}))$ is a Haar measure on the stabilizer type;
2. for every set $\mathcal F''$ on $\mathrm{HA}(\mathrm{AF}(F),\sigma,J')$, if
   

$$
\mathrm{IsFDH}(F,E,\sigma,M,J',\mu'',\mathcal F'')
$$

   holds, then
   

$$
\mathrm{IsFundamentalDomain}
   \bigl(\mathrm{HstabFin}(\mathrm{AF}(F),\sigma,J,x),\,
   e^{-1}(\mathcal F''),\,
   \mu''.\mathrm{map}(e^{-1})\bigr)
$$

   holds, and moreover
   

$$
\mu''.\mathrm{map}(e^{-1})\bigl(e^{-1}(\mathcal F'')\bigr)
   =
   \mu''(\mathcal F'').
$$

There is no $3\le M+1$ hypothesis in `FrameTransport`.

---

## D8. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.volHE`

With implicit $F,E,\sigma$, let $G:\mathrm{GaugeFam}(F,E,\sigma)$ be explicit, let $M:\mathbb N$, and let $J$ be an $M\times M$ matrix over $E$. The definition

$$
\mathrm{volHE}(G,M,J):\mathrm{ENNReal}
$$

is the covolume

$$
\operatorname{covolume}
\bigl(
\mathrm{HFinIn}(\mathrm{AF}(F),\sigma,J),\,
\mathrm{HA}(\mathrm{AF}(F),\sigma,J),\,
G.\mu(M,J)
\bigr).
$$

Thus it is the extended nonnegative real covolume of the subgroup `HFinIn` inside the group `HA`, computed with respect to the measure $G.\mu(M,J)$.

---

## D9. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.volH`

With the same implicit $F,E,\sigma$ and explicit $G,M,J$, the definition

$$
\mathrm{volH}(G,M,J):\mathbb R
$$

is

$$
(\mathrm{volHE}(G,M,J)).\mathrm{toReal},
$$

i.e. the real number obtained from the extended nonnegative real number `volHE G M J` by the canonical `toReal` conversion.

---

## D10. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.volHE_spec`

Let $G:\mathrm{GaugeFam}(F,E,\sigma)$, $M:\mathbb N$, and $J$ an $M\times M$ matrix over $E$. Assume

$$
h:\exists \mathcal F,\ 
\mathrm{IsFDH}(F,E,\sigma,M,J,G.\mu(M,J),\mathcal F).
$$

Then the theorem concludes

$$
\exists \mathcal F,\ 
\mathrm{IsFDH}(F,E,\sigma,M,J,G.\mu(M,J),\mathcal F)
\ \wedge\
\mathrm{volHE}(G,M,J)=G.\mu(M,J)(\mathcal F).
$$

Proof outline: from the hypothesis $h$, the proof forms the statement that the measure $G.\mu(M,J)$ has a fundamental domain. It then applies the reference result `HasFundamentalDomain.ExistsIsFundamentalDomain` to choose a fundamental domain and to obtain its fundamental-domain property. Finally, it unfolds the definitions of `volHE` and `covolume` and uses the chosen fundamental-domain property to identify the covolume with the measure of the chosen fundamental domain.

---

## D11. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.volHE_eq`

Let $G:\mathrm{GaugeFam}(F,E,\sigma)$, $M:\mathbb N$, $J$ an $M\times M$ matrix over $E$, and $c:\mathrm{ENNReal}$. Assume

$$
h:
\mathrm{AllSome}
\bigl(
\mathcal F\mapsto \mathrm{IsFDH}(F,E,\sigma,M,J,G.\mu(M,J),\mathcal F)
\bigr)
\bigl(
\mathcal F\mapsto G.\mu(M,J)(\mathcal F)=c
\bigr).
$$

Then the theorem concludes

$$
\mathrm{volHE}(G,M,J)=c.
$$

Proof outline: the first component of the `AllSome` hypothesis supplies a fundamental domain. Applying `volHE_spec` to that existence statement gives a set $\mathcal F$ together with

$$
\mathrm{IsFDH}(F,E,\sigma,M,J,G.\mu(M,J),\mathcal F)
$$

and

$$
\mathrm{volHE}(G,M,J)=G.\mu(M,J)(\mathcal F).
$$

The second component of the `AllSome` hypothesis, applied to this $\mathcal F$ and its fundamental-domain property, gives

$$
G.\mu(M,J)(\mathcal F)=c.
$$

Rewriting the equality from `volHE_spec` by this last equality yields `volHE G M J = c`.
