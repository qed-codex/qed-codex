---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/CharacterIdempotents/Development.lean"
declarations: ["PI.CharIdemW.Central", "PI.CharIdemW.Scalar", "PI.CharIdemW.MulEq", "PI.CharIdemW.charIdem_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "08acb721cf4c36f99192697eaf415ea45bb9179de31f0a49c55f6d6949b616e8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is written inside the namespace `PI.CharIdemW`. It opens `CategoryTheory` and, inside that namespace, opens `PI.CharIdem`, so the names `charIdem`, `act`, and `CharIdem` refer to the corresponding declarations from `PI.CharIdem`. The declarations introduced here are ordinary proposition definitions and a theorem; none is marked noncomputable.

There are no module-level ambient variables. Every quantification over a group type $G$ binds $G$ as a type in `Type` (universe $0$), not in an arbitrary universe, with a group structure and a finite-type structure supplied as typeclass/instance arguments. For such a $G$, the symbols $V,W$ denote finite-dimensional complex representations of $G$, i.e. terms of `FDRep ℂ G`. The notation $V \cong W$ means isomorphism in this category of finite-dimensional complex representations. `Simple V` means that $V$ is a simple object/representation. The symbol $\mathbb C[G]$ denotes the monoid algebra `MonoidAlgebra ℂ G`.

For a representation $V$, write $e_V$ for `PI.CharIdem.charIdem V`, an element of $\mathbb C[G]$. For a representation $W$, write $\operatorname{act}_W(e_V)$ for the endomorphism of the underlying complex vector space of $W$ obtained by applying `PI.CharIdem.act W` to $e_V$. The symbols $1$ and $0$ in this endomorphism algebra denote the identity and zero endomorphisms. Products such as $e_V e_W$ are taken in the monoid algebra $\mathbb C[G]$.

## D1. `PI.CharIdemW.Central`

`PI.CharIdemW.Central` is a proposition with no parameters. It asserts that for every type $G$ in `Type`, every group structure and finite-type structure on $G$, every finite-dimensional complex representation $V$ of $G$, and every element $x \in \mathbb C[G]$, one has

$$
e_V x = x e_V.
$$

The group and finite-type structures on $G$ are typeclass/instance arguments; $G$, $V$, and $x$ are bound in the universal statement. There is no simplicity hypothesis on $V$.

## D2. `PI.CharIdemW.Scalar`

`PI.CharIdemW.Scalar` is a proposition with no parameters. It asserts that for every type $G$ in `Type`, every group structure and finite-type structure on $G$, and every pair of finite-dimensional complex representations $V,W$ of $G$, if $V$ and $W$ are simple, then both of the following implications hold:

$$
\operatorname{Nonempty}(V \cong W) \implies \operatorname{act}_W(e_V)=1,
$$

and

$$
\operatorname{IsEmpty}(V \cong W) \implies \operatorname{act}_W(e_V)=0.
$$

Here $\operatorname{Nonempty}(V\cong W)$ means that an isomorphism $V\cong W$ exists, while $\operatorname{IsEmpty}(V\cong W)$ means that there is no such isomorphism. The simplicity assumptions on $V$ and $W$ are hypotheses in that order. The conclusion is the conjunction of the two displayed implications.

## D3. `PI.CharIdemW.MulEq`

`PI.CharIdemW.MulEq` is a proposition with no parameters. It asserts that for every type $G$ in `Type`, every group structure and finite-type structure on $G$, and every pair of finite-dimensional complex representations $V,W$ of $G$, if $V$ and $W$ are simple, then both of the following implications hold:

$$
\operatorname{Nonempty}(V \cong W) \implies e_V e_W = e_W,
$$

and

$$
\operatorname{IsEmpty}(V \cong W) \implies e_V e_W = 0.
$$

The simplicity assumptions on $V$ and $W$ are hypotheses in that order. In the isomorphic case the product is asserted to equal $e_W$, not $e_V$.

## D4. `PI.CharIdemW.charIdem_of`

`PI.CharIdemW.charIdem_of` is a theorem taking three explicit hypotheses in order:

$$
h_C : \texttt{PI.CharIdemW.Central},\qquad
h_S : \texttt{PI.CharIdemW.Scalar},\qquad
h_M : \texttt{PI.CharIdemW.MulEq}.
$$

Its conclusion is the reference proposition `PI.CharIdem.CharIdem`.

The proof introduces an arbitrary type $G$ with group and finite-type structures, arbitrary finite-dimensional complex representations $V,W$ of $G$, and hypotheses that $V$ and $W$ are simple. It then proves the five conjuncts required by `PI.CharIdem.CharIdem`, in order.

1. To prove $\operatorname{act}_V(e_V)=1$, it specializes the scalar proposition `h_S` to $V,V$, using the simplicity hypothesis on $V$ twice, and supplies the identity isomorphism $V\cong V$ to satisfy the `Nonempty` hypothesis. This uses the first implication in `h_S`.
2. To prove
   

$$
\operatorname{IsEmpty}(V\cong W) \implies \operatorname{act}_W(e_V)=0,
$$

   it uses the second implication from `h_S` specialized to $V,W$.
3. To prove that $e_V$ is idempotent, i.e. $e_V e_V=e_V$, it specializes `h_M` to $V,V$, using the simplicity hypothesis on $V$ twice, and supplies the identity isomorphism $V\cong V$ to satisfy the `Nonempty` hypothesis. This uses the first implication in `h_M`.
4. To prove that $e_V$ commutes with every element $x\in\mathbb C[G]$, it uses `h_C` specialized to $G$ and $V$, which gives the required universal commutativity statement.
5. To prove
   

$$
\operatorname{IsEmpty}(V\cong W) \implies e_V e_W=0,
$$

   it uses the second implication from `h_M` specialized to $V,W$.

Thus the central, scalar, and multiplication-equality hypotheses combine exactly to give the five conjuncts of `PI.CharIdem.CharIdem` for arbitrary simple $V,W$.
