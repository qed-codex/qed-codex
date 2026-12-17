---
module: "src/Formalism/FormalGroupWitt/ShiftSOneLetter.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module introduces a sign-twisted shifted logarithm and states (as propositions, without proofs in this file) a sequence of structural assertions about it. The central object is a family of formal power series $S_{l,\varepsilon,m,j}$, indexed by $j\in \mathbb{Z}/m\mathbb{Z}$, obtained from the earlier shifted logarithm by replacing the prime-like parameter $l$ with $\varepsilon l$, where $\varepsilon=\pm 1$. The module then states: an untwisting identity when $\varepsilon=1$; a one-variable specialization; a functional equation relating $S$ to a Frobenius-scaled and expanded copy of itself; the existence of a commutative formal group law whose logarithm is $S$; height and Teichmüller congruence properties of endomorphisms of that formal group; Gauss-norm and inverse Gauss-norm estimates; and two linear-algebra bridge statements that convert matrices into coordinate changes between the multi-variable series $S$ and the one-letter series $L$.

Throughout, $K$ denotes a field, $R$ a commutative ring, $m$ a natural modulus, and $\mathbb{Z}/m\mathbb{Z}$ the residue class ring. For an exponent vector $\alpha$ on a variable set, write $|\alpha|$ for its total degree, and let $\mathbf{u}_i$ denote the exponent vector with a single $1$ in coordinate $i$. For a scalar $a$, let $C(a)$ denote the constant power series $a$. For a family $u=(u_i)$ of series in variables indexed by $J$, and a series $G$ in variables indexed by $I$, write $G(u)$ for the series obtained by substituting $u_i$ for the variable $X_i$.

<!-- lean: Formalism.FG.shiftLogS -->
**Definition (The sign-twisted shifted logarithm).** Let $K$ be a field, $l\in \mathbb{N}$, $\varepsilon\in \mathbb{Z}$, $m\in \mathbb{N}$, and $j\in \mathbb{Z}/m\mathbb{Z}$. The series

$$
S_{l,\varepsilon,m,j}\in K[[X_i:i\in\mathbb{Z}/m\mathbb{Z}]]
$$

is defined coefficientwise as follows. For every exponent vector $\alpha$,

$$
(S_{l,\varepsilon,m,j})_\alpha
=
\sum_{t=0}^{|\alpha|}
\mathbf{1}_{\alpha=(l^2)^t\mathbf{u}_{j-t}}\,
\big((\varepsilon l)^t\big)^{-1},
$$

where the scalar $(\varepsilon l)^t$ is computed in $K$, and $j-t$ is taken in $\mathbb{Z}/m\mathbb{Z}$.

<!-- lean: Formalism.FG.ltLogS -->
**Definition (The one-letter logarithm).** Let $K$ be a field, $l\in \mathbb{N}$, $\varepsilon\in \mathbb{Z}$, let $I$ be an index set, and let $r\in I$. The series

$$
L_{l,\varepsilon,r}\in K[[X_i:i\in I]]
$$

is defined coefficientwise by

$$
(L_{l,\varepsilon,r})_\alpha
=
\sum_{t=0}^{|\alpha|}
\mathbf{1}_{\alpha=(l^2)^t\mathbf{u}_r}\,
\big((\varepsilon l)^t\big)^{-1}.
$$

Thus $L_{l,\varepsilon,r}$ is the one-variable series concentrated on the single letter $r$.

The earlier shifted logarithm is the series

$$
T_{l,m,j}\in K[[X_i:i\in\mathbb{Z}/m\mathbb{Z}]]
$$

with coefficient

$$
(T_{l,m,j})_\alpha
=
\sum_{t=0}^{|\alpha|}
\mathbf{1}_{\alpha=(l^2)^t\mathbf{u}_{j-t}}\,
(l^t)^{-1}.
$$

The first comparison statement says that the twisted series reduces to this earlier series when $\varepsilon=1$.

<!-- lean: Formalism.FG.ShiftSOne -->
**Definition (Untwisting at $\varepsilon=1$).** This proposition asserts that for every field $K$, every $l,m\in\mathbb{N}$, and every $j\in\mathbb{Z}/m\mathbb{Z}$,

$$
S_{l,1,m,j}=T_{l,m,j}.
$$

<!-- lean: Formalism.FG.ShiftSOneLetter -->
**Definition (One-letter specialization).** This proposition asserts that for every field $K$, every $l\in\mathbb{N}$, and every $\varepsilon\in\mathbb{Z}$, the series $S_{l,\varepsilon,1,0}$ in the single variable indexed by $\mathbb{Z}/1\mathbb{Z}$ is equal to the one-letter series $L_{l,\varepsilon,0}$.

We next recall the notion of identity modulo the square. A family $f=(f_i)$ of formal power series in variables indexed by $I$ is identity modulo the square if each $f_i$ has zero constant term, and the coefficient of the linear monomial $X_k$ in $f_i$ is $1$ when $k=i$ and $0$ otherwise.

For the functional equation, define the shift matrix

$$
D_{j,k}=
\begin{cases}
1,& k=j-1,\\
0,& k\neq j-1,
\end{cases}
\qquad j,k\in\mathbb{Z}/m\mathbb{Z}.
$$

Also, for a nonzero natural number $Q$, let $E_Q$ denote the substitution endomorphism $X_i\mapsto X_i^Q$ on multivariate power series.

<!-- lean: Formalism.FG.ShiftSFunEq -->
**Definition (Functional equation for the shifted logarithm).** This proposition asserts that for every field $K$ of characteristic zero, prime $l$, $\varepsilon=\pm 1$, $m>0$, and ring homomorphism $\sigma:K\to K$, the family $S=(S_{l,\varepsilon,m,j})_{j\in\mathbb{Z}/m\mathbb{Z}}$ satisfies the following two properties.

First, $S$ is identity modulo the square. Second, for every $j\in\mathbb{Z}/m\mathbb{Z}$,

$$
S_{l,\varepsilon,m,j}
-
l^{-1}\sum_{k\in\mathbb{Z}/m\mathbb{Z}}
\varepsilon D_{j,k}\,
E_{l^2}\big(\sigma(S_{l,\varepsilon,m,k})\big)
=
X_j.
$$

Equivalently, since $D_{j,k}$ is supported at $k=j-1$,

$$
S_{l,\varepsilon,m,j}
-
\frac{\varepsilon}{l}\,
E_{l^2}\big(\sigma(S_{l,\varepsilon,m,j-1})\big)
=
X_j.
$$

Here $\sigma(S_{l,\varepsilon,m,k})$ means applying $\sigma$ coefficientwise, and $E_{l^2}$ substitutes $X_i\mapsto X_i^{l^2}$.

We now recall the formal-group notions used below. Let $F=(F_i)_{i\in I}$ be a family of formal power series in two copies of the variables, written $x_i$ and $y_i$. Thus $F_i\in R[[x_i,y_i:i\in I]]$. The family $F$ is a formal group law if each $F_i$ has zero constant term, the linear part of $F_i$ is $x_i+y_i$, the identities $F_i(x,0)=x_i$ and $F_i(0,y)=y_i$ hold, and associativity

$$
F_i(F(x,y),z)=F_i(x,F(y,z))
$$

holds for all $i$. It is commutative if $F_i(x,y)=F_i(y,x)$ for all $i$.

Given a family $F=(F_i)_{i\in I}$ of series in the two-copy variables $x_i,y_i$ and a family $f=(f_i)_{i\in I}$ of series in the variables $x_i$, one says that $f$ is a logarithm for $F$ if each $F_i$ has zero constant term, $f$ is identity modulo the square, and

$$
f_i(F(x,y))=f_i(x)+f_i(y)
$$

for all $i$. Here $f_i(x)$ and $f_i(y)$ mean the images of $f_i$ under the two embeddings of the variable set into the two-copy variable set.

Given two families $F$ and $G$ of series in the two-copy variables, a family $e=(e_i)$ with zero constant terms is a homomorphism $F\to G$ if

$$
e_i(F(x,y))=G_i(e(x),e(y))
$$

for all $i$. For such a family $e$, its $n$-fold iterate $e^{\circ n}$ is defined by taking $e^{\circ 0}$ to be the identity family $X_i$, and then composing $e$ with itself $n$ times under substitution.

<!-- lean: Formalism.FG.ShiftSGroup -->
**Definition (Formal group law with logarithm $S$).** This proposition asserts that for every prime $l$, $\varepsilon=\pm 1$, and $m>0$, there exists a commutative formal group law

$$
F=(F_i)_{i\in\mathbb{Z}/m\mathbb{Z}},
\qquad
F_i\in \mathbb{Z}_l[[x_i,y_i:i\in\mathbb{Z}/m\mathbb{Z}]],
$$

such that, after base change from $\mathbb{Z}_l$ to $\mathbb{Q}_l$, the family

$$
S=(S_{l,\varepsilon,m,j})_{j\in\mathbb{Z}/m\mathbb{Z}}
$$

over $\mathbb{Q}_l$ is a logarithm for $F$.

<!-- lean: Formalism.FG.ShiftSHeight -->
**Definition (Height-type endomorphism and congruences).** This proposition asserts that for every odd prime $l$, $\varepsilon=\pm 1$, $m>0$, and family

$$
F=(F_i)_{i\in\mathbb{Z}/m\mathbb{Z}},
\qquad
F_i\in \mathbb{Z}_l[[x_i,y_i:i\in\mathbb{Z}/m\mathbb{Z}]],
$$

whose base change to $\mathbb{Q}_l$ has logarithm $S=(S_{l,\varepsilon,m,j})$, there exists an endomorphism

$$
e=(e_j)_{j\in\mathbb{Z}/m\mathbb{Z}},
\qquad
e_j\in \mathbb{Z}_l[[X_i:i\in\mathbb{Z}/m\mathbb{Z}]],
$$

of $F$ such that:

1. after base change to $\mathbb{Q}_l$, the induced action on the logarithm is multiplication by $l$:

$$
S_{l,\varepsilon,m,j}(e)=l\,S_{l,\varepsilon,m,j}
$$

for every $j$;

2. for every $j$ and every exponent vector $\alpha$,

$$
e_j\equiv \varepsilon X_{j-1}^{\,l^2}\pmod l;
$$

more precisely, the coefficient of every monomial in

$$
e_j-C(\varepsilon)X_{j-1}^{\,l^2}
$$

is divisible by $l$ in $\mathbb{Z}_l$;

3. the $m$-th iterate of $e$ satisfies, for every $j$ and every exponent vector $\alpha$,

$$
e^{\circ m}_j\equiv \varepsilon^m X_j^{\,l^{2m}}\pmod l;
$$

again, all coefficients of

$$
e^{\circ m}_j-C(\varepsilon^m)X_j^{\,l^{2m}}
$$

are divisible by $l$ in $\mathbb{Z}_l$.

<!-- lean: Formalism.FG.ShiftSTeich -->
**Definition (Teichmüller endomorphisms over integral domains).** This proposition asserts that for every prime $l$, $\varepsilon=\pm 1$, $m>0$, family $F$ over $\mathbb{Z}_l$ having logarithm $S$ after base change to $\mathbb{Q}_l$, commutative integral domain $R$ of characteristic zero, ring homomorphism $\varphi:\mathbb{Z}_l\to R$, and element $w\in R$ satisfying

$$
w^{(l^2)^m}=w,
$$

the family

$$
e^{(w)}_j=w^{(l^2)^{j_{\mathrm{val}}}}X_j,
\qquad j\in\mathbb{Z}/m\mathbb{Z},
$$

where $j_{\mathrm{val}}\in\{0,\dots,m-1\}$ is the representative of $j$, is an endomorphism of the base-changed formal group $F\otimes_\varphi R$.

<!-- lean: Formalism.FG.ShiftSTeichWitt -->
**Definition (Teichmüller endomorphism over Witt vectors).** Let $W_l(\overline{\mathbb{F}}_l)$ be the ring of $l$-typical Witt vectors over the algebraic closure of $\mathbb{F}_l$, and let

$$
\iota_l:\mathbb{Z}_l\longrightarrow W_l(\overline{\mathbb{F}}_l)
$$

be the canonical map obtained from the Witt-vector equivalence $\mathbb{Z}_l\simeq W_l(\mathbb{F}_l)$ followed by extension of scalars to $\overline{\mathbb{F}}_l$. This proposition asserts that for every prime $l$, $\varepsilon=\pm 1$, $m>0$, and family $F$ over $\mathbb{Z}_l$ having logarithm $S$ after base change to $\mathbb{Q}_l$, there exists a primitive root of unity

$$
\zeta\in W_l(\overline{\mathbb{F}}_l)
$$

of order $l^{2m}-1$ such that the family

$$
e^{(\zeta)}_j=\zeta^{(l^2)^{j_{\mathrm{val}}}}X_j,
\qquad j\in\mathbb{Z}/m\mathbb{Z},
$$

is an endomorphism of the formal group $F$ after base change along $\iota_l$.

For the Gauss-norm statements, let $K$ be a non-Archimedean normed field. For $c>0$ and a multivariate power series $G$, define the weighted Gauss norm

$$
\operatorname{gauss}_c(G)
=
\sup_{\alpha}\big(\lVert G_\alpha\rVert\,c^{|\alpha|}\big).
$$

The series $G$ has finite Gauss norm at radius $c$ if the set of weighted coefficient norms $\{\lVert G_\alpha\rVert\,c^{|\alpha|}\}$ is bounded above.

<!-- lean: Formalism.FG.GaussLogShiftS -->
**Definition (Gauss norm of the shifted logarithm).** This proposition asserts that for every non-Archimedean normed field $K$ of characteristic zero, prime $l$ with $\lVert l\rVert<1$, $\varepsilon=\pm 1$, $m>0$, and $c>0$ satisfying

$$
c^{l^2-1}\le \lVert l\rVert,
$$

for every $j\in\mathbb{Z}/m\mathbb{Z}$ the series $S_{l,\varepsilon,m,j}$ has finite Gauss norm at radius $c$ and

$$
\operatorname{gauss}_c(S_{l,\varepsilon,m,j})=c.
$$

<!-- lean: Formalism.FG.GaussExpShiftS -->
**Definition (Gauss norm of the inverse series).** This proposition asserts that under the same hypotheses on $K,l,\varepsilon,m,c$, if

$$
g=(g_j)_{j\in\mathbb{Z}/m\mathbb{Z}},
\qquad
g_j\in K[[X_i:i\in\mathbb{Z}/m\mathbb{Z}]],
$$

is a family with zero constant terms satisfying

$$
S_{l,\varepsilon,m,j}(g)=X_j
$$

for every $j$ (so $g$ is a compositional inverse family to $S$), then for every $j$ the series $g_j$ has finite Gauss norm at radius $c$ and

$$
\operatorname{gauss}_c(g_j)=c.
$$

Finally, we recall the functional-equation setting and integrality. A tuple $(K,l,l^2,\tau)$ is in the functional-equation setting if $l$ is prime, $l^2$ is a positive power of $l$, $\lVert l\rVert<1$, and $\tau:K\to K$ is a ring endomorphism satisfying $\lVert \tau(a)-a^{l^2}\rVert\le \lVert l\rVert$ for all $a\in K$ with $\lVert a\rVert\le 1$ (an $l^2$-Frobenius lift modulo $l$). A multivariate power series $G$ over a non-Archimedean normed field is integral if every coefficient has norm at most $1$.

<!-- lean: Formalism.FG.BridgeLT -->
**Definition (Bridge from matrix data to a coordinate change).** This proposition asserts that for every non-Archimedean normed field $K$ of characteristic zero, prime $l$, ring endomorphism $\tau:K\to K$ such that $(K,l,l^2,\tau)$ is in the functional-equation setting, $\varepsilon=\pm 1$, $m>0$, finite index set $I$, and matrix

$$
M=(M_{j,r})_{j\in\mathbb{Z}/m\mathbb{Z},\,r\in I},
\qquad M_{j,r}\in K,
$$

satisfying

$$
\lVert M_{j,r}\rVert\le 1
\quad\text{and}\quad
\tau(M_{j,r})=M_{j+1,r}
$$

for all $j,r$, there exists a family

$$
h=(h_j)_{j\in\mathbb{Z}/m\mathbb{Z}},
\qquad
h_j\in K[[X_r:r\in I]],
$$

such that:

1. each $h_j$ has zero constant term;

2. each $h_j$ is integral, meaning every coefficient has norm at most $1$;

3. the first-order coefficient of $h_j$ in the variable $X_r$ is $M_{j,r}$:

$$
\operatorname{coeff}_{X_r}(h_j)=M_{j,r};
$$

4. for every $j$,

$$
S_{l,\varepsilon,m,j}(h)
=
\sum_{r\in I} M_{j,r}\,L_{l,\varepsilon,r}.
$$

<!-- lean: Formalism.FG.BridgeLTIso -->
**Definition (Bridge for mutually inverse matrices).** This proposition asserts that under the same ambient hypotheses, if

$$
M=(M_{j,r})_{j\in\mathbb{Z}/m\mathbb{Z},\,r\in I},
\qquad
N=(N_{r,j})_{r\in I,\,j\in\mathbb{Z}/m\mathbb{Z}}
$$

are matrices over $K$ satisfying

$$
\lVert M_{j,r}\rVert\le 1,
\qquad
\lVert N_{r,j}\rVert\le 1,
$$

$$
\tau(M_{j,r})=M_{j+1,r},
$$

and the two inverse matrix identities

$$
\sum_{r\in I} M_{j,r}N_{r,k}=\delta_{j,k},
\qquad
\sum_{j\in\mathbb{Z}/m\mathbb{Z}} N_{r,j}M_{j,s}=\delta_{r,s},
$$

and if

$$
h=(h_j)_{j\in\mathbb{Z}/m\mathbb{Z}},
\qquad
h_j\in K[[X_r:r\in I]],
$$

is a family with zero constant terms satisfying

$$
S_{l,\varepsilon,m,j}(h)
=
\sum_{r\in I} M_{j,r}\,L_{l,\varepsilon,r}
$$

for every $j$, then there exists a family

$$
h'=(h'_r)_{r\in I},
\qquad
h'_r\in K[[X_j:j\in\mathbb{Z}/m\mathbb{Z}]],
$$

such that:

1. each $h'_r$ has zero constant term;

2. each $h'_r$ is integral;

3. for every $r$,

$$
L_{l,\varepsilon,r}(h')
=
\sum_{j\in\mathbb{Z}/m\mathbb{Z}} N_{r,j}\,S_{l,\varepsilon,m,j};
$$

4. the two families $h$ and $h'$ are compositional inverses:

$$
h_j(h')=X_j
\quad\text{for all }j,
\qquad
h'_r(h)=X_r
\quad\text{for all }r.
$$
