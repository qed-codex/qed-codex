---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/FourierIsometryOnNormKernel.lean"
declarations: ["Formalism.LogVandermondeBounds.product_first_zeroth_parts.gauss_operator_mul_adjoint_eq", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.fourier_eq_down_comp_gauss"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a4655c66486732a33dc35145322e53a4ea63859b01c890519593fdef3ead3141", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.LogVandermondeBounds.product_first_zeroth_parts` and opens `Finset`. The two listed theorems are closed proofs of propositions defined in the reference material; they have no explicit parameters. In the helper section the ambient variables are a type `k` with `Field`, `Fintype`, and `DecidableEq` structures and a natural number `r`, but the theorem types themselves quantify their own field `k`. In the two proposition definitions unfolded below, the quantified field is a `k : Type`, i.e. it lies in `Type` (universe 0), not an arbitrary universe. No declaration in the module is marked noncomputable. All sums are finite sums; `kˣ` denotes the units of `k`, and `Fin r → k` is the function type used for vectors of length `r`.

D1. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.gauss_operator_mul_adjoint_eq`

This theorem has type `GaussOperatorProductFormula`. Unfolded, it states:

For every type `k` with `Field k`, `Fintype k`, and `DecidableEq k`, every natural number `r`, every additive character `ψ : AddChar k ℂ`, if `ψ ≠ 1` (where `1` is the trivial additive character), then for every function `φ : (Fin r → k) → ℂ` and every `f : Fin r → k`,

$$
\operatorname{opGs}(\psi,\operatorname{opGsStar}(\psi,\varphi),f)
=
(\#k)\,\varphi(f)-\operatorname{nmP}(\varphi,f),
$$

where `#k` is the cardinality of `k`, cast to `ℂ`.

Proof outline. The proof first expands the definitions of `opGs` and `opGsStar` and rewrites the left side as the double sum

$$
\sum_{d\in k^\times}\sum_{u\in k^\times}
\psi(u d)\,\psi(-d)\,\varphi(u\cdot f).
$$

Here one uses the private identity $\overline{\psi(a)}=\psi(-a)$ and reindexes the units in the sum.

For each fixed unit `u`, the inner sum over `d` is evaluated by the private units-sum identity

$$
\sum_{d\in k^\times}F(d)=\sum_{t\in k}F(t)-F(0),
$$

applied to $F(t)=\psi((u-1)t)$. Since additive characters satisfy $\psi(0)=1$, this gives

$$
\sum_{d\in k^\times}\psi(u d)\psi(-d)
=
\sum_{t\in k}\psi((u-1)t)-1.
$$

The character-sum identity for the nontrivial character `ψ` then gives

$$
\sum_{t\in k}\psi((u-1)t)
=
\begin{cases}
\#k,& u=1,\\
0,& u\ne 1,
\end{cases}
$$

so the inner sum is $\#k-1$ when `u=1` and $-1$ otherwise.

Substituting this back into the double sum yields

$$
\#k\,\varphi(f)-\sum_{u\in k^\times}\varphi(u\cdot f).
$$

The final sum is exactly $\operatorname{nmP}(\varphi,f)$, by the definition of `nmP` as the sum over units of `diaP`. This proves the claimed equality.

D2. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.fourier_eq_down_comp_gauss`

This theorem has type `FourierEqDownGauss`. Unfolded, it states:

For every type `k` with `Field k`, `Fintype k`, and `DecidableEq k`, every natural number `r`, every additive character `ψ : AddChar k ℂ`, and every function `φ : (Fin r → k) → ℂ`, if

$$
\forall f : Fin r → k,\quad f\ne 0 \implies \operatorname{nmP}(\varphi,f)=0,
$$

then for every `x : Fin r → k`,

$$
\operatorname{opFF}(\psi,\varphi,x)
=
\operatorname{opD}(\operatorname{opGs}(\psi,\varphi),x).
$$

There is no nontriviality hypothesis on `ψ` in this theorem.

Proof outline. The proof first computes the right side. Expanding `opD` and `opGs` and interchanging the two finite sums gives, for fixed `x`,

$$
\operatorname{opD}(\operatorname{opGs}(\psi,\varphi),x)
=
\sum_{c\in k^\times}\sum_{\substack{g\\ \operatorname{pair}(g,x)=1}}
\psi(c)\,\varphi(c\cdot g).
$$

For each unit `c`, the inner sum is reindexed by the permutation $g\mapsto c\cdot g$. Using the private identity

$$
\operatorname{pair}(c\cdot g,x)=c\,\operatorname{pair}(g,x),
$$

the condition $\operatorname{pair}(g,x)=1$ becomes $\operatorname{pair}(c\cdot g,x)=c$. Hence the inner sum becomes

$$
\sum_{h}
\mathbf 1_{\operatorname{pair}(h,x)=c}\,
\psi(\operatorname{pair}(h,x))\,\varphi(h).
$$

Now summing over `c` and applying the private units-sum identity again, for fixed `h` one gets

$$
\sum_{c\in k^\times}
\mathbf 1_{\operatorname{pair}(h,x)=c}\,
\psi(\operatorname{pair}(h,x))\,\varphi(h)
=
\begin{cases}
0,& \operatorname{pair}(h,x)=0,\\
\psi(\operatorname{pair}(h,x))\,\varphi(h),& \operatorname{pair}(h,x)\ne 0.
\end{cases}
$$

Therefore

$$
\operatorname{opD}(\operatorname{opGs}(\psi,\varphi),x)
=
\sum_{h}
\mathbf 1_{\operatorname{pair}(h,x)\ne 0}\,
\psi(\operatorname{pair}(h,x))\,\varphi(h).
\tag{1}
$$

Next, expanding `opFF`, one has

$$
\operatorname{opFF}(\psi,\varphi,x)
=
\sum_{g\ne 0}\psi(\operatorname{pair}(g,x))\,\varphi(g).
$$

Splitting according to whether $\operatorname{pair}(g,x)$ is zero gives

$$
\operatorname{opFF}(\psi,\varphi,x)
=
\sum_{g}
\mathbf 1_{\operatorname{pair}(g,x)\ne 0}\,
\psi(\operatorname{pair}(g,x))\,\varphi(g)
+
\sum_{\substack{g\ne 0\\ \operatorname{pair}(g,x)=0}}\varphi(g).
\tag{2}
$$

The first sum in (2) is exactly the expression (1). It remains to show the second sum vanishes.

The vanishing uses the private orbit-sum lemma. Let $P(g)$ be the predicate $g\ne 0$ and $\operatorname{pair}(g,x)=0$. This predicate is invariant under scaling by units, because

$$
\operatorname{pair}(c\cdot g,x)=c\,\operatorname{pair}(g,x)
$$

and $c\ne 0$. Also $P(g)$ implies $g\ne 0$. For each such `g`, the hypothesis on `φ` gives

$$
\sum_{c\in k^\times}\varphi(c\cdot g)=\operatorname{nmP}(\varphi,g)=0.
$$

Averaging over the unit action therefore gives

$$
\sum_{\substack{g\ne 0\\ \operatorname{pair}(g,x)=0}}\varphi(g)=0.
$$

Combining this with (2) and (1) yields

$$
\operatorname{opFF}(\psi,\varphi,x)
=
\operatorname{opD}(\operatorname{opGs}(\psi,\varphi),x),
$$

as claimed.
