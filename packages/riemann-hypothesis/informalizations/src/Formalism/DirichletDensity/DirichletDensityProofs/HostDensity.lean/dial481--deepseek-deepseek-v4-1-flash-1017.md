---
module: "src/Formalism/DirichletDensity/DirichletDensityProofs/HostDensity.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that an arithmetic density hypothesis for the quadratic characters attached to a triple of distinct primes $q_0,q_1,q_2\equiv 3\pmod 4$ implies the corresponding host-density statement for a number field and a host tuple. The central bridge is a Frobenius–character equivalence: for primes $p$ not among the $q_i$, a condition on all arithmetic Frobenius elements above $p$ is equivalent to prescribed values of the Jacobi symbols $(p/q_i)$.

For a set $A\subseteq\mathbb N$, Dirichlet density $\delta$ means
$$
\lim_{x\to 1^+}
\frac{\sum_{\substack{p\in A\\ p\text{ prime}}}p^{-x}}
{\log(1/(x-1))}
=\delta.
$$

## Density invariance

If two sets $A$ and $B$ of natural numbers have the same prime elements, then they have the same Dirichlet density. More precisely, if $A$ has Dirichlet density $\delta$ and for every prime $p$ one has $p\in A$ if and only if $p\in B$, then $B$ also has Dirichlet density $\delta$. The reason is that the defining sum only sees primes, so the prime-indicator sets for $A$ and $B$ are identical.

## Maximality of rational primes

For a prime $p$, the principal ideal $(p)$ in $\mathbb Z$ is maximal. Indeed, $p\neq 0$ and $p$ is prime, so $(p)$ is a nonzero prime ideal. Since $\mathbb Z$ is a principal ideal domain, every nonzero prime ideal is maximal. This fact is used to ensure that the integral extension $\mathcal O_E/\mathbb Z$ has maximal ideals lying over $(p)$.

## Frobenius–character equivalence

Let $q=(q_0,q_1,q_2)$ be a triple of distinct primes, each congruent to $3$ modulo $4$. Let $E$ be a number field and let $\alpha=(\alpha_0,\alpha_1,\alpha_2)$ be a host tuple, meaning that $\alpha$ satisfies `IsMQ` for the integers $-q_i$: namely, $\alpha_i^2 = -q_i$ for each $i$ and $E = \mathbb Q(\alpha_0,\alpha_1,\alpha_2)$. Let $g=(g_0,g_1,g_2)\in\{\pm1\}^3$ be a sign vector. For a $\mathbb Q$-automorphism $\sigma$ of $E$, define
$$
\operatorname{sgn}_\alpha(\sigma)_i=
\begin{cases}
1,&\sigma(\alpha_i)=\alpha_i,\\
-1,&\sigma(\alpha_i)\neq\alpha_i.
\end{cases}
$$
Let $\chi_{q_i}(p)$ denote the Jacobi symbol $(p/q_i)$.

Fix a prime $p$ with $p\neq q_i$ for all $i$. Then the following are equivalent:

1. For every prime ideal $\mathfrak P$ of $\mathcal O_E$ lying over $(p)$, and every $\sigma\in\operatorname{Aut}_{\mathbb Q}(E)$, if $\sigma$ is an arithmetic Frobenius at $\mathfrak P$ over $\mathbb Z$ (satisfying `IsArithFrobAt`, meaning $\sigma(\mathfrak P) = \mathfrak P$ and $\sigma$ induces $x \mapsto x^p$ on $\mathcal O_E/\mathfrak P$), then $\operatorname{sgn}_\alpha(\sigma)=g$.
2. For every $i$, one has $\chi_{q_i}(p)=g_i$, where $g_i$ is identified with the integer $+1$ or $-1$.

The proof uses the maximality of $(p)$ and the lying-over theorem for integral extensions to choose a maximal ideal $\mathfrak P$ of $\mathcal O_E$ over $(p)$. The previously established host–Frobenius correspondence provides an arithmetic Frobenius $\sigma$ at $\mathfrak P$, and identifies its sign vector with the character vector: for every such $\sigma$ and every $i$,
$$
\operatorname{sgn}_\alpha(\sigma)_i=\chi_{q_i}(p).
$$
If the universal Frobenius condition holds, applying it to this $\sigma$ gives $\operatorname{sgn}_\alpha(\sigma)=g$, hence $\chi_{q_i}(p)=g_i$ for each $i$. Conversely, if $\chi_{q_i}(p)=g_i$ for all $i$, then for any prime $\mathfrak P$ over $(p)$ and any arithmetic Frobenius $\sigma$ at $\mathfrak P$, the host–Frobenius equality gives $\operatorname{sgn}_\alpha(\sigma)_i=\chi_{q_i}(p)=g_i$ for every $i$, so the sign vector equals $g$. The hypothesis $p\neq q_i$ ensures that the characters are nonzero and that the host–Frobenius correspondence applies.

## From arithmetic density to host density

The arithmetic hypothesis states that for every triple $q$ of distinct primes congruent to $3$ modulo $4$, and every sign vector $g\in\{\pm1\}^3$, the set
$$
A_{q,g}
=
\{\,n\in\mathbb N:\ \forall i,\ n\neq q_i
\text{ and }\chi_{q_i}(n)=g_i\,\}
$$
has both logarithmic density (`LogDensity`, meaning $\lim_{x\to 1^+} (x-1)\sum_{p\in A_{q,g},\ p\text{ prime}} (\log p)\, p^{-x} = 1/8$) and Dirichlet density equal to $1/8$.

The host-density conclusion states that for every such $q$, every number field $E$, every host tuple $\alpha$ for $q$, and every sign vector $g$, the set
$$
B_{q,E,\alpha,g}
=
\left\{
n\in\mathbb N:
\begin{array}{l}
\forall i,\ n\neq q_i,\ \text{and for every prime ideal }\mathfrak P\text{ of }\mathcal O_E
\text{ lying over }(n),\\
\text{and every }\sigma\in\operatorname{Aut}_{\mathbb Q}(E),\text{ if }\sigma
\text{ is an arithmetic Frobenius at }\mathfrak P,\text{ then }
\operatorname{sgn}_\alpha(\sigma)=g
\end{array}
\right\}
$$
has Dirichlet density $1/8$.

Assume the arithmetic hypothesis. Fix $q$, $E$, $\alpha$, and $g$. By the arithmetic hypothesis, the set $A_{q,g}$ has Dirichlet density $1/8$. For every prime $p$, the previous Frobenius–character equivalence shows that $p\in A_{q,g}$ if and only if $p\in B_{q,E,\alpha,g}$: the condition $p\neq q_i$ is common, and the character condition is equivalent to the Frobenius condition. Thus $A_{q,g}$ and $B_{q,E,\alpha,g}$ have the same prime elements. By density invariance, $B_{q,E,\alpha,g}$ has Dirichlet density $1/8$. This proves the host-density statement.
