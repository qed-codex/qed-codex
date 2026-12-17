---
module: "src/Formalism/FormalDegreeBessel/StatementIO.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This development sets up an operator-valued calculus for Capelli and quantum determinants on complex matrices with values in a complex normed vector space $V$. The central objects are a shifted elementary operator, minor and determinant operators built from compositions of such shifted operators, an $\varepsilon$-adapted Capelli determinant, an $H$-adapted directional derivative, and an $H$-adapted Capelli determinant. The module then records, as proposition-valued definitions, the expected centrality, left-equivariance, comatrix, transport, commutation, and highest-weight Capelli identities. The guiding idea is to replace matrix entries by directional derivative operators and to form determinants and minors from signed sums over permutations of compositions of those operators.

Throughout, let $\underline n=\{0,1,\dots,n-1\}$, let $M_n=M_n(\mathbb C)$, and let $V$ be a complex normed vector space. A function means a map $M_n\to V$. For a sign vector $\varepsilon:\underline n\to\{1,-1\}$, put

$$
J_\varepsilon=\operatorname{diag}(\varepsilon_0,\dots,\varepsilon_{n-1}),
$$

and let $U_\varepsilon=\{g\in M_n: g^H J_\varepsilon g=J_\varepsilon\}$. A function is locally real smooth on $U_\varepsilon$ if every point of $U_\varepsilon$ has an open neighborhood $O$ and a real $C^\infty$ map $F:O\to V$ agreeing with the function on $O\cap U_\varepsilon$. For $X\in M_n$, write

$$
\mathcal D_X f(g)=\left.\frac{d}{dt}\right|_{t=0} f(g\exp(tX)),
$$

where $t$ is real. The imported $\varepsilon$-directional derivative in the elementary matrix direction $e_{ab}$ (the matrix with $1$ in position $(a,b)$ and $0$ elsewhere) is denoted $\delta^\varepsilon_{ab}$; it is the complexified right-invariant directional derivative adapted to $J_\varepsilon$, given by $\delta^\varepsilon_{ab} f = \mathcal D_{\frac12(e_{ab}-J_\varepsilon e_{ab}^H J_\varepsilon)} f + \mathrm i\,\mathcal D_{\frac{1}{2\mathrm i}(e_{ab}+J_\varepsilon e_{ab}^H J_\varepsilon)} f$. Also $g^H$ denotes conjugate transpose.

<!-- lean: Formalism.QuantumDeterminants.Top -->
**Definition 1 (Shifted elementary operator).** Let $\mathcal A_{ab}$ be an operator sending functions $M_n\to V$ to functions $M_n\to V$. For $u\in\mathbb C$, $a,b\in\underline n$, and a function $f$, define

$$
\operatorname{Top}(\mathcal A,u,a,b)(f)(g)=
\begin{cases}
u f(g)+\mathcal A_{ab}(f)(g), & a=b,\\[2mm]
\mathcal A_{ab}(f)(g), & a\ne b.
\end{cases}
$$

Thus $\operatorname{Top}$ adds the diagonal shift $u$ precisely on the diagonal operator.

<!-- lean: Formalism.QuantumDeterminants.qminorOp -->
**Definition 2 (Quantum minor operator).** Let $t\ge 0$, let $a,b:\underline t\to\underline n$, and let $u\in\mathbb C$. For a permutation $\sigma$ of $\underline t$ and $p\in\underline t$, set

$$
\mathcal T_{\sigma,p}=\operatorname{Top}\bigl(\mathcal A,u-p,a(\sigma(p)),b(p)\bigr).
$$

For a function $f$, define

$$
\operatorname{qminorOp}(\mathcal A,a,b,u)(f)
=
\sum_{\sigma\in S_t}\operatorname{sgn}(\sigma)\,
\mathcal T_{\sigma,0}\circ \mathcal T_{\sigma,1}\circ\cdots\circ \mathcal T_{\sigma,t-1}(f),
$$

with standard composition: the operator with $p=0$ is outermost, and the operator with $p=t-1$ is innermost.

<!-- lean: Formalism.QuantumDeterminants.qdetOp -->
**Definition 3 (Quantum determinant operator).** For $u\in\mathbb C$ and a function $f$, define

$$
\operatorname{qdetOp}(\mathcal A,u)(f)
=
\operatorname{qminorOp}(\mathcal A,\operatorname{id},\operatorname{id},u)(f),
$$

where both identity maps are on $\underline n$. Equivalently, the entries are paired by a permutation $\sigma$ as $\operatorname{Top}(\mathcal A,u-p,\sigma(p),p)$.

<!-- lean: Formalism.QuantumDeterminants.capelli -->
**Definition 4 (Capelli determinant).** For a sign vector $\varepsilon:\underline n\to\{1,-1\}$, $u\in\mathbb C$, and a function $f$, define

$$
\operatorname{Cap}_\varepsilon(u)(f)
=
\operatorname{qdetOp}(\delta^\varepsilon,u)(f),
$$

where the entry operators are the imported $\varepsilon$-directional derivatives $\delta^\varepsilon_{ab}$.

<!-- lean: Formalism.QuantumDeterminants.minorOp -->
**Definition 5 (Minor operator).** For $m\ge 0$, let $i,j\in\underline{m+1}$. Let $s_p:\underline m\to\underline{m+1}$ denote the increasing injection skipping $p$. Define

$$
\operatorname{minorOp}(\mathcal A,i,j,u)(f)
=
\operatorname{qminorOp}(\mathcal A,s_i,s_j,u)(f).
$$

This is the minor determinant obtained by deleting row $i$ and column $j$, without the cofactor sign.

<!-- lean: Formalism.QuantumDeterminants.chatOp -->
**Definition 6 (Cofactor pairing operator).** Let $a,\beta:M_{m+1}\to\mathbb C^{m+1}$ be vector-valued coefficient functions. For a function $f$ and $g\in M_{m+1}$, define

$$
\operatorname{chatOp}(\mathcal A,u,a,\beta)(f)(g)
=
\sum_{p,q\in\underline{m+1}}
(-1)^{p+q}\beta(g)_p\,a(g)_q\,
\operatorname{minorOp}(\mathcal A,p,q,u)(f)(g).
$$

The exponents $p+q$ use the natural-number values of the indices.

<!-- lean: Formalism.QuantumDeterminants.drop2 -->
**Definition 7 (Double deletion map).** For $i\in\underline{m+2}$ and $i'\in\underline{m+1}$, define

$$
d_{i,i'}:\underline m\to\underline{m+2},
\qquad
d_{i,i'}=s_i\circ s_{i'},
$$

where first $s_{i'}:\underline m\to\underline{m+1}$ skips $i'$, and then $s_i:\underline{m+1}\to\underline{m+2}$ skips $i$. Thus $d_{i,i'}$ lists the indices remaining after deleting $i'$ inside the row set with $i$ removed, equivalently after deleting the two indices $i$ and $s_i(i')$.

<!-- lean: Formalism.QuantumDeterminants.minor2Op -->
**Definition 8 (Second minor operator).** For $m\ge 0$, $i\in\underline{m+2}$, $i'\in\underline{m+1}$, $j\in\underline{m+2}$, $j'\in\underline{m+1}$, and $u\in\mathbb C$, define

$$
\operatorname{minor2Op}(\mathcal A,i,i',j,j',u)(f)
=
\operatorname{qminorOp}(\mathcal A,d_{i,i'},d_{j,j'},u)(f).
$$

This is the second minor obtained by deleting the two row indices encoded by $(i,i')$ and the two column indices encoded by $(j,j')$, again without extra cofactor sign.

<!-- lean: Formalism.QuantumDeterminants.chat2Op -->
**Definition 9 (Second cofactor pairing operator).** Let

$$
a,a',\beta,\beta':M_{m+2}\to\mathbb C^{m+2}
$$

be vector-valued coefficient functions. For a function $f$ and $g\in M_{m+2}$, define

$$
\begin{aligned}
&\operatorname{chat2Op}(\mathcal A,u,a,a',\beta,\beta')(f)(g)\\
&=
\sum_{\substack{i\in\underline{m+2},\ i'\in\underline{m+1}\\
i\le i'\\[1mm]
j\in\underline{m+2},\ j'\in\underline{m+1}\\
j\le j'}}
(-1)^{\,i+s_i(i')+j+s_j(j')}
\bigl(\beta(g)_i\beta'(g)_{s_i(i')}-\beta(g)_{s_i(i')}\beta'(g)_i\bigr)\\
&\qquad\qquad\qquad\qquad
\bigl(a(g)_j a'(g)_{s_j(j')}-a(g)_{s_j(j')}a'(g)_j\bigr)\,
\operatorname{minor2Op}(\mathcal A,i,i',j,j',u)(f)(g),
\end{aligned}
$$

where $s_i(i')$ and $s_j(j')$ are the inserted indices in $\underline{m+2}$. The inequalities $i\le i'$ and $j\le j'$ are comparisons of natural-number values.

<!-- lean: Formalism.QuantumDeterminants.QQop -->
**Definition 10 (Block quantum determinant operator).** Let $m\ge 0$. Let $\lambda,Y\in\mathbb C$, let

$$
y,y_b:M_{m+2}\to\mathbb C^{m+2},
$$

and let $x',x'_b\in\mathbb C^{m+2}$. Define a $2\times 2$ block family $\mathcal Q_{rs}$ for $r,s\in\{0,1\}$ by

$$
\begin{aligned}
\mathcal Q_{00}(f)&=\operatorname{qdetOp}(\mathcal A,Y+\lambda)(f),\\
\mathcal Q_{01}(f)&=-\operatorname{chatOp}\bigl(\mathcal A,Y+\lambda-1,\operatorname{const}(x'),y_b\bigr)(f),\\
\mathcal Q_{10}(f)&=-\operatorname{chatOp}\bigl(\mathcal A,Y+\lambda,y,\operatorname{const}(x'_b)\bigr)(f),\\
\mathcal Q_{11}(f)&=-\operatorname{chat2Op}\bigl(\mathcal A,Y+\lambda-1,y,\operatorname{const}(x'),y_b,\operatorname{const}(x'_b)\bigr)(f),
\end{aligned}
$$

where $\operatorname{const}(x')$ denotes the function $g\mapsto x'$ and similarly for $x'_b$. The two off-diagonal entries $\mathcal Q_{01}$ and $\mathcal Q_{10}$ use the size $m+2$ version of the cofactor pairing.

<!-- lean: Formalism.QuantumDeterminants.inUH -->
**Definition 11 ($H$-unitary set).** For $H\in M_n$, define

$$
U_H=\{g\in M_n: g^H H g=H\}.
$$

These are the matrices preserving the Hermitian form with matrix $H$.

<!-- lean: Formalism.QuantumDeterminants.SmoothOnH -->
**Definition 12 (Local real smoothness on $U_H$).** A function $f:M_n\to V$ is locally real smooth on $U_H$ if for every $g_0\in U_H$ there exist an open neighborhood $O$ of $g_0$ and a real $C^\infty$ map $F:O\to V$ such that

$$
f(g)=F(g)\qquad\text{for all }g\in O\cap U_H.
$$

<!-- lean: Formalism.QuantumDeterminants.hpart1 -->
**Definition 13 (First $H$-adapted part).** For $H,Z\in M_n$, define

$$
\Pi^{(1)}_H(Z)=\frac12\bigl(Z-H^{-1}Z^H H\bigr).
$$

Here $H^{-1}$ denotes the matrix inverse.

<!-- lean: Formalism.QuantumDeterminants.hpart2 -->
**Definition 14 (Second $H$-adapted part).** For $H,Z\in M_n$, define

$$
\Pi^{(2)}_H(Z)=\frac{1}{2\mathrm i}\bigl(Z+H^{-1}Z^H H\bigr),
$$

where $\mathrm i$ is the imaginary unit.

<!-- lean: Formalism.QuantumDeterminants.EabH -->
**Definition 15 ($H$-adapted directional derivative).** For $H\in M_n$, $a,b\in\underline n$, and a function $f$, define

$$
\Delta^H_{ab}f(g)
=
\mathcal D_{\Pi^{(1)}_H(e_{ab})}f(g)
+
\mathrm i\,\mathcal D_{\Pi^{(2)}_H(e_{ab})}f(g).
$$

Thus $\Delta^H_{ab}$ is the complex-linear combination of the two real directional derivatives determined by the $H$-adapted decomposition of the elementary matrix $e_{ab}$.

<!-- lean: Formalism.QuantumDeterminants.capelliH -->
**Definition 16 ($H$-adapted Capelli determinant).** For $H\in M_n$, $u\in\mathbb C$, and a function $f$, define

$$
\operatorname{Cap}^H_u(f)
=
\operatorname{qdetOp}(\Delta^H,u)(f),
$$

where the entry operators are the $H$-adapted derivatives $\Delta^H_{ab}$.

<!-- lean: Formalism.QuantumDeterminants.GlRelAd -->
**Definition 17 (Adjoint action preserves the gl relation).** Recall that an array $X_{ab}$ in a complex algebra $A$ satisfies the gl relation if, for all $a,b,c,d\in\underline n$,

$$
X_{ab}X_{cd}-X_{cd}X_{ab}
=
\delta_{bc}X_{ad}-\delta_{da}X_{cb},
$$

where $\delta$ is the Kronecker delta. The condition $\operatorname{GlRelAd}$ states: for every complex algebra $A$, every $n$, every array $X_{ab}$ satisfying the gl relation, and every pair of complex matrices $P,Q$ with $QP=I$, the transformed array

$$
Y_{ab}=\sum_{c,d\in\underline n} P_{ca}Q_{bd}X_{cd}
$$

again satisfies the gl relation.

<!-- lean: Formalism.QuantumDeterminants.CapCentral -->
**Definition 18 (Centrality of the Capelli determinant).** This proposition asserts that for every $n$, sign vector $\varepsilon$, complex normed vector space $V$, function $f$, scalar $u\in\mathbb C$, indices $c,d\in\underline n$, and $g\in U_\varepsilon$, if $f$ is locally real smooth on $U_\varepsilon$, then

$$
\operatorname{Cap}_\varepsilon(u)(\delta^\varepsilon_{cd}f)(g)
=
\delta^\varepsilon_{cd}\bigl(\operatorname{Cap}_\varepsilon(u)f\bigr)(g),
$$

expressing that the Capelli determinant commutes with the $\varepsilon$-directional derivatives on the $\varepsilon$-unitary set.

<!-- lean: Formalism.QuantumDeterminants.QMinorLeft -->
**Definition 19 (Left-equivariance of quantum minors).** With $L_h(x)=h x$, this proposition asserts that for every $n,t$, sign vector $\varepsilon$, complex normed vector space $V$, function $f$, maps $a,b:\underline t\to\underline n$, scalar $u\in\mathbb C$, and matrix $h\in M_n$,

$$
\operatorname{qminorOp}(\delta^\varepsilon,a,b,u)(f\circ L_h)
=
\bigl(\operatorname{qminorOp}(\delta^\varepsilon,a,b,u)f\bigr)\circ L_h,
$$

expressing that applying the minor operator after precomposing by left multiplication by $h$ is the same as precomposing the result by $L_h$.

<!-- lean: Formalism.QuantumDeterminants.CapLeft -->
**Definition 20 (Left-equivariance of the Capelli determinant).** With $L_h(x)=h x$, this proposition asserts that for every $n$, sign vector $\varepsilon$, complex normed vector space $V$, function $f$, scalar $u\in\mathbb C$, and matrix $h\in M_n$,

$$
\operatorname{Cap}_\varepsilon(u)(f\circ L_h)
=
\bigl(\operatorname{Cap}_\varepsilon(u)f\bigr)\circ L_h.
$$

<!-- lean: Formalism.QuantumDeterminants.IsHWfun -->
**Definition 21 (Highest-weight condition).** For a sign vector $\varepsilon$, a vector $\nu:\underline n\to\mathbb C$, and a function $f$, the highest-weight condition states that for every $g\in U_\varepsilon$,

$$
\delta^\varepsilon_{aa}f(g)=\nu_a f(g)
\qquad\text{for all }a\in\underline n,
$$

and

$$
\delta^\varepsilon_{ab}f(g)=0
\qquad\text{whenever }a<b.
$$

Thus $f$ is a joint eigenfunction for the diagonal directional derivatives and is killed by the strictly upper-triangular directional derivatives.

<!-- lean: Formalism.QuantumDeterminants.CapHW -->
**Definition 22 (Highest-weight Capelli identities on $U_\varepsilon$).** This proposition asserts that for every $n$, sign vector $\varepsilon$, complex normed vector space $V$, function $f$, and weights $\nu$, if $f$ is locally real smooth on $U_\varepsilon$ and satisfies the highest-weight condition with weights $\nu$, then for every $g\in U_\varepsilon$,

$$
\operatorname{Cap}_\varepsilon(u)f(g)
=
\left(\prod_{p\in\underline n}(u-p+\nu_p)\right)f(g)
\qquad\text{for all }u\in\mathbb C,
$$

and

$$
\operatorname{Cap}_\varepsilon\left(Y+\frac{n-1}{2}\right)f(g)
=
\left(\prod_{p\in\underline n}\left(Y+\nu_p+\frac{n-1}{2}-p\right)\right)f(g)
\qquad\text{for all }Y\in\mathbb C.
$$

Here $p$ in the products is the natural-number value of the index.

<!-- lean: Formalism.QuantumDeterminants.CapComatrix -->
**Definition 23 (Comatrix identity).** This proposition asserts that for every $m$, sign vector $\varepsilon$, complex normed vector space $V$, function $f$, scalar $u\in\mathbb C$, indices $p,r\in\underline{m+1}$, and $g\in U_\varepsilon$, if $f$ is locally real smooth on $U_\varepsilon$, then

$$
\sum_{q\in\underline{m+1}}(-1)^{p+q}
\operatorname{qminorOp}\bigl(\delta^\varepsilon,s_q,s_p,u\bigr)
\bigl(\operatorname{Top}(\delta^\varepsilon,u-m,q,r,f)\bigr)(g)
=
\begin{cases}
\operatorname{Cap}_\varepsilon(u)f(g), & p=r,\\[1mm]
0, & p\ne r,
\end{cases}
$$

expressing the cofactor-comatrix relation for the $\varepsilon$-Capelli determinant.

<!-- lean: Formalism.QuantumDeterminants.EabHTransport -->
**Definition 24 (Transport of $H$-adapted derivatives).** This proposition asserts that for every $n$, sign vector $\varepsilon$, complex normed vector space $V$, matrices $H,P,Q\in M_n$, function $f$, indices $a,b\in\underline n$, and $g\in M_n$, if

$$
QP=I,\qquad PQ=I,\qquad H=P^H J_\varepsilon P,
$$

$f\circ R_{Q,P}$ (where $R_{Q,P}(x)=QxP$) is locally real smooth on $U_\varepsilon$, and $g\in U_H$, then

$$
\Delta^H_{ab}f(g)
=
\sum_{c,d\in\underline n} P_{ca}Q_{bd}\,
\delta^\varepsilon_{cd}\bigl(f\circ R_{Q,P}\bigr)(PgQ),
$$

expressing the transport of the $H$-adapted derivative to the $\varepsilon$-adapted derivative under the change of variables $x\mapsto QxP$.

<!-- lean: Formalism.QuantumDeterminants.EabHGl -->
**Definition 25 (gl commutation relation for $H$-adapted derivatives).** This proposition asserts that for every $n$, sign vector $\varepsilon$, complex normed vector space $V$, matrices $H,P,Q\in M_n$, function $f$, indices $a,b,c,d\in\underline n$, and $g\in M_n$, if

$$
QP=I,\qquad PQ=I,\qquad H=P^H J_\varepsilon P,
$$

$f$ is locally real smooth on $U_H$, and $g\in U_H$, then

$$
\Delta^H_{ab}(\Delta^H_{cd}f)(g)-\Delta^H_{cd}(\Delta^H_{ab}f)(g)
=
\delta_{bc}\Delta^H_{ad}f(g)-\delta_{da}\Delta^H_{cb}f(g),
$$

stating that the $H$-adapted derivative operators satisfy the gl commutation relations.

<!-- lean: Formalism.QuantumDeterminants.CapCentralH -->
**Definition 26 (Centrality of the $H$-Capelli determinant).** This proposition asserts that for every $n$, sign vector $\varepsilon$, complex normed vector space $V$, matrices $H,P,Q\in M_n$, function $f$, scalar $u\in\mathbb C$, indices $c,d\in\underline n$, and $g\in M_n$, if

$$
QP=I,\qquad PQ=I,\qquad H=P^H J_\varepsilon P,
$$

$f$ is locally real smooth on $U_H$, and $g\in U_H$, then

$$
\operatorname{Cap}^H_u(\Delta^H_{cd}f)(g)
=
\Delta^H_{cd}\bigl(\operatorname{Cap}^H_u f\bigr)(g),
$$

stating that the $H$-Capelli determinant commutes with the $H$-adapted derivatives on $U_H$.

<!-- lean: Formalism.QuantumDeterminants.CapLeftH -->
**Definition 27 (Left-equivariance of the $H$-Capelli determinant).** With $L_h(x)=h x$, this proposition asserts that for every $n$, complex normed vector space $V$, matrix $H\in M_n$, function $f$, scalar $u\in\mathbb C$, and matrix $h\in M_n$,

$$
\operatorname{Cap}^H_u(f\circ L_h)
=
\bigl(\operatorname{Cap}^H_u f\bigr)\circ L_h.
$$

<!-- lean: Formalism.QuantumDeterminants.CapHWH -->
**Definition 28 (Highest-weight $H$-Capelli identity).** This proposition asserts that for every $n$, sign vector $\varepsilon$, complex normed vector space $V$, matrices $H,P,Q\in M_n$, function $f$, and weights $\nu:\underline n\to\mathbb C$, if

$$
QP=I,\qquad PQ=I,\qquad H=P^H J_\varepsilon P,
$$

$f$ is locally real smooth on $U_H$, and for every $g\in U_H$,

$$
\Delta^H_{aa}f(g)=\nu_a f(g)
\qquad\text{for all }a\in\underline n,
$$

and

$$
\Delta^H_{ab}f(g)=0
\qquad\text{whenever }a<b,
$$

then for every $g\in U_H$ and every $u\in\mathbb C$,

$$
\operatorname{Cap}^H_u f(g)
=
\left(\prod_{p\in\underline n}(u-p+\nu_p)\right)f(g).
$$

<!-- lean: Formalism.QuantumDeterminants.EabHJ -->
**Definition 29 (Agreement with the $\varepsilon$-adapted derivative).** This proposition asserts that for every $n$, sign vector $\varepsilon$, complex normed vector space $V$, function $f$, and $a,b\in\underline n$,

$$
\Delta^{J_\varepsilon}_{ab}f
=
\delta^\varepsilon_{ab}f,
$$

stating that when $H=J_\varepsilon$, the $H$-adapted derivative reduces to the imported $\varepsilon$-directional derivative.
