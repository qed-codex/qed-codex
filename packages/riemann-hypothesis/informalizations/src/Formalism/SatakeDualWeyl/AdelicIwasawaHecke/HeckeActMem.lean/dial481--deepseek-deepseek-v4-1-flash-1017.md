---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/HeckeActMem.lean"
declarations: ["Formalism.UG.P.out_smul", "Formalism.UG.P.finsum_out_mul", "Formalism.UG.P.finite_supp", "Formalism.UG.P.amf_right", "Formalism.UG.P.hecke_act_mem", "Formalism.UG.P.hecke_act_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "80ac23484a9c69f3772fbbc0f1c19fea30cd96d283632c977e78a9d809d3bf50", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

This module is a noncomputable section. It lies in the namespace `Formalism.UG.P` and opens `Formalism.UG`. The ambient variable is a group $G$ with $G:\mathrm{Type}$ (so the underlying type is in `Type`, not an arbitrary universe) and a group structure. In D1–D4 this ambient $G$ is implicit; in D5–D6 the stated propositions themselves quantify over all groups and types, again all as `Type`.

For a subgroup $K\le G$, $G/K$ denotes the quotient `G ⧸ K`, and $x.out$ denotes the chosen representative of a coset $x$. The notation $\sum^{\mathrm{fin}}$ denotes `finsum`, the finite-support sum. The symbol $\bullet$ denotes scalar multiplication. No new definitions or notation are introduced by this module; all six listed declarations are theorems. The referenced objects `Formalism.UG.IsCommensurated`, `Formalism.UG.Hecke`, `Formalism.UG.AMF`, `Formalism.UG.hAct`, `Formalism.UG.conv`, `Formalism.UG.IsBiInv`, and `Formalism.UG.FinDosetSupp` are as in the reference material.

---

## D1. `Formalism.UG.P.out_smul` (theorem)

Let $G$ be a group, $K\le G$, $c\in G$, and $x\in G/K$. Then there exists $\kappa\in K$ such that

$$
(c\cdot x).out = c\,x.out\,\kappa,
$$

where $c\cdot x$ is the left action of $G$ on the quotient $G/K$, and $\kappa$ is regarded as an element of $G$. The parameters $K,c,x$ are explicit; $G$ and its group structure are implicit.

Proof: The proof compares two cosets. First it shows that the coset represented by $c\,x.out$ is equal to the coset represented by the chosen representative of $c\cdot x$. This uses the representative property `QuotientGroup.out_eq'`, the description of the quotient action `MulAction.Quotient.smul_mk`, and the equality of representatives. The equality of these two cosets gives an element

$$
\kappa=(c\,x.out)^{-1}(c\cdot x).out
$$

of $K$. Rearranging this membership equation gives $(c\cdot x).out=c\,x.out\,\kappa$, using cancellation of $c\,x.out$ with its inverse.

---

## D2. `Formalism.UG.P.finsum_out_mul` (theorem)

Let $M$ be a type in `Type` with an additive commutative monoid structure. Let $K\le G$, $a\in G$, and let $F:G\to M$. Assume that

$$
F(g c)=F(g)
$$

for every $g\in G$ and $c\in K$. Then

$$
\sum^{\mathrm{fin}}_{z\in G/K} F(a\,z.out)
=
\sum^{\mathrm{fin}}_{y\in G/K} F(y.out).
$$

The type $M$ and its additive commutative monoid structure are implicit; $K,a,F$, and the invariance hypothesis are explicit.

Proof: By D1, for each $z\in G/K$ there is $\kappa\in K$ with

$$
(a\cdot z).out=a\,z.out\,\kappa.
$$

The assumed right-$K$-invariance of $F$ then gives

$$
F(a\,z.out)=F((a\cdot z).out).
$$

Thus the left-hand finite sum is the finite sum of $F((a\cdot z).out)$ over $z\in G/K$. The map $z\mapsto a\cdot z$ is a permutation of $G/K$, so reindexing the finite sum along this permutation gives

$$
\sum^{\mathrm{fin}}_{z\in G/K} F((a\cdot z).out)
=
\sum^{\mathrm{fin}}_{y\in G/K} F(y.out).
$$

---

## D3. `Formalism.UG.P.finite_supp` (theorem)

Let $k$ be a type in `Type` with a commutative ring structure. Let $K\le G$ be commensurated, let $f:G\to k$, and assume

$$
f\in \text{Formalism.UG.Hecke k K}.
$$

Then the set

$$
\{x\in G/K \mid f(x.out)\neq 0\}
$$

is finite. The parameters $K$, the commensuration hypothesis, $f$, and the Hecke-membership hypothesis are explicit; $k$ and its commutative ring structure are implicit.

Proof: The membership $f\in \text{Formalism.UG.Hecke k K}$ is unpacked as two facts: $f$ is bi-invariant under $K$, and $f$ has finite double-coset support. From the latter one obtains a finite set $S\subseteq G$ such that every nonzero value $f(g)$ occurs at some $g$ lying in a double coset $K s K$ with $s\in S$.

For each fixed $s\in S$, the proof shows that the set of cosets represented by elements $k s$ with $k\in K$ is finite. The commensuration hypothesis for $K$, applied to $s$, says that the subgroup

$$
H=\{k\in K \mid \text{conjugation by }s\text{ sends }k\text{ into }K\}
$$

has finite index in $K$. Hence $K/H$ is finite. The map

$$
K/H\to G/K,\qquad kH\mapsto ksK,
$$

is well-defined, using the definition of $H$ and the fact that the final right factor lies in $K$. Its image is therefore finite and contains all cosets of the form $ksK$ with $k\in K$.

Now take any coset $x\in G/K$ with $f(x.out)\neq 0$. The finite double-coset support condition gives $s\in S$ and $a,b\in K$ such that

$$
x.out=a\,s\,b.
$$

Modulo $K$, the factor $b$ disappears, so $x$ is the coset represented by $a s$, hence belongs to the finite set constructed for $s$. Therefore the whole support set is contained in a finite union of finite sets, and is finite.

---

## D4. `Formalism.UG.P.amf_right` (theorem)

Let $k$ be a type in `Type` with a commutative ring structure, and let $W$ be a type in `Type` with an additive commutative group structure and a $k$-module structure. Let $\Gamma,K\le G$, let $\rho$ be a $k$-linear representation of $\Gamma$ on $W$, let $\phi:G\to W$, and assume

$$
\phi\in \text{Formalism.UG.AMF k Γ K ρ}.
$$

Then for every $g\in G$ and $c\in K$,

$$
\phi(g c)=\phi(g).
$$

The subgroups $\Gamma,K$, the representation $\rho$, and the function $\phi$ are implicit; the membership hypothesis, $g$, and $c$ are explicit.

Proof: The definition of membership in `Formalism.UG.AMF k Γ K ρ` says that for every $\gamma\in\Gamma$, $g\in G$, and $\kappa\in K$,

$$
\phi(\gamma g\kappa)=\rho(\gamma)(\phi(g)).
$$

Taking $\gamma=1$ and $\kappa=c$, and using that the representation sends the identity to the identity linear map, gives

$$
\phi(g c)=\rho(1)(\phi(g))=\phi(g).
$$

---

## D5. `Formalism.UG.P.hecke_act_mem` (theorem)

This theorem has no explicit parameters. Its type is the closed proposition `Formalism.UG.HeckeActMem`. Unfolded, it states:

For every group $G$ with underlying type in `Type`, every pair of subgroups $\Gamma,K\le G$, every commutative ring $k$ in `Type`, every $k$-module $W$ in `Type` with additive commutative group structure, every representation $\rho$ of $\Gamma$ on $W$, if $K$ is commensurated, then for every

$$
f\in \text{Formalism.UG.Hecke k K}
$$

and every

$$
\phi\in \text{Formalism.UG.AMF k Γ K ρ},
$$

the function `Formalism.UG.hAct K f φ` belongs to `Formalism.UG.AMF k Γ K ρ`.

Equivalently, writing

$$
H(g)=(\text{Formalism.UG.hAct K f φ})(g)
=
\sum^{\mathrm{fin}}_{x\in G/K} f(x.out)\bullet \phi(g\,x.out),
$$

one must prove that for every $\gamma\in\Gamma$, $g\in G$, and $\kappa\in K$,

$$
H(\gamma g\kappa)=\rho(\gamma)(H(g)).
$$

Proof: Let $f$ have the bi-invariance and finite double-coset support given by its membership in `Formalism.UG.Hecke k K`, and let $\phi$ satisfy the defining `AMF` identity

$$
\phi(\gamma g\kappa)=\rho(\gamma)(\phi(g)).
$$

By D3, the set $\{x\in G/K\mid f(x.out)\neq 0\}$ is finite.

Fix $\gamma\in\Gamma$, $g\in G$, and $\kappa\in K$. For each coset $x\in G/K$, apply D1 to $\kappa$ and $x$: there exists $\kappa'\in K$ such that

$$
(\kappa\cdot x).out=\kappa\,x.out\,\kappa'.
$$

Thus

$$
x.out=\kappa^{-1}(\kappa\cdot x).out\,\kappa'^{-1}.
$$

Bi-invariance of $f$ gives

$$
f(x.out)=f((\kappa\cdot x).out).
$$

The `AMF` identity for $\phi$ gives

$$
\phi(\gamma g\kappa x.out)
=
\rho(\gamma)\bigl(\phi(g(\kappa\cdot x).out)\bigr),
$$

because $\gamma g\kappa x.out=\gamma\,(g(\kappa\cdot x).out)\,\kappa'^{-1}$ and $\kappa'^{-1}\in K$. Therefore each summand satisfies

$$
f(x.out)\bullet \phi(\gamma g\kappa x.out)
=
\rho(\gamma)\Bigl(f((\kappa\cdot x).out)\bullet \phi(g(\kappa\cdot x).out)\Bigr),
$$

using $k$-linearity of $\rho(\gamma)$.

Summing over $x$ and reindexing by the permutation $x\mapsto \kappa\cdot x$ of $G/K$ yields

$$
H(\gamma g\kappa)
=
\sum^{\mathrm{fin}}_{y\in G/K}
\rho(\gamma)\Bigl(f(y.out)\bullet \phi(g\,y.out)\Bigr).
$$

The function

$$
y\mapsto f(y.out)\bullet \phi(g\,y.out)
$$

has finite support, since its support is contained in the finite set where $f(y.out)\neq 0$. Hence the finite sum can be moved outside the linear map $\rho(\gamma)$, giving

$$
H(\gamma g\kappa)
=
\rho(\gamma)\left(
\sum^{\mathrm{fin}}_{y\in G/K} f(y.out)\bullet \phi(g\,y.out)
\right)
=
\rho(\gamma)(H(g)).
$$

Thus $H$ satisfies the defining condition of `Formalism.UG.AMF k Γ K ρ`.

---

## D6. `Formalism.UG.P.hecke_act_mul` (theorem)

This theorem has no explicit parameters. Its type is the closed proposition `Formalism.UG.HeckeActMul`. Unfolded, it states:

For every group $G$ with underlying type in `Type`, every pair of subgroups $\Gamma,K\le G$, every commutative ring $k$ in `Type`, every $k$-module $W$ in `Type` with additive commutative group structure, every representation $\rho$ of $\Gamma$ on $W$, if $K$ is commensurated, then for every

$$
f_1,f_2\in \text{Formalism.UG.Hecke k K}
$$

and every

$$
\phi\in \text{Formalism.UG.AMF k Γ K ρ},
$$

one has

$$
\text{Formalism.UG.hAct K (Formalism.UG.conv K f₁ f₂) φ}
=
\text{Formalism.UG.hAct K f₁ (Formalism.UG.hAct K f₂ φ)}
$$

as functions $G\to W$.

Here `Formalism.UG.conv K f₁ f₂` is the convolution

$$
(\text{Formalism.UG.conv K f₁ f₂})(g)
=
\sum^{\mathrm{fin}}_{x\in G/K} f_1(x.out)\,f_2(x.out^{-1}g),
$$

and

$$
(\text{Formalism.UG.hAct K f φ})(g)
=
\sum^{\mathrm{fin}}_{x\in G/K} f(x.out)\bullet \phi(g\,x.out).
$$

Proof: Fix $g\in G$. The goal is to prove equality of the two values at $g$. Let $f_1,f_2$ have the bi-invariance and finite double-coset support given by membership in `Formalism.UG.Hecke k K`. By D3, the quotient support sets

$$
\{x\in G/K\mid f_1(x.out)\neq 0\},
\qquad
\{x\in G/K\mid f_2(x.out)\neq 0\}
$$

are finite.

First, rewrite the right-hand side. For each $y\in G/K$, apply D2 to $a=y.out$ and to the function

$$
h\mapsto f_2(y.out^{-1}h)\bullet \phi(g h).
$$

The hypothesis of D2 holds: the factor $f_2(y.out^{-1}h)$ is invariant under right multiplication by $K$ by bi-invariance of $f_2$, and $\phi(g h)$ is invariant under right multiplication by $K$ by D4. Hence

$$
\sum^{\mathrm{fin}}_{z\in G/K} f_2(z.out)\bullet \phi(g\,y.out\,z.out)
=
\sum^{\mathrm{fin}}_{x\in G/K}
f_2(y.out^{-1}x.out)\bullet \phi(g\,x.out).
$$

Therefore the right-hand side at $g$ becomes

$$
R(g)
=
\sum^{\mathrm{fin}}_{y\in G/K}
f_1(y.out)\bullet
\left(
\sum^{\mathrm{fin}}_{x\in G/K}
f_2(y.out^{-1}x.out)\bullet \phi(g\,x.out)
\right).
$$

The left-hand side at $g$ is

$$
L(g)
=
\sum^{\mathrm{fin}}_{x\in G/K}
\left(
\sum^{\mathrm{fin}}_{y\in G/K}
f_1(y.out)\,f_2(y.out^{-1}x.out)
\right)
\bullet \phi(g\,x.out).
$$

Now the finite-support hypotheses are used to replace the outer finite sums by finite sums over finite sets. Let

$$
A=\{y\in G/K\mid f_1(y.out)\neq 0\},
$$

which is finite. For each $y$, the set

$$
B_y=\{x\in G/K\mid f_2(y.out^{-1}x.out)\neq 0\}
$$

is finite; this is the private auxiliary finite-left-translate fact used in the source, proved by pulling back the finite support of $f_2$ along the permutation $x\mapsto a\cdot x$ and using D1 and bi-invariance. Let

$$
X=\bigcup_{y\in A} B_y,
$$

which is finite.

For fixed $x$, the sum over $y$ of $f_1(y.out)f_2(y.out^{-1}x.out)$ has support contained in $A$. For fixed $x$, the outer summand in $L(g)$ can be nonzero only if some product $f_1(y.out)f_2(y.out^{-1}x.out)$ is nonzero; then $y\in A$ and $x\in B_y\subseteq X$. Thus

$$
L(g)
=
\sum_{x\in X}
\left(
\sum_{y\in A} f_1(y.out)f_2(y.out^{-1}x.out)
\right)
\bullet \phi(g\,x.out).
$$

Similarly, in $R(g)$, the outer sum over $y$ is supported in $A$, and for each $y\in A$, the inner sum over $x$ is supported in $X$. Hence

$$
R(g)
=
\sum_{y\in A}
f_1(y.out)\bullet
\left(
\sum_{x\in X}
f_2(y.out^{-1}x.out)\bullet \phi(g\,x.out)
\right).
$$

Finally, expand scalar multiplication over the finite sums and use associativity of scalar multiplication:

$$
L(g)
=
\sum_{x\in X}\sum_{y\in A}
f_1(y.out)\bullet
\bigl(f_2(y.out^{-1}x.out)\bullet \phi(g\,x.out)\bigr),
$$

while

$$
R(g)
=
\sum_{y\in A}\sum_{x\in X}
f_1(y.out)\bullet
\bigl(f_2(y.out^{-1}x.out)\bullet \phi(g\,x.out)\bigr).
$$

The two finite double sums differ only by the order of summation, so they are equal by commutativity of finite sums. Since $g$ was arbitrary, the two functions are equal.
