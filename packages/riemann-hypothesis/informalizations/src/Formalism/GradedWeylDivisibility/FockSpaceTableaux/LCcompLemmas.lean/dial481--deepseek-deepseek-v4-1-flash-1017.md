---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LCcompLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.lccompW", "Formalism.GradedWeylDivisibility.lccomp_pairW_col", "Formalism.GradedWeylDivisibility.lccomp_colAddGen_monomial_homog", "Formalism.GradedWeylDivisibility.lccomp_colAddGen_homog", "Formalism.GradedWeylDivisibility.lccomp_component_colAddGen", "Formalism.GradedWeylDivisibility.lccomp_degreeOf_component_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "148cd2e650b9e8d9dcc078671d43b8f7f4a28da1aeff8faafd36ffb51aad8bcf", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 6, "wrong": 2}
---

# Setting

All declarations are in the namespace `Formalism.GradedWeylDivisibility` and inside a noncomputable section. The `MvPolynomial` namespace is opened. No ambient variables are declared once for all; each declaration introduces its own parameters. No local notation is introduced.

For a type $\sigma$ and commutative ring $R$, write $R[X_\sigma]$ for the multivariate polynomial ring with one variable $X_a$ for each $a\in\sigma$. For a weight map $w:\sigma\to M$ into an additive commutative monoid $M$, `Finsupp.weight w d` denotes the weighted sum $\sum_a d(a)w(a)$ for a finitely supported exponent vector $d$. The predicate `IsWeightedHomogeneous w p m` means that every monomial of $p$ has weighted degree $m$. The polynomial `weightedHomogeneousComponent w m p` is the sum of the monomials of $p$ whose weighted degree is $m$. Also, `degreeOf i p` is the degree of $p$ in the variable $i$.

All types mentioned below as universe-polymorphic may lie in arbitrary universes; none is forced to lie in Type 0.

---

## D1. `Formalism.GradedWeylDivisibility.lccompW`

Parameters, in order:

- $r,n:\mathbb N$, implicit;
- $l,j:\mathrm{Fin}(n)$, explicit.

The definition introduces a function

$$
\operatorname{lccompW}(l,j): \operatorname{Option}(\mathrm{Fin}(r)\times \mathrm{Fin}(n)) \to \operatorname{Finsupp}(\mathrm{Fin}(r)\times \mathrm{Fin}(n),\mathbb N).
$$

Its value at `none` is the zero finitely supported function. Its value at `some v` is `pairW l j v`, using the referenced definition `Formalism.GradedWeylDivisibility.pairW`.

---

## D2. `Formalism.GradedWeylDivisibility.lccomp_pairW_col`

Parameters, in order:

- $r,n:\mathbb N$, implicit;
- $l,j:\mathrm{Fin}(n)$, explicit;
- $b:\mathrm{Fin}(r)$, explicit.

The statement is

$$
\operatorname{pairW}(l,j)(b,l) = \operatorname{single}((b,l),1),
$$

where the right side is the finitely supported function taking value $1$ at $(b,l)$ and $0$ elsewhere.

Proof: unfold the definition of `pairW`. The definition splits on whether the second coordinate of the input equals $j$. At the input $(b,l)$, both branches give the same single-supported function at $(b,l)$ with value $1$, so each branch is immediate by reflexivity.

---

## D3. `Formalism.GradedWeylDivisibility.lccomp_image_var_homog`

Parameters, in order:

- $B$, implicit, a universe-polymorphic type with a `CommRing` structure;
- $r,n:\mathbb N$, implicit;
- $l,j:\mathrm{Fin}(n)$, explicit;
- $v:\mathrm{Fin}(r)\times \mathrm{Fin}(n)$, explicit.

Let $x_a$ denote the polynomial variable indexed by $a\in\operatorname{Option}(\mathrm{Fin}(r)\times \mathrm{Fin}(n))$. Consider the polynomial

$$
p_v =
\begin{cases}
  x_{\operatorname{some} v} + x_{\operatorname{none}} x_{\operatorname{some}(v_1,l)}, & \text{if } v_2 = j,\\
  x_{\operatorname{some} v}, & \text{otherwise},
\end{cases}
$$

in $B[X_{\operatorname{Option}(\mathrm{Fin}(r)\times \mathrm{Fin}(n))}]$, where $v=(v_1,v_2)$.

The theorem states that $p_v$ is weighted homogeneous with respect to the weight map `lccompW l j`, with weight

$$
\operatorname{pairW}(l,j)(v).
$$

Proof: split on whether $v_2=j$. If $v_2=j$, then $p_v$ is the sum of $x_{\operatorname{some} v}$ and the product $x_{\operatorname{none}}x_{\operatorname{some}(v_1,l)}$. Each variable is weighted homogeneous with the weight assigned by `lccompW l j`; in particular `none` has weight $0$, `some v` has weight $\operatorname{pairW}(l,j)(v)$, and `some(v_1,l)` has weight $\operatorname{pairW}(l,j)(v_1,l)$. The product has weight $0+\operatorname{pairW}(l,j)(v_1,l)$. By D2, $\operatorname{pairW}(l,j)(v_1,l)=\operatorname{single}((v_1,l),1)$, and since $v_2=j$, the same is true of $\operatorname{pairW}(l,j)(v)$. Thus the two summands have the same weight, and their sum is weighted homogeneous. If $v_2\ne j$, then $p_v=x_{\operatorname{some} v}$, which is weighted homogeneous directly.

---

## D4. `Formalism.GradedWeylDivisibility.lccomp_colAddGen_monomial_homog`

Parameters, in order:

- $B$, implicit, a universe-polymorphic type with a `CommRing` structure;
- $r,n:\mathbb N$, implicit;
- $l,j:\mathrm{Fin}(n)$, explicit;
- $d:\mathrm{Fin}(r)\times \mathrm{Fin}(n)\to_{\mathrm{fs}}\mathbb N$, explicit;
- $a:B$, explicit.

Here $d$ is a finitely supported exponent vector, and `monomial d a` is the monomial with exponent vector $d$ and coefficient $a$. The theorem states that its image under `colAddGen B l j` is weighted homogeneous with respect to `lccompW l j`, with weight

$$
\operatorname{Finsupp.weight}(\operatorname{pairW}(l,j),d)
  =
  \sum_{v} d(v)\cdot \operatorname{pairW}(l,j)(v),
$$

where the sum is taken in the additive monoid of finitely supported functions on $\mathrm{Fin}(r)\times \mathrm{Fin}(n)$.

Proof: the proof uses the algebra homomorphism property of `colAddGen`. The image of the monomial is the constant coefficient $a$ times the product over the support of $d$ of the corresponding variable images raised to the powers $d(v)$. For each $v$, D3 says that the relevant variable image is weighted homogeneous with weight $\operatorname{pairW}(l,j)(v)$; raising to $d(v)$ multiplies that weight by $d(v)$. The product is therefore weighted homogeneous with weight $\sum_v d(v)\operatorname{pairW}(l,j)(v)$. The constant $a$ has weight $0$, and multiplying by it adds $0$. Finally the sum is identified with `Finsupp.weight (pairW l j) d`.

---

## D5. `Formalism.GradedWeylDivisibility.lccomp_colAddGen_homog`

Parameters, in order:

- $B$, implicit, a universe-polymorphic type with a `CommRing` structure;
- $r,n:\mathbb N$, implicit;
- $l,j:\mathrm{Fin}(n)$, explicit;
- $\omega:\mathrm{Fin}(r)\times \mathrm{Fin}(n)\to_{\mathrm{fs}}\mathbb N$, explicit;
- $f\in B[X_{\mathrm{Fin}(r)\times \mathrm{Fin}(n)}]$, explicit;
- a hypothesis $h_f$: `IsWeightedHomogeneous (pairW l j) f ω`, explicit.

The theorem states: if $f$ is weighted homogeneous with respect to `pairW l j` with weight $\omega$, then its image `colAddGen B l j f` is weighted homogeneous with respect to `lccompW l j`, with the same weight $\omega$.

Proof: write $f$ as the finite sum of its monomials over its support. Since `colAddGen` is additive, its image is the corresponding finite sum of the images of those monomials. For each exponent vector $d$ in the support, D4 gives that the image of the monomial with exponent $d$ and coefficient $\operatorname{coeff}(d,f)$ is weighted homogeneous with weight `Finsupp.weight (pairW l j) d`. The hypothesis $h_f$ says that this weight is $\omega$ for every $d$ in the support. Therefore all summands are weighted homogeneous with the same weight $\omega$, and so their sum is weighted homogeneous with weight $\omega$.

---

## D6. `Formalism.GradedWeylDivisibility.lccomp_sum_components`

Parameters, in order:

- $R$, implicit, a universe-polymorphic type with a `CommRing` structure;
- $\sigma$, implicit, a universe-polymorphic type;
- $M$, implicit, a universe-polymorphic type with an `AddCommMonoid` structure and a `DecidableEq` structure;
- $w:\sigma\to M$, explicit;
- $f\in R[X_\sigma]$, explicit;
- $T$, a finite set of elements of $M$, explicit;
- a hypothesis $h_T$: for every exponent vector $d$ in the support of $f$, the weighted degree `Finsupp.weight w d` belongs to $T$, explicit.

The conclusion is

$$
f = \sum_{\omega'\in T} \operatorname{weightedHomogeneousComponent}(w,\omega',f).
$$

Proof: compare coefficients at an arbitrary exponent vector $d$. The coefficient of `weightedHomogeneousComponent w ω' f` at $d$ is the coefficient of $f$ at $d$ when `Finsupp.weight w d = ω'`, and is $0$ otherwise. Hence the sum over $\omega'\in T$ contributes the coefficient of $f$ at $d$ exactly when `Finsupp.weight w d` lies in $T$, and otherwise contributes $0$. If `Finsupp.weight w d` is not in $T$, then $h_T$ implies that $d$ is not in the support of $f$, so the coefficient of $f$ at $d$ is also $0$. Thus the two sides have the same coefficient at every $d$.

---

## D7. `Formalism.GradedWeylDivisibility.lccomp_component_colAddGen`

Parameters, in order:

- $B$, implicit, a universe-polymorphic type with a `CommRing` structure;
- $r,n:\mathbb N$, implicit;
- $l,j:\mathrm{Fin}(n)$, explicit;
- $\omega:\mathrm{Fin}(r)\times \mathrm{Fin}(n)\to_{\mathrm{fs}}\mathbb N$, explicit;
- $f\in B[X_{\mathrm{Fin}(r)\times \mathrm{Fin}(n)}]$, explicit.

The theorem states

$$
\operatorname{weightedHomogeneousComponent}
    (\operatorname{lccompW}(l,j),\omega,\operatorname{colAddGen}(B,l,j)(f))
  =
  \operatorname{colAddGen}(B,l,j)
    (\operatorname{weightedHomogeneousComponent}
      (\operatorname{pairW}(l,j),\omega,f)).
$$

In words: `colAddGen B l j` commutes with taking the weighted homogeneous component at weight $\omega$, where the component on the image side uses the weight map `lccompW l j` and the component on the source side uses `pairW l j`.

Proof: let $T$ be the finite set of all `pairW l j`-weights occurring in the support of $f$. By D6, $f$ is the sum over $\beta\in T$ of its `pairW l j`-weighted homogeneous components at $\beta$. Apply `colAddGen` and use additivity, and also use additivity of `weightedHomogeneousComponent`, to rewrite the left side as a sum over $\beta\in T$ of the `lccompW l j`-weighted component at $\omega$ of

$$
\operatorname{colAddGen}(B,l,j)
    (\operatorname{weightedHomogeneousComponent}(\operatorname{pairW}(l,j),\beta,f)).
$$

Each component `weightedHomogeneousComponent (pairW l j) β f` is `pairW l j`-homogeneous of weight $\beta$, so by D5 its image under `colAddGen` is `lccompW l j`-homogeneous of weight $\beta$.

The proof then uses two elementary facts about weighted homogeneous components: if a polynomial is homogeneous of weight $\beta$, then its component at $\beta$ is itself; and if it is homogeneous of weight $\beta$ and $\omega\ne\beta$, then its component at $\omega$ is zero.

If $\omega\in T$, the sum over $\beta\in T$ collapses to the single term $\beta=\omega$, giving the right side. If $\omega\notin T$, then every $\beta\in T$ is different from $\omega$, so every summand is zero; also the `pairW l j`-component of $f$ at $\omega$ is zero by a direct coefficient check (otherwise $\omega$ would lie in $T$). Hence both sides are zero. This proves the equality in all cases.

---

## D8. `Formalism.GradedWeylDivisibility.lccomp_degreeOf_component_le`

Parameters, in order:

- $R$, implicit, a universe-polymorphic type with a `CommRing` structure;
- $\sigma$, implicit, a universe-polymorphic type;
- $M$, implicit, a universe-polymorphic type with an `AddCommMonoid` structure;
- $w:\sigma\to M$, explicit;
- $\omega:M$, explicit;
- $p\in R[X_\sigma]$, explicit;
- $i:\sigma$, explicit.

The conclusion is

$$
\operatorname{degreeOf}(i,\operatorname{weightedHomogeneousComponent}(w,\omega,p))
  \le
  \operatorname{degreeOf}(i,p).
$$

Thus taking a weighted homogeneous component cannot increase the degree in any single variable $i$. There is no decidable-equality assumption on $M$ in the statement; the proof uses classical reasoning.

Proof: use the characterization of the inequality of `degreeOf` via monomials in the support. It suffices to show that every monomial $m$ in the support of the weighted homogeneous component is also in the support of $p$. If $m$ is in the support of the component, its coefficient in the component is nonzero. The coefficient of the component at $m$ is either the coefficient of $p$ at $m$, when `Finsupp.weight w m = ω`, or $0$ otherwise. Therefore `Finsupp.weight w m = ω` and the coefficient of $p$ at $m$ is nonzero, so $m$ is in the support of $p$. The standard monomial-degree estimate for `degreeOf` then gives that the $i$-exponent of $m$ is at most `degreeOf i p`. Hence the degree in variable $i$ of the component is at most that of $p$.
