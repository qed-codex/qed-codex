---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/PeelHomog.lean"
declarations: ["Formalism.GradedWeylDivisibility.lcpeel_support", "Formalism.GradedWeylDivisibility.sliceHomogeneous"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7df01901d9aa4a744966022aaaf8d5296c630fc613e7a31457b07144068528b1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is a noncomputable section. It opens the `MvPolynomial` namespace, and all declarations are placed in the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or assumptions declared once for the whole module beyond those occurring in the individual statements.

In D1, the ring $B$ is an arbitrary type in any universe with a commutative ring structure; $r,n$ are natural numbers. In D2, because the asserted proposition `PeelHomog` quantifies over $B : \mathrm{Type}$ (universe $0$), its expanded form uses a commutative ring whose underlying type lies in `Type`, not a higher universe. Polynomials are multivariate polynomials in the variables $\operatorname{Fin} r \times \operatorname{Fin} n$ over $B$. Exponent vectors are finitely supported functions $\operatorname{Fin} r \times \operatorname{Fin} n \to \mathbb N$. I write $m\setminus x$ for the finitely supported exponent vector obtained from $m$ by erasing the coordinate $x$ (setting it to $0$).

## D1. `Formalism.GradedWeylDivisibility.lcpeel_support`

Let $B$ be a commutative ring, $r,n\in\mathbb N$, $l,j\in\operatorname{Fin} n$, $a_0\in\operatorname{Fin} r$, $k\in\mathbb N$, let $g$ be a polynomial in variables $\operatorname{Fin} r\times\operatorname{Fin} n$ over $B$, and let $d:\operatorname{Fin} r\times\operatorname{Fin} n\to\mathbb N$ be a finitely supported exponent vector. The theorem has implicit parameters $B,r,n$ and explicit parameters, in order,

$$
l,\ j,\ a_0,\ k,\ g,\ d,
$$

together with the hypothesis that the coefficient of the monomial with exponent $d$ in the polynomial $\operatorname{peel}_{l,j,a_0,k}(g)$ is nonzero. Its conclusion is that there exists an exponent vector $m$ in the support of $g$ such that

$$
m(a_0,l)=k
$$

and

$$
d=\bigl(m\setminus(a_0,l)\bigr)\setminus(a_0,j).
$$

There is no assumption $l\ne j$ in this statement.

Proof. Unfold the definition of `peel` as the finite sum over those $m$ in the support of $g$ satisfying $m(a_0,l)=k$, where the summand is the monomial with exponent $(m\setminus(a_0,l))\setminus(a_0,j)$ and coefficient the coefficient of $m$ in $g$. The coefficient of $d$ in this sum is the sum of the coefficients of the summands. Since this coefficient is nonzero, one summand has nonzero coefficient at $d$, using `Finset.exists_ne_zero_of_sum_ne_zero`. That summand is indexed by some $m$ in the filtered support, so $m$ lies in the support of $g$ and satisfies $m(a_0,l)=k$. The coefficient of $d$ in that monomial is nonzero; by `coeff_monomial`, this is possible only when $d$ equals the erased exponent $(m\setminus(a_0,l))\setminus(a_0,j)$, and the nonzero assumption rules out the other branch. Hence the stated $m$ and equality exist.

## D2. `Formalism.GradedWeylDivisibility.sliceHomogeneous`

The theorem has no explicit parameters. It asserts the proposition `PeelHomog`. Expanded, this means the following. Let $B$ be a type in `Type` with a commutative ring structure, let $r,n\in\mathbb N$, let $l,j\in\operatorname{Fin} n$ with $l\ne j$, let $a_0\in\operatorname{Fin} r$, let $\omega:\operatorname{Fin} r\times\operatorname{Fin} n\to\mathbb N$ be a finitely supported exponent vector, let $k\in\mathbb N$, and let $g$ be a polynomial in variables $\operatorname{Fin} r\times\operatorname{Fin} n$ over $B$. Assume that $g$ is weighted homogeneous for the weight function `pairW` at $l,j$ with weight $\omega$. Then:

1. The polynomial $\operatorname{peel}_{l,j,a_0,k}(g)$ is weighted homogeneous for the same weight function `pairW` with weight $\omega\setminus(a_0,l)$.

2. For every exponent vector $m$ in the support of $\operatorname{peel}_{l,j,a_0,k}(g)$, one has

$$
m(a_0,l)=0
\quad\text{and}\quad
m(a_0,j)=0.
$$

Proof. The proof introduces all quantified variables of `PeelHomog` and splits the required conjunction into the two assertions above.

For the first assertion, one must show that every nonzero coefficient of $\operatorname{peel}_{l,j,a_0,k}(g)$ occurs at an exponent whose weight under `pairW` is $\omega\setminus(a_0,l)$. Let $d$ be such an exponent with nonzero coefficient in the peel. By D1, there is $m$ in the support of $g$ with $m(a_0,l)=k$ and

$$
d=(m\setminus(a_0,l))\setminus(a_0,j).
$$

Since $m$ is in the support of $g$, its coefficient in $g$ is nonzero; by the homogeneity of $g$, its weight under `pairW` is $\omega$. The proof then uses two auxiliary calculations. First, for $l\ne j$, the exponent $m$ decomposes as

$$
m=d+\delta_{(a_0,l)}(m(a_0,l))+\delta_{(a_0,j)}(m(a_0,j)),
$$

where $\delta_x(c)$ denotes the finitely supported exponent vector supported at $x$ with value $c$. Also $d(a_0,l)=0$ and $d(a_0,j)=0$. Second, under the weight function `pairW`, both basis vectors at $(a_0,l)$ and at $(a_0,j)$ have weight equal to the basis vector at $(a_0,l)$, because `pairW` sends any variable whose second coordinate is $j$ to the corresponding variable with second coordinate $l$. Therefore the two single-term contributions combine to a single contribution at $(a_0,l)$ of size $m(a_0,l)+m(a_0,j)$. The auxiliary calculation shows that if an exponent $d$ vanishes at both $(a_0,l)$ and $(a_0,j)$, then the $(a_0,l)$-coordinate of its weight under `pairW` is zero. From the decomposition and the equality of the weight of $m$ with $\omega$, one obtains

$$
\omega
=
\operatorname{weight}_{\operatorname{pairW}}(d)
+
\delta_{(a_0,l)}(m(a_0,l)+m(a_0,j)).
$$

Consequently,

$$
\operatorname{weight}_{\operatorname{pairW}}(d)
=
\omega\setminus(a_0,l).
$$

Thus every nonzero coefficient of the peel has the required weight, proving the first assertion.

For the second assertion, let $m$ be an exponent vector in the support of the peel. Then its coefficient in the peel is nonzero, so D1 applies and gives an exponent $m'$ in the support of $g$ such that

$$
m=(m'\setminus(a_0,l))\setminus(a_0,j).
$$

Evaluating at $(a_0,l)$, the first erasure sets that coordinate to zero; because $l\ne j$, the later erasure at $(a_0,j)$ does not change it, so $m(a_0,l)=0$. Evaluating at $(a_0,j)$, the second erasure sets that coordinate to zero, so $m(a_0,j)=0$. Therefore both required vanishing statements hold. Combining the two assertions proves `PeelHomog`, hence proves `sliceHomogeneous`.
