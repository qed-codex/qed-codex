---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/BaseOver.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module has no theorem statements or proofs. It introduces foundational definitions used to describe level structures on a polarized abelian variety: the standard symplectic pairing, the identity object over a base scheme, natural-number linear combinations of points of a group scheme, the data of a level structure, and the point associated to a vector of residue classes.

Throughout, for a scheme $S$, let $\operatorname{Over}(S)$ denote the category whose objects are schemes over $S$ and whose morphisms are morphisms of schemes commuting with the structure morphisms to $S$. For $m\in\mathbb N$, write $\operatorname{Fin}(m)=\{0,1,\dots,m-1\}$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.stdSymp -->
**Definition 1 (Standard symplectic pairing).** For $g\in\mathbb N$ and $i,j\in\operatorname{Fin}(2g)$, define
$$
\operatorname{stdSymp}(g,i,j)=
\begin{cases}
1, & i<g\ \text{and}\ j=i+g,\\
-1, & j<g\ \text{and}\ i=j+g,\\
0, & \text{otherwise}.
\end{cases}
$$
This is the matrix of the standard symplectic pairing in the basis $e_0,\dots,e_{2g-1}$, where $e_i$ is paired with $e_{i+g}$ by $1$ (and $e_{i+g}$ with $e_i$ by $-1$) for $0\le i<g$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.baseOver -->
**Definition 2 (Identity object over a scheme).** For a scheme $S$, let $\operatorname{baseOver}(S)$ be the object of $\operatorname{Over}(S)$ consisting of $S$ with structure morphism the identity $\operatorname{id}_S:S\to S$. The structure morphism of any object $T$ over $S$ is its unique morphism to $\operatorname{baseOver}(S)$.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.linComb -->
**Definition 3 (Natural-number linear combination).** Let $G$ be a group object in $\operatorname{Over}(S)$, let $T$ be an object over $S$, let $n\in\mathbb N$, and let $y_i:T\to G$ be a morphism over $S$ for each $i\in\operatorname{Fin}(n)$. For natural numbers $a_i\in\mathbb N$, define
$$
\operatorname{linComb}\big((y_i)_{i\in\operatorname{Fin}(n)},(a_i)_{i\in\operatorname{Fin}(n)}\big)
=
y_0^{a_0}y_1^{a_1}\cdots y_{n-1}^{a_{n-1}}
\in \operatorname{Hom}_{\operatorname{Over}(S)}(T,G),
$$
the ordered product in the group $\operatorname{Hom}_{\operatorname{Over}(S)}(T,G)$ induced by the group-object structure of $G$. The empty product, when $n=0$, is the identity element.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Level -->
**Definition 4 (Level structure).** Let $P$ be a polarized abelian variety datum over $S$; write $A_P$ for its underlying group object over $S$, $g_P$ for its relative dimension, and $L_P$ for its specified line bundle on $A_P$. Put $I_P=\operatorname{Fin}(2g_P)$. Let $k\in\mathbb N$ and let $\zeta\in\Gamma(S,\mathcal O_S)^\times$ be a unit of the global sections of the structure sheaf of $S$.

A level structure on $P$ of level $k$ with root $\zeta$ consists of morphisms
$$
p_i:\operatorname{baseOver}(S)\to A_P \qquad (i\in I_P)
$$
over $S$, subject to the following conditions.

1. The primitive-root condition $\operatorname{IsPrimitiveRoot}(\zeta,k)$ holds.

2. For every $i\in I_P$, one has $p_i^k=1$ in the group $\operatorname{Hom}_{\operatorname{Over}(S)}(\operatorname{baseOver}(S),A_P)$.

3. For an algebraically closed field $K$ and a morphism $s:\operatorname{Spec}K\to S$, write $\operatorname{Spec}(K)_s$ for the object of $\operatorname{Over}(S)$ with structure morphism $s$, and let
$$
\bar s:\operatorname{Spec}(K)_s\to\operatorname{baseOver}(S)
$$
be the canonical morphism over $S$. For $c:I_P\to\operatorname{Fin}(k)$, define
$$
Q_c(s)=\operatorname{linComb}\big((p_i\circ \bar s)_{i\in I_P},(c_i)_{i\in I_P}\big),
$$
where each $c_i\in\operatorname{Fin}(k)$ is regarded as a natural number. The independence condition is: for every algebraically closed field $K$, every $s:\operatorname{Spec}K\to S$, and every $c,c':I_P\to\operatorname{Fin}(k)$, the equality $Q_c(s)=Q_{c'}(s)$ implies $c=c'$.

4. The spanning condition is: for every algebraically closed field $K$, every $s:\operatorname{Spec}K\to S$, and every morphism $q:\operatorname{Spec}(K)_s\to A_P$ satisfying $q^k=1$, there exists $c:I_P\to\operatorname{Fin}(k)$ such that $Q_c(s)=q$.

5. The pairing condition is: for all $i,j\in I_P$, the relation
$$
\operatorname{WeilIs}\big(A_P,L_P,k,p_i,p_j,\zeta^{\operatorname{stdSymp}(g_P,i,j)}\big)
$$
holds, with $k$ viewed as an integer. Here $\operatorname{WeilIs}$ is the imported local theta-group criterion for the Weil pairing: for points over a test object and a unit on that object, it says that, near each point of the test object, the two points admit theta-group lifts and every such pair of lifts satisfies the theta-group commutation relation with the restricted unit.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Out.Level.toPt -->
**Definition 5 (Point associated to a residue vector).** Let $P$, $k$, $\zeta$, and a level structure $\ell$ on $P$ of level $k$ with root $\zeta$ be as in Definition 4, and write $p_i$ for its level points. For
$$
a:I_P\to\mathbb Z/k\mathbb Z,
$$
define
$$
\operatorname{toPt}(\ell,a)
=
\operatorname{linComb}\big((p_i)_{i\in I_P},(\operatorname{val}(a_i))_{i\in I_P}\big)
:
\operatorname{baseOver}(S)\to A_P,
$$
where $\operatorname{val}(a_i)$ is the natural-number value of the residue class $a_i$ in $\mathbb Z/k\mathbb Z$. Thus $\operatorname{toPt}(\ell,a)$ is the point of $A_P$ over $S$ obtained from the level points by the natural-number linear combination whose exponents are the chosen representatives of the residue vector $a$.
