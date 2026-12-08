---
module: "src/Formalism/CMTypeGalois/CMTypeFrobenius/TypesA.lean"
declarations: ["Formalism.Q3.mem_dualTypeG", "Formalism.Q3.key_dual"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "922aa15fb57c4f396420e9ab8c734d945bf320716366c779415ff885a76208b7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 2, "verified": 2, "wrong": 0}
---

# Setting

All declarations live in the namespace `Formalism.Q3`; the module opens `Finset`. The ambient object is a multiplicative commutative group `G`, with identity written `1`, and an element `c : G`. The type `G` is universe-polymorphic (`Type*`); it is not restricted to `Type`.

The section declares `[CommGroup G]`, `[DecidableEq G]`, and `{c : G}`. However, the individual theorem signatures only retain the assumptions actually used:

- D1 and D3 require only `[CommGroup G]`; `c` is an implicit parameter.
- D2 and D4 require `[CommGroup G]` and `[DecidableEq G]`, because they mention `dualTypeG`; `c` is again implicit.

No declaration is marked noncomputable. There are no additional definitions or structures in this module; all four declarations are theorems.

---

## D1. `Formalism.Q3.cc_mul`

For a commutative group `G`, an implicit element `c : G`, an explicit hypothesis `hc : c * c = 1`, and an explicit element `g : G`, the theorem states

$$
c * (c * g) = g.
$$

Thus the explicit parameters are `hc` and `g`; the group `G` and the element `c` are implicit.

The proof rewrites the left-hand side using associativity backwards:

$$
c * (c * g) = (c * c) * g,
$$

then replaces `c * c` by `1` using `hc`, and finally simplifies `1 * g` to `g` using the left identity law.

---

## D2. `Formalism.Q3.mem_dualTypeG`

For a commutative group `G` with decidable equality, an implicit element `c : G`, an explicit hypothesis `hc : c * c = 1`, an explicit finite set `Φ : Finset G`, and an explicit element `g : G`, the theorem states

$$
g \in \mathrm{dualTypeG}(c,\Phi)
\;\Longleftrightarrow\;
g = 1 \;\lor\; \bigl(c * g \in \Phi \;\land\; c * g \neq 1\bigr).
$$

The explicit parameters are `hc`, `Φ`, and `g`. The group `G`, its typeclass assumptions, and `c` are implicit.

The proof unfolds `dualTypeG`. Membership in `dualTypeG c Φ` splits into two cases: either the element is `1`, or it is of the form `c * a` where `a` belongs to `Φ.erase 1`, i.e. `a ∈ Φ` and `a ≠ 1`.

- If `g = c * a` with `a ∈ Φ` and `a ≠ 1`, then by D1,
  

$$
c * g = c * (c * a) = a,
$$

  so `c * g ∈ Φ` and `c * g ≠ 1`.
- Conversely, if `c * g ∈ Φ` and `c * g ≠ 1`, then the element `a = c * g` lies in `Φ.erase 1`. By D1,
  

$$
c * a = c * (c * g) = g,
$$

  so `g` lies in the image part of `dualTypeG c Φ`.

The proof uses the membership lemmas for `insert`, `image`, and `erase` in `Finset`, together with D1.

---

## D3. `Formalism.Q3.mul_ne_one_iff'`

For a commutative group `G`, an implicit element `c : G`, an explicit hypothesis `hc : c * c = 1`, and an explicit element `g : G`, the theorem states

$$
c * g \neq 1 \;\Longleftrightarrow\; g \neq c.
$$

The explicit parameters are `hc` and `g`.

Proof:

- Forward direction: assume `c * g ≠ 1`. If `g = c`, then `c * g = c * c = 1`, contradicting the assumption.
- Backward direction: assume `g ≠ c`. Suppose `c * g = 1`. By D1,
  

$$
c * (c * g) = g.
$$

  Substituting `c * g = 1` gives `c * 1 = g`, hence `c = g`, contradicting `g ≠ c`.

The proof uses D1 and the identity law.

---

## D4. `Formalism.Q3.key_dual`

For a commutative group `G` with decidable equality, an implicit element `c : G`, an explicit hypothesis `hc : c * c = 1`, an implicit finite set `Φ : Finset G`, an explicit hypothesis

$$
h_\Phi : \mathrm{IsCMTypeG}(c,\Phi),
$$

an explicit element `σ : G`, and explicit hypotheses `h1 : σ ≠ 1` and `h2 : σ ≠ c`, the theorem states

$$
\sigma \in \mathrm{dualTypeG}(c,\Phi)
\;\Longleftrightarrow\;
\sigma \notin \Phi.
$$

The explicit parameters are `hc`, `hΦ`, `σ`, `h1`, and `h2`. The finite set `Φ` is implicit.

The proof uses D2 to rewrite membership in `dualTypeG c Φ` as

$$
\sigma = 1 \;\lor\; \bigl(c * \sigma \in \Phi \;\land\; c * \sigma \neq 1\bigr).
$$

The hypothesis `h1 : σ ≠ 1` removes the first disjunct. The defining property of `IsCMTypeG c Φ` at `σ` gives

$$
\sigma \in \Phi \;\Longleftrightarrow\; c * \sigma \notin \Phi,
$$

and, since finite-set membership is decidable here, this is equivalent to

$$
\sigma \notin \Phi \;\Longleftrightarrow\; c * \sigma \in \Phi.
$$

Finally, D3 together with `h2 : σ ≠ c` gives `c * σ ≠ 1`. Therefore the remaining condition `c * σ ∈ Φ ∧ c * σ ≠ 1` is equivalent to `σ ∉ Φ`. The source proof performs these rewrites with D2, the defining equivalence of `IsCMTypeG`, and D3, then finishes by propositional tautology using `h1`.
