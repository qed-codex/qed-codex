---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IrreducibleCharacterLinearOrInducedAbelianByPrim.lean"
declarations: ["GlobalTheory.BI.weightStabiliser", "GlobalTheory.BI.nontrivial_of_isIrreducible"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "633775452ffabfc7c3bfa3ec6f8db575eb6abb2fd7eb2341520619725eefb1e7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 2, "wrong": 1}
---

# Setting

The module works inside the namespace `GlobalTheory.BI` and opens that same namespace. All ambient types mentioned in the declarations are ordinary types in Lean’s `Type`, not propositions or higher sorts. No declaration is marked noncomputable. The notation $L^\times$ denotes the group of units of a field $L$. The subgroup $B$ of a group $G$ is regarded as a group in its own right, and elements of $B$ are coerced to elements of $G$ whenever written in a product in $G$. The character predicates used are the reference notions `GlobalTheory.BI.IsChar` and `GlobalTheory.BI.IsIrrChar`, and the induction operation is `GlobalTheory.BI.ind`.

## D1. `GlobalTheory.BI.weightStabiliser`

Let $L$ be a field and $G$ a group. The parameters are a subgroup $B\le G$, a proof $h_B$ that $B$ is normal in $G$, and a group homomorphism

$$
\lambda : B \to L^\times.
$$

Here $L$ and $G$ are implicit parameters, while $B$, $h_B$, and $\lambda$ are explicit.

The definition constructs a subgroup of $G$, denoted `weightStabiliser B hB lam`. Its carrier is the set of all $g\in G$ such that for every $b,b'\in B$, if

$$
b' = g^{-1} b g
$$

as elements of $G$, then

$$
\lambda(b') = \lambda(b).
$$

The subgroup laws are proved as follows. The identity element satisfies the condition because $b'=b$ forces equality of $\lambda(b')$ and $\lambda(b)$. For multiplication, suppose $g$ and $h$ satisfy the condition. Given $b,b'\in B$ with $b'=(gh)^{-1}b(gh)=h^{-1}(g^{-1}bg)h$, normality of $B$ gives $g^{-1}bg\in B$. The condition for $g$ gives $\lambda(g^{-1}bg)=\lambda(b)$, and then the condition for $h$ gives $\lambda(b')=\lambda(g^{-1}bg)$, so $\lambda(b')=\lambda(b)$. For inverses, if $g$ satisfies the condition and $b'=g b g^{-1}$, then equivalently $b=g^{-1}b'g$; applying the condition for $g$ to the pair $(b',b)$ gives $\lambda(b)=\lambda(b')$, hence $\lambda(b')=\lambda(b)$.

## D2. `GlobalTheory.BI.nontrivial_of_isIrreducible`

Let $L$ be a field, $G$ a group, and $V$ an additive commutative group with an $L$-module structure. Let

$$
\rho : G \to \operatorname{End}_L(V)
$$

be a representation of $G$ on $V$. The theorem states that if $\rho$ is irreducible, then $V$ is nontrivial:

$$
\rho.\mathrm{IsIrreducible} \implies \mathrm{Nontrivial}(V).
$$

The parameters $L,G,V$ are implicit; $\rho$ and the irreducibility hypothesis are explicit.

The proof argues by contradiction. If $V$ were not nontrivial, then it would be a subsingleton, using the equivalence between not being nontrivial and being a subsingleton. On the other hand, the irreducibility hypothesis supplies a nontriviality witness: two elements $x,y\in V$ with $x\ne y$. The subsingleton property forces all elements of $V$ to be equal; using `Subrepresentation.toSubmodule_injective` together with `Subsingleton.elim`, this gives $x=y$, contradicting $x\ne y$.

## D3. `GlobalTheory.BI.irrChar_linear_or_induced`

Let $L$ be a field with characteristic zero and algebraically closed. Let $G$ be a finite group, and let $\chi:G\to L$ be a function. Assume that $G$ satisfies `GlobalTheory.BI.AbByP`, and that $\chi$ is an irreducible $L$-character in the sense of `GlobalTheory.BI.IsIrrChar L L`. Then exactly the following disjunction holds:

$$
\begin{aligned}
&\bigl(\exists \lambda:G\to L^\times \text{ a group homomorphism},\ \forall g\in G,\ \chi(g)=\lambda(g)\bigr)\\
&\quad\lor\\
&\bigl(\exists T\le G,\ T\ne G,\ \exists \psi:T\to L,\ 
\operatorname{IsChar}_{L,L}(\psi)\ \text{and}\ \chi=\operatorname{ind}_T(\psi)\bigr).
\end{aligned}
$$

Here $\operatorname{ind}_T(\psi)$ is the induced function $G\to L$ given by `GlobalTheory.BI.ind T ψ`, and $T\ne G$ means that $T$ is a proper subgroup (not the top subgroup). The left alternative says that $\chi$ is a linear character, i.e. the value of a multiplicative homomorphism to $L^\times$. The right alternative says that $\chi$ is induced from a character on a proper subgroup.

The proof proceeds as follows. From the hypothesis `GlobalTheory.BI.IsIrrChar L L χ`, choose an integer $n$, an irreducible representation $\rho:G\to \operatorname{End}_L(L^n)$, and the identification $\chi(g)=\rho.\mathrm{character}(g)$ for all $g$. Applying `GlobalTheory.BI.nontrivial_of_isIrreducible` to $\rho$ gives that $L^n$ is nontrivial.

The proof then splits on whether there exists a proper subgroup $T$ and a character $\psi:T\to L$ with $\chi=\operatorname{ind}_T(\psi)$. If so, the right alternative is immediate. Otherwise one proves the left alternative.

First, apply `GlobalTheory.T.idempotent_eq_one_and_character_eq_of_isIrreducible` to $\rho$. This yields two facts: every nonzero idempotent endomorphism of $L^n$ that commutes with all $\rho(g)$ is the identity, and every nonzero eigenvector for a multiplicative character $\lambda:G\to L^\times$ has character equal to $\lambda$.

Next one proves that all endomorphisms $\rho(a)$ and $\rho(b)$ commute. This is done by applying `GlobalTheory.T.commute_image_abelianByPrimePower_of_normal_central` with $M=\operatorname{End}_L(L^n)$ and $\varphi=\rho$. Its hypothesis is checked for an arbitrary normal subgroup $B\le G$ whose image under $\rho$ is commutative. Applying `GlobalTheory.T.exists_character_eigenvector_of_commuting_representation` to the restricted representation on $B$ gives a multiplicative character $\lambda:B\to L^\times$ and a nonzero eigenvector $v$. Applying `GlobalTheory.T.exists_weight_idempotent_of_eigenvector` with $T$ taken to be `GlobalTheory.BI.weightStabiliser B hB λ` gives a nonzero idempotent $e$, with the required eigenvector identities for $B$, commutation with elements of $T$, and vanishing $e\rho(g)e=0$ for $g\notin T$. The defining condition for $T$ is exactly the carrier condition of the weight stabiliser, so the hypothesis of the weight-idempotent theorem holds by reflexivity. Then `GlobalTheory.T.character_eq_induced_of_imprimitivity_system` produces a character $\psi:T\to L$ with $\rho.\mathrm{character}=\operatorname{ind}_T(\psi)$. If $T$ were proper, this would contradict the assumption that no proper induced character equals $\chi$; hence $T=G$. Therefore $e$ commutes with every $\rho(g)$, so the idempotent-rigidity statement gives $e=1$. From the eigenvalue identity for $e=1$, one obtains $\rho(b)=\lambda(b)\cdot 1$ for every $b\in B$. Hence each $\rho(b)$ commutes with every $\rho(g)$, completing the verification needed for the normal-central theorem. Thus all $\rho(a)$ commute.

Finally, applying `GlobalTheory.T.exists_character_eigenvector_of_commuting_representation` to $\rho$ itself gives a multiplicative character $\lambda:G\to L^\times$ and a nonzero vector $v$ with $\rho(g)v=\lambda(g)v$ for all $g$. The character-eigenvector part of `GlobalTheory.T.idempotent_eq_one_and_character_eq_of_isIrreducible` then gives $\rho.\mathrm{character}(g)=\lambda(g)$ for all $g$. Since $\chi=\rho.\mathrm{character}$, this gives the linear-character alternative.
