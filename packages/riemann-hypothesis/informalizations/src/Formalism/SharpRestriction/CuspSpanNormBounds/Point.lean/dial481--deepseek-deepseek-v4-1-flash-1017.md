---
module: "src/Formalism/SharpRestriction/CuspSpanNormBounds/Point.lean"
declarations: ["Formalism.MainNotions.S.ptEntry"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d900cf9764764ba5ac8f8f9e24284c8aeb1e170e97e0052be44fda5a26b0d152", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 2, "verified": 1, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.MainNotions.S`. It contains three definitions and no theorems or instances.

Throughout, `K` denotes an arbitrary type in an arbitrary universe, written as `Type*` in the source, and is equipped with a zero element via an implicit `[Zero K]` assumption whenever required. Natural-number indices are denoted by `i`, `j`, and `s`.

No declaration is marked noncomputable. There are no additional ambient assumptions, notation declarations, or global variables beyond those appearing in the individual definitions.

`Formalism.MainNotions.S.Point` is a type family. For `K : Type*` and `i : ℕ`, the type `Point K i` lies in the same universe as `K`; the source writes the result universe as `Type _`, which is inferred from `K`. The matrix defined by `ptMat` also has entries in `K` and therefore lies in the same universe as `K`.

---

## D1. `Formalism.MainNotions.S.ptEntry`

For a type `K` with zero, `ptEntry` is a recursively defined function taking:

- an explicit finite list of pairs `(t, s)` where `t : K` and `s : ℕ`;
- an explicit natural number `i`;
- an explicit natural number `j`;

and returning an element of `K`. The parameters `K` and the zero structure on `K` are implicit.

The definition recurses on the list.

- On the empty list, it returns `0`.
- On a nonempty list whose first entry is `(t, s)` and whose tail is `bs`, the value is determined as follows:
  1. If `i < s` and `j < s`, then the result is `t` if `i + j + 1 = s`, and is `0` otherwise.
  2. Otherwise, if `s ≤ i` and `s ≤ j`, then the result is the recursive call `ptEntry bs (i - s) (j - s)`. In this branch the first component `t` is discarded.
  3. Otherwise, the result is `0`.

Thus, at each nonempty list entry, `ptEntry` either extracts the first component `t` under the first condition, or skips the head entry and shifts both indices down by `s` under the second condition, or returns zero. The first component `t` is not required by `ptEntry` itself to be nonzero.

---

## D2. `Formalism.MainNotions.S.Point`

For a type `K` with zero and a natural number `i`, `Point K i` is a subtype of lists of pairs in `K × ℕ`. The parameters are:

- `K : Type*` explicitly;
- the zero structure on `K` implicitly;
- `i : ℕ` explicitly.

An element of `Point K i` is a list `bs` of pairs `(a, n)` with `a : K` and `n : ℕ`, together with a proof that both of the following hold:

1. For every entry `(a, n)` in `bs`, one has `a ≠ 0` and `1 ≤ n`.
2. The sum of the second components of all entries in `bs` is equal to `i`.

Equivalently, `Point K i` consists of finite lists of nonzero `K`-elements, each carrying a positive natural number, whose associated natural numbers sum to `i`.

---

## D3. `Formalism.MainNotions.S.ptMat`

For a type `K` with zero, a natural number `i`, and a point `p : Point K i`, `ptMat` is an `i × i` matrix over `K`, with rows and columns indexed by `Fin i`. The parameters are:

- `K : Type*` implicitly;
- the zero structure on `K` implicitly;
- `i : ℕ` implicitly;
- the point `p : Point K i` explicitly.

The matrix entry at row index `a : Fin i` and column index `b : Fin i` is defined by applying `ptEntry` to the underlying list of the point `p` and to the natural values of `a` and `b`. Thus, if the underlying list of `p` is `bs`, then the entry in row `a` and column `b` is `ptEntry bs a b`. No further use of the proof conditions in `Point` is made in this definition; only the underlying list is used.
