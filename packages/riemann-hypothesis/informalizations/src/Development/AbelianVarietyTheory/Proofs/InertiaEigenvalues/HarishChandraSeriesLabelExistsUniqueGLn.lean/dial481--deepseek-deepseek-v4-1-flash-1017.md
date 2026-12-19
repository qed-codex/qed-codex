---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraSeriesLabelExistsUniqueGLn.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $G$ be a finite group. For complex-valued functions $\alpha,\beta$ on $G$, define the normalized pairing

$$
\langle \alpha,\beta\rangle_G
=
\frac{1}{|G|}\sum_{x\in G}\alpha(x)\beta(x^{-1}).
$$

An irreducible character of $G$ is a function $\chi$ which is the character of a simple finite-dimensional complex representation of $G$; a character is the character of an arbitrary finite-dimensional complex representation. The first part of the module records elementary linearity and orthogonality properties of this pairing.

<!-- lean: GlobalTheory.GLq.Label.ip_add_left -->
**Theorem 1 (Additivity in the first variable).** For a finite group $G$ and functions $a,b,c:G\to\mathbb C$,

$$
\langle a+b,c\rangle_G=\langle a,c\rangle_G+\langle b,c\rangle_G.
$$

This follows immediately by expanding the defining sum and using distributivity of multiplication and finite summation.

<!-- lean: GlobalTheory.GLq.Label.ip_add_right -->
**Theorem 2 (Additivity in the second variable).** For a finite group $G$ and functions $a,b,c:G\to\mathbb C$,

$$
\langle a,b+c\rangle_G=\langle a,b\rangle_G+\langle a,c\rangle_G.
$$

Again this is the distributive law applied termwise in the defining sum.

<!-- lean: GlobalTheory.GLq.Label.ip_irr_sum -->
**Theorem 3 (Pairing with a sum of irreducible characters).** Let $G$ be finite, let $\chi$ be an irreducible character of $G$, and let $B$ be a finite list of irreducible characters of $G$. Then there exists a natural number $m$ such that

$$
\Big\langle \chi,\sum_{\rho\in B}\rho\Big\rangle_G=m,
$$

and $m\ne0$ if and only if $\chi$ occurs in the list $B$.

For the proof, use induction on the list $B$. If $B$ is empty, both sides are zero and the assertion is clear. For the inductive step, write $B=\rho::B_0$. The standard orthogonality relation for irreducible characters of a finite group says that $\langle\chi,\rho\rangle_G$ is $1$ when $\chi=\rho$ and $0$ otherwise. By Theorem 2, the pairing with $\rho+B_0$ is the sum of the pairing with $\rho$ and the pairing with $B_0$. The induction hypothesis gives the required integer for $B_0$, and adding the indicator of $\chi=\rho$ preserves the stated nonzero criterion.

<!-- lean: GlobalTheory.GLq.Label.ip_sum_sum -->
**Theorem 4 (Pairing of two sums of irreducibles).** Let $G$ be finite, and let $A$ and $B$ be finite lists of irreducible characters of $G$. Then there exists a natural number $m$ such that

$$
\Big\langle \sum_{\rho\in A}\rho,\sum_{\sigma\in B}\sigma\Big\rangle_G=m.
$$

Moreover, if an irreducible character $\chi$ occurs in both $A$ and $B$, then $m\ne0$.

The proof is by induction on $A$. For the empty list the pairing is zero. For $A=\rho::A_0$, Theorem 1 expresses the pairing as the sum of the pairing of $\rho$ with the sum over $B$ and the pairing of the sum over $A_0$ with the sum over $B$. The first term is a natural number by Theorem 3; the second is a natural number by the induction hypothesis. If $\chi$ lies in the head of $A$ and in $B$, Theorem 3 gives a nonzero contribution; if $\chi$ lies in the tail of $A$ and in $B$, the induction hypothesis gives a nonzero contribution.

<!-- lean: GlobalTheory.GLq.Label.ip_ne_zero_of_common -->
**Theorem 5 (Common nonzero pairing).** Let $G$ be finite, let $\chi$ be an irreducible character of $G$, and let $\alpha$ and $\beta$ be characters of $G$. If

$$
\langle \chi,\alpha\rangle_G\ne0
\qquad\text{and}\qquad
\langle \chi,\beta\rangle_G\ne0,
$$

then $\langle \alpha,\beta\rangle_G\ne0$.

By the standard decomposition theorem for characters of finite groups, every character is a finite sum, with multiplicities, of irreducible characters. Thus $\alpha=\sum_{\rho\in A}\rho$ and $\beta=\sum_{\sigma\in B}\sigma$ for finite lists $A,B$ of irreducible characters. The two nonzero pairings with $\chi$, together with Theorem 3, imply that $\chi$ occurs in both $A$ and $B$. Theorem 4 then gives $\langle \alpha,\beta\rangle_G\ne0$.

<!-- lean: GlobalTheory.GLq.Label.isChar_of_isIrr -->
**Theorem 6 (Irreducible characters are characters).** Every irreducible character of a group is a character. Indeed, an irreducible character is by definition the character of a simple finite-dimensional complex representation, hence in particular the character of a finite-dimensional complex representation.

We now fix a prime $g$ and write $F=\mathbb F_g=\mathbb Z/g\mathbb Z$. For $d\ge0$, write $G_d=\operatorname{GL}_d(F)$. A cusp parameter is a pair $c=(d,\xi)$ where $\xi:G_d\to\mathbb C$; its degree is $d$. For a finite list $\mathcal C$ of cusp parameters, the total degree is the sum of the degrees of its entries.

An irreducible character on $G_d$ is cuspidal if $d>0$, it is irreducible, and its proper two-block Harish-Chandra restrictions vanish at the identity pair $(1,1)$ for every $1\le a<d$, where for $a,b,n\ge 0$ (using $0$-based matrix indices $0\le i,j<n$) we let $P_{a,n}\subset G_n$ be the parabolic subgroup of matrices $x$ with $x_{ij}=0$ whenever $j<a\le i$, write $\operatorname{tl}_a(x)$ for the $a\times a$ matrix $(x_{ij})_{0\le i,j<a}$ and $\operatorname{br}_{a,b}(x)$ for the $b\times b$ matrix $(x_{a+i,a+j})_{0\le i,j<b}$ (with out-of-range entries set to $0$; when $a+b=n$ these are the $a\times a$ top-left and $b\times b$ bottom-right blocks of $x$), and define

$$
\operatorname{res}_{a,b}\chi(h_1,h_2)
=
g^{-ab}\sum_{\substack{x\in P_{a,n}\\ \operatorname{tl}_a(x)=h_1,\ \operatorname{br}_{a,b}(x)=h_2}}\chi(x)
\qquad (h_1\in G_a,\ h_2\in G_b).
$$

A polynomial $P\in F[X]$ is prime-labelled of degree $d$ if it is monic, irreducible, has nonzero constant coefficient, and has degree $d$.

A label datum $L=(\iota,(\gamma_d)_{d\ge 1})$ for $g$ consists of a multiplicative homomorphism $\iota:\overline F\to\mathbb C$ from the algebraic closure $\overline F$ of $F$ that is injective on nonzero elements, together with elements $\gamma_d\in\overline F$ of multiplicative order $g^d-1$ (for $d>0$) satisfying

$$
\gamma_{de}^{(g^{de}-1)/(g^d-1)}=\gamma_d
$$

for all positive $d,e$. For $d\ge 1$ and $x,z\in\overline F$, define $\Theta_L(d,x)(z)=\iota(x)^k$ if $z=\gamma_d^k$ for some $k\in\mathbb N$ (choosing a witness $k$), and $\Theta_L(d,x)(z)=0$ otherwise.

For a prime polynomial $P$ of degree $d$ and a function $\xi:G_d\to\mathbb C$, we say that $P$ is a cusp polynomial for $\xi$ if $P$ is prime-labelled of degree $d$, $\xi$ is cuspidal, and for every root $x$ of $P$ in $\overline F$, every $y\in G_d$ with irreducible characteristic polynomial, and every root $z\in\overline F$ of the characteristic polynomial of $y$, one has

$$
\xi(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\Theta_L(d,x)(z^{g^i}).
$$

For a cusp parameter $c=(d,\xi)$, we say that $P$ is a cusp polynomial for $c$ when $P$ is a cusp polynomial for $\xi$.

The property Green is the following. For every prime $g$, every label datum $L$, and every $d>0$, there exists a map $\tau_d:F[X]\to(G_d\to\mathbb C)$ such that:

1. for every prime-labelled $P$ of degree $d$, the polynomial $P$ is a cusp polynomial for the function $\tau_d(P)$, and

$$
\tau_d(P)(1)=\prod_{i=1}^{d-1}(g^i-1);
$$

2. $\tau_d$ is injective on prime-labelled polynomials of degree $d$;
3. every cuspidal character $\chi:G_d\to\mathbb C$ is $\tau_d(P)$ for some prime-labelled $P$ of degree $d$.

For $a,b,n\ge 0$ and functions $\alpha:G_a\to\mathbb C$, $\beta:G_b\to\mathbb C$, define the two-block Harish-Chandra product $\operatorname{hc}_{a,b}(\alpha,\beta)_n:G_n\to\mathbb C$ by

$$
\operatorname{hc}_{a,b}(\alpha,\beta)_n(x)
=
|P_{a,n}|^{-1}\sum_{\substack{y\in G_n\\ y^{-1}xy\in P_{a,n}}}\alpha\bigl(\widetilde{\operatorname{tl}}_a(y^{-1}xy)\bigr)\,\beta\bigl(\widetilde{\operatorname{br}}_{a,b}(y^{-1}xy)\bigr),
$$

where $\widetilde{M}\in G_m$ equals $M$ when $M$ is invertible and $1$ otherwise. For a finite list $C=((d_1,\xi_1),\dots,(d_r,\xi_r))$ of cusp parameters, define the iterated Harish-Chandra product $H_C:G_n\to\mathbb C$ recursively by $H_\varnothing(x)=1$ and $H_{(d,\xi)::C'}=\operatorname{hc}_{d,\deg(C')}(\xi,H_{C'})$ (at level $n$, with $H_{C'}$ evaluated at level $\deg(C')$). Given a finite list $\mathcal Q=((P_1,c_1),\dots,(P_r,c_r))$ of pairs with $c_i=(d_i,\xi_i)$, write $H_{\mathcal Q}=H_{(c_1,\dots,c_r)}$ on $G_D$ where $D=\sum_i d_i$. When each $\xi_i$ is a character (in particular, when each $P_i$ is a cusp polynomial for $c_i$), the resulting function $H_{\mathcal Q}$ is a character and is invariant under permutations of the list.

For $n\ge0$ and a function $\chi:G_n\to\mathbb C$, a polynomial $f\in F[X]$ is a label for $\chi$ if there exists a finite list $\mathcal Q=((P_1,c_1),\dots,(P_r,c_r))$ such that each $P_i$ is a cusp polynomial for $c_i$, the total degree of the cusp parameters is $n$, the product of the $P_i$ is $f$, and

$$
\langle \chi,H_{\mathcal Q}\rangle_{G_n}\ne0.
$$

<!-- lean: GlobalTheory.GLq.Label.lab -->
**Definition 7 (Label polynomial).** Let $L$ be a label datum and let $c=(d,\xi)$ be a cusp parameter. Define the label polynomial $\operatorname{lab}(L,c)$ to be the chosen polynomial $P$ with the property that $P$ is a cusp polynomial for $\xi$, if such a polynomial exists; if no such polynomial exists, define $\operatorname{lab}(L,c)$ to be the zero polynomial.

<!-- lean: GlobalTheory.GLq.Label.lab_eq -->
**Theorem 8 (Well-definedness of the label polynomial).** Let $g\ge5$, let $L$ be a label datum, let $c=(d,\xi)$ be a cusp parameter, and let $P$ be a cusp polynomial for $\xi$. Then

$$
\operatorname{lab}(L,c)=P.
$$

The imported uniqueness theorem for cuspidal characters of $\operatorname{GL}_d(F)$ for $g\ge5$ says that there is at most one prime polynomial of degree $d$ which is a cusp polynomial for a fixed cuspidal character $\xi$. Since both $P$ and the chosen polynomial in Definition 7 satisfy this relation, they coincide. This is the point where the hypothesis $g\ge5$ is used.

<!-- lean: GlobalTheory.GLq.Label.map_fst_eq -->
**Theorem 9 (First projections are labels of second projections).** Let $g\ge5$, let $L$ be a label datum, and let $\mathcal Q$ be a finite list of pairs $(P,c)$ such that each $P$ is a cusp polynomial for $c$. Then

$$
\operatorname{map}(\operatorname{first},\mathcal Q)
=
\operatorname{map}\bigl(\operatorname{lab}(L,\cdot),\operatorname{map}(\operatorname{second},\mathcal Q)\bigr).
$$

In words, the list of first components is obtained by taking the second components, then applying the label polynomial construction, and then forming the resulting list. Indeed, for each pair $(P,c)$ in $\mathcal Q$, Theorem 8 gives $\operatorname{lab}(L,c)=P$. The hypothesis $g\ge5$ is used precisely in Theorem 8.

<!-- lean: GlobalTheory.GLq.Label.cusp_snd -->
**Theorem 10 (Second projections are cuspidal).** Let $L$ be a label datum and let $\mathcal Q$ be a finite list of pairs $(P,c)$ such that each $P$ is a cusp polynomial for $c$. Then every second projection $c$ arising from $\mathcal Q$ is a cusp parameter whose function is cuspidal. This is immediate from the definition of cusp polynomial, which includes the requirement that the function in the cusp parameter be cuspidal.

<!-- lean: GlobalTheory.GLq.Label.char_snd -->
**Theorem 11 (Second projections are characters).** Under the hypotheses of Theorem 10, every second projection $c$ arising from $\mathcal Q$ is a character. Indeed, by Theorem 10 the function in $c$ is cuspidal, hence irreducible, and by Theorem 6 every irreducible character is a character.

<!-- lean: GlobalTheory.GLq.Label.prod_props -->
**Theorem 12 (Basic properties of the product polynomial).** Let $L$ be a label datum and let $\mathcal Q$ be a finite list of pairs $(P,c)$ such that each $P$ is a cusp polynomial for $c$. Then the product of the first components is monic, its degree equals the sum of the degrees of the second components, and its constant coefficient is nonzero:

$$
\Bigl(\prod_{(P,c)\in\mathcal Q}P\Bigr)\text{ is monic},\qquad
\deg\Bigl(\prod_{(P,c)\in\mathcal Q}P\Bigr)
=
\sum_{(P,c)\in\mathcal Q}\deg(c),
\qquad
\Bigl(\prod_{(P,c)\in\mathcal Q}P\Bigr)(0)\ne0.
$$

The proof is by induction on $\mathcal Q$. For the empty list, the product is $1$, with degree $0$ and nonzero constant coefficient. For the inductive step, each first component is prime-labelled, hence monic, irreducible, and has nonzero constant coefficient. The product of monic polynomials is monic, and degrees add because both factors are monic. Constant coefficients multiply, so the product has nonzero constant coefficient. The degree sum is exactly the total degree of the list of second components.

<!-- lean: GlobalTheory.GLq.Label.factors_prod -->
**Theorem 13 (Normalized factorization of the product).** Under the hypotheses of Theorem 12, the multiset of first components is exactly the normalized factor multiset of their product:

$$
\operatorname{multiset}(\operatorname{map}(\operatorname{first},\mathcal Q))
=
\operatorname{normalizedFactors}\Bigl(\prod_{(P,c)\in\mathcal Q}P\Bigr).
$$

Because $g$ is prime, $F[X]$ is a unique factorization domain. Each first component is monic irreducible, and the product has nonzero constant coefficient, hence is nonzero. In a unique factorization domain with monic normalization, the normalized factors of a product of monic irreducibles are exactly those irreducibles counted with multiplicity. This gives the asserted equality of multisets.

<!-- lean: GlobalTheory.GLq.Label.label_unique -->
**Theorem 14 (Uniqueness of labels).** Let $g\ge5$, let $L$ be a label datum, let $n\ge0$, and let $\chi:G_n\to\mathbb C$ be an irreducible character. If $f$ and $f'$ are both labels for $\chi$, then $f=f'$.

Choose lists $\mathcal Q$ and $\mathcal Q'$ witnessing that $f$ and $f'$ are labels for $\chi$. Let $H_{\mathcal Q}$ and $H_{\mathcal Q'}$ be their Harish-Chandra product characters on $G_n$. The label conditions give

$$
\langle \chi,H_{\mathcal Q}\rangle_{G_n}\ne0,
\qquad
\langle \chi,H_{\mathcal Q'}\rangle_{G_n}\ne0.
$$

By the imported Harish-Chandra product theorem, these product characters are characters. Since $\chi$ is irreducible, Theorem 5 gives

$$
\langle H_{\mathcal Q},H_{\mathcal Q'}\rangle_{G_n}\ne0.
$$

The imported Mackey permutation theorem for Harish-Chandra products states that for two lists of cuspidal parameters of the same total degree $n$, if the inner product of their Harish-Chandra product characters is nonzero, then the two lists are permutations of one another. Hence the lists of second projections of $\mathcal Q$ and $\mathcal Q'$ are permutations. By Theorem 9, which uses $g\ge5$, the first components are obtained by applying the label polynomial to the second components. Permuting a list does not change the product, so $f=f'$.

<!-- lean: GlobalTheory.GLq.Label.label_exists -->
**Theorem 15 (Existence of labels).** Let $g\ge5$, let $L$ be a label datum, and assume Green. For every $n\ge0$ and every irreducible character $\chi:G_n\to\mathbb C$, there exists a polynomial $f$ which is a label for $\chi$.

The imported existence theorem for Harish-Chandra pairings says that every irreducible character $\chi$ of $G_n$ admits a finite list $C$ of cuspidal parameters of total degree $n$ such that

$$
\langle \chi,H_C\rangle_{G_n}\ne0.
$$

Write each $c\in C$ as $c=(d,\xi)$. Since $\xi$ is cuspidal, Green's surjectivity clause gives a prime-labelled polynomial $P$ of degree $d$ with $\xi=\tau_d(P)$. Then Green's first clause shows that $P$ is a cusp polynomial for $\xi$. Consequently the existential condition in the definition of $\operatorname{lab}(L,c)$ is satisfied, and the chosen polynomial $\operatorname{lab}(L,c)$ is itself a cusp polynomial for $\xi$. Form the list $\mathcal Q$ consisting of the pairs $(\operatorname{lab}(L,c),c)$ for $c\in C$. Each first component is a cusp polynomial for its second component, the total degree is $n$, and the second projections are exactly the list $C$. Let $f$ be the product of the first components. The Harish-Chandra product character $H_{\mathcal Q}$ equals $H_C$, so the pairing with $\chi$ is nonzero. Therefore $f$ is a label for $\chi$. Green is used to assign a prime polynomial to each cuspidal character $\xi$ occurring in $C$.

<!-- lean: GlobalTheory.GLq.Label.exists_section -->
**Theorem 16 (Global section from Green).** Let $L$ be a label datum and assume Green. Then there exists a choice $t$, assigning to every polynomial $P\in F[X]$ a function $t(P):G_{\deg P}\to\mathbb C$, such that for every prime-labelled polynomial $P$,

$$
P\text{ is a cusp polynomial for }t(P),
\qquad
t(P)(1)=\prod_{i=1}^{\deg P-1}(g^i-1).
$$

Indeed, Green gives for every positive $d$ a map $\tau_d$ from polynomials to functions on $G_d$ satisfying the cusp-polynomial and identity-value conditions on prime-labelled polynomials. Set $t(P)=\tau_{\deg P}(P)$ when $\deg P>0$, and set $t(P)$ to be the zero function when $\deg P=0$. A prime-labelled polynomial is irreducible, hence nonconstant, so its degree is positive. The required properties follow from Green.

<!-- lean: GlobalTheory.GLq.Label.squarefree_series -->
**Theorem 17 (Squarefree labels).** Let $g\ge5$, let $L$ be a label datum, assume Green, let $n\ge0$, and let $f\in F[X]$ be monic of degree $n$, with nonzero constant coefficient, and squarefree. Then there exists a finite list $\mathcal Q$ of pairs $(P,c)$ such that:

1. for every $(P,c)\in\mathcal Q$, the polynomial $P$ is a cusp polynomial for $c$, and if $c=(d,\xi)$, then

$$
\xi(1)=\prod_{i=1}^{d-1}(g^i-1);
$$

2. the multiset of first components of $\mathcal Q$ equals the normalized factor multiset of $f$;
3. the total degree of the second components of $\mathcal Q$ is $n$;
4. the set of irreducible characters $\chi:G_n\to\mathbb C$ satisfying that $f$ is a label for $\chi$ is exactly the singleton consisting of the Harish-Chandra product character $H_{\mathcal Q}$.

For the proof, choose the section $t$ of Theorem 16. Let $l$ be the list of normalized factors of $f$. Since $f$ is monic, $f\ne0$, and the product of the normalized factors of $f$ is $f$; since $f$ is squarefree, $l$ has no repetitions. Each factor $P$ in $l$ is monic and irreducible, and because the constant coefficient of $f$ is nonzero, the constant coefficient of $P$ is nonzero. Hence every $P$ in $l$ is prime-labelled of its own degree. By Theorem 16, $P$ is a cusp polynomial for $t(P)$. Put $\kappa(P)=(\deg P,t(P))$ and let $\mathcal Q$ be the list of pairs $(P,\kappa(P))$ as $P$ ranges over $l$. Then condition 1 follows from Theorem 16, and condition 2 holds by construction. The product of the first components is the product of the normalized factors, hence equals $f$ because both are monic and associated. Theorem 12 then gives

$$
\deg\Bigl(\prod_{(P,\kappa(P))\in\mathcal Q}P\Bigr)
=
\sum_{(P,\kappa(P))\in\mathcal Q}\deg(\kappa(P))
=
\deg f=n,
$$

which is condition 3. Since $f$ is monic, $f\ne0$, and squarefreeness ensures that $l$ has no repetitions. By Theorem 8, using $g\ge5$, the assignment $P\mapsto\kappa(P)$ is injective on $l$, so the second components in $\mathcal Q$ have no repetitions. The imported Harish-Chandra criterion says that a cuspidal list with no repeated entries has self-pairing $1$; the standard character criterion then implies that $H_{\mathcal Q}$ is irreducible.

Now let $\chi:G_n\to\mathbb C$ be irreducible and suppose $f$ is a label for $\chi$. Choose a witnessing list $\mathcal Q'$. Each first component of $\mathcal Q'$ is prime-labelled, and the product of the first components is $f$. By Theorem 13 applied to $\mathcal Q'$, the multiset of first components of $\mathcal Q'$ is the normalized factor multiset of its product, which is $f$; hence it equals the multiset of first components of $\mathcal Q$. For each first component $P$, the cusp parameter paired with $P$ is forced to be $\kappa(P)$ by the imported uniqueness of cuspidal labels, using $g\ge5$ and Green. Therefore the second projections of $\mathcal Q'$ are a permutation of those of $\mathcal Q$. Permutation invariance of Harish-Chandra products gives $H_{\mathcal Q'}=H_{\mathcal Q}$. The label condition yields

$$
\langle \chi,H_{\mathcal Q}\rangle_{G_n}\ne0.
$$

If $\chi\ne H_{\mathcal Q}$, orthogonality of distinct irreducible characters would force the pairing to be zero, a contradiction. Hence $\chi=H_{\mathcal Q}$. Conversely, $H_{\mathcal Q}$ is irreducible and $f$ is a label for $H_{\mathcal Q}$ using the list $\mathcal Q$ and the nonzero self-pairing. This proves condition 4.

<!-- lean: GlobalTheory.GLq.Label.label_main -->
**Theorem 18 (Main theorem: existence and uniqueness of labels).** Let $g$ be prime, let $L$ be a label datum, assume $g\ge5$, and assume Green. For every $n\ge0$:

1. every irreducible character $\chi:G_n\to\mathbb C$ has a unique label $f$;
2. for every $\chi:G_n\to\mathbb C$ and every polynomial $f$, if $f$ is a label for $\chi$, then $f$ is monic, has degree $n$, and has nonzero constant coefficient;
3. for every monic polynomial $f\in F[X]$ of degree $n$ with nonzero constant coefficient which is squarefree, there exists a finite list $\mathcal Q$ of pairs $(P,c)$ such that each $P$ is a cusp polynomial for $c$, if $c=(d,\xi)$ then

$$
\xi(1)=\prod_{i=1}^{d-1}(g^i-1),
$$

the multiset of first components is the normalized factor multiset of $f$, the total degree of the second components is $n$, and the set of irreducible characters $\chi$ for which $f$ is a label is exactly the singleton consisting of the Harish-Chandra product character $H_{\mathcal Q}$.

Part 1 is the combination of Theorem 15, which gives existence, and Theorem 14, which gives uniqueness; here $g\ge5$, Green, and irreducibility of $\chi$ are used. For part 2, choose a list $\mathcal Q$ witnessing that $f$ is a label for $\chi$. Theorem 12 shows that the product of the first components is monic and has nonzero constant coefficient. The defining condition of a label also gives that the total degree of the second components is $n$, so the degree of the product is $n$; hence $f$ has the stated properties. Part 3 is precisely Theorem 17, with the hypotheses of monicity, degree $n$, nonzero constant coefficient, and squarefreeness used as there.
