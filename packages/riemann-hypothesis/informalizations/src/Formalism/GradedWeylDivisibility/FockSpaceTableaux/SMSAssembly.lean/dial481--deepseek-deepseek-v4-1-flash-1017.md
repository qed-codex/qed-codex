---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SMSAssembly.lean"
declarations: ["Formalism.GradedWeylDivisibility.semistandard_module_assembly"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "83003dd239ebf1045b72e990d2160742ecae2aba2bc3a025577cb311ecef16a1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`. It opens the `MvPolynomial` namespace and the scoped `MonomialOrder` notation. There are no ambient variables, hypotheses, or local notation introduced for the whole module. The module contains only one declaration, a theorem; it introduces no definitions, structures, classes, or instances, so there is no noncomputability attribute to record.

The theorem has no explicit arguments: its type is the proposition `SMSAssembly`. In this module, the ring variable occurring in the propositions used below is taken in ordinary `Type` (with commutative-ring and domain hypotheses where required), rather than being quantified over an arbitrary universe.

## D1. `Formalism.GradedWeylDivisibility.semistandard_module_assembly`

The theorem states exactly `SMSAssembly`. Unfolding `SMSAssembly`, it has the following form. It assumes, in order,

1. `ColumnLexBideterminant`,
2. `ColSums`,
3. `SSYTExists`,
4. `LeadInterlaced`,

and concludes `StandardMonomialSpanDomain`.

Thus, after the four hypotheses are fixed, the conclusion says the following. For every commutative ring $B$ that is an integral domain, for every pair of natural numbers $r,n$, and for every function $\nu : \operatorname{Fin} n \to \mathbb N$, the submodule

$$
\operatorname{dualWeyl}(B,r,n,\nu)
$$

of $B[\operatorname{Fin} r \times \operatorname{Fin} n]$ is equal to the $B$-linear span of the set of all polynomials $f$ for which there exist

- a natural number $K$,
- a function $sz : \operatorname{Fin} K \to \mathbb N$,
- a proof that $sz(k)\le n$ for every $k:\operatorname{Fin}K$,
- a function assigning to each $k:\operatorname{Fin}K$ and each $p:\operatorname{Fin}(sz(k))$ an element $I(k,p):\operatorname{Fin}r$,

such that

$$
\operatorname{shapeDeg}(sz)=\nu
\quad\text{and}\quad
f=\operatorname{bideterminant}(B,sz,hsz,I).
$$

Here $hsz$ denotes the accompanying proof that each $sz(k)$ is at most $n$. In other words,

$$
\operatorname{dualWeyl}(B,r,n,\nu)
=
\operatorname{span}_{B}
\Bigl\{
f \;\Bigm|\;
\exists K, sz, hsz, I,\ 
\operatorname{shapeDeg}(sz)=\nu
\text{ and }
f=\operatorname{bideterminant}(B,sz,hsz,I)
\Bigr\}.
$$

### Proof

The proof introduces the four hypotheses in the order listed above, then introduces the domain ring $B$, the natural numbers $r,n$, and the weight $\nu$. The main goal is an equality of submodules, so the proof uses antisymmetry of inclusion.

For the inclusion

$$
\operatorname{dualWeyl}(B,r,n,\nu)
\subseteq
\operatorname{span}_{B}\{\text{bideterminants of shape }\nu\},
$$

the proof establishes an auxiliary statement by well-founded induction on the synthetic monomial-order type associated with `colLex r n`. The auxiliary statement is: for every element $d$ of that synthetic type and every $f\in\operatorname{dualWeyl}(B,r,n,\nu)$, if the `colLex` degree of $f$ maps to $d$, then $f$ lies in the stated span.

For a fixed $d$, assume the induction hypothesis for all smaller elements. Let $f\in\operatorname{dualWeyl}(B,r,n,\nu)$ with the required degree condition. If $f=0$, the conclusion follows from zero-membership in the span. Otherwise, the fact that the degree of a nonzero polynomial lies in its support gives that the `colLex` degree of $f$ is a support monomial of $f$. Applying the hypothesis `ColSums` to this monomial shows that every column sum of the degree monomial equals the corresponding value of $\nu$. Applying the hypothesis `LeadInterlaced` to $f$ and $f\neq 0$ shows that the `colLex` degree of $f$ is interlaced.

Now apply the hypothesis `SSYTExists` to the degree monomial, using the column-sum equalities and interlacing. This produces a natural number $K$, a shape function $sz$, a proof $hsz$ that its parts are at most $n$, and row-index functions $I$ such that

$$
\operatorname{shapeDeg}(sz)=\nu,
$$

each row-index function is strictly increasing, and

$$
\operatorname{bidetExp}(sz,hsz,I)
=
\operatorname{colLex.degree}(f).
$$

Next apply the hypothesis `ColumnLexBideterminant` to this data. It gives

$$
\operatorname{colLex.degree}\bigl(\operatorname{bideterminant}(B,sz,hsz,I)\bigr)
=
\operatorname{bidetExp}(sz,hsz,I)
$$

and

$$
\operatorname{colLex.leadingCoeff}\bigl(\operatorname{bideterminant}(B,sz,hsz,I)\bigr)=1.
$$

Combining the degree equality with the earlier equality shows that the bideterminant has the same `colLex` degree as $f$.

Let

$$
g=\operatorname{bideterminant}(B,sz,hsz,I).
$$

Using `bidetMem` together with the equality $\operatorname{shapeDeg}(sz)=\nu$, the proof shows that $g\in\operatorname{dualWeyl}(B,r,n,\nu)$. Also, by definition of the spanning set, $g$ lies in the span of all bideterminants of shape $\nu$, since $K,sz,hsz,I$ witness it.

Let $c$ be the `colLex` leading coefficient of $f$. The remainder

$$
f-c\,g
$$

lies in $\operatorname{dualWeyl}(B,r,n,\nu)$, because this submodule is closed under subtraction and scalar multiplication and both $f$ and $g$ lie in it. If the remainder is zero, it lies in the span by zero-membership. If it is nonzero, apply `lcassem_sub_lt` to the monomial order `colLex r n`, the polynomials $f$ and $g$, the degree equality just obtained, the equality $\operatorname{colLex.leadingCoeff}(g)=1$, and the nonzero remainder. This yields

$$
\operatorname{colLex.toSyn}\bigl(\operatorname{colLex.degree}(f-c\,g)\bigr)
<
\operatorname{colLex.toSyn}\bigl(\operatorname{colLex.degree}(f)\bigr).
$$

Thus the induction hypothesis applies to the remainder, so $f-c\,g$ lies in the span. Since $g$ also lies in the span, adding back $c\,g$ gives that $f$ lies in the span. This completes the auxiliary induction and hence the left-to-right inclusion.

For the reverse inclusion

$$
\operatorname{span}_{B}\{\text{bideterminants of shape }\nu\}
\subseteq
\operatorname{dualWeyl}(B,r,n,\nu),
$$

the proof uses `Submodule.span_le`. It suffices to check each generator. A generator has the form

$$
\operatorname{bideterminant}(B,sz,hsz,I)
$$

with $\operatorname{shapeDeg}(sz)=\nu$. Rewriting $\nu$ as $\operatorname{shapeDeg}(sz)$, the membership follows directly from `bidetMem`, which states that the bideterminant belongs to $\operatorname{dualWeyl}(B,r,n,\operatorname{shapeDeg}(sz))$.

Finally, antisymmetry of submodule inclusion combines the two inclusions and gives the desired equality, proving `StandardMonomialSpanDomain` and therefore proving `SMSAssembly`.
