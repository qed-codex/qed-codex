---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/OneMemOfMulMemOfForallPrimeNotDvdStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $X$ be a finite set, and let $S$ be an additive subgroup of the group of all integer-valued functions $X \to \mathbb Z$, with addition defined pointwise. Suppose that $S$ is closed under pointwise multiplication: if $f,g \in S$, then the function $x \mapsto f(x)g(x)$ also lies in $S$. Suppose moreover that for every point $x \in X$ and every prime number $p$, there exists $f \in S$ such that $p$ does not divide the integer $f(x)$. Under these hypotheses, $S$ contains the constant function $1$, i.e. the function taking the value $1$ at every point of $X$.

This is a local-to-global principle for nonunital subrings of the product ring $\mathbb Z^X$. The prime-divisibility condition says that, at every coordinate and modulo every prime, the image of $S$ is not contained in the zero residue class. The conclusion is that the multiplicative identity of the ambient product ring already belongs to $S$.

We first record two auxiliary facts.

*Lemma 1 (Pointwise unit values).* Under the hypotheses of the theorem, for every $x \in X$ there exists $f_x \in S$ such that $f_x(x) = 1$.

*Proof.* Fix $x \in X$. The image $\{f(x) : f \in S\}$ is an additive subgroup of $\mathbb Z$, so it equals $d\mathbb Z$ for a unique nonnegative integer $d$. If $d \neq 1$, then either $d = 0$ (in which case every prime divides $d$, e.g. $2 \mid d$) or $d > 1$ (in which case $d$ has a prime divisor $p$). In either case, there is a prime $p$ dividing $d$, so $p \mid f(x)$ for every $f \in S$, contradicting the hypothesis. Hence $d = 1$, so $1 \in d\mathbb Z$, meaning there exists $f_x \in S$ with $f_x(x) = 1$. ∎

*Lemma 2 (Inclusion–exclusion closure).* Let $f_x \in S$ for each $x \in X$. For every finite subset $A \subseteq X$, the function

$$
g_A = 1 - \prod_{x \in A} (1 - f_x)
$$

belongs to $S$.

*Proof.* We induct on the finite subset $A \subseteq X$. For $A = \emptyset$, the empty product is $1$, so $g_\emptyset = 1 - 1 = 0 \in S$ because $S$ is an additive subgroup. For the inductive step, assume $g_A \in S$ and let $a \in X \setminus A$. Using the algebraic identity

$$
1 - (1 - f_a)\prod_{x \in A}(1 - f_x)
= 1 - (1 - f_a)(1 - g_A)
= f_a + g_A - f_a g_A,
$$

we see that $g_{A \cup \{a\}} = f_a + g_A - f_a g_A$. Since $f_a, g_A \in S$ and $S$ is an additive subgroup closed under pointwise multiplication, it follows that $g_{A \cup \{a\}} \in S$. ∎

Now we prove the main theorem.

<!-- lean: GlobalTheory.T.one_mem_of_mul_mem_of_forall_prime_exists_not_dvd -->
**Theorem.** Let $X$ be a finite set, and let $S$ be an additive subgroup of $\mathbb Z^X$ closed under pointwise multiplication. Assume that for every $x \in X$ and every prime $p$, there exists $f \in S$ such that $p \nmid f(x)$. Then the constant function $1$ belongs to $S$.

*Proof.* By Lemma 1, for each $x \in X$ choose a function $f_x \in S$ with $f_x(x) = 1$. Since $X$ is finite, Lemma 2 applied to $A = X$ shows that

$$
1 - \prod_{x \in X} (1 - f_x) \in S.
$$

For every $y \in X$, the factor corresponding to $x = y$ evaluates to $1 - f_y(y) = 1 - 1 = 0$, so the product $\prod_{x \in X} (1 - f_x)$ is the identically zero function on $X$. Therefore $1 = 1 - \prod_{x \in X} (1 - f_x) \in S$. ∎
