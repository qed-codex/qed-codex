---
module: "src/Formalism/LocalRingCardinality/DataLevelD.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We define the global level-data structure for an arithmetic context. An arithmetic context fixes the ambient arithmetic and representation-theoretic parameters, together with a finite index set of words and, for each word, a column chain, column data, and a lattice assignment. The level-data structure is then the dependent product, over all words, of the column-level structures built from those per-word data.

<!-- lean: Formalism.BasicNotions.LevelData -->
**Definition 1 (Level data of an arithmetic context).** Let $D$ be an arithmetic context. It supplies:
- a rank datum $R$, with base rank $k \in \mathbb N$ and degree parameter $f \in \mathbb N$;
- a CM number field $E$ with maximal real subfield $F$, equipped with the CM involution $\sigma \colon E \to E$ from the host;
- a space family $\mathrm{sp}$ over $F$ and $E$, whose $i$-th Hermitian space is denoted $X_i$, with base Hermitian space $X_0$ of rank $k$, base Gram matrix $J_0 \in M_k(E)$, and coordinate isomorphism $\mathrm{crd}_0 \colon V(X_0) \xrightarrow{\sim} E^k$;
- a pair of selected primes $g \colon \{0,1\} \to \mathbb N$;
- a finite set of words $W$ and, for each $u \in W$, a column chain $C_u$, column data $A_u$ at a prime level $T_u$, and a lattice assignment $L_u$ that sends each level index $i$ and each class $c$ of $C_u$ at level $i$ to an $\mathcal O_E$-submodule of the underlying vector space of $X_i$.

For each word $u \in W$, a column-level structure for $(R, F, E, \mathrm{sp}, g, C_u, A_u, L_u)$ consists of the following data and conditions:
- a finitely generated $\mathcal O_E$-submodule $L_b \subseteq E^k$ spanning $E^k$ over $E$ that is integral with respect to the Hermitian form of $J_0$, satisfies $T_u \cdot L_b^\vee \subseteq L_b$ for its Hermitian dual $L_b^\vee$, and has additive index $[L_b^\vee : L_b] = T_u^{2f}$;
- for every finite place $v$ of $F$, a local level subgroup $U_{\mathrm{loc}}(v) \le \mathrm{GL}_k(E \otimes_F F_v)$ contained in both the local unitary group $U(J_0)(F_v)$ and the local stabilizer of $L_b$, with equality to their intersection whenever $v$ does not divide $g(0)$, $g(1)$, or $T_u$;
- for each $i \in \{0,1\}$ and every finite place $v$ of $F$ dividing $g(i)$, a ring isomorphism $s_{i,v} \colon E \otimes_F F_v \xrightarrow{\sim} F_v \times F_v$ intertwining $\sigma \otimes \mathrm{id}_{F_v}$ with coordinate swap, together with a local frame matrix $F_{i,v} \in \mathrm{GL}_k(F_v)$ such that an element $x \in U(J_0)(F_v)$ lies in $U_{\mathrm{loc}}(v)$ if and only if $F_{i,v}^{-1} \, (\mathrm{pr}_1 \circ s_{i,v})(x) \, F_{i,v}$ belongs to the local pro-$p$ Iwahori subgroup $\mathrm{Iw}_{F,k}(v) \le \mathrm{GL}_k(\mathcal O_{F,v}) \le \mathrm{GL}_k(F_v)$ consisting of matrices over $\mathcal O_{F,v}$ whose reduction modulo the maximal ideal $\mathfrak m_v$ is upper unitriangular (strictly lower-triangular entries $0$ and diagonal entries $1$);
- for every finite place $v$ of $F$ dividing $T_u$, a finite $\mathcal O_{E,v}$-module $M_v$ of cardinality $T_u$ and a nonzero $\mathcal O_{E,v}$-linear map $f_v$ from the $v$-adic localization of $L_b^\vee$ to $M_v$ annihilating $T_u$ and the $v$-adic localization of $L_b$, such that $U_{\mathrm{loc}}(v)$ is the intersection of the local unitary group $U(J_0)(F_v)$, the local stabilizer of $L_b$, and the subgroup of elements stabilizing the $v$-adic localization of $L_b^\vee$ and fixing $f_v$ (i.e., satisfying $f_v(gx)=f_v(x)$ for all $x$ in the $v$-adic localization of $L_b^\vee$);
- a compact open subgroup $U \le \mathrm{GL}_k(E \otimes_F \mathbb A_{F,f})$ of the finite-adelic unitary group $U(J_0)(\mathbb A_{F,f})$ consisting of those elements whose $v$-adic projection lies in $U_{\mathrm{loc}}(v)$ for every finite place $v$ of $F$;
- a finite place $w_1$ of $F$ dividing $g(0)$;
- adelic representatives $y(c) \in U(J_0)(\mathbb A_{F,f})$ indexed by the level-$0$ classes $c$ of $C_u$, inducing a bijection onto the double-coset class set $U(J_0)(F) \backslash U(J_0)(\mathbb A_{F,f}) / U$ and transporting the finite-adelic localization of $\mathrm{crd}_0(L_u(0,c))$ onto that of $L_b$ via $y(c)^{-1}$;
- for each level-$0$ class $c$ of $C_u$, an injective group homomorphism from the stabilizer group $\mathrm{stab}_0(C_u, c)$ into the global unitary group $U(J_0)(F)$ whose image consists of those $\gamma \in U(J_0)(F)$ embedding into $y(c) U y(c)^{-1}$ and whose action preserves $\mathrm{crd}_0(L_u(0,c))$.

The level-data type of $D$ is the dependent product
$$
\prod_{u \in W} \operatorname{ColLevel}(R, F, E, \mathrm{sp}, g, C_u, A_u, L_u).
$$
Thus an element of the level-data type assigns to every word $u \in W$ one column-level structure compatible with $C_u$, $A_u$, and $L_u$.
