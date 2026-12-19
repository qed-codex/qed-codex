---
module: "src/Formalism/SharpRestriction/GrowthBounds/DataGChain.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

This module sets up the combinatorial and linear-algebraic data used in a growth-bound construction. It defines edge-lowering operators on functions on tuples of lattices, a weight-lifting operation, filling data for a global place datum, the resulting sequence of places, level sequences, ambient function spaces, integral submodules, componentwise lowering operators, and chains together with their iterated maps. No theorems are proved in this module; all declarations are definitions or data structures.

## Ambient data and notation

Let \(p\) be a natural number. A place datum \(P\) over a discrete valuation ring \(O\) and a field \(K\) with \(O\)-algebra structure supplies, in particular, local discrete valuation rings \(W_v\) and local fields \(Q_v\) for \(v\in \operatorname{Fin}(n_V)\), a natural number \(m\), local exponents \(n'_v\), and dominant weights
\[
\lambda_v:\operatorname{Fin}(n'_v)\to \operatorname{Fin}(m+1)\to \mathbb Z.
\]
Define \(T(P)\) to be the set of tuples \(\Lambda=(\Lambda_v)\) such that each \(\Lambda_v\) is a \(W_v\)-submodule of \(Q_v^{m+1}\); a tuple \(\Lambda\in T(P)\) is a lattice tuple if every \(\Lambda_v\) is a \(W_v\)-lattice in \(Q_v^{m+1}\). Define \(X_P\) to be the polynomial ring over \(K\) in variables \(X_{v,s,a,b}\), where \(v\in\operatorname{Fin}(n_V)\), \(s\in\operatorname{Fin}(n'_v)\), and \(a,b\in\operatorname{Fin}(m+1)\).

A weight \(\lambda:\operatorname{Fin}(n')\to\operatorname{Fin}(m+1)\to\mathbb Z\) is dominant if for every \(s\) the sequence \(i\mapsto \lambda(s,i)\) is nonincreasing. For a finite set \(T\subseteq\operatorname{Fin}(n')\), functions \(a,b:\operatorname{Fin}(n')\to\mathbb Z\), and \(c\in\mathbb N\), a weight \(\lambda\) is a base weight for \(T,a,b,c\) if for every \(s\):

- if \(s\in T\), then \(\lambda(s,0)=a(s)\), \(\lambda(s,m)=-b(s)\), and \(\lvert \lambda(s,i)\rvert\le c\) for \(0<i<m\);
- if \(s\notin T\), then \(\lvert \lambda(s,i)\rvert\le c\) for every \(i\).

For a commutative ring \(R\), a field \(F\) with an \(R\)-algebra structure, and an \(R\)-submodule \(L\subseteq F^k\), say that \(L\) is a lattice if \(L=\operatorname{colSpan}_R(g)\) for some matrix \(g\in M_k(F)\) with nonzero determinant, where \(\operatorname{colSpan}_R(g)\) is the \(R\)-span of the columns of \(g\). For a local place \(v\), an edge \(S\triangleleft_{v,i} T\) between \(W_v\)-submodules \(S,T\subseteq Q_v^{m+1}\) means: \(S\) and \(T\) are lattices, \(S\subseteq T\), \(p T\subseteq S\) with \(p\) interpreted in \(W_v\), and \(\lvert T/S\rvert=p^{n'_v i}\).

A place datum \(P\) also includes ring homomorphisms \(\iota_v:Q_v\to K\) and automorphisms \(\sigma_v:Q_v\simeq Q_v\). For a weight \(\mu:\operatorname{Fin}(m+1)\to\mathbb Z\), put \(\nu_\mu(t)=\max(0,\mu(t)-\mu(m))\). In the polynomial ring \(O[X_{a,b}]_{0\le a,b\le m}\), let \(D_r\) be the upper-left \(r\times r\) minor, \(h_\nu=\prod_{r=1}^{m+1}D_r^{\max(0,\nu_{r-1}-\nu_r)}\) (with \(\nu_{m+1}=0\)), and let \(\operatorname{weyl}(O,m+1,\nu)\subseteq O[X_{a,b}]_{0\le a,b\le m}\) be the \(O\)-span of all polynomials obtained from \(h_\nu\) by applying finite words of divided row operators (taking the coefficient of \(t^k\) after replacing row \(b\) by row \(b\) plus \(t\) times row \(a\)). Let \(\iota_{O,K}:O[X_{a,b}]\to K[X_{a,b}]\) be the coefficient-inclusion map. For \(A\in M_{m+1}(K)\), let \(\rho_A\) be the \(K\)-algebra endomorphism of \(K[X_{a,b}]_{0\le a,b\le m}\) sending \(X_{a,c}\mapsto\sum_b A_{a,b}X_{b,c}\), and set \(\Delta_{L,Tw}(O,K,m,\mu,A)=\det(A)^{-\mu(m)}\rho_A^{-1}(\iota_{O,K}(\operatorname{weyl}(O,m+1,\nu_\mu)))\), where \(\iota_{O,K}(\operatorname{weyl}(O,m+1,\nu_\mu))\) is the image of \(\operatorname{weyl}(O,m+1,\nu_\mu)\subseteq O[X_{a,b}]\) as an \(O\)-submodule of \(K[X_{a,b}]\) under \(\iota_{O,K}\). For an \(O\)-submodule \(L\subseteq K^{m+1}\), define \(D_{l,0}(O,K,m,\mu,L)=0\) if \(\mu\) is not antitone, and otherwise
\[
D_{l,0}(O,K,m,\mu,L)=\bigcap_{\substack{A\in M_{m+1}(K)\\ \det(A)\ne 0,\; L=\operatorname{colSpan}_O(A)}}\Delta_{L,Tw}(O,K,m,\mu,A).
\]
For a local weight \(\lambda_v\), set \(\lambda^{\mathrm{at}}_{v,s}(i)=\lambda_v(s,i)\) if \(s\) is even and \(-\lambda_v(s,m-i)\) if \(s\) is odd. For \(\Lambda\in T(P)\), let \(\Lambda_{v,s}\subseteq K^{m+1}\) be the \(O\)-span of the vectors \((\iota_v(\sigma_v^s(x_i)))_i\) with \(x\in\Lambda_v\), and define the Weyl-adapted submodule \(H_{\mathrm{tup},W}(P,\Lambda)\subseteq X_P\) to be the \(O\)-span of products \(\prod_v\prod_s F_{v,s}(X_{v,s,\cdot,\cdot})\) with \(F_{v,s}\in D_{l,0}(O,K,m,\lambda^{\mathrm{at}}_{v,s},\Lambda_{v,s})\).

A level datum \(C\) for a place \(P\) consists of a group \(\Gamma_C\), for each \(v\) a group homomorphism \(\rho_{C,v}:\Gamma_C\to GL_{m+1}(Q_v)\), and a character \(\chi_C:\Gamma_C\to O^\times\). It acts on tuples by applying \(\rho_{C,v}(\gamma)\) to each component \(\Lambda_v\). It also gives a \(K\)-linear action \(X_{C,\gamma}\) on \(X_P\), defined by multiplying by \(\prod_v\prod_s \det\bigl(\iota_v(\sigma_v^s(\rho_{C,v}(\gamma)))\bigr)^{-\lambda^{\mathrm{at}}_{v,s}(m)}\) and substituting the row action of the inverse matrices \(\iota_v(\sigma_v^s(\rho_{C,v}(\gamma)^{-1}))\). The Weyl-adapted level module \(M(C)\) is the \(O\)-submodule of functions \(F:T(P)\to X_P\) such that:
1. if \(\Lambda\in T(P)\) is a lattice tuple, then \(F(\Lambda)\in H_{\mathrm{tup},W}(P,\Lambda)\);
2. if \(\Lambda\in T(P)\) is not a lattice tuple, then \(F(\Lambda)=0\);
3. for every \(\gamma\in\Gamma_C\) and \(\Lambda\in T(P)\),
\[
F(\gamma\cdot \Lambda)=\chi_C(\gamma)\,X_{C,\gamma}\bigl(F(\Lambda)\bigr).
\]

A global datum \(G\) at \(p\) consists of a place datum \(P_G\), a finite component set \(\mathrm{Comp}_G\), a level map \(\ell_G:\mathrm{Comp}_G\to \mathrm{Level}(P_G)\), and a natural number \(e_G\). Its base ring is \(O_G\) and its field is \(K_G\).

<!-- lean: Formalism.MainNotions.G.Places.Tminus -->
**Definition 1 (Lowering operator along edges).** Let \(P\) be a place datum, \(v\in\operatorname{Fin}(n_V)\), \(i\in\mathbb N\), and \(F:T(P)\to X_P\). Define \(\mathcal E_{v,i}F:T(P)\to X_P\) by
\[
(\mathcal E_{v,i}F)(\Lambda)
=
\sum_{\substack{\Lambda'_v\le Q_v^{m+1}\\ \Lambda'_v\triangleleft_{v,i}\Lambda_v}}
F(\Lambda[v\mapsto \Lambda'_v]),
\]
where \(\Lambda[v\mapsto \Lambda'_v]\) is the tuple obtained from \(\Lambda\) by replacing its \(v\)-th entry with \(\Lambda'_v\). The sum is over all \(W_v\)-submodules \(\Lambda'_v\) that form an edge with source \(\Lambda'_v\) and target \(\Lambda_v\).

<!-- lean: Formalism.MainNotions.G.Places.withWt -->
**Definition 2 (Weight replacement).** Let \(P\) be a place datum, \(m'\) a natural number, and
\[
\lambda':\forall v,\ \operatorname{Fin}(n'_v)\to \operatorname{Fin}(m'+1)\to \mathbb Z
\]
a family of weights such that each \(\lambda'_v\) is dominant. Define \(P[m',\lambda']\) to be the place datum obtained from \(P\) by replacing its weight length \(m\) with \(m'\) and its weights \(\lambda_v\) with \(\lambda'_v\), leaving all other data unchanged.

<!-- lean: Formalism.MainNotions.G.liftWt -->
**Definition 3 (Lifted weight).** Let \(t,m_{\mathrm{old}}\in\mathbb N\), let \(\lambda:\operatorname{Fin}(m_{\mathrm{old}}+1)\to\mathbb Z\), let \(w:\mathbb N\to\mathbb Z\), and let \(j\in\mathbb N\). Define
\[
\operatorname{liftWt}(t,m_{\mathrm{old}},\lambda,w,j):
\operatorname{Fin}\bigl(m_{\mathrm{old}}+j(t+1)+1\bigr)\to\mathbb Z
\]
by
\[
\operatorname{liftWt}(t,m_{\mathrm{old}},\lambda,w,j)(i)
=
\begin{cases}
\lambda(i), & i<m_{\mathrm{old}}+1,\\[2mm]
-w\!\left(\left\lfloor\dfrac{i-(m_{\mathrm{old}}+1)}{t+1}\right\rfloor+1\right), & i\ge m_{\mathrm{old}}+1.
\end{cases}
\]
Here \(i\) denotes the integer value of the index.

<!-- lean: Formalism.MainNotions.G.Fills -->
**Definition 4 (Filling datum).** Let \(G\) be a global datum with underlying place \(P_G\), weight length \(m_G\), local exponents \(n'_{G,v}\), and weights \(\lambda_{G,v}\). A filling \(\mathcal F\) for \(G\) consists of:

1. finite sets \(T_{\mathcal F,v}\subseteq\operatorname{Fin}(n'_{G,v})\);
2. functions \(a_{\mathcal F,v},b_{\mathcal F,v}:\operatorname{Fin}(n'_{G,v})\to\mathbb Z\);
3. a natural number \(c_{\mathcal F}\);
4. for every \(v\), a proof that \(\lambda_{G,v}\) is a base weight for \(T_{\mathcal F,v},a_{\mathcal F,v},b_{\mathcal F,v},c_{\mathcal F}\);
5. natural numbers \(t_{\mathcal F}\) and \(m_{\mathrm{aux},\mathcal F}\);
6. functions \(w_{\mathcal F,v}:\mathbb N\to\operatorname{Fin}(n'_{G,v})\to\mathbb Z\);
7. the inequalities
\[
\max\bigl(c_{\mathcal F},-\lambda_{G,v}(s,m_G)\bigr)
\le
w_{\mathcal F,v}(1)(s)
\]
for all \(v\) and \(s\);
8. the monotonicities
\[
w_{\mathcal F,v}(j)(s)\le w_{\mathcal F,v}(j+1)(s)
\]
for all \(v,s\), and all \(j\ge1\);
9. for every \(j\ge0\) and \(v\), the weight
\[
s\mapsto \operatorname{liftWt}\!\bigl(t_{\mathcal F},m_G,\lambda_{G,v}(s),w_{\mathcal F,v}(\cdot)(s),j\bigr)
\]
is dominant.

<!-- lean: Formalism.MainNotions.G.Fills.Pj -->
**Definition 5 (Place sequence from a filling).** Let \(\mathcal F\) be a filling for \(G\). Define places \(P^{(\mathcal F)}_j\) for \(j\ge0\) by
\[
P^{(\mathcal F)}_0=P_G,
\]
and for \(j\ge0\),
\[
P^{(\mathcal F)}_{j+1}
=
P_G\!\left[
m_G+(j+1)(t_{\mathcal F}+1),\;
\lambda_{G,v}(s)\mapsto
\operatorname{liftWt}\!\bigl(t_{\mathcal F},m_G,\lambda_{G,v}(s),w_{\mathcal F,v}(\cdot)(s),j+1\bigr)
\right].
\]
The dominance condition is exactly item 9 of the filling. All other place data are unchanged.

<!-- lean: Formalism.MainNotions.G.Levels -->
**Definition 6 (Level sequence).** Let \(\mathcal F\) be a filling for \(G\). A level sequence \(\mathcal L\) over \(\mathcal F\) consists of:

- for every \(j\ge0\), a finite set \(\mathrm{Comp}_{\mathcal L,j}\);
- for every \(j\ge0\), a map
\[
\ell_{\mathcal L,j}:\mathrm{Comp}_{\mathcal L,j}\to \mathrm{Level}\bigl(P^{(\mathcal F)}_{j+1}\bigr).
\]

<!-- lean: Formalism.MainNotions.G.Levels.comp -->
**Definition 7 (Component set at a level).** Given a level sequence \(\mathcal L\), define the component set \(\mathrm{Comp}_{\mathcal L}(j)\) recursively by
\[
\mathrm{Comp}_{\mathcal L}(0)=\mathrm{Comp}_G,
\qquad
\mathrm{Comp}_{\mathcal L}(j+1)=\mathrm{Comp}_{\mathcal L,j}.
\]

<!-- lean: Formalism.MainNotions.G.Levels.lev -->
**Definition 8 (Level datum at a level).** Define the level map
\[
\ell_{\mathcal L}(j):\mathrm{Comp}_{\mathcal L}(j)\to \mathrm{Level}\bigl(P^{(\mathcal F)}_j\bigr)
\]
by
\[
\ell_{\mathcal L}(0)=\ell_G,
\qquad
\ell_{\mathcal L}(j+1)=\ell_{\mathcal L,j}.
\]

<!-- lean: Formalism.MainNotions.G.Levels.Fm -->
**Definition 9 (Ambient function space at a level).** For \(j\ge0\), define
\[
\mathcal A_{\mathcal L}(j)
=
\prod_{c\in \mathrm{Comp}_{\mathcal L}(j)}
\operatorname{Fun}\!\left(
T\bigl(P^{(\mathcal F)}_j\bigr),
\,
X_{P^{(\mathcal F)}_j}
\right).
\]
Thus an element of \(\mathcal A_{\mathcal L}(j)\) is a family of functions on tuples, indexed by the components at level \(j\).

<!-- lean: Formalism.MainNotions.G.Levels.Int -->
**Definition 10 (Integral submodule at a level).** For \(j\ge0\), define
\[
\mathcal I_{\mathcal L}(j)
=
\prod_{c\in \mathrm{Comp}_{\mathcal L}(j)}
M\bigl(\ell_{\mathcal L}(j)(c)\bigr)
\subseteq
\mathcal A_{\mathcal L}(j),
\]
where \(M(\ell_{\mathcal L}(j)(c))\) is the level module of the level datum \(\ell_{\mathcal L}(j)(c)\) for the place \(P^{(\mathcal F)}_j\). This is an \(O_G\)-submodule of \(\mathcal A_{\mathcal L}(j)\).

<!-- lean: Formalism.MainNotions.G.Levels.Tm -->
**Definition 11 (Componentwise lowering operator).** For \(j\ge0\), \(v\in\operatorname{Fin}(n_V)\) (where \(n_V\) is the common number of local places of \(P_G\) and each \(P^{(\mathcal F)}_j\)), \(i\in\mathbb N\), and \(F\in \mathcal A_{\mathcal L}(j)\), define
\[
\mathcal T_{\mathcal L}(j,v,i)(F)\in \mathcal A_{\mathcal L}(j)
\]
by
\[
\bigl(\mathcal T_{\mathcal L}(j,v,i)(F)\bigr)(c)
=
\mathcal E^{(j)}_{v,i}\bigl(F(c)\bigr),
\]
where \(\mathcal E^{(j)}_{v,i}\) is the lowering operator of Definition 1 applied to the place \(P^{(\mathcal F)}_j\).

<!-- lean: Formalism.MainNotions.G.Chain -->
**Definition 12 (Chain).** A chain \(\mathcal C\) over \(\mathcal L\) consists of, for every \(j\ge0\), a \(K_G\)-linear map
\[
\kappa_j:\mathcal A_{\mathcal L}(j)\to \mathcal A_{\mathcal L}(j+1).
\]

<!-- lean: Formalism.MainNotions.G.Chain.chainK -->
**Definition 13 (Iterated chain map).** Given a chain \(\mathcal C\), define \(K_G\)-linear maps
\[
\Phi_j:\mathcal A_{\mathcal L}(0)\to \mathcal A_{\mathcal L}(j)
\]
recursively by
\[
\Phi_0=\mathrm{id},
\qquad
\Phi_{j+1}=\kappa_j\circ \Phi_j.
\]
Thus \(\Phi_{j+1}\) first applies \(\Phi_j\) and then applies \(\kappa_j\).
