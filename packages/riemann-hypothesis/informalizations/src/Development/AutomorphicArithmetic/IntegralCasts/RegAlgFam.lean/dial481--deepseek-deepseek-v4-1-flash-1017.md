---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/RegAlgFam.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two results. The first is an elementary pairing lemma for multisets of equal cardinality. The second uses that lemma to give a necessary and sufficient criterion for a multiset-valued function on the complex embeddings of a totally complex field to arise as the exponent function of a regular algebraic infinity type. The central idea is to pair the prescribed values at each embedding with the prescribed values at its complex conjugate, then choose one representative from each conjugate pair of embeddings so that the resulting family of pairs is conjugation-symmetric.

<!-- lean: UpperTheory.RegAlgFam.exists_pairs -->
**Lemma 1 (Pairing multisets of equal cardinality).** Let $X$ be a type and let $M,N$ be multisets over $X$. If $M$ and $N$ have the same cardinality, then there is a multiset $P$ of ordered pairs from $X\times X$ such that the multiset of first coordinates of $P$ is $M$, and the multiset of second coordinates of $P$ is $N$.

**Proof.** Choose list representatives $u$ and $v$ of $M$ and $N$. Equality of cardinalities means that $u$ and $v$ have the same length. Pair the entries position by position, forming the list of ordered pairs $(u_i,v_i)$. The multiset of first coordinates of this paired list is exactly $M$, and the multiset of second coordinates is exactly $N$. Hence the required multiset $P$ exists. $\square$

Recall that an infinity type of degree $n$ assigns to each complex embedding a finite multiset of ordered pairs of complex numbers, subject to a degree condition, an integrality condition on the two entries of each pair, and a conjugation-symmetry condition. Its exponent multiset at an embedding is the multiset of first coordinates of the pairs assigned to that embedding. An infinity type is regular when all of these exponent multisets have no repeated entries, and algebraic when every exponent is an integer translate of $((n:\mathbb C)-1)/2$; regular algebraic means both properties hold.

<!-- lean: UpperTheory.RegAlgFam.exists_iff -->
**Theorem 2 (Criterion for regular algebraic infinity types).** Let $F$ be a field satisfying the totally complex hypothesis, let $n\in\mathbb N$, and let $\mu$ assign to every complex embedding $\tau:F\to\mathbb C$ a multiset of complex numbers. Assume that $\mu(\tau)$ has cardinality $n$ for every $\tau$. Put

$$
c=\frac{(n:\mathbb C)-1}{2}.
$$

Write $\mathrm{Exp}_t(\tau)$ for the exponent multiset of an infinity type $t$ at $\tau$. Then the following are equivalent:

$$
\exists t\ \bigl(t\text{ is regular algebraic and }\forall \tau,\ \mathrm{Exp}_t(\tau)=\mu(\tau)\bigr)
$$

$$
\Longleftrightarrow\quad
\forall \tau,\quad \mu(\tau)\text{ has no repeated entries and }
\forall z\in\mu(\tau),\ \exists m\in\mathbb Z,\ z=m+c.
$$

**Proof.** First suppose that such a regular algebraic infinity type $t$ exists and satisfies $\mathrm{Exp}_t(\tau)=\mu(\tau)$ for every embedding $\tau$. Fix $\tau$. Regularity of $t$ says that $\mathrm{Exp}_t(\tau)$ has no repeated entries, so after transporting along the equality $\mathrm{Exp}_t(\tau)=\mu(\tau)$, the multiset $\mu(\tau)$ also has no repeated entries. Algebraicity of $t$ says that every element of $\mathrm{Exp}_t(\tau)$ is an integer translate of $c$. Hence every $z\in\mu(\tau)$ has the form $z=m+c$ for some integer $m$. This proves the forward implication.

Conversely, assume that for every $\tau$, the multiset $\mu(\tau)$ has no repeated entries and every $z\in\mu(\tau)$ is of the form $z=m+c$ with $m\in\mathbb Z$. For each $\tau$, the multisets $\mu(\tau)$ and $\mu(\bar\tau)$ both have cardinality $n$, by the cardinality hypothesis and the fact that conjugation is an involution on complex embeddings. By Lemma 1, choose a multiset $R_\tau$ of ordered pairs whose first-coordinate multiset is $\mu(\tau)$ and whose second-coordinate multiset is $\mu(\bar\tau)$.

The totally complex hypothesis is used here to ensure that no complex embedding is fixed by conjugation. Thus the conjugation action on complex embeddings has two-element orbits. Choose one representative from each conjugate pair of embeddings, and define

$$
Q_\tau=
\begin{cases}
R_\tau, & \tau\text{ is chosen},\\
\mathrm{swap}\bigl(R_{\bar\tau}\bigr), & \tau\text{ is not chosen}.
\end{cases}
$$

Then the first-coordinate multiset of $Q_\tau$ is $\mu(\tau)$ in both cases: if $\tau$ is chosen this is immediate from the definition of $R_\tau$, and if not, then the first coordinates of $\mathrm{swap}(R_{\bar\tau})$ are the second coordinates of $R_{\bar\tau}$, namely $\mu(\bar{\bar\tau})=\mu(\tau)$. By construction we also have

$$
Q_{\bar\tau}=\mathrm{swap}(Q_\tau)
$$

for every $\tau$, which is exactly the conjugation-symmetry condition required for an infinity type.

Now form the infinity type $t$ whose pair multiset at $\tau$ is $Q_\tau$. The degree condition holds because the first-coordinate multiset of $Q_\tau$ is $\mu(\tau)$, and $\mu(\tau)$ has cardinality $n$; projection onto the first coordinate preserves cardinality. For the integrality condition, take any pair $(a,b)\in Q_\tau$. Then $a\in\mu(\tau)$ and $b\in\mu(\bar\tau)$. By the assumed property, $a=m+c$ and $b=l+c$ for some integers $m,l$. Hence $a-b=m-l\in\mathbb Z$, so the two entries of the pair differ by an integer. Therefore $t$ is a well-defined infinity type of degree $n$.

Finally, the exponent multiset of $t$ at $\tau$ is the first-coordinate multiset of $Q_\tau$, namely $\mu(\tau)$. Regularity follows from the assumed absence of repeated entries in each $\mu(\tau)$, and algebraicity follows from the assumed representation of every element of $\mu(\tau)$ as $m+c$. Thus $t$ is regular algebraic and realizes the prescribed exponent function $\mu$. This proves the reverse implication. $\square$
