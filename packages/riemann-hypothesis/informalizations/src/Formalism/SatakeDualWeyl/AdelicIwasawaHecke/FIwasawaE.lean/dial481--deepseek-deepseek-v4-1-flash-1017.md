---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FIwasawaE.lean"
declarations: ["Formalism.UG.P.fIwasawa_tri_succ_of_max_pivot", "Formalism.UG.P.fIwasawa_reduce", "Formalism.UG.P.fIwasawa_upper"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "176d07859d1ab8c43605c2b20d68317db5d73593d9737c18efdb6f1da514c969", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

Work over a field $L$. In the module, $L$ is a term of `Type` itself, not a universe-polymorphic variable. There is a fixed ring endomorphism

$$
\sigma : L \to^+ L,
$$

and a natural number $n$. The field $L$ carries the valuation instance

$$
[\mathrm{Valued}\ L\ (\mathrm{WithZero}\ (\mathrm{Multiplicative}\ \mathbb Z))],
$$

whose valuation map is written `Valued.v` and below as $v$. Matrices are square matrices of size $n$ over $L$, with row and column indices in `Fin n`. The order-reversing involution on `Fin n` is written `Fin.rev`; for $i:\mathrm{Fin}\ n$, the value of `Fin.rev i` is $n-1-i$.

The module opens `Formalism.UG` and `Matrix`, and all declarations below live in the namespace `Formalism.UG.P`, inside the section `FIwasawaStepB`. In the ambient variable list, $L$ and $n$ are implicit, the field and valuation assumptions are typeclass-implicit, and $\sigma$ is explicit. The theorems below have explicit hypotheses in the order stated. The module contains only theorems, so there are no noncomputable definitions to record. The notation $M*N$ means matrix multiplication, $M_{ij}$ means the $(i,j)$-entry, and `BlockTriangular id` means that the matrix has zero entries whenever the column index is strictly less than the row index, i.e. $j<i$ implies entry $(i,j)$ is zero.

---

### D1. `Formalism.UG.P.fIwasawa_tri_succ_of_max_pivot`

**Statement.** Let $L,\sigma,n$ be as in Setting. The theorem has the following explicit parameters, in order:

1. $h_\sigma:\forall x:L,\ \sigma(\sigma(x))=x$.
2. $h_{\sigma v}:\forall x:L,\ v(\sigma(x))=v(x)$.
3. $M:\mathrm{Matrix}\ (\mathrm{Fin}\ n)\ (\mathrm{Fin}\ n)\ L$.
4. $h_M:$ `Formalism.UG.P.fIwasawaUn σ M`.
5. $r:\mathbb N$.
6. $h_T:$ `Formalism.UG.P.fIwasawaTri r M`.
7. $\rho:\mathrm{Fin}\ n$.
8. $h_{\rho r}:\rho.\mathrm{val}=r$.
9. $h_\rho:\rho<\mathrm{Fin.rev}\,\rho$.
10. $h_p:M_{\rho\rho}\neq 0$.
11. $h_{\max}:\forall i:\mathrm{Fin}\ n,\ \rho\le i\to i\le \mathrm{Fin.rev}\,\rho\to v(M_{i\rho})\le v(M_{\rho\rho})$.

The conclusion is:

$$
\exists k:\mathrm{Matrix}\ (\mathrm{Fin}\ n)\ (\mathrm{Fin}\ n)\ L,\quad
\text{Formalism.UG.P.fIwasawaKm σ k}
\ \wedge\
\text{Formalism.UG.P.fIwasawaTri (r+1) (k * M)}.
$$

**Proof description.** Put $p=M_{\rho\rho}$ and $q=M_{\mathrm{Fin.rev}\,\rho,\rho}$. Since $h_\rho$ gives $\rho\neq \mathrm{Fin.rev}\,\rho$, the pivot $p$ is nonzero. From `fIwasawa_col_zero`, applied to $M,h_M,r,h_T,\rho,h_{\rho r},h_\rho$, one gets

$$
\forall i:\mathrm{Fin}\ n,\quad \mathrm{Fin.rev}\,\rho<i\implies M_{i\rho}=0.
$$

Define a vector $z$ by

$$
z_t=
\begin{cases}
-\dfrac{M_{t\rho}}{p}, & \rho<t<\mathrm{Fin.rev}\,\rho,\\
0, & \text{otherwise}.
\end{cases}
$$

Thus $z_t=0$ outside the interval between $\rho$ and $\mathrm{Fin.rev}\,\rho$, and for every $t$ strictly between them,

$$
M_{t\rho}=-p\,z_t.
$$

The proof uses two elementary auxiliary facts: if $\rho<t<\mathrm{Fin.rev}\,\rho$, then also $\rho<\mathrm{Fin.rev}\,t<\mathrm{Fin.rev}\,\rho$; and for $p\neq0$, $-p\cdot(-a/p)=a$.

Let

$$
S=\text{fIwasawaH}_{\sigma}(z,z).
$$

Expanding the definition gives

$$
\text{fIwasawaH}_{\sigma}\bigl(z,(M_{k\rho})_k\bigr)=-pS.
$$

Also, using the involution $h_\sigma$ and reindexing the finite sum by `Fin.rev`, one obtains

$$
\sigma(S)=S.
$$

Next, apply `fIwasawa_iso` to $M,h_M,\rho,h_\rho$, which gives

$$
\sum_j \sigma(M_{\mathrm{Fin.rev}\,j,\rho})\,M_{j\rho}=0.
$$

Splitting the sum according to whether $j<\rho$, $j=\rho$, $\rho<j<\mathrm{Fin.rev}\,\rho$, $j=\mathrm{Fin.rev}\,\rho$, or $j>\mathrm{Fin.rev}\,\rho$, and using the relation $M_{t\rho}=-p z_t$ in the middle interval together with the vanishing below $\rho$ and above $\mathrm{Fin.rev}\,\rho$, yields

$$
\sigma(q)\,p+\sigma(p)\,q+\sigma(p)\,p\,S=0.
$$

Define

$$
c=-S-\frac{q}{p}.
$$

Using $\sigma(S)=S$ and the displayed relation, one verifies

$$
c+\sigma(c)+S=0.
$$

The proof then checks integrality of $z,S,c$. If $t$ lies strictly between $\rho$ and $\mathrm{Fin.rev}\,\rho$, the maximum hypothesis $h_{\max}$ gives $v(M_{t\rho})\le v(p)$. Since $M_{t\rho}=-p z_t$, this gives $v(z_t)\le1$. Outside the interval, $z_t=0$, so $v(z_t)\le1$ everywhere. Consequently, using $v(\sigma(x))=v(x)$, the sum $S=\sum_j\sigma(z_{\mathrm{Fin.rev}\,j})z_j$ satisfies $v(S)\le1$. Finally, $h_{\max}$ at $i=\mathrm{Fin.rev}\,\rho$ gives $v(q)\le v(p)$, hence $v(q/p)\le1$, and therefore $v(c)\le1$. Thus $z$, $S$, and $c$ are all integral.

Let $e$ be the vector `Pi.single (Fin.rev ρ) 1`. Its entries have valuation at most $1$. One computes

$$
\text{fIwasawaH}_{\sigma}(e,e)=0,\qquad
\text{fIwasawaH}_{\sigma}(e,z)=0,
$$

because $e$ is supported at $\mathrm{Fin.rev}\,\rho$, while both $\rho$ and $z_\rho$ vanish. Together with $c+\sigma(c)+S=0$, the theorem `fIwasawa_E_un` shows that

$$
E=\text{fIwasawaE}_{\sigma}(e,z,c)
$$

satisfies `fIwasawaUn σ E`. The theorem `fIwasawa_int_E`, using $h_{\sigma v}$ and the integrality of $e,z,c$, shows `fIwasawaInt E`. Hence `fIwasawaKm σ E`.

It remains to prove `fIwasawaTri (r+1) (E*M)`. Take indices $i,j$ with $j.\mathrm{val}<r+1$ and $j<i$. One uses the identity that the $j$-th column of $E*M$ is $E$ applied by `mulVec` to the $j$-th column of $M$.

If $j.\mathrm{val}<r$, then $j<\rho$. The $j$-th column $w_t=M_{tj}$ has $w_\rho=0$ by `fIwasawaTri r M`, and also $w_t=0$ for every $t$ strictly between $\rho$ and $\mathrm{Fin.rev}\,\rho$, again by `fIwasawaTri r M` since $j<t$. The theorem `fIwasawa_E_fix` then gives $E\,\mathrm{mulVec}\,w=w$. Therefore $(E*M)_{ij}=M_{ij}$, which is $0$ by `fIwasawaTri r M`.

If $j.\mathrm{val}\not<r$, then $j.\mathrm{val}=r$, so $j=\rho$. For the column $w_t=M_{t\rho}$, the formula `fIwasawa_E_mulVec` gives

$$
E\,\mathrm{mulVec}\,w
=
w+p\,z+p(S+c)e,
$$

because `fIwasawa_H_single_left` gives $\text{fIwasawaH}_{\sigma}(e,w)=w_\rho=p$, and the previous computation gives $\text{fIwasawaH}_{\sigma}(z,w)=-pS$. For $i>\rho$:
- if $i<\mathrm{Fin.rev}\,\rho$, then $e_i=0$ and $M_{i\rho}=-p z_i$, so the $i$-th entry is $0$;
- if $i=\mathrm{Fin.rev}\,\rho$, then $e_i=1$, $z_i=0$, and the entry is $q+p(S+c)=0$ by the definition of $c$;
- if $i>\mathrm{Fin.rev}\,\rho$, then $M_{i\rho}=0$, $z_i=0$, and $e_i=0$, so the entry is $0$.

Thus $(E*M)_{i\rho}=0$ whenever $\rho<i$. This proves `fIwasawaTri (r+1) (E*M)`. The required $k$ is $E$.

---

### D2. `Formalism.UG.P.fIwasawa_reduce`

**Statement.** Let $L,\sigma,n$ be as in Setting. The explicit parameters, in order, are:

1. $h_\sigma:\forall x:L,\ \sigma(\sigma(x))=x$.
2. $h_{\sigma v}:\forall x:L,\ v(\sigma(x))=v(x)$.
3. $M:\mathrm{Matrix}\ (\mathrm{Fin}\ n)\ (\mathrm{Fin}\ n)\ L$.
4. $h_M:$ `Formalism.UG.P.fIwasawaUn σ M`.

The conclusion is:

$$
\forall r:\mathbb N,\quad 2r\le n\implies
\exists k:\mathrm{Matrix}\ (\mathrm{Fin}\ n)\ (\mathrm{Fin}\ n)\ L,\quad
\text{Formalism.UG.P.fIwasawaKm σ k}
\ \wedge\
\text{Formalism.UG.P.fIwasawaTri r (k * M)}.
$$

**Proof description.** The proof is by induction on $r$.

For $r=0$, take $k=1$. The theorem `fIwasawa_Km_one` gives `fIwasawaKm σ 1`. The condition `fIwasawaTri 0 (1*M)` is vacuous because no index $j$ satisfies $j.\mathrm{val}<0$.

For the induction step, assume the statement for $r$, and suppose $2(r+1)\le n$. Then $2r\le n$, so the induction hypothesis gives some $k$ with `fIwasawaKm σ k` and `fIwasawaTri r (k*M)`. Also $r<n$. Let

$$
\rho=\langle r,r<n\rangle:\mathrm{Fin}\ n.
$$

The inequality $2(r+1)\le n$ implies

$$
\rho<\mathrm{Fin.rev}\,\rho.
$$

Let $A=k*M$. By `fIwasawa_un_mul`, $A$ satisfies `fIwasawaUn σ A`.

Apply `fIwasawa_exists_max_pivot` to $A$, $h_{\sigma v}$, $r$, the triangularity of $A$, the index $\rho$, $\rho.\mathrm{val}=r$, and $\rho<\mathrm{Fin.rev}\,\rho$. This produces a matrix $k_1$ such that `fIwasawaKm σ k_1`, `fIwasawaTri r (k_1*A)`, $(k_1*A)_{\rho\rho}\neq0$, and the maximum-column condition holds for $(k_1*A)$ on the interval $\rho\le i\le \mathrm{Fin.rev}\,\rho$.

Let $B=k_1*A$. Again by `fIwasawa_un_mul`, $B$ satisfies `fIwasawaUn σ B`. Apply D1, `fIwasawa_tri_succ_of_max_pivot`, to $B$, using $h_\sigma$, $h_{\sigma v}$, the triangularity `fIwasawaTri r B`, the index $\rho$, the pivot nonzero condition, and the maximum-column condition. This produces a matrix $k_2$ such that `fIwasawaKm σ k_2` and

$$
\text{fIwasawaTri (r+1) (k_2 * B)}.
$$

Finally take

$$
k'=k_2*(k_1*k).
$$

Using `fIwasawa_Km_mul`, first $k_1*k$ is in `fIwasawaKm`, and then $k_2*(k_1*k)$ is in `fIwasawaKm`. Also, by associativity of matrix multiplication,

$$
k'*M=k_2*(k_1*(k*M))=k_2*B.
$$

Hence `fIwasawaTri (r+1) (k'*M)`. This completes the induction.

---

### D3. `Formalism.UG.P.fIwasawa_upper`

**Statement.** Let $L,\sigma,n$ be as in Setting. The explicit parameters, in order, are:

1. $h_\sigma:\forall x:L,\ \sigma(\sigma(x))=x$.
2. $h_{\sigma v}:\forall x:L,\ v(\sigma(x))=v(x)$.
3. $M:\mathrm{Matrix}\ (\mathrm{Fin}\ n)\ (\mathrm{Fin}\ n)\ L$.
4. $h_M:$ `Formalism.UG.P.fIwasawaUn σ M`.

The conclusion is:

$$
\exists k:\mathrm{Matrix}\ (\mathrm{Fin}\ n)\ (\mathrm{Fin}\ n)\ L,\quad
\text{Formalism.UG.P.fIwasawaKm σ k}
\ \wedge\
(k*M).\text{BlockTriangular id}.
$$

Equivalently, for this $k$, every entry $(k*M)_{ij}$ with $j<i$ is zero.

**Proof description.** Apply `fIwasawa_reduce` to $M$, $h_\sigma$, $h_{\sigma v}$, and $h_M$, with $r=n/2$. The required inequality $2(n/2)\le n$ holds. This gives a matrix $k$ with `fIwasawaKm σ k` and

$$
\text{fIwasawaTri (n/2) (k*M)}.
$$

Let $A=k*M$. By `fIwasawa_un_mul`, $A$ satisfies `fIwasawaUn σ A`.

To prove `A.BlockTriangular id`, take $i,j:\mathrm{Fin}\ n$ with $j<i$; we must show $A_{ij}=0$.

If $j.\mathrm{val}<n/2$, then `fIwasawaTri (n/2) A` directly gives $A_{ij}=0$.

Otherwise $j.\mathrm{val}\ge n/2$. Since $j<i$, we have $i.\mathrm{val}>j.\mathrm{val}\ge n/2$, so

$$
(\mathrm{Fin.rev}\,i).\mathrm{val}=n-1-i.\mathrm{val}<n/2.
$$

Apply `fIwasawa_rows` to $A$, its unitarity, the triangularity `fIwasawaTri (n/2) A`, and the index $s=\mathrm{Fin.rev}\,i$. Its second conclusion says that for every $b<\mathrm{Fin.rev}\,s=i$, one has $A_{ib}=0$. Taking $b=j$, and using $j<i$, gives $A_{ij}=0$.

Thus $A=k*M$ is block triangular with respect to `id`, as required.
