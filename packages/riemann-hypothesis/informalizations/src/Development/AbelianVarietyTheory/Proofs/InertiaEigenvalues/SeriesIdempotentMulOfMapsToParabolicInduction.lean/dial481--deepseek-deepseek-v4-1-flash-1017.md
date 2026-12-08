---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SeriesIdempotentMulOfMapsToParabolicInduction.lean"
declarations: ["GlobalTheory.SerSys.Prod.blk_eq_par", "GlobalTheory.SerSys.Prod.exists_eq_par", "GlobalTheory.SerSys.Prod.single_mul_eN", "GlobalTheory.SerSys.Prod.vanish"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "694aa3d94986e3cda75df0f5d941d8c1f9ec648f1a17106f5dc937e27929d3ea", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 2, "verified": 4, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `GlobalTheory.SerSys.Prod`. It uses classical choice and opens the namespaces needed for polynomials, `GlobalTheory.GLq`, `GlobalTheory.GLp`, `GlobalTheory.GLp.Supp`, `GlobalTheory.SerSys`, arithmetic cylinders, tensor products, `GlobalTheory.GLq.Opp`, and monoid algebras.

For D1–D5, the ambient variables are a natural number $g$ with a proof that $g$ is prime, and natural numbers $a,b$; the primality proof is a typeclass assumption and $g,a,b$ are implicit. For D6, $g$ is an explicit parameter, together with an explicit primality instance. The notation $G_n$ means $GL(\mathrm{Fin}\,n,\mathbb Z/g\mathbb Z)$, and $M_n$ means $\mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,n,\mathbb Z/g\mathbb Z)$. The canonical equivalence $\mathrm{Fin}\,a\oplus\mathrm{Fin}\,b\simeq \mathrm{Fin}(a+b)$ is denoted below by $\sigma_0$. All vector spaces $U,V,W,W'$ mentioned are types in `Type`, not in a higher universe, and carry additive commutative group and complex module structures as stated. The structure `Sys g` is also in `Type`.

---

## D1. `GlobalTheory.SerSys.Prod.blk_eq_par`

**Statement.** Let $g$ be prime and let $a,b$ be natural numbers. For $x\in G_a$ and $y\in G_b$, the block matrix `blk a b (a+b) x y` is equal to the parabolic matrix `par σ₀ x 0 y`. More explicitly, `blk a b (a+b) x y` is the unit matrix with top-left block $x$, bottom-right block $y$, and zero elsewhere; `par σ₀ x 0 y` is the unit obtained from the block matrix with top-left $x$, top-right the zero $a\times b$ matrix, bottom-left zero, and bottom-right $y$, reindexed by $\sigma_0$.

**Proof.** The proof compares the two matrices entry by entry. A private auxiliary lemma identifies `entN M i j`, for $i,j<N$, with the ordinary matrix entry $M_{\langle i,h_i\rangle,\langle j,h_j\rangle}$. Using this, one checks that the defining entrywise formula for `blk` agrees with the entries of `par σ₀ x 0 y`; the four cases correspond to the two summands $\mathrm{Fin}\,a$ and $\mathrm{Fin}\,b$. The equality of matrices is then converted into equality of units using `par_apply` and `Units.ext`, together with the fact that `toG` of a unit matrix returns that unit.

---

## D2. `GlobalTheory.SerSys.Prod.exists_eq_par`

**Statement.** Let $g$ be prime and let $a,b$ be natural numbers. Let $u\in G_{a+b}$. Assume:

1. `InPar a (u : M_{a+b})`, i.e. every entry of $u$ whose column index is $<a$ and whose row index is $\ge a$ is zero;
2. the top-left $a\times a$ block `tl a (u : M_{a+b})` is the identity matrix;
3. the bottom-right $b\times b$ block `br a b (u : M_{a+b})` is the identity matrix.

Then there exists a matrix $B:\mathrm{Matrix}(\mathrm{Fin}\,a,\mathrm{Fin}\,b,\mathbb Z/g\mathbb Z)$ such that

$$
u=\mathrm{par}(\sigma_0,1,B,1),
$$

where the two $1$'s are the identity elements of $G_a$ and $G_b$, respectively.

**Proof.** One takes $B$ to be the top-right block of $u$, namely the matrix whose $(i,j)$-entry is the $(\sigma_0(\mathrm{inl}\,i),\sigma_0(\mathrm{inr}\,j))$-entry of $u$. The lower-left vanishing condition and the two identity-block hypotheses show that the underlying matrix of $u$ is exactly the block matrix with blocks $1,B,0,1$. This is an entrywise argument using the private identification of `entN` with ordinary entries and splitting indices through $\mathrm{Fin}\,a\oplus\mathrm{Fin}\,b$. Finally `par_apply` identifies the matrix of $\mathrm{par}(\sigma_0,1,B,1)$ with that same block matrix, and `Units.ext` gives equality of units.

---

## D3. `GlobalTheory.SerSys.Prod.single_mul_eN`

**Statement.** Let $g$ be prime and let $a,b,n$ be natural numbers. Let

$$
\sigma:\mathrm{Fin}\,a\oplus\mathrm{Fin}\,b\simeq\mathrm{Fin}\,n
$$

and let $B:\mathrm{Matrix}(\mathrm{Fin}\,a,\mathrm{Fin}\,b,\mathbb Z/g\mathbb Z)$. In the monoid algebra $\mathbb C[G_n]$, let $e_N$ denote `eN g σ`. Then the basis element supported at the parabolic element $\mathrm{par}(\sigma,1,B,1)$ with coefficient $1$ satisfies

$$
\mathrm{single}(\mathrm{par}(\sigma,1,B,1),1)\cdot e_N=e_N.
$$

Here $e_N$ is the idempotent

$$
e_N=\sum_{C:\mathrm{Matrix}(\mathrm{Fin}\,a,\mathrm{Fin}\,b,\mathbb Z/g\mathbb Z)}
\mathrm{single}(\mathrm{par}(\sigma,1,C,1),(g_{\mathbb C}^{ab})^{-1}),
$$

where $g_{\mathbb C}$ is the complex number $g$.

**Proof.** One unfolds the definition of `eN` and distributes multiplication by the single basis element over the finite sum. The product of two single terms uses `single_mul_single`, and the group multiplication is computed by `par_mul`:

$$
\mathrm{par}(\sigma,1,B,1)\cdot\mathrm{par}(\sigma,1,C,1)
=
\mathrm{par}(\sigma,1,C+B,1).
$$

The sum over $C$ is then reindexed by the bijection $C\mapsto C+B$ on matrices, which preserves the coefficient. The equality follows from commutativity of addition in the matrix entries. The reindexing is the finite-sum equivalence `Equiv.addRight B`.

---

## D4. `GlobalTheory.SerSys.Prod.vanish`

**Statement.** Let $g$ be prime and let $a,b$ be natural numbers. Let $S:\mathrm{Sys}\,g$. Let $U$ be a complex vector space in `Type` with additive commutative group and module structures. Let

$$
\rho:\mathrm{Representation}_{\mathbb C}(G_{a+b},U)
$$

be a representation. Let $F,f_1,f_2\in(\mathbb Z/g\mathbb Z)[X]$, assume $F\neq f_1f_2$, and let $u\in U$. Let $e_N$ be `eN g σ₀`; let $\Phi_A$ be the algebra homomorphism on monoid algebras induced by `inA σ₀`; and let $\Phi_B$ be the algebra homomorphism induced by `inB σ₀`. Then

$$
\rho^{\mathrm{alg}}\!\left(
e_N\cdot \Phi_A(S.e(a,f_1))\cdot \Phi_B(S.e(b,f_2))\cdot S.e(a+b,F)
\right)(u)=0.
$$

Here $\rho^{\mathrm{alg}}$ denotes the algebra action associated to $\rho$.

**Proof.** Write $N=e_N$, $A=\Phi_A(S.e(a,f_1))$, $B=\Phi_B(S.e(b,f_2))$, and let

$$
v=\rho^{\mathrm{alg}}(N\cdot A\cdot B\cdot S.e(a+b,F))(u).
$$

First one proves commutation relations: $N$ commutes with $A$ and with $B$, using `commute_map` together with `eN_comm`; and $A$ commutes with $B$, using `commute_AB`. One also proves idempotence $A\cdot A=A$ and $B\cdot B=B$ by applying the algebra homomorphism to `S.idem`. From these relations one gets $A v=v$ and $B v=v$.

Next, one shows that every $w\in G_{a+b}$ satisfying `InPar a`, `tl a = 1`, and `br a b = 1` acts trivially on $v$. By D2, such a $w$ can be written as $\mathrm{par}(\sigma_0,1,C,1)$. Then D3 gives $\mathrm{single}(w,1)\cdot N=N$, so the action of $w$ fixes $v$.

Using $A v=v$ and the expansion of the induced algebra action, one obtains

$$
\sum_{x\in G_a}(S.e(a,f_1))_x\cdot
\rho(\mathrm{blk}(a,b,a+b,x,1))(v)=v,
$$

and D1 identifies $\mathrm{blk}(a,b,a+b,x,1)$ with the corresponding parabolic element. Similarly,

$$
\sum_{y\in G_b}(S.e(b,f_2))_y\cdot
\rho(\mathrm{blk}(a,b,a+b,1,y))(v)=v.
$$

Together with the already established parabolic-fixed property of $v$, these are exactly the hypotheses of the `mul` field of the system $S$. Hence

$$
\rho^{\mathrm{alg}}(S.e(a+b,f_1f_2))(v)=v.
$$

On the other hand, using centrality `S.central` and orthogonality `S.orth`, one shows

$$
\rho^{\mathrm{alg}}(S.e(a+b,f_1f_2))(v)=0.
$$

Indeed, `S.e(a+b,F)` commutes with $N A B$, and since $f_1f_2\neq F$ (the symmetric form of $hF$), orthogonality gives $S.e(a+b,f_1f_2)\cdot S.e(a+b,F)=0$. Therefore $v=0$, so the original action on $u$ is zero.

---

## D5. `GlobalTheory.SerSys.Prod.has_of_eqv`

**Statement.** Let $g$ be prime and let $a$ be a natural number. Let $S:\mathrm{Sys}\,g$. Let $V$ and $W$ be complex vector spaces in `Type`. Let $n$ be a natural number,

$$
\pi:\mathrm{Representation}_{\mathbb C}(GL_n(\mathbb Q_g),V),\qquad
\sigma:\mathrm{Representation}_{\mathbb C}(GL_a(\mathbb Q_g),W),
$$

let $i:G_a\to G_n$ be a group homomorphism, and let

$$
T:\mathrm{fixK1}(\pi)\to_{\mathbb C}W
$$

be a complex-linear map. Assume that for all $x\in GL_a(\mathbb Z_g)$ and all $u\in\mathrm{fixK1}(\pi)$,

$$
T\bigl(\mathrm{repK}(\pi)(i(\mathrm{red}_{g,a}(x)))(u)\bigr)
=
\sigma(\mathrm{inc}_{g,a}(x))(T(u)).
$$

Let $f\in(\mathbb Z/g\mathbb Z)[X]$ and let $u\in\mathrm{fixK1}(\pi)$. If

$$
T\bigl((\mathrm{repK}(\pi))^{\mathrm{alg}}
(\Phi_i(S.e(a,f)))(u)\bigr)\neq 0,
$$

where $\Phi_i$ is the algebra homomorphism on monoid algebras induced by $i$, then the predicate `Has S σ f` holds.

**Proof.** Put $E=\Phi_i(S.e(a,f))$. First one proves that for every $y\in G_a$ and $w\in\mathrm{fixK1}(\pi)$,

$$
\sigma(\mathrm{lift}_{g,a}(y))(T(w))
=
T\bigl(\mathrm{repK}(\pi)(i(y))(w)\bigr).
$$

This follows from the assumed compatibility with `red` and `inc`, together with the identity `red (invFun red y) = y` (`red_invFun`), because `lift` is defined as `inc` composed with a chosen inverse of `red`.

From this one obtains the key identity: for every $w\in\mathrm{fixK1}(\pi)$,

$$
\mathrm{actK}_\sigma(S.e(a,f))(T(w))
=
T\bigl((\mathrm{repK}(\pi))^{\mathrm{alg}}(E)(w)\bigr).
$$

Both sides are expanded as finite sums over the coefficients of $S.e(a,f)$; the previous lift identity matches the summands.

Now choose the witness

$$
w_0
=
T\bigl((\mathrm{repK}(\pi))^{\mathrm{alg}}(E)(u)\bigr).
$$

To see $w_0\in\mathrm{fixK1}(\sigma)$, use the criterion `mem_principalCongruenceFixedVectors_iff`: for $k\in GL_a(\mathbb Z_g)$ with `red k = 1`, the assumed compatibility gives

$$
\sigma(\mathrm{inc}\,k)(w_0)=w_0.
$$

Finally,

$$
\mathrm{actK}_\sigma(S.e(a,f))(w_0)
=
T\bigl((\mathrm{repK}(\pi))^{\mathrm{alg}}(E)(w_0)\bigr)
=
T\bigl((\mathrm{repK}(\pi))^{\mathrm{alg}}(E\cdot E)(u)\bigr)
=
T\bigl((\mathrm{repK}(\pi))^{\mathrm{alg}}(E)(u)\bigr),
$$

where the last equality uses idempotence $E\cdot E=E$, which follows from `S.idem` and functoriality of the induced algebra homomorphism. This value is nonzero by hypothesis. Hence the defining witness condition for `Has S σ f` is satisfied.

---

## D6. `GlobalTheory.SerSys.Prod.series_of_mapsToProd`

**Statement.** Let $g$ be a natural prime. Let $S:\mathrm{Sys}\,g$. Let $n,a,b$ be natural numbers. Let $V$, $W$, and $W'$ be complex vector spaces in `Type`, with additive commutative group and module structures. Let

$$
\pi:\mathrm{Representation}_{\mathbb C}(GL_n(\mathbb Q_g),V),\quad
\sigma:\mathrm{Representation}_{\mathbb C}(GL_a(\mathbb Q_g),W),\quad
\rho:\mathrm{Representation}_{\mathbb C}(GL_b(\mathbb Q_g),W').
$$

Assume that $\pi$ is irreducible, i.e. `IsIrrRep π`, and assume

$$
\mathrm{MapsToProd}(\pi,\sigma,\rho).
$$

Let $F\in(\mathbb Z/g\mathbb Z)[X]$. If `Has S π F`, then there exist polynomials $f$ and $f'$ in $(\mathbb Z/g\mathbb Z)[X]$ such that

$$
\mathrm{Has}\,S\,\sigma\,f,\qquad
\mathrm{Has}\,S\,\rho\,f',\qquad
F=f\cdot f'.
$$

**Proof.** Unpacking `MapsToProd π σ ρ` gives, in particular, that $n=a+b$, together with unramified characters $\nu_1,\nu_2$ and a nonzero complex-linear map

$$
\Lambda:V\to_{\mathbb C}W\otimes_{\mathbb C}W'
$$

which intertwines $\pi$ with the tensor product $\sigma\otimes\rho$ on the relevant upper-block parabolic matrices, with the determinant characters $\nu_1,\nu_2$ on the two blocks.

From `Has S π F`, choose $v\in\mathrm{fixK1}(\pi)$ with

$$
\mathrm{actK}_\pi(S.e(n,F))(v)\neq 0.
$$

After substituting $n=a+b$, define

$$
v_0=\mathrm{actK}_\pi(S.e(a+b,F))(v).
$$

Using `finite_group_acts_on_fixK1`, one shows $v_0\in\mathrm{fixK1}(\pi)$ and that $v_0$ is fixed by $\mathrm{actK}_\pi(S.e(a+b,F))$, using idempotence of $S.e(a+b,F)$.

An auxiliary lemma, proved inside the module, uses irreducibility of $\pi$ and the decomposition of an arbitrary element of $GL_{a+b}(\mathbb Q_g)$ as an upper-triangular matrix times an element of $\mathrm{inc}(G_{a+b}(\mathbb Z_g))$. It yields some

$$
k\in GL_{a+b}(\mathbb Z_g)
$$

such that

$$
\Lambda(\pi(\mathrm{inc}_{g,a+b}(k))(v_0))\neq 0.
$$

Set

$$
u_1=\pi(\mathrm{inc}_{g,a+b}(k))(v_0)\in\mathrm{fixK1}(\pi),
$$

and let $T_0$ be the restriction of $\Lambda$ to $\mathrm{fixK1}(\pi)$. Then $T_0(u_1)\neq 0$. Using `S.central` and the fixed-vector property of $v_0$, one also shows that $u_1$ is fixed by $\mathrm{actK}_\pi(S.e(a+b,F))$.

Next, one proves that $T_0$ is invariant under the action of $\mathrm{repK}(\pi)(\mathrm{par}(\sigma_0,1,C,1))$ for every matrix $C$. This follows from the parabolic transformation law of $\Lambda$, the unramifiedness of $\nu_1,\nu_2$, and the block computation `levi_par_of_apply_eq_zero_of_lt`. Consequently, the reference theorem `eN_left` gives

$$
T_0\bigl((\mathrm{repK}\,\pi)^{\mathrm{alg}}(e_N)(w)\bigr)
=
T_0(w)
$$

for all $w\in\mathrm{fixK1}(\pi)$, where $e_N=\mathrm{eN}(g,\sigma_0)$.

Using `exists_dual_right` and `exists_dual_left`, choose linear functionals

$$
P:W\otimes_{\mathbb C}W'\to_{\mathbb C}W,\qquad
P':W\otimes_{\mathbb C}W'\to_{\mathbb C}W'
$$

with $P$ nonzero on the relevant tensor and commuting with maps of the form $A\otimes 1$, and $P'$ nonzero and commuting with maps of the form $1\otimes A$. Define

$$
T_A=P\circ T_0,\qquad T_B=P'\circ T_0.
$$

The same parabolic block computation shows that $T_A$ satisfies the compatibility hypothesis of D5 for the group homomorphism `inA σ₀`, and $T_B$ satisfies it for `inB σ₀`. Therefore D5 converts a nonzero value of $T_A$ into `Has S σ f₁`, and a nonzero value of $T_B$ into `Has S ρ f₂`.

Now argue by contradiction: suppose there are no $f_1,f_2$ with `Has S σ f₁`, `Has S ρ f₂`, and $F=f_1f_2$. Choose finite sets $T_a,T_b$ with

$$
\sum_{f\in T_a}S.e(a,f)=1,\qquad
\sum_{f\in T_b}S.e(b,f)=1
$$

using the `sum` field of $S$. For each pair $(f_1,f_2)\in T_a\times T_b$, consider the value

$$
T_0\!\left(
(\mathrm{repK}\,\pi)^{\mathrm{alg}}
\bigl(
e_N\cdot \Phi_A(S.e(a,f_1))\cdot \Phi_B(S.e(b,f_2))\cdot S.e(a+b,F)
\bigr)(u_1)
\right).
$$

If $F\neq f_1f_2$, D4 says this value is zero. If $F=f_1f_2$, then a nonzero value would, by the dual-functional construction above, imply `Has S σ f₁` and `Has S ρ f₂`, contradicting the supposition. Hence every summand is zero.

On the other hand, expanding the identity

$$
1=\left(\sum_{f_1\in T_a}S.e(a,f_1)\right)
   \left(\sum_{f_2\in T_b}S.e(b,f_2)\right)
$$

through the algebra homomorphisms induced by `inA σ₀` and `inB σ₀`, and using the invariance of $u_1$ under $S.e(a+b,F)$ and under $e_N$, shows that $T_0(u_1)$ is the sum of exactly those summands. Since $T_0(u_1)\neq 0$, this is a contradiction. Therefore some pair $f,f'$ with $F=f f'$ exists and satisfies `Has S σ f` and `Has S ρ f'`, as required.
