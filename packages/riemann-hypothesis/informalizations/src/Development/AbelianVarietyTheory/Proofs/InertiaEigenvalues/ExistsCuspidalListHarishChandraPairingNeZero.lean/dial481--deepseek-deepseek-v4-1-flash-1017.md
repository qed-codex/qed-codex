---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/ExistsCuspidalListHarishChandraPairingNeZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central result of this module is a cuspidal-support theorem for irreducible complex characters of the finite general linear groups $\operatorname{GL}_n(\mathbb F_p)$: every irreducible character of $\operatorname{GL}_n(\mathbb F_p)$ pairs nontrivially with a Harish-Chandra product of cuspidal characters whose total degree is $n$. The proof is by strong induction on $n$, using Harish-Chandra restriction to proper parabolics, Harish-Chandra reciprocity, and a finiteness-and-integrality argument for pairings of irreducible characters with characters.

Throughout, $p$ is a prime and $\mathbb F_p$ is the field with $p$ elements. Put

$$
\mathbf G_d=\operatorname{GL}_d(\mathbb F_p)
$$

for $d\ge 0$.

## Pairings on finite groups

Let $\Gamma$ be a finite group. For complex-valued functions $f,h:\Gamma\to\mathbb C$, define

$$
\mathcal B_\Gamma(f,h)
=
\frac1{|\Gamma|}
\sum_{t\in\Gamma} f(t)\,h(t^{-1}).
$$

This is a bilinear pairing; it is the usual character pairing on characters, expressed using inversion rather than complex conjugation.

<!-- lean: GlobalTheory.GLq.SuppCusp.ip_add_left -->
**Lemma (bilinearity in the first variable).** If $f,g,h:\Gamma\to\mathbb C$, then

$$
\mathcal B_\Gamma(f+g,h)=\mathcal B_\Gamma(f,h)+\mathcal B_\Gamma(g,h).
$$

Indeed, expanding the definition reduces the assertion to distributivity and additivity of finite sums; finiteness of $\Gamma$ is what permits the sum over all elements.

<!-- lean: GlobalTheory.GLq.SuppCusp.ip_add_right -->
**Lemma (bilinearity in the second variable).** If $f,g,h:\Gamma\to\mathbb C$, then

$$
\mathcal B_\Gamma(f,g+h)=\mathcal B_\Gamma(f,g)+\mathcal B_\Gamma(f,h).
$$

The proof is the same: expand the sum and use distributivity.

## Characters, irreducibility, and class functions

For a finite group $\Gamma$, a complex-valued function on $\Gamma$ is a **character** if it is the character of a finite-dimensional complex representation of $\Gamma$. It is **irreducible** if it is the character of a simple such representation. It is a **class function** if

$$
f(yxy^{-1})=f(x)
$$

for all $x,y\in\Gamma$.

<!-- lean: GlobalTheory.GLq.SuppCusp.irr_char -->
**Lemma.** Every irreducible character is a character. This is immediate because an irreducible representation is in particular a representation.

<!-- lean: GlobalTheory.GLq.SuppCusp.char_class -->
**Lemma.** Every character is a class function. Character values are traces of representation matrices, and trace is invariant under conjugation.

<!-- lean: GlobalTheory.GLq.SuppCusp.ip_irr_char_nat -->
**Lemma (integrality of pairings).** Let $\alpha$ be an irreducible character of $\Gamma$, and let $A$ be any character of $\Gamma$. Then there exists a natural number $c$ such that

$$
\mathcal B_\Gamma(\alpha,A)=c.
$$

Indeed, $A$ is a finite sum of irreducible characters. Orthogonality of irreducible characters gives $\mathcal B_\Gamma(\alpha,\rho)=1$ when $\alpha=\rho$ and $0$ otherwise, so the pairing counts the multiplicity of $\alpha$ in $A$, a nonnegative integer.

## Products of groups and list decompositions

Let $\Gamma_1,\Gamma_2$ be finite groups. For functions $f_1,g_1:\Gamma_1\to\mathbb C$ and $f_2,g_2:\Gamma_2\to\mathbb C$, write

$$
(f_1\otimes f_2)(u,v)=f_1(u)f_2(v)
$$

on $\Gamma_1\times\Gamma_2$.

<!-- lean: GlobalTheory.GLq.SuppCusp.ip_prod_single -->
**Lemma (multiplicativity for a single product).**

$$
\mathcal B_{\Gamma_1\times\Gamma_2}(f_1\otimes f_2,g_1\otimes g_2)
=
\mathcal B_{\Gamma_1}(f_1,g_1)\,
\mathcal B_{\Gamma_2}(f_2,g_2).
$$

The proof expands both sides, uses $|\Gamma_1\times\Gamma_2|=|\Gamma_1||\Gamma_2|$, and factors the double sum.

<!-- lean: GlobalTheory.GLq.SuppCusp.ip_prod_list -->
**Lemma (multiplicativity for a list).** Let $R=((\alpha_i,\beta_i))_{i=1}^m$ be a finite list of pairs of functions on $\Gamma_1$ and $\Gamma_2$. Let $A:\Gamma_1\to\mathbb C$ and $B:\Gamma_2\to\mathbb C$. Define

$$
F(u,v)=\sum_{i=1}^m \alpha_i(u)\beta_i(v).
$$

Then

$$
\mathcal B_{\Gamma_1\times\Gamma_2}(F,A\otimes B)
=
\sum_{i=1}^m
\mathcal B_{\Gamma_1}(\alpha_i,A)\,
\mathcal B_{\Gamma_2}(\beta_i,B).
$$

This follows by induction on the list, using bilinearity in the first variable and the single-product formula.

<!-- lean: GlobalTheory.GLq.SuppCusp.sum_nat_ne_zero -->
**Lemma (a nonzero natural sum).** Let $R=((\alpha_i,\beta_i))_{i=1}^m$ be a list such that every $\alpha_i$ and every $\beta_i$ is irreducible. Let $A$ and $B$ be characters. Then there exists a natural number $N$ such that

$$
\sum_{i=1}^m
\mathcal B_{\Gamma_1}(\alpha_i,A)\,
\mathcal B_{\Gamma_2}(\beta_i,B)
=
N,
$$

and if for some $i$ both factors $\mathcal B_{\Gamma_1}(\alpha_i,A)$ and $\mathcal B_{\Gamma_2}(\beta_i,B)$ are nonzero, then $N\ne 0$.

Indeed, by integrality each factor is a natural number. A nonzero natural number is positive, so a nonzero product contributes a positive summand.

## Packets and Harish-Chandra products

A **packet** for $p$ is a pair $\pi=(d_\pi,\varphi_\pi)$, where $d_\pi\in\mathbb N$ and

$$
\varphi_\pi:\mathbf G_{d_\pi}\to\mathbb C.
$$

For a finite list $M$ of packets, define its total degree by

$$
\Delta(M)=\sum_{\pi\in M} d_\pi.
$$

For $0\le r\le n$, let $P_{r,n}=\{x\in\mathbf G_n : x_{i,j}=0\text{ for }j<r\le i<n\}$ be the standard block upper-triangular parabolic subgroup of $\mathbf G_n$, and for $x\in\mathbf G_n$ write $\operatorname{tl}_r(x)\in\mathbf G_r$ and $\operatorname{br}_{r,s}(x)\in\mathbf G_s$ for the invertible parts of the top-left $r\times r$ block and the $s\times s$ block starting at index $(r,r)$ (extended by zero outside $n$ and defaulting to the identity if non-invertible). Let $\alpha:\mathbf G_r\to\mathbb C$ and $\beta:\mathbf G_s\to\mathbb C$. The Harish-Chandra product of $\alpha$ and $\beta$ is the function

$$
\mathcal J_{r,s}(\alpha,\beta;n):\mathbf G_n\to\mathbb C,
\qquad
\mathcal J_{r,s}(\alpha,\beta;n)(x)
=
\frac{1}{|P_{r,n}|}\sum_{\substack{y\in\mathbf G_n\\ y^{-1}xy\in P_{r,n}}}
\alpha\bigl(\operatorname{tl}_r(y^{-1}xy)\bigr)\,
\beta\bigl(\operatorname{br}_{r,s}(y^{-1}xy)\bigr).
$$

For a list $M$ of packets, define the iterated Harish-Chandra list product $\mathcal L(M;n)$ recursively by:
- for the empty list, $\mathcal L(\varnothing;n)$ is the constant function $1$ on $\mathbf G_n$;
- if $\pi=(d_\pi,\varphi_\pi)$ and $M'$ is a list, then

$$
\mathcal L(\pi::M';n)
=
\mathcal J_{d_\pi,\Delta(M')}
\bigl(\varphi_\pi,\mathcal L(M';\Delta(M'));n\bigr).
$$

The standard Harish-Chandra product theorem used below says that if every component function in $M$ is a character, then $\mathcal L(M;\Delta(M))$ is a character, and it is unchanged under permuting the entries of $M$. We also use the associativity and commutativity of the Harish-Chandra product for class functions, together with the fact that the constant-one function on $\mathbf G_0$ is a two-sided identity.

<!-- lean: GlobalTheory.GLq.SuppCusp.degL_append -->
**Lemma (degree additivity).** If $M_1,M_2$ are lists of packets, then

$$
\Delta(M_1\mathbin{+\!\!+}M_2)=\Delta(M_1)+\Delta(M_2).
$$

This is immediate from the definition as the sum of the first components.

<!-- lean: GlobalTheory.GLq.SuppCusp.char_hcL -->
**Lemma (list products are characters).** If every component function of $M$ is a character, then

$$
\mathcal L(M;\Delta(M))
$$

is a character on $\mathbf G_{\Delta(M)}$.

<!-- lean: GlobalTheory.GLq.SuppCusp.class_hcL -->
**Lemma (list products are class functions).** Under the same hypothesis, $\mathcal L(M;\Delta(M))$ is a class function. This follows from the preceding lemma and the fact that every character is a class function.

<!-- lean: GlobalTheory.GLq.SuppCusp.hcL_append -->
**Lemma (concatenation compatibility).** Let $M_1,M_2$ be lists of packets. Assume every component function in $M_1\mathbin{+\!\!+}M_2$ is a character. If

$$
n=\Delta(M_1)+\Delta(M_2),
$$

then, as functions on $\mathbf G_n$,

$$
\mathcal L(M_1\mathbin{+\!\!+}M_2;n)
=
\mathcal J_{\Delta(M_1),\Delta(M_2)}
\bigl(
\mathcal L(M_1;\Delta(M_1)),
\mathcal L(M_2;\Delta(M_2));
n
\bigr).
$$

The proof is by induction on $M_1$. The empty case uses the left-identity property of the constant-one function on $\mathbf G_0$. The inductive step expands both recursive products and applies associativity of the Harish-Chandra product to the three factors $\varphi_\pi$, $\mathcal L(M_1';\Delta(M_1'))$, and $\mathcal L(M_2;\Delta(M_2))$. The character hypotheses ensure that the needed factors are class functions, and degree additivity supplies the total degree.

## Parabolic restriction and cuspidality

For natural numbers $r,s,n$, a function $\chi:\mathbf G_n\to\mathbb C$, and matrices $u\in\mathbf G_r$, $v\in\mathbf G_s$, define the parabolic restriction

$$
\mathcal R_{r,s}(\chi)(u,v)
=
p^{-rs}
\sum_{x\in\mathbf G_n}
\mathbf 1_{\mathcal C_{r,s,u,v}(x)}\,\chi(x),
$$

where $\mathcal C_{r,s,u,v}(x)$ is the condition that $x$ lies in the standard parabolic subgroup of type $(r,s)$, its upper-left $r\times r$ block is $u$, and its lower-right $s\times s$ block is $v$. In the cuspidal case one takes $n=d$ and $s=d-r$.

A function $\varphi:\mathbf G_d\to\mathbb C$ is **cuspidal** if

$$
d>0,\qquad \varphi \text{ is irreducible},
$$

and for every $r$ with $0<r<d$,

$$
\mathcal R_{r,d-r}(\varphi)(e_r,e_{d-r})=0,
$$

where $e_r$ and $e_{d-r}$ are identity matrices.

## The cuspidal list theorem

We use two standard Harish-Chandra facts. First, if $n=r+s$ and $\chi$ is an irreducible character of $\mathbf G_n$, then the parabolic restriction $\mathcal R_{r,s}(\chi)$ is a finite sum

$$
\mathcal R_{r,s}(\chi)(u,v)
=
\sum_{\pi\in R}\alpha_\pi(u)\beta_\pi(v),
$$

where each $\alpha_\pi$ is an irreducible character of $\mathbf G_r$ and each $\beta_\pi$ is an irreducible character of $\mathbf G_s$. Second, Harish-Chandra reciprocity states that for $n=r+s$, a class function $\chi$ on $\mathbf G_n$, and class functions $\Phi_1,\Phi_2$ on $\mathbf G_r,\mathbf G_s$,

$$
\mathcal B_{\mathbf G_n}\bigl(\chi,\mathcal J_{r,s}(\Phi_1,\Phi_2;n)\bigr)
=
\mathcal B_{\mathbf G_r\times\mathbf G_s}
\bigl(\mathcal R_{r,s}(\chi),\Phi_1\otimes\Phi_2\bigr).
$$

<!-- lean: GlobalTheory.GLq.SuppCusp.exists_cusp_list -->
**Theorem (existence of a cuspidal list).** Let $n\ge 0$, and let $\chi$ be an irreducible character of $\mathbf G_n$. Then there exists a list $M$ of packets such that:
1. every component function $\varphi_\pi$ for $\pi\in M$ is cuspidal;
2. $\Delta(M)=n$;
3. 

$$
\mathcal B_{\mathbf G_n}\bigl(\chi,\mathcal L(M;n)\bigr)\ne 0.
$$

**Proof.** We argue by strong induction on $n$.

Since $\chi$ is irreducible, it is a character and hence a class function. Orthogonality of irreducible characters gives

$$
\mathcal B_{\mathbf G_n}(\chi,\chi)=1.
$$

First suppose $n=0$. Then $\mathbf G_0$ is the trivial group. Take the empty list $M=\varnothing$. It has total degree $0$, and the cuspidal condition is vacuous. The product $\mathcal L(\varnothing;0)$ is the constant function $1$ on the one-point group. Since $\mathcal B_{\mathbf G_0}(\chi,\chi)=\chi(e_0)^2=1$, we have $\chi(e_0)\ne 0$, and therefore

$$
\mathcal B_{\mathbf G_0}\bigl(\chi,\mathcal L(\varnothing;0)\bigr)=\chi(e_0)\ne 0.
$$

Now suppose $n>0$, and assume the theorem for all smaller nonnegative integers.

If $\chi$ is cuspidal, take $M=[(n,\chi)]$. It has total degree $n$, its only component is cuspidal, and the Harish-Chandra product with the empty product is $\chi$ itself. Hence

$$
\mathcal B_{\mathbf G_n}\bigl(\chi,\mathcal L(M;n)\bigr)
=
\mathcal B_{\mathbf G_n}(\chi,\chi)=1\ne 0.
$$

It remains to treat the case where $\chi$ is not cuspidal. Since $n>0$ and $\chi$ is irreducible, failure of cuspidality gives some $r$ with $0<r<n$ and

$$
\mathcal R_{r,n-r}(\chi)(e_r,e_{n-r})\ne 0.
$$

Put $s=n-r$. By the Harish-Chandra restriction decomposition, there is a finite list $R$ of pairs of irreducible characters $\alpha_\pi$ on $\mathbf G_r$ and $\beta_\pi$ on $\mathbf G_s$ such that

$$
\mathcal R_{r,s}(\chi)(u,v)=\sum_{\pi\in R}\alpha_\pi(u)\beta_\pi(v).
$$

Because the value at $(e_r,e_s)$ is nonzero, $R$ is nonempty. Choose one pair $\kappa=(\alpha_\kappa,\beta_\kappa)$ in $R$.

Since $r<n$ and $s<n$, the induction hypothesis applies to $\alpha_\kappa$ and $\beta_\kappa$. Thus there are lists $M_1$ and $M_2$ of packets such that all their component functions are cuspidal,

$$
\Delta(M_1)=r,\qquad \Delta(M_2)=s,
$$

and

$$
\mathcal B_{\mathbf G_r}\bigl(\alpha_\kappa,\mathcal L(M_1;r)\bigr)\ne 0,
\qquad
\mathcal B_{\mathbf G_s}\bigl(\beta_\kappa,\mathcal L(M_2;s)\bigr)\ne 0.
$$

Let

$$
M=M_1\mathbin{+\!\!+}M_2.
$$

Every component of $M$ is cuspidal, and by degree additivity,

$$
\Delta(M)=\Delta(M_1)+\Delta(M_2)=r+s=n.
$$

It remains to prove the nonvanishing of the pairing. Write

$$
\Phi_1=\mathcal L(M_1;r),\qquad \Phi_2=\mathcal L(M_2;s).
$$

Since the components of $M_1$ and $M_2$ are cuspidal, they are irreducible and hence characters. Therefore $\Phi_1$ and $\Phi_2$ are characters by the list-product theorem, and class functions by the preceding class-function lemma. Also $\chi$ is a class function. By concatenation compatibility,

$$
\mathcal L(M;n)=\mathcal J_{r,s}(\Phi_1,\Phi_2;n).
$$

Harish-Chandra reciprocity gives

$$
\mathcal B_{\mathbf G_n}\bigl(\chi,\mathcal L(M;n)\bigr)
=
\mathcal B_{\mathbf G_r\times\mathbf G_s}
\bigl(\mathcal R_{r,s}(\chi),\Phi_1\otimes\Phi_2\bigr).
$$

Using the restriction decomposition and multiplicativity for lists,

$$
\mathcal B_{\mathbf G_r\times\mathbf G_s}
\bigl(\mathcal R_{r,s}(\chi),\Phi_1\otimes\Phi_2\bigr)
=
\sum_{\pi\in R}
\mathcal B_{\mathbf G_r}(\alpha_\pi,\Phi_1)\,
\mathcal B_{\mathbf G_s}(\beta_\pi,\Phi_2).
$$

Every $\alpha_\pi$ and $\beta_\pi$ is irreducible, while $\Phi_1$ and $\Phi_2$ are characters. Hence the nonzero-natural-sum lemma applies: the sum is a natural number $N$. For the chosen pair $\kappa$, both factors

$$
\mathcal B_{\mathbf G_r}(\alpha_\kappa,\Phi_1),\qquad
\mathcal B_{\mathbf G_s}(\beta_\kappa,\Phi_2)
$$

are nonzero. Therefore $N\ne 0$, so the original pairing is nonzero. This completes the induction and proves the theorem.
