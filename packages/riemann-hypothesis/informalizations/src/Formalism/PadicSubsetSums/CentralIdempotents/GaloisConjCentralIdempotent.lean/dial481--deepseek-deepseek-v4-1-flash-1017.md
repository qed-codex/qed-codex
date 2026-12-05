---
module: "src/Formalism/PadicSubsetSums/CentralIdempotents/GaloisConjCentralIdempotent.lean"
declarations: ["Formalism.IrreducibleCountingLemmas.TYPES.twoBlock", "Formalism.IrreducibleCountingLemmas.TYPES.EpsIdem", "Formalism.IrreducibleCountingLemmas.TYPES.zIdem_coeff"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6758bfa1f847be3bf5941e9498433ed1d3111e44961bcb4d734a2c89211292be", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 40, "undecided": 15, "verified": 3, "wrong": 22}
---

# Setting

The module is noncomputable and lies in the namespace `Formalism.IrreducibleCountingLemmas.TYPES`. It uses polynomial and category-theory notation. Throughout, $K$ is a type with the structure of a field, a finite type, and decidable equality. All types mentioned below are ordinary types in `Type`; no universe variables are introduced. The complex field is $\mathbb C$.

For a finite type $X$ with decidable equality, $\mathrm{GL}(X,K)$ denotes the group of invertible matrices indexed by $X$. A “representation” of a group means a finite-dimensional complex representation, i.e. an object of the reference type `FDRep ℂ`. For a natural number $n$, write $[n]$ for the standard finite type of cardinality $n$. For a map $b:[n]\to[s]$ and $c\in[s]$, write $I_c(b)$ for the subtype of indices $i\in[n]$ with $b(i)=c$. Thus $\mathrm{GL}(I_c(b),K)$ is the corresponding Levi block.

We use the following reference objects and predicates without redefining them: `Simple`, `IsCuspidal K`, `IsConstituent`, `IsIrrRep`, `Intw`, `hcRep`, `hcSpace`, `unip`, `unitri`, `psiU`, `zIdem`, `rootsBar`, `LabelConv`, `HasCuspLabel`, and `CuspParam`. We abbreviate

$$
\mathrm{HC}(b,\lambda)=\mathrm{hcRep}(K,b,\lambda),\qquad
\mathrm{HCSpace}(b,\lambda)=\mathrm{hcSpace}(K,b,\lambda),
$$

and $q(K)=\operatorname{card}(K)$. We write $K[X]$ for the polynomial ring.

---

## D1. `Formalism.IrreducibleCountingLemmas.TYPES.glEquiv`

For an explicit field $K$ with finiteness and decidable equality, implicit finite decidable types $\iota,\kappa$, and an explicit equivalence $e:\iota\simeq\kappa$, this defines a multiplicative equivalence

$$
\mathrm{GL}(\iota,K)\simeq^\ast \mathrm{GL}(\kappa,K).
$$

It is obtained by taking units of the matrix-reindexing algebra equivalence induced by $e$. Explicit parameters: $K$ and $e$. Implicit: $\iota,\kappa$ and the finiteness/decidable-equality assumptions.

## D2. `Formalism.IrreducibleCountingLemmas.TYPES.transp`

Here $K$ is implicit. For an explicit equivalence $e:\iota\simeq\kappa$ between implicit finite decidable index types and an explicit representation $\tau$ of $\mathrm{GL}(\iota,K)$, this defines a representation of $\mathrm{GL}(\kappa,K)$. Its action is obtained by precomposing $\tau$ with the inverse of the multiplicative equivalence `glEquiv K e`: an element $g$ of $\mathrm{GL}(\kappa,K)$ acts as $\tau$ does at $(glEquiv_K(e))^{-1}(g)$. Explicit parameters: $e$ and $\tau$.

## D3. `Formalism.IrreducibleCountingLemmas.TYPES.SupportExists`

For explicit $K$, this proposition says: for every natural number $n$ and every simple representation $\tau$ of $\mathrm{GL}([n],K)$, there exist a natural number $s$, a surjective map $b:[n]\to[s]$, and a family $\lambda$ assigning to each $c\in[s]$ a simple cuspidal representation of $\mathrm{GL}(I_c(b),K)$, such that $\tau$ is a constituent of $\mathrm{HC}(b,\lambda)$. Explicit parameter: $K$.

## D4. `Formalism.IrreducibleCountingLemmas.TYPES.LabelMap`

This is a structure depending on explicit $K$ and an explicit label convention $C$ of $K$. Its fields, in order, are:

1. `lab`: for every $d$, a function from representations of $\mathrm{GL}([d],K)$ to $K[X]$.
2. `lab_iso`: if two representations $\tau,\tau'$ of $\mathrm{GL}([d],K)$ are isomorphic, then their labels are equal.
3. `lab_spec`: if $d\ge 1$ and $\tau$ is simple and cuspidal, then the label of $\tau$ is monic, irreducible, not equal to $X$, and has natural degree $d$.
4. `lab_inj`: if $d\ge 1$, $\tau,\tau'$ are simple and cuspidal, and their labels are equal, then $\tau$ and $\tau'$ are isomorphic.
5. `lab_one`: for a representation $\tau$ of $\mathrm{GL}([1],K)$ and $x\in K$, suppose $\tau$ is simple, $x\ne 0$, and for every $\gamma\in \mathrm{GL}([1],K)$ and $m\in\mathbb N$, the equality
   

$$
C.\mathrm{gen}(1)^m
   =
   \mathrm{algebraMap}_K^{\overline K}(\det\gamma)
$$

   implies
   

$$
\operatorname{trace}_{\mathbb C}\tau(\tau(\gamma))
   =
   \bigl(C.\iota(\mathrm{algebraMap}_K^{\overline K}(x))\bigr)^m .
$$

   Then the label of $\tau$ at $d=1$ is $X-C(x)$, where $C(x)$ is the constant polynomial $x$.

Explicit parameters: $K$ and $C$.

## D5. `Formalism.IrreducibleCountingLemmas.TYPES.LabelMapEquivariant`

Here $K$ and $C$ are implicit, and $O$ is an explicit label map. The proposition has two parts.

First, for every $d$, every ring automorphism $\alpha:\mathbb C\to\mathbb C$, and every $a\in\mathbb N$, assume that every complex root of unity $\zeta$ satisfying

$$
\zeta^{\prod_{e=1}^{d}(q(K)^e-1)}=1
$$

also satisfies $\alpha(\zeta)=\zeta^a$. Then for any simple cuspidal representations $\tau,\tau'$ of $\mathrm{GL}([d],K)$ with $d\ge 1$, if

$$
\operatorname{trace}_{\mathbb C}\tau'(\tau'(\gamma))
=
\alpha\bigl(\operatorname{trace}_{\mathbb C}\tau(\tau(\gamma))\bigr)
$$

for every $\gamma$, then

$$
\mathrm{rootsBar}_K(O.\mathrm{lab}(d,\tau'))
=
\mathrm{map}_{x\mapsto x^a}\bigl(\mathrm{rootsBar}_K(O.\mathrm{lab}(d,\tau))\bigr).
$$

Second, for every $d$ and simple cuspidal $\tau,\tau'$ of $\mathrm{GL}([d],K)$ with $d\ge 1$, if

$$
\operatorname{trace}_{\mathbb C}\tau'(\tau'(\gamma))
=
\operatorname{trace}_{\mathbb C}\tau(\tau(\gamma^{-1}))
$$

for every $\gamma$, then

$$
\mathrm{rootsBar}_K(O.\mathrm{lab}(d,\tau'))
=
\mathrm{map}_{x\mapsto x^{-1}}\bigl(\mathrm{rootsBar}_K(O.\mathrm{lab}(d,\tau))\bigr).
$$

Explicit parameter: $O$.

## D6. `Formalism.IrreducibleCountingLemmas.TYPES.LabelMapExists`

For explicit $K$, this says that for every label convention $C$ there exists a label map for $C$. Equivalently, the type of label maps for $C$ is nonempty for every $C$. Explicit parameter: $K$.

## D7. `Formalism.IrreducibleCountingLemmas.TYPES.labO`

Here $K$ and $C$ are implicit, $O$ is an explicit label map, $\kappa$ is an implicit finite decidable type, and $\sigma$ is an explicit representation of $\mathrm{GL}(\kappa,K)$. The definition assigns to $\sigma$ the polynomial

$$
O.\mathrm{lab}\bigl(\operatorname{card}(\kappa),\ 
   \mathrm{transp}(\mathrm{Fintype.equivFin}(\kappa),\sigma)\bigr),
$$

where $\mathrm{Fintype.equivFin}(\kappa):\kappa\simeq[\operatorname{card}\kappa]$ is the canonical equivalence to the standard finite type. Explicit parameters: $O$ and $\sigma$.

## D8. `Formalism.IrreducibleCountingLemmas.TYPES.HasLabelO`

Here $K,C$ are implicit, $O$ is explicit, $\iota$ is implicit finite decidable, $\tau$ is an explicit representation of $\mathrm{GL}(\iota,K)$, and $f\in K[X]$ is explicit. The predicate says that there exist $s$, a surjective map $b:\iota\to[s]$, and a family $\lambda$ assigning to each $c\in[s]$ a simple cuspidal representation of $\mathrm{GL}(I_c(b),K)$, such that $\tau$ is a constituent of $\mathrm{HC}(b,\lambda)$ and

$$
f=\prod_{c\in[s]}\mathrm{labO}(O,\lambda(c)).
$$

Explicit parameters: $O,\tau,f$.

## D9. `Formalism.IrreducibleCountingLemmas.TYPES.CuspParamO`

For explicit $O$, the proposition states that for every $d\ge 1$:

1. For every monic irreducible $P\in K[X]$ with $P\ne X$ and $\deg(P)=d$, there exists a simple cuspidal representation $\tau$ of $\mathrm{GL}([d],K)$ with $O.\mathrm{lab}(d,\tau)=P$.
2. For every simple cuspidal representation $\tau$ of $\mathrm{GL}([d],K)$,
   

$$
\dim_{\mathbb C}\tau
   =
   \prod_{i=1}^{d-1}\bigl(q(K)^i-1\bigr)
$$

   as an identity in $\mathbb Z$. Explicit parameter: $O$.

## D10. `Formalism.IrreducibleCountingLemmas.TYPES.HCLabelO`

For explicit $O$, this says: for every $n\ge 1$ and every simple representation $\tau$ of $\mathrm{GL}([n],K)$, there exists $f\in K[X]$ with `HasLabelO O τ f`; moreover, if $f$ and $f'$ both label $\tau$, then $f=f'$. Explicit parameter: $O$.

## D11. `Formalism.IrreducibleCountingLemmas.TYPES.LabelSurjO`

For explicit $O$, this says: for every $n\ge 1$ and every monic polynomial $f\in K[X]$ with $\deg(f)=n$ and nonzero constant coefficient, there exists a simple representation $\tau$ of $\mathrm{GL}([n],K)$ such that `HasLabelO O τ f`. Explicit parameter: $O$.

## D12. `Formalism.IrreducibleCountingLemmas.TYPES.SqfreeO`

For explicit $O$, this proposition has two parts.

First, for every $n,s$, every surjective $b:[n]\to[s]$, and every family $\lambda$ of simple cuspidal representations of the blocks $\mathrm{GL}(I_c(b),K)$, if the map $c\mapsto \mathrm{labO}(O,\lambda(c))$ is injective, then $\mathrm{HC}(b,\lambda)$ is irreducible, and

$$
\bigl(\dim_{\mathbb C}\mathrm{HCSpace}(b,\lambda)\bigr)
\prod_{c\in[s]}\bigl(q(K)^{\operatorname{card}I_c(b)}-1\bigr)
=
\prod_{i=1}^{n}\bigl(q(K)^i-1\bigr)
$$

as an identity in $\mathbb Z$.

Second, for every $n$, every squarefree $f\in K[X]$, and simple representations $\tau,\tau'$ of $\mathrm{GL}([n],K)$, if both $\tau$ and $\tau'$ have label $f$ in the sense of `HasLabelO O`, then $\tau$ and $\tau'$ are isomorphic. Explicit parameter: $O$.

## D13. `Formalism.IrreducibleCountingLemmas.TYPES.MackeyPermO`

For explicit $O$, this says: for every $n,s$, every surjective $b:[n]\to[s]$, and every family $\lambda$ of simple cuspidal representations of the blocks,

$$
\dim_{\mathbb C}\mathrm{Intw}(\mathrm{HC}(b,\lambda),\mathrm{HC}(b,\lambda))
=
\operatorname{card}\Bigl\{\pi\in\mathrm{Perm}([s])
\ \Bigm|\ 
\forall c\in[s],\ 
\mathrm{labO}(O,\lambda(\pi(c)))=\mathrm{labO}(O,\lambda(c))
\Bigr\}.
$$

Explicit parameter: $O$.

## D14. `Formalism.IrreducibleCountingLemmas.TYPES.DisjointMultO`

For explicit $O$, this says: let $n$, a surjective $b:[n]\to[2]$, families $\tau,\sigma$ of representations of the two blocks, and $f,f':[2]\to K[X]$ be given. Suppose that for each $c\in[2]$, both $\tau(c)$ and $\sigma(c)$ are simple, and `HasLabelO O (τ c) (f c)` and `HasLabelO O (σ c) (f' c)` hold. Suppose also that $f(0)$ is coprime to $f'(1)$ and $f(1)$ is coprime to $f'(0)$. Then

$$
\dim_{\mathbb C}\mathrm{Intw}(\mathrm{HC}(b,\tau),\mathrm{HC}(b,\sigma))
=
\dim_{\mathbb C}\mathrm{Intw}(\tau(0),\sigma(0))
\cdot
\dim_{\mathbb C}\mathrm{Intw}(\tau(1),\sigma(1)).
$$

Explicit parameter: $O$.

## D15. `Formalism.IrreducibleCountingLemmas.TYPES.LabelMulO`

For explicit $O$, this says: let $n,s$, a surjective $b:[n]\to[s]$, a family $\tau$ of representations of the blocks, a family $f:[s]\to K[X]$, and a representation $\sigma$ of $\mathrm{GL}([n],K)$ be given. Suppose every $\tau(c)$ is simple and has label $f(c)$ in the sense of `HasLabelO O`. Suppose $\sigma$ is simple and is a constituent of $\mathrm{HC}(b,\tau)$. Then $\sigma$ has label

$$
\prod_{c\in[s]}f(c)
$$

in the sense of `HasLabelO O`. Explicit parameter: $O$.

## D16. `Formalism.IrreducibleCountingLemmas.TYPES.GaloisLabelO`

For explicit $O$, this is an implication. Assume `LabelMapEquivariant O`. Then for every $n$, every ring automorphism $\alpha$ of $\mathbb C$, and every $a\in\mathbb N$, suppose that every complex root of unity $\zeta$ satisfying

$$
\zeta^{\prod_{d=1}^{n}(q(K)^d-1)}=1
$$

also satisfies $\alpha(\zeta)=\zeta^a$. Then for every simple representation $\tau$ of $\mathrm{GL}([n],K)$, every $f$ with `HasLabelO O τ f`, and every monic $f'\in K[X]$ satisfying

$$
\mathrm{rootsBar}_K(f')
=
\mathrm{map}_{x\mapsto x^a}\bigl(\mathrm{rootsBar}_K(f)\bigr),
$$

there exists a simple representation $\tau'$ of $\mathrm{GL}([n],K)$ such that `HasLabelO O τ' f'`, and for every $\gamma$,

$$
\operatorname{trace}_{\mathbb C}\tau'(\tau'(\gamma))
=
\alpha\bigl(\operatorname{trace}_{\mathbb C}\tau(\tau(\gamma))\bigr),
$$

and

$$
\alpha\bigl((\mathrm{zIdem}\,\tau).\mathrm{coeff}(\gamma)\bigr)
=
(\mathrm{zIdem}\,\tau').\mathrm{coeff}(\gamma).
$$

Explicit parameter: $O$.

## D17. `Formalism.IrreducibleCountingLemmas.TYPES.DualLabelO`

For explicit $O$, assume `LabelMapEquivariant O`. Then for every $n$, every simple representation $\tau$ of $\mathrm{GL}([n],K)$, every $f$ with `HasLabelO O τ f`, and every monic $f'\in K[X]$ satisfying

$$
\mathrm{rootsBar}_K(f')
=
\mathrm{map}_{x\mapsto x^{-1}}\bigl(\mathrm{rootsBar}_K(f)\bigr),
$$

there exists a simple representation $\tau'$ of $\mathrm{GL}([n],K)$ such that `HasLabelO O τ' f'` and, for every $\gamma$,

$$
\operatorname{trace}_{\mathbb C}\tau'(\tau'(\gamma))
=
\operatorname{trace}_{\mathbb C}\tau(\tau(\gamma^{-1})).
$$

Explicit parameter: $O$.

## D18. `Formalism.IrreducibleCountingLemmas.TYPES.blockDiagHom`

For explicit $K$ and explicit finite decidable types $\alpha,\beta$, this defines a monoid homomorphism

$$
\mathrm{Matrix}(\alpha,\alpha,K)\times\mathrm{Matrix}(\beta,\beta,K)
\longrightarrow
\mathrm{Matrix}(\alpha\oplus\beta,\alpha\oplus\beta,K)
$$

sending a pair $(A,B)$ to the block diagonal matrix with blocks $A$ and $B$ and zero off-diagonal blocks. It preserves multiplication and identity. Explicit parameters: $K,\alpha,\beta$.

## D19. `Formalism.IrreducibleCountingLemmas.TYPES.leviEmb`

For explicit $K$, an implicit finite decidable type $\iota$, and an explicit predicate $p:\iota\to\mathrm{Prop}$ with a decidable instance, this defines a monoid homomorphism

$$
\mathrm{GL}(\{i\mid p(i)\},K)\times
\mathrm{GL}(\{i\mid \neg p(i)\},K)
\longrightarrow
\mathrm{GL}(\iota,K).
$$

A pair of invertible matrices on the two complementary subtypes is sent to their block diagonal matrix on the disjoint sum, and then reindexed along the canonical equivalence between that sum and $\iota$. Explicit parameters: $K$ and $p$.

## D20. `Formalism.IrreducibleCountingLemmas.TYPES.twoBlock`

For explicit $n,a\in\mathbb N$, this defines the function $[n]\to[2]$ that sends $i$ to $0$ if $i<a$ and to $1$ otherwise. Explicit parameters: $n,a$.

## D21. `Formalism.IrreducibleCountingLemmas.TYPES.Arr`

This is a structure with implicit $n,s$, explicit $b:[n]\to[s]$, explicit type $\iota_0$, and explicit finite set $B\subseteq[s]$. Its fields, in order, are:

1. $t\in\mathbb N$.
2. A map $bb:\iota_0\to[t]$.
3. A proof that $bb$ is surjective.
4. An equivalence $\sigma:[t]\simeq B$, where $B$ is regarded as a subtype of $[s]$.
5. For every $c\in[t]$, an equivalence
   

$$
\{i\in\iota_0\mid bb(i)=c\}
   \simeq
   \{i\in[n]\mid b(i)=(\sigma(c))_1\}.
$$

Explicit parameters: $b,\iota_0,B$.

## D22. `Formalism.IrreducibleCountingLemmas.TYPES.arrRep`

Here $K$ is implicit. Given implicit $n,s,b,\iota_0,B$, an explicit arrangement $A$, and an explicit family $\lambda$ of representations of the blocks $\mathrm{GL}(I_c(b),K)$, this defines the representation

$$
\mathrm{HC}\Bigl(
A.bb,\ 
c\mapsto
\mathrm{transp}\bigl((A.e(c))^{-1},\lambda(A.\sigma(c))\bigr)
\Bigr).
$$

It is a representation of $\mathrm{GL}(\iota_0,K)$ on the corresponding Harish-Chandra induced space, with each block representation transported along the equivalence supplied by the arrangement. Explicit parameters: $A$ and $\lambda$.

## D23. `Formalism.IrreducibleCountingLemmas.TYPES.jacHom`

Here $K$ is implicit. Let $n,s$, an explicit $b:[n]\to[s]$, an explicit family $\lambda$, an explicit $a\in\mathbb N$, and explicit representations $\sigma_1$ of $\mathrm{GL}(\{i\in[n]\mid i<a\},K)$ and $\sigma_2$ of $\mathrm{GL}(\{i\in[n]\mid \neg(i<a)\},K)$ be given. This defines a complex submodule of

$$
\operatorname{Hom}_{\mathbb C}\bigl(\sigma_1\otimes\sigma_2,\ \mathrm{HCSpace}(b,\lambda)\bigr).
$$

A linear map $\varphi$ belongs to the submodule if:

1. For every $m_1\in\mathrm{GL}(\{i\mid i<a\},K)$ and $m_2\in\mathrm{GL}(\{i\mid \neg(i<a)\},K)$,
   

$$
\varphi\circ(\sigma_1(m_1)\otimes\sigma_2(m_2))
   =
   \mathrm{HC}(b,\lambda)\bigl(\mathrm{leviEmb}_K(i\mapsto i<a)(m_1,m_2)\bigr)\circ\varphi.
$$

2. For every $x$ in the tensor product and every $u\in\mathrm{unip}(K,\mathrm{twoBlock}(n,a))$,
   

$$
\mathrm{HC}(b,\lambda)(u)(\varphi(x))=\varphi(x).
$$

The submodule is closed under addition, zero, and scalar multiplication by linearity of composition and of the representation maps. Explicit parameters: $b,\lambda,a,\sigma_1,\sigma_2$.

## D24. `Formalism.IrreducibleCountingLemmas.TYPES.JacquetPSH`

Here $K$ is implicit. The proposition says: for every $n,s$, every $b:[n]\to[s]$, every family $\lambda$ of simple cuspidal representations of the blocks, and every $a$ with $0<a<n$, if $b$ is surjective and every $\lambda(c)$ is simple and cuspidal, then there exist assignments $A_1,A_2$ as follows. For every finite set $B\subseteq[s]$ satisfying

$$
\sum_{c\in B}\operatorname{card}I_c(b)=a,
$$

$A_1(B)$ is an arrangement for $b$ on the upper subtype $\{i\in[n]\mid i<a\}$ with block set $B$, and $A_2(B)$ is an arrangement for $b$ on the lower subtype $\{i\in[n]\mid \neg(i<a)\}$ with block set the complement $B^c$. For every simple representation $\sigma_1$ of the first general linear group and every simple representation $\sigma_2$ of the second,

$$
\dim_{\mathbb C}\mathrm{jacHom}(b,\lambda,a,\sigma_1,\sigma_2)
=
\sum_B
\dim_{\mathbb C}\mathrm{Intw}\bigl(\sigma_1,\mathrm{arrRep}(A_1(B),\lambda)\bigr)
\cdot
\dim_{\mathbb C}\mathrm{Intw}\bigl(\sigma_2,\mathrm{arrRep}(A_2(B),\lambda)\bigr),
$$

where the sum is over the finite sets $B$ satisfying the displayed cardinality condition.

## D25. `Formalism.IrreducibleCountingLemmas.TYPES.epsU`

For explicit $K$, explicit $n\in\mathbb N$, and an explicit additive character $\psi_0:K\to\mathbb C$, this defines an element of the complex monoid algebra of $\mathrm{GL}([n],K)$:

$$
\sum_{u\in \mathrm{unitri}(K,n)}
\mathrm{single}_u\left(
\frac{1}{\operatorname{card}\mathrm{unitri}(K,n)}
\cdot
\bigl(\mathrm{psiU}(\psi_0,u)\bigr)^{-1}
\right).
$$

The sum is over the finite set of unitriangular matrices in $\mathrm{GL}([n],K)$. Explicit parameters: $K,n,\psi_0$.

## D26. `Formalism.IrreducibleCountingLemmas.TYPES.wtU`

Here $K$ and $n$ are implicit, while $\psi_0$ and a representation $\tau$ of $\mathrm{GL}([n],K)$ are explicit. The definition is the complex number

$$
\frac{\operatorname{coeff}_{1}\bigl(\mathrm{epsU}(K,n,\psi_0)\cdot \mathrm{zIdem}(\tau)\bigr)}
{\operatorname{coeff}_{1}\bigl(\mathrm{epsU}(K,n,\psi_0)\bigr)},
$$

where $\operatorname{coeff}_1$ means the coefficient of the identity element in the monoid algebra. Explicit parameters: $\psi_0$ and $\tau$.

## D27. `Formalism.IrreducibleCountingLemmas.TYPES.TypeWeightHC`

Here $K$ is implicit. The proposition says: for every $n,s$, every $b:[n]\to[s]$, every family $\lambda$ of representations of the blocks, every additive character $\psi_0$, and every representation $\tau$ of $\mathrm{GL}([n],K)$, assume the following. The map $b$ is surjective, every $\lambda(c)$ is simple and cuspidal, and the block representations are pairwise non-isomorphic after transport: for all $c,c'$ and every equivalence $e:I_c(b)\simeq I_{c'}(b)$, if $\mathrm{transp}(e,\lambda(c))$ is isomorphic to $\lambda(c')$, then $c=c'$. Also assume $\psi_0\ne 1$, $\tau$ is simple, and $\tau$ is a constituent of $\mathrm{HC}(b,\lambda)$. Then

$$
\mathrm{wtU}(\psi_0,\tau)
=
\prod_{c\in[s]}
\left(
(q(K):\mathbb C)^{\operatorname{card}I_c(b)}-1
\right)^{-1}.
$$

## D28. `Formalism.IrreducibleCountingLemmas.TYPES.TypeWeightO`

Here $K,C$ are implicit and $O$ is explicit. The proposition says: for every $n$, every additive character $\psi_0$, every representation $\tau$ of $\mathrm{GL}([n],K)$, and every $f\in K[X]$, if $\psi_0\ne 1$, $\tau$ is simple, $f$ is squarefree, and `HasLabelO O τ f`, then

$$
\mathrm{wtU}(\psi_0,\tau)
=
\prod_{P\in \mathrm{normalizedFactors}(f)}
\left(
(q(K):\mathbb C)^{\deg(P)}-1
\right)^{-1},
$$

where the product is over the multiset of normalized irreducible factors of $f$. Explicit parameter: $O$.

## D29. `Formalism.IrreducibleCountingLemmas.TYPES.EpsIdem`

This proposition has no $K$ parameter. It says: for every finite group $\Gamma$, every finite subgroup $J$ of $\Gamma$, and every multiplicative character $\chi:J\to\mathbb C^\times$, the element

$$
e=\sum_{u\in J}\mathrm{single}_{u}
\left(
\frac{1}{\operatorname{card}J}
\cdot
\chi(u)^{-1}
\right)
$$

of the complex monoid algebra of $\Gamma$ is idempotent, i.e. $e\cdot e=e$. Here $u$ is regarded as an element of $\Gamma$.

## D30. `Formalism.IrreducibleCountingLemmas.TYPES.ZIdemSelfAdj`

This proposition has no $K$ parameter. It says: for every finite group $\Gamma$, every finite-dimensional complex representation $\tau$ of $\Gamma$, and every $\gamma\in\Gamma$,

$$
\overline{(\mathrm{zIdem}\,\tau).\mathrm{coeff}(\gamma)}
=
(\mathrm{zIdem}\,\tau).\mathrm{coeff}(\gamma^{-1}),
$$

where the bar is complex conjugation.

## D31. `Formalism.IrreducibleCountingLemmas.TYPES.ZIdemOccurs`

This proposition has no $K$ parameter. It says: for every finite group $\Gamma$, every finite-dimensional complex representation $\tau$ of $\Gamma$, every finite-dimensional complex vector space $V$, and every representation $\rho$ of $\Gamma$ on $V$, if $\tau$ is simple, then the following are equivalent:

1. There exists $v\in V$ such that the action of the central idempotent $\mathrm{zIdem}(\tau)$ on $v$ under $\rho$ is nonzero.
2. $\tau$ is a constituent of $\rho$ in the sense of `IsConstituent`.

## D32. `Formalism.IrreducibleCountingLemmas.TYPES.bcRepr`

Here $\Gamma$ is an implicit group. Let $\sigma:\mathbb C\to\mathbb C$ be an explicit ring automorphism, let $V$ be an implicit finite-dimensional complex vector space, and let $\rho$ be an explicit representation of $\Gamma$ on $V$. The definition produces a representation of $\Gamma$ on the coordinate space

$$
[\dim_{\mathbb C}V]\to\mathbb C.
$$

For each group element, it takes the matrix of the original linear map in a chosen finite basis, applies $\sigma$ entrywise to that matrix, and converts the resulting matrix back to a linear map. Explicit parameters: $\sigma$ and $\rho$.

## D33. `Formalism.IrreducibleCountingLemmas.TYPES.bc`

Here $\Gamma$ is implicit. For an explicit ring automorphism $\sigma$ of $\mathbb C$ and an explicit representation $\tau$ of $\Gamma$, this defines the base-changed representation $\mathrm{bc}(\sigma,\tau)$. Its underlying representation is `bcRepr σ τ.ρ`, so its underlying vector space is $[\dim_{\mathbb C}\tau]\to\mathbb C$. Explicit parameters: $\sigma$ and $\tau$.

## D34. `Formalism.IrreducibleCountingLemmas.TYPES.trace_bcRepr`

Here $\Gamma$ is implicit. For an explicit $\sigma$, an implicit finite-dimensional representation $\rho$ of $\Gamma$ on $V$, and an explicit $\gamma\in\Gamma$, the theorem states

$$
\operatorname{trace}_{\mathbb C}\bigl(\mathrm{bcRepr}(\sigma,\rho)(\gamma)\bigr)
=
\sigma\bigl(\operatorname{trace}_{\mathbb C}(\rho(\gamma))\bigr),
$$

where the trace on the left is taken on the coordinate space $[\dim V]\to\mathbb C$.

Proof: the definitional identity expresses the base-changed operator as the linear map attached to the entrywise $\sigma$-image of the matrix of $\rho(\gamma)$ in a chosen basis. The proof rewrites the trace as a matrix trace in the standard basis and in the chosen basis, converts between the matrix and linear-map descriptions, and then simplifies the matrix trace as a sum of diagonal entries, using that $\sigma$ preserves sums. Explicit parameters: $\sigma,\rho,\gamma$.

## D35. `Formalism.IrreducibleCountingLemmas.TYPES.finrank_bc`

Here $\Gamma$ is implicit. For an explicit $\sigma$ and an explicit representation $\tau$ of $\Gamma$, the theorem states

$$
\dim_{\mathbb C}\mathrm{bc}(\sigma,\tau)=\dim_{\mathbb C}\tau.
$$

The proof is immediate because the underlying space of the base change is the coordinate space $[\dim_{\mathbb C}\tau]\to\mathbb C$, whose complex dimension is $\dim_{\mathbb C}\tau$. Explicit parameters: $\sigma,\tau$.

## D36. `Formalism.IrreducibleCountingLemmas.TYPES.zIdem_coeff`

Here $\Gamma$ is an implicit finite group. For an explicit representation $\tau$ of $\Gamma$ and an explicit $\gamma\in\Gamma$, the theorem states

$$
(\mathrm{zIdem}\,\tau).\mathrm{coeff}(\gamma)
=
\frac{\dim_{\mathbb C}\tau}{\operatorname{card}\Gamma}
\cdot
\operatorname{trace}_{\mathbb C}\tau(\tau(\gamma^{-1})).
$$

Proof: use classical logic, unfold the definition of `zIdem`, and simplify the coefficient of a finite sum of single terms in the monoid algebra. The only surviving term is the one indexed by $\gamma$, and its coefficient is exactly the displayed expression. The proof uses the standard coefficient simplification lemmas for finite sums and single-term monoid-algebra elements. Explicit parameters: $\tau,\gamma$.

## D37. `Formalism.IrreducibleCountingLemmas.TYPES.BcHCSupport`

For explicit $K$, this proposition has four parts.

1. For every ring automorphism $\sigma$ of $\mathbb C$, every finite decidable type $\iota$, every $s$, every $b:\iota\to[s]$, and every family $\lambda$ of representations of the blocks, there exists a bijective complex-linear map
   

$$
\varphi\in
   \mathrm{Intw}\Bigl(
   \mathrm{bcRepr}\bigl(\sigma,\mathrm{HC}(b,\lambda)\bigr),
   \mathrm{HC}\bigl(b,c\mapsto \mathrm{bc}(\sigma,\lambda(c))\bigr)
   \Bigr).
$$

2. For every $\sigma$, every finite decidable $\iota$, and every representation $\tau$ of $\mathrm{GL}(\iota,K)$, if $\tau$ is simple, then $\mathrm{bc}(\sigma,\tau)$ is simple.
3. For every $\sigma$, every finite decidable $\iota$, and every representation $\tau$ of $\mathrm{GL}(\iota,K)$, if $\tau$ is cuspidal, then $\mathrm{bc}(\sigma,\tau)$ is cuspidal.
4. For every $\sigma$, every finite decidable $\iota$, every $s,b,\lambda$, and every representation $\tau$ of $\mathrm{GL}(\iota,K)$, if $\tau$ is a constituent of $\mathrm{HC}(b,\lambda)$, then $\mathrm{bc}(\sigma,\tau)$ is a constituent of $\mathrm{HC}(b,c\mapsto\mathrm{bc}(\sigma,\lambda(c)))$.

Explicit parameter: $K$.

## D38. `Formalism.IrreducibleCountingLemmas.TYPES.BcZIdem`

This proposition has no $K$ parameter. It says: for every finite group $\Gamma$, every ring automorphism $\sigma$ of $\mathbb C$, every finite-dimensional complex representation $\tau$ of $\Gamma$, and every $\gamma\in\Gamma$,

$$
\sigma\bigl((\mathrm{zIdem}\,\tau).\mathrm{coeff}(\gamma)\bigr)
=
(\mathrm{zIdem}\,(\mathrm{bc}(\sigma,\tau))).\mathrm{coeff}(\gamma).
$$

## D39. `Formalism.IrreducibleCountingLemmas.TYPES.galoisConjCentralIdempotent`

This theorem states exactly `BcZIdem`. It has no $K$ parameter.

Proof: fix a finite group $\Gamma$, a ring automorphism $\sigma$ of $\mathbb C$, a representation $\tau$, and $\gamma\in\Gamma$. First apply `trace_bcRepr` to $\sigma$, $\tau.\rho$, and $\gamma^{-1}$, obtaining

$$
\operatorname{trace}_{\mathbb C}\bigl(\mathrm{bc}(\sigma,\tau)
((\mathrm{bc}(\sigma,\tau))(\gamma^{-1}))\bigr)
=
\sigma\bigl(\operatorname{trace}_{\mathbb C}\tau(\tau(\gamma^{-1}))\bigr).
$$

Then rewrite both coefficients using `zIdem_coeff`, replace the dimension of the base-changed representation by the dimension of $\tau$ using `finrank_bc`, and replace the trace term by the previous equality. Finally use that $\sigma$ preserves multiplication, division, and natural-number casts, so it passes through the scalar expression for the coefficient. This proves the coefficient identity.

## D40. `Formalism.IrreducibleCountingLemmas.TYPES.LabelMapGreen`

For explicit $K$, this proposition says: for every label convention $C$, if `CuspParam K C` holds, then there exists a label map $O$ for $C$ such that `LabelMapEquivariant O` holds and, for every $d$, every representation $\tau$ of $\mathrm{GL}([d],K)$, if $d\ge 1$, $\tau$ is simple, and $\tau$ is cuspidal, then

$$
\mathrm{HasCuspLabel}\bigl(C,\tau,O.\mathrm{lab}(d,\tau)\bigr)
$$

holds. Explicit parameter: $K$.
