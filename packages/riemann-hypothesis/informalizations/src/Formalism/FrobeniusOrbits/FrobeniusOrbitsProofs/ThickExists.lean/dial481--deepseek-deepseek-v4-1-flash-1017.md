---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickExists.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main theorem is that host-thick sets exist: there is a positive constant \(C\) such that for every natural number \(n\) and every natural number \(L\ge 2\) one can find a finite set \(T\subseteq\mathbb N\) whose elements satisfy \(4Lt<n\), such that \(T\) is \(L\)-relation-free, and whose cardinality is at least
\[
\frac{n\,e^{-C\sqrt{\log n\,\log L}}}{L}.
\]
The central idea is a Behrend-type construction: take a high-dimensional sphere inside a box of natural vectors, map it into \(\mathbb N\) by a base expansion, and use the uniqueness of base expansions with small digits to transfer bounded integer relations between the image points into linear relations between the original sphere vectors. A rigidity lemma for three vectors on the same sphere then forces the relevant image points to coincide, giving both relation-freeness and injectivity of the base-expansion map on the sphere.

For a natural base \(B\) and a vector \(v=(v_0,\dots,v_{S-1})\in\mathbb N^S\), define the base-expansion map
\[
\Phi_B(v)=\sum_{m=0}^{S-1} v_m B^m.
\]
For natural numbers \(S,d,k\), define the sphere
\[
\Sigma(S,d,k)=\left\{v\in\mathbb N^S:\ v_m<d\text{ for all }m,\quad \sum_{m=0}^{S-1} v_m^2=k\right\}.
\]
Thus \(v\in\Sigma(S,d,k)\) means exactly that \(v\) lies in the box \(\{0,\dots,d-1\}^S\) and has squared norm \(k\).

A finite set \(T\subseteq\mathbb N\) is called \(L\)-relation-free if for every pairwise distinct \(t_1,t_2,t_3\in T\) and all integers \(i,j\) with
\[
0<|i|,\quad |i|\le L,\quad 0<|j|,\quad |j|\le L,\quad i\ne j,
\]
one has
\[
j(t_2-t_1)\ne i(t_3-t_1).
\]
Finally, a positive constant \(C\) has the host-thick property if for every \(n\in\mathbb N\) and every \(L\in\mathbb N\) with \(L\ge2\), there is a finite set \(T\subseteq\mathbb N\) such that \(4Lt<n\) for all \(t\in T\), the set \(T\) is \(L\)-relation-free, and
\[
\frac{n\,e^{-C\sqrt{\log n\,\log L}}}{L}\le |T|.
\]
The main theorem proves that such a \(C\) exists, and the proof gives \(C=32\).

<!-- lean: Formalism.FrobeniusOrbits.ThickExists.coeff_zero -->
**Lemma 1 (Base-expansion uniqueness).** Let \(b\in\mathbb Z\), let \(S\in\mathbb N\), and let \(c_0,\dots,c_{S-1}\in\mathbb Z\). Suppose that \(|c_m|<b\) for every \(m\), and that
\[
\sum_{m=0}^{S-1} c_m b^m=0.
\]
Then \(c_m=0\) for every \(m\).

**Proof.** If \(S=0\) or all coefficients are zero, there is nothing to prove. Otherwise, choose the least \(r\) with \(c_r\ne0\). The hypothesis \(|c_r|<b\) forces \(b>0\). Dividing the displayed identity by \(b^r\) gives
\[
c_r+b\sum_{q=r+1}^{S-1} c_q b^{q-r-1}=0.
\]
Thus \(c_r\) is divisible by \(b\). Since \(|c_r|<b\), this forces \(c_r=0\), a contradiction. Hence no coefficient can be nonzero.

<!-- lean: Formalism.FrobeniusOrbits.ThickExists.map_lt -->
**Lemma 2 (The base-expansion map preserves the cube).** Let \(B,S\in\mathbb N\), and let \(v\in\mathbb N^S\). If \(v_m<B\) for every \(m\), then
\[
\Phi_B(v)<B^S.
\]

**Proof.** For \(B=0\), the hypothesis is impossible when \(S>0\), and for \(S=0\) the claim is \(0<1\). So assume \(B>0\). We argue by induction on \(S\). For \(S=0\), \(\Phi_B(v)=0<1=B^0\). For \(S+1\), split \(v=(v_0,v')\), where \(v'=(v_1,\dots,v_S)\). Then
\[
\Phi_B(v)=v_0+B\Phi_B(v').
\]
By induction, \(\Phi_B(v')<B^S\), hence \(\Phi_B(v')\le B^S-1\) because it is an integer. Also \(v_0\le B-1\). Therefore
\[
\Phi_B(v)\le (B-1)+B(B^S-1)=B^{S+1}-1<B^{S+1}.
\]
This proves the claim.

<!-- lean: Formalism.FrobeniusOrbits.ThickExists.sphere_rel -->
**Lemma 3 (Sphere rigidity).** Let \(u,v,w\in\mathbb Z^S\) and let \(k\in\mathbb Z\). Suppose that
\[
\sum_{m=0}^{S-1}u_m^2=\sum_{m=0}^{S-1}v_m^2=\sum_{m=0}^{S-1}w_m^2=k.
\]
Let \(i,j\in\mathbb Z\) with \(j\ne0\) and \(i\ne j\). If
\[
j(v_m-u_m)=i(w_m-u_m)
\]
for every \(m\), then \(v=u\).

**Proof.** For each \(m\), put
\[
A_m=2u_m(v_m-u_m)+(v_m-u_m)^2=v_m^2-u_m^2,
\]
and
\[
B_m=2u_m(w_m-u_m)+(w_m-u_m)^2=w_m^2-u_m^2.
\]
Summing over \(m\) and using the common squared norm \(k\) gives
\[
\sum_m A_m=0,\qquad \sum_m B_m=0.
\]
Using the relation \(j(v_m-u_m)=i(w_m-u_m)\), a direct calculation gives
\[
i(i-j)(w_m-u_m)^2=j^2A_m-ijB_m.
\]
Summing over \(m\) yields
\[
i(i-j)\sum_m (w_m-u_m)^2=0.
\]
If \(i=0\), then \(j(v_m-u_m)=0\) for all \(m\), and since \(j\ne0\), we get \(v=u\). If \(i\ne0\), then \(i-j\ne0\), so \(i(i-j)\ne0\). Hence \(\sum_m(w_m-u_m)^2=0\), and therefore \(w=u\). Substituting back into \(j(v_m-u_m)=i(w_m-u_m)\) and using \(j\ne0\) again gives \(v=u\).

<!-- lean: Formalism.FrobeniusOrbits.ThickExists.cast_map -->
**Lemma 4 (Integer cast of the base expansion).** For \(B,S\in\mathbb N\) and \(v\in\mathbb N^S\),
\[
(\Phi_B(v):\mathbb Z)=\sum_{m=0}^{S-1}(v_m:\mathbb Z)\,B^m.
\]

**Proof.** This is immediate from the definition of \(\Phi_B\) and the fact that the cast from \(\mathbb N\) to \(\mathbb Z\) commutes with finite sums, products, and powers.

<!-- lean: Formalism.FrobeniusOrbits.ThickExists.noRel_image -->
**Lemma 5 (Images of spheres are relation-free).** Let \(L,S,d,k\in\mathbb N\) with \(L\ge1\). Then the image
\[
T=\Phi_{4Ld}\bigl(\Sigma(S,d,k)\bigr)
\]
is \(L\)-relation-free.

**Proof.** Suppose, toward a contradiction, that \(T\) is not \(L\)-relation-free. Then there are pairwise distinct \(t_1,t_2,t_3\in T\) and integers \(i,j\) with
\[
0<|i|,\quad |i|\le L,\quad 0<|j|,\quad |j|\le L,\quad i\ne j,
\]
such that
\[
j(t_2-t_1)=i(t_3-t_1).
\]
Choose \(u,v,w\in\Sigma(S,d,k)\) with
\[
t_1=\Phi_{4Ld}(u),\qquad t_2=\Phi_{4Ld}(v),\qquad t_3=\Phi_{4Ld}(w).
\]
The existence of three pairwise distinct image points forces \(S>0\): if \(S=0\), there is only one function from the empty index set to \(\mathbb N\), so \(\Sigma(S,d,k)\) has at most one element and \(T\) has at most one element. Hence \(S>0\). Since \(u\in\Sigma(S,d,k)\), choosing an index \(m_0\) gives \(0\le u_{m_0}<d\), so \(d\ge1\).

By Lemma 4, the relation becomes
\[
\sum_{m=0}^{S-1}\bigl(j(v_m-u_m)-i(w_m-u_m)\bigr)(4Ld)^m=0.
\]
Since \(u_m,v_m,w_m\in\{0,\dots,d-1\}\), we have \(|v_m-u_m|\le d-1\) and \(|w_m-u_m|\le d-1\). Using \(|i|,|j|\le L\), each coefficient satisfies
\[
|j(v_m-u_m)-i(w_m-u_m)|
\le L(d-1)+L(d-1)=2L(d-1)<4Ld.
\]
Thus Lemma 1 applies with base \(4Ld\), and it gives
\[
j(v_m-u_m)=i(w_m-u_m)
\]
for every \(m\). Since \(u,v,w\) all lie on the same sphere \(\Sigma(S,d,k)\), Lemma 3 applies and yields \(v=u\). Therefore \(t_2=\Phi_{4Ld}(v)=\Phi_{4Ld}(u)=t_1\), contradicting the distinctness of \(t_1\) and \(t_2\). Hence \(T\) is \(L\)-relation-free.

<!-- lean: Formalism.FrobeniusOrbits.ThickExists.card_image -->
**Lemma 6 (Images of spheres have the same cardinality).** Let \(L,S,d,k\in\mathbb N\) with \(L\ge1\). Then
\[
\left|\Phi_{4Ld}\bigl(\Sigma(S,d,k)\bigr)\right|=|\Sigma(S,d,k)|.
\]

**Proof.** It suffices to prove that \(\Phi_{4Ld}\) is injective on \(\Sigma(S,d,k)\). Let \(u,v\in\Sigma(S,d,k)\) with \(\Phi_{4Ld}(u)=\Phi_{4Ld}(v)\). If \(S=0\), then \(u=v\), since there is only one function from the empty index set to \(\mathbb N\). Otherwise \(S>0\). Since \(u\in\Sigma(S,d,k)\), choosing an index gives \(0\le u_m<d\), so \(d\ge1\). By Lemma 4,
\[
\sum_{m=0}^{S-1}(u_m-v_m)(4Ld)^m=0.
\]
Since \(u_m,v_m\in\{0,\dots,d-1\}\), we have \(|u_m-v_m|\le d-1<4Ld\). Lemma 1 therefore gives \(u_m-v_m=0\) for every \(m\), so \(u=v\). Thus the map is injective on the sphere, and the cardinalities agree.

<!-- lean: Formalism.FrobeniusOrbits.hostThickExists -->
**Theorem 7 (Host thick sets exist).** There exists a positive constant \(C>0\) with the host-thick property: for every \(n,L\in\mathbb N\) with \(L\ge2\), there is a finite set \(T\subseteq\mathbb N\) such that
\[
4Lt<n\quad\text{for all }t\in T,
\]
the set \(T\) is \(L\)-relation-free, and
\[
\frac{n\,e^{-C\sqrt{\log n\,\log L}}}{L}\le |T|.
\]
When \(n=0\), the displayed lower bound is \(0\), and the empty set works.

**Proof.** We show that \(C=32>0\) works. Let \(n,L\in\mathbb N\) with \(L\ge2\). If \(n=0\), take \(T=\varnothing\). If \(n>0\) and
\[
\frac{n\,e^{-32\sqrt{\log n\,\log L}}}{L}\le1,
\]
take \(T=\{0\}\). Then \(4L\cdot0=0<n\), the set \(\{0\}\) is vacuously \(L\)-relation-free, and the cardinality bound holds.

Now assume \(n>0\) and
\[
\frac{n\,e^{-32\sqrt{\log n\,\log L}}}{L}>1.
\]
Put
\[
x=\log n,\qquad y=\log L,\qquad r=\sqrt{xy}.
\]
Since \(L\ge2\), we have \(y=\log L\ge\log2>\frac12\). Taking logarithms in the last inequality gives
\[
x-32r-y>0.
\]
We claim that \(32y<r\). Indeed, if \(r\le32y\), then using \(x=r^2/y\) and \(y>0\),
\[
0<x-32r-y=\frac{r^2}{y}-32r-y,
\]
so \(r^2-32ry-y^2>0\). But \(r\le32y\) implies \(r^2-32ry\le0\), a contradiction. Hence \(32y<r\), and in particular \(r>16\).

Let
\[
S=\left\lfloor\frac{r}{y}\right\rfloor.
\]
Then \(S\le r/y<S+1\). Since \(r>32y\), we have \(S\ge32\), so \(S>0\). Define
\[
a=\frac{x-y-3}{S}.
\]
From \(S\le r/y\), \(r<(S+1)y\), \(r>32y\), and \(y>\frac12\), one obtains the elementary inequalities
\[
7+y\le a,\qquad a\le2r,\qquad
3+S(7+y)+S+2a\le32r.
\]
For the last inequality, use \(Sy\le r\), \(S\le r/y<2r\), and \(a\le2r\) to get \(S(7+y)+S=8S+Sy\le16r+r=17r\), so the left side is at most \(3+17r+4r=3+21r<22r<32r\).

Define
\[
d=\left\lfloor\frac{e^a}{4L}\right\rfloor.
\]
Since \(a\ge7+y\), we have \(e^a\ge e^{7+y}=e^7L\ge8L\). Hence \(d\ge1\) and
\[
\frac{e^a}{8L}\le d\le\frac{e^a}{4L}\le e^a.
\]
In particular \(e^a\le8Ld\), so
\[
e^{aS}\le d^S(8L)^S.
\]
Also, since \(aS=x-y-3\),
\[
n=e^x=e^{aS}e^{y+3}=e^{aS}L e^3.
\]
We next record the bound
\[
e^3(8L)^S S e^{2a}\le e^{32r}.
\]
Indeed, \(8L\le e^{7+y}\), so \((8L)^S\le e^{S(7+y)}\); also \(S\le e^S\). Therefore
\[
e^3(8L)^S S e^{2a}
\le e^3 e^{S(7+y)} e^S e^{2a}
=e^{3+S(7+y)+S+2a}
\le e^{32r},
\]
where the last inequality is the third elementary inequality above.

We now use Behrend's large-sphere lemma: for positive integers \(S\) and \(d\), there exists a natural number \(k\) such that
\[
|\Sigma(S,d,k)|\ge \frac{d^S}{S d^2}
\]
as a real inequality. Choose such a \(k\). Let
\[
T=\Phi_{4Ld}\bigl(\Sigma(S,d,k)\bigr).
\]
By Lemma 5, \(T\) is \(L\)-relation-free. By Lemma 6,
\[
|T|=|\Sigma(S,d,k)|.
\]
It remains to check the size condition and the lower bound.

For the size condition, take \(t\in T\). Then \(t=\Phi_{4Ld}(v)\) for some \(v\in\Sigma(S,d,k)\). Since \(v_m<d\le4Ld\), Lemma 2 gives
\[
t<(4Ld)^S.
\]
Because \(d\le e^a/(4L)\), we have \(4Ld\le e^a\), hence \((4Ld)^S\le e^{aS}\). Therefore
\[
4Lt<4L(4Ld)^S\le4L e^{aS}\le e^{aS}L e^3=n,
\]
where the last inequality uses \(e^3\ge4\). Thus \(4Lt<n\) for all \(t\in T\).

Finally, we prove the cardinality lower bound. Using \(n=e^{aS}L e^3\), \(e^{aS}\le d^S(8L)^S\), \(d\le e^a\), and the bound \(e^3(8L)^S S e^{2a}\le e^{32r}\), we compute
\[
\begin{aligned}
n e^{-32r} S d^2
&=e^{aS}L e^3 e^{-32r} S d^2\\
&\le d^S(8L)^S L e^3 e^{-32r} S e^{2a}\\
&=d^S L\left(e^3(8L)^S S e^{2a}e^{-32r}\right)\\
&\le d^S L.
\end{aligned}
\]
Dividing by the positive quantities \(L,S,d^2\) gives
\[
\frac{n e^{-32r}}{L}\le \frac{d^S}{S d^2}.
\]
Combining this with Behrend's large-sphere lemma and \(|T|=|\Sigma(S,d,k)|\), we obtain
\[
\frac{n e^{-32\sqrt{\log n\,\log L}}}{L}
=\frac{n e^{-32r}}{L}
\le \frac{d^S}{S d^2}
\le |\Sigma(S,d,k)|
=|T|.
\]
This completes the construction and proves the theorem with \(C=32\).
