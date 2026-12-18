---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/DiscreteSpanOfLinIndep.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes the place-lattice structure theorem for a number field \(K\) equipped with a star-ring structure. Given a finite-dimensional \(K\)-vector space \(V\) with a \(K\)-basis \(b\), and a family of invertible complex matrices \(X_v\) indexed by the infinite places \(v\) of \(K\), one forms a realization map \(\mathcal R_{b,X}\) from \(V\) into a real Euclidean space. The main theorem says that every finitely generated submodule \(L\) of \(V\) over the ring of integers \(\mathcal O_K\) is realized as a lattice: the realization is injective on \(L\), its image is discrete, the integer rank of the image is \([K:\mathbb Q]\) times the \(K\)-rank of \(L\), and the height \(\operatorname{ht}(b,X,L)\) is positive. The central ingredients are coordinate formulas for the realization, injectivity under invertible determinants, real linear independence of the family \(\omega_k\gamma b_i\), discreteness of integer spans of real linearly independent vectors, and clearing denominators in number fields.

Let \(K\) be a number field equipped with a star-ring structure, with ring of integers \(\mathcal O_K\). Let \(P\) be the set of infinite places of \(K\); for \(v\in P\) we write \(\sigma_v\colon K\to\mathbb C\) for the corresponding embedding. Let \(I\) be the finite index set of an integral basis \((\omega_k)_{k\in I}\) of \(\mathcal O_K\) over \(\mathbb Z\), so that \([K:\mathbb Q]=|I|\). For a finite-dimensional \(K\)-vector space \(V\) with basis \(b=(b_i)_{i\in\iota}\), define, for \(x\in V\) and \(v\in P\), the vector
\[
\operatorname{vec}_v(x)\in\mathbb C^\iota
\]
whose \(i\)-th coordinate is \(\sigma_v\) applied to the \(i\)-th coordinate of \(x\) in the basis \(b\). For a family of complex matrices \(X_v\in M_\iota(\mathbb C)\), define
\[
\operatorname{fcoord}_v(x)=X_v^{-1}\operatorname{vec}_v(x).
\]
The realization map
\[
\mathcal R_{b,X}\colon V\to \mathcal E
\]
lands in the real Euclidean space \(\mathcal E\) of real-valued functions on \(P\times\iota\times\{0,1\}\), with coordinates
\[
\mathcal R_{b,X}(x)(v,i,0)=\operatorname{Re}\operatorname{fcoord}_v(x)_i,\qquad
\mathcal R_{b,X}(x)(v,i,1)=\operatorname{Im}\operatorname{fcoord}_v(x)_i.
\]
For an additive map \(\Phi\colon V\to H\) into a real vector space \(H\), and an \(\mathcal O_K\)-submodule \(N\subseteq V\), write
\[
\operatorname{zl}_\Phi(N)=\Phi(N)
\]
viewed as a \(\mathbb Z\)-submodule of \(H\), and write \(\operatorname{rk}_\Phi(N)\) for its rank over \(\mathbb Z\). For an \(\mathcal O_K\)-submodule \(L\subseteq V\), its \(K\)-rank is
\[
\operatorname{rk}_K(L)=\dim_K(K L),
\]
where \(K L\) is the \(K\)-linear span of \(L\) in \(V\). A pair \((\Phi,L)\) is a lattice when \(\Phi\) is injective on \(L\) and \(\operatorname{zl}_\Phi(L)\) is discrete in \(H\). The height term is
\[
\operatorname{ht}(b,X,L)=2^{|P|\operatorname{rk}_K(L)}\,\lvert\operatorname{disc}K\rvert^{-\operatorname{rk}_K(L)/2}\,\operatorname{covol}\!\left(\operatorname{zl}_{\mathcal R_{b,X}}(L)\right),
\]
where \(\operatorname{disc}K\) is the discriminant of \(K\) and \(\operatorname{covol}\) is the Euclidean covolume of a discrete \(\mathbb Z\)-submodule (the square root of the Gram determinant of a \(\mathbb Z\)-basis, and \(0\) for non-discrete submodules).

<!-- lean: Formalism.HN.PlaceLattice.realize_apply0 -->
**Lemma 1 (Real coordinate formula).** Let \(K\) be a number field equipped with a star-ring structure, let \(V\) be a finite-dimensional \(K\)-vector space with basis \(b=(b_i)_{i\in\iota}\), and let \(X_v\) be complex matrices indexed by infinite places. For every \(x\in V\), \(v\in P\), and \(i\in\iota\), the \((v,i,0)\)-coordinate of \(\mathcal R_{b,X}(x)\) is \(\operatorname{Re}\operatorname{fcoord}_v(x)_i\).

This is immediate from the definition of the realization map as the real part of the complex coordinate vector.

<!-- lean: Formalism.HN.PlaceLattice.realize_apply1 -->
**Lemma 2 (Imaginary coordinate formula).** Let \(K\) be a number field equipped with a star-ring structure, let \(V\) be a finite-dimensional \(K\)-vector space with basis \(b=(b_i)_{i\in\iota}\), and let \(X_v\) be complex matrices indexed by infinite places. For every \(x\in V\), \(v\in P\), and \(i\in\iota\), the \((v,i,1)\)-coordinate of \(\mathcal R_{b,X}(x)\) is \(\operatorname{Im}\operatorname{fcoord}_v(x)_i\).

This is immediate from the definition of the realization map as the imaginary part of the complex coordinate vector.

<!-- lean: Formalism.HN.PlaceLattice.realize_injective -->
**Theorem 3 (Injectivity of the realization map).** Let \(K\) be a number field equipped with a star-ring structure, let \(V\) be a finite-dimensional \(K\)-vector space with basis \(b=(b_i)_{i\in\iota}\), and let \(X_v\) be complex matrices indexed by infinite places. Assume that \(\det X_v\neq 0\) for every infinite place \(v\). Then the realization map \(\mathcal R_{b,X}\colon V\to\mathcal E\) is injective.

Indeed, suppose \(\mathcal R_{b,X}(x)=0\). By Lemmas 1 and 2, every complex coordinate of \(\operatorname{fcoord}_v(x)\) is zero. Hence \(X_v^{-1}\operatorname{vec}_v(x)=0\). Since \(\det X_v\neq 0\), the matrix \(X_v\) is invertible, so multiplying by \(X_v\) gives \(\operatorname{vec}_v(x)=0\) for every \(v\). Write \(x=\sum_{i\in\iota} c_i(x)\,b_i\) for the coordinate representation of \(x\) in the basis \(b\), with coordinates \(c_i(x)\in K\). Choose an infinite place \(v\). Then for every \(i\in\iota\), \(\sigma_v(c_i(x))=\operatorname{vec}_v(x)_i=0\). Since the embedding \(\sigma_v\) is injective, each coordinate \(c_i(x)\) is zero, whence \(x=\sum_{i\in\iota} c_i(x)\,b_i=0\). Hence the additive map \(\mathcal R_{b,X}\) is injective.

<!-- lean: Formalism.HN.PlaceLattice.vecAt_smul_basis -->
**Lemma 4 (Coordinates of a scalar multiple of a basis vector).** Let \(K\) be a number field equipped with a star-ring structure, let \(V\) be a \(K\)-vector space with basis \(b=(b_i)_{i\in\iota}\), let \(v\) be an infinite place, let \(a\in K\), and let \(i\in\iota\). Then
\[
\operatorname{vec}_v(a b_i)=\operatorname{single}_i(\sigma_v(a)),
\]
the vector with \(\sigma_v(a)\) in the \(i\)-th coordinate and zero elsewhere.

The coordinates of \(a b_i\) in the basis \(b\) are \(a\) at the index \(i\) and \(0\) at all other indices. Applying the embedding \(\sigma_v\) gives the stated vector.

<!-- lean: Formalism.HN.PlaceLattice.sum_embedding_eq_zero -->
**Theorem 5 (Real linear independence of the integral basis under embeddings).** Let \(K\) be a number field equipped with a star-ring structure. Let \(s\colon I\to\mathbb R\) be a real-valued function on the integral basis index set. If for every infinite place \(v\) one has
\[
\sum_{k\in I} s_k\,\sigma_v(\omega_k)=0
\]
in \(\mathbb C\), then \(s=0\).

For any complex embedding \(\sigma\colon K\to\mathbb C\), the same sum with \(\sigma\) in place of \(\sigma_v\) is also zero: if \(\sigma=\sigma_v\) for an infinite place \(v\), this is the hypothesis; if \(\sigma\) is the conjugate embedding, take complex conjugates of the corresponding equation and use that all \(s_k\) are real. The linear independence of the canonical embedding lattice basis gives that the vectors \((\sigma(\omega_k))_\sigma\), over all complex embeddings \(\sigma\), are \(\mathbb C\)-linearly independent. Hence every coefficient \(s_k\) is zero.

<!-- lean: Formalism.HN.PlaceLattice.linIndep_real -->
**Theorem 6 (Real linear independence of the scaled integral family).** Let \(K\) be a number field equipped with a star-ring structure, let \(V\) be a finite-dimensional \(K\)-vector space with basis \(b=(b_i)_{i\in\iota}\), and let \(X_v\) be complex matrices indexed by infinite places. Assume \(\det X_v\neq 0\) for every infinite place \(v\). Let \(\gamma\in K\) be nonzero. Then the family
\[
\bigl(\mathcal R_{b,X}((\omega_k\gamma)b_i)\bigr)_{(k,i)\in I\times\iota}
\]
is linearly independent over \(\mathbb R\).

Suppose
\[
\sum_{k\in I}\sum_{j\in\iota}\tau_{k,j}\,\mathcal R_{b,X}((\omega_k\gamma)b_j)=0
\]
with real coefficients \(\tau_{k,j}\). Comparing real and imaginary coordinates using Lemmas 1 and 2 gives, for every \(v\) and every \(i\in\iota\),
\[
\sum_{k\in I}\sum_{j\in\iota}\tau_{k,j}\,\operatorname{fcoord}_v((\omega_k\gamma)b_j)_i=0
\]
as a complex equation. Multiplying by \(X_v\) and using \(\det X_v\neq 0\) yields
\[
\sum_{k\in I}\sum_{j\in\iota}\tau_{k,j}\,\operatorname{vec}_v((\omega_k\gamma)b_j)=0.
\]
By Lemma 4 with \(a=\omega_k\gamma\), the \(j\)-th coordinate of \(\operatorname{vec}_v((\omega_k\gamma)b_j)\) is \(\sigma_v(\omega_k)\sigma_v(\gamma)\), and all other coordinates vanish. Thus for each fixed \(i\in\iota\),
\[
\sigma_v(\gamma)\sum_{k\in I}\tau_{k,i}\sigma_v(\omega_k)=0.
\]
Since \(\gamma\neq 0\), the embedding \(\sigma_v(\gamma)\) is nonzero, so
\[
\sum_{k\in I}\tau_{k,i}\sigma_v(\omega_k)=0
\]
for every \(v\). Theorem 5 then gives \(\tau_{k,i}=0\) for all \(k\in I\) and \(i\in\iota\). Hence the family is real-linearly independent.

<!-- lean: Formalism.HN.PlaceLattice.discrete_span_of_linIndep -->
**Theorem 7 (Discreteness of integer spans).** Let \(H\) be a finite-dimensional real inner product space, let \(J\) be an index set, and let \(f\colon J\to H\) be a family linearly independent over \(\mathbb R\). Then the integer span
\[
\operatorname{span}_{\mathbb Z}\{f(j):j\in J\},
\]
with the subspace topology, is discrete in \(H\).

A linearly independent family in a finite-dimensional real vector space is finite. Extend the coordinate isomorphism on the real span of \(f\), sending \(f(j)\) to the standard basis vector \(e_j\), to a real-linear map \(\Psi\) on \(H\). Then \(\Psi\) maps the integer span of \(f\) into the standard integer lattice \(\mathbb Z^J\subseteq\mathbb R^J\), which is discrete. The restriction of \(\Psi\) to the integer span is continuous and injective: if two integer-span elements have the same image, their images in the coordinate basis agree, and injectivity of the coordinate map on the real span forces them to be equal. A continuous injection into a discrete space has discrete domain, so the integer span is discrete.

<!-- lean: Formalism.HN.PlaceLattice.zl_span_eq -->
**Theorem 8 (Image of an integer-ring span).** Let \(K\) be a number field, let \(V\) have compatible \(K\)-module and \(\mathcal O_K\)-module structures, let \(H\) be a finite-dimensional real inner product space, and let \(\Phi\colon V\to H\) be an additive map. For a finite family \(e\colon J\to V\),
\[
\operatorname{zl}_\Phi\bigl(\operatorname{span}_{\mathcal O_K}\{e_j:j\in J\}\bigr)
=
\operatorname{span}_{\mathbb Z}\bigl\{\Phi(\omega_k\cdot e_j):k\in I,\ j\in J\bigr\}.
\]

The ring \(\mathcal O_K\) is the \(\mathbb Z\)-span of the integral basis \(\omega_k\). Therefore the \(\mathcal O_K\)-span of the family \(e_j\) is exactly the \(\mathbb Z\)-span of all products \(\omega_k\cdot e_j\). Applying the additive map \(\Phi\) commutes with integer linear combinations, giving the stated equality of \(\mathbb Z\)-submodules.

<!-- lean: Formalism.HN.PlaceLattice.linIndep_int -->
**Theorem 9 (Integral linear independence).** In the setting of Theorem 8, assume additionally that \(\Phi\) is injective as an additive map and that \(e\colon J\to V\) is linearly independent over \(K\). Then the family
\[
\bigl(\Phi(\omega_k\cdot e_j)\bigr)_{(k,j)\in I\times J}
\]
is linearly independent over \(\mathbb Z\).

Suppose \(\sum_{k\in I}\sum_{j\in J}a_{k,j}\Phi(\omega_k\cdot e_j)=0\) with integers \(a_{k,j}\). Injectivity of \(\Phi\) gives
\[
\sum_{j\in J}\Bigl(\sum_{k\in I}a_{k,j}\omega_k\Bigr)e_j=0.
\]
The inner sums lie in \(\mathcal O_K\subseteq K\). Since the \(e_j\) are \(K\)-linearly independent, each inner sum is zero in \(K\). Because the \(\omega_k\) form a \(\mathbb Z\)-basis of \(\mathcal O_K\), all coefficients \(a_{k,j}\) vanish. Hence the image family is \(\mathbb Z\)-linearly independent.

<!-- lean: Formalism.HN.PlaceLattice.rk_span_eq -->
**Theorem 10 (Rank of an integer-ring span).** In the setting of Theorem 9, assume \(J\) is finite. Then
\[
\operatorname{rk}_\Phi\bigl(\operatorname{span}_{\mathcal O_K}\{e_j:j\in J\}\bigr)
=
[K:\mathbb Q]\,|J|.
\]

By Theorem 8, the image is the \(\mathbb Z\)-span of the vectors \(\Phi(\omega_k\cdot e_j)\). By Theorem 9 these vectors are \(\mathbb Z\)-linearly independent. Hence the rank of their span is the number of vectors, namely \(|I|\,|J|\). Since \(|I|=[K:\mathbb Q]\), the formula follows.

<!-- lean: Formalism.HN.PlaceLattice.exists_denom -->
**Theorem 11 (Clearing denominators).** Let \(K\) be a number field, and let \(e\colon J\to V\) be a finite family in a \(K\)-vector space equipped with a compatible \(\mathcal O_K\)-module structure. Let \(N\subseteq V\) be a finitely generated \(\mathcal O_K\)-submodule. Assume every element of \(N\) lies in the \(K\)-linear span of the family \(e(J)\). Then there exists a nonzero integer \(y\) such that
\[
N\subseteq \operatorname{span}_{\mathcal O_K}\bigl\{y^{-1}e_j:j\in J\bigr\},
\]
where \(y^{-1}\) is taken in \(K\).

Since \(N\) is finitely generated over \(\mathcal O_K\), choose finitely many generators \(x_1,\dots,x_m\) of \(N\). For each generator \(x_s\), the hypothesis gives coefficients \(\alpha_{s,j}\in K\), finitely many nonzero, such that
\[
x_s=\sum_j \alpha_{s,j}e_j.
\]
The set of all these coefficients is finite. Multiplying by a common nonzero integer clears denominators, so there is a nonzero integer \(y\) such that \(y\alpha_{s,j}\in\mathcal O_K\) for every \(s\) and \(j\). Then
\[
x_s=\sum_j (y\alpha_{s,j})\cdot (y^{-1}e_j),
\]
and each \(y\alpha_{s,j}\) lies in \(\mathcal O_K\). Hence every generator, and therefore all of \(N\), lies in the \(\mathcal O_K\)-span of the vectors \(y^{-1}e_j\).

<!-- lean: Formalism.HN.place_lattice_structure -->
**Theorem 12 (Place-lattice structure).** Let \(K\) be a number field with its star-ring structure. Let \(V\) be a finite-dimensional \(K\)-vector space that is also an \(\mathcal O_K\)-module, compatibly with the \(K\)-module structure. Let \(b=(b_i)_{i\in\iota}\) be a \(K\)-basis of \(V\), and let \(X_v\) be complex matrices indexed by infinite places, with \(\det X_v\neq 0\) for every \(v\). Then for every finitely generated \(\mathcal O_K\)-submodule \(L\subseteq V\), the following hold.

1. The realization map \(\mathcal R_{b,X}\) is injective on \(L\), and its image \(\operatorname{zl}_{\mathcal R_{b,X}}(L)\) is discrete in \(\mathcal E\). Thus \((\mathcal R_{b,X},L)\) is a lattice.
2. The integer rank of the image satisfies
\[
\operatorname{rk}_{\mathcal R_{b,X}}(L)
=
[K:\mathbb Q]\,\operatorname{rk}_K(L),
\]
where \(\operatorname{rk}_K(L)=\dim_K(KL)\) is the \(K\)-rank of \(L\).
3. The height \(\operatorname{ht}(b,X,L)\) is positive.

Injectivity on \(L\) follows immediately from Theorem 3. For discreteness, apply Theorem 11 with \(e=b\) and \(N=L\). Since \(b\) is a \(K\)-basis of \(V\), every element of \(L\) lies in the \(K\)-span of the basis, so the hypothesis of Theorem 11 is satisfied. We obtain a nonzero integer \(y\) such that
\[
L\subseteq S_y:=\operatorname{span}_{\mathcal O_K}\{y^{-1}b_i:i\in\iota\}.
\]
By Theorem 8,
\[
\operatorname{zl}_{\mathcal R_{b,X}}(S_y)
=
\operatorname{span}_{\mathbb Z}\bigl\{\mathcal R_{b,X}((\omega_k y^{-1})b_i):k\in I,\ i\in\iota\bigr\}.
\]
Theorem 6, applied with \(\gamma=y^{-1}\neq 0\), shows that the vectors on the right are linearly independent over \(\mathbb R\). Theorem 7 then shows that their integer span is discrete. Since \(L\subseteq S_y\), the image \(\operatorname{zl}_{\mathcal R_{b,X}}(L)\) is a subspace of the discrete space \(\operatorname{zl}_{\mathcal R_{b,X}}(S_y)\). The inclusion is continuous and injective, so \(\operatorname{zl}_{\mathcal R_{b,X}}(L)\) is discrete. This proves the lattice assertion.

For the rank equality, choose a \(K\)-basis \(t=(t_1,\dots,t_d)\) of the \(K\)-span \(KL\) with each \(t_s\in L\). Then \(\operatorname{rk}_K(L)=d\). Since \(L\) is an \(\mathcal O_K\)-submodule and \(t_s\in L\), the \(\mathcal O_K\)-span
\[
S_1:=\operatorname{span}_{\mathcal O_K}\{t_s:s=1,\dots,d\}
\]
is contained in \(L\). Apply Theorem 11 to the family \(t\) and the submodule \(L\). The hypothesis holds because \(L\subseteq KL\) and the \(t_s\) span \(KL\) over \(K\). Thus there is a nonzero integer \(z\) such that
\[
L\subseteq S_2:=\operatorname{span}_{\mathcal O_K}\{z^{-1}t_s:s=1,\dots,d\}.
\]
We therefore have \(S_1\subseteq L\subseteq S_2\). By Theorem 10, both \(\operatorname{rk}_{\mathcal R_{b,X}}(S_1)\) and \(\operatorname{rk}_{\mathcal R_{b,X}}(S_2)\) are equal to \([K:\mathbb Q]d\). The image of \(S_2\) is finitely generated over \(\mathbb Z\) by Theorem 8, so the images of \(S_1\) and \(L\) are finitely generated submodules. The integer rank is monotone under inclusions of finitely generated free abelian groups: from \(S_1\subseteq L\subseteq S_2\) we have
\[
\operatorname{zl}_{\mathcal R_{b,X}}(S_1)
\subseteq
\operatorname{zl}_{\mathcal R_{b,X}}(L)
\subseteq
\operatorname{zl}_{\mathcal R_{b,X}}(S_2),
\]
and hence
\[
[K:\mathbb Q]d
=
\operatorname{rk}_{\mathcal R_{b,X}}(S_1)
\le
\operatorname{rk}_{\mathcal R_{b,X}}(L)
\le
\operatorname{rk}_{\mathcal R_{b,X}}(S_2)
=
[K:\mathbb Q]d.
\]
Thus \(\operatorname{rk}_{\mathcal R_{b,X}}(L)=[K:\mathbb Q]\operatorname{rk}_K(L)\).

Finally, the image lattice \(\operatorname{zl}_{\mathcal R_{b,X}}(L)\) is discrete, so its covolume in its real span is positive. The discriminant of \(K\) is nonzero, so \(\lvert\operatorname{disc}K\rvert>0\). The height is a product of a positive power of \(2\), a positive real power of \(\lvert\operatorname{disc}K\rvert\), and the positive covolume. Therefore \(\operatorname{ht}(b,X,L)>0\). This completes the proof of the place-lattice structure theorem.
