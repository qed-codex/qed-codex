---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraSeriesLabelMulOfConstituent.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is a multiplication theorem for polynomial labels of irreducible characters in Harish-Chandra products for the finite groups $\mathrm{GL}_n(\mathbb F_p)$. In brief: if two irreducible characters $\alpha$ and $\beta$ have labels $f_1$ and $f_2$, and an irreducible character $\chi$ pairs nontrivially with the Harish-Chandra product of $\alpha$ and $\beta$, then $\chi$ has label $f_1f_2$. The central idea is to decompose characters into irreducible summands, use orthogonality to count occurrences of a fixed irreducible character, remove one detected summand, and then apply additivity and associativity of the Harish-Chandra product to transfer the nonzero pairing to a concatenated list of packets.

For a finite group $G$, let

$$
\langle u,v\rangle_G=\frac1{|G|}\sum_{x\in G}u(x)v(x^{-1})
$$

for complex-valued functions $u,v$ on $G$. On characters this agrees with the usual character inner product, since $\varphi(x^{-1})=\overline{\varphi(x)}$ for finite-group characters. A character is the trace of a finite-dimensional complex representation, and an irreducible character is the trace of a simple such representation.

<!-- lean: GlobalTheory.GLq.LabelMul.ip_add_right -->
**Lemma 1 (Linearity in the second variable).** For a finite group $G$ and complex-valued functions $u,v,w$ on $G$,

$$
\langle u,v+w\rangle_G=\langle u,v\rangle_G+\langle u,w\rangle_G.
$$

This follows immediately by expanding the defining finite sum and using distributivity.

<!-- lean: GlobalTheory.GLq.LabelMul.isChar_of_isIrr -->
**Lemma 2 (Irreducible characters are characters).** Every irreducible character of a group $G$ is a character.

Indeed, an irreducible character is the trace of a simple finite-dimensional complex representation, and one simply forgets simplicity.

<!-- lean: GlobalTheory.GLq.LabelMul.ip_sum_eq_count -->
**Lemma 3 (Counting occurrences by the pairing).** Let $G$ be a finite group, let $\chi$ be an irreducible character of $G$, and let $\rho_1,\dots,\rho_m$ be irreducible characters. Then

$$
\left\langle \chi,\sum_{i=1}^m \rho_i\right\rangle_G
=\#\{i:\rho_i=\chi\},
$$

where the right-hand side counts occurrences with multiplicity. The proof is induction on the list. The orthogonality relation for irreducible characters gives $\langle\chi,\rho_i\rangle_G=1$ when $\rho_i=\chi$ and $0$ otherwise. Together with Lemma 1, this gives exactly the number of occurrences of $\chi$ in the list.

<!-- lean: GlobalTheory.GLq.LabelMul.ip_nat -->
**Lemma 4 (Integrality of the pairing against a character).** Let $G$ be a finite group, let $\chi$ be an irreducible character, and let $\varphi$ be a character. Then there is a natural number $k$ such that

$$
\langle\chi,\varphi\rangle_G=k.
$$

By complete reducibility, every character is a finite sum of irreducible characters. Applying Lemma 3 to such a decomposition shows that the pairing is the number of times $\chi$ occurs, hence a nonnegative integer.

<!-- lean: GlobalTheory.GLq.LabelMul.exists_add_of_ip_ne_zero -->
**Lemma 5 (Removing a detected irreducible summand).** Let $G$ be a finite group, let $\chi$ be an irreducible character, and let $\varphi$ be a character. If

$$
\langle\chi,\varphi\rangle_G\neq0,
$$

then there exists a character $\psi$ of $G$ such that

$$
\varphi=\chi+\psi.
$$

Write $\varphi$ as a finite sum of irreducible characters. By Lemma 3, the nonzero pairing means that $\chi$ occurs at least once in this sum. Remove one occurrence of $\chi$; the remaining finite sum is again a character, because a sum of characters is the character of a direct sum of representations.

Now fix a prime $p$. Put

$$
\mathcal G_n=\mathrm{GL}_n(\mathbb F_p)
$$

for each $n\ge 0$. A packet is a pair $(d,\eta)$ with $d\ge0$ and $\eta:\mathcal G_d\to\mathbb C$; its degree is $d$. For a list $\Lambda$ of packets, write $\deg(\Lambda)$ for the sum of the degrees of its entries. For $a,b,n\ge 0$ (using $0$-based matrix indices), let $P_{a,n}\subset\mathcal G_n$ be the parabolic subgroup of matrices $x$ with $x_{ij}=0$ whenever $j<a\le i$, define the $a\times a$ matrix $\operatorname{tl}_a(x)$ by $(\operatorname{tl}_a(x))_{ij}=x_{ij}$ for $i,j<n$ and $0$ otherwise, and define the $b\times b$ matrix $\operatorname{br}_{a,b}(x)$ by $(\operatorname{br}_{a,b}(x))_{ij}=x_{a+i,a+j}$ for $a+i,a+j<n$ and $0$ otherwise (when $n=a+b$, these are the $a\times a$ top-left and $b\times b$ bottom-right blocks of $x$). Write $\widetilde{M}\in\mathcal G_m$ for $M$ if $M$ is invertible and $1$ otherwise. For functions $\eta$ on $\mathcal G_a$ and $\theta$ on $\mathcal G_b$, define the Harish-Chandra product $\operatorname{HC}_{a,b}(\eta,\theta)_n:\mathcal G_n\to\mathbb C$ at level $n$ by

$$
\operatorname{HC}_{a,b}(\eta,\theta)_n(x)
=
|P_{a,n}|^{-1}\sum_{\substack{y\in\mathcal G_n\\ y^{-1}xy\in P_{a,n}}}\eta\bigl(\widetilde{\operatorname{tl}}_a(y^{-1}xy)\bigr)\,\theta\bigl(\widetilde{\operatorname{br}}_{a,b}(y^{-1}xy)\bigr).
$$

For a list $\Lambda=(\pi_1,\dots,\pi_r)$ of packets, define the list product $\operatorname{HCList}(\Lambda)_n$ recursively by

$$
\operatorname{HCList}(\varnothing)_n(x)=1
$$

and, for a packet $(d,\eta)$ followed by a list $\Lambda'$,

$$
\operatorname{HCList}((d,\eta)\cdot\Lambda')_n(x)
=
\operatorname{HC}_{d,\deg(\Lambda')}
\bigl(\eta,\operatorname{HCList}(\Lambda')_{\deg(\Lambda')}\bigr)_n(x).
$$

<!-- lean: GlobalTheory.GLq.LabelMul.hc_add_left -->
**Lemma 6 (Additivity in the first Harish-Chandra variable).** For a prime $p$, natural numbers $a,b,n$, functions $\eta,\eta'$ on $\mathcal G_a$, and a function $\theta$ on $\mathcal G_b$,

$$
\operatorname{HC}_{a,b}(\eta+\eta',\theta)_n
=
\operatorname{HC}_{a,b}(\eta,\theta)_n
+
\operatorname{HC}_{a,b}(\eta',\theta)_n.
$$

The proof is pointwise: the Harish-Chandra construction is a finite sum of pointwise products, and multiplication distributes over addition.

<!-- lean: GlobalTheory.GLq.LabelMul.hc_add_right -->
**Lemma 7 (Additivity in the second Harish-Chandra variable).** For a prime $p$, natural numbers $a,b,n$, a function $\eta$ on $\mathcal G_a$, and functions $\theta,\theta'$ on $\mathcal G_b$,

$$
\operatorname{HC}_{a,b}(\eta,\theta+\theta')_n
=
\operatorname{HC}_{a,b}(\eta,\theta)_n
+
\operatorname{HC}_{a,b}(\eta,\theta')_n.
$$

This is again pointwise distributivity inside the defining finite sum.

The degree function is available for packets over any natural modulus $g$. Let $\mathcal P_g$ be the type of pairs $(d,\eta)$ with $\eta:\mathrm{GL}_d(\mathbb Z/g\mathbb Z)\to\mathbb C$, and for a list $\Lambda$ of such packets put $\deg(\Lambda)=\sum_{(d,\eta)\in\Lambda}d$.

<!-- lean: GlobalTheory.GLq.LabelMul.degL_append -->
**Lemma 8 (Degree is additive on concatenation).** For any natural number $g$ and any lists $P,Q$ of packets in $\mathcal P_g$,

$$
\deg(P\mathbin{+\!+}Q)=\deg(P)+\deg(Q).
$$

This follows directly from the definition of total degree as the sum of the degrees of the entries.

<!-- lean: GlobalTheory.GLq.LabelMul.hcL_append -->
**Lemma 9 (List product on concatenation).** Let $P,Q$ be lists of packets whose second components are characters. If $n=\deg(P)+\deg(Q)$, then

$$
\operatorname{HCList}(P\mathbin{+\!+}Q)_n
=
\operatorname{HC}_{\deg(P),\deg(Q)}
\bigl(
\operatorname{HCList}(P)_{\deg(P)},
\operatorname{HCList}(Q)_{\deg(Q)}
\bigr)_n.
$$

The proof is induction on $P$. The empty case is the identity property of the Harish-Chandra product: the empty list product is the constant function $1$, and the Harish-Chandra product of this constant function at level $0$ with $\operatorname{HCList}(Q)_{\deg(Q)}$ is $\operatorname{HCList}(Q)_n$ when $n=\deg(Q)$. In the inductive step, one writes $P=(d,\eta)\cdot P'$, applies the induction hypothesis to $P'\mathbin{+\!+}Q$, and then uses associativity of the Harish-Chandra product of characters. Put $A=\operatorname{HCList}(P')_{\deg(P')}$ and $B=\operatorname{HCList}(Q)_{\deg(Q)}$. The associativity step is

$$
\operatorname{HC}_{d,\deg(P')+\deg(Q)}
\bigl(\eta,\operatorname{HC}_{\deg(P'),\deg(Q)}(A,B)\bigr)_n
=
\operatorname{HC}_{d+\deg(P'),\deg(Q)}
\bigl(\operatorname{HC}_{d,\deg(P')}(\eta,A),B\bigr)_n.
$$

The hypotheses that the entries are characters ensure that all list products occurring here are characters and class functions, so the Harish-Chandra associativity-commutativity theorem applies.

Fix a label datum $\mathcal L=(\iota,(\gamma_d)_{d\ge 1})$ for the prime $p$, consisting of a multiplicative homomorphism $\iota:\overline{\mathbb F}_p\to\mathbb C$ injective on nonzero elements together with elements $\gamma_d\in\overline{\mathbb F}_p$ of multiplicative order $p^d-1$ (for $d>0$) satisfying $\gamma_{de}^{(p^{de}-1)/(p^d-1)}=\gamma_d$ for all $d,e>0$. For $d\ge 1$ and $x,z\in\overline{\mathbb F}_p$, set $\theta_{\mathcal L,d}(x,z)=\iota(x)^k$ if $z=\gamma_d^k$ for some $k\in\mathbb N$ (choosing a witness $k$) and $0$ otherwise. For $\xi:\mathcal G_d\to\mathbb C$, the two-block restriction is

$$
\operatorname{res}_{a,b}\xi(h_1,h_2)
=
p^{-ab}\sum_{\substack{x\in P_{a,d}\\ \operatorname{tl}_a(x)=h_1,\ \operatorname{br}_{a,b}(x)=h_2}}\xi(x)
\qquad (h_1\in\mathcal G_a,\ h_2\in\mathcal G_b),
$$

and $\xi$ is cuspidal if $d>0$, $\xi$ is an irreducible character, and $\operatorname{res}_{a,d-a}\xi(1,1)=0$ for all $0<a<d$. A pair $(r,(d,\xi))$ satisfies the cusp condition for $\mathcal L$ if $r\in(\mathbb Z/p\mathbb Z)[X]$ is monic, irreducible, of degree $d$, with $r(0)\ne 0$, $\xi$ is cuspidal, and for every root $x\in\overline{\mathbb F}_p$ of $r$, every $y\in\mathcal G_d$ with irreducible characteristic polynomial, and every root $z\in\overline{\mathbb F}_p$ of that characteristic polynomial,

$$
\xi(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\theta_{\mathcal L,d}(x,z^{p^i}).
$$

For a function $u:\mathcal G_n\to\mathbb C$ and a polynomial $f\in(\mathbb Z/p\mathbb Z)[X]$, say that $u$ has label $f$ with respect to $\mathcal L$ if there exists a finite list

$$
Q=((r_1,\pi_1),\dots,(r_s,\pi_s)),
$$

where each $r_i$ is a polynomial and each pair $(r_i,\pi_i)$ satisfies the cusp condition for $\mathcal L$, such that

$$
\deg(\pi_1)+\cdots+\deg(\pi_s)=n,
\qquad
f=r_1\cdots r_s,
\qquad
\left\langle u,\operatorname{HCList}(\pi_1,\dots,\pi_s)_n\right\rangle_{\mathcal G_n}\neq0.
$$

The cusp condition includes, in particular, that the packet function is an irreducible character.

<!-- lean: GlobalTheory.GLq.LabelMul.hasLabel_mul -->
**Theorem 10 (Multiplication of labels).** Let $p$ be prime, let $\mathcal L$ be a label datum for $p$, and let $a,b,n$ be natural numbers with $n=a+b$. Let $\chi:\mathcal G_n\to\mathbb C$, $\alpha:\mathcal G_a\to\mathbb C$, and $\beta:\mathcal G_b\to\mathbb C$ be irreducible characters, and let $f_1,f_2\in(\mathbb Z/p\mathbb Z)[X]$. Suppose that $\alpha$ has label $f_1$, that $\beta$ has label $f_2$, and that

$$
\left\langle\chi,\operatorname{HC}_{a,b}(\alpha,\beta)_n\right\rangle_{\mathcal G_n}\neq0.
$$

Then $\chi$ has label $f_1f_2$.

By the label hypotheses for $\alpha$ and $\beta$, choose lists $P$ and $Q$ of pairs of polynomials and packets satisfying the cusp condition. For a list $P$ of such pairs, write $P_{\mathrm{pol}}$ for the list of its first components and $P_{\mathrm{pk}}$ for the list of its second components. The chosen lists satisfy

$$
\deg(P_{\mathrm{pk}})=a,\qquad \deg(Q_{\mathrm{pk}})=b,\qquad
f_1=\prod_{r\in P_{\mathrm{pol}}}r,\qquad
f_2=\prod_{s\in Q_{\mathrm{pol}}}s,
$$

and have nonzero pairings

$$
\left\langle\alpha,\operatorname{HCList}(P_{\mathrm{pk}})_a\right\rangle_{\mathcal G_a}\neq0,
\qquad
\left\langle\beta,\operatorname{HCList}(Q_{\mathrm{pk}})_b\right\rangle_{\mathcal G_b}\neq0.
$$

Set $A=\operatorname{HCList}(P_{\mathrm{pk}})_a$ and $B=\operatorname{HCList}(Q_{\mathrm{pk}})_b$. The cusp condition makes every packet function in $P_{\mathrm{pk}}$ and $Q_{\mathrm{pk}}$ irreducible, hence a character by Lemma 2. Therefore $A$ and $B$ are characters, being Harish-Chandra list products of characters. Lemma 5, applied to the irreducible character $\alpha$ and the character $A$, gives a character $A'$ with

$$
A=\alpha+A'.
$$

Similarly, there is a character $B'$ with

$$
B=\beta+B'.
$$

Now Lemma 9 and $n=a+b$ give

$$
\operatorname{HCList}(P_{\mathrm{pk}}\mathbin{+\!+}Q_{\mathrm{pk}})_n
=
\operatorname{HC}_{a,b}(A,B)_n.
$$

Using additivity from Lemmas 6 and 7,

$$
\operatorname{HC}_{a,b}(A,B)_n
=
\operatorname{HC}_{a,b}(\alpha,\beta)_n
+
\operatorname{HC}_{a,b}(\alpha,B')_n
+
\operatorname{HC}_{a,b}(A',\beta)_n
+
\operatorname{HC}_{a,b}(A',B')_n.
$$

Each of the four summands is a character, because Harish-Chandra products of characters are characters. Pairing with the irreducible character $\chi$, Lemma 4 shows that the four pairings are natural numbers; write them as $k_1,k_2,k_3,k_4$ in the displayed order. The first one is nonzero by the hypothesis of the theorem, so

$$
k_1+k_2+k_3+k_4\neq0.
$$

By Lemma 1 and the displayed equality,

$$
\left\langle\chi,\operatorname{HCList}(P_{\mathrm{pk}}\mathbin{+\!+}Q_{\mathrm{pk}})_n\right\rangle_{\mathcal G_n}
=
k_1+k_2+k_3+k_4\neq0.
$$

Finally, concatenating the two cusp lists preserves the cusp condition, Lemma 8 gives total degree

$$
\deg(P_{\mathrm{pk}}\mathbin{+\!+}Q_{\mathrm{pk}})
=
\deg(P_{\mathrm{pk}})+\deg(Q_{\mathrm{pk}})=a+b=n,
$$

and the product of the first-component polynomials in $P\mathbin{+\!+}Q$ is $f_1f_2$. Therefore the list $P\mathbin{+\!+}Q$ witnesses that $\chi$ has label $f_1f_2$.
