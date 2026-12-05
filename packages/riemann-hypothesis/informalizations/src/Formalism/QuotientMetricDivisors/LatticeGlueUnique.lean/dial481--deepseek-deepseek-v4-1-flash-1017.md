---
module: "src/Formalism/QuotientMetricDivisors/LatticeGlueUnique.lean"
declarations: ["Formalism.DivisionValues.glueLat", "Formalism.DivisionValues.LatticeGlue", "Formalism.DivisionValues.LatticeGlueUnique", "Formalism.DivisionValues.LatticeGlueIndep", "Formalism.DivisionValues.LatticeGlueSemi", "Formalism.DivisionValues.StepBGlue"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7a192dec04c7444ef3ae92b0d305f2cb5fb269ef5b81b666951cd2cc4627dc56", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 6, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.DivisionValues`, inside a `noncomputable section`. Thus every declaration below is noncomputable. No ambient variables are declared once for all; each declaration introduces its own binders. The module opens `Module`, `NumberField`, and `IsDedekindDomain`, and opens scoped `Matrix` notation.

For a number field $K$, write $\mathcal O_K$ for `NumberField.RingOfIntegers K`, denoted in the source by `𝓞 K`. For a height-one prime $w$ of $\mathcal O_K$, write $w.asIdeal$ for its underlying ideal. All submodules occurring below are $\mathcal O_K$-submodules of $K$-vector spaces of the form $\mathrm{Fin}(n)\to K$. The type $K$ is required to lie in `Type` (universe $0$); similarly, whenever a quantified type `Tup` appears, it is required to lie in `Type` (universe $0$).

For brevity, in the statements below:
- $\operatorname{loc}_2(p,M)$ abbreviates `Formalism.HermitianLatticesTheory.localization₂ p M`;
- $\operatorname{loc}(p,M)$ abbreviates `Formalism.HermitianLatticesTheory.loc (K := K) p M`;
- $\operatorname{matLat}(\phi,M)$ abbreviates `Formalism.DivisionValues.matLat φ M`.

These are only citations/abbreviations; their definitions are in the reference material.

---

## D1. `Formalism.DivisionValues.glueLat`

This is a definition with parameters $K$ (implicit), the typeclass arguments `[Field K]` and `[NumberField K]` (instance implicit), $D:\mathbb N$ (implicit), and $L$ (explicit), where

$$
L:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to \operatorname{Submodule}_{\mathcal O_K}(\mathrm{Fin}(D)\to K).
$$

It defines

$$
\operatorname{glueLat}(L)
=
\bigcap_{w:\operatorname{HeightOneSpectrum}(\mathcal O_K)}
\operatorname{loc}_2\bigl(w.asIdeal,\,L(w)\bigr),
$$

i.e. the infimum (intersection) of the submodules $\operatorname{loc}_2(w.asIdeal,L(w))$ over all height-one primes $w$ of $\mathcal O_K$. The result is again an $\mathcal O_K$-submodule of $\mathrm{Fin}(D)\to K$.

---

## D2. `Formalism.DivisionValues.LatticeGlue`

This is a parameterless proposition. It states:

For every type $K$ in `Type` with `[Field K]` and `[NumberField K]`, every $D:\mathbb N$, every submodule

$$
L_0\subseteq \mathrm{Fin}(D)\to K
$$

over $\mathcal O_K$, and every family

$$
L:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to \operatorname{Submodule}_{\mathcal O_K}(\mathrm{Fin}(D)\to K),
$$

if
1. $L_0$ satisfies `Submodule.IsLattice K L0`;
2. for every height-one prime $w$, $L(w)$ satisfies `Submodule.IsLattice K (L w)`;
3. the set

$$
\{\,w:\operatorname{HeightOneSpectrum}(\mathcal O_K)\mid
\operatorname{loc}_2(w.asIdeal,L(w))
\neq
\operatorname{loc}_2(w.asIdeal,L_0)\,\}
$$

is finite,

then:
1. `Submodule.IsLattice K (glueLat L)` holds;
2. for every height-one prime $w$,

$$
\operatorname{loc}_2\bigl(w.asIdeal,\operatorname{glueLat}(L)\bigr)
=
\operatorname{loc}_2\bigl(w.asIdeal,L(w)\bigr).
$$

There are no top-level parameters; all variables are quantified inside the proposition.

---

## D3. `Formalism.DivisionValues.LatticeGlueUnique`

This is a parameterless proposition. It states:

For every type $K$ in `Type` with `[Field K]` and `[NumberField K]`, every $D:\mathbb N$, and every pair of $\mathcal O_K$-submodules

$$
R,R'\subseteq \mathrm{Fin}(D)\to K,
$$

the following three assertions hold:

1. If for every height-one prime $w$,

$$
\operatorname{loc}_2(w.asIdeal,R)
=
\operatorname{loc}_2(w.asIdeal,R'),
$$

then $R=R'$.

2. If for every height-one prime $w$,

$$
\operatorname{loc}_2(w.asIdeal,R)
\le
\operatorname{loc}_2(w.asIdeal,R'),
$$

then $R\le R'$.

3. For the constant family $w\mapsto R$,

$$
\operatorname{glueLat}(w\mapsto R)=R.
$$

No lattice hypotheses are required in this proposition. There are no top-level parameters.

---

## D4. `Formalism.DivisionValues.LatticeGlueIndep`

This is a parameterless proposition. It states:

For every type $K$ in `Type` with `[Field K]` and `[NumberField K]`, every $D:\mathbb N$, every pair of $\mathcal O_K$-submodules

$$
L_0,L_1\subseteq \mathrm{Fin}(D)\to K,
$$

if $L_0$ and $L_1$ both satisfy `Submodule.IsLattice K`, then for every set

$$
S\subseteq \operatorname{HeightOneSpectrum}(\mathcal O_K)
$$

with $S$ finite, there exists a unique $\mathcal O_K$-submodule

$$
R\subseteq \mathrm{Fin}(D)\to K
$$

such that:
1. `Submodule.IsLattice K R` holds;
2. for every $w\in S$,

$$
\operatorname{loc}_2(w.asIdeal,R)
=
\operatorname{loc}_2(w.asIdeal,L_1);
$$

3. for every $w\notin S$,

$$
\operatorname{loc}_2(w.asIdeal,R)
=
\operatorname{loc}_2(w.asIdeal,L_0).
$$

There are no top-level parameters.

---

## D5. `Formalism.DivisionValues.LatticeGlueSemi`

This is a parameterless proposition. It states:

For every type $K$ in `Type` with `[Field K]`, `[NumberField K]`, and `[StarRing K]`, and every $D:\mathbb N$, the following two assertions hold.

First, for every $\mathcal O_K$-submodule

$$
L_0\subseteq \mathrm{Fin}(D)\to K
$$

and every family

$$
L:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to
\operatorname{Submodule}_{\mathcal O_K}(\mathrm{Fin}(D)\to K),
$$

if
1. $L_0$ satisfies `Submodule.IsLattice K L0`;
2. for every height-one prime $w$, $L(w)$ satisfies `Submodule.IsLattice K (L w)`;
3. for every height-one prime $w$, $L(\operatorname{conjPl}(w))=L(w)$;
4. the set

$$
\{\,w:\operatorname{HeightOneSpectrum}(\mathcal O_K)\mid
\operatorname{loc}(w.asIdeal,L(w))
\neq
\operatorname{loc}(w.asIdeal,L_0)\,\}
$$

is finite,

then:
1. `Submodule.IsLattice K (glueLat L)` holds;
2. for every height-one prime $w$,

$$
\operatorname{loc}\bigl(w.asIdeal,\operatorname{glueLat}(L)\bigr)
=
\operatorname{loc}\bigl(w.asIdeal,L(w)\bigr);
$$

3. $\operatorname{glueLat}(L)$ equals the infimum

$$
\bigcap_{w:\operatorname{HeightOneSpectrum}(\mathcal O_K)}
\operatorname{loc}\bigl(w.asIdeal,L(w)\bigr).
$$

Second, for every pair of $\mathcal O_K$-submodules

$$
R,R'\subseteq \mathrm{Fin}(D)\to K,
$$

if for every height-one prime $w$,

$$
\operatorname{loc}(w.asIdeal,R)
=
\operatorname{loc}(w.asIdeal,R'),
$$

then $R=R'$.

There are no top-level parameters.

---

## D6. `Formalism.DivisionValues.StepBGlue`

This is a parameterless proposition. It states:

For every type $K$ in `Type` with `[Field K]`, `[NumberField K]`, and `[StarRing K]`, every $D:\mathbb N$, every type $\mathrm{Tup}$ in `Type`, every $\mu_0:\mathrm{Tup}$, and every function

$$
\mu:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to \mathrm{Tup},
$$

if
1. for every height-one prime $w$, $\mu(\operatorname{conjPl}(w))=\mu(w)$;
2. the set $\{\,w:\operatorname{HeightOneSpectrum}(\mathcal O_K)\mid \mu(w)\neq \mu_0\,\}$ is finite,

then for every family

$$
\mathrm{abelian}_2:\mathrm{Tup}\to
\operatorname{Submodule}_{\mathcal O_K}(\mathrm{Fin}(D)\to K)
$$

satisfying `Submodule.IsLattice K (abelian₂ t)` for every $t:\mathrm{Tup}$, and for every family of $D\times D$ matrices

$$
\iota:\mathrm{Tup}\to \operatorname{Matrix}(\mathrm{Fin}(D),\mathrm{Fin}(D),K)
$$

such that $\det(\iota(t))$ is a unit in $K$ for every $t:\mathrm{Tup}$, the following hold.

First, there exists a unique $\mathcal O_K$-submodule

$$
R\subseteq \mathrm{Fin}(D)\to K
$$

such that for every height-one prime $w$,

$$
\operatorname{loc}_2(w.asIdeal,R)
=
\operatorname{loc}_2\left(
w.asIdeal,\,
\operatorname{matLat}\bigl(\iota(\mu(w)),\mathrm{abelian}_2(\mu(w))\bigr)
\right).
$$

Second, for every $\mathcal O_K$-submodule

$$
R\subseteq \mathrm{Fin}(D)\to K,
$$

if for every height-one prime $w$,

$$
\operatorname{loc}_2(w.asIdeal,R)
=
\operatorname{loc}_2\left(
w.asIdeal,\,
\operatorname{matLat}\bigl(\iota(\mu(w)),\mathrm{abelian}_2(\mu(w))\bigr)
\right),
$$

then:
1. `Submodule.IsLattice K R` holds;
2. $R=\operatorname{glueLat}\bigl(w\mapsto \operatorname{matLat}(\iota(\mu(w)),\mathrm{abelian}_2(\mu(w)))\bigr)$;
3. for every height-one prime $w$,

$$
\operatorname{loc}(w.asIdeal,R)
=
\operatorname{loc}\left(
w.asIdeal,\,
\operatorname{matLat}\bigl(\iota(\mu(w)),\mathrm{abelian}_2(\mu(w))\bigr)
\right);
$$

4. the set

$$
\{\,w:\operatorname{HeightOneSpectrum}(\mathcal O_K)\mid
\operatorname{loc}_2(w.asIdeal,R)
\neq
\operatorname{loc}_2\left(
w.asIdeal,\,
\operatorname{matLat}(\iota(\mu_0),\mathrm{abelian}_2(\mu_0))
\right)\,\}
$$

is finite.

There are no top-level parameters.

---

## D7. `Formalism.DivisionValues.DivIntoDualGlue`

This is a parameterless proposition. It states:

For every type $K$ in `Type` with `[Field K]`, `[NumberField K]`, and `[StarRing K]`, every $D:\mathbb N$, every type $\mathrm{Tup}$ in `Type`, every $\mu_0:\mathrm{Tup}$, and every function

$$
\mu:\operatorname{HeightOneSpectrum}(\mathcal O_K)\to \mathrm{Tup},
$$

if the set $\{\,w:\operatorname{HeightOneSpectrum}(\mathcal O_K)\mid \mu(w)\neq \mu_0\,\}$ is finite, then for every function

$$
n:\mathrm{Tup}\to \mathbb N
$$

and every family of $\mathcal O_K$-submodules

$$
M:\prod_{t:\mathrm{Tup}}
\operatorname{Submodule}_{\mathcal O_K}(\mathrm{Fin}(n(t))\to K),
$$

if `Submodule.IsLattice K (M t)` holds for every $t:\mathrm{Tup}$, then for every family of matrices

$$
\pi:\prod_{t:\mathrm{Tup}}
\operatorname{Matrix}(\mathrm{Fin}(D),\mathrm{Fin}(n(t)),K)
$$

such that the map given by multiplication by $\pi(t)$ is surjective for every $t:\mathrm{Tup}$, and for every family of $D\times D$ matrices

$$
\iota:\mathrm{Tup}\to \operatorname{Matrix}(\mathrm{Fin}(D),\mathrm{Fin}(D),K)
$$

such that $\det(\iota(t))$ is a unit in $K$ for every $t:\mathrm{Tup}$, there exists a unique $\mathcal O_K$-submodule

$$
R\subseteq \mathrm{Fin}(D)\to K
$$

such that:
1. `Submodule.IsLattice K R` holds;
2. for every height-one prime $w$,

$$
\operatorname{loc}_2(w.asIdeal,R)
=
\operatorname{loc}_2\left(
w.asIdeal,\,
\operatorname{matLat}\left(
\iota(\mu(w)),\,
\operatorname{matLat}\left(\pi(\mu(w)),M(\mu(w))\right)
\right)
\right).
$$

There are no top-level parameters.
