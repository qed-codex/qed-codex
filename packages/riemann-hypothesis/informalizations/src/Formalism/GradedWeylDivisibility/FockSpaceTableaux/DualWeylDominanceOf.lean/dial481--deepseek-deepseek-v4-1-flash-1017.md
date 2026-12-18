---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylDominanceOf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the dual Weyl dominance theorem from the bideterminant-span hypothesis. It states that, assuming the integer dual Weyl modules are spanned over $\mathbb Z$ by bideterminants whose shape degree equals $\nu$, every monomial occurring in any element of a dual Weyl module has row-degree partial sums bounded above by those of the zero-extended weight $\nu^{(r)}$, and its total row degree equals the total weight. The central combinatorial idea is that extending a weight by zeros across additional rows preserves all initial partial sums; the main proof is a linear-span induction using bideterminant dominance for the bideterminant generators.

Work in the polynomial ring $\mathbb Z[X_{a,s} : 0\le a<r,\ 0\le s<n]$ in $r\times n$ indeterminates. For natural numbers $r,n$ and a weight $\nu:\{0,\dots,n-1\}\to\mathbb N$, let $\nu^{(r)}:\{0,\dots,r-1\}\to\mathbb N$ be the zero extension of $\nu$ to $r$ rows:
\[
\nu^{(r)}(a)=
\begin{cases}
\nu(a), & a<n,\\
0, & a\ge n.
\end{cases}
\]
For a monomial $m$ (viewed as an exponent function $\{0,\dots,r-1\}\times\{0,\dots,n-1\}\to\mathbb N$), write $\rho(m)(a)=\sum_{s=0}^{n-1} m(a,s)$ for its degree in the variables of row $a$. For a polynomial $f$, its support is the set of monomials whose coefficient in $f$ is nonzero.

The *integer dual Weyl module* $W_{\mathbb Z}(r,n,\nu)$ is the $\mathbb Z$-submodule of $\mathbb Z[X_{a,s}]$ consisting of all polynomials $f$ that are:
1. column-homogeneous of multidegree $\nu$, meaning $\sum_{a=0}^{r-1} m(a,s)=\nu(s)$ for every monomial $m$ in the support of $f$ and every $0\le s<n$; and
2. invariant under generic column additions: for every $0\le l<j<n$, introducing an auxiliary indeterminate $t$ and applying the $\mathbb Z$-algebra homomorphism sending $X_{a,j}\mapsto X_{a,j}+t X_{a,l}$ (for all $0\le a<r$) and fixing all other $X_{a,s}$ leaves $f$ unchanged.

For $0\le s\le n$ and a row-index tuple $I:\{0,\dots,s-1\}\to\{0,\dots,r-1\}$, the *initial minor* is $\det(X_{I(p),q})_{0\le p,q<s}$. Given $K\in\mathbb N$, sizes $\mathrm{sz}:\{0,\dots,K-1\}\to\mathbb N$ with $\mathrm{sz}(k)\le n$, and row-index tuples $I_k:\{0,\dots,\mathrm{sz}(k)-1\}\to\{0,\dots,r-1\}$, the associated *bideterminant* is the product $\prod_{k=0}^{K-1}\det(X_{I_k(p),q})_{0\le p,q<\mathrm{sz}(k)}$, and its *shape degree* is the tuple $\mathrm{shapeDeg}(\mathrm{sz}):\{0,\dots,n-1\}\to\mathbb N$ defined by $\mathrm{shapeDeg}(\mathrm{sz})(t)=|\{0\le k<K : t<\mathrm{sz}(k)\}|$. A sequence $\nu$ is weakly decreasing if $\nu(0)\ge \nu(1)\ge\cdots\ge\nu(n-1)$. The *bideterminant-span hypothesis* states that for every $r,n$ and every weakly decreasing $\nu$, the module $W_{\mathbb Z}(r,n,\nu)$ is spanned over $\mathbb Z$ by the bideterminants whose shape degree equals $\nu$.

<!-- lean: Formalism.GradedWeylDivisibility.sum_fin_filter_lt_eq_range -->
**Theorem 1 (Partial sums over an initial segment).** Let $N,k$ be natural numbers and let $G:\mathbb N\to\mathbb N$. Then
\[
\sum_{\substack{0\le a<N\\ a<k}} G(a)
=
\sum_{i=0}^{\min(N,k)-1} G(i).
\]

**Proof.** The left-hand side is the sum of $G(i)$ over $0\le i<N$ with $i<k$, and it is therefore the same as the sum of $G(i)$ over those $i$ satisfying $i<\min(N,k)$. This is exactly the right-hand side. ∎

<!-- lean: Formalism.GradedWeylDivisibility.rowNu_partial_sum -->
**Theorem 2 (Partial sums of the zero extension).** Let $n\le r$, let $\nu:\{0,\dots,n-1\}\to\mathbb N$, and let $\nu^{(r)}$ be its zero extension to $r$ rows. For every natural number $k$,
\[
\sum_{\substack{0\le a<r\\ a<k}} \nu^{(r)}(a)
=
\sum_{\substack{0\le t<n\\ t<k}} \nu(t).
\]

**Proof.** Define $G:\mathbb N\to\mathbb N$ by $G(i)=\nu(i)$ for $i<n$ and $G(i)=0$ for $i\ge n$. Then $\nu^{(r)}(a)=G(a)$ for $0\le a<r$, and $G(t)=\nu(t)$ for $0\le t<n$. Applying Theorem 1 with $N=r$ to the left-hand side and with $N=n$ to the right-hand side reduces the assertion to
\[
\sum_{i=0}^{\min(r,k)-1} G(i)
=
\sum_{i=0}^{\min(n,k)-1} G(i).
\]
Since $n\le r$, we have $\min(n,k)\le \min(r,k)$. The extra indices in the longer range satisfy $i\ge \min(n,k)$ and $i<\min(r,k)$. If such an $i$ were $<n$, then because $i<\min(r,k)\le k$ we would get $i<\min(n,k)$, a contradiction. Hence $i\ge n$, so $G(i)=0$. Thus the extra terms vanish and the two sums agree. The hypothesis $n\le r$ is used exactly here to compare the two initial ranges. ∎

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleDominanceOfSpan -->
**Theorem 3 (Dual Weyl dominance from the bideterminant span).** Assume the bideterminant-span hypothesis. Then for every $r,n$ and every weakly decreasing $\nu:\{0,\dots,n-1\}\to\mathbb N$ with $n\le r$, every $f\in W_{\mathbb Z}(r,n,\nu)$, every monomial $m$ in the support of $f$, and every natural number $k$, one has
\[
\sum_{\substack{0\le a<r\\ a<k}} \rho(m)(a)
\le
\sum_{\substack{0\le a<r\\ a<k}} \nu^{(r)}(a),
\]
and
\[
\sum_{a=0}^{r-1} \rho(m)(a)
=
\sum_{a=0}^{r-1} \nu^{(r)}(a).
\]

**Proof.** Assume the bideterminant-span hypothesis. Fix $r,n,\nu$ with $n\le r$ and $\nu$ weakly decreasing. First record the total identity
\[
\sum_{a=0}^{r-1} \nu^{(r)}(a)=\sum_{t=0}^{n-1} \nu(t).
\]
This follows from Theorem 2 with $k=r$: the condition $a<r$ is automatic on the left, and $t<r$ is automatic on the right because $t<n\le r$. The hypothesis $n\le r$ is used here.

Now let $f\in W_{\mathbb Z}(r,n,\nu)$. By the bideterminant-span hypothesis, $f$ lies in the $\mathbb Z$-span of the bideterminants whose shape degree equals $\nu$. We prove the desired assertion for every element of this span by induction on the span.

For the zero element, the support is empty, so there is nothing to prove. If the assertion holds for polynomials $x$ and $y$, then the support of $x+y$ is contained in the union of the supports of $x$ and $y$. Hence any monomial $m$ in the support of $x+y$ occurs in the support of $x$ or of $y$, and the corresponding inequalities for that summand give the inequalities for $x+y$. If the assertion holds for $x$, then it holds for every integer scalar multiple $c x$: when $c=0$ the support is empty, and when $c\ne0$ the support of $c x$ is contained in the support of $x$. Thus the assertion is stable under addition and scalar multiplication.

It remains to check a bideterminant generator $g$ whose shape degree $\mathrm{shapeDeg}(\mathrm{sz})$ equals $\nu$. The bideterminant dominance lemma gives, for every monomial $m$ in the support of $g$, the corresponding partial row-degree inequalities and total row-degree equality relative to $\mathrm{shapeDeg}(\mathrm{sz})=\nu$. Theorem 2 translates the initial partial sums between the length-$n$ weight $\nu$ and its length-$r$ zero extension $\nu^{(r)}$, and the total identity above handles the total degree. Therefore the required inequalities and total equality hold for every monomial in the support of $g$.

By span induction, every $f\in W_{\mathbb Z}(r,n,\nu)$ has the asserted dominance property. The weak-decreasing hypothesis on $\nu$ is used to invoke the bideterminant-span hypothesis, which is assumed only for weakly decreasing weights. ∎
