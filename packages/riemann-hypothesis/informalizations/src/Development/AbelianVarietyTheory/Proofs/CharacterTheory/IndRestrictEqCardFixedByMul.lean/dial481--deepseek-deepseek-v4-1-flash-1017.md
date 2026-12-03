---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IndRestrictEqCardFixedByMul.lean"
declarations: ["GlobalTheory.BI.out_conj_mem_iff_smul_eq"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bdd5de65db22b6c2892d81d74c25f0273d62d4f1224b3bea3a0f927349b1c71b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 1, "verified": 1, "wrong": 0}
---

# Setting

The module is a noncomputable section inside the namespace `GlobalTheory.BI`, with that namespace opened. All type variables occurring in the declarations lie in Lean’s `Type`; there is no universe-polymorphic generality. The notation `G ⧸ H` denotes the quotient type of left cosets of a subgroup $H\le G$. For $q:G⧸H$, `q.out` denotes a chosen representative of the coset $q$. The symbol `•` denotes the natural left action of $G$ on $G⧸H$. The expression `Nat.card` denotes the natural-number cardinality of a finite type, and in the second theorem it is cast into the field $L$. The module introduces no global variables or assumptions beyond those written in each theorem.

## D1. `GlobalTheory.BI.out_conj_mem_iff_smul_eq`

Let $G$ be a type in `Type` equipped with a group structure. Let $H\le G$ be a subgroup, let $g\in G$, and let $q\in G⧸H$ be a left coset of $H$. Write $q_{\mathrm{out}}$ for the chosen representative of $q$. Then

$$
q_{\mathrm{out}}^{-1}\,g\,q_{\mathrm{out}}\in H
\quad\Longleftrightarrow\quad
g\cdot q=q,
$$

where $g\cdot q$ is the left action of $g$ on the quotient coset $q$.

Proof: the right-hand side is rewritten by replacing $q$ with the class of its chosen representative $q_{\mathrm{out}}$, using `QuotientGroup.out_eq'`. The left action on quotient classes is expanded via `MulAction.Quotient.smul_mk`, and equality of left cosets is converted to the subgroup-membership criterion `QuotientGroup.eq`. The resulting membership condition is $(g q_{\mathrm{out}})^{-1}q_{\mathrm{out}}\in H$, equivalently $q_{\mathrm{out}}^{-1}g^{-1}q_{\mathrm{out}}\in H$. Using that a subgroup is closed under inverses (`H.inv_mem_iff`), this is equivalent to $q_{\mathrm{out}}^{-1}g q_{\mathrm{out}}\in H$. The final simplification uses reversal of inverses, involution of inversion, and associativity.

## D2. `GlobalTheory.BI.ind_restrict_eq_card_fixedBy_mul`

For every type $L$ in `Type` with a field structure and with characteristic zero, for every type $G$ in `Type` with a group structure and with finiteness, for every subgroup $H\le G$, and for every function $\chi:G\to L$, suppose that $\chi$ is invariant under conjugation:

$$
\chi(x^{-1}g x)=\chi(g)
\qquad\text{for all }g,x\in G.
$$

Then for every $g\in G$,

$$
\operatorname{ind}_H\bigl(\chi|_H\bigr)(g)
=
\left(\operatorname{Nat.card}\bigl(\operatorname{fixedBy}(G⧸H,g)\bigr):L\right)\cdot \chi(g).
$$

Here $\chi|_H$ is the function $h\mapsto \chi(h)$ on the subtype $H$, and $\operatorname{fixedBy}(G⧸H,g)$ is the set of cosets $q\in G⧸H$ satisfying $g\cdot q=q$. The theorem is stated with $L$ and $G$ as explicit quantified types; the field, characteristic-zero, group, and finiteness assumptions are typeclass assumptions.

Proof: the proof is classical. First define $\psi(h)=\chi(h)$ for $h\in H$. The conjugation-invariance hypothesis for $\chi$ on $G$ immediately gives the corresponding conjugation-invariance hypothesis for $\psi$ on $H$. For each coset $q\in G⧸H$, D1, `GlobalTheory.BI.out_conj_mem_iff_smul_eq`, shows that $q_{\mathrm{out}}^{-1}g q_{\mathrm{out}}\in H$ exactly when $g\cdot q=q$. Hence the extended-by-zero value

$$
\operatorname{ext0}_H(\psi)\bigl(q_{\mathrm{out}}^{-1}g q_{\mathrm{out}}\bigr)
$$

is zero when $q$ is not fixed by $g$. When $q$ is fixed, it equals $\psi(q_{\mathrm{out}}^{-1}g q_{\mathrm{out}})$, and the conjugation-invariance of $\chi$ gives this as $\chi(g)$. Therefore, pointwise on cosets,

$$
\operatorname{ext0}_H(\psi)\bigl(q_{\mathrm{out}}^{-1}g q_{\mathrm{out}}\bigr)
=
\begin{cases}
1\cdot \chi(g),& g\cdot q=q,\\
0\cdot \chi(g),& g\cdot q\ne q.
\end{cases}
$$

The proof then applies the earlier result `GlobalTheory.BI.ind_eq_finsum_cosets` to rewrite $\operatorname{ind}_H(\psi)(g)$ as the finite sum over the quotient $G⧸H$ of these terms. Since $G$ is finite, the finsum becomes an ordinary finite sum. Substituting the pointwise formula and factoring out $\chi(g)$, the sum reduces to the sum of the indicator functions of the fixed cosets. That sum is the cardinality of the fixed set $\operatorname{fixedBy}(G⧸H,g)$. Finally, the natural-number cardinality is cast to $L$, giving the stated equality.
