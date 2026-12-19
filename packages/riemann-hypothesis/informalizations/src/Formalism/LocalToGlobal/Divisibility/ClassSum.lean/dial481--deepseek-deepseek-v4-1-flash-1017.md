---
module: "src/Formalism/LocalToGlobal/Divisibility/ClassSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces **class-sum data** for a number field $K$ equipped with a star involution $a\mapsto a^\ast$. Such data package a finite set of classes, a finite-dimensional $K$-vector space with an $\mathcal O_K$-module structure, finite group actions on that space, a sesquilinear pairing, and two families of $\mathcal O_K$-submodules. The central construction is the space of functions on the class set that are invariant under all the finite group actions, together with a chosen basis of this space, a coordinate embedding, and the $\mathcal O_K$-lattices obtained by pulling back the given families of submodules. The only theorem proved in the module is that the ambient space $V$ is finite-dimensional over $K$; the remaining declarations are definitions and predicates. In particular, the module does not assert that “good” or “rational” class-sum data exist.

<!-- lean: Formalism.L2.DIV.CSD -->
**Definition 1 (Class-sum datum).** Let $K$ be a number field with a star involution $a\mapsto a^\ast$, and let $\mathcal O_K$ be its ring of integers. A class-sum datum $\mathcal S$ consists of the following data:

- a finite set $C$;
- a $K$-vector space $V$ equipped with an $\mathcal O_K$-module structure compatible with the $K$-vector-space structure;
- a finite basis $b_V$ of $V$ over $K$, indexed by a finite set $\iota$;
- a $K$-valued sesquilinear pairing
  $$ P:V\times V\to K, $$
  conjugate-linear in the first variable and linear in the second, so that
  $P(a x,y)=a^\ast P(x,y)$ and $P(x,a y)=a P(x,y)$ for $a\in K$;
- for each $c\in C$, a finite group $G_c$;
- for each $c\in C$, a $K$-linear representation $\rho_c:G_c\to \operatorname{GL}_K(V)$;
- for each $c\in C$, $\mathcal O_K$-submodules $N_c\subseteq V$ and $D_c\subseteq V$.

<!-- lean: Formalism.L2.DIV.CSD.instFiniteDimensionalV -->
**Proposition 1 (Finite-dimensionality of the ambient space).** For every class-sum datum $\mathcal S$, the space $V$ is finite-dimensional over $K$.

Indeed, $b_V$ is a basis of $V$ indexed by the finite set $\iota$, so $V$ has a finite spanning set over $K$.

<!-- lean: Formalism.L2.DIV.CSD.Forms -->
**Definition 2 (Space of invariant functions).** Let $\mathcal F$ be the $K$-submodule of the product $\prod_{c\in C}V$ consisting of all functions $f:C\to V$ such that
$$ \rho_c(\gamma)\bigl(f(c)\bigr)=f(c) $$
for every $c\in C$ and every $\gamma\in G_c$. Equivalently, each value $f(c)$ is fixed by the whole representation $\rho_c(G_c)$. This is a $K$-submodule because the representations are $K$-linear.

<!-- lean: Formalism.L2.DIV.CSD.dim -->
**Definition 3 (Dimension of the invariant space).** Let
$$ d=\dim_K \mathcal F. $$
This is the dimension of the space of invariant functions.

Let $K_{\mathrm{cm}}$ be the subfield of $K$ consisting of all $a\in K$ such that
$$ \tau(a^\ast)=\overline{\tau(a)} $$
for every ring homomorphism $\tau:K\to\mathbb C$, where the bar denotes complex conjugation.

<!-- lean: Formalism.L2.DIV.CSD.IsRat -->
**Definition 4 (Rationality of a function).** A function $f:C\to V$ is called **rational** if, for every $c\in C$ and every index $i\in\iota$, the $i$-th coordinate of $f(c)$ with respect to the basis $b_V$ lies in $K_{\mathrm{cm}}$. Equivalently, writing
$$ f(c)=\sum_{i\in\iota} a_i(c)\, b_V(i), $$
one has $a_i(c)\in K_{\mathrm{cm}}$ for all $c$ and $i$.

<!-- lean: Formalism.L2.DIV.CSD.HasRatBasis -->
**Definition 5 (Existence of a rational basis).** The datum $\mathcal S$ has a rational basis if there exists a $K$-basis $(e_i)_{i=1}^{d}$ of $\mathcal F$, indexed by $\{1,\dots,d\}$, such that every basis vector $e_i$, regarded as a function $C\to V$, is rational in the sense of Definition 4.

<!-- lean: Formalism.L2.DIV.CSD.basis -->
**Definition 6 (Chosen basis of the invariant space).** Choose once and for all a basis $(e_i)_{i=1}^{d}$ of $\mathcal F$ as follows: if $\mathcal S$ has a rational basis, choose one such basis; otherwise choose an arbitrary $K$-basis of $\mathcal F$. Thus $(e_i)$ is always a basis of $\mathcal F$, and it is rational whenever a rational basis exists.

<!-- lean: Formalism.L2.DIV.CSD.I -->
**Definition 7 (Coordinate embedding).** Let
$$ I:K^d\longrightarrow (C\to V) $$
be the $K$-linear map sending a coordinate vector $x=(x_1,\dots,x_d)$ to the function
$$ I(x):c\longmapsto \sum_{i=1}^{d} x_i\, e_i(c). $$
The image of $I$ is exactly $\mathcal F$, so $I$ identifies $K^d$ with the space of invariant functions.

<!-- lean: Formalism.L2.DIV.CSD.wt -->
**Definition 8 (Weight of a class).** For $c\in C$, the weight of $c$ is
$$ w_c=|G_c|, $$
the cardinality of the finite group $G_c$.

<!-- lean: Formalism.L2.DIV.CSD.DGam -->
**Definition 9 (Common weight divisor).** Let
$$ \delta=\operatorname{lcm}_{c\in C} w_c, $$
the least common multiple of all the weights $w_c$.

<!-- lean: Formalism.L2.DIV.CSD.csum -->
**Definition 10 (Weighted pairing on functions).** For functions $f,g:C\to V$, define
$$ \beta(f,g)=\sum_{c\in C} w_c^{-1}\, P\bigl(f(c),g(c)\bigr)\in K, $$
where $w_c$ is regarded as an element of $K$ and inverted there.

<!-- lean: Formalism.L2.DIV.CSD.H -->
**Definition 11 (Gram matrix on the invariant space).** Let $H=(h_{ij})_{1\le i,j\le d}$ be the matrix with entries
$$ h_{ij}=\beta(e_i,e_j), $$
where $(e_i)$ is the chosen basis of $\mathcal F$ and $\beta$ is the weighted pairing of Definition 10.

For a $K$-linear map $I:K^d\to (C\to V)$ and a family $(N_c)_{c\in C}$ of $\mathcal O_K$-submodules of $V$, define the pullback $\mathcal O_K$-submodule of $K^d$ by
$$ \operatorname{valLatF}(I,N)=\left\{x\in K^d : I(x)(c)\in N_c \text{ for every } c\in C\right\}. $$
This is the preimage under $I$ of the product $\prod_{c\in C}N_c$.

<!-- lean: Formalism.L2.DIV.CSD.nabLat -->
**Definition 12 (Coordinate lattice for the family $N_c$).** Let
$$ \operatorname{nabLat}=\operatorname{valLatF}(I,N), $$
where $I$ is the coordinate embedding of Definition 7 and $N=(N_c)_{c\in C}$. Thus $\operatorname{nabLat}\subseteq K^d$ consists of all coordinate vectors $x$ such that the invariant function $I(x)$ takes every value $I(x)(c)$ in $N_c$.

<!-- lean: Formalism.L2.DIV.CSD.delLat -->
**Definition 13 (Coordinate lattice for the family $D_c$).** Let
$$ \operatorname{delLat}=\operatorname{valLatF}(I,D), $$
where $D=(D_c)_{c\in C}$. Thus $\operatorname{delLat}\subseteq K^d$ consists of all coordinate vectors $x$ such that $I(x)(c)\in D_c$ for every $c\in C$.

<!-- lean: Formalism.L2.DIV.CSD.gramV -->
**Definition 14 (Gram matrix on $V$).** Let $\mathrm{Gram}_V$ be the matrix indexed by $\iota\times\iota$ with entries
$$ (\mathrm{Gram}_V)_{ij}=P\bigl(b_V(i),b_V(j)\bigr). $$
This is the Gram matrix of the basis $b_V$ with respect to the sesquilinear pairing $P$.

For an $\mathcal O_K$-submodule $L\subseteq V$, define its dual lattice with respect to $P$ by
$$ L^{\vee_P}=\left\{x\in V : P(y,x)\in\mathcal O_K \text{ for every } y\in L\right\}. $$

<!-- lean: Formalism.L2.DIV.CSD.Good -->
**Definition 15 (Good class-sum datum at level $s$).** Let $s\in\mathbb N$. A class-sum datum $\mathcal S$ is **good at level $s$** if the following conditions hold:

1. $P$ is symmetric with respect to the star involution:
   $$ P(x,y)=P(y,x)^\ast $$
   for all $x,y\in V$.
2. $P$ is nondegenerate.
3. Each representation $\rho_c$ preserves $P$:
   $$ P\bigl(\rho_c(\gamma)x,\rho_c(\gamma)y\bigr)=P(x,y) $$
   for all $c\in C$, $\gamma\in G_c$, and $x,y\in V$.
4. For every $c\in C$, the submodule $N_c$ is a full $\mathcal O_K$-lattice in $V$, meaning that it is finitely generated over $\mathcal O_K$ and spans $V$ over $K$.
5. For every $c\in C$, one has $D_c\subseteq N_c$.
6. For every $c\in C$, the submodule $D_c$ is stable under $\rho_c(G_c)$: if $y\in D_c$ and $\gamma\in G_c$, then $\rho_c(\gamma)y\in D_c$.
7. The natural number $s$ is positive.
8. For every $c\in C$, one has
   $$ s\,N_c^{\vee_P}\subseteq D_c, $$
   where $s$ is regarded as an element of $\mathcal O_K$.
9. For every $c\in C$, one has
   $$ s\,D_c\subseteq N_c^{\vee_P}. $$

<!-- lean: Formalism.L2.DIV.CSD.Rat -->
**Definition 16 (Rationality conditions).** A class-sum datum $\mathcal S$ satisfies the rationality conditions if:

1. Every entry of $\mathrm{Gram}_V$ lies in $K_{\mathrm{cm}}$:
   $$ P\bigl(b_V(i),b_V(j)\bigr)\in K_{\mathrm{cm}} $$
   for all $i,j\in\iota$.
2. For every $c\in C$, every $\gamma\in G_c$, and all $i,j\in\iota$, the coefficient of $b_V(i)$ in the expansion of $\rho_c(\gamma)\bigl(b_V(j)\bigr)$ with respect to the basis $b_V$ lies in $K_{\mathrm{cm}}$.
3. For every infinite place $v$ of $K$, letting $\sigma_v:K\hookrightarrow\mathbb C$ be the complex embedding representing $v$, the complex matrix obtained by applying $\sigma_v$ entrywise to $\mathrm{Gram}_V$ is positive definite.
