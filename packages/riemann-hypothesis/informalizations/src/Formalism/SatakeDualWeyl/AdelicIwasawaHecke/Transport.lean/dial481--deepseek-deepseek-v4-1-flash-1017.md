---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Transport.lean"
declarations: ["Formalism.UG.P.transport_cT_map", "Formalism.UG.P.transport_bc_mem", "Formalism.UG.P.transport_symm_comp", "Formalism.UG.P.unitary_group_transport", "Formalism.UG.P.split_group_points"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bc0063ad2c0a4519b6837c2d74e531d7e08026ec6d1dd53802d1cb4368d60fde", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

This module lies in the namespace `Formalism.UG.P` and works with the declarations of `Formalism.UG`, which are available in the reference material. The module is inside a `noncomputable section`; this affects proof elaboration only, not the mathematical content of the statements.

There are no module-level variables or global assumptions: each theorem carries its own parameters. Every type variable appearing in the declarations below is explicitly a Lean `Type`, i.e. a type in universe `Type` (not a universe-polymorphic `Type u`). Thus `A`, `B`, `n`, `m`, `p`, `F`, `E`, and `R` are all types in `Type`.

We use the following notation from the reference material.

- For a ring homomorphism $\sigma$ and a matrix $M$, $cT_\sigma(M)$ is the transpose of the matrix obtained by applying $\sigma$ entrywise to $M$.
- For a subgroup $UJ_\sigma(J)$ of $GL_n(A)$, its elements are exactly the units $g$ of the matrix ring such that
  

$$
cT_\sigma(g)\,J\,g = J.
$$

- For a ring homomorphism $\phi$, $bc_\phi$ is the induced group homomorphism $GL_n(A)\to GL_n(B)$, given by applying $\phi$ entrywise to the entries of a unit matrix.
- $J.\mathrm{map}(\phi)$ denotes entrywise application of $\phi$ to the entries of $J$.
- The symbols `sigR`, `inclE`, `UPts`, and `swapR` have the meanings given in the reference material.

---

## D1. `Formalism.UG.P.transport_cT_map`

Let $A$ and $B$ be commutative rings. Let

$$
\sigma:A\to A,\qquad \sigma':B\to B
$$

be ring endomorphisms, and let

$$
\phi:A\to B
$$

be a ring homomorphism. Assume

$$
\phi\circ\sigma = \sigma'\circ\phi.
$$

Let $m,p$ be arbitrary types, with no finiteness or decidable-equality assumptions, and let

$$
M\in M_{m,p}(A).
$$

Then

$$
cT_{\sigma'}(\phi(M)) = \phi(cT_\sigma(M)),
$$

where $\phi(M)$ means entrywise application of $\phi$ to $M$.

Proof: compare entries. For indices $i$ and $j$, the left-hand side is

$$
\sigma'(\phi(M_{j,i})),
$$

while the right-hand side is

$$
\phi(\sigma(M_{j,i})).
$$

The assumed equality $\phi\circ\sigma=\sigma'\circ\phi$ gives exactly these two values. No earlier theorem from the module is used.

---

## D2. `Formalism.UG.P.transport_bc_mem`

Let $A$ and $B$ be commutative rings. Let $n$ be a type with `Fintype n` and `DecidableEq n`. Let

$$
\sigma:A\to A,\qquad \sigma':B\to B
$$

be ring endomorphisms, let $\phi:A\to B$ be a ring homomorphism, and assume

$$
\phi\circ\sigma = \sigma'\circ\phi.
$$

Let

$$
J\in M_n(A),\qquad g\in GL_n(A).
$$

If

$$
g\in UJ_\sigma(J),
$$

then

$$
bc_\phi(g)\in UJ_{\sigma'}(\phi(J)).
$$

Equivalently, from

$$
cT_\sigma(g)\,J\,g=J
$$

one concludes

$$
cT_{\sigma'}(\phi(g))\,\phi(J)\,\phi(g)=\phi(J).
$$

Proof: first use D1 with $M=g$ to rewrite

$$
cT_{\sigma'}(\phi(g)) = \phi(cT_\sigma(g)).
$$

Then use that entrywise application of $\phi$ respects matrix multiplication, together with the assumption $cT_\sigma(g)Jg=J$, to obtain

$$
\phi(cT_\sigma(g))\,\phi(J)\,\phi(g)
  = \phi(cT_\sigma(g)Jg)
  = \phi(J).
$$

Thus D2 depends on D1 and on multiplicativity of entrywise matrix mapping.

---

## D3. `Formalism.UG.P.transport_symm_comp`

Let $A$ and $B$ be commutative rings. Let

$$
\sigma:A\to A,\qquad \sigma':B\to B
$$

be ring endomorphisms, and let

$$
\phi:A\simeq B
$$

be a ring equivalence. Assume

$$
(\phi:A\to B)\circ\sigma = \sigma'\circ(\phi:A\to B).
$$

Then the inverse equivalence $\phi^{-1}:B\to A$ satisfies

$$
(\phi^{-1}:B\to A)\circ\sigma'
  =
  \sigma\circ(\phi^{-1}:B\to A).
$$

Proof: let $b\in B$, and put $a=\phi^{-1}(b)$. Applying the assumed compatibility to $a$ gives

$$
\phi(\sigma(a)) = \sigma'(\phi(a)) = \sigma'(b).
$$

Applying $\phi^{-1}$ to both sides gives

$$
\sigma(\phi^{-1}(b)) = \phi^{-1}(\sigma'(b)),
$$

which is the desired equality. No earlier theorem from the module is used.

---

## D4. `Formalism.UG.P.unitary_group_transport`

This theorem proves the proposition `Formalism.UG.UJTransport`. Explicitly, it states the following.

For every pair of commutative rings $A,B$, every type $n$ with `Fintype n` and `DecidableEq n`, every pair of ring endomorphisms

$$
\sigma:A\to A,\qquad \sigma':B\to B,
$$

every ring equivalence $\phi:A\simeq B$, and every compatibility equality

$$
(\phi:A\to B)\circ\sigma = \sigma'\circ(\phi:A\to B),
$$

the following holds. For every matrix

$$
J\in M_n(A),
$$

there exists a group isomorphism

$$
e: UJ_\sigma(J)\;\cong\; UJ_{\sigma'}(\phi(J))
$$

such that for every $g\in UJ_\sigma(J)$,

$$
(e(g):GL_n(B)) = bc_\phi(g).
$$

Here $e(g)$ is regarded as an element of $GL_n(B)$ by forgetting the subgroup membership, and $\phi(J)$ is entrywise application of $\phi$ to $J$.

Proof: first apply D3 to get the inverse compatibility

$$
(\phi^{-1}:B\to A)\circ\sigma'
  =
  \sigma\circ(\phi^{-1}:B\to A).
$$

Define the forward map on $UJ_\sigma(J)$ by $g\mapsto bc_\phi(g)$. Its target membership is exactly D2. Define the inverse map on $UJ_{\sigma'}(\phi(J))$ by $h\mapsto bc_{\phi^{-1}}(h)$. Its membership in $UJ_\sigma(J)$ follows from D2 applied to $\phi^{-1}$ and to the matrix $\phi(J)$, using that entrywise mapping by $\phi$ and then by $\phi^{-1}$ returns the original matrix. The two maps are mutually inverse because the induced maps $bc_\phi$ and $bc_{\phi^{-1}}$ compose to the identity on $GL_n$. Multiplicativity follows because $bc_\phi$ is a group homomorphism. This constructs the required multiplicative equivalence, and its underlying element map is $bc_\phi$ by construction.

---

## D5. `Formalism.UG.P.split_group_points`

This theorem proves the proposition `Formalism.UG.SplitPts`. Explicitly, it states the following.

Let $F$ be a field, let $E$ be a commutative ring with an $F$-algebra structure, and let $n$ be a type with `Fintype n` and `DecidableEq n`. Let

$$
\sigma:E\to_F E
$$

be an $F$-algebra endomorphism of $E$, and let

$$
J\in M_n(E).
$$

Let $R$ be a commutative ring with an $F$-algebra structure, and let

$$
\phi: E\otimes_F R \simeq R\times R
$$

be a ring equivalence. Assume that for every $x\in E\otimes_F R$,

$$
\phi(\operatorname{sigR}(\sigma,R)(x))
  =
  \operatorname{swapR}(R)(\phi(x)).
$$

Then there exists a group isomorphism

$$
e:
  \operatorname{UPts}_{\sigma,J}(R)
  \;\cong\;
  UJ_{\operatorname{swapR}(R)}
  \left(
    J.\mathrm{map}\bigl((\phi:E\otimes_F R\to R\times R)\circ \operatorname{inclE}(R)\bigr)
  \right)
$$

such that for every $g\in \operatorname{UPts}_{\sigma,J}(R)$,

$$
(e(g):GL_n(R\times R))
  =
  bc_\phi(g).
$$

Here `sigR` is the ring endomorphism of $E\otimes_F R$ induced by $\sigma$ and the identity on $R$, `inclE` is the natural inclusion $E\to E\otimes_F R$, `swapR` is the coordinate-swap ring homomorphism on $R\times R$, and `UPts` is the subgroup $UJ_{\operatorname{sigR}(\sigma,R)}(J.\mathrm{map}(\operatorname{inclE}))$.

Proof: the assumed pointwise equality

$$
\phi(\operatorname{sigR}(\sigma,R)(x))
  =
  \operatorname{swapR}(R)(\phi(x))
$$

is exactly the compatibility equality

$$
(\phi:E\otimes_F R\to R\times R)\circ \operatorname{sigR}(\sigma,R)
  =
  \operatorname{swapR}(R)\circ(\phi:E\otimes_F R\to R\times R).
$$

Apply D4 with

$$
A=E\otimes_F R,\qquad
  B=R\times R,\qquad
  \sigma=\operatorname{sigR}(\sigma,R),\qquad
  \sigma'=\operatorname{swapR}(R),
$$

with the ring equivalence $\phi$, and with the matrix

$$
J.\mathrm{map}(\operatorname{inclE}(R)).
$$

D4 gives a multiplicative equivalence

$$
UJ_{\operatorname{sigR}(\sigma,R)}
  \bigl(J.\mathrm{map}(\operatorname{inclE}(R))\bigr)
  \cong
  UJ_{\operatorname{swapR}(R)}
  \left(
    (J.\mathrm{map}(\operatorname{inclE}(R))).\mathrm{map}(\phi)
  \right)
$$

whose underlying map is $bc_\phi$. The left-hand side is precisely $\operatorname{UPts}_{\sigma,J}(R)$ by definition. The right-hand matrix is

$$
J.\mathrm{map}\bigl(\phi\circ \operatorname{inclE}(R)\bigr)
$$

by associativity of entrywise matrix mapping. Therefore D4 yields exactly the required group isomorphism and the required underlying-element formula.
