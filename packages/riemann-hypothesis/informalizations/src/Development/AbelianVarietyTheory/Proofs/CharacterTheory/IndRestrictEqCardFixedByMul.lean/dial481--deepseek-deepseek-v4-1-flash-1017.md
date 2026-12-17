---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IndRestrictEqCardFixedByMul.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two facts about group actions and induced class functions. The first gives a representative criterion for a coset to be fixed by left translation. The second applies this criterion to show that, for a finite group and a conjugation-invariant function, the induced function obtained from its restriction to a subgroup equals the number of cosets fixed by the given group element times the original value at that element.

Let $A$ be a group, let $B$ be a subgroup, and let $A/B$ denote the set of left cosets $xB$. The group $A$ acts on $A/B$ by left translation:

$$
a\cdot (xB)=(ax)B.
$$

For $t\in A$, write $\operatorname{Fix}_{A/B}(t)=\{r\in A/B:t\cdot r=r\}$.

<!-- lean: GlobalTheory.BI.out_conj_mem_iff_smul_eq -->
**Lemma 1 (coset representatives and fixed points).** Let $t\in A$, let $r\in A/B$, and choose a representative $u\in A$ of the coset $r$. Then

$$
u^{-1}tu\in B \quad\Longleftrightarrow\quad t\cdot r=r.
$$

**Proof.** Since $r=uB$, the condition $t\cdot r=r$ is $tuB=uB$. This is equivalent to $u^{-1}tuB=B$, which holds exactly when $u^{-1}tu\in B$. $\square$

Now let $K$ be a field of characteristic zero, let $G$ be a finite group, and let $H$ be a subgroup. The quotient $G/H$ is the set of left cosets; no normality of $H$ is required. For a function $\phi:H\to K$, define its extension by zero $\widetilde\phi:G\to K$ by

$$
\widetilde\phi(y)=
\begin{cases}
\phi(y), & y\in H,\\
0, & y\notin H.
\end{cases}
$$

The induced function is

$$
(\operatorname{Ind}_H^G\phi)(g)
=
\frac{1}{|H|}
\sum_{x\in G}
\widetilde\phi(x^{-1}gx).
$$

Characteristic zero is used here to ensure that the positive integer $|H|$ is nonzero in $K$, so division by $|H|$ is valid.

<!-- lean: GlobalTheory.BI.ind_restrict_eq_card_fixedBy_mul -->
**Theorem 2.** Let $\chi:G\to K$ be a class function, meaning that

$$
\chi(x^{-1}gx)=\chi(g)
$$

for all $g,x\in G$. Let $\phi$ be the restriction of $\chi$ to $H$. Then for every $g\in G$,

$$
(\operatorname{Ind}_H^G\phi)(g)
=
|\operatorname{Fix}_{G/H}(g)|\,\chi(g).
$$

**Proof.** First observe that the restriction $\phi$ is invariant under conjugation by elements of $H$: for $h,y\in H$,

$$
\phi(y^{-1}hy)=\chi(y^{-1}hy)=\chi(h)=\phi(h),
$$

because $\chi$ is conjugation-invariant on all of $G$.

Choose a representative $v_q\in G$ for each coset $q\in G/H$. Every element of the coset $q$ has the form $v_q y$ with $y\in H$. For $z=v_q^{-1}gv_q$, conjugating $z$ by $y\in H$ preserves whether $z$ lies in $H$, and when it does, $\phi$ is unchanged. Hence all $|H|$ elements in the coset $q$ contribute the same value, and after dividing by $|H|$ the sum over $G$ collapses to a sum over cosets:

$$
(\operatorname{Ind}_H^G\phi)(g)
=
\sum_{q\in G/H}
\widetilde\phi(v_q^{-1}gv_q).
$$

This uses finiteness of $G$ and characteristic zero, through the invertibility of $|H|$.

Now apply Lemma 1 with $A=G$, $B=H$, $t=g$, and representative $v_q$ of $q$. We get

$$
v_q^{-1}gv_q\in H
\quad\Longleftrightarrow\quad
g\cdot q=q.
$$

If $q$ is fixed by $g$, then the corresponding term equals

$$
\phi(v_q^{-1}gv_q)=\chi(v_q^{-1}gv_q)=\chi(g),
$$

using the class-function property of $\chi$. If $q$ is not fixed by $g$, the corresponding term is $0$. Therefore

$$
(\operatorname{Ind}_H^G\phi)(g)
=
\sum_{q\in G/H}
\mathbf{1}_{g\cdot q=q}\,\chi(g)
=
|\operatorname{Fix}_{G/H}(g)|\,\chi(g).
$$

This proves the theorem. $\square$
