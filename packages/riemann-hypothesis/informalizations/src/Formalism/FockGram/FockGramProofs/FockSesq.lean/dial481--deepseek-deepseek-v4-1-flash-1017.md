---
module: "src/Formalism/FockGram/FockGramProofs/FockSesq.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the existence of a Fock sesquilinear form on multivariate polynomials over an arbitrary commutative star ring. The central idea is to define the Fock pairing by a finite coefficientwise sum weighted by factorials of exponents, then verify separately that it is additive and homogeneous in the first variable and additive and conjugate-homogeneous in the second. The main theorem is the existence theorem for this form; the preceding lemmas are the coefficientwise verifications of its sesquilinearity.

Let $R$ be a commutative ring equipped with a star operation $\sigma:R\to R$. Let $\tau$ be any set of variables, and let $R[\tau]$ denote the ring of polynomials in commuting variables indexed by $\tau$, with coefficients in $R$. For a polynomial $f\in R[\tau]$ and a multi-index $m:\tau\to\mathbb N$ with finite support, write $f_m\in R$ for the coefficient of $f$ at $m$, and let $\operatorname{supp} f$ be the finite set of multi-indices $m$ for which $f_m\neq 0$. For a multi-index $m$, define

$$
w(m)=\prod_{\alpha\in\operatorname{supp} m} m(\alpha)! \in \mathbb N,
$$

and let $\iota:\mathbb N\to R$ be the natural ring map. The Fock pairing is

$$
\mathcal F(f,g)
=
\sum_{m\in\operatorname{supp} f} f_m\,\sigma(g_m)\,\iota(w(m)).
$$

Thus only the coefficients of $g$ on the support of $f$ contribute.

<!-- lean: Formalism.E.fock_eq_sum_of_subset -->
**Lemma 1 (Extending the summation set).** Let $f,g\in R[\tau]$, and let $S$ be a finite set of multi-indices with $\operatorname{supp} f\subseteq S$. Then

$$
\mathcal F(f,g)
=
\sum_{m\in S} f_m\,\sigma(g_m)\,\iota(w(m)).
$$

*Proof.* Starting from the defining sum over $\operatorname{supp} f$, extend it to the finite set $S$. If $m\in S$ but $m\notin\operatorname{supp} f$, then $f_m=0$ by definition of support, so the added terms vanish. This uses only the finiteness of $S$ and the vanishing of coefficients outside the support. $\square$

<!-- lean: Formalism.E.fock_add_left -->
**Lemma 2 (Additivity in the first variable).** For $f,f',g\in R[\tau]$,

$$
\mathcal F(f+f',g)=\mathcal F(f,g)+\mathcal F(f',g).
$$

*Proof.* Apply Lemma 1 to $f+f'$, $f$, and $f'$, all with the finite set $S=\operatorname{supp} f\cup \operatorname{supp} f'$. The support of $f+f'$ is contained in $S$, and the supports of $f$ and $f'$ are contained in $S$. The coefficient identity $(f+f')_m=f_m+f'_m$, together with distributivity in $R$, gives the result after summing over $S$. The star operation is not involved in this first-variable additivity. $\square$

<!-- lean: Formalism.E.fock_smul_left -->
**Lemma 3 (Homogeneity in the first variable).** For $c\in R$ and $f,g\in R[\tau]$,

$$
\mathcal F(cf,g)=c\,\mathcal F(f,g),
$$

where $cf$ denotes scalar multiplication of the polynomial $f$.

*Proof.* Apply Lemma 1 with $S=\operatorname{supp} f$. The support of $cf$ is contained in $\operatorname{supp} f$, and the coefficient identity is $(cf)_m=c f_m$. Factoring the scalar $c$ out of the finite sum uses distributivity in $R$. The commutative ring structure supplies the usual $R$-module structure on polynomials and on $R$. $\square$

<!-- lean: Formalism.E.fock_add_right -->
**Lemma 4 (Additivity in the second variable).** For $f,g,g'\in R[\tau]$,

$$
\mathcal F(f,g+g')=\mathcal F(f,g)+\mathcal F(f,g').
$$

*Proof.* Use the defining sum over $\operatorname{supp} f$. The coefficient identity is $(g+g')_m=g_m+g'_m$. Since the star operation of a star ring is additive, $\sigma(g_m+g'_m)=\sigma(g_m)+\sigma(g'_m)$. Summing the resulting identity over the finite set $\operatorname{supp} f$ gives the claim. $\square$

<!-- lean: Formalism.E.fock_smul_right -->
**Lemma 5 (Conjugate homogeneity in the second variable).** For $c\in R$ and $f,g\in R[\tau]$,

$$
\mathcal F(f,cg)=\sigma(c)\,\mathcal F(f,g).
$$

*Proof.* Use the defining sum over $\operatorname{supp} f$. The coefficient identity is $(cg)_m=c g_m$. By anti-multiplicativity of the star operation,

$$
\sigma(c g_m)=\sigma(g_m)\sigma(c).
$$

Commutativity of $R$ allows the factor $\sigma(c)$ to be moved to the left of each summand, so the whole finite sum factors as $\sigma(c)\mathcal F(f,g)$. This is the point where both the star-ring structure and the commutativity of $R$ are used. $\square$

<!-- lean: Formalism.E.existsSesqForm -->
**Theorem 6 (Existence of a Fock sesquilinear form).** For every commutative star ring $R$ and every set of variables $\tau$, there exists a map

$$
B:R[\tau]\longrightarrow \operatorname{Hom}^{\sigma}_R(R[\tau],R)
$$

such that $B(f,g)=\mathcal F(f,g)$ for all $f,g\in R[\tau]$. Here the outer map is $R$-linear in the first variable, and the inner maps are star-linear in the second variable; equivalently,

$$
B(f+f',g)=B(f,g)+B(f',g),\qquad
B(cf,g)=cB(f,g),
$$

and

$$
B(f,g+g')=B(f,g)+B(f,g'),\qquad
B(f,cg)=\sigma(c)B(f,g)
$$

for all $f,f',g,g'\in R[\tau]$ and $c\in R$.

*Proof.* Define $B(f,g)=\mathcal F(f,g)$. Lemmas 2 and 3 show that for each fixed $g$, the assignment $f\mapsto B(f,g)$ is additive and $R$-linear. Lemmas 4 and 5 show that for each fixed $f$, the assignment $g\mapsto B(f,g)$ is additive and star-linear with respect to $\sigma$. Therefore $B$ defines an $R$-linear map from $R[\tau]$ to the module of star-linear maps $R[\tau]\to R$, and the identity $B(f,g)=\mathcal F(f,g)$ holds by construction. This proves the existence of the required Fock sesquilinear form for arbitrary $R$ and $\tau$. $\square$
