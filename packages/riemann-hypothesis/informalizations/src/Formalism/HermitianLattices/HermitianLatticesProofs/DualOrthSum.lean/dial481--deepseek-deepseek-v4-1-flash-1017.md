---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/DualOrthSum.lean"
declarations: ["Formalism.HermitianLatticesTheory.dualOrthSum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "47890c46d28a98a7d65d484fc29b72ff0ea8db104aa908eaf95a06ce33c08bf1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module is a `noncomputable section` inside the namespace `Formalism.HermitianLatticesTheory`. It has no module-wide variables, assumptions, notation, or universe parameters. The only public declaration is the theorem `Formalism.HermitianLatticesTheory.dualOrthSum`, whose type is the proposition `DualOrthSum` from the reference material. That proposition quantifies over types `R`, `K`, `V` lying in `Type` (not in an arbitrary universe).

In the proof, the module uses a private auxiliary lemma, referred to here as `mem_dual_iff_hermitian_lattices`. For a commutative ring $R$, a field $K$ with a star structure and an $R$-algebra structure, a module $V$ over both $R$ and $K$ satisfying the scalar tower condition, a form $h: V \to_{\star K} V \to_K K$, an $R$-submodule $L\subseteq V$, and $x\in V$, it states:

$$
x\in \operatorname{dual}(h,L)
\iff
\forall y\in L,\; h(y,x)\in (1 : \operatorname{Submodule}_R K),
$$

where $(1 : \operatorname{Submodule}_R K)$ is the unit $R$-submodule of $K$. This auxiliary lemma is proved by unfolding `dual`, `Formalism.E.hdual`, `Submodule.mem_iInf`, `Submodule.mem_comap`, and `LinearMap.restrictScalars_apply`.

## D1. `Formalism.HermitianLatticesTheory.dualOrthSum`

The theorem proves the proposition `DualOrthSum`. Explicitly, it states the following.

Let $R,K,V$ be types in `Type`. Assume $R$ is a commutative ring, $K$ is a field with a star structure, $K$ is an $R$-algebra, $V$ is an additive commutative group, $V$ is a $K$-module and an $R$-module, and the $R$-module structure is compatible with the $K$-module structure via the scalar tower condition. Let

$$
h : V \to_{\star K} V \to_K K
$$

be a $K$-valued conjugate-linear form in its first variable and linear in its second variable. Let $V_1,V_2$ be $K$-submodules of $V$, and assume:
- $V_1$ and $V_2$ are complementary, i.e. `IsCompl V₁ V₂`;
- for all $x\in V_1$ and $y\in V_2$, one has $h(x,y)=0$;
- for all $x\in V_2$ and $y\in V_1$, one has $h(x,y)=0$.

Let $L_1,L_2$ be $R$-submodules of $V$, and assume:
- the underlying set of $L_1$ is contained in $V_1$;
- the underlying set of $L_2$ is contained in $V_2$.

Then

$$
\operatorname{dual}(h, L_1\sqcup L_2)
=
\bigl(\operatorname{dual}(h,L_1)\cap V_1^{\mathrm{res}}\bigr)
\sqcup
\bigl(\operatorname{dual}(h,L_2)\cap V_2^{\mathrm{res}}\bigr),
$$

where $V_i^{\mathrm{res}}$ denotes the $R$-submodule obtained by restricting scalars from $K$ to $R$ on the $K$-submodule $V_i$, and all submodule operations in the displayed equality are taken in the lattice of $R$-submodules of $V$.

### Proof

Write $D(L)=\operatorname{dual}(h,L)$. The proof proves the equality by antisymmetry.

For the inclusion

$$
D(L_1\sqcup L_2)
\subseteq
(D(L_1)\cap V_1^{\mathrm{res}})
\sqcup
(D(L_2)\cap V_2^{\mathrm{res}}),
$$

let $x\in D(L_1\sqcup L_2)$. Since $V_1$ and $V_2$ are complementary, in particular $V_1+V_2=V$, so write $x=x_1+x_2$ with $x_1\in V_1$ and $x_2\in V_2$. One shows $x_1\in D(L_1)$ and $x_2\in D(L_2)$.

For $x_1\in D(L_1)$, take $y\in L_1$. Then $y\in V_1$, so the first orthogonality hypothesis gives $h(y,x_2)=0$. Also $y\in L_1\sqcup L_2$, and since $x\in D(L_1\sqcup L_2)$, the auxiliary membership lemma gives $h(y,x)\in (1 : \operatorname{Submodule}_R K)$. Additivity in the second variable gives

$$
h(y,x)=h(y,x_1)+h(y,x_2)=h(y,x_1).
$$

Thus $h(y,x_1)\in (1 : \operatorname{Submodule}_R K)$. Therefore $x_1\in D(L_1)$.

Similarly, for $x_2\in D(L_2)$, take $y\in L_2$. Then $y\in V_2$, so the second orthogonality hypothesis gives $h(y,x_1)=0$. Since $y\in L_1\sqcup L_2$ and $x\in D(L_1\sqcup L_2)$, one has $h(y,x)\in (1 : \operatorname{Submodule}_R K)$. Additivity gives

$$
h(y,x)=h(y,x_1)+h(y,x_2)=h(y,x_2),
$$

so $h(y,x_2)\in (1 : \operatorname{Submodule}_R K)$. Hence $x_2\in D(L_2)$. Therefore $x=x_1+x_2$ lies in the right-hand side.

For the reverse inclusion, it suffices to prove each summand is contained in $D(L_1\sqcup L_2)$. First let

$$
x\in D(L_1)\cap V_1^{\mathrm{res}}.
$$

Take $y\in L_1\sqcup L_2$, and write $y=y_1+y_2$ with $y_1\in L_1$ and $y_2\in L_2$. Since $y_2\in L_2\subseteq V_2$ and $x\in V_1$, the second orthogonality hypothesis gives $h(y_2,x)=0$. Thus

$$
h(y,x)=h(y_1,x)+h(y_2,x)=h(y_1,x).
$$

Because $x\in D(L_1)$ and $y_1\in L_1$, the auxiliary membership lemma gives $h(y_1,x)\in (1 : \operatorname{Submodule}_R K)$. Hence $h(y,x)\in (1 : \operatorname{Submodule}_R K)$, so $x\in D(L_1\sqcup L_2)$.

Second, let

$$
x\in D(L_2)\cap V_2^{\mathrm{res}}.
$$

Again take $y=y_1+y_2\in L_1\sqcup L_2$ with $y_1\in L_1$ and $y_2\in L_2$. Since $y_1\in L_1\subseteq V_1$ and $x\in V_2$, the first orthogonality hypothesis gives $h(y_1,x)=0$. Hence

$$
h(y,x)=h(y_1,x)+h(y_2,x)=h(y_2,x).
$$

Because $x\in D(L_2)$ and $y_2\in L_2$, the auxiliary membership lemma gives $h(y_2,x)\in (1 : \operatorname{Submodule}_R K)$. Thus $h(y,x)\in (1 : \operatorname{Submodule}_R K)$, so $x\in D(L_1\sqcup L_2)$.

Therefore both summands are contained in $D(L_1\sqcup L_2)$, and the reverse inclusion holds. Combining both inclusions gives the stated equality.
