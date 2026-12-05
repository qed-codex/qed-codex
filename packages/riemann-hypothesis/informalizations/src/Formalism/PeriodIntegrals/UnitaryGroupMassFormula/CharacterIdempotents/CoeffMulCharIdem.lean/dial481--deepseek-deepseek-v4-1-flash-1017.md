---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/CharacterIdempotents/CoeffMulCharIdem.lean"
declarations: ["PI.CharIdemW.act_single", "PI.CharIdemW.coeff_mul_charIdem", "PI.CharIdemW.mulEq_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f643b0fc372c5720e71fca7362e52775c0808869d8f9c224fa3e6f77c07cf125", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is contained in the namespace `PI.CharIdemW`, with `CategoryTheory` and `PI.CharIdem` opened. It fixes a type $G$ in `Type` (universe $0$) together with a group structure and a finite-type structure. All representations are finite-dimensional complex representations of $G$, written $W : FDRep_{\mathbb C}(G)$. The field is $\mathbb C$, and $\mathbb C[G]$ denotes the monoid algebra of $G$ over $\mathbb C$.

For $W : FDRep_{\mathbb C}(G)$, write also $W$ for its underlying finite-dimensional complex vector space, and $\rho_W : G \to \mathrm{End}_{\mathbb C}(W)$ for its representation map. The map $\mathrm{act}_W : \mathbb C[G] \to \mathrm{End}_{\mathbb C}(W)$ is `PI.CharIdem.act W`, the algebra map induced by $\rho_W$, sending a group element $g$ to $\rho_W(g)$. The element $\mathrm{charIdem}(W) \in \mathbb C[G]$ is `PI.CharIdem.charIdem W`. Both constructions are noncomputable. This module introduces only theorems, no new definitions. The propositions `PI.CharIdemW.Scalar` and `PI.CharIdemW.MulEq` are used as defined in the reference material.

## D1. `PI.CharIdemW.act_single`

Let $W : FDRep_{\mathbb C}(G)$, let $g \in G$, and let $r \in \mathbb C$. Then

$$
\mathrm{act}_W(\delta_g r)=r\cdot \rho_W(g),
$$

where $\delta_g r$ is the element of $\mathbb C[G]$ with coefficient $r$ at $g$ and coefficient $0$ elsewhere, and the equality is in $\mathrm{End}_{\mathbb C}(W)$.

The proof unfolds `PI.CharIdem.act` as the algebra lift from $\mathbb C[G]$ to endomorphisms of $W$ determined by the representation map. Applying the defining property of this lift to a single basis element gives the result; the proof uses `MonoidAlgebra.lift_single` and simplification.

## D2. `PI.CharIdemW.coeff_mul_charIdem`

Let $W : FDRep_{\mathbb C}(G)$, let $x \in \mathbb C[G]$, and let $h \in G$. Let $\mathrm{coeff}_h$ denote the coefficient of $h$ in the basis $G$ of the monoid algebra. Then

$$
\mathrm{coeff}_h\bigl(x\cdot \mathrm{charIdem}(W)\bigr)
=
\frac{\dim_{\mathbb C}(W)}{|G|}
\,
\operatorname{tr}_{W}\!\left(\rho_W(h^{-1})\circ \mathrm{act}_W(x)\right),
$$

where $\dim_{\mathbb C}(W)$ is the complex dimension of the underlying vector space of $W$, $|G|$ is the cardinality of $G$, and the trace is taken on the underlying vector space of $W$. The product $\rho_W(h^{-1})\circ \mathrm{act}_W(x)$ is composition in the endomorphism algebra.

The proof proceeds by induction on $x$ using the induction principle for the monoid algebra.

For the basis case $x=\delta_g 1$, one computes the coefficient of $h$ in $\delta_g\cdot \mathrm{charIdem}(W)$ using the coefficient formula for `PI.CharIdem.charIdem` and the formula of D1 for the action on a single group element. After simplifying inverses, the right-hand side becomes the trace of $\rho_W(h^{-1})\circ \rho_W(g)$. Multiplicativity of $\rho_W$ identifies this with the trace of $\rho_W(h^{-1}g)$, and the definition of the character identifies that trace with the corresponding character value, matching the coefficient of $\mathrm{charIdem}(W)$.

The additive case follows because both sides are additive in $x$: coefficient extraction, multiplication by a fixed element, the action map, and trace are all additive. The scalar case follows because both sides are $\mathbb C$-linear in $x$: scalar multiplication passes through coefficient extraction, the action map, and trace, and the scalar factors commute.

## D3. `PI.CharIdemW.mulEq_of`

Given a proof $h_S$ of `PI.CharIdemW.Scalar`, the theorem concludes `PI.CharIdemW.MulEq`. Thus it is the implication

$$
\texttt{PI.CharIdemW.Scalar}\longrightarrow \texttt{PI.CharIdemW.MulEq}.
$$

There is no additional ambient $G$ in the statement: the quantifiers over groups and representations occur inside the two propositions.

The proof unfolds `PI.CharIdemW.MulEq`. Fix a finite group $G$, simple representations $V,W : FDRep_{\mathbb C}(G)$, and proofs that $V$ and $W$ are simple. One proves the required conjunction.

First assume there is an isomorphism $V\cong W$. The hypothesis `Scalar` gives

$$
\mathrm{act}_W(\mathrm{charIdem}(V))=1.
$$

To prove

$$
\mathrm{charIdem}(V)\cdot \mathrm{charIdem}(W)=\mathrm{charIdem}(W),
$$

one proves equality of coefficients at every $h\in G$. Using D2 with $x=\mathrm{charIdem}(V)$, the coefficient of the left side at $h$ becomes

$$
\frac{\dim W}{|G|}\operatorname{tr}_W\!\left(\rho_W(h^{-1})\circ \mathrm{act}_W(\mathrm{charIdem}(V))\right).
$$

Replacing the action by $1$ leaves

$$
\frac{\dim W}{|G|}\operatorname{tr}_W(\rho_W(h^{-1})).
$$

By the coefficient formula for `PI.CharIdem.charIdem W` and the definition of the character, this equals the coefficient of $h$ in $\mathrm{charIdem}(W)$.

Second assume there is no isomorphism $V\cong W$. The hypothesis `Scalar` gives

$$
\mathrm{act}_W(\mathrm{charIdem}(V))=0.
$$

For each $h\in G$, D2 with $x=\mathrm{charIdem}(V)$ shows that the coefficient of $h$ in $\mathrm{charIdem}(V)\cdot \mathrm{charIdem}(W)$ is

$$
\frac{\dim W}{|G|}\operatorname{tr}_W\!\left(\rho_W(h^{-1})\circ 0\right)=0.
$$

Since every coefficient of the zero element is $0$, this proves

$$
\mathrm{charIdem}(V)\cdot \mathrm{charIdem}(W)=0.
$$
