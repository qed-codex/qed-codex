---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/LcvBasis.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module proves the local-covolume basis formula, namely the proposition \(\mathrm{LcvBasis}\): the logarithmic covolume \(\operatorname{lcv}(X,\Lambda)\) of a lattice \(\Lambda\) in \(K^d\) equals a sum of infinite-place Gram determinant terms plus a finite sum of local index terms over height-one primes. The central idea is to multiply a chosen \(K\)-basis \(e\) by a nonzero integer so that the scaled basis \(e'\) lies in \(\Lambda\), compare both \(\Lambda\) and the \(\mathcal O_K\)-span of \(e\) with the smaller lattice spanned by \(e'\), and then apply an index-factorization formula whose local terms are computed by two elementary localization lemmas: at the associated prime the local quotient has length one, and away from it the local quotient has length zero. The module also establishes the quotient-length and localization lemmas used in that argument.

Let \(K\) be a number field with ring of integers \(\mathcal O_K\). All module lengths below are over \(\mathcal O_K\). For a prime ideal \(\mathfrak p\) of \(\mathcal O_K\) and an \(\mathcal O_K\)-submodule \(S\) of an ambient module \(W\), define the localization
\[
S_{\mathfrak p}=\{x\in W:\ \exists s\notin \mathfrak p,\ s x\in S\}.
\]
For submodules \(A,B\le W\), set
\[
\operatorname{locLen}_{\mathfrak p}(A,B)
=\operatorname{length}_{\mathcal O_K}\!\left(A_{\mathfrak p}/(B_{\mathfrak p}\cap A_{\mathfrak p})\right)\in\mathbb N,
\]
with the natural-number conversion of the extended length; in all statements below where this enters a logarithmic formula, the relevant length is finite. Define the local index
\[
\operatorname{idx}_{\mathfrak p}(A,B)
=\operatorname{locLen}_{\mathfrak p}(A,A\cap B)
-\operatorname{locLen}_{\mathfrak p}(B,A\cap B)\in\mathbb Z.
\]
For a height-one prime ideal \(\mathfrak p\), let \(N(\mathfrak p)=\#(\mathcal O_K/\mathfrak p)\) be its absolute norm and set
\[
\ell_{\mathfrak p}=\frac{\log N(\mathfrak p)}{[K:\mathbb Q]}.
\]

For infinite places \(v\) of \(K\), let \(\tau_v\) be the associated complex embedding. For \(x\in K^d\) with coordinates \(c_j\) in a \(K\)-basis \(b\), write
\[
\operatorname{vecAt}_b(v,x)_j=\tau_v(c_j),\qquad
\operatorname{fcoord}_b(X,v,x)=X_v^{-1}\operatorname{vecAt}_b(v,x).
\]
The Hermitian pairing determined by \(X\) at \(v\) is
\[
\langle x,y\rangle_{X,v}
=\sum_j \overline{\operatorname{fcoord}_b(X,v,x)_j}\,
\operatorname{fcoord}_b(X,v,y)_j,
\]
and for vectors \(e_1,\dots,e_d\in K^d\), the Gram matrix is
\[
G_v(e)_{ij}=\langle e_i,e_j\rangle_{X,v}.
\]
The map \(\operatorname{realize}_b(X)\) sends \(x\in K^d\) to the vector of all real and imaginary parts of the numbers \(\operatorname{fcoord}_b(X,v,x)_j\). For an additive map \(\rho\) and an \(\mathcal O_K\)-submodule \(M\), \(\operatorname{zl}(\rho,M)\) denotes the image \(\rho(M)\) regarded as a \(\mathbb Z\)-submodule. The covolume \(\operatorname{covol}\) of a \(\mathbb Z\)-submodule of a finite-dimensional real inner product space is the square root of the determinant of the Gram matrix of a \(\mathbb Z\)-basis when the submodule is discrete, and is \(0\) otherwise.

Let \(n_\infty\) be the number of infinite places of \(K\), let \(\Delta_K\) be the discriminant, and for a submodule \(M\le K^d\) put
\[
\operatorname{rk}_K(M)=\dim_K(KM).
\]
For a \(K\)-basis \(b\) of a finite-dimensional \(K\)-vector space, define the normalized height
\[
\operatorname{ht}_b(X,M)
=2^{n_\infty \operatorname{rk}_K(M)}
|\Delta_K|^{-\operatorname{rk}_K(M)/2}
\operatorname{covol}\!\left(\operatorname{zl}(\operatorname{realize}_b(X),M)\right).
\]
With the standard basis of \(K^d\),
\[
\operatorname{lcv}(X,M)
=\frac{2}{[K:\mathbb Q]}\log \operatorname{ht}_{\mathrm{std}}(X,M).
\]

The proposition \(\mathrm{LcvBasis}\) asserts the following. Call an \(\mathcal O_K\)-submodule \(\Lambda\le K^d\) an \(\mathcal O_K\)-lattice if it is finitely generated over \(\mathcal O_K\) and its \(K\)-span equals \(K^d\). Let \(K\) be a totally complex number field with a star-ring structure. For every \(d\in\mathbb N\), every family \(X=(X_v)\) of \(d\times d\) complex matrices at infinite places with \(\det X_v\neq 0\) for all \(v\), every \(\mathcal O_K\)-lattice \(\Lambda\le K^d\), and every \(K\)-linearly independent family \(e_1,\dots,e_d\in K^d\), if
\[
E=\sum_{i=1}^d \mathcal O_K e_i,
\]
then the set of height-one primes \(\mathfrak p\) for which
\[
\ell_{\mathfrak p}\,\operatorname{idx}_{\mathfrak p}(E,\Lambda)\neq 0
\]
is finite, and
\[
\operatorname{lcv}(X,\Lambda)
=
\frac{2}{[K:\mathbb Q]}
\sum_{v\mid\infty}\log \Re\det G_v(e)
+
2\sum_{\mathfrak p}\ell_{\mathfrak p}\operatorname{idx}_{\mathfrak p}(E,\Lambda),
\]
where the last sum is over height-one primes and is finite.

<!-- lean: Formalism.DivisionValues.LocalCovolumeBasis.mem_locP' -->
**Lemma 1 (Membership in a localization).** Let \(\mathfrak p\) be a prime ideal, let \(S\le W\) be an \(\mathcal O_K\)-submodule, and let \(x\in W\). Then \(x\in S_{\mathfrak p}\) if and only if there exists \(s\notin \mathfrak p\) such that \(s x\in S\).

*Proof.* This is exactly the defining equivalence for \(S_{\mathfrak p}\). \(\square\)

<!-- lean: Formalism.DivisionValues.LocalCovolumeBasis.len_zero_of_le -->
**Lemma 2 (Zero length from inclusion).** If \(P\le Q\) are submodules of \(W\), then
\[
\operatorname{length}_{\mathcal O_K}\!\left(P/(Q\cap P)\right)=0.
\]

*Proof.* Since \(P\le Q\), we have \(Q\cap P=P\). Hence the quotient \(P/(Q\cap P)\) is the zero module, so its length is \(0\). Equivalently, for \(x,y\in P\), the difference \(x-y\) lies in \(P\le Q\), so all classes in the quotient coincide. \(\square\)

<!-- lean: Formalism.DivisionValues.LocalCovolumeBasis.kill -->
**Lemma 3 (Annihilation of the generated quotient).** Let \(N\le W\), let \(a\in W\), and let \(\mathfrak p\) be an ideal such that
\[
r\in \mathfrak p \iff r a\in N
\]
for all \(r\in\mathcal O_K\). If \(s\in\mathfrak p\) and \(y\in N+\mathcal O_K a\), then \(s y\in N\).

*Proof.* Write \(y=n+c a\) with \(n\in N\) and \(c\in\mathcal O_K\). Then
\[
s y=s n+(s c)a.
\]
The first term lies in \(N\). Since \(s\in\mathfrak p\), also \(s c\in\mathfrak p\), so by the defining property of \(\mathfrak p\) we have \((s c)a\in N\). Hence \(s y\in N\). \(\square\)

<!-- lean: Formalism.DivisionValues.LocalCovolumeBasis.len_off -->
**Lemma 4 (Off-prime localization vanishes).** Let \(\mathfrak p\) be a maximal ideal satisfying
\[
r\in\mathfrak p \iff r a\in N
\]
for all \(r\in\mathcal O_K\). Let \(\mathfrak q\) be a proper prime ideal (\(\mathfrak q\neq\mathcal O_K\)) with \(\mathfrak q\neq\mathfrak p\). Put \(M=N+\mathcal O_K a\). Then
\[
\operatorname{length}_{\mathcal O_K}\!\left(M_{\mathfrak q}/(N_{\mathfrak q}\cap M_{\mathfrak q})\right)=0.
\]

*Proof.* Since \(\mathfrak p\) is maximal and \(\mathfrak q\) is proper with \(\mathfrak q\neq\mathfrak p\), we have \(\mathfrak p\not\subseteq\mathfrak q\). Choose \(s\in\mathfrak p\) with \(s\notin\mathfrak q\). Take \(x\in M_{\mathfrak q}\). By Lemma 1, there exists \(t\notin\mathfrak q\) with \(t x\in M\). Lemma 3 gives \(s(t x)\in N\). Since \(\mathfrak q\) is prime and \(s,t\notin\mathfrak q\), we have \(s t\notin\mathfrak q\). Thus \(x\in N_{\mathfrak q}\). Therefore \(M_{\mathfrak q}\le N_{\mathfrak q}\). The reverse inclusion follows from \(N\le M\), so \(M_{\mathfrak q}=N_{\mathfrak q}\), and the quotient has length \(0\). \(\square\)

<!-- lean: Formalism.DivisionValues.LocalCovolumeBasis.len_on -->
**Lemma 5 (On-prime localization has length one).** Let \(\mathfrak q\) be a maximal prime ideal satisfying
\[
r\in\mathfrak q \iff r a\in N
\]
for all \(r\in\mathcal O_K\). Put \(M=N+\mathcal O_K a\). Then
\[
\operatorname{length}_{\mathcal O_K}\!\left(M_{\mathfrak q}/(N_{\mathfrak q}\cap M_{\mathfrak q})\right)=1.
\]

*Proof.* Define
\[
\phi:\mathcal O_K\longrightarrow M_{\mathfrak q}/N_{\mathfrak q},\qquad
\phi(r)=r a \pmod{N_{\mathfrak q}}.
\]
This is well defined because \(a\in M_{\mathfrak q}\).

For surjectivity, take \(x\in M_{\mathfrak q}\). By Lemma 1, there exists \(t\notin\mathfrak q\) with \(t x\in M\). Write \(t x=n+c a\) with \(n\in N\) and \(c\in\mathcal O_K\). Since \(\mathfrak q\) is maximal and \(t\notin\mathfrak q\), there exist \(u\in\mathcal O_K\) and \(i\in\mathfrak q\) with \(u t+i=1\). Then
\[
t(u c a-x)=-(i c)a-n\in N,
\]
because \(i\in\mathfrak q\) and \(n\in N\). Hence \(u c a-x\in N_{\mathfrak q}\), so \(x\equiv u c a\pmod{N_{\mathfrak q}}\). Thus \(\phi\) is surjective.

For the kernel, \(r\in\ker\phi\) means \(r a\in N_{\mathfrak q}\). By Lemma 1, there exists \(t\notin\mathfrak q\) with \(t r a\in N\). Thus \(t r\in\mathfrak q\) by the defining property of \(\mathfrak q\). Since \(\mathfrak q\) is prime and \(t\notin\mathfrak q\), it follows that \(r\in\mathfrak q\). Conversely, if \(r\in\mathfrak q\), then \(r a\in N\subseteq N_{\mathfrak q}\). Therefore \(\ker\phi=\mathfrak q\). Consequently
\[
M_{\mathfrak q}/N_{\mathfrak q}\cong \mathcal O_K/\mathfrak q.
\]
Because \(\mathfrak q\) is maximal, \(\mathcal O_K/\mathfrak q\) is a field and hence a simple \(\mathcal O_K\)-module. Its length is \(1\). \(\square\)

<!-- lean: Formalism.DivisionValues.LocalCovolumeBasis.le_of_image -->
**Lemma 6 (Recovering an inclusion from equality of images).** Let \(A,N,M_1,M_2\le W\). Assume \(N\le M_2\) and \(M_1\le A\). Let \(\pi:A\to A/(N\cap A)\) be the quotient map. If
\[
\pi(A\cap M_1)=\pi(A\cap M_2),
\]
then \(M_1\le M_2\).

*Proof.* Take \(x\in M_1\). Since \(M_1\le A\), we have \(x\in A\). The class \(\pi(x)\) lies in \(\pi(A\cap M_1)\), hence in \(\pi(A\cap M_2)\). Thus there exists \(z\in A\cap M_2\) with \(\pi(z)=\pi(x)\). Therefore \(z-x\in N\cap A\). In particular \(z-x\in N\le M_2\), and \(z\in M_2\). Hence
\[
x=z-(z-x)\in M_2.
\]
Thus \(M_1\le M_2\). \(\square\)

<!-- lean: Formalism.DivisionValues.LocalCovolumeBasis.key -->
**Lemma 7 (Index factorization into local lengths).** Let \(A\) be an \(\mathcal O_K\)-submodule of \(W\), let \(N\le A\), and let \(n=[A:N]\) be the additive index of \(N\) in \(A\). If \(n\neq 0\), then:

1. for every height-one prime \(\mathfrak p\), the length of
\[
A_{\mathfrak p}/(N_{\mathfrak p}\cap A_{\mathfrak p})
\]
is finite;
2. the set of height-one primes \(\mathfrak p\) for which \(\operatorname{locLen}_{\mathfrak p}(A,N)\neq 0\) is finite;
3. 
\[
\log n
=
\sum_{\mathfrak p}\log N(\mathfrak p)\,\operatorname{locLen}_{\mathfrak p}(A,N),
\]
where the sum is over height-one primes and is finite.

*Proof.* We prove this by strong induction on \(n\). If \(N=A\), then \(n=1\), and \(\operatorname{locLen}_{\mathfrak p}(A,A)=0\) for every \(\mathfrak p\), so the assertions are immediate.

Assume \(N<A\). The set of submodules \(M\) with \(N<M\le A\) is finite because \(M\mapsto M/N\) injects into the finite set of submodules of \(A/N\), whose cardinality is \(n\); Lemma 6 supplies the injectivity. Choose a minimal such \(M_0\). Pick \(a\in M_0\setminus N\). By minimality,
\[
M_0=N+\mathcal O_K a.
\]
Let
\[
\mathfrak p=\{r\in\mathcal O_K: r a\in N\}.
\]
The map \(r\mapsto r a\pmod N\) gives an isomorphism
\[
M_0/N\cong \mathcal O_K/\mathfrak p.
\]
Since \(M_0/N\) is simple by minimality, \(\mathfrak p\) is maximal, and
\[
[M_0:N]=N(\mathfrak p).
\]
Write \(m=[A:M_0]\). Then
\[
n=N(\mathfrak p)m.
\]
Since \(\mathfrak p\) is proper, \(N(\mathfrak p)\ge 2\), so \(m<n\). By the induction hypothesis applied to \(M_0\le A\), the lengths for \(A_{\mathfrak q}/M_{0,\mathfrak q}\) are finite for all height-one primes \(\mathfrak q\), the support of \(\operatorname{locLen}_{\mathfrak q}(A,M_0)\) is finite, and
\[
\log m
=
\sum_{\mathfrak q}\log N(\mathfrak q)\,
\operatorname{locLen}_{\mathfrak q}(A,M_0).
\]
Lemma 5 gives \(\operatorname{locLen}_{\mathfrak p}(M_0,N)=1\). Lemma 4 gives \(\operatorname{locLen}_{\mathfrak q}(M_0,N)=0\) for every height-one prime \(\mathfrak q\neq\mathfrak p\). By additivity of length along \(N\le M_0\le A\),
\[
\operatorname{locLen}_{\mathfrak q}(A,N)
=
\operatorname{locLen}_{\mathfrak q}(A,M_0)
+
\operatorname{locLen}_{\mathfrak q}(M_0,N).
\]
Thus
\[
\operatorname{locLen}_{\mathfrak q}(A,N)
=
\operatorname{locLen}_{\mathfrak q}(A,M_0)
+
\begin{cases}
1,&\mathfrak q=\mathfrak p,\\
0,&\mathfrak q\neq\mathfrak p.
\end{cases}
\]
The finiteness assertion follows from the induction hypothesis together with the two local computations. The support is the induction support together with the single prime \(\mathfrak p\), hence finite. Finally,
\[
\log n
=
\log N(\mathfrak p)+\log m
=
\log N(\mathfrak p)
+
\sum_{\mathfrak q}\log N(\mathfrak q)\operatorname{locLen}_{\mathfrak q}(A,M_0)
=
\sum_{\mathfrak q}\log N(\mathfrak q)\operatorname{locLen}_{\mathfrak q}(A,N).
\]
This completes the induction. \(\square\)

<!-- lean: Formalism.DivisionValues.LocalCovolumeBasis.exists_int_mul -->
**Lemma 8 (Common integer multiple into a spanning submodule).** Let \(L\le K^d\) be an \(\mathcal O_K\)-submodule whose \(K\)-span is all of \(K^d\). For any family \(e_1,\dots,e_d\in K^d\), there exists a nonzero integer \(y\) such that
\[
y e_i\in L
\]
for every \(i\).

*Proof.* Since \(L\) spans \(K^d\) over \(K\), choose a \(K\)-basis \(f_1,\dots,f_d\) of \(K^d\) contained in \(L\). Write
\[
e_i=\sum_{j=1}^d c_{ij} f_j,\qquad c_{ij}\in K.
\]
There are finitely many coefficients \(c_{ij}\). By the standard common-integral-multiple property for a number field, there is a nonzero integer \(y\) such that every \(y c_{ij}\) is an algebraic integer, hence lies in \(\mathcal O_K\). Then
\[
y e_i=\sum_{j=1}^d (y c_{ij}) f_j
\]
is an \(\mathcal O_K\)-linear combination of elements of \(L\), so it lies in \(L\). \(\square\)

<!-- lean: Formalism.DivisionValues.covolume_via_basis -->
**Theorem 9 (Covolume formula via a basis).** The proposition \(\mathrm{LcvBasis}\) holds. Explicitly, let \(K\) be a totally complex number field with a star-ring structure, let \(d\in\mathbb N\), let \(X=(X_v)\) be \(d\times d\) complex matrices at the infinite places with \(\det X_v\neq 0\) for all \(v\), let \(\Lambda\le K^d\) be an \(\mathcal O_K\)-lattice, and let \(e_1,\dots,e_d\in K^d\) be \(K\)-linearly independent. Put
\[
E=\sum_{i=1}^d \mathcal O_K e_i.
\]
Then the set of height-one primes \(\mathfrak p\) for which
\[
\ell_{\mathfrak p}\operatorname{idx}_{\mathfrak p}(E,\Lambda)\neq 0
\]
is finite, and
\[
\operatorname{lcv}(X,\Lambda)
=
\frac{2}{[K:\mathbb Q]}
\sum_{v\mid\infty}\log \Re\det G_v(e)
+
2\sum_{\mathfrak p}\ell_{\mathfrak p}\operatorname{idx}_{\mathfrak p}(E,\Lambda),
\]
where the last sum is finite.

*Proof.* Since \(\Lambda\) is a lattice, it is finitely generated and spans \(K^d\) over \(K\). By Lemma 8, choose a nonzero integer \(y\) such that \(e'_i=y e_i\in\Lambda\) for all \(i\). The family \(e'=(e'_1,\dots,e'_d)\) is again \(K\)-linearly independent. Let
\[
E'=\sum_{i=1}^d \mathcal O_K e'_i.
\]
Then \(E'\le \Lambda\) and \(E'\le E\).

We use the height–Gram determinant relation. For the \(K\)-basis \(e\) of \(E\), it gives
\[
\operatorname{ht}(E)=\prod_{v\mid\infty}\Re\det G_v(e).
\]
For the \(K\)-basis \(e'\) of \(E'\), and for any finitely generated submodule \(M\) containing \(E'\) with \(\operatorname{rk}_K(M)=d\), it gives
\[
\operatorname{ht}(E')=[M:E']\,\operatorname{ht}(M).
\]
Applying this with \(M=\Lambda\) and \(M=E\), and writing
\[
r_\Lambda=[\Lambda:E'],\qquad r_E=[E:E'],
\]
we obtain
\[
\operatorname{ht}(E')=r_\Lambda\operatorname{ht}(\Lambda)
=r_E\operatorname{ht}(E).
\]
The indices are finite and nonzero because all three modules are full lattices. Taking logarithms,
\[
\log \operatorname{ht}(\Lambda)
=
\log \operatorname{ht}(E')-\log r_\Lambda
=
\log \operatorname{ht}(E)+\log r_E-\log r_\Lambda.
\]

Apply Lemma 7 to the pair \(E'\le \Lambda\) and to the pair \(E'\le E\). This gives finite local lengths, finite supports, and
\[
\log r_\Lambda
=
\sum_{\mathfrak p}\log N(\mathfrak p)\,
\operatorname{locLen}_{\mathfrak p}(\Lambda,E'),
\]
\[
\log r_E
=
\sum_{\mathfrak p}\log N(\mathfrak p)\,
\operatorname{locLen}_{\mathfrak p}(E,E').
\]
By additivity of local lengths along the common submodule \(E'\),
\[
\operatorname{idx}_{\mathfrak p}(E,\Lambda)
=
\operatorname{locLen}_{\mathfrak p}(E,E')
-
\operatorname{locLen}_{\mathfrak p}(\Lambda,E').
\]
Define
\[
f_E(\mathfrak p)=\log N(\mathfrak p)\operatorname{locLen}_{\mathfrak p}(E,E'),
\qquad
f_\Lambda(\mathfrak p)=\log N(\mathfrak p)\operatorname{locLen}_{\mathfrak p}(\Lambda,E').
\]
Both have finite support. The equality
\[
\ell_{\mathfrak p}\operatorname{idx}_{\mathfrak p}(E,\Lambda)
=
\frac{f_E(\mathfrak p)-f_\Lambda(\mathfrak p)}{[K:\mathbb Q]}
\]
shows that the support of \(\ell_{\mathfrak p}\operatorname{idx}_{\mathfrak p}(E,\Lambda)\) is finite.

Finally, substituting the logarithmic index formulas into the height relation gives
\[
\log \operatorname{ht}(\Lambda)
=
\sum_{v\mid\infty}\log\Re\det G_v(e)
+
\sum_{\mathfrak p}f_E(\mathfrak p)
-
\sum_{\mathfrak p}f_\Lambda(\mathfrak p).
\]
Multiplying by \(2/[K:\mathbb Q]\) and using
\[
\frac{2}{[K:\mathbb Q]}(f_E(\mathfrak p)-f_\Lambda(\mathfrak p))
=
2\ell_{\mathfrak p}\operatorname{idx}_{\mathfrak p}(E,\Lambda),
\]
we obtain
\[
\operatorname{lcv}(X,\Lambda)
=
\frac{2}{[K:\mathbb Q]}
\sum_{v\mid\infty}\log \Re\det G_v(e)
+
2\sum_{\mathfrak p}\ell_{\mathfrak p}\operatorname{idx}_{\mathfrak p}(E,\Lambda).
\]
This is exactly the asserted formula. \(\square\)
