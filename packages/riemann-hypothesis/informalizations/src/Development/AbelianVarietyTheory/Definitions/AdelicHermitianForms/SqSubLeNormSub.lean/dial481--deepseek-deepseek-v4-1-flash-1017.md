---
module: "src/Development/AbelianVarietyTheory/Definitions/AdelicHermitianForms/SqSubLeNormSub.lean"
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

The module develops several algebraic subgroups determined by field homomorphisms and number fields. Its main containment result is that the subgroup of units whose image under a field homomorphism is a square is contained in the subgroup of units represented by the norm form $a^2-db^2$. The module also defines local square and local norm subgroups for a number field, counts finite primes and real embeddings where a fixed element fails to be a square or is negative, introduces an “admitted” condition on a finite set of primes together with its monotonicity, and packages the basic data of a quadratic extension by a nonsquare element, a square root, and a conjugation automorphism. The central idea is elementary: squares are norm-form values with the second coefficient equal to zero, while local conditions are encoded as intersections of subgroups.

## 1. Square and norm subgroups

<!-- lean: GlobalTheory.QNorm.sqSub -->
Let $F$ and $L$ be fields, and let $\varphi\colon F\to L$ be a field homomorphism. For an element $d\in F$, define the square subgroup

$$
Q_\varphi=\{x\in F^\times:\varphi(x)\text{ is a square in }L\}
$$

<!-- lean: GlobalTheory.QNorm.normSub -->
and the norm subgroup

$$
N_{\varphi,d}=\{x\in F^\times:\exists r,s\in L\text{ with }\varphi(x)=r^2-\varphi(d)s^2\}.
$$

These are indeed subgroups of $F^\times$. For $Q_\varphi$, the identity is $1=1^2$, the product of two squares is a square, and the inverse of a nonzero square $r^2$ is $(r^{-1})^2$. For $N_{\varphi,d}$, the identity is $1=1^2-\varphi(d)0^2$. If

$$
\varphi(x)=a^2-\varphi(d)b^2,\qquad
\varphi(y)=r^2-\varphi(d)s^2,
$$

then

$$
\varphi(xy)
=(ar+\varphi(d)bs)^2-\varphi(d)(as+br)^2,
$$

using that $\varphi$ preserves multiplication and addition. If $\varphi(x)=a^2-\varphi(d)b^2$, then $\varphi(x)\neq0$ because $x$ is a unit, and

$$
\varphi(x^{-1})=\varphi(x)^{-1}
=\left(\frac{a}{\varphi(x)}\right)^2
-\varphi(d)\left(\frac{b}{\varphi(x)}\right)^2.
$$

Thus $N_{\varphi,d}$ is a subgroup.

The membership conditions are exactly by definition:
<!-- lean: GlobalTheory.QNorm.mem_sqSub -->
- $x\in Q_\varphi$ if and only if $\varphi(x)$ is a square in $L$.
<!-- lean: GlobalTheory.QNorm.mem_normSub -->
- $x\in N_{\varphi,d}$ if and only if there exist $r,s\in L$ such that $\varphi(x)=r^2-\varphi(d)s^2$.

The main containment is the following.

<!-- lean: GlobalTheory.QNorm.sqSub_le_normSub -->
**Theorem.** For every field homomorphism $\varphi\colon F\to L$ and every $d\in F$,

$$
Q_\varphi\subseteq N_{\varphi,d}.
$$

**Proof.** If $x\in Q_\varphi$, choose $t\in L$ with $\varphi(x)=t^2$. Then

$$
\varphi(x)=t^2-\varphi(d)0^2,
$$

so $x\in N_{\varphi,d}$. This uses only that $\varphi$ is a field homomorphism and hence preserves zero and multiplication.

## 2. Square images, higher unit subgroups, and even valuation norms

<!-- lean: GlobalTheory.QNorm.sqs -->
For a commutative group $G$ and a subgroup $H\le G$, let

$$
H^{(2)}=\{h^2:h\in H\}
$$

be the image of $H$ under the squaring map. Since $G$ is commutative, the squaring map is a group homomorphism, so $H^{(2)}$ is a subgroup of $G$.

<!-- lean: GlobalTheory.QNorm.hiUnits -->
Next let $k$ be a field equipped with a valuation $w\colon k\to M$, where $M$ is the value monoid $\{0\}\cup e(\mathbb Z)$ with absorbing zero. Here $e(m)$ denotes the nonzero value corresponding to $m\in\mathbb Z$, so $e(m)e(n)=e(m+n)$ and $1=e(0)$. For $n\in\mathbb N$, define the higher unit subgroup

$$
U_{w,n}=\{x\in k^\times:w(x)=1\text{ and }w(x-1)\le e(-n)\}.
$$

This is a subgroup. The identity satisfies $w(1)=1$ and $w(0)\le e(-n)$. For multiplication, use

$$
xy-1=x(y-1)+(x-1)
$$

and the ultrametric inequality together with $w(x)=1$. For inversion, use

$$
x^{-1}-1=-x^{-1}(x-1)
$$

and the fact that $w(x^{-1})=1$ and $w(-u)=w(u)$. Thus the valuation axioms give closure under multiplication and inversion.

<!-- lean: GlobalTheory.QNorm.EvenNorms -->
For an element $\Delta\in k$, the property that the norm form has even valuations is defined as follows: $\Delta$ has even norm valuations with respect to $w$ if for every pair $u,v\in k$ not both zero, there exists $m\in\mathbb Z$ such that

$$
w(u^2-\Delta v^2)=e(2m).
$$

Since $w(0)=0$ while $e(2m)\neq0$, this equality forces $u^2-\Delta v^2\neq0$ for every pair $(u,v)\neq(0,0)$. Thus the condition says that the norm form is anisotropic on $k^2$ and that every value $u^2-\Delta v^2$ at a nonzero pair has valuation an even integral power $e(2m)$. Conversely, if the norm form is anisotropic on $k^2$ and every such value has valuation of the form $e(2m)$, then the displayed condition holds.

## 3. Local subgroups for a number field

Now let $K$ be a number field, let $\mathcal O_K$ be its ring of integers, and let $S$ be a finite set of height-one primes of $\mathcal O_K$, equivalently a finite set of nonarchimedean places of $K$. For a prime $\mathfrak p$, let $w_{\mathfrak p}\colon K\to\{0\}\cup e(\mathbb Z)$ be the $\mathfrak p$-adic valuation normalized so that $w_{\mathfrak p}(\pi)=e(-1)$ for a uniformizer $\pi$ of $\mathfrak p$, let $K_{\mathfrak p}$ be the completion of $K$ at $\mathfrak p$, and let $\iota_{\mathfrak p}\colon K\to K_{\mathfrak p}$ be the canonical embedding.

<!-- lean: GlobalTheory.QNorm.sUnits -->
The subgroup of $S$-units is

$$
K_S^\times=\{x\in K^\times:w_{\mathfrak p}(x)=1\text{ for every prime }\mathfrak p\notin S\}.
$$

Thus $x$ is an $S$-unit exactly when it is a local unit at every finite prime outside $S$.

<!-- lean: GlobalTheory.QNorm.mem_sUnits -->
The membership theorem is immediate from this definition: for $x\in K^\times$,

$$
x\in K_S^\times
\iff
w_{\mathfrak p}(x)=1\text{ for all }\mathfrak p\notin S.
$$

<!-- lean: GlobalTheory.QNorm.finSq -->
The finite local square subgroup is

$$
Q^{\mathrm{fin}}_S
=
\bigcap_{\mathfrak p\in S} Q_{\iota_{\mathfrak p}},
$$

where $Q_{\iota_{\mathfrak p}}$ is the square subgroup defined in Section 1 for the embedding $\iota_{\mathfrak p}\colon K\hookrightarrow K_{\mathfrak p}$. Thus $x\in Q^{\mathrm{fin}}_S$ exactly when $\iota_{\mathfrak p}(x)$ is a square in $K_{\mathfrak p}$ for every $\mathfrak p\in S$.

<!-- lean: GlobalTheory.QNorm.locSq -->
The local square subgroup also imposes square conditions at all real embeddings:

$$
Q^{\mathrm{loc}}_S
=
Q^{\mathrm{fin}}_S
\cap
\bigcap_{\sigma\colon K\to\mathbb R} Q_\sigma,
$$

where $\sigma$ ranges over field homomorphisms $K\to\mathbb R$ and $Q_\sigma$ is the square subgroup defined in Section 1 for $\sigma$.

<!-- lean: GlobalTheory.QNorm.locNorm -->
For $d\in K$, the local norm subgroup is

$$
N^{\mathrm{loc}}_S(d)
=
\bigcap_{\mathfrak p\in S} N_{\iota_{\mathfrak p},d}
\cap
\bigcap_{\sigma\colon K\to\mathbb R} N_{\sigma,d},
$$

where $N_{\iota_{\mathfrak p},d}$ is the norm subgroup in $K_{\mathfrak p}$ and $N_{\sigma,d}$ is the norm subgroup in $\mathbb R$. Explicitly, $x$ lies in $N^{\mathrm{loc}}_S(d)$ exactly when for every $\mathfrak p\in S$ there exist $a,b\in K_{\mathfrak p}$ with

$$
\iota_{\mathfrak p}(x)=a^2-\iota_{\mathfrak p}(d)b^2,
$$

and for every real embedding $\sigma$ there exist $a,b\in\mathbb R$ with

$$
\sigma(x)=a^2-\sigma(d)b^2.
$$

<!-- lean: GlobalTheory.QNorm.tFin -->
For an element $\eta\in K$, define two counting functions. First,

$$
t_{\mathrm{fin}}(\eta,S)
=
\#\{\mathfrak p\in S:\iota_{\mathfrak p}(\eta)\text{ is not a square in }K_{\mathfrak p}\}.
$$

This is the number of finite primes in $S$ at which $\eta$ fails to be a square locally.

<!-- lean: GlobalTheory.QNorm.tReal -->
Second, for any field $H$ and element $\eta\in H$, define $t_{\mathrm{real}}(\eta)\in\mathbb N$ to be

$$
t_{\mathrm{real}}(\eta)
=
\begin{cases}
\#\{\sigma\colon H\to\mathbb R:\sigma(\eta)<0\}, & \text{if this set is finite,}\\
0, & \text{if this set is infinite.}
\end{cases}
$$

In the number-field case the set of real embeddings is finite, so this always counts the real embeddings at which $\eta$ is negative.

<!-- lean: GlobalTheory.QNorm.admitted -->
The module also defines an “admitted” condition on a finite set of primes. A finite set $S$ is admitted if for every prime $\mathfrak p\notin S$ the following two conditions hold:
1. $w_{\mathfrak p}(2)=1$;
2. there exists $\pi\in K$ such that

$$
w_{\mathfrak p}(\pi)=e(-1)
$$

and, for every prime $\mathfrak q\notin S$ with $\mathfrak q\neq\mathfrak p$,

$$
w_{\mathfrak q}(\pi)=1.
$$

Thus every prime outside $S$ is odd, and it has a separating uniformizer that is a unit at all other primes outside $S$.

<!-- lean: GlobalTheory.QNorm.admitted.mono -->
**Theorem.** If $S$ is admitted and $S\subseteq T$, then $T$ is admitted.

**Proof.** Let $\mathfrak p\notin T$. Since $S\subseteq T$, we have $\mathfrak p\notin S$. By the admitted property for $S$, we get $w_{\mathfrak p}(2)=1$ and an element $\pi\in K$ with $w_{\mathfrak p}(\pi)=e(-1)$ and $w_{\mathfrak q}(\pi)=1$ for every $\mathfrak q\notin S$ with $\mathfrak q\neq\mathfrak p$. Now let $\mathfrak q\notin T$ with $\mathfrak q\neq\mathfrak p$. Again $S\subseteq T$ gives $\mathfrak q\notin S$, so $w_{\mathfrak q}(\pi)=1$. Hence the same $\pi$ witnesses the admitted condition for $T$ at $\mathfrak p$.

## 4. Quadratic data

<!-- lean: GlobalTheory.QNorm.IsQuad -->
Let $B$ be a field, let $E$ be a field with a $B$-algebra structure, and let $\iota\colon B\to E$ be the structure map. Let $c\in B$, let $\theta\in E$, and let $\tau$ be a $B$-algebra automorphism of $E$. The triple $(c,\theta,\tau)$ is called a quadratic datum if the following four conditions hold:
1. $c$ is not a square in $B$;
2. $\theta^2=\iota(c)$;
3. $\tau(\theta)=-\theta$;
4. every $x\in E$ has the form

$$
x=\iota(a)+\iota(b)\theta
$$

for some $a,b\in B$.

The four defining clauses give the basic consequences. If $(c,\theta,\tau)$ is a quadratic datum, then:
<!-- lean: GlobalTheory.QNorm.IsQuad.nonsq -->
- $c$ is not a square in $B$;
<!-- lean: GlobalTheory.QNorm.IsQuad.sq -->
- $\theta^2=\iota(c)$;
<!-- lean: GlobalTheory.QNorm.IsQuad.conj -->
- $\tau(\theta)=-\theta$;
<!-- lean: GlobalTheory.QNorm.IsQuad.span -->
- for every $x\in E$ there exist $a,b\in B$ such that $x=\iota(a)+\iota(b)\theta$.

Each of these follows immediately by unpacking the definition of a quadratic datum.
