---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/GaussOp.lean"
declarations: ["Formalism.ThetaLiftIndependence.GaussOperatorLemmas.sum_units_char", "Formalism.ThetaLiftIndependence.gaussOp_eq"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "41f60abbc434f70f56ac977137bee7606b9041be2ec80ee2087e0444d050c553", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 2, "verified": 2, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.ThetaLiftIndependence`. The first three declarations lie in the nested namespace `Formalism.ThetaLiftIndependence.GaussOperatorLemmas`; the last lies in the outer namespace. Finite-sum big-operator notation is in force.

For D1–D3, the ambient field is a type `𝔽` in `Type` (universe 0), equipped with a field structure, a finite type structure, and decidable equality. These three assumptions are implicit. The notation `𝔽ˣ` denotes the multiplicative group of units of `𝔽`; a unit is implicitly coerced to the underlying element of `𝔽`. The complex numbers are denoted `ℂ`.

No definitions, structures, or classes are introduced in this module; all listed declarations are theorems. Consequently there are no noncomputable definitions to report. The theorem D1 has an additional implicit type `M` lying in an arbitrary universe, with an implicit additive commutative group structure. The theorem D3 has an additional implicit type `V` lying in `Type` (universe 0), with implicit additive commutative group and complex module structures. The theorem D4 is closed and introduces no ambient variables.

## D1. `Formalism.ThetaLiftIndependence.GaussOperatorLemmas.sum_units_eq_sub`

Let `𝔽` be a finite field with decidable equality, let `M` be an additive commutative group in any universe, and let `f` be a function from `𝔽` to `M`. The parameter `f` is explicit; `𝔽`, `M`, and the typeclass assumptions are implicit. Then

$$
\sum_{u\in \mathbb F^\times} f(u)
=
\sum_{x\in \mathbb F} f(x)-f(0),
$$

where each unit `u` is coerced to an element of `𝔽`.

Proof: split the full finite sum over `𝔽` into the term at `0` and the sum over the complement of `{0}`. This gives

$$
\sum_{x\in \mathbb F} f(x)=f(0)+\sum_{x\neq 0} f(x),
$$

hence

$$
\sum_{x\neq 0} f(x)=\sum_{x\in \mathbb F} f(x)-f(0).
$$

The nonzero elements of a field are exactly the units, so the sum over nonzero elements is identified with the sum over `𝔽ˣ` using the standard equivalence between units and nonzero field elements. The proof uses the finite-sum decomposition into a point and its complement, sum over a subtype, and equivariance of finite sums.

## D2. `Formalism.ThetaLiftIndependence.GaussOperatorLemmas.sum_units_char`

Let `ψ` be an additive character from the additive group of `𝔽` to the multiplicative monoid of complex numbers, let `hψ` be the hypothesis that `ψ` is not the trivial additive character, and let `a` be an element of `𝔽`. The parameters `ψ`, `hψ`, and `a` are explicit; `𝔽` and its typeclass assumptions are implicit. Then

$$
\sum_{d\in \mathbb F^\times}\psi(a d)
=
\begin{cases}
(\#\mathbb F)-1, & a=0,\\
-1, & a\neq 0,
\end{cases}
$$

equivalently,

$$
\sum_{d\in \mathbb F^\times}\psi(a d)
=
\bigl(\text{if }a=0\text{ then }(\#\mathbb F:\mathbb C)\text{ else }0\bigr)-1.
$$

Here `d` is coerced to an element of `𝔽`, and `#𝔽` is the cardinality of `𝔽`, coerced to `ℂ`.

Proof: apply D1 to the function sending `x` to `ψ(a x)`. Since additive characters satisfy `ψ(0)=1`, this gives

$$
\sum_{d\in \mathbb F^\times}\psi(a d)
=
\sum_{x\in \mathbb F}\psi(a x)-1.
$$

The theorem `AddChar.sum_mulShift` is then applied to the nontrivial character `ψ`; nontriviality is obtained from `hψ` via `AddChar.IsPrimitive.of_ne_one`. This result evaluates the full sum over `𝔽`: it is `#𝔽` when `a=0` and `0` when `a≠0`. Commutativity of multiplication is used to match the order of the factors. Subtracting `1` gives the stated formula.

## D3. `Formalism.ThetaLiftIndependence.GaussOperatorLemmas.core`

Let `ψ` be an additive character from `𝔽` to `ℂ`, let `hψ` be the hypothesis that `ψ` is not trivial, let `V` be a complex vector space, let `ρ` be a monoid homomorphism from the multiplicative group `𝔽ˣ` to the monoid of complex-linear endomorphisms of `V` under composition, let `v` be an element of `V`, and let `hv` be the hypothesis

$$
\sum_{c\in \mathbb F^\times}\rho(c)v=0.
$$

The parameters `ψ`, `hψ`, `ρ`, `v`, and `hv` are explicit; `V` and its additive commutative group and complex module structures are implicit. Then

$$
\sum_{e\in \mathbb F^\times}
\left(
\sum_{d\in \mathbb F^\times}\psi\bigl((e-1)d\bigr)
\right)\bullet \rho(e)v
=
(\#\mathbb F:\mathbb C)\bullet v,
$$

where `e` and `d` are coerced to elements of `𝔽` inside the character, subtraction is field subtraction, and the coefficient in parentheses is a complex scalar acting on `V`.

Proof: for each unit `e`, apply D2 with `a=e-1`. The inner sum becomes

$$
\bigl(\text{if }e-1=0\text{ then }(\#\mathbb F:\mathbb C)\text{ else }0\bigr)-1.
$$

Since `e` is a unit, the condition `e-1=0` is equivalent to `e=1`. Thus the coefficient is `#𝔽-1` at `e=1` and `-1` for all other units. Splitting the scalar subtraction and summing gives

$$
\sum_{e\in \mathbb F^\times}
\left(
\sum_{d\in \mathbb F^\times}\psi((e-1)d)
\right)\bullet \rho(e)v
=
(\#\mathbb F)\bullet \rho(1)v
-
\sum_{e\in \mathbb F^\times}\rho(e)v.
$$

The second term is zero by `hv`, and `ρ(1)v=v` because `ρ` is a monoid homomorphism. Therefore the sum equals `(#𝔽) • v`.

## D4. `Formalism.ThetaLiftIndependence.gaussOp_eq`

The theorem `Formalism.ThetaLiftIndependence.gaussOp_eq` is a closed theorem whose type is the proposition `Formalism.ThetaLiftIndependence.GaussOp` from the reference material. It introduces no additional explicit or implicit parameters.

Proof: the proof takes the data and hypotheses appearing in `GaussOp`. It first records the representation identity

$$
\rho(a)\bigl(\rho(b)w\bigr)=\rho(ab)w
$$

for all units `a,b` and all `w∈V`, obtained from multiplicativity of `ρ` and composition of endomorphisms.

For the first conjunct, after unfolding the two Gaussian operators, one obtains the double sum

$$
\sum_{c,d\in \mathbb F^\times}
\psi(c)\psi(-d)\bullet \rho(c)\bigl(\rho(d^{-1})v\bigr).
$$

Using the representation identity and the additive-character identity

$$
\psi(x)\psi(y)=\psi(x+y),
$$

this becomes

$$
\sum_{c,d\in \mathbb F^\times}
\psi(c-d)\bullet \rho(c d^{-1})v.
$$

For each fixed `d`, reindex the inner sum over `c` by writing `c=e d`. This yields

$$
\sum_{e\in \mathbb F^\times}\psi((e-1)d)\bullet \rho(e)v.
$$

Swapping the finite sums gives

$$
\sum_{e\in \mathbb F^\times}
\left(
\sum_{d\in \mathbb F^\times}\psi((e-1)d)
\right)\bullet \rho(e)v,
$$

which equals `(#𝔽) • v` by D3.

For the second conjunct, a similar computation gives

$$
\sum_{c,d\in \mathbb F^\times}
\psi(d)\psi(-c)\bullet \rho(c^{-1}d)v.
$$

For each fixed `c`, reindex the inner sum over `d` by writing `d=c e`. This yields

$$
\sum_{e\in \mathbb F^\times}\psi((e-1)c)\bullet \rho(e)v.
$$

Swapping the finite sums gives

$$
\sum_{e\in \mathbb F^\times}
\left(
\sum_{c\in \mathbb F^\times}\psi((e-1)c)
\right)\bullet \rho(e)v,
$$

which again equals `(#𝔽) • v` by D3. Hence both identities required by `GaussOp` hold.
