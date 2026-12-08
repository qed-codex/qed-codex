---
module: "src/Formalism/SatakeDualWeyl/StatementW.lean"
declarations: ["Formalism.UG.dwAct", "Formalism.UG.DwActMul", "Formalism.UG.DwStable", "Formalism.UG.WeylGLStable", "Formalism.UG.WeylGLStableLocal"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d358d19fc3a33ff3821c5b295559ba398fc7142de894f62750ece4acf060a9b6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 5, "verified": 5, "wrong": 0}
---

# Setting

The module is a `noncomputable` section, so all definitions below are noncomputable. It opens `MvPolynomial` and places every declaration in the namespace `Formalism.UG`; the full names are as listed in the headings.

Throughout, for a commutative ring $R$ and a type $S$, $R[X_s : s\in S]$ denotes the multivariate polynomial ring `MvPolynomial S R`. The notation `→ₐ[R]` denotes an $R$-algebra homomorphism. For a natural number $r$, `Fin r` is the finite type with $r$ elements, and `GL (Fin r) R` is the general linear group of invertible $r\times r$ matrices over $R$; elements of this group are implicitly viewed as matrices when used in matrix operations.

Every type parameter named `R` in these declarations is required to lie in `Type` (the small universe, i.e. `Type 0`), not in an arbitrary universe. The commutative-ring structure on `R` is an implicit instance parameter; in D6 there is also an implicit local-ring instance.

There are no theorem or instance declarations in this module. All ten declarations are definitions; D3–D10 define propositions rather than asserting proofs of them.

## D1. `Formalism.UG.dwAct`

For an explicit type $R$ in `Type`, an implicit commutative ring structure on $R$, explicit natural numbers $r,n$, and an explicit element $g\in \operatorname{GL}(\mathrm{Fin}\,r,R)$, this defines an $R$-algebra endomorphism

$$
\mathrm{dwAct}_{R,r,n}(g): R[X_{a,s}:a\in \mathrm{Fin}\,r,\ s\in \mathrm{Fin}\,n]
  \longrightarrow
  R[X_{a,s}:a\in \mathrm{Fin}\,r,\ s\in \mathrm{Fin}\,n].
$$

It is defined as the map `Formalism.GradedWeylDivisibility.rowAct R` applied to the inverse matrix $g^{-1}$, viewed as an $r\times r$ matrix over $R$. The parameter $n$ is passed explicitly to that referenced map.

## D2. `Formalism.UG.oneCol`

For an explicit type $R$ in `Type`, an implicit commutative ring structure on $R$, and an explicit natural number $r$, this defines an $R$-algebra homomorphism

$$
\mathrm{oneCol}_{R,r}:
  R[X_{a,b}:a\in \mathrm{Fin}\,r,\ b\in \mathrm{Fin}\,1]
  \longrightarrow
  R[X_a:a\in \mathrm{Fin}\,r].
$$

It is the variable-renaming map induced by the first projection

$$
\mathrm{Fin}\,r\times \mathrm{Fin}\,1 \to \mathrm{Fin}\,r,\qquad (a,b)\mapsto a.
$$

Equivalently, it sends the variable indexed by $(a,b)$ to the variable indexed by $a$.

## D3. `Formalism.UG.DwActMul`

This declaration has no parameters; it defines a closed proposition. The proposition states that for every type $R$ in `Type`, every implicit commutative ring structure on $R$, every $r,n\in\mathbb{N}$, and every $g,h\in \operatorname{GL}(\mathrm{Fin}\,r,R)$, the following two equalities of $R$-algebra endomorphisms of

$$
R[X_{a,s}:a\in \mathrm{Fin}\,r,\ s\in \mathrm{Fin}\,n]
$$

both hold:

$$
\mathrm{dwAct}_{R,r,n}(g h)
  =
  \mathrm{dwAct}_{R,r,n}(g)\circ \mathrm{dwAct}_{R,r,n}(h),
$$

and

$$
\mathrm{dwAct}_{R,r,n}(1)
  =
  \operatorname{id}_{R[X_{a,s}:a\in \mathrm{Fin}\,r,\ s\in \mathrm{Fin}\,n]}.
$$

Here $1$ is the identity element of $\operatorname{GL}(\mathrm{Fin}\,r,R)$, and the right-hand side of the second equality is the identity $R$-algebra endomorphism.

## D4. `Formalism.UG.DwStable`

This declaration has no parameters; it defines a closed proposition. The proposition states that for every type $R$ in `Type`, every implicit commutative ring structure on $R$, every $r,n\in\mathbb{N}$, every weight function $\nu:\mathrm{Fin}\,n\to\mathbb{N}$, and every $g\in \operatorname{GL}(\mathrm{Fin}\,r,R)$, the following stability property holds:

$$
\forall f\in R[X_{a,s}:a\in \mathrm{Fin}\,r,\ s\in \mathrm{Fin}\,n],
  \quad
  f\in \mathrm{dualWeyl}_{R,r,n}(\nu)
  \implies
  \mathrm{dwAct}_{R,r,n}(g)(f)\in \mathrm{dualWeyl}_{R,r,n}(\nu).
$$

Here $\mathrm{dualWeyl}_{R,r,n}(\nu)$ is the referenced submodule `Formalism.GradedWeylDivisibility.dualWeyl R r n ν`.

## D5. `Formalism.UG.WeylGLStable`

This declaration has no parameters; it defines a closed proposition. The proposition states that for every type $R$ in `Type`, every implicit commutative ring structure on $R$, every $r,n\in\mathbb{N}$, every explicit proof $h_n:n\le r$, every weight function $\nu:\mathrm{Fin}\,n\to\mathbb{N}$, and every $g\in \operatorname{GL}(\mathrm{Fin}\,r,R)$, the following stability property holds:

$$
\forall f\in R[X_{a,s}:a\in \mathrm{Fin}\,r,\ s\in \mathrm{Fin}\,n],
  \quad
  f\in \mathrm{weyl}_{R,r,n}(h_n,\nu)
  \implies
  \mathrm{dwAct}_{R,r,n}(g)(f)\in \mathrm{weyl}_{R,r,n}(h_n,\nu).
$$

Here $\mathrm{weyl}_{R,r,n}(h_n,\nu)$ is the referenced submodule `Formalism.GradedWeylDivisibility.weyl R r n hn ν`.

## D6. `Formalism.UG.WeylGLStableLocal`

This declaration has no parameters; it defines a closed proposition. It is the same statement as D5, except that the commutative ring $R$ is additionally assumed to be a local ring. Thus it states that for every type $R$ in `Type`, every implicit commutative ring structure on $R$, every implicit local-ring structure on $R$, every $r,n\in\mathbb{N}$, every explicit proof $h_n:n\le r$, every weight function $\nu:\mathrm{Fin}\,n\to\mathbb{N}$, and every $g\in \operatorname{GL}(\mathrm{Fin}\,r,R)$,

$$
\forall f\in R[X_{a,s}:a\in \mathrm{Fin}\,r,\ s\in \mathrm{Fin}\,n],
  \quad
  f\in \mathrm{weyl}_{R,r,n}(h_n,\nu)
  \implies
  \mathrm{dwAct}_{R,r,n}(g)(f)\in \mathrm{weyl}_{R,r,n}(h_n,\nu).
$$

## D7. `Formalism.UG.OneColAct`

This declaration has no parameters; it defines a closed proposition. The proposition states that for every type $R$ in `Type`, every implicit commutative ring structure on $R$, every $r\in\mathbb{N}$, every $g\in \operatorname{GL}(\mathrm{Fin}\,r,R)$, and every polynomial

$$
f\in R[X_{a,b}:a\in \mathrm{Fin}\,r,\ b\in \mathrm{Fin}\,1],
$$

the following diagram commutes:

$$
\mathrm{oneCol}_{R,r}\bigl(\mathrm{dwAct}_{R,r,1}(g)(f)\bigr)
  =
  \mathrm{polyAct}_{R,\mathrm{Fin}\,r}(g)\bigl(\mathrm{oneCol}_{R,r}(f)\bigr).
$$

Here $\mathrm{polyAct}_{R,\mathrm{Fin}\,r}(g)$ is the referenced algebra endomorphism `Formalism.UG.polyAct R (Fin r) g`.

## D8. `Formalism.UG.DualWeylOne`

This declaration has no parameters; it defines a closed proposition. The proposition states that for every type $R$ in `Type`, every implicit commutative ring structure on $R$, and every $r,k\in\mathbb{N}$, the image of the submodule

$$
\mathrm{dualWeyl}_{R,r,1}(\nu_k),
  \qquad \nu_k:\mathrm{Fin}\,1\to\mathbb{N},\ \nu_k(\ast)=k,
$$

under the underlying $R$-linear map of $\mathrm{oneCol}_{R,r}$ is exactly the referenced submodule

$$
\mathrm{nabla}_{R,\mathrm{Fin}\,r}(k).
$$

In symbols:

$$
\operatorname{im}_{\mathrm{oneCol}_{R,r}}
  \bigl(\mathrm{dualWeyl}_{R,r,1}(\nu_k)\bigr)
  =
  \mathrm{nabla}_{R,\mathrm{Fin}\,r}(k).
$$

Here $\mathrm{nabla}_{R,\mathrm{Fin}\,r}(k)$ is `Formalism.UG.nabla R (Fin r) k`.

## D9. `Formalism.UG.WeylOne`

This declaration has no parameters; it defines a closed proposition. The proposition states that for every type $R$ in `Type`, every implicit commutative ring structure on $R$, every $r,k\in\mathbb{N}$, and every explicit proof $h_r:1\le r$, the image of the submodule

$$
\mathrm{weyl}_{R,r,1}(h_r,\nu_k),
  \qquad \nu_k:\mathrm{Fin}\,1\to\mathbb{N},\ \nu_k(\ast)=k,
$$

under the underlying $R$-linear map of $\mathrm{oneCol}_{R,r}$ is exactly the referenced submodule

$$
\mathrm{weylSub}_{R,\mathrm{Fin}\,r}(k).
$$

In symbols:

$$
\operatorname{im}_{\mathrm{oneCol}_{R,r}}
  \bigl(\mathrm{weyl}_{R,r,1}(h_r,\nu_k)\bigr)
  =
  \mathrm{weylSub}_{R,\mathrm{Fin}\,r}(k).
$$

Here $\mathrm{weylSub}_{R,\mathrm{Fin}\,r}(k)$ is `Formalism.UG.weylSub R (Fin r) k`.

## D10. `Formalism.UG.OneColInj`

This declaration has no parameters; it defines a closed proposition. The proposition states that for every type $R$ in `Type`, every implicit commutative ring structure on $R$, and every $r\in\mathbb{N}$, the algebra homomorphism

$$
\mathrm{oneCol}_{R,r}:
  R[X_{a,b}:a\in \mathrm{Fin}\,r,\ b\in \mathrm{Fin}\,1]
  \longrightarrow
  R[X_a:a\in \mathrm{Fin}\,r]
$$

is injective as a function. Equivalently,

$$
\forall r,\quad
  \operatorname{Function.Injective}(\mathrm{oneCol}_{R,r}).
$$
