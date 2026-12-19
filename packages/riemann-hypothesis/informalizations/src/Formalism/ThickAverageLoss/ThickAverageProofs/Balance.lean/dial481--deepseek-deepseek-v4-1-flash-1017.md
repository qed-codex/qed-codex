---
module: "src/Formalism/ThickAverageLoss/ThickAverageProofs/Balance.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the **character sum balance theorem**. For every finite abelian group $H$, the thick-average expression built from von Mangoldt class sums equals the sum of a leading term and a character-orthogonality correction term. The central idea is to reduce the average to finite sums over the additive characters of $G=(\mathbb Z/2\mathbb Z)^2\times H$, use orthogonality to isolate the first-coordinate character $\chi_C$, and then evaluate the resulting scalar terms explicitly.

Throughout, $H$ is a finite abelian group written additively. Put $E=(\mathbb Z/2\mathbb Z)^2$ and $G=E\times H$. Write an element of $E$ as $e=(e_1,e_2)$. Let
$$ \Phi=\{x=((e_1,e_2),s)\in G:e_1=0\} $$
and let $N=|\Phi|$. Let $\kappa=((1,1),0_H)$ and, for $t\in H$, let $\tau_t=((0,0),t)$. Define
$$ S_t=\{x\in G:x+\tau_t\notin\Phi\}. $$
Thus $\Phi$ is the set of group elements whose first $E$-coordinate is $0$, while $S_t$ is the complement of the shift of $\Phi$ by $\tau_t$.

Let $\widehat G$ denote the group of additive characters $\chi:G\to\mathbb C^\times$, with pointwise multiplication. The trivial character is denoted $\mathbf 1$. Define the sign function $\mathrm{sgn}_2:\mathbb Z/2\mathbb Z\to\mathbb R$ by $\mathrm{sgn}_2(0)=1$ and $\mathrm{sgn}_2(1)=-1$. A *cyclic host* on $H$ consists of a family of complex coefficients $\mathrm{cv}_\chi(n)$ ($\chi\in\widehat G$, $n\in\mathbb N$) satisfying $\mathrm{cv}_{\mathbf 1}(n)=1$ for all $n$, a family of complex numbers $\mathrm{ell}_\chi$ ($\chi\in\widehat G$), and three additive characters $\chi_C,\chi_P,\chi_{CP}\in\widehat G$ defined on $x=((e_1,e_2),s)\in G$ by
$$ \chi_C(x)=\mathrm{sgn}_2(e_1),\qquad
\chi_P(x)=\mathrm{sgn}_2(e_2),\qquad
\chi_{CP}(x)=\mathrm{sgn}_2(e_1)\,\mathrm{sgn}_2(e_2). $$
Only $\chi_C$ is used in the balance identity. Let $\Lambda$ be the von Mangoldt function and let $\gamma$ be the Euler–Mascheroni constant. Define
$$ \mathcal S(y)=\sum_{n=1}^{\lfloor y\rfloor}\Lambda(n)\left(\frac{y}{n}-1\right),\qquad
\mathcal G(y)=\mathcal S(y)-y\log y+(1+\gamma)y. $$
For a character $\chi$ and real $y$, set
$$ \mathrm{GC}(\chi,y)=
\begin{cases}
\mathcal G(y), & \chi=\mathbf 1,\\[2mm]
\displaystyle \sum_{n=1}^{\lfloor y\rfloor}\Lambda(n)\mathrm{cv}_\chi(n)\left(\frac{y}{n}-1\right)+y\,\mathrm{ell}_\chi, & \chi\ne\mathbf 1.
\end{cases} $$
For $x\in G$, real $\alpha$, and real $r$, define
$$ V(x,\alpha,r)=\Re\left(\frac1{|G|}\sum_{\chi\in\widehat G}\chi(-x)
\sum_{n=1}^{\lfloor \alpha/r\rfloor}\Lambda(n)\mathrm{cv}_\chi(n)
\left(\frac{\alpha}{n}-r\right)\right). $$
Now let $\alpha>0$, $t\in H$, and let $\omega:G\to\mathbb R$ be positive. Put
$$ A_t=\sum_{x\in S_t}2\,V\bigl(x,\alpha,\omega(\kappa+x+\tau_t)\bigr), $$
$$ L=\alpha\left(\log\alpha-1-\gamma+\Re(\mathrm{ell}_{\chi_C})
-\frac1N\sum_{\rho\in\Phi}\log\omega(\rho)\right), $$
and
$$ B_t=\Re\left(\frac1N\sum_{x\in S_t}\sum_{\chi\in\widehat G}
\chi(-x)\,\omega(\kappa+x+\tau_t)\,
\mathrm{GC}\left(\chi,\frac{\alpha}{\omega(\kappa+x+\tau_t)}\right)\right). $$
The balance theorem states that $A_t-L=B_t$.

<!-- lean: Formalism.D5.Bal.zmod_two_ne_zero_iff_eq_one -->
**Lemma 1 (The two elements of the field with two elements).** For $u\in\mathbb Z/2\mathbb Z$, one has $u\ne0$ if and only if $u=1$.

Indeed, $\mathbb Z/2\mathbb Z$ has exactly the two elements $0$ and $1$.

<!-- lean: Formalism.D5.Bal.inPhi_add_topPl -->
**Lemma 2 (Shifting by a top element preserves $\Phi$-membership).** For every $x\in G$ and $t\in H$, one has $x+\tau_t\in\Phi$ if and only if $x\in\Phi$.

The first coordinate of $\tau_t$ is $0$, so adding $\tau_t$ does not change the first $E$-coordinate.

<!-- lean: Formalism.D5.Bal.sum_S_rho -->
**Lemma 3 (Bijective summation over the complement of $\Phi$).** Let $M$ be an additive commutative monoid, let $t\in H$, and let $F:G\to M$. Then
$$ \sum_{x\in S_t}F(\kappa+x+\tau_t)=\sum_{\rho\in\Phi}F(\rho). $$

The map $x\mapsto\kappa+x+\tau_t$ sends $S_t$ bijectively onto $\Phi$. Indeed, if $x\in S_t$, then $x+\tau_t\notin\Phi$, so the first coordinate of $x$ is nonzero, hence equal to $1$ by Lemma 1; adding $\kappa$, whose first coordinate is $1$, gives first coordinate $1+1=0$. Conversely, for $\rho\in\Phi$, the element $\rho-\kappa-\tau_t$ has first coordinate $1$, so it lies in $S_t$. The two displayed maps are mutually inverse, and summing over the bijection gives the identity.

<!-- lean: Formalism.D5.Bal.card_S -->
**Lemma 4 (Cardinality of the complement).** For every $t\in H$, $|S_t|=N$.

Apply Lemma 3 with $F$ constant equal to $1$.

<!-- lean: Formalism.D5.Bal.card_G_eq -->
**Lemma 5 (Cardinality relation).** As complex numbers, $|G|=2N$. Equivalently, the cardinality of $G$ is twice the cardinality of $\Phi$.

The sets $\Phi$ and its complement partition $G$. By Lemma 4 with $t=0$, the complement has cardinality $N$, and $\Phi$ has cardinality $N$. Hence $|G|=2N$.

<!-- lean: Formalism.D5.Bal.phiSet_card_ne_zero -->
**Lemma 6 ($\Phi$ is nonempty).** The complex number $N$ is nonzero; in particular $N>0$.

The zero element of $G$ lies in $\Phi$, because its first coordinate is $0$. Hence $N\ge1$.

<!-- lean: Formalism.D5.Bal.chC_neg -->
**Lemma 7 (Evenness of $\chi_C$).** For every $x\in G$, $\chi_C(-x)=\chi_C(x)$.

The character $\chi_C$ depends only on the first $E$-coordinate, and negation is trivial on each copy of $\mathbb Z/2\mathbb Z$. Hence the first coordinate is unchanged.

<!-- lean: Formalism.D5.Bal.chC_mul_self -->
**Lemma 8 (Order-two property of $\chi_C$).** The pointwise product satisfies $\chi_C^2=\mathbf 1$.

For every $x\in G$,
$$ \chi_C(x)^2=\chi_C(2x). $$
The first coordinate of $2x$ is $2e_1=0$ in $\mathbb Z/2\mathbb Z$, so $\chi_C(2x)=1$. Thus $\chi_C(x)^2=1$ for all $x$, which means that the pointwise product of $\chi_C$ with itself is the trivial character.

<!-- lean: Formalism.D5.Bal.chC_sq -->
**Lemma 9 (Pointwise square of $\chi_C$).** For every $x\in G$, $\chi_C(x)^2=1$.

This is the pointwise form of Lemma 8.

<!-- lean: Formalism.D5.Bal.mul_chC_eq_zero_iff -->
**Lemma 10 (Only $\chi_C$ multiplies to the trivial character).** For any character $\psi\in\widehat G$, one has $\psi\chi_C=\mathbf 1$ if and only if $\psi=\chi_C$.

If $\psi\chi_C=\mathbf 1$, then for every $x\in G$,
$$ \psi(x)\chi_C(x)=1. $$
Multiplying by $\chi_C(x)$ and using Lemma 9 gives $\psi(x)=\chi_C(x)$. Conversely, if $\psi=\chi_C$, then $\psi\chi_C=\chi_C^2=\mathbf 1$ by Lemma 8.

<!-- lean: Formalism.D5.Bal.chC_ne_zero -->
**Lemma 11 (Nontriviality of $\chi_C$).** $\chi_C\ne\mathbf 1$.

At $\kappa=((1,1),0_H)$, the first coordinate is $1$, so the defining formula gives $\chi_C(\kappa)=\mathrm{sgn}_2(1)=-1\ne1$. Hence $\chi_C$ is not the trivial character.

<!-- lean: Formalism.D5.Bal.sum_neg_eq -->
**Lemma 12 (Negation preserves finite sums).** For every $F:G\to\mathbb C$,
$$ \sum_{x\in G}F(-x)=\sum_{x\in G}F(x). $$

Negation $x\mapsto -x$ is a bijection of the finite group $G$.

<!-- lean: Formalism.D5.Bal.sum_S_char -->
**Lemma 13 (Character sum over the complement).** Let $\psi\in\widehat G$ with $\psi\ne\mathbf 1$. For every $t\in H$,
$$ \sum_{x\in S_t}\psi(-x)=
\begin{cases}
-N, & \psi=\chi_C,\\
0, & \psi\ne\chi_C.
\end{cases} $$

By Lemma 2, $S_t=G\setminus\Phi$. On $\Phi$, $\chi_C=1$; off $\Phi$, $\chi_C=-1$. Hence the indicator of $S_t$ is $(1-\chi_C(x))/2$. Therefore
$$ \sum_{x\in S_t}\psi(-x)
=\frac12\left(\sum_{x\in G}\psi(-x)-\sum_{x\in G}\psi(-x)\chi_C(x)\right). $$
By Lemma 12, the first sum is $\sum_x\psi(x)$, which is $0$ because $\psi$ is nontrivial. The second sum is
$$ \sum_{x\in G}(\psi\chi_C)(-x)=\sum_{x\in G}(\psi\chi_C)(x). $$
If $\psi\ne\chi_C$, then Lemma 10 shows that $\psi\chi_C$ is nontrivial, so this sum is $0$. If $\psi=\chi_C$, then $\psi\chi_C=\mathbf 1$, and the sum is $|G|=2N$ by Lemma 5. Thus the original sum is $-N$ in this case and $0$ otherwise.

<!-- lean: Formalism.D5.Bal.term_real -->
**Lemma 14 (Algebraic rewriting of a term).** Let $a,w\in\mathbb R$ with $w\ne0$, and let $n$ be a natural number, viewed as a real number (under the convention $x/0=0$ when $n=0$). Then
$$ \frac{a}{n}-w=w\left(\frac{a/w}{n}-1\right). $$

For $n=0$, both sides equal $-w$. For $n\ge 1$, $\frac{a}{n}=w\cdot\frac{a/w}{n}$, so subtracting $w$ gives the stated identity.

<!-- lean: Formalism.D5.Bal.askC_eq -->
**Lemma 15 (Characterwise expansion of the truncated von Mangoldt sum).** Let $\psi\in\widehat G$, let $a,w\in\mathbb R$ with $a>0$ and $w>0$. Then, in $\mathbb C$,
$$ \sum_{n=1}^{\lfloor a/w\rfloor}\Lambda(n)\mathrm{cv}_\psi(n)
\left(\frac{a}{n}-w\right)
=
w\,\mathrm{GC}\left(\psi,\frac{a}{w}\right)
+
\begin{cases}
a\log a-a\log w-(1+\gamma)a, & \psi=\mathbf 1,\\[2mm]
-a\,\mathrm{ell}_\psi, & \psi\ne\mathbf 1.
\end{cases} $$

By Lemma 14, each term can be rewritten as
$$ \Lambda(n)\mathrm{cv}_\psi(n)\,w\left(\frac{a/w}{n}-1\right). $$
If $\psi\ne\mathbf 1$, the definition of $\mathrm{GC}$ gives
$$ \mathrm{GC}\left(\psi,\frac{a}{w}\right)
=\sum_{n=1}^{\lfloor a/w\rfloor}\Lambda(n)\mathrm{cv}_\psi(n)
\left(\frac{a/w}{n}-1\right)+\frac{a}{w}\mathrm{ell}_\psi. $$
Multiplying by $w$ yields the left-hand sum plus $a\,\mathrm{ell}_\psi$, so the left-hand sum equals $w\,\mathrm{GC}(\psi,a/w)-a\,\mathrm{ell}_\psi$.

If $\psi=\mathbf 1$, then $\mathrm{cv}_{\mathbf 1}(n)=1$, and the left-hand sum is $w\mathcal S(a/w)$. On the other hand,
$$ w\mathcal G\left(\frac{a}{w}\right)
+a\log a-a\log w-(1+\gamma)a
=w\mathcal S\left(\frac{a}{w}\right), $$
using $\log(a/w)=\log a-\log w$ and $a>0$, $w>0$. This is exactly the claimed formula for the trivial character.

<!-- lean: Formalism.D5.character_sum_balance -->
**Theorem 16 (Character sum balance).** For every finite abelian group $H$, every cyclic host, every $\alpha>0$, every $t\in H$, and every positive function $\omega:G\to\mathbb R$, one has
$$ A_t-L=B_t. $$

Let $N=|\Phi|$ and $\omega_x=\omega(\kappa+x+\tau_t)$. By Lemma 6, $N\ne0$, and by Lemma 5, $|G|=2N$. For each $x\in S_t$ and each character $\chi\in\widehat G$, Lemma 15 gives
$$ \sum_{n=1}^{\lfloor \alpha/\omega_x\rfloor}\Lambda(n)\mathrm{cv}_\chi(n)
\left(\frac{\alpha}{n}-\omega_x\right)
=
\omega_x\,\mathrm{GC}\left(\chi,\frac{\alpha}{\omega_x}\right)
+\varepsilon_x(\chi), $$
where
$$ \varepsilon_x(\chi)=
\begin{cases}
\alpha\log\alpha-\alpha\log\omega_x-(1+\gamma)\alpha, & \chi=\mathbf 1,\\
-\alpha\,\mathrm{ell}_\chi, & \chi\ne\mathbf 1.
\end{cases} $$
Substituting this into the definition of $A_t$, multiplying by $\chi(-x)$, summing over $\chi$, and using $2/|G|=1/N$, we obtain
$$ A_t=
\Re\left(\frac1N\sum_{x\in S_t}\sum_{\chi\in\widehat G}
\chi(-x)\omega_x\mathrm{GC}\left(\chi,\frac{\alpha}{\omega_x}\right)\right)
+
\Re\left(\frac1N\sum_{x\in S_t}\sum_{\chi\in\widehat G}
\chi(-x)\varepsilon_x(\chi)\right). $$
The first term is exactly $B_t$. It remains to identify the second term with $L$.

Split the second term into the trivial character and the nontrivial characters. The trivial-character contribution is
$$ \sum_{x\in S_t}\bigl(\alpha\log\alpha-\alpha\log\omega_x-(1+\gamma)\alpha\bigr). $$
By Lemma 4, $|S_t|=N$. By Lemma 3 with $F(\rho)=\log\omega(\rho)$,
$$ \sum_{x\in S_t}\log\omega_x=\sum_{\rho\in\Phi}\log\omega(\rho). $$
Hence the trivial-character contribution equals
$$ N\alpha\log\alpha-\alpha\sum_{\rho\in\Phi}\log\omega(\rho)
-N(1+\gamma)\alpha. $$
For the nontrivial characters, interchange the sums over $x$ and $\chi$:
$$ \sum_{\chi\ne\mathbf 1}(-\alpha\,\mathrm{ell}_\chi)
\sum_{x\in S_t}\chi(-x). $$
By Lemma 13, the inner sum is $-N$ when $\chi=\chi_C$ and $0$ otherwise. Since Lemma 11 ensures $\chi_C\ne\mathbf 1$, the nontrivial contribution is
$$ N\alpha\,\mathrm{ell}_{\chi_C}. $$
Dividing by $N$ and taking real parts gives
$$ \alpha\log\alpha-\frac{\alpha}{N}\sum_{\rho\in\Phi}\log\omega(\rho)
-(1+\gamma)\alpha+\alpha\Re(\mathrm{ell}_{\chi_C}).
$$
Because $(1+\gamma)\alpha=\alpha+\alpha\gamma$, this is precisely
$$ L=\alpha\left(\log\alpha-1-\gamma+\Re(\mathrm{ell}_{\chi_C})
-\frac1N\sum_{\rho\in\Phi}\log\omega(\rho)\right). $$
Thus $A_t=B_t+L$, equivalently $A_t-L=B_t$, as claimed.
