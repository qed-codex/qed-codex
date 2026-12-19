---
module: "src/Formalism/LocalRingCardinality/DataDIVDefs.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We set up the local and global lattice-theoretic objects used to compare integral structures indexed by words. These include local containment, local equality, and local quotient length at a height-one prime; the ramified lattice $M_{\mathrm{ram},u}$ obtained by pulling back a level-zero lattice along an embedding; the global fractional ideal $I_u$; the fractional-ideal scaling, local-global membership, inert-or-signal, and local comparison conditions; and the numerical row, kernel, size-bound, and explicit-height expressions.

Fix an ambient datum $\mathcal D$. It contains the following data used below. There are rank parameters $\mathcal R$ with integers $k,m,t_{\mathcal R}$; put
$$N_j=k+j(t_{\mathcal R}+1),\qquad \mathrm f_{\mathcal R}=2\,\mathrm{ord}(\mathcal R),$$
where $\mathrm{ord}(\mathcal R)$ is the order parameter of the rank datum. There is host data $\mathcal H$, with prime-class map $\mathrm{cls}_{\mathcal H}$ from natural numbers to the six classes
$$
\mathrm{splitK},\quad \mathrm{signal},\quad \mathrm{inertClass},\quad
\mathrm{ram2},\quad \mathrm{ramQ},\quad \mathrm{ramD},
$$
an integer $d_{\mathcal H}$, a finite set $T_{\mathcal H}$, and a host number field $K_{\mathcal H}$. Its root discriminant and half-root-discriminant are
$$
\mathrm{rd}_{\mathcal H}=|\Delta_{K_{\mathcal H}}|^{1/[K_{\mathcal H}:\mathbb Q]},
\qquad
v_{\mathcal H}=\frac{\mathrm{rd}_{\mathcal H}}{2}.
$$

The row data contains a number field $L$, its ring of integers $\mathcal O_L$, a fixed complex embedding $\iota_L:L\to\mathbb C$, a finite set of words $\mathcal W$, a finite index set $\mathcal T$, and a set of places $\mathrm{Pl}$. Each place $w\in\mathrm{Pl}$ has a prime residue characteristic $\mathrm{resChar}(w)$ and a positive ramification index $\mathrm{ram}(w)$. There is an equivalence $w\mapsto\mathfrak p_w$ between places and height-one primes of $\mathcal O_L$. For each word $u\in\mathcal W$ and each $\tau\in\mathcal T$, the datum supplies a parameter $h_{u,\tau}$ with rational coordinates
$$
c_{u,\tau,i}\quad (0\le i<k),\qquad
e_{u,\tau,j}\quad (0\le j<m).
$$
In addition, the datum supplies an independent family of base parameters $(h_\tau)_{\tau\in\mathcal T}$ with rational coordinates $e_{\tau,j}$ ($0\le j<m$). For each word $u$ there is also a positive prime $T_u$ supplied by the member data.

The division data contains, for each word $u$, an integral lattice $\mathrm{Nu}_u$ with underlying $L$-vector space $V_{\mathrm{Nu},u}$ and lattice submodule $L_{\mathrm{Nu},u}\subset V_{\mathrm{Nu},u}$. It also contains an integral lattice $RR$ with underlying $L$-vector space $V_{RR}$ and lattice submodule $L_{RR}\subset V_{RR}$, together with a semilinear map
$$
j_{EE}:V_{RR}\longrightarrow EE
$$
relative to the complex embedding $\iota_L:L\to\mathbb C$ (meaning that $j_{EE}$ is additive and $j_{EE}(ax)=\iota_L(a)j_{EE}(x)$ for all $a\in L$ and $x\in V_{RR}$), where $EE$ is a finite-dimensional complex inner product space. For each word $u$, the member data supplies an integral lattice $\Lambda_u(0)$ in a module $V_{\Lambda_u(0)}$ and an injective $L$-linear map
$$
\mathrm{nuIn}_u:V_{\mathrm{Nu},u}\longrightarrow V_{\Lambda_u(0)}.
$$

For the local-global membership condition below, the row data also supplies a commutative ring $O$ with a ring homomorphism $\mathrm{OtoLL}:O\to L$ (whose image consists of elements integral over $\mathbb Z$ and contains the image of $\mathcal O_{K_{\mathcal H}}$). For each tuple index $\mu$, let $\mathrm{Amb}_\mu$ be the finite-dimensional complex inner product space given by the row data at $\mu$. Let $e_\mu$ be the idempotent self-adjoint operator on $\mathrm{Amb}_\mu$, put $V_{0,\mu}=\operatorname{im} e_\mu$, and let $\widetilde M_\mu\subset\mathrm{Amb}_\mu$ be the $O$-span of the finite generating set $G_\mu\subset\mathrm{Amb}_\mu$ supplied by the row data, namely $\bigl\{\sum_{v\in G_\mu}\iota_L(\mathrm{OtoLL}(c_v))\,v : c_v\in O\bigr\}$. Let $\iota_\mu:\mathrm{Amb}_\mu\to EE$ be the row-data map to $EE$. Set
$$
U_\mu=V_{0,\mu}\cap\ker\iota_\mu,\qquad
Q_\mu=V_{0,\mu}\cap U_\mu^\perp,
$$
and
$$
\mathrm{LamSet}_\mu
=
\{\pi_{Q_\mu}(x):x\in \widetilde M_\mu\cap V_{0,\mu}\},
$$
where $\pi_{Q_\mu}$ is the orthogonal projection onto $Q_\mu$. Then
$$
\mathcal R_{\mathrm{set}}(\mu)=\iota_\mu(\mathrm{LamSet}_\mu)\subset EE.
$$
Each place $w\in\mathrm{Pl}$ determines a tuple index $\mu_w$.

A size datum $\mathcal L$ supplies a scale object $\mathrm{sc}$ with reals $x,\epsilon$ and
$$
a_{\mathrm{sc}}=x\,b_{\mathrm{sc}},\qquad
b_{\mathrm{sc}}=e^{x^\epsilon},\qquad
X'_{\mathrm{sc}}=e^{x^{\epsilon/3}},\qquad
\lambda_{\mathrm{sc}}=x^\epsilon,\qquad
\beta'_{\mathrm{sc}}=\frac{a_{\mathrm{sc}}}{X'_{\mathrm{sc}}}.
$$
It also supplies a finite support $\mathrm{supp}_{\mathcal L}\subset\mathrm{Pl}$, a set $\mathrm{drop}_{\mathcal L}\subset\mathbb N$, real-valued functions $\mathrm{gain}_{\mathcal L}(j,w)$, $\Phi_{\mathcal L}(j,w)$, and $\mathrm E_{\mathcal L}(u,j,w)$, submodules $\mathrm{NuLat}_u\subset V_{\mathrm{Nu},u}$, rational numbers $\mathrm{lenMN}(u,w)$, integer values $\alpha_{\mathcal L}(t)$ for $t\in T_{\mathcal H}$, a real number $\mathrm{logDerivativeAtOne}_{\mathcal L}$, and real parameters $\eta_{\mathcal L}$ and $\Sigma_{\mathcal L}$. Define
$$
\mathrm{gainD}_{\mathcal L}(j,w)=
\begin{cases}
0,& \mathrm{resChar}(w)\in\mathrm{drop}_{\mathcal L},\\
\mathrm{gain}_{\mathcal L}(j,w),& \text{otherwise},
\end{cases}
$$
and
$$
\mathrm{sg}_{\mathcal L}(u,w)
=
\sum_{j=1}^{m}
\left(
\mathrm{gainD}_{\mathcal L}(j,w)
+\Phi_{\mathcal L}(j,w)
-\mathrm E_{\mathcal L}(u,j,w)
\right).
$$
The logarithmic offset parameter is
$$
\mathrm{logOm}_{\mathcal L}
=
\gamma+\log\!\left(\frac{\pi}{v_{\mathcal H}}\right)
-\mathrm{logDerivativeAtOne}_{\mathcal L},
$$
where $\gamma$ is the Euler–Mascheroni constant, and
$$
\Lambda_{\mathcal L}
=
\log\!\left(a_{\mathrm{sc}}\,\mathrm{rd}_{\mathcal H}\right).
$$

A divisor datum $\mathcal X$ supplies, for every natural number $j$, every $\theta$ in a finite type $\mathrm{FT}$, and every field embedding $\psi:L\to\mathbb C$, a real number $\ell_{\mathcal X,j}(\theta,\psi)$, and for every embedding $\psi:L\to\mathbb C$ a positive real number $\kappa_{\mathcal X}(\psi)$. The row data gives a number of rows $D_{\mathrm{rows}}$ and a map
$$
f_{\mathrm{row}}:\{0,\dots,D_{\mathrm{rows}}-1\}\longrightarrow \mathrm{FT}.
$$

<!-- lean: Formalism.BasicNotions.DV.LocLe -->
**Definition 1 (Local containment at a prime).** Let $M$ be a number field with ring of integers $\mathcal O_M$, let $U$ be an $\mathcal O_M$-module, let $\mathfrak q$ be a height-one prime of $\mathcal O_M$, let $q\ge 0$ be an integer, and let $A,B\subseteq U$ be $\mathcal O_M$-submodules. Say that $A$ is locally contained in $B$ at $\mathfrak q$ to order $q$, written $A\le_{\mathfrak q,q}B$, if for every $x\in A$ there exists $s\in\mathcal O_M\setminus\mathfrak q$ such that
$$
s x\in \mathfrak q^q B.
$$
Here $\mathfrak q^q B$ is the submodule generated by products of elements of $\mathfrak q^q$ with elements of $B$.

<!-- lean: Formalism.BasicNotions.DV.LocEq -->
**Definition 2 (Local equality at a prime).** With the same notation, define $A\equiv_{\mathfrak q}B$ if
$$
A\le_{\mathfrak q,0}B
\quad\text{and}\quad
B\le_{\mathfrak q,0}A.
$$

<!-- lean: Formalism.BasicNotions.DV.lenLoc -->
**Definition 3 (Local length).** With the same notation, let
$$
\ell_{\mathfrak q}(A,B)
$$
be the length over the local ring $\mathcal O_{M,\mathfrak q}$ of the localization at $\mathfrak q$ of the quotient
$$
B/(A\cap B),
$$
valued in $\mathbb N\cup\{\infty\}$. Thus $\ell_{\mathfrak q}(A,B)$ is the local length of $B$ modulo $A\cap B$ at $\mathfrak q$.

<!-- lean: Formalism.BasicNotions.DV.MramL -->
**Definition 4 (Ramified lattice).** For a word $u$, define
$$
M_{\mathrm{ram},u}
=
\{x\in V_{\mathrm{Nu},u}:\mathrm{nuIn}_u(x)\in \Lambda_u(0)\}.
$$
Equivalently, $M_{\mathrm{ram},u}$ is the inverse image under $\mathrm{nuIn}_u$ of the level-zero lattice $\Lambda_u(0)$.

<!-- lean: Formalism.BasicNotions.DV.ur -->
**Definition 5 (Ramification scaling).** For a place $w$ and a real number $y$, define
$$
\mathrm{ur}_{\mathcal D}(w,y)=\mathrm{ram}(w)\,y.
$$

<!-- lean: Formalism.BasicNotions.DV.Iu -->
**Definition 6 (Global fractional ideal of a word).** For a size datum $\mathcal L$ and a word $u$, define the fractional ideal
$$
I_u
=
\prod_{w\in\mathrm{supp}_{\mathcal L}}
\mathfrak p_w^{-\left\lfloor \mathrm{ram}(w)\,\mathrm{sg}_{\mathcal L}(u,w)\right\rfloor}.
$$
The product is taken in the group of fractional ideals of $\mathcal O_L$.

<!-- lean: Formalism.BasicNotions.DV.NprimeDef -->
**Definition 7 (Fractional-ideal scaling condition).** The condition $N'_{\mathcal D,\mathcal L}$ is the following proposition: for every word $u$, the lattice submodule $L_{\mathrm{Nu},u}$ is equal to the $\mathcal O_L$-span of all products
$$
a\,y,
\qquad a\in I_u,\quad y\in \mathrm{NuLat}_u,
$$
inside $V_{\mathrm{Nu},u}$. Equivalently,
$$
L_{\mathrm{Nu},u}
=
\operatorname{span}_{\mathcal O_L}
\left\{
a y:\ a\in I_u,\ y\in \mathrm{NuLat}_u
\right\}.
$$

<!-- lean: Formalism.BasicNotions.DV.RRDef -->
**Definition 8 (Local-global membership condition).** The condition $RR_{\mathcal D}$ is the following proposition: for every $x\in V_{RR}$,
$$
x\in L_{RR}
$$
if and only if for every place $w\in\mathrm{Pl}$ there exists $\delta\in\mathcal O_L\setminus\mathfrak p_w$ such that
$$
\delta x
\in
\operatorname{span}_{\mathcal O_L}
\left\{
y\in V_{RR}:\ j_{EE}(y)\in \mathcal R_{\mathrm{set}}(\mu_w)
\right\}.
$$
The scalar $\delta$ acts on $x$ through the $L$-vector-space structure of $V_{RR}$.

<!-- lean: Formalism.BasicNotions.DV.InertK -->
**Definition 9 (Inert-or-signal primes).** A natural number $p$ is inert for $\mathcal D$ if
$$
\mathrm{cls}_{\mathcal H}(p)=\mathrm{signal}
\quad\text{or}\quad
\mathrm{cls}_{\mathcal H}(p)=\mathrm{inertClass}.
$$
This predicate is written $\mathrm{Inert}_{\mathcal D}(p)$.

<!-- lean: Formalism.BasicNotions.DV.NuDef -->
**Definition 10 (Local comparison condition for word lattices).** The condition $\mathrm{Nu}_{\mathcal D,\mathcal L}$ consists of the following three assertions.

1. For every word $u$ and every place $w$ with $\mathrm{resChar}(w)\ne T_u$,
$$
\mathrm{NuLat}_u\le_{\mathfrak p_w,0} M_{\mathrm{ram},u}.
$$

2. For every word $u$ and every place $w$ with $\mathrm{resChar}(w)\ne T_u$, if
$$
\mathrm{resChar}(w)\in\mathrm{drop}_{\mathcal L}
\quad\text{or}\quad
\neg\,\mathrm{Inert}_{\mathcal D}(\mathrm{resChar}(w)),
$$
then
$$
\mathrm{NuLat}_u\equiv_{\mathfrak p_w} M_{\mathrm{ram},u}.
$$

3. For every word $u$, every place $w$, and every natural number $l$, if
$$
\ell_{\mathfrak p_w}(\mathrm{NuLat}_u,M_{\mathrm{ram},u})=l,
$$
with $l$ finite, then
$$
l
=
\mathrm{lenMN}(u,w)\,\mathrm{ram}(w)
$$
as real numbers.

<!-- lean: Formalism.BasicNotions.DV.meanE -->
**Definition 11 (Mean over embeddings).** For a function $g$ on embeddings $L\to\mathbb C$, define
$$
\mathrm{mean}_{\mathcal D}(g)
=
\frac{1}{[L:\mathbb Q]}
\sum_{\sigma:L\to\mathbb C} g(\sigma),
$$
where the sum runs over all embeddings of $L$ into $\mathbb C$.

<!-- lean: Formalism.BasicNotions.DV.wSz -->
**Definition 12 (Weight from the $e$-coordinates).** For a natural number $j$ and an index $\tau\in\mathcal T$, define
$$
\mathrm{wSz}_{\mathcal D}(j,\tau)
=
\begin{cases}
e_{\tau,j-1}, & 1\le j\le m,\\[2mm]
0, & \text{otherwise},
\end{cases}
$$
where $e_{\tau,j-1}$ is the rational $e$-coordinate of the base parameter $h_\tau$, regarded as a real number.

<!-- lean: Formalism.BasicNotions.DV.srcPar -->
**Definition 13 (Source parameter).** For a word $u$, an index $\tau\in\mathcal T$, and a natural number $i$, define the rational number $\mathrm{srcPar}_{\mathcal D}(u,\tau,i)$ as follows.

If $i<k$, then
$$
\mathrm{srcPar}_{\mathcal D}(u,\tau,i)=c_{u,\tau,i}.
$$

If $i\ge k$, put
$$
q=\left\lfloor\frac{i-k}{t_{\mathcal R}+1}\right\rfloor,
\qquad
r=(i-k)\bmod (t_{\mathcal R}+1).
$$
If $q<m$, then
$$
\mathrm{srcPar}_{\mathcal D}(u,\tau,i)
=
-e_{u,\tau,q}
+
\frac{t_{\mathcal R}+2-2(r+1)}{2}.
$$
If $q\ge m$, then $\mathrm{srcPar}_{\mathcal D}(u,\tau,i)=0$.

<!-- lean: Formalism.BasicNotions.DV.nuRow -->
**Definition 14 (Row offset).** For a word $u$, natural numbers $j,i$, and an index $\tau\in\mathcal T$, define
$$
\mathrm{nuRow}_{\mathcal D}(u,j,\tau,i)
=
\mathrm{srcPar}_{\mathcal D}(u,\tau,i)
+\mathrm{wSz}_{\mathcal D}(j,\tau)
-\frac{N_{j\dot-1}+N_j-1-2i}{2},
$$
where $j\dot-1=\max(j-1,0)$ is truncated subtraction, and the whole expression is regarded as a real number.

<!-- lean: Formalism.BasicNotions.DV.kerPlace -->
**Definition 15 (Kernel term at a place).** Let $\phi(y)=y\log|y|-y$ for $y\ne 0$ and $\phi(0)=0$ (matching the total extension of $y\mapsto y\log y-y$ using the convention $\log 0=0$ and $\log(-x)=\log x$ for $x>0$). For a size datum $\mathcal L$, a word $u$, a natural number $j$, and an index $\tau\in\mathcal T$, define
$$
\mathrm{kerPlace}_{\mathcal D,\mathcal L}(u,j,\tau)
=
\sum_{i=0}^{N_{j\dot-1}-1}
\phi\!\left(\mathrm{nuRow}_{\mathcal D}(u,j,\tau,i)\right)
-
\left(
\sum_{i=0}^{N_{j\dot-1}-1}
\mathrm{nuRow}_{\mathcal D}(u,j,\tau,i)
\right)
\mathrm{logOm}_{\mathcal L}.
$$

<!-- lean: Formalism.BasicNotions.DV.SZbK -->
**Definition 16 (Size bound of kernel type).** For a real number $C$, a word $u$, and a natural number $j$, define
$$
\begin{aligned}
\mathrm{SZbK}_{\mathcal D,\mathcal L}(C,u,j)
={}&
\sum_{\tau\in\mathcal T}
\mathrm{kerPlace}_{\mathcal D,\mathcal L}(u,j,\tau)\\
&+
C\,\mathrm f_{\mathcal R}\,N_m^2
\left(
\Lambda_{\mathcal L}+d_{\mathcal H}^{\,C}
\right)\\
&+
C\,\mathrm f_{\mathcal R}\,m^3\,N_m^2\,\lambda_{\mathrm{sc}}.
\end{aligned}
$$
Here $N_m=k+m(t_{\mathcal R}+1)$, $d_{\mathcal H}$ is the host integer, and $\lambda_{\mathrm{sc}}=x^\epsilon$ is the logarithmic scale parameter.

<!-- lean: Formalism.BasicNotions.DV.SZbP -->
**Definition 17 (Size bound of place type).** For a real number $C$ and a word $u$, define
$$
\begin{aligned}
\mathrm{SZbP}_{\mathcal D,\mathcal L}(C,u)
={}&
-\sum_{t\in T_{\mathcal H}}
\alpha_{\mathcal L}(t)\log T_u\\
&+
C\Bigl(
|T_{\mathcal H}|\,\beta'_{\mathrm{sc}}\,N_m
+\mathrm f_{\mathcal R}\left(m\eta_{\mathcal L}+\Sigma_{\mathcal L}\right)N_m
+\mathrm f_{\mathcal R}N_m^2
\Bigr)\Lambda_{\mathcal L}.
\end{aligned}
$$
Here $\alpha_{\mathcal L}(t)$ is the integer-valued function supplied by the size datum on $T_{\mathcal H}$, $\beta'_{\mathrm{sc}}=a_{\mathrm{sc}}/X'_{\mathrm{sc}}$, $\eta_{\mathcal L}$ and $\Sigma_{\mathcal L}$ are the real size parameters, and $T_u$ is the positive prime of the word $u$.

<!-- lean: Formalism.BasicNotions.DV.hExpl -->
**Definition 18 (Explicit height expression).** For a divisor datum $\mathcal X$, a size datum $\mathcal L$, a real number $C$, and a word $u$, define
$$
\begin{aligned}
\mathrm{hExpl}_{\mathcal D,\mathcal L}(\mathcal X,C,u)
={}&
\mathrm{SZbP}_{\mathcal D,\mathcal L}(C,u)
+
\sum_{j=1}^{m}
\mathrm{SZbK}_{\mathcal D,\mathcal L}(C,u,j)\\
&-
\mathrm{mean}_{\mathcal D}\!\left(
\psi\mapsto
\inf_{0\le\sigma<D_{\mathrm{rows}}}
\sum_{j=1}^{m}
\ell_{\mathcal X,j}\bigl(f_{\mathrm{row}}(\sigma),\psi\bigr)
\right)\\
&-
\mathrm{mean}_{\mathcal D}\!\left(
\psi\mapsto
\log \kappa_{\mathcal X}(\psi)
\right).
\end{aligned}
$$
The infimum is taken over the finite index set $\{0,\dots,D_{\mathrm{rows}}-1\}$, and the logarithms are defined because $\kappa_{\mathcal X}(\psi)>0$ for every embedding $\psi:L\to\mathbb C$.
