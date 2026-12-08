---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FIwasawaB.lean"
declarations: ["Formalism.UG.P.fIwasawaP", "Formalism.UG.P.permMatrix_mulVec₂", "Formalism.UG.P.permMatrix_isUnitary_of_commute_rev", "Formalism.UG.P.fIwasawaE", "Formalism.UG.P.fIwasawaInt", "Formalism.UG.P.fIwasawa_int_mul", "Formalism.UG.P.fIwasawa_int_one", "Formalism.UG.P.fIwasawa_K_int"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0ed11b30a0dca1e0fbbda3755889a7335501ce9be1c5048c499e3b4f4242b819", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 5, "verified": 8, "wrong": 2}
---

# Setting

The module lies in the namespace `Formalism.UG.P` and opens `Formalism.UG` and `Matrix`.

There are two ambient settings.

1. In the first part, `L` is a type in `Type` (universe 0) with a field structure, `σ : L →+* L` is a ring endomorphism, and `n : ℕ`. Matrices are `(Fin n) × (Fin n)` matrices over `L`, and vectors are functions `Fin n → L`. The notation `Fin.rev` denotes the order-reversing involution on `Fin n`. I write
   

$$
H_\sigma(x,y)=\sum_{j\in \mathrm{Fin}\,n}\sigma(x(\mathrm{rev}\,j))\,y_j
$$

   for the referenced `Formalism.UG.P.fIwasawaH σ x y`.

2. In the second part, `L` additionally carries a valuation
   

$$
v=\mathtt{Valued.v}:L\to \mathrm{WithZero}(\mathrm{Multiplicative}\,\mathbb Z).
$$

   The same `σ` and `n` are ambient. The referenced notions `fIwasawaUn`, `fIwasawaInv`, `fIwasawaMk`, `KU`, `intL`, `antiJ`, and `cT` are used as in the reference material.

No declaration in the module is marked noncomputable. In each declaration below, `L` and `n` are implicit parameters unless otherwise stated; the explicitly listed arguments are explicit.

---

## D1. `Formalism.UG.P.fIwasawaP`

For a field `L`, a natural number `n`, and an explicit permutation `π` of `Fin n`, this defines the matrix

$$
P_\pi:\mathrm{Matrix}\,(\mathrm{Fin}\,n)\,(\mathrm{Fin}\,n)\,L
$$

by

$$
(P_\pi)_{ij}=
\begin{cases}
1,& \pi(i)=j,\\
0,& \pi(i)\ne j.
\end{cases}
$$

Equivalently, its `j`-th column has a `1` in row `π^{-1}(j)` and zeros elsewhere.

---

## D2. `Formalism.UG.P.permMatrix_mulVec₂`

For an explicit permutation `π` of `Fin n` and an explicit vector `w : Fin n → L`, the matrix-vector product satisfies

$$
P_\pi *_{\mathrm{v}} w = \lambda i.\, w(\pi(i)).
$$

The proof applies function extensionality, unfolds `fIwasawaP`, matrix-vector multiplication, and dot product, and observes that the sum over `j` collapses to the unique `j` with `π(i)=j`, namely `j=π(i)`.

---

## D3. `Formalism.UG.P.permMatrix_mul_apply₂`

For an explicit permutation `π`, an explicit matrix `M : Matrix (Fin n) (Fin n) L`, and explicit indices `i j : Fin n`,

$$
(P_\pi M)_{ij}=M_{\pi(i),j}.
$$

The proof unfolds `fIwasawaP` and matrix multiplication; in the sum over intermediate indices, only the term with `k=π(i)` survives.

---

## D4. `Formalism.UG.P.permMatrix_isUnitary_of_commute_rev`

Let `σ : L →+* L`. For an explicit permutation `π` of `Fin n`, assume

$$
h_\pi:\quad \forall i,\ \pi(\mathrm{rev}\,i)=\mathrm{rev}(\pi(i)).
$$

Then

$$
\mathtt{fIwasawaUn}\ \sigma\ (P_\pi)
$$

holds.

The proof uses the referenced criterion `Formalism.UG.P.fIwasawa_un_of_isometry`: it suffices to show that the Hermitian form `H_σ` is preserved by multiplication by `P_π`. For vectors `x,y`, D2 gives

$$
(P_\pi x)_i=x(\pi(i)),\qquad (P_\pi y)_i=y(\pi(i)).
$$

Thus

$$
H_\sigma(P_\pi x,P_\pi y)
=\sum_j \sigma(x(\pi(\mathrm{rev}\,j)))\,y(\pi(j)).
$$

Using the commutation hypothesis `h_π`, this becomes

$$
\sum_j \sigma(x(\mathrm{rev}(\pi(j))))\,y(\pi(j)).
$$

Reindexing the sum along the permutation `π` gives exactly `H_σ(x,y)`. Hence the isometry criterion applies.

---

## D5. `Formalism.UG.P.fIwasawaE`

Let `σ : L →+* L`. For explicit vectors `e,z : Fin n → L` and an explicit scalar `c : L`, this defines the matrix

$$
E_{e,z,c}:\mathrm{Matrix}\,(\mathrm{Fin}\,n)\,(\mathrm{Fin}\,n)\,L
$$

by

$$
(E_{e,z,c})_{ij}
=
\delta_{ij}
+z_i\,\sigma(e_{\mathrm{rev}\,j})
-e_i\,\sigma(z_{\mathrm{rev}\,j})
+c\,e_i\,\sigma(e_{\mathrm{rev}\,j}),
$$

where $\delta_{ij}=1$ if $i=j$ and $0$ otherwise.

---

## D6. `Formalism.UG.P.fIwasawa_E_mulVec`

For explicit `e,z : Fin n → L`, `c : L`, and `w : Fin n → L`, the matrix-vector product is

$$
E_{e,z,c} *_{\mathrm{v}} w
=
w+H_\sigma(e,w)\,z-H_\sigma(z,w)\,e
+\bigl(c\,H_\sigma(e,w)\bigr)e.
$$

The proof applies function extensionality, unfolds `fIwasawaE`, `H_σ`, matrix-vector multiplication, and the relevant sum operations, and then simplifies by distributivity and ring normalization.

---

## D7. `Formalism.UG.P.fIwasawa_E_un`

Let `σ : L →+* L`. Assume:

$$
h_\sigma:\quad \forall x,\ \sigma(\sigma(x))=x,
$$

and for explicit `e,z : Fin n → L`, `c : L` assume

$$
H_\sigma(e,e)=0,\qquad H_\sigma(e,z)=0,\qquad
c+\sigma(c)+H_\sigma(z,z)=0.
$$

Then

$$
\mathtt{fIwasawaUn}\ \sigma\ (E_{e,z,c})
$$

holds.

The proof first records the bilinearity of `H_σ` in both arguments: additivity and subtractivity on the left and right, and scalar rules

$$
H_\sigma(t\cdot x,y)=\sigma(t)H_\sigma(x,y),\qquad
H_\sigma(x,t\cdot y)=tH_\sigma(x,y).
$$

Using the involution hypothesis `h_σ`, it also proves the symmetry relation

$$
H_\sigma(y,x)=\sigma(H_\sigma(x,y)).
$$

Then it applies the referenced isometry criterion `Formalism.UG.P.fIwasawa_un_of_isometry`. Using D6, it rewrites `H_σ(E_{e,z,c}w,E_{e,z,c}w')`, expands by the bilinearity and symmetry rules, and uses `H_σ(e,e)=0` and `H_σ(e,z)=0`. The remaining cross term cancels exactly because of the hypothesis

$$
c+\sigma(c)+H_\sigma(z,z)=0.
$$

---

## D8. `Formalism.UG.P.fIwasawaInt`

In the valued-field setting, for an explicit matrix

$$
M:\mathrm{Matrix}\,(\mathrm{Fin}\,n)\,(\mathrm{Fin}\,n)\,L,
$$

the predicate `fIwasawaInt M` is defined by

$$
\forall i,j:\mathrm{Fin}\,n,\quad v(M_{ij})\le 1.
$$

Thus it says that every matrix entry lies in the valuation ring.

---

## D9. `Formalism.UG.P.fIwasawa_int_mul`

For explicit matrices `A,B : Matrix (Fin n) (Fin n) L`, if

$$
\mathtt{fIwasawaInt}\ A
\quad\text{and}\quad
\mathtt{fIwasawaInt}\ B,
$$

then

$$
\mathtt{fIwasawaInt}\ (AB).
$$

The proof writes the `(i,j)`-entry of `AB` as

$$
\sum_k A_{ik}B_{kj}.
$$

For each `k`, the product rule for the valuation gives

$$
v(A_{ik}B_{kj})=v(A_{ik})v(B_{kj})\le 1\cdot 1=1.
$$

The nonarchimedean bound for sums of valuations then gives `v((AB)_{ij}) ≤ 1`.

---

## D10. `Formalism.UG.P.fIwasawa_int_one`

The identity matrix is integral:

$$
\mathtt{fIwasawaInt}\ (1:\mathrm{Matrix}\,(\mathrm{Fin}\,n)\,(\mathrm{Fin}\,n)\,L).
$$

The proof checks entries: diagonal entries are `1`, off-diagonal entries are `0`, and both have valuation at most `1`.

---

## D11. `Formalism.UG.P.fIwasawa_int_inv`

Let `σ : L →+* L`. Assume

$$
h_{\sigma v}:\quad \forall x,\ v(\sigma(x))=v(x).
$$

For an explicit matrix `M : Matrix (Fin n) (Fin n) L`, if

$$
\mathtt{fIwasawaInt}\ M,
$$

then

$$
\mathtt{fIwasawaInt}\ (\mathtt{fIwasawaInv}\ \sigma\ M).
$$

The referenced definition is

$$
\mathtt{fIwasawaInv}\ \sigma\ M=\mathtt{antiJ}\,L\,n\cdot \mathtt{cT}\,\sigma\,M\cdot \mathtt{antiJ}\,L\,n.
$$

The proof first shows that `antiJ L n` is integral, since its entries are only `0` or `1`. It then shows that `cT σ M` is integral: its `(i,j)`-entry is `σ(M_{ji})`, whose valuation equals `v(M_{ji})` by `h_{\sigma v}`, hence is at most `1`. Applying D9 twice gives integrality of the triple product.

---

## D12. `Formalism.UG.P.fIwasawa_int_P`

For an explicit permutation `π : Equiv.Perm (Fin n)`,

$$
\mathtt{fIwasawaInt}\ (P_\pi)
$$

holds, where `P_π = fIwasawaP π`. The proof checks entries of D1: each entry is either `0` or `1`, so its valuation is at most `1`.

---

## D13. `Formalism.UG.P.fIwasawa_int_E`

Let `σ : L →+* L`. Assume

$$
h_{\sigma v}:\quad \forall x,\ v(\sigma(x))=v(x).
$$

For explicit `e,z : Fin n → L` and `c : L`, assume

$$
\forall i,\ v(e_i)\le 1,\qquad
\forall i,\ v(z_i)\le 1,\qquad
v(c)\le 1.
$$

Then

$$
\mathtt{fIwasawaInt}\ (E_{e,z,c}),
$$

where `E_{e,z,c} = fIwasawaE σ e z c`.

The proof checks the displayed entry formula from D5. The diagonal term `δ_{ij}` is integral. For the term

$$
z_i\,\sigma(e_{\mathrm{rev}\,j}),
$$

the valuation is

$$
v(z_i)\,v(\sigma(e_{\mathrm{rev}\,j}))
=v(z_i)\,v(e_{\mathrm{rev}\,j})
\le 1.
$$

The term

$$
e_i\,\sigma(z_{\mathrm{rev}\,j})
$$

is bounded similarly. For the term

$$
c\,e_i\,\sigma(e_{\mathrm{rev}\,j}),
$$

the valuation is

$$
v(c)\,v(e_i)\,v(e_{\mathrm{rev}\,j})\le 1.
$$

Finally the valuation inequalities for sums and differences give the bound for the whole entry.

---

## D14. `Formalism.UG.P.fIwasawa_mk_mem_K`

Let `σ : L →+* L`. Assume

$$
h_{\sigma v}:\quad \forall x,\ v(\sigma(x))=v(x).
$$

For an explicit matrix `M : Matrix (Fin n) (Fin n) L`, assume

$$
h_M:\quad \mathtt{fIwasawaUn}\ \sigma\ M
$$

and

$$
h_I:\quad \mathtt{fIwasawaInt}\ M.
$$

Then

$$
\mathtt{fIwasawaMk}\ \sigma\ M\ h_M\in KU\ \sigma\ n.
$$

The proof first applies D11 to get that `fIwasawaInv σ M` is also integral. To prove membership in `KU σ n`, it is enough to show that the element of `GU σ n` represented by `M` lies in the range of the map on `GL` matrices induced by the inclusion `intL L → L`.

It constructs two matrices over the valuation ring `intL L`: one `A` with entries `M_{ij}` (possible by `h_I`) and one `B` with entries `(fIwasawaInv σ M)_{ij}` (possible by the integrality just obtained). The map from matrices over `intL L` to matrices over `L` is injective. Under this map, `A` becomes `M` and `B` becomes `fIwasawaInv σ M`. The referenced identities

$$
M\cdot \mathtt{fIwasawaInv}\ \sigma\ M=1,\qquad
\mathtt{fIwasawaInv}\ \sigma\ M\cdot M=1
$$

therefore imply `A B = 1` and `B A = 1` over `intL L`. Hence `A` is a unit matrix over `intL L`. Its image in `GL (Fin n) L` is exactly the unit represented by `M`, i.e. `fIwasawaMk σ M h_M`, using the referenced value identity for `fIwasawaMk`. Thus the `GU`-element lies in the range of the integral-points map, and the already-known condition `h_M` gives the other component of the intersection defining `KU`.

---

## D15. `Formalism.UG.P.fIwasawa_K_int`

Let `σ : L →+* L`. For an explicit element

$$
k:GU\ \sigma\ n
$$

and an explicit hypothesis

$$
h_k:k\in KU\ \sigma\ n,
$$

the underlying matrix of `k`,

$$
((k:GL\,(\mathrm{Fin}\,n)\,L):\mathrm{Matrix}\,(\mathrm{Fin}\,n)\,(\mathrm{Fin}\,n)\,L),
$$

is integral:

$$
\mathtt{fIwasawaInt}\ (((k:GL\,(\mathrm{Fin}\,n)\,L):\mathrm{Matrix}\,(\mathrm{Fin}\,n)\,(\mathrm{Fin}\,n)\,L)).
$$

The proof unfolds membership in `KU σ n` as membership in the subgroup of `GU σ n` obtained from `intPts`. The second component of the intersection defining `intPts` gives an element `k'` of `GL (Fin n) (intL L)` whose image under the map induced by `intL L → L` is `k`. For every entry `(i,j)`, the corresponding entry of `k'` is an element of `intL L`, hence has valuation at most `1` by the definition of the valuation integer subring. Therefore each entry of the underlying matrix of `k` has valuation at most `1`, which is exactly `fIwasawaInt`.
