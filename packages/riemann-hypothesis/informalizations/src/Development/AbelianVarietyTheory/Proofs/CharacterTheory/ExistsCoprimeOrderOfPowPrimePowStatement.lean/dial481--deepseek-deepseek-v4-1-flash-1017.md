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

**Theorem.** Let $G$ be a finite group, let $x\in G$, and let $p$ be a prime. Then there exists $k\in\mathbb N$ such that $\gcd(\operatorname{ord}(x^{p^k}), p)=1$.

*Proof.* The module establishes the theorem by directly applying `GlobalTheory.exists_coprime_orderOf_pow_prime_pow`. Since $G$ is finite, the order $n=\operatorname{ord}(x)$ is a positive integer. Because $p$ is prime (in particular $p\ne 1$), we can factor
$$n = p^k u$$
with $k\in\mathbb N$ and $p\nmid u$. Then
$$(x^{p^k})^u = x^{p^k u} = x^n = 1,$$
so $\operatorname{ord}(x^{p^k})$ divides $u$. Since $p$ is prime and $p\nmid u$, the integer $u$ is coprime to $p$; hence its divisor $\operatorname{ord}(x^{p^k})$ is also coprime to $p$. ∎
