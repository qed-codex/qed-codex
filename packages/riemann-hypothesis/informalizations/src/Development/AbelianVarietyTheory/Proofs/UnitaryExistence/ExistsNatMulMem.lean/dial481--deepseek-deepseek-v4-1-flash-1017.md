---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/ExistsNatMulMem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that for a number field $E$, an $\mathcal O_E$-submodule $L$ of $E^n$ whose $E$-linear span is all of $E^n$ has the following density property: every vector $x\in E^n$ has a positive integer multiple $d x$ lying in $L$. The central idea is denominator clearing: every element of $E$ has a nonzero integral multiple in the ring of integers, and these integral multiples can be propagated through a finite expression of $x$ as an $E$-linear combination of elements of $L$.

<!-- lean: GlobalTheory.NatMulMemUnitaryExistence.exists_nat_mul_mem -->
**Lemma 1 (Clearing denominators in a number field).** Let $E$ be a number field with ring of integers $\mathcal O_E$. For every $u\in E$, there exist a positive integer $m$ and an element $a\in\mathcal O_E$ such that, inside $E$,

$$
a = m u.
$$

Proof. Since $E$ is a number field, $u$ is algebraic over $\mathbb Q$. The standard integral-multiple fact for an algebraic element over the fraction field $\mathbb Q$ of $\mathbb Z$ gives a nonzero integer $y$ such that $y u$ is integral over $\mathbb Z$; one obtains this by clearing denominators in a monic polynomial over $\mathbb Q$ satisfied by $u$. If $y>0$, set $m=y$ and $a=y u$. If $y<0$, set $m=-y$ and $a=(-y)u=-(y u)$. In the second case $a$ is integral because integral elements are closed under negation. Thus $a$ is integral over $\mathbb Z$, hence belongs to $\mathcal O_E$, and $a=m u$. Since $y\neq 0$, the integer $m$ is positive.

<!-- lean: GlobalTheory.NatMulMemUnitaryExistence.main -->
**Theorem 2 (Positive integral multiple in a spanning integral submodule).** Let $E$ be a number field, let $n$ be a natural number, and let $L$ be an $\mathcal O_E$-submodule of $E^n$. Suppose that the $E$-linear span of $L$ is all of $E^n$. Then for every $x\in E^n$, there exists a positive integer $d$ such that $d x\in L$.

Proof. For a vector $v\in E^n$, let $P(v)$ mean that there is a positive integer $d$ with $d v\in L$. We prove $P(v)$ for every $v$ in the $E$-linear span of $L$. Since the span is all of $E^n$, this will give $P(x)$.

First, if $v\in L$, then $1\cdot v=v\in L$, so $P(v)$ holds. Also $P(0)$ holds, since $1\cdot 0=0\in L$.

For the addition step, suppose $P(y)$ and $P(z)$ hold. Choose positive integers $p,q$ such that $p y\in L$ and $q z\in L$. Then

$$
p q (y+z) = q(p y)+p(q z).
$$

A natural number acts on $E^n$ through its canonical image in $\mathcal O_E$, so because $L$ is an $\mathcal O_E$-submodule and $p y\in L$, the vector $q(p y)$ lies in $L$; similarly $p(q z)\in L$. Hence their sum lies in $L$. Since $p q$ is positive, $P(y+z)$ holds.

For the scalar step, suppose $P(w)$ holds and let $t\in E$. Choose a positive integer $r$ such that $r w\in L$. By Lemma 1 applied to $t$, choose a positive integer $k$ and an element $b\in\mathcal O_E$ such that $b=k t$ in $E$. Then

$$
(k r)(t w)=b(r w).
$$

Because $r w\in L$ and $L$ is closed under multiplication by elements of $\mathcal O_E$, the vector $b(r w)$ lies in $L$. Since $k r$ is positive, $P(t w)$ holds.

Thus $P$ holds on the generators $L$, on $0$, and is preserved by addition and by $E$-scalar multiplication; therefore it holds on the entire $E$-linear span of $L$. By hypothesis that span is $E^n$, so $P(x)$ holds for the given $x$. This gives the required positive integer $d$ with $d x\in L$.

<!-- lean: GlobalTheory.NatMulMemUnitaryExistence.target -->
**Theorem 3 (Restatement of the spanning-submodule result).** Let $E$ be a number field, let $n$ be a natural number, and let $L$ be an $\mathcal O_E$-submodule of $E^n$. If the $E$-linear span of $L$ is all of $E^n$, then for every $x\in E^n$ there exists a positive integer $d$ such that $d x\in L$.

Proof. This is exactly the assertion of Theorem 2.
