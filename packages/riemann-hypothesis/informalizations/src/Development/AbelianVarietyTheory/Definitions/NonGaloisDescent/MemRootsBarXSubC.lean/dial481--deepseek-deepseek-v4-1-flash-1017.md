---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/MemRootsBarXSubC.lean"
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

The module constructs a canonical Teichmüller-type label datum for the general linear groups over a finite field, starting from the integral closure of $\mathbb Z$ in $\mathbb C$ and a chosen reduction map modulo a prime $p$. The central idea is that every nonzero element of an algebraic closure of $\mathbb F_p$ lies in a finite subfield and therefore satisfies $x^{p^d-1}=1$ for some positive $d$. Such an element can be lifted uniquely to a complex root of unity inside the algebraic integers, because a primitive root of unity in the residue field has a primitive complex root of unity as a lift. This gives an injective multiplicative Teichmüller map from the algebraic closure to $\mathbb C$, hence a label datum.

The main results are: for every prime $p$ there exists a label datum; its theta functions behave correctly under powers and norm-compatible changes of level; products of cusp labels have the expected monic, degree, and nonzero-constant properties; and under the Green hypothesis, a cusp character determines its polynomial label uniquely. The module also records several basic facts about matrix truncation, unit parts, character convolution, and trivial cusps.

## Notation and ambient objects

Fix a prime $p$. Let $\mathbb F_p$ be the field with $p$ elements, and let $\overline{\mathbb F}_p$ be an algebraic closure. Let
\[
\mathcal O=\operatorname{integralClosure}_{\mathbb Z}(\mathbb C)
\]
be the ring of algebraic integers, i.e. the integral closure of $\mathbb Z$ in $\mathbb C$. For $d\in\mathbb N$ put
\[
N_d=p^d-1.
\]
Thus $N_0=0$ and $N_d>0$ for $d>0$.

For $n>0$, let $\zeta_n=\exp(2\pi i/n)$; for $n=0$ use the convention $\zeta_0=1$. We regard $\zeta_n$ as an element of $\mathcal O$. Also write $\bar\zeta_n=\rho(\zeta_n)$ for the image of $\zeta_n$ under the reduction map $\rho$ constructed below.

## The reduction map and roots of unity

The module first proves that there is a ring homomorphism
\[
\rho:\mathcal O\longrightarrow \overline{\mathbb F}_p.
\]
The construction is as follows. Since $\mathcal O$ is integral over $\mathbb Z$, one may choose a maximal ideal $\mathfrak m$ of $\mathcal O$ lying over the prime ideal $(p)\subset\mathbb Z$. The quotient $\mathcal O/\mathfrak m$ is a field of characteristic $p$, and because $\mathcal O$ is integral over $\mathbb Z$, this quotient is algebraic over $\mathbb F_p$. It therefore embeds into the algebraic closure $\overline{\mathbb F}_p$. Composing the quotient map with this embedding gives $\rho$. The map is not canonical; the module fixes one choice of $\rho$ for each prime $p$.

For $d>0$, $N_d=p^d-1$ is positive. Moreover, its image in $\overline{\mathbb F}_p$ is nonzero: if $N_d$ vanished in characteristic $p$, then $p$ would divide $p^d-1$, which is impossible. These two facts use the primality of $p$.

For every $n\in\mathbb N$, the complex number $\zeta_n=\exp(2\pi i/n)$ is integral over $\mathbb Z$. For $n>0$ this is because $\zeta_n$ is a root of $X^n-1$; for $n=0$ the convention gives $\zeta_0=1$. Thus $\zeta_n$ defines an element of $\mathcal O$. For $n>0$, this element is a primitive $n$-th root of unity in $\mathcal O$.

Now fix $d>0$. The element
\[
\bar\zeta_{N_d}=\rho(\zeta_{N_d})\in\overline{\mathbb F}_p
\]
is a primitive $N_d$-th root of unity. The proof uses that $X^{N_d}-1$ is separable over $\overline{\mathbb F}_p$, since $N_d$ is nonzero in characteristic $p$. The roots of $X^{N_d}-1$ in $\mathcal O$ reduce injectively into the roots in $\overline{\mathbb F}_p$; if a smaller power of $\bar\zeta_{N_d}$ were $1$, then two distinct roots in $\mathcal O$ would reduce to the same root in $\overline{\mathbb F}_p$, contradicting separability. Hence the order of $\bar\zeta_{N_d}$ is exactly $N_d$.

The complex roots of unity satisfy the usual compatibility
\[
\zeta_n^{\,n/m}=\zeta_m
\]
whenever $n>0$ and $m\mid n$. In terms of the elements of $\mathcal O$, this is the identity $\zeta_n^{n/m}=\zeta_m$. Also, for all $d,e\in\mathbb N$,
\[
N_d\mid N_{de}.
\]
Indeed, $N_d=p^d-1$. For $e>0$, the geometric-sum identity gives
\[
p^d-1\mid (p^d)^e-1=p^{de}-1=N_{de}.
\]
For $e=0$, we have $N_{de}=N_0=0$, and $N_d\mid 0$ holds because $0=N_d\cdot 0$.

## Lifting elements of the algebraic closure

Define the lifting relation $\operatorname{Lift}_p(x,\omega)$ for $x\in\overline{\mathbb F}_p$ and $\omega\in\mathcal O$ by requiring that there exists $d>0$ such that
\[
\omega^{N_d}=1
\qquad\text{and}\qquad
\rho(\omega)=x.
\]
Thus $\omega$ is a finite-order root of unity in $\mathcal O$ whose reduction is $x$.

Lifts are unique. If $\operatorname{Lift}_p(x,\omega)$ and $\operatorname{Lift}_p(x,\omega')$ hold, then $\omega=\omega'$. To see this, choose levels $d$ and $d'$ for the two lifts and pass to the common level $D=dd'$. By the divisibility $N_d\mid N_D$ and $N_{d'}\mid N_D$, both $\omega$ and $\omega'$ are $N_D$-th roots of unity. Since $\zeta_{N_D}$ is primitive of order $N_D$ in $\mathcal O$, we may write $\omega=\zeta_{N_D}^{\,i}$ and $\omega'=\zeta_{N_D}^{\,j}$. Their reductions are equal, so $\bar\zeta_{N_D}^{\,i}=\bar\zeta_{N_D}^{\,j}$. Since $\bar\zeta_{N_D}$ is primitive of order $N_D$, we get $i\equiv j\pmod{N_D}$, hence $\omega=\omega'$. This uses $p$ prime and $D>0$, so that $N_D>0$ and both $\zeta_{N_D}$ and $\bar\zeta_{N_D}$ are primitive roots of order $N_D$.

Every nonzero $x\in\overline{\mathbb F}_p$ admits a level: there exists $d>0$ such that
\[
x^{N_d}=1.
\]
Indeed, $K=\mathbb F_p(x)$ is a finite field because $x$ is algebraic over $\mathbb F_p$. If $d=[K:\mathbb F_p]$, then $K^\times$ has order $p^d-1=N_d$, so $x^{N_d}=1$ by Lagrange's theorem. The hypothesis $x\neq 0$ is exactly what places $x$ in $K^\times$.

Consequently every nonzero $x$ has a lift. Choose $d>0$ with $x^{N_d}=1$. Since $\bar\zeta_{N_d}$ is primitive of order $N_d$, the element $x$ is a power $\bar\zeta_{N_d}^{\,i}$. Then $\zeta_{N_d}^{\,i}\in\mathcal O$ is an $N_d$-th root of unity reducing to $x$. Thus $\operatorname{Lift}_p(x,\zeta_{N_d}^{\,i})$ holds.

The lifting relation is multiplicative: if $\operatorname{Lift}_p(x,\omega)$ and $\operatorname{Lift}_p(y,\omega')$ hold, then $\operatorname{Lift}_p(xy,\omega\omega')$ holds. If $d,d'$ are the corresponding levels, the common level $dd'$ works because $N_d\mid N_{dd'}$ and $N_{d'}\mid N_{dd'}$, so both powers become $1$ at level $dd'$; the reduction of the product is $xy$.

Using choice, define a function $\operatorname{lift}_p:\overline{\mathbb F}_p\to\mathcal O$ by setting $\operatorname{lift}_p(x)$ equal to a chosen lift of $x$ when $x\neq 0$, and setting $\operatorname{lift}_p(0)=0$. For every $x\neq 0$, the element $\operatorname{lift}_p(x)$ is a lift of $x$. Also $\operatorname{lift}_p(0)=0$.

Now define
\[
\tau_p:\overline{\mathbb F}_p\longrightarrow\mathbb C,
\qquad
\tau_p(x)=\operatorname{lift}_p(x)\quad\text{viewed in }\mathbb C.
\]
This is a monoid homomorphism for the multiplicative monoids. The identity is preserved because $\operatorname{lift}_p(1)=1$: both $1$ and $\operatorname{lift}_p(1)$ are lifts of $1$, so uniqueness applies. Multiplicativity follows by splitting into the cases where one factor is zero; if both are nonzero, uniqueness of lifts and multiplicativity of the lifting relation give $\operatorname{lift}_p(xy)=\operatorname{lift}_p(x)\operatorname{lift}_p(y)$. On nonzero elements, $\tau_p$ is injective: if $x,y\neq 0$ and $\tau_p(x)=\tau_p(y)$, then $\operatorname{lift}_p(x)=\operatorname{lift}_p(y)$ inside $\mathcal O$ because $\mathcal O\hookrightarrow\mathbb C$ is injective; reducing modulo $\rho$ gives $x=y$.

## Label data

A label datum over $p$ consists of a monoid homomorphism
\[
t_{\mathcal L}:\overline{\mathbb F}_p\to\mathbb C
\]
which is injective on nonzero elements, together with elements $b_d\in\overline{\mathbb F}_p$ for $d\ge 1$ such that
\[
\operatorname{order}(b_d)=N_d
\]
and
\[
b_{de}^{\,N_{de}/N_d}=b_d
\]
whenever $d,e>0$.

Given any monoid homomorphism $s:\overline{\mathbb F}_p\to\mathbb C$ which is injective on nonzero elements, one obtains a label datum by setting $t_{\mathcal L}=s$ and
\[
b_d=\rho(\zeta_{N_d}).
\]
The order condition follows from the primitivity of $\bar\zeta_{N_d}$. The norm-compatibility condition follows from the identity $\zeta_{N_{de}}^{\,N_{de}/N_d}=\zeta_{N_d}$ and the divisibility $N_d\mid N_{de}$. Applying this construction to $s=\tau_p$ and the injectivity proved above gives a canonical label datum for every prime $p$. In particular, the class of label data over $\mathbb F_p$ is nonempty.

## Theta functions

For a label datum $\mathcal L$ and level $d$, the theta function $\Theta_{\mathcal L}(d,x,z)$ is defined by choosing (via classical choice) an exponent $n\in\mathbb N$ with $z=b_d^{\,n}$ whenever one exists and setting
\[
\Theta_{\mathcal L}(d,x,z)=t_{\mathcal L}(x)^{n}
\]
for that chosen $n$, and setting $\Theta_{\mathcal L}(d,x,z)=0$ otherwise. For $d>0$, the order of $b_d$ is $N_d$, so any two exponents for the same $z$ differ by a multiple of $N_d$; consequently, whenever $x^{N_d}=1$ (which implies $t_{\mathcal L}(x)^{N_d}=1$), the value $t_{\mathcal L}(x)^n$ is independent of the chosen exponent.

If $d>0$, $x^{N_d}=1$, and $n\in\mathbb N$, then
\[
\Theta_{\mathcal L}(d,x,b_d^{\,n})=t_{\mathcal L}(x)^n.
\]
Here the explicit hypothesis $x^{N_d}=1$ ensures that $t_{\mathcal L}(x)^{N_d}=1$, so the value does not depend on the chosen exponent. This is the power formula used below.

The theta functions are compatible with norm-compatible changes of level. If $d,e>0$, $x^{N_d}=1$, and $n\in\mathbb N$, then
\[
\Theta_{\mathcal L}(de,x,b_{de}^{\,n})
=
\Theta_{\mathcal L}\!\left(d,x,(b_{de}^{\,n})^{N_{de}/N_d}\right).
\]
Indeed, $x^{N_{de}}=1$ follows from $N_d\mid N_{de}$. The norm-compatibility condition gives
\[
b_{de}^{\,N_{de}/N_d}=b_d,
\]
and therefore
\[
(b_{de}^{\,n})^{N_{de}/N_d}=(b_d)^n.
\]
Applying the power formula at levels $de$ and $d$ gives the claim.

## Products of cusps and vanishing of the character sum

For a label datum $\mathcal L$, a polynomial $P\in\mathbb F_p[X]$, and a function $\chi:GL_d(\mathbb F_p)\to\mathbb C$, the predicate “$(P,\chi)$ is a cusp of label $\mathcal L$” means that:
- $P$ is a prime label of degree $d$ (monic, irreducible, of degree $d$, with $P(0)\ne 0$);
- $\chi$ is a cusp character ($d>0$, $\chi$ is irreducible, and its parabolic restriction $\operatorname{res}_{a,d-a}(\chi)(1,1)=0$ for all $0<a<d$, where $\operatorname{res}_{a,b}(\chi)(h_1,h_2)=p^{-ab}\sum_{x\in GL_d(\mathbb F_p):\,\operatorname{InPar}_a(x),\,\operatorname{tr}_a(x)=h_1,\,\operatorname{br}_{a,b}(x)=h_2}\chi(x)$, with $\operatorname{InPar}_a$, $\operatorname{tr}_a$, and $\operatorname{br}_{a,b}$ defined below); and
- for every root $x\in\overline{\mathbb F}_p$ of $P$, every $y\in GL_d(\mathbb F_p)$ whose characteristic polynomial is irreducible, and every root $z\in\overline{\mathbb F}_p$ of the characteristic polynomial of $y$,
\[
\chi(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\Theta_{\mathcal L}(d,x,z^{p^i}).
\]

If $Q$ is a finite list of pairs $(P_i,\chi_i)$, each a cusp of label $\mathcal L$, then the product
\[
\prod_i P_i
\]
is monic, has degree equal to the sum of the degrees recorded by the cusp data, and has nonzero constant coefficient. This follows by induction on the list. Each prime label is monic, has the prescribed degree, and has nonzero constant term. The product of monic polynomials is monic, degrees add, and a product of nonzero constant terms is nonzero.

For a finite group $H$ and functions $\alpha,\beta:H\to\mathbb C$, let $\langle\alpha,\beta\rangle_H=\frac{1}{|H|}\sum_{x\in H}\alpha(x)\beta(x^{-1})$. For $a,b,n\ge0$ and functions $\alpha:GL_a(\mathbb F_p)\to\mathbb C$, $\beta:GL_b(\mathbb F_p)\to\mathbb C$, the Harish-Chandra parabolic product $\operatorname{hc}(a,b,\alpha,\beta)(n):GL_n(\mathbb F_p)\to\mathbb C$ is defined by
\[
\operatorname{hc}(a,b,\alpha,\beta)(n)(x)=\frac{1}{|\mathcal P_{a,n}|}\sum_{\substack{w\in GL_n(\mathbb F_p)\\ \operatorname{InPar}_a(w^{-1}xw)}}\alpha\bigl(\operatorname{toG}(\operatorname{tr}_a(w^{-1}xw))\bigr)\,\beta\bigl(\operatorname{toG}(\operatorname{br}_{a,b}(w^{-1}xw))\bigr),
\]
where $\mathcal P_{a,n}=\{g\in GL_n(\mathbb F_p):\operatorname{InPar}_a(g)\}$, $\operatorname{InPar}_a(A)$ means $A_{ij}=0$ whenever $j<a\le i$, $\operatorname{tr}_a$ is upper-left $a\times a$ truncation, $\operatorname{br}_{a,b}$ is the offset lower-right $b\times b$ block starting at index $a$, and $\operatorname{toG}$ extracts the unit of an invertible matrix (or $1$ otherwise). For a list $R=((d_1,\alpha_1),\dots,(d_r,\alpha_r))$, the iterated convolution product $H_R(n,\cdot):GL_n(\mathbb F_p)\to\mathbb C$ is defined recursively by $H_\varnothing(n,\cdot)=1$ and $H_{(d,\alpha)::R'}(n,\cdot)=\operatorname{hc}(d,\deg(R'),\alpha,H_{R'}(\deg(R'),\cdot))(n)$, where $\deg(R')$ is the sum of the degrees in $R'$. A function $\chi:GL_n(\mathbb F_p)\to\mathbb C$ **satisfies the label condition for $\mathcal L$ and $f$** if there exists a list $Q=((P_1,(d_1,\alpha_1)),\dots,(P_r,(d_r,\alpha_r)))$ such that each $(P_i,\alpha_i)$ is a cusp of label $\mathcal L$, $\sum_i d_i=n$, $f=\prod_i P_i$, and $\langle\chi,H_{((d_1,\alpha_1),\dots,(d_r,\alpha_r))}(n,\cdot)\rangle_{GL_n(\mathbb F_p)}\ne0$.

The module also considers the formal character sum $E_{\mathcal L,n}(f)\in\mathbb C[GL_n(\mathbb F_p)]$ for a label datum $\mathcal L$, a level $n$, and a polynomial $f\in\mathbb F_p[X]$. It is the finite sum of central idempotents $z_\chi=\frac{\chi(1)}{|GL_n(\mathbb F_p)|}\sum_{x\in GL_n(\mathbb F_p)}\chi(x^{-1})x$ over irreducible characters $\chi$ satisfying the label condition for $\mathcal L$ and $f$. If $f$ is not monic, or its degree is not $n$, or its constant coefficient is zero, then
\[
E_{\mathcal L,n}(f)=0.
\]
Indeed, if a character with label $f$ existed, then $f$ would be a product of cusp polynomials whose degrees sum to $n$. The product theorem above would force $f$ to be monic of degree $n$ with nonzero constant term, contradicting the assumption. Hence the indexing set is empty and the sum is zero.

## Matrix and group facts

For a matrix $A\in M_m(\mathbb F_p)$, let $\operatorname{tr}_a(A)$ denote its truncation to the upper-left $a\times a$ block. Truncating a matrix to its own size does nothing: if $A\in M_m(\mathbb F_p)$, then $\operatorname{tr}_m(A)=A$.

The map sending a matrix to its unit part, when it is invertible, and to the identity otherwise, is denoted by `toG`. If $u\in GL_m(\mathbb F_p)$ is regarded as an invertible matrix, then $\operatorname{toG}(u)=u$.

The predicate $\operatorname{InPar}_a(A)$ means that $A$ is block upper triangular with respect to the cut at $a$: explicitly, $A_{ij}=0$ whenever $j<a\le i$. For a list $R$ of cusp data and a level $n$, the convolution product $H_R(n,\cdot)$ is defined recursively over the list via the Harish-Chandra convolution $\operatorname{hc}$.

Finally, for a class function $\alpha$ on $GL_m(\mathbb F_p)$, convolving $\alpha$ with the trivial function on $GL_0$ and evaluating at level $m$ returns $\alpha$:
\[
\operatorname{hc}(m,0,\alpha,\mathbf 1)(m)=\alpha.
\]
The proof uses that $\alpha$ is constant on conjugacy classes: the convolution averages $\alpha(y^{-1}xy)$ over all $y\in GL_m(\mathbb F_p)$, which equals $\alpha(x)$ because each conjugate has the same value. The normalization divides by the nonzero cardinality of $GL_m(\mathbb F_p)$.

For any finite group $G$, the constant function $1$ on $G$ is irreducible. It is the character of the trivial one-dimensional representation, which is simple.

## The trivial cusp and its label

For $a\in\mathbb F_p$, the polynomial $X-a$ has only the root $a$ in $\overline{\mathbb F}_p$. Thus if $z$ lies in the multiset of roots of $X-a$ over $\overline{\mathbb F}_p$, then $z$ is the image of $a$ under the canonical map $\mathbb F_p\to\overline{\mathbb F}_p$.

For any label datum $\mathcal L$ over $\mathbb F_p$, the pair consisting of $X-1$ and the trivial character on $GL_1(\mathbb F_p)$ is a cusp of label $\mathcal L$. The polynomial $X-1$ is a prime label of degree $1$; the trivial character is irreducible and satisfies the cusp condition vacuously at level $1$. For the theta formula, any root of $X-1$ is $1$. If $u\in GL_1(\mathbb F_p)$ and $z$ is a root of its characteristic polynomial, then $u\neq 0$ and $z=u$; hence $z^{p-1}=1$. Since the generator at level $1$ has order $p-1$, $z$ is a power of it, and the theta value at $x=1$ is $1$. The sign and the single-term sum give $1$.

Consequently, for any label datum $\mathcal L$, the trivial character on $GL_1(\mathbb F_p)$ has label $X-1$. The proof uses the list with the single cusp $(X-1,\mathbf 1)$. The product of the polynomial components is $X-1$, the degree sum is $1$, and the convolution product for this list is the trivial character by the full-convolution identity above. Its inner product with itself is $1$, hence nonzero, so the label condition is satisfied.

## Uniqueness of labels under the Green hypothesis

The Green hypothesis asserts the following. For every prime $p$, every label datum $\mathcal L$ over $\mathbb F_p$, and every $d>0$, there exists a map
\[
\tau:\mathbb F_p[X]\longrightarrow \{GL_d(\mathbb F_p)\to\mathbb C\}
\]
such that:

1. for every prime label $P$ of degree $d$, $\tau(P)$ is a cusp of label $P$, and
\[
\tau(P)(1)=\prod_{i=1}^{d-1}(p^i-1);
\]
2. $\tau$ is injective on prime labels of degree $d$;
3. every cusp character on $GL_d(\mathbb F_p)$ is equal to $\tau(P)$ for some prime label $P$ of degree $d$.

Assume the Green hypothesis. Let $\mathcal L$ be a label datum over $\mathbb F_p$, and fix $d>0$. Suppose that any two cusp characters on $GL_d(\mathbb F_p)$ which agree on every element whose characteristic polynomial is irreducible are equal. Then for any cusp character $\chi$ on $GL_d(\mathbb F_p)$ and any polynomials $P,P'\in\mathbb F_p[X]$, if both $(P,\chi)$ and $(P',\chi)$ are cusps of label $\mathcal L$, then $P=P'$.

The proof is as follows. Green's hypothesis gives the parametrization $\tau$ of cusp characters by prime labels of degree $d$. Both $\tau(P)$ and $\chi$ are cusp characters labeling $P$. To compare them, take any $y\in GL_d(\mathbb F_p)$ whose characteristic polynomial is irreducible. Choose a root $x$ of $P$ and a root $z$ of the characteristic polynomial of $y$. The theta formula for a cusp of label $P$ expresses $\chi(y)$ in terms of $\mathcal L$, $P$, $x$, and $z$, independently of the chosen cusp character. Hence $\tau(P)(y)=\chi(y)$ for every such $y$. By the stated uniqueness assumption for cusp characters, $\tau(P)=\chi$. Similarly, $\tau(P')=\chi$. Therefore $\tau(P)=\tau(P')$. Since $\tau$ is injective on prime labels, $P=P'$.
