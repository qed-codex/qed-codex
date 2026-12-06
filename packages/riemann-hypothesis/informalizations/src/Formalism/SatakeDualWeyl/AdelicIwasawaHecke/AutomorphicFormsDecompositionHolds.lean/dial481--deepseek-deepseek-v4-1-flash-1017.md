---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/AutomorphicFormsDecompositionHolds.lean"
declarations: ["Formalism.UG.P.exists_rep", "Formalism.UG.P.mk_of_eq", "Formalism.UG.P.automorphic_forms_level_finite_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ed67cf3a90bbe3c7860df5862fc5ae66107be8ab8478ee5523d5db9849d2f594", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 4, "verified": 3, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.UG.P`, with `Formalism.UG` opened. The reference notions `Formalism.UG.ClassSet`, `Formalism.UG.AMFK`, `Formalism.UG.stabAt`, and `Formalism.UG.AMFKFinite` are used as defined in the reference material.

Throughout the `Rep` section, $G$ is a type in `Type` with a group structure. The subgroups $\Gamma,K\le G$ are explicit parameters when they occur. The group structure on $G$ is implicit. In the declarations below, $k$ is a type in `Type` with a commutative ring structure, and $W$ is a type in `Type` with an additive commutative group structure and a $k$-module structure. These structure assumptions are implicit. The source uses `Type`, not an arbitrary universe, for $G,k,W$. The definitions and proofs are noncomputable; in particular, `extend` uses classical choice.

## D1. `Formalism.UG.P.mem_AMFK_iff`

Let $G$ be a group, let $\Gamma,K\le G$, let $k$ be a commutative ring, let $W$ be a $k$-module, let $\rho_K$ be a representation of $K$ on $W$, and let $f:G\to W$. Then

$$
f\in \operatorname{AMFK}(k,\Gamma,K,\rho_K)
$$

if and only if

$$
\forall \gamma\in\Gamma,\ \forall g\in G,\ \forall \kappa\in K,\qquad
f(\gamma g\kappa)=\rho_K(\kappa^{-1})(f(g)),
$$

where $\gamma,\kappa$ are viewed as elements of $G$. The parameters $\Gamma,K,\rho_K,f$ are explicit; $G,k,W$ and the structure assumptions are implicit.

The proof is immediate from the defining membership condition of `Formalism.UG.AMFK`.

## D2. `Formalism.UG.P.exists_rep`

Let $G$ be a group and $\Gamma,K\le G$. Let

$$
s:\operatorname{ClassSet}(\Gamma,K)\to G
$$

be a choice function on double cosets satisfying

$$
h_s(c):\quad \operatorname{DoubleCoset.mk}_{\Gamma,K}(s(c))=c
$$

for every double coset $c$. Then for every $g\in G$, there exists a pair $p=(\gamma,\kappa)\in \Gamma\times K$ such that

$$
g=(\gamma:G)\, s\bigl(\operatorname{DoubleCoset.mk}_{\Gamma,K}(g)\bigr)\,(\kappa:G).
$$

The parameters $\Gamma,K,s,h_s,g$ are explicit; $G$ and its group structure are implicit.

The proof applies the characterization of equality of double cosets, `DoubleCoset.eq`, to the equality $h_s(\operatorname{DoubleCoset.mk}(g))$. This produces a left multiplier in $\Gamma$ and a right multiplier in $K$. Those witnesses are packaged as an element of $\Gamma\times K$.

## D3. `Formalism.UG.P.mk_of_eq`

Let $s:\operatorname{ClassSet}(\Gamma,K)\to G$ satisfy

$$
h_s(c):\quad \operatorname{DoubleCoset.mk}_{\Gamma,K}(s(c))=c
$$

for all $c$. Let $c$ be a double coset, let $g\in G$, let $\gamma\in\Gamma$, let $\kappa\in K$, and assume

$$
e:\quad g=(\gamma:G)\,s(c)\,(\kappa:G).
$$

Then

$$
\operatorname{DoubleCoset.mk}_{\Gamma,K}(g)=c.
$$

The parameters $\Gamma,K,s,h_s,c,g,\gamma,\kappa,e$ are explicit; $G$ and its group structure are implicit.

The proof rewrites the right-hand side $c$ using the chosen representative $s(c)$, then applies `DoubleCoset.eq`. The witnesses used are $\gamma^{-1}\in\Gamma$ and $\kappa^{-1}\in K$. After substituting the assumed equality $e$, the required double-coset relation reduces to a group identity and is verified by grouping.

## D4. `Formalism.UG.P.rho_eq_of_eq`

Let $k$ be a commutative ring, let $W$ be a $k$-module, and let

$$
\rho:\Gamma\to \operatorname{Aut}_k(W)
$$

be a representation of $\Gamma$ on $W$. Let $x\in G$, let $w\in W$, and assume

$$
h_w:\quad \forall \gamma\in \operatorname{stabAt}(\Gamma,K,x),\quad \rho(\gamma)(w)=w.
$$

Let $\gamma,\gamma'\in\Gamma$ and $\kappa,\kappa'\in K$. If

$$
e:\quad (\gamma:G)\,x\,(\kappa:G)=(\gamma':G)\,x\,(\kappa':G),
$$

then

$$
\rho(\gamma)(w)=\rho(\gamma')(w).
$$

The parameters $\Gamma,K,\rho,x,w,h_w,\gamma,\gamma',\kappa,\kappa',e$ are explicit; $G,k,W$ and the structure assumptions are implicit.

The proof derives from $e$ the group equality

$$
\gamma=\gamma' x \kappa' \kappa^{-1} x^{-1}.
$$

It follows that

$$
x^{-1}(\gamma'^{-1}\gamma)x=\kappa'\kappa^{-1}\in K,
$$

so $\gamma'^{-1}\gamma\in \operatorname{stabAt}(\Gamma,K,x)$. Applying $h_w$ gives

$$
\rho(\gamma'^{-1}\gamma)(w)=w.
$$

Using multiplicativity of the representation,

$$
\rho(\gamma)(w)
=\rho(\gamma')(\rho(\gamma'^{-1}\gamma)(w))
=\rho(\gamma')(w).
$$

## D5. `Formalism.UG.P.extend`

Let $\Gamma,K\le G$, let $k$ be a commutative ring, and let $W$ be a $k$-module. Let

$$
s:\operatorname{ClassSet}(\Gamma,K)\to G
$$

satisfy

$$
h_s(c):\quad \operatorname{DoubleCoset.mk}_{\Gamma,K}(s(c))=c,
$$

let $\rho$ be a representation of $\Gamma$ on $W$, and let

$$
w:\operatorname{ClassSet}(\Gamma,K)\to W.
$$

For $g\in G$, define

$$
\operatorname{extend}(s,h_s,\rho,w)(g)\in W
$$

as follows. Choose a pair $p=(\gamma,\kappa)\in\Gamma\times K$ satisfying

$$
g=(\gamma:G)\,s\bigl(\operatorname{DoubleCoset.mk}_{\Gamma,K}(g)\bigr)\,(\kappa:G),
$$

which exists by D2. Then set

$$
\operatorname{extend}(s,h_s,\rho,w)(g)
:=\rho(\gamma)\bigl(w(\operatorname{DoubleCoset.mk}_{\Gamma,K}(g))\bigr).
$$

The choice of $p$ is made by classical choice, so the definition is noncomputable. The parameters $\Gamma,K,s,h_s,\rho,w,g$ are explicit; $G,k,W$ and the structure assumptions are implicit.

## D6. `Formalism.UG.P.extend_eq`

Use the same data as in D5: $\Gamma,K\le G$, a commutative ring $k$, a $k$-module $W$, a section $s:\operatorname{ClassSet}(\Gamma,K)\to G$ with

$$
h_s(c):\quad \operatorname{DoubleCoset.mk}_{\Gamma,K}(s(c))=c,
$$

a representation $\rho$ of $\Gamma$ on $W$, and $w:\operatorname{ClassSet}(\Gamma,K)\to W$. Assume

$$
h_w:\quad \forall c,\ \forall \gamma\in \operatorname{stabAt}(\Gamma,K,s(c)),\quad
\rho(\gamma)(w(c))=w(c).
$$

Let $c$ be a double coset, $g\in G$, $\gamma\in\Gamma$, $\kappa\in K$, and assume

$$
e:\quad g=(\gamma:G)\,s(c)\,(\kappa:G).
$$

Then

$$
\operatorname{extend}(s,h_s,\rho,w)(g)=\rho(\gamma)(w(c)).
$$

The parameters $\Gamma,K,s,h_s,\rho,w,h_w,c,g,\gamma,\kappa,e$ are explicit; $k,W$ and the structure assumptions are implicit.

The proof first applies D3 to the equality $e$ and obtains

$$
\operatorname{DoubleCoset.mk}_{\Gamma,K}(g)=c.
$$

Let $p=(\gamma_0,\kappa_0)\in\Gamma\times K$ be the pair chosen in the definition of `extend`, so that

$$
g=(\gamma_0:G)\,s(\operatorname{DoubleCoset.mk}_{\Gamma,K}(g))\,(\kappa_0:G).
$$

After rewriting $\operatorname{DoubleCoset.mk}(g)=c$, both the chosen representation and $e$ express $g$ as a left $\Gamma$-multiple times $s(c)$ times a right $K$-multiple. Applying D4 with $x=s(c)$, $w=w(c)$, and invariance hypothesis $h_w(c)$, gives

$$
\rho(\gamma_0)(w(c))=\rho(\gamma)(w(c)).
$$

By the definition of `extend`, the left-hand side is $\operatorname{extend}(s,h_s,\rho,w)(g)$, so the claimed equality follows.

## D7. `Formalism.UG.P.automorphic_forms_level_finite_holds`

This theorem has no explicit parameters. It proves the closed proposition

$$
\texttt{Formalism.UG.AMFKFinite}.
$$

Equivalently, it establishes the statement defined as `Formalism.UG.AMFKFinite` in the reference material.

The proof proceeds as follows. Fix a group $G$, subgroups $\Gamma,K\le G$, a commutative Noetherian ring $k$, a finite $k$-module $W$, a representation $\rho_K$ of $K$ on $W$, and the hypothesis that the double-coset set $\operatorname{ClassSet}(\Gamma,K)$ is finite. The goal is to show that $\operatorname{AMFK}(k,\Gamma,K,\rho_K)$ is a finite $k$-module.

First, for each double coset $c$, choose a representative $g\in G$ with

$$
\operatorname{DoubleCoset.mk}_{\Gamma,K}(g)=c.
$$

This gives a function $s:\operatorname{ClassSet}(\Gamma,K)\to G$ with

$$
h_s(c):\quad \operatorname{DoubleCoset.mk}_{\Gamma,K}(s(c))=c.
$$

Define a $k$-linear map

$$
L:\operatorname{AMFK}(k,\Gamma,K,\rho_K)\longrightarrow
\bigl(\operatorname{ClassSet}(\Gamma,K)\to W\bigr)
$$

by evaluation at the chosen representatives:

$$
L(f)(c)=f(s(c)).
$$

The map $L$ is obtained as a product of the coordinate projections at the points $s(c)$, composed with the inclusion of $\operatorname{AMFK}$ into all functions $G\to W$.

Next, $L$ is injective. Suppose $L(f)=L(g)$. For an arbitrary $x\in G$, D2 gives a pair $p=(\gamma,\kappa)\in\Gamma\times K$ such that

$$
x=(\gamma:G)\,s(\operatorname{DoubleCoset.mk}_{\Gamma,K}(x))\,(\kappa:G).
$$

Applying D1 to both $f$ and $g$ with left multiplier $\gamma$, middle point $s(\operatorname{DoubleCoset.mk}(x))$, and right multiplier $\kappa$, one obtains

$$
f(x)=\rho_K(\kappa^{-1})(f(s(\operatorname{DoubleCoset.mk}(x)))),
$$

and similarly for $g$. Since $L(f)=L(g)$, the values at the chosen representative agree, so $f(x)=g(x)$. Thus $f=g$ as functions, hence as elements of the submodule $\operatorname{AMFK}$. Therefore $L$ is injective.

The codomain $\operatorname{ClassSet}(\Gamma,K)\to W$ is a finite $k$-module: the index set $\operatorname{ClassSet}(\Gamma,K)$ is finite by hypothesis, and $W$ is a finite $k$-module by assumption. Since $k$ is Noetherian, an injective linear map into a finite $k$-module has finite domain. Applying the finite-module criterion for injective linear maps to $L$ and its injectivity shows that $\operatorname{AMFK}(k,\Gamma,K,\rho_K)$ is a finite $k$-module. This proves `Formalism.UG.AMFKFinite`.
