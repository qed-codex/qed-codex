---
module: "src/Formalism/FockGram/FockGramProofs/HermDualOf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the subindex-norm property implies the Hermitian-dual property. The central idea is to apply the subindex-norm formula to the $S$-lattice given by the Hermitian dual of the span of a $K$-basis, using a dual basis built from the inverse Gram matrix. The determinant of the change of basis between the dual basis and the original basis is exactly the determinant of the Gram matrix over the base ring, which yields both the relative-index formula and the unit criterion for equality with the dual.

Let $\mathbb Z$ be the integers. The **subindex-norm assertion** is the following. For every commutative ring $S$ that is a finite free $\mathbb Z$-module, every finite index set $I$, every $S$-module $U$ with an $S$-basis $e=(e_i)_{i\in I}$, and every $S$-submodule $Q\le U$ with an $S$-basis $e^Q=(e^Q_i)_{i\in I}$, one has

$$
\#(U/Q)
=
\left|\operatorname{Norm}_{\mathbb Z}\bigl(\det{}_e(e^Q)\bigr)\right|,
$$

where $\det{}_e(e^Q)$ is the determinant of the matrix of coordinates of the elements $e^Q_i$ in the basis $e$, and $\operatorname{Norm}_{\mathbb Z}$ is the norm from $S$ to $\mathbb Z$.

The **Hermitian-dual assertion** is the following. Let $S$ be a commutative ring, $K$ a field with involution $*$, and $\varphi:S\to K$ an algebra map. Let $V$ be an additive abelian group which is both a $K$-vector space and an $S$-module, with the scalar tower condition. Let $I$ be a finite index set, let $B:V\times V\to K$ be conjugate-linear in the first variable and linear in the second, and let $b=(b_i)_{i\in I}$ be a $K$-basis of $V$. Assume $\varphi$ is injective and $*\varphi(S)\subseteq \varphi(S)$. Put

$$
L=\operatorname{span}_S\{b_i:i\in I\},
\qquad
L^\perp=\{x\in V: B(y,x)\in \varphi(S)\ \text{for all }y\in L\}.
$$

Then:

1. $L\le L^\perp$ if and only if $B(b_i,b_j)\in \varphi(S)$ for all $i,j\in I$.

2. If $S$ is finite free over $\mathbb Z$, and $C$ is an $I\times I$ matrix over $S$ such that

$$
B(b_i,b_j)=\varphi(C_{ij})\quad\text{for all }i,j,
$$

and $\det C\neq 0$ in $S$, then

$$
[L^\perp:L]
=
\left|\operatorname{Norm}_{\mathbb Z}(\det C)\right|,
$$

and

$$
L^\perp=L
\quad\Longleftrightarrow\quad
\det C \text{ is a unit in } S.
$$

Here $[L^\perp:L]$ denotes the relative index of the additive subgroup $L$ in $L^\perp$, that is, the cardinality of $L^\perp/L$.

<!-- lean: Formalism.E.hermDual_of -->
**Theorem 1 (Subindex norm implies Hermitian dual).** Assume the subindex-norm assertion. Then the Hermitian-dual assertion holds.

**Proof.** Fix data as in the Hermitian-dual assertion. For an $S$-submodule $W\le V$, write

$$
W^\perp=\{x\in V: B(y,x)\in\varphi(S)\ \text{for all }y\in W\}.
$$

We first record the characterization

$$
x\in L^\perp
\quad\Longleftrightarrow\quad
B(b_i,x)\in\varphi(S)\ \text{for all }i\in I.
$$

The forward implication is immediate because each $b_i$ lies in $L$. For the reverse implication, we argue by induction on $y\in L=\operatorname{span}_S\{b_i:i\in I\}$. The case $y=b_i$ is given by hypothesis, $B(0,x)=0=\varphi(0)$, and additivity of $B$ in the first variable preserves membership in $\varphi(S)$. For an $S$-multiple $s y$ with $B(y,x)\in\varphi(S)$, conjugate-linearity in the first variable gives

$$
B(s y,x)=*\varphi(s)\,B(y,x).
$$

The hypothesis $*\varphi(S)\subseteq\varphi(S)$ supplies $t\in S$ with $*\varphi(s)=\varphi(t)$, so the product again lies in $\varphi(S)$. This proves the characterization. The condition $*\varphi(S)\subseteq\varphi(S)$ is used exactly here, to handle $S$-scalars in the first variable.

For the first assertion, if $L\le L^\perp$, then each $b_j\in L$ lies in $L^\perp$, so the characterization gives $B(b_i,b_j)\in\varphi(S)$ for all $i,j$. Conversely, if all these pairings lie in $\varphi(S)$, then each $b_j$ lies in $L^\perp$ by the characterization, and since $L$ is the $S$-span of the $b_j$, it follows that $L\le L^\perp$.

Now assume $S$ is finite free over $\mathbb Z$, and let $C$ be as in the second assertion. Put

$$
G_{ij}=B(b_i,b_j)=\varphi(C_{ij}).
$$

Thus $G$ is the entrywise image of $C$ under $\varphi$, so

$$
\det G=\varphi(\det C).
$$

Since $\varphi$ is injective and $\det C\neq 0$, we have $\det G\neq 0$. Hence the Gram matrix $G$ is invertible over the field $K$.

We use the following nonsingularity consequence: if $z\in V$ and $B(b_i,z)=0$ for all $i$, then $z=0$. Indeed, writing $z=\sum_j z_j b_j$ in the $K$-basis $b$, the equations become $\sum_j G_{ij}z_j=0$ for all $i$. Since $\det G\neq 0$, all $z_j$ vanish. This argument uses the field structure of $K$ and the nonvanishing of $\det G$.

By the first assertion, $L\le L^\perp$. Write $D=L^\perp$. Define dual vectors

$$
d_k=\sum_j (G^{-1})_{jk}\,b_j.
$$

Then

$$
B(b_i,d_k)=\delta_{ik},
$$

so each $d_k$ lies in $D$. We claim that the $d_k$ form an $S$-basis of $D$. For linear independence over $S$, suppose $\sum_k s_k d_k=0$ in $D$. Applying $B(b_i,-)$ gives

$$
0=B\Bigl(b_i,\sum_k s_k d_k\Bigr)=\varphi(s_i),
$$

so $s_i=0$ because $\varphi$ is injective. For spanning, take $x\in D$. By the characterization, for each $i$ there is $s_i\in S$ with $B(b_i,x)=\varphi(s_i)$. Let $y=\sum_i s_i d_i$. Then $B(b_i,y)=\varphi(s_i)=B(b_i,x)$ for every $i$, so $B(b_i,x-y)=0$ for every $i$. The nonsingularity consequence gives $x=y$. Thus the $d_k$ form an $S$-basis of $D$.

Next, each $b_j$ lies in $D$, because $B(b_i,b_j)=\varphi(C_{ij})\in\varphi(S)$. Let $P$ be the $S$-span in $D$ of these elements $b_j$; as a subset of $V$, $P$ is exactly $L$. The elements $b_j$ are $S$-linearly independent in $D$: if $\sum_j s_j b_j=0$ in $D$, then $\sum_j \varphi(s_j)b_j=0$ in $V$, and since $b$ is a $K$-basis, all $\varphi(s_j)=0$, hence all $s_j=0$ by injectivity of $\varphi$. Therefore the $b_j$ form an $S$-basis of $P$.

We also have

$$
b_j=\sum_k C_{kj}\,d_k
$$

in $V$, where the coefficients $C_{kj}\in S$ act through $\varphi$. Indeed, pairing both sides with each $b_i$ gives

$$
B\Bigl(b_i,\sum_k C_{kj}d_k\Bigr)
=
\sum_k \varphi(C_{kj})B(b_i,d_k)
=
\varphi(C_{ij})
=
B(b_i,b_j),
$$

and the nonsingularity consequence applies. Hence the change-of-basis matrix from the $S$-basis $(d_k)$ of $D$ to the $S$-basis $(b_j)$ of $P$ has determinant $\det C$.

Now apply the subindex-norm assertion to the $S$-module $D$, its $S$-basis $(d_k)$, the submodule $P$, and its $S$-basis $(b_j)$. This is legitimate because $S$ is finite free over $\mathbb Z$ and both bases are indexed by the same finite set $I$. We obtain

$$
\#(D/P)=\left|\operatorname{Norm}_{\mathbb Z}(\det C)\right|.
$$

Since $P$ is exactly $L$ regarded as a submodule of $D$, the quotient $D/P$ is $D/L$. Therefore

$$
[D:L]=\left|\operatorname{Norm}_{\mathbb Z}(\det C)\right|.
$$

This proves the relative-index formula.

Finally, because $L\le D$, we have $D=L$ if and only if $[D:L]=1$. By the index formula, this is equivalent to $\left|\operatorname{Norm}_{\mathbb Z}(\det C)\right|=1$. For an integer $n$, one has $|n|=1$ exactly when $n$ is a unit in $\mathbb Z$. We use the norm-unit fact: for a finite free $\mathbb Z$-module $S$ and $x\in S$,

$$
\operatorname{Norm}_{\mathbb Z}(x)\text{ is a unit in }\mathbb Z
\quad\Longleftrightarrow\quad
x\text{ is a unit in }S.
$$

Indeed, $\operatorname{Norm}_{\mathbb Z}(x)$ is the determinant of multiplication by $x$ on the finite free $\mathbb Z$-module $S$, and an endomorphism of a finite free $\mathbb Z$-module is invertible exactly when its determinant is a unit. Hence $[D:L]=1$ if and only if $\det C$ is a unit in $S$. Therefore

$$
L^\perp=L
\quad\Longleftrightarrow\quad
\det C\text{ is a unit in }S.
$$

This completes the proof.
