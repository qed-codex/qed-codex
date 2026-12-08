---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CentralIdempotentOfIrrCharacterOrthogonalCentral.lean"
declarations: ["GlobalTheory.GLq.ZOrth.zOf_eq_alg", "GlobalTheory.GLq.ZOrth.ip_simple", "GlobalTheory.GLq.ZOrth.zorth"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "621b88c13dc8944a9237e6eb526d8436cd85d949110cf9d3bcb6ce1048cdb0a4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespace `GlobalTheory.GLq.ZOrth`. It opens `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, `Polynomial`, `GlobalTheory.BadShare`, and `GlobalTheory.BadShare.Basic`, and uses classical scoped instances. The module is a `noncomputable section`; all declarations listed are theorems.

All group types appearing in the three declarations are quantified as `G : Type`, i.e. in Lean’s universe `Type` (universe 0), not in an arbitrary universe. The coefficient field is $\mathbb C$.

For a finite group $G$:

- `zOf` sends a function $\chi:G\to\mathbb C$ to the element
  

$$
\sum_{x\in G} \operatorname{single}_x\!\left(\frac{\chi(1)}{|G|}\,\chi(x^{-1})\right)
$$

  of the complex monoid algebra $\mathbb C[G]$.
- `zc` sends $\chi$ to the function $x\mapsto \frac{\chi(1)}{|G|}\,\chi(x^{-1})$.
- `alg` sends a function $e:G\to\mathbb C$ to $\sum_{x\in G}\operatorname{single}_x(e(x))$.
- `ip` sends two functions $\alpha,\beta:G\to\mathbb C$ to
  

$$
\frac1{|G|}\sum_{x\in G}\alpha(x)\beta(x^{-1}).
$$

- `IsIrr χ` means that there exists a finite-dimensional complex representation $V$ of $G$ which is simple and whose character is $\chi$.

For a representation $V$, write $\chi_V$ for `V.character`.

## D1. `GlobalTheory.GLq.ZOrth.zOf_eq_alg`

For an implicit type $G:\mathrm{Type}$ with implicit instances `[Group G]` and `[Fintype G]`, and for an explicit function $\chi:G\to\mathbb C$, the theorem states

$$
\operatorname{zOf}(\chi)=\operatorname{alg}(\operatorname{zc}(\chi)).
$$

Both sides are finite sums over the same elements $x\in G$, with the same coefficient

$$
\frac{\chi(1)}{|G|}\chi(x^{-1}).
$$

The proof is by reflexivity: the equality holds definitionally after unfolding `zOf`, `alg`, and `zc`. No earlier named result is used.

## D2. `GlobalTheory.GLq.ZOrth.ip_simple`

For an implicit type $G:\mathrm{Type}$ with implicit instances `[Group G]` and `[Fintype G]`, for explicit finite-dimensional complex representations $V,W:\mathrm{FDRep}\,\mathbb C\,G$, and with implicit simplicity assumptions `[CategoryTheory.Simple V]` and `[CategoryTheory.Simple W]`, the theorem states

$$
\operatorname{ip}(\chi_V,\chi_W)=
\begin{cases}
1, & \text{if } \chi_V=\chi_W,\\
0, & \text{otherwise}.
\end{cases}
$$

The proof proceeds as follows. First it constructs the instance that $|G|$ is invertible in $\mathbb C$, using finiteness and nonzeroness of the cardinality of $G$. It then invokes Mathlib’s character orthonormality theorem `FDRep.char_orthonormal` for $V$ and $W$, which gives

$$
\frac1{|G|}\sum_{x\in G}\chi_V(x)\chi_W(x^{-1})
=
\begin{cases}
1, & \text{if } V\cong W,\\
0, & \text{otherwise}.
\end{cases}
$$

After rewriting `Nat.card G` as `Fintype.card G` and unfolding `ip`, the left side is exactly $\operatorname{ip}(\chi_V,\chi_W)$.

The proof splits on whether there is an isomorphism $V\cong W$. If there is one, `FDRep.char_iso` gives $\chi_V=\chi_W$, so both the orthonormality formula and the desired right-hand side take the value $1$.

If there is no isomorphism, orthonormality gives value $0$. The proof then splits on whether $\chi_V=\chi_W$. If the characters were equal, the orthonormality of $V$ with itself gives value $1$, while the orthonormality of $V$ with $W$, together with absence of an isomorphism and equality of characters, gives value $0$, a contradiction. Hence $\chi_V\neq\chi_W$, and the desired right-hand side is also $0$.

## D3. `GlobalTheory.GLq.ZOrth.zorth`

The theorem is the universal statement: for every type $G:\mathrm{Type}$ with implicit instances `[Group G]` and `[Fintype G]`, for every pair of explicit functions $\chi,\chi':G\to\mathbb C$, and for explicit hypotheses

$$
\operatorname{IsIrr}(\chi),\qquad \operatorname{IsIrr}(\chi'),
$$

the conclusion is the right-associated conjunction of the following three statements:

1. In the complex monoid algebra $\mathbb C[G]$,
   

$$
\operatorname{zOf}(\chi)\operatorname{zOf}(\chi')
   =
   \begin{cases}
   \operatorname{zOf}(\chi), & \text{if } \chi=\chi',\\
   0, & \text{otherwise}.
   \end{cases}
$$

2. The element $\operatorname{zOf}(\chi)$ is central:
   

$$
\forall a\in \mathbb C[G],\qquad
   \operatorname{zOf}(\chi)a=a\,\operatorname{zOf}(\chi).
$$

3. The inner product satisfies
   

$$
\operatorname{ip}(\chi,\chi')
   =
   \begin{cases}
   1, & \text{if } \chi=\chi',\\
   0, & \text{otherwise}.
   \end{cases}
$$

The proof first unpacks the two hypotheses `IsIrr χ` and `IsIrr χ'`, obtaining finite-dimensional complex representations $V$ and $W$, simplicity assumptions for both, and pointwise equalities saying that the character of $V$ is $\chi$ and the character of $W$ is $\chi'$. Using function extensionality, it replaces $\chi$ and $\chi'$ by $\chi_V$ and $\chi_W$.

It then applies `GlobalTheory.BadShare.ZCalc.zc_calc` to $G$ and the simple representation $V$. From that result it extracts three facts about $\operatorname{zc}(\chi_V)$:

- idempotence:
  

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),\operatorname{zc}(\chi_V))
  =
  \operatorname{zc}(\chi_V);
$$

- centrality under convolution:
  

$$
\forall a:G\to\mathbb C,\qquad
  \operatorname{conv}(\operatorname{zc}(\chi_V),a)
  =
  \operatorname{conv}(a,\operatorname{zc}(\chi_V));
$$

- orthogonality against a distinct simple character: for every simple representation $W$ with $\chi_V\neq\chi_W$,
  

$$
\operatorname{conv}(\operatorname{zc}(\chi_V),\operatorname{zc}(\chi_W))=0.
$$

The fourth part of `zc_calc`, involving ranks and dimensions, is not used.

For the first conclusion, the proof rewrites both factors `zOf` using D1, `zOf_eq_alg`, so they become `alg (zc χ_V)` and `alg (zc χ_W)`. It then combines them using `alg_conv` in reverse, converting the product of the two `alg` elements into `alg` of the convolution of their coefficient functions. If $\chi_V=\chi_W$, the right-hand side selects `zOf χ_V`; after replacing $\chi_W$ by $\chi_V$, idempotence of $\operatorname{zc}(\chi_V)$ under convolution gives the desired equality. If $\chi_V\neq\chi_W$, the orthogonality statement gives that the convolution is zero, and `alg` of the zero function is zero, matching the other branch of the piecewise definition.

For the second conclusion, let $a\in\mathbb C[G]$ be arbitrary. The proof rewrites `zOf χ_V` as `alg (zc χ_V)` using D1, rewrites $a$ as `alg` of its coefficient function using `alg_coeff`, and then uses `alg_conv` in reverse on both sides. This reduces the desired centrality to the centrality under convolution of $\operatorname{zc}(\chi_V)$, which was extracted from `zc_calc`.

For the third conclusion, the proof applies D2, `ip_simple`, to the simple representations $V$ and $W$. After the earlier substitution of characters, this gives exactly

$$
\operatorname{ip}(\chi,\chi')
=
\begin{cases}
1, & \text{if } \chi=\chi',\\
0, & \text{otherwise}.
\end{cases}
$$
