---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/GjScale.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the **partial-box-volume scaling inequality**: for an open, convex, origin-symmetric, bounded set \(C\subseteq \mathbb R^n\), and for scales \(0<t\le t'\), the partial box volume of \(t'C\) is at least \((t'/t)^{n-j}\) times the partial box volume of \(tC\); equivalently,
\[
\left(\frac{t'}{t}\right)^{n-j}G_j(n,tC)\le G_j(n,t'C).
\]
The central idea is to split the first \(j\) coordinates from the remaining \(n-j\) coordinates, express the partial box volume as an integral of torus volumes of fibers, and compare fibers after dilation by \(t'/t\ge 1\). Convexity and translation invariance of torus volume give the fiber comparison, while the scaling of Lebesgue measure contributes the factor \((t'/t)^{n-j}\).

Throughout, for a finite set \(I\), identify \(\mathbb R^I\) with the product of \(|I|\) copies of \(\mathbb R\), equipped with product Lebesgue measure. Write Minkowski sums additively, so \(E+\{c\}=\{x+c:x\in E\}\).

## 1. Integer lattice, fundamental cube, and torus volume

For an index set \(I\), define the integer lattice
\[
\Lambda_I=\{k\in\mathbb R^I: k(i)\in \mathbb Z\ \text{for every }i\in I\}
\]
and the half-open unit cube
\[
U_I=\{u\in\mathbb R^I: 0\le u(i)<1\ \text{for every }i\in I\}.
\]
For finite \(I\), define the torus volume of a set \(E\subseteq \mathbb R^I\) by
\[
\tau_I(E)=\operatorname{vol}_I\bigl(U_I\cap(E+\Lambda_I)\bigr),
\]
where \(\operatorname{vol}_I\) is product Lebesgue measure and the value is allowed to be infinite.

The set \(\Lambda_I\) is an additive subgroup of \(\mathbb R^I\): if \(a,b\in\Lambda_I\), then \(a+b\in\Lambda_I\), and if \(a\in\Lambda_I\), then \(-a\in\Lambda_I\). Indeed, this is checked coordinatewise using addition and negation in \(\mathbb Z\). For finite \(I\), \(\Lambda_I\) is equivalently the integer span of the standard coordinate basis of \(\mathbb R^I\): a vector belongs to that integer span precisely when all of its coordinates are integers.

For finite \(I\), the half-open cube \(U_I\) is the standard fundamental domain for the lattice \(\Lambda_I\). Thus the translates of \(U_I\) by elements of \(\Lambda_I\) tile \(\mathbb R^I\), and the torus volume \(\tau_I(E)\) measures the projection of \(E\) to \(\mathbb R^I/\Lambda_I\).

Two elementary properties of torus volume are used repeatedly. First, if \(E\subseteq E'\subseteq \mathbb R^I\), then
\[
\tau_I(E)\le \tau_I(E').
\]
Second,
\[
\tau_I(\varnothing)=0.
\]
Both follow immediately from monotonicity of Lebesgue measure and the fact that Minkowski addition preserves inclusion.

A less elementary but crucial invariance is the following.

**Lemma 1.1 (Translation invariance of torus volume).** Let \(I\) be finite. If \(B\subseteq \mathbb R^I\) is open and \(c\in \mathbb R^I\), then
\[
\tau_I(B+\{c\})=\tau_I(B).
\]

The hypothesis that \(B\) is open is used to make \(B+\{c\}+\Lambda_I\) measurable. Since \(U_I\) is a fundamental domain for \(\Lambda_I\), and since \(c+U_I\) is another fundamental domain, an invariant measurable set has the same measure in its intersection with \(U_I\) as with \(c+U_I\). The set \(B+\{c\}+\Lambda_I\) is invariant under translations by \(\Lambda_I\), because \(\Lambda_I\) is an additive subgroup. Translating by \(c\) identifies
\[
(B+\{c\}+\Lambda_I)\cap(c+U_I)
\]
with
\[
c+\bigl((B+\Lambda_I)\cap U_I\bigr),
\]
and Lebesgue measure is translation invariant. Hence the two torus volumes agree.

## 2. Splitting coordinates and fibers

Fix natural numbers \(n,j\). Partition the coordinate set \(\{0,\dots,n-1\}\) into
\[
L_j=\{i:i<j\},\qquad M_j=\{i:i\ge j\}.
\]
For \(u\in\mathbb R^{L_j}\) and \(y\in\mathbb R^{M_j}\), define
\[
\operatorname{emb}_{n,j}(u,y)_i=
\begin{cases}
u_i,& i<j,\\
y_i,& i\ge j.
\end{cases}
\]
Thus \(\operatorname{emb}_{n,j}\) reassembles a vector in \(\mathbb R^n\) from its first \(j\) coordinates \(u\) and its remaining coordinates \(y\).

For a set \(A\subseteq\mathbb R^n\) and a fixed \(y\in\mathbb R^{M_j}\), define the fiber
\[
\operatorname{fib}_{n,j}(A,y)=\{u\in\mathbb R^{L_j}:\operatorname{emb}_{n,j}(u,y)\in A\}.
\]
For fixed \(y\), the map \(u\mapsto \operatorname{emb}_{n,j}(u,y)\) is continuous, because each coordinate is either a coordinate projection or a constant. Hence if \(A\) is open, each fiber \(\operatorname{fib}_{n,j}(A,y)\) is open in \(\mathbb R^{L_j}\).

Define the partial box
\[
\operatorname{box}_{n,j}=\{x\in\mathbb R^n:0\le x_i<1\ \text{for every }i<j\}
\]
and the partial lattice
\[
\operatorname{lat}_{n,j}=\{k\in\mathbb R^n:k_i\in\mathbb Z\ \text{for all }i,\ \text{and }k_i=0\ \text{whenever }i\ge j\}.
\]
The partial box \(\operatorname{box}_{n,j}\) is measurable: it is a finite intersection of coordinate half-open intervals, with no restriction on the coordinates \(i\ge j\).

For any \(A\subseteq\mathbb R^n\) and any \(y\in\mathbb R^{M_j}\), the fiber of \(\operatorname{box}_{n,j}\cap(A+\operatorname{lat}_{n,j})\) has the following exact description:
\[
\{u\in\mathbb R^{L_j}:\operatorname{emb}_{n,j}(u,y)\in
\operatorname{box}_{n,j}\cap(A+\operatorname{lat}_{n,j})\}
=
U_{L_j}\cap\bigl(\operatorname{fib}_{n,j}(A,y)+\Lambda_{L_j}\bigr).
\]
This is checked coordinatewise. On the first \(j\) coordinates, membership in \(\operatorname{box}_{n,j}\) becomes membership in the half-open cube \(U_{L_j}\), and the partial lattice \(\operatorname{lat}_{n,j}\) becomes the full integer lattice \(\Lambda_{L_j}\). On the remaining coordinates, the partial lattice is zero, while \(y\) is fixed.

## 3. Partial box volume and fiber integration

Define the partial box volume of a set \(A\subseteq\mathbb R^n\) by
\[
G_j(n,A)=\operatorname{vol}_n\bigl(\operatorname{box}_{n,j}\cap(A+\operatorname{lat}_{n,j})\bigr).
\]
The product decomposition
\[
\mathbb R^n\cong \mathbb R^{L_j}\times \mathbb R^{M_j},\qquad
x\mapsto (x|_{L_j},x|_{M_j}),
\]
is measure preserving for product Lebesgue measure. Applying this decomposition to the definition of \(G_j(n,A)\), and using the fiber identity above, gives the following formula.

**Lemma 3.1 (Fiber integration formula).** If \(A\subseteq\mathbb R^n\) is open, then
\[
G_j(n,A)
=
\int_{\mathbb R^{M_j}}
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(A,y)\bigr)\,dy.
\]
The openness of \(A\) ensures that \(\operatorname{box}_{n,j}\cap(A+\operatorname{lat}_{n,j})\) is measurable, so the product-measure calculation is valid. The inner volume over the \(L_j\)-coordinates is exactly the torus volume \(\tau_{L_j}\) of the fiber.

## 4. Scaling of integrals and cardinality

We also need the standard scaling formula for Lebesgue integrals. Let \(K\) be a finite set, let \(h:\mathbb R^K\to[0,\infty]\) be an extended nonnegative function, and let \(r>0\). Then
\[
\int_{\mathbb R^K} h(q)\,dq
=
r^{|K|}
\int_{\mathbb R^K} h(rq)\,dq.
\]
This follows from the change of variables \(q\mapsto rq\), under which Lebesgue measure on \(\mathbb R^K\) scales by the factor \(r^{|K|}\).

Finally, if \(j\le n\), the complement \(M_j=\{i:i\ge j\}\) of \(L_j\) in \(\{0,\dots,n-1\}\) has cardinality
\[
|M_j|=n-j.
\]

## 5. A fiber comparison lemma

The key geometric estimate compares a fiber before scaling with a fiber after scaling.

**Lemma 5.1.** Let \(D\subseteq\mathbb R^n\) be open and convex, let \(\sigma\ge 1\), and let \(y\in\mathbb R^{M_j}\). Then
\[
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(D,y)\bigr)
\le
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(\sigma D,\sigma y)\bigr).
\]

If the left fiber is empty, the inequality is immediate. Otherwise choose \(w\in\operatorname{fib}_{n,j}(D,y)\). Since \(D\) is open and the map \(u\mapsto\operatorname{emb}_{n,j}(u,y)\) is continuous, the fiber \(\operatorname{fib}_{n,j}(D,y)\) is open. By translation invariance of torus volume,
\[
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(D,y)\bigr)
=
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(D,y)+(\sigma-1)w\bigr).
\]
Now take any \(u\in\operatorname{fib}_{n,j}(D,y)\). Because \(D\) is convex and \(\sigma\ge 1\), the vector
\[
x=\sigma^{-1}\operatorname{emb}_{n,j}(u,y)
+(1-\sigma^{-1})\operatorname{emb}_{n,j}(w,y)
\]
lies in \(D\). A coordinatewise calculation gives
\[
\sigma x
=
\operatorname{emb}_{n,j}\bigl(u+(\sigma-1)w,\sigma y\bigr).
\]
Hence
\[
u+(\sigma-1)w\in\operatorname{fib}_{n,j}(\sigma D,\sigma y).
\]
Thus
\[
\operatorname{fib}_{n,j}(D,y)+(\sigma-1)w
\subseteq
\operatorname{fib}_{n,j}(\sigma D,\sigma y),
\]
and monotonicity of torus volume gives the desired inequality.

## 6. The main scaling theorem

**Theorem 6.1 (Partial-box-volume scaling).** Let \(n,j\) be natural numbers with \(j\le n\). Let \(C\subseteq\mathbb R^n\) be open, convex, origin-symmetric, and bounded. Let \(0<t\le t'\). Then, with the factor interpreted in the extended nonnegative reals,
\[
\left(\frac{t'}{t}\right)^{n-j}G_j(n,tC)
\le
G_j(n,t'C).
\]

Set
\[
\sigma=\frac{t'}{t}.
\]
Then \(\sigma\ge 1\) and \(t'C=\sigma(tC)\). Since \(t>0\), the set \(tC\) is open and convex. By the fiber integration formula,
\[
G_j(n,tC)
=
\int_{\mathbb R^{M_j}}
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(tC,y)\bigr)\,dy,
\]
and
\[
G_j(n,t'C)
=
\int_{\mathbb R^{M_j}}
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(\sigma(tC),y)\bigr)\,dy.
\]
Apply the integral scaling formula to the function
\[
h(y)=\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(\sigma(tC),y)\bigr)
\]
and the scale \(\sigma>0\). This gives
\[
G_j(n,t'C)
=
\sigma^{|M_j|}
\int_{\mathbb R^{M_j}}
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(\sigma(tC),\sigma y)\bigr)\,dy.
\]
By Lemma 5.1 with \(D=tC\),
\[
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(tC,y)\bigr)
\le
\tau_{L_j}\bigl(\operatorname{fib}_{n,j}(\sigma(tC),\sigma y)\bigr)
\]
for every \(y\). Integrating and using the nonnegativity of the factor \(\sigma^{|M_j|}\) yields
\[
\sigma^{|M_j|}G_j(n,tC)
\le
G_j(n,t'C).
\]
Finally, since \(j\le n\), we have \(|M_j|=n-j\). Therefore
\[
\left(\frac{t'}{t}\right)^{n-j}G_j(n,tC)
\le
G_j(n,t'C).
\]
This is the partial-box-volume scaling inequality.
