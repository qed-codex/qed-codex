---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SplitUnitaryGroupIso.lean"
declarations: ["Formalism.UG.P.split_conj_mul", "Formalism.UG.P.pairMat", "Formalism.UG.P.pairMat_mul_eq_one", "Formalism.UG.P.split_surjective", "Formalism.UG.P.split_unitary_group_iso"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d27cb24da9a8048fa31960ca5e3e91fb2994e51ad0a16f2d2a96e8294dd6ec39", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 11, "verified": 5, "wrong": 0}
---

# Setting

The module is a `noncomputable section` inside the namespace `Formalism.UG.P`, with `Matrix` opened. The ambient parameters, implicit in all declarations where they occur, are:

- a type $R$ in `Type` with a commutative ring structure `[CommRing R]`;
- a type $n$ in `Type` with `[Fintype n]` and `[DecidableEq n]`.

Thus all matrices below are square matrices indexed by the finite type $n$. We write $M_n(R)$ for the matrix ring, $GL_n(R)$ for its group of units, $M^T$ for transpose, and $1$ for the identity matrix of the relevant size and coefficient ring. For a matrix $M$ over $R\times R$, let $M_{\mathrm{fst}}$ and $M_{\mathrm{snd}}$ denote the matrices over $R$ obtained by applying respectively the first and second projections entrywise. The reference symbols `cT`, `UJ`, `bc`, `swapR`, `splitJ`, and `SplitIso` have the meanings given in the supplied reference material.

Declarations D1–D15 use the ambient $R,n$ and their instances implicitly. D16 is a closed proposition and has no ambient parameters in its type.

---

## D1. `Formalism.UG.P.split_mat_ext`

Let $M,N\in M_n(R\times R)$ be implicit. Suppose, explicitly,

$$
M_{\mathrm{fst}}=N_{\mathrm{fst}}
\quad\text{and}\quad
M_{\mathrm{snd}}=N_{\mathrm{snd}}.
$$

Then

$$
M=N.
$$

The parameters $M,N$ are implicit; the two equality hypotheses are explicit.

Proof: extend the desired matrix equality entrywise. For each entry, the equality of first projections gives equality of first components by applying function congruence twice, and the equality of second projections gives equality of second components. Hence all entries of $M$ and $N$ agree.

---

## D2. `Formalism.UG.P.split_map_fst_mul`

Let $M,N\in M_n(R\times R)$ be explicit. Then

$$
(MN)_{\mathrm{fst}}
=
M_{\mathrm{fst}}N_{\mathrm{fst}}.
$$

The parameters $M,N$ are explicit.

Proof: extend entrywise. The $(i,j)$-entry of a matrix product is the finite sum over $k$ of the corresponding products. Since $n$ is finite, taking the first projection commutes with this finite sum. This gives exactly the matrix product formula for the projected matrices.

---

## D3. `Formalism.UG.P.split_map_snd_mul`

Let $M,N\in M_n(R\times R)$ be explicit. Then

$$
(MN)_{\mathrm{snd}}
=
M_{\mathrm{snd}}N_{\mathrm{snd}}.
$$

The parameters $M,N$ are explicit.

Proof: the same entrywise finite-sum argument as in D2, using that the second projection also commutes with finite sums.

---

## D4. `Formalism.UG.P.split_cT_fst`

Let $g\in M_n(R\times R)$ be explicit. Then

$$
\bigl(cT(swapR(R),g)\bigr)_{\mathrm{fst}}
=
(g_{\mathrm{snd}})^T.
$$

The parameter $g$ is explicit.

Proof: both sides are checked entrywise. The first projection of the $(i,j)$-entry of $cT(swapR(R),g)$ is the second component of $g_{j,i}$, which is exactly the $(i,j)$-entry of $(g_{\mathrm{snd}})^T$.

---

## D5. `Formalism.UG.P.split_cT_snd`

Let $g\in M_n(R\times R)$ be explicit. Then

$$
\bigl(cT(swapR(R),g)\bigr)_{\mathrm{snd}}
=
(g_{\mathrm{fst}})^T.
$$

The parameter $g$ is explicit.

Proof: entrywise, the second projection of the $(i,j)$-entry of $cT(swapR(R),g)$ is the first component of $g_{j,i}$, which is exactly the $(i,j)$-entry of $(g_{\mathrm{fst}})^T$.

---

## D6. `Formalism.UG.P.splitJ_fst`

Let $J_1\in M_n(R)$ be explicit. Then

$$
(\operatorname{splitJ} J_1)_{\mathrm{fst}}=J_1.
$$

The parameter $J_1$ is explicit.

Proof: immediate entrywise from the definition of `splitJ`.

---

## D7. `Formalism.UG.P.splitJ_snd`

Let $J_1\in M_n(R)$ be explicit. Then

$$
(\operatorname{splitJ} J_1)_{\mathrm{snd}}=J_1^T.
$$

The parameter $J_1$ is explicit.

Proof: immediate entrywise from the definition of `splitJ`.

---

## D8. `Formalism.UG.P.split_mem_iff`

Let $J_1\in M_n(R)$ and $g\in GL_n(R\times R)$ be explicit. Let $G\in M_n(R\times R)$ be the underlying matrix of $g$. Then

$$
g\in UJ(swapR(R),\operatorname{splitJ}J_1)
$$

if and only if

$$
(G_{\mathrm{snd}})^T\,J_1\,G_{\mathrm{fst}}=J_1.
$$

The parameters $J_1,g$ are explicit.

Proof:  
- Forward direction: start from the defining equation for membership in $UJ$. Apply the first-projection map to that matrix equality. Using D2 to move the projection through matrix multiplication, D4 for the projected $cT$, and D6 for the projected `splitJ`, obtain
  

$$
(G_{\mathrm{snd}})^T J_1 G_{\mathrm{fst}}=J_1.
$$

- Reverse direction: assume the displayed equation. To prove the full matrix equality over $R\times R$, use D1 and check the two projections. The first projection is exactly the assumed equation, using D2, D4, and D6. For the second projection, use D3, D5, and D7; the required equality is the transpose of the assumed equation, after rearranging multiplication.

---

## D9. `Formalism.UG.P.split_conj_mul`

Let $J_1\in M_n(R)$ and let $h_J$ be the explicit hypothesis that $\det(J_1)$ is a unit. Let $P,Q\in M_n(R)$ be implicit. Suppose explicitly that

$$
P Q=1.
$$

Then

$$
(J_1PJ_1^{-1})(J_1QJ_1^{-1})=1,
$$

where $J_1^{-1}$ is the nonsingular inverse supplied by the unit-determinant hypothesis.

The parameters $J_1$ and $h_J$ are explicit; $P,Q$ are implicit; the hypothesis $P Q=1$ is explicit.

Proof: from the unit-determinant hypothesis use the inverse identities

$$
J_1^{-1}J_1=1,\qquad J_1J_1^{-1}=1.
$$

Reassociate the product as

$$
J_1\bigl(P(J_1^{-1}J_1)Q\bigr)J_1^{-1}.
$$

Rewrite $J_1^{-1}J_1$ as $1$, then use $PQ=1$, and finally use $J_1J_1^{-1}=1$.

---

## D10. `Formalism.UG.P.pairMat`

This defines a function

$$
\operatorname{pairMat}:M_n(R)\times M_n(R)\to M_n(R\times R).
$$

For explicit $X,Y\in M_n(R)$, the matrix $\operatorname{pairMat}(X,Y)$ is defined by

$$
\bigl(\operatorname{pairMat}(X,Y)\bigr)_{i,j}=(X_{i,j},Y_{i,j}).
$$

The parameters $X,Y$ are explicit. The definition lies in the noncomputable section.

---

## D11. `Formalism.UG.P.pairMat_fst`

Let $X,Y\in M_n(R)$ be explicit. Then

$$
(\operatorname{pairMat}(X,Y))_{\mathrm{fst}}=X.
$$

The parameters $X,Y$ are explicit.

Proof: immediate entrywise from the definition of `pairMat`.

---

## D12. `Formalism.UG.P.pairMat_snd`

Let $X,Y\in M_n(R)$ be explicit. Then

$$
(\operatorname{pairMat}(X,Y))_{\mathrm{snd}}=Y.
$$

The parameters $X,Y$ are explicit.

Proof: immediate entrywise from the definition of `pairMat`.

---

## D13. `Formalism.UG.P.pairMat_mul_eq_one`

Let $X,Y,X',Y'\in M_n(R)$ be implicit. Suppose explicitly

$$
X X'=1
\quad\text{and}\quad
Y Y'=1.
$$

Then

$$
\operatorname{pairMat}(X,Y)\operatorname{pairMat}(X',Y')=1
$$

in $M_n(R\times R)$.

The parameters $X,Y,X',Y'$ are implicit; the two product-equals-one hypotheses are explicit.

Proof: use D1 to prove equality of matrices over $R\times R$ by checking both projections. For the first projection, use D2 to move the projection through multiplication, then D11 twice, then the hypothesis $XX'=1$, and finally the fact that the first projection sends the identity matrix over $R\times R$ to the identity matrix over $R$. For the second projection, do the same using D3, D12 twice, and the hypothesis $YY'=1$.

---

## D14. `Formalism.UG.P.split_injective`

Let $J_1\in M_n(R)$ and let $h_J$ be the explicit hypothesis that $\det(J_1)$ is a unit. Let $g,g'\in GL_n(R\times R)$ be explicit. Suppose explicitly:

$$
g\in UJ(swapR(R),\operatorname{splitJ}J_1),\qquad
g'\in UJ(swapR(R),\operatorname{splitJ}J_1),
$$

and

$$
g_{\mathrm{fst}}=g'_{\mathrm{fst}},
$$

where $g_{\mathrm{fst}}$ and $g'_{\mathrm{fst}}$ denote the first projections of their underlying matrices. Then

$$
g=g'.
$$

The parameters $J_1,h_J,g,g'$, the two membership hypotheses, and the first-projection equality are explicit.

Proof: let $G,G'$ be the underlying matrices of $g,g'$, and let $F=(G^{-1})_{\mathrm{fst}}$. From $GG^{-1}=1$, D2 gives

$$
G_{\mathrm{fst}}F=1.
$$

By D8 applied to the two membership hypotheses, we have

$$
(G_{\mathrm{snd}})^T J_1 G_{\mathrm{fst}}=J_1,
\qquad
(G'_{\mathrm{snd}})^T J_1 G'_{\mathrm{fst}}=J_1.
$$

Since $G_{\mathrm{fst}}=G'_{\mathrm{fst}}$, multiply both equations on the right by $F$ and use $G_{\mathrm{fst}}F=1$ to obtain

$$
(G_{\mathrm{snd}})^T J_1
=
J_1F
=
(G'_{\mathrm{snd}})^T J_1.
$$

Now multiply on the right by $J_1^{-1}$. The unit-determinant hypothesis gives $J_1J_1^{-1}=1$, so

$$
(G_{\mathrm{snd}})^T=(G'_{\mathrm{snd}})^T.
$$

Taking transposes gives $G_{\mathrm{snd}}=G'_{\mathrm{snd}}$. Together with $G_{\mathrm{fst}}=G'_{\mathrm{fst}}$, D1 yields $G=G'$. Finally, equality of the underlying matrices of the units implies $g=g'$.

---

## D15. `Formalism.UG.P.split_surjective`

Let $J_1\in M_n(R)$ and let $h_J$ be the explicit hypothesis that $\det(J_1)$ is a unit. Let $h\in GL_n(R)$ be explicit. Then there exists $g\in GL_n(R\times R)$ such that

$$
g\in UJ(swapR(R),\operatorname{splitJ}J_1)
$$

and

$$
bc(\operatorname{fst}_{R,R})(g)=h.
$$

The parameters $J_1,h_J,h$ are explicit.

Proof: set

$$
S=(J_1h^{-1}J_1^{-1})^T,\qquad
T=(J_1hJ_1^{-1})^T.
$$

Consider the unit $g$ whose underlying matrix is $\operatorname{pairMat}(h,S)$, with inverse underlying matrix $\operatorname{pairMat}(h^{-1},T)$. To verify these are inverse matrices, use D13: the first component uses $h h^{-1}=1$, and the second component uses

$$
S T=1,
$$

which follows by transposing D9 applied to $P=h,Q=h^{-1}$. For the reverse product use $h^{-1}h=1$ and $T S=1$, the latter by transposing D9 applied to $P=h^{-1},Q=h$.

To show $g$ lies in the required $UJ$, use D8. The condition becomes

$$
S^T J_1 h=J_1.
$$

Since $S^T=J_1h^{-1}J_1^{-1}$, this is

$$
J_1h^{-1}J_1^{-1}J_1h=J_1,
$$

which holds because $J_1^{-1}J_1=1$ and $h^{-1}h=1$, using the unit-determinant hypothesis.

Finally, applying $bc(\operatorname{fst}_{R,R})$ to $g$ projects the underlying matrix $\operatorname{pairMat}(h,S)$ by the first projection, which is $h$ by D11. Hence the image is $h$.

---

## D16. `Formalism.UG.P.split_unitary_group_iso`

This theorem has no explicit parameters and states the closed proposition

$$
\texttt{Formalism.UG.SplitIso}.
$$

Spelled out, this proposition says: for every commutative ring $R$ in `Type`, every finite type $n$ in `Type` with decidable equality, and every $J_1\in M_n(R)$ with unit determinant, there exists a multiplicative equivalence

$$
e:UJ(swapR(R),\operatorname{splitJ}J_1)\simeq^* GL_n(R)
$$

such that for every element $g$ of the left-hand subgroup,

$$
e(g)=bc(\operatorname{fst}_{R,R})(g),
$$

where the right-hand side uses the coercion of $g$ to $GL_n(R\times R)$.

Proof: introduce arbitrary $R,n,J_1$ and the unit-determinant hypothesis. Form the map from the subgroup $UJ(swapR(R),\operatorname{splitJ}J_1)$ to $GL_n(R)$ given by inclusion into $GL_n(R\times R)$ followed by $bc(\operatorname{fst}_{R,R})$. This is a monoid homomorphism.

Injectivity is proved using D14: if two subgroup elements have the same image, then their underlying matrices have the same first projection, and D14 gives equality of the underlying units, hence equality of the subgroup elements.

Surjectivity is proved using D15: every $h\in GL_n(R)$ is the image of some element of the subgroup.

Therefore the map is bijective, so it yields a multiplicative equivalence

$$
e:UJ(swapR(R),\operatorname{splitJ}J_1)\simeq^* GL_n(R).
$$

By construction, the underlying function of $e$ is exactly $g\mapsto bc(\operatorname{fst}_{R,R})(g)$, so the required formula holds definitionally. This establishes `Formalism.UG.SplitIso`.
