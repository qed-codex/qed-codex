---
module: "src/Formalism/FormalDegreeBessel/StatementG.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module constructs a concrete family of complex matrices $H_{k,r}$ that model a reflection form with $k+r$ positive and $r+1$ negative directions, then studies the unitary group preserving this form, a unipotent subgroup $\mathcal N_{k,r}$, and determinant functions built from leading principal minors. The central objects are a real-valued determinant function $G$, a normalized version $\widetilde G$, and a Gram matrix $\Gamma$; the main assertions state group laws, invariance under the product subgroup $\mathcal S_z$, a factorization of $G$ through $\widetilde G$, a reverse Cauchy–Schwarz inequality, a Gram determinant identity for $G$, and nonnegativity of $G$ on the positive cone. The module packages these assertions as proposition-valued definitions rather than as proved theorems.

Throughout, all matrices and vectors are complex, and $A^*$ denotes the conjugate transpose of a matrix $A$. Fix nonnegative integers $k,r$, and put $n=2r+k+1$. Indices are numbered from $0$ to $n-1$.

<!-- lean: Formalism.QuantumDeterminants.herm -->
**Definition 1 (Hermitian pairing).** For a finite index set, a complex matrix $A$, and vectors $x,y$, define

$$
B_A(x,y)=y^* A x.
$$

This is linear in $x$ and conjugate-linear in $y$.

<!-- lean: Formalism.QuantumDeterminants.UH -->
**Definition 2 (Unitary set of a matrix).** For a complex matrix $A$, define

$$
U(A)=\{g:g^* A g=A\}.
$$

<!-- lean: Formalism.QuantumDeterminants.eI -->
**Definition 3 (First block embedding).** For $a=0,\ldots,r-1$, set

$$
\alpha(a)=a,
$$

viewed as an index in $\{0,\ldots,n-1\}$.

<!-- lean: Formalism.QuantumDeterminants.wI -->
**Definition 4 (Middle block embedding).** For $j=0,\ldots,k$, set

$$
\mu(j)=r+j.
$$

<!-- lean: Formalism.QuantumDeterminants.esI -->
**Definition 5 (Last block embedding).** For $a=0,\ldots,r-1$, set

$$
\sigma(a)=2r+k-a.
$$

<!-- lean: Formalism.QuantumDeterminants.Hpk -->
**Definition 6 (Model form).** The matrix $H_{k,r}$ is the $n\times n$ complex matrix with entries

$$
(H_{k,r})_{ij}=
\begin{cases}
1, & i<r \text{ and } i+j=2r+k,\\
1, & j<r \text{ and } i+j=2r+k,\\
1, & r\le i=j\le r+k \text{ and } i\ne r+k,\\
-1, & i=j=r+k,\\
0, & \text{otherwise}.
\end{cases}
$$

Thus $H_{k,r}$ pairs the first $r$ coordinates with the last $r$ coordinates by an anti-diagonal, and has a diagonal middle block with entries $+1$ except for a single $-1$ at index $r+k$.

<!-- lean: Formalism.QuantumDeterminants.bvec -->
**Definition 7 (Standard basis vector).** For $i=0,\ldots,m-1$, let $e_i$ denote the vector with entry $1$ in position $i$ and entries $0$ elsewhere.

<!-- lean: Formalism.QuantumDeterminants.inWb -->
**Definition 8 (Middle-supported vectors).** A vector $z$ is middle-supported if

$$
z_i=0 \quad\text{whenever } i<r \text{ or } i>r+k.
$$

Equivalently, $z$ is supported on the middle block $r,\ldots,r+k$.

<!-- lean: Formalism.QuantumDeterminants.Tz -->
**Definition 9 (The quantity $T$).** For a vector $z$, define

$$
T_z=-\operatorname{Re} B_{H_{k,r}}(z,z).
$$

<!-- lean: Formalism.QuantumDeterminants.Nset -->
**Definition 10 (Unipotent subgroup $\mathcal N_{k,r}$).** The set $\mathcal N_{k,r}$ consists of all $g\in U(H_{k,r})$ such that:

1. for every $a=0,\ldots,r-1$ and every index $i\ge a$,

$$
g_{i,\alpha(a)}=
\begin{cases}
1,& i=\alpha(a),\\
0,& i\ne \alpha(a);
\end{cases}
$$

2. for every pair of indices $i,j$ with $r\le j\le r+k$ and $i\ge r$,

$$
g_{i,j}=
\begin{cases}
1,& i=j,\\
0,& i\ne j.
\end{cases}
$$

Thus $\mathcal N_{k,r}$ is an upper-triangular unipotent block stabilizing the first and middle flags.

<!-- lean: Formalism.QuantumDeterminants.UWset -->
**Definition 11 (Stabilizer $\mathcal W_z$).** For a vector $z$, define

$$
\mathcal W_z
=
\left\{
g\in U(H_{k,r}):
g e_{\alpha(a)}=e_{\alpha(a)},
\ g e_{\sigma(a)}=e_{\sigma(a)}
\text{ for all }a=0,\ldots,r-1,
\ g z=z
\right\}.
$$

Thus $\mathcal W_z$ fixes both the first and last paired coordinate vectors and fixes $z$.

<!-- lean: Formalism.QuantumDeterminants.Sset -->
**Definition 12 (Product set $\mathcal S_z$).** For a vector $z$, define

$$
\mathcal S_z
=
\{h m: h\in\mathcal W_z,\ m\in\mathcal N_{k,r}\},
$$

with matrix multiplication.

<!-- lean: Formalism.QuantumDeterminants.ell -->
**Definition 13 (Linear functional $\ell$).** For a vector $z$ and matrix $g$, define

$$
\ell_{k,r,z}(g)
=
\sum_{a=0}^{r-1} L_a,
\qquad
L_a=
\begin{cases}
g_{a,a+1}, & a+1<r,\\
(g z)_a, & a=r-1.
\end{cases}
$$

When $r=0$, the sum is empty.

<!-- lean: Formalism.QuantumDeterminants.psi -->
**Definition 14 (Phase character).** For a complex number $\lambda$, define

$$
\psi_{k,r,z,\lambda}(g)
=
\exp\!\left(i\,\operatorname{Re}\!\bigl(\lambda\,\ell_{k,r,z}(g)\bigr)\right).
$$

<!-- lean: Formalism.QuantumDeterminants.cStd -->
**Definition 15 (Standard constant).** Define

$$
\eta=-2i.
$$

<!-- lean: Formalism.QuantumDeterminants.fvec -->
**Definition 16 (Extended vector list).** For $a=0,\ldots,r$, define

$$
f_{z,a}=
\begin{cases}
e_{\alpha(a)}, & a<r,\\
z, & a=r.
\end{cases}
$$

Thus the list is $e_0,e_1,\ldots,e_{r-1},z$.

<!-- lean: Formalism.QuantumDeterminants.Zhat -->
**Definition 17 (The matrix $Z$).** For vectors $z,z'$ and a matrix $g$, let $Z_{z,z'}(g)$ be the $(r+1)\times(r+1)$ matrix with entries

$$
(Z_{z,z'}(g))_{a,b}
=
B_{H_{k,r}}\!\bigl(g f_{z',b},\, f_{z,a}\bigr),
\qquad a,b=0,\ldots,r.
$$

<!-- lean: Formalism.QuantumDeterminants.Dmin -->
**Definition 18 (Leading principal minors).** For $l=0,\ldots,r+1$, define

$$
D_l(z,z',g)
=
\det\!\left(
(Z_{z,z'}(g))_{i,j=0}^{l-1}
\right),
$$

the leading principal $l\times l$ minor of $Z_{z,z'}(g)$. In particular, $D_0(z,z',g)=1$.

<!-- lean: Formalism.QuantumDeterminants.cmin -->
**Definition 19 (Minor ratios).** For $a=0,\ldots,r-1$, define

$$
\kappa_a(z,z',g)
=
\frac{D_{a+1}(z,z',g)}{D_a(z,z',g)}.
$$

<!-- lean: Formalism.QuantumDeterminants.zeta -->
**Definition 20 (Final minor ratio).** Define

$$
\zeta(z,z',g)
=
\frac{D_{r+1}(z,z',g)}{D_r(z,z',g)}.
$$

<!-- lean: Formalism.QuantumDeterminants.GGf -->
**Definition 21 (Normalized determinant function).** Define the real number

$$
\widetilde G(z,z',g)
=
|\zeta(z,z',g)|^2
-
T_z T_{z'}.
$$

<!-- lean: Formalism.QuantumDeterminants.Gf -->
**Definition 22 (Determinant function $G$).** Define the real number

$$
G(z,z',g)
=
|D_{r+1}(z,z',g)|^2
-
T_z T_{z'}\,|D_r(z,z',g)|^2.
$$

<!-- lean: Formalism.QuantumDeterminants.gramVec -->
**Definition 23 (Gram vectors).** For a combined index in two copies of $\{0,\ldots,r\}$, define

$$
v_{0,a}=f_{z,a},
\qquad
v_{1,b}=g f_{z',b}.
$$

<!-- lean: Formalism.QuantumDeterminants.gramM -->
**Definition 24 (Gram matrix).** The Gram matrix $\Gamma(z,z',g)$ is the $2(r+1)\times 2(r+1)$ matrix indexed by the two copies of $\{0,\ldots,r\}$, with entries

$$
\Gamma_{i,j}(z,z',g)
=
B_{H_{k,r}}(v_j,v_i).
$$

The order of the arguments is reversed relative to the usual convention: the second vector is placed first in the pairing.

The remaining declarations are proposition-valued definitions recording the intended structural properties.

<!-- lean: Formalism.QuantumDeterminants.UHGroup -->
**Definition 25 (Group law for $U(A)$).** The proposition states: for every $m$ and every $m\times m$ complex matrix $A$ with $\det A\ne0$, the identity matrix lies in $U(A)$, the set $U(A)$ is closed under matrix multiplication, and every $g\in U(A)$ has $\det g\ne0$ and $g^{-1}\in U(A)$.

<!-- lean: Formalism.QuantumDeterminants.UHConj -->
**Definition 26 (Conjugation to sign forms).** For a sign vector $\varepsilon$ on $\{0,\ldots,m-1\}$, let $J_\varepsilon$ be the diagonal matrix with entries $1$ where $\varepsilon$ is true and $-1$ where $\varepsilon$ is false. Call a matrix $q$ $J_\varepsilon$-unitary if

$$
q^* J_\varepsilon q=J_\varepsilon.
$$

The proposition states: if $\det P\ne0$ and

$$
P^* J_\varepsilon P=A,
$$

then for every $g$,

$$
g\in U(A)
\quad\Longleftrightarrow\quad
P g P^{-1}\text{ is }J_\varepsilon\text{-unitary}.
$$

<!-- lean: Formalism.QuantumDeterminants.HpkFacts -->
**Definition 27 (Structural facts for $H_{k,r}$).** The proposition states that for all $k,r$:

1. $H_{k,r}^*=H_{k,r}$;
2. $H_{k,r}^2=I$;
3. for all $a,b=0,\ldots,r-1$,

$$
B_{H_{k,r}}\!\left(e_{\alpha(a)},e_{\sigma(b)}\right)=\delta_{a,b};
$$

4. there exists a sign vector $\varepsilon$ on $\{0,\ldots,n-1\}$ with exactly $k+r$ true entries and an invertible matrix $P$ such that

$$
P^* J_\varepsilon P=H_{k,r}.
$$

<!-- lean: Formalism.QuantumDeterminants.NSubgroup -->
**Definition 28 ($\mathcal N_{k,r}$ is a subgroup).** The proposition states that for all $k,r$, the set $\mathcal N_{k,r}$ contains the identity, is closed under matrix multiplication, and is closed under inverses.

<!-- lean: Formalism.QuantumDeterminants.EllAdd -->
**Definition 29 (Additivity of $\ell$).** The proposition states that for every middle-supported $z$ and all $g,h\in\mathcal N_{k,r}$,

$$
\ell_{k,r,z}(g h)
=
\ell_{k,r,z}(g)+\ell_{k,r,z}(h).
$$

<!-- lean: Formalism.QuantumDeterminants.PsiChar -->
**Definition 30 (Character property of $\psi$).** The proposition states that for every middle-supported $z$, every complex $\lambda$, and every $g\in\mathcal N_{k,r}$, one has

$$
\psi_{k,r,z,\lambda}(g h)
=
\psi_{k,r,z,\lambda}(g)\,\psi_{k,r,z,\lambda}(h)
$$

for all $h\in\mathcal N_{k,r}$, and

$$
|\psi_{k,r,z,\lambda}(g)|=1.
$$

<!-- lean: Formalism.QuantumDeterminants.UWNormal -->
**Definition 31 (Normalization by $\mathcal W_z$).** The proposition states that for every middle-supported $z$, every $h\in\mathcal W_z$, and every $g\in\mathcal N_{k,r}$,

$$
h g h^{-1}\in\mathcal N_{k,r}
$$

and

$$
\ell_{k,r,z}(h g h^{-1})=\ell_{k,r,z}(g).
$$

<!-- lean: Formalism.QuantumDeterminants.SGroup -->
**Definition 32 ($\mathcal S_z$ is a subgroup).** The proposition states that for every middle-supported $z$, the set $\mathcal S_z$ contains the identity, is closed under matrix multiplication, and is closed under inverses.

<!-- lean: Formalism.QuantumDeterminants.DInv -->
**Definition 33 (Invariance of $D$).** The proposition states that for middle-supported $z,z'$, all $s\in\mathcal S_z$, all $s'\in\mathcal S_{z'}$, every matrix $g$, and every $l=0,\ldots,r+1$,

$$
D_l(z,z',s g s')=D_l(z,z',g).
$$

<!-- lean: Formalism.QuantumDeterminants.GInv -->
**Definition 34 (Invariance of $G$).** The proposition states that under the same hypotheses as Definition 33,

$$
G(z,z',s g s')=G(z,z',g).
$$

<!-- lean: Formalism.QuantumDeterminants.GFactor -->
**Definition 35 (Factorization of $G$).** The proposition states that for all $k,r,z,z',g$, if

$$
D_r(z,z',g)\ne0,
$$

then

$$
G(z,z',g)
=
|D_r(z,z',g)|^2\,\widetilde G(z,z',g).
$$

<!-- lean: Formalism.QuantumDeterminants.RevCS -->
**Definition 36 (Reverse Cauchy–Schwarz).** The proposition states that for middle-supported $z,z'$, if

$$
\operatorname{Re} B_{H_{k,r}}(z,z)<0
\quad\text{and}\quad
\operatorname{Re} B_{H_{k,r}}(z',z')<0,
$$

then

$$
T_z T_{z'}
\le
|B_{H_{k,r}}(z',z)|^2.
$$

<!-- lean: Formalism.QuantumDeterminants.GGram -->
**Definition 37 (Gram determinant identity).** The proposition states that for middle-supported $z,z'$ and every $g\in U(H_{k,r})$,

$$
G(z,z',g)
=
(-1)^{r+1}\det\Gamma(z,z',g),
$$

where the real number $G(z,z',g)$ is viewed as a complex number.

<!-- lean: Formalism.QuantumDeterminants.GNonneg -->
**Definition 38 (Nonnegativity of $G$).** The proposition states that for middle-supported $z,z'$ with

$$
T_z>0
\quad\text{and}\quad
T_{z'}>0,
$$

and for every $g\in U(H_{k,r})$,

$$
G(z,z',g)\ge0.
$$
