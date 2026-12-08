---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/ShortVectors.lean"
declarations: ["Formalism.HermitianLatticesTheory.shortVectors"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "67cebfb08ebe1f232622254e65c08c6d75d6bb064006146310e71167b594bed5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HermitianLatticesTheory`. It opens `MeasureTheory`, `Module`, `Metric`, and `Set`, and it opens the scoped notation `Pointwise`. It is a `noncomputable section`.

There are no ambient variables or typeclass assumptions declared once for all declarations. The only listed declaration is a closed theorem with no explicit parameters. Its statement uses only concrete Euclidean spaces over $\mathbb R$, indexed by finite sets $\mathrm{Fin}(N)$, and has no universe-polymorphic type variable.

## D1. `Formalism.HermitianLatticesTheory.shortVectors`

This theorem has no explicit arguments. Its statement is exactly the proposition `Formalism.HermitianLatticesTheory.ShortVectors`.

Unfolding that proposition, the theorem asserts the following. For every natural number $N$, every real $c$, and every real $C$, if $0<c$, then there exists a real number $B$ such that for every $\mathbb Z$-submodule

$$
\Lambda \subseteq \mathbb R^N
$$

with discrete topology and with the structure of a $\mathbb Z$-lattice in $\mathbb R^N$, if

1. every nonzero $v\in\Lambda$ satisfies $c\le \|v\|$, and  
2. $\operatorname{covolume}(\Lambda)\le C$,

then there exist vectors

$$
v_0,\dots,v_{N-1}\in \Lambda
$$

such that the family $(v_i)_{i\in \mathrm{Fin}(N)}$ is linearly independent over $\mathbb R$, and for every $i$,

$$
\|v_i\|\le B.
$$

The number $B$ is allowed to depend on $N,c,C$, but not on $\Lambda$.

### Proof description

The proof constructs

$$
B=\frac{2^{d}\,C}{\operatorname{vol}(K)\,c^{d-1}},
$$

where $d=\operatorname{finrank}_{\mathbb R}(\mathbb R^N)$ and $K$ is the closed unit ball in $\mathbb R^N$. The exponent $d-1$ is natural-number subtraction. The denominator is positive because the closed unit ball has positive real volume and $c>0$.

Fix a lattice $\Lambda$ satisfying the two hypotheses. Let $K$ be the closed unit ball. The proof notes that $K$ is compact, convex, centrally symmetric, and contains $0$ in its interior.

It then applies `Formalism.FN.existsSuccessiveMinimaVectors` to $\Lambda$ and $K$. This supplies a linearly independent family $v_i$ indexed by $\mathrm{Fin}(d)$, with each $v_i\in\Lambda$, together with the positive successive minima

$$
m_i=\operatorname{succMin}(\Lambda,K,i+1),
$$

such that $v_i\in m_i\cdot K$.

Next it applies `Formalism.FN.minkowskiIIUpper` with the Lebesgue measure on $\mathbb R^N$, the lattice $\Lambda$, and the same body $K$. This gives

$$
\operatorname{vol}(K)\prod_i m_i
\le 2^d\,\operatorname{covolume}(\Lambda).
$$

The lower bound on nonzero lattice vectors gives $c\le \|v_i\|$ for every $i$. A private auxiliary lemma shows that if $t>0$ and $u\in t\cdot K$, then $\|u\|\le t$. Since $v_i\in m_i\cdot K$ and $m_i>0$, this yields $\|v_i\|\le m_i$. Hence $c\le m_i$ for every $i$.

A second private auxiliary lemma gives, for every index $j$,

$$
m_j\,c^{d-1}\le \prod_i m_i.
$$

Multiplying by the positive number $\operatorname{vol}(K)$ and combining the inequalities gives

$$
m_j\bigl(\operatorname{vol}(K)c^{d-1}\bigr)
=
\operatorname{vol}(K)\bigl(m_j c^{d-1}\bigr)
\le
\operatorname{vol}(K)\prod_i m_i
\le
2^d\operatorname{covolume}(\Lambda)
\le
2^d C.
$$

Therefore $m_j\le B$. Since $\|v_j\|\le m_j$, every $v_j$ has norm at most $B$.

Finally, the proof uses $\operatorname{finrank}_{\mathbb R}(\mathbb R^N)=N$ to reindex the family from $\mathrm{Fin}(d)$ to $\mathrm{Fin}(N)$. The resulting $N$ vectors lie in $\Lambda$, are linearly independent over $\mathbb R$, and are uniformly bounded by $B$. This proves the proposition `Formalism.HermitianLatticesTheory.ShortVectors`.
