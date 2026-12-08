---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsApprox.lean"
declarations: ["Formalism.UG.P.csApprox_val_int", "Formalism.UG.P.csApprox_local", "Formalism.UG.P.csApprox_global", "Formalism.UG.P.integral_adele_approximation_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "86b0ae3806d794d15ae5d9c2ca232628bc1114e12222fa8a8a2208c01e2e4e53", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is a noncomputable section inside the namespace `Formalism.UG.P`. It opens `Formalism.UG`, `IsDedekindDomain`, `IsDedekindDomain.HeightOneSpectrum`, and `NumberField`, and it opens the scoped notation `WithZero`. There are no definitions, structures, classes, or instances in the module; all four declarations are theorems.

For D1–D3 there is an implicit type variable $F$ with $F:\mathrm{Type}$ in the source, together with `[Field F]` and `[NumberField F]`. Thus $F$ is required to be a type in `Type`, and it is a number field. I write $\mathcal O_F$ for `NumberField.RingOfIntegers F`. For a height-one prime $v$ of $\mathcal O_F$, I write $F_v$ for `v.adicCompletion F`, $O_v$ for `v.adicCompletionIntegers F`, $i_v$ for the canonical map $\mathcal O_F\to F_v$, and $w_v$ for the valuation `Valued.v` on $F_v$. The valuation $w_v$ and the integer valuation $v.\mathrm{intValuation}$ take values in $\mathbb Z^{m0}$, the integers with a zero adjoined. I write $A_F^{\mathrm{fin}}$ for `FiniteAdeleRing (𝓞 F) F`, and `intAd F` for the integral finite-adele subring from the reference material.

D4 has no ambient type variable in its statement; its statement is the proposition `Formalism.UG.CS.IntAdApprox`. Its proof internally introduces an arbitrary number field $F:\mathrm{Type}$.

## D1. `Formalism.UG.P.csApprox_val_int`

Let $F$ be a number field with $F:\mathrm{Type}$, let $v$ be a height-one prime of $\mathcal O_F$, and let $r\in\mathcal O_F$. The theorem states

$$
w_v(i_v(r))=v.\mathrm{intValuation}(r).
$$

The parameters $v$ and $r$ are explicit; $F$ is implicit.

The proof rewrites the canonical map $\mathcal O_F\to F_v$ as the composite $\mathcal O_F\to F\to F_v$ using `IsScalarTower.algebraMap_apply`. It then uses `valuedAdicCompletion_eq_valuation'` and `valuation_of_algebraMap` to identify the completion valuation of the image with the integer valuation of $r$.

## D2. `Formalism.UG.P.csApprox_local`

Let $F$ be a number field, $v$ a height-one prime of $\mathcal O_F$, $D\in\mathcal O_F$ with $D\ne0$, and $x\in F_v$ with $x\in O_v$. The theorem states that there exists $s\in\mathcal O_F$ such that

$$
w_v\bigl(x-i_v(s)\bigr)<v.\mathrm{intValuation}(D).
$$

The explicit parameters are $v$, $D$, the proof of $D\ne0$, $x$, and the proof $x\in O_v$; $F$ is implicit.

For the proof, put $c=i_v(D)$. The hypothesis $D\ne0$ gives $c\ne0$ by `levelaf_algebraMap_ne_zero`. Using `Valued.mem_nhds` and the nonzero restricted valuation of $c$, the set

$$
\{y\in F_v:w_v(y-x)<w_v(c)\}
$$

is shown to be a neighborhood of $x$. By density of $F$ in $F_v$, via `denseRange_algebraMap`, one chooses $b\in F$ with

$$
w_v(b-x)<w_v(c).
$$

D1 rewrites $w_v(c)$ as $v.\mathrm{intValuation}(D)$. Since $x\in O_v$ and $v.\mathrm{intValuation}(D)\le1$, the element $b$ satisfies $v.\mathrm{valuation}(b)\le1$. Applying `exists_valuation_sub_lt_of_integer` to $b$ and the nonzero unit $v.\mathrm{intValuation}(D)$ produces $s\in\mathcal O_F$ with

$$
w_v(i_v(s)-b)<v.\mathrm{intValuation}(D).
$$

Finally the decomposition

$$
x-i_v(s)=-(b-x)-\bigl(i_v(s)-b\bigr)
$$

and the strict ultrametric inequality `Valuation.map_add_lt` give the required inequality.

## D3. `Formalism.UG.P.csApprox_global`

Let $F$ be a number field, $D\in\mathcal O_F$ with $D\ne0$, and $a\in A_F^{\mathrm{fin}}$ with $a\in\mathrm{intAd}(F)$. The theorem states that there exists $r\in\mathcal O_F$ such that for every height-one prime $v$ of $\mathcal O_F$,

$$
w_v\bigl(a_v-i_v(r)\bigr)\le w_v(i_v(D)).
$$

Here $a_v$ is the $v$-component of the finite adele $a$. The explicit parameters are $D$, the proof $D\ne0$, $a$, and the proof $a\in\mathrm{intAd}(F)$; $F$ is implicit.

The proof first uses `levelaf_finite_places` to know that the set

$$
P=\{v:w_v(i_v(D))<1\}
$$

is finite. For each $v$, D2 applied to $a_v$ and the integrality condition $a\in\mathrm{intAd}(F)$ gives $s_v\in\mathcal O_F$ with

$$
w_v(a_v-i_v(s_v))<v.\mathrm{intValuation}(D).
$$

Then it applies `IsDedekindDomain.exists_forall_sub_mem_ideal` to the finite set of primes in $P$, the ideals $v.\mathrm{asIdeal}$, the exponents

$$
\mathrm{multiplicity}\bigl(v.\mathrm{asIdeal},\mathrm{Ideal.span}\{D\}\bigr),
$$

their primality and distinctness, and the chosen elements $s_v$. This produces $r\in\mathcal O_F$ such that for every $v\in P$,

$$
r-s_v\in v.\mathrm{asIdeal}^{\mathrm{multiplicity}(v.\mathrm{asIdeal},\mathrm{Ideal.span}\{D\})}.
$$

For $v\in P$, `v.intValuation_le_pow_iff_mem` and `v.intValuation_eq_exp_neg_multiplicity` give

$$
v.\mathrm{intValuation}(r-s_v)\le v.\mathrm{intValuation}(D).
$$

The decomposition

$$
a_v-i_v(r)=\bigl(a_v-i_v(s_v)\bigr)-i_v(r-s_v)
$$

together with the inequality from D2 for the first term and the preceding inequality for the second term gives the desired bound by `Valuation.map_add_le`.

For $v\notin P$, the definition of $P$ gives $\neg\bigl(w_v(i_v(D))<1\bigr)$. Since $D\in\mathcal O_F$, the value $w_v(i_v(D))$ is at most $1$ by `levelaf_int_mem_v`, so it equals $1$. Thus the right-hand side is $1$. Both $a_v$ and $i_v(r)$ lie in $O_v$, so their difference lies in $O_v$, and therefore has valuation at most $1$. This proves the claim for all $v$.

## D4. `Formalism.UG.P.integral_adele_approximation_holds`

This theorem has no explicit arguments. Its statement is exactly

$$
\texttt{Formalism.UG.CS.IntAdApprox}.
$$

Equivalently, unfolding that proposition, for every number field $F$, every nonzero $D\in\mathcal O_F$, and every $a\in\mathrm{intAd}(F)$, there exist $r\in\mathcal O_F$ and $y\in\mathrm{intAd}(F)$ such that

$$
a=\iota(r)+\iota(D)\,y,
$$

where $\iota$ denotes the canonical map $\mathcal O_F\to A_F^{\mathrm{fin}}$.

The proof introduces an arbitrary number field $F$, a nonzero $D\in\mathcal O_F$, and $a\in\mathrm{intAd}(F)$. It applies D3 to obtain $r\in\mathcal O_F$ satisfying

$$
w_v(a_v-i_v(r))\le w_v(i_v(D))
$$

for every height-one prime $v$. It then defines

$$
y=D^{-1}\bigl(a-\iota(r)\bigr)
$$

inside $A_F^{\mathrm{fin}}$, using the image of $D^{-1}$ from $F$.

To show $y\in\mathrm{intAd}(F)$, one checks integrality componentwise. For each $v$, the $v$-component of $y$ is the product of the image of $D^{-1}$ with $a_v-i_v(r)$. The inequality from D3 bounds the valuation of $a_v-i_v(r)$ by the valuation of $i_v(D)$. The nonzero condition on $D$ gives $i_v(D)\ne0$ via `levelaf_algebraMap_ne_zero`, so multiplying by $D^{-1}$ yields a component in $O_v$. Hence all components of $y$ are integral.

Finally, the equation $a=\iota(r)+\iota(D)y$ is verified in $A_F^{\mathrm{fin}}$. The proof uses that the map $\mathcal O_F\to F$ is injective, so the image of $D$ in $F$ is nonzero. Rewriting $\iota(D)$ through $F$, multiplying by the inverse of this image, cancelling, and simplifying gives the required identity. This establishes `Formalism.UG.CS.IntAdApprox`.
