---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/RamifiedLatticeOperatorIdentity.lean"
declarations: ["Formalism.LogVandermondeBounds.product_first_zeroth_parts.up_down_operators_adjoint", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.down_up_composition_formula", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.up_down_composition_formula", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.ramified_lattice_operator_identity"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d65f7f71fef53cc695535766c15a32159a5feb703f53fdf980c7ec8cfa432809", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 30, "undecided": 0, "verified": 4, "wrong": 26}
---

# Setting

The module is in the namespace `Formalism.LogVandermondeBounds.product_first_zeroth_parts` and opens `Finset`. It uses the reference declarations `pair`, `opU`, `opD`, `diaP`, `diaV`, `nmP`, `nmV`, `trV`, `trP`, `AdjointReformulated`, `DualCompositionReformulated`, `CompositionWithDual`, and `UnitsSumZero` from the same namespace.

The section `SlopeTestRemainingChoices` has ambient variables: $k$ is a type in an arbitrary universe with `Field k`, `Fintype k`, and `DecidableEq k`; $r:\mathbb N$; and $R$ is a type in an arbitrary universe with `CommRing R`. Each declaration uses only the subset of these assumptions that occurs in its statement. In particular, the `pair` lemmas before `opU_eq_opD` and the coordinate lemma `exists_coord_ne_zero` only need $k$ to be a field. The definitions `pairL`, `pairTwoLinear` and their application lemmas also only need $k$ to be a field.

The closed theorems D26, D27, D28, and D30 prove the reference propositions `AdjointReformulated`, `DualCompositionReformulated`, `CompositionWithDual`, and `UnitsSumZero`. Those propositions quantify over small types $k,R:\mathrm{Type}$ (universe $0$) and include their own finiteness, decidable-equality, and commutative-ring assumptions. D29 restates the ambient variables explicitly and is universe-polymorphic.

All sums are finite sums. `univ` denotes the finite universal set, $k^\times$ the unit group of $k$, and $\bullet$ the scalar action on functions. No global `noncomputable` command is used; classical logic is invoked locally in the proof of `trV_eq_zero`.

---

## D1. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_comm`

For a field $k$, a natural $r$, and $f,x:\mathrm{Fin}(r)\to k$,

$$
\operatorname{pair}(f,x)=\operatorname{pair}(x,f).
$$

The proof unfolds `pair` and applies commutativity of multiplication in each summand.

## D2. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_smul_left`

For a field $k$, $c:k$, $r:\mathbb N$, and $f,x:\mathrm{Fin}(r)\to k$,

$$
\operatorname{pair}(c\bullet f,x)=c\,\operatorname{pair}(f,x).
$$

The proof unfolds `pair`, pulls the scalar $c$ out of the finite sum, and uses associativity of multiplication.

## D3. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_smul_right`

For a field $k$, $c:k$, $r:\mathbb N$, and $f,x:\mathrm{Fin}(r)\to k$,

$$
\operatorname{pair}(f,c\bullet x)=c\,\operatorname{pair}(f,x).
$$

The proof uses D1 to move `pair`, then D2, then D1 again.

## D4. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_zero_right`

For a field $k$, $r:\mathbb N$, and $f:\mathrm{Fin}(r)\to k$,

$$
\operatorname{pair}(f,0)=0.
$$

The proof unfolds `pair`; every summand has a zero factor.

## D5. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_add_left`

For a field $k$, $r:\mathbb N$, and $f,g,x:\mathrm{Fin}(r)\to k$,

$$
\operatorname{pair}(f+g,x)=\operatorname{pair}(f,x)+\operatorname{pair}(g,x).
$$

The proof unfolds `pair`, uses distributivity in each coordinate, and uses additivity of finite sums.

## D6. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair_single_left`

For a field $k$, $r:\mathbb N$, $i:\mathrm{Fin}(r)$, $t:k$, and $x:\mathrm{Fin}(r)\to k$,

$$
\operatorname{pair}(\mathrm{single}_i(t),x)=t\,x_i.
$$

The proof evaluates the sum by isolating the $i$-th term; all other terms vanish.

## D7. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.ne_zero_of_pair_eq_one`

For a field $k$, $r:\mathbb N$, and $f,x:\mathrm{Fin}(r)\to k$, if

$$
\operatorname{pair}(f,x)=1,
$$

then $x\ne 0$. The proof assumes $x=0$, applies D4 to get $\operatorname{pair}(f,0)=0$, and contradicts $0\ne 1$.

## D8. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.opU_eq_opD`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, $R$ a commutative ring, and $\psi:(\mathrm{Fin}(r)\to k)\to R$. Then as functions

$$
\operatorname{opU}\psi=\operatorname{opD}\psi.
$$

The proof extends to an arbitrary argument $f$, unfolds both operators, and shows the two filtered sums have the same filter using D1, since $\operatorname{pair}(f,x)=1$ is equivalent to $\operatorname{pair}(x,f)=1$.

## D9. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmP_eq_nmV`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, $R$ a commutative ring, and $\phi:(\mathrm{Fin}(r)\to k)\to R$. Then as functions

$$
\operatorname{nmP}\phi=\operatorname{nmV}\phi.
$$

The proof extends to $f$, unfolds both definitions, and reindexes the sum over $k^\times$ by the inverse map $c\mapsto c^{-1}$.

## D10. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.comm_U`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, $R$ a commutative ring, $c:k^\times$, and $\psi:(\mathrm{Fin}(r)\to k)\to R$. Then as functions

$$
\operatorname{opU}(\operatorname{diaV}_c\psi)
=
\operatorname{diaP}_c(\operatorname{opU}\psi).
$$

The proof extends to $f$ and changes variables by the bijection $x\mapsto c^{-1}\bullet x$, with inverse $y\mapsto c\bullet y$. The condition $\operatorname{pair}(f,x)=1$ is transformed using D2 and D3 and the identities $c^{-1}c=1$ and $cc^{-1}=1$.

## D11. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.comm_U_apply`

With the same assumptions as D10, for every $f:\mathrm{Fin}(r)\to k$,

$$
\operatorname{opU}(\operatorname{diaV}_c\psi)(f)
=
\operatorname{diaP}_c(\operatorname{opU}\psi)(f).
$$

This is the pointwise version of D10, obtained by applying D10 to $f$.

## D12. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmP_opU`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, $R$ a commutative ring, $\psi:(\mathrm{Fin}(r)\to k)\to R$, and $f:\mathrm{Fin}(r)\to k$. Then

$$
\operatorname{nmP}(\operatorname{opU}\psi)(f)
=
\sum_{\substack{x:\mathrm{Fin}(r)\to k\\ \operatorname{pair}(f,x)=1}}
\operatorname{nmV}\psi(x).
$$

The proof unfolds `nmP`, rewrites each $\operatorname{diaP}_c(\operatorname{opU}\psi)(f)$ using D11, unfolds `opU` and `nmV`, and interchanges the two finite sums.

## D13. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.exists_coord_ne_zero`

For a field $k$, $r:\mathbb N$, and $x:\mathrm{Fin}(r)\to k$, if $x\ne 0$, then there exists $i:\mathrm{Fin}(r)$ with $x_i\ne 0$. The proof argues by contradiction: if every coordinate is zero, then $x$ is the zero function.

## D14. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmV_eq_image`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, $R$ a commutative ring, $\psi:(\mathrm{Fin}(r)\to k)\to R$, and $x:\mathrm{Fin}(r)\to k$ with $x\ne 0$. Then

$$
\operatorname{nmV}\psi(x)
=
\sum_{y\in \operatorname{im}\bigl(c:k^\times\mapsto (c^{-1}:k)\bullet x\bigr)}
\psi(y).
$$

The proof chooses a nonzero coordinate of $x$ using D13. It unfolds `nmV` and applies the finite-sum image formula. The map $c\mapsto c^{-1}\bullet x$ is injective on $k^\times$, because equality at the chosen nonzero coordinate gives equality of the scalars $c^{-1}$ and $d^{-1}$, hence $c=d$.

## D15. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.mem_image_orbit`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, and $x,y:\mathrm{Fin}(r)\to k$. Then

$$
y\in \operatorname{im}\bigl(c:k^\times\mapsto (c^{-1}:k)\bullet x\bigr)
\iff
\exists u:k^\times,\ u\bullet x=y.
$$

The proof unfolds membership in the image. One direction uses $u=c^{-1}$; the other uses $c=u^{-1}$.

## D16. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.mem_image_line`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, and $x:\mathrm{Fin}(r)\to k$ with $x\ne 0$. For $y:\mathrm{Fin}(r)\to k$,

$$
y\in \operatorname{im}\bigl(c:k^\times\mapsto (c^{-1}:k)\bullet x\bigr)
\iff
y\ne 0\ \text{and}\ \exists c:k,\ y=c\bullet x.
$$

The proof uses D15. If $y=u\bullet x$ with $u$ a unit, then $y\ne 0$ because $x\ne 0$ and $u$ is invertible. Conversely, if $y=c\bullet x$ and $y\ne 0$, then $c\ne 0$, so $c$ is a unit.

## D17. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.trV_eq_zero`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, $R$ a commutative ring, and $\psi:(\mathrm{Fin}(r)\to k)\to R$. If

$$
\forall y,\quad y\ne 0\implies \operatorname{nmV}\psi(y)=0,
$$

then

$$
\operatorname{trV}\psi=0.
$$

The proof uses classical logic and decomposes the sum defining `trV` over the orbit quotient of $k^\times$ acting on nonzero functions. For each orbit representative $x_0$, the fiber over its orbit is exactly the image $\{(c^{-1}:k)\bullet x_0:c\in k^\times\}$, by D15. The sum over that fiber is $\operatorname{nmV}\psi(x_0)$, by D14, and this is zero by hypothesis. Hence every fiber contributes zero.

## D18. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.card_fiber_mul`

Let $k$ be a finite field, $r:\mathbb N$, and $W$ an additive commutative group with finite type and decidable equality. Let

$$
L:(\mathrm{Fin}(r)\to k)\to_+ W
$$

be a surjective additive homomorphism, and let $w:W$. Then

$$
\left|\{f:\mathrm{Fin}(r)\to k\mid L(f)=w\}\right|\cdot |W|
=
|k|^r.
$$

The proof first shows all fibers of $L$ have the same cardinality: if $L(f_0)=w$, translation $f\mapsto f-f_0$ gives a bijection between the fiber over $w$ and the fiber over $0$. It then partitions the whole domain $(\mathrm{Fin}(r)\to k)$ into the fibers of $L$ and sums their cardinalities. The total number of functions is $|k|^r$, and there are $|W|$ nonempty fibers because $L$ is surjective.

## D19. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pairL`

For a field $k$ and $r:\mathbb N$, the explicit parameter is $x:\mathrm{Fin}(r)\to k$. The definition produces an additive monoid homomorphism

$$
\operatorname{pairL}(x):(\mathrm{Fin}(r)\to k)\to_+ k.
$$

Its underlying function is $f\mapsto \operatorname{pair}(f,x)$. The zero-map property is that $\operatorname{pair}(0,x)=0$, and additivity is that $\operatorname{pair}(f+g,x)=\operatorname{pair}(f,x)+\operatorname{pair}(g,x)$, using D5.

## D20. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pairL_apply`

For a field $k$, $r:\mathbb N$, and $x,f:\mathrm{Fin}(r)\to k$,

$$
\operatorname{pairL}(x)(f)=\operatorname{pair}(f,x).
$$

This is the definitional evaluation of D19.

## D21. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pairTwoLinear`

For a field $k$ and $r:\mathbb N$, the explicit parameters are $x,y:\mathrm{Fin}(r)\to k$. The definition produces an additive monoid homomorphism

$$
\operatorname{pairTwoLinear}(x,y):(\mathrm{Fin}(r)\to k)\to_+ (k\times k).
$$

Its underlying function is

$$
f\mapsto (\operatorname{pair}(f,x),\operatorname{pair}(f,y)).
$$

The zero and addition properties follow from D4 and D5.

## D22. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pairTwoLinear_apply`

For a field $k$, $r:\mathbb N$, and $x,y,f:\mathrm{Fin}(r)\to k$,

$$
\operatorname{pairTwoLinear}(x,y)(f)
=
(\operatorname{pair}(f,x),\operatorname{pair}(f,y)).
$$

This is the definitional evaluation of D21.

## D23. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.count1`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, $x:\mathrm{Fin}(r)\to k$ with $x\ne 0$, and $a:k$. Then

$$
\left|\{f:\mathrm{Fin}(r)\to k\mid \operatorname{pair}(f,x)=a\}\right|
=
|k|^{r-1}.
$$

The proof chooses a nonzero coordinate $x_i$ using D13. For every $a:k$, the homomorphism `pairL x` is surjective: a preimage is the single-coordinate function supported at $i$ with value $a/x_i$, by D6. Applying D18 to `pairL x` with $W=k$ gives

$$
\left|\{f\mid \operatorname{pair}(f,x)=a\}\right|\cdot |k|
=
|k|^r.
$$

Since $|k|>0$, cancellation yields $|k|^{r-1}$. The existence of $i$ also gives $r>0$, so $(r-1)+1=r$.

## D24. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.count2`

Let $k$ be a finite field with decidable equality, $2\le r$, and $x,y:\mathrm{Fin}(r)\to k$. Assume $x\ne 0$ and that $y$ is not a scalar multiple of $x$, i.e.

$$
\forall c:k,\quad y\ne c\bullet x.
$$

For $a,b:k$,

$$
\left|\{f:\mathrm{Fin}(r)\to k\mid
\operatorname{pair}(f,x)=a\ \text{and}\ \operatorname{pair}(f,y)=b\}\right|
=
|k|^{r-2}.
$$

The proof first shows that some determinant $x_i y_j-x_j y_i$ is nonzero; otherwise $y$ would be a scalar multiple of $x$. Using such $i,j$, the map `pairTwoLinear x y` is surjective: the two linear equations

$$
\operatorname{pair}(f,x)=a,\qquad \operatorname{pair}(f,y)=b
$$

are solved by a linear combination of the single-coordinate functions at $i$ and $j$, divided by the nonzero determinant. Applying D18 to `pairTwoLinear x y` with $W=k\times k$ gives

$$
\left|\{f\mid \operatorname{pair}(f,x)=a\land \operatorname{pair}(f,y)=b\}\right|\cdot |k|^2
=
|k|^r.
$$

Cancelling $|k|^2>0$ yields $|k|^{r-2}$.

## D25. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.DU_formula`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, $R$ a commutative ring, $2\le r$, $\psi:(\mathrm{Fin}(r)\to k)\to R$, $x:\mathrm{Fin}(r)\to k$, and $x\ne 0$. Write $N=|k|$, coerced to $R$. Then

$$
\operatorname{opD}(\operatorname{opU}\psi)(x)
=
N^{r-1}\psi(x)
-
N^{r-2}\operatorname{nmV}\psi(x)
+
N^{r-2}\operatorname{trV}\psi.
$$

The proof expands $\operatorname{opD}(\operatorname{opU}\psi)(x)$ as a double sum over $y$ and $f$ with

$$
\operatorname{pair}(f,x)=1,\qquad \operatorname{pair}(f,y)=1.
$$

For fixed $y$, the coefficient of $\psi(y)$ is the number of such $f$.
If $y=x$, this number is $N^{r-1}$ by D23.
If $y$ is not on the line $k\bullet x$, this number is $N^{r-2}$ by D24.
If $y=c\bullet x$ with $c\ne 1$, no $f$ satisfies both conditions, because the second condition would force $c=1$. Thus the sum becomes

$$
N^{r-1}\psi(x)+N^{r-2}\sum_{\substack{y\\ y\notin k\bullet x}}\psi(y).
$$

Using D16, the sum defining `trV` is split into the line $k\bullet x$ and its complement. The line sum is $\operatorname{nmV}\psi(x)$ by D14. Therefore the complement sum is $\operatorname{trV}\psi-\operatorname{nmV}\psi(x)$, and substitution gives the stated formula.

## D26. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.up_down_operators_adjoint`

The theorem has no explicit parameters. Its conclusion is exactly the reference proposition `AdjointReformulated`: for every finite field $k$ with decidable equality, natural $r$, commutative ring $R$, and $\psi,\phi:(\mathrm{Fin}(r)\to k)\to R$,

$$
\sum_f \operatorname{opU}\psi(f)\,\phi(f)
=
\sum_x \psi(x)\,\operatorname{opD}\phi(x).
$$

The proof unfolds `opU` and `opD`, rewrites the filtered sums, interchanges the two finite sums, and for each pair $(x,f)$ compares the condition $\operatorname{pair}(f,x)=1$ on both sides; the two sides differ only by commutativity of multiplication in $R$.

## D27. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.down_up_composition_formula`

The theorem has no explicit parameters. Its conclusion is exactly the reference proposition `DualCompositionReformulated`: for every finite field $k$ with decidable equality, natural $r$, commutative ring $R$, if $2\le r$, then for every $\psi:(\mathrm{Fin}(r)\to k)\to R$ and every nonzero $x:\mathrm{Fin}(r)\to k$,

$$
\operatorname{opD}(\operatorname{opU}\psi)(x)
=
N^{r-1}\psi(x)-N^{r-2}\operatorname{nmV}\psi(x)+N^{r-2}\operatorname{trV}\psi,
$$

where $N=|k|$ coerced to $R$. The proof is a direct application of D25.

## D28. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.up_down_composition_formula`

The theorem has no explicit parameters. Its conclusion is exactly the reference proposition `CompositionWithDual`: for every finite field $k$ with decidable equality, natural $r$, commutative ring $R$, if $2\le r$, then for every $\phi:(\mathrm{Fin}(r)\to k)\to R$ and every nonzero $f:\mathrm{Fin}(r)\to k$,

$$
\operatorname{opU}(\operatorname{opD}\phi)(f)
=
N^{r-1}\phi(f)-N^{r-2}\operatorname{nmP}\phi(f)+N^{r-2}\operatorname{trP}\phi,
$$

where $N=|k|$ coerced to $R$. The proof rewrites $\operatorname{opD}\phi$ as $\operatorname{opU}\phi$ using D8, rewrites $\operatorname{opU}(\operatorname{opU}\phi)$ as $\operatorname{opD}(\operatorname{opU}\phi)$ using D8, and rewrites `nmP` to `nmV` using D9. Then it applies D25. The expressions `trP` and `trV` have the same defining formula, so they match definitionally.

## D29. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.ram_V`

Let $k$ be a finite field with decidable equality, $r:\mathbb N$, $R$ a commutative ring, $\psi:(\mathrm{Fin}(r)\to k)\to R$, and assume

$$
\forall y,\quad y\ne 0\implies \operatorname{nmV}\psi(y)=0.
$$

Then the following three statements hold:
1. $\forall f:\mathrm{Fin}(r)\to k,\ \operatorname{nmP}(\operatorname{opU}\psi)(f)=0$.
2. $\operatorname{trV}\psi=0$.
3. If $2\le r$, then for every nonzero $x:\mathrm{Fin}(r)\to k$,

$$
\operatorname{opD}(\operatorname{opU}\psi)(x)
=
N^{r-1}\psi(x),
$$

where $N=|k|$ coerced to $R$.

The proof first obtains $\operatorname{trV}\psi=0$ from D17. For the first statement, it rewrites $\operatorname{nmP}(\operatorname{opU}\psi)(f)$ using D12 as a sum over $x$ with $\operatorname{pair}(f,x)=1$ of $\operatorname{nmV}\psi(x)$. Each such $x$ is nonzero by D7, so every summand is zero by the hypothesis. For the third statement, it applies D25 and then uses the hypothesis at $x$ and the already established $\operatorname{trV}\psi=0$; the remaining terms simplify to $N^{r-1}\psi(x)$.

## D30. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.ramified_lattice_operator_identity`

The theorem has no explicit parameters. Its conclusion is exactly the reference proposition `UnitsSumZero`. The proof introduces the quantified finite field $k$, natural $r$, and commutative ring $R$. The first part of `UnitsSumZero` is exactly D29. For the second part, assume $\phi:(\mathrm{Fin}(r)\to k)\to R$ satisfies

$$
\forall f,\quad f\ne 0\implies \operatorname{nmP}\phi(f)=0.
$$

Using D9, this gives

$$
\forall y,\quad y\ne 0\implies \operatorname{nmV}\phi(y)=0.
$$

Apply D29 to $\phi$. The first conclusion of D29 gives $\operatorname{nmP}(\operatorname{opU}\phi)(f)=0$ for all $f$; rewriting with D9 and D8 gives $\operatorname{nmV}(\operatorname{opD}\phi)(x)=0$ for all $x$. The second conclusion gives $\operatorname{trV}\phi=0$, hence also $\operatorname{trP}\phi=0$ because `trP` and `trV` have the same defining formula. The third conclusion of D29 gives, for $2\le r$ and nonzero $f$,

$$
\operatorname{opD}(\operatorname{opU}\phi)(f)=N^{r-1}\phi(f).
$$

Rewriting the left side using D8 gives

$$
\operatorname{opU}(\operatorname{opD}\phi)(f)=N^{r-1}\phi(f).
$$

These are precisely the three assertions required for the second part of `UnitsSumZero`.
