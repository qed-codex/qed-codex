---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/HasExponentZeroIff.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the local Tate and Deligne epsilon-factor formalism used in local Langlands theory. The central objects are unit filtrations of a nonarchimedean local field, exponents and conductors of multiplicative characters, shell representatives and Tate epsilon factors, the matrix long element and corner embeddings used in pair epsilon identities, local Artin maps and their smoothness properties, local extension and induction of Weil–Deligne representations, and the axioms of a Deligne epsilon system. The main results are the uniqueness of the exponent of a multiplicative character, the characterization of exponent zero by unramifiedness, an explicit Tate epsilon factor for unramified characters, the basic properties of local Artin maps, self-induction of Weil–Deligne representations, and the additivity, character, and induction properties of Deligne epsilon systems.

## 1. Unit filtrations and Tate epsilon factors

Let $k$ be a nonarchimedean local field with multiplicative valuation $|\cdot|_k$, valuation ring $\{x:|x|_k\le 1\}$, a uniformizer $\varpi_k$, and residue field of cardinality $q_k$. Let $\nu_k:k^\times\to\mathbb Z$ be the normalized additive valuation.

<!-- lean: GlobalTheory.LocLanglands.unitFilt -->
**Definition 1 (Unit filtration).** For $a\in\mathbb N$, the $a$-th unit filtration subgroup is

$$
U_k(a)=\{x\in k^\times: |x|_k=1 \text{ and } |x-1|_k\le |\varpi_k|^a\}.
$$

<!-- lean: GlobalTheory.LocLanglands.HasExponent -->
**Definition 2 (Exponent of a multiplicative character).** Let $\chi:k^\times\to\mathbb C^\times$ be a multiplicative character. We say that $\chi$ has exponent $a\in\mathbb N$ if $\chi$ is trivial on $U_k(a)$, and for every $b<a$ there exists $x\in U_k(b)$ with $\chi(x)\ne 1$.

<!-- lean: GlobalTheory.LocLanglands.HasExponent.unique -->
**Theorem 3 (Uniqueness of the exponent).** If $\chi$ has exponent $a$ and also exponent $b$, then $a=b$.

*Proof.* If $a=b$ there is nothing to prove. Suppose $a<b$. Since $\chi$ has exponent $b$, its exactness condition says that for every $c<b$ there exists $x\in U_k(c)$ with $\chi(x)\ne 1$. Taking $c=a$, we obtain $x\in U_k(a)$ with $\chi(x)\ne 1$. But exponent $a$ says that $\chi$ is trivial on $U_k(a)$, a contradiction. If $b<a$, the same argument with the roles of $a$ and $b$ exchanged applies: exponent $a$ gives $x\in U_k(b)$ with $\chi(x)\ne 1$, while exponent $b$ makes $\chi$ trivial on $U_k(b)$. Hence $a=b$.

<!-- lean: GlobalTheory.LocLanglands.hasExponent_zero_iff -->
**Theorem 4 (Exponent zero and unramified characters).** A multiplicative character $\chi$ has exponent $0$ if and only if it is unramified, meaning that $\chi(x)=1$ for every $x\in k^\times$ with $|x|_k=1$.

*Proof.* The set $U_k(0)$ consists of all units: for a unit $x$, the element $x-1$ is integral, so by the nonarchimedean inequality $|x-1|_k\le 1$. Thus having exponent $0$ is exactly being trivial on all units. The exactness condition for exponent $0$ is vacuous because there is no natural number $b<0$.

<!-- lean: GlobalTheory.LocLanglands.IsShellReps -->
**Definition 5 (Shell representatives).** Let $c\in k^\times$, $a\in\mathbb N$, and let $S\subset k^\times$ be a finite set. The set $S$ represents the shell of level $a$ relative to $c$ if

$$
\nu_k(s)=\nu_k(c)-a\qquad(s\in S),
$$

and for every $y\in k^\times$ with $\nu_k(y)=\nu_k(c)-a$, there exists a unique $s\in k^\times$ such that $s\in S$ and

$$
|y-s|_k\le |c|_k.
$$

An additive character $\psi:k\to S^1$ has conductor $c\in k^\times$ if, for every $x\in k$,

$$
\bigl(\forall y\in k,\ |y|_k\le |x|_k\Rightarrow \psi(y)=1\bigr)
\iff |x|_k\le |c|_k.
$$

<!-- lean: GlobalTheory.LocLanglands.IsTateEps -->
**Definition 6 (Tate epsilon factor).** Let $\psi:k\to S^1$ be an additive character and $\chi:k^\times\to\mathbb C^\times$ a multiplicative character. A complex number $e$ is a Tate epsilon factor for the pair $(\psi,\chi)$, written $\operatorname{IsTateEps}(\psi,\chi,e)$, if there exist $c\in k^\times$, $a\in\mathbb N$, and a finite set $S\subset k^\times$ such that $c$ is a conductor of $\psi$, $\chi$ has exponent $a$, $S$ represents the shell of level $a$ relative to $c$, and

$$
e=q_k^{-a/2}\sum_{s\in S}\chi(s)^{-1}\psi(s).
$$

<!-- lean: GlobalTheory.LocLanglands.isTateEps_of_isUnram -->
**Theorem 7 (Tate epsilon for unramified characters).** Let $\psi$ have conductor $c\in k^\times$, and let $\chi$ be unramified. Then

$$
\operatorname{IsTateEps}\bigl(\psi,\chi,\chi(c)^{-1}\bigr).
$$

*Proof.* By Theorem 4, $\chi$ has exponent $0$. The singleton set $\{c\}$ represents the shell of level $0$ relative to $c$: if $\nu_k(y)=\nu_k(c)$, then $y/c$ is a unit, hence $y/c-1$ is integral, and therefore $|y-c|_k\le |c|_k$. Uniqueness is immediate because the set is a singleton. The conductor condition gives $\psi(c)=1$, since $|c|_k\le |c|_k$ forces $\psi$ to be trivial on the ball of radius $|c|_k$. The Tate formula with $a=0$ and $S=\{c\}$ therefore reduces to $\chi(c)^{-1}\psi(c)=\chi(c)^{-1}$.

## 2. Matrix constructions and pair epsilon factors

Let $R$ be a commutative ring and $n\ge 0$. Let $P_n(R)$ be the $n\times n$ anti-diagonal permutation matrix with entry $1$ in position $(i,j)$ exactly when $j$ is the reversal of $i$, and $0$ otherwise.

<!-- lean: GlobalTheory.LocLanglands.antidiag_mul_self -->
**Theorem 8 (The anti-diagonal matrix is an involution).** For every commutative ring $R$,

$$
P_n(R)^2=I_n.
$$

<!-- lean: GlobalTheory.LocLanglands.longElt -->
**Definition 9 (Long element).** The long element $\Theta_n(R)\in GL_n(R)$ is the invertible matrix $P_n(R)$. Its inverse is itself, because $P_n(R)^2=I_n$.

For $g\in GL_n(R)$, let $(g^{\mathrm T})^{-1}$ denote the inverse of the transpose of $g$.

<!-- lean: GlobalTheory.LocLanglands.tilde -->
**Definition 10 (Tilde operation).** For $g\in GL_n(R)$, define

$$
\tilde g=\Theta_n(R)\,(g^{\mathrm T})^{-1}.
$$

<!-- lean: GlobalTheory.LocLanglands.corner -->
**Definition 11 (Corner embedding).** For $g\in GL_m(R)$, define

$$
\operatorname{corner}(g)=\begin{pmatrix}g&0\\0&1\end{pmatrix}\in GL_{m+1}(R).
$$

Let $N_r\subset GL_r(k)$ denote the standard maximal unipotent subgroup of upper unitriangular matrices.

<!-- lean: GlobalTheory.LocLanglands.IsTestFun -->
**Definition 12 (Test function).** A function $f:GL_r(k)\to\mathbb C$ is a test function if:

1. $f(ug)=f(g)$ for every $u\in N_r$ and $g\in GL_r(k)$;
2. $f$ is locally constant;
3. there exists a compact set $C\subset GL_r(k)$ such that for every $g$ with $f(g)\ne 0$, there are $u\in N_r$ and $c\in C$ with $g=uc$.

<!-- lean: GlobalTheory.LocLanglands.IsInvIntegral -->
**Definition 13 (Right-invariant integral).** A complex-linear functional $T$ on the space of complex-valued functions on $GL_r(k)$ is right-invariant on test functions if, for every test function $f$ and every $x\in GL_r(k)$,

$$
T(g\mapsto f(gx))=T(f).
$$

Let $\pi$ be a complex representation of $GL_r(k)$ on a complex vector space $V$, and let $\tau$ be a complex representation of $GL_s(k)$ on a complex vector space $V'$. A multiplicative character $\omega:k^\times\to\mathbb C^\times$ is a central character of $\tau$ if $\tau(zI)=\omega(z)\operatorname{Id}_{V'}$ for all $z\in k^\times$. If $\psi:k\to S^1$ is an additive character, a linear functional $\ell:V\to\mathbb C$ is a Whittaker functional for $\pi$ with respect to $\psi$ if

$$
\ell(\pi(u)v)=\psi_{\mathrm{std}}(u)\ell(v)
$$

for every $u\in N_r$ and $v\in V$, where $\psi_{\mathrm{std}}(u)=\psi\bigl(\sum_{i=0}^{r-2}u_{i,i+1}\bigr)$ is the standard Whittaker character of $N_r$ obtained from the sum of its superdiagonal entries.

<!-- lean: GlobalTheory.LocLanglands.HasPairEps -->
**Definition 14 (Pair epsilon identity).** Let $\psi:k\to S^1$ be an additive character. Let $\pi$ be a complex representation of $GL_{m+1}(k)$ on $V$, let $\tau$ be a complex representation of $GL_m(k)$ on $V'$, and let $\eta\in\mathbb C$. The pair $(\pi,\tau)$ has pair epsilon factor $\eta$ if, for every central character $\omega$ of $\tau$, every Whittaker functional $\ell$ for $\pi$ with respect to $\psi$, every Whittaker functional $\ell'$ for $\tau$ with respect to $\psi^{-1}$, every right-invariant integral $T$, and all $s\in V$, $s'\in V'$,

$$
T\!\left(g\mapsto \ell\!\left(\pi(\widetilde{\operatorname{corner}(g)})s\right)\ell'(\tau(\tilde g)s')\right)
=
\omega(-1)^m\eta\,
T\!\left(g\mapsto \ell(\pi(\operatorname{corner}(g))s)\ell'(\tau(g)s')\right).
$$

<!-- lean: GlobalTheory.LocLanglands.isInvIntegral_zero -->
**Theorem 15 (The zero-size invariant integral).** When $m=0$, the group $GL_0(k)$ is trivial. The evaluation functional at the unique element of $GL_0(k)$ is right-invariant on test functions.

*Proof.* Every element of $GL_0(k)$ equals the identity, so the translated function $g\mapsto f(gx)$ is the same as $f$.

<!-- lean: GlobalTheory.LocLanglands.hasPairEps_zero_iff -->
**Theorem 16 (Pair epsilon in size zero).** Let $\psi$ be an additive character of $k$, let $\chi:k^\times\to\mathbb C^\times$ be a multiplicative character, and let $\eta\in\mathbb C$. Let $\pi$ be the one-dimensional determinant representation of $GL_1(k)$ on $\mathbb C$ given by $\pi(g)z=\chi(\det g)z$, and let $\tau$ be the trivial one-dimensional representation of $GL_0(k)$ on $\mathbb C$ given by $\tau(g)z=z$. Then the pair epsilon identity holds for $(\pi,\tau,\eta)$ if and only if $\eta=1$.

*Proof.* Since $GL_0(k)$ is trivial, every $g\in GL_0(k)$ equals $1$, and hence $\tilde g=1$. Also $\operatorname{corner}(1)=1$ and $\widetilde{\operatorname{corner}(1)}=1$. Thus the two test functions appearing in the defining identity of $\operatorname{HasPairEps}$ coincide. Applying the evaluation integral at $1$ to a test function whose value at $1$ is nonzero gives $1=\eta$. Conversely, if $\eta=1$, the two sides of the defining identity are equal.

## 3. Local Artin maps

Let $\Omega$ be a field, let $A\subset\Omega$ be a valuation subring, let $E$ be a number field with an embedding $E\to\Omega$, and assume that $\Omega$ is an algebraic closure of $E$. Let $w$ be a height-one place of the ring of integers of $E$, and let $h$ witness that $A$ lies over $w$, meaning that for every $x$ in the ring of integers of $E$, the valuation at $A$ of $x$ is less than $1$ exactly when $x$ belongs to $w$. Let $E_w$ be the completion at $w$. Let $G(E,\Omega)$ be the group of $E$-automorphisms of $\Omega$, and let $W_w\le G(E,\Omega)$ be the local Weil group of $A$ over $w$ (the subgroup of the decomposition group of $A$ in $G(E,\Omega)$ whose elements act on the residue field of $A$ as integer powers of the Frobenius automorphism). Let $\mathcal I_A\le G(E,\Omega)$ be the inertia subgroup at $A$, with natural inclusion $\iota:\mathcal I_A\to W_w$. Let $\nu_w$ be the normalized additive valuation on $E_w^\times$, and let $\deg:W_w\to\mathbb Z$ be the degree character (assigning to $\sigma\in W_w$ the integer exponent of Frobenius induced on the residue field of $A$).

Let $\mathbb I_E$ be the idele group of $E$, let $\mathrm{loc}_w:E_w^\times\to\mathbb I_E$ be the local idele embedding at $w$, and let $\mathrm{ab}:G(E,\Omega)\to G(E,\Omega)^{\mathrm{ab}}$ be the abelianization map. A global Artin map is a homomorphism $\mathrm{art}:\mathbb I_E\to G(E,\Omega)^{\mathrm{ab}}$ satisfying the standard global reciprocity axioms: it is an open quotient map, has the prescribed reciprocity kernel, and is compatible with local inertia and Frobenius data. A character of a topological group is smooth if its kernel is open. For a character of $W_w$, smoothness means that the set of inertia elements on which the character is trivial is open.

<!-- lean: GlobalTheory.LocLanglands.IsLocalArtin -->
**Definition 17 (Local Artin map).** A monoid homomorphism $\alpha:W_w\to E_w^\times$ is a local Artin map if:

1. $\alpha$ is surjective;
2. the map $\sigma\mapsto\alpha(\iota(\sigma))$ from $\mathcal I_A$ to $E_w^\times$ is continuous;
3. for every $\sigma\in W_w$,

$$
\nu_w(\alpha(\sigma))=-\deg(\sigma);
$$

4. every smooth character $\xi:W_w\to\mathbb C^\times$ factors as $\xi=\chi\circ\alpha$ for some smooth character $\chi:E_w^\times\to\mathbb C^\times$;
5. for every global Artin map $\mathrm{art}$ and every $\sigma\in W_w$,

$$
\mathrm{art}\bigl(\mathrm{loc}_w(\alpha(\sigma))\bigr)=\mathrm{ab}(\sigma).
$$

<!-- lean: GlobalTheory.LocLanglands.IsLocalArtin.surj -->
**Theorem 18 (Surjectivity).** If $\alpha$ is a local Artin map, then $\alpha:W_w\to E_w^\times$ is surjective.

<!-- lean: GlobalTheory.LocLanglands.IsLocalArtin.cont -->
**Theorem 19 (Continuity on inertia).** If $\alpha$ is a local Artin map, then the map

$$
\sigma\mapsto \alpha(\iota(\sigma))
$$

from $\mathcal I_A$ to $E_w^\times$ is continuous.

<!-- lean: GlobalTheory.LocLanglands.IsLocalArtin.ord_eq -->
**Theorem 20 (Valuation degree identity).** If $\alpha$ is a local Artin map, then for every $\sigma\in W_w$,

$$
\nu_w(\alpha(\sigma))=-\deg(\sigma).
$$

<!-- lean: GlobalTheory.LocLanglands.IsLocalArtin.factor -->
**Theorem 21 (Factorization of smooth characters).** If $\alpha$ is a local Artin map and $\xi:W_w\to\mathbb C^\times$ is a smooth character, then there exists a smooth character $\chi:E_w^\times\to\mathbb C^\times$ such that $\xi=\chi\circ\alpha$.

<!-- lean: GlobalTheory.LocLanglands.IsLocalArtin.glob -->
**Theorem 22 (Global compatibility).** If $\alpha$ is a local Artin map, then for every global Artin map $\mathrm{art}$ and every $\sigma\in W_w$,

$$
\mathrm{art}\bigl(\mathrm{loc}_w(\alpha(\sigma))\bigr)=\mathrm{ab}(\sigma).
$$

<!-- lean: GlobalTheory.LocLanglands.IsLocalArtin.smooth -->
**Theorem 23 (Smoothness of pulled-back characters).** If $\alpha$ is a local Artin map and $\chi:E_w^\times\to\mathbb C^\times$ is a smooth character, then $\chi\circ\alpha:W_w\to\mathbb C^\times$ is smooth.

*Proof.* Smoothness of $\chi$ means that its kernel is open. By Theorem 19, the map $\sigma\mapsto\alpha(\iota(\sigma))$ is continuous on the inertia subgroup. The kernel of $(\chi\circ\alpha)$ restricted to inertia is the preimage of the open kernel of $\chi$ under this continuous map, hence is open. Therefore $\chi\circ\alpha$ is smooth.

## 4. Local extension and induction

Let $K$ be a number field with an embedding $K\to\Omega$, let $L$ be a field with an embedding $\operatorname{alg}_{L\to\Omega}:L\to\Omega$, and let $v$ be a height-one place of $K$ with witness $h$ that $A$ lies over $v$. Let $W_h$ be the corresponding Weil group. A Weil–Deligne representation over $h$ is an isomorphism class of finite-dimensional complex Weil–Deligne representations of $W_h$ with nilpotent monodromy; it has a dimension and a direct sum.

<!-- lean: GlobalTheory.LocLanglands.IsLocalExt -->
**Definition 24 (Local extension condition).** The field $L$ is locally contained in the Weil group at $K$ if, for every $\sigma\in G(K,\Omega)$, there exists $\gamma\in W_h$ such that for every $x\in L$,

$$
\gamma(\operatorname{alg}_{L\to\Omega}(x))
=
\sigma(\operatorname{alg}_{L\to\Omega}(x)).
$$

We denote this condition by $\operatorname{IsLocalExt}(L,h)$.

For the induction relation we assume in addition that $K$ and $L$ are number fields embedded in $\Omega$ so that $\Omega$ is an algebraic closure of $K$ and of $L$, and that $L$ is a $K$-algebra. Let $v'$ be a height-one place of $L$ with witness $h'$ that $A$ lies over $v'$.

<!-- lean: GlobalTheory.LocLanglands.Induces -->
**Definition 25 (Induction of Weil–Deligne representations).** Let $K$ and $L$ be number fields embedded in $\Omega$ so that $\Omega$ is an algebraic closure of $K$ and of $L$, and let $L$ be a $K$-algebra. Let $v$ and $v'$ be height-one places of $K$ and $L$, with witnesses $h$ and $h'$ that $A$ lies over $v$ and $v'$. Let $x$ be a Weil–Deligne representation over $h'$, and let $y$ be a Weil–Deligne representation over $h$. We say that $x$ induces $y$ if there exist dimensions $d,d'$, representatives $a$ of $x$ and $b$ of $y$ on $\mathbb C^d$ and $\mathbb C^{d'}$, and a $\mathbb C$-linear map

$$
j:\mathbb C^d\to\mathbb C^{d'}
$$

such that:

1. $d'=[L:K]d$;
2. for all $\sigma'\in W_{h'}$ and $\sigma\in W_h$, if $\sigma(z)=\sigma'(z)$ for every $z\in\Omega$, then

$$
j(a(\sigma')u)=b(\sigma)(ju)
$$

for all $u\in\mathbb C^d$;
3. the span over $\mathbb C$ of all vectors $b(\sigma)(ju)$, with $\sigma\in W_h$ and $u\in\mathbb C^d$, is all of $\mathbb C^{d'}$.

<!-- lean: GlobalTheory.LocLanglands.isLocalExt_self -->
**Theorem 26 (Self-extension).** In the setting of Definition 24, for $L=K$, the local extension condition $\operatorname{IsLocalExt}(K,h)$ holds.

*Proof.* Every $\sigma\in G(K,\Omega)$ fixes $K$. Taking $\gamma$ to be the identity element of the Weil group gives the required equality on the image of $K$.

<!-- lean: GlobalTheory.LocLanglands.induces_self -->
**Theorem 27 (Self-induction).** Let $K$ be a number field embedded in $\Omega$ so that $\Omega$ is an algebraic closure of $K$, and let $h$ witness that $A$ lies over $v$. With $L=K$, every Weil–Deligne representation $x$ over $h$ induces itself.

*Proof.* Choose a representative $a$ of $x$ on $\mathbb C^d$. Take $d'=d$, take the same representative for the target, and take $j$ to be the identity map. The dimension identity holds because $[K:K]=1$. For the intertwining condition, if $\sigma'$ and $\sigma$ agree as automorphisms of $\Omega$, then $\sigma=\sigma'$ as elements of the Weil group, so $j(a(\sigma')u)=a(\sigma)(ju)$. The span condition holds because the identity element of the Weil group gives every vector $u$ as $a(1)u$.

## 5. Epsilon families and Deligne epsilon systems

Let $A$ be a valuation subring of $\Omega$. A Weil–Deligne representation over a place $h$ is denoted by a single letter such as $x$. Its dimension is written $\dim x$, and its direct sum is written $x\oplus y$.

<!-- lean: GlobalTheory.LocLanglands.EpsFamily -->
**Definition 28 (Epsilon family).** An epsilon family for $A$ is an assignment

$$
\varepsilon(L,v,h,\psi,x)
$$

which, to every number field $L$ with an embedding $L\to\Omega$ for which $\Omega$ is an algebraic closure of $L$, every height-one place $v$ of $L$, every witness $h$ that $A$ lies over $v$, every additive character $\psi:L_v\to S^1$, and every Weil–Deligne representation $x$ over $h$, assigns a complex unit $\varepsilon(L,v,h,\psi,x)$.

<!-- lean: GlobalTheory.LocLanglands.IsDeligneEps -->
**Definition 29 (Deligne epsilon system).** An epsilon family $\varepsilon$ is a Deligne epsilon system if it satisfies the following three axioms.

*Additivity.* For every $L,v,h$, every continuous nontrivial additive character $\psi:L_v\to S^1$, and all Weil–Deligne representations $x,y$ over $h$,

$$
\varepsilon(L,v,h,\psi,x\oplus y)
=
\varepsilon(L,v,h,\psi,x)\,
\varepsilon(L,v,h,\psi,y).
$$

*Character compatibility.* For every $L,v,h$, every continuous nontrivial additive character $\psi:L_v\to S^1$, every local Artin map $\alpha:W_h\to L_v^\times$, and every smooth character $\chi:L_v^\times\to\mathbb C^\times$, the complex number underlying

$$
\varepsilon\bigl(L,v,h,\psi,\mathrm{WD}(\chi\circ\alpha)\bigr)
$$

is a Tate epsilon factor for the pair $(\psi,\chi)$. Here $\mathrm{WD}(\chi\circ\alpha)$ is the one-dimensional Weil–Deligne representation on $\mathbb C$ with Weil-group action $\rho(\sigma)z=(\chi(\alpha(\sigma)))z$ and zero monodromy $N=0$.

*Induction.* Let $K,L$ be number fields with embeddings into $\Omega$ as algebraic closures, with a $K$-algebra structure on $L$ and with the scalar tower $K\to L\to\Omega$. Let $v$ be a height-one place of $K$, let $v'$ be a height-one place of $L$, and let $h,h'$ witness that $A$ lies over $v$ and $v'$. Write $\operatorname{alg}_{K_v}:K\to K_v$ and $\operatorname{alg}_{L_{v'}}:L\to L_{v'}$ for the canonical completion embeddings, and $\operatorname{Tr}_{L/K}:L\to K$ for the field trace. Assume $\operatorname{IsLocalExt}(L,h)$. Let $\psi:K_v\to S^1$ be a continuous nontrivial additive character, and let $\psi':L_{v'}\to S^1$ be a continuous additive character satisfying

$$
\psi'(\operatorname{alg}_{L_{v'}}(z))
=
\psi\bigl(\operatorname{alg}_{K_v}(\operatorname{Tr}_{L/K}(z))\bigr)
\qquad(z\in L).
$$

Then for all Weil–Deligne representations $x_1,x_2$ over $h'$ and $y_1,y_2$ over $h$, if $x_1$ induces $y_1$, $x_2$ induces $y_2$, and $\dim x_1=\dim x_2$, then

$$
\varepsilon(K,v,h,\psi,y_1)\,
\varepsilon(L,v',h',\psi',x_2)
=
\varepsilon(K,v,h,\psi,y_2)\,
\varepsilon(L,v',h',\psi',x_1).
$$

<!-- lean: GlobalTheory.LocLanglands.IsDeligneEps.add -->
**Theorem 30 (Additivity).** If $\varepsilon$ is a Deligne epsilon system, then for every $L,v,h$, every continuous nontrivial additive character $\psi:L_v\to S^1$, and all Weil–Deligne representations $x,y$ over $h$,

$$
\varepsilon(L,v,h,\psi,x\oplus y)
=
\varepsilon(L,v,h,\psi,x)\,
\varepsilon(L,v,h,\psi,y).
$$

<!-- lean: GlobalTheory.LocLanglands.IsDeligneEps.char -->
**Theorem 31 (Character compatibility).** If $\varepsilon$ is a Deligne epsilon system, then for every $L,v,h$, every continuous nontrivial additive character $\psi:L_v\to S^1$, every local Artin map $\alpha:W_h\to L_v^\times$, and every smooth character $\chi:L_v^\times\to\mathbb C^\times$, the complex number underlying

$$
\varepsilon\bigl(L,v,h,\psi,\mathrm{WD}(\chi\circ\alpha)\bigr)
$$

is a Tate epsilon factor for the pair $(\psi,\chi)$.

<!-- lean: GlobalTheory.LocLanglands.IsDeligneEps.ind -->
**Theorem 32 (Induction compatibility).** If $\varepsilon$ is a Deligne epsilon system, then the induction identity holds under the following hypotheses. Let $K,L$ be number fields embedded in $\Omega$ as algebraic closures, with a $K$-algebra structure on $L$ and the scalar tower $K\to L\to\Omega$. Let $v$ and $v'$ be height-one places of $K$ and $L$, with witnesses $h,h'$ that $A$ lies over $v$ and $v'$, and assume $\operatorname{IsLocalExt}(L,h)$. Let $\psi:K_v\to S^1$ be a continuous nontrivial additive character, and let $\psi':L_{v'}\to S^1$ be a continuous additive character satisfying

$$
\psi'(\operatorname{alg}_{L_{v'}}(z))
=
\psi\bigl(\operatorname{alg}_{K_v}(\operatorname{Tr}_{L/K}(z))\bigr)
\qquad(z\in L).
$$

For all Weil–Deligne representations $x_1,x_2$ over $h'$ and $y_1,y_2$ over $h$, if $x_1$ induces $y_1$, $x_2$ induces $y_2$, and $\dim x_1=\dim x_2$, then

$$
\varepsilon(K,v,h,\psi,y_1)\,
\varepsilon(L,v',h',\psi',x_2)
=
\varepsilon(K,v,h,\psi,y_2)\,
\varepsilon(L,v',h',\psi',x_1).
$$
