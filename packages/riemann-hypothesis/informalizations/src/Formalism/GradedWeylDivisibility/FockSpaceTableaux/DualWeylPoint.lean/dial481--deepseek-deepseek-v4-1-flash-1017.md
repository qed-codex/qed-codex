---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylPoint.lean"
declarations: ["Formalism.GradedWeylDivisibility.lsat_eval_colAddGen", "Formalism.GradedWeylDivisibility.dualWeylModuleMemIff"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a6cb24ed71f05e6ed78446841028670ed8f6a86bd23a63de8604bf89dac43ec6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 2, "verified": 2, "wrong": 0}
---

# Setting

The module is written inside the namespace `Formalism.GradedWeylDivisibility`, with `MvPolynomial` opened and inside a `noncomputable section`. There are no global ambient variables: each theorem states its own parameters.

For a commutative ring $R$, write $R[\sigma]$ for the multivariate polynomial ring `MvPolynomial σ R`. In D1–D3 the ring $R$ is implicit and may lie in an arbitrary universe (`Type*`); the natural numbers $r,n$ are also implicit. In D4 the theorem has no parameters and proves the closed proposition `DualWeylPoint`; that proposition quantifies over rings $R:\mathrm{Type}$ in universe $0$, with `CommRing R`, `IsDomain R`, and `Infinite R`.

The reference definitions `colAddGen`, `colAdd`, `dualWeyl`, `colW`, etc. are used with their meanings from the reference material.

---

## D1. `Formalism.GradedWeylDivisibility.lsat_spec_colAddGen`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $l,j:\mathrm{Fin}\,n$, and let $c:R$. Define the $R$-algebra homomorphism

$$
\psi_c : R[\mathrm{Option}(\mathrm{Fin}\,r\times \mathrm{Fin}\,n)] \longrightarrow R[\mathrm{Fin}\,r\times \mathrm{Fin}\,n]
$$

by sending the variable indexed by `none` to the constant $c$, and the variable indexed by `some v` to the variable $X_v$. Equivalently, $\psi_c$ is the evaluation map that substitutes $c$ for the `none` variable and leaves the `some` variables as themselves.

Then

$$
\psi_c \circ \mathrm{colAddGen}(R,l,j)
=
\mathrm{colAdd}(R,l,j,c)
$$

as $R$-algebra homomorphisms

$$
R[\mathrm{Fin}\,r\times \mathrm{Fin}\,n]
\longrightarrow
R[\mathrm{Fin}\,r\times \mathrm{Fin}\,n].
$$

Proof: The proof uses algebra-homomorphism extensionality, checking the equality on each polynomial variable $X_v$. For $v=(a,s)$, the map `colAddGen` sends $X_v$ to

$$
X_{\mathrm{some}\,v} + X_{\mathrm{none}}X_{\mathrm{some}(a,l)}
$$

if $s=j$, and to $X_{\mathrm{some}\,v}$ otherwise. Applying $\psi_c$ gives

$$
X_v + c\,X_{(a,l)}
$$

if $s=j$, and $X_v$ otherwise. This is exactly the value of `colAdd(R,l,j,c)` on $X_v$. Splitting on the condition $s=j$ and simplifying gives the equality on variables, hence on all polynomials.

---

## D2. `Formalism.GradedWeylDivisibility.lsat_spec_rename`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, and let $c:R$. With the same homomorphism $\psi_c$ as in D1, let

$$
\mathrm{rename}_{\mathrm{some}} :
R[\mathrm{Fin}\,r\times \mathrm{Fin}\,n]
\longrightarrow
R[\mathrm{Option}(\mathrm{Fin}\,r\times \mathrm{Fin}\,n)]
$$

be the $R$-algebra homomorphism sending each variable $X_v$ to $X_{\mathrm{some}\,v}$. Then

$$
\psi_c \circ \mathrm{rename}_{\mathrm{some}}
=
\mathrm{id}
$$

as $R$-algebra homomorphisms on $R[\mathrm{Fin}\,r\times \mathrm{Fin}\,n]$.

Proof: Again use algebra-homomorphism extensionality and check on a variable $X_v$. The map `rename_some` sends $X_v$ to $X_{\mathrm{some}\,v}$, and $\psi_c$ sends that variable back to $X_v$. The identity map also sends $X_v$ to $X_v$. Hence the two algebra homomorphisms agree on all variables and therefore on all polynomials.

---

## D3. `Formalism.GradedWeylDivisibility.lsat_eval_colAddGen`

Let $R$ be a commutative ring, let $r,n$ be natural numbers, let $l,j:\mathrm{Fin}\,n$, and let

$$
x : \mathrm{Option}(\mathrm{Fin}\,r\times \mathrm{Fin}\,n) \to R
$$

be an arbitrary assignment of values in $R$ to the `Option` variables. Set $c=x(\mathrm{none})$, and let $x\circ \mathrm{some}$ be the assignment on $\mathrm{Fin}\,r\times \mathrm{Fin}\,n$ obtained by restricting $x$ to the `some` variables.

Then

$$
\mathrm{aeval}(x)\circ \mathrm{colAddGen}(R,l,j)
=
\mathrm{aeval}(x\circ \mathrm{some})\circ \mathrm{colAdd}(R,l,j,c)
$$

as $R$-algebra homomorphisms

$$
R[\mathrm{Fin}\,r\times \mathrm{Fin}\,n] \longrightarrow R.
$$

Proof: Use algebra-homomorphism extensionality and check on a variable $X_v$, where $v=(a,s)$. The left side evaluates the `colAddGen` image of $X_v$ at $x$. If $s=j$, this gives

$$
x(\mathrm{some}\,v) + x(\mathrm{none})\,x(\mathrm{some}(a,l)),
$$

and otherwise it gives $x(\mathrm{some}\,v)$. The right side evaluates the `colAdd` image of $X_v$, with constant $c=x(\mathrm{none})$, at $x\circ \mathrm{some}$, and gives exactly the same expression in each case. Splitting on $s=j$ and simplifying proves the equality on variables, hence on all polynomials.

---

## D4. `Formalism.GradedWeylDivisibility.dualWeylModuleMemIff`

The theorem has no explicit parameters. Its statement is precisely the proposition `DualWeylPoint`.

Expanded, it says the following. For every ring $R:\mathrm{Type}$ with `CommRing R`, `IsDomain R`, and `Infinite R`, for every pair of natural numbers $r,n$, every $\nu:\mathrm{Fin}\,n\to\mathbb{N}$, and every polynomial

$$
f\in R[\mathrm{Fin}\,r\times \mathrm{Fin}\,n],
$$

one has

$$
f\in \mathrm{dualWeyl}(R,r,n,\nu)
$$

if and only if both of the following hold:

1. $f$ is weighted homogeneous for the column weight `colW r n` with weight $\nu$:
   

$$
\mathrm{IsWeightedHomogeneous}(\mathrm{colW}(r,n),f,\nu).
$$

2. For every $l,j:\mathrm{Fin}\,n$, if $l<j$, then for every $c:R$,
   

$$
\mathrm{colAdd}(R,l,j,c)(f)=f.
$$

Proof: The proof begins with the reference theorem `lsat_mem_dualWeyl`, which characterizes membership in `dualWeyl` as weighted homogeneity together with the condition

$$
\mathrm{colAddGen}(R,l,j)(f)=\mathrm{rename}_{\mathrm{some}}(f)
$$

for all $l,j:\mathrm{Fin}\,n$ with $l<j$. The proof keeps the weighted-homogeneity conjunct unchanged and reduces the remaining statement to an equivalence, for each pair $l,j$ with $l<j$, between the single equality involving `colAddGen` and the family of equalities involving `colAdd`.

For the forward direction, assume

$$
\mathrm{colAddGen}(R,l,j)(f)=\mathrm{rename}_{\mathrm{some}}(f).
$$

Fix $c:R$ and apply the evaluation homomorphism $\psi_c$ from D1/D2 to both sides. On the left, D1 identifies the result with

$$
\mathrm{colAdd}(R,l,j,c)(f).
$$

On the right, D2 identifies the result with $f$. Hence

$$
\mathrm{colAdd}(R,l,j,c)(f)=f.
$$

For the reverse direction, assume that for every $c:R$,

$$
\mathrm{colAdd}(R,l,j,c)(f)=f.
$$

To prove

$$
\mathrm{colAddGen}(R,l,j)(f)=\mathrm{rename}_{\mathrm{some}}(f),
$$

the proof uses polynomial extensionality: it is enough to show that both sides have the same value under every assignment $x:\mathrm{Option}(\mathrm{Fin}\,r\times \mathrm{Fin}\,n)\to R$. By D3, evaluating the left side at $x$ is the same as evaluating

$$
\mathrm{colAdd}(R,l,j,x(\mathrm{none}))(f)
$$

at $x\circ\mathrm{some}$. By the hypothesis with $c=x(\mathrm{none})$, this equals $(x\circ\mathrm{some})(f)$. Evaluating the right side at $x$ gives the same value by the standard identity for evaluation after `rename`. Thus the two polynomials agree at every assignment $x$, so they are equal.

Combining the two directions gives the desired equivalence, and hence proves `DualWeylPoint`. The proof introduces the `IsDomain` and `Infinite` assumptions as part of the quantified proposition, but the argument itself only uses the commutative-ring structure.
