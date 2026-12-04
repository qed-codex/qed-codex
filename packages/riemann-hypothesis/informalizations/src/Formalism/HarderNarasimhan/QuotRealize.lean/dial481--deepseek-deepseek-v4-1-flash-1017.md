---
module: "src/Formalism/HarderNarasimhan/QuotRealize.lean"
declarations: ["Formalism.HN.Rerealize"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "92dd63161f1f9168d79c2690f5bf41fbcb226eb4adbb582436166dda7b4b68d6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 4, "verified": 1, "wrong": 0}
---

# Setting

All declarations are in the namespace `Formalism.HN`, inside a noncomputable section. The module opens `Module` and `NumberField`. Here $K$ denotes a number field, $\mathcal O_K$ its ring of integers, and $\operatorname{InfinitePlace}(K)$ its set of infinite places.

In the initial `Dual` section, the ambient variables are universe-polymorphic types $K,V,\iota$, with assumptions: $K$ is a field and a number field; $V$ is an additive commutative group with a $K$-module structure, an $\mathcal O_K$-module structure, and an `IsScalarTower` compatibility between the $\mathcal O_K$- and $K$-actions; $\iota$ is finite with decidable equality. The first two declarations use only the ambient variables that occur in their statements. The last three declarations are closed propositions: they explicitly quantify their types. In those quantifications the types are taken from `Type` rather than from an arbitrary universe (`Type*`). There are no theorem or instance declarations in this module; all five declarations are definitions, three of which define named propositions.

---

## D1. `Formalism.HN.dualLat`

Let $K$ be a field and number field, and let $V$ be an additive commutative group with a $K$-module structure, an $\mathcal O_K$-module structure, and scalar-tower compatibility. For an explicit parameter $A$, an $\mathcal O_K$-submodule of $V$, the definition constructs an $\mathcal O_K$-submodule of the $K$-linear dual $\operatorname{Dual}_K(V)$.

Its carrier is the set of all $K$-linear functionals

$$
f : V \to K
$$

such that for every $x\in A$, the value $f(x)$ lies in the image of the canonical ring map

$$
\mathcal O_K \to K.
$$

Thus $f$ maps $A$ into the embedded copy of the ring of integers inside $K$.

The submodule structure is justified as follows. The zero functional maps every $x\in A$ to $0$, which lies in the image of $\mathcal O_K$. If $f,g$ have the required property, then $(f+g)(x)=f(x)+g(x)$ is a sum of two elements in the image of $\mathcal O_K$, hence again in that image. If $r\in \mathcal O_K$ and $f$ has the required property, then $(r\cdot f)(x)=r\cdot f(x)$ is the product of an element of $\mathcal O_K$ with an element in the image of $\mathcal O_K$, hence again in that image.

No finite-generation or invertibility hypothesis is imposed on $A$.

---

## D2. `Formalism.HN.dualFrame`

Let $K$ be a number field and let $\iota$ be a finite type with decidable equality. For an explicit parameter

$$
X : \operatorname{InfinitePlace}(K) \to \operatorname{Matrix}_{\iota\times \iota}(\mathbb C),
$$

the definition returns a function of the same type

$$
\operatorname{InfinitePlace}(K) \to \operatorname{Matrix}_{\iota\times \iota}(\mathbb C).
$$

At an infinite place $v$, its value is the inverse of the transpose of the matrix $X_v$:

$$
(\operatorname{dualFrame} X)(v) = (X_v^{\mathsf T})^{-1}.
$$

No hypothesis says that $X_v$ is invertible. The inverse is Lean’s total matrix inverse, so it is defined for every square matrix.

---

## D3. `Formalism.HN.Rerealize`

`Formalism.HN.Rerealize` is a named proposition. It quantifies over types

$$
K,\ V,\ \iota,\ V'',\ \kappa
$$

all taken from `Type`. The assumptions are, in order:

- $K$ is a field, a number field, and a star ring.
- $V$ is an additive commutative group with a $K$-module structure, an $\mathcal O_K$-module structure, and scalar-tower compatibility.
- $\iota$ is finite with decidable equality.
- $V''$ is an additive commutative group with a $K$-module structure, an $\mathcal O_K$-module structure, and scalar-tower compatibility.
- $\kappa$ is finite with decidable equality.

The quantified data are:

- a $K$-basis $b$ of $V$ indexed by $\iota$;
- a family $X_v$ of complex $\iota\times\iota$ matrices, one for each infinite place $v$;
- a $K$-basis $b''$ of $V''$ indexed by $\kappa$;
- a family $X''_v$ of complex $\kappa\times\kappa$ matrices;
- a $K$-linear map $\psi : V \to V''$.

The hypotheses are, in order:

1. For every infinite place $v$, $\det(X_v)$ is a unit in $\mathbb C$.
2. For every infinite place $v$, $\det(X''_v)$ is a unit in $\mathbb C$.
3. $\psi$ is injective.
4. For every infinite place $v$ and every $x\in V$,
   

$$
\operatorname{normAt}_{b'',X''}(v,\psi(x))
   =
   \operatorname{normAt}_{b,X}(v,x).
$$

The conclusion is: for every $\mathcal O_K$-submodule $A\subseteq V$ that is finitely generated, let

$$
A' = A\cdot \psi
$$

be the image of $A$ under $\psi$, regarded as an $\mathcal O_K$-linear map by restricting scalars. Then the following seven equalities hold:

$$
\begin{aligned}
\operatorname{ht}_{b'',X''}(A') &= \operatorname{ht}_{b,X}(A),\\
\operatorname{size}_{b'',X''}(A') &= \operatorname{size}_{b,X}(A),\\
\operatorname{slope}_{b'',X''}(A') &= \operatorname{slope}_{b,X}(A),\\
\operatorname{muMax}_{b'',X''}(A') &= \operatorname{muMax}_{b,X}(A),\\
\operatorname{muMin}_{b'',X''}(A') &= \operatorname{muMin}_{b,X}(A),\\
\operatorname{leastSize}_{b'',X''}(A') &= \operatorname{leastSize}_{b,X}(A),\\
\operatorname{largestSize}_{b'',X''}(A') &= \operatorname{largestSize}_{b,X}(A).
\end{aligned}
$$

Here the symbols `ht`, `size`, `slope`, `muMax`, `muMin`, `leastSize`, and `largestSize` refer to the corresponding declarations listed in the reference material. The proposition asserts invariance of all these quantities under the injective norm-preserving embedding $\psi$.

---

## D4. `Formalism.HN.QuotRealize`

`Formalism.HN.QuotRealize` is a named proposition. It quantifies over types

$$
K,\ V,\ \iota
$$

taken from `Type`. The assumptions are, in order:

- $K$ is a field, a number field, a star ring, and totally complex.
- $V$ is an additive commutative group with a $K$-module structure, an $\mathcal O_K$-module structure, and scalar-tower compatibility.
- $\iota$ is finite with decidable equality.

The quantified data are a $K$-basis $b$ of $V$ indexed by $\iota$ and a family $X_v$ of complex $\iota\times\iota$ matrices over the infinite places. The first hypothesis is:

1. For every infinite place $v$, $\det(X_v)$ is a unit in $\mathbb C$.

Then the proposition says: for all $\mathcal O_K$-submodules $A,S\subseteq V$, if

2. $A$ is finitely generated, and
3. $S$ is saturated in $A$ with respect to the realization attached to $(b,X)$, i.e. `IsSat (realize b X) A S` holds,

then there exist:

- a type $\kappa$ in `Type` with a finite type structure and decidable equality;
- a $K$-basis $b''$ of the quotient
  

$$
V \big/ \operatorname{span}_K(S)
$$

  indexed by $\kappa$;
- a family $X''_v$ of complex $\kappa\times\kappa$ matrices over the infinite places;

such that the following three conditions hold.

First, for every infinite place $v$, $\det(X''_v)$ is a unit in $\mathbb C$.

Second, for every infinite place $v$ and every $x\in V$, the norm

$$
\operatorname{normAt}_{b'',X''}\!\left(v,\ q(x)\right)
$$

where $q:V\to V/\operatorname{span}_K(S)$ is the quotient map, equals the Euclidean norm of the orthogonal projection of the coordinate vector of $x$ onto the orthogonal complement of a certain complex span. More precisely, take the coordinate vector

$$
\operatorname{fcoord}_{b,X}(v,x)\in \mathbb C^\iota,
$$

identified with an element of the real Euclidean space on $\iota\to\mathbb C$. Take the image of the set $\operatorname{span}_K(S)\subseteq V$ under the same coordinate-vector construction. Form its complex span inside that Euclidean space, take the orthogonal complement, project the coordinate vector of $x$ onto that orthogonal complement, and take the norm. This is the right-hand side of the displayed norm equality.

Third, for every $\mathcal O_K$-submodule $N\subseteq V$ satisfying

$$
S\le N\le A,
$$

let

$$
N' = N\cdot q
$$

be the image of $N$ under the quotient map, restricted to an $\mathcal O_K$-linear map. Then

$$
\operatorname{htQ}_{b,X}(N,S) = \operatorname{ht}_{b'',X''}(N')
$$

and

$$
\operatorname{sizeQ}_{b,X}(N,S) = \operatorname{size}_{b'',X''}(N').
$$

The symbols `htQ` and `sizeQ` are the quotient versions from the reference material.

---

## D5. `Formalism.HN.DualPl`

`Formalism.HN.DualPl` is a named proposition. It quantifies over types

$$
K,\ V,\ \iota
$$

taken from `Type`. The assumptions are, in order:

- $K$ is a field, a number field, a star ring, and totally complex.
- $V$ is an additive commutative group with a $K$-module structure, an $\mathcal O_K$-module structure, and scalar-tower compatibility.
- $\iota$ is finite with decidable equality.

The quantified data are a $K$-basis $b$ of $V$ indexed by $\iota$ and a family $X_v$ of complex $\iota\times\iota$ matrices over the infinite places. The first hypothesis is:

1. For every infinite place $v$, $\det(X_v)$ is a unit in $\mathbb C$.

Then the proposition says: for every $\mathcal O_K$-submodule $A\subseteq V$, if

2. $A$ is finitely generated, and
3. the $K$-linear span of $A$ is all of $V$, i.e.
   

$$
\operatorname{span}_K(A)=\top,
$$

then all of the following hold.

Let

$$
A^* = \operatorname{dualLat}(A)
$$

be the dual lattice inside the $K$-linear dual, let

$$
b^* = b^{\operatorname{dual}}
$$

be the dual basis of $b$ on $\operatorname{Dual}_K(V)$, and let

$$
X^* = \operatorname{dualFrame}(X).
$$

Then:

1. $A^*$ is finitely generated.
2. The $K$-linear span of $A^*$ is all of $\operatorname{Dual}_K(V)$:
   

$$
\operatorname{span}_K(A^*)=\top.
$$

3. 

$$
\operatorname{ht}_{b^*,X^*}(A^*) =
   \bigl(\operatorname{ht}_{b,X}(A)\bigr)^{-1}.
$$

4. 

$$
\operatorname{size}_{b^*,X^*}(A^*) =
   \bigl(\operatorname{size}_{b,X}(A)\bigr)^{-1}.
$$

5. 

$$
\operatorname{leastSize}_{b^*,X^*}(A^*) =
   \bigl(\operatorname{largestSize}_{b,X}(A)\bigr)^{-1}.
$$

6. 

$$
\operatorname{largestSize}_{b^*,X^*}(A^*) =
   \bigl(\operatorname{leastSize}_{b,X}(A)\bigr)^{-1}.
$$

7. The preimage of the double dual lattice $\operatorname{dualLat}(\operatorname{dualLat}(A))$ under the canonical evaluation map
   

$$
V \to \operatorname{Dual}_K(\operatorname{Dual}_K(V)),
$$

   restricted to an $\mathcal O_K$-linear map, is exactly $A$:
   

$$
\operatorname{dualLat}(\operatorname{dualLat}(A))
   \text{ comapped along }
   \operatorname{eval}
   =
   A.
$$

   Here the second application of `dualLat` is to the $\mathcal O_K$-submodule $A^*$ of the $K$-dual, producing a submodule of the double dual.
