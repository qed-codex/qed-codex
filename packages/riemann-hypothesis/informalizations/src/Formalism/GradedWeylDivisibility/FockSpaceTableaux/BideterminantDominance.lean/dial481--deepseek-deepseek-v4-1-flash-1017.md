---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/BideterminantDominance.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves the bideterminant dominance theorem. The central object is the product of initial minors of a matrix of formal variables over a commutative ring. The theorem says that every monomial appearing in this product satisfies a prefix dominance inequality for row degrees against shape degrees, together with exact equality of total degrees. The idea is that each initial minor contributes one variable in each of its selected rows and in each of its first few columns; summing these contributions over all factors gives the shape-degree bounds.

Let $R$ be a commutative ring, and fix natural numbers $r,n,K$. For each $j=0,\dots,K-1$, let $s_j$ be a natural number with $0\le s_j\le n$, and let $I_j$ be a choice of $s_j$ row indices among $0,\dots,r-1$. Introduce formal variables $X_{a,t}$ for $0\le a<r$ and $0\le t<n$. For a finitely supported exponent vector $m$ on pairs $(a,t)$, define the row degree
$$ D_a(m)=\sum_{t=0}^{n-1} m(a,t). $$
The initial minor associated with $j$ is
$$ M_j=\det\bigl(X_{I_j(u),v}\bigr)_{0\le u,v<s_j}, $$
using the selected rows and the first $s_j$ columns; when $s_j=0$, this determinant is $1$. The bideterminant is the product
$$ B=\prod_{j=0}^{K-1} M_j. $$
For a column index $t$, define the shape degree
$$ \sigma_t(s)=\#\{\,j\in\{0,\dots,K-1\}: t<s_j\,\}, $$
the number of initial minors whose first $s_j$ columns include column $t$.

We use two elementary facts. First, if $m$ lies in the support of $B$, then there exist exponents $m_j$ in the support of $M_j$ such that $m=\sum_{j=0}^{K-1}m_j$; this follows by expanding the coefficient of $X^m$ in the product as a sum over decompositions. Second, for every natural number $\ell$,
$$ \sum_{t=0}^{\ell-1}\sigma_t(s)=\sum_{j=0}^{K-1}\min(\ell,s_j), $$
because both sides count the pairs $(j,t)$ with $0\le j<K$, $0\le t<\ell$, and $t<s_j$; here the hypothesis $s_j\le n$ ensures that no additional column restriction is hidden.

A monomial occurring in $M_j$ contains exactly one variable in each selected row and in each of the first $s_j$ columns. Thus, for such a monomial $m_j$,
$$ \sum_{a=0}^{r-1}D_a(m_j)=s_j, $$
and for every prefix length $\ell$,
$$ \sum_{a<\ell}D_a(m_j)\le \min(\ell,s_j). $$
If the selected rows are not distinct, the minor vanishes and the assertion is vacuous; otherwise the prefix sum simply counts selected rows lying among the first $\ell$ rows.

<!-- lean: Formalism.GradedWeylDivisibility.bideterminantDominance -->
**Theorem (Bideterminant dominance).** Let $R$ be a commutative ring, let $r,n,K$ be natural numbers, let $s_0,\dots,s_{K-1}$ satisfy $s_j\le n$, and let $I_j$ be a choice of $s_j$ row indices for each $j$. Let $m$ be a finitely supported exponent vector on the $r\times n$ variables, and suppose $m$ lies in the support of the bideterminant $B=\prod_{j=0}^{K-1}M_j$. Then for every natural number $\ell$,
$$ \sum_{a<\ell}D_a(m)\le \sum_{t<\ell}\sigma_t(s), $$
and
$$ \sum_{a=0}^{r-1}D_a(m)=\sum_{t=0}^{n-1}\sigma_t(s). $$

**Proof.** Choose exponents $m_j$ in the support of $M_j$ with $m=\sum_{j=0}^{K-1}m_j$. For any prefix length $\ell$, additivity of row degrees gives
$$ \sum_{a<\ell}D_a(m)
 =\sum_{j=0}^{K-1}\sum_{a<\ell}D_a(m_j)
 \le \sum_{j=0}^{K-1}\min(\ell,s_j)
 =\sum_{t<\ell}\sigma_t(s), $$
where the last equality is the double-counting identity above. This proves the prefix inequality.

For the total degree, additivity and the total row degree of each factor give
$$ \sum_{a=0}^{r-1}D_a(m)
 =\sum_{j=0}^{K-1}\sum_{a=0}^{r-1}D_a(m_j)
 =\sum_{j=0}^{K-1}s_j. $$
Since $s_j\le n$, we have $\sum_j s_j=\sum_j\min(n,s_j)$. Applying the double-counting identity with $\ell=n$ yields
$$ \sum_{j=0}^{K-1}\min(n,s_j)=\sum_{t=0}^{n-1}\sigma_t(s), $$
because every column index $t\in\{0,\dots,n-1\}$ satisfies $t<n$. Hence the total row degree equals the total shape degree, as required.
