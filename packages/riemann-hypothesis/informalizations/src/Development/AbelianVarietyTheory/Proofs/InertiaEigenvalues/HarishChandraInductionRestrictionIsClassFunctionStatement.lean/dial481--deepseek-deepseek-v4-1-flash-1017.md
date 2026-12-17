---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionRestrictionIsClassFunctionStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $p$. For each natural number $m$, let

$$
G_m=\mathrm{GL}_m(\mathbb F_p).
$$

A complex-valued function $f$ on a group $H$ is a class function if

$$
f(YXY^{-1})=f(X)
$$

for all $X,Y\in H$.

For natural numbers $a,b,n$ with $n=a+b$, let $P_{a,b}\subset G_n$ be the standard parabolic subgroup of invertible block upper-triangular matrices

$$
P_{a,b}=
\left\{
\begin{pmatrix}
A & B\\
0 & D
\end{pmatrix}
:\ A\in G_a,\ D\in G_b,\ B\in \mathrm{Mat}_{a\times b}(\mathbb F_p)
\right\}.
$$

For $Z\in P_{a,b}$, let $\alpha(Z)\in G_a$ be its top-left $a\times a$ block and let $\delta(Z)\in G_b$ be its bottom-right $b\times b$ block. These blocks are invertible because $Z$ is invertible.

For a complex-valued function $\Phi$ on $G_a\times G_b$, define its Harish-Chandra induction to $G_n$ by

$$
I_{a,b}^{n}(\Phi)(X)
=
\frac{1}{|P_{a,b}|}
\sum_{Y\in G_n}
\begin{cases}
\Phi\bigl(\alpha(Y^{-1}XY),\ \delta(Y^{-1}XY)\bigr),
& Y^{-1}XY\in P_{a,b},\\[2mm]
0,
& Y^{-1}XY\notin P_{a,b}.
\end{cases}
$$

For a complex-valued function $\chi$ on $G_n$, define its Harish-Chandra restriction to $G_a\times G_b$ by

$$
R_{a,b}^{n}(\chi)(H_1,H_2)
=
\frac{1}{p^{ab}}
\sum_{\substack{X\in G_n\\ X\in P_{a,b}\\ \alpha(X)=H_1,\ \delta(X)=H_2}}
\chi(X),
$$

where $H_1\in G_a$ and $H_2\in G_b$.

The main theorem is the Harish-Chandra class-function statement: induction from $G_a\times G_b$ to $G_n$ always produces a class function, while restriction of a class function from $G_n$ to $G_a\times G_b$ is a class function in each variable separately.

<!-- lean: GlobalTheory.T.harishChandra_induction_restriction_isClassFunction -->
**Theorem.** Let $p$ be prime and let $a,b,n$ be natural numbers with $n=a+b$.

1. For every complex-valued function $\Phi$ on $G_a\times G_b$, the induced function $I_{a,b}^{n}(\Phi)$ is a class function on $G_n$.

2. For every class function $\chi$ on $G_n$:
   - for every $H_1\in G_a$, the function $H_2\mapsto R_{a,b}^{n}(\chi)(H_1,H_2)$ is a class function on $G_b$;
   - for every $H_2\in G_b$, the function $H_1\mapsto R_{a,b}^{n}(\chi)(H_1,H_2)$ is a class function on $G_a$.

**Proof.** The assumption $n=a+b$ is used throughout to write elements of $G_n$ in $(a,b)$ block form and to define the parabolic subgroup $P_{a,b}$ and the block maps $\alpha,\delta$. The primality of $p$ ensures that $\mathbb F_p$ is a field, so the groups $G_m$ and the parabolic $P_{a,b}$ are defined over a field and are finite.

For the first assertion, fix $X,T\in G_n$. In the defining sum for $I_{a,b}^{n}(\Phi)(TXT^{-1})$, the condition and the blocks depend on

$$
Y^{-1}(TXT^{-1})Y
=
(T^{-1}Y)^{-1}X(T^{-1}Y).
$$

As $Y$ runs through $G_n$, so does $Z=T^{-1}Y$. Therefore the summand for $Y$ in $I_{a,b}^{n}(\Phi)(TXT^{-1})$ is exactly the summand for $Z$ in $I_{a,b}^{n}(\Phi)(X)$. The normalizing factor $|P_{a,b}|^{-1}$ is independent of $X$. Hence

$$
I_{a,b}^{n}(\Phi)(TXT^{-1})=I_{a,b}^{n}(\Phi)(X),
$$

so $I_{a,b}^{n}(\Phi)$ is a class function. No class-function hypothesis on $\Phi$ is used.

For the second assertion, fix a class function $\chi$ on $G_n$. First fix $H_1\in G_a$ and $H_2,V\in G_b$, and set

$$
L=
\begin{pmatrix}
1 & 0\\
0 & V
\end{pmatrix}
\in G_n.
$$

Conjugation by $L$ is a bijection of $G_n$ preserving $P_{a,b}$. For

$$
X=
\begin{pmatrix}
H_1 & B\\
0 & H_2
\end{pmatrix}
\in P_{a,b},
$$

we have

$$
LXL^{-1}
=
\begin{pmatrix}
H_1 & BV^{-1}\\
0 & VH_2V^{-1}
\end{pmatrix}.
$$

Thus conjugation by $L$ maps the summation fiber for $(H_1,H_2)$ bijectively onto the summation fiber for $(H_1,VH_2V^{-1})$. Since $\chi$ is a class function, the class hypothesis is used exactly here to conclude

$$
\chi(LXL^{-1})=\chi(X).
$$

The normalizing factor $p^{-ab}$ is independent of $H_2$, so the two sums are equal. Therefore

$$
R_{a,b}^{n}(\chi)(H_1,VH_2V^{-1})
=
R_{a,b}^{n}(\chi)(H_1,H_2),
$$

which shows that $H_2\mapsto R_{a,b}^{n}(\chi)(H_1,H_2)$ is a class function on $G_b$.

The second variable is handled identically. Fix $H_2\in G_b$ and $H_1,U\in G_a$, and set

$$
M=
\begin{pmatrix}
U & 0\\
0 & 1
\end{pmatrix}
\in G_n.
$$

Conjugation by $M$ preserves $P_{a,b}$ and sends

$$
X=
\begin{pmatrix}
H_1 & B\\
0 & H_2
\end{pmatrix}
\quad\text{to}\quad
MXM^{-1}
=
\begin{pmatrix}
UH_1U^{-1} & UB\\
0 & H_2
\end{pmatrix}.
$$

Again the class hypothesis on $\chi$ gives $\chi(MXM^{-1})=\chi(X)$, so the corresponding sums are equal:

$$
R_{a,b}^{n}(\chi)(UH_1U^{-1},H_2)
=
R_{a,b}^{n}(\chi)(H_1,H_2).
$$

Hence $H_1\mapsto R_{a,b}^{n}(\chi)(H_1,H_2)$ is a class function on $G_a$. This completes both assertions.
