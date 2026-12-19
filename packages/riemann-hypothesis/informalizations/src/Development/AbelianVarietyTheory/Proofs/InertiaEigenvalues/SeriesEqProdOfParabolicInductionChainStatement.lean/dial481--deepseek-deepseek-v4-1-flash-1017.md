---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SeriesEqProdOfParabolicInductionChainStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $p$. The main result is a factorization theorem for polynomials detected by a system of idempotents along a parabolic-induction chain of complex representations of $p$-adic general linear groups. Its central idea is that occurrence of a polynomial is multiplicative along such a chain: an occurrence at the top of the chain must be the product of occurrences on the successive factors.

A system $\mathbf S$ assigns to each natural number $n$ and each polynomial $f\in \mathbb F_p[X]$ an idempotent $E_n(f)$ in the complex group algebra $\mathbb C[\mathrm{GL}_n(\mathbb F_p)]$. These idempotents are central, pairwise orthogonal for distinct polynomials, supported only on monic polynomials of degree $n$ with nonzero constant term, sum to the identity over finite sets, and satisfy the block-multiplication axiom: for $n=a+b$, any vector in a $\mathrm{GL}_n(\mathbb F_p)$-representation fixed by the unipotent radical of the standard $(a,b)$-parabolic and by the embedded idempotents $E_a(f)$ and $E_b(f')$ is fixed by $E_n(ff')$.

A representation pair is a pair $(n,\Pi)$ consisting of a natural number $n$ and a complex representation $\Pi$ of $\mathrm{GL}_n(\mathbb Q_p)$. For such a pair, a polynomial $f$ is said to occur for $(n,\Pi)$ if there is a vector $v$ fixed by the principal congruence subgroup $K_1=\ker(\mathrm{GL}_n(\mathbb Z_p)\to\mathrm{GL}_n(\mathbb F_p))$ such that the idempotent $E_n(f)$ acts nontrivially on $v$ via the lifted $\mathrm{GL}_n(\mathbb F_p)$-action.

A parabolic-induction chain from a representation pair $(n,\Pi)$ with factor list $L$ is generated as follows. The empty list is allowed only when $n=0$ and $\Pi$ is irreducible. If $(k,\Sigma)$ is a representation pair admitting a chain with factor list $L'$, if $\Pi$ and $(m,\mathrm{P})$ are irreducible, and if $\Pi$ maps to the product of $\Sigma$ and $\mathrm{P}$ (meaning $n=k+m$ and there is a nonzero complex-linear map $\Pi\to\Sigma\otimes\mathrm{P}$ intertwining the standard $(k,m)$-parabolic subgroup up to unramified determinant characters), then $(n,\Pi)$ admits the chain with factor list obtained by putting $(m,\mathrm{P})$ in front of $L'$.

<!-- lean: GlobalTheory.T.series_eq_prod_of_parabolic_induction_chain -->
**Theorem 1 (Factorization along a parabolic-induction chain).** Let $p$ be prime, let $\mathbf S$ be a system, let $(n,\Pi)$ be a representation pair, and let $L=((n_1,\Pi_1),\ldots,(n_r,\Pi_r))$ be a finite list of representation pairs. Suppose $(n,\Pi)$ admits a parabolic-induction chain with factor list $L$. If $F\in \mathbb F_p[X]$ occurs for $(n,\Pi)$, then there exist polynomials $f_1,\ldots,f_r\in \mathbb F_p[X]$ such that $f_i$ occurs for $(n_i,\Pi_i)$ for every $i$, and

$$
F=f_1f_2\cdots f_r.
$$

When $r=0$, the right-hand side is the empty product $1$.

Proof. This is the product theorem for systems along induction chains. In the empty-chain case, the chain condition forces the top representation to have degree $0$ and to be irreducible. Since $F$ occurs for $(0,\Pi)$, there is a $K_1$-fixed vector on which $E_0(F)$ acts nontrivially, so $E_0(F)\ne 0$; by the support axiom for $\mathbf S$, $F$ is monic of degree $0$, and hence $F=1$, the empty product. In the inductive step, write $L=(m,\mathrm{P})::L'$. The definition of the chain supplies a tail representation $(k,\Sigma)$ with chain $L'$ and a product relation between the top representation, the tail, and the new factor. The product theorem for one parabolic step factors an occurrence $F$ on the top representation as the product of an occurrence on $(m,\mathrm{P})$ and an occurrence on $(k,\Sigma)$. Applying the induction hypothesis to the tail occurrence and the chain $L'$ expresses the tail occurrence as a product of occurrences on the remaining factors. Combining these gives a list of polynomials of the same length as $L$, pointwise occurring on the corresponding factors, whose product is $F$. The empty product is $1$.
