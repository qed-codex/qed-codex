---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterFinsumConjSubgroupFunctionExtendByZer.lean"
declarations: ["GlobalTheory.BI.cosetCocycle_mem", "GlobalTheory.BI.cosetCocycle", "GlobalTheory.BI.cosetCocycle_one", "GlobalTheory.BI.cosetCocycle_mul", "GlobalTheory.BI.inv_smul_eq_iff_conj_mem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "99e618054923a9b7c89c3662212abf66ba584f0913a619273ff99db21ff6cad6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 5, "wrong": 1}
---

# Setting

This module lies in the namespace `GlobalTheory.BI` and in a noncomputable section. All named types occurring below lie in `Type` (not in a higher universe). For D1–D6 there is an implicit ambient group type $G$ in `Type` with group structure, and an explicit subgroup $H \le G$. The quotient $G \sslash H$ is the quotient type of left cosets of $H$ in $G$; no normality of $H$ is assumed. It carries the left action of $G$ by multiplication, so $g \bullet q$ means the coset represented by $g q$. For $q : G \sslash H$, the notation $q.\mathrm{out}$ denotes a chosen representative in $G$ of the coset $q$.

The reference declarations `GlobalTheory.BI.IsChar` and `GlobalTheory.BI.ext0` are used below as in the reference material. The notation $\sum^{f}$ denotes a finite sum; in D7 the quotient is finite because $G$ is finite.

## D1. `GlobalTheory.BI.cosetCocycle_mem` (theorem)

Parameters: $G$ is implicit with `[Group G]`; $H$ is an explicit subgroup of $G$; $g : G$ and $q : G \sslash H$ are explicit.

The theorem states, for every $g : G$ and every coset $q : G \sslash H$,

$$
q.\mathrm{out}^{-1}\cdot g \cdot (g^{-1}\bullet q).\mathrm{out}\in H.
$$

Proof: first show that the class of $g^{-1} q.\mathrm{out}$ equals the class of $(g^{-1}\bullet q).\mathrm{out}$. This follows from the definition of the quotient action and the representative property of `.out`. Applying the quotient equality criterion `QuotientGroup.eq` gives

$$
(g^{-1} q.\mathrm{out})^{-1}(g^{-1}\bullet q).\mathrm{out}\in H,
$$

which after associativity and inverse simplification is the required element.

## D2. `GlobalTheory.BI.cosetCocycle` (def)

Parameters: $G$ is implicit with `[Group G]`; $H$ is an explicit subgroup of $G$; $g : G$ and $q : G \sslash H$ are explicit.

For each $g : G$ and $q : G \sslash H$, the definition assigns an element

$$
\operatorname{cosetCocycle}_H(g,q)\in H
$$

whose underlying element of $G$ is

$$
q.\mathrm{out}^{-1}\cdot g \cdot (g^{-1}\bullet q).\mathrm{out}.
$$

The membership in $H$ is supplied by D1. The definition is noncomputable, since it uses chosen coset representatives.

## D3. `GlobalTheory.BI.cosetCocycle_one` (theorem)

Parameters: $G$ is implicit with `[Group G]`; $H$ is an explicit subgroup of $G$; $q : G \sslash H$ is explicit.

The theorem states that for every $q : G \sslash H$,

$$
\operatorname{cosetCocycle}_H(1,q)=1,
$$

where the first $1$ is the identity of $G$ and the right-hand $1$ is the identity of $H$.

Proof: use extensionality for elements of the subgroup $H$, reducing to an equality in $G$. Expanding the definition of `cosetCocycle`, the identity action $1^{-1}\bullet q=q$ and multiplication by $1$ reduce the underlying element to $q.\mathrm{out}^{-1}q.\mathrm{out}=1$.

## D4. `GlobalTheory.BI.cosetCocycle_mul` (theorem)

Parameters: $G$ is implicit with `[Group G]`; $H$ is an explicit subgroup of $G$; $a,b : G$ and $q : G \sslash H$ are explicit.

The theorem states that for all $a,b : G$ and $q : G \sslash H$,

$$
\operatorname{cosetCocycle}_H(ab,q)
=
\operatorname{cosetCocycle}_H(a,q)\,
\operatorname{cosetCocycle}_H(b,a^{-1}\bullet q),
$$

with multiplication on the right taken in the subgroup $H$.

Proof: use extensionality for elements of $H$, reducing to an equality in $G$. Expanding both sides, the middle factor involving the representative of $a^{-1}\bullet q$ cancels. The remaining equality uses $(ab)^{-1}=b^{-1}a^{-1}$ and the compatibility of the left action with multiplication, so that $(ab)^{-1}\bullet q=b^{-1}\bullet(a^{-1}\bullet q)$, followed by associativity.

## D5. `GlobalTheory.BI.inv_smul_eq_iff_conj_mem` (theorem)

Parameters: $G$ is implicit with `[Group G]`; $H$ is an explicit subgroup of $G$; $g : G$ and $q : G \sslash H$ are explicit.

The theorem states, for all $g : G$ and $q : G \sslash H$,

$$
g^{-1}\bullet q=q
\quad\Longleftrightarrow\quad
q.\mathrm{out}^{-1}\cdot g\cdot q.\mathrm{out}\in H.
$$

Proof: express $g^{-1}\bullet q$ as the class of $g^{-1}q.\mathrm{out}$, and express $q$ as the class of $q.\mathrm{out}$. Equality of these two quotient classes is then translated by the quotient equality criterion into membership of

$$
(g^{-1}q.\mathrm{out})^{-1}q.\mathrm{out}
=
q.\mathrm{out}^{-1}g\,q.\mathrm{out}
$$

in $H$.

## D6. `GlobalTheory.BI.cosetIndRep` (def)

Parameters: $G$ is implicit with `[Group G]`; $H$ is an explicit subgroup of $G$; $K$ and $W$ are implicit types in `Type`; `[Field K]`, `[AddCommGroup W]`, and `[Module K W]` are implicit typeclass assumptions; $\sigma$ is an explicit representation of $H$ over $K$ on $W$.

The definition constructs a representation

$$
\operatorname{cosetIndRep}_H(\sigma)
$$

of $G$ over $K$ on the function space $G \sslash H \to W$, with pointwise additive group and $K$-module structure.

For $g : G$, the associated linear map sends a function $f : G \sslash H \to W$ to the function whose value at $q : G \sslash H$ is

$$
\sigma\!\left(\operatorname{cosetCocycle}_H(g,q)\right)
\bigl(f(g^{-1}\bullet q)\bigr).
$$

Equivalently, at each coset $q$, it applies the linear map $\sigma$ of the cocycle value to the $q$-component after shifting by $g^{-1}$.

The representation laws are checked pointwise:

- For the identity of $G$, the value at $q$ is $\sigma(\operatorname{cosetCocycle}_H(1,q))(f(q))=f(q)$, using D3 and the identity law of $\sigma$.
- For $a,b : G$, the value at $q$ of the action of $ab$ is
  

$$
\sigma(\operatorname{cosetCocycle}_H(ab,q))(f((ab)^{-1}\bullet q)).
$$

  Using D4, this becomes
  

$$
\sigma(\operatorname{cosetCocycle}_H(a,q))\Bigl(
  \sigma(\operatorname{cosetCocycle}_H(b,a^{-1}\bullet q))
  \bigl(f((ab)^{-1}\bullet q)\bigr)\Bigr),
$$

  and since $(ab)^{-1}\bullet q=b^{-1}\bullet(a^{-1}\bullet q)$, this is the value of the action of $a$ applied to the action of $b$ on $f$. Thus the multiplication law holds.

No finite-dimensionality assumption on $W$ is used in this definition.

## D7. `GlobalTheory.BI.isChar_finsum_conj_ext0_of_isChar` (theorem)

Parameters: $K,L$ are explicit types in `Type`; `[Field K]`, `[Field L]`, `[Algebra K L]` are implicit typeclass assumptions; $G$ is an explicit type in `Type`; `[Group G]` and `[Finite G]` are implicit typeclass assumptions; $H$ is an explicit subgroup of $G$; $\psi : H \to L$ is explicit. The hypothesis `IsChar K L ψ` is an explicit implication premise.

The theorem states that if $\psi$ is a character over $K,L$, then the function

$$
g \mapsto \sum_{q : G \sslash H}^{f}
\operatorname{ext0}_H(\psi)\!\left(q.\mathrm{out}^{-1}\cdot g\cdot q.\mathrm{out}\right)
$$

is also a character over $K,L$. More precisely,

$$
\operatorname{IsChar}_{K,L}(\psi)
\implies
\operatorname{IsChar}_{K,L}\left(
g \mapsto \sum_{q : G \sslash H}^{f}
\operatorname{ext0}_H(\psi)(q.\mathrm{out}^{-1}g\,q.\mathrm{out})
\right).
$$

Here the first `IsChar` is for the group $H$, and the second is for the group $G$. The sum is finite because $G$ is finite.

Proof outline:

1. Unpack $\operatorname{IsChar}_{K,L}(\psi)$: there exist a natural number $n$ and a representation
   

$$
\sigma : \operatorname{Representation}_K(H,\operatorname{Fin} n \to K)
$$

   such that for every $h : H$,
   

$$
\psi(h)=\operatorname{algebraMap}_{K,L}\bigl(\operatorname{trace}_K(\sigma(h))\bigr).
$$

2. Form the induced representation
   

$$
\tau=\operatorname{cosetIndRep}_H(\sigma)
$$

   of $G$ on $G \sslash H \to (\operatorname{Fin} n \to K)$. Since $G$ is finite, the quotient is finite, so this representation space is finite-dimensional over $K$.

3. Apply the reference theorem `GlobalTheory.BI.isChar_and_isIrrChar_of_rep` to $\tau$. Only its first component is used: it gives a natural number $m$ and a representation
   

$$
\rho : \operatorname{Representation}_K(G,\operatorname{Fin} m \to K)
$$

   such that for every $g : G$,
   

$$
\operatorname{algebraMap}_{K,L}\bigl(\tau.\mathrm{character}(g)\bigr)
   =
   \operatorname{algebraMap}_{K,L}\bigl(\rho.\mathrm{character}(g)\bigr).
$$

4. Compute $\tau.\mathrm{character}(g)$. The linear map $\tau(g)$ on functions $G \sslash H \to (\operatorname{Fin} n \to K)$ is a block permutation map: at coset $q$, it applies the linear map $\sigma(\operatorname{cosetCocycle}_H(g,q))$ to the component at $g^{-1}\bullet q$. An auxiliary trace formula for such block permutation maps says that its trace is the sum, over cosets fixed by $q\mapsto g^{-1}\bullet q$, of the trace of the corresponding block, and is zero on non-fixed cosets. Hence
   

$$
\tau.\mathrm{character}(g)
   =
   \sum_{q : G \sslash H}
   \begin{cases}
   \operatorname{trace}_K\!\left(\sigma(\operatorname{cosetCocycle}_H(g,q))\right),&
   g^{-1}\bullet q=q,\\
   0,& g^{-1}\bullet q\ne q.
   \end{cases}
$$

5. Compare the two sides after applying $\operatorname{algebraMap}_{K,L}$ and distributing over the finite sum. For each $q : G \sslash H$:

   - If $g^{-1}\bullet q=q$, then D5 gives
     

$$
q.\mathrm{out}^{-1}g\,q.\mathrm{out}\in H.
$$

     In this case the subgroup element represented by $q.\mathrm{out}^{-1}g\,q.\mathrm{out}$ is exactly $\operatorname{cosetCocycle}_H(g,q)$, because $(g^{-1}\bullet q).\mathrm{out}=q.\mathrm{out}$. Therefore
     

$$
\operatorname{ext0}_H(\psi)(q.\mathrm{out}^{-1}g\,q.\mathrm{out})
     =
     \psi(\operatorname{cosetCocycle}_H(g,q)),
$$

     which by the choice of $\sigma$ equals
     

$$
\operatorname{algebraMap}_{K,L}\!\left(
     \operatorname{trace}_K(\sigma(\operatorname{cosetCocycle}_H(g,q)))
     \right).
$$

   - If $g^{-1}\bullet q\ne q$, then by the contrapositive of D5,
     

$$
q.\mathrm{out}^{-1}g\,q.\mathrm{out}\notin H.
$$

     Hence $\operatorname{ext0}_H(\psi)$ vanishes at this element, and the corresponding conditional trace term is also zero.

6. Therefore, for every $g : G$,
   

$$
\sum_{q : G \sslash H}^{f}
   \operatorname{ext0}_H(\psi)(q.\mathrm{out}^{-1}g\,q.\mathrm{out})
   =
   \operatorname{algebraMap}_{K,L}\bigl(\tau.\mathrm{character}(g)\bigr)
   =
   \operatorname{algebraMap}_{K,L}\bigl(\rho.\mathrm{character}(g)\bigr).
$$

   Thus the displayed function is indeed a character, witnessed by the representation $\rho$.
