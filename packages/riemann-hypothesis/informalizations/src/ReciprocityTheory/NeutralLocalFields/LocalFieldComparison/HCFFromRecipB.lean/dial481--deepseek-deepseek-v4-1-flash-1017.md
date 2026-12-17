---
module: "src/ReciprocityTheory/NeutralLocalFields/LocalFieldComparison/HCFFromRecipB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $K$ be a number field, with adele ring $\mathbb A_K$, idele group $\mathbb A_K^\times$, and idele class group $C_K=\mathbb A_K^\times/K^\times$. The main results of this module are: first, a construction and component analysis of the local embeddings of the unit groups of infinite completions $K_w^\times$ into the idele group; second, a subgroup criterion showing that a subgroup of the ideles containing all $m$-th powers and the real sign ideles at every real infinite place must contain every infinite local unit idele, and consequently every idele with trivial finite part; third, an openness theorem for kernels of continuous maps from the idele class group to the abelianized absolute Galois group after restriction to a finite abelian extension. The central ideas are the explicit product decomposition of an idele with trivial finite part into its infinite-place contributions and the identification of the kernel of a finite abelian restriction map with the image of an open fixing subgroup.

## 1. Local ideles at infinite places

For an infinite place $w$ of $K$, let $K_w$ be the completion. There is a multiplicative homomorphism
$$ \iota_w:(K_w)^\times \longrightarrow \mathbb A_K^\times $$
defined as follows: for a local unit $y\in(K_w)^\times$, the idele $\iota_w(y)$ has infinite component $y$ at $w$, has infinite component $1$ at every other infinite place, and has finite component $1$ at every finite place.

The module records the three basic component computations.

- At the place $w$ itself, the infinite component of $\iota_w(y)$ is $y$.
- If $w'\neq w$, then the infinite component of $\iota_w(y)$ at $w'$ is $1$.
- For every finite place $v$, the finite component of $\iota_w(y)$ at $v$ is $1$.

It is also shown that the image of $\iota_w$ lies in the ray-unit set for the whole ring of integers and the empty set of infinite places. To state this precisely, for a finite ideal $\mathfrak m_0$ of the ring of integers and a set $S$ of infinite places, the ray-unit set $\mathcal R(\mathfrak m_0,S)$ consists of ideles $c$ such that the infinite component $c_w$ is a square in $K_w$ for every $w\in S$, and such that for every finite place $v$, the finite component $c_v$ satisfies $\lvert c_v\rvert_v=1$ and there exists $\alpha\in\mathfrak m_0$ with
$$ \lvert c_v-1\rvert_v\le \lvert \alpha\rvert_v. $$
For $\mathfrak m_0=\mathcal O_K$ and $S=\varnothing$, the square condition is vacuous. For $\iota_w(y)$, every finite component is $1$, so the valuation condition $\lvert 1\rvert_v=1$ holds, and the congruence inequality is satisfied by taking $\alpha=0$. Hence $\iota_w(y)\in\mathcal R(\mathcal O_K,\varnothing)$.

## 2. Splitting the adele ring and the ideles

The adele ring splits as a product of its infinite and finite parts. The module defines two multiplicative endomorphisms of $\mathbb A_K$:
$$ \pi_\infty(x_\infty,x_f)=(x_\infty,1), \qquad \pi_f(x_\infty,x_f)=(1,x_f). $$
Thus $\pi_\infty$ keeps the infinite part and kills the finite part, while $\pi_f$ keeps the finite part and kills the infinite part. Both preserve multiplication and identity.

On the idele group, one first forgets the unit and views an idele as an adele, then projects to the infinite or finite coordinate. This gives multiplicative maps
$$ \Phi_\infty:\mathbb A_K^\times\to \mathbb A_{K,\infty}, \qquad \Phi_f:\mathbb A_K^\times\to \mathbb A_{K,f}, $$
where $\mathbb A_{K,\infty}$ is the infinite adele ring and $\mathbb A_{K,f}$ is the finite adele ring. The order is important: the map $\Phi_\infty$ first includes the idele into the adele ring and then takes the infinite coordinate; similarly, $\Phi_f$ first includes and then takes the finite coordinate. An idele is determined by its infinite and finite adele components.

## 3. Nonvanishing of infinite components

For every idele $a$ and every infinite place $w$, the infinite component $a_w$ of the underlying adele is nonzero. Indeed, let $a^{-1}$ be the inverse idele. Componentwise, the product of $a$ and $a^{-1}$ is $1$, so in particular
$$ a_w\cdot (a^{-1})_w=1. $$
If $a_w$ were zero, the left-hand side would be zero, contradicting $1\neq0$. This uses essentially that $a$ is a unit of the adele ring.

## 4. A subgroup criterion for infinite local units

Let $N$ be a subgroup of $\mathbb A_K^\times$, and let $m\ge1$ be a positive integer. Suppose:

1. every $m$-th power of an idele lies in $N$;
2. for every real infinite place $w$, the idele $\iota_w(-1)$ lies in $N$.

Then for every infinite place $w$ and every local unit $y\in(K_w)^\times$, the idele $\iota_w(y)$ lies in $N$.

The proof is local at the place $w$. For any local unit $z\in(K_w)^\times$, one has
$$ \iota_w(z)^m=\iota_w(z^m), $$
and this lies in $N$ by the first hypothesis. If $w$ is real, identify $K_w$ with $\mathbb R$. Let $t$ be the image of $y$, which is nonzero. If $t>0$, choose a real $m$-th root $z$ of $t$; then $y=z^m$, so $\iota_w(y)=\iota_w(z)^m\in N$. If $t<0$, choose a real $m$-th root $z$ of $\operatorname{abs}(t)$; then $y=(-1)z^m$, so
$$ \iota_w(y)=\iota_w(-1)\cdot \iota_w(z)^m, $$
which lies in $N$ by the second hypothesis. If $w$ is complex, identify $K_w$ with $\mathbb C$. Since $\mathbb C$ is algebraically closed, $t$ has an $m$-th root $z$; then $y=z^m$ and again $\iota_w(y)\in N$. The positivity of $m$ is used to take these roots.

A global consequence is the following. Under the same two hypotheses on $N$ and $m$, every idele $a$ whose finite component is $1$ lies in $N$. To see this, let $x_w=a_w$ be the infinite component of $a$ at each infinite place $w$. The nonvanishing result above shows that $x_w$ is a unit of $K_w$, so $\iota_w(x_w)$ is defined. Since $a$ has finite component $1$, the idele $a$ is the finite product
$$ a=\prod_{w\mid\infty}\iota_w(x_w). $$
At an infinite place $v$, only the factor $\iota_v(x_v)$ contributes $x_v$; all other factors contribute $1$. At finite places both sides are $1$. Each factor lies in $N$ by the local criterion, and since $N$ is a subgroup it is closed under finite products. Therefore $a\in N$. Thus $N$ contains the entire subgroup of ideles with trivial finite part.

## 5. Open kernels for finite abelian restrictions

Let $G_K=\operatorname{Gal}(\overline K/K)$ be the absolute Galois group and $G_K^{ab}$ its abelianization. Let $E/K$ be a finite abelian extension inside the algebraic closure; equivalently, $E$ is finite-dimensional over $K$, Galois over $K$, and its Galois group is commutative. There is a canonical restriction homomorphism
$$ \rho_E:G_K^{ab}\longrightarrow \operatorname{Gal}(E/K). $$
It is induced by the usual restriction map $G_K\to\operatorname{Gal}(E/K)$. Since $\operatorname{Gal}(E/K)$ is abelian and $E/K$ is finite Galois, the restriction map factors through the abelianization; equivalently, its kernel contains the closure of the commutator subgroup used to define $G_K^{ab}$.

Now let $\mathcal A:C_K\to G_K^{ab}$ be a continuous homomorphism. The openness theorem states that the kernel of the composite
$$ \mathbb A_K^\times \xrightarrow{q} C_K \xrightarrow{\mathcal A} G_K^{ab} \xrightarrow{\rho_E} \operatorname{Gal}(E/K) $$
is open in the idele group, where $q$ is the quotient map by diagonal units.

The proof first shows that $\ker\rho_E$ is open in $G_K^{ab}$. If $\bar g\in G_K^{ab}$ is represented by $g\in G_K$, then $\rho_E(\bar g)$ is the restriction of $g$ to $E$. Hence $\bar g\in\ker\rho_E$ exactly when $g$ fixes $E$, that is, exactly when $g\in\operatorname{Gal}(\overline K/E)$. Therefore $\ker\rho_E$ is the image of the fixing subgroup $\operatorname{Gal}(\overline K/E)$ under the quotient map $G_K\to G_K^{ab}$. Because $E/K$ is finite-dimensional, the fixing subgroup $\operatorname{Gal}(\overline K/E)$ is open in $G_K$. The quotient map $G_K\to G_K^{ab}$ is open, so this image is open in $G_K^{ab}$.

Finally, the composite $C_K\to G_K^{ab}$ is continuous by hypothesis, and the quotient map $q:\mathbb A_K^\times\to C_K$ is continuous. Hence the kernel of the full composite is the preimage of the open subgroup $\ker\rho_E$ under a continuous map, and is therefore open in $\mathbb A_K^\times$. The finite-dimensional hypothesis is used to make the fixing subgroup open; the commutativity hypothesis is used to factor the restriction through the abelianization; the continuity hypothesis on $\mathcal A$ is used in the final preimage argument.
