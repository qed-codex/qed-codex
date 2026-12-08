---
module: "src/ReciprocityTheory/GaloisValuations/ContinuousConstSMulQuotient.lean"
declarations: ["ReciprocityTheory.Gal.H1ur", "ReciprocityTheory.Gal.continuous_mkQ"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1f64162f8ccd0e2ef03322d9378131f9d5473f40f4a76f7892659e2fbb4c81a7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 10, "verified": 2, "wrong": 8}
---

# Setting

The module is in the namespace `ReciprocityTheory.Gal` and is a `noncomputable section`; all definitions below are noncomputable. All type variables are universe-polymorphic; none is forced to lie in `Type` rather than in an arbitrary universe.

The ambient variables are:

- $R$, a commutative ring.
- $G$, a group with a topology.
- $M$, an abelian group with an $R$-module structure, a topology making it a topological additive group, and continuous constant scalar multiplication by $R$.
- $\rho : \operatorname{Representation}_R(G,M)$, the representation used in most statements.

We use the reference declarations `Z1`, `Z2`, `H0`, `H1`, `H2`, `resH1`, `resH2`, `mapH1`, etc., without restating them.

For D1–D9, the Cup section additionally fixes:

- $M'$, an abelian group with the same type of structure as $M$ over $R$, and a representation $\rho' : \operatorname{Representation}_R(G,M')$.
- $P$, an abelian group with the same type of structure as $M$ over $R$, and a representation $\rho_P : \operatorname{Representation}_R(G,P)$.
- An $R$-bilinear map $b : M \to_R M' \to_R P$, together with
  - $h_b$: continuity of the map $(x,y) \mapsto b(x)(y)$;
  - $h_{be}$: equivariance $b(\rho_g x)(\rho'_g y)=\rho_{P,g}(b(x)(y))$ for all $g,x,y$.
- For D1–D3 only, $h_{\rho'} : \operatorname{ContAction}(\rho')$, meaning that the action map of $\rho'$ is continuous.

For D10–D14, the Local section fixes an index type $I$, a family of topological groups $D_i$, and continuous homomorphisms $\phi_i : D_i \to G$.

For D15–D20, the Inertia section fixes a topological group $D$, a representation $\rho_D : \operatorname{Representation}_R(D,M)$, a subgroup $J \le D$, a submodule $M_+ \le M$, and the stability hypothesis $h_{M_+} : \forall g,\ M_+ \le M_+.\mathrm{comap}(\rho_{D,g})$.

---

## D1. `ReciprocityTheory.Gal.cupCocycleZ1Z1`

Over the ambient variables, the explicit parameters are $\rho,\rho',\rho_P,b,h_b,h_{be},h_{\rho'}$. The types $R,G,M,M',P$ and all typeclass assumptions are implicit.

The declaration defines an $R$-bilinear map

$$
Z^1(\rho) \longrightarrow \operatorname{Lin}_R\bigl(Z^1(\rho'),\, Z^2(\rho_P)\bigr).
$$

For $x \in Z^1(\rho)$ and $y \in Z^1(\rho')$, the image is the element of $Z^2(\rho_P)$ whose underlying $2$-cochain is

$$
(g,h) \longmapsto b\bigl(x(g)\bigr)\bigl(\rho'_g(y(h))\bigr).
$$

Continuity of this cochain uses $h_b$, continuity of $x$ and $y$, and $h_{\rho'}$. The $2$-cocycle identity uses the $1$-cocycle identities for $x,y$ and the equivariance $h_{be}$.

---

## D2. `ReciprocityTheory.Gal.cupCocycleZ1Z1_apply`

With the same parameters as D1, for all $h_{\rho'} : \operatorname{ContAction}(\rho')$, $x \in Z^1(\rho)$, $y \in Z^1(\rho')$, and $g,h \in G$, one has

$$
\bigl(\operatorname{cupCocycleZ1Z1}(h_{\rho'})(x)(y)\bigr)(g,h)
=
b\bigl(x(g)\bigr)\bigl(\rho'_g(y(h))\bigr).
$$

This is a `[simp]` theorem. Its proof is immediate by reflexivity, because the underlying function was defined by exactly this formula.

---

## D3. `ReciprocityTheory.Gal.cupProductH1H1`

With the same explicit parameters $\rho,\rho',\rho_P,b,h_b,h_{be},h_{\rho'}$, this defines an $R$-bilinear map

$$
H^1(\rho) \longrightarrow \operatorname{Lin}_R\bigl(H^1(\rho'),\, H^2(\rho_P)\bigr).
$$

It is induced from D1 after quotienting the two $Z^1$-modules by their $B^1$-submodules. On representatives, if $x \in Z^1(\rho)$ and $y \in Z^1(\rho')$, then

$$
[x]\smile [y]
=
\bigl[(g,h)\mapsto b(x(g))(\rho'_g(y(h)))\bigr]
\in H^2(\rho_P).
$$

The quotienting is well-defined in the first variable: if $x(g)=\rho_g(m)-m$ is a coboundary, then the resulting $2$-cocycle is the coboundary of

$$
h \longmapsto b(m)(y(h)).
$$

It is well-defined in the second variable: if $y(h)=\rho'_h(m)-m$, then the resulting $2$-cocycle is the coboundary of

$$
g \longmapsto -\,b(x(g))(\rho'_g(m)).
$$

---

## D4. `ReciprocityTheory.Gal.cupCocycleH0Z2`

The explicit parameters are $\rho,\rho',\rho_P,b,h_b,h_{be}$. There is no $h_{\rho'}$ here.

The declaration defines an $R$-bilinear map

$$
H^0(\rho) \longrightarrow \operatorname{Lin}_R\bigl(Z^2(\rho'),\, Z^2(\rho_P)\bigr).
$$

For $m \in H^0(\rho)$ and $f \in Z^2(\rho')$, the image is the element of $Z^2(\rho_P)$ whose underlying $2$-cochain is

$$
(g,h) \longmapsto b(m)(f(g,h)).
$$

Continuity uses $h_b$ and continuity of $f$. The $2$-cocycle identity uses the $2$-cocycle identity of $f$, the equivariance $h_{be}$, and the invariance of $m$ under $\rho$.

---

## D5. `ReciprocityTheory.Gal.cupCocycleH0Z2_apply`

With the same parameters as D4, for $m \in H^0(\rho)$, $f \in Z^2(\rho')$, and $p \in G \times G$,

$$
\bigl(\operatorname{cupCocycleH0Z2}(m)(f)\bigr)(p)
=
b(m)(f(p)).
$$

This is a `[simp]` theorem, proved by reflexivity.

---

## D6. `ReciprocityTheory.Gal.cupProductH0H2`

With explicit parameters $\rho,\rho',\rho_P,b,h_b,h_{be}$, this defines an $R$-bilinear map

$$
H^0(\rho) \longrightarrow \operatorname{Lin}_R\bigl(H^2(\rho'),\, H^2(\rho_P)\bigr).
$$

It is induced from D4 after quotienting the second argument by $B^2$. On representatives $m \in H^0(\rho)$ and $f \in Z^2(\rho')$, the image is

$$
[m]\smile [f]
=
\bigl[(g,h)\mapsto b(m)(f(g,h))\bigr].
$$

It is well-defined on the second argument: if $f=d^1 c$ for a continuous $1$-cochain $c$, then the resulting $2$-cocycle is the coboundary of

$$
g \longmapsto b(m)(c(g)),
$$

using the invariance of $m$.

---

## D7. `ReciprocityTheory.Gal.cupCocycleZ2H0`

With explicit parameters $\rho,\rho',\rho_P,b,h_b,h_{be}$, this defines an $R$-bilinear map

$$
Z^2(\rho) \longrightarrow \operatorname{Lin}_R\bigl(H^0(\rho'),\, Z^2(\rho_P)\bigr).
$$

For $f \in Z^2(\rho)$ and $m \in H^0(\rho')$, the image is the element of $Z^2(\rho_P)$ whose underlying $2$-cochain is

$$
(g,h) \longmapsto b(f(g,h))(m).
$$

Continuity uses $h_b$ and continuity of $f$. The $2$-cocycle identity uses the $2$-cocycle identity of $f$, the equivariance $h_{be}$, and the invariance of $m$ under $\rho'$.

---

## D8. `ReciprocityTheory.Gal.cupCocycleZ2H0_apply`

With the same parameters as D7, for $f \in Z^2(\rho)$, $m \in H^0(\rho')$, and $p \in G \times G$,

$$
\bigl(\operatorname{cupCocycleZ2H0}(f)(m)\bigr)(p)
=
b(f(p))(m).
$$

This is a `[simp]` theorem, proved by reflexivity.

---

## D9. `ReciprocityTheory.Gal.cupProductH2H0`

With explicit parameters $\rho,\rho',\rho_P,b,h_b,h_{be}$, this defines an $R$-bilinear map

$$
H^2(\rho) \longrightarrow \operatorname{Lin}_R\bigl(H^0(\rho'),\, H^2(\rho_P)\bigr).
$$

It is induced from D7 after quotienting the first argument by $B^2$. On representatives $f \in Z^2(\rho)$ and $m \in H^0(\rho')$, the image is

$$
[f]\smile [m]
=
\bigl[(g,h)\mapsto b(f(g,h))(m)\bigr].
$$

It is well-defined on the first argument: if $f=d^1 c$ for a continuous $1$-cochain $c$, then the resulting $2$-cocycle is the coboundary of

$$
g \longmapsto b(c(g))(m),
$$

using the invariance of $m$.

---

## D10. `ReciprocityTheory.Gal.LocCond`

Let $I$ be an index type, let $D_i$ be topological groups, and let $\phi_i : D_i \to G$ be homomorphisms. The abbreviation `LocCond` is the dependent function type

$$
\prod_{i\in I} \operatorname{Submodule}_R\bigl(H^1(\rho \circ \phi_i)\bigr).
$$

Thus an element $L$ of `LocCond rho phi` assigns to each $i$ an $R$-submodule $L_i \subseteq H^1(\rho\circ\phi_i)$.

The explicit parameters are $\rho$ and $\phi$. The index type $I$ and the family $D$ are implicit. The continuity proofs $h_\phi$ are not parameters of `LocCond` itself. `LocCond` is an abbreviation, not a submodule.

---

## D11. `ReciprocityTheory.Gal.Sel`

Given $\rho$, $\phi$, continuity proofs $h_\phi$, and $L : \operatorname{LocCond}(\rho,\phi)$, this defines the $R$-submodule

$$
\operatorname{Sel}(\rho,\phi,h_\phi,L)
=
\bigcap_{i\in I}
\bigl(\operatorname{resH}^1_{\rho,\phi_i,h_{\phi_i}}\bigr)^{-1}(L_i)
\subseteq H^1(\rho).
$$

Here $\operatorname{resH}^1_{\rho,\phi_i,h_{\phi_i}} : H^1(\rho)\to H^1(\rho\circ\phi_i)$ is the restriction map. The explicit parameters are $\rho,\phi,h_\phi,L$.

---

## D12. `ReciprocityTheory.Gal.mem_Sel`

For $L : \operatorname{LocCond}(\rho,\phi)$, $x \in H^1(\rho)$, and continuity proofs $h_\phi$, one has

$$
x \in \operatorname{Sel}(\rho,\phi,h_\phi,L)
\iff
\forall i,\quad
\operatorname{resH}^1_{\rho,\phi_i,h_{\phi_i}}(x) \in L_i.
$$

The proof is by simplification: unfold `Sel`, rewrite membership in an indexed infimum as membership in every factor, and rewrite membership in a comap as the condition that the image lies in the submodule.

---

## D13. `ReciprocityTheory.Gal.Sha1`

Given $\rho$, $\phi$, and continuity proofs $h_\phi$, this defines

$$
\operatorname{Sha}^1(\rho,\phi,h_\phi)
=
\bigcap_{i\in I}
\ker\bigl(\operatorname{resH}^1_{\rho,\phi_i,h_{\phi_i}}\bigr)
\subseteq H^1(\rho).
$$

The explicit parameters are $\rho,\phi,h_\phi$.

---

## D14. `ReciprocityTheory.Gal.Sha2`

Given $\rho$, $\phi$, and continuity proofs $h_\phi$, this defines

$$
\operatorname{Sha}^2(\rho,\phi,h_\phi)
=
\bigcap_{i\in I}
\ker\bigl(\operatorname{resH}^2_{\rho,\phi_i,h_{\phi_i}}\bigr)
\subseteq H^2(\rho).
$$

The explicit parameters are $\rho,\phi,h_\phi$.

---

## D15. `ReciprocityTheory.Gal.H1ur`

Let $D$ be a topological group, $\rho_D : \operatorname{Representation}_R(D,M)$, and $J \le D$ a subgroup. This defines

$$
H^1_{\mathrm{ur}}(\rho_D,J)
=
\ker\bigl(\operatorname{resH}^1_{\rho_D,J\hookrightarrow D}\bigr)
\subseteq H^1(\rho_D),
$$

where the restriction is along the continuous inclusion $J \to D$. The explicit parameters are $\rho_D$ and $J$.

---

## D16. `ReciprocityTheory.Gal.continuous_mkQ`

For any submodule $M_+ \le M$, the quotient map

$$
M \longrightarrow M/M_+
$$

is continuous. The explicit parameter is $M_+$. The surrounding section variables $\rho_D$, $J$, and $h_{M_+}$ are not part of the statement.

The proof is a tactic block using `first`: it tries the lemma `continuous_quot_mk` and, if needed, the lemma `continuous_coinduced_rng`; either one establishes continuity of the canonical quotient map.

---

## D17. `ReciprocityTheory.Gal.continuousConstSMul_quotient`

For any submodule $N \le M$, the quotient $M/N$ has continuous constant scalar multiplication by $R$. This is an instance, with explicit parameter $N$.

The proof fixes $c \in R$. It uses that the quotient map $M \to M/N$ is a quotient map, via `Submodule.isQuotientMap_mkQ N`. By the universal property of quotient maps, continuity of the scalar action on $M/N$ reduces to continuity of its composite with the quotient map. That composite is the quotient map after the continuous map $x \mapsto c\cdot x$, hence is continuous by `continuous_const_smul c`.

---

## D18. `ReciprocityTheory.Gal.toQuotientH1`

Given $\rho_D$, a submodule $M_+ \le M$, and the stability hypothesis $h_{M_+}$, this defines the linear map

$$
H^1(\rho_D)
\longrightarrow
H^1(\rho_D.\mathrm{quotient}(M_+,h_{M_+})).
$$

It is the map induced by the quotient linear map $M \to M/M_+$ using `mapH1`. Its continuity hypothesis is D16 applied to $M_+$, and its equivariance condition is definitional. On a $1$-cocycle $x$, it sends the class of $x$ to the class of the cocycle

$$
g \longmapsto \operatorname{mkQ}_{M_+}(x(g))
$$

for the quotient representation. The explicit parameters are $\rho_D,M_+,h_{M_+}$.

---

## D19. `ReciprocityTheory.Gal.greenbergSelmer`

Given $\rho_D$, a subgroup $J \le D$, a submodule $M_+ \le M$, and $h_{M_+}$, this defines the $R$-submodule

$$
\operatorname{greenbergSelmer}
=
\ker\left(
\operatorname{resH}^1_{\rho_D.\mathrm{quotient}(M_+,h_{M_+}),\,J\hookrightarrow D}
\circ
\operatorname{toQuotientH1}
\right)
\subseteq H^1(\rho_D).
$$

Thus it consists of those classes in $H^1(\rho_D)$ whose image in the cohomology of the quotient representation restricts to zero on the subgroup $J$. The explicit parameters are $\rho_D,J,M_+,h_{M_+}$.

---

## D20. `ReciprocityTheory.Gal.strictGreenbergSelmer`

Given $\rho_D$, a submodule $M_+ \le M$, and $h_{M_+}$, this defines

$$
\operatorname{strictGreenbergSelmer}
=
\ker\bigl(\operatorname{toQuotientH1}\bigr)
\subseteq H^1(\rho_D).
$$

It consists of those classes in $H^1(\rho_D)$ whose image in $H^1$ of the quotient representation is zero. The explicit parameters are $\rho_D,M_+,h_{M_+}$. The subgroup $J$ is not involved.
