---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraFrobeniusReciprocity.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a prime $\ell$, and let $k=\mathbb Z/\ell\mathbb Z$. For $n\ge 0$, let

$$
G_n=\operatorname{GL}_n(k)
$$

be the finite general linear group over $k$. For $x\in G_n$, write $\mathrm{mat}(x)$ for its underlying $n\times n$ matrix.

For $a,b\ge 0$, define a matrix $M\in \operatorname{Mat}_{a+b}(k)$ to be $a$-parabolic, written $\mathrm{Par}_a(M)$, if

$$
M_{ij}=0\qquad\text{whenever }j<a\le i.
$$

Equivalently,

$$
M=\begin{pmatrix}A&B\\0&D\end{pmatrix},
$$

where $A$ is $a\times a$ and $D$ is $b\times b$. Let $\tau_a(M)$ denote the top-left $a\times a$ block and $\beta_{a,b}(M)$ the bottom-right $b\times b$ block.

For $M\in \operatorname{Mat}_n(k)$, let $\Gamma_n(M)\in G_n$ be the unit corresponding to $M$ if $M$ is invertible, and let $\Gamma_n(M)=1$ otherwise. For a group element $x$, we always apply $\Gamma$ to the underlying matrix of $x$ or to one of its blocks.

The central result is a Frobenius reciprocity formula for the parabolic Hecke operator $\mathcal H_{a,b}$ defined below from the block upper-triangular parabolic subgroup. It states that, for every class function $\chi$ on $G_{a+b}$ and every complex-valued function $\Phi$ on $G_a\times G_b$,

$$
\langle \chi,\mathcal H_{a,b}(\Phi)\rangle
=
\langle \mathcal R_{a,b}(\chi),\Phi\rangle,
$$

where $\mathcal H_{a,b}$ is the parabolic Hecke operator and $\mathcal R_{a,b}$ is the corresponding restriction map. The proof computes both pairings through the same auxiliary summand and uses the count

$$
|\{x\in G_{a+b}:\mathrm{Par}_a(\mathrm{mat}(x))\}|=|G_a|\,|G_b|\,\ell^{ab}.
$$

For a finite group $G$, define the averaged pairing of complex-valued functions $\alpha,\beta$ on $G$ by

$$
\langle \alpha,\beta\rangle_G
=
\frac1{|G|}\sum_{x\in G}\alpha(x)\beta(x^{-1}).
$$

A function $\chi$ on a group is a class function if

$$
\chi(yxy^{-1})=\chi(x)
$$

for all $x,y$ in the group.

Define the Hecke operator $\mathcal H_{a,b}$ by

$$
\mathcal H_{a,b}(\Phi)(x)
=
\frac1N
\sum_{y\in G_{a+b}}
\mathbf 1_{\mathrm{Par}_a(\mathrm{mat}(y^{-1}xy))}
\Phi\!\left(
\Gamma_a\!\left(\tau_a(\mathrm{mat}(y^{-1}xy))\right),
\Gamma_b\!\left(\beta_{a,b}(\mathrm{mat}(y^{-1}xy))\right)
\right),
$$

where

$$
N=\left|\{p\in G_{a+b}:\mathrm{Par}_a(\mathrm{mat}(p))\}\right|.
$$

Here $\mathbf 1_E$ denotes the indicator of a condition $E$.

Define the restriction map $\mathcal R_{a,b}$ by

$$
\mathcal R_{a,b}(\chi)(h_1,h_2)
=
\ell^{-ab}
\sum_{x\in G_{a+b}}
\mathbf 1_{\mathrm{Par}_a(\mathrm{mat}(x))}
\mathbf 1_{\tau_a(\mathrm{mat}(x))=\mathrm{mat}(h_1)}
\mathbf 1_{\beta_{a,b}(\mathrm{mat}(x))=\mathrm{mat}(h_2)}
\chi(x).
$$

Thus $\mathcal R_{a,b}(\chi)$ averages $\chi$ over matrices with prescribed parabolic blocks.

<!-- lean: GlobalTheory.GLq.FrobRecHC.fz -->
Define the auxiliary function

$$
f_{\chi,\Phi}(z)
=
\chi(z)\,
\begin{cases}
\Phi\!\left(
\Gamma_a(\tau_a(\mathrm{mat}(z^{-1}))),
\Gamma_b(\beta_{a,b}(\mathrm{mat}(z^{-1})))
\right),&
\mathrm{Par}_a(\mathrm{mat}(z^{-1})),\\[2mm]
0,& \text{otherwise}.
\end{cases}
$$

<!-- lean: GlobalTheory.GLq.FrobRecHC.inPar_inv -->
The set of parabolic elements

$$
P_{a,b}=\{x\in G_{a+b}:\mathrm{Par}_a(\mathrm{mat}(x))\}
$$

is a subgroup of $G_{a+b}$: it consists exactly of invertible block upper triangular matrices. Consequently, if $x\in G_{a+b}$ and $\mathrm{Par}_a(\mathrm{mat}(x))$, then also

$$
\mathrm{Par}_a(\mathrm{mat}(x^{-1})).
$$

<!-- lean: GlobalTheory.GLq.FrobRecHC.inPar_inv_iff -->
More precisely,

$$
\mathrm{Par}_a(\mathrm{mat}(x^{-1}))
\iff
\mathrm{Par}_a(\mathrm{mat}(x)).
$$

This is the inverse-invariance property of the parabolic condition.

<!-- lean: GlobalTheory.GLq.FrobRecHC.tl_one -->
<!-- lean: GlobalTheory.GLq.FrobRecHC.br_one -->
The top-left and bottom-right blocks of the identity matrix are the corresponding identity matrices:

$$
\tau_a(I_{a+b})=I_a,
\qquad
\beta_{a,b}(I_{a+b})=I_b.
$$

<!-- lean: GlobalTheory.GLq.FrobRecHC.toG_inv -->
Suppose $x\in G_{a+b}$ and $\mathrm{Par}_a(\mathrm{mat}(x))$. Then the top-left block $\tau_a(\mathrm{mat}(x))$ and the bottom-right block $\beta_{a,b}(\mathrm{mat}(x))$ are invertible. Writing

$$
\mathrm{mat}(x)=\begin{pmatrix}A&B\\0&D\end{pmatrix},
\qquad
\mathrm{mat}(x^{-1})=\begin{pmatrix}A'&B'\\0&D'\end{pmatrix},
$$

the identity $x x^{-1}=1$, together with inverse-invariance, gives $AA'=I_a$ and $DD'=I_b$. Hence

$$
\Gamma_a(\tau_a(\mathrm{mat}(x)))^{-1}
=
\Gamma_a(\tau_a(\mathrm{mat}(x^{-1}))),
$$

and

$$
\Gamma_b(\beta_{a,b}(\mathrm{mat}(x)))^{-1}
=
\Gamma_b(\beta_{a,b}(\mathrm{mat}(x^{-1}))).
$$

The constructions are compatible with equality: if $M=M'$ in $\operatorname{Mat}_n(k)$, then $\Gamma_n(M)=\Gamma_n(M')$. Also, if $\chi=\chi'$, $\Phi=\Phi'$, and $z=z'$, then

$$
f_{\chi,\Phi}(z)=f_{\chi',\Phi'}(z').
$$

<!-- lean: GlobalTheory.GLq.FrobRecHC.fz_eq -->
Using inverse-invariance and the block-inverse identities, one rewrites the auxiliary function as

$$
f_{\chi,\Phi}(x)
=
\begin{cases}
\chi(x)\,
\Phi\!\left(
\Gamma_a(\tau_a(\mathrm{mat}(x)))^{-1},
\Gamma_b(\beta_{a,b}(\mathrm{mat}(x)))^{-1}
\right),&
\mathrm{Par}_a(\mathrm{mat}(x)),\\[2mm]
0,& \text{otherwise}.
\end{cases}
$$

Indeed, if $\mathrm{Par}_a(\mathrm{mat}(x))$ fails, both sides vanish; if it holds, inverse-invariance allows one to replace $x^{-1}$ by $x$ in the parabolic condition, and the block-inverse identities replace the inverse blocks.

<!-- lean: GlobalTheory.GLq.FrobRecHC.fibre_sum -->
The fibre-sum identity is

$$
\sum_{p=(p_1,p_2)\in G_a\times G_b}
\mathbf 1_{\mathrm{Par}_a(\mathrm{mat}(x))}
\mathbf 1_{\tau_a(\mathrm{mat}(x))=\mathrm{mat}(p_1)}
\mathbf 1_{\beta_{a,b}(\mathrm{mat}(x))=\mathrm{mat}(p_2)}
\chi(x)\Phi(p_1^{-1},p_2^{-1})
=
f_{\chi,\Phi}(x).
$$

If $\mathrm{Par}_a(\mathrm{mat}(x))$ is false, all indicators vanish and the right side is zero. If it is true, the two blocks of $x$ are invertible, so there is exactly one pair $(p_1,p_2)$ with those prescribed underlying matrices, namely

$$
p_1=\Gamma_a(\tau_a(\mathrm{mat}(x))),
\qquad
p_2=\Gamma_b(\beta_{a,b}(\mathrm{mat}(x))).
$$

The sum therefore collapses to the rewritten formula for $f_{\chi,\Phi}(x)$.

<!-- lean: GlobalTheory.GLq.FrobRecHC.lhs_eq -->
For a class function $\chi$ on $G_{a+b}$, the left side of the reciprocity formula is

$$
\langle \chi,\mathcal H_{a,b}(\Phi)\rangle_{G_{a+b}}
=
\frac1N\sum_{z\in G_{a+b}}f_{\chi,\Phi}(z).
$$

To see this, unfold the pairing and the Hecke operator. For fixed $y$, change variables in the sum over $x$ by setting $z=y^{-1}xy$. The parabolic condition becomes a condition on $z^{-1}$, and the class-function property gives

$$
\chi(yzy^{-1})=\chi(z).
$$

Thus the inner sum over $x$ is exactly $\sum_z f_{\chi,\Phi}(z)$, independently of $y$. Summing over the $|G_{a+b}|$ choices of $y$ cancels the normalization factor in the pairing, leaving the factor $N^{-1}$.

<!-- lean: GlobalTheory.GLq.FrobRecHC.rhs_eq -->
The right side of the reciprocity formula is

$$
\langle \mathcal R_{a,b}(\chi),\Phi\rangle_{G_a\times G_b}
=
\frac1{|G_a|\,|G_b|\,\ell^{ab}}
\sum_{z\in G_{a+b}}f_{\chi,\Phi}(z).
$$

Indeed, unfolding both $\mathcal R_{a,b}$ and the pairing on $G_a\times G_b$ produces the normalizations $(|G_a||G_b|)^{-1}$ and $\ell^{-ab}$. Interchanging the finite sums and applying the fibre-sum identity for each $z\in G_{a+b}$ gives the displayed formula.

Finally, the parabolic subgroup has size

$$
N=|G_a|\,|G_b|\,\ell^{ab}.
$$

Its elements have the form

$$
\begin{pmatrix}A&B\\0&D\end{pmatrix},
\qquad
A\in G_a,\quad D\in G_b,\quad B\in \operatorname{Mat}_{a\times b}(k),
$$

so there are $|G_a|$ choices for $A$, $|G_b|$ choices for $D$, and $\ell^{ab}$ choices for $B$.

<!-- lean: GlobalTheory.GLq.FrobRecHC.hcT_adjoint -->
Combining the two computed formulas yields the main Frobenius reciprocity theorem: for every $n=a+b$, every class function $\chi$ on $G_n$, and every complex-valued function $\Phi$ on $G_a\times G_b$,

$$
\langle \chi,\mathcal H_{a,b}(\Phi)\rangle_{G_n}
=
\langle \mathcal R_{a,b}(\chi),\Phi\rangle_{G_a\times G_b}.
$$

The class-function hypothesis is used in the computation of the left pairing; the right pairing holds for arbitrary complex-valued $\chi$.
