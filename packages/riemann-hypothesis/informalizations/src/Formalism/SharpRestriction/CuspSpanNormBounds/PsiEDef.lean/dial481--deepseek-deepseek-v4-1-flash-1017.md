---
module: "src/Formalism/SharpRestriction/CuspSpanNormBounds/PsiEDef.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is purely definitional: it states no theorem or lemma. It introduces three notions used to describe local behaviour of a number-field endomorphism at a height-one prime: the residue characteristic at a prime, a splitting datum for a two-dimensional algebra equipped with an automorphism, and a local-at-prime datum containing a nonarchimedean local field, a rank-two algebra, embeddings, a trace character, and an optional splitting. No existence of such data is asserted.

<!-- lean: Formalism.MainNotions.S.Loc.resChar -->
**Definition 1 (Residue characteristic).** Let $L$ be a number field, let $\mathcal O_L$ be its ring of integers, and let $\mathfrak q$ be a height-one prime of $\mathcal O_L$. The residue characteristic $r(\mathfrak q)$ is the characteristic, as a natural number, of the residue ring $\mathcal O_L/\mathfrak q$.

<!-- lean: Formalism.MainNotions.S.Loc.SplitAt -->
**Definition 2 (Splitting at a natural number).** Let $K$ be a field equipped with a valuation relation, let $\mathcal O_K$ be its ring of integers, let $A$ be a commutative ring that is a $K$-algebra, let $\tau$ be a $K$-algebra automorphism of $A$, and let $m$ be a natural number. A splitting datum at $m$ for $(K,A,\tau)$ consists of:

- a $K$-algebra equivalence $\phi:A\to K\times K$;
- the equivariance condition $\phi(\tau(w))=\operatorname{swap}(\phi(w))$ for every $w\in A$, where $\operatorname{swap}(u,v)=(v,u)$ on $K\times K$;
- an element $q$ of $\mathcal O_K$;
- a proof that $q$ is irreducible in $\mathcal O_K$;
- the equality $(q:K)=m$ in $K$, meaning that the image of $q$ under the canonical map $\mathcal O_K\to K$ equals the image of the natural number $m$ in $K$.

<!-- lean: Formalism.MainNotions.S.Loc.LocAt -->
**Definition 3 (Local data at a prime).** Let $F$ and $E$ be number fields, let $E$ be an $F$-algebra, let $\sigma:E\to E$ be an $F$-algebra endomorphism, and let $\mathfrak p$ be a height-one prime of $\mathcal O_F$. A local datum at $\mathfrak p$ for $\sigma$ consists of the following data and conditions.

- A field $K_{\mathfrak p}$ equipped with a valuation relation and a topology. It is required to be a nonarchimedean local field and to have characteristic zero.
- A commutative ring $A_{\mathfrak p}$ equipped with a $K_{\mathfrak p}$-algebra structure, a topology, and a measurable-space structure.
- Ring homomorphisms $\iota_F:F\to K_{\mathfrak p}$ and $\iota_E:E\to A_{\mathfrak p}$ satisfying the compatibility
  $$
  \iota_E(\operatorname{algebraMap}_{F\to E}(c))
  =
  \operatorname{algebraMap}_{K_{\mathfrak p}\to A_{\mathfrak p}}(\iota_F(c))
  $$
  for every $c\in F$. Here $\operatorname{algebraMap}_{F\to E}$ is the structure map of the $F$-algebra $E$, and $\operatorname{algebraMap}_{K_{\mathfrak p}\to A_{\mathfrak p}}$ is the structure map of the $K_{\mathfrak p}$-algebra $A_{\mathfrak p}$.
- The image of $\iota_F$ is dense in $K_{\mathfrak p}$.
- The map $\iota_F$ preserves the valuation order relative to $\mathfrak p$: for all $u,v\in F$,
  $$
  \iota_F(u)\preceq_{K_{\mathfrak p}}\iota_F(v)
  \quad\Longleftrightarrow\quad
  v_{\mathfrak p}(u)\le v_{\mathfrak p}(v),
  $$
  where $\preceq_{K_{\mathfrak p}}$ is the multiplicative valuation-order relation on $K_{\mathfrak p}$ (so $0\preceq_{K_{\mathfrak p}}x$ and a uniformizer lies strictly below $1$) and $v_{\mathfrak p}$ is the multiplicative $\mathfrak p$-adic valuation on $F$ (with $v_{\mathfrak p}(0)=0$ and $v_{\mathfrak p}(\varpi)<1$ for a uniformizer $\varpi$; equivalently, the opposite inequality holds for the additive $\mathfrak p$-adic valuation).
- The $K_{\mathfrak p}$-module $A_{\mathfrak p}$ is free, and its rank is two:
  $$
  \operatorname{finrank}_{K_{\mathfrak p}} A_{\mathfrak p}=2.
  $$
- The $K_{\mathfrak p}$-linear span of the image of $\iota_E$ is all of $A_{\mathfrak p}$.
- The topology on $A_{\mathfrak p}$ is the module topology for its $K_{\mathfrak p}$-module structure.
- The measurable-space structure on $A_{\mathfrak p}$ is its Borel $\sigma$-algebra induced by the topology.
- A $K_{\mathfrak p}$-algebra automorphism $\tau_{\mathfrak p}$ of $A_{\mathfrak p}$ satisfying
  $$
  \tau_{\mathfrak p}(\iota_E(x))=\iota_E(\sigma(x))
  $$
  for every $x\in E$.
- A subring $O$ of $A_{\mathfrak p}$ defined by
  $$
  O=\{z\in A_{\mathfrak p} : z \text{ is integral over } \mathcal O_{K_{\mathfrak p}}\},
  $$
  where $\mathcal O_{K_{\mathfrak p}}$ is the ring of integers of $K_{\mathfrak p}$ and integrality is taken in the $K_{\mathfrak p}$-algebra $A_{\mathfrak p}$.
- A proof that $r(\mathfrak p)$ is prime, where $r$ is the residue characteristic from Definition 1.
- A $\mathbb Q_{r(\mathfrak p)}$-algebra structure on $K_{\mathfrak p}$, where $\mathbb Q_{r(\mathfrak p)}$ is the field of $r(\mathfrak p)$-adic numbers, such that the structure map $\mathbb Q_{r(\mathfrak p)}\to K_{\mathfrak p}$ is continuous and $K_{\mathfrak p}$ is finite-dimensional over $\mathbb Q_{r(\mathfrak p)}$.
- An additive character $\psi:A_{\mathfrak p}\to\mathbb C$, meaning a homomorphism from the additive group of $A_{\mathfrak p}$ to the multiplicative monoid of $\mathbb C$.
- The following trace-character condition: for every $y\in A_{\mathfrak p}$ there exist $a\in\mathbb Q$ and $k\in\mathbb N$ such that
  $$
  \operatorname{den}(a)=r(\mathfrak p)^k,\qquad
  \left\lVert \operatorname{Tr}_{A_{\mathfrak p}/\mathbb Q_{r(\mathfrak p)}}(y)-a\right\rVert\le 1,\qquad
  \psi(y)=\exp(2\pi i a).
  $$
  Here $\operatorname{den}(a)$ is the denominator of $a$ in lowest terms; the trace is taken with respect to the $\mathbb Q_{r(\mathfrak p)}$-algebra structure on $A_{\mathfrak p}$ obtained by first applying the structure map $\mathbb Q_{r(\mathfrak p)}\to K_{\mathfrak p}$ and then the structure map $K_{\mathfrak p}\to A_{\mathfrak p}$; the norm is the $r(\mathfrak p)$-adic norm on $\mathbb Q_{r(\mathfrak p)}$; and $a$ is embedded in $\mathbb Q_{r(\mathfrak p)}$ in the inequality and in $\mathbb C$ in the equality.
- An optional splitting datum: either no splitting datum, or a splitting datum at $r(\mathfrak p)$ for $(K_{\mathfrak p},A_{\mathfrak p},\tau_{\mathfrak p})$ in the sense of Definition 2.
