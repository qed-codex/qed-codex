---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LDrowLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.ldrow_rowAct_diag_eq", "Formalism.GradedWeylDivisibility.ldrow_prod_rowDeg", "Formalism.GradedWeylDivisibility.ldrow_aeval_monomial", "Formalism.GradedWeylDivisibility.ldrow_coeff_rowAct_diag", "Formalism.GradedWeylDivisibility.ldrow_weight_rowW"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a63c3dee7dc0c926ff661c261c73fa758cccc0d85060e1ad6d678669b0df6774", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 1, "verified": 5, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility` and is contained in a `noncomputable section`. It opens the `MvPolynomial` and `Finset` namespaces. There are no definitions, structures, classes, or instances introduced in the module; the declarations are six lemmas/theorems.

Throughout, $R$ is a universe-polymorphic type with a commutative ring structure, and $k,n$ are natural numbers. Thus the polynomial ring is

$$
R[X_v : v \in \operatorname{Fin} k \times \operatorname{Fin} n].
$$

The parameter $R$ in `rowAct` is explicit, while the size parameters $k,n$ are generally implicit; in D1 and D6 the parameter $n$ of `rowAct` is supplied explicitly. No type is required to lie in a fixed universe or in `Type` rather than an arbitrary universe. The notation $C$ denotes the coefficient map into a multivariate polynomial ring, $X_v$ denotes the variable indexed by $v$, and `monomial u c` denotes the monomial with exponent vector $u$ and coefficient $c$.

## D1. `Formalism.GradedWeylDivisibility.ldrow_rowAct_diag_eq`

Let $R$ be a commutative ring, let $k,n$ be natural numbers, and let $t : \operatorname{Fin} k \to R$. Then

$$
\operatorname{rowAct}_R^{\,n}(\operatorname{diag}(t))
=
\operatorname{aeval}_{v \mapsto C(t_{v_1})X_v}.
$$

Here $\operatorname{diag}(t)$ is the diagonal $k \times k$ matrix with entries $t_i$ on the diagonal, and both sides are $R$-algebra endomorphisms of $R[X_v : v \in \operatorname{Fin} k \times \operatorname{Fin} n]$. The right-hand side is the algebra homomorphism determined by sending each variable $X_v$ to $C(t_{v_1})X_v$.

Proof: Unfold the definition of `rowAct`; the image of a variable is a sum over the row index $b$. For the diagonal matrix, all terms vanish except $b=v_1$, leaving exactly $C(t_{v_1})X_v$. The equality of algebra homomorphisms follows by checking the displayed variable images pointwise.

## D2. `Formalism.GradedWeylDivisibility.ldrow_prod_rowDeg`

Let $R$ be a commutative ring, let $k,n$ be natural numbers, let $t : \operatorname{Fin} k \to R$, and let

$$
u : \operatorname{Fin} k \times \operatorname{Fin} n \to_{\mathrm{fin}} \mathbb{N}
$$

be a finitely supported exponent vector. Then

$$
\prod_{v \in \operatorname{supp} u} t_{v_1}^{u(v)}
=
\prod_{a \in \operatorname{Fin} k} t_a^{\operatorname{rowDeg}(u,a)}.
$$

Equivalently, in the notation of the source, the finitely supported product `u.prod (fun v e => t v.1 ^ e)` equals $\prod_{a:\operatorname{Fin}k} t_a^{\operatorname{rowDeg}(u,a)}$.

Proof: Because the index type is finite, rewrite the finitely supported product as a product over all pairs, using exponent zero outside the support. Split the product over the product type $\operatorname{Fin} k \times \operatorname{Fin} n$ into an iterated product over the first coordinate $a$ and the second coordinate $s$. For each fixed $a$, the product

$$
\prod_{s \in \operatorname{Fin} n} t_a^{u(a,s)}
$$

equals $t_a^{\sum_s u(a,s)}$ by the product-of-powers identity. The sum $\sum_s u(a,s)$ is exactly `rowDeg u a`. This proves the stated equality.

## D3. `Formalism.GradedWeylDivisibility.ldrow_aeval_monomial`

Let $R$ be a commutative ring, let $k,n$ be natural numbers, let $t : \operatorname{Fin} k \to R$, let $u : \operatorname{Fin} k \times \operatorname{Fin} n \to_{\mathrm{fin}} \mathbb{N}$, and let $c \in R$. Then

$$
\operatorname{aeval}_{v \mapsto C(t_{v_1})X_v}\bigl(\operatorname{monomial}(u,c)\bigr)
=
\operatorname{monomial}\!\left(
u,\,
c \prod_{a \in \operatorname{Fin} k} t_a^{\operatorname{rowDeg}(u,a)}
\right).
$$

Thus the evaluation map that sends $X_v$ to $C(t_{v_1})X_v$ preserves the exponent vector $u$ and multiplies the coefficient $c$ by the product of the row-wise powers of the entries of $t$.

Proof: Expand the monomial and apply the evaluation map. The coefficient factor is the product over the support of $u$ of $C(t_{v_1})^{u(v)}$, which is the constant polynomial associated to $\prod_{v\in\operatorname{supp}u} t_{v_1}^{u(v)}$. By D2, this product equals $\prod_a t_a^{\operatorname{rowDeg}(u,a)}$. Combining this constant factor with the original coefficient $c$ and rearranging multiplication gives the claimed monomial.

## D4. `Formalism.GradedWeylDivisibility.ldrow_coeff_rowAct_diag`

Let $R$ be a commutative ring, let $k,n$ be natural numbers, let $t : \operatorname{Fin} k \to R$, let $f \in R[X_v : v \in \operatorname{Fin} k \times \operatorname{Fin} n]$, and let $m : \operatorname{Fin} k \times \operatorname{Fin} n \to_{\mathrm{fin}} \mathbb{N}$. Then

$$
\operatorname{coeff}_m\bigl(\operatorname{rowAct}_R^{\,n}(\operatorname{diag}(t))(f)\bigr)
=
\operatorname{coeff}_m(f)\cdot
\prod_{a \in \operatorname{Fin} k} t_a^{\operatorname{rowDeg}(m,a)}.
$$

That is, applying `rowAct` with the diagonal matrix $\operatorname{diag}(t)$ multiplies the coefficient of each monomial $m$ by the same row-wise product.

Proof: First replace `rowAct` with the evaluation map from D1. Then prove the coefficient formula by induction on the polynomial $f$, using the monomial-basis induction principle for multivariate polynomials. In the monomial case $f=\operatorname{monomial}(u,c)$, use D3 to compute the image. Extracting the coefficient of $m$ gives $c\prod_a t_a^{\operatorname{rowDeg}(u,a)}$ when $m=u$, and $0$ otherwise; comparing with $\operatorname{coeff}_m(f)$ gives the formula in both cases. For sums, use additivity of `rowAct` and of coefficient extraction, apply the induction hypotheses to the two summands, and combine using distributivity:

$$
(\operatorname{coeff}_m(p)+\operatorname{coeff}_m(q)) \cdot P
=
\operatorname{coeff}_m(p)\cdot P+\operatorname{coeff}_m(q)\cdot P,
$$

where $P=\prod_a t_a^{\operatorname{rowDeg}(m,a)}$.

## D5. `Formalism.GradedWeylDivisibility.ldrow_weight_rowW`

Let $k,n$ be natural numbers, let $m : \operatorname{Fin} k \times \operatorname{Fin} n \to_{\mathrm{fin}} \mathbb{N}$, and let $a \in \operatorname{Fin} k$. Then

$$
\operatorname{Finsupp.weight}(\operatorname{rowW} k n, m)(a)
=
\operatorname{rowDeg}(m,a).
$$

There is no ring parameter in this statement. The weighted degree of the exponent vector $m$ with respect to `rowW k n`, evaluated at the row index $a$, is exactly the total exponent in row $a$.

Proof: Expand the definition of `Finsupp.weight`. Since the index type is finite, replace the finitely supported sum by a sum over all pairs $(b,s)\in \operatorname{Fin}k\times\operatorname{Fin}n$, using that missing terms have zero coefficient. Then the expression is a sum over $b\in\operatorname{Fin}k$ of an inner sum over $s\in\operatorname{Fin}n$. For $b\ne a$, every term of the inner sum vanishes because `rowW k n (b,s)` is the unit vector concentrated at $b$, hence is zero at $a$. For $b=a$, the corresponding coefficient is $1$, so the inner sum is $\sum_s m(a,s)$, which is `rowDeg m a`. Thus only the $b=a$ term contributes.

## D6. `Formalism.GradedWeylDivisibility.ldrow_rowAct_one`

Let $R$ be a commutative ring, and let $k,n$ be natural numbers. Then

$$
\operatorname{rowAct}_R^{\,n}\bigl(1_{\operatorname{Mat}_k(R)}\bigr)
=
\operatorname{id}_{R[X_v : v\in \operatorname{Fin}k\times\operatorname{Fin}n]}.
$$

Here $1_{\operatorname{Mat}_k(R)}$ is the $k\times k$ identity matrix. The equality is between $R$-algebra endomorphisms of the multivariate polynomial ring.

Proof: By algebra-homomorphism extensionality for multivariate polynomials, it suffices to check the equality on each variable $X_v$. Applying `rowAct` with the identity matrix sends $X_v$ to

$$
\sum_{b\in\operatorname{Fin}k} C(1_{v_1,b})X_{(b,v_2)}.
$$

The identity-matrix entries $1_{v_1,b}$ vanish unless $b=v_1$, so the sum collapses to $X_v$. The identity algebra homomorphism also sends $X_v$ to $X_v$. Hence the two algebra homomorphisms agree on all variables and therefore are equal.
