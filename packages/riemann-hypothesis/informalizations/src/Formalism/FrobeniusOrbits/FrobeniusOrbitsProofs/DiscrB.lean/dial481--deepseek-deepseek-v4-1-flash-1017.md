---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/DiscrB.lean"
declarations: ["Formalism.FrobeniusOrbits.DiscrB.isCoprime_odd_two_pow", "Formalism.FrobeniusOrbits.DiscrB.adjoin_eq_top_of_map", "Formalism.FrobeniusOrbits.DiscrB.exp_E", "Formalism.FrobeniusOrbits.DiscrB.exp_F", "Formalism.FrobeniusOrbits.DiscrB.odd_of_mod", "Formalism.FrobeniusOrbits.DiscrB.bE_sq", "Formalism.FrobeniusOrbits.DiscrB.discr_hostE", "Formalism.FrobeniusOrbits.DiscrB.discr_hostF", "Formalism.FrobeniusOrbits.DiscrB.rdE", "Formalism.FrobeniusOrbits.DiscrB.rdF", "Formalism.FrobeniusOrbits.DiscrB.sqF", "Formalism.FrobeniusOrbits.hostDiscr_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4e70fa92b9f5f46aa487fafab1682be283f3a3c3ee8510a583a6d9cd074cbefc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 0, "verified": 12, "wrong": 0}
---

# Setting

The module is a noncomputable section. Its main namespace is `Formalism.FrobeniusOrbits.DiscrB`; inside it the code opens `NumberField`, `IntermediateField`, `NumberField.InfinitePlace`, `Formalism.FrobeniusOrbits`, and `Formalism.TwoAdicCyclotomicDecomposition`. Throughout that namespace there is an ambient type $L$ lying in `Type` (the universe $\mathrm{Type}_0$, not an arbitrary universe), equipped with `[Field L]` and `[NumberField L]`. Later in the namespace there are implicit natural variables $e,q,d$ and elements $\zeta,a,b:L$. The theorem D12 is stated after leaving this namespace, inside `Formalism.FrobeniusOrbits`, with `Formalism.TwoAdicCyclotomicDecomposition` open. The names `hostE`, `hostF`, `aE`, `bE`, `thE`, `F1`, `HostHyp`, `IsLayer`, `DiscrMaximalRealCyclotomic`, and `HostDiscr` are used as in the reference material. The additional field $K$ in D2 also lies in `Type`.

## D1. `Formalism.FrobeniusOrbits.DiscrB.isCoprime_odd_two_pow`

Let $m\in\mathbb Z$ be implicit and assume $m$ is odd. For every natural number $k$, the integers $m$ and $2^k$ are coprime:

$$
\operatorname{IsCoprime}(m,2^k).
$$

The proof writes $m=2j+1$. The Bezout identity

$$
1\cdot m+(-j)\cdot 2=1
$$

shows that $m$ and $2$ are coprime, and the closure of coprimality under taking powers on the right (`IsCoprime.pow_right`) gives coprimality of $m$ and $2^k$.

## D2. `Formalism.FrobeniusOrbits.DiscrB.adjoin_eq_top_of_map`

Let $K$ be a field in `Type` with a $\mathbb Q$-algebra structure. Let

$$
\iota:K\to L
$$

be a $\mathbb Q$-algebra homomorphism, let $S\subseteq K$, let $T$ be an intermediate field of $L/\mathbb Q$, and assume

$$
\operatorname{adjoin}_{\mathbb Q}(\iota(S))=T
$$

inside $L$, and

$$
\iota(x)\in T\qquad\text{for all }x\in K.
$$

Then

$$
\operatorname{adjoin}_{\mathbb Q}(S)=\top
$$

inside the lattice of intermediate fields of $K/\mathbb Q$.

For the proof, take $x$ in the top intermediate field. Using the standard identity

$$
\operatorname{adjoin}_{\mathbb Q}(\iota(S))
  = \bigl(\operatorname{adjoin}_{\mathbb Q}(S)\bigr)\text{ mapped by }\iota,
$$

and the hypothesis $\operatorname{adjoin}_{\mathbb Q}(\iota(S))=T$, the element $\iota(x)$ lies in the image under $\iota$ of $\operatorname{adjoin}_{\mathbb Q}(S)$. Thus there is $y\in\operatorname{adjoin}_{\mathbb Q}(S)$ with $\iota(y)=\iota(x)$. Injectivity of the underlying ring homomorphism $\iota$ gives $y=x$, so $x\in\operatorname{adjoin}_{\mathbb Q}(S)$.

## D3. `Formalism.FrobeniusOrbits.DiscrB.exp_E`

For every natural number $e$,

$$
(2^e(e+1)-1)\cdot 4 = 2^{e+2}(e+1)-4
$$

as a natural-number equality. The proof rewrites the left side using distributivity of natural subtraction and multiplication, and then uses the identity

$$
2^{e+2}(e+1)=2^e(e+1)\cdot 4.
$$

## D4. `Formalism.FrobeniusOrbits.DiscrB.exp_F`

For every natural number $e$,

$$
(2^e(e+1)-1)\cdot 2 = 2^{e+1}(e+1)-2
$$

as a natural-number equality. The proof is the same as for D3, with the identity

$$
2^{e+1}(e+1)=2^e(e+1)\cdot 2.
$$

## D5. `Formalism.FrobeniusOrbits.DiscrB.odd_of_mod`

Let $q$ be an implicit natural number and assume

$$
q\bmod 2=1.
$$

Then the integer $q$ is odd:

$$
\operatorname{Odd}(q:\mathbb Z).
$$

The proof uses the division algorithm in the form $q=2(q/2)+1$, so the integer $(q/2:\mathbb N)$ cast to $\mathbb Z$ witnesses oddness.

## D6. `Formalism.FrobeniusOrbits.DiscrB.bE_sq`

Assume

$$
\operatorname{IsLayer}(e+2,q,d,\zeta,a,b).
$$

Then, inside the field $E=\operatorname{hostE}\zeta a b$,

$$
\operatorname{bE}\zeta a b^{\,2} = -(d:E).
$$

The proof applies injectivity of the subtype map $E\to L$: the desired equality becomes $b^2=-d$ in $L$, which is exactly the third conjunct in the definition of `IsLayer`.

## D7. `Formalism.FrobeniusOrbits.DiscrB.discr_hostE`

Let $e,q,d:\mathbb N$, $\zeta,a,b:L$. Assume:

- $h_1:\operatorname{DiscrMaximalRealCyclotomic}$,
- $h_H:\operatorname{HostHyp}(q,d)$,
- $h:\operatorname{IsLayer}(e+2,q,d,\zeta,a,b)$.

Then

$$
\operatorname{discr}(\operatorname{hostE}\zeta a b)
=
2^{\,2^{e+2}(e+1)-4}
\cdot
\bigl((q d:\mathbb N):\mathbb Z\bigr)^{\,2^{e+1}}.
$$

Proof outline. Put $E=\operatorname{hostE}\zeta a b$. From $h_H$ one gets that $q,d$ are prime, $q\equiv3\pmod 8$, $d\equiv7\pmod{16}$, and in particular $q\ne d$. Let

$$
K_1=\mathbb Q(aE,bE)\subseteq E,\qquad
K_2=\mathbb Q(\operatorname{thE})=\mathbb Q(\zeta+\zeta^{-1})\subseteq E.
$$

The pair $(aE,bE)$, viewed in $K_1$, satisfies the multiquadratic condition `Formalism.Q3.IsMQ` with radicands $-q,-d$: this uses `Formalism.FrobeniusOrbits.ConjReal.aE_sq` for $aE^2=-q$, D6 for $bE^2=-d$, and `Formalism.HF.P.adjoin_top_of_lift` to identify the adjoin of the pair with $K_1$. Since $q,d$ are prime and both are $3\pmod4$, the specialization of `Formalism.HF.Final.mqDiscr` to $m=2$ gives

$$
\operatorname{discr}(K_1)=q^2d^2.
$$

The same multiquadratic data gives via `Formalism.Q3.mqGalois` that $K_1/\mathbb Q$ is Galois.

Let $\iota:E\to L$ be the inclusion. The image of $K_2$ under $\iota$ is $F1(\zeta)=\mathbb Q(\zeta+\zeta^{-1})$. Hence, by invariance of discriminant under $\mathbb Q$-algebra equivalence and by $h_1$,

$$
\operatorname{discr}(K_2)=2^{\,2^e(e+1)-1},
$$

and by `Formalism.FrobeniusOrbits.RealCyclotomicSubfield.finrank_real_subfield`,

$$
[K_2:\mathbb Q]=2^e.
$$

Using D1 together with D5, the discriminants of $K_1$ and $K_2$ are coprime. Therefore `linearDisjoint_of_isGalois_isCoprime_discr` gives linear disjointness of $K_1$ and $K_2$.

The compositum $K_1K_2$ equals $E$: apply D2 to the inclusion $\iota:E\to L$ with the generating set $\{aE,bE,\operatorname{thE}\}$ and target $\mathbb Q(\zeta+\zeta^{-1},a,b)$, using `Formalism.FrobeniusOrbits.Galois.hostE_eq_adjoin` to identify that target with $E$. From the finrank formula for linearly disjoint composita, `finrank_cmField` giving $[E:\mathbb Q]=2^{e+2}$, and $[K_2:\mathbb Q]=2^e$, one obtains

$$
[K_1:\mathbb Q]=4.
$$

Next, `natAbs_discr_eq_natAbs_discr_pow_mul_natAbs_discr_pow` applied to the linearly disjoint compositum $K_1K_2=E$, together with `isCoprime_differentIdeal_of_isCoprime_discr`, gives

$$
|\operatorname{discr}(E)|
=
|\operatorname{discr}(K_1)|^{[K_2:\mathbb Q]}
\cdot
|\operatorname{discr}(K_2)|^{[K_1:\mathbb Q]}.
$$

Since $aE^2=-q$ with $q>0$, `Formalism.HF.P.nrRealPlaces_zero` shows that $E$ has no real places. The identity `card_add_two_mul_card_eq_rank` and $[E:\mathbb Q]=2^{e+2}$ then give

$$
\text{number of complex places of }E=2^{e+1}.
$$

Thus `sign_discr` gives $\operatorname{sign}(\operatorname{discr}(E))=1$, because $2^{e+1}$ is even. Writing the discriminant as sign times absolute value, substituting the two discriminant formulas, and simplifying with D3 gives the stated formula.

## D8. `Formalism.FrobeniusOrbits.DiscrB.discr_hostF`

Let $e,q,d:\mathbb N$, $\zeta,a,b:L$. Assume:

- $h_1:\operatorname{DiscrMaximalRealCyclotomic}$,
- $h_H:\operatorname{HostHyp}(q,d)$,
- $h:\operatorname{IsLayer}(e+2,q,d,\zeta,a,b)$.

Then

$$
\operatorname{discr}(\operatorname{hostF}\zeta a b)
=
2^{\,2^{e+1}(e+1)-2}
\cdot
\bigl((q d:\mathbb N):\mathbb Z\bigr)^{\,2^e}.
$$

Proof outline. Put $F=\operatorname{hostF}\zeta a b$. From `Formalism.FrobeniusOrbits.mem_hostF_iff_adjoin`, the elements $aE\cdot bE$ and $\operatorname{thE}$ belong to $F$. Let

$$
M_1=\mathbb Q(aE\cdot bE)\subseteq F,\qquad
M_2=\mathbb Q(\operatorname{thE})\subseteq F.
$$

The generator of $M_1$ has square $qd$: this uses $aE^2=-q$ and D6. The adjoin of this generator is top in $M_1$ by `Formalism.HF.P.adjoin_top_of_lift`. The integer $qd$ is squarefree, because $q,d$ are distinct primes, and $qd\equiv1\pmod4$, because $q\equiv3\pmod8$ and $d\equiv7\pmod{16}$. Hence the specialization of `Formalism.HF.Final.quadDiscr` gives

$$
\operatorname{discr}(M_1)=qd.
$$

The proof also records from `Formalism.Q3.mqGalois` that $M_1/\mathbb Q$ is Galois.

Let $\iota:F\to L$ be the inclusion. The image of $M_2$ under $\iota$ is $F1(\zeta)=\mathbb Q(\zeta+\zeta^{-1})$. By invariance of discriminant under $\mathbb Q$-algebra equivalence and by $h_1$,

$$
\operatorname{discr}(M_2)=2^{\,2^e(e+1)-1},
$$

and by `Formalism.FrobeniusOrbits.RealCyclotomicSubfield.finrank_real_subfield`,

$$
[M_2:\mathbb Q]=2^e.
$$

Using D1 together with D5, the discriminants of $M_1$ and $M_2$ are coprime. Therefore `linearDisjoint_of_isGalois_isCoprime_discr` gives linear disjointness of $M_1$ and $M_2$.

The compositum $M_1M_2$ equals $F$: apply D2 to the inclusion $\iota:F\to L$ with the generating set $\{aE\cdot bE,\operatorname{thE}\}$ and target $\mathbb Q(ab,\zeta+\zeta^{-1})$, using `Formalism.FrobeniusOrbits.mem_hostF_iff_adjoin` to identify that target with $F$. From the finrank formula for linearly disjoint composita, `finrank_hostF` giving $[F:\mathbb Q]=2^{e+1}$, and $[M_2:\mathbb Q]=2^e$, one obtains

$$
[M_1:\mathbb Q]=2.
$$

Then `natAbs_discr_eq_natAbs_discr_pow_mul_natAbs_discr_pow` and `isCoprime_differentIdeal_of_isCoprime_discr` give

$$
|\operatorname{discr}(F)|
=
|\operatorname{discr}(M_1)|^{[M_2:\mathbb Q]}
\cdot
|\operatorname{discr}(M_2)|^{[M_1:\mathbb Q]}.
$$

The field $F$ is totally real, so `IsTotallyReal.nrComplexPlaces_eq_zero` and `sign_discr` give $\operatorname{sign}(\operatorname{discr}(F))=1$. Writing the discriminant as sign times absolute value, substituting the two discriminant formulas, and simplifying with D4 gives the stated formula.

## D9. `Formalism.FrobeniusOrbits.DiscrB.rdE`

For natural numbers $e,q,d$ with $0<q$ and $0<d$,

$$
\left|
\left(
2^{\,2^{e+2}(e+1)-4}
\bigl((qd:\mathbb N):\mathbb Z\bigr)^{\,2^{e+1}}
:\mathbb Z
\right)
\right|_{\mathbb R}^{\,1/2^{e+2}}
=
2^{\,e+1-2^{-e}}
\sqrt{qd},
$$

where the integer expression is first cast to $\mathbb R$, absolute value is taken in $\mathbb R$, and the exponent is the real number $1/(2^{e+2})$.

Proof outline. Put $X=(q:\mathbb R)d\ge0$ and note $4\le 2^{e+2}(e+1)$. The integer expression is nonnegative, so the absolute value may be removed. Rewrite the real powers using `Real.mul_rpow`, `Real.rpow_natCast`, `Real.rpow_mul`, and `Real.sqrt_eq_rpow`. The equality reduces to two exponent computations. The first uses the natural subtraction bound $4\le 2^{e+2}(e+1)$, then `Real.rpow_neg`, and a field simplification; the second uses $(qd)^{2^{e+1}/2^{e+2}}=(qd)^{1/2}=\sqrt{qd}$.

## D10. `Formalism.FrobeniusOrbits.DiscrB.rdF`

For natural numbers $e,q,d$ with $0<q$ and $0<d$,

$$
\left|
\left(
2^{\,2^{e+1}(e+1)-2}
\bigl((qd:\mathbb N):\mathbb Z\bigr)^{\,2^e}
:\mathbb Z
\right)
\right|_{\mathbb R}^{\,1/2^{e+1}}
=
2^{\,e+1-2^{-e}}
\sqrt{qd},
$$

with the same real-power conventions as in D9.

The proof is the same as for D9, using the bound $2\le 2^{e+1}(e+1)$ and the exponent identities

$$
\frac{2^{e+1}(e+1)-2}{2^{e+1}}=e+1-2^{-e},
\qquad
\frac{2^e}{2^{e+1}}=\frac12.
$$

## D11. `Formalism.FrobeniusOrbits.DiscrB.sqF`

For all natural numbers $e,q,d$,

$$
\left(
2^{\,2^{e+1}(e+1)-2}
\bigl((qd:\mathbb N):\mathbb Z\bigr)^{\,2^e}
\right)^2
=
2^{\,2^{e+2}(e+1)-4}
\bigl((qd:\mathbb N):\mathbb Z\bigr)^{\,2^{e+1}}
$$

as an equality in $\mathbb Z$.

The proof first establishes the natural-number identity

$$
2^{e+2}(e+1)-4
=
2\bigl(2^{e+1}(e+1)-2\bigr).
$$

Squaring the product doubles the exponent of $2$ and the exponent of $qd$; this identity identifies the doubled $2$-exponent with $2^{e+2}(e+1)-4$, while the squared exponent $2^e$ becomes $2^{e+1}$.

## D12. `Formalism.FrobeniusOrbits.hostDiscr_of`

Let

$$
h_1:\operatorname{DiscrMaximalRealCyclotomic}.
$$

Then the proposition

$$
\operatorname{HostDiscr}
$$

holds. In other words, for every $e,q,d:\mathbb N$ with $\operatorname{HostHyp}(q,d)$, every number field $L$ and elements $\zeta,a,b:L$ satisfying $\operatorname{IsLayer}(e+2,q,d,\zeta,a,b)$, the five clauses defining `HostDiscr` hold.

Proof outline. Fix arbitrary $e,q,d,h_H,L,\zeta,a,b,h$ as in the statement of `HostDiscr`. From $h_H$ one has $0<q$ and $0<d$. Let

$$
h_E=\operatorname{discr\_hostE}(h_1,h_H,h)
$$

be the equality of D7, and

$$
h_F=\operatorname{discr\_hostF}(h_1,h_H,h)
$$

be the equality of D8. The first two clauses of `HostDiscr` are exactly $h_E$ and $h_F$. For the third clause, rewrite $\operatorname{discr}(\operatorname{hostE}\zeta a b)$ and $\operatorname{discr}(\operatorname{hostF}\zeta a b)$ using $h_E$ and $h_F$; the required equality

$$
\operatorname{discr}(\operatorname{hostE}\zeta a b)
=
\operatorname{discr}(\operatorname{hostF}\zeta a b)^2
$$

is then D11 read in the reverse direction. For the fourth clause, rewrite the discriminant of `hostE` using $h_E$ and apply D9 with the positive numbers $q,d$. For the fifth clause, rewrite the discriminant of `hostF` using $h_F$ and apply D10 with the same positive numbers $q,d$. This produces exactly the five components required by `HostDiscr`.
