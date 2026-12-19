---
module: "src/Formalism/FormalDegreeBessel/StatementRP.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module is a definitional setup for a matrix-level hierarchy and a Bessel-type transform. Its central idea is to embed matrices and vectors of size $d_{k,r'}=2r'+k+1$ into larger spaces by inserting $i$ identity coordinates on both sides, and then to record the compatibility of this embedding with the matrix sets $U(H_{k,r})$, $\mathcal N_{k,r}$, and $\mathcal U^W_{k,r}(z)$, a real potential, an elliptic coordinate, and an operator space. The module then defines a family of admissible operators, positivity subsets, radial transforms, linearity and composition properties of radial parts, an isometry identity for the transform, section-existence data, and several two-by-two matrices of operators together with auxiliary polynomials and cut intervals. No theorems are asserted; all declarations are definitions or named properties.

Throughout, all finite index sets are identified with $\{0,\ldots,n-1\}$, and $M_n(\mathbb C)$ denotes complex $n\times n$ matrices. For $k,r\in\mathbb N$ put

$$
d_{k,r}=2r+k+1.
$$

<!-- lean: Formalism.QuantumDeterminants.levPos -->
**Definition (Level position).** For natural numbers $k,i,r'$, the level-position map sends an index $j\in\{0,\ldots,d_{k,r'}-1\}$ to the index $j+i\in\{0,\ldots,d_{k,i+r'}-1\}$.

<!-- lean: Formalism.QuantumDeterminants.ιLev -->
**Definition (Level embedding of matrices).** Let $g\in M_{d_{k,r'}}(\mathbb C)$. Its level embedding $\iota_{k,i,r'}(g)\in M_{d_{k,i+r'}}(\mathbb C)$ is the block matrix that equals $g$ on the block of indices $i,\ldots,i+d_{k,r'}-1$, and equals the identity outside that block. More explicitly, for indices $p,q\in\{0,\ldots,d_{k,i+r'}-1\}$,

$$
\iota_{k,i,r'}(g)_{p,q}=
\begin{cases}
g_{p-i,q-i}, & \text{if } i\le p,q<i+d_{k,r'},\\
1, & \text{if } p=q \text{ and not } (i\le p<i+d_{k,r'}),\\
0, & \text{otherwise}.
\end{cases}
$$

<!-- lean: Formalism.QuantumDeterminants.liftVec -->
**Definition (Level embedding of vectors).** For $v\in\mathbb C^{d_{k,r'}}$, its lift is the vector $\operatorname{liftVec}_{k,i,r'}(v)\in\mathbb C^{d_{k,i+r'}}$ given by

$$
\operatorname{liftVec}_{k,i,r'}(v)_p=
\begin{cases}
v_{p-i}, & i\le p<i+d_{k,r'},\\
0, & \text{otherwise}.
\end{cases}
$$

For a square matrix $A$, write

$$
U(A)=\{g: g^* A g=A\},
$$

where $g^*$ is the conjugate transpose. The Hermitian form matrix $H_{k,r}\in M_{d_{k,r}}(\mathbb C)$ is defined by

$$
(H_{k,r})_{i,j}=
\begin{cases}
1, & i<r \text{ and } i+j=2r+k,\\
1, & j<r \text{ and } i+j=2r+k,\\
1, & r\le i\le r+k,\ i=j,\ i\ne r+k,\\
-1, & i=j=r+k,\\
0, & \text{otherwise}.
\end{cases}
$$

Let $\operatorname{eI}_{k,r}(a)=a$ and $\operatorname{esI}_{k,r}(a)=2r+k-a$ for $a<r$ be the first- and last-block index embeddings into $\{0,\ldots,d_{k,r}-1\}$, and let $b_\nu\in\mathbb C^{d_{k,r}}$ denote the standard basis vector with $1$ in position $\nu$ and $0$ elsewhere.

<!-- lean: Formalism.QuantumDeterminants.LevHom -->
**Definition (Level homomorphism property).** This proposition asserts that the level embeddings are unital and multiplicative: for all $k,i,r'$,

$$
\iota_{k,i,r'}(1)=1,
$$

and for all $g,h\in M_{d_{k,r'}}(\mathbb C)$,

$$
\iota_{k,i,r'}(g h)=\iota_{k,i,r'}(g)\,\iota_{k,i,r'}(h).
$$

<!-- lean: Formalism.QuantumDeterminants.LevUH -->
**Definition (Compatibility with the unitary set).** This proposition asserts that for all $k,i,r'$ and all $g\in M_{d_{k,r'}}(\mathbb C)$,

$$
g\in U(H_{k,r'}) \quad\Longrightarrow\quad \iota_{k,i,r'}(g)\in U(H_{k,i+r'}).
$$

Define the stabilizer set

$$
\mathcal N_{k,r}=\Bigl\{g\in U(H_{k,r}):\ 
\forall a<r,\ \forall i\ge a,\ g_{i,\operatorname{eI}_{k,r}(a)}
=\delta_{i,\operatorname{eI}_{k,r}(a)},
$$

$$
\text{and }\forall i,j \text{ with } r\le j\le r+k,\ r\le i,\ 
g_{i,j}=\delta_{i,j}\Bigr\}.
$$

<!-- lean: Formalism.QuantumDeterminants.LevN -->
**Definition (Compatibility with the stabilizer set).** This proposition asserts that for all $k,i,r'$ and all $g\in M_{d_{k,r'}}(\mathbb C)$,

$$
g\in\mathcal N_{k,r'} \quad\Longrightarrow\quad \iota_{k,i,r'}(g)\in\mathcal N_{k,i+r'}.
$$

For $z\in\mathbb C^{d_{k,r}}$, define

$$
\mathcal U^W_{k,r}(z)=\Bigl\{g\in U(H_{k,r}):
\forall a<r,\ g b_{\operatorname{eI}_{k,r}(a)}=b_{\operatorname{eI}_{k,r}(a)},
\ g b_{\operatorname{esI}_{k,r}(a)}=b_{\operatorname{esI}_{k,r}(a)},
\ g z=z\Bigr\}.
$$

<!-- lean: Formalism.QuantumDeterminants.LevUW -->
**Definition (Compatibility with the weighted unitary set).** This proposition asserts that for all $k,i,r'$, all $z\in\mathbb C^{d_{k,r'}}$, and all $g\in M_{d_{k,r'}}(\mathbb C)$,

$$
g\in\mathcal U^W_{k,r'}(z)
\quad\Longrightarrow\quad
\iota_{k,i,r'}(g)\in\mathcal U^W_{k,i+r'}\bigl(\operatorname{liftVec}_{k,i,r'}(z)\bigr).
$$

For a matrix $A$ and vectors $v,w$, define the Hermitian pairing

$$
\operatorname{herm}(A,v,w)=\sum_\nu \overline{w_\nu}\,(A v)_\nu.
$$

The real potential is

$$
\tau_{k,r}(z)=-\operatorname{Re}\bigl(\operatorname{herm}(H_{k,r},z,z)\bigr).
$$

A vector $z\in\mathbb C^{d_{k,r}}$ lies in the weighted block $\mathcal W_{k,r}$ if

$$
z_j=0 \quad\text{whenever } j<r \text{ or } j>r+k.
$$

<!-- lean: Formalism.QuantumDeterminants.LevWb -->
**Definition (Compatibility with the weighted block and potential).** This proposition asserts that for all $k,i,r'$ and all $z\in\mathbb C^{d_{k,r'}}$, if $z\in\mathcal W_{k,r'}$, then

$$
\operatorname{liftVec}_{k,i,r'}(z)\in\mathcal W_{k,i+r'}
$$

and

$$
\tau_{k,i+r'}\bigl(\operatorname{liftVec}_{k,i,r'}(z)\bigr)
=
\tau_{k,r'}(z).
$$

The elliptic coordinate is

$$
\ell_{k,r,z}(g)
=
\sum_{a=0}^{r-1}
\begin{cases}
g_{\operatorname{eI}_{k,r}(a),\,\operatorname{eI}_{k,r}(a+1)}, & a+1<r,\\[2mm]
(g z)_{\operatorname{eI}_{k,r}(a)}, & a+1\ge r.
\end{cases}
$$

<!-- lean: Formalism.QuantumDeterminants.LevEll -->
**Definition (Compatibility of the elliptic coordinate).** This proposition asserts that for all $k,i,r'$, all $z\in\mathbb C^{d_{k,r'}}$, and all $g\in M_{d_{k,r'}}(\mathbb C)$,

$$
\ell_{k,i+r',\,\operatorname{liftVec}_{k,i,r'}(z)}\bigl(\iota_{k,i,r'}(g)\bigr)
=
\ell_{k,r',z}(g).
$$

Let $\gamma\in\mathbb C$ and define

$$
\psi_{k,r,z,\gamma}(g)=\exp\!\left(i\,\operatorname{Re}\bigl(\gamma\,\ell_{k,r,z}(g)\bigr)\right).
$$

A map $J$ from matrices to a normed complex vector space is real-smooth on $U(H_{k,r})$ if for every $g_0\in U(H_{k,r})$ there exist an open neighborhood $V$ of $g_0$ and a real-smooth map $F$ on $V$ such that $J=F$ on $V\cap U(H_{k,r})$.

<!-- lean: Formalism.QuantumDeterminants.EqF -->
**Definition (Space of admissible operators).** Let $W_p,W_q$ be normed complex vector spaces, let $k,r\in\mathbb N$, let $z,z'\in\mathbb C^{d_{k,r}}$, let $\gamma\in\mathbb C$, and let

$$
\pi:M_{d_{k,r}}(\mathbb C)\to \mathcal L(W_p),\qquad
\pi':M_{d_{k,r}}(\mathbb C)\to \mathcal L(W_q).
$$

Then $\operatorname{EqF}(k,r,z,z',\gamma,\pi,\pi')$ is the set of maps

$$
J:M_{d_{k,r}}(\mathbb C)\to \mathcal L(W_q,W_p)
$$

such that:

1. $J$ is real-smooth on $U(H_{k,r})$;
2. for all $g\in U(H_{k,r})$ and all $n,n'\in\mathcal N_{k,r}$,

$$
J(n g n')=\psi_{k,r,z,\gamma}(n)\,\psi_{k,r,z',\gamma}(n')\,J(g);
$$

3. for all $g\in U(H_{k,r})$, $h\in\mathcal U^W_{k,r}(z)$, and $h'\in\mathcal U^W_{k,r}(z')$,

$$
J(h g h')=\pi(h)\circ J(g)\circ \pi'(h'),
$$

where the right-hand side applies $\pi'(h')$ first, then $J(g)$, then $\pi(h)$.

For $a=0,\ldots,r$, set $f_{z,a}=b_a$ if $a<r$ and $f_{z,r}=z$, and form the $(r+1)\times(r+1)$ matrix $Z_{z,z'}(g)$ with entries $\operatorname{herm}(H_{k,r}, g f_{z',b}, f_{z,a})$. Let $D(k,r,z,z',g,l)$ denote the leading principal $l\times l$ minor of $Z_{z,z'}(g)$ (with $l=\text{last}=r+1$ for the full determinant), and let $\eta(k,r,z,z',g)=D(k,r,z,z',g,r+1)/D(k,r,z,z',g,r)$, with the convention $\eta(k,r,z,z',g)=0$ whenever $D(k,r,z,z',g,r)=0$. Define the real-valued functions

$$
G_{k,r,z,z'}(g)
=
|D(k,r,z,z',g,\text{last})|^2
-
\tau_{k,r}(z)\tau_{k,r}(z')\,
|D(k,r,z,z',g,r)|^2,
$$

and

$$
G^\sharp_{k,r,z,z'}(g)
=
|\eta(k,r,z,z',g)|^2
-
\tau_{k,r}(z)\tau_{k,r}(z').
$$

<!-- lean: Formalism.QuantumDeterminants.KKeps -->
**Definition (Positivity set for the first majorant).** For $\varepsilon\in\mathbb R$,

$$
\operatorname{KKeps}(k,r,z,z',\varepsilon)
=
\bigl\{J:\ \forall g,\ J(g)\ne 0\Rightarrow
\varepsilon\le G_{k,r,z,z'}(g)\bigr\}.
$$

<!-- lean: Formalism.QuantumDeterminants.KKGGeps -->
**Definition (Positivity set for the second majorant).** For $\varepsilon\in\mathbb R$,

$$
\operatorname{KKGGeps}(k,r,z,z',\varepsilon)
=
\bigl\{J:\ \forall g,\ J(g)\ne 0\Rightarrow
\varepsilon\le G^\sharp_{k,r,z,z'}(g)\bigr\}.
$$

<!-- lean: Formalism.QuantumDeterminants.cOf -->
**Definition (First-coordinate projection).** For $x\in\mathbb C^{r+1}$, let $\operatorname{cOf}(x)\in\mathbb C^r$ be the first $r$ coordinates:

$$
\operatorname{cOf}(x)_a=x_a,\qquad a=0,\ldots,r-1.
$$

<!-- lean: Formalism.QuantumDeterminants.zOf -->
**Definition (Last-coordinate projection).** For $x\in\mathbb C^{r+1}$, let

$$
\operatorname{zOf}(x)=x_r
$$

be the last coordinate.

<!-- lean: Formalism.QuantumDeterminants.wbPart -->
**Definition (Weighted block part).** For $v\in\mathbb C^{d_{k,r}}$, define

$$
\operatorname{wbPart}_{k,r}(v)\in\mathbb C^{k+1},
\qquad
\operatorname{wbPart}_{k,r}(v)_j=v_{r+j},\quad j=0,\ldots,k.
$$

Let $\Delta_k\in M_{k+1}(\mathbb C)$ be the diagonal matrix with entries $1$ except the last entry, which is $-1$.

<!-- lean: Formalism.QuantumDeterminants.IsSection -->
**Definition (Section data).** A map $\sigma:\mathbb C\to M_{k+1}(\mathbb C)$ is a section for $k,r,z,z'$ if, with

$$
\Omega_{k,r,z,z'}=\{\zeta\in\mathbb C:\ \tau_{k,r}(z)\tau_{k,r}(z')<|\zeta|^2\},
$$

the following hold:

1. every entry $\zeta\mapsto \sigma(\zeta)_{i,j}$ is real-smooth on $\Omega_{k,r,z,z'}$;
2. for every $\zeta\in\Omega_{k,r,z,z'}$,

$$
\sigma(\zeta)^*\Delta_k\sigma(\zeta)=\Delta_k
$$

and

$$
\operatorname{herm}\bigl(\Delta_k,\sigma(\zeta)\operatorname{wbPart}_{k,r}(z'),\operatorname{wbPart}_{k,r}(z)\bigr)=\zeta.
$$

<!-- lean: Formalism.QuantumDeterminants.BDom -->
**Definition (Bessel domain).** The domain is

$$
\operatorname{BDom}_{k,r,z,z'}
=
\bigl\{x\in\mathbb C^{r+1}:\ x_i\ne0\ \forall i,\ 
\tau_{k,r}(z)\tau_{k,r}(z')<|\operatorname{zOf}(x)|^2\bigr\}.
$$

For $q\in\mathbb C^r$ and $\mu\in M_{k+1}(\mathbb C)$, let $\operatorname{bigCell}_{k,r}(q,\mu)\in M_{d_{k,r}}(\mathbb C)$ be the imported block matrix determined by

$$
\operatorname{bigCell}_{k,r}(q,\mu)_{i,j}=
\begin{cases}
q_j, & j<r,\ i=\operatorname{esI}_{k,r}(j),\\
\mu_{i-r,j-r}, & r\le j\le r+k,\ r\le i\le r+k,\\
(\overline{q_{2r+k-j}})^{-1}, & j>r+k,\ i=2r+k-j \quad (\text{with } 0^{-1}=0),\\
0, & \text{otherwise}.
\end{cases}
$$

Put

$$
\nu_{k,r}(a)=2(r-a)+k+1,\qquad a=0,\ldots,r-1.
$$

<!-- lean: Formalism.QuantumDeterminants.Btr -->
**Definition (Bessel transform).** Let $E$ be a normed complex vector space, let

$$
J:M_{d_{k,r}}(\mathbb C)\to E,
$$

and let $\sigma:\mathbb C\to M_{k+1}(\mathbb C)$. The Bessel transform

$$
\operatorname{Btr}_{k,r,z,z',\sigma}(J):\mathbb C^{r+1}\to E
$$

is defined by: if $x\in\operatorname{BDom}_{k,r,z,z'}$, then

$$
\operatorname{Btr}_{k,r,z,z',\sigma}(J)(x)
=
\left(
\prod_{a=0}^{r-1}
\|\operatorname{cOf}(x)_a\|^{\nu_{k,r}(a)-1}
\cdot
\bigl(|\operatorname{zOf}(x)|^2-\tau_{k,r}(z)\tau_{k,r}(z')\bigr)^{(k-1)/2}
\right)
J\!\left(
\operatorname{bigCell}_{k,r}\bigl(\operatorname{cOf}(x),\sigma(\operatorname{zOf}(x))\bigr)
\right),
$$

where the real scalar in parentheses is viewed as a complex scalar. If $x\notin\operatorname{BDom}_{k,r,z,z'}$, the value is $0$.

<!-- lean: Formalism.QuantumDeterminants.LocalOn -->
**Definition (Locality on a domain).** Let $D\subset\mathbb C^m$ and let $R$ be an operator on $E$-valued functions on $\mathbb C^m$. Then $R$ is local on $D$ if, for all $\varphi,\psi:\mathbb C^m\to E$ with $\varphi=\psi$ on $D$, one has $R\varphi=R\psi$ on $D$.

<!-- lean: Formalism.QuantumDeterminants.HasRadialPart -->
**Definition (Has radial part).** Let $K$ be a set of maps from $M_{d_{k,r}}(\mathbb C)$ to $\mathcal L(W_q,W_p)$. Let

$$
\Theta:\bigl(M_{d_{k,r}}(\mathbb C)\to \mathcal L(W_q,W_p)\bigr)
\to
\bigl(M_{d_{k,r}}(\mathbb C)\to \mathcal L(W_q,W_p)\bigr)
$$

and

$$
R:\bigl(\mathbb C^{r+1}\to \mathcal L(W_q,W_p)\bigr)
\to
\bigl(\mathbb C^{r+1}\to \mathcal L(W_q,W_p)\bigr).
$$

Then $\Theta$ has radial part $R$ on $K$ (relative to $k,r,z,z',\gamma,\pi,\pi',\sigma$) if for every

$$
J\in \operatorname{EqF}(k,r,z,z',\gamma,\pi,\pi')\cap K
$$

and every $x\in\operatorname{BDom}_{k,r,z,z'}$,

$$
\operatorname{Btr}_{k,r,z,z',\sigma}(\Theta J)(x)
=
R\bigl(\operatorname{Btr}_{k,r,z,z',\sigma}(J)\bigr)(x).
$$

<!-- lean: Formalism.QuantumDeterminants.BtrLin -->
**Definition (Linearity of the Bessel transform).** This proposition asserts that for every normed complex vector space $E$, all $k,r,z,z',\sigma$, all $J_1,J_2$, and all $\alpha\in\mathbb C$,

$$
\operatorname{Btr}_{k,r,z,z',\sigma}(J_1+J_2)
=
\operatorname{Btr}_{k,r,z,z',\sigma}(J_1)
+
\operatorname{Btr}_{k,r,z,z',\sigma}(J_2),
$$

and

$$
\operatorname{Btr}_{k,r,z,z',\sigma}(\alpha J_1)
=
\alpha\,\operatorname{Btr}_{k,r,z,z',\sigma}(J_1).
$$

<!-- lean: Formalism.QuantumDeterminants.EqFSub -->
**Definition (Linear closure properties).** This proposition asserts that for all normed complex spaces $W_p,W_q$ and all $k,r,z,z',\gamma,\pi,\pi',\varepsilon$, the set $\operatorname{EqF}(k,r,z,z',\gamma,\pi,\pi')$ contains $0$ and is closed under addition and complex scalar multiplication, and the set $\operatorname{KKeps}(k,r,z,z',\varepsilon)$ contains $0$ and is closed under addition and complex scalar multiplication.

<!-- lean: Formalism.QuantumDeterminants.RadAdd -->
**Definition (Additivity of radial parts).** This proposition asserts that if $\Theta_1,\Theta_2$ have radial parts $R_1,R_2$ on $K$ relative to the same data, then $\Theta_1+\Theta_2$, defined pointwise by

$$
(\Theta_1+\Theta_2)(J)=\Theta_1(J)+\Theta_2(J),
$$

has radial part $R_1+R_2$, defined pointwise by

$$
(R_1+R_2)(\varphi)=R_1(\varphi)+R_2(\varphi).
$$

<!-- lean: Formalism.QuantumDeterminants.RadSmul -->
**Definition (Homogeneity of radial parts).** This proposition asserts that if $\Theta$ has radial part $R$ on $K$, then for every $\alpha\in\mathbb C$, the pointwise scalar multiple $\alpha\Theta$ has radial part $\alpha R$.

<!-- lean: Formalism.QuantumDeterminants.RadComp -->
**Definition (Composition of radial parts).** This proposition asserts that if $\Theta_1$ has radial part $R_1$ and $\Theta_2$ has radial part $R_2$ on $K$, $\Theta_2$ maps

$$
\operatorname{EqF}(k,r,z,z',\gamma,\pi,\pi')\cap K
$$

into itself, and $R_1$ is local on $\operatorname{BDom}_{k,r,z,z'}$, then the composition $\Theta_1\circ\Theta_2$, defined by

$$
(\Theta_1\circ\Theta_2)(J)=\Theta_1(\Theta_2(J)),
$$

has radial part $R_1\circ R_2$, defined by

$$
(R_1\circ R_2)(\varphi)=R_1(R_2(\varphi)).
$$

Define the weight $\operatorname{bcWeight}_{k,r,s,s'}$ on $(\mathbb C^r)\times\mathbb C$ by $\operatorname{bcWeight}_{k,r,s,s'}(q,w)=\bigl(\prod_{a=0}^{r-1}|q_a|^{2(\nu_{k,r}(a)-2)}\bigr)(|w|^2-ss')^{\max(k-1,0)}$ when $ss'\le |w|^2$, and $0$ otherwise (so the last factor equals $1$ when $k=0$). For $s,s'\in\mathbb R$ and $j:(\mathbb C^r)\times\mathbb C\to E$, define the extended nonnegative quantity

$$
\operatorname{jNormSq}_{k,r,s,s'}(j)
=
\int^\infty_{(\mathbb C^r)\times\mathbb C}
\operatorname{bcWeight}_{k,r,s,s'}(p)\,\|j(p)\|^2\,dp.
$$

<!-- lean: Formalism.QuantumDeterminants.BtrIsom -->
**Definition (Isometry property of the Bessel transform).** This proposition asserts that for every normed complex space $E$, every $k,r,z,z',\sigma,J$, if $1\le k$, then

$$
\int^\infty_{x\in\mathbb C^{r+1}}
\|\operatorname{Btr}_{k,r,z,z',\sigma}(J)(x)\|^2
\left(\prod_{a=0}^{r-1}|\operatorname{cOf}(x)_a|^2\right)^{-1}
dx
=
\operatorname{jNormSq}_{k,r,\tau_{k,r}(z),\tau_{k,r}(z')}
\left(
(q,w)\mapsto
J\!\left(
\operatorname{bigCell}_{k,r}(q,\sigma(w))
\right)
\right).
$$

<!-- lean: Formalism.QuantumDeterminants.SectionExists -->
**Definition (Existence of sections).** This proposition asserts that for all $k,r,z,z'$, if $1\le k$, $z,z'\in\mathcal W_{k,r}$, $\tau_{k,r}(z)>0$, and $\tau_{k,r}(z')>0$, then there exists a map

$$
\sigma:\mathbb C\to M_{k+1}(\mathbb C)
$$

such that $\sigma$ is a section for $k,r,z,z'$ in the sense above.

<!-- lean: Formalism.QuantumDeterminants.Op -->
**Definition (Operator type).** For $m\in\mathbb N$ and a type $E$, let

$$
\operatorname{Op}_{m,E}
=
\bigl((\mathbb C^m\to E)\to(\mathbb C^m\to E)\bigr).
$$

Thus an element of $\operatorname{Op}_{m,E}$ is an operator acting on $E$-valued functions of $m$ complex variables.

<!-- lean: Formalism.QuantumDeterminants.opMatApply -->
**Definition (Application of a matrix of operators).** Let $E$ be an additive commutative group, let $A$ be a $2\times2$ matrix of operators in $\operatorname{Op}_{m,E}$, and let $\varphi:\{0,1\}\to(\mathbb C^m\to E)$. Then

$$
(A\varphi)_a(x)=\sum_{b=0}^{1} A_{a b}(\varphi_b)(x),
\qquad a=0,1.
$$

<!-- lean: Formalism.QuantumDeterminants.opMatMul -->
**Definition (Multiplication of matrices of operators).** For $2\times2$ matrices $A,B$ of operators in $\operatorname{Op}_{m,E}$, their product is the $2\times2$ matrix of operators

$$
(AB)_{a b}(f)(x)=\sum_{c=0}^{1} A_{a c}\bigl(B_{c b}(f)\bigr)(x).
$$

Thus the entry $B_{c b}$ is applied first, then $A_{a c}$, and the results are summed over $c$.

<!-- lean: Formalism.QuantumDeterminants.liftOp -->
**Definition (Lifting an operator).** For $R\in\operatorname{Op}_{m,E}$, its lift $\operatorname{liftOp}(R)\in\operatorname{Op}_{m+1,E}$ is defined by

$$
\bigl(\operatorname{liftOp}(R)(\phi)\bigr)(x_0,\ldots,x_m)
=
R\bigl(y\mapsto \phi(x_0,y)\bigr)(x_1,\ldots,x_m).
$$

That is, the first coordinate is frozen in the inner function, and the lifted operator acts on the remaining $m$ coordinates.

<!-- lean: Formalism.QuantumDeterminants.liftMat -->
**Definition (Lifting a matrix of operators).** For a $2\times2$ matrix $A$ of operators in $\operatorname{Op}_{m,E}$, its lift is the $2\times2$ matrix $\operatorname{liftMat}(A)$ with entries

$$
\operatorname{liftMat}(A)_{a b}=\operatorname{liftOp}(A_{a b}).
$$

Let

$$
\Omega_m=\{x\in\mathbb C^m:\ x_l\ne0\text{ for all }l\}.
$$

For $l\in\{0,\ldots,m-1\}$ and $f:\mathbb C^m\to E$, define the imported polar-type operators and coordinate multipliers by

$$
c_l(f)(x)=x_l f(x),
\qquad
ci_l(f)(x)=x_l^{-1}f(x)\quad (\text{with } 0^{-1}=0),
$$

$$
cb_l(f)(x)=\overline{x_l}f(x),
\qquad
cbi_l(f)(x)=\overline{x_l}^{-1}f(x)\quad (\text{with } 0^{-1}=0),
$$

and

$$
p_l(f)(x)=
\begin{cases}
x_l\,\operatorname{wirt}_l(f)(x), & x\in\Omega_m,\\
0, & x\notin\Omega_m,
\end{cases}
$$

$$
pb_l(f)(x)=
\begin{cases}
\overline{x_l}\,\operatorname{wirtBar}_l(f)(x), & x\in\Omega_m,\\
0, & x\notin\Omega_m,
\end{cases}
$$

where $\operatorname{wirt}_l(f)(x)=\frac12(\mathrm D f(x)(e_l)-\mathrm i\,\mathrm D f(x)(\mathrm i e_l))$ and $\operatorname{wirtBar}_l(f)(x)=\frac12(\mathrm D f(x)(e_l)+\mathrm i\,\mathrm D f(x)(\mathrm i e_l))$ are the holomorphic and conjugate Wirtinger derivatives in the $l$-th coordinate.

<!-- lean: Formalism.QuantumDeterminants.Tmat -->
**Definition (The operator matrix $T$).** For $l\in\{0,\ldots,m-1\}$ and $Y\in\mathbb C$, let

$$
\mathcal T_l(Y)=
\begin{pmatrix}
Y I+p_l & -c_l\\
ci_l & 0
\end{pmatrix}.
$$

Here the entries are operators: the top-left entry sends $f$ to $Yf+p_l(f)$, the top-right sends $f$ to $-c_l(f)$, the bottom-left sends $f$ to $ci_l(f)$, and the bottom-right is the zero operator.

<!-- lean: Formalism.QuantumDeterminants.TmatStar -->
**Definition (The star operator matrix).** For $l\in\{0,\ldots,m-1\}$ and $Y\in\mathbb C$, let

$$
\mathcal T_l^*(Y)=
\begin{pmatrix}
Y I-pb_l & cbi_l\\
-cb_l & 0
\end{pmatrix}.
$$

<!-- lean: Formalism.QuantumDeterminants.TmatV -->
**Definition (The variant operator matrix).** For $l\in\{0,\ldots,m-1\}$ and $Y\in\mathbb C$, let

$$
\mathcal T_l^\vee(Y)=
\begin{pmatrix}
Y I-pb_l & -cb_l\\
cbi_l & 0
\end{pmatrix}.
$$

<!-- lean: Formalism.QuantumDeterminants.qPoly -->
**Definition (The polynomial $q$).** For $k\in\mathbb N$, real parameters $s,s'$, vectors $u,u'\in\mathbb R^k$, and $Y\in\mathbb C$, define

$$
q_{k,s,s',u,u'}(Y)
=
-ss'
\prod_{i=0}^{k-1}
\bigl(Y+\tfrac12+u_i\bigr)
\bigl(Y+\tfrac12+u'_i\bigr).
$$

<!-- lean: Formalism.QuantumDeterminants.xPoly -->
**Definition (The polynomial $x$).** For $j\in\mathbb N$, $\rho\in\mathbb R^j$, and $Y\in\mathbb C$, define

$$
x_{j,\rho}(Y)=\prod_{l=0}^{j-1}(Y+\rho_l).
$$

<!-- lean: Formalism.QuantumDeterminants.IsCut -->
**Definition (Cut interval).** For $u,u'\in\mathbb R^k$, a subset $I\subset\mathbb R$ is a cut interval if there exist $l_0\in\{0,\ldots,k-1\}$ and real numbers $\alpha,\beta$ such that

$$
u_{l_0}\ne u'_{l_0},\qquad
\alpha\le\beta,\qquad
I=[\alpha,\beta],
$$

$$
\min(-u_{l_0},-u'_{l_0})<\alpha,
\qquad
\beta<\max(-u_{l_0},-u'_{l_0}),
$$

and for every $i\in\{0,\ldots,k-1\}$ and every $y\in I$,

$$
2\le |y+u_i|
\qquad\text{and}\qquad
2\le |y+u'_i|.
$$
