---
module: "src/Formalism/HarderNarasimhan/DegSupermodZ.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module records five properties that form a Harder–Narasimhan-type package for integer lattices inside a finite-dimensional real inner-product space. The central objects are the rank and degree of an integer submodule, the saturation of one integer submodule inside another, and the orthogonal-projection quotient. The properties assert rank modularity and degree supermodularity, the existence of saturations, finite generation of suprema inside a lattice, basic monotonicity and quotient formulas, and the existence of a maximal-slope saturated enlargement. No proofs are given in the module; the five declarations are assertions to be used elsewhere.

## Common notation

Let $E$ be a finite-dimensional real inner-product space, with its normed additive group structure. For an integer submodule $I$ of $E$, let $\operatorname{rk}(I)$ be its rank as a $\mathbb{Z}$-module, and let $\operatorname{covol}(I)$ be its covolume, defined as $\sqrt{\det G}$ for the Gram matrix $G$ of a $\mathbb{Z}$-basis of $I$ when $I$ is discrete in $E$ (and $0$ otherwise). Its degree is $\deg(I) = -\log(\operatorname{covol}(I))$. For integer submodules $I,J$ of $E$, set
$$ \operatorname{sat}(I,J)=I\cap \mathbb{R}J, $$
where $\mathbb{R}J$ is the real span of $J$, and
$$ q(I,J)=\pi_{(\mathbb{R}J)^\perp}(I), $$
where $\pi$ is orthogonal projection onto the orthogonal complement of $\mathbb{R}J$. Thus $q(I,J)$ is an integer submodule of $E$.

For a ring $R$, an $R$-module $V$, and an additive homomorphism $\rho:V\to E$, write $\rho_*N$ for the image of an $R$-submodule $N\le V$ under $\rho$, regarded as an integer submodule of $E$. Put
$$ \operatorname{rk}_\rho(N)=\operatorname{rk}(\rho_*N),\qquad \deg_\rho(N)=\deg(\rho_*N). $$
We say that $L$ is a $\rho$-lattice if $\rho$ is injective on $L$ and $\rho_*L$ is discrete in $E$. We say that $N$ is $\rho$-saturated in $L$ if $N\le L$ and $\rho_*N$ is saturated in $\rho_*L$, meaning $\rho_*N \le \rho_*L$ and every element of $\rho_*L$ lying in the real span $\mathbb{R}(\rho_*N)$ already belongs to $\rho_*N$.

## 1. Rank modularity and degree supermodularity

The proposition `DegSupermodZ` asserts that for every finite-dimensional real inner-product space $E$, every discrete integer submodule $\Lambda$ of $E$, and all integer submodules $A,B\le\Lambda$,
$$ \operatorname{rk}(A\vee B)+\operatorname{rk}(A\wedge B)=\operatorname{rk}(A)+\operatorname{rk}(B), $$
and
$$ \deg(A)+\deg(B)\le \deg(A\vee B)+\deg(A\wedge B). $$
Here $\vee$ and $\wedge$ denote the join and meet of integer submodules. Thus the proposition states that rank is modular on submodules of a discrete integer submodule, while degree is supermodular.

## 2. Existence of saturations

The proposition `SatR` asserts that for every ring $R$, $R$-module $V$, additive map $\rho:V\to E$, and $R$-submodules $L,N\le V$ with $L$ a $\rho$-lattice and $N\le L$, there exists an $R$-submodule $N'$ such that
$$ N\le N'\le L,\qquad \rho_*N'=\operatorname{sat}(\rho_*L,\rho_*N). $$
Because $\rho$ is injective on $L$, this asserts that the saturation of the image of $N$ inside the image of $L$ is again the image of a submodule of $L$.

## 3. Finite suprema inside a lattice

The proposition `FinSup` asserts that for every $R,V,\rho,L$ as above with $L$ a $\rho$-lattice, and every set $\mathcal{S}$ of $R$-submodules of $V$ all contained in $L$, there is a finite subset $t\subseteq \mathcal{S}$ such that
$$ \bigvee_{N\in\mathcal{S}}N=\bigvee_{N\in t}N. $$
The finite subset may be empty; then both sides are the zero submodule. Thus the proposition states that every supremum of submodules of a $\rho$-lattice is attained by a finite subfamily.

## 4. Basic saturation and quotient properties

Let $R,V,\rho,L$ be as above, with $L$ a $\rho$-lattice. The basic property consists of all of the following.

- Every $R$-submodule $N\le L$ is a $\rho$-lattice.
- If $P\le Q\le L$ are $R$-submodules, then $\operatorname{rk}_\rho(P)\le\operatorname{rk}_\rho(Q)$; and if $\operatorname{rk}_\rho(P)=\operatorname{rk}_\rho(Q)$, then $\deg_\rho(P)\le\deg_\rho(Q)$.
- If $S$ is $\rho$-saturated in $L$ and $S\le N\le L$ with $\operatorname{rk}_\rho(N)=\operatorname{rk}_\rho(S)$, then $N=S$.
- For every $N\le L$, $\operatorname{rk}_\rho(N)=0$ if and only if $N=0$.
- $\deg_\rho(0)=0$.
- The zero submodule and $L$ itself are $\rho$-saturated in $L$.
- If $S$ is $\rho$-saturated in $L$, then
$$ \operatorname{rk}(q(\rho_*L,\rho_*S))=\operatorname{rk}_\rho(L)-\operatorname{rk}_\rho(S), $$
$$ \operatorname{rk}_\rho(S)\le\operatorname{rk}_\rho(L), $$
and
$$ \deg(q(\rho_*L,\rho_*S))=\deg_\rho(L)-\deg_\rho(S). $$

Here $0$ denotes the zero submodule of $V$. In the quotient formula, the outer rank and degree are those of the integer submodule $q(\rho_*L,\rho_*S)$, while the right-hand sides use the $\rho$-rank and $\rho$-degree.

## 5. Maximal slope

The proposition `RatioMax` asserts that for every $R,V,\rho,L,S$ as above with $L$ a $\rho$-lattice, $S$ $\rho$-saturated in $L$, and $S\ne L$, there exists an $R$-submodule $N$ such that
$$ S<N,\qquad N\text{ is }\rho\text{-saturated in }L, $$
and for every $R$-submodule $N'$ with $S<N'\le L$,
$$ (\deg_\rho(N')-\deg_\rho(S))(\operatorname{rk}_\rho(N)-\operatorname{rk}_\rho(S))
\le
(\deg_\rho(N)-\deg_\rho(S))(\operatorname{rk}_\rho(N')-\operatorname{rk}_\rho(S)). $$
The rank differences are regarded as real numbers. This is the cross-multiplied form of the assertion that $N$ has maximal slope, i.e. maximal degree increment per unit rank increment, among all proper enlargements of $S$ inside $L$; the competing $N'$ need not be saturated.
