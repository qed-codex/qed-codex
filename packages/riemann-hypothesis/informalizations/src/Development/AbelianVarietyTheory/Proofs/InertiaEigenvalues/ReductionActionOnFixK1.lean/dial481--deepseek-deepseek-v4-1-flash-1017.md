---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/ReductionActionOnFixK1.lean"
declarations: ["GlobalTheory.GLp.red_surjective", "GlobalTheory.GLp.red_invFun", "GlobalTheory.GLp.mem_principalCongruenceFixedVectors_iff", "GlobalTheory.GLp.padicIntGL_smul_mem_principalCongruenceFixed", "GlobalTheory.GLp.inc_eq_of_red_eq", "GlobalTheory.GLp.lift_mul_apply", "GlobalTheory.GLp.lift_one_apply", "GlobalTheory.GLp.actK_zero", "GlobalTheory.GLp.actK_add", "GlobalTheory.GLp.actK_mul_apply", "GlobalTheory.GLp.finite_group_acts_on_fixK1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "04f791fd7cd36845cef9424819798d89702bfb0757634d57fca5d38d41ceff8e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 0, "verified": 11, "wrong": 1}
---

# Setting

The module is in the namespace `GlobalTheory.GLp`. It opens `GlobalTheory.GLq`, `GlobalTheory.GLp`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and uses `open scoped Classical`.

Throughout, $g$ is a natural number with an implicit `Fact` assumption that $g$ is prime, and $n$ is a natural number. Write

$$
\mathbb Q_g=\mathbb Q_[g],\qquad \mathbb Z_g=\mathbb Z_[g],\qquad \mathbb F_g=\mathrm{ZMod}(g),
$$

and

$$
GL_n(R)=GL(\mathrm{Fin}\,n,R).
$$

Also

$$
G_{g,n}:=\mathrm{GlobalTheory.GLq.Gn}\,g\,n=GL_n(\mathbb F_g).
$$

For a complex vector space $V$, with `AddCommGroup V` and `Module ℂ V`, $\pi$ denotes a representation of $GL_n(\mathbb Q_g)$ on $V$ over $\mathbb C$. The type $V$ is an arbitrary Lean `Type`; it is not assumed finite-dimensional. The module imposes only the additive commutative group and complex module structures.

The maps

$$
\mathrm{red}_{g,n}:GL_n(\mathbb Z_g)\to GL_n(\mathbb F_g),\qquad
\mathrm{inc}_{g,n}:GL_n(\mathbb Z_g)\to GL_n(\mathbb Q_g)
$$

are the imported reduction and inclusion maps. The map

$$
\mathrm{lift}_{g,n}:GL_n(\mathbb F_g)\to GL_n(\mathbb Q_g)
$$

is the imported section defined using a chosen inverse to $\mathrm{red}_{g,n}$. The submodule $\mathrm{fixK1}\,\pi$ and the linear endomorphism $\mathrm{actK}_\pi(a)$ for $a\in \mathbb C[G_{g,n}]$ are the imported objects of the same names.

The module declares no new definitions, structures, classes, or instances; all declarations listed below are theorems. Hence there is no noncomputable definition introduced in this module, though the proofs use classical choice.

---

## D1. `GlobalTheory.GLp.red_surjective`

For every natural number $g$ with the assumption that $g$ is prime, and for every natural number $n$, the reduction map

$$
\mathrm{red}_{g,n}:GL_n(\mathbb Z_g)\to GL_n(\mathbb F_g)
$$

is surjective. Equivalently,

$$
\forall y\in GL_n(\mathbb F_g),\quad
\exists x\in GL_n(\mathbb Z_g),\quad
\mathrm{red}_{g,n}(x)=y.
$$

Here $g$ and $n$ are explicit parameters, and the prime assumption on $g$ is an implicit instance assumption.

The proof is a direct application of the imported theorem `GlobalTheory.GLp.Model.red_surjective`.

---

## D2. `GlobalTheory.GLp.red_invFun`

Let $g$ be prime, let $n$ be a natural number, and let

$$
x\in G_{g,n}=GL_n(\mathbb F_g).
$$

Then

$$
\mathrm{red}_{g,n}\!\left(\operatorname{invFun}(\mathrm{red}_{g,n})(x)\right)=x.
$$

Here $\operatorname{invFun}(\mathrm{red}_{g,n})$ is the chosen inverse function obtained from surjectivity. The parameters $g$ and $n$ are implicit, while $x$ is explicit.

The proof uses D1, `GlobalTheory.GLp.red_surjective`, together with the general theorem `Function.invFun_eq`: since $\mathrm{red}_{g,n}$ is surjective, applying it to a chosen preimage of $x$ returns $x$.

---

## D3. `GlobalTheory.GLp.mem_principalCongruenceFixedVectors_iff`

Let $g$ be prime, let $n$ be a natural number, let $V$ be a complex vector space, let

$$
\pi:\operatorname{GL}_n(\mathbb Q_g)\to \operatorname{End}_{\mathbb C}(V)
$$

be a representation, and let $v\in V$. Then

$$
v\in \mathrm{fixK1}\,\pi
\iff
\forall k\in GL_n(\mathbb Z_g),\quad
\mathrm{red}_{g,n}(k)=1
\implies
\pi(\mathrm{inc}_{g,n}(k))v=v.
$$

The parameters $g,n,V$ and the typeclass assumptions are implicit. The representation $\pi$ and the vector $v$ are explicit.

The proof is a direct application of the imported theorem `GlobalTheory.GLp.Model.mem_principalCongruenceFixedVectors_iff`.

---

## D4. `GlobalTheory.GLp.padicIntGL_smul_mem_principalCongruenceFixed`

Let $g$ be prime, let $n$ be a natural number, let $V$ be a complex vector space, let $\pi$ be a representation of $GL_n(\mathbb Q_g)$ on $V$, let $v\in V$, assume

$$
hv:\quad v\in \mathrm{fixK1}\,\pi,
$$

and let

$$
a\in GL_n(\mathbb Z_g).
$$

Then

$$
\pi(\mathrm{inc}_{g,n}(a))v\in \mathrm{fixK1}\,\pi.
$$

Thus $\mathrm{fixK1}\,\pi$ is stable under the action of the integral general linear group $GL_n(\mathbb Z_g)$. The parameter $\pi$ is explicit, $v$ is implicit, and $hv$ and $a$ are explicit.

For the proof, rewrite both $hv$ and the goal using D3, `GlobalTheory.GLp.mem_principalCongruenceFixedVectors_iff`. Let $k\in GL_n(\mathbb Z_g)$ satisfy $\mathrm{red}_{g,n}(k)=1$. Put

$$
k'=a^{-1}ka.
$$

Then $\mathrm{red}_{g,n}(k')=1$, and in the group $GL_n(\mathbb Z_g)$ one has

$$
ka=a(a^{-1}ka)=a k'.
$$

Using the multiplicativity of the representation and $hv$ at $k'$, one computes

$$
\pi(\mathrm{inc}_{g,n}(k))(\pi(\mathrm{inc}_{g,n}(a))v)
=
\pi(\mathrm{inc}_{g,n}(ka))v
=
\pi(\mathrm{inc}_{g,n}(a))(\pi(\mathrm{inc}_{g,n}(k'))v)
=
\pi(\mathrm{inc}_{g,n}(a))v.
$$

Hence $\pi(\mathrm{inc}_{g,n}(a))v\in \mathrm{fixK1}\,\pi$.

---

## D5. `GlobalTheory.GLp.inc_eq_of_red_eq`

Let $g$ be prime, let $n$ be a natural number, let $V$ be a complex vector space, let $\pi$ be a representation of $GL_n(\mathbb Q_g)$ on $V$, let $v\in V$, assume

$$
hv:\quad v\in \mathrm{fixK1}\,\pi,
$$

and let

$$
a,b\in GL_n(\mathbb Z_g)
$$

with

$$
\mathrm{red}_{g,n}(a)=\mathrm{red}_{g,n}(b).
$$

Then

$$
\pi(\mathrm{inc}_{g,n}(a))v
=
\pi(\mathrm{inc}_{g,n}(b))v.
$$

Thus, on vectors fixed by the principal congruence subgroup, the action of $GL_n(\mathbb Z_g)$ factors through its reduction modulo $g$. The parameter $\pi$ is explicit, $v$ is implicit, $a,b$ are implicit, and the equality hypothesis is explicit.

The proof sets $k=a^{-1}b$. Using multiplicativity and inversion for the monoid homomorphism $\mathrm{red}_{g,n}$, and the assumed equality $\mathrm{red}_{g,n}(a)=\mathrm{red}_{g,n}(b)$, one gets

$$
\mathrm{red}_{g,n}(a^{-1}b)=1.
$$

Since $b=a(a^{-1}b)$, the representation identity and D3 applied to $hv$ give

$$
\pi(\mathrm{inc}_{g,n}(b))v
=
\pi(\mathrm{inc}_{g,n}(a(a^{-1}b)))v
=
\pi(\mathrm{inc}_{g,n}(a))(\pi(\mathrm{inc}_{g,n}(a^{-1}b))v)
=
\pi(\mathrm{inc}_{g,n}(a))v.
$$

---

## D6. `GlobalTheory.GLp.lift_mul_apply`

Let $g$ be prime, let $n$ be a natural number, let $V$ be a complex vector space, let $\pi$ be a representation of $GL_n(\mathbb Q_g)$ on $V$, let $v\in V$, assume

$$
hv:\quad v\in \mathrm{fixK1}\,\pi,
$$

and let

$$
x,y\in G_{g,n}=GL_n(\mathbb F_g).
$$

Then

$$
\pi(\mathrm{lift}_{g,n}(xy))v
=
\pi(\mathrm{lift}_{g,n}(x))\bigl(\pi(\mathrm{lift}_{g,n}(y))v\bigr).
$$

Thus the chosen lift $\mathrm{lift}_{g,n}$ is multiplicative on the fixed vectors in $\mathrm{fixK1}\,\pi$. The parameter $\pi$ is explicit, $v$ is implicit, $hv$ is explicit, and $x,y$ are explicit.

The proof uses D1 to choose

$$
a,b\in GL_n(\mathbb Z_g)
$$

with

$$
\mathrm{red}_{g,n}(a)=x,\qquad \mathrm{red}_{g,n}(b)=y.
$$

Then $\mathrm{red}_{g,n}(ab)=xy$. The imported theorem `GlobalTheory.GLp.Model.lift_red` gives, for any $k\in GL_n(\mathbb Z_g)$ and any fixed vector $w\in \mathrm{fixK1}\,\pi$,

$$
\pi(\mathrm{lift}_{g,n}(\mathrm{red}_{g,n}(k)))w
=
\pi(\mathrm{inc}_{g,n}(k))w.
$$

Using D4, the vector $\pi(\mathrm{inc}_{g,n}(b))v$ is again in $\mathrm{fixK1}\,\pi$, so `Model.lift_red` can be applied both to $ab$, to $b$, and to $a$ after applying $b$. Together with multiplicativity of $\pi$ and of $\mathrm{inc}_{g,n}$, this yields

$$
\pi(\mathrm{lift}_{g,n}(xy))v
=
\pi(\mathrm{inc}_{g,n}(ab))v
=
\pi(\mathrm{inc}_{g,n}(a))(\pi(\mathrm{inc}_{g,n}(b))v)
=
\pi(\mathrm{lift}_{g,n}(x))(\pi(\mathrm{lift}_{g,n}(y))v).
$$

---

## D7. `GlobalTheory.GLp.lift_one_apply`

Let $g$ be prime, let $n$ be a natural number, let $V$ be a complex vector space, let $\pi$ be a representation of $GL_n(\mathbb Q_g)$ on $V$, let $v\in V$, and assume

$$
hv:\quad v\in \mathrm{fixK1}\,\pi.
$$

Then

$$
\pi(\mathrm{lift}_{g,n}(1))v=v,
$$

where $1$ is the identity element of $GL_n(\mathbb F_g)$. The parameter $\pi$ is explicit, $v$ is implicit, and $hv$ is explicit.

The proof uses the imported theorem `GlobalTheory.GLp.Model.lift_red`. Since $\mathrm{red}_{g,n}(1)=1$, one has

$$
\pi(\mathrm{lift}_{g,n}(1))v
=
\pi(\mathrm{lift}_{g,n}(\mathrm{red}_{g,n}(1)))v
=
\pi(\mathrm{inc}_{g,n}(1))v
=
v,
$$

using that the representation sends the identity group element to the identity linear map.

---

## D8. `GlobalTheory.GLp.actK_zero`

Let $g$ be prime, let $n$ be a natural number, let $V$ be a complex vector space, and let $\pi$ be a representation of $GL_n(\mathbb Q_g)$ on $V$. Then

$$
\mathrm{actK}_\pi(0)=0
$$

as a $\mathbb C$-linear endomorphism of $V$, where $0$ on the left is the zero element of the monoid algebra $\mathbb C[G_{g,n}]$.

The proof is by unfolding the definition of $\mathrm{actK}$. The zero monoid-algebra element has all coefficients equal to zero, so every summand in the defining finite sum vanishes.

---

## D9. `GlobalTheory.GLp.actK_add`

Let $g$ be prime, let $n$ be a natural number, let $V$ be a complex vector space, let $\pi$ be a representation of $GL_n(\mathbb Q_g)$ on $V$, and let

$$
a,b\in \mathbb C[G_{g,n}].
$$

Then

$$
\mathrm{actK}_\pi(a+b)
=
\mathrm{actK}_\pi(a)+\mathrm{actK}_\pi(b)
$$

as $\mathbb C$-linear endomorphisms of $V$.

The proof uses that coefficients of $a+b$ are sums of the coefficients of $a$ and $b$, together with distributivity of scalar multiplication over addition and the identity that a finite sum over a summand splits as the sum of the two finite sums.

---

## D10. `GlobalTheory.GLp.actK_single`

Let $g$ be prime, let $n$ be a natural number, let $V$ be a complex vector space, let $\pi$ be a representation of $GL_n(\mathbb Q_g)$ on $V$, let

$$
x\in G_{g,n}=GL_n(\mathbb F_g),
$$

and let $c\in\mathbb C$. Then

$$
\mathrm{actK}_\pi(\mathrm{single}_x c)
=
c\cdot \pi(\mathrm{lift}_{g,n}(x))
$$

as $\mathbb C$-linear endomorphisms of $V$. Here $\mathrm{single}_x c$ is the monoid-algebra basis element supported at $x$ with coefficient $c$.

The proof unfolds $\mathrm{actK}$ as a finite sum over all $y\in G_{g,n}$. In this sum, the coefficient of $y$ is the coefficient of $\mathrm{single}_x c$ at $y$, which is $c$ when $y=x$ and $0$ otherwise. Hence only the summand for $x$ remains, giving $c\cdot \pi(\mathrm{lift}_{g,n}(x))$.

---

## D11. `GlobalTheory.GLp.actK_mul_apply`

Let $g$ be prime, let $n$ be a natural number, let $V$ be a complex vector space, let $\pi$ be a representation of $GL_n(\mathbb Q_g)$ on $V$, let $v\in V$, assume

$$
hv:\quad v\in \mathrm{fixK1}\,\pi,
$$

and let

$$
a,b\in \mathbb C[G_{g,n}].
$$

Then

$$
\mathrm{actK}_\pi(ab)(v)
=
\mathrm{actK}_\pi(a)\bigl(\mathrm{actK}_\pi(b)(v)\bigr).
$$

Thus $\mathrm{actK}_\pi$ is multiplicative on the fixed vector $v$. The parameter $\pi$ is explicit, $v$ is implicit, $hv$ is explicit, and $a,b$ are explicit.

The proof proceeds by linear induction on $a$ and then on $b$. The zero cases use D8. The additive cases use D9 and linearity of the operators. It remains to check the case $a=\mathrm{single}_x c$ and $b=\mathrm{single}_y d$. Using D10 on both sides and the monoid-algebra multiplication rule for basis elements, the left-hand side becomes a scalar multiple of $\pi(\mathrm{lift}_{g,n}(xy))v$. The right-hand side becomes the same scalar multiple of

$$
\pi(\mathrm{lift}_{g,n}(x))\bigl(\pi(\mathrm{lift}_{g,n}(y))v\bigr).
$$

D6 identifies these two vectors. The remaining scalar factors commute in $\mathbb C$.

---

## D12. `GlobalTheory.GLp.finite_group_acts_on_fixK1`

For every prime $g$, every natural number $n$, every complex vector space $V$, and every representation

$$
\pi:GL_n(\mathbb Q_g)\to \operatorname{End}_{\mathbb C}(V),
$$

the following conjunction holds:

1. The reduction map $\mathrm{red}_{g,n}:GL_n(\mathbb Z_g)\to GL_n(\mathbb F_g)$ is surjective.

2. For every $v\in V$ with $v\in \mathrm{fixK1}\,\pi$, all of the following hold:
   - For every $x\in GL_n(\mathbb F_g)$,
     

$$
\pi(\mathrm{lift}_{g,n}(x))v\in \mathrm{fixK1}\,\pi.
$$

   - For every $k\in GL_n(\mathbb Z_g)$,
     

$$
\pi(\mathrm{inc}_{g,n}(k))v
     =
     \pi(\mathrm{lift}_{g,n}(\mathrm{red}_{g,n}(k)))v.
$$

   - For every $x,y\in GL_n(\mathbb F_g)$,
     

$$
\pi(\mathrm{lift}_{g,n}(xy))v
     =
     \pi(\mathrm{lift}_{g,n}(x))\bigl(\pi(\mathrm{lift}_{g,n}(y))v\bigr).
$$

   - For every $a,b\in \mathbb C[G_{g,n}]$,
     

$$
\mathrm{actK}_\pi(ab)(v)
     =
     \mathrm{actK}_\pi(a)\bigl(\mathrm{actK}_\pi(b)(v)\bigr).
$$

   - If $1$ denotes the identity element of the monoid algebra $\mathbb C[G_{g,n}]$, then
     

$$
\mathrm{actK}_\pi(1)(v)=v.
$$

The theorem quantifies $g$, the prime assumption on $g$, $n$, $V$, the additive group and complex module structures on $V$, and $\pi$. The first conjunct is D1, `GlobalTheory.GLp.red_surjective`.

For the second conjunct, fix $v\in \mathrm{fixK1}\,\pi$. Stability under $\pi(\mathrm{lift}_{g,n}(x))$ follows by writing

$$
\mathrm{lift}_{g,n}(x)=\mathrm{inc}_{g,n}\bigl(\operatorname{invFun}(\mathrm{red}_{g,n})(x)\bigr)
$$

and applying D4 to $a=\operatorname{invFun}(\mathrm{red}_{g,n})(x)$.

The compatibility between $\mathrm{inc}_{g,n}(k)$ and $\mathrm{lift}_{g,n}(\mathrm{red}_{g,n}(k))$ follows from D5 applied to $k$ and to

$$
b=\operatorname{invFun}(\mathrm{red}_{g,n})(\mathrm{red}_{g,n}(k)),
$$

using D2 to see that

$$
\mathrm{red}_{g,n}(b)=\mathrm{red}_{g,n}(k).
$$

Since $\mathrm{lift}_{g,n}(\mathrm{red}_{g,n}(k))=\mathrm{inc}_{g,n}(b)$, D5 gives the desired equality.

The multiplication law for $\mathrm{lift}_{g,n}$ is exactly D6. The multiplication law for $\mathrm{actK}_\pi$ is exactly D11.

Finally, the identity $\mathrm{actK}_\pi(1)(v)=v$ is proved by rewriting the monoid-algebra identity as the single basis element at the identity group element with coefficient $1$, applying D10, and then using D7, `GlobalTheory.GLp.lift_one_apply`.
