---
module: "src/Formalism/FockGram/FockGramProofs/DetSymPow.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central idea of this module is to encode a square matrix by the linear forms given by its rows, then use products of those forms to describe substitution into monomials, and finally record the universal square matrix whose entries are independent polynomial variables. The four definitions below are the mathematical content.

<!-- lean: Formalism.E.spLin -->
**Definition 1 (Row linear form).** Let $R$ be a commutative ring, let $I$ be a finite index set, and let $A=(a_{ij})_{i,j\in I}$ be a square matrix over $R$. In the multivariate polynomial ring with variables $x_i$ indexed by $I$ and coefficients in $R$, define, for each $i\in I$,

$$
U_i=\sum_{j\in I} a_{ij}x_j .
$$

The row linear form assigned to the $i$-th row is $U_i$. Thus each row of $A$ determines a linear polynomial, and the sum is finite because $I$ is finite.

<!-- lean: Formalism.E.spRow -->
**Definition 2 (Row product).** Let $S$ be a commutative ring, let $J$ be a finite index set, and let $B=(b_{pq})_{p,q\in J}$ be a square matrix over $S$. In the polynomial ring with variables $y_q$ indexed by $J$, set

$$
V_p=\sum_{q\in J} b_{pq}y_q \qquad (p\in J).
$$

For a multiset $s$ over $J$, the row product is

$$
\prod_{p\in s} V_p .
$$

If $\mu_s(p)$ denotes the multiplicity of $p$ in $s$, this product is equivalently

$$
\prod_{p\in J} V_p^{\mu_s(p)} .
$$

For the empty multiset the product is $1$. The construction uses a multiset rather than a set, so repeated indices contribute repeated factors.

<!-- lean: Formalism.E.spHom -->
**Definition 3 (Induced algebra endomorphism).** Let $T$ be a commutative ring, let $K$ be a finite index set, and let $C=(c_{rt})_{r,t\in K}$ be a square matrix over $T$. In the polynomial ring with variables $z_r$ indexed by $K$, define the row linear forms

$$
Q_r=\sum_{t\in K} c_{rt}z_t \qquad (r\in K).
$$

By the universal property of the polynomial ring, there is a unique $T$-algebra endomorphism $\Phi_C$ of the polynomial ring sending

$$
z_r \longmapsto Q_r
$$

for every $r\in K$. Explicitly, if a polynomial is written as

$$
F=\sum_{m} \alpha_m z^m,
$$

where $m:K\to\mathbb N$ is a multi-index and $z^m=\prod_{r\in K}z_r^{m_r}$, then

$$
\Phi_C(F)=\sum_m \alpha_m \prod_{r\in K} Q_r^{m_r}.
$$

Thus the endomorphism substitutes each variable by the corresponding row linear form.

When the same coefficient ring and matrix are used as in the row-product construction, the row product attached to a multiset is exactly the image under this substitution endomorphism of the monomial whose exponent at each index is the multiplicity of that index in the multiset.

<!-- lean: Formalism.E.genMat -->
**Definition 4 (Generic square matrix).** Let $\Lambda$ be any index set. Let $w_{ij}$ be the polynomial variables indexed by pairs $(i,j)\in\Lambda\times\Lambda$ over the integers. The generic square matrix is

$$
G=(w_{ij})_{i,j\in\Lambda},
$$

a square matrix whose rows and columns are indexed by $\Lambda$ and whose entries lie in the integer polynomial ring

$$
\mathbb Z[w_{ij}:(i,j)\in\Lambda\times\Lambda].
$$

The entry in row $i$ and column $j$ is the variable $w_{ij}$. No finiteness condition is imposed on $\Lambda$.
