---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/EigenSwap.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves a dimension inequality for eigenspaces of two swapped compositions of linear maps. Its central idea is that, for a nonzero scalar, the map sending a vector to its image under the first linear map restricts to an injective linear map from the eigenspace of one composition into the eigenspace of the swapped composition. Finite-dimensionality then gives the dimension inequality.

For an endomorphism $T$ of a vector space $V$ and a scalar $\lambda$, write
$$
\operatorname{Eig}_{\lambda}(T)=\{v\in V:Tv=\lambda v\}.
$$

<!-- lean: Formalism.ThetaLiftIndependence.EigenvalueSwapLemmas.eig_le -->
**Theorem 1 (Dimension inequality for matching nonzero eigenvalues of swapped compositions).** Let $\Bbbk$ be a field, let $E$ and $F$ be finite-dimensional vector spaces over $\Bbbk$, let $A:E\to F$ and $B:F\to E$ be linear maps, and let $\mu\in\Bbbk$ be nonzero. Here $B\circ A$ means first apply $A$ and then $B$, while $A\circ B$ means first apply $B$ and then $A$. Then
$$
\dim \operatorname{Eig}_{\mu}(B\circ A)
\le
\dim \operatorname{Eig}_{\mu}(A\circ B).
$$

**Proof.** Define a map
$$
\varphi:\operatorname{Eig}_{\mu}(B\circ A)\to \operatorname{Eig}_{\mu}(A\circ B),
\qquad
\varphi(x)=A x.
$$
First, $\varphi$ is well defined. If $x\in \operatorname{Eig}_{\mu}(B\circ A)$, then $B(Ax)=\mu x$. Hence
$$
A(B(Ax))=A(\mu x)=\mu A x,
$$
where linearity of $A$ is used in the last equality. Thus $A x\in \operatorname{Eig}_{\mu}(A\circ B)$.

The map $\varphi$ is linear because it is the restriction of the linear map $A$ to a linear subspace. To prove injectivity, suppose $\varphi(x)=\varphi(y)$. Then $Ax=Ay$. Applying $B$ gives $B(Ax)=B(Ay)$. Since $x,y\in \operatorname{Eig}_{\mu}(B\circ A)$, we have $B(Ax)=\mu x$ and $B(Ay)=\mu y$. Therefore $\mu x=\mu y$. Because $\mu\neq 0$, scalar multiplication by $\mu$ is injective, so $x=y$. Thus $\varphi$ is injective.

The eigenspaces are finite-dimensional because they are subspaces of the finite-dimensional spaces $E$ and $F$. An injective linear map between finite-dimensional vector spaces has domain dimension at most codomain dimension, so
$$
\dim \operatorname{Eig}_{\mu}(B\circ A)
\le
\dim \operatorname{Eig}_{\mu}(A\circ B).
$$
This proves the theorem.
