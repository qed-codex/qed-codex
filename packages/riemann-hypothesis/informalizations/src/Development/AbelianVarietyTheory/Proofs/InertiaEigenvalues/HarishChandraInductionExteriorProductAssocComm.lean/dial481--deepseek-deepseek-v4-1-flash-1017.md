---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionExteriorProductAssocComm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $g$ be a prime. For $n\ge 0$, write

$$
M_n=\mathrm{M}_n(\mathbb Z/g\mathbb Z),\qquad \Gamma_n=\mathrm{GL}_n(\mathbb Z/g\mathbb Z).
$$

The module studies the Harish-Chandra convolution of class functions on the groups $\Gamma_n$. Its main result records the associativity and commutativity of this convolution, together with the fact that the constant function $1$ on $\Gamma_0$ is a two-sided identity. The supporting lemmas compute the matrix-block operations and the conjugacy averages needed to verify the identity.

For $A\in M_n$ and natural numbers $i,j$, let $e(A,i,j)$ denote the entry $A_{ij}$ when $i,j<n$, and $0$ otherwise. For $a,b\ge0$, define the top-left truncation $L_a(A)\in M_a$ by

$$
(L_a(A))_{ij}=e(A,i,j)\qquad(0\le i,j<a),
$$

and the block $B_{a,b}(A)\in M_b$ by

$$
(B_{a,b}(A))_{ij}=e(A,a+i,a+j)\qquad(0\le i,j<b).
$$

Thus $L_a$ extracts the upper-left $a\times a$ block, while $B_{a,b}$ extracts the $b\times b$ block beginning $a$ rows and columns down from the upper-left corner.

For $n\ge0$ and $a\ge0$, let $P_a^{(n)}\subseteq\Gamma_n$ be the standard parabolic subgroup consisting of invertible matrices $U$ such that

$$
U_{ij}=0\quad\text{whenever } j<a\le i.
$$

Equivalently, $U$ is block upper triangular with respect to the decomposition $a+(n-a)$, with zero lower-left block. If $a>n$, the condition is vacuous and $P_a^{(n)}=\Gamma_n$.

Define the retraction $\rho_n:M_n\to\Gamma_n$ by $\rho_n(A)=A$ when $A$ is invertible, and $\rho_n(A)=1$ otherwise. On invertible matrices it is the identity, and on the identity matrix it is the identity element.

For a group $G$, a function $f:G\to\mathbb C$ is a class function if

$$
f(vuv^{-1})=f(u)\qquad(u,v\in G).
$$

For class functions $\alpha:\Gamma_a\to\mathbb C$ and $\beta:\Gamma_b\to\mathbb C$, their Harish-Chandra convolution at size $n$ is the function $\alpha\star_{a,b}^{(n)}\beta:\Gamma_n\to\mathbb C$ defined by

$$
(\alpha\star_{a,b}^{(n)}\beta)(X)
=
\frac{1}{|P_a^{(n)}|}
\sum_{\substack{Y\in\Gamma_n\\ Y^{-1}XY\in P_a^{(n)}}}
\alpha\!\left(\rho_a(L_a(Y^{-1}XY))\right)\,
\beta\!\left(\rho_b(B_{a,b}(Y^{-1}XY))\right).
$$

In the applications below one usually has $n=a+b$ or $n=a+b+c$, so the block sizes match the parabolic decomposition.

<!-- lean: GlobalTheory.GLq.HcRing.toG_val -->
**Lemma (retraction property).** For every $U\in\Gamma_n$,

$$
\rho_n(\iota_n(U))=U,
$$

where $\iota_n(U)\in M_n$ is the underlying matrix of $U$.

Indeed, the underlying matrix of $U$ is invertible, so the definition of $\rho_n$ chooses its unit; two units of a matrix ring are equal exactly when their underlying matrices are equal.

<!-- lean: GlobalTheory.GLq.HcRing.br_zero -->
<!-- lean: GlobalTheory.GLq.HcRing.tl_self -->
**Lemma (block truncations).** For $A\in M_a$,

$$
B_{0,a}(A)=A,\qquad L_a(A)=A.
$$

Both identities are immediate because every index used in the block extraction lies in the range $0,\dots,a-1$, so the extended entry $e(A,i,j)$ is just the ordinary entry $A_{ij}$.

<!-- lean: GlobalTheory.GLq.HcRing.inPar_zero -->
<!-- lean: GlobalTheory.GLq.HcRing.inPar_self -->
**Lemma (parabolic special cases).** For every $A\in M_n$, the condition defining $P_0^{(n)}$ holds. For every $A\in M_a$, the condition defining $P_a^{(a)}$ holds. Consequently,

$$
P_0^{(n)}=\Gamma_n,\qquad P_a^{(a)}=\Gamma_a.
$$

For $P_0^{(n)}$ the required inequality $j<0$ is impossible. For $P_a^{(a)}$ the required inequality $a\le i$ is impossible for $i\in\{0,\dots,a-1\}$.

<!-- lean: GlobalTheory.GLq.HcRing.class_conj -->
**Lemma (conjugation invariance).** Let $G$ be a group and let $f:G\to\mathbb C$ be a class function. Then for all $u,v\in G$,

$$
f(v^{-1}uv)=f(u).
$$

Apply the defining class-function identity to $u$ and the conjugator $v^{-1}$. Since $(v^{-1})^{-1}=v$, this gives exactly $f(v^{-1}uv)=f(u)$.

<!-- lean: GlobalTheory.GLq.HcRing.mean_class -->
**Lemma (average over conjugates).** Let $G$ be a finite group and let $f:G\to\mathbb C$ be a class function. For every $u\in G$,

$$
\frac{1}{|G|}\sum_{v\in G} f(v^{-1}uv)=f(u).
$$

By the preceding lemma every summand equals $f(u)$. The sum therefore has $|G|$ terms, each equal to $f(u)$. Since $G$ is finite and nonempty, $|G|\neq0$ in $\mathbb C$, so multiplying by $|G|^{-1}$ gives the claim.

<!-- lean: GlobalTheory.GLq.HcRing.hc_one_left -->
**Theorem (left identity).** Let $a\ge0$, let $\alpha:\Gamma_a\to\mathbb C$ be a class function, and let $1_0:\Gamma_0\to\mathbb C$ be the constant function $1$. Then

$$
1_0\star_{0,a}^{(a)}\alpha=\alpha.
$$

In the convolution, $P_0^{(a)}=\Gamma_a$, so the sum is over all $Y\in\Gamma_a$. The first factor is the constant function $1$ on the one-point group $\Gamma_0$. The second factor is

$$
\alpha\!\left(\rho_a(B_{0,a}(Y^{-1}XY))\right)
=
\alpha(Y^{-1}XY),
$$

using $B_{0,a}(Y^{-1}XY)=Y^{-1}XY$ and the retraction property. The convolution therefore equals

$$
\frac{1}{|\Gamma_a|}\sum_{Y\in\Gamma_a}\alpha(Y^{-1}XY),
$$

which is $\alpha(X)$ by the average-over-conjugates lemma.

<!-- lean: GlobalTheory.GLq.HcRing.hc_one_right -->
**Theorem (right identity).** Let $a\ge0$, let $\alpha:\Gamma_a\to\mathbb C$ be a class function, and let $1_0:\Gamma_0\to\mathbb C$ be the constant function $1$. Then

$$
\alpha\star_{a,0}^{(a)}1_0=\alpha.
$$

Now $P_a^{(a)}=\Gamma_a$, so the sum is again over all $Y\in\Gamma_a$. The second factor is the constant function $1$ on $\Gamma_0$. The first factor is

$$
\alpha\!\left(\rho_a(L_a(Y^{-1}XY))\right)
=
\alpha(Y^{-1}XY),
$$

using $L_a(Y^{-1}XY)=Y^{-1}XY$ and the retraction property. The same averaging lemma gives $\alpha(X)$.

<!-- lean: GlobalTheory.GLq.HcRing.main -->
**Theorem (main).** Let $g$ be prime, let $a,b,c,n\ge0$, and let

$$
\alpha:\Gamma_a\to\mathbb C,\qquad
\beta:\Gamma_b\to\mathbb C,\qquad
\gamma:\Gamma_c\to\mathbb C
$$

be class functions. Then the following hold.

1. If $n=a+b+c$, then

$$
\left(\alpha\star_{a,b}^{(a+b)}\beta\right)\star_{a+b,c}^{(n)}\gamma
=
\alpha\star_{a,b+c}^{(n)}\left(\beta\star_{b,c}^{(b+c)}\gamma\right).
$$

2. If $n=a+b$, then

$$
\alpha\star_{a,b}^{(n)}\beta
=
\beta\star_{b,a}^{(n)}\alpha.
$$

3. The constant function $1_0$ on $\Gamma_0$ is a two-sided identity:

$$
1_0\star_{0,a}^{(a)}\alpha=\alpha,
\qquad
\alpha\star_{a,0}^{(a)}1_0=\alpha.
$$

The first assertion follows from the imported associativity theorem for the Harish-Chandra convolution: the convolution of $\alpha$ with $\beta$ is formed first at size $a+b$, and the result is convolved with $\gamma$ at size $n$; this equals the convolution of $\alpha$ at size $n$ with the convolution of $\beta$ with $\gamma$ formed first at size $b+c$. The second assertion follows from the imported commutativity theorem, which exchanges the order of the two class functions at size $n$. The third assertion consists of the left- and right-identity theorems proved above. The class hypotheses on $\alpha,\beta,\gamma$ are exactly the hypotheses of these imported theorems and of the local identity lemmas.
