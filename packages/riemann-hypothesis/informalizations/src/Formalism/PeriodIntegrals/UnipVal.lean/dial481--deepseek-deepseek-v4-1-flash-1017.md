---
module: "src/Formalism/PeriodIntegrals/UnipVal.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces three local invariants for a height-one prime $\mathfrak w$ of a number field $K$: an integer valuation $v_{\mathfrak w}$ on $K$, the residue characteristic $c_{\mathfrak w}$, and the ramification weight $r_{\mathfrak w}=v_{\mathfrak w}(c_{\mathfrak w})$. It then defines a proposition, not proved in the module, asserting that $v_{\mathfrak w}$ on nonzero natural numbers is controlled entirely by the residue characteristic: a nonzero natural number $n$ contributes $r_{\mathfrak w}$ times the exponent of $c_{\mathfrak w}$ in $n$, and a product of equal powers of two distinct primes contributes only when the residue characteristic is one of those primes.

**Local valuation.** Let $K$ be a number field and let $\mathfrak w$ be a height-one prime of the ring of integers $\mathcal O_K$. For $x\in K$, define $v_{\mathfrak w}(x)$ to be the exponent of $\mathfrak w$ in the principal fractional ideal $x\mathcal O_K$ when $x\neq 0$, and set $v_{\mathfrak w}(0)=0$ by convention. Equivalently, it is the integer obtained by taking the fractional-ideal multiplicity at $\mathfrak w$ of the principal fractional ideal $x\mathcal O_K$ (with multiplicity $0$ assigned to the zero ideal). Thus $v_{\mathfrak w}$ is an integer-valued function on $K$.

**Residue characteristic.** For a number field $F$ and a height-one prime $\mathfrak p$ of $\mathcal O_F$, let $c_{\mathfrak p}$ be the characteristic of the quotient $\mathcal O_F/\mathfrak p$, regarded as a natural number, with $0$ representing characteristic zero. This is the residue characteristic at $\mathfrak p$.

**Ramification weight.** Let $K$ be a number field and let $\mathfrak w$ be a height-one prime of $\mathcal O_K$. Regard the natural number $c_{\mathfrak w}$ as an element of $K$ under the natural embedding, and set $r_{\mathfrak w}=v_{\mathfrak w}(c_{\mathfrak w})$. This integer is the ramification weight used in the proposition below.

**The proposition.** The module defines the following proposition. For every number field $K$ and every height-one prime $\mathfrak w$ of $\mathcal O_K$, the following two statements hold.

(i) For every nonzero natural number $n$,
$$ v_{\mathfrak w}(n)=r_{\mathfrak w}\,\nu_{c_{\mathfrak w}}(n), $$
where $\nu_{c_{\mathfrak w}}(n)$ is the exponent of $c_{\mathfrak w}$ in the prime factorization of $n$, and $n$ is viewed as an element of $K$ via the natural embedding.

(ii) For all distinct prime natural numbers $q_1,q_2$ and every natural number $m$, after applying the canonical embeddings of $\mathbb Z$ and $\mathbb N$ into $\mathbb R$,
$$ \iota\bigl(v_{\mathfrak w}(q_1^m q_2^m)\bigr)
= \iota(r_{\mathfrak w})\cdot
\begin{cases}
\iota(m), & c_{\mathfrak w}=q_1 \text{ or } c_{\mathfrak w}=q_2,\\
0, & \text{otherwise,}
\end{cases} $$
where $\iota$ denotes the canonical map into $\mathbb R$ and $q_1^m q_2^m$ is viewed as an element of $K$ via the natural embedding.

The module introduces this proposition as a definition; it contains no proof of it.
