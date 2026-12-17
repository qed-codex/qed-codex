---
module: "src/Formalism/CMTypeGalois/StatementGroup.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces a finite-group generalization of the notion of a CM-type and states—without proving them here—the group-theoretic and arithmetic propositions used later in the development. The central idea is to replace the modular involution $-1$ by an arbitrary nontrivial involution $t$ in an abelian group, and then to study subsets whose membership is reversed by left multiplication by $t$. The propositions formulated here are an exact count of such CM-types, a two-type and half-type balance, a parity flip under duality, an odd-character sum, compatibility with the earlier modular CM-types, and a specialization from the general group statements to the modular ones. The module then defines the elementary abelian group $E=(\mathbb Z/2\mathbb Z)^3$, states a detailed enumeration of its CM-types and stabilizers, and finally sets up a prime-triple model with host prime conditions, a table of Jacobi symbols and decomposition subgroups, a biquadratic failure statement, a conditional Dirichlet character construction, and a non-vacuity witness. All propositions below are formal definitions of statements; their proofs appear in subsequent modules.

<!-- lean: Formalism.Q3.IsCMTypeG -->
**Definition (General CM-type).** Let $G$ be a set with a multiplication and let $t\in G$. A finite subset $\Phi\subseteq G$ is a $t$-CM type if for every $g\in G$,

$$
g\in\Phi \iff t g\notin\Phi.
$$

The definition itself does not require $G$ to be a group or $t$ to be an involution.

<!-- lean: Formalism.Q3.instDecidablePredFinsetIsCMTypeGOfFintypeOfDecidableEq -->
**Instance (Decidability).** If $G$ is finite, has decidable equality, and has a multiplication, then for each $t\in G$ the predicate “$\Phi$ is a $t$-CM type” is decidable on finite subsets $\Phi\subseteq G$. One checks the finitely many conditions $g\in\Phi \iff t g\notin\Phi$.

<!-- lean: Formalism.Q3.dualTypeG -->
**Definition (Dual type).** Let $G$ be a monoid and $t\in G$. For a finite subset $\Phi\subseteq G$, define

$$
D_t(\Phi)=\{1\}\cup \{t g : g\in\Phi,\ g\neq1\}.
$$

Equivalently, $D_t(\Phi)=\{1\}\cup t(\Phi\setminus\{1\})$.

<!-- lean: Formalism.Q3.countsG -->
**Definition (Counting predicate).** For a set $G$ with no additional structure, elements $t,\sigma\in G$, and a finite subset $\Phi\subseteq G$, say that $\sigma$ is counted by $\Phi$ relative to $t$ if

$$
\sigma\notin\Phi \quad\text{and}\quad \sigma\neq t.
$$

Write this predicate as $\operatorname{counts}_t(\Phi,\sigma)$.

<!-- lean: Formalism.Q3.stabG -->
**Definition (Left stabilizer).** Let $G$ be a finite set with multiplication. For a finite subset $\Phi\subseteq G$, define

$$
\operatorname{Stab}(\Phi)=\{h\in G : h g\in\Phi \text{ for all } g\in\Phi\}.
$$

This is the set of left multipliers that send $\Phi$ into itself. In the group cases used below it is the usual left stabilizer.

<!-- lean: Formalism.Q3.CMTypeCount -->
**Definition (Count of CM-types proposition).** This proposition asserts that for every finite abelian group $G$ and every $t\in G$ satisfying $t\neq1$ and $t^2=1$, the number of $t$-CM type subsets of $G$ is

$$
2^{|G|/2},
$$

and the number of such subsets that contain $1$ is

$$
2^{|G|/2-1}.
$$

<!-- lean: Formalism.Q3.TwoTypesG -->
**Definition (Two-type structure proposition).** This proposition asserts that for every abelian group $G$ (with decidable equality), every $t\in G$ with $t\neq1$ and $t^2=1$, and every $t$-CM type $\Phi\subseteq G$ containing $1$, writing $D_t(\Phi)$ for the dual:

1. $D_t(\Phi)$ is a $t$-CM type and contains $1$.
2. For every $\sigma\in G$ with $\sigma\neq1$ and $\sigma\neq t$, $\operatorname{counts}_t(\Phi,\sigma)$ holds if and only if $\operatorname{counts}_t(D_t(\Phi),\sigma)$ does not.
3. For every $s\in G$, writing $[P]$ for the integer $1$ if $P$ is true and $0$ otherwise,

$$
[s\notin\Phi]+[s\notin D_t(\Phi)]
=1-[s=1]+[s=t].
$$

<!-- lean: Formalism.Q3.HalfTypesG -->
**Definition (Half-type balance proposition).** This proposition asserts that for every finite abelian group $G$, every $t\in G$ with $t\neq1$ and $t^2=1$, and every $\sigma\in G$ with $\sigma\neq1$ and $\sigma\neq t$,

$$
2\cdot \#\{\Phi\subseteq G : \Phi \text{ is }t\text{-CM},\ 1\in\Phi,\ \sigma\notin\Phi,\ \sigma\neq t\}
= \#\{\Phi\subseteq G : \Phi \text{ is }t\text{-CM},\ 1\in\Phi\}.
$$

<!-- lean: Formalism.Q3.FlipParity -->
**Definition (Parity flip under duality proposition).** This proposition asserts that for every finite abelian group $G$ and every $t\in G$ with $t\neq1$ and $t^2=1$:

1. If $\Phi\subseteq G$ is a $t$-CM type with $1\in\Phi$, then

$$
\Phi\setminus D_t(\Phi)=\Phi\setminus\{1\}
\quad\text{and}\quad
|\Phi\setminus D_t(\Phi)|=|G|/2-1.
$$

2. Let $\varepsilon$ be a function from finite subsets of $G$ to $\{\pm1\}$. Suppose that whenever $\Phi$ and $\Phi'$ are $t$-CM types with $|\Phi\setminus\Phi'|=1$, one has $\varepsilon(\Phi')=-\varepsilon(\Phi)$. Then for every $t$-CM type $\Phi$ with $1\in\Phi$,

$$
\varepsilon(D_t(\Phi))=(-1)^{|G|/2-1}\varepsilon(\Phi).
$$

<!-- lean: Formalism.Q3.OddCharSum -->
**Definition (Odd-character sum proposition).** This proposition asserts that for every finite abelian group $G$, every $t\in G$ with $t\neq1$ and $t^2=1$, and every $s\in G$,

$$
\sum_{\substack{\psi : G \to \mathbb C^\times\\ \psi(t)=-1}} \psi(s)
= \frac{|G|}{2}\bigl([s=1]-[s=t]\bigr),
$$

where the sum runs over complex-valued group homomorphisms $\psi:G\to\mathbb C^\times$ (formalized as additive characters on the additive form of $G$) satisfying $\psi(t)=-1$. The equality is in $\mathbb C$.

<!-- lean: Formalism.Q3.LinkCM -->
**Definition (Compatibility with modular CM-types proposition).** This proposition asserts that for every prime $\ell$ and every finite subset $\Phi$ of the unit group $(\mathbb Z/\ell\mathbb Z)^\times$:

- The general condition with $t=-1$ is equivalent to the earlier modular condition: $g\in\Phi$ if and only if $-g\notin\Phi$, for all units $g$.
- The general dual $D_{-1}(\Phi)$ equals the earlier modular dual $\{1\}\cup\{-g:g\in\Phi,\ g\neq1\}$.
- For every unit $\sigma$, the general counting predicate with $t=-1$ is equivalent to the earlier modular counting predicate $\sigma\notin\Phi$ and $\sigma\neq -1$.

<!-- lean: Formalism.Q3.GeneralImpliesCM -->
**Definition (General assertions imply modular ones proposition).** This proposition asserts that the general two-type proposition defined above implies the earlier modular two-type proposition, and the general half-type proposition defined above implies the earlier modular half-type proposition. More explicitly:

- The earlier modular two-type assertion says: for every prime $\ell\ge3$, every modular CM-type $\Phi\subseteq(\mathbb Z/\ell\mathbb Z)^\times$ with $1\in\Phi$ has a modular dual that is again a CM-type containing $1$, and for every $\sigma\neq1,-1$, $\sigma$ is counted by $\Phi$ if and only if it is not counted by the dual.
- The earlier modular half-type assertion says: for every prime $\ell\ge3$ and every $\sigma\neq1,-1$,

$$
2\cdot \#\{\Phi \text{ modular CM-type}: 1\in\Phi,\ \sigma\notin\Phi\}
= \#\{\Phi \text{ modular CM-type}: 1\in\Phi\}.
$$

<!-- lean: Formalism.Q3.Gal3 -->
**Definition (The group $E$).** Let

$$
E=(\mathbb Z/2\mathbb Z)^3,
$$

identified with the group of functions $\{0,1,2\}\to\{\pm1\}$ under coordinatewise multiplication. This is the ambient group for the explicit three-coordinate enumeration.

<!-- lean: Formalism.Q3.cc -->
**Definition (The central involution $\kappa$).** Let $\kappa\in E$ be the constant vector $\kappa(i)=-1$ for all $i\in\{0,1,2\}$.

<!-- lean: Formalism.Q3.chiS -->
**Definition (Coordinate product character).** For a finite subset $S\subseteq\{0,1,2\}$, define $\lambda_S:E\to\{\pm1\}$ by

$$
\lambda_S(g)=\prod_{i\in S} g_i.
$$

This is a character of $E$.

<!-- lean: Formalism.Q3.kerChi -->
**Definition (Kernel of $\lambda_S$).** For $S\subseteq\{0,1,2\}$, let

$$
K_S=\{g\in E : \lambda_S(g)=1\}.
$$

This is the kernel subgroup of $\lambda_S$.

<!-- lean: Formalism.Q3.TriEnumeration -->
**Definition (Three-coordinate enumeration proposition).** This proposition asserts that for $E$, $\kappa$, $\lambda_S$, and $K_S$ as above:

1. For every $S\subseteq\{0,1,2\}$, $\lambda_S(\kappa)=(-1)^{|S|}$.
2. The number of subsets $S$ of odd cardinality is $4$.
3. The number of nonempty subsets $S$ of even cardinality is $3$.
4. For every $g\in E$ and every natural number $N$, $g^N=\kappa$ if and only if $g=\kappa$ and $N$ is odd.
5. Every nonidentity element of $E$ has order $2$.
6. There are exactly $16$ $\kappa$-CM type subsets of $E$.
7. For every $\kappa$-CM type $\Phi\subseteq E$, the stabilizer $\operatorname{Stab}(\Phi)$ has cardinality either $1$ or $4$.
8. Exactly $8$ $\kappa$-CM types have stabilizer of cardinality $4$.
9. Exactly $8$ $\kappa$-CM types have stabilizer of cardinality $1$.
10. For every subset $S\subseteq\{0,1,2\}$ of odd cardinality, exactly $2$ $\kappa$-CM types $\Phi$ satisfy $\operatorname{Stab}(\Phi)=K_S$.
11. If $\Phi$ is a $\kappa$-CM type and $|\operatorname{Stab}(\Phi)|=4$, then there exists a subset $S\subseteq\{0,1,2\}$ of odd cardinality such that $\operatorname{Stab}(\Phi)=K_S$ and either $\Phi=K_S$ or $\Phi=\kappa K_S$, where $\kappa K_S=\{\kappa g:g\in K_S\}$.
12. For every $\kappa$-CM type $\Phi$ with $1\in\Phi$ and every $s\in E$,

$$
[s\notin\Phi]+[s\notin D_\kappa(\Phi)]
=1-\frac14\sum_{\substack{S\subseteq\{0,1,2\}\\ |S|\text{ odd}}}\lambda_S(s),
$$

as an identity in $\mathbb Q$. Here the sum has four terms, and $\lambda_S(s)$ is regarded as a rational number.

<!-- lean: Formalism.Q3.chiQ -->
**Definition (Jacobi character).** For a natural number $m$ and an integer $n$, let

$$
J_m(n)=\left(\frac{n}{m}\right)
$$

denote the Jacobi symbol. When $m$ is prime this is the Legendre symbol.

<!-- lean: Formalism.Q3.Hyp3 -->
**Definition (Prime triple hypothesis).** A function $q:\{0,1,2\}\to\mathbb N$ satisfies the prime-triple hypothesis if each $q_i=q(i)$ is prime, each $q_i\equiv3\pmod4$, and the three primes are pairwise distinct.

<!-- lean: Formalism.Q3.HostPrimes -->
**Definition (Host prime conditions).** A triple $q=(q_0,q_1,q_2)$ satisfies the host prime conditions if the prime-triple hypothesis holds and

$$
J_{q_1}(q_0)=1,\qquad J_{q_2}(q_1)=1,\qquad J_{q_0}(q_2)=1.
$$

<!-- lean: Formalism.Q3.KroneckerMeaning -->
**Definition (Kronecker symbol interpretation).** This proposition asserts that for every prime $r\equiv3\pmod4$:

1. For every prime $p$ with $p\neq2$ and $p\neq r$,

$$
J_r(p)=J_p(-r).
$$

2. $J_r(2)=1$ if and only if $r\equiv7\pmod8$.
3. $J_r(-1)=-1$.

<!-- lean: Formalism.Q3.e3 -->
**Definition (Coordinate sign vectors).** For $i\in\{0,1,2\}$, let $\mathbf e_i\in E$ be the vector with $-1$ in coordinate $i$ and $1$ in the other two coordinates.

<!-- lean: Formalism.Q3.sgn -->
**Definition (Sign map used in the module).** For an integer $z$, define

$$
\operatorname{sgn}(z)=\begin{cases}1,& z=1,\\ -1,& z\neq1.\end{cases}
$$

In particular, all integers other than $1$, including $0$ and $-1$, are sent to $-1$.

<!-- lean: Formalism.Q3.frobVec -->
**Definition (Frobenius vectors).** Let $q:\{0,1,2\}\to\mathbb N$ be a triple. For $i\in\{0,1,2\}$, define $\phi_i(q)\in E$ by

$$
\phi_i(q)(j)=
\begin{cases}
1,& j=i,\\
\operatorname{sgn}(J_{q_j}(q_i)),& j\neq i.
\end{cases}
$$

Equivalently, $\phi_i(q)(j)=\operatorname{sgn}\bigl((q_i/q_j)\bigr)$ for $j\neq i$.

<!-- lean: Formalism.Q3.modelDecomp -->
**Definition (Model decomposition subgroups).** For a triple $q$ and $i\in\{0,1,2\}$, let

$$
M_i(q)=\langle \mathbf e_i,\ \phi_i(q)\rangle
$$

be the subgroup of $E$ generated by the coordinate sign vector and the corresponding Frobenius vector.

<!-- lean: Formalism.Q3.HostTable -->
**Definition (Host table proposition).** This proposition asserts that for every triple $q=(q_0,q_1,q_2)$ satisfying the host prime conditions:

1. For all distinct $i,j\in\{0,1,2\}$,

$$
J_{q_i}(-q_j)=J_{q_j}(q_i).
$$

2. $J_{q_1}(q_0)=1$ and $J_{q_2}(q_0)=-1$.
3. $J_{q_0}(q_1)=-1$ and $J_{q_2}(q_1)=1$.
4. $J_{q_0}(q_2)=1$ and $J_{q_1}(q_2)=-1$.
5. $M_0(q)=\langle \mathbf e_0,\mathbf e_2\rangle$.
6. $M_1(q)=\langle \mathbf e_1,\mathbf e_0\rangle$.
7. $M_2(q)=\langle \mathbf e_2,\mathbf e_1\rangle$.
8. For every $i$, $\kappa\notin M_i(q)$.
9. If $q_0\equiv7\pmod8$, then $J_{q_0}(2)=1$ and the vector

$$
\bigl(\operatorname{sgn}(J_{q_0}(2)),\operatorname{sgn}(J_{q_1}(2)),\operatorname{sgn}(J_{q_2}(2))\bigr)
$$

is not equal to $\kappa=(-1,-1,-1)$.

<!-- lean: Formalism.Q3.BiquadFails -->
**Definition (Biquadratic failure proposition).** This proposition asserts that for any distinct primes $r$ and $r'$, both congruent to $3\pmod4$, at least one of the following two statements holds:

$$
(-1,-1)\in \langle (-1,1),\, (1,\operatorname{sgn}(J_{r'}(r)))\rangle
$$

or

$$
(-1,-1)\in \langle (1,-1),\, (\operatorname{sgn}(J_r(r')),1)\rangle,
$$

where the subgroups are taken in $\{\pm1\}^2$.

<!-- lean: Formalism.Q3.CondChar -->
**Definition (Conditional character construction proposition).** This proposition asserts that for every triple $q=(q_0,q_1,q_2)$ satisfying the prime-triple hypothesis:

1. For every subset $S\subseteq\{0,1,2\}$, there exists a complex-valued Dirichlet character $\eta$ modulo $\prod_{i\in S} q_i$ such that:
   - for every integer $n$,

$$
\eta(n)=\prod_{i\in S} J_{q_i}(n),
$$

where the right side is regarded as a complex number;
   - $\eta$ is primitive;
   - $\eta(-1)=(-1)^{|S|}$.
2. The product identity

$$
\prod_{S\subseteq\{0,1,2\}}\ \prod_{i\in S} q_i=(q_0q_1q_2)^4
$$

holds.

<!-- lean: Formalism.Q3.NonVac -->
**Definition (Non-vacuity witness proposition).** This proposition asserts that the triple $q=(7,31,11)$ satisfies the host prime conditions, has $q_0=7\equiv7\pmod8$, and has all its entries greater than $3$.
