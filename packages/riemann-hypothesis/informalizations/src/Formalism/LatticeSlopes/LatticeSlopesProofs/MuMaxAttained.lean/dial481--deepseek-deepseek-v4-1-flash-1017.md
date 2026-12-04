---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/MuMaxAttained.lean"
declarations: ["Formalism.F.att_rk_pos", "Formalism.F.att_rk_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "475a957f73e8733914ed525e0359b106fe68873c8072d8067ae658da5bfa0344", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.F` and opens the `Module` namespace. It works in a universe $u$ and, throughout the section containing both theorems, fixes a type $E$ in that universe $u$. The type $E$ is assumed to be a normed additive commutative group, a real inner product space, and finite-dimensional over $\mathbb R$. These assumptions are ambient section variables and are implicit in both theorem statements below.

The symbol `rk` denotes the previously defined function `Formalism.F.rk`, taking a $\mathbb Z$-submodule of $E$ to a natural number. No new definitions are introduced in this module, so there is no noncomputability annotation to record. The two theorems use the same ambient assumptions on $E$.

---

## D1. `Formalism.F.att_rk_pos`

Let $E$ be as in the Setting. For every $\mathbb Z$-submodule $N$ of $E$, if $N$ has the discrete topology and $N$ is not the bottom submodule, i.e. $N\neq \bot$, then

$$
0 < \operatorname{rk} N
$$

as an inequality in $\mathbb N$. Here $N$ is an implicit parameter, `DiscreteTopology N` is an implicit typeclass assumption, and the hypothesis $N\neq \bot$ is explicit.

The proof first applies `Submodule.nontrivial_iff_ne_bot.mpr` to the hypothesis $N\neq \bot$, obtaining that $N$ is nontrivial as a $\mathbb Z$-module. It then applies `Module.finrank_pos`, which gives positivity of the $\mathbb Z$-finrank of $N$. Since `rk N` is this finrank, this proves $0 < \operatorname{rk} N$. The discrete-topology assumption is not used in the proof.

---

## D2. `Formalism.F.att_rk_le`

Let $E$ be as in the Setting. For $\mathbb Z$-submodules $L$ and $N$ of $E$, assume that $L$ has the discrete topology and that $N\le L$. Then

$$
\operatorname{rk} N \le \operatorname{rk} L.
$$

Here $L$ and $N$ are implicit parameters, `DiscreteTopology L` is an implicit typeclass assumption, and the inclusion hypothesis $N\le L$ is explicit.

The proof considers the inclusion map

$$
\operatorname{Submodule.inclusion} h \colon N \to L
$$

induced by $h:N\le L$. It obtains injectivity of this map from `Submodule.inclusion_injective h`. Applying `LinearMap.finrank_le_finrank_of_injective` to this injective linear map gives

$$
\operatorname{finrank}_{\mathbb Z} N \le \operatorname{finrank}_{\mathbb Z} L,
$$

which is exactly $\operatorname{rk} N \le \operatorname{rk} L$. The discrete-topology assumption on $L$ is not used in the proof.
