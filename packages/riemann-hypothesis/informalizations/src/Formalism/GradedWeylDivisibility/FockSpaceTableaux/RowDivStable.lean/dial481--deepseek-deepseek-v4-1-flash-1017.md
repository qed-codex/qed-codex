---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowDivStable.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the dual Weyl submodules are stable under row divided-power operators. The central idea is to encode row divided powers as coefficients of a row-generating algebra homomorphism, prove that coefficient homogeneity is preserved, and then use two commutation identities relating the row-generating map to column addition and to the natural inclusion of indices. All rings below are commutative; no field, topological, or completeness assumptions are used.

Let $R$ be a commutative ring, let $r,n$ be natural numbers, and put $I=[r]\times[n]$, where $[r]$ and $[n]$ are the row and column index sets. Write $R[I]$ for the polynomial ring in variables $z_v$ indexed by $v\in I$. Let $\overline I=I\sqcup\{\star\}$ be obtained by adjoining one extra point $\star$, and let $\iota:I\to\overline I$ be the inclusion. The column weight of an index $v=(i,j)$ is the standard basis vector
\[
\operatorname{colwt}(i,j)=e_j\in\mathbb N^n.
\]
For a finitely supported exponent vector $d:I\to\mathbb N$, its total weight is
\[
\operatorname{wt}(d)=\sum_{v\in I} d(v)\operatorname{colwt}(v).
\]
A polynomial in $R[I]$ is weighted homogeneous of weight $\nu\in\mathbb N^n$ if it is a finite $R$-linear combination of monomials whose total column weight is $\nu$. The zero polynomial is homogeneous of every weight.

For column indices $l,j\in[n]$, define the column-addition algebra homomorphism
$$ \Phi_{l,j}:R[I]\to R[\overline I] $$
by
$$ \Phi_{l,j}(z_{i,c}) =
\begin{cases}
z_{\iota(i,c)}+z_\star z_{\iota(i,l)}, & c=j,\\
z_{\iota(i,c)}, & c\ne j.
\end{cases}
$$
Let $\rho:R[I]\to R[\overline I]$ be the renaming homomorphism sending $z_v$ to $z_{\iota(v)}$. The dual Weyl submodule $V_\nu\subseteq R[I]$ is the intersection of the weighted homogeneous component of weight $\nu$ with the common kernels of all linear maps $\Phi_{l,j}-\rho$ for $l<j$.

For row indices $a,b\in[r]$, define the row-generating algebra homomorphism
$$ T_{a,b}:R[I]\to R[I][t] $$
into the polynomial ring in the formal variable $t$ by
$$ T_{a,b}(z_{i,j})=z_{i,j}+
\begin{cases}
t\,z_{a,j}, & i=b,\\
0, & i\ne b.
\end{cases}
$$
For $k\in\mathbb N$, the row divided-power operator is
$$ D_{a,b,k}(f)=[t^k]\,T_{a,b}(f), $$
the coefficient of $t^k$ in $T_{a,b}(f)$. Row-division stability is the assertion that for every choice of $R,r,n,\nu,a,b,k$ and every $f\in V_\nu$, one has $D_{a,b,k}(f)\in V_\nu$.

<!-- lean: Formalism.GradedWeylDivisibility.rowdiv_mem_dualWeyl_iff -->
**Theorem 1 (Membership criterion).** For every commutative ring $R$, every $r,n$, every weight $\nu\in\mathbb N^n$, and every $f\in R[I]$, one has $f\in V_\nu$ if and only if $f$ is weighted homogeneous of weight $\nu$ and
$$ \Phi_{l,j}(f)=\rho(f) $$
for all $l,j\in[n]$ with $l<j$.

Indeed, this is exactly the definition of $V_\nu$ as the intersection of the weighted homogeneous component and the kernels of the maps $\Phi_{l,j}-\rho$.

<!-- lean: Formalism.GradedWeylDivisibility.CoeffHom -->
**Definition 2 (Coefficient homogeneity).** For $H\in R[I][t]$ and $\mu\in\mathbb N^n$, say that $H$ has coefficient weight $\mu$ if for every $k\in\mathbb N$, the coefficient $[t^k]H$ is weighted homogeneous of weight $\mu$.

<!-- lean: Formalism.GradedWeylDivisibility.CoeffHom.mul -->
**Lemma 3 (Multiplicativity).** If $H$ has coefficient weight $\mu$ and $K$ has coefficient weight $\mu'$, then $HK$ has coefficient weight $\mu+\mu'$.

The coefficient $[t^k](HK)$ is the finite sum of products $[t^i]H\cdot[t^{k-i}]K$. Each product is homogeneous of weight $\mu+\mu'$ because weighted homogeneous polynomials multiply by adding weights, and finite sums of homogeneous polynomials of the same weight remain homogeneous of that weight.

<!-- lean: Formalism.GradedWeylDivisibility.CoeffHom.one -->
**Lemma 4 (Unit).** The constant polynomial $1\in R[I][t]$ has coefficient weight $0$.

Its coefficient at $t^0$ is $1$, which is homogeneous of weight $0$, and all other coefficients are the zero polynomial, which is homogeneous of every weight.

<!-- lean: Formalism.GradedWeylDivisibility.CoeffHom.pow -->
**Lemma 5 (Powers).** If $H$ has coefficient weight $\mu$, then for every $m\in\mathbb N$, the power $H^m$ has coefficient weight $m\mu$, where $(m\mu)_j=m\,\mu_j$ componentwise.

This follows by induction on $m$. The case $m=0$ is Lemma 4. For the inductive step, write $H^{m+1}=H^mH$ and use Lemma 3 together with $(m+1)\mu=m\mu+\mu$.

<!-- lean: Formalism.GradedWeylDivisibility.CoeffHom.prod -->
**Lemma 6 (Finite products).** Let $S$ be a finite set, let $(H_i)_{i\in S}$ be polynomials in $R[I][t]$, and let $(\mu_i)_{i\in S}$ be weights in $\mathbb N^n$. If each $H_i$ has coefficient weight $\mu_i$, then the product $\prod_{i\in S}H_i$ has coefficient weight $\sum_{i\in S}\mu_i$.

This is proved by induction on the finite set $S$. The empty product is $1$ and has weight $0$ by Lemma 4; the induction step uses Lemma 3.

<!-- lean: Formalism.GradedWeylDivisibility.CoeffHom.algebraMap -->
**Lemma 7 (Scalars).** For every $c\in R$, the image of $c$ under the canonical map $R\to R[I][t]$ has coefficient weight $0$.

That image is the constant polynomial in $t$ whose only nonzero coefficient is the constant polynomial $c$ at $t^0$, and constants are homogeneous of weight $0$.

<!-- lean: Formalism.GradedWeylDivisibility.CoeffHom.gen -->
**Lemma 8 (Generators).** Fix $a,b\in[r]$ and $v=(i,j)\in I$. The polynomial
$$ G_v(t)=z_{i,j}+
\begin{cases}
t\,z_{a,j}, & i=b,\\
0, & i\ne b
\end{cases}
$$
has coefficient weight $\operatorname{colwt}(v)=e_j$.

If $i\ne b$, the only nonzero coefficient is $z_{i,j}$ at $t^0$, which is homogeneous of weight $e_j$. If $i=b$, the coefficient at $t^0$ is $z_{i,j}$ and the coefficient at $t^1$ is $z_{a,j}$; both have column weight $e_j$. All remaining coefficients are zero.

<!-- lean: Formalism.GradedWeylDivisibility.CoeffHom.rowGen_monomial -->
**Lemma 9 (Row-generated monomials).** Fix $a,b\in[r]$, a finitely supported exponent vector $d:I\to\mathbb N$, and $c\in R$. Then
$$ T_{a,b}(c\,z^d) $$
has coefficient weight $\operatorname{wt}(d)$.

Because $T_{a,b}$ is an $R$-algebra homomorphism, $T_{a,b}(c\,z^d)$ is the product of the constant $c$ with the powers $G_v(t)^{d(v)}$ for $v$ in the support of $d$. Lemma 7 gives weight $0$ for $c$, Lemma 8 gives weight $\operatorname{colwt}(v)$ for $G_v$, Lemma 5 gives weight $d(v)\operatorname{colwt}(v)$ for $G_v^{d(v)}$, and Lemma 6 sums these weights to $\operatorname{wt}(d)$.

<!-- lean: Formalism.GradedWeylDivisibility.rowDiv_homog -->
**Lemma 10 (Row divided powers preserve homogeneity).** If $f\in R[I]$ is weighted homogeneous of weight $\nu$, then for all $a,b\in[r]$ and $k\in\mathbb N$, the polynomial $D_{a,b,k}(f)$ is weighted homogeneous of weight $\nu$.

Write $f$ as the finite sum of its monomials $c_d z^d$ over the support of $f$. Since $f$ is homogeneous of weight $\nu$, every $d$ in its support satisfies $\operatorname{wt}(d)=\nu$. By Lemma 9, every coefficient of $T_{a,b}(c_d z^d)$ is homogeneous of weight $\nu$. Therefore every coefficient of the finite sum $T_{a,b}(f)$ is homogeneous of weight $\nu$. In particular, the coefficient $[t^k]T_{a,b}(f)=D_{a,b,k}(f)$ has weight $\nu$.

For the optional index set, define the optional row-generating algebra homomorphism
$$ T^{\mathrm{opt}}_{a,b}:R[\overline I]\to R[\overline I][t] $$
by
$$ T^{\mathrm{opt}}_{a,b}(z_\star)=z_\star,\qquad
T^{\mathrm{opt}}_{a,b}(z_{\iota(i,j)})=
z_{\iota(i,j)}+
\begin{cases}
t\,z_{\iota(a,j)}, & i=b,\\
0, & i\ne b.
\end{cases}
$$
For an algebra homomorphism $\phi:R[I]\to R[\overline I]$, let $\phi_*:R[I][t]\to R[\overline I][t]$ denote coefficientwise application, sending $\sum_k c_k t^k$ to $\sum_k \phi(c_k)t^k$.

<!-- lean: Formalism.GradedWeylDivisibility.rowGenO -->
**Definition 11 (Optional row operator).** The map $T^{\mathrm{opt}}_{a,b}$ is the $R$-algebra homomorphism from $R[\overline I]$ to $R[\overline I][t]$ determined on variables by the formulas above.

<!-- lean: Formalism.GradedWeylDivisibility.rowGenO_comp_colAddGen -->
**Lemma 12 (Commutation with column addition).** For all $a,b\in[r]$ and $l,j\in[n]$,
$$ T^{\mathrm{opt}}_{a,b}\circ \Phi_{l,j}
=
(\Phi_{l,j})_*\circ T_{a,b}. $$
Both sides are $R$-algebra homomorphisms $R[I]\to R[\overline I][t]$. It suffices to check equality on each variable $z_{i,c}$. A direct comparison in the cases $c=j$ or $c\ne j$ and $i=b$ or $i\ne b$ shows that both sides give the same polynomial.

<!-- lean: Formalism.GradedWeylDivisibility.rowGenO_comp_rename -->
**Lemma 13 (Commutation with renaming).** For all $a,b\in[r]$,
$$ T^{\mathrm{opt}}_{a,b}\circ \rho
=
\rho_*\circ T_{a,b}. $$
Again both sides are $R$-algebra homomorphisms $R[I]\to R[\overline I][t]$, and checking on a variable $z_{i,j}$ gives the same result on both sides.

<!-- lean: Formalism.GradedWeylDivisibility.rowDiv_colAddGen -->
**Lemma 14 (Preservation of column-addition equalities).** Fix $a,b\in[r]$, $k\in\mathbb N$, $l,j\in[n]$, and $f\in R[I]$. If
$$ \Phi_{l,j}(f)=\rho(f), $$
then
$$ \Phi_{l,j}(D_{a,b,k}(f))=\rho(D_{a,b,k}(f)). $$

Apply Lemma 12 to $f$ and Lemma 13 to $f$. The hypothesis $\Phi_{l,j}(f)=\rho(f)$ makes the left-hand sides of the two resulting equalities coincide, so
$$ (\Phi_{l,j})_*(T_{a,b}(f))=\rho_*(T_{a,b}(f)). $$
Taking the coefficient of $t^k$ on both sides is compatible with coefficientwise application, giving exactly the desired equality for $D_{a,b,k}(f)$.

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleRowDividedPowerStable -->
**Theorem 15 (Row-division stability).** For every commutative ring $R$, every $r,n$, every weight $\nu\in\mathbb N^n$, every $a,b\in[r]$, every $k\in\mathbb N$, and every $f\in R[I]$, if $f\in V_\nu$, then
$$ D_{a,b,k}(f)\in V_\nu. $$

Let $f\in V_\nu$. By Theorem 1, $f$ is weighted homogeneous of weight $\nu$ and satisfies $\Phi_{l,j}(f)=\rho(f)$ for all $l<j$. Lemma 10 shows that $D_{a,b,k}(f)$ is weighted homogeneous of weight $\nu$. Lemma 14 shows that $\Phi_{l,j}(D_{a,b,k}(f))=\rho(D_{a,b,k}(f))$ for all $l<j$. Applying Theorem 1 again gives $D_{a,b,k}(f)\in V_\nu$. Hence the dual Weyl submodules are stable under all row divided-power operators.
