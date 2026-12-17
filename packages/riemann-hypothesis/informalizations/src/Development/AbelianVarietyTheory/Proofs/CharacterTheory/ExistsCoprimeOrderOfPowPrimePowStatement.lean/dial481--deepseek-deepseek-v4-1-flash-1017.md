---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsCoprimeOrderOfPowPrimePowStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main theorem states that for every finite group $G$, every element $x\in G$, and every prime $p$, there exists a natural number $k$ such that the order of $x^{p^k}$ is coprime to $p$. Equivalently, by raising $x$ to a sufficiently large power of $p$, one removes the entire $p$-part from the order of $x$.

**Lemma.** Let $H$ be a group and let $z\in H$ have finite order $N$. Let $q$ be a positive integer, and suppose $N=q^A M$ for some natural numbers $A$ and $M$. Then $z^{q^A}$ has order $M$.

*Proof.* Put $w=z^{q^A}$. Since
$$w^M=z^{q^A M}=z^N=1,$$
the order of $w$ divides $M$. Conversely, if $w^t=1$, then $z^{q^A t}=1$. Because $z$ has order $N$, this implies $N\mid q^A t$. Using $N=q^A M$, we obtain $q^A M\mid q^A t$, hence $M\mid t$. Thus every positive integer $t$ for which $w^t=1$ is divisible by $M$, so the order of $w$ is exactly $M$. Here positivity of $q$ is used to cancel the positive factor $q^A$. ∎

Now let $G$ be a finite group, let $x\in G$, and let $p$ be prime. Since $G$ is finite, $x$ has finite positive order; denote it by $n$. Because $p$ is prime, we may write
$$n=p^a m$$
with $a\ge 0$ and $p\nmid m$, taking $a$ to be the exact exponent of $p$ in $n$. Apply the lemma with $H=G$, $z=x$, $q=p$, $A=a$, $M=m$, and $N=n$. It follows that $x^{p^a}$ has order $m$. Since $p$ is prime and $p\nmid m$, the integer $m$ is coprime to $p$. Therefore choosing $k=a$ gives a natural number $k$ for which the order of $x^{p^k}$ is coprime to $p$.
