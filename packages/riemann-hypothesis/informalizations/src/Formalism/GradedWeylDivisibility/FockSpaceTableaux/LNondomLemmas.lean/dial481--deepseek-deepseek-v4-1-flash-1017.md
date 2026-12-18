---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LNondomLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a commutative ring $R$, and fix finite sets $I$ and $J$ with $|I|=r$ and $|J|=n$. Consider the polynomial ring
$$
P=R[x_{a,t}:a\in I,\ t\in J],
$$
with one variable for each pair in $I\times J$. All derivations below are $R$-linear derivations of $P$. For $s\in J$, define the column indicator
$$
\kappa_s(a,t)=
\begin{cases}
1,& t=s,\\
0,& t\ne s.
\end{cases}
$$
For a finitely supported exponent vector $m:I\times J\to\mathbb N$, write $x^m=\prod_{a,t}x_{a,t}^{m(a,t)}$ and let $c_m(g)$ denote the coefficient of $x^m$ in $g$. The $s$-th column degree of $m$ is
$$
\delta_s(m)=\sum_{a\in I} m(a,s).
$$
The vector $\Delta(m)=(\delta_s(m))_{s\in J}$ is the column-degree vector of the monomial $x^m$.

The main objects are three families of derivations: the column Euler derivations $\mathcal E_s$, which weight each variable according to the column it lies in; and two transfer derivations $A_{l,j}$ and $B_{l,j}$, which move the second index between columns $l$ and $j$. The main results are the coefficient formula for $\mathcal E_s$, its action on weighted homogeneous polynomials, the absence of a nonzero polynomial on which $\mathcal E_s$ acts as multiplication by $-1$ over a characteristic-zero domain, and the commutation relations among these derivations. The central idea is that $\mathcal E_s$ is diagonal on monomials with eigenvalue $\delta_s(m)$, while the transfer derivations are easiest to understand by their action on the variables; commutators of derivations are again derivations, so the commutation relations reduce to a finite check on generators.

<!-- lean: Formalism.GradedWeylDivisibility.ndEul -->
**Definition 1 (Column Euler derivation).** For each $s\in J$, let $\mathcal E_s$ be the unique $R$-linear derivation of $P$ satisfying
$$
\mathcal E_s(x_{a,t})=\kappa_s(a,t)x_{a,t}.
$$
Equivalently, $\mathcal E_s$ is the Euler derivation of the $s$-th column:
$$
\mathcal E_s=\sum_{a\in I} x_{a,s}\frac{\partial}{\partial x_{a,s}}.
$$
It kills every variable outside column $s$ and fixes every variable inside column $s$.

<!-- lean: Formalism.GradedWeylDivisibility.ndE -->
**Definition 2 (Column transfer derivation).** For $l,j\in J$, let $A_{l,j}$ be the unique $R$-linear derivation of $P$ satisfying
$$
A_{l,j}(x_{a,t})=
\begin{cases}
x_{a,l},& t=j,\\
0,& t\ne j.
\end{cases}
$$
Thus, on generators, $A_{l,j}$ replaces the second index $j$ by $l$ and kills variables whose second index is not $j$.

<!-- lean: Formalism.GradedWeylDivisibility.ndF -->
**Definition 3 (Reverse column transfer derivation).** For $l,j\in J$, let $B_{l,j}$ be the unique $R$-linear derivation of $P$ satisfying
$$
B_{l,j}(x_{a,t})=
\begin{cases}
x_{a,j},& t=l,\\
0,& t\ne l.
\end{cases}
$$
Thus, on generators, $B_{l,j}$ replaces the second index $l$ by $j$ and kills variables whose second index is not $l$.

<!-- lean: Formalism.GradedWeylDivisibility.nd_weight_apply -->
**Lemma 4 (Column degree as a weight).** For every $s\in J$ and every finitely supported exponent vector $m:I\times J\to\mathbb N$,
$$
\sum_{a\in I,\ t\in J} m(a,t)\kappa_s(a,t)=\delta_s(m).
$$
Equivalently, the scalar weight of $m$ with respect to the indicator $\kappa_s$ is the $s$-th component of the column-degree vector $\Delta(m)$. This is immediate from the definition of $\kappa_s$.

<!-- lean: Formalism.GradedWeylDivisibility.ndEul_coeff -->
**Lemma 5 (Coefficient formula for column Euler derivations).** For every $s\in J$, every $g\in P$, and every finitely supported exponent vector $m:I\times J\to\mathbb N$,
$$
c_m(\mathcal E_s g)=\delta_s(m)c_m(g),
$$
where $\delta_s(m)$ is regarded as an element of $R$ via the canonical natural-number scalar action. Indeed, on a monomial,
$$
\mathcal E_s(x^m)=\delta_s(m)x^m,
$$
because each variable $x_{a,s}$ in column $s$ contributes weight $1$ and all other variables contribute weight $0$. Extending by $R$-linearity gives the coefficient formula.

<!-- lean: Formalism.GradedWeylDivisibility.ndEul_homog -->
**Theorem 6 (Action on weighted homogeneous polynomials).** Let $\mu:J\to\mathbb N$. Suppose $g\in P$ is weighted homogeneous of degree $\mu$ for the column grading, meaning that whenever $c_m(g)\ne0$, one has $\delta_s(m)=\mu(s)$ for every $s\in J$. Then for every $s\in J$,
$$
\mathcal E_s(g)=(\mu(s):R)g,
$$
where $(\mu(s):R)$ is the natural number $\mu(s)$ regarded as an element of $R$.

**Proof.** By Lemma 5, for each exponent $m$,
$$
c_m(\mathcal E_s g)=\delta_s(m)c_m(g).
$$
If $c_m(g)=0$, then both sides are zero. If $c_m(g)\ne0$, the weighted-homogeneity hypothesis gives $\delta_s(m)=\mu(s)$, so the coefficient equals $(\mu(s):R)c_m(g)$, which is the coefficient of $(\mu(s):R)g$. Hence the two polynomials have the same coefficients and are equal.

<!-- lean: Formalism.GradedWeylDivisibility.ndEul_neg_eq_zero -->
**Theorem 7 (No negative eigenvector for a column Euler derivation).** Let $R$ be an integral domain of characteristic zero. If $g\in P$ and $\mathcal E_s(g)=-g$ for some $s\in J$, then $g=0$.

**Proof.** For each exponent $m$, applying Lemma 5 to $\mathcal E_s(g)=-g$ gives
$$
\delta_s(m)c_m(g)=-c_m(g),
$$
hence
$$
(\delta_s(m)+1)c_m(g)=0
$$
in $R$. Since $R$ is an integral domain, one of the factors is zero. The natural number $\delta_s(m)+1$ is nonzero in $R$ because $R$ has characteristic zero. Therefore $c_m(g)=0$. This holds for every $m$, so $g=0$.

For two endomorphisms $C$ and $D$ of $P$, write
$$
[C,D]=C\circ D-D\circ C,
$$
so that $[C,D](g)=C(D(g))-D(C(g))$. Thus $C\circ D$ means apply $D$ first and then $C$.

<!-- lean: Formalism.GradedWeylDivisibility.nd_comm_EF -->
**Theorem 8 (Commutator of the transfer derivations).** Let $l,j\in J$ with $l\ne j$. For every $g\in P$,
$$
A_{l,j}(B_{l,j}(g))
=
B_{l,j}(A_{l,j}(g))+\mathcal E_l(g)-\mathcal E_j(g).
$$
Equivalently,
$$
[A_{l,j},B_{l,j}]=\mathcal E_l-\mathcal E_j.
$$

**Proof.** Both sides are derivations of $P$: the commutator of two derivations is a derivation, and the difference of the Euler derivations is a derivation. Since $P$ is generated by the variables $x_{a,t}$, it suffices to check the identity on each generator. Write $A=A_{l,j}$ and $B=B_{l,j}$. If $t=l$, then $B(x_{a,t})=x_{a,j}$ and hence $A(B(x_{a,t}))=x_{a,l}$, while $A(x_{a,t})=0$, so $B(A(x_{a,t}))=0$. The right-hand side is $x_{a,l}$. If $t=j$, then $B(x_{a,t})=0$, while $A(x_{a,t})=x_{a,l}$ and hence $B(A(x_{a,t}))=x_{a,j}$; the right-hand side is $-x_{a,j}$. If $t$ is neither $l$ nor $j$, all terms vanish. The assumption $l\ne j$ ensures that the cases $t=l$ and $t=j$ are mutually exclusive. Thus the two derivations agree on generators, hence they agree on all of $P$.

<!-- lean: Formalism.GradedWeylDivisibility.nd_comm_EulF_l -->
**Theorem 9 (Commutator with the $l$-column Euler derivation).** Let $l,j\in J$ with $l\ne j$. For every $g\in P$,
$$
\mathcal E_l(B_{l,j}(g))
=
B_{l,j}(\mathcal E_l(g))-B_{l,j}(g).
$$
Equivalently,
$$
[\mathcal E_l,B_{l,j}]=-B_{l,j}.
$$

**Proof.** The commutator $[\mathcal E_l,B_{l,j}]$ is a derivation, and so is $-B_{l,j}$. It suffices to check equality on the generators $x_{a,t}$. If $t=l$, then $B_{l,j}(x_{a,t})=x_{a,j}$, and since $l\ne j$, the derivation $\mathcal E_l$ kills $x_{a,j}$. Thus $\mathcal E_l(B_{l,j}(x_{a,t}))=0$. On the other hand, $\mathcal E_l(x_{a,t})=x_{a,t}=x_{a,l}$, so $B_{l,j}(\mathcal E_l(x_{a,t}))=x_{a,j}$, and therefore
$$
[\mathcal E_l,B_{l,j}](x_{a,t})=0-x_{a,j}=-x_{a,j}=-B_{l,j}(x_{a,t}).
$$
If $t\ne l$, then $B_{l,j}(x_{a,t})=0$ and $\mathcal E_l(x_{a,t})=0$, so both sides vanish. Hence the derivations agree on generators and therefore on all of $P$.

<!-- lean: Formalism.GradedWeylDivisibility.nd_comm_EulF_j -->
**Theorem 10 (Commutator with the $j$-column Euler derivation).** Let $l,j\in J$ with $l\ne j$. For every $g\in P$,
$$
\mathcal E_j(B_{l,j}(g))
=
B_{l,j}(\mathcal E_j(g))+B_{l,j}(g).
$$
Equivalently,
$$
[\mathcal E_j,B_{l,j}]=B_{l,j}.
$$

**Proof.** Again it suffices to check the commutator identity on the generators $x_{a,t}$. If $t=l$, then $B_{l,j}(x_{a,t})=x_{a,j}$, so $\mathcal E_j(B_{l,j}(x_{a,t}))=x_{a,j}$. Since $l\ne j$, we have $\mathcal E_j(x_{a,t})=0$, hence $B_{l,j}(\mathcal E_j(x_{a,t}))=0$. Therefore
$$
[\mathcal E_j,B_{l,j}](x_{a,t})=x_{a,j}-0=x_{a,j}=B_{l,j}(x_{a,t}).
$$
If $t\ne l$, then $B_{l,j}(x_{a,t})=0$. If also $t=j$, then $\mathcal E_j(x_{a,t})=x_{a,j}$, and $B_{l,j}(x_{a,j})=0$ because $j\ne l$. If $t\ne j$, then $\mathcal E_j(x_{a,t})=0$. In both subcases $B_{l,j}(\mathcal E_j(x_{a,t}))=0$, so the commutator and $B_{l,j}(x_{a,t})$ both vanish. Thus the two derivations agree on generators, and the identity holds on all of $P$.
