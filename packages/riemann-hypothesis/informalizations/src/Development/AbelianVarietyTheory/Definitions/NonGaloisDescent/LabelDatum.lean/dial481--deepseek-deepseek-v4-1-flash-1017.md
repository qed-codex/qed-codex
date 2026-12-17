---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/LabelDatum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the finite-field general linear group setting used for Green-type character theory, cuspidal labels, and E-series compatibility. The central constructions are a normalized parabolic induction operator, its iterated product over packet components, cuspidal characters of general linear groups, label data built from a Teichmüller map and compatible primitive elements, the Green parametrization property for cuspidal characters, and a compatibility statement identifying an externally given E-series with the label E-series.

## 1. Finite-field groups and character-theoretic preliminaries

<!-- lean: GlobalTheory.GLq.Gn -->
<!-- lean: GlobalTheory.GLq.Mt -->
For any natural number $g$ and $n\ge 0$, set

$$
G_n=\mathrm{GL}_n(\mathbb Z/g\mathbb Z),\qquad M_n=\mathrm{Mat}_n(\mathbb Z/g\mathbb Z).
$$

Throughout Sections 2–8, unless noted otherwise (in particular in the definition of $J'_{N,k}(\psi)$ below, which requires only $g\neq 0$), we fix a prime $q$ and work over the finite field $F=\mathbb F_q=\mathbb Z/q\mathbb Z$, writing $G_n=\mathrm{GL}_n(F)$ and $M_n=\mathrm{Mat}_n(F)$ for the finite general linear group and the full matrix algebra over $F$.

<!-- lean: GlobalTheory.GLq.IsClass -->
For a group $H$, a function $\chi:H\to\mathbb C$ is a **class function** if

$$
\chi(yxy^{-1})=\chi(x)
$$

for all $x,y\in H$.

<!-- lean: GlobalTheory.GLq.IsChar -->
It is a **character** if it is the character of some finite-dimensional complex representation of $H$.

<!-- lean: GlobalTheory.GLq.IsIrr -->
It is an **irreducible character** if it is the character of some simple finite-dimensional complex representation of $H$.

<!-- lean: GlobalTheory.GLq.ip -->
For a finite group $H$, define the normalized bilinear pairing of complex-valued functions $\alpha,\beta$ on $H$ by

$$
\langle \alpha,\beta\rangle_H
=
\frac{1}{|H|}\sum_{x\in H}\alpha(x)\beta(x^{-1}).
$$

This is the character pairing used in the module; it is bilinear, with the inverse appearing in the second variable.

<!-- lean: GlobalTheory.GLq.tr -->
For $a=\sum_{x\in H}a_x x\in\mathbb C[H]$, define the evaluation pairing with a function $\chi:H\to\mathbb C$ by

$$
\operatorname{ev}_\chi(a)=\sum_{x\in H}a_x\chi(x).
$$

<!-- lean: GlobalTheory.GLq.zOf -->
For a function $\chi:H\to\mathbb C$, define the group-algebra element

$$
z(\chi)=\frac{\chi(1)}{|H|}\sum_{x\in H}\chi(x^{-1})\,x\in\mathbb C[H].
$$

This is the standard central element attached to $\chi$ in the character theory of finite groups.

## 2. Truncations, parabolic matrices, and induction operators

<!-- lean: GlobalTheory.GLq.tl -->
For $M=(M_{ij})\in M_n$ and integers $a,b\ge 0$, define the top-left truncation $\operatorname{TL}_a(M)\in M_a$ by

$$
(\operatorname{TL}_a(M))_{ij}=M_{ij},
$$

where an entry outside the ambient $n\times n$ matrix is interpreted as $0$.

<!-- lean: GlobalTheory.GLq.br -->
Define the offset block $\operatorname{BR}_{a,b}(M)\in M_b$ by

$$
(\operatorname{BR}_{a,b}(M))_{ij}=M_{a+i,a+j},
$$

again interpreting out-of-range entries as $0$.

<!-- lean: GlobalTheory.GLq.InPar -->
Say that $M\in M_n$ satisfies the parabolic condition $\operatorname{InPar}_a(M)$ if

$$
M_{ij}=0\qquad\text{whenever }j<a\le i.
$$

Equivalently, the lower-left block of size $(n-a)\times a$ vanishes, so $M$ is upper block triangular with respect to the decomposition $a+(n-a)$. Let

$$
\mathcal P_{a,n}=\{g\in G_n:\operatorname{InPar}_a(g)\}
$$

be the corresponding parabolic subgroup of $G_n$.

<!-- lean: GlobalTheory.GLq.toG -->
For a matrix $M\in M_n$, let $\iota_n(M)\in G_n$ be the unit of $M$ if $M$ is invertible, and the identity element otherwise. Thus $\iota_n$ extracts the invertible matrix when possible and is used only as a convenient total function on matrices.

<!-- lean: GlobalTheory.GLq.hcT -->
For integers $a,b,n\ge 0$ and a function $\Phi:G_a\times G_b\to\mathbb C$, define

$$
\mathcal T^{(n)}_{a,b}(\Phi)(x)
=
\frac{1}{|\mathcal P_{a,n}|}
\sum_{w\in G_n}
\mathbf 1_{\mathcal P_{a,n}}(w^{-1}xw)\,
\Phi\!\left(
\iota_a(\operatorname{TL}_a(w^{-1}xw)),
\iota_b(\operatorname{BR}_{a,b}(w^{-1}xw))
\right),
$$

where $\mathbf 1_{\mathcal P_{a,n}}$ is the indicator of the parabolic condition. This is the basic normalized averaging operator over conjugates lying in the parabolic subgroup.

<!-- lean: GlobalTheory.GLq.hc -->
If $\alpha:G_a\to\mathbb C$ and $\beta:G_b\to\mathbb C$, define the parabolic product

$$
\mathcal H^{(n)}_{a,b}(\alpha,\beta)
=
\mathcal T^{(n)}_{a,b}\bigl((u,v)\mapsto \alpha(u)\beta(v)\bigr).
$$

Thus $\mathcal H^{(n)}_{a,b}(\alpha,\beta)$ is a function on $G_n$ obtained by averaging the product of $\alpha$ on the top-left $a$-block and $\beta$ on the offset $b$-block over parabolic conjugates.

<!-- lean: GlobalTheory.GLq.res -->
For a function $\chi:G_n\to\mathbb C$, define the normalized parabolic restriction

$$
\operatorname{Res}^{(n)}_{a,b}(\chi)(h_1,h_2)
=
q^{-ab}
\sum_{x\in G_n}
\mathbf 1_{\{\operatorname{InPar}_a(x),\ \operatorname{TL}_a(x)=h_1,\ \operatorname{BR}_{a,b}(x)=h_2\}}
\,\chi(x),
$$

where $h_1\in G_a$ and $h_2\in G_b$, and the equalities are read after identifying group elements with their matrices. This is the normalized average of $\chi$ over the unipotent radical of the parabolic subgroup when $a+b=n$.

## 3. Packet components and iterated parabolic products

<!-- lean: GlobalTheory.GLq.Pc -->
A **packet component** for $q$ is a pair

$$
(d,\alpha)
$$

with $d\ge 0$ and $\alpha:G_d\to\mathbb C$. The collection of all packet components is the disjoint union

$$
\mathfrak P_q=\bigsqcup_{d\ge 0}\operatorname{Fun}(G_d,\mathbb C).
$$

<!-- lean: GlobalTheory.GLq.degL -->
For a finite list $\Lambda=((d_1,\alpha_1),\dots,(d_r,\alpha_r))$ of packet components, define its total degree

$$
\deg(\Lambda)=\sum_{i=1}^r d_i,
$$

with the empty sum equal to $0$.

<!-- lean: GlobalTheory.GLq.hcL -->
Define the iterated parabolic product

$$
\operatorname{Prod}^{(n)}_{\Lambda}:G_n\to\mathbb C
$$

recursively as follows. For the empty list,

$$
\operatorname{Prod}^{(n)}_{\varnothing}(x)=1
$$

for all $n\ge0$ and $x\in G_n$. If $\Lambda$ is the list whose first packet component is $(d,\alpha)$ and whose tail is $\Lambda'$, and if $e=\deg(\Lambda')$, then

$$
\operatorname{Prod}^{(n)}_{(d,\alpha)::\Lambda'}(x)
=
\mathcal H^{(n)}_{d,e}\!\left(\alpha,\operatorname{Prod}^{(e)}_{\Lambda'}\right)(x).
$$

Equivalently, the empty list gives the constant function $1$, and adjoining a packet component $(d,\alpha)$ to a tail $\Lambda'$ applies the parabolic product against the already constructed product of the tail, evaluated on $G_e$ with $e=\deg(\Lambda')$.

The two immediate recursion identities are:
<!-- lean: GlobalTheory.GLq.hcL_nil -->

$$
\operatorname{Prod}^{(n)}_{\varnothing}(x)=1
$$

for all $n$ and $x\in G_n$,
<!-- lean: GlobalTheory.GLq.hcL_cons -->
and

$$
\operatorname{Prod}^{(n)}_{(d,\alpha)::\Lambda'}(x)
=
\mathcal H^{(n)}_{d,\deg(\Lambda')}
\!\left(\alpha,\operatorname{Prod}^{(\deg(\Lambda'))}_{\Lambda'}\right)(x).
$$

## 4. Cuspidal characters

<!-- lean: GlobalTheory.GLq.IsCusp -->
For $d\ge 0$, a function $\chi:G_d\to\mathbb C$ is **cuspidal** if:
1. $d>0$;
2. $\chi$ is an irreducible character;
3. for every integer $a$ with $0<a<d$,

$$
\operatorname{Res}^{(d)}_{a,d-a}(\chi)(1,1)=0,
$$

where $1$ denotes the identity element of the relevant general linear group.

Thus cuspidality is expressed by the vanishing of the normalized parabolic restriction at the identity pair for every proper parabolic subgroup of type $a+(d-a)$.

## 5. Whittaker averages and related matrix constructions

Let

$$
U_n\subset G_n
$$

be the group of upper unitriangular matrices: matrices with ones on the diagonal and zeros below the diagonal. For $u\in U_n$, let

$$
\sigma(u)=\sum_{i=0}^{n-2}u_{i,i+1}\in F
$$

be the sum of its superdiagonal entries.

For an additive character $\psi:F\to\mathbb C^\times$, define the group-algebra element

$$
E_n(\psi)
=
\frac{1}{|U_n|}
\sum_{u\in U_n}\psi(\sigma(u))^{-1}\,u
\in\mathbb C[G_n].
$$

This is the normalized average over the unipotent upper-triangular group with coefficients given by the inverse of the additive character evaluated on the superdiagonal sum.

<!-- lean: GlobalTheory.GLq.wh -->
Define the Whittaker functional on functions $\chi:G_n\to\mathbb C$ by

$$
W^{(n)}_{\psi}(\chi)=\operatorname{ev}_\chi(E_n(\psi)).
$$

Equivalently,

$$
W^{(n)}_{\psi}(\chi)
=
\frac{1}{|U_n|}
\sum_{u\in U_n}\psi(\sigma(u))^{-1}\chi(u).
$$

<!-- lean: GlobalTheory.GLq.der -->
For arbitrary natural numbers $m,n\ge 0$ (using truncated natural-number subtraction $n-m$) and $\chi:G_n\to\mathbb C$, define

$$
(\partial_{\psi,m}\chi)(h)
=
W^{(n-m)}_{\psi}\!\left(
\operatorname{Res}^{(n)}_{m,n-m}(\chi)(h,\cdot)
\right),
\qquad h\in G_m.
$$

Thus $\partial_{\psi,m}\chi$ is a function on $G_m$ obtained by first restricting $\chi$ parabolically and then applying the Whittaker functional on the complementary block.

<!-- lean: GlobalTheory.GLq.gg -->
Define the conjugacy average

$$
\Gamma^{(n)}_{\psi}(x)
=
\frac{1}{|U_n|}
\sum_{w\in G_n}
\mathbf 1_{\{w^{-1}xw\in U_n\}}
\,
\psi\!\left(
\sum_{i=0}^{n-2}(w^{-1}xw)_{i,i+1}
\right),
\qquad x\in G_n.
$$

This is the normalized average over conjugates of $x$ that lie in the upper unitriangular group, weighted by the additive character of the superdiagonal sum.

<!-- lean: GlobalTheory.GLq.eJ' -->
More generally, for any nonzero natural number $g$, any $N,k\ge 0$, and an additive character $\psi:\mathbb Z/g\mathbb Z\to\mathbb C^\times$, let

$$
U_{N,k}
=
\left\{
u\in U_N(\mathbb Z/g\mathbb Z) :
u_{a,k}=0\text{ for every }a<k
\right\},
$$

where out-of-range entries are read as $0$. This is the upper unitriangular group over $\mathbb Z/g\mathbb Z$ with the additional vanishing conditions in column $k$ above row $k$. Define

$$
J'_{N,k}(\psi)
=
\frac{1}{|U_{N,k}|}
\sum_{u\in U_{N,k}}
\psi(\sigma(u))^{-1}\,u
\in\mathbb C[\mathrm{GL}_N(\mathbb Z/g\mathbb Z)].
$$

This is the same unipotent average as $E_N(\psi)$, but restricted to $U_{N,k}$ and defined for any nonzero modulus $g$.

## 6. Label data

<!-- lean: GlobalTheory.GLq.LabelDatum -->
Let $\overline F=\overline{\mathbb F}_q$ be an algebraic closure of $F$. A **label datum** $\mathcal L$ for $q$ consists of a multiplicative map
<!-- lean: GlobalTheory.GLq.LabelDatum.teich -->

$$
\tau_{\mathcal L}:\overline F\to\mathbb C
$$

<!-- lean: GlobalTheory.GLq.LabelDatum.gen -->
and a sequence

$$
\gamma_d\in\overline F\qquad(d\ge 0)
$$

satisfying the following conditions.

<!-- lean: GlobalTheory.GLq.LabelDatum.teich_inj -->
1. The map $\tau_{\mathcal L}$ is injective on nonzero elements: if $x,y\in\overline F\setminus\{0\}$ and $\tau_{\mathcal L}(x)=\tau_{\mathcal L}(y)$, then $x=y$.

<!-- lean: GlobalTheory.GLq.LabelDatum.gen_order -->
2. For every $d>0$,

$$
\operatorname{ord}(\gamma_d)=q^d-1,
$$

where the order is taken in the multiplicative group $\overline F^\times$.

<!-- lean: GlobalTheory.GLq.LabelDatum.gen_norm -->
3. For all $d,e>0$,

$$
\gamma_{de}^{(q^{de}-1)/(q^d-1)}=\gamma_d.
$$

This exponent is an integer because $q^d-1$ divides $q^{de}-1$.

The map $\tau_{\mathcal L}$ is the Teichmüller map of the label datum, and the elements $\gamma_d$ are compatible primitive elements of orders $q^d-1$. The injectivity property says that equality of Teichmüller images of nonzero elements forces equality of the elements. The order and compatibility properties are:

$$
\operatorname{ord}(\gamma_d)=q^d-1\quad(d>0),
$$

and

$$
\gamma_{de}^{(q^{de}-1)/(q^d-1)}=\gamma_d\quad(d,e>0).
$$

<!-- lean: GlobalTheory.GLq.thetaOf -->
For $d\ge0$ and $x,z\in\overline F$, define the theta factor

$$
\Theta_{\mathcal L,d}(x,z)
$$

as follows. If $z$ lies in the cyclic submonoid generated by $\gamma_d$, choose a natural number $n$ with $z=\gamma_d^n$ and set

$$
\Theta_{\mathcal L,d}(x,z)=\tau_{\mathcal L}(x)^n.
$$

If $z$ is not in that cyclic submonoid, set

$$
\Theta_{\mathcal L,d}(x,z)=0.
$$

The formal definition uses a chosen exponent in the first case.

## 7. Prime labels, cuspidal labels, and HasLabel

For a polynomial $P\in F[X]$, let $\operatorname{Roots}(P)$ denote the multiset of its roots in $\overline F$, obtained by mapping coefficients from $F$ to $\overline F$.

<!-- lean: GlobalTheory.GLq.IsPrimeLab -->
A polynomial $P\in F[X]$ is a **prime label of degree $d$** if:
1. $P$ is monic;
2. $P$ is irreducible over $F$;
3. the constant coefficient of $P$ is nonzero;
4. $\deg P=d$.

<!-- lean: GlobalTheory.GLq.IsCuspOf -->
Let $\mathcal L$ be a label datum for $q$. For a prime label $P$ of degree $d$ and a function $\chi:G_d\to\mathbb C$, say that $\chi$ is **cuspidal of label $P$** if:
1. $P$ is a prime label of degree $d$;
2. $\chi$ is cuspidal;
3. for every root $\rho\in\operatorname{Roots}(P)$, every $y\in G_d$ whose characteristic polynomial $c_y(T)$ is irreducible over $F$, and every root $\zeta\in\operatorname{Roots}(c_y)$, one has

$$
\chi(y)
=
(-1)^{d-1}
\sum_{i=0}^{d-1}
\Theta_{\mathcal L,d}\!\left(\rho,\zeta^{q^i}\right).
$$

This is the character formula attached to the label $P$.

<!-- lean: GlobalTheory.GLq.HasLabel -->
Let $\chi:G_n\to\mathbb C$ and $f\in F[X]$. Say that $\chi$ **has label $f$** if there exists a finite list

$$
\mathcal Q=\bigl((P_1,(d_1,\alpha_1)),\dots,(P_r,(d_r,\alpha_r))\bigr)
$$

of pairs consisting of a polynomial and a packet component such that:
1. for each $j$, the packet component $\alpha_j:G_{d_j}\to\mathbb C$ is cuspidal of label $P_j$;
2. $\displaystyle \sum_{j=1}^r d_j=n$;
3. $\displaystyle f=\prod_{j=1}^r P_j$;
4. the pairing

$$
\left\langle
\chi,\,
\operatorname{Prod}^{(n)}_{((d_1,\alpha_1),\dots,(d_r,\alpha_r))}
\right\rangle_{G_n}
$$

is nonzero.

<!-- lean: GlobalTheory.GLq.eSerC -->
For a label datum $\mathcal L$, $n\ge0$, and $f\in F[X]$, define the label E-series

$$
\mathcal E_{\mathcal L,n,f}
=
\sum_{\substack{\chi:G_n\to\mathbb C\\ \chi\text{ irreducible}\\ \chi\text{ has label }f}}
z(\chi)
\in\mathbb C[G_n].
$$

This is the finite sum of the central elements $z(\chi)$ over all irreducible characters of $G_n$ having label $f$.

<!-- lean: GlobalTheory.GLq.wtC -->
For $A\in\mathbb C[G_n]$, let $A_1$ denote its coefficient at the identity element of $G_n$. Define the weight

$$
\operatorname{wt}_{\mathcal L,n,f}(A)
=
\frac{\operatorname{Re}\bigl((A\,\mathcal E_{\mathcal L,n,f})_1\bigr)}
{\operatorname{Re}(A_1)}
\in\mathbb R.
$$

Thus the weight is the real quotient of the identity coefficients after multiplication by the label E-series.

## 8. The Green parametrization property and the E-series tie

<!-- lean: GlobalTheory.GLq.Green -->
The **Green property** is the following assertion. For every prime $q$, every label datum $\mathcal L$ for $q$, and every $d>0$, there exists a map

$$
\tau:F[X]\to \operatorname{Fun}(G_d,\mathbb C)
$$

such that:
1. for every prime label $P$ of degree $d$, the function $\tau(P):G_d\to\mathbb C$ is cuspidal of label $P$, and

$$
\tau(P)(1)=\prod_{i=1}^{d-1}(q^i-1);
$$

2. if $P,P'$ are prime labels of degree $d$ and $\tau(P)=\tau(P')$, then $P=P'$;
3. every cuspidal function $\chi:G_d\to\mathbb C$ is equal to $\tau(P)$ for some prime label $P$ of degree $d$.

Thus the Green property asserts that prime labels of degree $d$ parametrize the cuspidal irreducible characters of $G_d$, with the expected identity value, injectively and surjectively.

<!-- lean: GlobalTheory.GLq.ESerTie -->
Finally, consider an arithmetic datum $D$ supplying a rank $r$, two primes $q_0,q_1$, Teichmüller characters $\tau_k$ on $\overline{\mathbb F}_{q_k}$, and E-series

$$
E_k(f)\in\mathbb C[\mathrm{GL}_r(\mathbb F_{q_k})]
$$

for $k=0,1$ and polynomials $f\in\mathbb F_{q_k}[X]$. The **E-series tie property** for $D$ asserts that for each $k=0,1$, there exists a label datum $\mathcal L_k$ for $q_k$ such that:
1. the Teichmüller map of $\mathcal L_k$ equals $\tau_k$;
2. for every polynomial $f\in\mathbb F_{q_k}[X]$,

$$
E_k(f)=\mathcal E_{\mathcal L_k,r,f},
$$

where the right-hand side is the label E-series at level $r$ attached to $\mathcal L_k$.

This is the compatibility statement between the externally defined E-series and the E-series constructed from label data.
