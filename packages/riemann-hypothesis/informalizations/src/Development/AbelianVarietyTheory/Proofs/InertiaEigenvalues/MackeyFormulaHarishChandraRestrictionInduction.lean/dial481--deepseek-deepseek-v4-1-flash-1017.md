---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/MackeyFormulaHarishChandraRestrictionInduction.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $g$ be a prime and let $G_n=\operatorname{GL}_n(\mathbb F_g)$. For an $n\times n$ matrix $M$ over $\mathbb F_g$ and a natural number $a$, write $\operatorname{InPar}_a(M)$ if the bottom-left $(n-a)\times a$ block of $M$ is zero, i.e. $M_{ij}=0$ whenever $j<a\le i$. Let

$$
P_a^{(n)}=\{M\in G_n:\operatorname{InPar}_a(M)\}.
$$

This is the standard upper parabolic subgroup with Levi factor $G_a\times G_{n-a}$. For a matrix $M$, let $\operatorname{tl}_a(M)$ denote its $a\times a$ top-left block ($0$-indexed rows and columns $0,\dots,a-1$) and let $\operatorname{br}_{a,b}(M)$ denote the $b\times b$ block beginning at $0$-indexed row and column $a$ (i.e., entries $M_{a+i,a+j}$ for $0\le i,j<b$, extended by zero outside the matrix bounds; when $n=a+b$, this is the bottom-right $b\times b$ block). The notation $\operatorname{toG}$ sends an invertible matrix to the corresponding group element (and a noninvertible matrix to the identity); in all formulas below the matrix is an invertible block, so it may be read as that block itself.

A function $\chi:G_n\to\mathbb C$ is a class function if $\chi(yxy^{-1})=\chi(x)$ for all $x,y\in G_n$. A function on $G_a\times G_b$ is bi-class if it is a class function in each variable separately.

For a finite set $A$, write

$$
\operatorname{mean}_{a\in A} f(a)=|A|^{-1}\sum_{a\in A} f(a).
$$

For $n=a+b$, define Harish-Chandra induction $\operatorname{hcT}_{a,b}^n(\Phi):G_n\to\mathbb C$ of a function $\Phi:G_a\times G_b\to\mathbb C$ by

$$
\operatorname{hcT}_{a,b}^n(\Phi)(x)
=
|P_a^{(n)}|^{-1}
\sum_{y\in G_n}
\begin{cases}
\Phi\big(\operatorname{tl}_a(y^{-1}xy),\operatorname{br}_{a,b}(y^{-1}xy)\big), & y^{-1}xy\in P_a^{(n)},\\
0, & \text{otherwise}.
\end{cases}
$$

For a function $\chi:G_n\to\mathbb C$, define Harish-Chandra restriction $\operatorname{res}_{a,b}^n(\chi):G_a\times G_b\to\mathbb C$ by

$$
\operatorname{res}_{a,b}^n(\chi)(h_1,h_2)
=
g^{-ab}
\sum_{\substack{x\in G_n\\ x\in P_a^{(n)},\ \operatorname{tl}_a(x)=h_1,\ \operatorname{br}_{a,b}(x)=h_2}}
\chi(x).
$$

These definitions make sense for any $n$, but in the Mackey formula below the relevant relations $n=a+b$ or $n=c+d$ hold; then the number of matrices in the parabolic with prescribed diagonal blocks is $g^{ab}$, so the normalization is the average over the unipotent radical.

<!-- lean: GlobalTheory.GLq.Mackey.blocks_conj -->
**Lemma 1 (Conjugation invariance on a parabolic).** Let $n=a+b$, and let $Q\le G_n$ be a subgroup such that $Q=P_a^{(n)}$. Let $\Omega:G_a\times G_b\to\mathbb C$ be a bi-class function. Then for every $h,x\in Q$,

$$
\Omega\big(\operatorname{tl}_a(hxh^{-1}),\operatorname{br}_{a,b}(hxh^{-1})\big)
=
\Omega\big(\operatorname{tl}_a(x),\operatorname{br}_{a,b}(x)\big).
$$

Proof: On $Q$, the top-left block map $p\mapsto\operatorname{tl}_a(p)$ and the bottom-right block map $p\mapsto\operatorname{br}_{a,b}(p)$ are group homomorphisms into $G_a$ and $G_b$, respectively, because $Q$ consists of upper block triangular matrices. Hence the blocks of $hxh^{-1}$ are the conjugates of the blocks of $x$ by the corresponding blocks of $h$. Applying the class property in the second variable and then the class property in the first variable removes these conjugations. The relation $n=a+b$ identifies the two blocks with the two factors of the Levi. $\square$

<!-- lean: GlobalTheory.GLq.Mackey.mean_prod_right -->
**Lemma 2 (Iterated mean, right).** Let $A$ and $B$ be finite sets and $f:A\times B\to\mathbb C$. Then

$$
\operatorname{mean}_{(a,b)\in A\times B} f(a,b)
=
\operatorname{mean}_{b\in B}\operatorname{mean}_{a\in A} f(a,b).
$$

Proof: Expand the mean. The sum over $A\times B$ is the iterated sum over $b\in B$ and then $a\in A$, and $|A\times B|=|A||B|$. The scalar factors distribute. $\square$

<!-- lean: GlobalTheory.GLq.Mackey.mean_prod_left -->
**Lemma 3 (Iterated mean, left).** With the same notation,

$$
\operatorname{mean}_{(a,b)\in A\times B} f(a,b)
=
\operatorname{mean}_{a\in A}\operatorname{mean}_{b\in B} f(a,b).
$$

Proof: Same as Lemma 2, using the other iterated sum. $\square$

<!-- lean: GlobalTheory.GLq.Mackey.mean_swap -->
**Lemma 4 (Swapping iterated means).** With the same notation,

$$
\operatorname{mean}_{b\in B}\operatorname{mean}_{a\in A} f(a,b)
=
\operatorname{mean}_{a\in A}\operatorname{mean}_{b\in B} f(a,b).
$$

Proof: Both sides equal the mean over $A\times B$ by Lemmas 2 and 3. $\square$

<!-- lean: GlobalTheory.GLq.Mackey.mean_equiv -->
**Lemma 5 (Mean under a bijection).** Let $e:A\to B$ be a bijection of finite sets and $F:B\to\mathbb C$. Then

$$
\operatorname{mean}_{a\in A} F(e(a)) = \operatorname{mean}_{b\in B} F(b).
$$

Proof: The bijection preserves cardinality and reindexes the sum. $\square$

<!-- lean: GlobalTheory.GLq.Mackey.mean_sum -->
**Lemma 6 (Mean of a finite sum).** Let $A$ be finite, let $\mathcal I$ be a finite index set, let $U:A\to\mathbb C$, and let $T_i:A\to\mathbb C$ for $i\in\mathcal I$. Then

$$
\operatorname{mean}_{a\in A}\left(U(a)\sum_{i\in\mathcal I} T_i(a)\right)
=
\sum_{i\in\mathcal I}\operatorname{mean}_{a\in A}\big(U(a)T_i(a)\big).
$$

Proof: Distribute $U(a)$ over the finite sum and exchange the two finite sums. $\square$

<!-- lean: GlobalTheory.GLq.Mackey.res_comm -->
**Lemma 7 (Commutation of Harish-Chandra restrictions).** Let $r_1,r_2,r_3,r_4,m_1,m_2$ be natural numbers. Let $\Theta:G_{m_1}\times G_{m_2}\to\mathbb C$, and let $u_1\in G_{r_1}$, $u_3\in G_{r_2}$, $u_2\in G_{r_3}$, $u_4\in G_{r_4}$. Then

$$
\operatorname{res}_{r_3,r_4}^{m_2}\left(
h\mapsto \operatorname{res}_{r_1,r_2}^{m_1}\big(x\mapsto \Theta(x,h),u_1,u_3\big),u_2,u_4
\right)
=
\operatorname{res}_{r_1,r_2}^{m_1}\left(
z\mapsto \operatorname{res}_{r_3,r_4}^{m_2}\big(\Theta(z),u_2,u_4\big),u_1,u_3
\right).
$$

Proof: Expand both sides by the definition of restriction. They become the same double sum over $x\in G_{m_1}$ and $h\in G_{m_2}$ of $\Theta(x,h)$, multiplied by the product of the two normalizing constants, and constrained by the parabolic and block conditions for $x$ and for $h$. These conditions involve $x$ and $h$ independently, so the two finite sums commute. $\square$

We shall use the standard Harish-Chandra reciprocity identity: for $n=a+b$, if $\chi:G_n\to\mathbb C$ is a class function and $\Psi:G_a\times G_b\to\mathbb C$ is arbitrary, then

$$
\operatorname{mean}_{x\in G_n}\chi(x)\operatorname{hcT}_{a,b}^n(\Psi)(x)
=
\operatorname{mean}_{(u,v)\in G_a\times G_b}\operatorname{res}_{a,b}^n(\chi)(u,v)\Psi(u,v).
$$

The reverse direction is the same identity with the two sides interchanged. Also, $\operatorname{hcT}_{a,b}^n(\Phi)$ is always a class function on $G_n$, because the change of variables $y\mapsto z^{-1}y$ in the defining sum shows invariance under $x\mapsto zxz^{-1}$.

<!-- lean: GlobalTheory.GLq.Mackey.left_side -->
**Proposition 8 (Pairing the restricted induction).** Let $n=a+b=c+d$, and let $\Phi:G_a\times G_b\to\mathbb C$ and $\Lambda:G_c\times G_d\to\mathbb C$ be bi-class functions. Put

$$
I_{a,b,c}=\{i\in\mathbb N: 0\le i\le a,\ i\le c,\ c-i\le b\}.
$$

Then

$$
\begin{aligned}
&\operatorname{mean}_{(p_1,p_2)\in G_c\times G_d}
\Lambda(p_1,p_2)\operatorname{res}_{c,d}^n(\operatorname{hcT}_{a,b}^n(\Phi))(p_1,p_2)\\
&=\sum_{i\in I_{a,b,c}}
\operatorname{mean}_{((u,v),(w,t))\in (G_i\times G_{a-i})\times(G_{c-i}\times G_{b-c+i})}
\Big[
\operatorname{res}_{i,c-i}^{c}\big(z\mapsto \operatorname{res}_{a-i,b-c+i}^{d}(\Lambda(z))(v,t)\big)(u,w)\\
&\qquad\qquad\qquad\qquad\qquad\qquad
\cdot
\operatorname{res}_{i,a-i}^{a}\big(x\mapsto \operatorname{res}_{c-i,b-c+i}^{b}(\Phi(x))(w,t)\big)(u,v)
\Big].
\end{aligned}
$$

Proof sketch: By reciprocity, the left-hand side equals the mean of $\operatorname{hcT}_{c,d}^n(\Lambda)\operatorname{hcT}_{a,b}^n(\Phi)$ over $G_n$. Expand this product using the double-coset decomposition $G_n=\bigsqcup_{i\in I_{a,b,c}} P_c^{(n)} w_i P_a^{(n)}$, where $w_i$ are the standard block permutation representatives. The class hypotheses on $\Phi$ and $\Lambda$, together with Lemma 1, make the summands invariant under conjugation by the parabolic, so the double-coset pairing is well-defined. The index $i$ is the dimension of the intersection of the first $c$ coordinate space with the first $a$ coordinate space after applying the double-coset representative; the inequalities in $I_{a,b,c}$ are precisely the possible dimensions. The standard Mackey cell computation gives exactly the displayed summand. The relations $n=a+b=c+d$ are used to identify the parabolic blocks and the Levi factors. $\square$

<!-- lean: GlobalTheory.GLq.Mackey.right_term -->
**Proposition 9 (Evaluation of one Mackey cell).** Let $n=a+b=c+d$, and let $i$ satisfy $i\le a$, $i\le c$, and $c-i\le b$. Let $\Phi:G_a\times G_b\to\mathbb C$ be arbitrary, and let $\Lambda:G_c\times G_d\to\mathbb C$ be bi-class. Then

$$
\begin{aligned}
&\operatorname{mean}_{(p_1,p_2)\in G_c\times G_d}
\Lambda(p_1,p_2)\,
\operatorname{hcT}_{i,c-i}^{c}\Big(
(y_1,y_3)\mapsto
\operatorname{hcT}_{a-i,b-c+i}^{d}\big(
(y_2,y_4)\mapsto
\operatorname{res}_{i,a-i}^{a}\big(x\mapsto \operatorname{res}_{c-i,b-c+i}^{b}(\Phi(x))(y_3,y_4)\big)(y_1,y_2)
\big)(p_2)
\Big)(p_1)\\
&=
\operatorname{mean}_{((u,v),(w,t))\in (G_i\times G_{a-i})\times(G_{c-i}\times G_{b-c+i})}
\Big[
\operatorname{res}_{i,c-i}^{c}\big(z\mapsto \operatorname{res}_{a-i,b-c+i}^{d}(\Lambda(z))(v,t)\big)(u,w)\\
&\qquad\qquad\qquad\qquad\qquad\qquad
\cdot
\operatorname{res}_{i,a-i}^{a}\big(x\mapsto \operatorname{res}_{c-i,b-c+i}^{b}(\Phi(x))(w,t)\big)(u,v)
\Big].
\end{aligned}
$$

Proof sketch: First apply reciprocity in the $G_c$-variable, using that $x\mapsto\Lambda(x,p_2)$ is a class function for each $p_2$ (this is the class property of $\Lambda$ in its first variable). This converts the mean over $p_1$ into a mean over $G_i\times G_{c-i}$ of a restriction of $\Lambda$ times the inner induction. Swap the order of averaging over $p_2$ and this new product using Lemma 4. Then apply reciprocity in the $G_d$-variable; the class property of $\Lambda$ in its second variable makes the relevant function on $G_d$ a class function. The mean lemmas of Lemmas 2–6 allow the nested means to be reorganized, and Lemma 7 commutes the two restrictions on $\Lambda$. The result is the displayed double mean. $\square$

<!-- lean: GlobalTheory.GLq.Mackey.mackey_formula -->
**Theorem 10 (Mackey formula for Harish-Chandra induction and restriction).** Let $n=a+b=c+d$, and let $\Phi:G_a\times G_b\to\mathbb C$ be a bi-class function. Then for all $h_1\in G_c$ and $h_2\in G_d$,

$$
\operatorname{res}_{c,d}^n(\operatorname{hcT}_{a,b}^n(\Phi))(h_1,h_2)
=
\sum_{i\in I_{a,b,c}}
\operatorname{hcT}_{i,c-i}^{c}\Big(
(y_1,y_3)\mapsto
\operatorname{hcT}_{a-i,b-c+i}^{d}\big(
(y_2,y_4)\mapsto
\operatorname{res}_{i,a-i}^{a}\big(x\mapsto \operatorname{res}_{c-i,b-c+i}^{b}(\Phi(x))(y_3,y_4)\big)(y_1,y_2)
\big)(h_2)
\Big)(h_1),
$$

where $I_{a,b,c}=\{i\in\mathbb N: 0\le i\le a,\ i\le c,\ c-i\le b\}$.

Proof: The function $\operatorname{hcT}_{a,b}^n(\Phi)$ is a class function on $G_n$: the change of variables $y\mapsto z^{-1}y$ in the defining sum shows invariance under $x\mapsto zxz^{-1}$. Hence its restriction $\operatorname{res}_{c,d}^n(\operatorname{hcT}_{a,b}^n(\Phi))$ is a bi-class function on $G_c\times G_d$. Each summand on the right is an induction of a function on a Levi and is therefore a class function in the appropriate variable; consequently the whole right-hand side is also bi-class. To prove equality of these two bi-class functions, it suffices to pair both with an arbitrary bi-class function $\Lambda:G_c\times G_d\to\mathbb C$ and use nondegeneracy of the mean pairing on bi-class functions.

The pairing of the left-hand side with $\Lambda$ is

$$
\operatorname{mean}_{(p_1,p_2)\in G_c\times G_d}
\Lambda(p_1,p_2)\operatorname{res}_{c,d}^n(\operatorname{hcT}_{a,b}^n(\Phi))(p_1,p_2).
$$

Proposition 8 evaluates this as the sum over $i\in I_{a,b,c}$ of the cell terms displayed there. For each $i$, Proposition 9 identifies that cell term with the pairing of $\Lambda$ with the $i$-th summand on the right-hand side of the Mackey formula. Therefore the two bi-class functions have the same pairing with every bi-class $\Lambda$, and hence they are equal. Evaluating at $(h_1,h_2)$ gives the stated formula. The hypotheses $n=a+b$ and $n=c+d$ are used to form the parabolic subgroups and their Levi blocks; the bi-class hypothesis on $\Phi$ is used in Proposition 8. $\square$
