---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/ImportsTer.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The two results here show that every neighborhood of zero absorbs the integral elements after multiplication by a single positive integer. Locally, a neighborhood of zero in the completion at a height-one prime absorbs the entire local integer ring. Globally, a neighborhood of zero in the finite adele ring absorbs all integral finite adeles. The central idea is to use a positive integer whose local absolute value at the given prime is less than one, and then, in the global case, to reduce the neighborhood condition to finitely many local conditions and multiply the resulting local multipliers.

Let $F$ be a number field with ring of integers $\mathcal O_F$. For a height-one prime $v$ of $\mathcal O_F$, let $F_v$ be the completion of $F$ at $v$, equipped with its $v$-adic valuation $|\cdot|_v$, and let $\mathcal O_v = \{x \in F_v : |x|_v \le 1\}$ be its valuation ring of $v$-adic integers. The finite adele ring $\mathbb A_F$ is the restricted product of the completions $F_v$ over all height-one primes $v$, with respect to the local integer rings $\mathcal O_v$. Natural scalar multiples such as $M\cdot x$ and $N\cdot a$ are taken in the additive groups; in a field or a ring they agree with multiplication by the corresponding integer.

<!-- lean: GlobalTheory.LocalNormBound.local_bound -->
**Theorem 1 (Local absorption of the integer ring).** Let $F$ be a number field, let $v$ be a height-one prime of $\mathcal O_F$, and let $G\subseteq F_v$ be a neighborhood of $0$. Then there exists a positive integer $M$ such that

$$
M\cdot x\in G
$$

for every $x\in\mathcal O_v$.

Proof. By the definition of the valuation topology on $F_v$, there is a real number $\gamma>0$ such that every $y\in F_v$ with $|y|_v<\gamma$ lies in $G$. Let

$$
q=\#(\mathcal O_F/v)
$$

be the absolute norm of the prime ideal $v$. Since $v$ is nonzero, the quotient $\mathcal O_F/v$ is finite and nonempty, so $q>0$, and by Lagrange's theorem on the additive group $\mathcal O_F/v$ the integer $q$ belongs to $v$. Hence $|q|_v<1$. Therefore the powers $q^r$ tend to $0$ in $F_v$, so we may choose $r\ge 0$ with $|q^r|_v<\gamma$. Put $M=q^r$. For $x\in\mathcal O_v$, we have $|x|_v\le 1$, and hence

$$
|M\cdot x|_v=|q^r x|_v=|q^r|_v\,|x|_v\le |q^r|_v<\gamma.
$$

Thus $M\cdot x\in G$. Since $M>0$, this proves the theorem. $\square$

<!-- lean: GlobalTheory.LocalNormBound.main -->
**Theorem 2 (Global absorption of integral finite adeles).** Let $F$ be a number field and let $U\subseteq\mathbb A_F$ be a neighborhood of $0$ in the finite adele ring. Then there exists a positive integer $N$ such that for every $a\in\mathbb A_F$ whose components satisfy $a_v\in\mathcal O_v$ for every height-one prime $v$, one has

$$
N\cdot a\in U.
$$

Proof. Let

$$
\Phi:\prod_v \mathcal O_v\longrightarrow \mathbb A_F
$$

be the natural inclusion of the full product of the local integer rings into the restricted product, and let $z=(0)_v$ be the zero element of $\prod_v\mathcal O_v$. The restricted product topology makes $\Phi$ continuous, and $\Phi(z)=0$. Since $U$ is a neighborhood of $0$ in $\mathbb A_F$, the preimage $\Phi^{-1}(U)$ is a neighborhood of $z$ in $\prod_v\mathcal O_v$. By the definition of the product topology, there is a finite set $I$ of height-one primes and, for each $v\in I$, a neighborhood $T_v$ of $0$ in $\mathcal O_v$ such that every point $b\in\prod_v\mathcal O_v$ with $b_v\in T_v$ for all $v\in I$ satisfies $\Phi(b)\in U$.

For $v\in I$, the subspace topology on $\mathcal O_v$ gives a neighborhood $W_v$ of $0$ in $F_v$ such that $W_v\cap\mathcal O_v\subseteq T_v$. Apply Theorem 1 to $W_v$: there is a positive integer $m_v$ with $m_v\cdot \mathcal O_v\subseteq W_v$. Since $\mathcal O_v$ is closed under integer multiples, also $m_v\cdot\mathcal O_v\subseteq\mathcal O_v$, so

$$
m_v\cdot\mathcal O_v\subseteq W_v\cap\mathcal O_v\subseteq T_v.
$$

Set

$$
N=\prod_{v\in I} m_v.
$$

This is a positive integer. Let $a\in\mathbb A_F$ satisfy $a_v\in\mathcal O_v$ for every $v$. For $v\in I$, write $N=m_v k_v$. Since $a_v\in\mathcal O_v$, also $k_v\cdot a_v\in\mathcal O_v$. The choice of $m_v$ therefore gives

$$
N\cdot a_v=m_v\cdot(k_v\cdot a_v)\in T_v.
$$

Thus all coordinates in the finite set $I$ lie in the required local neighborhoods, and consequently $\Phi((N\cdot a_v)_v)\in U$. Since $\Phi$ is the coordinatewise inclusion into $\mathbb A_F$, we have $\Phi((N\cdot a_v)_v)=N\cdot a$. Hence $N\cdot a\in U$, as required. $\square$
