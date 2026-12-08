---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionCharacterRestrictionDecomp.lean"
declarations: ["GlobalTheory.GLq.HCChar.sum_subgroup", "GlobalTheory.GLq.HCChar.toG_val", "GlobalTheory.GLq.HCChar.card_ker_eq_sum", "GlobalTheory.GLq.HCChar.hc_isChar_and_res_decomp"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7e93b44ef64671436994017f9aeac8f4c1fd0dee030a70f7e0b9fadb03cb6c32", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 1, "verified": 4, "wrong": 0}
---

# Setting

The module lives in the namespace `GlobalTheory.GLq.HCChar`. It opens `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and it uses classical logic (`open scoped Classical`). The entire module is inside a `noncomputable section`; in particular the definition `blocks` is noncomputable.

No ambient variables are declared once for all declarations. Each declaration introduces its own parameters. Where a type is written as `Type` in the source, it is in `Type`, not in an arbitrary universe: this applies to `G` in D1 and to `P` and `M` in D3. The complex numbers are `ℂ`. The module refers to the reference declarations `GlobalTheory.GLq.Gn`, `GlobalTheory.GLq.Mt`, `GlobalTheory.GLq.InPar`, `GlobalTheory.GLq.tl`, `GlobalTheory.GLq.br`, `GlobalTheory.GLq.toG`, `GlobalTheory.GLq.hc`, `GlobalTheory.GLq.res`, `GlobalTheory.GLq.IsChar`, and `GlobalTheory.GLq.IsIrr` as given in the reference material.

---

### D1. `GlobalTheory.GLq.HCChar.sum_subgroup`

Let `G` be a finite group, let `P` be a subgroup of `G`, and let `Φ` be a complex-valued function on `P`. Then

$$
\sum_{p\in P} \Phi(p)
=
\sum_{x\in G}
\begin{cases}
\Phi(x) & \text{if } x\in P,\\
0 & \text{if } x\notin P,
\end{cases}
$$

where in the first case `x` is regarded as the element of `P` whose underlying element of `G` is `x`.

The proof rewrites the sum over the subtype `P` as a sum over the finite set of elements of `G` satisfying membership in `P`. It uses `Finset.sum_subtype` with the filter of `G` by membership in `P`, rewrites the filtered sum by `Finset.sum_filter`, and then checks the two sums termwise: on elements of `P` the conditional is true, and on arbitrary elements of `G` one splits on whether the element lies in `P`.

---

### D2. `GlobalTheory.GLq.HCChar.toG_val`

Let `g` and `m` be natural numbers, with `g` prime. Let `M` be an `m × m` matrix over `ZMod g`, and assume that `M` is a unit of the matrix monoid. Then the group element `toG M` has underlying matrix exactly `M`:

$$
((\operatorname{toG} M) : \operatorname{Mt} g m) = M.
$$

Here `toG M` is the unit attached to `M` when `M` is a unit, and `1` otherwise; the hypothesis says that the unit case applies.

The proof unfolds `toG`, uses the positive branch of the defining `if` supplied by the hypothesis that `M` is a unit, and then reduces by reflexivity.

---

### D3. `GlobalTheory.GLq.HCChar.card_ker_eq_sum`

Let `P` and `M` be groups, with `P` finite, and let `π : P →* M` be a monoid homomorphism. Then, as complex numbers,

$$
(\operatorname{Nat.card}(\ker \pi) : \mathbb{C})
=
\sum_{p\in P}
\begin{cases}
1 & \text{if } \pi(p)=1,\\
0 & \text{otherwise}.
\end{cases}
$$

No finiteness of `M` is assumed.

The proof rewrites the sum of Boolean indicators using `Finset.sum_boole`, identifies `Nat.card` of the kernel with the cardinality of the corresponding finite subtype, and rewrites that subtype cardinality using `Fintype.card_subtype`. The final simplification uses the description of the kernel as the set of elements mapped to the identity.

---

### D4. `GlobalTheory.GLq.HCChar.blocks`

Let `g` be a natural number with a proof that `g` is prime. Let `a`, `b`, and `n` be natural numbers. Let

$$
P \le \operatorname{Gn} g n
$$

be a subgroup. Assume three additional hypotheses:

1. For every `x : Gn g n`,
   

$$
x\in P \quad\Longleftrightarrow\quad \operatorname{InPar}\,a\,(x:\operatorname{Mt} g n).
$$

2. For every `x : Gn g n`, if
   

$$
\operatorname{InPar}\,a\,(x:\operatorname{Mt} g n),
$$

   then both matrices
   

$$
\operatorname{tl}\,a\,(x:\operatorname{Mt} g n)
   \quad\text{and}\quad
   \operatorname{br}\,a\,b\,(x:\operatorname{Mt} g n)
$$

   are units.

3. For all matrices `x y : Mt g n`, if `InPar a x` and `InPar a y`, then
   

$$
\operatorname{tl}\,a\,(x y)
   =
   \operatorname{tl}\,a\,x \cdot \operatorname{tl}\,a\,y
$$

   and
   

$$
\operatorname{br}\,a\,b\,(x y)
   =
   \operatorname{br}\,a\,b\,x \cdot \operatorname{br}\,a\,b\,y.
$$

Under these hypotheses, `blocks a b n P hP hunit hmul` is a monoid homomorphism

$$
P \longrightarrow \operatorname{Gn} g a \times \operatorname{Gn} g b.
$$

Its value on an element `p : P` is the pair

$$
\left(
\operatorname{toG}\bigl(\operatorname{tl}\,a\,((p:\operatorname{Gn} g n):\operatorname{Mt} g n)\bigr),
\quad
\operatorname{toG}\bigl(\operatorname{br}\,a\,b\,((p:\operatorname{Gn} g n):\operatorname{Mt} g n)\bigr)
\right).
$$

The hypotheses ensure that the matrices to which `toG` is applied are units.

For the proof of multiplicativity, take `p q : P`. Using the membership hypothesis, the underlying matrices of `p` and `q` satisfy `InPar a`. The multiplication law `hmul` gives the corresponding multiplicative identities for the `tl` and `br` blocks. The unit hypothesis and `toG_val` identify `toG` of the product block with the product of the corresponding `toG` elements. The proof checks the first and second components separately, using `Units.ext` and `Prod.ext`, and concludes that the proposed map preserves multiplication. This constructs the monoid homomorphism.

---

### D5. `GlobalTheory.GLq.HCChar.hc_isChar_and_res_decomp`

For every natural number `g` together with the fact that `g` is prime, for all natural numbers `a`, `b`, and `n`, if

$$
n = a+b,
$$

then the following two statements hold.

1. For every pair of complex-valued functions
   

$$
\alpha : \operatorname{Gn} g a \to \mathbb{C},
   \qquad
   \beta : \operatorname{Gn} g b \to \mathbb{C},
$$

   if `α` is a character and `β` is a character, then the function
   

$$
\operatorname{hc}\,a\,b\,\alpha\,\beta\,n : \operatorname{Gn} g n \to \mathbb{C}
$$

   is also a character.

2. For every complex-valued function
   

$$
\chi : \operatorname{Gn} g n \to \mathbb{C},
$$

   if `χ` is a character, then there exists a finite list
   

$$
L
$$

   of pairs of complex-valued functions
   

$$
(\alpha,\beta),
   \qquad
   \alpha : \operatorname{Gn} g a \to \mathbb{C},
   \quad
   \beta : \operatorname{Gn} g b \to \mathbb{C},
$$

   such that every pair appearing in `L` consists of irreducible characters:
   

$$
\forall (\alpha,\beta)\in L,\quad
   \operatorname{IsIrr}(\alpha)\ \text{and}\ \operatorname{IsIrr}(\beta),
$$

   and such that for all `x : Gn g a` and `y : Gn g b`,
   

$$
\operatorname{res}\,a\,b\,\chi\,x\,y
   =
   \sum_{(\alpha,\beta)\in L} \alpha(x)\,\beta(y).
$$

The proof proceeds as follows.

First apply `GlobalTheory.GLm.ParBasic.par_basic` to `g`, `a`, `b`, `n`, and the equality `n = a+b`. This provides a subgroup `P ≤ Gn g n` with membership exactly characterized by `InPar a`, together with the unit conditions on the `tl` and `br` blocks, the multiplication laws for those blocks, and the fibre-cardinality formula

$$
\#\{x:\operatorname{Gn} g n \mid
\operatorname{InPar}\,a\,x,\ 
\operatorname{tl}\,a\,x=h_1,\ 
\operatorname{br}\,a\,b\,x=h_2\}
=
g^{ab}
$$

for all `h₁ : Gn g a` and `h₂ : Gn g b`. The proof also obtains the total cardinality formula for `P` from `par_basic`, but does not use it later.

Using D4, define the monoid homomorphism

$$
\pi : P \to \operatorname{Gn} g a \times \operatorname{Gn} g b
$$

by `blocks`. Its value on `p : P` is the pair of `toG` images of the `tl` and `br` blocks of the underlying matrix. By D2, for any element whose `tl` and `br` blocks are units, the underlying matrices of these `toG` elements are exactly the original blocks. Therefore, for `x : Gn g n`, `hx : x ∈ P`, and `h₁`, `h₂`,

$$
\pi(\langle x,hx\rangle)=(h_1,h_2)
$$

is equivalent to

$$
\operatorname{tl}\,a\,x=h_1
\quad\text{and}\quad
\operatorname{br}\,a\,b\,x=h_2.
$$

Next, using D1 `sum_subgroup`, the proof obtains the identity

$$
\sum_{p\in P}
\begin{cases}
f(p) & \text{if } \pi(p)=(h_1,h_2),\\
0 & \text{otherwise},
\end{cases}
=
\sum_{x\in \operatorname{Gn} g n}
\begin{cases}
f(x) & \text{if }
\operatorname{InPar}\,a\,x,\ 
\operatorname{tl}\,a\,x=h_1,\ 
\operatorname{br}\,a\,b\,x=h_2,\\
0 & \text{otherwise}.
\end{cases}
$$

It also uses the membership equivalence for `P` and the cardinality of the subtype `P` to get

$$
(\operatorname{Nat.card} P : \mathbb{C})
=
\#\{x:\operatorname{Gn} g n \mid \operatorname{InPar}\,a\,x\}.
$$

For the first part, assume `α` and `β` are characters. Define a function on `P` by

$$
\varphi(p)=\alpha((\pi p)_1)\,\beta((\pi p)_2).
$$

Using `GlobalTheory.GLm.isChar_comp_hom_and_mul`, this is a character on `P`: compose `α` with the first coordinate projection after `π`, compose `β` with the second coordinate projection after `π`, and multiply the two characters. Applying `GlobalTheory.GLm.IndChar.isChar_induced` to the subgroup `P ≤ Gn g n` gives a character on `Gn g n`, namely the induced mean

$$
x\mapsto
(\operatorname{Nat.card} P)^{-1}
\sum_{y\in \operatorname{Gn} g n}
\begin{cases}
\varphi(y^{-1}xy) & \text{if } y^{-1}xy\in P,\\
0 & \text{otherwise}.
\end{cases}
$$

Using the equality of `Nat.card P` with the cardinality of the `InPar a` set, the equivalence between membership in `P` and `InPar a`, and the formula for `π`, this induced mean is exactly

$$
\operatorname{hc}\,a\,b\,\alpha\,\beta\,n.
$$

Hence `hc a b α β n` is a character.

For the second part, assume `χ` is a character on `Gn g n`. First show that `π` is surjective. For any pair `(h₁,h₂)`, the fibre-cardinality formula from `par_basic` says that the set of `x` satisfying `InPar a x`, `tl a x = h₁`, and `br a b x = h₂` has cardinality `g^{ab}`. Since `g` is prime, this cardinality is positive, so the fibre is nonempty. Choosing such an `x`, its membership in `P` follows from the membership equivalence, and the previous equivalence shows that `π(⟨x,hx⟩)=(h₁,h₂)`. Thus `π` is surjective.

Restrict `χ` to `P` by composing with the subgroup inclusion. This restricted function is a character by `GlobalTheory.GLm.isChar_comp_hom`. Apply `GlobalTheory.GLm.isChar_fibre_mean` to `π` and the restricted character. The resulting function on

$$
\operatorname{Gn} g a \times \operatorname{Gn} g b
$$

is a character, and its value at `(x,y)` is

$$
(\operatorname{Nat.card}(\ker \pi))^{-1}
\sum_{p\in P}
\begin{cases}
\chi(p) & \text{if } \pi(p)=(x,y),\\
0 & \text{otherwise}.
\end{cases}
$$

Apply `GlobalTheory.T.exists_irr_pairs_char_prod_eq_sum` to this character on the product group. It gives a finite list `L` of pairs of complex-valued functions on `Gn g a` and `Gn g b` such that every pair consists of irreducible characters, and such that the character equals the finite sum of products of the paired functions:

$$
\Psi(x,y)=\sum_{(\alpha,\beta)\in L}\alpha(x)\beta(y).
$$

It remains to identify this product character with `res a b χ`. Using D3 `card_ker_eq_sum` for `π`, the identity comparing sums over `P` and over `Gn g n`, and the fibre-cardinality formula at `(1,1)`, one obtains

$$
(\operatorname{Nat.card}(\ker \pi) : \mathbb{C}) = g^{ab}.
$$

Therefore, for arbitrary `x` and `y`, the fibre-mean formula has denominator `g^{ab}`. Unfolding `res`, rewriting this denominator, and using the same sum-comparison identity with `f = χ` shows that

$$
\operatorname{res}\,a\,b\,\chi\,x\,y
=
\Psi(x,y).
$$

Combining this with the decomposition of `Ψ` obtained from `exists_irr_pairs_char_prod_eq_sum` gives

$$
\operatorname{res}\,a\,b\,\chi\,x\,y
=
\sum_{(\alpha,\beta)\in L}\alpha(x)\beta(y),
$$

as required.
