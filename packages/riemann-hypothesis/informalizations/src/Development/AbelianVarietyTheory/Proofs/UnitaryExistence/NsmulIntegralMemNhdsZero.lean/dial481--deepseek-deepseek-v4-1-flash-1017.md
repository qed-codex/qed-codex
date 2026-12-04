---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/NsmulIntegralMemNhdsZero.lean"
declarations: ["GlobalTheory.IntegralNeighbourhoodZero.isOpen_integral"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b72e940a224166b2c475cda89c717a4b6d717866fe9ddbfe43d94512b52ebe72", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 1, "wrong": 1}
---

# Setting

The module is in the namespace `GlobalTheory.IntegralNeighbourhoodZero`. It opens the namespaces `IsDedekindDomain` and `NumberField`; no new notation is introduced. The only ambient variable used by the declarations is a type $F$ lying in `Type` (the default universe, not an arbitrary universe), equipped with a `Field` instance and a `NumberField` instance.

For such an $F$, write

$$
A_F=\texttt{FiniteAdeleRing}\,(\texttt{RingOfIntegers}\,F)\,F
$$

for the finite adele ring of $F$ with respect to its ring of integers. For each height-one spectrum $v:\texttt{HeightOneSpectrum}\,(\texttt{RingOfIntegers}\,F)$, the component of an adele $a\in A_F$ at $v$ is denoted $a(v)$, and it lies in the $v$-adic completion. The subset

$$
v.\texttt{adicCompletionIntegers}\,F
$$

is the integral subring of that completion at $v$. The “integral finite adeles” are the elements $a\in A_F$ such that $a(v)\in v.\texttt{adicCompletionIntegers}\,F$ for every height-one spectrum $v$.

No declarations in the module are noncomputable definitions; the module contains only the two theorems below.

## D1. `GlobalTheory.IntegralNeighbourhoodZero.isOpen_integral`

Let $F$ be a type in `Type`, with a field structure and a number-field structure. Then the set

$$
\left\{\, a\in A_F \;\middle|\; \forall v:\texttt{HeightOneSpectrum}\,(\texttt{RingOfIntegers}\,F),\quad
a(v)\in v.\texttt{adicCompletionIntegers}\,F \,\right\}
$$

is open in $A_F$.

Proof: For each height-one spectrum $v$, the theorem `Valued.isOpen_valuationSubring` gives that the valuation subring $v.\texttt{adicCompletionIntegers}\,F$ is open in the corresponding $v$-adic completion. Applying `RestrictedProduct.isOpen_forall_mem` to this family of open subsets then gives that the set of all restricted-product elements whose $v$-component lies in the corresponding valuation subring for every $v$ is open in the finite adele ring. This is exactly the stated set.

## D2. `GlobalTheory.IntegralNeighbourhoodZero.nsmul_integral_mem_nhds_zero`

Let $F$ be a type in `Type`, with a field structure and a number-field structure. Let $M$ be a natural number, and assume $0<M$. Then the set

$$
\left\{\, c\in A_F \;\middle|\;
\exists a\in A_F,\;
\Bigl(\forall v:\texttt{HeightOneSpectrum}\,(\texttt{RingOfIntegers}\,F),\;
a(v)\in v.\texttt{adicCompletionIntegers}\,F\Bigr)
\ \text{and}\ c=M\bullet a
\,\right\}
$$

belongs to the neighborhood filter $\operatorname{nhds}(0)$ of the zero element of $A_F$. Here $M\bullet a$ is the natural scalar multiple of $a$, i.e. the additive $M$-fold multiple of $a$.

Proof: First choose an element $m\in A_F$ defined by

$$
m=\operatorname{algebraMap}\bigl(F,A_F\bigr)\bigl((M:F)^{-1}\bigr),
$$

the image in the finite adele ring of the inverse in $F$ of the natural number $M$. Since $0<M$, the natural-number image $(M:F)$ is nonzero in the field $F$. Using that the algebra map preserves natural-number casts and multiplication, one obtains

$$
(M:A_F)\cdot m=1.
$$

Let $S\subseteq A_F$ be the integral set from D1:

$$
S=\left\{\, a\in A_F \;\middle|\; \forall v,\; a(v)\in v.\texttt{adicCompletionIntegers}\,F \,\right\}.
$$

By D1, $S$ is open. Multiplication by the fixed element $m$ is continuous, so the preimage

$$
T=\{\,c\in A_F\mid m\cdot c\in S\,\}
$$

is open. The zero element belongs to $T$, because $(m\cdot 0)(v)=0$ for every $v$, and $0$ lies in each valuation subring $v.\texttt{adicCompletionIntegers}\,F$. Hence $T$ is a neighborhood of $0$: more precisely, $T\in\operatorname{nhds}(0)$.

Now take any $c\in T$. Set $a=m\cdot c$. Since $c\in T$, we have $m\cdot c\in S$, so $a$ is integral at every height-one spectrum. Also, using $M\cdot m=1$ in $A_F$ and the identity between natural scalar multiplication and multiplication by the natural-number cast,

$$
M\bullet a
= M\bullet(m\cdot c)
= (M\cdot m)\cdot c
=1\cdot c
=c.
$$

Thus every element of the neighborhood $T$ belongs to the set displayed in the statement. Since $\operatorname{nhds}(0)$ is closed under supersets, this displayed set belongs to $\operatorname{nhds}(0)$.
