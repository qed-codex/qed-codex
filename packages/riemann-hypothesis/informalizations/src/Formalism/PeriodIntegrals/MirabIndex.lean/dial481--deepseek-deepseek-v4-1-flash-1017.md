---
module: "src/Formalism/PeriodIntegrals/MirabIndex.lean"
declarations: ["PI.MirabIndex.IsMirab", "PI.MirabIndex.IsUniU"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3fe1ceaf564c81f5a5b0c040d2ca4537c079c7249d7d5df0c40657d10777c793", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 2, "wrong": 1}
---

# Setting

The module is contained in the namespace `PI.MirabIndex`; all declaration names below live in that namespace. There are no top-level ambient variables or notation declarations.

In D1 and D2, the declarations take an implicit type parameter `k : Type` — that is, `k` lies in `Type` (Type 0), not in a higher universe — together with an implicit `[Field k]` assumption, an implicit natural number `n : ℕ`, and an explicit matrix parameter. The index type is `Fin (n + 1)`, with its usual linear order, and `Fin.last n` denotes its last element. The symbols `0` and `1` are the field elements of `k`.

D3 has no parameters. It is a proposition-valued definition that universally quantifies over a type `k : Type` (again Type 0), a field structure on `k`, a finite-type structure on `k`, and a natural number `n`.

No declaration in the source is explicitly marked noncomputable.

## D1. `PI.MirabIndex.IsMirab`

For an implicit type `k : Type`, an implicit field structure on `k`, an implicit natural number `n : ℕ`, and an explicit matrix

$$
h : \operatorname{Matrix}(\operatorname{Fin}(n+1),\operatorname{Fin}(n+1),k),
$$

the predicate `IsMirab h` is the proposition

$$
\forall j : \operatorname{Fin}(n+1),\quad
h(\operatorname{Fin.last} n, j)
=
\begin{cases}
1, & j = \operatorname{Fin.last} n,\\
0, & j \neq \operatorname{Fin.last} n.
\end{cases}
$$

Equivalently, the last row of `h` is the row vector with entry `1` in the last column and entry `0` in every other column. No condition is imposed on the other rows, and `h` is not required to be invertible in this definition.

The parameters in order are: implicit `k`, implicit `[Field k]`, implicit `n`, and explicit `h`. The definition returns a proposition.

## D2. `PI.MirabIndex.IsUniU`

For an implicit type `k : Type`, an implicit field structure on `k`, an implicit natural number `n : ℕ`, and an explicit matrix

$$
u : \operatorname{Matrix}(\operatorname{Fin}(n+1),\operatorname{Fin}(n+1),k),
$$

the predicate `IsUniU u` is the proposition

$$
\bigl(\forall i : \operatorname{Fin}(n+1),\ u(i,i)=1\bigr)
\;\land\;
\bigl(\forall i,j : \operatorname{Fin}(n+1),\ j<i \Rightarrow u(i,j)=0\bigr).
$$

Here `<` is the usual order on `Fin (n+1)`. Thus every diagonal entry is `1`, and every entry strictly below the main diagonal is `0`. No condition is imposed on entries above the main diagonal, and invertibility is not required by this predicate itself.

The parameters in order are: implicit `k`, implicit `[Field k]`, implicit `n`, and explicit `u`. The definition returns a proposition.

## D3. `PI.MirabIndex.MirabIndex`

`MirabIndex` is a proposition with no parameters. It is the universal statement that, for every type `k : Type` with a field structure and a finite-type structure, and for every natural number `n : ℕ`, the following equality of natural numbers holds:

$$
\operatorname{Nat.card}\Bigl\{
h \in \operatorname{GL}(\operatorname{Fin}(n+1),k)
\;\Big|\;
\operatorname{IsMirab}(h \text{ as a matrix})
\Bigr\}
=
\operatorname{Nat.card}\Bigl\{
u \in \operatorname{GL}(\operatorname{Fin}(n+1),k)
\;\Big|\;
\operatorname{IsUniU}(u \text{ as a matrix})
\Bigr\}
\cdot
\prod_{i \in \operatorname{Ico}(1,n+1)}
\bigl(\operatorname{Fintype.card}(k)^i - 1\bigr).
$$

More precisely, `GL (Fin (n+1)) k` is the group of invertible matrices of size `(n+1) × (n+1)` over `k`. The first `Nat.card` counts those elements of this general linear group whose underlying matrix satisfies `IsMirab`; the second counts those whose underlying matrix satisfies `IsUniU`. The product is over the natural numbers `i` with `1 ≤ i < n + 1`, i.e. over `i = 1, …, n`, and its factors are the natural numbers `(Fintype.card k)^i - 1`. If `n = 0`, the product is the empty product, equal to `1`. The equality is an equality in `ℕ`.

The declaration is a definition of a proposition, not a theorem; the module supplies no proof of it.
