---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FIwasawaA.lean"
declarations: ["Formalism.UG.P.fIwasawa_antiJ", "Formalism.UG.P.fIwasawa_antiJ_mul_antiJ"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "821799a57428bb1d258c37c9c4e9cd9303df85b88a8d67fc87279056ecf5ee89", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 12, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.UG.P` and in the section `FIwasawaGen`. It opens the namespaces `Formalism.UG` and `Matrix`.

Throughout, `L` is a type in `Type 0`, equipped with a field structure. There is a ring homomorphism $\sigma : L \to L$, and a natural number $n$. In every declaration below, `L` and the field structure are implicit parameters, $n$ is implicit, and $\sigma$ is explicit whenever it occurs. Some declarations do not use $\sigma$, so it is not a parameter there.

Let $r : \mathrm{Fin}(n) \to \mathrm{Fin}(n)$ be the order-reversing involution, so $r(i)$ is the index with value $n-1-i$ and $r(r(i))=i$. Let

$$
J = \operatorname{antiJ}(L,n),
$$

so $J_{ij}=1$ when $i+j+1=n$, equivalently when $j=r(i)$, and $J_{ij}=0$ otherwise.

For a matrix $M$ over $L$, let $cT_\sigma(M)$ be the transpose of the matrix obtained by applying $\sigma$ entrywise. Thus

$$
cT_\sigma(M)_{ij} = \sigma(M_{ji}).
$$

The reference declaration `Formalism.UG.cT` gives this operation, and `Formalism.UG.cT_mul` gives the multiplication rule

$$
cT_\sigma(AB)=cT_\sigma(B)\,cT_\sigma(A).
$$

The subgroup $GU(\sigma,n)$ is the subgroup of $GL(\mathrm{Fin}(n),L)$ associated with the matrix $J$; its membership condition is exactly the predicate `Formalism.UG.P.fIwasawaUn` defined below.

No declaration in this module is noncomputable.

---

## D1. `Formalism.UG.P.fIwasawaH`

For vectors $x,y : \mathrm{Fin}(n) \to L$, define

$$
\operatorname{fIwasawaH}(\sigma,x,y)
=
\sum_{j : \mathrm{Fin}(n)}
\sigma\bigl(x(r(j))\bigr)\, y(j).
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, and $x,y$ explicit. The result lies in $L$. For $n=0$, the sum is empty.

---

## D2. `Formalism.UG.P.fIwasawaUn`

For a square matrix $M : \mathrm{Matrix}(\mathrm{Fin}(n),\mathrm{Fin}(n),L)$, define the proposition

$$
\operatorname{fIwasawaUn}(\sigma,M)
\quad:\Longleftrightarrow\quad
cT_\sigma(M)\, J\, M = J.
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, and $M$ explicit. This is a predicate on square matrices.

---

## D3. `Formalism.UG.P.fIwasawa_antiJ`

For all $i,j : \mathrm{Fin}(n)$,

$$
J_{ij}
=
\begin{cases}
1,& j = r(i),\\
0,& j \neq r(i).
\end{cases}
$$

The parameters are: `L` implicit, the field structure implicit, $n$ implicit, and $i,j$ explicit. The homomorphism $\sigma$ is not involved.

Proof: unfold the definition of $J$. Using the inequalities $i<n$ and $j<n$, one proves

$$
i+j+1=n
\quad\Longleftrightarrow\quad
j=r(i).
$$

Then the two cases $j=r(i)$ and $j\neq r(i)$ give the stated values.

---

## D4. `Formalism.UG.P.fIwasawa_gram`

For every square matrix $M$ and all $a,b : \mathrm{Fin}(n)$,

$$
\bigl(cT_\sigma(M)\, J\, M\bigr)_{ab}
=
\operatorname{fIwasawaH}\bigl(\sigma,
  (i \mapsto M_{ia}),
  (i \mapsto M_{ib})\bigr).
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, $M$ explicit, and $a,b$ explicit.

Proof: unfold the definition of `Formalism.UG.P.fIwasawaH` and apply matrix multiplication twice. The entry formula for $cT_\sigma$ is used, together with D3, which shows that the intermediate sum over the matrix $J$ collapses to the single index $r(k)$. Using $r(r(k))=k$, the resulting summand is

$$
\sigma(M_{r(k),a})\, M_{kb},
$$

which is exactly the $k$-term of the displayed Hermitian form on the two columns of $M$.

---

## D5. `Formalism.UG.P.fIwasawa_H_single_left`

Let $p : \mathrm{Fin}(n)$, let $w : \mathrm{Fin}(n)\to L$, and let $e_p$ be the standard basis vector equal to $1$ at $p$ and $0$ elsewhere. Then

$$
\operatorname{fIwasawaH}(\sigma,e_p,w)
=
w(r(p)).
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, $p$ explicit, and $w$ explicit.

Proof: unfold the definition of `Formalism.UG.P.fIwasawaH`. In the sum over $j$, the term $e_p(r(j))$ is nonzero only when $r(j)=p$, equivalently $j=r(p)$. The sum therefore collapses to the single term $j=r(p)$, where $e_p(r(p))=1$. The value is $w(r(p))$.

---

## D6. `Formalism.UG.P.fIwasawa_un_of_isometry`

Let $M$ be a square matrix. Suppose that for all vectors $x,y : \mathrm{Fin}(n)\to L$,

$$
\operatorname{fIwasawaH}(\sigma,Mx,My)
=
\operatorname{fIwasawaH}(\sigma,x,y),
$$

where $Mx$ denotes matrix-vector multiplication. Then

$$
\operatorname{fIwasawaUn}(\sigma,M).
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, $M$ explicit, and the isometry hypothesis explicit.

Proof: prove the matrix equality entrywise. For each $a$, the $a$-th column of $M$ is the vector $M e_a$. By D4, the $(a,b)$-entry of $cT_\sigma(M)JM$ is

$$
\operatorname{fIwasawaH}(\sigma,M e_a,M e_b).
$$

The isometry hypothesis rewrites this as

$$
\operatorname{fIwasawaH}(\sigma,e_a,e_b).
$$

By D5, this is the $r(a)$-coordinate of $e_b$, which is $1$ when $b=r(a)$ and $0$ otherwise. By D3, this agrees with $J_{ab}$. Hence $cT_\sigma(M)JM=J$.

---

## D7. `Formalism.UG.P.fIwasawa_un_mul`

Let $A,B$ be square matrices. If

$$
\operatorname{fIwasawaUn}(\sigma,A)
\quad\text{and}\quad
\operatorname{fIwasawaUn}(\sigma,B),
$$

then

$$
\operatorname{fIwasawaUn}(\sigma,AB).
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, $A,B$ explicit, and the two hypotheses explicit.

Proof: unfold `Formalism.UG.P.fIwasawaUn`. Use the reference multiplication rule `Formalism.UG.cT_mul`, namely

$$
cT_\sigma(AB)=cT_\sigma(B)\,cT_\sigma(A).
$$

Then reassociate:

$$
cT_\sigma(B)\,cT_\sigma(A)\,J\,A\,B
=
cT_\sigma(B)\,
\bigl(cT_\sigma(A)\,J\,A\bigr)\,
B.
$$

The hypothesis for $A$ replaces the inner factor $cT_\sigma(A)JA$ by $J$. Then the hypothesis for $B$ replaces $cT_\sigma(B)JB$ by $J$. This gives the required equality.

---

## D8. `Formalism.UG.P.fIwasawa_antiJ_mul_antiJ`

For $J=\operatorname{antiJ}(L,n)$,

$$
J\cdot J = 1,
$$

where $1$ is the identity matrix. The parameters are: `L` implicit, the field structure implicit, and $n$ implicit. The homomorphism $\sigma$ is not involved.

Proof: compute the $(i,j)$-entry of $J\cdot J$, which is

$$
\sum_{k:\mathrm{Fin}(n)} J_{ik}J_{kj}.
$$

By D3, $J_{ik}$ is nonzero only for $k=r(i)$. Thus the sum collapses to the single term with $k=r(i)$. Then $J_{r(i),j}$ is nonzero exactly when $j=r(r(i))=i$. Hence the entry is $1$ when $i=j$ and $0$ otherwise, which is the identity matrix entry.

---

## D9. `Formalism.UG.P.fIwasawaInv`

For a square matrix $M$, define

$$
\operatorname{fIwasawaInv}(\sigma,M)
=
J\,cT_\sigma(M)\,J.
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, and $M$ explicit. This is the candidate inverse matrix for matrices satisfying `Formalism.UG.P.fIwasawaUn`.

---

## D10. `Formalism.UG.P.fIwasawa_inv_mul`

Let $M$ be a square matrix and suppose

$$
\operatorname{fIwasawaUn}(\sigma,M).
$$

Then

$$
\operatorname{fIwasawaInv}(\sigma,M)\,M = 1.
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, $M$ explicit, and the hypothesis explicit.

Proof: unfold `Formalism.UG.P.fIwasawaInv`. Reassociate the product as

$$
J\,\bigl(cT_\sigma(M)\,J\,M\bigr).
$$

The hypothesis says the inner factor is $J$. Therefore the product becomes $J\cdot J$, which equals the identity by D8.

---

## D11. `Formalism.UG.P.fIwasawa_mul_inv`

Let $M$ be a square matrix and suppose

$$
\operatorname{fIwasawaUn}(\sigma,M).
$$

Then

$$
M\,\operatorname{fIwasawaInv}(\sigma,M) = 1.
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, $M$ explicit, and the hypothesis explicit.

Proof: D10 gives

$$
\operatorname{fIwasawaInv}(\sigma,M)\,M = 1.
$$

For square matrices over a field, a left inverse is also a right inverse. Therefore $M\operatorname{fIwasawaInv}(\sigma,M)=1$.

---

## D12. `Formalism.UG.P.fIwasawaMk`

Let $M$ be a square matrix and suppose

$$
\operatorname{fIwasawaUn}(\sigma,M).
$$

Then `Formalism.UG.P.fIwasawaMk` constructs an element of $GU(\sigma,n)$. Its underlying invertible matrix is $M$, and its inverse in the general linear group is

$$
\operatorname{fIwasawaInv}(\sigma,M).
$$

The two inverse laws are supplied by D11 and D10, respectively. The subgroup membership proof is exactly the hypothesis $\operatorname{fIwasawaUn}(\sigma,M)$.

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, $M$ explicit, and the hypothesis explicit.

---

## D13. `Formalism.UG.P.fIwasawa_mk_val`

Let $M$ be a square matrix and suppose $\operatorname{fIwasawaUn}(\sigma,M)$. After coercing the subgroup element constructed in D12 from $GU(\sigma,n)$ to the general linear group and then to a matrix, the result is $M$:

$$
\bigl(\operatorname{fIwasawaMk}(\sigma,M,hM)\bigr)_{\text{matrix}} = M.
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, $M$ explicit, and the hypothesis $hM$ explicit.

Proof: the equality holds by definition, so it is proved by reflexivity.

---

## D14. `Formalism.UG.P.fIwasawa_mem_un`

For every element $g\in GU(\sigma,n)$, the underlying matrix of $g$ satisfies

$$
\operatorname{fIwasawaUn}\bigl(\sigma,\text{underlying matrix of }g\bigr).
$$

The parameters are: `L` implicit, the field structure implicit, $\sigma$ explicit, $n$ implicit, and $g$ explicit.

Proof: an element of $GU(\sigma,n)$ consists of an element of $GL(\mathrm{Fin}(n),L)$ together with a proof that it belongs to $GU(\sigma,n)$. Since the subgroup membership condition is definitionally $\operatorname{fIwasawaUn}$, the required proof is obtained by projecting the second component of $g$.
