---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockDiagBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the product-dominance property for nonincreasing nonnegative real sequences implies a Fock-space diagonal bound for the row action of diagonal matrices on complex polynomials. The central idea is that a diagonal row action rescales each monomial by a product of row weights; the Fock pairing then decomposes along monomials, so the desired bound reduces termwise to the product-dominance inequality.

Let $r,n$ be natural numbers, and write variables as $x_{a,s}$ with $a\in\{0,\dots,r-1\}$ and $s\in\{0,\dots,n-1\}$. For a matrix $G=(G_{a,b})$, the row action $\rho_G$ is the $\mathbb C$-algebra endomorphism of $\mathbb C[x_{a,s}]$ determined by
$$ \rho_G(x_{a,s})=\sum_{b=0}^{r-1} G_{a,b}x_{b,s}. $$
For an exponent vector $m=(m_{a,s})$ with finite support, put $X^m=\prod_{a,s}x_{a,s}^{m_{a,s}}$ and define the row degree
$$ d_m(a)=\sum_s m_{a,s}. $$
For a vector $v=(v_a)$ of scalars, set
$$ W_m(v)=\prod_a v_a^{d_m(a)}. $$
Also let $[X^m]f$ denote the coefficient of $X^m$ in a polynomial $f$.

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_rowAct_diag_eq -->
**Lemma 1 (Diagonal row action).** Let $\tau=(\tau_a)$ be a complex vector. The row action of the diagonal matrix $\operatorname{diag}(\tau)$ is the substitution endomorphism sending $x_{a,s}$ to $\tau_a x_{a,s}$; equivalently,
$$ \rho_{\operatorname{diag}(\tau)}(x_{a,s})=\tau_a x_{a,s}. $$
Indeed, in the defining sum $\sum_b G_{a,b}x_{b,s}$ for $G=\operatorname{diag}(\tau)$, all terms with $b\neq a$ vanish and the remaining term is $\tau_a x_{a,s}$.

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_prod_rowDeg -->
**Lemma 2 (Grouping row exponents).** For every complex vector $\tau=(\tau_a)$ and every exponent vector $u$,
$$ \prod_{a,s}\tau_a^{u_{a,s}}=\prod_a \tau_a^{d_u(a)}. $$
Grouping the product first by the row index $a$ gives
$$ \prod_{a,s}\tau_a^{u_{a,s}}
=\prod_a\left(\prod_s \tau_a^{u_{a,s}}\right)
=\prod_a \tau_a^{\sum_s u_{a,s}}
=\prod_a \tau_a^{d_u(a)}. $$

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_aeval_monomial -->
**Lemma 3 (Diagonal action on monomials).** For every complex vector $\tau=(\tau_a)$, every exponent vector $u$, and every scalar $c\in\mathbb C$,
$$ \rho_{\operatorname{diag}(\tau)}(cX^u)=c\,W_u(\tau)X^u. $$
Indeed, by Lemma 1 the substitution sends $x_{a,s}$ to $\tau_a x_{a,s}$, hence
$$ \rho_{\operatorname{diag}(\tau)}(cX^u)
=c\prod_{a,s}(\tau_a x_{a,s})^{u_{a,s}}
=c\left(\prod_{a,s}\tau_a^{u_{a,s}}\right)X^u.
 $$
Lemma 2 identifies the scalar factor as $W_u(\tau)$.

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_coeff_rowAct_diag -->
**Lemma 4 (Coefficient scaling).** For every complex vector $\tau=(\tau_a)$, every polynomial $f$, and every exponent vector $m$,
$$ [X^m]\rho_{\operatorname{diag}(\tau)}(f)=W_m(\tau)\,[X^m]f. $$
It suffices to check this on monomials. If $f=cX^u$, Lemma 3 gives $\rho_{\operatorname{diag}(\tau)}(f)=cW_u(\tau)X^u$. Thus the coefficient of $X^m$ is $cW_m(\tau)$ when $u=m$ and is $0$ otherwise; this is exactly $W_m(\tau)$ times the coefficient of $X^m$ in $cX^u$. The general case follows by linearity of both the row action and coefficient extraction.

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_term -->
**Lemma 5 (Conjugate-product identity).** For $z\in\mathbb C$, $w\in\mathbb R$, and $N\in\mathbb N$, identifying $w$ and $N$ with their images in $\mathbb C$,
$$ z w\,\overline{z w}\,N=\bigl(|z|^2w^2N\bigr). $$
Write $z=x+iy$ with $x,y\in\mathbb R$. Since $w$ is real,
$$ z w\,\overline{z w}\,N=(x+iy)w(x-iy)wN=(x^2+y^2)w^2N=|z|^2w^2N. $$

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_term0 -->
**Lemma 6 (Conjugate-product identity without real factor).** For $z\in\mathbb C$ and $N\in\mathbb N$,
$$ z\overline z\,N=\bigl(|z|^2N\bigr). $$
This is the case $w=1$ of the same computation, or directly $z\overline z=|z|^2$.

We now recall the two properties appearing in the main theorem. The product-dominance property says: for every $r$, every nonincreasing nonnegative real vector $t=(t_0,\dots,t_{r-1})$, and all exponent vectors $\mu,\lambda\in\mathbb N^r$, if for every $k$
$$ \sum_{a<k}\mu_a\le \sum_{a<k}\lambda_a $$
and if the total sums are equal, $\sum_a\mu_a=\sum_a\lambda_a$, then
$$ \prod_a t_a^{\mu_a}\le \prod_a t_a^{\lambda_a}. $$

The Fock diagonal bound property says: for every $r,n$, every nonincreasing nonnegative real vector $t=(t_a)$, every $\lambda\in\mathbb N^r$, and every complex polynomial $f$, if every monomial $m$ in the support of $f$ satisfies
$$ \sum_{a<k}d_m(a)\le \sum_{a<k}\lambda_a
\quad\text{for all }k,
\qquad
\sum_a d_m(a)=\sum_a\lambda_a, $$
then
$$ \operatorname{Re}\langle \rho_{\operatorname{diag}(t_{\mathbb C})}f,
 \rho_{\operatorname{diag}(t_{\mathbb C})}f\rangle_{\mathrm F}
\le
\left(\prod_a t_a^{2\lambda_a}\right)
\operatorname{Re}\langle f,f\rangle_{\mathrm F}, $$
where $t_{\mathbb C}$ denotes the diagonal vector $t$ viewed in $\mathbb C$, and $\langle f,g\rangle_{\mathrm F}=\sum_{m\in\operatorname{supp}(f)}([X^m]f)\,\overline{[X^m]g}\,\nu(m)$ is the Fock pairing with factorial weight $\nu(m)=\prod_{v\in\operatorname{supp}(m)}m(v)!$. In particular, for any polynomial $R$ and any finite set $T$ containing the support of $R$,
$$ \langle R,R\rangle_{\mathrm F}
=\sum_{m\in T}([X^m]R)\,\overline{[X^m]R}\,\nu(m),
\qquad
\operatorname{Re}\langle R,R\rangle_{\mathrm F}
=\sum_{m\in T}|[X^m]R|^2\nu(m). $$

Before the theorem, note the elementary inequality: if $\alpha,E,\gamma,\beta$ are real, $\alpha,E,\gamma\ge0$, and $\gamma\le\beta$, then
$$ \alpha\gamma^2E\le \beta^2\alpha E. $$
Indeed, $\gamma^2\le\beta^2$, and multiplying by the nonnegative number $\alpha E$ preserves the inequality.

<!-- lean: Formalism.GradedWeylDivisibility.fockDiagBound_of -->
**Theorem 1 (Product dominance implies Fock diagonal bound).** If the product-dominance property holds, then the Fock diagonal bound property holds.

Assume the product-dominance property. Let $t=(t_a)$ be nonincreasing and nonnegative, let $\lambda\in\mathbb N^r$, and let $f$ be a complex polynomial satisfying the support conditions. Put
$$ S=\operatorname{supp}(f),\qquad
z_m=[X^m]f,\qquad
P_m=W_m(t)=\prod_a t_a^{d_m(a)},\qquad
Q=\prod_a t_a^{\lambda_a}, $$
and let $\phi=\rho_{\operatorname{diag}(t_{\mathbb C})}$.

By Lemma 4,
$$ [X^m]\phi(f)=P_m z_m. $$
In particular, if $m\notin S$, then $z_m=0$, hence $[X^m]\phi(f)=0$. Therefore the support of $\phi(f)$ is contained in $S$.

Using the coefficient expansion of the Fock pairing with $T=S$, we get
$$ \operatorname{Re}\langle \phi(f),\phi(f)\rangle_{\mathrm F}
=\sum_{m\in S}|[X^m]\phi(f)|^2\nu(m). $$
For each $m\in S$, Lemma 5 with $z=z_m$, $w=P_m$, and $N=\nu(m)$ gives
$$ |[X^m]\phi(f)|^2\nu(m)
=|P_m z_m|^2\nu(m)
=|z_m|^2P_m^2\nu(m). $$
Thus
$$ \operatorname{Re}\langle \phi(f),\phi(f)\rangle_{\mathrm F}
=\sum_{m\in S}|z_m|^2P_m^2\nu(m). $$
Similarly, Lemma 6 with $z=z_m$ and $N=\nu(m)$ gives
$$ \operatorname{Re}\langle f,f\rangle_{\mathrm F}
=\sum_{m\in S}|z_m|^2\nu(m). $$

For $m\in S$, the support hypothesis says that the row-degree vector $d_m$ has prefix sums no larger than those of $\lambda$ and has the same total sum as $\lambda$. Since $t$ is nonnegative and nonincreasing, the product-dominance property applies with $\mu=d_m$ and the given $\lambda$, yielding
$$ P_m=\prod_a t_a^{d_m(a)}\le \prod_a t_a^{\lambda_a}=Q. $$
Because $t_a\ge0$, both $P_m$ and $Q$ are nonnegative. Hence $P_m^2\le Q^2$. Since $|z_m|^2\ge0$ and $\nu(m)\ge0$, the elementary inequality gives
$$ |z_m|^2P_m^2\nu(m)\le |z_m|^2Q^2\nu(m). $$
Summing over $m\in S$,
$$ \operatorname{Re}\langle \phi(f),\phi(f)\rangle_{\mathrm F}
\le Q^2\sum_{m\in S}|z_m|^2\nu(m)
=Q^2\operatorname{Re}\langle f,f\rangle_{\mathrm F}. $$
Finally,
$$ Q^2=\left(\prod_a t_a^{\lambda_a}\right)^2
=\prod_a t_a^{2\lambda_a}. $$
Therefore
$$ \operatorname{Re}\langle \phi(f),\phi(f)\rangle_{\mathrm F}
\le
\left(\prod_a t_a^{2\lambda_a}\right)
\operatorname{Re}\langle f,f\rangle_{\mathrm F}, $$
which is exactly the Fock diagonal bound.
