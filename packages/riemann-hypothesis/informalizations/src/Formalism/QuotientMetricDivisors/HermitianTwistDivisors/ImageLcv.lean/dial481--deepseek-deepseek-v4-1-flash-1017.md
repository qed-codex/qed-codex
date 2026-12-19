---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/ImageLcv.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This development establishes the foundational invariance and additivity properties of localized submodules and lattice indices, together with the standard coordinate-lattice facts needed for height computations on totally complex number fields. The central idea is that localization and quotient length are invariant under linear automorphisms, so the local index \(\mathrm{lidx}\) is invariant under such automorphisms and additive for lattices over a Dedekind domain. From a global hypothesis, called \(\mathrm{LcvBasis}\), the development derives two consequences: an image law for the height functional \(\mathrm{lcv}\) under an invertible matrix, and an index formula expressing the change of \(\mathrm{lcv}\) between two lattices as a finite sum over finite primes.

We use \(\ell_{R}\) for the length of an \(R\)-module. For a commutative ring \(R\), an \(R\)-module \(W\), a prime ideal \(\mathfrak p\), and a submodule \(M\subseteq W\), define the localization at \(\mathfrak p\) by
\[
M_{\mathfrak p}
=
\{z\in W:\exists s\in R\setminus\mathfrak p,\; s z\in M\}.
\]
For submodules \(M,N\subseteq W\), set
\[
\mathrm{locLen}_{\mathfrak p}(M,N)
=
\Bigl(\ell_{R}\bigl(M_{\mathfrak p}/(M_{\mathfrak p}\cap N_{\mathfrak p})\bigr)\Bigr)_{\mathrm{fin}}\in\mathbb N,
\]
where \(m_{\mathrm{fin}}\) denotes the finite part of \(m\in\mathbb N_\infty\) (equal to \(m\) when \(m<\infty\) and \(0\) when \(m=\infty\)), and define the local index by
\[
\mathrm{lidx}_{\mathfrak p}(M,N)
=
\mathrm{locLen}_{\mathfrak p}(M,M\cap N)
-
\mathrm{locLen}_{\mathfrak p}(N,M\cap N)\in\mathbb Z.
\]

Let \(K\) be a number field equipped with a star-ring structure, with ring of integers \(\mathcal O_K\), degree \([K:\mathbb Q]\), and set \(\mathcal W_K\) of nonzero prime ideals, regarded as finite places. For \(w\in\mathcal W_K\), let \(N(w)\) be the absolute norm of \(w\) and set
\[
l_w=\frac{\log N(w)}{[K:\mathbb Q]}.
\]
For \(\mathcal O_K\)-submodules \(A,B\subseteq K^d\), write
\[
\mathrm{idx}_w(A,B)=\mathrm{lidx}_w(A,B).
\]
Let \(s_1,\ldots,s_d\) be the standard coordinate basis of \(K^d\), and let \(\beta=(s_1,\ldots,s_d)\). For an infinite place \(v\), let \(\sigma_v:K\to\mathbb C\) be the embedding. For \(x=\sum_i c_i s_i\in K^d\), set
\[
\mathrm{vec}_v(x)_i=\sigma_v(c_i).
\]
For a family \(X=(X_v)\) of \(d\times d\) complex matrices indexed by infinite places, define
\[
\mathrm{fcoord}_v(x)=X_v^{-1}\mathrm{vec}_v(x),
\]
and
\[
\langle x,y\rangle_{X,v}
=
\sum_{i=1}^d \overline{\mathrm{fcoord}_v(x)_i}\,\mathrm{fcoord}_v(y)_i.
\]
For a tuple \(a=(a_1,\ldots,a_m)\) in \(K^d\), the Gram matrix is
\[
\mathrm{gram}(X,v,a)_{ij}=\langle a_i,a_j\rangle_{X,v}.
\]
For \(\phi\in M_{d'\times d}(K)\) and an \(\mathcal O_K\)-submodule \(L\subseteq K^d\), define
\[
\mathrm{matLat}(\phi,L)=\{\phi x:x\in L\}\subseteq K^{d'}.
\]
For two families \(X_S,X_T\) of \(d\times d\) complex matrices, \(\phi\in M_d(K)\), and an infinite place \(v\), define
\[
\mathrm{detRatio}(X_S,X_T,\phi,v)
=
\frac{\Re\det \mathrm{gram}(X_T,v,(\phi s_1,\ldots,\phi s_d))}
{\Re\det \mathrm{gram}(X_S,v,(s_1,\ldots,s_d))}.
\]
Here \(\Re\) denotes the real part and \(\log\) is the natural logarithm.

Let \(n_\infty\) be the number of infinite places of \(K\), and let \(\mathrm{disc}(K)\) be the absolute discriminant. For a submodule \(L\subseteq K^d\), put \(\mathrm{rk}_K(L)=\dim_K(\mathrm{span}_K L)\). The realization \(\mathrm{realize}_{\beta,X}:K^d\to\mathbb R^{n_\infty d 2}\) is formed from the real and imaginary parts of all coordinates \(\mathrm{fcoord}_v(x)\), with the Euclidean norm. For an \(\mathcal O_K\)-submodule \(L\), let \(\mathrm{zl}_{\beta,X}(L)\) be its image under this realization, an additive subgroup of Euclidean space. Let \(\mathrm{covol}\) be the covolume when this subgroup is discrete, and \(0\) otherwise. Define
\[
\mathrm{ht}_{\beta,X}(L)
=
2^{n_\infty \mathrm{rk}_K(L)}
|\mathrm{disc}(K)|^{-\mathrm{rk}_K(L)/2}
\mathrm{covol}(\mathrm{zl}_{\beta,X}(L)),
\]
and
\[
\mathrm{lcv}(X,L)=\frac{2}{[K:\mathbb Q]}\log \mathrm{ht}_{\beta,X}(L).
\]

An \(\mathcal O_K\)-submodule of a \(K\)-vector space \(V\) is called a \(K\)-lattice if it is finitely generated over \(\mathcal O_K\) and spans \(V\) over \(K\) (and similarly, for a Dedekind domain \(S\) with fraction field \(F\), an \(S\)-submodule of an \(F\)-vector space \(V\) is called an \(F\)-lattice if it is finitely generated over \(S\) and spans \(V\) over \(F\)). The proposition \(\mathrm{LcvBasis}\) asserts that for every totally complex number field \(K\) equipped with a star-ring structure, every natural number \(d\), every family \(X=(X_v)\) of \(d\times d\) complex matrices indexed by the infinite places of \(K\) with \(\det X_v\neq 0\) for all infinite places \(v\), every \(K\)-lattice \(L\subseteq K^d\), and every \(K\)-linearly independent \(d\)-tuple \(e=(e_1,\ldots,e_d)\) in \(K^d\), if \(E_e=\mathrm{span}_{\mathcal O_K}\{e_1,\ldots,e_d\}\), then the set of finite primes \(w\) with \(l_w\,\mathrm{idx}_w(E_e,L)\neq 0\) is finite and
\[
\mathrm{lcv}(X,L)
=
\frac{2}{[K:\mathbb Q]}\sum_{v\mid\infty}\log \Re\det \mathrm{gram}(X,v,e)
+
2\sum_{w} l_w\,\mathrm{idx}_w(E_e,L).
\]
The proposition \(\mathrm{ImageLcv}\) asserts that for every totally complex number field \(K\) equipped with a star-ring structure, every natural number \(d\), every two families \(X_S,X_T\) of \(d\times d\) complex matrices indexed by the infinite places of \(K\) with nonzero determinants at all infinite places, every \(\phi\in M_d(K)\) with \(\det\phi\neq 0\), and every \(K\)-lattice \(L\subseteq K^d\),
\[
\mathrm{lcv}(X_T,\mathrm{matLat}(\phi,L))
=
\mathrm{lcv}(X_S,L)
+
\frac{2}{[K:\mathbb Q]}\sum_{v\mid\infty}
\log \mathrm{detRatio}(X_S,X_T,\phi,v).
\]
The proposition \(\mathrm{IdxLcv}\) asserts that for every totally complex number field \(K\) equipped with a star-ring structure, every natural number \(d\), every family \(X\) of \(d\times d\) complex matrices indexed by the infinite places of \(K\) with nonzero determinants at all infinite places, and every two \(K\)-lattices \(P,Q\subseteq K^d\), the set of finite primes \(w\) with \(l_w\,\mathrm{idx}_w(P,Q)\neq 0\) is finite and
\[
\mathrm{lcv}(X,Q)
=
\mathrm{lcv}(X,P)
+
2\sum_{w} l_w\,\mathrm{idx}_w(P,Q).
\]

<!-- lean: Formalism.DivisionValues.imageLcv_mem_locP -->
**Lemma 1 (Membership in a localized submodule).** Let \(R\) be a commutative ring, \(W\) an \(R\)-module, \(\mathfrak p\) a prime ideal of \(R\), \(M\subseteq W\) a submodule, and \(z\in W\). Then \(z\in M_{\mathfrak p}\) if and only if there exists \(s\in R\setminus\mathfrak p\) such that \(s z\in M\).

**Proof.** This is exactly the defining membership condition for \(M_{\mathfrak p}\). \(\square\)

<!-- lean: Formalism.DivisionValues.localization_map' -->
**Lemma 2 (Localization commutes with a linear automorphism).** Let \(R\) be a commutative ring, \(W\) an \(R\)-module, \(\mathfrak p\) a prime ideal of \(R\), \(f:W\to W\) an \(R\)-linear automorphism, and \(M\subseteq W\) a submodule. Then
\[
(f(M))_{\mathfrak p}=f(M_{\mathfrak p}).
\]

**Proof.** Let \(z\in W\). By Lemma 1, \(z\in(f(M))_{\mathfrak p}\) if and only if there exists \(s\in R\setminus\mathfrak p\) with \(s z\in f(M)\). Since \(f\) is bijective and \(R\)-linear, this is equivalent to \(s f^{-1}(z)\in M\), hence to \(f^{-1}(z)\in M_{\mathfrak p}\), and therefore to \(z\in f(M_{\mathfrak p})\). \(\square\)

<!-- lean: Formalism.DivisionValues.imageLcv_len_map -->
**Lemma 3 (Quotient length is invariant under a linear automorphism).** Let \(R\) be a commutative ring, \(W\) an \(R\)-module, \(f:W\to W\) an \(R\)-linear automorphism, and \(M,N\subseteq W\) submodules. Then
\[
\ell_{R}\bigl(f(M)/(f(M)\cap f(N))\bigr)
=
\ell_{R}\bigl(M/(M\cap N)\bigr).
\]

**Proof.** Because \(f\) is injective, \(f(M)\cap f(N)=f(M\cap N)\). The restriction of \(f\) gives an \(R\)-linear isomorphism
\[
M/(M\cap N)\longrightarrow f(M)/(f(M)\cap f(N)).
\]
Module length is invariant under linear isomorphism, so the two lengths are equal. \(\square\)

<!-- lean: Formalism.DivisionValues.imageLcv_lidx_map -->
**Lemma 4 (Local index is invariant under a linear automorphism).** Let \(R\) be a commutative ring, \(W\) an \(R\)-module, \(\mathfrak p\) a prime ideal of \(R\), \(f:W\to W\) an \(R\)-linear automorphism, and \(M,N\subseteq W\) submodules. Then
\[
\mathrm{lidx}_{\mathfrak p}(f(M),f(N))=\mathrm{lidx}_{\mathfrak p}(M,N).
\]

**Proof.** Since \(f\) is injective, \(f(M)\cap f(N)=f(M\cap N)\). By Lemma 2,
\[
(f(M))_{\mathfrak p}=f(M_{\mathfrak p}),
\qquad
(f(N))_{\mathfrak p}=f(N_{\mathfrak p}).
\]
For any submodules \(U,V\subseteq W\), Lemma 3 applied to the localized submodules \(U_{\mathfrak p}\) and \(V_{\mathfrak p}\) gives
\[
\mathrm{locLen}_{\mathfrak p}(f(U),f(V))
=
\mathrm{locLen}_{\mathfrak p}(U,V).
\]
Using this with \(U=M,V=M\cap N\) and with \(U=N,V=M\cap N\), together with \(f(M)\cap f(N)=f(M\cap N)\), we obtain
\[
\mathrm{lidx}_{\mathfrak p}(f(M),f(N))
=
\mathrm{locLen}_{\mathfrak p}(M,M\cap N)
-
\mathrm{locLen}_{\mathfrak p}(N,M\cap N)
=
\mathrm{lidx}_{\mathfrak p}(M,N).
\]
\(\square\)

<!-- lean: Formalism.DivisionValues.idxLcv_lidx_add -->
**Theorem 5 (Additivity of the local index for lattices).** Let \(S\) be a Dedekind domain with fraction field \(F\), let \(V\) be an \(F\)-vector space equipped with a compatible \(S\)-module structure, let \(\mathfrak q\) be a prime ideal of \(S\), and let \(A,B,C\subseteq V\) be \(F\)-lattices. Then
\[
\mathrm{lidx}_{\mathfrak q}(A,C)
=
\mathrm{lidx}_{\mathfrak q}(A,B)+\mathrm{lidx}_{\mathfrak q}(B,C).
\]

**Proof.** Let \(D=A\cap B\cap C\). By the defining properties of \(F\)-lattices, the localized quotients \(A_{\mathfrak q}/D_{\mathfrak q}\), \(B_{\mathfrak q}/D_{\mathfrak q}\), and \(C_{\mathfrak q}/D_{\mathfrak q}\) have finite length. For any two of the lattices \(A,B,C\), say \(U_1\) and \(U_2\), since \(D\subseteq U_1\cap U_2\), the exact sequence of localized modules gives
\[
\ell_S((U_1)_{\mathfrak q}/D_{\mathfrak q})
=
\ell_S((U_1)_{\mathfrak q}/(U_1\cap U_2)_{\mathfrak q})
+
\ell_S((U_1\cap U_2)_{\mathfrak q}/D_{\mathfrak q}),
\]
and similarly for \(U_2\). Subtracting the two equations, the common term \(\ell_S((U_1\cap U_2)_{\mathfrak q}/D_{\mathfrak q})\) cancels, and the definition of \(\mathrm{lidx}\) gives
\[
\mathrm{lidx}_{\mathfrak q}(U_1,U_2)
=
\ell_S((U_1)_{\mathfrak q}/D_{\mathfrak q})
-
\ell_S((U_2)_{\mathfrak q}/D_{\mathfrak q}).
\]
Applying this formula to \((A,C)\), \((A,B)\), and \((B,C)\) yields
\[
\mathrm{lidx}_{\mathfrak q}(A,C)
=
\ell_S(A_{\mathfrak q}/D_{\mathfrak q})
-
\ell_S(C_{\mathfrak q}/D_{\mathfrak q}),
\]
\[
\mathrm{lidx}_{\mathfrak q}(A,B)
=
\ell_S(A_{\mathfrak q}/D_{\mathfrak q})
-
\ell_S(B_{\mathfrak q}/D_{\mathfrak q}),
\]
\[
\mathrm{lidx}_{\mathfrak q}(B,C)
=
\ell_S(B_{\mathfrak q}/D_{\mathfrak q})
-
\ell_S(C_{\mathfrak q}/D_{\mathfrak q}).
\]
Adding the last two equations gives the first. \(\square\)

<!-- lean: Formalism.DivisionValues.imageLcv_std_eq -->
**Lemma 6 (Standard coordinate vectors form the standard basis).** Let \(K\) be a number field equipped with a star-ring structure, and let \(d\) be a natural number. The function sending \(i\) to the \(i\)-th standard coordinate vector \(s_i\) of \(K^d\) is the standard basis of \(K^d\).

**Proof.** By definition, the standard basis of \(K^d\) is precisely the family of coordinate vectors \(s_i\). \(\square\)

<!-- lean: Formalism.DivisionValues.imageLcv_std_li -->
**Lemma 7 (Standard coordinate vectors are linearly independent).** Let \(K\) be a number field equipped with a star-ring structure, and let \(d\) be a natural number. The vectors \(s_1,\ldots,s_d\) are linearly independent over \(K\).

**Proof.** By Lemma 6, they are the standard basis of \(K^d\), and every basis is linearly independent. \(\square\)

<!-- lean: Formalism.DivisionValues.imageLcv_std_lat -->
**Lemma 8 (The integer span of the standard basis is a lattice).** Let \(K\) be a number field equipped with a star-ring structure, and let \(d\) be a natural number. The \(\mathcal O_K\)-span of \(\{s_1,\ldots,s_d\}\) is a \(K\)-lattice.

**Proof.** This span is finitely generated because it is generated by the finite set \(\{s_1,\ldots,s_d\}\). Its \(K\)-span is all of \(K^d\) because \(s_1,\ldots,s_d\) form a \(K\)-basis by Lemma 6. Hence it is a \(K\)-lattice. \(\square\)

<!-- lean: Formalism.DivisionValues.imageLcv_gram_ne -->
**Theorem 9 (Nonvanishing of Gram determinants).** Let \(K\) be a totally complex number field equipped with a star-ring structure, let \(d\) be a natural number, let \(X=(X_v)\) be a family of \(d\times d\) complex matrices indexed by the infinite places of \(K\) such that \(\det X_v\neq 0\) for every \(v\), let \(a_1,\ldots,a_d\in K^d\) be \(K\)-linearly independent, and let \(v\) be an infinite place. Then
\[
\Re\det \mathrm{gram}(X,v,(a_1,\ldots,a_d))\neq 0.
\]

**Proof.** Since \(a_1,\ldots,a_d\) are \(d\) linearly independent vectors in \(K^d\), they form a \(K\)-basis. Thus \(E_a=\mathrm{span}_{\mathcal O_K}\{a_1,\ldots,a_d\}\) is a full lattice. The standard Gram-height identity expresses the product
\[
\prod_{v'\mid\infty}\Re\det \mathrm{gram}(X,v',(a_1,\ldots,a_d))
\]
as a positive multiple of the covolume of the full lattice \(E_a\) under the metric determined by \(X\). The multiplier \(2^{n_\infty d}|\mathrm{disc}(K)|^{-d/2}\) is positive, and because each \(X_{v'}\) is invertible, the realization of \(E_a\) is a discrete full lattice with positive covolume (so \(\mathrm{ht}_{\beta,X}(E_a)>0\)). Hence the product is nonzero. Therefore every factor in this product is nonzero; in particular, the factor at the given place \(v\) is nonzero. \(\square\)

<!-- lean: Formalism.DivisionValues.imageLcv_of -->
**Theorem 10 (The basis hypothesis implies the image law for the height).** If \(\mathrm{LcvBasis}\) holds, then \(\mathrm{ImageLcv}\) holds.

**Proof.** Assume \(\mathrm{LcvBasis}\). Let \(K\) be a totally complex number field equipped with a star-ring structure, let \(X_S,X_T\) be families of \(d\times d\) complex matrices with nonzero determinants at all infinite places, let \(\phi\in M_d(K)\) satisfy \(\det\phi\neq 0\), and let \(L\subseteq K^d\) be a \(K\)-lattice. Since \(\phi\) is invertible, the map \(f_\phi:K^d\to K^d\), \(x\mapsto \phi x\), is an \(\mathcal O_K\)-linear automorphism. For every submodule \(M\), one has \(\mathrm{matLat}(\phi,M)=f_\phi(M)\).

Let \(E_{\mathrm{std}}=\mathrm{span}_{\mathcal O_K}\{s_1,\ldots,s_d\}\). The vectors \(s_i\) are \(K\)-linearly independent by Lemma 7, and \(E_{\mathrm{std}}\) is a lattice by Lemma 8. The vectors \(e^\phi_i=\phi s_i\) are also \(K\)-linearly independent because \(\phi\) is invertible. The image \(f_\phi(L)=\mathrm{matLat}(\phi,L)\) is a lattice: it is finitely generated as the image of a finitely generated module, and its \(K\)-span is all of \(K^d\) because \(f_\phi\) is an automorphism.

Apply \(\mathrm{LcvBasis}\) to \(X_T\), the lattice \(f_\phi(L)\), and the tuple \((e^\phi_1,\ldots,e^\phi_d)\). This gives a finite-support identity for \(\mathrm{lcv}(X_T,f_\phi(L))\), whose finite-prime term is
\[
2\sum_w l_w\,\mathrm{idx}_w(\mathrm{span}_{\mathcal O_K}\{e^\phi_1,\ldots,e^\phi_d\},f_\phi(L)).
\]
Apply \(\mathrm{LcvBasis}\) to \(X_S\), the lattice \(L\), and the tuple \((s_1,\ldots,s_d)\). This gives a finite-support identity for \(\mathrm{lcv}(X_S,L)\), whose finite-prime term is
\[
2\sum_w l_w\,\mathrm{idx}_w(E_{\mathrm{std}},L).
\]
Since \(e^\phi_i=\phi s_i\), we have \(\mathrm{span}_{\mathcal O_K}\{e^\phi_1,\ldots,e^\phi_d\}=f_\phi(E_{\mathrm{std}})\). For every finite prime \(w\), Lemma 4 applied to the automorphism \(f_\phi\) and the pair \(E_{\mathrm{std}},L\) gives
\[
\mathrm{idx}_w(\mathrm{span}_{\mathcal O_K}\{e^\phi_1,\ldots,e^\phi_d\},f_\phi(L))
=
\mathrm{idx}_w(f_\phi(E_{\mathrm{std}}),f_\phi(L))
=
\mathrm{idx}_w(E_{\mathrm{std}},L).
\]
Hence the finite-prime sums in the two identities are equal.

Subtracting the identity for \(X_S,L\) from the identity for \(X_T,f_\phi(L)\), the finite-prime terms cancel. For each infinite place \(v\), Theorem 9 shows that both determinants
\[
\Re\det \mathrm{gram}(X_T,v,(e^\phi_1,\ldots,e^\phi_d))
\quad\text{and}\quad
\Re\det \mathrm{gram}(X_S,v,(s_1,\ldots,s_d))
\]
are nonzero. Therefore
\[
\log\Re\det \mathrm{gram}(X_T,v,(e^\phi_1,\ldots,e^\phi_d))
-
\log\Re\det \mathrm{gram}(X_S,v,(s_1,\ldots,s_d))
=
\log \mathrm{detRatio}(X_S,X_T,\phi,v).
\]
Summing over all infinite places and using the definition of \(\mathrm{lcv}\) yields
\[
\mathrm{lcv}(X_T,\mathrm{matLat}(\phi,L))
=
\mathrm{lcv}(X_S,L)
+
\frac{2}{[K:\mathbb Q]}\sum_{v\mid\infty}
\log \mathrm{detRatio}(X_S,X_T,\phi,v).
\]
This is exactly \(\mathrm{ImageLcv}\). \(\square\)

<!-- lean: Formalism.DivisionValues.idxLcv_of -->
**Theorem 11 (The basis hypothesis implies the index formula for the height).** If \(\mathrm{LcvBasis}\) holds, then \(\mathrm{IdxLcv}\) holds.

**Proof.** Assume \(\mathrm{LcvBasis}\). Let \(K\) be a totally complex number field equipped with a star-ring structure, let \(X\) be a family of \(d\times d\) complex matrices with nonzero determinants at all infinite places, and let \(P,Q\subseteq K^d\) be \(K\)-lattices. Let \(E_{\mathrm{std}}=\mathrm{span}_{\mathcal O_K}\{s_1,\ldots,s_d\}\). By Lemma 7 the \(s_i\) are \(K\)-linearly independent, and by Lemma 8 the module \(E_{\mathrm{std}}\) is a lattice.

Apply \(\mathrm{LcvBasis}\) to \(X\), the lattice \(P\), and the tuple \((s_1,\ldots,s_d)\). This gives a finite-support identity
\[
\mathrm{lcv}(X,P)
=
C
+
2\sum_w l_w\,\mathrm{idx}_w(E_{\mathrm{std}},P),
\]
where
\[
C=\frac{2}{[K:\mathbb Q]}\sum_{v\mid\infty}
\log\Re\det \mathrm{gram}(X,v,(s_1,\ldots,s_d)).
\]
Apply \(\mathrm{LcvBasis}\) to \(X\), the lattice \(Q\), and the same tuple \((s_1,\ldots,s_d)\). This gives a finite-support identity
\[
\mathrm{lcv}(X,Q)
=
C
+
2\sum_w l_w\,\mathrm{idx}_w(E_{\mathrm{std}},Q).
\]
For every finite prime \(w\), Theorem 5 applied to the lattices \(E_{\mathrm{std}},P,Q\) gives
\[
\mathrm{idx}_w(E_{\mathrm{std}},Q)
=
\mathrm{idx}_w(E_{\mathrm{std}},P)+\mathrm{idx}_w(P,Q).
\]
The support of \(w\mapsto l_w\,\mathrm{idx}_w(P,Q)\) is finite because it is contained in the union of the finite supports of \(w\mapsto l_w\,\mathrm{idx}_w(E_{\mathrm{std}},Q)\) and \(w\mapsto l_w\,\mathrm{idx}_w(E_{\mathrm{std}},P)\). Summing the additivity relation over finite primes and substituting into the identity for \(\mathrm{lcv}(X,Q)\) yields
\[
\mathrm{lcv}(X,Q)
=
C
+
2\sum_w l_w\,\mathrm{idx}_w(E_{\mathrm{std}},P)
+
2\sum_w l_w\,\mathrm{idx}_w(P,Q)
=
\mathrm{lcv}(X,P)
+
2\sum_w l_w\,\mathrm{idx}_w(P,Q).
\]
This is exactly \(\mathrm{IdxLcv}\). \(\square\)
