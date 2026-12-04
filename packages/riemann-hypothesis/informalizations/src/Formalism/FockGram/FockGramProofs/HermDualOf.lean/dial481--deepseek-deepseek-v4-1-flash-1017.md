---
module: "src/Formalism/FockGram/FockGramProofs/HermDualOf.lean"
declarations: ["Formalism.E.hermDual_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3f95aa7e53a19eacc426721e30e51f40ccd6c9cbd08920cc4d680932076f0ce9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.E`. It opens `Matrix`, `LinearMap`, and `Module`. It has no file-level ambient variables, typeclass assumptions, or notation beyond those opens. The theorem below has no universe parameters. The propositions it refers to quantify over types in `Type` (that is, `Type 0`), not over arbitrary universes.

The relevant referenced definitions are `Formalism.E.hdual`, `Formalism.E.HermDual`, and `Formalism.E.SubIndexNorm`.

## D1. `Formalism.E.hermDual_of`

**Statement.** This is the implication

$$
\texttt{Formalism.E.SubIndexNorm} \longrightarrow \texttt{Formalism.E.HermDual}.
$$

It has one explicit argument, a proof $h$ of `Formalism.E.SubIndexNorm`, and no implicit arguments. Thus, assuming `Formalism.E.SubIndexNorm`, it proves `Formalism.E.HermDual`.

Unfolding `Formalism.E.HermDual`, the conclusion is as follows. For all types $S,K,V,\iota$ in `Type`, with

- $S$ a commutative ring,
- $K$ a field with a star-ring structure,
- $K$ an $S$-algebra,
- $V$ an additive commutative group with compatible $K$-module and $S$-module structures forming a scalar tower,
- $\iota$ a finite type with decidable equality,

for every star-bilinear form

$$
B : V \to^\star_K V \to_K K,
$$

for every $K$-basis $b$ of $V$ indexed by $\iota$, and for every injective algebra map $S \to K$ such that

$$
\forall s\in S,\quad \operatorname{star}(\operatorname{algebraMap}(s))
\in \operatorname{range}(\operatorname{algebraMap}),
$$

the following two assertions hold.

1. Let $L=\operatorname{span}_S\{b_i\}$. Then

$$
L \le \operatorname{hdual}(B,L)
\iff
\forall i,j,\quad B(b_i,b_j)\in \operatorname{range}(\operatorname{algebraMap}).
$$

2. Suppose $S$ is free and finite as a $\mathbb Z$-module. Then for every matrix
   $GS=(\mathrm{GS}_{ij})$ over $S$ such that
   

$$
\forall i,j,\quad B(b_i,b_j)=\operatorname{algebraMap}(\mathrm{GS}_{ij}),
$$

   and such that $\det(GS)\neq 0$, writing again $L=\operatorname{span}_S\{b_i\}$ and
   $M=\operatorname{hdual}(B,L)$, one has
   

$$
(L\text{ as an additive subgroup}).\operatorname{relIndex}
   (M\text{ as an additive subgroup})
   =
   \operatorname{natAbs}\!\left(\operatorname{norm}_{\mathbb Z}(\det GS)\right),
$$

   and also
   

$$
M=L \iff \operatorname{IsUnit}(\det GS).
$$

**Proof.** The proof first establishes a private membership criterion for the dual of the span. Under the assumptions of the first part, including the star-stability hypothesis on the image of $S$ in $K$, for every $x\in V$,

$$
x\in \operatorname{hdual}(B,\operatorname{span}_S\{b_i\})
\iff
\forall i,\quad B(b_i,x)\in \operatorname{range}(\operatorname{algebraMap}).
$$

The forward direction uses that each $b_i$ lies in the span. The reverse direction proceeds by induction on the $S$-span: the zero and addition cases use that the image of $S$ in $K$ is an additive subgroup; the scalar case uses the hypothesis that the star of every element in the image of $S$ again lies in the image, because

$$
B(s y,x)=\operatorname{star}(\operatorname{algebraMap}(s))\,B(y,x).
$$

From this membership criterion, the first equivalence is immediate. If the span is contained in the dual, then each $b_j$ belongs to the dual, so every $B(b_i,b_j)$ lies in the image of $S$. Conversely, if every $B(b_i,b_j)$ lies in the image of $S$, then each basis vector $b_j$ belongs to the dual, so the span is contained in the dual.

For the second part, fix $GS$, the hypothesis
$B(b_i,b_j)=\operatorname{algebraMap}(GS_{ij})$, and the hypothesis $\det(GS)\neq 0$. Let
$L=\operatorname{span}_S\{b_i\}$ and $M=\operatorname{hdual}(B,L)$. The first equivalence and the displayed hypothesis imply $L\le M$.

Let $G$ be the $K$-matrix with entries

$$
G_{ij}=B(b_i,b_j).
$$

Then $G$ is the matrix obtained from $GS$ by applying the algebra map entrywise, so

$$
\det G=\operatorname{algebraMap}(\det GS).
$$

Since the algebra map is injective and $\det GS\neq 0$, we get $\det G\neq 0$.

A private nondegeneracy fact is then used: if $\det G\neq 0$ and $z\in V$ satisfies $B(b_i,z)=0$ for all $i$, then $z=0$. Its proof expands $z$ in the $K$-basis $b$, obtaining $G$ times the coordinate vector equal to zero, and uses invertibility of $G$.

Define, for each $k$,

$$
d_k=\sum_j (G^{-1})_{jk}\, b_j.
$$

Then

$$
B(b_i,d_k)=\delta_{ik}.
$$

Hence every $d_k$ lies in $M$, because the values $\delta_{ik}$ are $0$ or $1$, both in the image of $S$. The $d_k$ are $S$-linearly independent: if $\sum_k s_k d_k=0$, pairing with $b_i$ gives $\operatorname{algebraMap}(s_i)=0$, so injectivity gives $s_i=0$. They span $M$: given $x\in M$, for each $i$ choose $s_i\in S$ with $B(b_i,x)=\operatorname{algebraMap}(s_i)$; then
$x-\sum_i s_i d_i$ pairs to zero with every $b_i$, so it is zero by nondegeneracy. Thus the $d_k$ form an $S$-basis $bD$ of $M$.

Next, each original basis vector $b_j$ lies in $M$, again by the hypothesis on $B(b_i,b_j)$. Let $bM_j$ denote $b_j$ viewed as an element of $M$. The $bM_j$ are $S$-linearly independent: if $\sum_j s_j bM_j=0$, then in $V$,

$$
\sum_j \operatorname{algebraMap}(s_j)\, b_j=0,
$$

so $K$-linear independence of $b$ gives $\operatorname{algebraMap}(s_j)=0$ for all $j$, and injectivity gives $s_j=0$. Let

$$
N=\operatorname{span}_S\{bM_j\}\subseteq M,
$$

with basis $bN$ given by the vectors $bM_j$.

Now apply the assumed `Formalism.E.SubIndexNorm` to the $S$-basis $bD$ of $M$, the submodule $N$, and the basis $bN$. It gives

$$
\operatorname{Nat.card}(M/N)
=
\operatorname{natAbs}\!\left(\operatorname{norm}_{\mathbb Z}
(\det_{bD}(bN))\right),
$$

where $\det_{bD}(bN)$ is the determinant of the coordinate matrix of $bN$ in the basis $bD$.

For each $j$, one computes

$$
bM_j=\sum_k GS_{kj}\, bD_k.
$$

Indeed, pairing both sides with $b_i$ gives
$\operatorname{algebraMap}(GS_{ij})$ on both sides, and nondegeneracy forces the equality. Therefore the coordinate matrix of $bN$ in $bD$ is exactly $GS$, so

$$
\det_{bD}(bN)=\det GS.
$$

The image of $N$ under the inclusion $M\hookrightarrow V$ is exactly $L$. Hence $M/N$ is identified with $M/L$, and the relative index of $L$ in $M$ is $\operatorname{Nat.card}(M/N)$. Combining these observations gives

$$
(L\text{ as an additive subgroup}).\operatorname{relIndex}
(M\text{ as an additive subgroup})
=
\operatorname{natAbs}\!\left(\operatorname{norm}_{\mathbb Z}(\det GS)\right).
$$

It remains to prove the equality criterion. A private unit-norm fact states that, since $S$ is free and finite as a $\mathbb Z$-module, for every $x\in S$,

$$
\operatorname{IsUnit}(\operatorname{norm}_{\mathbb Z}(x))
\iff
\operatorname{IsUnit}(x).
$$

For integers, $\operatorname{IsUnit}(z)$ is equivalent to
$\operatorname{natAbs}(z)=1$. Therefore

$$
\operatorname{IsUnit}(\det GS)
\iff
\operatorname{natAbs}\!\left(\operatorname{norm}_{\mathbb Z}(\det GS)\right)=1.
$$

Using the index formula just proved, this is equivalent to

$$
(L\text{ as an additive subgroup}).\operatorname{relIndex}
(M\text{ as an additive subgroup})=1.
$$

For additive subgroups, a relative index of $1$ means that $M\le L$. Since $L\le M$ was already established, this is equivalent to $M=L$. Thus

$$
M=L \iff \operatorname{IsUnit}(\det GS),
$$

completing the proof.
