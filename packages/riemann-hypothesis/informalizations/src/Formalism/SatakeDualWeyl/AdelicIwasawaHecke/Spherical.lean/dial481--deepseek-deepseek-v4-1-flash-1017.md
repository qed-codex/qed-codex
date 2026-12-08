---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Spherical.lean"
declarations: ["Formalism.UG.P.spherical_iwasawa", "Formalism.UG.P.spherical_wd", "Formalism.UG.P.exists_spherical_function"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "80a1f63355eb023fc3881b2d69d3a9cf922fb3155935f709bffaa869e5298199", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.UG.P` and opens `NumberField`, `IsDedekindDomain`, and `Formalism.UG`.

The ambient variables are:

- `F`, a term of `Type` (not a universe-polymorphic type), with `[Field F]` and `[NumberField F]`;
- `v`, a height-one spectrum of the ring of integers of `F`.

For `n : ℕ`, write

$$
C = v.\mathrm{adicCompletion}(F),\qquad O = \mathrm{Ov}(F,v),\qquad K_n = \mathrm{GLint}(\mathrm{Fin}\,n,O).
$$

Thus $K_n$ is a subgroup of $GL_n(C)$. Matrices are indexed by $\mathrm{Fin}\,n$ and have entries in $C$. A matrix is called upper triangular when all entries strictly below the main diagonal are zero; in the source this predicate is `BlockTriangular id`.

The function $\chi_\alpha = \mathrm{chiDelta}(F,v,\alpha)$ is the complex-valued function on $GL_n(C)$ defined in the reference material. All three listed declarations are theorems; none is a definition, structure, or class. The theorem D3 uses classical choice in its proof, but is not itself marked noncomputable.

---

## D1. `Formalism.UG.P.spherical_iwasawa`

Let $F$ and $v$ be as in the Setting. Let $n$ be an implicit natural number and let

$$
g \in GL_n(C)
$$

be explicit. Then there exist

$$
b,k \in GL_n(C)
$$

such that:

1. the matrix of $b$ is upper triangular;
2. $k \in K_n$;
3. $g = b k$ in $GL_n(C)$.

The proof is an Iwasawa-type decomposition by integral column operations. First, several private auxiliary facts are established.

- If $A,B$ are matrices over $C$ with all entries in $O$, and $AB=1$ and $BA=1$, then $A$ is the matrix of an element of $K_n$.
- For an index $r$ and a vector $c$ whose entries lie in $O$, the elementary column-operation matrix $E_r(c)$, with diagonal entries $1$ and with entry $c_j$ in row $r$, column $j$, for $j\ne r$, belongs to $K_n$. Its inverse is $E_r(-c)$. Right multiplication by $E_r(c)$ adds $c_j$ times the $r$-th column to the $j$-th column for every $j\ne r$, and leaves the $r$-th column unchanged.
- If $x\in C$ has valuation at most $1$, then $x\in O$.
- Given a matrix $M$ and an index $i_0$ such that $M_{i,j}=0$ whenever $i_0<i$ and $j<i$, there is $k\in K_n$ such that
  

$$
(Mk)_{i,j}=0 \qquad \text{whenever } i_0\le i \text{ and } j<i.
$$

  The proof chooses a column $p\le i_0$ whose entry $M_{i_0,p}$ has maximal valuation among the columns $j\le i_0$. If necessary, an integral column operation makes the diagonal entry $M_{i_0,i_0}$ have this maximal valuation. Then further integral column operations clear all entries below the diagonal in row $i_0$, without disturbing previously cleared rows. The coefficients are integral because the pivot has maximal valuation.

Using the last auxiliary fact, the theorem is proved by induction on $r=0,1,\dots,n$. The induction statement is: there is $k\in K_n$ such that all entries below the diagonal in the bottom $r$ rows of $gk$ vanish, i.e.

$$
(gk)_{i,j}=0 \quad \text{whenever } n-r\le i \text{ and } j<i.
$$

The base case $r=0$ is vacuous with $k=1$. In the induction step, apply the clearing lemma to the current matrix with $i_0=n-r-1$, obtaining a further integral factor. After $r=n$, one obtains $u\in K_n$ such that $gu$ is upper triangular. Set

$$
b=gu,\qquad k=u^{-1}.
$$

Then $b$ is upper triangular, $k\in K_n$ because $K_n$ is a subgroup, and $g=bk$. The final conversion from the entrywise zero condition to the upper-triangular predicate uses `Formalism.UG.P.spherical_upper_iff`.

---

## D2. `Formalism.UG.P.spherical_wd`

Let $F$ and $v$ be as in the Setting. Let $n$ be implicit, let

$$
\alpha:\mathrm{Fin}\,n\to\mathbb C
$$

be explicit, and assume

$$
h_\alpha:\quad \alpha_i\ne 0 \text{ for every } i.
$$

Let $b,b',k,k'\in GL_n(C)$. Assume:

- the matrix of $b$ is upper triangular;
- the matrix of $b'$ is upper triangular;
- $k\in K_n$;
- $k'\in K_n$;
- $b k = b' k'$.

Then

$$
\mathrm{chiDelta}(F,v,\alpha,b)
=
\mathrm{chiDelta}(F,v,\alpha,b').
$$

The proof first derives the group identity

$$
(b')^{-1}b = k' k^{-1}.
$$

The left-hand side is upper triangular: $(b')^{-1}$ is upper triangular by `Formalism.UG.P.spherical_upper_inv`, and the product of two upper-triangular matrices is upper triangular by `Formalism.UG.P.spherical_upper_mul`. The right-hand side lies in $K_n$ because $K_n$ is a subgroup. Write

$$
b=b'\bigl((b')^{-1}b\bigr).
$$

Both factors on the right are upper triangular. The multiplicativity result `Formalism.UG.P.spherical_chiDelta_mul`, using $h_\alpha$, gives

$$
\mathrm{chiDelta}(\alpha,b)
=
\mathrm{chiDelta}(\alpha,b')\,
\mathrm{chiDelta}\bigl(\alpha,(b')^{-1}b\bigr).
$$

Finally, `Formalism.UG.P.spherical_chiDelta_int` applies to the upper-triangular integral matrix $(b')^{-1}b$ and gives

$$
\mathrm{chiDelta}\bigl(\alpha,(b')^{-1}b\bigr)=1.
$$

Hence the two values of $\mathrm{chiDelta}$ are equal.

---

## D3. `Formalism.UG.P.exists_spherical_function`

This theorem has no outer parameters and asserts the closed proposition

$$
\mathtt{Formalism.UG.SphericalExists}.
$$

Unfolded, it says: for every field and number field $F$, every height-one spectrum $v$ of its ring of integers, every $n:\mathbb N$, and every

$$
\alpha:\mathrm{Fin}\,n\to\mathbb C
$$

with $\alpha_i\ne 0$ for all $i$, there exists a function

$$
\phi:GL_n(C)\to\mathbb C
$$

such that:

1. $\phi$ is spherical, meaning that for all $b,g,k\in GL_n(C)$, if $b$ is upper triangular and $k\in K_n$, then
   

$$
\phi(bgk)=\mathrm{chiDelta}(F,v,\alpha,b)\,\phi(g);
$$

2. $\phi(1)=1$;
3. every spherical function $\psi$ is a scalar multiple of $\phi$: for every $g$,
   

$$
\psi(g)=\psi(1)\,\phi(g).
$$

The proof unfolds `SphericalExists` and introduces $F$, its field and number-field structures, $v$, $n$, $\alpha$, and the nonzero hypothesis $h_\alpha$.

For each $g\in GL_n(C)$, use D1 `Formalism.UG.P.spherical_iwasawa` to choose a decomposition

$$
g=b_0k_0
$$

with $b_0$ upper triangular and $k_0\in K_n$. Define

$$
\phi(g)=\mathrm{chiDelta}(F,v,\alpha,b_0),
$$

using classical choice to select the decomposition. D2 `Formalism.UG.P.spherical_wd` shows that this value is independent of the chosen decomposition: if also $g=bk$ with $b$ upper triangular and $k\in K_n$, then

$$
\mathrm{chiDelta}(\alpha,b_0)
=
\mathrm{chiDelta}(\alpha,b).
$$

Thus, for every decomposition $g=bk$ with $b$ upper triangular and $k\in K_n$, one has

$$
\phi(g)=\mathrm{chiDelta}(\alpha,b).
$$

To prove sphericity, let $b,g,k\in GL_n(C)$ with $b$ upper triangular and $k\in K_n$. Decompose $g=b_0k_0$ as above. Then

$$
bgk=(bb_0)(k_0k),
$$

where $bb_0$ is upper triangular by `Formalism.UG.P.spherical_upper_mul`, and $k_0k\in K_n$ because $K_n$ is a subgroup. Therefore

$$
\phi(bgk)=\mathrm{chiDelta}(\alpha,bb_0),
\qquad
\phi(g)=\mathrm{chiDelta}(\alpha,b_0).
$$

The multiplicativity result `Formalism.UG.P.spherical_chiDelta_mul`, using $h_\alpha$, gives

$$
\mathrm{chiDelta}(\alpha,bb_0)
=
\mathrm{chiDelta}(\alpha,b)\,
\mathrm{chiDelta}(\alpha,b_0).
$$

Hence

$$
\phi(bgk)
=
\mathrm{chiDelta}(\alpha,b)\,\phi(g),
$$

which is exactly the defining relation for sphericity.

For the normalization, the identity matrix is upper triangular, using `Formalism.UG.P.spherical_upper_iff`, and it lies in $K_n$. The decomposition $1=1\cdot 1$ gives

$$
\phi(1)=\mathrm{chiDelta}(\alpha,1).
$$

The result `Formalism.UG.P.spherical_chiDelta_int` applies to the identity matrix and gives

$$
\mathrm{chiDelta}(\alpha,1)=1.
$$

Thus $\phi(1)=1$.

Finally, let $\psi$ be any spherical function. For arbitrary $g$, decompose $g=b_0k_0$ as above. Apply the spherical property of $\psi$ to the triple $(b_0,1,k_0)$. Since $b_0$ is upper triangular and $k_0\in K_n$, one gets

$$
\psi(b_0\cdot 1\cdot k_0)
=
\mathrm{chiDelta}(\alpha,b_0)\,\psi(1).
$$

Because $b_0\cdot 1\cdot k_0=g$ and $\phi(g)=\mathrm{chiDelta}(\alpha,b_0)$, this yields

$$
\psi(g)=\psi(1)\,\phi(g)
$$

for every $g$. Hence every spherical $\psi$ is the scalar multiple $g\mapsto\psi(1)\phi(g)$ of $\phi$, as required.
