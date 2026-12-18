---
module: "src/Formalism/RealPlaceAnalysis/StatementE.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is statement-only: it introduces a shifted matrix construction, quantum minors, and the quantum determinant, and then states, without proof, six algebraic properties of the quantum determinant as proposition-valued definitions.

Throughout, let $[n]=\{0,1,\ldots,n-1\}$ for $n\in\mathbb N$, and let $\delta_{ij}$ be the Kronecker delta. For a unital ring $A$ equipped with a $\mathbb C$-algebra structure, write $c1_A$ for the image of $c\in\mathbb C$ under the structure map. We use two imported conditions. An $[n]\times[n]$ matrix $E=(E_{ij})$ over $A$ satisfies the *general linear commutation relation* if for all $i,j,k,l\in[n]$,
\[
E_{ij}E_{kl}-E_{kl}E_{ij}
=\delta_{jk}E_{il}-\delta_{li}E_{kj}.
\]
For a complex vector space $V$, a matrix $E=(E_{ij})$ of complex-linear endomorphisms of $V$, weights $\lambda:[n]\to\mathbb C$, and a vector $v\in V$, we say that $v$ is a *highest-weight vector* of weight $\lambda$ for $E$ if
\[
E_{ii}v=\lambda_i v\quad\text{for all }i\in[n],
\qquad
E_{ij}v=0\quad\text{for all }i<j.
\]

<!-- lean: Formalism.REAL.Tm -->
**Definition 1 (Shifted matrix).** Let $A$ be a unital $\mathbb C$-algebra, let $E=(E_{ij})_{i,j\in[n]}$ be an $[n]\times[n]$ matrix over $A$, and let $u\in\mathbb C$. The shifted matrix $\mathcal T(E,u)$ is the $[n]\times[n]$ matrix over $A$ with entries
\[
\mathcal T(E,u)_{ij}=u1_A\,\delta_{ij}+E_{ij},
\qquad i,j\in[n].
\]

<!-- lean: Formalism.REAL.qminor -->
**Definition 2 (Quantum minor).** Let $A$ be a unital $\mathbb C$-algebra, let $E$ be an $[n]\times[n]$ matrix over $A$, let $\alpha:[t]\to[n]$ and $\beta:[t]\to[n]$ be row and column selections, and let $u\in\mathbb C$. The quantum minor $\mathcal Q_E^{\alpha,\beta}(u)$ is
\[
\mathcal Q_E^{\alpha,\beta}(u)
=
\sum_{\sigma\in S_t}
\operatorname{sgn}(\sigma)1_A
\prod_{k=0}^{t-1}
\mathcal T(E,u-k)_{\alpha(\sigma(k)),\beta(k)},
\]
where $S_t$ is the symmetric group on $[t]$, the sign is embedded in $A$ through $1_A$, and the product is taken in the displayed increasing order of $k$.

<!-- lean: Formalism.REAL.qdet -->
**Definition 3 (Quantum determinant).** Let $A$ be a unital $\mathbb C$-algebra, let $E$ be an $[n]\times[n]$ matrix over $A$, and let $u\in\mathbb C$. The quantum determinant $\mathcal D_E(u)$ is the quantum minor with identity row and column selections:
\[
\mathcal D_E(u)
=
\mathcal Q_E^{\operatorname{id}_{[n]},\operatorname{id}_{[n]}}(u)
=
\sum_{\sigma\in S_n}
\operatorname{sgn}(\sigma)1_A
\prod_{k=0}^{n-1}
\mathcal T(E,u-k)_{\sigma(k),k}.
\]

<!-- lean: Formalism.REAL.RTT -->
**Definition 4 (The RTT relation).** The RTT relation is the proposition that for every unital $\mathbb C$-algebra $A$, every $n$, every $[n]\times[n]$ matrix $E$ over $A$ satisfying the general linear commutation relation, every $x,y\in\mathbb C$, and all $a,b,c,d\in[n]$,
\[
(x-y)1_A
\bigl(
\mathcal T(E,x)_{ab}\mathcal T(E,y)_{cd}
-
\mathcal T(E,y)_{cd}\mathcal T(E,x)_{ab}
\bigr)
=
\mathcal T(E,x)_{cb}\mathcal T(E,y)_{ad}
-
\mathcal T(E,y)_{cb}\mathcal T(E,x)_{ad}.
\]

<!-- lean: Formalism.REAL.QSkewRow -->
**Definition 5 (Row alternation of quantum minors).** Row alternation is the proposition that for every unital $\mathbb C$-algebra $A$, every $n,t$, every $[n]\times[n]$ matrix $E$ over $A$, every row and column selections $\alpha,\beta:[t]\to[n]$, every permutation $\rho\in S_t$, and every $u\in\mathbb C$,
\[
\mathcal Q_E^{\alpha\circ\rho,\beta}(u)
=
\operatorname{sgn}(\rho)1_A\,
\mathcal Q_E^{\alpha,\beta}(u),
\]
where $\alpha\circ\rho$ means first apply $\rho$, then $\alpha$.

<!-- lean: Formalism.REAL.QSkewCol -->
**Definition 6 (Column alternation of quantum minors).** Column alternation is the proposition that for every unital $\mathbb C$-algebra $A$, every $n,t$, every $[n]\times[n]$ matrix $E$ over $A$ satisfying the general linear commutation relation, every row and column selections $\alpha,\beta:[t]\to[n]$, every permutation $\rho\in S_t$, and every $u\in\mathbb C$,
\[
\mathcal Q_E^{\alpha,\beta\circ\rho}(u)
=
\operatorname{sgn}(\rho)1_A\,
\mathcal Q_E^{\alpha,\beta}(u),
\]
where $\beta\circ\rho$ means first apply $\rho$, then $\beta$.

<!-- lean: Formalism.REAL.QDetCentral -->
**Definition 7 (Centrality of the quantum determinant).** Centrality is the proposition that for every unital $\mathbb C$-algebra $A$, every $n$, every $[n]\times[n]$ matrix $E$ over $A$ satisfying the general linear commutation relation, every $u\in\mathbb C$, and all $c,d\in[n]$,
\[
\mathcal D_E(u)E_{cd}=E_{cd}\mathcal D_E(u).
\]

<!-- lean: Formalism.REAL.QDetHW -->
**Definition 8 (Highest-weight action of the quantum determinant).** The highest-weight action property is the proposition that for every complex vector space $V$, every $n$, every $[n]\times[n]$ matrix $E$ of complex-linear endomorphisms of $V$, every weight vector $\lambda:[n]\to\mathbb C$, and every $v\in V$, if $E$ satisfies the general linear commutation relation and $v$ is a highest-weight vector of weight $\lambda$ for $E$, then for every $u\in\mathbb C$,
\[
\mathcal D_E(u)v
=
\left(\prod_{k=0}^{n-1}(u-k+\lambda_k)\right)v.
\]

<!-- lean: Formalism.REAL.QComatrix -->
**Definition 9 (Comatrix identity for the quantum determinant).** For $j\in[m+1]$, let $\iota_j:[m]\to[m+1]$ be the strictly increasing injection onto $[m+1]\setminus\{j\}$ (so $\iota_j(k)=k$ for $k<j$ and $\iota_j(k)=k+1$ for $k\ge j$). The comatrix identity is the proposition that for every unital $\mathbb C$-algebra $A$, every $m$, every $[m+1]\times[m+1]$ matrix $E$ over $A$ satisfying the general linear commutation relation, every $u\in\mathbb C$, and all $i,l\in[m+1]$,
\[
\sum_{j=0}^{m}
(-1)^{i+j}1_A\,
\mathcal Q_E^{\iota_j,\iota_i}(u)\,
\mathcal T(E,u-m)_{j,l}
=
\begin{cases}
\mathcal D_E(u), & i=l,\\[2mm]
0, & i\ne l.
\end{cases}
\]
