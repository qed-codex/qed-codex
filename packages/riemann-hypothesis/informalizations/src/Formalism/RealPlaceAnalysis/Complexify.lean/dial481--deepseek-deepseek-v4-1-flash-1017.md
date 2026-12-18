---
module: "src/Formalism/RealPlaceAnalysis/Complexify.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The development fixes a dimension $n$ and a sign vector $\varepsilon=(\varepsilon_1,\dots,\varepsilon_n)\in\{1,-1\}^n$, and constructs the diagonal sign matrix $J_\varepsilon=\operatorname{diag}(\varepsilon_1,\dots,\varepsilon_n)$. The central idea is to study the pseudo-unitary group preserving the indefinite Hermitian form with matrix $J_\varepsilon$, together with its infinitesimal Lie algebra and its decomposition into commuting and anticommuting parts. The only proved identities in the source are the two elementary lemmas $J_\varepsilon^2=I$ and $J_\varepsilon^*=J_\varepsilon$. The remaining declarations introduce named structural conditions: closedness, exponentiation, compactness of a compact subgroup, bracket relations, polar decomposition, complexification, Hilbert–Schmidt compactness and invariance, an explicit inverse formula, the one-parameter exponential law, and an openness property of a Hilbert–Schmidt neighborhood of the identity.

## 1. The sign matrix

Fix $n\ge 0$ and a sign vector $\varepsilon=(\varepsilon_1,\dots,\varepsilon_n)$ with each $\varepsilon_i\in\{1,-1\}$. Define
$$
J_\varepsilon=\operatorname{diag}(\varepsilon_1,\dots,\varepsilon_n).
$$
For a complex matrix $A$, write $A^*$ for its conjugate transpose.

**Lemma 1.1.** For every sign vector $\varepsilon$, one has $J_\varepsilon^2=I$ and $J_\varepsilon^*=J_\varepsilon$.

Indeed, $J_\varepsilon$ is diagonal with entries $\pm1$, so each diagonal entry squares to $1$; since the entries are real, conjugation does not change them. Thus $J_\varepsilon$ is a real, Hermitian involution.

## 2. Pseudo-unitary and infinitesimal conditions

Let $A$ be a complex $n\times n$ matrix.

- $A$ is **pseudo-unitary** for $\varepsilon$ if
  $$
  A^*J_\varepsilon A=J_\varepsilon.
  $$
- $A$ belongs to the infinitesimal set $\mathfrak g_\varepsilon$ if
  $$
  A^*J_\varepsilon+J_\varepsilon A=0.
  $$
- $A$ belongs to the compact part $\mathfrak k_\varepsilon$ if $A\in\mathfrak g_\varepsilon$ and
  $$
  A J_\varepsilon=J_\varepsilon A.
  $$
- $A$ belongs to the noncompact part $\mathfrak p_\varepsilon$ if $A\in\mathfrak g_\varepsilon$ and
  $$
  A J_\varepsilon=-J_\varepsilon A.
  $$

Thus $\mathfrak k_\varepsilon$ consists of the infinitesimal pseudo-unitary matrices commuting with $J_\varepsilon$, while $\mathfrak p_\varepsilon$ consists of those anticommuting with $J_\varepsilon$.

## 3. The compact set and Hilbert–Schmidt square

Define the compact-type set
$$
K_\varepsilon=\{A: A^*A=I\ \text{and}\ A J_\varepsilon=J_\varepsilon A\}.
$$
Thus $K_\varepsilon$ consists of unitary matrices commuting with $J_\varepsilon$.

Define the Hilbert–Schmidt square of a complex matrix $A$ by
$$
N(A)=\sum_{i,j}|A_{ij}|^2\in\mathbb R_{\ge0}.
$$
This is the square of the Hilbert–Schmidt norm.

## 4. The pseudo-unitary subgroup

The invertible complex matrices $g$ satisfying
$$
g^*J_\varepsilon g=J_\varepsilon
$$
form a subgroup $U_\varepsilon$ of the group of invertible complex matrices. This is the pseudo-unitary subgroup preserving the Hermitian form with matrix $J_\varepsilon$. Closure under multiplication and inverses follows directly from the defining equation and the identities for conjugate transpose and matrix multiplication.

## 5. Named structural propositions

Beyond Lemma 1.1 and the construction of $U_\varepsilon$, the development introduces the following named propositions. They are conditions stated in the source, not theorems proved there.

**Closedness.** For every $n$ and $\varepsilon$, the set of all complex matrices $A$ satisfying the pseudo-unitary equation $A^*J_\varepsilon A=J_\varepsilon$ is closed in the matrix topology.

**Exponentiation of the infinitesimal set.** For every $n$ and $\varepsilon$, if $X\in\mathfrak g_\varepsilon$, then for every real $t$ the matrix exponential $\exp(tX)$ is pseudo-unitary. Here $tX$ means scalar multiplication by the real number $t$ viewed as a complex scalar.

**Facts about the compact set.** For every $n$ and $\varepsilon$:

1. every element of $K_\varepsilon$ is pseudo-unitary;
2. $K_\varepsilon$ is compact;
3. $J_\varepsilon\in K_\varepsilon$;
4. if $X\in\mathfrak k_\varepsilon$, then $\exp X\in K_\varepsilon$;
5. for every complex matrix $A$, one has $A\in K_\varepsilon$ if and only if $A$ is pseudo-unitary and unitary.

**Characterization of the noncompact part.** For every $n$, $\varepsilon$, and complex matrix $X$, one has $X\in\mathfrak p_\varepsilon$ if and only if
$$
X^*=X \quad\text{and}\quad XJ_\varepsilon=-J_\varepsilon X.
$$
Moreover, if $X\in\mathfrak p_\varepsilon$, then
$$
J_\varepsilon XJ_\varepsilon=-X.
$$

**Bracket relations and Cartan decomposition.** For every $n$ and $\varepsilon$, define $[X,Y]=XY-YX$. Then for all complex matrices $X,Y$:

1. if $X,Y\in\mathfrak k_\varepsilon$, then $[X,Y]\in\mathfrak k_\varepsilon$;
2. if $X\in\mathfrak k_\varepsilon$ and $Y\in\mathfrak p_\varepsilon$, then $[X,Y]\in\mathfrak p_\varepsilon$;
3. if $X,Y\in\mathfrak p_\varepsilon$, then $[X,Y]\in\mathfrak k_\varepsilon$;
4. if $X\in\mathfrak g_\varepsilon$, then there exist $X_{\mathrm k}\in\mathfrak k_\varepsilon$ and $X_{\mathrm p}\in\mathfrak p_\varepsilon$ with
   $$
   X=X_{\mathrm k}+X_{\mathrm p};
   $$
5. if $X\in\mathfrak k_\varepsilon\cap\mathfrak p_\varepsilon$, then $X=0$.

**Polar decomposition.** For every $n$ and $\varepsilon$:

1. every pseudo-unitary matrix $g$ can be written as
   $$
   g=k\exp X
   $$
   with $k\in K_\varepsilon$ and $X\in\mathfrak p_\varepsilon$;
2. this decomposition is unique: if $k_1,k_2\in K_\varepsilon$, $X_1,X_2\in\mathfrak p_\varepsilon$, and $k_1\exp X_1=k_2\exp X_2$, then $k_1=k_2$ and $X_1=X_2$;
3. there exists a map $\Phi$ from complex matrices to complex matrices, continuous on the set of pseudo-unitary matrices, such that for every pseudo-unitary $g$ one has $\Phi(g)\in\mathfrak p_\varepsilon$ and
   $$
   g\exp(-\Phi(g))\in K_\varepsilon.
   $$

**Complexification.** For every $n$, $\varepsilon$, and complex matrix $Z$, there exists a unique pair $(X,Y)$ of complex matrices such that $X,Y\in\mathfrak g_\varepsilon$ and
$$
Z=X+iY.
$$
Thus $\mathfrak g_\varepsilon$ is a real form of the full complex matrix algebra.

**Hilbert–Schmidt balls.** For every $n$ and $\varepsilon$:

1. for every real $R$, the set
   $$
   \{g: g \text{ is pseudo-unitary and } N(g)\le R\}
   $$
   is compact;
2. for every complex matrix $A$ and every $k\in K_\varepsilon$,
   $$
   N(Ak)=N(A)\quad\text{and}\quad N(kA)=N(A).
   $$

**Explicit inverse.** For every $n$, $\varepsilon$, and pseudo-unitary matrix $g$,
$$
g\bigl(J_\varepsilon g^*J_\varepsilon\bigr)=I
\quad\text{and}\quad
\bigl(J_\varepsilon g^*J_\varepsilon\bigr)g=I.
$$
Hence $g^{-1}=J_\varepsilon g^*J_\varepsilon$.

**One-parameter exponential law.** For every complex matrix $X$ and all real $s,t$,
$$
\exp((s+t)X)=\exp(sX)\exp(tX),
$$
where scalar multiplication is by real numbers viewed as complex scalars.

**Open neighborhood of the identity.** For every $n$ and every real $R$ with $n<R$, there exists an open set $O$ of complex matrices such that $I\in O$ and every $A\in O$ satisfies
$$
N(A)<R.
$$
Equivalently, the sublevel set $\{A:N(A)<R\}$ contains an open neighborhood of the identity whenever $R>n$.
