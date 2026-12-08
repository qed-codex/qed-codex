---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/ExistsListProdStatement.lean"
declarations: ["GlobalTheory.T.exists_irr_pairs_char_prod_eq_sum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c45ea6f8d990ad21a6404fa3be048e94ddd1464a7a24a11acf1739a02591787c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works with two types $G_1$ and $G_2$, each required to lie in `Type` rather than an arbitrary universe. Each is equipped with a group structure and a finite-type structure. The target of all functions is the complex numbers $\mathbb C$.

The module opens the namespaces `Polynomial`, `Formalism.MainNotions.ArithmeticCylinders`, `GlobalTheory.GLq`, and `GlobalTheory.GLm`, and enables scoped classical logic via `Classical`. The declaration is stated with a raised heartbeat limit; this has no mathematical content. No definition or instance is declared noncomputable.

The sole theorem is placed under the full name path `GlobalTheory.T`. It uses the predicates `GlobalTheory.GLq.IsChar` and `GlobalTheory.GLq.IsIrr` and the imported theorem `GlobalTheory.GLm.ProdChar.exists_list_prod`.

## D1. `GlobalTheory.T.exists_irr_pairs_char_prod_eq_sum`

For all types $G_1,G_2$ in `Type`, all group structures and finite-type structures on them, and every function

$$
\Phi : G_1\times G_2\to \mathbb C,
$$

if $\Phi$ satisfies `GlobalTheory.GLq.IsChar`, then there exists a finite list

$$
L : \operatorname{List}\bigl((G_1\to\mathbb C)\times(G_2\to\mathbb C)\bigr)
$$

such that:

1. For every pair $p=(\alpha,\beta)$ appearing in $L$, both components satisfy the irreducibility predicate:
   

$$
\texttt{GlobalTheory.GLq.IsIrr}(\alpha)
   \quad\text{and}\quad
   \texttt{GlobalTheory.GLq.IsIrr}(\beta).
$$

2. For every $x\in G_1$ and $y\in G_2$,
   

$$
\Phi(x,y)
   =
   \sum_{p\in L} p_1(x)\,p_2(y),
$$

   where $p_1$ and $p_2$ are the first and second components of the pair $p$, and the sum is the finite sum over the entries of the list $L$.

The proof is a direct application of the imported theorem `GlobalTheory.GLm.ProdChar.exists_list_prod`. After introducing the two types, their group and finite-type assumptions, the function $\Phi$, and the hypothesis that $\Phi$ is a character, the proof applies that earlier result to $G_1$, $G_2$, and $\Phi$. The conclusion of `GlobalTheory.GLm.ProdChar.exists_list_prod` is exactly the stated existence of the list $L$ with irreducible component functions and the pointwise product-sum formula. No further arguments or transformations are used.
