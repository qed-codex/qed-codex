---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionCharacterRestrictionDecompStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the Harish-Chandra induction/restriction character decomposition for general linear groups over a finite prime field. It has two parts. First, Harish-Chandra induction sends a product of characters on two smaller general linear groups to a character on the larger one. Second, Harish-Chandra restriction of any character to the Levi subgroup decomposes as a finite sum of products of irreducible characters. The central idea is that parabolic induction preserves characters, while Harish-Chandra restriction is the character of the fixed-point subspace under the unipotent radical; decomposing that Levi-module into irreducibles gives the product decomposition.

Let $\ell$ be a prime and let $k=\mathbb F_\ell$. For each nonnegative integer $r$, let

$$
G_r=\operatorname{GL}_r(k).
$$

Thus $G_r$ is a finite group; by convention $G_0$ is the trivial group. A complex-valued function on a finite group is a character if it is the trace of a finite-dimensional complex representation. An irreducible character is the trace of a simple finite-dimensional complex representation.

Fix nonnegative integers $a,b,n$ with $n=a+b$. Let

$$
H_{a,b}=G_a\times G_b
$$

be the standard Levi subgroup of $G_n$, embedded as block diagonal matrices with diagonal blocks of sizes $a$ and $b$. Let $P_{a,b}$ be the standard parabolic subgroup of block upper triangular matrices with the same diagonal block sizes, and let $U_{a,b}$ be its unipotent radical: the subgroup of matrices with identity diagonal blocks and arbitrary upper-right $a\times b$ block. Thus $|U_{a,b}|=\ell^{ab}$.

Harish-Chandra restriction of a function $\phi$ on $G_n$ is the function on $H_{a,b}$ defined by

$$
(\operatorname{Res}_{a,b}\phi)(x,y)
=
\frac{1}{\ell^{ab}}
\sum_{z\in \operatorname{Mat}_{a\times b}(k)}
\phi\left(
\begin{pmatrix}
x & z\\
0 & y
\end{pmatrix}
\right),
$$

where $x\in G_a$, $y\in G_b$, and $z$ ranges over all $a\times b$ matrices over $k$. This is the average of $\phi$ over the unipotent radical $U_{a,b}$.

For $g\in P_{a,b}$, write $\operatorname{tl}_a(g)\in G_a$ and $\operatorname{br}_{a,b}(g)\in G_b$ for its upper-left $a\times a$ and lower-right $b\times b$ diagonal blocks. Harish-Chandra induction $\operatorname{HCInd}_{a,b}$ sends a function $f:H_{a,b}\to\mathbb C$ to the function on $G_n$ defined by

$$
(\operatorname{HCInd}_{a,b} f)(x)
=
\frac{1}{|P_{a,b}|}
\sum_{\substack{y\in G_n\\ y^{-1}xy\in P_{a,b}}}
f\bigl(\operatorname{tl}_a(y^{-1}xy),\,\operatorname{br}_{a,b}(y^{-1}xy)\bigr).
$$

Equivalently, one extends $f$ from $H_{a,b}$ to $P_{a,b}$ trivially on $U_{a,b}$ and induces to $G_n$; on a product $\alpha(x)\beta(y)$ of characters, this is the character of the corresponding parabolically induced representation.

_Lemma._ Let $E$ be a finite-dimensional complex representation of $G_n$ with character $\phi$. Then $\operatorname{Res}_{a,b}\phi$ is the character of the subspace $E^{U_{a,b}}$ fixed by $U_{a,b}$, viewed as a representation of $H_{a,b}$.

Indeed, $H_{a,b}$ normalizes $U_{a,b}$, so $E^{U_{a,b}}$ is stable under $H_{a,b}$. The averaging operator

$$
\Pi_U=\frac{1}{|U_{a,b}|}\sum_{u\in U_{a,b}} u
$$

is the projection onto $E^{U_{a,b}}$. For $(x,y)\in H_{a,b}$, the trace of $(x,y)$ on $E^{U_{a,b}}$ equals the trace of $(x,y)\Pi_U$ on $E$, hence equals

$$
\frac{1}{|U_{a,b}|}\sum_{u\in U_{a,b}}\phi((x,y)u).
$$

Writing $u=\begin{pmatrix}1&z\\0&1\end{pmatrix}$, the matrix $(x,y)u$ has upper-right block $xz$. Since $x$ is invertible, $xz$ runs through all $a\times b$ matrices as $z$ does. Therefore this average is exactly $(\operatorname{Res}_{a,b}\phi)(x,y)$. This uses that $\ell$ is prime, so $k$ is a finite field and $U_{a,b}$ has $\ell^{ab}$ elements, and it uses $n=a+b$ for the block sizes.

<!-- lean: GlobalTheory.T.harishChandra_induction_character_restriction_decomp -->
**Theorem.** Let $\ell$ be prime and let $a,b,n$ be nonnegative integers with $n=a+b$.

1. If $\alpha$ is a character of $G_a$ and $\beta$ is a character of $G_b$, then the Harish-Chandra induced function $\operatorname{HCInd}_{a,b}(\alpha\otimes\beta)$ is a character of $G_n$, where $(\alpha\otimes\beta)(x,y)=\alpha(x)\beta(y)$.

2. If $\phi$ is any character of $G_n$, then there exists a finite list

$$
(\alpha_1,\beta_1),\dots,(\alpha_m,\beta_m)
$$

of pairs of irreducible characters, with each $\alpha_i$ an irreducible character of $G_a$ and each $\beta_i$ an irreducible character of $G_b$, such that for all $x\in G_a$ and $y\in G_b$,

$$
(\operatorname{Res}_{a,b}\phi)(x,y)
=
\sum_{i=1}^{m}\alpha_i(x)\beta_i(y).
$$

Repetitions in the list record multiplicities, and the empty list is allowed.

For the first assertion, choose finite-dimensional complex representations $V$ and $W$ of $G_a$ and $G_b$ whose characters are $\alpha$ and $\beta$. Form the external tensor product $V\boxtimes W$, a representation of $H_{a,b}$, and extend it to $P_{a,b}$ by letting $U_{a,b}$ act trivially. Normalized parabolic induction from $P_{a,b}$ to $G_n$ produces a finite-dimensional complex representation of $G_n$. Its character is precisely the Harish-Chandra induction of $\alpha\otimes\beta$. Hence that induced function is a character. Here primality of $\ell$ ensures that $G_n$ is a finite general linear group over a field, and $n=a+b$ ensures that $P_{a,b}$ has Levi factor $H_{a,b}$ with the required block sizes.

For the second assertion, choose a finite-dimensional complex representation $E$ of $G_n$ with character $\phi$. By the lemma, $\operatorname{Res}_{a,b}\phi$ is the character of $E^{U_{a,b}}$ as a representation of $H_{a,b}$. Since $H_{a,b}$ is finite and $\mathbb C$ has characteristic zero, Maschke’s theorem gives a direct-sum decomposition of $E^{U_{a,b}}$ into irreducible $H_{a,b}$-modules. Over an algebraically closed field, every irreducible representation of the direct product $G_a\times G_b$ is an external tensor product of irreducible representations of $G_a$ and $G_b$. Therefore the character of $E^{U_{a,b}}$ is a finite sum of products $\alpha_i(x)\beta_i(y)$, where $\alpha_i$ and $\beta_i$ are irreducible characters. The list records the irreducible summands, with repetitions for multiplicities. This completes the proof.
