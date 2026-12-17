---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/InducedClassFunctionFromSubgroupEqFinsumCosetsStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $L$ be a field of characteristic zero, let $G$ be a finite group, let $H\le G$ be a subgroup, and let $\psi:H\to L$ be a class function on $H$, meaning that

$$
\psi(y^{-1}hy)=\psi(h)
$$

for all $h,y\in H$.

Define the extension by zero $\widetilde\psi:G\to L$ by

$$
\widetilde\psi(x)=
\begin{cases}
\psi(x), & x\in H,\\
0, & x\notin H.
\end{cases}
$$

The induced class function $I_H^G\psi:G\to L$ is defined by

$$
I_H^G\psi(g)
=
|H|^{-1}
\sum_{x\in G}^{\mathrm{fin}}
\widetilde\psi(x^{-1}gx),
$$

where the sum is finite and $|H|^{-1}$ exists in $L$ because $L$ has characteristic zero and $H$ is finite.

The main theorem expresses this average as a sum over the cosets of $H$. For each coset $C$ of the form $rH$, choose a representative $r_C\in C$. Then for every $g\in G$,

$$
I_H^G\psi(g)
=
\sum_{C\in G/H}^{\mathrm{fin}}
\widetilde\psi\bigl(r_C^{-1}gr_C\bigr),
$$

where $G/H$ denotes the finite set of cosets $rH$, and the representative $r_C$ may be chosen arbitrarily.

*Lemma (coset constancy).* Fix $g\in G$ and a coset $C=rH$. For every $x\in C$, the value $\widetilde\psi(x^{-1}gx)$ is independent of $x$ and equals $\widetilde\psi(r^{-1}gr)$.

**Proof.** Write $x=rh$ with $h\in H$. Then

$$
x^{-1}gx
=
h^{-1}(r^{-1}gr)h.
$$

Put $a=r^{-1}gr$. If $a\in H$, then $h^{-1}ah\in H$, and the conjugation-invariance of $\psi$ on $H$ gives

$$
\widetilde\psi(h^{-1}ah)=\psi(h^{-1}ah)=\psi(a)=\widetilde\psi(a).
$$

If $a\notin H$, then $h^{-1}ah\notin H$, since otherwise conjugating back by $h\in H$ would put $a$ in $H$. In this case both $\widetilde\psi(h^{-1}ah)$ and $\widetilde\psi(a)$ are zero. Thus in all cases

$$
\widetilde\psi(x^{-1}gx)=\widetilde\psi(r^{-1}gr).
$$

This proves the lemma.

<!-- lean: GlobalTheory.T.inducedClassFunctionFromSubgroup_eq_finsum_cosets -->
**Theorem.** Under the above hypotheses, for every $g\in G$,

$$
I_H^G\psi(g)
=
\sum_{C\in G/H}^{\mathrm{fin}}
\widetilde\psi\bigl(r_C^{-1}gr_C\bigr).
$$

**Proof.** Fix $g\in G$. Partition $G$ into its cosets $C=r_CH$. By the lemma, all $|H|$ terms $\widetilde\psi(x^{-1}gx)$ with $x\in C$ are equal to $\widetilde\psi(r_C^{-1}gr_C)$. Therefore

$$
\sum_{x\in G}^{\mathrm{fin}}
\widetilde\psi(x^{-1}gx)
=
|H|
\sum_{C\in G/H}^{\mathrm{fin}}
\widetilde\psi\bigl(r_C^{-1}gr_C\bigr).
$$

Multiplying by $|H|^{-1}$, which is valid because $L$ has characteristic zero, yields

$$
I_H^G\psi(g)
=
\sum_{C\in G/H}^{\mathrm{fin}}
\widetilde\psi\bigl(r_C^{-1}gr_C\bigr).
$$

This is the desired coset decomposition.
