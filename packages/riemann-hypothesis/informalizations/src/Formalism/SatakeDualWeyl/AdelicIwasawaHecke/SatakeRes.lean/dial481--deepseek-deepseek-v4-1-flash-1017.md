---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SatakeRes.lean"
declarations: ["Formalism.UG.P.satake_unif_ne_zero", "Formalism.UG.P.satake_lt_one_le", "Formalism.UG.P.satake_unif_inv_not_mem", "Formalism.UG.P.satake_mem_span_iff", "Formalism.UG.P.satake_card_res", "Formalism.UG.P.satake_ordV_unif", "Formalism.UG.P.satake_ordV_one", "Formalism.UG.P.satake_two_le_qV"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "80043a7e01a8ccefc2926b42acb47784952a8c1cbf638292476d5803f44227da", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 1, "verified": 8, "wrong": 1}
---

# Setting

The module is a noncomputable section. It works in the namespace `Formalism.UG.P` and opens the namespaces `NumberField`, `IsDedekindDomain`, `IsDedekindDomain.HeightOneSpectrum`, and `Formalism.UG`.

Throughout, there is an implicit type parameter `F : Type` in the universe `Type` (not an arbitrary universe), with assumptions `[Field F]` and `[NumberField F]`, and an explicit parameter

$$
v : \operatorname{HeightOneSpectrum}(\mathcal O_F),
$$

where $\mathcal O_F$ is the ring of integers of $F$. Thus $v$ is a height-one prime of $\mathcal O_F$. The adic completion is written $v.\mathrm{adicCompletion}\,F$, and the subring of integral elements is denoted `Ov F v`. The natural number `qV F v`, the predicate `IsUnifV F v`, and the integer-valued function `ordV F v` are the objects defined in the reference material.

All declarations below live in the namespace `Formalism.UG.P`. The theorem D2 does not depend on `F` or `v`.

---

## D1. `Formalism.UG.P.satake_unif_ne_zero` (theorem)

Let $F$ be a number field, let $v$ be a height-one prime of $\mathcal O_F$, and let

$$
\varpi : v.\mathrm{adicCompletion}\,F
$$

be an implicit parameter. If

$$
\mathrm{IsUnifV}\,F\,v\,\varpi
$$

holds, then

$$
\varpi \neq 0.
$$

Proof: assume $\varpi=0$, substitute this into the hypothesis `IsUnifV`, unfold the definition of `IsUnifV`, and simplify. The left side becomes the valuation of zero, while the right side is the nonzero element corresponding to the additive integer $-1$ inside the multiplicative value group with zero; this is contradictory.

---

## D2. `Formalism.UG.P.satake_lt_one_le` (theorem)

This theorem has no dependence on $F$ or $v$. For

$$
x : \mathrm{WithZero}(\mathrm{Multiplicative}\,\mathbb Z),
$$

if $x<1$, then

$$
x \le \left((\mathrm{Multiplicative.ofAdd}(-1) : \mathrm{Multiplicative}\,\mathbb Z)
  : \mathrm{WithZero}(\mathrm{Multiplicative}\,\mathbb Z)\right).
$$

Proof: split into the two cases $x=0$ and $x$ a nonzero multiplicative element $a$. In the zero case the inequality is immediate. In the nonzero case, $x<1$ implies $a<1$. Writing $a=\mathrm{ofAdd}(b)$, this gives $b<0$, hence $b\le -1$. Therefore $a\le \mathrm{ofAdd}(-1)$, and coercing back into `WithZero` gives the desired inequality.

---

## D3. `Formalism.UG.P.satake_unif_inv_not_mem` (theorem)

Let $F$ be a number field, let $v$ be a height-one prime of $\mathcal O_F$, and let

$$
\varpi : v.\mathrm{adicCompletion}\,F
$$

be an implicit parameter. If

$$
\mathrm{IsUnifV}\,F\,v\,\varpi
$$

holds, then

$$
\varpi^{-1} \notin \mathrm{Ov}\,F\,v.
$$

Proof: the module uses the auxiliary fact that an element $x$ of the completion belongs to `Ov F v` exactly when its valuation satisfies $\mathrm{Valued.v}(x)\le 1$. Assume for contradiction that $\varpi^{-1}\in \mathrm{Ov}\,F\,v$. Then

$$
\mathrm{Valued.v}(\varpi^{-1}) \le 1.
$$

Using multiplicativity of the valuation and the defining equality of `IsUnifV`, this becomes an inequality

$$
u^{-1}\le 1
$$

in the value group `WithZero (Multiplicative ℤ)`, where $u$ is the value corresponding to additive $-1$. Translating this inequality to the additive group $\mathbb Z$ gives $1\le 0$, a contradiction.

---

## D4. `Formalism.UG.P.satake_mem_span_iff` (theorem)

Let $F$ be a number field, let $v$ be a height-one prime of $\mathcal O_F$, let

$$
\varpi : v.\mathrm{adicCompletion}\,F
$$

be an implicit parameter, and assume

$$
h_\varpi : \varpi \in \mathrm{Ov}\,F\,v,
\qquad
h : \mathrm{IsUnifV}\,F\,v\,\varpi.
$$

Let $y : \mathrm{Ov}\,F\,v$. Then

$$
y \in \mathrm{Ideal.span}\{\langle \varpi,h_\varpi\rangle\}
\iff
\mathrm{Valued.v}(y : v.\mathrm{adicCompletion}\,F) < 1.
$$

Here $\langle \varpi,h_\varpi\rangle$ denotes the element of the subring `Ov F v` whose underlying completion element is $\varpi$.

Proof: first use D1, `satake_unif_ne_zero`, to know $\varpi\neq 0$. Rewrite membership in the principal ideal using `Ideal.mem_span_singleton'`, so that membership means $y=z\varpi$ for some $z\in \mathrm{Ov}\,F\,v$.

For the forward direction, $z\in \mathrm{Ov}\,F\,v$ gives $\mathrm{Valued.v}(z)\le 1$. Multiplying by $\varpi$, whose valuation is the value corresponding to additive $-1$, gives

$$
\mathrm{Valued.v}(z\varpi)
\le 1\cdot \mathrm{Valued.v}(\varpi)
<1.
$$

For the reverse direction, assume $\mathrm{Valued.v}(y)<1$. By D2, this valuation is at most the valuation of a uniformizer, i.e. at most the value corresponding to additive $-1$. Then $y\varpi^{-1}$ has valuation at most $1$, hence belongs to `Ov F v`. Therefore $y=(y\varpi^{-1})\varpi$ lies in the principal ideal generated by $\varpi$.

---

## D5. `Formalism.UG.P.satakeIota` (def)

For a number field $F$ and a height-one prime $v$ of $\mathcal O_F$, `satakeIota v` is the ring homomorphism

$$
\mathcal O_F \longrightarrow \mathrm{Ov}\,F\,v
$$

defined as the algebra map

$$
\mathcal O_F \longrightarrow v.\mathrm{adicCompletionIntegers}\,F,
$$

with codomain regarded as the subring `Ov F v` of the adic completion. The type parameter $F$ is implicit; the height-one prime $v$ is explicit. The definition is in a noncomputable section.

---

## D6. `Formalism.UG.P.satakeIota_coe` (theorem)

Let $F$ be a number field, let $v$ be a height-one prime of $\mathcal O_F$, and let

$$
r : \mathcal O_F.
$$

Then the coercion of `satakeIota v r` to the adic completion is

$$
\bigl(\mathrm{satakeIota}\,v\,r : v.\mathrm{adicCompletion}\,F\bigr)
=
\mathrm{algebraMap}(\mathcal O_F, v.\mathrm{adicCompletion}\,F)(r).
$$

Proof: this is immediate by unfolding `satakeIota` and the coercion through `Ov F v`; the two maps agree definitionally/simplify to the same algebra-map value.

---

## D7. `Formalism.UG.P.satake_card_res` (theorem)

Let $F$ be a number field, let $v$ be a height-one prime of $\mathcal O_F$, let

$$
\varpi : v.\mathrm{adicCompletion}\,F
$$

be an implicit parameter, and assume

$$
h_\varpi : \varpi \in \mathrm{Ov}\,F\,v,
\qquad
h : \mathrm{IsUnifV}\,F\,v\,\varpi.
$$

Then

$$
\operatorname{Nat.card}
\left(
\mathrm{Ov}\,F\,v
\big/
\mathrm{Ideal.span}\{\langle \varpi,h_\varpi\rangle\}
\right)
=
qV\,F\,v.
$$

Proof: let $I$ be the principal ideal generated by the element of `Ov F v` corresponding to $\varpi$. Consider the composite ring homomorphism

$$
\varphi : \mathcal O_F \longrightarrow \mathrm{Ov}\,F\,v \longrightarrow \mathrm{Ov}\,F\,v/I,
$$

where the first map is `satakeIota v`. For $r\in v.\mathrm{asIdeal}$, the value $\varphi(r)$ is zero: by D4, this reduces to the fact that the valuation of $r$ in the completion is $<1$, which holds precisely because $r$ lies in the prime $v.\mathrm{asIdeal}$. Hence $\varphi$ factors through the residue field

$$
\mathcal O_F/v.\mathrm{asIdeal}.
$$

Let the induced map be

$$
\psi : \mathcal O_F/v.\mathrm{asIdeal}
\longrightarrow
\mathrm{Ov}\,F\,v/I.
$$

The ideal $I$ is not the whole ring: otherwise $1\in I$, but D4 would give $\mathrm{Valued.v}(1)<1$, which is false. Therefore the quotient $\mathrm{Ov}\,F\,v/I$ is nontrivial. Since $\mathcal O_F/v.\mathrm{asIdeal}$ is a field, $\psi$ is injective. It is also surjective: given any class in $\mathrm{Ov}\,F\,v/I$ represented by $x$, the reference theorem `glint_exists_approx` supplies $r\in \mathcal O_F$ such that

$$
\mathrm{Valued.v}\left(x-\mathrm{algebraMap}(\mathcal O_F, v.\mathrm{adicCompletion}\,F)(r)\right)<1.
$$

By D4, $x$ and the image of $r$ have the same class modulo $I$. Thus $\psi$ is bijective.

Consequently,

$$
\operatorname{Nat.card}(\mathrm{Ov}\,F\,v/I)
=
\operatorname{Nat.card}(\mathcal O_F/v.\mathrm{asIdeal}).
$$

Finally, unfolding `qV` and using the standard description of `Ideal.absNorm` as the cardinality of the quotient gives the claimed equality.

---

## D8. `Formalism.UG.P.satake_ordV_unif` (theorem)

Let $F$ be a number field, let $v$ be a height-one prime of $\mathcal O_F$, let

$$
\varpi : v.\mathrm{adicCompletion}\,F
$$

be an implicit parameter, and assume

$$
h : \mathrm{IsUnifV}\,F\,v\,\varpi.
$$

Then

$$
\mathrm{ordV}\,F\,v\,\varpi = 1.
$$

Proof: unfold `ordV` and `IsUnifV`. From the hypothesis, the valuation of $\varpi$ is nonzero. Therefore the zero branch in the definition of `ordV` is not used. The element obtained by removing the zero from the value of $\varpi$ is exactly the multiplicative element corresponding to additive $-1$. Applying the additive logarithm `toAdd` gives $-1$, and the definition of `ordV` applies a negative sign, yielding $1$.

---

## D9. `Formalism.UG.P.satake_ordV_one` (theorem)

Let $F$ be a number field and let $v$ be a height-one prime of $\mathcal O_F$. Then

$$
\mathrm{ordV}\,F\,v\,1 = 0.
$$

Proof: unfold `ordV`. The valuation of $1$ is $1$, which is nonzero, so the zero branch is not used. Removing the zero from the value of $1$ gives the multiplicative identity. Its additive logarithm is $0$, and the negative sign in `ordV` leaves $0$.

---

## D10. `Formalism.UG.P.satake_two_le_qV` (theorem)

Let $F$ be a number field and let $v$ be a height-one prime of $\mathcal O_F$. Then

$$
2 \le qV\,F\,v.
$$

Proof: unfold `qV`, so that $qV\,F\,v$ is the absolute norm of the ideal $v.\mathrm{asIdeal}$. This absolute norm is not $0$, because $v.\mathrm{asIdeal}$ is not the zero ideal (`v.ne_bot`). It is not $1$, because $v.\mathrm{asIdeal}$ is a prime ideal and is not the whole ring (`v.isPrime.ne_top`). A natural number that is neither $0$ nor $1$ is at least $2$, giving the claim.
