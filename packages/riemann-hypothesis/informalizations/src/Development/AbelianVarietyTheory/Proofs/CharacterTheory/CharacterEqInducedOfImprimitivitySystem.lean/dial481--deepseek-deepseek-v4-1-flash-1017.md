---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/CharacterEqInducedOfImprimitivitySystem.lean"
declarations: ["GlobalTheory.BI.character_eq_ind_of_imprimitive"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c49856a9b359918ddf409d90b17a6f911f58322088f44c6bf79290d49361aa80", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works in the namespace `GlobalTheory.BI` and opens that same namespace. It contains only the theorem described below; there are no definitions, structures, classes, or instances in this module, hence no noncomputable definitions are introduced. The proof of the theorem is classical.

There are no ambient variables stated outside the theorem. All data are quantified inside the theorem. The types $L$, $G$, and $V$ each lie in Lean’s `Type` (not in an arbitrary universe). The explicit data are:

- $L$: a type in `Type`, with typeclass assumptions `[Field L]` and `[CharZero L]`;
- $G$: a type in `Type`, with typeclass assumptions `[Group G]` and `[Finite G]`;
- $V$: a type in `Type`, with typeclass assumptions `[AddCommGroup V]`, `[Module L V]`, and `[FiniteDimensional L V]`;
- $\rho$: an explicit representation `Representation L G V`;
- $T$: an explicit subgroup of $G$;
- $e$: an explicit element of `Module.End L V`.

All typeclass arguments above are implicit instance arguments. The variables $L,G,V,\rho,T,e$ are explicit binders in the theorem statement.

---

## D1. `GlobalTheory.BI.character_eq_ind_of_imprimitive`

For every field $L$ of characteristic zero, every finite group $G$, every finite-dimensional $L$-vector space $V$, every representation

$$
\rho : G \to \operatorname{End}_L(V),
$$

every subgroup $T\le G$, and every endomorphism $e\in \operatorname{End}_L(V)$, the following holds.

Assume, in order:

1. $\rho$ is irreducible;
2. $e\ne 0$;
3. $e$ is idempotent, i.e. $e\cdot e=e$;
4. for every $t\in T$,
   

$$
\rho(t)\,e = e\,\rho(t);
$$

5. for every $g\in G$ with $g\notin T$,
   

$$
e\,\rho(g)\,e = 0.
$$

Then there exists a function

$$
\psi : T \to L
$$

on the underlying type of the subgroup $T$ such that:

- $\psi$ is a character over $L$, i.e. `IsChar L L ψ` holds;
- for every $g\in G$,
  

$$
\rho.\mathrm{character}(g)
  =
  \operatorname{ind}_T^\psi(g),
$$

  where `ind` is the induction operation from the reference material.

Equivalently, the character of the irreducible representation $\rho$ is induced from a character on the subgroup $T$.

### Proof description

The proof proceeds as follows.

First, the finite-type assumption `[Finite G]` is replaced by a classical `Fintype G` instance so that finite sums over $G$ can be used.

Define

$$
\psi(t)=\operatorname{Tr}_V(\rho(t)e)
\qquad (t\in T).
$$

The representation $\rho$ is restricted to the subgroup $T$, and the earlier theorem `isChar_trace_mul_idempotent` is applied to this restricted representation, to the same idempotent $e$, and to the commutativity hypothesis $\rho(t)e=e\rho(t)$ for $t\in T$. This proves

$$
\texttt{IsChar }L\,L\,\psi.
$$

Next, let

$$
\chi_0(h)=\operatorname{Tr}_V(\rho(h)e)
\qquad (h\in G).
$$

The proof shows that $\chi_0(h)$ agrees with `ext0 T ψ h` for every $h\in G$. If $h\in T$, this is immediate from the definition of $\psi$. If $h\notin T$, then using idempotence $e^2=e$, cyclicity of the trace, and the off-diagonal annihilation $e\rho(h)e=0$, one gets

$$
\operatorname{Tr}_V(\rho(h)e)=0.
$$

Thus

$$
\chi_0(h)=\operatorname{ext0}_T(\psi)(h)
$$

for all $h\in G$.

The proof then applies the earlier theorem
`GlobalTheory.sum_conj_idempotent_eq_card_smul`
to $\rho$, $T$, and $e$, using the irreducibility of $\rho$, the nonzero idempotence of $e$, the commutativity on $T$, and the annihilation outside $T$. This gives the endomorphism identity

$$
\sum_{x\in G}\rho(x)e\rho(x)^{-1}
=
|T|\cdot 1_V,
$$

where $|T|=\operatorname{Nat.card}T$.

For each $x\in G$, cyclicity of the trace and multiplicativity give

$$
\operatorname{Tr}_V\!\bigl(\rho(g)(\rho(x)e\rho(x)^{-1})\bigr)
=
\operatorname{Tr}_V\!\bigl(\rho(x^{-1}gx)e\bigr).
$$

Using the displayed sum identity, linearity of the trace, and the previous equality, the proof obtains

$$
|T|\operatorname{Tr}_V(\rho(g))
=
\sum_{x\in G}\operatorname{Tr}_V\!\bigl(\rho(x^{-1}gx)e\bigr).
$$

Finally, the definition of `ind` expresses

$$
\operatorname{ind}_T^\psi(g)
=
|T|^{-1}
\sum_{x\in G}
\operatorname{ext0}_T(\psi)(x^{-1}gx).
$$

Using the identification $\chi_0(h)=\operatorname{ext0}_T(\psi)(h)$ and the preceding sum formula, this becomes

$$
\operatorname{ind}_T^\psi(g)
=
|T|^{-1}\cdot |T|\cdot \operatorname{Tr}_V(\rho(g)).
$$

Since $T$ is a subgroup, it is nonempty, so $|T|$ is a positive natural number; since $L$ has characteristic zero, its image in $L$ is nonzero. Hence $|T|^{-1}|T|=1$, and therefore

$$
\operatorname{ind}_T^\psi(g)
=
\operatorname{Tr}_V(\rho(g))
=
\rho.\mathrm{character}(g).
$$

This proves the required equality for every $g\in G$.
