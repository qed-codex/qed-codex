---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/CharacterIdempotents/Scalar.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the scalar property for the action of character elements of finite groups. For a finite-dimensional complex representation $V$ of a finite group $G$, write $\rho_V:G\to\operatorname{End}_{\mathbb{C}}(V)$ for the group action of $G$ on $V$, and define the character element
\[
e_V=\frac{\dim V}{|G|}\sum_{g\in G}\chi_V(g^{-1})\,g
\]
in the complex group algebra $\mathbb{C}[G]$, where $\chi_V(g)=\operatorname{tr}(\rho_V(g))$ is the character of $V$ and $g$ is viewed as a basis element of $\mathbb{C}[G]$. For any finite-dimensional complex representation $W$, let
\[
\alpha_W:\mathbb{C}[G]\longrightarrow \operatorname{End}_{\mathbb{C}}(W)
\]
be the algebra homomorphism determined by $\alpha_W(g)=\rho_W(g)$ for $g\in G$. We write $I_W$ for the identity operator on $W$. The scalar property says that if $V$ and $W$ are simple, then $\alpha_W(e_V)$ is the identity operator $I_W$ when $V\cong W$, and is the zero operator when $V\ncong W$.

The central idea is as follows. The element $e_V$ is a weighted sum over $G$ whose coefficients are constant on conjugacy classes, so its action commutes with the $G$-action. On a simple representation, Schur’s lemma forces such a commuting operator to be scalar. Its trace is then computed by character orthonormality, and the scalar is identified as $1$ or $0$ according to whether the two simple representations are isomorphic.

Throughout, all representations are finite-dimensional complex representations of a finite group $G$. A representation $V$ is called simple if it is nonzero and has no proper nonzero $G$-invariant subspaces (equivalently, in the categorical sense, $V$ is nonzero and every nonzero injective equivariant map into $V$ and every nonzero surjective equivariant map out of $V$ is an isomorphism). We write $0$ for the zero operator when the context is clear. We shall use the standard character orthonormality theorem: if $V$ and $W$ are simple finite-dimensional complex representations of a finite group $G$, then
\[
\frac1{|G|}\sum_{g\in G}\chi_W(g)\chi_V(g^{-1})
=
\begin{cases}
1,& W\cong V,\\
0,& W\ncong V.
\end{cases}
\]

<!-- lean: PI.CharIdemW.nontrivial_of_simple -->
**Lemma 1 (A simple representation is nonzero).** Let $W$ be a simple finite-dimensional complex representation of a finite group $G$. Then the underlying vector space of $W$ is nonzero.

Proof. Suppose the underlying vector space of $W$ were zero. Then every operator $\rho_W(g)$ is the zero operator, so every character value $\chi_W(g)$ is $0$. By character orthonormality applied to $W$ and $W$, the sum
\[
\frac1{|G|}\sum_{g\in G}\chi_W(g)\chi_W(g^{-1})
\]
equals $1$ because $W\cong W$. However, the supposition makes each term $0$, so the sum is $0$, a contradiction. Hence $W$ is nonzero. Here we used the finiteness of $G$ for the normalized character sum and the simplicity of $W$ for orthonormality.

<!-- lean: PI.CharIdemW.end_one_ne_zero -->
**Lemma 2 (The identity endomorphism of a simple representation is nonzero).** Let $W$ be a simple finite-dimensional complex representation of a finite group $G$. Then $I_W\neq 0$ in $\operatorname{End}_{\mathbb{C}}(W)$.

Proof. By Lemma 1, the vector space $W$ is nonzero, so choose $x\neq 0$ in $W$. If $I_W=0$, then $x=I_W(x)=0$, a contradiction. Thus $I_W\neq 0$. The simplicity of $W$ is used through Lemma 1.

<!-- lean: PI.CharIdemW.act_charIdem -->
**Theorem 3 (Action of the character element).** Let $G$ be a finite group and let $V$ and $W$ be finite-dimensional complex representations of $G$. Then
\[
\alpha_W(e_V)
=
\sum_{g\in G}
\left(\frac{\dim V}{|G|}\chi_V(g^{-1})\right)\rho_W(g).
\]

Proof. By definition,
\[
e_V=\sum_{g\in G}\frac{\dim V}{|G|}\chi_V(g^{-1})\,g.
\]
The map $\alpha_W$ is $\mathbb{C}$-linear and satisfies $\alpha_W(g)=\rho_W(g)$. Applying $\alpha_W$ term by term gives the stated formula. The finiteness of $G$ is used to form the finite sum.

<!-- lean: PI.CharIdemW.comm_of_class -->
**Theorem 4 (Class functions give commuting operators).** Let $G$ be a finite group, let $W$ be a finite-dimensional complex representation of $G$, and let $\phi:G\to\mathbb{C}$ satisfy
\[
\phi(hgh^{-1})=\phi(g)
\]
for all $g,h\in G$. Set
\[
S_\phi=\sum_{g\in G}\phi(g)\rho_W(g).
\]
Then for every $h\in G$,
\[
\rho_W(h)\circ S_\phi=S_\phi\circ\rho_W(h).
\]

Proof. Compute
\[
\rho_W(h)\circ S_\phi
=
\sum_{g\in G}\phi(g)\rho_W(h)\circ\rho_W(g)
=
\sum_{g\in G}\phi(g)\rho_W(hg).
\]
Reindex the sum by $k=hgh^{-1}$. The $g$-term becomes
\[
\phi(g)\rho_W(hg)
=
\phi(hgh^{-1})\rho_W(hgh^{-1})\circ\rho_W(h),
\]
because $\rho_W(hgh^{-1})\circ\rho_W(h)=\rho_W(hg)$ and $\phi(hgh^{-1})=\phi(g)$. Thus the sum equals
\[
\sum_{k\in G}\phi(k)\rho_W(k)\circ\rho_W(h)
=
S_\phi\circ\rho_W(h).
\]
The finiteness of $G$ justifies the reindexing, and the conjugation-invariance hypothesis on $\phi$ is used in the equality $\phi(hgh^{-1})=\phi(g)$.

<!-- lean: PI.CharIdemW.schur_scalar -->
**Theorem 5 (Schur’s lemma for commuting endomorphisms).** Let $W$ be a simple finite-dimensional complex representation of a finite group $G$. If $T\in\operatorname{End}_{\mathbb{C}}(W)$ commutes with every $\rho_W(g)$, then there exists $c\in\mathbb{C}$ such that
\[
T=cI_W.
\]

Proof. The commuting hypothesis says exactly that $T$ is an endomorphism of $W$ as a representation of $G$. By Schur’s lemma for simple finite-dimensional complex representations—every endomorphism of such a representation is a scalar multiple of the identity—there is $c\in\mathbb{C}$ with $T=cI_W$. The simplicity of $W$ is used here.

<!-- lean: PI.CharIdemW.act_charIdem_eq_smul -->
**Theorem 6 (The character element acts by a scalar on a simple representation).** Let $G$ be a finite group, let $V$ and $W$ be finite-dimensional complex representations of $G$, and suppose $W$ is simple. Then there exists $\lambda\in\mathbb{C}$ such that
\[
\alpha_W(e_V)=\lambda I_W.
\]

Proof. By Theorem 3,
\[
\alpha_W(e_V)=S_\psi,
\qquad
\psi(g)=\frac{\dim V}{|G|}\chi_V(g^{-1}).
\]
For $h\in G$,
\[
\psi(hgh^{-1})
=
\frac{\dim V}{|G|}\chi_V((hgh^{-1})^{-1})
=
\frac{\dim V}{|G|}\chi_V(hg^{-1}h^{-1})
=
\psi(g),
\]
because characters are constant on conjugacy classes. Hence Theorem 4 applies and shows that $S_\psi$ commutes with every $\rho_W(h)$. Since $W$ is simple, Theorem 5 gives a scalar $\lambda$ with $S_\psi=\lambda I_W$.

<!-- lean: PI.CharIdemW.trace_act_charIdem -->
**Theorem 7 (Trace of the character element action).** Let $G$ be a finite group and let $V$ and $W$ be simple finite-dimensional complex representations of $G$. Then
\[
\operatorname{tr}_W(\alpha_W(e_V))
=
\dim V
\begin{cases}
1,& W\cong V,\\
0,& W\ncong V.
\end{cases}
\]

Proof. By Theorem 3 and linearity of trace,
\[
\operatorname{tr}_W(\alpha_W(e_V))
=
\sum_{g\in G}
\frac{\dim V}{|G|}\chi_V(g^{-1})\operatorname{tr}_W(\rho_W(g))
=
\frac{\dim V}{|G|}
\sum_{g\in G}
\chi_W(g)\chi_V(g^{-1}).
\]
By character orthonormality for the simple representations $V$ and $W$, the normalized sum is $1$ if $W\cong V$ and $0$ otherwise. Multiplying by $\dim V$ gives the stated formula. The finiteness of $G$ and the simplicity of $V$ and $W$ are used in applying character orthonormality.

<!-- lean: PI.CharIdemW.scalar -->
**Theorem 8 (The scalar property).** Let $G$ be a finite group and let $V$ and $W$ be simple finite-dimensional complex representations of $G$. Then
\[
\alpha_W(e_V)=I_W \quad\text{if } V\cong W,
\]
and
\[
\alpha_W(e_V)=0 \quad\text{if } V\ncong W.
\]
Equivalently, the scalar property holds for all such pairs of simple representations.

Proof. By Theorem 6, there is a scalar $\mu\in\mathbb{C}$ with
\[
\alpha_W(e_V)=\mu I_W.
\]
Taking traces and using Theorem 7 gives
\[
\mu\dim W
=
\dim V
\begin{cases}
1,& W\cong V,\\
0,& W\ncong V.
\end{cases}
\]
By Lemma 1, the simple representation $W$ is nonzero, so $\dim W\neq0$.

If $V\cong W$, then also $W\cong V$, and isomorphic representations have equal dimension. Thus the trace identity becomes
\[
\mu\dim W=\dim V=\dim W,
\]
so $\mu=1$, and hence $\alpha_W(e_V)=I_W$.

If $V\ncong W$, then $W\ncong V$, so the trace identity becomes
\[
\mu\dim W=0.
\]
Since $\dim W\neq0$, we get $\mu=0$, and hence $\alpha_W(e_V)=0$.

Thus the character element acts as the identity on the matching simple representation and as zero on the nonmatching one. The simplicity of $V$ and $W$ is used in Theorem 7, and the nonzeroness of $W$ is used to cancel $\dim W$.
