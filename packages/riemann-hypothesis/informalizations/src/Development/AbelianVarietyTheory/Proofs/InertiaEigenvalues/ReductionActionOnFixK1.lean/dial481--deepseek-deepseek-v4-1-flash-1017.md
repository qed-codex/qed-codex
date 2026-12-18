---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/ReductionActionOnFixK1.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is that the finite group $\mathrm{GL}_n(\mathbb F_p)$ acts on the principal-congruence fixed subspace of a complex representation of $\mathrm{GL}_n(\mathbb Q_p)$, via a chosen lift of the reduction map, and that the complex monoid algebra $\mathbb C[\mathrm{GL}_n(\mathbb F_p)]$ acts by endomorphisms on that fixed subspace. The central idea is that although the chosen lift is not a group homomorphism, its action on vectors fixed by the principal congruence subgroup is independent of the choice of lift and becomes multiplicative.

Let $p$ be a prime and $n$ a natural number. Let $V$ be a complex vector space and let $\pi$ be a complex representation of $\mathrm{GL}_n(\mathbb Q_p)$ on $V$. We use the convention $\pi(ab)=\pi(a)\circ\pi(b)$, so the factor $b$ acts first. Write

$$
\rho:\mathrm{GL}_n(\mathbb Z_p)\to \mathrm{GL}_n(\mathbb F_p)
$$

for reduction modulo $p$, and

$$
\iota:\mathrm{GL}_n(\mathbb Z_p)\to \mathrm{GL}_n(\mathbb Q_p)
$$

for the natural inclusion. Let $\Gamma=\ker\rho$ be the principal congruence subgroup. The principal-congruence fixed subspace is

$$
V^\Gamma=\{v\in V:\pi(\iota(k))v=v \text{ for all } k\in\Gamma\}.
$$

Let $e$, $e_{\mathbb Z}$, and $e_{\mathbb Q}$ denote the identity matrices in $\mathrm{GL}_n(\mathbb F_p)$, $\mathrm{GL}_n(\mathbb Z_p)$, and $\mathrm{GL}_n(\mathbb Q_p)$, respectively.

<!-- lean: GlobalTheory.GLp.red_surjective -->
**Theorem 1 (Surjectivity of reduction).** For every prime $p$ and every $n$, the reduction map $\rho$ is surjective.

*Proof.* Let $\overline M\in \mathrm{GL}_n(\mathbb F_p)$. Lift its entries arbitrarily to a matrix $M$ over $\mathbb Z_p$. Since $p$ is prime, $\mathbb F_p$ is a field, so $\det(\overline M)\neq 0$. Hence $\det(M)$ reduces to a nonzero residue. In $\mathbb Z_p$, an element is a unit exactly when its reduction is nonzero, so $\det(M)$ is a unit and $M\in \mathrm{GL}_n(\mathbb Z_p)$. Its reduction is $\overline M$. $\square$

Choose a right inverse $\sigma$ of $\rho$, so that $\sigma(x)$ is a chosen preimage of $x$ under $\rho$.

<!-- lean: GlobalTheory.GLp.red_invFun -->
**Corollary 2 (The chosen section reduces correctly).** For every $x\in \mathrm{GL}_n(\mathbb F_p)$,

$$
\rho(\sigma(x))=x.
$$

*Proof.* This is immediate from Theorem 1 and the defining property of the chosen preimage. $\square$

Define the lift

$$
\ell=\iota\circ\sigma:\mathrm{GL}_n(\mathbb F_p)\to \mathrm{GL}_n(\mathbb Q_p).
$$

<!-- lean: GlobalTheory.GLp.mem_principalCongruenceFixedVectors_iff -->
**Lemma 3 (Characterization of the fixed subspace).** For $v\in V$, one has $v\in V^\Gamma$ if and only if

$$
\pi(\iota(k))v=v
$$

for every $k\in \mathrm{GL}_n(\mathbb Z_p)$ with $\rho(k)=e$.

*Proof.* This is exactly the definition: $\Gamma=\ker\rho$, and $V^\Gamma$ is the intersection of the kernels of $\pi(\iota(k))-I$ over all $k\in\Gamma$. $\square$

<!-- lean: GlobalTheory.GLp.padicIntGL_smul_mem_principalCongruenceFixed -->
**Lemma 4 (Integral matrices preserve the fixed subspace).** If $v\in V^\Gamma$, then for every $u\in \mathrm{GL}_n(\mathbb Z_p)$,

$$
\pi(\iota(u))v\in V^\Gamma.
$$

*Proof.* Let $k\in\Gamma$. We must show that $\pi(\iota(k))$ fixes $\pi(\iota(u))v$. Using that $\pi$ is a representation and that $ku=u(u^{-1}ku)$,

$$
\pi(\iota(k))(\pi(\iota(u))v)
=\pi(\iota(ku))v
=\pi(\iota(u(u^{-1}ku)))v
=\pi(\iota(u))(\pi(\iota(u^{-1}ku))v).
$$

Because $\Gamma=\ker\rho$ is a normal subgroup, $u^{-1}ku\in\Gamma$. Since $v\in V^\Gamma$, the last vector equals $\pi(\iota(u))v$. Thus $\pi(\iota(u))v$ is fixed by every element of $\Gamma$. $\square$

<!-- lean: GlobalTheory.GLp.inc_eq_of_red_eq -->
**Lemma 5 (Reduction determines the integral action on fixed vectors).** Let $v\in V^\Gamma$. If $u,u'\in \mathrm{GL}_n(\mathbb Z_p)$ satisfy $\rho(u)=\rho(u')$, then

$$
\pi(\iota(u))v=\pi(\iota(u'))v.
$$

*Proof.* Put $h=u^{-1}u'$. Then

$$
\rho(h)=\rho(u)^{-1}\rho(u')=e,
$$

so $h\in\Gamma$. Since $u'=uh$,

$$
\pi(\iota(u'))v=\pi(\iota(u))(\pi(\iota(h))v)=\pi(\iota(u))v,
$$

where the last equality uses $v\in V^\Gamma$. $\square$

<!-- lean: GlobalTheory.GLp.lift_mul_apply -->
**Lemma 6 (The lift is multiplicative on fixed vectors).** Let $v\in V^\Gamma$. For all $x,y\in \mathrm{GL}_n(\mathbb F_p)$,

$$
\pi(\ell(xy))v=\pi(\ell(x))(\pi(\ell(y))v).
$$

*Proof.* By Theorem 1 choose $u,u'\in \mathrm{GL}_n(\mathbb Z_p)$ with $\rho(u)=x$ and $\rho(u')=y$. Then $\rho(uu')=xy$. By Lemma 5 applied to $v$,

$$
\pi(\ell(x))v=\pi(\iota(u))v,\qquad
\pi(\ell(y))v=\pi(\iota(u'))v,\qquad
\pi(\ell(xy))v=\pi(\iota(uu'))v.
$$

Hence

$$
\pi(\ell(xy))v
=\pi(\iota(uu'))v
=\pi(\iota(u))(\pi(\iota(u'))v).
$$

Let $v'=\pi(\iota(u'))v$. Lemma 4 gives $v'\in V^\Gamma$. Since $\rho(\sigma(x))=x=\rho(u)$, Lemma 5 applied to $v'$ gives

$$
\pi(\ell(x))v'=\pi(\iota(u))v'.
$$

Also $\pi(\iota(u'))v=\pi(\ell(y))v$. Therefore

$$
\pi(\ell(xy))v
=\pi(\iota(u))v'
=\pi(\ell(x))v'
=\pi(\ell(x))(\pi(\ell(y))v).
$$

$\square$

<!-- lean: GlobalTheory.GLp.lift_one_apply -->
**Lemma 7 (The lifted identity acts trivially).** If $v\in V^\Gamma$, then

$$
\pi(\ell(e))v=v.
$$

*Proof.* By Corollary 2, $\rho(\sigma(e))=e=\rho(e_{\mathbb Z})$. Lemma 5 applied to $v$ gives

$$
\pi(\ell(e))v=\pi(\iota(e_{\mathbb Z}))v=\pi(e_{\mathbb Q})v=v.
$$

$\square$

Let $\mathcal A=\mathbb C[\mathrm{GL}_n(\mathbb F_p)]$ be the complex monoid algebra of the finite group $\mathrm{GL}_n(\mathbb F_p)$. Write $\delta_x$ for the basis element supported at $x$. Thus every $r\in\mathcal A$ has the form $r=\sum_x r_x\delta_x$, with $r_x\in\mathbb C$, and $\delta_x\delta_y=\delta_{xy}$. Define

$$
A_\pi(r)=\sum_x r_x\,\pi(\ell(x))\in \operatorname{End}_{\mathbb C}(V).
$$

This is a complex-linear endomorphism of $V$.

<!-- lean: GlobalTheory.GLp.actK_zero -->
**Lemma 8 (Zero action).** The action $A_\pi$ sends the zero element of $\mathcal A$ to the zero endomorphism of $V$.

*Proof.* All coefficients of the zero element are zero, so every term in the defining sum is zero. $\square$

<!-- lean: GlobalTheory.GLp.actK_add -->
**Lemma 9 (Additivity).** For all $r,s\in\mathcal A$,

$$
A_\pi(r+s)=A_\pi(r)+A_\pi(s).
$$

*Proof.* Coefficients add, and the finite sum defining $A_\pi$ distributes over addition. $\square$

<!-- lean: GlobalTheory.GLp.actK_single -->
**Lemma 10 (Action on a basis element).** For every $x\in\mathrm{GL}_n(\mathbb F_p)$ and $c\in\mathbb C$,

$$
A_\pi(c\delta_x)=c\,\pi(\ell(x)).
$$

*Proof.* The element $c\delta_x$ has only one nonzero coefficient, namely $c$ at $x$. $\square$

<!-- lean: GlobalTheory.GLp.actK_mul_apply -->
**Theorem 11 (Multiplicativity on fixed vectors).** If $v\in V^\Gamma$, then for all $r,s\in\mathcal A$,

$$
A_\pi(rs)v=A_\pi(r)(A_\pi(s)v).
$$

*Proof.* By additivity and the zero case, it suffices to check basis elements. Write $r=c\delta_x$ and $s=d\delta_y$. Then $rs=cd\,\delta_{xy}$. Using Lemma 10 and Lemma 6,

$$
A_\pi(rs)v
=cd\,\pi(\ell(xy))v
=cd\,\pi(\ell(x))(\pi(\ell(y))v)
=A_\pi(r)(A_\pi(s)v),
$$

where the last equality uses complex linearity. $\square$

<!-- lean: GlobalTheory.GLp.finite_group_acts_on_fixK1 -->
**Theorem 12 (The finite residue group acts on the principal-congruence fixed vectors).** For every prime $p$, every $n$, every complex vector space $V$, and every representation $\pi$ of $\mathrm{GL}_n(\mathbb Q_p)$ on $V$, the following hold.

1. The reduction map $\rho$ is surjective.

2. For every $v\in V^\Gamma$:
   - for every $x\in\mathrm{GL}_n(\mathbb F_p)$, the vector $\pi(\ell(x))v$ lies in $V^\Gamma$;
   - for every $u\in\mathrm{GL}_n(\mathbb Z_p)$,
     

$$
\pi(\iota(u))v=\pi(\ell(\rho(u)))v;
$$

   - for all $x,y\in\mathrm{GL}_n(\mathbb F_p)$,
     

$$
\pi(\ell(xy))v=\pi(\ell(x))(\pi(\ell(y))v);
$$

   - for all $r,s\in\mathcal A$,
     

$$
A_\pi(rs)v=A_\pi(r)(A_\pi(s)v);
$$

   - $A_\pi(\delta_e)v=v$.

*Proof.* The first assertion is Theorem 1. For the stability assertion, write $\ell(x)=\iota(\sigma(x))$ and apply Lemma 4 to $u=\sigma(x)$. For the comparison with integral matrices, apply Lemma 5 to $u$ and to $\sigma(\rho(u))$; their reductions agree by Corollary 2. The multiplicativity of the lift is Lemma 6. The multiplicativity of the monoid algebra action is Theorem 11. Finally, $\delta_e$ is the identity of $\mathcal A$, so Lemma 10 gives $A_\pi(\delta_e)v=\pi(\ell(e))v$, and Lemma 7 gives $\pi(\ell(e))v=v$. $\square$

In particular, the finite group $\mathrm{GL}_n(\mathbb F_p)$ acts on the principal-congruence fixed subspace $V^\Gamma$ through the lift $x\mapsto \pi(\ell(x))$, and the monoid algebra $\mathcal A$ acts on $V^\Gamma$ by complex-linear endomorphisms.
