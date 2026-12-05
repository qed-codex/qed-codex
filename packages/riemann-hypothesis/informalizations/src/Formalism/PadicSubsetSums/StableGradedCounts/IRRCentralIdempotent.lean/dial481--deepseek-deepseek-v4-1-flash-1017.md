---
module: "src/Formalism/PadicSubsetSums/StableGradedCounts/IRRCentralIdempotent.lean"
declarations: ["Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.isIrreducible_of", "Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.conv_char", "Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.sum_of_mul_sum_of", "Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.centralIdem_mul", "Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.centralIdem_comm_of", "Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.central_idempotent_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b9356de3184d4f9d68162b28c7688088730003d558db76e6caf9e863f7367714", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 6, "wrong": 0}
---

# Setting
The module works in the namespace `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility` and opens `Finset`. All type variables in the listed declarations lie in `Type` (Lean’s `Type`, not an arbitrary universe). The field is $\mathbb C$. Finite sums are over the indicated finite group. For a complex representation $\rho$, $\rho.character(g)$ denotes its character value at $g$. The element `MonoidAlgebra.of ℂ G g` is the basis element of the complex monoid algebra $\mathbb C[G]$ corresponding to $g$. The definitions `centralIdem` and `CentralIdempotent` are those in the reference material and are not redefined here.

The first four declarations sit in a section with ambient variables $G,V:\mathrm{Type}$, with assumptions `[Group G]`, `[Fintype G]`, `[AddCommGroup V]`, `[Module ℂ V]`, and `[FiniteDimensional ℂ V]`. D1–D3 additionally assume `[Nontrivial V]`. D4’s statement depends only on $G$ and its group and finiteness assumptions. D5–D7 have their own parameters, stated below. No new definitions or instances are introduced; all listed declarations are theorems, and no noncomputable marker occurs in this module.

### D1. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.isIrreducible_of`
Let $G$ be a finite group and let $V$ be a finite-dimensional complex vector space with $V$ nontrivial. Let $\rho$ be a complex representation of $G$ on $V$. Assume that every complex submodule $W\le V$ satisfying $\rho(g)(W)\subseteq W$ for all $g\in G$ is either $0$ or $V$. Then $\rho$ is irreducible, i.e. `ρ.IsIrreducible`. The explicit arguments are $\rho$ and the invariant-submodule hypothesis.

Proof: The irreducibility predicate is unfolded into two conditions: bottom and top subrepresentations are distinct, and every subrepresentation is bottom or top. Distinctness follows because equality of bottom and top subrepresentations would give equality of their underlying submodules, contradicting nontriviality of $V$. For an arbitrary subrepresentation, one takes its underlying invariant submodule, applies the given hypothesis, and transports the resulting equality back to the subrepresentation. No earlier listed theorem is used.

### D2. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.schur_scalar`
Let $G$ be a finite group and let $V$ be a nontrivial finite-dimensional complex vector space. Let $\rho$ be a complex representation of $G$ on $V$. Assume every invariant complex submodule of $V$ is $0$ or $V$. Let $a:G\to\mathbb C$ satisfy

$$
a(k g k^{-1})=a(g)\qquad\text{for all }g,k\in G.
$$

Then there exists $\mu\in\mathbb C$ such that

$$
\sum_{g\in G} a(g)\,\rho(g)=\mu\,\mathrm{id}_V
$$

as endomorphisms of $V$. The explicit arguments are $\rho$, the invariant-submodule hypothesis, $a$, and the conjugation-invariance hypothesis.

Proof: Set $T=\sum_{g\in G} a(g)\rho(g)$. Reindexing the sum by conjugation $g\mapsto k g k^{-1}$ and using the invariance of $a$ shows that $T$ commutes with every $\rho(k)$. Since $V$ is nonzero, finite-dimensional over the algebraically closed field $\mathbb C$, the endomorphism $T$ has an eigenvalue $\mu$. Its eigenspace is invariant under every $\rho(g)$, because $T$ commutes with every $\rho(g)$. The hypothesis therefore makes this eigenspace either $0$ or $V$. It is nonzero because $\mu$ is an eigenvalue, so it is $V$. Hence $T=\mu\,\mathrm{id}_V$.

### D3. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.conv_char`
Let $G$ be a finite group and let $V$ be a nontrivial finite-dimensional complex vector space. Let $\rho$ be a complex representation of $G$ on $V$. Assume every invariant complex submodule of $V$ is $0$ or $V$. Let $a:G\to\mathbb C$ satisfy

$$
a(k g k^{-1})=a(g)\qquad\text{for all }g,k\in G.
$$

Then there exists $\mu\in\mathbb C$ such that for every $k\in G$,

$$
\sum_{g\in G} a(g)\,\rho.character(g k)=\mu\,\rho.character(k).
$$

The explicit arguments are $\rho$, the invariant-submodule hypothesis, $a$, and the conjugation-invariance hypothesis.

Proof: Apply D2 to obtain $\mu$ with $T=\sum_g a(g)\rho(g)=\mu\,\mathrm{id}_V$. For each $k\in G$, take the trace of both sides after multiplying on the right by $\rho(k)$. On the left this gives

$$
\sum_g a(g)\,\operatorname{trace}(\rho(g)\rho(k))
=\sum_g a(g)\,\rho.character(gk),
$$

and on the right it gives $\mu\,\rho.character(k)$. Thus the desired identity holds.

### D4. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.sum_of_mul_sum_of`
Let $G$ be a finite group. For functions $A,B:G\to\mathbb C$, in the complex monoid algebra $\mathbb C[G]$,

$$
\left(\sum_{g\in G} A(g)\,g\right)
\left(\sum_{g\in G} B(g)\,g\right)
=
\sum_{k\in G}
\left(\sum_{g\in G} A(g)\,B(g^{-1}k)\right)k,
$$

where each $g$ on the right denotes the basis element `MonoidAlgebra.of ℂ G g`. The explicit arguments are $A$ and $B$. The ambient space $V$ from the section is not part of this statement.

Proof: Expand the product as a double sum over $g,h\in G$. For fixed $g$, reindex the sum over $h$ by $k=g h$, equivalently $h=g^{-1}k$. The product of basis elements $g\cdot h$ becomes the basis element $k$, and its coefficient is $A(g)B(g^{-1}k)$. Swapping the two finite sums then collects, for each $k$, the coefficient $\sum_g A(g)B(g^{-1}k)$. No earlier listed theorem is used.

### D5. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.centralIdem_mul`
Let $G$ be a finite group. Let $V$ and $W$ be finite-dimensional complex vector spaces, with $W$ nontrivial. Let $\rho$ be a complex representation of $G$ on $V$, and let $\sigma$ be a complex representation of $G$ on $W$. Assume every $\sigma$-invariant complex submodule of $W$ is either $0$ or $W$. Then there exists $\mu\in\mathbb C$ such that

$$
\mu\cdot \dim_{\mathbb C} W
=
\sum_{g\in G} \rho.character(g^{-1})\,\sigma.character(g),
$$

and

$$
\mathrm{centralIdem}(\rho)\,\mathrm{centralIdem}(\sigma)
=
\left(\frac{\dim_{\mathbb C} V}{|G|}\,\mu\right)
\mathrm{centralIdem}(\sigma)
$$

in $\mathbb C[G]$. Here $V$ is not assumed nontrivial; only $W$ is assumed nontrivial. The explicit arguments are $\rho$, $\sigma$, and the invariant-submodule hypothesis on $W$.

Proof: First one verifies that the function $g\mapsto \rho.character(g^{-1})$ is conjugation-invariant, using that characters are constant on conjugacy classes. Apply D3 to $\sigma$ with this function. This gives $\mu$ such that for every $k\in G$,

$$
\sum_{g\in G} \rho.character(g^{-1})\,\sigma.character(gk)
=
\mu\,\sigma.character(k).
$$

Evaluating at $k=1$ and using $\sigma.character(1)=\dim_{\mathbb C}W$ gives the first displayed identity.

For the second identity, unfold `centralIdem` for both $\rho$ and $\sigma$ and multiply the two sums. By D4, the product is a sum over $k\in G$ whose coefficient is

$$
\sum_{g\in G}
\left(\frac{\dim_{\mathbb C}V}{|G|}\rho.character(g^{-1})\right)
\left(\frac{\dim_{\mathbb C}W}{|G|}\sigma.character((g^{-1}k)^{-1})\right).
$$

Rewrite $(g^{-1}k)^{-1}=k^{-1}g$ and use conjugation invariance of $\sigma.character$ to replace $\sigma.character(k^{-1}g)$ with $\sigma.character(gk^{-1})$. The coefficient becomes

$$
\frac{\dim_{\mathbb C}V}{|G|}\frac{\dim_{\mathbb C}W}{|G|}
\sum_{g\in G}\rho.character(g^{-1})\sigma.character(gk^{-1}).
$$

Applying the convolution identity above at $k^{-1}$ shows this equals

$$
\left(\frac{\dim_{\mathbb C}V}{|G|}\mu\right)
\left(\frac{\dim_{\mathbb C}W}{|G|}\sigma.character(k^{-1})\right),
$$

which is exactly the coefficient of the basis element $k$ in the scalar multiple on the right. Hence the second identity holds. The proof uses D3 and then D4.

### D6. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.centralIdem_comm_of`
Let $G$ be a finite group, let $V$ be a complex vector space (not necessarily finite-dimensional), let $\rho$ be a complex representation of $G$ on $V$, and let $k\in G$. Then in $\mathbb C[G]$,

$$
\mathrm{centralIdem}(\rho)\,k
=
k\,\mathrm{centralIdem}(\rho),
$$

where $k$ denotes the basis element `MonoidAlgebra.of ℂ G k`. There is no finite-dimensionality, nontriviality, or invariant-submodule hypothesis in this statement. The explicit arguments are $\rho$ and $k$.

Proof: Unfold `centralIdem` and expand both products using distributivity. Reindex one of the sums by the conjugation automorphism $g\mapsto k^{-1}gk$. The basis elements match after this reindexing. The coefficients match because

$$
\rho.character\bigl((k^{-1}gk)^{-1}\bigr)
=
\rho.character(g^{-1}),
$$

which follows from invariance of characters under conjugation. Thus the two sums are equal. No earlier listed theorem is used.

### D7. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.central_idempotent_holds`
This theorem has no explicit arguments. It proves the proposition `CentralIdempotent` from the reference material. Equivalently, for every finite group $G$, every nontrivial finite-dimensional complex representation $\rho$ of $G$ on $V$, and every hypothesis that the only $\rho$-invariant complex submodules of $V$ are $0$ and $V$, one has

$$
\mathrm{centralIdem}(\rho)\,\mathrm{centralIdem}(\rho)
=
\mathrm{centralIdem}(\rho),
$$

and for every $x\in\mathbb C[G]$,

$$
\mathrm{centralIdem}(\rho)\,x
=
x\,\mathrm{centralIdem}(\rho).
$$

Proof: Introduce $G,V,\rho$, and the invariant-submodule hypothesis. For idempotence, first apply D5 with $\sigma=\rho$. This gives $\mu\in\mathbb C$ satisfying

$$
\mu\,\dim_{\mathbb C}V
=
\sum_{g\in G}\rho.character(g^{-1})\rho.character(g)
$$

and

$$
\mathrm{centralIdem}(\rho)^2
=
\left(\frac{\dim_{\mathbb C}V}{|G|}\mu\right)
\mathrm{centralIdem}(\rho).
$$

Next apply D1 to see that $\rho$ is irreducible. By character orthonormality for an irreducible representation,

$$
\sum_{g\in G}\rho.character(g^{-1})\rho.character(g)=|G|.
$$

Combining this with the first equation from D5 gives

$$
\frac{\dim_{\mathbb C}V}{|G|}\mu=1.
$$

The second equation from D5 then yields $\mathrm{centralIdem}(\rho)^2=\mathrm{centralIdem}(\rho)$.

For centrality, prove that $\mathrm{centralIdem}(\rho)$ commutes with every element of $\mathbb C[G]$ by linear induction on the monoid algebra. The zero case is immediate. The addition case follows from distributivity and the induction hypotheses. For a single basis element, write it as a complex scalar multiple of `MonoidAlgebra.of ℂ G g`; then D6 gives commutation with that basis element, and scalar linearity extends it to the scalar multiple. This proves the second part of `CentralIdempotent`. The proof uses D5, then D1, then character orthonormality, and finally D6.
