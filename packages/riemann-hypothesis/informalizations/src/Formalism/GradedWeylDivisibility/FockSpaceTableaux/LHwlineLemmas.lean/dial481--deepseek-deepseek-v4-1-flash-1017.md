---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LHwlineLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.lhwline_rowOp", "Formalism.GradedWeylDivisibility.lhwline_colOp", "Formalism.GradedWeylDivisibility.lhwline_eval_rowGen", "Formalism.GradedWeylDivisibility.lhwline_eval_colAdd", "Formalism.GradedWeylDivisibility.lhwline_rowDiv_zero", "Formalism.GradedWeylDivisibility.lhwline_rowGen_eq", "Formalism.GradedWeylDivisibility.lhwline_RInv", "Formalism.GradedWeylDivisibility.lhwline_CInv", "Formalism.GradedWeylDivisibility.lhwline_RInv_of", "Formalism.GradedWeylDivisibility.lhwline_CInv_of", "Formalism.GradedWeylDivisibility.lhwline_mrow", "Formalism.GradedWeylDivisibility.lhwline_mcol", "Formalism.GradedWeylDivisibility.highestWeightLineUpdate", "Formalism.GradedWeylDivisibility.lhwline_step_inv", "Formalism.GradedWeylDivisibility.lhwline_elim", "Formalism.GradedWeylDivisibility.lhwline_elim_inv", "Formalism.GradedWeylDivisibility.lhwline_cleared", "Formalism.GradedWeylDivisibility.lhwline_step_cleared", "Formalism.GradedWeylDivisibility.lhwline_pivot_ne", "Formalism.GradedWeylDivisibility.lhwline_minor_RInv", "Formalism.GradedWeylDivisibility.lhwline_diag_tall"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "75ff48fef0abafbda1e9b76e2e9738bd33427dd845943bbcb2ef9ff67770a4c8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 12, "verified": 21, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`, opens `MvPolynomial`, and is a noncomputable section. Throughout, $K$ is a field, and $r,n$ are natural numbers. The parameters $K,r,n$ are implicit. In declarations D1–D20, $K$ may lie in an arbitrary universe. In declarations D21–D33, $K$ is required to lie in the bottom universe, i.e. $K$ is a type in `Type`, not an arbitrary `Type*`. The field structure on $K$ is a typeclass assumption.

For fixed $r,n$, write

$$
M_{r,n}(K)=\operatorname{Fin} r\times \operatorname{Fin} n\to K,
$$

viewed as the set of $r\times n$ matrices with entries in $K$. Write

$$
P_{r,n}(K)=K[X_{a,j}:a\in \operatorname{Fin} r,\ j\in \operatorname{Fin} n]
$$

for the multivariate polynomial ring. For $x\in M_{r,n}(K)$, write $\operatorname{eval}_x$ for the $K$-algebra evaluation sending $X_{a,j}$ to $x(a,j)$. For $g\in P_{r,n}(K)$ and a finitely supported exponent vector $m$, write $\operatorname{coeff}_m(g)$ for the coefficient of the monomial with exponent vector $m$.

The reference notions `rowGen`, `rowDiv`, `colAdd`, `colW`, `lpMinor`, `IsWeightedHomogeneous`, and `Finsupp.weight` are used with their reference meanings. In particular, `rowDiv K a b k g` is the coefficient of the auxiliary variable to the power $k$ in `rowGen K a b g`, and `colW r n` is the column weight function.

---

## D1. `Formalism.GradedWeylDivisibility.lhwline_rowOp`

Definition. For explicit parameters $a,b:\operatorname{Fin} r$, $t:K$, and $x:M_{r,n}(K)$, define

$$
\operatorname{lhwline\_rowOp}(a,b,t,x):M_{r,n}(K)
$$

by

$$
\bigl(\operatorname{lhwline\_rowOp}(a,b,t,x)\bigr)(i,j)
=
\begin{cases}
x(i,j)+t\,x(a,j),& i=b,\\
x(i,j),& i\neq b.
\end{cases}
$$

Thus it adds $t$ times row $a$ to row $b$. The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D2. `Formalism.GradedWeylDivisibility.lhwline_colOp`

Definition. For explicit parameters $l,j:\operatorname{Fin} n$, $c:K$, and $x:M_{r,n}(K)$, define

$$
\operatorname{lhwline\_colOp}(l,j,c,x):M_{r,n}(K)
$$

by

$$
\bigl(\operatorname{lhwline\_colOp}(l,j,c,x)\bigr)(i,s)
=
\begin{cases}
x(i,s)+c\,x(i,l),& s=j,\\
x(i,s),& s\neq j.
\end{cases}
$$

Thus it adds $c$ times column $l$ to column $j$. The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D3. `Formalism.GradedWeylDivisibility.lhwline_eval_rowGen`

Theorem. Let $a,b:\operatorname{Fin} r$, $t:K$, $x:M_{r,n}(K)$, and $g:P_{r,n}(K)$. Then

$$
\operatorname{eval}_2(\operatorname{eval}_x,t)\bigl(\operatorname{rowGen} K\,a\,b\,g\bigr)
=
\operatorname{eval}_{\operatorname{lhwline\_rowOp}(a,b,t,x)}(g).
$$

Here $\operatorname{eval}_2(\operatorname{eval}_x,t)$ evaluates the auxiliary polynomial variable at $t$ and evaluates coefficients by $\operatorname{eval}_x$.

Proof. The proof is by induction on $g$ using the standard induction principle for multivariate polynomials. For constants, one uses that `rowGen` commutes with constant polynomials and then the constant evaluation lemmas. For sums, both sides are additive. For multiplication by a variable, one unfolds `rowGen` and `lhwline_rowOp`, splits on whether the row index equals $b$, and finishes by ring identities.

---

## D4. `Formalism.GradedWeylDivisibility.lhwline_eval_colAdd`

Theorem. Let $l,j:\operatorname{Fin} n$, $c:K$, $x:M_{r,n}(K)$, and $g:P_{r,n}(K)$. Then

$$
\operatorname{eval}_x\bigl(\operatorname{colAdd} K\,l\,j\,c\,g\bigr)
=
\operatorname{eval}_{\operatorname{lhwline\_colOp}(l,j,c,x)}(g).
$$

Proof. The proof is by induction on $g$. The constant case is immediate from the definition of `colAdd`. Sums are handled by additivity. For multiplication by a variable, one unfolds `colAdd` and `lhwline_colOp`, splits on whether the column index equals $j$, and simplifies.

---

## D5. `Formalism.GradedWeylDivisibility.lhwline_rowDiv_zero`

Theorem. Let $a,b:\operatorname{Fin} r$ and $g:P_{r,n}(K)$. Then

$$
\operatorname{rowDiv} K\,a\,b\,0\,g = g.
$$

Proof. Since `rowDiv K a b k g` is the coefficient of the $k$-th power of the auxiliary variable in `rowGen K a b g`, the case $k=0$ is the constant coefficient of `rowGen`. The proof proceeds by induction on $g$. For constants, `rowGen` sends a constant polynomial to a constant polynomial, and the constant coefficient is that constant. Sums and multiplication by variables are handled using additivity and the definition of `rowGen`.

---

## D6. `Formalism.GradedWeylDivisibility.lhwline_rowGen_eq`

Theorem. Let $a,b:\operatorname{Fin} r$, $g:P_{r,n}(K)$, and assume that for every natural number $k$ with $1\le k$,

$$
\operatorname{rowDiv} K\,a\,b\,k\,g = 0.
$$

Then

$$
\operatorname{rowGen} K\,a\,b\,g = \operatorname{Polynomial.C}(g),
$$

where the right-hand side is the constant polynomial with coefficient $g$.

Proof. One proves equality by comparing coefficients of the auxiliary polynomial. For coefficient $0$, D5 gives `rowDiv K a b 0 g = g`, which agrees with the constant coefficient of `Polynomial.C(g)`. For coefficient $k>0$, the hypothesis gives `rowDiv K a b k g = 0`, while the $k$-th coefficient of `Polynomial.C(g)` is $0$. Hence all coefficients agree.

---

## D7. `Formalism.GradedWeylDivisibility.lhwline_RInv`

Definition. For an explicit function $\varphi:M_{r,n}(K)\to K$, the proposition

$$
\operatorname{lhwline\_RInv}(\varphi)
$$

is defined to mean: for every $x:M_{r,n}(K)$, every $a,b:\operatorname{Fin} r$, and every $t:K$, if $a<b$, then

$$
\varphi\bigl(\operatorname{lhwline\_rowOp}(a,b,t,x)\bigr)=\varphi(x).
$$

The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D8. `Formalism.GradedWeylDivisibility.lhwline_CInv`

Definition. For an explicit function $\varphi:M_{r,n}(K)\to K$, the proposition

$$
\operatorname{lhwline\_CInv}(\varphi)
$$

is defined to mean: for every $x:M_{r,n}(K)$, every $l,j:\operatorname{Fin} n$, and every $c:K$, if $l<j$, then

$$
\varphi\bigl(\operatorname{lhwline\_colOp}(l,j,c,x)\bigr)=\varphi(x).
$$

The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D9. `Formalism.GradedWeylDivisibility.lhwline_RInv_of`

Theorem. Let $g:P_{r,n}(K)$. Assume that for every $a,b:\operatorname{Fin} r$ with $a<b$,

$$
\operatorname{rowGen} K\,a\,b\,g = \operatorname{Polynomial.C}(g).
$$

Then the function

$$
x\longmapsto \operatorname{eval}_x(g)
$$

satisfies `lhwline_RInv`.

Proof. Let $x$, $a,b$, and $t$ be given with $a<b$. By D3,

$$
\operatorname{eval}_{\operatorname{lhwline\_rowOp}(a,b,t,x)}(g)
=
\operatorname{eval}_2(\operatorname{eval}_x,t)(\operatorname{rowGen} K\,a\,b\,g).
$$

Using the hypothesis, `rowGen K a b g` is the constant polynomial with coefficient $g$. Evaluating a constant polynomial gives $\operatorname{eval}_x(g)$. Hence the required equality holds.

---

## D10. `Formalism.GradedWeylDivisibility.lhwline_CInv_of`

Theorem. Let $g:P_{r,n}(K)$. Assume that for every $l,j:\operatorname{Fin} n$ with $l<j$ and every $c:K$,

$$
\operatorname{colAdd} K\,l\,j\,c\,g = g.
$$

Then the function

$$
x\longmapsto \operatorname{eval}_x(g)
$$

satisfies `lhwline_CInv`.

Proof. Let $x$, $l,j$, and $c$ be given with $l<j$. By D4,

$$
\operatorname{eval}_{\operatorname{lhwline\_colOp}(l,j,c,x)}(g)
=
\operatorname{eval}_x(\operatorname{colAdd} K\,l\,j\,c\,g).
$$

The hypothesis rewrites the right-hand side to $\operatorname{eval}_x(g)$.

---

## D11. `Formalism.GradedWeylDivisibility.lhwline_mrow`

Definition. For explicit parameters $p:\operatorname{Fin} r$, a finite set $S\subseteq \operatorname{Fin} r$, a function $t:\operatorname{Fin} r\to K$, and $x:M_{r,n}(K)$, define

$$
\operatorname{lhwline\_mrow}(p,S,t,x):M_{r,n}(K)
$$

by

$$
\bigl(\operatorname{lhwline\_mrow}(p,S,t,x)\bigr)(i,j)
=
\begin{cases}
x(i,j)+t(i)\,x(p,j),& i\in S,\\
x(i,j),& i\notin S.
\end{cases}
$$

Thus for each row $i\in S$, it adds $t(i)$ times row $p$ to row $i$. The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D12. `Formalism.GradedWeylDivisibility.lhwline_mcol`

Definition. For explicit parameters $q:\operatorname{Fin} n$, a finite set $S\subseteq \operatorname{Fin} n$, a function $c:\operatorname{Fin} n\to K$, and $x:M_{r,n}(K)$, define

$$
\operatorname{lhwline\_mcol}(q,S,c,x):M_{r,n}(K)
$$

by

$$
\bigl(\operatorname{lhwline\_mcol}(q,S,c,x)\bigr)(i,j)
=
\begin{cases}
x(i,j)+c(j)\,x(i,q),& j\in S,\\
x(i,j),& j\notin S.
\end{cases}
$$

Thus for each column $j\in S$, it adds $c(j)$ times column $q$ to column $j$. The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D13. `Formalism.GradedWeylDivisibility.lhwline_mrow_inv`

Theorem. Let $\varphi:M_{r,n}(K)\to K$ satisfy `lhwline_RInv`. Let $p:\operatorname{Fin} r$, $t:\operatorname{Fin} r\to K$, $x:M_{r,n}(K)$, and let $S\subseteq \operatorname{Fin} r$ be a finite set. Assume

$$
\forall b\in S,\quad p<b.
$$

Then

$$
\varphi\bigl(\operatorname{lhwline\_mrow}(p,S,t,x)\bigr)=\varphi(x).
$$

Proof. The proof is by induction on the finite set $S$. For the empty set, `lhwline_mrow` is the identity operation. For the insertion step $S\mapsto S\cup\{b\}$, the hypothesis gives $p<b$. One shows pointwise that applying `lhwline_mrow` for the set $S\cup\{b\}$ equals first applying `lhwline_mrow` for $S$, then applying the single row operation `lhwline_rowOp(p,b,t(b))`. The invariance hypothesis `lhwline_RInv` removes the single row operation, and the induction hypothesis removes the operation for $S$.

---

## D14. `Formalism.GradedWeylDivisibility.lhwline_mcol_inv`

Theorem. Let $\varphi:M_{r,n}(K)\to K$ satisfy `lhwline_CInv`. Let $q:\operatorname{Fin} n$, $c:\operatorname{Fin} n\to K$, $x:M_{r,n}(K)$, and let $S\subseteq \operatorname{Fin} n$ be a finite set. Assume

$$
\forall j\in S,\quad q<j.
$$

Then

$$
\varphi\bigl(\operatorname{lhwline\_mcol}(q,S,c,x)\bigr)=\varphi(x).
$$

Proof. This is the column analogue of D13. One inducts on $S$. The empty case is immediate. In the insertion step, the operation for $S\cup\{j\}$ is the single column operation `lhwline_colOp(q,j,c(j))` applied after the operation for $S$. The invariance hypothesis `lhwline_CInv` and the induction hypothesis finish the proof.

---

## D15. `Formalism.GradedWeylDivisibility.highestWeightLineUpdate`

Definition. For explicit parameters $p:\operatorname{Fin} r$, $q:\operatorname{Fin} n$, and $x:M_{r,n}(K)$, define

$$
\operatorname{highestWeightLineUpdate}(p,q,x):M_{r,n}(K)
$$

as follows. First set

$$
y
=
\operatorname{lhwline\_mrow}\left(
p,\ \{b:\operatorname{Fin} r\mid p<b\},\
b\mapsto -\frac{x(b,q)}{x(p,q)},\
x
\right).
$$

Then set

$$
\operatorname{highestWeightLineUpdate}(p,q,x)
=
\operatorname{lhwline\_mcol}\left(
q,\ \{j:\operatorname{Fin} n\mid q<j\},\
j\mapsto -\frac{y(p,j)}{y(p,q)},\
y
\right).
$$

All divisions are the field divisions in $K$. Thus the operation first clears the $q$-column below row $p$ using row $p$, and then clears the $p$-row to the right of column $q$ using column $q$. The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D16. `Formalism.GradedWeylDivisibility.lhwline_step_inv`

Theorem. Let $\varphi:M_{r,n}(K)\to K$ satisfy both `lhwline_RInv` and `lhwline_CInv`. Let $p:\operatorname{Fin} r$, $q:\operatorname{Fin} n$, and $x:M_{r,n}(K)$. Then

$$
\varphi\bigl(\operatorname{highestWeightLineUpdate}(p,q,x)\bigr)=\varphi(x).
$$

Proof. Unfold `highestWeightLineUpdate`. First apply D14 to the column operation, with $S=\{j\mid q<j\}$. The condition $q<j$ for $j\in S$ is exactly the membership condition. This gives invariance under the column part. Then apply D13 to the row operation, with $S=\{b\mid p<b\}$. Combining the two equalities yields the claim.

---

## D17. `Formalism.GradedWeylDivisibility.lhwline_elim`

Definition. The function

$$
\operatorname{lhwline\_elim}:\mathbb N\to M_{r,n}(K)\to M_{r,n}(K)
$$

is defined recursively by

$$
\operatorname{lhwline\_elim}(0,x)=x,
$$

and for $k\in\mathbb N$,

$$
\operatorname{lhwline\_elim}(k+1,x)
=
\begin{cases}
\operatorname{highestWeightLineUpdate}
\bigl(\langle k,h_1\rangle,\langle k,h_2\rangle,
\operatorname{lhwline\_elim}(k,x)\bigr),
& \text{if } h:k<r\ \text{and}\ k<n,\\[2mm]
\operatorname{lhwline\_elim}(k,x),
& \text{otherwise}.
\end{cases}
$$

Equivalently, for each $k$, if $k<r$ and $k<n$, it applies `highestWeightLineUpdate` at the diagonal index $(k,k)$ after the first $k$ elimination steps; otherwise it does nothing at that step. The arguments $k$ and $x$ are explicit as arguments of the resulting function. The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D18. `Formalism.GradedWeylDivisibility.lhwline_elim_inv`

Theorem. Let $\varphi:M_{r,n}(K)\to K$ satisfy both `lhwline_RInv` and `lhwline_CInv`. For every $k:\mathbb N$ and $x:M_{r,n}(K)$,

$$
\varphi\bigl(\operatorname{lhwline\_elim}(k,x)\bigr)=\varphi(x).
$$

Proof. The proof is by induction on $k$. For $k=0$, the function is the identity. For the successor step, unfold `lhwline_elim`. If $k<r$ and $k<n$, use D16 to remove the `highestWeightLineUpdate` at $(k,k)$, then apply the induction hypothesis. If not, the function does not change at this step, and the induction hypothesis applies directly.

---

## D19. `Formalism.GradedWeylDivisibility.lhwline_cleared`

Definition. For explicit parameters $k:\mathbb N$ and $x:M_{r,n}(K)$, the proposition

$$
\operatorname{lhwline\_cleared}(k,x)
$$

is defined to mean:

$$
\forall a:\operatorname{Fin} r,\ \forall j:\operatorname{Fin} n,\quad
a.val\ne j.val \implies
\bigl(a.val<k \ \text{or}\ j.val<k\bigr)
\implies x(a,j)=0.
$$

Thus all off-diagonal entries whose row index or column index is less than $k$ are zero. The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D20. `Formalism.GradedWeylDivisibility.lhwline_step_apply`

Theorem. Let $p:\operatorname{Fin} r$, $q:\operatorname{Fin} n$, $x:M_{r,n}(K)$, $a:\operatorname{Fin} r$, and $j:\operatorname{Fin} n$. Then

$$
\begin{aligned}
&\operatorname{highestWeightLineUpdate}(p,q,x)(a,j)\\
&=
\left(
\begin{cases}
x(a,j)-\dfrac{x(a,q)}{x(p,q)}\,x(p,j),& p<a,\\
x(a,j),& p\not<a,
\end{cases}
\right)\\
&\quad+
\left(
\begin{cases}
-\dfrac{x(p,j)}{x(p,q)}
\left(
\begin{cases}
x(a,q)-\dfrac{x(a,q)}{x(p,q)}\,x(p,q),& p<a,\\
x(a,q),& p\not<a,
\end{cases}
\right),& q<j,\\
0,& q\not<j.
\end{cases}
\right).
\end{aligned}
$$

Here $p<a$ and $q<j$ are the strict order relations on $\operatorname{Fin}$.

Proof. Unfold `highestWeightLineUpdate`, `lhwline_mrow`, and `lhwline_mcol`. The conditions defining the finite sets become $p<a$ and $q<j$. After splitting on these two conditions, the two sides are polynomial identities in the entries of $x$, and the proof is completed by ring simplification.

---

## D21. `Formalism.GradedWeylDivisibility.lhwline_step_cleared`

Theorem. Assume $K$ is in `Type`. Let $k:\mathbb N$, $h_r:k<r$, $h_n:k<n$, $y:M_{r,n}(K)$. Suppose

$$
\operatorname{lhwline\_cleared}(k,y)
$$

and

$$
y(\langle k,h_r\rangle,\langle k,h_n\rangle)\ne 0.
$$

Then

$$
\operatorname{lhwline\_cleared}\bigl(k+1,\ 
\operatorname{highestWeightLineUpdate}(\langle k,h_r\rangle,\langle k,h_n\rangle,y)\bigr).
$$

Proof. Let $a:\operatorname{Fin} r$ and $j:\operatorname{Fin} n$ satisfy $a.val\ne j.val$ and $(a.val<k+1$ or $j.val<k+1)$. Rewrite the entry of the updated matrix using D20. One then considers the trichotomy $a.val<k$, $a.val=k$, or $a.val>k$. In the first case, the assumption `lhwline_cleared(k,y)` makes the relevant entries of $y$ vanish. In the second case, if $j<k$ the clearedness hypothesis applies, while if $j>k$ the formula reduces to a cancellation using the nonzero pivot. In the third case, one has $j\le k$; if $j<k$, clearedness applies, while if $j=k$, the formula again cancels using the pivot. All algebraic simplifications use field operations and ring identities.

---

## D22. `Formalism.GradedWeylDivisibility.lhwline_pivot_ne`

Theorem. Assume $K$ is in `Type`. Let $k:\mathbb N$, $h_r:k+1\le r$, $h_n:k+1\le n$, and $y:M_{r,n}(K)$. Suppose

$$
\operatorname{lhwline\_cleared}(k,y)
$$

and

$$
\operatorname{eval}_y\bigl(\operatorname{lpMinor} K\,(k+1)\,h_r\,h_n\bigr)\ne 0.
$$

Then

$$
y(\langle k,h_r\rangle,\langle k,h_n\rangle)\ne 0.
$$

Proof. Suppose the pivot entry is zero. The evaluation of `lpMinor K (k+1) h_r h_n` is the determinant of the $(k+1)\times(k+1)$ matrix of entries $y(\operatorname{castLE}(p),\operatorname{castLE}(q))$. One shows that its last column is zero. The last row entry is the pivot, which is assumed zero. For any other row $i$, one has $i.val<k$, and the assumption `lhwline_cleared(k,y)` gives $y(i,k)=0$ because the row and column indices are different and the row index is $<k$. Therefore the determinant is zero, contradicting the hypothesis. The proof uses the determinant criterion `Matrix.det_eq_zero_of_column_eq_zero` after applying `RingHom.map_det`.

---

## D23. `Formalism.GradedWeylDivisibility.lhwline_minor_RInv`

Theorem. Assume $K$ is in `Type`. Let $s:\mathbb N$, $h_r:s\le r$, and $h_n:s\le n$. Then the function

$$
x\longmapsto \operatorname{eval}_x\bigl(\operatorname{lpMinor} K\,s\,h_r\,h_n\bigr)
$$

satisfies `lhwline_RInv`.

Proof. Let $x$, $a,b$, and $t$ be given with $a<b$. Unfold `lpMinor` and use that evaluation commutes with determinants. If $b.val<s$, then also $a.val<s$. The evaluated minor matrix after the row operation is obtained from the original evaluated minor matrix by adding $t$ times row $a$ to row $b$. Since $a\ne b$, the determinant is unchanged by `Matrix.det_updateRow_add_smul_self`. If $b.val\ge s$, then row $b$ is not one of the first $s$ rows used in the minor, so the minor matrix is unchanged and the equality is immediate.

---

## D24. `Formalism.GradedWeylDivisibility.lhwline_minor_CInv`

Theorem. Assume $K$ is in `Type` and `Infinite K`. Let $s:\mathbb N$, $h_r:s\le r$, and $h_n:s\le n$. Then the function

$$
x\longmapsto \operatorname{eval}_x\bigl(\operatorname{lpMinor} K\,s\,h_r\,h_n\bigr)
$$

satisfies `lhwline_CInv`.

Proof. This is the column analogue of D23. Let $x$, $l,j$, and $c$ be given with $l<j$. After evaluating the determinant, if $j.val<s$, then also $l.val<s$. The operation adds $c$ times column $l$ to column $j$ in the evaluated minor matrix, and the determinant is unchanged by `Matrix.det_updateCol_add_smul_self` because the columns are distinct. If $j.val\ge s$, the operation does not affect the minor matrix, so the equality is immediate.

---

## D25. `Formalism.GradedWeylDivisibility.lhwline_elim_cleared`

Theorem. Assume $K$ is in `Type` and `Infinite K`. Let $x:M_{r,n}(K)$. Suppose that for every $s:\mathbb N$, every $h_r:s+1\le r$, and every $h_n:s+1\le n$,

$$
\operatorname{eval}_x\bigl(\operatorname{lpMinor} K\,(s+1)\,h_r\,h_n\bigr)\ne 0.
$$

Then for every $k:\mathbb N$, if $k\le \min(r,n)$, then

$$
\operatorname{lhwline\_cleared}\bigl(k,\operatorname{lhwline\_elim}(k,x)\bigr).
$$

Proof. The proof is by induction on $k$. For $k=0$, the condition in `lhwline_cleared` requires $a.val<0$ or $j.val<0$, which is impossible. For the successor step, assume $k+1\le\min(r,n)$, so $k<r$ and $k<n$. Let $y=\operatorname{lhwline\_elim}(k,x)$. By induction, `lhwline_cleared(k,y)` holds. To apply D21, one needs the pivot $y(k,k)$ to be nonzero. This is obtained from D22: the hypothesis gives that the evaluation of the $(k+1)$-minor at $x$ is nonzero; by D18, using D23 and D24 for the invariance of that minor, the evaluation of the same minor at $y$ is also nonzero. Thus D22 gives the nonzero pivot. Applying D21 gives `lhwline_cleared(k+1, highestWeightLineUpdate(k,k,y))`. By the definition of `lhwline_elim`, this last matrix is exactly `lhwline_elim(k+1,x)`.

---

## D26. `Formalism.GradedWeylDivisibility.lhwline_elim_offdiag`

Theorem. Assume $K$ is in `Type` and `Infinite K`. Let $x:M_{r,n}(K)$ satisfy the same minor nonvanishing hypothesis as in D25:

$$
\forall s:\mathbb N,\ \forall h_r:s+1\le r,\ \forall h_n:s+1\le n,\quad
\operatorname{eval}_x(\operatorname{lpMinor} K\,(s+1)\,h_r\,h_n)\ne 0.
$$

Let $a:\operatorname{Fin} r$, $j:\operatorname{Fin} n$, and assume $a.val\ne j.val$. Then

$$
\operatorname{lhwline\_elim}(\min(r,n),x)(a,j)=0.
$$

Proof. Apply D25 with $k=\min(r,n)$, using the trivial inequality $\min(r,n)\le\min(r,n)$, to get `lhwline_cleared(min(r,n), lhwline_elim(min(r,n),x))`. It remains to verify that $a.val<\min(r,n)$ or $j.val<\min(r,n)$. If $r\le n$, then $\min(r,n)=r$, and $a.val<r=\min(r,n)$. If $n\le r$, then $\min(r,n)=n$, and $j.val<n=\min(r,n)$. In either case the clearedness condition applies and gives the desired zero.

---

## D27. `Formalism.GradedWeylDivisibility.lhwline_vanish`

Theorem. Assume $K$ is in `Type` and `Infinite K`. Let $g:P_{r,n}(K)$. Suppose:
1. For every $a,b:\operatorname{Fin} r$ with $a<b$,

$$
\operatorname{rowGen} K\,a\,b\,g = \operatorname{Polynomial.C}(g).
$$

2. For every $l,j:\operatorname{Fin} n$ with $l<j$ and every $c:K$,

$$
\operatorname{colAdd} K\,l\,j\,c\,g = g.
$$

3. For every $D:M_{r,n}(K)$, if

$$
\forall a:\operatorname{Fin} r,\ \forall j:\operatorname{Fin} n,\quad
a.val\ne j.val \implies D(a,j)=0,
$$

then

$$
\operatorname{eval}_D(g)=0.
$$

Then

$$
g=0.
$$

Proof. Let $I$ be the matrix with $1$ on diagonal entries $i.val=j.val$ and $0$ elsewhere. First one shows that every leading principal minor `lpMinor K s h_r h_n` is nonzero. If such a minor were zero, evaluating it at $I$ would give the determinant of the identity matrix, namely $1$, contradicting zero.

Let

$$
Q=\prod_{s=0}^{\min(r,n)-1} \operatorname{lpMinor} K\,(s+1)\,h_r(s)\,h_n(s),
$$

where the bounds are valid because $s<\min(r,n)$. The product $Q$ is nonzero, being a product of nonzero factors.

One next shows $gQ=0$. By polynomial extensionality, it suffices to show $\operatorname{eval}_x(gQ)=0$ for every $x$. If $\operatorname{eval}_x(Q)=0$, this is immediate. Otherwise, every factor `lpMinor K (s+1)` evaluates nonzero at $x$. Let $\varphi(z)=\operatorname{eval}_z(g)$. By D9 and D10, the hypotheses 1 and 2 imply that $\varphi$ satisfies `lhwline_RInv` and `lhwline_CInv`. Hence D18 gives

$$
\operatorname{eval}_x(g)
=
\operatorname{eval}_{\operatorname{lhwline\_elim}(\min(r,n),x)}(g).
$$

By D26, the matrix $\operatorname{lhwline\_elim}(\min(r,n),x)$ has all off-diagonal entries zero. Hypothesis 3 then gives $\operatorname{eval}_{\operatorname{lhwline\_elim}(\min(r,n),x)}(g)=0$. Therefore $\operatorname{eval}_x(g)=0$, and so $\operatorname{eval}_x(gQ)=0$. Thus $gQ=0$. Since $Q\ne0$ and the polynomial ring over a field is an integral domain, it follows that $g=0$.

---

## D28. `Formalism.GradedWeylDivisibility.lhwline_weight_col`

Theorem. Assume $K$ is in `Type`. Let $m:\operatorname{Fin} r\times\operatorname{Fin} n\to_{\mathrm{fin}}\mathbb N$ be a finitely supported exponent vector, and let $j:\operatorname{Fin} n$. Then

$$
\operatorname{Finsupp.weight}(\operatorname{colW} r n,m,j)
=
\sum_{a:\operatorname{Fin} r} m(a,j).
$$

Proof. Unfold the weighted sum over the finitely supported function $m$. Since `colW r n` sends a pair $v$ to the unit vector concentrated at the column $v.2$, the contribution of a pair $v=(a,s)$ to the $j$-th weight is $m(a,s)$ if $s=j$ and $0$ otherwise. Summing over all pairs and using the product decomposition of the finite sum gives exactly $\sum_{a:\operatorname{Fin} r}m(a,j)$. The proof uses the finite-support sum lemmas and `Pi.single_apply`.

---

## D29. `Formalism.GradedWeylDivisibility.lhwline_diag_tall`

Theorem. Assume $K$ is in `Type`. Let $\nu:\operatorname{Fin} n\to\mathbb N$, $s:\operatorname{Fin} n$, and assume

$$
r\le s.val
$$

and

$$
0<\nu(s).
$$

Let $g:P_{r,n}(K)$ be weighted homogeneous of weight $\nu$:

$$
\operatorname{IsWeightedHomogeneous}(\operatorname{colW} r n,g,\nu).
$$

Let $D:M_{r,n}(K)$ satisfy

$$
\forall a:\operatorname{Fin} r,\ \forall j:\operatorname{Fin} n,\quad
a.val\ne j.val \implies D(a,j)=0.
$$

Then

$$
\operatorname{eval}_D(g)=0.
$$

Proof. Expand $\operatorname{eval}_D(g)$ as a sum over monomials in the support of $g$. For a monomial with exponent vector $m$, weighted homogeneity gives

$$
\operatorname{Finsupp.weight}(\operatorname{colW} r n,m)=\nu.
$$

In particular, its $s$-th column weight equals $\nu(s)>0$. By D28,

$$
\sum_{a:\operatorname{Fin} r} m(a,s)=\nu(s)>0,
$$

so there exists some $a:\operatorname{Fin} r$ with $m(a,s)>0$. Since $a.val<r\le s.val$, we have $a.val\ne s.val$, so the off-diagonal assumption gives $D(a,s)=0$. The product $\prod_v D(v)^{m(v)}$ therefore contains the zero factor $D(a,s)^{m(a,s)}=0$, so it is zero. Hence every monomial term in the evaluation is zero, and the sum is zero.

---

## D30. `Formalism.GradedWeylDivisibility.lhwline_mnu`

Definition. For explicit parameters $h_n:n\le r$ and $\nu:\operatorname{Fin} n\to\mathbb N$, define

$$
\operatorname{lhwline\_mnu}(h_n,\nu):\operatorname{Fin} r\times\operatorname{Fin} n\to_{\mathrm{fin}}\mathbb N
$$

by

$$
\operatorname{lhwline\_mnu}(h_n,\nu)
=
\sum_{j:\operatorname{Fin} n}
\operatorname{Finsupp.single}\bigl((\operatorname{Fin.castLE}(h_n,j),j)\bigr)(\nu(j)).
$$

Equivalently, it is the exponent vector which assigns exponent $\nu(j)$ to the diagonal position $(\operatorname{castLE}(h_n,j),j)$ and exponent $0$ to every other pair. The parameters $K,r,n$ are implicit. This definition is noncomputable.

---

## D31. `Formalism.GradedWeylDivisibility.lhwline_mnu_apply`

Theorem. Let $h_n:n\le r$, $\nu:\operatorname{Fin} n\to\mathbb N$, $a:\operatorname{Fin} r$, and $j:\operatorname{Fin} n$. Then

$$
\operatorname{lhwline\_mnu}(h_n,\nu)(a,j)
=
\begin{cases}
\nu(j),& a.val=j.val,\\
0,& a.val\ne j.val.
\end{cases}
$$

Proof. Expand `lhwline_mnu` as a sum over $j:\operatorname{Fin} n$ of finitely supported single functions. Use `Finset.sum_eq_single j`. For a summand indexed by $b\ne j$, the second coordinate of the single is $b$, so it cannot equal the second coordinate $j$ of the pair $(a,j)$. Thus it contributes zero. For the summand indexed by $j$, the single is nonzero at $(a,j)$ exactly when $\operatorname{castLE}(h_n,j)=a$, which is equivalent to $a.val=j.val$. In that case the value is $\nu(j)$, and otherwise it is $0$.

---

## D32. `Formalism.GradedWeylDivisibility.lhwline_mono_zero`

Theorem. Let $h_n:n\le r$, $\nu:\operatorname{Fin} n\to\mathbb N$, and let $g:P_{r,n}(K)$ be weighted homogeneous of weight $\nu$ with respect to `colW r n`. Let $D:M_{r,n}(K)$ satisfy

$$
\forall a:\operatorname{Fin} r,\ \forall j:\operatorname{Fin} n,\quad
a.val\ne j.val \implies D(a,j)=0.
$$

Let $m:\operatorname{Fin} r\times\operatorname{Fin} n\to_{\mathrm{fin}}\mathbb N$. Assume $m$ lies in the support of $g$ and

$$
m\ne \operatorname{lhwline\_mnu}(h_n,\nu).
$$

Then

$$
\prod_{v:\operatorname{Fin} r\times\operatorname{Fin} n} D(v)^{m(v)}=0.
$$

Proof. Suppose the product were nonzero. Then for every off-diagonal pair $(a,j)$ with $a.val\ne j.val$, we must have $m(a,j)=0$; otherwise the zero factor $D(a,j)^{m(a,j)}$ would make the product zero. On the other hand, since $m$ is in the support of $g$ and $g$ is weighted homogeneous of weight $\nu$, the weight of $m$ is $\nu$. For each column $j$, D28 gives

$$
\nu(j)=\sum_{a:\operatorname{Fin} r}m(a,j).
$$

All off-diagonal terms in this sum vanish. The only row $a$ with $a.val=j.val$ is $a=\operatorname{castLE}(h_n,j)$. Hence $m(\operatorname{castLE}(h_n,j),j)=\nu(j)$ for every $j$, and $m$ is zero elsewhere. This says exactly that $m=\operatorname{lhwline\_mnu}(h_n,\nu)$, contradicting the hypothesis $m\ne\operatorname{lhwline\_mnu}(h_n,\nu)$. Therefore the product must be zero.

---

## D33. `Formalism.GradedWeylDivisibility.lhwline_diag`

Theorem. Let $h_n:n\le r$, $\nu:\operatorname{Fin} n\to\mathbb N$, and let $g:P_{r,n}(K)$ be weighted homogeneous of weight $\nu$ with respect to `colW r n`. Let $D:M_{r,n}(K)$ satisfy

$$
\forall a:\operatorname{Fin} r,\ \forall j:\operatorname{Fin} n,\quad
a.val\ne j.val \implies D(a,j)=0.
$$

Then

$$
\operatorname{eval}_D(g)
=
\operatorname{coeff}_{\operatorname{lhwline\_mnu}(h_n,\nu)}(g)
\cdot
\prod_{v:\operatorname{Fin} r\times\operatorname{Fin} n}
D(v)^{\operatorname{lhwline\_mnu}(h_n,\nu)(v)}.
$$

Proof. Expand $\operatorname{eval}_D(g)$ as the sum over all monomials in the support of $g$. The term corresponding to the exponent vector $m=\operatorname{lhwline\_mnu}(h_n,\nu)$ is exactly

$$
\operatorname{coeff}_{m}(g)\prod_v D(v)^{m(v)}.
$$

For any other $m$ in the support of $g$, D32 shows that the product $\prod_v D(v)^{m(v)}$ is zero, so that term vanishes. Thus the whole sum reduces to the single term indexed by `lhwline_mnu(h_n,ν)`, which is the stated formula.
