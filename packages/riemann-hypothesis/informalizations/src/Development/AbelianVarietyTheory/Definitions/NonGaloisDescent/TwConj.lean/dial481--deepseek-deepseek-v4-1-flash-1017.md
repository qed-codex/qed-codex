---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/TwConj.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, $n$ is a natural number and $R$ is a commutative ring. Matrices are $n\times n$ matrices over $R$, indexed by $i,j\in\{0,\dots,n-1\}$. The signed reversal matrix is defined for any commutative ring $R$. For the later definitions involving conjugate transpose, we assume additionally that $R$ has a star-ring structure, and we write $\overline r$ for the star of $r\in R$. This module contains no theorem statements; it introduces seven definitions: a signed reversal matrix, a twisted conjugate, a twisted norm product, a regularity condition, a twisted conjugation map, a twisted centralizer, and an adjoint map.

## Signed reversal matrix

<!-- lean: GlobalTheory.Tw.Phi -->
For each $n$ and each commutative ring $R$, define $P_n$ by

$$
(P_n)_{ij}=
\begin{cases}
(-1)^i, & i+j+1=n,\\
0, & \text{otherwise}.
\end{cases}
$$

Thus $P_n$ has nonzero entries only on the anti-diagonal $i+j=n-1$, where the entries alternate sign. Its ordinary transpose is denoted $P_n^T$.

## Twisted conjugate

<!-- lean: GlobalTheory.Tw.theta -->
Assume now that $R$ has a star-ring structure. For an $n\times n$ matrix $U$, let $U^\ast$ denote the conjugate transpose with respect to this star structure, so

$$
(U^\ast)_{ij}=\overline{U_{ji}}.
$$

Define

$$
\Theta(U)=P_n\,(U^{-1})^\ast\,P_n^T.
$$

The product is read left to right: first $P_n$ is multiplied by $(U^{-1})^\ast$, and then the result is multiplied on the right by $P_n^T$. Here $U^{-1}$ is the matrix-ring inverse, which agrees with the usual inverse when the matrix is a unit.

## Twisted norm product

<!-- lean: GlobalTheory.Tw.nrm -->
For a matrix $\Delta$, define

$$
N(\Delta)=\Delta\,\Theta(\Delta).
$$

Thus $N(\Delta)$ is obtained by multiplying $\Delta$ on the right by its twisted conjugate $\Theta(\Delta)$.

## Regular matrices

<!-- lean: GlobalTheory.Tw.Reg -->
A matrix $\Delta$ is called regular, written $\operatorname{Reg}(\Delta)$, when two conditions hold:

1. $\Delta$ is a unit in the matrix ring;
2. the characteristic polynomial of $N(\Delta)$, viewed as a polynomial over $R$, is separable.

## Twisted conjugation

<!-- lean: GlobalTheory.Tw.twConj -->
For matrices $X$ and $\Delta$, define

$$
T_X(\Delta)=X^{-1}\,\Delta\,\Theta(X).
$$

The product is read left to right: first $X^{-1}$ is multiplied by $\Delta$, and then the result is multiplied on the right by $\Theta(X)$.

## Twisted centralizer

<!-- lean: GlobalTheory.Tw.cent -->
For a matrix $\Delta$, define the set

$$
C(\Delta)=\{H : H \text{ is a unit and } H\Delta=\Delta\,\Theta(H)\}.
$$

Thus $C(\Delta)$ consists of all invertible matrices whose left multiplication by $H$ on $\Delta$ agrees with the twisted right multiplication $\Delta\,\Theta(H)$.

## Adjoint map

<!-- lean: GlobalTheory.Tw.adj -->
For a fixed matrix $\Delta$, define the map $A_\Delta$ on matrices $Y$ by

$$
A_\Delta(Y)=\Delta\,P_n\,Y^\ast\,P_n^T\,\Delta^{-1}.
$$

The product is read left to right: first $\Delta$ is multiplied by $P_n$, then by $Y^\ast$, then by $P_n^T$, and finally by $\Delta^{-1}$. It uses the signed reversal matrix $P_n$, the conjugate transpose of $Y$, and the matrix-ring inverse of $\Delta$.
