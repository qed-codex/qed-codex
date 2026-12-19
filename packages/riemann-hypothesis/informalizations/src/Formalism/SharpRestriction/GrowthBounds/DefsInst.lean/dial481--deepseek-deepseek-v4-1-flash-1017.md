---
module: "src/Formalism/SharpRestriction/GrowthBounds/DefsInst.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central objects are an ambient arithmetic datum $D$, a size datum $L$, a constant package $\mathcal K$, and an instance $X$ carrying two numerical parameters: a natural exponent $\operatorname{ep}_X(p)$ and a real capacity value $\operatorname{kap}_X(p,n',\mathcal T,a,b)$. The main results are that the capacity threshold set always contains $1$, is bounded below by $0$, and has an attained infimum; consequently, any capacity function defined as that infimum takes values in $[0,1]$. The final realization theorem shows that, by changing only the exponent and capacity fields of an instance, one can force a prescribed ceiling growth law and simultaneously define the capacity function as the infimum of the capacity threshold set, while preserving the binary operation and offset.

Fix an ambient datum $D$. It contains a rank datum with natural numbers $n_D$ and $k_D$; put $f_D=2n_D$. It also contains a word type $\mathrm{Word}_D$, a place type $\mathrm{Pl}_D$ with residue-characteristic map $\operatorname{res}_D:\mathrm{Pl}_D\to\mathbb N$, a host $H_D$, and for each word $u$ a member datum with a natural number $T_u$. For a word $u$, a place $w$, and an index $h$ satisfying the index condition $\operatorname{GIdx}(H_D,T_u,\operatorname{res}_D(w))$, there is a local object $G_D(u,w,h)$. The index condition means that $\operatorname{res}_D(w)$ is prime, at least $5$, inert for $H_D$, satisfies the even-Frobenius-order condition, is not a level prime, and does not divide $T_u$.

A local object $G$ for a prime $p$ consists of a discrete valuation ring $O_G$ with fraction field $K_{f,G}$, a place datum $P_G$ (with $n_V$ local places, local discrete valuation rings $W_v$, local fields $Q_v$, embeddings $\iota_v:Q_v\to K_{f,G}$, automorphisms $\sigma_v:Q_v\simeq Q_v$, weight length $m$, exponents $n'_v$, and dominant weights $\lambda_{0,v}:\{0,\dots,n'_v-1\}\to\{0,\dots,m\}\to\mathbb Z$), a finite component set $\mathrm{Comp}_G$, and for each component $i$ a level $C_i$ carrying a group $\Gamma_i$, homomorphisms $\rho_{i,v}:\Gamma_i\to GL_{m+1}(Q_v)$, and a character $\chi_i:\Gamma_i\to O_G^\times$. Let $T(P_G)=\prod_v\operatorname{Sub}_{W_v}(Q_v^{m+1})$ be the space of submodule tuples and $X(P_G)=K_{f,G}[X_{v,s,a,b}]$ the ambient polynomial ring. For a weight $\mu:\{0,\dots,m\}\to\mathbb Z$, put $\nu_\mu(t)=\max(0,\mu(t)-\mu(m))$. In $O_G[X_{a,b}]_{0\le a,b\le m}$, let $D_r$ ($1\le r\le m+1$) be the $r$-th leading principal minor of the $(m+1)\times(m+1)$ matrix of indeterminates $(X_{a,b})_{0\le a,b\le m}$, set $\nu_{m+1}=0$ by convention, and define the divided row operator $\operatorname{rowDiv}_{a,b,k}$ (for $0\le a,b\le m$ and $k\in\mathbb N$) to take the coefficient of $T^k$ in the image of a polynomial under the substitution $X_{b,c}\mapsto X_{b,c}+T X_{a,c}$ (fixing all rows other than $b$). Then let $\operatorname{weyl}(O_G,m+1,\nu)$ be the $O_G$-span of images of the highest-weight minor product $\prod_{r=1}^{m+1}D_r^{\max(0,\nu_{r-1}-\nu_r)}$ under finite compositions of the divided row operators, and let $\operatorname{dualWeyl}(O_G,m+1,\nu)$ be the submodule of polynomials that are weighted-homogeneous of column weight $\nu$ (assigning each variable $X_{a,j}$ weight $e_j$) and are fixed by every generic upper-triangular column-addition homomorphism $X_{a,j}\mapsto X_{a,j}+T X_{a,l}$ (for $0\le l<j\le m$, with $T$ a fresh indeterminate, fixing all columns other than $j$) into $O_G[X_{a,b},T]$. Writing $\iota_{O_G,K_{f,G}}:O_G[X_{a,b}]\to K_{f,G}[X_{a,b}]$ for the coefficient-inclusion map, for $A\in M_{m+1}(K_{f,G})$ with row action $\rho_A(X_{a,c})=\sum_b A_{a,b}X_{b,c}$ on $K_{f,G}[X_{a,b}]$, set
$$
\nabla_{L,Tw}(O_G,K_{f,G},m,\mu,A)=\det(A)^{-\mu(m)}\rho_A^{-1}\bigl(\iota_{O_G,K_{f,G}}(\operatorname{dualWeyl}(O_G,m+1,\nu_\mu))\bigr),
$$
$$
\Delta_{L,Tw}(O_G,K_{f,G},m,\mu,A)=\det(A)^{-\mu(m)}\rho_A^{-1}\bigl(\iota_{O_G,K_{f,G}}(\operatorname{weyl}(O_G,m+1,\nu_\mu))\bigr),
$$
where $\iota_{O_G,K_{f,G}}(\operatorname{dualWeyl}(O_G,m+1,\nu_\mu))$ and $\iota_{O_G,K_{f,G}}(\operatorname{weyl}(O_G,m+1,\nu_\mu))$ are the images of the respective $O_G$-submodules of $O_G[X_{a,b}]$ as $O_G$-submodules of $K_{f,G}[X_{a,b}]$ under the coefficient inclusion.
For an $O_G$-submodule $\Lambda\subseteq K_{f,G}^{m+1}$, define $H_0(O_G,K_{f,G},m,\mu,\Lambda)$ (respectively $D_{l,0}(O_G,K_{f,G},m,\mu,\Lambda)$) to be $0$ if $\mu$ is not antitone, and otherwise the intersection of $\nabla_{L,Tw}(O_G,K_{f,G},m,\mu,A)$ (respectively $\Delta_{L,Tw}(O_G,K_{f,G},m,\mu,A)$) over all $A\in M_{m+1}(K_{f,G})$ with $\det(A)\ne 0$ and $\Lambda=\operatorname{colSpan}_{O_G}(A)$. Writing $\lambda^{\mathrm{at}}_{v,s}(i)=\lambda_{0,v}(s,i)$ for even $s$ and $-\lambda_{0,v}(s,m-i)$ for odd $s$, and letting $\Lambda_{v,s}\subseteq K_{f,G}^{m+1}$ be the $O_G$-span of $(\iota_v(\sigma_v^s(x_j)))_j$ for $x\in\Lambda_v$, the tuple submodules $H_{\mathrm{tup}}(\Lambda)$ and $H_{\mathrm{tup},W}(\Lambda)$ in $X(P_G)$ are the $O_G$-spans of products $\prod_{v,s} F_{v,s}(X_{v,s,\cdot,\cdot})$ with $F_{v,s}\in H_0(O_G,K_{f,G},m,\lambda^{\mathrm{at}}_{v,s},\Lambda_{v,s})$ and $F_{v,s}\in D_{l,0}(O_G,K_{f,G},m,\lambda^{\mathrm{at}}_{v,s},\Lambda_{v,s})$, respectively. The global function space is $F_G=\prod_{i\in\mathrm{Comp}_G}\operatorname{Fun}(T(P_G),X(P_G))$, and the $O_G$-submodules $\operatorname{Mna}_G,M_G\subseteq F_G$ consist of componentwise equivariant functions supported on lattice tuples taking values at each lattice tuple $\Lambda$ in $H_{\mathrm{tup}}(\Lambda)$ and $H_{\mathrm{tup},W}(\Lambda)$, respectively.

A size datum $L$ for $D$ contains a scale $s_L$ with real parameters $x_L>1$ and $0<\varepsilon_L<1/52$; put $\ell_L=x_L^{\varepsilon_L}$, $b_L=\exp(\ell_L)$, $a_L=x_Lb_L=x_L\exp(\ell_L)$, and $\delta_1=x_L^{-\varepsilon_L/8}$. The size datum also contains a real number $S_L$; put $c_G(L)=4S_L$. Define the auxiliary scale parameters
$$
h_G(s_L)=2+8\varepsilon_L,\qquad K_G(s_L)=\left\lceil\frac{8(h_G(s_L)+2)}{\varepsilon_L}\right\rceil,\qquad r_G(s_L)=K_G(s_L)+1,
$$
$$
u(\delta_1)=\left\lceil\frac{1}{\delta_1}\right\rceil,\qquad \ell_G(s_L)=(6r_G(s_L)+1)\,u(\delta_1),
$$
$$
m_{\mathrm{sm}}(s_L)=\left\lceil\frac{(h_G(s_L)+3)\log x_L}{10^{-(6r_G(s_L)+1)}}\right\rceil,\qquad G'(s_L)=(m_{\mathrm{sm}}(s_L)+5)\,\ell_G(s_L),
$$
and define the orbit-window count $N_1(L)$, the power $Q_p(L)$, and $N_+(L,n')$ by
$$
N_1(L)=\left\lceil\max\bigl(6e\,G'(s_L)\,\delta_1,\;(h_G(s_L)+3)\log_2 x_L\bigr)\right\rceil+1,\qquad Q_p(L)=p^{G'(s_L)},
$$
$$
N_+(L,n')=40\,n'\,\delta_1=40\,n'\,x_L^{-\varepsilon_L/8}.
$$
A constant package $\mathcal K$ is a tuple of real constants; we write $\mathcal K_1,\mathcal K_2,\mathcal K_{DI},\mathcal K_{La}$ for its threshold-one, threshold-two, $DI$, and $La$ entries, and set $\mathrm{La}(\mathcal K,L)=\mathcal K_{La}\,N_1(L)^2\log a_L$. An instance $X$ for $D,L$ carries a binary operation $\operatorname{bs}_X$ on the additive group $HH_D$ (satisfying orbit and step axioms), a real-valued offset function $\operatorname{off}_X:\mathbb N\times(\mathrm{Bool}\times HH_D)\to\mathbb R$ (satisfying range bounds on top, thin, and thick places), a real capacity function $\operatorname{kap}_X(p,n',\mathcal T,a,b)$, and a natural exponent function $\operatorname{ep}_X(p)$.

For natural numbers $p,n'$, an unramified quadratic setting is a tuple $(W,Q,\mathcal O,K_f,\iota,\sigma,j,\omega)$ with $W$ and $\mathcal O$ commutative discrete valuation rings, $Q$ and $K_f$ fields, algebra structures $W\to Q$ and $\mathcal O\to K_f$, ring homomorphisms $\iota:Q\to K_f$, $\sigma:Q\simeq Q$, $j:W\to\mathcal O$, and $\omega\in\mathcal O$, such that all of the following hold: $p$ is prime and $5\le p$; $2\le n'$ and $n'$ is even; $W\to Q$ and $\mathcal O\to K_f$ are fraction-field inclusions; $p$ is irreducible in $W$; the quotient $W/(p)$ has cardinal $p^{n'}$; $W$ is complete for the ideal $(p)$; for every $x\in W$ there is $y\in W$ with
$$
\sigma(\operatorname{alg}_{W,Q}(x))=\operatorname{alg}_{W,Q}(x^p+p\,y);
$$
$\sigma^{n'}=1$; for every $x\in W$,
$$
\iota(\operatorname{alg}_{W,Q}(x))=\operatorname{alg}_{\mathcal O,K_f}(j(x));
$$
$j$ is finite; $\mathcal O$ is complete for its maximal ideal; $\omega^2=p$ in $\mathcal O$; $\omega$ is irreducible in $\mathcal O$; the quotient $\mathcal O/(\omega)$ has cardinal $p^{2n'}$; and every integer is a square in $\mathcal O$.

Let $m_D=k_D-1$. For a matrix $\lambda:\{0,\dots,n'-1\}\to\{0,\dots,k_D-1\}\to\mathbb Z$, the base-weight condition with finite index set $\mathcal T\subseteq\{0,\dots,n'-1\}$, integer functions $a,b$, and natural bound $c$ says: if $s\in\mathcal T$, then $\lambda(s,0)=a(s)$, $\lambda(s,k_D-1)=-b(s)$, and all intermediate entries have absolute value at most $c$; if $s\notin\mathcal T$, then all entries have absolute value at most $c$. Dominance means that each row of $\lambda$ is antitone.

A $W$-lattice in $Q^{k_D}$ is a $W$-submodule $\Lambda\subseteq Q^{k_D}$ for which there is a matrix $g\in M_{k_D}(Q)$ with unit determinant such that $\Lambda$ is the $W$-span of the columns of $g$. An edge $e=(e_{\mathrm{src}},e_{\mathrm{tgt}})$ is a pair of $W$-lattices $e_{\mathrm{src}}\subseteq e_{\mathrm{tgt}}$ with $p\,e_{\mathrm{tgt}}\subseteq e_{\mathrm{src}}$ and quotient cardinal $|e_{\mathrm{tgt}}/e_{\mathrm{src}}|=p^{n'r}$.

Given an unramified quadratic setting $(W,Q,\mathcal O,K_f,\iota,\sigma,j,\omega)$ and a weight $\lambda:\{0,\dots,n'-1\}\to\{0,\dots,k_D-1\}\to\mathbb Z$, let $V_{\mathrm{sp}}(K_f,\lambda)\subseteq K_f[X_{s,a,b}]$ be the $K_f$-span of products $\prod_{s=0}^{n'-1}F_s(X_{s,\cdot,\cdot})$ where $F_s\in\operatorname{dualWeyl}(K_f,k_D,k_D,\nu_{\lambda^{\mathrm{at}}_s})$ if $\lambda^{\mathrm{at}}_s$ is antitone and $F_s=0$ otherwise, and put $d_\lambda=\dim_{K_f} V_{\mathrm{sp}}(K_f,\lambda)$. For a $W$-submodule $L\subseteq Q^{k_D}$, let $H_L\subseteq V_{\mathrm{sp}}(K_f,\lambda)$ be the intersection of $V_{\mathrm{sp}}(K_f,\lambda)$ with the tensor product $\operatorname{Tens}_s H_0(\mathcal O,K_f,m_D,\lambda^{\mathrm{at}}_s,\operatorname{ext}_{\mathcal O}(\iota,\sigma,s,L))$, where $\operatorname{ext}_{\mathcal O}(\iota,\sigma,s,L)$ is the $\mathcal O$-span of $(\iota(\sigma^s(v_i)))_i$ for $v\in L$. For an edge $e=(e_{\mathrm{src}},e_{\mathrm{tgt}})$ and $s\in\{0,\dots,n'-1\}$, define the intermediate $\mathcal O$-submodule
$$
L_{e,s}=\operatorname{ext}_{\mathcal O}(\iota,\sigma,s,e_{\mathrm{src}})+\mathcal O\text{-span}\bigl\{\omega^{-1}(\iota(\sigma^s(pv_i)))_i : v\in e_{\mathrm{tgt}}\bigr\},
$$
let $H_{L,e}\subseteq V_{\mathrm{sp}}(K_f,\lambda)$ be the corresponding tensor product for $(L_{e,s})_s$ intersected with $V_{\mathrm{sp}}(K_f,\lambda)$, and set $\operatorname{Ar}(r,\lambda)=\sum_{s=0}^{n'-1}\sum_{i<r}\lambda^{\mathrm{at}}_s(i)$. Define
$$
R_e=\omega^{-\operatorname{Ar}(r,\lambda)} H_{L,e}\subseteq V_{\mathrm{sp}}(K_f,\lambda),\qquad R'_e=\omega^{-\operatorname{Ar}(r,\lambda)} H_{L,e}^\vee\subseteq V_{\mathrm{sp}}(K_f,\lambda)^*,
$$
where $M^\vee=\{\varphi\in V_{\mathrm{sp}}(K_f,\lambda)^* : \varphi(M)\subseteq\mathcal O\}$ denotes the $\mathcal O$-dual lattice, and define the bilinear pairing $b_e(F,G)=G(p^{\operatorname{Ar}(r,\lambda)}F)$ for $F\in V_{\mathrm{sp}}(K_f,\lambda)$ and $G\in V_{\mathrm{sp}}(K_f,\lambda)^*$. For $t\in\mathbb N$ and a $W$-submodule $L\subseteq Q^{k_D}$, set
$$
N_{\mathrm{src}}(t,L)=\omega^{-t}H_L\cap\bigcap_{\substack{e\text{ edge}\\ e_{\mathrm{src}}=L}} R_e,\qquad
N_{\mathrm{tgt}}(t,L)=\omega^{-t}H_L^\vee\cap\bigcap_{\substack{e\text{ edge}\\ e_{\mathrm{tgt}}=L}} R'_e.
$$
For an $\mathcal O$-submodule $A$ of a $K_f$-module $Y$, a finite family of functionals $\varphi_i:Y\to K_f$ ($i\in I$), and $n,D\in\mathbb N$, the good-rank condition $\operatorname{GoodRank}_K(p,A,\varphi,n,D)$ asserts the existence of an $\mathcal O$-linear map $u:\mathcal O^n\to A$ and an $n\times I$ matrix $M$ over $\mathcal O$ such that $\sum_{i\in I} M_{j,i}\varphi_i(u(x))=p^D x_j$ in $K_f$ for all $x\in\mathcal O^n$ and $0\le j<n$. The lattice-prime condition $\operatorname{LPprime}(W,Q,\mathcal O,K_f,p,n',\iota,\sigma,\omega,r,\lambda,t,\Delta,\kappa,c_*)$ holds when $c_*\ge 4(\Delta+1)$ and for every $W$-lattice $\Lambda\subseteq Q^{k_D}$ there exist $M\in\mathbb N$, edges $e_0,\dots,e_{M-1}$ with target $\Lambda$, elements $F_i\in N_{\mathrm{src}}(t,(e_i)_{\mathrm{src}})$ such that $F_i\in \omega^{c_*} R_{e'}$ for every edge $e'\ne e_i$ with $e'_{\mathrm{src}}=(e_i)_{\mathrm{src}}$, and a natural number $N$ satisfying $(1-\kappa)d_\lambda\le N$ together with $\operatorname{GoodRank}_K(p,N_{\mathrm{tgt}}(t,\Lambda),(G\mapsto b_e(F_i,G))_{i=0}^{M-1},N,\Delta)$.

For $\mathcal T\subseteq\{0,\dots,n'-1\}$ and $y\in\{0,\dots,n'-1\}$, let $d_-(\mathcal T,y)$ be the least $d\in\{1,\dots,n'\}$ such that $(y+n'-d)\bmod n'$ is even and lies in $\mathcal T$, or $0$ if no such $d$ exists. Define
$$
\Delta_{\mathrm{aux}}(D,\mathcal K,L,p,n')
=
\left\lceil
\mathcal K_{DI}\,N_+(L,n')\,x_L^{26}\bigl(N_1(L)^5+k_D^3\bigr)\log_p(a_L)
\right\rceil,
$$
$$
c_6(D,\mathcal K,L,p,n')=8\bigl(\Delta_{\mathrm{aux}}(D,\mathcal K,L,p,n')+1\bigr)+\mathcal K_2\,N_+(L,n')\,k_D\log_p(a_L)+4N_+(L,n')\,c_G(L)+2n'\,c_G(L),
$$
and define the auxiliary threshold $\Theta_{\mathrm{aux}}(D,\mathcal K,L,p,n',\mathcal T,a,b)$ by
$$
\begin{aligned}
\Theta_{\mathrm{aux}}(D,\mathcal K,L,p,n',\mathcal T,a,b)
&=\sum_{\substack{y\in\mathcal T\\ y\text{ odd}\\ d_-(\mathcal T,y)>0}}\min\!\left(b(y),\,\frac{a\bigl((y+n'-d_-(\mathcal T,y))\bmod n'\bigr)}{p^{d_-(\mathcal T,y)}}\right)\\
&\quad+\mathcal K_1\,|\mathcal T|\,N_1(L)\left(\frac{a_L}{p^2}+\frac{\mathrm{La}(\mathcal K,L)\,a_L}{p\,k_D}\right)\\
&\quad+\mathcal K_2\,|\mathcal T|\Bigl(Q_p(L)\,c_6(D,\mathcal K,L,p,n')+k_D\,Q_p(L)+k_D\log_p(a_L)+c_G(L)\Bigr)+2n'\,c_G(L).
\end{aligned}
$$

<!-- lean: Formalism.MainNotions.G.GAtP.SandwichE -->
**Definition 1 (Sandwich condition at an exponent).** Let $G$ be a local object for a prime $p$. For $e\in\mathbb N$, the sandwich condition at $e$ says
$$
(p_G)^e\operatorname{Mna}_G\subseteq M_G\subseteq \operatorname{Mna}_G,
$$
where $p_G$ is the image of $p$ in $O_G$ and the first inclusion is the image of $\operatorname{Mna}_G$ under multiplication by $p_G^e$.

<!-- lean: Formalism.MainNotions.G.epSet -->
**Definition 2 (Admissible sandwich exponents).** For an ambient datum $D$ and a natural number $p$, the set of admissible sandwich exponents is
$$
\operatorname{epSet}(D,p)=\left\{e\in\mathbb N:\begin{array}{l}
\text{for every word }u,\text{ every place }w,\text{ and every }h\in\operatorname{GIdx}(H_D,T_u,\operatorname{res}_D(w)),\\
\text{if }\operatorname{res}_D(w)=p,\text{ then }G_D(u,w,h)\text{ satisfies the sandwich condition at }e
\end{array}\right\}.
$$

<!-- lean: Formalism.MainNotions.G.EpDef -->
**Definition 3 (Ceiling growth condition for the exponent).** For an instance $X$ and a real constant $C$, the condition $\operatorname{EpDef}(X,C)$ says that for every natural $p$,
$$
\operatorname{ep}_X(p)=\left\lceil C\,f_D\,k_D^2\,\log_p(a_L)\right\rceil,
$$
where $\lceil\cdot\rceil$ denotes the natural ceiling.

<!-- lean: Formalism.MainNotions.G.EpDef.lt -->
**Lemma 4 (Strict upper ceiling bound).** Assume $\operatorname{EpDef}(X,C)$ and let $p$ be a natural number such that
$$
0\le C\,f_D\,k_D^2\,\log_p(a_L).
$$
Then
$$
\operatorname{ep}_X(p)< C\,f_D\,k_D^2\,\log_p(a_L)+1.
$$

Indeed, the definition identifies $\operatorname{ep}_X(p)$ with the natural ceiling of the displayed real number, and the natural ceiling is strictly below the real number plus $1$ whenever the real number is nonnegative.

<!-- lean: Formalism.MainNotions.G.EpDef.le -->
**Lemma 5 (Linear upper bound for the exponent).** Assume $\operatorname{EpDef}(X,C)$, $0\le C$, and
$$
1\le f_D\,k_D^2\,\log_p(a_L).
$$
Then
$$
\operatorname{ep}_X(p)\le (C+1)\,f_D\,k_D^2\,\log_p(a_L).
$$

The hypotheses $0\le C$ and the lower bound on the logarithmic factor make the real number $C f_D k_D^2\log_p(a_L)$ nonnegative. Lemma 4 gives
$$
\operatorname{ep}_X(p)< C f_D k_D^2\log_p(a_L)+1.
$$
Since the logarithmic factor is at least $1$, one has
$$
C f_D k_D^2\log_p(a_L)+1\le (C+1)f_D k_D^2\log_p(a_L),
$$
which yields the claimed inequality.

<!-- lean: Formalism.MainNotions.G.EpLeast -->
**Definition 6 (Exponent as the least admissible sandwich exponent).** For an instance $X$, the condition $\operatorname{EpLeast}(X)$ says that for every natural $p$,
$$
\operatorname{ep}_X(p)=\inf \operatorname{epSet}(D,p),
$$
where the infimum is taken in the natural numbers.

<!-- lean: Formalism.MainNotions.G.kapISet -->
**Definition 7 (Capacity threshold set).** For $D,L,\mathcal K,p,n'$, a finite set $\mathcal T\subseteq\{0,\dots,n'-1\}$, and integer functions $a,b:\{0,\dots,n'-1\}\to\mathbb Z$, define $\operatorname{kapISet}(L,\mathcal K,p,n',\mathcal T,a,b)$ to be the set of real $\kappa$ such that:

1. $0\le\kappa$;
2. for every unramified quadratic setting $(W,Q,\mathcal O,K_f,\iota,\sigma,j,\omega)$ for $p,n'$, and every matrix $\lambda:\{0,\dots,n'-1\}\to\{0,\dots,k_D-1\}\to\mathbb Z$, if $\lambda$ is a base weight for $\mathcal T,a,b$ with bound $\lfloor c_G(L)\rfloor$ and $\lambda$ is dominant, then
$$
\operatorname{LPprime}\!\left(W,Q,\mathcal O,K_f,p,n',\iota,\sigma,\omega,1,\lambda,\left\lceil \Theta_{\mathrm{aux}}(D,\mathcal K,L,p,n',\mathcal T,a,b)\right\rceil,\Delta_{\mathrm{aux}}(D,\mathcal K,L,p,n'),\kappa,8(\Delta_{\mathrm{aux}}(D,\mathcal K,L,p,n')+1)\right)
$$
holds.

<!-- lean: Formalism.MainNotions.G.one_mem_kapISet -->
**Lemma 8 (One belongs to every capacity threshold set).** For all $D,L,\mathcal K,p,n',\mathcal T,a,b$,
$$
1\in\operatorname{kapISet}(L,\mathcal K,p,n',\mathcal T,a,b).
$$

First, $0\le1$. For the lattice-prime condition, the required constant is $8(\Delta_{\mathrm{aux}}+1)$, which is at least $4(\Delta_{\mathrm{aux}}+1)$. For any admissible setting and dominant base weight, and for any $W$-lattice, take the empty family of edges, the empty family of witnesses, and rank $N=0$. The rank inequality becomes $(1-1)d_\lambda=0\le0$, and all universal conditions over the empty edge family are vacuous.

<!-- lean: Formalism.MainNotions.G.KapIDef -->
**Definition 9 (Capacity function as an infimum).** For an instance $X$ and a constant package $\mathcal K$, the condition $\operatorname{KapIDef}(X,\mathcal K)$ says that for every $p,n',\mathcal T,a,b$,
$$
\operatorname{kap}_X(p,n',\mathcal T,a,b)=\inf \operatorname{kapISet}(L,\mathcal K,p,n',\mathcal T,a,b),
$$
where the infimum is taken in the real numbers.

<!-- lean: Formalism.MainNotions.G.KapIDef.le -->
**Lemma 10 (The capacity value is a lower bound for the threshold set).** Assume $\operatorname{KapIDef}(X,\mathcal K)$. If $\kappa\in\operatorname{kapISet}(L,\mathcal K,p,n',\mathcal T,a,b)$, then
$$
\operatorname{kap}_X(p,n',\mathcal T,a,b)\le\kappa.
$$

By the definition of the capacity function, the left-hand side is the infimum of the threshold set. Every element of that set is nonnegative by its first defining property, so $0$ is a lower bound. Since $\kappa$ belongs to the set, the set is nonempty, and hence the infimum is at most $\kappa$.

<!-- lean: Formalism.MainNotions.G.KapIDef.mem_Icc -->
**Theorem 11 (Capacity values lie between zero and one).** Assume $\operatorname{KapIDef}(X,\mathcal K)$. Then for all $p,n',\mathcal T,a,b$,
$$
0\le \operatorname{kap}_X(p,n',\mathcal T,a,b)\le1.
$$

For the lower bound, the threshold set is nonempty because it contains $1$ by Lemma 8, and every element of the set is nonnegative by definition. Therefore its infimum is nonnegative. For the upper bound, apply Lemma 10 to the element $1$ of the threshold set.

<!-- lean: Formalism.MainNotions.G.sInf_mem_kapISet -->
**Theorem 12 (The infimum of the capacity threshold set is attained).** For all $D,L,\mathcal K,p,n',\mathcal T,a,b$,
$$
\inf \operatorname{kapISet}(L,\mathcal K,p,n',\mathcal T,a,b)\in\operatorname{kapISet}(L,\mathcal K,p,n',\mathcal T,a,b).
$$

Let $S=\operatorname{kapISet}(L,\mathcal K,p,n',\mathcal T,a,b)$. The set $S$ is nonempty by Lemma 8 and bounded below by $0$ by its definition. The first defining property of membership in $S$, namely $0\le\inf S$, follows from the lower bound and nonemptiness.

For the second defining property, fix an unramified quadratic setting and a dominant base weight $\lambda$. Put $d=d_\lambda\ge0$ and $c=(1-\inf S)d$. If $c\le0$, then $1\in S$ and the lattice-prime condition at $\kappa=1$ supplies a rank $N$ with $0\le N$; hence $(1-\inf S)d=c\le0\le N$. Thus the same witness works at $\inf S$.

Now assume $c>0$. Then $d>0$. Since $\inf S$ is the greatest lower bound and $S$ is nonempty, for every $\varepsilon>0$ there exists $\kappa\in S$ with $\kappa<\inf S+\varepsilon$. Choose
$$
\varepsilon=\frac{c-(\lceil c\rceil-1)}{d}.
$$
Then the lattice-prime condition at this $\kappa$ supplies a natural $N$ with
$$
(1-\kappa)d\le N.
$$
The choice of $\kappa$ gives
$$
\lceil c\rceil-1<(1-\kappa)d\le N,
$$
so $\lceil c\rceil\le N$. Since $c\le\lceil c\rceil$, we obtain
$$
(1-\inf S)d=c\le N.
$$
Therefore the same edge-covering and good-rank witnesses satisfy the lattice-prime condition at $\kappa=\inf S$. Hence $\inf S\in S$.

<!-- lean: Formalism.MainNotions.G.KapIDef.mem -->
**Theorem 13 (The capacity value belongs to the threshold set).** Assume $\operatorname{KapIDef}(X,\mathcal K)$. Then for every $p,n',\mathcal T,a,b$,
$$
\operatorname{kap}_X(p,n',\mathcal T,a,b)\in\operatorname{kapISet}(L,\mathcal K,p,n',\mathcal T,a,b).
$$

By the definition of the capacity function, the left-hand side is the infimum of the threshold set. Theorem 12 says that this infimum belongs to the set.

<!-- lean: Formalism.MainNotions.G.exists_inst_defs -->
**Theorem 14 (Realization of prescribed growth and capacity bounds).** Let $X$ be an instance for $D,L$, let $\mathcal K$ be a constant package, and let $C$ be a real number. Then there exists an instance $X'$ for $D,L$ such that
$$
\operatorname{bs}_{X'}=\operatorname{bs}_X,\qquad \operatorname{off}_{X'}=\operatorname{off}_X,
$$
and such that $\operatorname{EpDef}(X',C)$ and $\operatorname{KapIDef}(X',\mathcal K)$ both hold.

Define $X'$ by keeping the binary operation and offset of $X$ unchanged, replacing the exponent function by
$$
\operatorname{ep}_{X'}(p)=\left\lceil C\,f_D\,k_D^2\,\log_p(a_L)\right\rceil,
$$
and replacing the capacity function by
$$
\operatorname{kap}_{X'}(p,n',\mathcal T,a,b)=\inf \operatorname{kapISet}(L,\mathcal K,p,n',\mathcal T,a,b).
$$
The ceiling identity is exactly $\operatorname{EpDef}(X',C)$, and the infimum identity is exactly $\operatorname{KapIDef}(X',\mathcal K)$. The binary operation and offset are preserved by construction.
