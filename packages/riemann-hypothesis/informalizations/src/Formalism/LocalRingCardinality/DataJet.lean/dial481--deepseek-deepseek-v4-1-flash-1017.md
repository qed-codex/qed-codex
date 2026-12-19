---
module: "src/Formalism/LocalRingCardinality/DataJet.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We define the total degree of a finitely supported multi-index, a logarithm-like formal power series over the $p$-adic complex numbers, two types of local jet data, and a theta-jet datum assembled from local jets over rank and host data.

For any prime $p$, let $\mathbb C_{[p]}$ denote the completion of an algebraic closure of the $p$-adic field $\mathbb Q_p$ (the $p$-adic complex numbers).

<!-- lean: Formalism.BasicNotions.JetTdeg -->
**Definition 1 (Total degree of a multi-index).** Let $\sigma$ be a set and let $\alpha:\sigma\to\mathbb N$ be a finitely supported function. The total degree of $\alpha$ is
$$
|\alpha|=\sum_{x\in\sigma}\alpha(x),
$$
the finite sum of its values.

<!-- lean: Formalism.BasicNotions.jetLogG -->
**Definition 2 (Logarithm-like power series).** Let $\lambda$ be a prime, let $D$ be a natural number, let $\beta$ be a set, and let $v=(v_1,v_2)\in\mathbb Z/D\mathbb Z\times\beta$. Write $X=\mathbb Z/D\mathbb Z\times\beta$, and for $x\in X$ and $n\in\mathbb N$ let $\operatorname{single}_x(n)$ denote the multi-index on $X$ that takes the value $n$ at $x$ and $0$ elsewhere. The logarithm-like formal power series
$$
G_{\lambda,D,v}\in \mathbb C_{[\lambda]}[[X]]
$$
with coefficients in $\mathbb C_{[\lambda]}$ is defined as follows. For a finitely supported multi-index $\alpha:X\to\mathbb N$, its coefficient is
$$
G_{\lambda,D,v}(\alpha)=
\sum_{e=0}^{|\alpha|}
\begin{cases}
(\lambda^e)^{-1}, & \alpha=\operatorname{single}_{(v_1-2e,\;v_2)}((\lambda^2)^e),\\[2mm]
0, & \text{otherwise},
\end{cases}
$$
where $e$ is viewed in $\mathbb Z/D\mathbb Z$ inside $v_1-2e$, and the inverse is taken in $\mathbb C_{[\lambda]}$.

<!-- lean: Formalism.BasicNotions.JetLoc -->
**Definition 3 (Local jet datum).** For $N\in\mathbb N$, write $\operatorname{Fin}(N)=\{0,1,\dots,N-1\}$. A local jet datum $J$ consists of the following data:
- a prime $\ell$ with $\ell\ge 5$;
- a positive even integer $d$ with $d\ge 2$;
- nonnegative integers $N_0$ and $N_1$;
- a formal power series
$$
F\in \mathbb C_{[\ell]}[[\,\mathbb Z/d\mathbb Z\times \operatorname{Fin}(N_0)\times \operatorname{Fin}(N_1)\,]].
$$

Thus $J=(\ell,d,N_0,N_1,F)$.

<!-- lean: Formalism.BasicNotions.JetLoc1 -->
**Definition 4 (First local jet datum).** A first local jet datum $J'$ consists of the following data:
- a prime $\ell'$ with $\ell'\ge 5$;
- nonnegative integers $N_0'$ and $N_1'$;
- a formal power series
$$
F'\in \mathbb C_{[\ell']}[[\,\mathbb Z/1\mathbb Z\times \operatorname{Fin}(N_0')\times \operatorname{Fin}(N_1')\,]].
$$

Thus $J'=(\ell',N_0',N_1',F')$.

For the final definition we recall the rank and host data. A rank datum $\mathcal R$ supplies natural numbers $k_{\mathcal R},m_{\mathcal R},t_{\mathcal R}$ and a rank function
$$
N_{\mathcal R}(j)=k_{\mathcal R}+j(t_{\mathcal R}+1)\qquad(j\in\mathbb N).
$$
A host $\mathcal H$ over $\mathcal R$ supplies, among other data, integers $Q_{\mathcal H},q_{\mathcal H},d_{\mathcal H}$, the finite set $\operatorname{small}_{\mathcal H}$ of all prime factors of $Q_{\mathcal H}$, and a class map $\operatorname{cls}_{\mathcal H}$ into the six-element set of prime classes
$$
\operatorname{splitK},\quad \operatorname{signal},\quad \operatorname{inertClass},\quad \operatorname{ram2},\quad \operatorname{ramQ},\quad \operatorname{ramD}.
$$
Let
$$
\operatorname{condN}_{\mathcal H}=Q_{\mathcal H}q_{\mathcal H}d_{\mathcal H}.
$$
The host supplies a homomorphism $\operatorname{art}_{\mathcal H}$ from the unit group of $\mathbb Z/\operatorname{condN}_{\mathcal H}\mathbb Z$ to a product $(\mathbb Z^\times)^2\times M_{\mathcal H}$, where $M_{\mathcal H}$ is a multiplicative group. For a natural number $p$ coprime to $\operatorname{condN}_{\mathcal H}$, let $\operatorname{psAt}_{\mathcal H}(p)$ be the first integer coordinate of the first factor of $\operatorname{art}_{\mathcal H}(\bar p)$, where $\bar p$ is the unit of $\mathbb Z/\operatorname{condN}_{\mathcal H}\mathbb Z$ represented by $p$; if $p$ is not coprime to $\operatorname{condN}_{\mathcal H}$, set $\operatorname{psAt}_{\mathcal H}(p)=0$.

The class map is defined by the following ordered rules:
$$
\operatorname{cls}_{\mathcal H}(p)=
\begin{cases}
\operatorname{ram2}, & p\in \operatorname{small}_{\mathcal H},\\
\operatorname{ramQ}, & p=q_{\mathcal H},\\
\operatorname{ramD}, & p=d_{\mathcal H},\\
\operatorname{splitK}, & \left(\dfrac{-d_{\mathcal H}}{p}\right)=1,\\
\operatorname{signal}, & \operatorname{psAt}_{\mathcal H}(p)=1,\\
\operatorname{inertClass}, & \text{otherwise},
\end{cases}
$$
with the tests made in the displayed order, where $\left(\frac{-d_{\mathcal H}}{p}\right)$ is the Jacobi symbol.

The host also supplies a number field $E_{\mathcal H}$ and a group isomorphism from $\operatorname{Gal}(E_{\mathcal H}/\mathbb Q)$ to $(\mathbb Z^\times)^2\times M_{\mathcal H}$. For a natural number $p$, let $\operatorname{EO}_{\mathcal H}(p)$ be the condition that for every prime ideal $P$ of the ring of integers of $E_{\mathcal H}$ lying over $(p)$, and every automorphism $\sigma\in\operatorname{Gal}(E_{\mathcal H}/\mathbb Q)$ that is an arithmetic Frobenius at $P$, the order of the second component of the image of $\sigma$ in $M_{\mathcal H}$ is even.

<!-- lean: Formalism.BasicNotions.ThetaJet -->
**Definition 5 (Theta-jet datum).** Let $\mathcal R$ be a rank datum and let $\mathcal H$ be a host over $\mathcal R$. A theta-jet datum $\mathcal T$ over $(\mathcal R,\mathcal H)$ consists of the following data:
- a set $S$ of sites and a map $i\mapsto J_i$ from $S$ to local jet data; write
$$
J_i=(\ell_i,d_i,N_{0,i},N_{1,i},F_i);
$$
- for every $i\in S$, the class $\operatorname{cls}_{\mathcal H}(\ell_i)$ is either $\operatorname{signal}$ or $\operatorname{inertClass}$;
- a map $j:S\to\mathbb N$ such that
$$
1\le j(i)\le m_{\mathcal R}\qquad(i\in S);
$$
- for every $i\in S$,
$$
N_{0,i}=N_{\mathcal R}(j(i)-1),\qquad N_{1,i}=N_{\mathcal R}(j(i));
$$
- a set $S_1$ of first-jet sites and a map $i\mapsto J'_i$ from $S_1$ to first local jet data; write
$$
J'_i=(\ell'_i,N'_{0,i},N'_{1,i},F'_i);
$$
- for every $i\in S_1$,
$$
\operatorname{cls}_{\mathcal H}(\ell'_i)=\operatorname{inertClass}
\quad\text{and}\quad
\operatorname{EO}_{\mathcal H}(\ell'_i)\ \text{fails};
$$
- a map $j_1:S_1\to\mathbb N$ such that
$$
1\le j_1(i)\le m_{\mathcal R}\qquad(i\in S_1);
$$
- for every $i\in S_1$,
$$
N'_{0,i}=N_{\mathcal R}(j_1(i)-1),\qquad N'_{1,i}=N_{\mathcal R}(j_1(i)).
$$

Since all indices in the last two rank conditions are at least $1$, the subtractions $j(i)-1$ and $j_1(i)-1$ are ordinary natural-number subtractions.
