---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/CardProperSubfieldElementsLt.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $g\ge 5$ be an integer. When $g$ is prime, let $\mathbb F_g$ be the finite field with $g$ elements, let $E_g$ be its algebraic closure, and for $z\in E_g$ write $p_z$ for the minimal polynomial of $z$ over $\mathbb F_g$. The main result bounds the set

$$
Z_d=\{\,z\in E_g:\ z\ne0,\ z^{g^d}=z,\ \deg p_z\ne d\,\}
$$

for prime $g\ge5$ and $d>0$, proving

$$
2d\,|Z_d|<g^d-1.
$$

Equivalently, the nonzero elements of the subfield of order $g^d$ that lie in proper subfields have cardinal less than $(g^d-1)/(2d)$. The central idea is to count such elements among roots of unity of orders $g^r-1$, where $r$ runs over $1\le r\le \lfloor d/2\rfloor$ (covering all proper divisors of $d$), and then apply elementary arithmetic estimates together with the finite-field criterion for divisibility of minimal-polynomial degrees.

For fixed $g$, define

$$
A_t=\sum_{e=0}^{t-1}\bigl(g^{e+1}-1\bigr),
$$

with the empty sum when $t=0$.

<!-- lean: GlobalTheory.GLm.SubfieldCount.sum_bound -->
**Lemma 1 (Summation bound).** If $g\ge5$ and $m\ge0$, then

$$
4A_m+4m+5\le 5g^m.
$$

**Proof.** For $m=0$, both sides equal $5$. If the inequality holds for $m$, then

$$
A_{m+1}=A_m+g^{m+1}-1,
$$

so

$$
4A_{m+1}+4(m+1)+5
=(4A_m+4m+5)+4g^{m+1}.
$$

By induction this is at most $5g^m+4g^{m+1}$. Since $g\ge5$, we have $5g^m\le g^{m+1}$, hence the expression is at most $5g^{m+1}$. $\square$

<!-- lean: GlobalTheory.GLm.SubfieldCount.five_mul_le -->
**Lemma 2 (Linear growth).** If $g\ge5$ and $m\ge0$, then

$$
5(m+1)\le g^{m+1}.
$$

**Proof.** For $m=0$, this is $5\le g$. If $5(m+1)\le g^{m+1}$, then

$$
5(m+2)=5(m+1)+5\le g^{m+1}+5.
$$

Since $g^{m+1}\ge5$, we have $g^{m+1}+5\le5g^{m+1}$, and since $g\ge5$, we have $5g^{m+1}\le g^{m+2}$. Thus $5(m+2)\le g^{m+2}$. $\square$

*Lemma 3 (Key estimate).* For every $m\ge0$,

$$
4(m+1)A_{m+1}+1<g^{2(m+1)}.
$$

**Proof.** Put $u=g^{m+1}$. Lemma 1 with $m+1$ gives

$$
4A_{m+1}+4(m+1)+5\le5u,
$$

and Lemma 2 gives $5(m+1)\le u$. Multiplying the first inequality by $m+1$ and using $5u(m+1)\le u^2$, we obtain

$$
4(m+1)A_{m+1}+4(m+1)^2+5(m+1)\le u^2.
$$

Since $4(m+1)^2+5(m+1)>1$, this implies

$$
4(m+1)A_{m+1}+1<u^2=g^{2(m+1)}.
$$

$\square$

<!-- lean: GlobalTheory.GLm.SubfieldCount.num_bound -->
**Lemma 4 (Root-count bound).** If $g\ge5$ and $d>0$, then

$$
2d\,A_{\lfloor d/2\rfloor}<g^d-1.
$$

**Proof.** If $d=2(m+1)$ is even, then $\lfloor d/2\rfloor=m+1$. Lemma 3 gives

$$
4(m+1)A_{m+1}+1<g^{2(m+1)}=g^d.
$$

Since $2dA_{\lfloor d/2\rfloor}=4(m+1)A_{m+1}$, the desired inequality follows.

If $d=1$, then $A_{\lfloor d/2\rfloor}=A_0=0$, and $0<g-1$. If $d=2(m+1)+1$ is odd with $m\ge0$, put $v=g^{2(m+1)}$. Lemma 3 gives $4(m+1)A_{m+1}+1<v$, and in particular $A_{m+1}<v/4$. Hence

$$
(4(m+1)+2)A_{m+1}+1
< v+\frac v2
<5v
\le gv
=g^d,
$$

where $g\ge5$ is used in the last comparison. Since $2dA_{\lfloor d/2\rfloor}=(4(m+1)+2)A_{m+1}$, this gives $2dA_{\lfloor d/2\rfloor}<g^d-1$. $\square$

<!-- lean: GlobalTheory.GLm.SubfieldCount.natDegree_dvd_iff -->
**Lemma 5 (Minimal-polynomial degree criterion).** Let $g$ be prime, let $z\in E_g$, and let $n\ge0$. Then

$$
\deg p_z\mid n
\quad\Longleftrightarrow\quad
z^{g^n}=z.
$$

**Proof.** Since $z$ is algebraic over $\mathbb F_g$, its minimal polynomial $p_z$ is irreducible. The standard finite-field criterion states that for an irreducible polynomial $p$ over the finite field $\mathbb F_g$, one has $p\mid X^{g^n}-X$ if and only if $\deg p\mid n$. Applying this to $p_z$, the divisibility $p_z\mid X^{g^n}-X$ is equivalent to $z^{g^n}-z=0$, because $p_z$ is the minimal polynomial of $z$. Therefore $\deg p_z\mid n$ if and only if $z^{g^n}=z$. $\square$

<!-- lean: GlobalTheory.GLm.card_proper_subfield_elements_lt -->
**Theorem (Main cardinal bound).** Let $g$ be prime with $g\ge5$, and let $d>0$. Then

$$
2d\,|Z_d|<g^d-1.
$$

**Proof.** For $e\ge0$, set

$$
R_e=\{\,z\in E_g:\ z^{g^{e+1}-1}=1\,\},
$$

and define

$$
S_d=\bigcup_{e=0}^{\lfloor d/2\rfloor-1}R_e.
$$

We first show that $Z_d\subseteq S_d$. Take $z\in Z_d$, and put $r=\deg p_z$. By Lemma 5 with $n=d$, the condition $z^{g^d}=z$ gives $r\mid d$. Since $z$ is algebraic over $\mathbb F_g$, its minimal polynomial $p_z$ has positive degree, so $r>0$. Because $r\ne d$, we may write $d=kr$ with $k\ge2$; here $d>0$ is used. Hence $2r\le d$, so $r\le\lfloor d/2\rfloor$. Set $e=r-1$. Then $e<\lfloor d/2\rfloor$. Lemma 5 with $n=r$, using $r\mid r$, gives $z^{g^r}=z$. Since $z\ne0$ and $g^r>1$, this implies $z^{g^r-1}=1$, so $z\in R_e\subseteq S_d$. Thus $Z_d\subseteq S_d$.

For each $e$, the set $R_e$ consists of roots of the polynomial $X^{g^{e+1}-1}-1$, whose degree is $g^{e+1}-1$. Therefore $|R_e|\le g^{e+1}-1$. Hence

$$
|Z_d|\le |S_d|
\le \sum_{e=0}^{\lfloor d/2\rfloor-1}\bigl(g^{e+1}-1\bigr)
=A_{\lfloor d/2\rfloor}.
$$

Multiplying by $2d$ and applying Lemma 4 yields

$$
2d\,|Z_d|
\le 2d\,A_{\lfloor d/2\rfloor}
<g^d-1.
$$

This proves the theorem. $\square$
