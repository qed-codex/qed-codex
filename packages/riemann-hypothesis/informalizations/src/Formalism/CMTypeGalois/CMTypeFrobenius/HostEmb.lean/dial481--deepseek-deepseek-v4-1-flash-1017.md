---
module: "src/Formalism/CMTypeGalois/CMTypeFrobenius/HostEmb.lean"
declarations: ["Formalism.Q3.hostEmb_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f671bc55590dc559a9a43775643714590445625cc5a1fbdf80fe4cdf58adaa58", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.Q3`. It opens the namespaces `NumberField` and `Finset`. The single theorem is declared with local classical logic, so its proof may use classical choice/decidability. There are no ambient variables declared at module level. The theorem has no explicit universe parameters; its conclusion is the fixed proposition `Formalism.Q3.HostEmb`, whose unfolded quantification uses a field `E` lying in `Type` (not a higher universe), together with `Field E` and `NumberField E` instances.

## D1. `Formalism.Q3.hostEmb_of`

The theorem has two explicit hypotheses, in order:

1. `hC : Formalism.Q3.HostConj`
2. `hH : Formalism.Q3.HostGalois`

Its conclusion is:

`Formalism.Q3.HostEmb`

Thus the theorem says that `HostConj` and `HostGalois` together imply `HostEmb`.

### Proof description

To prove `HostEmb`, the proof introduces an arbitrary map `q : Fin 3 → ℕ`, a proof `hq : Hyp3 q`, a field `E` with `Field E` and `NumberField E`, a map `α : Fin 3 → E`, a proof `hα : IsHost q α`, and a ring homomorphism `φ₀ : E →+* ℂ`.

From `hH` applied to these data, it extracts four facts:

- `ℚ`-Galoisness of `E`;
- the degree fact `finrank ℚ E = 8`;
- bijectivity of the sign map `galSign α : Gal(E/ℚ) → Fin 3 → ℤˣ`;
- multiplicativity of `galSign α`.

The degree fact is not used later in the proof. From the first conjunct of `hC` applied to the same data, the proof obtains the conjugacy criterion: for every embedding `φ : E →+* ℂ` and every automorphism `σ : Gal(E/ℚ)`, the condition that `φ(σ x)` equals the complex conjugate of `φ(x)` for all `x` is equivalent to `galSign α σ = cc`.

The proof defines a map

$$
F : \operatorname{Gal}(E/\mathbb{Q}) \to (E \to^+ \mathbb{C}), \qquad
F(\sigma) = \varphi_0 \circ \sigma.
$$

It first shows that `F` is injective. If `F(σ)=F(τ)`, then applying both sides to an arbitrary `x` gives `φ₀(σ x)=φ₀(τ x)`; injectivity of the field homomorphism `φ₀` gives `σ x=τ x` for all `x`, and extensionality of algebra automorphisms gives `σ=τ`.

Next it proves the cardinalities of the domain and codomain of `F` are equal. This uses `NumberField.Embeddings.card`, `IsGalois.card_aut_eq_finrank`, and the conversion between natural cardinality and finite-type cardinality. Since `F` is injective between finite types of equal cardinality, the finite-type bijectivity criterion gives that `F` is bijective.

The proof then establishes the conjugacy formula: if `σ, τ : Gal(E/ℚ)` satisfy `galSign α τ = cc`, then

$$
F(\tau \sigma) = \overline{F(\sigma)}.
$$

Indeed, the conjugacy criterion obtained from `hC` gives `φ₀(τ y) = \overline{φ₀(y)}` for all `y`; applying this with `y = σ x` yields the formula, using the description of complex conjugation on coefficients.

Finally, the proof checks the third conjunct of `HostEmb`. Fix a finite set `Φ` of elements of `Gal3`. The claim is that `Φ` is a CM type for `cc` in the sense of `IsCMTypeG cc Φ` if and only if the image under `F` of the automorphisms whose sign lies in `Φ` is a CM type of embeddings in the sense of `IsCMTypeEmb`.

To compare these two conditions, the proof uses the surjectivity of `galSign α` to choose an element `τc` with `galSign α τc = cc`. It also records the membership fact that, for any automorphism `σ`, the embedding `F(σ)` lies in the image of the filtered set `{σ | galSign α σ ∈ Φ}` exactly when `galSign α σ ∈ Φ`. This uses injectivity of `F`.

For the forward implication, suppose `Φ` satisfies `IsCMTypeG cc Φ`. Given an embedding `ψ`, write `ψ=F(σ)` using surjectivity of `F`. Then

$$
\overline{\psi} = \overline{F(\sigma)} = F(\tau_c \sigma).
$$

The membership of `F(σ)` in the image set is equivalent to `galSign α σ ∈ Φ`; the membership of its conjugate is equivalent to `galSign α (τ_c σ) ∈ Φ`. By multiplicativity of `galSign` and `galSign α τ_c = cc`, this second sign is `cc * galSign α σ`. The defining property of `IsCMTypeG cc Φ` then gives exactly the required equivalence for `ψ`.

For the reverse implication, suppose the image set is a CM type of embeddings. Given `g : Gal3`, choose `σ` with `galSign α σ = g` using surjectivity of `galSign α`. Apply the embedding CM-type condition to `F(σ)`. Rewriting membership in the image set and conjugating via `τ_c` converts the condition into

$$
g \in \Phi \iff cc \cdot g \notin \Phi.
$$

This proves `IsCMTypeG cc Φ`.

Combining the bijectivity of `F`, the conjugacy formula, and the equivalence for every finite set `Φ` gives exactly `HostEmb`.
