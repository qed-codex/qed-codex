---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/DualBasic.lean"
declarations: ["Formalism.HermitianLatticesTheory.dualBasic_mem_dual", "Formalism.HermitianLatticesTheory.dualBasic"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8ee18f3a4a63e88953202dc8fb1bcd49faa42072d8568479f4c902ab99e071c7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is a `noncomputable section` inside the namespace `Formalism.HermitianLatticesTheory`. No new notation, structures, classes, or definitions are introduced in the module; it contains only two theorems.

The first theorem lies in a section with implicit universe-polymorphic variables $R,K,V$, each of type `Type*` (so each may lie in an arbitrary universe, not necessarily ordinary `Type`), together with the following assumptions, in order:

- $R$ is a commutative ring.
- $K$ is a field with a star-ring structure.
- $K$ is an $R$-algebra.
- $V$ is an additive commutative group.
- $V$ is a $K$-module and an $R$-module.
- The $R$-module structure on $V$ is compatible with the $K$-module structure via the scalar tower condition.

The second theorem is outside that section but inside the same namespace; it has no explicit parameters. Its conclusion is the closed proposition `Formalism.HermitianLatticesTheory.DualBasic` from the reference material. That proposition quantifies over $R,K,V$ in ordinary `Type`, not `Type*`.

---

## D1. `Formalism.HermitianLatticesTheory.dualBasic_mem_dual`

This is a theorem. For arbitrary $R,K,V$ satisfying the ambient assumptions above, let

$$
h : V \to_{\star K} (V \to_K K)
$$

be a Hermitian form, let $L$ be an $R$-submodule of $V$, and let $x\in V$. Then

$$
x \in \operatorname{dual}(h,L)
\iff
\forall y\in L,\; h(y,x)\in (1 : \operatorname{Submodule}_R K).
$$

Here $(1 : \operatorname{Submodule}_R K)$ is the unit submodule of $K$ as an $R$-module, i.e. the $R$-span of $1$. The parameters $h$, $L$, and $x$ are explicit; $R,K,V$ and their typeclass assumptions are implicit section variables.

The proof is by unfolding the definition of `dual` as `Formalism.E.hdual` and simplifying the resulting membership condition. Specifically, `Formalism.E.hdual h L` is the infimum over $y\in L$ of the preimage under $(h y)$ restricted along scalars of the unit submodule of $K$. Membership in this infimum means membership in every such preimage, and membership in the preimage means exactly $h(y,x)\in (1 : \operatorname{Submodule}_R K)$. Restriction of scalars does not change the underlying value of $h y$. Thus the displayed equivalence follows directly.

---

## D2. `Formalism.HermitianLatticesTheory.dualBasic`

This is a theorem with no explicit parameters. It asserts the proposition

$$
\texttt{Formalism.HermitianLatticesTheory.DualBasic}.
$$

The proof proceeds by proving the five conjuncts of `DualBasic` in order, for arbitrary $R,K,V$ and all assumptions appearing in that proposition. It introduces an arbitrary Hermitian form $h$, a proof that $h$ is symmetric, and the hypothesis that the star of every element in the image of $R$ in $K$ again lies in the image of $R$ in $K$.

The proof first establishes three auxiliary facts.

1. **Anti-monotonicity.** If $L\le M$ are $R$-submodules of $V$, then
   

$$
\operatorname{dual}(h,M)\le \operatorname{dual}(h,L).
$$

   Indeed, if $x\in \operatorname{dual}(h,M)$, then by D1, for every $y\in M$, one has $h(y,x)\in (1 : \operatorname{Submodule}_R K)$. Since $L\le M$, the same holds for every $y\in L$, so D1 gives $x\in \operatorname{dual}(h,L)$.

2. **Star-closure of the unit submodule.** If $z\in (1 : \operatorname{Submodule}_R K)$, then
   

$$
\operatorname{star}(z)\in (1 : \operatorname{Submodule}_R K).
$$

   The proof writes $z$ as the image of some $r\in R$ under the algebra map $R\to K$. The hypothesis on $h$’s coefficient field supplies some $t\in R$ whose image is $\operatorname{star}(z)$, so $\operatorname{star}(z)$ again lies in the unit submodule.

3. **Integrality criterion.** For every $R$-submodule $L\le V$,
   

$$
\operatorname{IsIntegralLat}(h,L)
   \iff
   L\le \operatorname{dual}(h,L).
$$

   If $L$ is integral, then for $x\in L$, D1 reduces $x\in \operatorname{dual}(h,L)$ to the condition that $h(y,x)\in (1 : \operatorname{Submodule}_R K)$ for all $y\in L$, which is exactly integrality. Conversely, if $L\le \operatorname{dual}(h,L)$, then for $x,y\in L$, the fact $y\in \operatorname{dual}(h,L)$ and D1 applied to $y$ give $h(x,y)\in (1 : \operatorname{Submodule}_R K)$. Hence $L$ is integral.

Using these, the proof constructs the five components of `DualBasic`.

- The first component is the anti-monotonicity fact above.
- The second component is
  

$$
L\le \operatorname{dual}(h,\operatorname{dual}(h,L))
$$

  for every $L$. Take $x\in L$. By D1, it suffices to show $h(y,x)\in (1 : \operatorname{Submodule}_R K)$ for every $y\in \operatorname{dual}(h,L)$. Since $y\in \operatorname{dual}(h,L)$ and $x\in L$, D1 gives $h(x,y)\in (1 : \operatorname{Submodule}_R K)$. Star-closure of the unit submodule gives $\operatorname{star}(h(x,y))\in (1 : \operatorname{Submodule}_R K)$, and symmetry of $h$ identifies this with $h(y,x)$. Hence $x\in \operatorname{dual}(h,\operatorname{dual}(h,L))$.
- The third component is
  

$$
\operatorname{dual}(h,L\sqcup M)
  =
  \operatorname{dual}(h,L)\sqcap \operatorname{dual}(h,M).
$$

  The inclusion
  

$$
\operatorname{dual}(h,L\sqcup M)
  \le
  \operatorname{dual}(h,L)\sqcap \operatorname{dual}(h,M)
$$

  follows from anti-monotonicity applied to $L\le L\sqcup M$ and $M\le L\sqcup M$. For the reverse inclusion, take $x\in \operatorname{dual}(h,L)\sqcap \operatorname{dual}(h,M)$. If $y\in L\sqcup M$, write $y=l+m$ with $l\in L$ and $m\in M$. D1 for $L$ and $M$ gives $h(l,x)\in (1 : \operatorname{Submodule}_R K)$ and $h(m,x)\in (1 : \operatorname{Submodule}_R K)$. Additivity in the first variable gives
  

$$
h(y,x)=h(l,x)+h(m,x)\in (1 : \operatorname{Submodule}_R K),
$$

  so $x\in \operatorname{dual}(h,L\sqcup M)$.
- The fourth component is the integrality criterion above.
- The fifth component is
  

$$
\operatorname{IsUnimodular}(h,L)
  \iff
  \operatorname{IsIntegralLat}(h,L)
  \land
  \operatorname{dual}(h,L)\le L.
$$

  By definition, unimodularity means $\operatorname{dual}(h,L)=L$. Equality of submodules is equivalent to the two inequalities
  

$$
\operatorname{dual}(h,L)\le L
  \quad\text{and}\quad
  L\le \operatorname{dual}(h,L).
$$

  The second inequality is equivalent to integrality by the integrality criterion, and the two inequalities are then reordered to match the stated conjunction.

Thus the proof establishes all five conjuncts of `DualBasic`.
