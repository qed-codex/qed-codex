---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/HalfSumRootsStandard.lean"
declarations: ["Formalism.REAL.rho_card_le", "Formalism.REAL.rho_rhoN_bound", "Formalism.REAL.half_sum_roots_standard", "Formalism.REAL.rho_nsq_root", "Formalism.REAL.omega_eigenvalue_holds", "Formalism.REAL.unitary_spectral_gap"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ecce1e2aff033079ca6b5406c13254c6f6a3096421b8304d053e306d8e075714", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module is placed in the namespace `Formalism.REAL`, opens `Finset`, and lies inside a `noncomputable section`. It introduces no new definitions, structures, classes, or instances; it contains only the six lemmas/theorems listed below. No ambient variables are declared once for all: each declaration quantifies its own natural number `n`, index type `Fin n`, predicates, Boolean labels, real-valued functions, etc.

For a natural number `n`, `univ` means the finite set of all elements of `Fin n`. The notation `#{b | P b}` denotes the cardinality of the finite set obtained by filtering `univ` by `P`, and cardinalities are sometimes cast to real numbers. All function addition and subtraction below is pointwise. The declarations refer to the reference definitions `rhoC`, `rhoN`, `nsq`, `root`, and to the reference propositions `RhoStd`, `OmEigen`, `UGap`, exactly as given in the reference material.

No universe-polymorphic type parameter is introduced in this module. The types occurring are `ℕ`, `Fin n`, `ℝ`, `Bool`, `Prop`, and function types over these, all in ordinary `Type`.

---

## D1. `Formalism.REAL.rho_card_le`

For every natural number `n`, every predicate `p : Fin n → Prop`, and every decidability instance for `p`, the real number

$$
\#\{b:\operatorname{Fin} n \mid p(b)\}
$$

is at most `n`:

$$
\bigl(\#\{b:\operatorname{Fin} n \mid p(b)\}\bigr)_{\mathbb R} \le (n)_{\mathbb R}.
$$

The natural number `n` is implicit; the predicate `p` and its decidability instance are explicit/instance parameters.

Proof: The proof uses `Finset.card_filter_le` to show that filtering `univ` cannot increase its cardinality. Since `univ` on `Fin n` has cardinality `n`, this gives the inequality in `ℕ`. The proof then casts this natural-number inequality to `ℝ` using `exact_mod_cast`.

---

## D2. `Formalism.REAL.rho_rhoN_bound`

For every natural number `n`, every label function `ε : Fin n → Bool`, and every index `a : Fin n`, the real number `rhoN ε a` satisfies

$$
-\frac{(n)_{\mathbb R}}{2} \le \operatorname{rhoN}(\varepsilon,a)
\quad\text{and}\quad
\operatorname{rhoN}(\varepsilon,a) \le \frac{(n)_{\mathbb R}}{2}.
$$

Equivalently, the theorem states the conjunction

$$
-\frac{(n)_{\mathbb R}}{2} \le \operatorname{rhoN}(\varepsilon,a)
\;\land\;
\operatorname{rhoN}(\varepsilon,a) \le \frac{(n)_{\mathbb R}}{2}.
$$

Proof: The proof unfolds `rhoN` and writes it as half the difference of the two filtered cardinalities appearing in its definition:

$$
\operatorname{rhoN}(\varepsilon,a)
=
\frac{A-B}{2},
$$

where

$$
A=\#\{b \mid a<b \land \varepsilon(b)\ne \varepsilon(a)\},
\quad
B=\#\{b \mid b<a \land \varepsilon(b)\ne \varepsilon(a)\}.
$$

It applies D1, `rho_card_le`, to both predicates `b ↦ a<b ∧ ε b ≠ ε a` and `b ↦ b<a ∧ ε b ≠ ε a`, obtaining `A ≤ n` and `B ≤ n` in `ℝ`. It also applies `Nat.cast_nonneg` to obtain `0 ≤ A` and `0 ≤ B`. From these four inequalities, linear arithmetic gives

$$
-\frac{n}{2}\le \frac{A-B}{2}\le \frac{n}{2}.
$$

The proof uses D1 twice, then `Nat.cast_nonneg` twice, and finishes by `linarith`.

---

## D3. `Formalism.REAL.half_sum_roots_standard`

The theorem asserts `RhoStd`. Explicitly, for every natural number `n`, every label function `ε : Fin n → Bool`, and every index `a : Fin n`,

$$
\operatorname{rhoC}(\varepsilon,a)+\operatorname{rhoN}(\varepsilon,a)
=
\frac{(n)_{\mathbb R}-1}{2}-(a)_{\mathbb R}.
$$

Proof: The proof unfolds `rhoC` and `rhoN` and introduces the four cardinalities

$$
\begin{aligned}
A&=\#\{b \mid a<b \land \varepsilon(b)=\varepsilon(a)\},\\
B&=\#\{b \mid a<b \land \varepsilon(b)\ne \varepsilon(a)\},\\
C&=\#\{b \mid b<a \land \varepsilon(b)=\varepsilon(a)\},\\
D&=\#\{b \mid b<a \land \varepsilon(b)\ne \varepsilon(a)\}.
\end{aligned}
$$

Then

$$
\operatorname{rhoC}(\varepsilon,a)=\frac{A-C}{2},
\qquad
\operatorname{rhoN}(\varepsilon,a)=\frac{B-D}{2}.
$$

The proof first shows, by a pointwise case split on `a < b` and on `ε b = ε a`, that

$$
A+B=\#\{b \mid a<b\}.
$$

Similarly, by a pointwise case split on `b < a` and on `ε b = ε a`, it shows

$$
C+D=\#\{b \mid b<a\}.
$$

Next it identifies these two cardinalities. The set `{b | a < b}` is `Ioi a`, so `Fin.card_Ioi` gives

$$
\#\{b \mid a<b\}=n-1-a.
$$

The set `{b | b < a}` is `Iio a`, so `Fin.card_Iio` gives

$$
\#\{b \mid b<a\}=a.
$$

After casting these natural-number identities to real numbers, the proof obtains

$$
A+B+a+1=n,
\qquad
C+D=a.
$$

Using these and the fact `a < n` from `a.isLt`, linear arithmetic yields

$$
\frac{A-C}{2}+\frac{B-D}{2}
=
\frac{(A+B)-(C+D)}{2}
=
\frac{(n-1-a)-a}{2}
=
\frac{n-1}{2}-a.
$$

This is exactly the desired equality.

---

## D4. `Formalism.REAL.rho_nsq_root`

For every natural number `n`, every real-valued function `x : Fin n → ℝ`, and every pair of indices `a b : Fin n`, if `a ≠ b`, then

$$
\operatorname{nsq}\bigl(x+\operatorname{root}(a,b)\bigr)
=
\operatorname{nsq}(x)+2\bigl(x(a)-x(b)\bigr)+2.
$$

Proof: The proof establishes a pointwise identity. Writing `e_a` and `e_b` for the single-coordinate functions appearing in `root a b`, so that

$$
\operatorname{root}(a,b)=e_a-e_b,
$$

it shows for each index `i` that

$$
\bigl(x+(e_a-e_b)\bigr)(i)^2
=
x(i)^2+(2x(i)+1)e_a(i)+(1-2x(i))e_b(i).
$$

This is checked by case splits on whether `i=a` and whether `i=b`; the case `i=a=b` is impossible because `a ≠ b`, and all remaining cases simplify and then use `ring`.

Then the proof unfolds `root`, `nsq`, and `dot`, rewrites the defining sum using this pointwise identity, splits the sum twice using distributivity, simplifies the single-coordinate evaluations, and finishes with `ring`. No earlier declaration from this module is used.

---

## D5. `Formalism.REAL.omega_eigenvalue_holds`

The theorem asserts `OmEigen`. Explicitly, for every natural number `n`, every label function `ε : Fin n → Bool`, every real-valued function `λ : Fin n → ℝ`, and every pair of indices `a b : Fin n`, if `a ≠ b`, then

$$
\frac{
\begin{aligned}
&\Bigl(
\operatorname{nsq}\bigl(\lambda+\rho_N-\rho_C+\operatorname{root}(a,b)+\rho_C\bigr)
-\operatorname{nsq}(\rho_C)
\Bigr)
-(n)_{\mathbb R}\\
&\quad
-\Bigl(
\operatorname{nsq}\bigl(\lambda+\rho_N-\rho_C+\rho_C\bigr)
-\operatorname{nsq}(\rho_C)
\Bigr)
\end{aligned}
}{2}
=
\bigl(\lambda(a)+\rho_N(a)\bigr)
-\bigl(\lambda(b)+\rho_N(b)\bigr)
+1-\frac{(n)_{\mathbb R}}{2},
$$

where `ρ_C = rhoC ε` and `ρ_N = rhoN ε`, and all operations on functions are pointwise.

Proof: The proof first rewrites

$$
\lambda+\rho_N-\rho_C+\operatorname{root}(a,b)+\rho_C
=
\bigl(\lambda+\rho_N-\rho_C+\rho_C\bigr)+\operatorname{root}(a,b)
$$

using associativity and commutativity of addition (`abel`). It then applies D4, `rho_nsq_root`, with

$$
x=\lambda+\rho_N-\rho_C+\rho_C
$$

and with the distinct indices `a,b`. After this substitution, the two occurrences of `nsq x` cancel in the displayed numerator. The proof simplifies the pointwise function additions and subtractions, and finally uses `ring` to reduce the resulting expression to

$$
(\lambda(a)+\rho_N(a))-(\lambda(b)+\rho_N(b))+1-\frac{n}{2}.
$$

Thus D5 uses D4, and the distinctness hypothesis `a ≠ b` is exactly the hypothesis needed for D4.

---

## D6. `Formalism.REAL.unitary_spectral_gap`

The theorem asserts `UGap`. Explicitly, for every natural number `n`, every label function `ε : Fin n → Bool`, every real-valued function `λ : Fin n → ℝ`, every real number `g`, and every pair of indices `a b : Fin n`, if

$$
a<b,
\qquad
\varepsilon(a)\ne \varepsilon(b),
\qquad
g \le \lambda(a)-\lambda(b),
$$

then

$$
g-2(n)_{\mathbb R}
\le
\bigl(\lambda(a)+\rho_N(a)\bigr)
-\bigl(\lambda(b)+\rho_N(b)\bigr)
+1-\frac{(n)_{\mathbb R}}{2},
$$

where `ρ_N = rhoN ε`.

Proof: The proof ignores the first two hypotheses `a < b` and `ε a ≠ ε b`; only the spectral-gap hypothesis `g ≤ λ a - λ b` is used. It applies D2, `rho_rhoN_bound`, to `a` to get the lower bound

$$
-\frac{n}{2}\le \rho_N(a),
$$

and applies D2 to `b` to get the upper bound

$$
\rho_N(b)\le \frac{n}{2}.
$$

It also records `0 ≤ n` from `Nat.cast_nonneg`. Combining these inequalities with `g ≤ λ(a)-λ(b)` by linear arithmetic gives the claimed inequality.
