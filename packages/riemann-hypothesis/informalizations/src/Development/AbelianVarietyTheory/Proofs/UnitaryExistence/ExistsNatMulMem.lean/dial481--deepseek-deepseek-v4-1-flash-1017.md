---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/ExistsNatMulMem.lean"
declarations: ["GlobalTheory.NatMulMemUnitaryExistence.exists_nat_mul_mem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bd178ed5eae196a8ab6c3b3f9abc1bfb7569010830113e28148f75c2193a0f71", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 1, "wrong": 2}
---

# Setting

The module is contained in the namespace `GlobalTheory.NatMulMemUnitaryExistence` and opens `NumberField`. Throughout, $E$ is a type in `Type` (universe $0$), equipped with a field structure and a number-field structure. The ring of integers of $E$ is denoted `𝓞 E`, equivalently `NumberField.RingOfIntegers E`; its elements coerce to elements of $E$. The vector type `Fin n → E` is an $E$-module and hence also an `𝓞 E`-module by restriction of scalars. Natural numbers act on additive groups by natural scalar multiplication. No new definitions, structures, classes, or instances are introduced; the module contains only the three theorems below, none marked noncomputable.

## D1. `GlobalTheory.NatMulMemUnitaryExistence.exists_nat_mul_mem`

This theorem states that for every element $c\in E$, there exists a positive natural number $k$ and an element $a$ of the ring of integers `𝓞 E` such that, after coercion to $E$,

$$
a = k\,c.
$$

More precisely, the parameters are: $E$ is an implicit type in `Type` with implicit field and number-field instances; $c:E$ is explicit. The conclusion is

$$
\exists k\in\mathbb N,\quad 0<k \ \wedge\ \exists a\in \mathcal O_E,\quad (a:E)=(k:E)\,c.
$$

Here $k:E$ is the natural cast of $k$ into $E$.

Proof: The proof first uses `IsFractionRing.isAlgebraic_iff` with $\mathbb Z$, $\mathbb Q$, and $E$, together with `Algebra.IsAlgebraic.isAlgebraic c`, to obtain that $c$ is algebraic over $\mathbb Z$. Applying `exists_integral_multiple` to this algebraic element produces a nonzero integer $y$ and a proof that the integer multiple $y\cdot c$ is integral over $\mathbb Z$. The proof sets $k$ to be the natural absolute value $y.natAbs$. Since $y\neq 0$, `Int.natAbs_pos` gives $0<k$. It then splits according to `Int.natAbs_eq y`: either $y=k$ or $y=-k$. In the first case, $k c$ is exactly the integral element $y c$. In the second case, $k c=-(y c)$, and the negation of an integral element is integral. Thus $k c$ is integral over $\mathbb Z$, so it corresponds to an element $a\in\mathcal O_E$. The required equality $(a:E)=(k:E)c$ holds by construction.

## D2. `GlobalTheory.NatMulMemUnitaryExistence.main`

This theorem states the following. Let $E$ be a type in `Type` with field and number-field instances, let $n$ be a natural number, let

$$
L\subseteq \operatorname{Fin} n\to E
$$

be a submodule over the ring of integers `𝓞 E`, and assume that the $E$-linear span of the underlying set of $L$ is the whole module:

$$
\operatorname{span}_E(L)=\top.
$$

Then for every $x:\operatorname{Fin} n\to E$, there exists a positive natural number $d$ such that

$$
d\cdot x\in L.
$$

The scalar multiplication $d\cdot x$ is natural scalar multiplication on the additive group $\operatorname{Fin} n\to E$. The parameters are: $E$ implicit with implicit field and number-field instances, $n$ implicit, and $L$, the hypothesis $h_L$, and $x$ explicit.

Proof: From the hypothesis that the $E$-span of $L$ is top, the proof obtains that $x$ belongs to that span. It then proceeds by induction on this membership, using `Submodule.span_induction`.

- If $y\in L$, take $d=1$; then $1\cdot y=y\in L$.
- For the zero vector, take $d=1$; then $1\cdot 0=0\in L$.
- For an addition $y+z$, suppose inductively that positive $d_1,d_2$ satisfy $d_1 y\in L$ and $d_2 z\in L$. Take $d=d_1d_2$, which is positive. The identity
  

$$
(d_1d_2)(y+z)=d_2(d_1y)+d_1(d_2z)
$$

  holds by distributivity and commutativity of natural scalar multiplication. Since $L$ is an additive submodule, it is closed under natural scalar multiples, so both summands lie in $L$, and hence their sum lies in $L$.
- For a scalar multiple $c y$ with $c:E$, suppose inductively that $d>0$ and $d y\in L$. Apply the previous theorem `exists_nat_mul_mem` to $c$, obtaining $k>0$ and $a\in\mathcal O_E$ with $(a:E)=(k:E)c$. Take $k d$, which is positive. Using the equality $(a:E)=k c$ and associativity/commutativity of scalar multiplication, one has
  

$$
(k d)(c y)=a(d y).
$$

  Since $d y\in L$ and $L$ is an `𝓞 E`-submodule, $a(d y)\in L$. Thus $(k d)(c y)\in L$.

This completes the induction and proves the existence of a positive natural multiple of $x$ in $L$.

## D3. `GlobalTheory.NatMulMemUnitaryExistence.target`

This theorem restates `main` in an explicitly universally quantified form. For every type $E$ in `Type`, every named field instance `inst` on $E$, every number-field instance on $E$, every natural number $n$, every submodule

$$
L\subseteq \operatorname{Fin} n\to E
$$

over `NumberField.RingOfIntegers E`, if

$$
\operatorname{span}_E(L)=\top,
$$

then for every $x:\operatorname{Fin} n\to E$, there exists a natural number $d$ such that $0<d$ and

$$
d\cdot x\in L.
$$

The binder order is: $E$ implicit, the field instance named `inst`, the number-field instance, $n$ implicit, then $L$, the span hypothesis, and $x$ explicit. The proof is a direct application of `main` to $L$, the span hypothesis, and $x$; no further mathematical argument is involved.
