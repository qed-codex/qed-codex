---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LGradedLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(r,n\) be natural numbers and let \(I=\mathrm{Fin}(r)\times \mathrm{Fin}(n)\). Work over the field \(\mathbb Q\), in the polynomial ring \(\mathbb Q[I]=\mathbb Q[x_v:v\in I]\). The module studies a row-graded structure on this polynomial ring, using an auxiliary polynomial variable \(Y\). The central idea is that a certain diagonal row-division operator acts on monomials by a row weight; consequently, polynomials in this operator can isolate weighted homogeneous parts inside row-division-closed linear subspaces. The main results are a separation theorem for weighted homogeneous components and a simultaneous multi-weight extraction theorem.

## Row weights and row generators

For a row index \(a\in \mathrm{Fin}(r)\), define the row indicator weight
\[
w_a(v)=
\begin{cases}
1,& v_1=a,\\
0,& v_1\ne a,
\end{cases}
\qquad v=(v_1,v_2)\in I.
\]
For a finitely supported exponent vector \(m:I\to\mathbb N\), put
\[
W_a(m)=\sum_{v\in I} m(v)w_a(v)=\sum_{j\in\mathrm{Fin}(n)} m((a,j)).
\]
Thus \(W_a(m)\) is the total exponent of the variables in row \(a\).

For row indices \(a,b\in\mathrm{Fin}(r)\), the row generator \(G_{a,b}\) is the \(\mathbb Q\)-algebra homomorphism
\[
G_{a,b}\colon \mathbb Q[I]\to \mathbb Q[I][Y]
\]
determined on variables by
\[
G_{a,b}(x_{(c,j)})=
\begin{cases}
x_{(c,j)}+Yx_{(a,j)},& c=b,\\
x_{(c,j)},& c\ne b.
\end{cases}
\]
For \(k\in\mathbb N\), the row division operator is
\[
D_{a,b,k}(f)=[Y^k]\,G_{a,b}(f),
\]
the coefficient of \(Y^k\) in \(G_{a,b}(f)\). A \(\mathbb Q\)-linear subspace \(S\subseteq \mathbb Q[I]\) is row-division-closed if \(D_{a,b,k}(f)\in S\) for all \(a,b,k\) and all \(f\in S\).

The diagonal generator \(G_{a,a}\) has the following elementary properties.

- It fixes constants: for every \(c\in\mathbb Q\),
  \[
  G_{a,a}(c)=c.
  \]
- On a variable \(x_v\),
  \[
  G_{a,a}(x_v)=x_v(1+Y)^{w_a(v)}.
  \]
  Indeed, if \(v=(a,j)\), then \(G_{a,a}(x_v)=x_v+Yx_v=x_v(1+Y)\); otherwise \(G_{a,a}(x_v)=x_v\).
- On a monomial \(c x^m\), multiplicativity and additivity of the weight give
  \[
  G_{a,a}(c x^m)=c x^m(1+Y)^{W_a(m)}.
  \]

Now let \(E_a=D_{a,a,1}\) be the coefficient of \(Y\) in the diagonal row generator. From the monomial formula, the coefficient of \(Y\) in \((1+Y)^{W_a(m)}\) is \(W_a(m)\). Hence
\[
E_a(c x^m)=W_a(m)c x^m.
\]
Thus every monomial is an eigenvector of \(E_a\), with eigenvalue the row weight \(W_a(m)\). By linearity, for an arbitrary polynomial \(f\) and exponent vector \(m\),
\[
[x^m]E_a(f)=W_a(m)[x^m]f,
\]
where \([x^m]\) denotes the coefficient of \(x^m\). In other words, \(E_a\) is diagonal in the monomial basis.

There is also a vector-valued row-weight map \(\rho:I\to\mathbb N^{\mathrm{Fin}(r)}\) defined by
\[
\rho((b,j))=e_b,
\]
the standard basis vector having \(1\) in coordinate \(b\) and \(0\) elsewhere. For a monomial exponent \(m\), the weight with respect to \(\rho\) is the vector
\[
\operatorname{wt}_\rho(m)(a)=\sum_{v\in I}m(v)\rho(v)(a).
\]
Since \(\rho(v)(a)=1\) exactly when \(v_1=a\), this gives
\[
\operatorname{wt}_\rho(m)(a)=\sum_{j\in\mathrm{Fin}(n)}m((a,j))=W_a(m).
\]
Thus the coordinate row weights \(W_a\) are exactly the components of the vector-valued weight \(\operatorname{wt}_\rho\).

## Separation of weighted homogeneous components

Fix a row index \(a\). For a polynomial \(f\) and \(t\in\mathbb N\), let \(f_{a,t}\) be the weighted homogeneous component of \(f\) of weight \(t\):
\[
f_{a,t}=\sum_{\substack{m:I\to\mathbb N\\ W_a(m)=t}} [x^m]f\,x^m.
\]
The following auxiliary lemma is the key construction.

**Lemma.** Let \(S\subseteq\mathbb Q[I]\) be row-division-closed, fix \(a\in\mathrm{Fin}(r)\), and let \(F\subseteq\mathbb N\) be finite. For every \(g\in S\) there exists \(h\in S\) such that for every exponent vector \(m\),
\[
[x^m]h=\prod_{s\in F}\bigl(W_a(m)-s\bigr)\,[x^m]g.
\]

Indeed, one proceeds by induction on \(F\). For \(F=\varnothing\), take \(h=g\). If \(h_F\) has been constructed for a finite set \(F\), and \(s\notin F\), then set
\[
h_{F\cup\{s\}}=E_a(h_F)-s\,h_F.
\]
The row-division-closedness of \(S\) gives \(E_a(h_F)\in S\), and since \(S\) is a \(\mathbb Q\)-linear subspace, \(h_{F\cup\{s\}}\in S\). The coefficient identity follows from the diagonal coefficient formula for \(E_a\), and the product over \(F\cup\{s\}\) is exactly the old product multiplied by \(W_a(m)-s\).

**Separation theorem.** Let \(S\subseteq\mathbb Q[I]\) be row-division-closed, let \(a\in\mathrm{Fin}(r)\), and let \(V\subseteq\mathbb N\) be finite. Suppose \(f\in S\) and every monomial occurring in \(f\) has row weight in \(V\), that is,
\[
W_a(m)\in V
\]
whenever \([x^m]f\ne 0\). Then for every \(t\in\mathbb N\), the weighted homogeneous component \(f_{a,t}\) belongs to \(S\).

To prove this, apply the lemma with \(F=V\setminus\{t\}\) to \(f\), obtaining \(h\in S\) with
\[
[x^m]h=\prod_{s\in V\setminus\{t\}}\bigl(W_a(m)-s\bigr)[x^m]f.
\]
If \(W_a(m)\ne t\) and \([x^m]f\ne 0\), then \(W_a(m)\in V\setminus\{t\}\), so one factor in the product is zero. If \(W_a(m)=t\), then the product equals
\[
P_t=\prod_{s\in V\setminus\{t\}}(t-s),
\]
which is nonzero because no factor has \(s=t\). Therefore
\[
h=P_t\,f_{a,t}.
\]
Since \(P_t\in\mathbb Q\) is nonzero and \(S\) is a \(\mathbb Q\)-linear subspace, \(f_{a,t}=P_t^{-1}h\in S\). This uses finite \(V\) to form the product and row-division-closedness to keep \(h\) inside \(S\).

## Simultaneous multi-weight extraction

The separation theorem can be applied successively in several rows.

**Multi-weight theorem.** Let \(S\subseteq\mathbb Q[I]\) be row-division-closed. Let \(\mu:\mathrm{Fin}(r)\to\mathbb N\) be a prescribed weight vector and let \(A\subseteq\mathrm{Fin}(r)\) be finite. For every \(f\in S\) there exists \(h\in S\) such that for every exponent vector \(m\),
\[
[x^m]h=
\begin{cases}
[x^m]f,& W_a(m)=\mu(a)\ \text{for every }a\in A,\\
0,& \text{otherwise}.
\end{cases}
\]

The proof is by induction on the finite set \(A\). If \(A=\varnothing\), take \(h=f\). If \(A=B\cup\{b\}\) with \(b\notin B\), first apply the induction hypothesis to obtain \(h_B\in S\) whose coefficients retain exactly the monomials satisfying the weights prescribed by \(B\). Let
\[
V=\{W_b(m):m\in\operatorname{supp}(h_B)\},
\]
a finite set of natural numbers. Applying the separation theorem in row \(b\) to \(h_B\) with this set \(V\) and target weight \(\mu(b)\) produces the weighted homogeneous component of \(h_B\) of row-\(b\) weight \(\mu(b)\), which still lies in \(S\). This component keeps exactly the coefficients whose monomials satisfy the additional condition \(W_b(m)=\mu(b)\), and vanishes otherwise. Combined with the induction condition on \(B\), this gives the required simultaneous extraction for \(A=B\cup\{b\}\).

Thus row-division-closed subspaces are closed under taking arbitrary finite simultaneous row-weight homogeneous components.
