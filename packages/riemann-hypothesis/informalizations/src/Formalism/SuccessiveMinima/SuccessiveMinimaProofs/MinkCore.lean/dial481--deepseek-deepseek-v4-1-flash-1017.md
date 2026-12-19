---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/MinkCore.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(\mathbb R^n\) have coordinates indexed by \(i\in\{0,\ldots,n-1\}\). For \(u\in\mathbb R^n\), write \(u_i\) for the \(i\)-th coordinate. For integers \(n,j\ge 0\), define
\[
B_{n,j}=\{u\in\mathbb R^n: 0\le u_i<1 \text{ for every } i<j\},
\]
and
\[
\Lambda_{n,j}=\{k\in\mathbb R^n: k_i\in\mathbb Z \text{ for every } i,\ \text{and } k_i=0 \text{ whenever } j\le i\}.
\]
For a set \(A\subseteq\mathbb R^n\), let \(A+\Lambda_{n,j}=\{a+\ell: a\in A,\ \ell\in\Lambda_{n,j}\}\), and define
\[
G_{n,j}(A)=\operatorname{vol}_n\bigl(B_{n,j}\cap (A+\Lambda_{n,j})\bigr),
\]
where \(\operatorname{vol}_n\) is Lebesgue measure on \(\mathbb R^n\), valued in \([0,\infty]\). Also let \(\iota:[0,\infty)\to[0,\infty]\) denote the inclusion of the nonnegative reals into the extended nonnegative reals.

The module proves three facts: the top-level functional is bounded above by \(1\); the zeroth functional is exactly Lebesgue measure; and two structural hypotheses—a level monotonicity hypothesis and a scaling hypothesis—imply the Minkowski core volume estimate.

<!-- lean: Formalism.FN.partialBoxVolumeTopLeOne -->
**Theorem 1 (Top-level volume bound).** For every \(n\ge0\) and every \(A\subseteq\mathbb R^n\),
\[
G_{n,n}(A)\le 1.
\]

**Proof.** Since every coordinate index satisfies \(i<n\), the set \(B_{n,n}\) is the half-open unit cube
\[
B_{n,n}=\{u\in\mathbb R^n: 0\le u_i<1 \text{ for all } i\}.
\]
By monotonicity of Lebesgue measure,
\[
G_{n,n}(A)=\operatorname{vol}_n\bigl(B_{n,n}\cap(A+\Lambda_{n,n})\bigr)
\le \operatorname{vol}_n(B_{n,n})
=\operatorname{vol}_n\bigl([0,1)^n\bigr)=1.
\]
Thus \(G_{n,n}(A)\le1\). \(\square\)

<!-- lean: Formalism.FN.gjZero -->
**Theorem 2 (Zeroth functional is Lebesgue measure).** For every \(n\ge0\) and every \(A\subseteq\mathbb R^n\),
\[
G_{n,0}(A)=\operatorname{vol}_n(A).
\]

**Proof.** There is no coordinate \(i<0\), so \(B_{n,0}=\mathbb R^n\). The condition defining \(\Lambda_{n,0}\) says that every coordinate is an integer and that every coordinate vanishes because \(0\le i\) for all \(i\); hence \(\Lambda_{n,0}=\{0\}\). Therefore
\[
B_{n,0}\cap(A+\Lambda_{n,0})=\mathbb R^n\cap(A+\{0\})=A,
\]
so \(G_{n,0}(A)=\operatorname{vol}_n(A)\). \(\square\)

The level hypothesis is the following statement: for all \(n,j,A\) with \(j<n\) and \(A\) open, if any two points \(x,y\in A\) whose coordinate differences \(x_i-y_i\) are all integers must satisfy \(x_i=y_i\) for every \(i\ge j\), then
\[
G_{n,j}(A)\le G_{n,j+1}(A).
\]

The scaling hypothesis is the following statement: for all \(n,j,D,t,t'\) with \(j\le n\), \(D\) open, convex, symmetric about the origin, and bounded, and with \(0<t\le t'\),
\[
\iota\!\left(\left(\frac{t'}{t}\right)^{n-j}\right)G_{n,j}(tD)\le G_{n,j}(t'D),
\]
where \(tD=\{td:d\in D\}\).

For a set \(C\subseteq\mathbb R^n\), let \(V(C)\) denote the real number obtained from its extended Lebesgue volume by the standard conversion to a real number. Since the sets \(C\) below are open and bounded, \(V(C)\) is the ordinary finite volume.

<!-- lean: Formalism.FN.minkCore_of -->
**Theorem 3 (Minkowski core estimate from the level and scaling hypotheses).** Assume the level hypothesis and the scaling hypothesis. Let \(n\ge0\), let \(C\subseteq\mathbb R^n\) be open, convex, symmetric about the origin, and bounded, and let \(\lambda=(\lambda_0,\ldots,\lambda_{n-1})\) satisfy \(\lambda_i>0\) for every \(i\) and \(\lambda_0\le\lambda_1\le\cdots\le\lambda_{n-1}\). Suppose that for every \(j\in\{0,\ldots,n-1\}\) and every \(x,y\in\lambda_j C\), if \(x_i-y_i\in\mathbb Z\) for every \(i\), then \(x_i=y_i\) for every \(i\ge j\). Then
\[
V(C)\prod_{i=0}^{n-1}\lambda_i\le 1.
\]

**Proof.** If \(n=0\), then the product is empty and equals \(1\). By Theorem 2, \(G_{0,0}(C)=\operatorname{vol}_0(C)\), and by Theorem 1, \(G_{0,0}(C)\le1\). Hence \(V(C)\le1\), so \(V(C)\prod_i\lambda_i=V(C)\le1\).

Now assume \(n>0\). For each \(r\in\{0,\ldots,n-1\}\), set \(S_r=\lambda_r C\). Since \(C\) is open and \(\lambda_r>0\), each \(S_r\) is open. The separation hypothesis applied at \(j=r\) says that if \(x,y\in S_r\) and all coordinate differences \(x_i-y_i\) are integers, then \(x_i=y_i\) for every \(i\ge r\). Hence the level hypothesis applies with \(A=S_r\) and parameter \(r\), giving
\[
G_{n,r}(S_r)\le G_{n,r+1}(S_r) \tag{1}
\]
for every \(r<n\).

We next prove by induction on \(r\) that, for every \(0\le r<n\),
\[
\iota\!\left(\prod_{i=0}^{n-1}\min(\lambda_i,\lambda_r)\right)\operatorname{vol}_n(C)
\le G_{n,r}(S_r). \tag{2}
\]
For \(r=0\), monotonicity gives \(\lambda_0\le\lambda_i\) for all \(i\), so \(\min(\lambda_i,\lambda_0)=\lambda_0\). Thus the left-hand side of (2) equals
\[
\iota(\lambda_0^n)\operatorname{vol}_n(C).
\]
By Theorem 2,
\[
G_{n,0}(\lambda_0 C)=\operatorname{vol}_n(\lambda_0 C).
\]
Because \(\lambda_0>0\), Lebesgue measure scales by \(\lambda_0^n\) under the dilation \(x\mapsto\lambda_0 x\). Hence
\[
\operatorname{vol}_n(\lambda_0 C)=\lambda_0^n\operatorname{vol}_n(C),
\]
so (2) holds with equality for \(r=0\).

For the induction step, suppose \(r+1<n\). Write \(a=\lambda_r\) and \(b=\lambda_{r+1}\). Monotonicity gives \(a\le b\). For each coordinate \(i\),
\[
\min(\lambda_i,b)=
\begin{cases}
\dfrac{b}{a}\min(\lambda_i,a), & r<i,\\[1ex]
\min(\lambda_i,a), & i\le r.
\end{cases}
\]
Indeed, if \(r<i\), then \(b\le\lambda_i\) and \(a\le\lambda_i\), so both minima are \(b\) and \(a\), respectively; if \(i\le r\), then \(\lambda_i\le a\le b\), so both minima equal \(\lambda_i\). There are exactly \(n-(r+1)\) indices \(i\) with \(r<i\). Therefore
\[
\prod_{i=0}^{n-1}\min(\lambda_i,b)
=
\left(\frac{b}{a}\right)^{n-(r+1)}
\prod_{i=0}^{n-1}\min(\lambda_i,a). \tag{3}
\]
Since \(b/a\ge0\), (3) and the induction hypothesis at \(r\) give
\[
\iota\!\left(\prod_i\min(\lambda_i,b)\right)\operatorname{vol}_n(C)
\le
\iota\!\left(\left(\frac{b}{a}\right)^{n-(r+1)}\right)G_{n,r}(S_r).
\]
By (1) at \(r\),
\[
G_{n,r}(S_r)\le G_{n,r+1}(S_r).
\]
Thus
\[
\iota\!\left(\prod_i\min(\lambda_i,b)\right)\operatorname{vol}_n(C)
\le
\iota\!\left(\left(\frac{b}{a}\right)^{n-(r+1)}\right)G_{n,r+1}(S_r).
\]
Now apply the scaling hypothesis to the original set \(C\), parameter \(r+1\), and scalars \(a,b\). The hypotheses are satisfied: \(r+1\le n\), \(C\) is open, convex, symmetric, and bounded, and \(0<a\le b\). Hence
\[
\iota\!\left(\left(\frac{b}{a}\right)^{n-(r+1)}\right)G_{n,r+1}(aC)
\le G_{n,r+1}(bC).
\]
Since \(aC=S_r\) and \(bC=S_{r+1}\), this is exactly (2) with \(r+1\) in place of \(r\). The induction is complete.

Now take \(r=n-1\). From (2) and (1) at \(r=n-1\),
\[
\iota\!\left(\prod_{i=0}^{n-1}\min(\lambda_i,\lambda_{n-1})\right)\operatorname{vol}_n(C)
\le G_{n,n-1}(S_{n-1})
\le G_{n,n}(S_{n-1}).
\]
By Theorem 1, \(G_{n,n}(S_{n-1})\le1\). Therefore
\[
\iota\!\left(\prod_{i=0}^{n-1}\min(\lambda_i,\lambda_{n-1})\right)\operatorname{vol}_n(C)
\le1.
\]
Since \(\lambda\) is nondecreasing, \(\lambda_i\le\lambda_{n-1}\) for every \(i\), so \(\min(\lambda_i,\lambda_{n-1})=\lambda_i\). Let
\[
P=\prod_{i=0}^{n-1}\lambda_i.
\]
Then \(P\ge0\), and we have
\[
\iota(P)\operatorname{vol}_n(C)\le1.
\]
Applying the real-valued conversion to both sides and using that \(\iota(P)\) corresponds to \(P\) gives
\[
V(C)P\le1.
\]
That is,
\[
V(C)\prod_{i=0}^{n-1}\lambda_i\le1,
\]
which is the desired Minkowski core estimate. \(\square\)
