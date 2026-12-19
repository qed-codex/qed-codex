---
module: "src/Formalism/LocalRingCardinality/SpanPowerMembership/Spaces.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module constructs explicit diagonal Hermitian forms over number fields, their standard lattices, standard Hermitian spaces, positive and Lorentz signature examples, extension-by-zero isometric embeddings, and finally a full example of the ambient “space package” used in the development. The central objects are the diagonal forms \(B_{n,\nu}\), the standard lattices \(L_n\), and the Hermitian space data built from them. The main results are that these forms are Hermitian and nondegenerate, that the standard lattice is a lattice and is unimodular when the involution preserves integrality, that the positive standard spaces satisfy signature \((n,0)\), that the Lorentz space satisfies signature \((8,1)\), and that the assembled example realizes the required graded isometry and signature data.

Throughout, \(E\) is a number field with an involution \(x\mapsto x^\star\), and \(\mathcal O_E\) is its ring of integers. For a Boolean \(b\), we write \(\varepsilon_R(b)\in R\) for the element \(1\) if \(b\) is false and \(-1\) if \(b\) is true, in a ring \(R\). We write \(e_i(c)\) for the vector with entry \(c\) in coordinate \(i\) and \(0\) elsewhere, and \(e_i=e_i(1)\). For a finite index set, \(D(d)\) denotes the diagonal matrix with entries \(d_i\).

<!-- lean: Formalism.BasicNotions.Examples₂.sgn -->
**Definition (Sign of a Boolean).** For a Boolean \(b\) and a ring \(R\), define \(\varepsilon_R(b)\in R\) to be \(1\) if \(b\) is false and \(-1\) if \(b\) is true.

<!-- lean: Formalism.BasicNotions.Examples₂.star_sgn -->
**Lemma (The sign is self-adjoint).** Let \(E\) be a number field with involution. For every Boolean \(b\),
\[
\varepsilon_E(b)^\star=\varepsilon_E(b).
\]
Indeed, the two cases are \(1^\star=1\) and \((-1)^\star=-1\).

<!-- lean: Formalism.BasicNotions.Examples₂.sgn_mul_self -->
**Lemma (The sign is a square root of unity).** In any ring \(R\), for every Boolean \(b\),
\[
\varepsilon_R(b)^2=1.
\]
This follows by checking the two Boolean cases.

<!-- lean: Formalism.BasicNotions.Examples₂.sgn_ne_zero -->
**Lemma (The sign is nonzero).** In any nontrivial ring \(R\), for every Boolean \(b\),
\[
\varepsilon_R(b)\neq 0.
\]
Again check the two cases; nontriviality excludes both \(1=0\) and \(-1=0\).

<!-- lean: Formalism.BasicNotions.Examples₂.map_sgn -->
**Lemma (Ring homomorphisms preserve signs).** If \(\varphi:R\to S\) is a ring homomorphism, then for every Boolean \(b\),
\[
\varphi(\varepsilon_R(b))=\varepsilon_S(b).
\]
This follows because ring homomorphisms preserve \(1\) and \(-1\).

<!-- lean: Formalism.BasicNotions.Examples₂.diagForm -->
**Definition (Diagonal Hermitian form).** Let \(n\ge 0\) and let \(\nu:\{0,\dots,n-1\}\to\{\text{false},\text{true}\}\) be a sign vector. Define
\[
B_{n,\nu}(x,y)=\sum_{i=0}^{n-1} x_i^\star\,\varepsilon_E(\nu(i))\,y_i
\]
for \(x,y\in E^n\). This is conjugate-linear in \(x\), linear in \(y\), and Hermitian.

<!-- lean: Formalism.BasicNotions.Examples₂.diagForm_apply -->
**Lemma (Evaluation formula for the diagonal form).** For \(x,y\in E^n\),
\[
B_{n,\nu}(x,y)=\sum_{i=0}^{n-1} x_i^\star\,\varepsilon_E(\nu(i))\,y_i.
\]
This is the defining formula.

<!-- lean: Formalism.BasicNotions.Examples₂.diagForm_single -->
**Lemma (Values on standard basis vectors).** For \(i,j\in\{0,\dots,n-1\}\),
\[
B_{n,\nu}(e_i,e_j)=
\begin{cases}
\varepsilon_E(\nu(i)),& i=j,\\
0,& i\neq j.
\end{cases}
\]
The sum defining \(B_{n,\nu}\) reduces to the single term \(i=j\).

<!-- lean: Formalism.BasicNotions.Examples₂.diagForm_isSymm -->
**Lemma (The diagonal form is Hermitian).** For all \(x,y\in E^n\),
\[
B_{n,\nu}(x,y)=B_{n,\nu}(y,x)^\star.
\]
Expanding both sides uses \(x^{\star\star}=x\), \(\varepsilon_E(\nu(i))^\star=\varepsilon_E(\nu(i))\), and commutativity of \(E\).

<!-- lean: Formalism.BasicNotions.Examples₂.diagForm_nondeg -->
**Lemma (The diagonal form is nondegenerate).** If \(B_{n,\nu}(x,y)=0\) for all \(y\), then \(x=0\). If \(B_{n,\nu}(x,y)=0\) for all \(x\), then \(y=0\). Testing against the standard basis vectors gives \(x_i^\star\varepsilon_E(\nu(i))=0\), respectively \(\varepsilon_E(\nu(i))y_i=0\), and the sign is nonzero.

<!-- lean: Formalism.BasicNotions.Examples₂.stdLat -->
**Definition (Standard lattice).** For \(n\ge 0\), define
\[
L_n=\sum_{i=0}^{n-1}\mathcal O_E\,e_i\subseteq E^n.
\]
This is the \(\mathcal O_E\)-span of the standard basis.

<!-- lean: Formalism.BasicNotions.Examples₂.stdLat_isLattice -->
**Lemma (The standard lattice is a lattice).** The submodule \(L_n\) is finitely generated over \(\mathcal O_E\) and spans \(E^n\) over \(E\). Finite generation comes from the finite standard basis, and spanning follows because the standard basis is an \(E\)-basis.

<!-- lean: Formalism.BasicNotions.Examples₂.star_isIntegral -->
**Lemma (The involution preserves integrality).** If \(x\in E\) is integral over \(\mathbb Z\), then \(x^\star\) is integral over \(\mathbb Z\). Indeed, the involution is a \(\mathbb Z\)-algebra endomorphism, so it sends integral elements to integral elements.

<!-- lean: Formalism.BasicNotions.Examples₂.star_integral -->
**Lemma (The involution maps the ring of integers into itself).** Assume that \(x^\star\) is integral over \(\mathbb Z\) for every integral \(x\in E\). Then for every \(s\in\mathcal O_E\),
\[
s^\star\in \operatorname{im}(\mathcal O_E\to E).
\]
Here \(s\) is viewed in \(E\) through the canonical embedding. Since \(s\) is integral over \(\mathbb Z\), the hypothesis makes \(s^\star\) integral over \(\mathbb Z\); since \(\mathcal O_E\) is the integral closure of \(\mathbb Z\) in \(E\), \(s^\star\) lies in its image.

<!-- lean: Formalism.BasicNotions.Examples₂.stdLat_unimod -->
**Lemma (The standard lattice is unimodular for every diagonal form).** Assume that the involution preserves integrality. For every \(n\) and every sign vector \(\nu\), the lattice \(L_n\) is unimodular for \(B_{n,\nu}\), i.e. its dual lattice equals itself. The hypothesis is used exactly to ensure that the involution of an integral element remains integral, so the dual basis computation stays inside \(\mathcal O_E\). The diagonal sign matrix is invertible over \(\mathcal O_E\) with inverse itself.

We now record the Hermitian-space terminology used below. A Hermitian space datum \(S\) over \(E\) consists of a finite-dimensional \(E\)-vector space \(V_S\), a Hermitian form \(B_S\), a chosen \(E\)-basis called its frame, a rank \(r_S\), a signature function \(s_S\) on embeddings \(E\to\mathbb C\), and a lattice \(L_S\subseteq V_S\) which is finitely generated over \(\mathcal O_E\), spans \(V_S\) over \(E\), and is unimodular for \(B_S\). The Gram matrix \(G_S\) is the matrix of \(B_S\) in the chosen frame. The signature condition means that for every embedding \(\iota:E\to\mathbb C\), the complex matrix \(\iota(G_S)\) has signature \(s_S(\iota)\). A complex matrix \(J\) has signature \((p,q)\) if there are an index reindexing and an invertible matrix \(P\) such that
\[
P^*\,\operatorname{reindex}(J)\,P=G_{p,q},
\]
where \(P^*\) is the conjugate transpose and \(G_{p,q}\) is the diagonal matrix with \(p\) entries \(1\) and \(q\) entries \(-1\).

<!-- lean: Formalism.BasicNotions.Examples₂.stdSpace -->
**Definition (Standard Hermitian space).** Assume the involution preserves integrality. Given a natural number \(n\), a sign vector \(\nu\), and natural numbers \(p,q\), let \(S_{\mathrm{std}}(n,\nu;p,q)\) be the Hermitian space datum with underlying space \(E^n\), form \(B_{n,\nu}\), standard frame, rank \(n\), constant signature function \((p,q)\), and lattice \(L_n\). It is a valid datum by the Hermitian, nondegeneracy, lattice, and unimodularity results above.

<!-- lean: Formalism.BasicNotions.Examples₂.stdSpace_gram_apply -->
**Lemma (Gram matrix of the standard space).** The Gram matrix of \(S_{\mathrm{std}}(n,\nu;p,q)\) in the standard frame is
\[
(G_S)_{ij}=
\begin{cases}
\varepsilon_E(\nu(i)),& i=j,\\
0,& i\neq j.
\end{cases}
\]
This is the basis-vector evaluation formula for \(B_{n,\nu}\).

<!-- lean: Formalism.BasicNotions.Examples₂.posSpace -->
**Definition (Positive standard space).** Let \(\mathbf 0\) denote the constant false sign vector. Define
\[
S_{\mathrm{pos}}(n)=S_{\mathrm{std}}(n,\mathbf 0;n,0).
\]
Its Gram matrix in the standard frame is the identity matrix.

<!-- lean: Formalism.BasicNotions.Examples₂.posSpace_sigOK -->
**Lemma (Positive standard spaces satisfy the signature condition).** For every \(n\), the space \(S_{\mathrm{pos}}(n)\) satisfies the signature condition with signature \((n,0)\). Under any embedding \(E\to\mathbb C\), its Gram matrix becomes the identity \(I_n\), which has signature \((n,0)\) by taking the identity reindexing and \(P=1\).

<!-- lean: Formalism.BasicNotions.Examples₂.negLast -->
**Definition (Last-sign vector).** Define \(\nu_{\mathrm{last}}:\{0,\dots,8\}\to\{\text{false},\text{true}\}\) by setting \(\nu_{\mathrm{last}}(8)\) true and \(\nu_{\mathrm{last}}(i)\) false for \(i<8\).

<!-- lean: Formalism.BasicNotions.Examples₂.negLast_castAdd -->
**Lemma (The first eight signs are positive).** For every \(i\in\{0,\dots,7\}\), viewed in \(\{0,\dots,8\}\), one has \(\nu_{\mathrm{last}}(i)=\text{false}\). This follows because \(i<8\).

<!-- lean: Formalism.BasicNotions.Examples₂.castAdd_ne_natAdd' -->
**Lemma (The first eight indices are distinct from the last index).** For \(i\in\{0,\dots,7\}\) and the unique \(j\in\{0\}\), the index \(i\) viewed in \(\{0,\dots,8\}\) is not equal to the index \(8+j\). Comparing natural-number values gives \(i\neq 8\).

<!-- lean: Formalism.BasicNotions.Examples₂.negLast_natAdd -->
**Lemma (The last sign is negative).** For the unique \(j\in\{0\}\), the index \(8+j\) is \(8\), and \(\nu_{\mathrm{last}}(8)=\text{true}\). Hence \(\nu_{\mathrm{last}}(8+j)=\text{true}\).

<!-- lean: Formalism.BasicNotions.Examples₂.lorentzDiagonal_hasSignature -->
**Lemma (The Lorentz diagonal has signature \((8,1)\)).** The complex diagonal matrix
\[
M_{\mathrm{Lor}}=\operatorname{diag}\bigl(\varepsilon_{\mathbb C}(\nu_{\mathrm{last}}(0)),\dots,\varepsilon_{\mathbb C}(\nu_{\mathrm{last}}(8))\bigr)
\]
has signature \((8,1)\). Reindex \(\{0,\dots,8\}\) as the disjoint union of the first eight indices and the last index; the first eight diagonal entries are \(1\), the last is \(-1\). Taking \(P=1\) gives \(G_{8,1}\). The disjointness of the first eight and last indices ensures that the off-diagonal blocks of the reindexed diagonal matrix vanish.

<!-- lean: Formalism.BasicNotions.Examples₂.lorentzSpace -->
**Definition (Lorentz space).** Define
\[
S_{\mathrm{Lor}}=S_{\mathrm{std}}(9,\nu_{\mathrm{last}};8,1).
\]
Its form is \(B_{9,\nu_{\mathrm{last}}}\), with standard frame and lattice \(L_9\).

<!-- lean: Formalism.BasicNotions.Examples₂.lorentzSpace_signature_ok -->
**Lemma (Lorentz space satisfies the signature condition).** The space \(S_{\mathrm{Lor}}\) satisfies the signature condition. Under any embedding \(E\to\mathbb C\), its Gram matrix becomes the Lorentz diagonal above, which has signature \((8,1)\).

<!-- lean: Formalism.BasicNotions.Examples₂.diagForm_single_left -->
**Lemma (Pairing with a basis vector on the left).** For \(j\in\{0,\dots,n-1\}\), \(b\in E\), and \(x\in E^n\),
\[
B_{n,\nu}(e_j(b),x)=b^\star\,\varepsilon_E(\nu(j))\,x_j.
\]
Only the \(j\)-th summand survives.

<!-- lean: Formalism.BasicNotions.Examples₂.diagForm_single_right -->
**Lemma (Pairing with a basis vector on the right).** For \(x\in E^n\), \(j\in\{0,\dots,n-1\}\), and \(b\in E\),
\[
B_{n,\nu}(x,e_j(b))=x_j^\star\,\varepsilon_E(\nu(j))\,b.
\]
Again only the \(j\)-th summand survives.

<!-- lean: Formalism.BasicNotions.Examples₂.extZero -->
**Definition (Extension by zero).** For \(n\ge 0\), define the \(E\)-linear map
\[
Z_n:E^n\longrightarrow E^{n+1}
\]
by \((Z_n x)_i=x_i\) for \(0\le i<n\), and \((Z_n x)_n=0\).

<!-- lean: Formalism.BasicNotions.Examples₂.extZero_castSucc -->
**Lemma (Extension by zero on the first \(n\) coordinates).** For \(i\in\{0,\dots,n-1\}\),
\[
(Z_n x)_i=x_i.
\]
This is the defining formula.

<!-- lean: Formalism.BasicNotions.Examples₂.extZero_last -->
**Lemma (Extension by zero in the last coordinate).** For every \(x\in E^n\),
\[
(Z_n x)_n=0.
\]
This is the defining formula.

<!-- lean: Formalism.BasicNotions.Examples₂.extZero_isom -->
**Lemma (Extension by zero is an isometric embedding).** Let \(\nu:\{0,\dots,n-1\}\to\{\text{false},\text{true}\}\) and let \(\nu':\{0,\dots,n\}\to\{\text{false},\text{true}\}\) satisfy \(\nu'(i)=\nu(i)\) for \(i<n\). Then for all \(x,y\in E^n\),
\[
B_{n+1,\nu'}(Z_n x,Z_n y)=B_{n,\nu}(x,y).
\]
Splitting the sum over \(\{0,\dots,n\}\) into the first \(n\) terms and the last term, the last term vanishes because \((Z_n x)_n=(Z_n y)_n=0\), and the first \(n\) terms agree by the hypothesis on \(\nu'\).

The rank datum \(\mathcal R_0\) has parameters \(k=8\), \(m=2\), and \(t=15\), built from the cyclic frame of exponent \(e=2\) (and order \(2^2=4\)). Its derived quantities are
\[
r_0=9,\qquad m_0=2,\qquad r_{S,0}=0,\qquad N_0(j)=8+16j,
\]
\[
\operatorname{rankY}_0(j)=9+15j,\qquad n_{V,0}=24.
\]
Its signature function is
\[
\operatorname{sigYD}_{\mathcal R_0}(j)
=\left(\operatorname{rankY}_0(j)-\left\lfloor\frac{\max(2-j,0)}{2}\right\rfloor,\left\lfloor\frac{\max(2-j,0)}{2}\right\rfloor\right)
\]
(using truncated natural-number subtraction; for \(j\le 2\), \(\max(2-j,0)=2-j\)).

<!-- lean: Formalism.BasicNotions.Examples₂.toyX -->
**Definition (Toy spaces \(X_j\)).** For \(j\ge 0\), define
\[
X_j=S_{\mathrm{pos}}(N_0(j))=S_{\mathrm{pos}}(8+16j).
\]
Thus \(X_j\) has rank \(8+16j\) and signature \((8+16j,0)\).

<!-- lean: Formalism.BasicNotions.Examples₂.exampleTargetSpace -->
**Definition (Target spaces \(Y_j\)).** Define
\[
Y_0=S_{\mathrm{Lor}},
\]
and for \(j\ge 1\),
\[
Y_j=S_{\mathrm{pos}}(\operatorname{rankY}_0(j))=S_{\mathrm{pos}}(9+15j).
\]
Thus \(Y_1\) has rank \(24\) and \(Y_2\) has rank \(39\).

<!-- lean: Formalism.BasicNotions.Examples₂.toyW -->
**Definition (Auxiliary spaces \(W_j\)).** Define
\[
W_1=S_{\mathrm{Lor}},
\]
and for \(j\neq 1\),
\[
W_j=S_{\mathrm{pos}}(r_0)=S_{\mathrm{pos}}(9).
\]
In particular \(W_1\) and \(W_2\) both have rank \(9\).

<!-- lean: Formalism.BasicNotions.Examples₂.exampleSpaceMap -->
**Definition (Comparison maps from toy spaces to target spaces).** Define linear maps
\[
f_j:X_j\longrightarrow Y_j
\]
by \(f_0=Z_8\), \(f_1=\operatorname{id}\), and \(f_j=0\) for \(j\ge 2\).

<!-- lean: Formalism.BasicNotions.Examples₂.definite_last_vector_anisotropic -->
**Lemma (The last vector in the 40-dimensional definite form has nonzero self-pairing).** In \(E^{40}\) with the constant false sign vector,
\[
B_{40,\mathbf 0}(e_{39},e_{39})=1\neq 0.
\]
Using the basis-vector evaluation formula, the sign is \(1\), so the value is \(1\), which is nonzero in a field.

<!-- lean: Formalism.BasicNotions.Examples₂.definite_extension_orthogonal_last -->
**Lemma (The 39-dimensional extension is orthogonal to the last vector).** For every \(x\in E^{39}\),
\[
B_{40,\mathbf 0}(Z_{39}x,e_{39})=0.
\]
Pairing with \(e_{39}\) on the right extracts the last coordinate of \(Z_{39}x\), which is \(0\).

<!-- lean: Formalism.BasicNotions.Examples₂.lorentz_last_vector_norm -->
**Lemma (The Lorentz last vector has norm \(-T_0\)).** Let \(T_0\in\mathbb N\) and let \(p_z\in E\) satisfy \(p_z^\star p_z=T_0\). Then
\[
B_{9,\nu_{\mathrm{last}}}(e_8(p_z),e_8(p_z))=-T_0.
\]
The last sign is \(-1\), so the value is \(p_z^\star(-1)p_z=-p_z^\star p_z=-T_0\).

<!-- lean: Formalism.BasicNotions.Examples₂.lorentz_extension_orthogonal_last -->
**Lemma (The Lorentz extension is orthogonal to the last vector).** For every \(p_z\in E\) and \(x\in E^8\),
\[
B_{9,\nu_{\mathrm{last}}}(Z_8x,e_8(p_z))=0.
\]
Pairing with \(e_8(p_z)\) on the right extracts the last coordinate of \(Z_8x\), which is \(0\).

<!-- lean: Formalism.BasicNotions.Examples₂.standardLattice_orthogonal -->
**Lemma (The 24-dimensional standard lattice is orthonormal).** For the form \(B_{24,\mathbf 0}\) and the lattice \(L_{24}\), the standard basis is an \(E\)-basis, spans \(L_{24}\) over \(\mathcal O_E\), and satisfies
\[
B_{24,\mathbf 0}(e_i,e_j)=\delta_{ij}.
\]
Thus \(L_{24}\) is an orthonormal lattice of rank \(24\). All signs are \(1\), so the basis-vector evaluation formula gives the Kronecker delta.

For a commutative ring \(R\), a ring endomorphism \(\rho:R\to R\), and a matrix \(M\), write
\[
(\operatorname{cT}_\rho(M))_{ij}=\rho(M_{ji}),
\]
so \(\operatorname{cT}_\rho(M)\) is the transpose of the matrix obtained by applying \(\rho\) entrywise.

<!-- lean: Formalism.BasicNotions.Examples₂.cT_diagonal -->
**Lemma (The transpose operation on diagonal matrices).** For a finite index set, a ring endomorphism \(\rho\), and a diagonal matrix \(D(d)\),
\[
\operatorname{cT}_\rho(D(d))=D(\rho(d_i)).
\]
Entrywise, the off-diagonal entries remain zero and the diagonal entries become \(\rho(d_i)\).

<!-- lean: Formalism.BasicNotions.Examples₂.diag_congr -->
**Lemma (Diagonal congruence identity).** Let \(d,u,v\) be families of elements of \(R\). If
\[
\rho(d_i)\,u_i\,d_i=v_i
\]
for every \(i\), then
\[
\operatorname{cT}_\rho(D(d))\,D(u)\,D(d)=D(v).
\]
Multiplying diagonal matrices multiplies corresponding entries, so the \(i\)-th diagonal entry is exactly \(\rho(d_i)u_i d_i\).

<!-- lean: Formalism.BasicNotions.Examples₂.diagUnit -->
**Definition (Diagonal unit).** If \(d_i d'_i=1\) for every \(i\), then \(D(d)\) is invertible with inverse \(D(d')\). Define \(U(d,d')\in GL_n(R)\) to be the unit with underlying matrix \(D(d)\) and inverse \(D(d')\). The product formulas hold because \(D(d)D(d')=D(d_i d'_i)=I\), and similarly in the reverse order using commutativity.

<!-- lean: Formalism.BasicNotions.Examples₂.diagUnit_val -->
**Lemma (Underlying matrix of a diagonal unit).** The unit \(U(d,d')\) has underlying matrix \(D(d)\). This is the defining choice.

Let \(F\) be a number field and \(\mathbb A_F\) its finite adele ring. For a CM datum for \(E/F\), write \(\sigma_{\mathrm{CM}}:E\to E\) for the nontrivial \(F\)-algebra automorphism given by the involution. For an \(F\)-algebra \(R\), let
\[
\operatorname{sigR}(\sigma_{\mathrm{CM}},R):E\otimes_F R\longrightarrow E\otimes_F R
\]
be the endomorphism induced by \(\sigma_{\mathrm{CM}}\otimes 1\). Write \(\operatorname{inc}_E:E\to E\otimes_F R\) for \(x\mapsto x\otimes 1\). For an index equivalence \(\phi\), let \(\operatorname{reindex}_\phi(M)\) be the matrix obtained by permuting rows and columns by \(\phi\).

<!-- lean: Formalism.BasicNotions.Examples₂.example_baseSpace_isometric_graded -->
**Theorem (The base Lorentz space is isometric to each graded auxiliary space after tensoring with finite adeles).** Let \(h_\star\) be the assertion that the involution preserves integrality. Let \(\mathrm{CM}\) be a CM datum for \(E/F\). Set \(\mathbb A_F\) for the finite adele ring and
\[
\Sigma_{\mathrm{CM}}=\operatorname{sigR}(\sigma_{\mathrm{CM}},\mathbb A_F).
\]
Assume there exists \(y_{\mathrm{CM}}\in E\otimes_F\mathbb A_F\) such that
\[
\Sigma_{\mathrm{CM}}(y_{\mathrm{CM}})\,y_{\mathrm{CM}}=-1.
\]
Then for every \(j\) with \(1\le j\le m_0=2\), there exist an index equivalence
\[
\phi:\{1,\dots,r_{\mathrm{tgt},0}\}\to\{1,\dots,r_{W,j}\}
\]
and an invertible matrix
\[
g\in GL_{r_{W,j}}(E\otimes_F\mathbb A_F)
\]
such that, identifying \(g\) with its underlying matrix,
\[
\operatorname{cT}_{\Sigma_{\mathrm{CM}}}(g)\,
\operatorname{inc}_E\!\left(\operatorname{reindex}_{\phi,\phi}(G_{Y_0})\right)\,
g
=
\operatorname{inc}_E(G_{W_j}).
\]
Here \(r_{\mathrm{tgt},0}=9\) and \(r_{W,1}=r_{W,2}=9\). For \(j=1\), one has \(W_1=Y_0=S_{\mathrm{Lor}}\), so \(\phi=\operatorname{id}\) and \(g=1\) work. For \(j=2\), \(W_2=S_{\mathrm{pos}}(9)\), while \(Y_0=S_{\mathrm{Lor}}\) has Gram matrix \(\operatorname{diag}(1,\dots,1,-1)\). Take \(\phi=\operatorname{id}\) and
\[
g=\operatorname{diag}(1,\dots,1,y_{\mathrm{CM}}).
\]
The hypothesis \(\Sigma_{\mathrm{CM}}(y_{\mathrm{CM}})y_{\mathrm{CM}}=-1\) makes \(y_{\mathrm{CM}}\) invertible with inverse \(-\Sigma_{\mathrm{CM}}(y_{\mathrm{CM}})\). Computing the last diagonal entry gives
\[
\Sigma_{\mathrm{CM}}(y_{\mathrm{CM}})(-1)y_{\mathrm{CM}}=1,
\]
and all other diagonal entries remain \(1\). Thus the congruence changes the Lorentz \(-1\) into \(+1\).

<!-- lean: Formalism.BasicNotions.Examples₂.spacesExample -->
**Definition (The example space package).** Let \(h_\star\) be the integrality-preservation assertion, \(\mathrm{CM}\) a CM datum, \(\mathcal T\) a prime, \(p_z\in E\) with \(p_z^\star p_z=\mathcal T\), and \(y_{\mathrm{CM}}\in E\otimes_F\mathbb A_F\) with \(\Sigma_{\mathrm{CM}}(y_{\mathrm{CM}})y_{\mathrm{CM}}=-1\). Define a space package \(\mathcal S_{\mathrm{ex}}\) over the rank datum \(\mathcal R_0\) as follows. The main components are:
- the toy spaces \(X_j\) for \(j\ge 0\) defined above;
- \(X'=S_{\mathrm{pos}}(39)\), embedded into \(X_2=S_{\mathrm{pos}}(40)\) by \(Z_{39}\);
- \(z=e_{39}\in X_2\), whose self-pairing is nonzero and which is orthogonal to the image of \(X'\) by the two preceding lemmas;
- the target spaces \(Y_j\) for \(j\ge 0\) defined above;
- the comparison maps \(X_j\to Y_j\) given by \(f_j\);
- the identification \(X'\cong Y_2\) given by the identity map, since both have dimension \(39\);
- \(z_m=e_8(p_z)\in Y_0=S_{\mathrm{Lor}}\), with norm \(-\mathcal T\) and orthogonal to \(Z_8(X_0)\);
- the families indexed by \(r_{S,0}=0\) are empty;
- the auxiliary spaces \(W_j\) for \(j\ge 0\) defined above;
- \(V_j=S_{\mathrm{pos}}(24)\) for all \(j\), with positive sign vector and orthonormal lattice \(L_{24}\);
- the graded isometry condition is the theorem above.
The remaining structural fields are filled by the same constructions and the earlier lemmas.

<!-- lean: Formalism.BasicNotions.Examples₂.spacesToy_T -->
**Theorem (The prime parameter of the example package).** The \(T\)-component of \(\mathcal S_{\mathrm{ex}}\) is \(\mathcal T\). This is immediate from the definition of \(\mathcal S_{\mathrm{ex}}\).

<!-- lean: Formalism.BasicNotions.Examples₂.spacesExample_Ysig -->
**Theorem (The signatures of the target spaces in the example package).** For every \(j\le 2\) and every embedding \(\iota:E\to\mathbb C\),
\[
\operatorname{sig}_{Y_j}(\iota)
=
\operatorname{sigYD}_{\mathcal R_0}(j)
=
\left(\operatorname{rankY}_0(j)-\left\lfloor\frac{2-j}{2}\right\rfloor,\left\lfloor\frac{2-j}{2}\right\rfloor\right).
\]
In particular, the signatures for \(j=0,1,2\) are
\[
(8,1),\qquad (24,0),\qquad (39,0).
\]
Indeed, \(Y_0=S_{\mathrm{Lor}}\) has signature \((8,1)\), while \(Y_1=S_{\mathrm{pos}}(24)\) and \(Y_2=S_{\mathrm{pos}}(39)\) have signatures \((24,0)\) and \((39,0)\). The displayed formula gives exactly these three pairs.
