---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SSYTExists.lean"
declarations: ["Formalism.GradedWeylDivisibility.sSYTExists_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b8ab8dcc31061990d793aadcb1879ed0a895386aea5ca34add15fa06221dae46", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens `MvPolynomial` and `Finset`, is a `noncomputable section`, and works in the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or typeclass assumptions stated once for all declarations. All declarations are noncomputable because of the enclosing section.

The only public declaration listed is a theorem. It quantifies only over natural numbers and finite types `Fin n`; these lie in `Type`, not in a higher universe. The type `Fin r × Fin n →₀ ℕ` is the type of finitely supported functions from the finite product type to `ℕ`.

The module also contains a private auxiliary theorem, used in the proof of D1, which is described inside the proof account below.

---

## D1. `Formalism.GradedWeylDivisibility.sSYTExists_of`

For every explicit hypothesis

$$
hP : \texttt{Formalism.GradedWeylDivisibility.SSYTPeel},
$$

the proposition

$$
\texttt{Formalism.GradedWeylDivisibility.SSYTExists}
$$

holds.

Unfolding `SSYTExists`, the theorem states: given $hP : \mathrm{SSYTPeel}$, for all natural numbers $r,n$, all functions $\nu : \mathrm{Fin}\,n \to \mathbb N$, and all finitely supported functions

$$
m : \mathrm{Fin}\,r \times \mathrm{Fin}\,n \to_0 \mathbb N,
$$

if

$$
\forall t : \mathrm{Fin}\,n,\quad \sum_{a : \mathrm{Fin}\,r} m(a,t)=\nu(t),
$$

and if `Interlaced m` holds, then there exist

$$
K : \mathbb N,\quad
sz : \mathrm{Fin}\,K \to \mathbb N,\quad
hsz : \forall k : \mathrm{Fin}\,K,\ sz(k)\le n,
$$

and

$$
I : \forall k : \mathrm{Fin}\,K,\ \mathrm{Fin}(sz(k)) \to \mathrm{Fin}\,r
$$

such that

$$
\texttt{shapeDeg}\,sz = \nu,
$$

$$
\forall k : \mathrm{Fin}\,K,\ \mathrm{StrictMono}(I(k)),
$$

and

$$
\texttt{bidetExp}\,sz\,hsz\,I = m.
$$

The parameter $hP$ is explicit. The theorem has no implicit typeclass parameters or additional hypotheses.

### Proof

The proof first establishes a private auxiliary theorem. Fix $hP$, $r$, and $n$. The auxiliary theorem proves by strong induction on $N$ the following assertion:

For all $\nu : \mathrm{Fin}\,n \to \mathbb N$ and $m : \mathrm{Fin}\,r \times \mathrm{Fin}\,n \to_0 \mathbb N$, if

$$
\sum_{t : \mathrm{Fin}\,n} \nu(t)=N,
$$

and if

$$
\forall t : \mathrm{Fin}\,n,\quad \sum_{a : \mathrm{Fin}\,r} m(a,t)=\nu(t),
$$

and if `Interlaced m` holds, then there exist $K$, $sz$, $hsz$, and $I$ as above satisfying

$$
\texttt{shapeDeg}\,sz = \nu,\qquad
\forall k,\ \mathrm{StrictMono}(I(k)),\qquad
\texttt{bidetExp}\,sz\,hsz\,I = m.
$$

The induction proceeds as follows.

First suppose $m=0$. Then the column-sum hypothesis gives $\nu=0$, since every sum of the zero values is zero. Choose $K=0$, with the unique empty size function, the vacuous bound $hsz$, and the unique empty index map $I$. The function `shapeDeg` of the empty shape is the zero function, and `bidetExp` of the empty family is zero, so the required equalities hold; strict monotonicity is vacuous.

Now suppose $m\neq 0$. Apply the hypothesis $hP$ to $\nu,m$, the column-sum hypothesis, the interlacing hypothesis, and $m\neq0$. This produces

$$
h : \mathbb N,\quad hh : h\le n,\quad c : \mathrm{Fin}\,h \to \mathrm{Fin}\,r
$$

such that $c$ is strictly monotone,

$$
\forall t : \mathrm{Fin}\,n,\quad t.\mathrm{val}<h \leftrightarrow 0<\nu(t),
$$

and such that

$$
\texttt{colExp}\,c\,hh \le m,
$$

the residual $m-\texttt{colExp}\,c\,hh$ is interlaced, and for every $t$,

$$
\sum_{a : \mathrm{Fin}\,r} (m-\texttt{colExp}\,c\,hh)(a,t)
=
\nu(t)-
\begin{cases}
1,&t.\mathrm{val}<h,\\
0,&t.\mathrm{val}\ge h.
\end{cases}
$$

Since $m\neq0$, choose some coordinate $(a_0,t_0)$ with $m(a_0,t_0)\neq0$. The column-sum equation shows $\nu(t_0)>0$, using nonnegativity of all terms in the sum. Hence $t_0.\mathrm{val}<h$ by the equivalence above.

Define the residual column-count function

$$
\nu'(t)=\nu(t)-
\begin{cases}
1,&t.\mathrm{val}<h,\\
0,&t.\mathrm{val}\ge h.
\end{cases}
$$

One checks that

$$
\sum_{t} \nu'(t) < N.
$$

Indeed, each term $\nu'(t)$ is at most $\nu(t)$, and at $t_0$ the value is strictly smaller because $t_0.\mathrm{val}<h$ and $\nu(t_0)>0$. This uses the equality $N=\sum_t \nu(t)$ and the strict sum comparison lemma for finite sums.

The induction hypothesis is then applied to $\nu'$ and to the residual $m-\texttt{colExp}\,c\,hh$. The column-sum and interlacing hypotheses for the residual were supplied by $hP$, and the total sum is strictly smaller. This gives

$$
K,\quad sz : \mathrm{Fin}\,K\to\mathbb N,\quad hsz,\quad I
$$

satisfying

$$
\texttt{shapeDeg}\,sz=\nu',
$$

every $I(k)$ is strictly monotone, and

$$
\texttt{bidetExp}\,sz\,hsz\,I = m-\texttt{colExp}\,c\,hh.
$$

Now form the new data by adjoining the peeled-off column $c$ and size $h$ in front of the previous data. The new number of blocks is $K+1$. The new size function is the function that prepends $h$ to $sz$. The new bound function is supplied by `lcssyt_consSz`. The new index map is supplied by `lcssyt_consI`, whose first block is $c$ and whose remaining blocks are the old $I$. Strict monotonicity of every block follows from `lcssyt_consI_strictMono`, using the strict monotonicity of $c$ and of all old $I(k)$.

The shape equality is proved pointwise using `lcssyt_shapeDeg_cons`. For each $t$,

$$
\texttt{shapeDeg}(\text{prepend }h\text{ to }sz)(t)
=
\begin{cases}
1,&t.\mathrm{val}<h,\\
0,&t.\mathrm{val}\ge h,
\end{cases}
+
\texttt{shapeDeg}\,sz(t).
$$

Using the induction equality $\texttt{shapeDeg}\,sz=\nu'$, this becomes

$$
\begin{cases}
1,&t.\mathrm{val}<h,\\
0,&t.\mathrm{val}\ge h,
\end{cases}
+
\left(
\nu(t)-
\begin{cases}
1,&t.\mathrm{val}<h,\\
0,&t.\mathrm{val}\ge h.
\end{cases}
\right).
$$

If $t.\mathrm{val}<h$, the equivalence from $hP$ gives $\nu(t)>0$, so the expression equals $\nu(t)$. If $t.\mathrm{val}\ge h$, the expression reduces immediately to $\nu(t)$. Thus the new shape has degree function $\nu$.

Finally, the exponent equality follows from `lcssyt_bidetExp_cons`:

$$
\texttt{bidetExp}(\text{new data})
=
\texttt{colExp}\,c\,hh
+
\texttt{bidetExp}\,sz\,hsz\,I.
$$

By the induction equality for the residual, the right side is

$$
\texttt{colExp}\,c\,hh
+
\left(m-\texttt{colExp}\,c\,hh\right).
$$

Since $\texttt{colExp}\,c\,hh\le m$, the identity for adding and subtracting in a natural-valued finitely supported function gives

$$
\texttt{colExp}\,c\,hh
+
\left(m-\texttt{colExp}\,c\,hh\right)
=
m.
$$

Thus the induction step is complete.

For the public theorem `sSYTExists_of`, given $hP$, one must prove `SSYTExists`. Take arbitrary $r,n,\nu,m$ and the two hypotheses. Let

$$
N=\sum_{t:\mathrm{Fin}\,n}\nu(t).
$$

Applying the auxiliary theorem with this $N$ and the reflexive equality $\sum_t \nu(t)=N$ yields exactly the required $K,sz,hsz,I$ and the three required properties. Therefore `SSYTPeel` implies `SSYTExists`.
