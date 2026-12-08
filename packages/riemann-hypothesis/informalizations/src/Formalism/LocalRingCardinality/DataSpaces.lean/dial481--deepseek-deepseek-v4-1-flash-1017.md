---
module: "src/Formalism/LocalRingCardinality/DataSpaces.lean"
declarations: ["Formalism.BasicNotions.sigYD"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "41b29e2cae71528657e1a14d368f71ad05f09a9672d4a14265ce8ec80309b1da", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 6, "verified": 1, "wrong": 12}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.BasicNotions`, with subnamespaces `Formalism.BasicNotions.HSpace` and `Formalism.BasicNotions.Spaces` used for some declarations. It opens `NumberField` and `IsDedekindDomain`, and uses scoped tensor-product notation. For a number field $E$, write $\mathcal O_E$ for its ring of integers. For types $F,E$, the tensor product notation $E\otimes_F A$ is used.

Every type parameter written as `Type` in the declarations below lies in Lean’s `Type` (universe 0), not in an arbitrary universe. Thus $F$, $E$, and the carrier type $V$ of an `HSpace` are all in `Type`.

The module contains no theorems or instances among the listed declarations; all listed items are structures or definitions.

For D15–D19 the section variables are: an explicit `R : Formalism.BasicNotions.Ranks`, and explicit types `F E : Type`, with implicit assumptions `Field F`, `NumberField F`, `Field E`, `NumberField E`, `StarRing E`, and `Algebra F E`.

## D1. `Formalism.BasicNotions.CMData`

For explicit type parameters $F$ and $E$ in `Type`, with implicit assumptions that $F$ and $E$ are fields, $F$ and $E$ are number fields, $E$ has a star operation, and $E$ is an $F$-algebra, this is a structure whose type is a proposition. It has the following fields, in order:

- `cmUnram`: the proposition `Formalism.HermitianLatticesTheory.IsCMUnram E`.
- `totReal`: the proposition `NumberField.IsTotallyReal F`.
- `deg2`: the equality $\operatorname{finrank}_F E = 2$.
- `fixed`: for every $a:E$, the equivalence
  

$$
\operatorname{star} a = a \Longleftrightarrow a \in \operatorname{range}(\operatorname{algebraMap} F E).
$$

Thus an element of `CMData F E` consists of proofs of these four statements.

## D2. `Formalism.BasicNotions.CMData.sig`

For implicit $F,E$ with the assumptions of D1, and an explicit argument $hc : \texttt{CMData } F E$, this defines an $F$-algebra endomorphism $E \to E$. Its underlying ring homomorphism is the star involution on $E$, regarded as a ring homomorphism. The proof that it commutes with the algebra map from $F$ is obtained from the `fixed` field of $hc$: the star operation fixes every element in the image of $F$ in $E$.

## D3. `Formalism.BasicNotions.HSpace`

For an explicit type parameter $E$ in `Type`, with implicit assumptions `Field E`, `NumberField E`, and `StarRing E`, this is a structure in `Type`. Its fields, in order, are:

- `V`: a type in `Type`.
- `acg`: an instance field giving `AddCommGroup V`.
- `modE`: an instance field giving `Module E V`.
- `modO`: an instance field giving `Module (𝓞 E) V`.
- `tower`: an instance field giving `IsScalarTower (𝓞 E) E V`.
- `fd`: an instance field giving `FiniteDimensional E V`.

These five instance fields are registered as typeclass instances.

- `hT`: a map $V \to V \to E$ which is star-linear in the first variable and $E$-linear in the second variable; equivalently, an $E$-valued sesquilinear form on $V$.
- `herm`: the proposition `hT.IsSymm`, asserting Hermitian symmetry of `hT`.
- `nondeg`: the proposition `hT.Nondegenerate`, asserting nondegeneracy of `hT`.
- `rank`: a natural number.
- `rank_eq`: the equality $\operatorname{finrank}_E V = \texttt{rank}$.
- `frame`: a basis of $V$ over $E$ indexed by $\operatorname{Fin}(\texttt{rank})$.
- `sig`: a function from ring homomorphisms $E \to \mathbb C$ to pairs of natural numbers.
- `L0`: a submodule of $V$ over the ring of integers $\mathcal O_E$.
- `standardTuple_isLattice`: the proposition `Submodule.IsLattice E L0`.
- `baseLattice_isUnimodular`: the proposition `Formalism.HermitianLatticesTheory.IsUnimodular hT L0`.

## D4. `Formalism.BasicNotions.HSpace.gram`

For implicit $E$ with the assumptions of D3 and an explicit $S : \texttt{HSpace } E$, this defines a square matrix over $E$, indexed by $\operatorname{Fin}(S.\texttt{rank})$. Its entry in row $i$ and column $j$ is

$$
S.\texttt{hT}\,(S.\texttt{frame}\,i)\,(S.\texttt{frame}\,j).
$$

## D5. `Formalism.BasicNotions.HSpace.hD`

For implicit $E$ with the assumptions of D3, an explicit $S : \texttt{HSpace } E$, and explicit $x,y : S.V$, this defines an element of $E$ by

$$
S.\texttt{hD}\,x\,y = S.\texttt{hT}\,y\,x.
$$

Thus it is the same form as `hT` with the two arguments interchanged.

## D6. `Formalism.BasicNotions.HSpace.SigOK`

For implicit $E$ with the assumptions of D3 and an explicit $S : \texttt{HSpace } E$, this is the proposition: for every ring homomorphism $\tau : E \to \mathbb C$, the matrix obtained from $S.\texttt{gram}$ by applying $\tau$ to every entry has signature $(S.\texttt{sig}\,\tau).1$ and $(S.\texttt{sig}\,\tau).2$ in the sense of `Formalism.UG.HasSignature`. That is, for every $\tau$,

$$
\texttt{Formalism.UG.HasSignature}
\bigl(S.\texttt{gram with entries mapped by }\tau\bigr)
(S.\texttt{sig}\,\tau).1
(S.\texttt{sig}\,\tau).2
$$

holds.

## D7. `Formalism.BasicNotions.HSpace.IsDefinite`

For implicit $E$ with the assumptions of D3 and an explicit $S : \texttt{HSpace } E$, this is the proposition: for every $\tau : E \to \mathbb C$, either

$$
S.\texttt{sig}\,\tau = (S.\texttt{rank}, 0)
$$

or

$$
S.\texttt{sig}\,\tau = (0, S.\texttt{rank}).
$$

## D8. `Formalism.BasicNotions.HSpace.IsPosDef`

For implicit $E$ with the assumptions of D3 and an explicit $S : \texttt{HSpace } E$, this is the proposition: for every $\tau : E \to \mathbb C$,

$$
S.\texttt{sig}\,\tau = (S.\texttt{rank}, 0).
$$

## D9. `Formalism.BasicNotions.HSpace.IsDefOneSign`

For implicit $E$ with the assumptions of D3 and an explicit $S : \texttt{HSpace } E$, this is the proposition that either:

- for every $\tau : E \to \mathbb C$, $S.\texttt{sig}\,\tau = (S.\texttt{rank}, 0)$, or
- for every $\tau : E \to \mathbb C$, $S.\texttt{sig}\,\tau = (0, S.\texttt{rank})$.

This is a disjunction of two uniform sign conditions, not a pointwise disjunction.

## D10. `Formalism.BasicNotions.HSpace.IsIsomEmb`

For implicit $E$ with the assumptions of D3, explicit $S,S' : \texttt{HSpace } E$, and an explicit $E$-linear map $\iota : S.V \to S'.V$, this is the proposition: for every $x,y : S.V$,

$$
S'.\texttt{hT}\,(\iota x)\,(\iota y) = S.\texttt{hT}\,x\,y.
$$

No injectivity or surjectivity of $\iota$ is part of this definition.

## D11. `Formalism.BasicNotions.sigYD`

For an explicit $R : \texttt{Formalism.BasicNotions.Ranks}$ and an explicit $j : \mathbb N$, this defines a pair of natural numbers:

$$
\texttt{sigYD}\,R\,j =
\left(
R.\texttt{rankY}\,j - \frac{R.m - j}{2},
\frac{R.m - j}{2}
\right).
$$

The subtraction and division are natural-number subtraction and division.

## D12. `Formalism.BasicNotions.Spaces`

For an explicit $R : \texttt{Formalism.BasicNotions.Ranks}$ and explicit types $F,E$ in `Type`, with implicit assumptions `Field F`, `NumberField F`, `Field E`, `NumberField E`, `StarRing E`, and `Algebra F E`, this is a structure in `Type`. Its fields, in order, are:

- `cm`: an element of `CMData F E`.
- `T`: a natural number.
- `T_prime`: the proposition that `T` is prime.
- `X`: a function $\mathbb N \to \texttt{HSpace } E$.
- `X_sig`: for every $j$, the proposition $(X\,j).\texttt{SigOK}$.
- `X_rank`: for every $j$, if $j \le R.m$, then $(X\,j).\texttt{rank} = R.N\,j$.
- `X_def`: for every $j$, if $j \le R.m$, then $(X\,j).\texttt{IsDefinite}$.
- `X'`: an element of `HSpace E`.
- `X'_sig`: the proposition $X'.\texttt{SigOK}$.
- `X'_rank`: the equality $X'.\texttt{rank} = R.\texttt{rankX}'$.
- `iX'`: an $E$-linear map from $X'.V$ to $(X\,R.m).V$.
- `iX'_isom`: the proposition $\texttt{HSpace.IsIsomEmb } X' (X\,R.m)\, iX'$.
- `z`: an element of $(X\,R.m).V$.
- `z_anis`: the inequality $(X\,R.m).\texttt{hT}\,z\,z \ne 0$.
- `z_orth`: for every $x : X'.V$, the equality $(X\,R.m).\texttt{hT}\,(iX'\,x)\,z = 0$.
- `Y`: a function $\mathbb N \to \texttt{HSpace } E$.
- `Y_sig`: for every $j$, the proposition $(Y\,j).\texttt{SigOK}$.
- `Y_rank`: for every $j$, if $j \le R.m$, then $(Y\,j).\texttt{rank} = R.\texttt{rankY}\,j$.
- `iXY`: for every $j$, an $E$-linear map $(X\,j).V \to (Y\,j).V$.
- `iXY_isom`: for every $j$, if $j < R.m$, then $\texttt{HSpace.IsIsomEmb } (X\,j)\,(Y\,j)\,(iXY\,j)$.
- `eYm`: an $E$-linear equivalence $X'.V \simeq (Y\,R.m).V$.
- `eYm_isom`: the proposition $\texttt{HSpace.IsIsomEmb } X' (Y\,R.m)\, eYm.\texttt{toLinearMap}$.
- `zm`: an element of $(Y\,0).V$.
- `zm_norm`: the equality $(Y\,0).\texttt{hT}\,zm\,zm = -(T : E)$, where $T$ is cast into $E$.
- `zm_orth`: for every $x : (X\,0).V$, the equality $(Y\,0).\texttt{hT}\,(iXY\,0\,x)\,zm = 0$.
- `hypE`: a function $\operatorname{Fin}(R.\texttt{rS}) \to (Y\,0).V$.
- `hypF`: a function $\operatorname{Fin}(R.\texttt{rS}) \to (Y\,0).V$.
- `hyp_ee`: for all $i,i' : \operatorname{Fin}(R.\texttt{rS})$,
  

$$
(Y\,0).\texttt{hT}\,(\texttt{hypE}\,i)\,(\texttt{hypE}\,i') = 0.
$$

- `hyp_ff`: for all $i,i' : \operatorname{Fin}(R.\texttt{rS})$,
  

$$
(Y\,0).\texttt{hT}\,(\texttt{hypF}\,i)\,(\texttt{hypF}\,i') = 0.
$$

- `hyp_ef`: for all $i,i' : \operatorname{Fin}(R.\texttt{rS})$,
  

$$
(Y\,0).\texttt{hT}\,(\texttt{hypE}\,i)\,(\texttt{hypF}\,i') =
  \begin{cases}
  1, & i=i',\\
  0, & i\ne i'.
  \end{cases}
$$

- `hyp_orthX`: for all $i : \operatorname{Fin}(R.\texttt{rS})$ and $x : (X\,0).V$, both
  

$$
(Y\,0).\texttt{hT}\,(iXY\,0\,x)\,(\texttt{hypE}\,i) = 0
$$

  and
  

$$
(Y\,0).\texttt{hT}\,(iXY\,0\,x)\,(\texttt{hypF}\,i) = 0.
$$

- `hyp_orthz`: for every $i : \operatorname{Fin}(R.\texttt{rS})$, both
  

$$
(Y\,0).\texttt{hT}\,zm\,(\texttt{hypE}\,i) = 0
$$

  and
  

$$
(Y\,0).\texttt{hT}\,zm\,(\texttt{hypF}\,i) = 0.
$$

- `baseSpace_signature_eq`: for every $\tau : E \to \mathbb C$,
  

$$
(Y\,0).\texttt{sig}\,\tau = R.\texttt{sigY0}.
$$

- `W`: a function $\mathbb N \to \texttt{HSpace } E$.
- `W_sig`: for every $j$, the proposition $(W\,j).\texttt{SigOK}$.
- `W_rank`: for every $j$, if $1 \le j$ and $j \le R.m$, then $(W\,j).\texttt{rank} = R.r$.
- `W_sigval`: for every $j$, if $1 \le j$ and $j \le R.m$, then for every $\tau : E \to \mathbb C$,
  

$$
(W\,j).\texttt{sig}\,\tau = R.\texttt{sigW}\,j.
$$

- `baseSpace_isometric_graded`: for every $j$, if $1 \le j$ and $j \le R.m$, then there exist an equivalence
  

$$
e : \operatorname{Fin}((Y\,0).\texttt{rank}) \simeq \operatorname{Fin}((W\,j).\texttt{rank})
$$

  and an invertible matrix $g$ over
  

$$
A = E \otimes_F \operatorname{FiniteAdeleRing}(\mathcal O_F,F),
$$

  indexed by $\operatorname{Fin}((W\,j).\texttt{rank})$, such that
  

$$
\operatorname{cT}_{\sigma}(g)\,
  \bigl(\text{the }(e,e)\text{-reindexed Gram matrix of }Y\,0
  \text{ with entries sent by }\operatorname{incl}\bigr)\,
  g
  =
  \bigl(\text{the Gram matrix of }W\,j
  \text{ with entries sent by }\operatorname{incl}\bigr),
$$

  where $\sigma = \texttt{Formalism.UG.sigR}(S.\texttt{cm}.\texttt{sig}, A)$, the map $\operatorname{incl}$ is `Formalism.UG.inclE` for $A$, and $\operatorname{cT}_{\sigma}$ applies $\sigma$ to every entry and then transposes.
- `V`: a function $\mathbb N \to \texttt{HSpace } E$.
- `V_sig`: for every $j$, the proposition $(V\,j).\texttt{SigOK}$.
- `V_rank`: for every $j$, if $1 \le j$ and $j \le R.m$, then $(V\,j).\texttt{rank} = R.nV$.
- `Vneg`: a function $\mathbb N \to \operatorname{Bool}$.
- `V_std`: for every $j$, if $1 \le j$ and $j \le R.m$, then
  

$$
\texttt{Formalism.HermitianLatticesTheory.IsOrthoLattice}\,
  h_j\,(V\,j).\texttt{L0}\,R.nV
$$

  holds, where $h_j$ is $-(V\,j).\texttt{hT}$ if `Vneg j` is true, and is $(V\,j).\texttt{hT}$ otherwise.

## D13. `Formalism.BasicNotions.Spaces.bridge_hD`

This is a closed proposition. It states: for every type $E$ in `Type` with `Field E`, `NumberField E`, and `StarRing E`, for every $S : \texttt{HSpace } E$, and for every $x,y : S.V$,

$$
S.\texttt{hD}\,x\,y = \operatorname{star}(S.\texttt{hT}\,x\,y).
$$

Since $S.\texttt{hD}\,x\,y = S.\texttt{hT}\,y\,x$, this is equivalently the statement

$$
S.\texttt{hT}\,y\,x = \operatorname{star}(S.\texttt{hT}\,x\,y)
$$

for all $x,y$.

## D14. `Formalism.BasicNotions.Spaces.bridge_sigRank`

This is a closed proposition. It states: for every type $E$ in `Type` with `Field E`, `NumberField E`, and `StarRing E`, for every $S : \texttt{HSpace } E$, if $S.\texttt{SigOK}$ holds, then for every $\tau : E \to \mathbb C$,

$$
(S.\texttt{sig}\,\tau).1 + (S.\texttt{sig}\,\tau).2 = S.\texttt{rank}.
$$

## D15. `Formalism.BasicNotions.BaseSpacePosDef`

With the section variables $R,F,E$ and their assumptions, this is the proposition: for every $S : \texttt{Spaces } R F E$, the space $S.X\,0$ is positive definite, i.e.

$$
(S.X\,0).\texttt{IsPosDef}.
$$

## D16. `Formalism.BasicNotions.FactXmDef`

With the section variables $R,F,E$ and their assumptions, this is the proposition: for every $S : \texttt{Spaces } R F E$,

- $S.X'$ is definite, i.e. $S.X'.\texttt{IsDefinite}$;
- $S.Y\,R.m$ is definite, i.e. $(S.Y\,R.m).\texttt{IsDefinite}$;
- for every $\tau : E \to \mathbb C$, the equivalence
  

$$
(S.X\,R.m).\texttt{sig}\,\tau = (R.N\,R.m, 0)
  \Longleftrightarrow
  S.X'.\texttt{sig}\,\tau = (R.\texttt{rankX}', 0)
$$

  holds.

## D17. `Formalism.BasicNotions.FactVSig`

With the section variables $R,F,E$ and their assumptions, this is the proposition: for every $S : \texttt{Spaces } R F E$, every natural number $j$, if $1 \le j$ and $j \le R.m$, then for every $\tau : E \to \mathbb C$,

$$
(S.V\,j).\texttt{sig}\,\tau =
\begin{cases}
(0, R.nV), & \text{if } S.\texttt{Vneg}\,j \text{ is true},\\
(R.nV, 0), & \text{otherwise}.
\end{cases}
$$

## D18. `Formalism.BasicNotions.FactWmPosDef`

With the section variables $R,F,E$ and their assumptions, this is the proposition: for every $S : \texttt{Spaces } R F E$, the space $S.W\,R.m$ is positive definite, i.e.

$$
(S.W\,R.m).\texttt{IsPosDef}.
$$

## D19. `Formalism.BasicNotions.FactSigYD`

With the section variables $R,F,E$ and their assumptions, this is the proposition consisting of the conjunction of the following two equalities:

- $\texttt{sigYD}\,R\,0 = R.\texttt{sigY0}$;
- $\texttt{sigYD}\,R\,R.m = (R.\texttt{rankY}\,R.m, 0)$.
