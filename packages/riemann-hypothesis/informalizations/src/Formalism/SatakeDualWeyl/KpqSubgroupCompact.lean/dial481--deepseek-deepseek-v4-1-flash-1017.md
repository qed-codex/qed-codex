---
module: "src/Formalism/SatakeDualWeyl/KpqSubgroupCompact.lean"
declarations: ["Formalism.UG.Final.HeckeActMem", "Formalism.UG.Final.HeckeActMul", "Formalism.UG.Final.AdelicStabFinite", "Formalism.UG.Final.AdelicStabFiniteL", "Formalism.UG.Final.HeckeAssoc", "Formalism.UG.Final.BCMem", "Formalism.UG.Final.RatPtsLe", "Formalism.UG.Final.GlEquivApply", "Formalism.UG.Final.HformGram", "Formalism.UG.Final.HermBridge", "Formalism.UG.Final.HermBridgeSurj", "Formalism.UG.Final.CartanDecomp", "Formalism.UG.Final.CartanUnique", "Formalism.UG.Final.ClassSetFiniteL", "Formalism.UG.Final.ClassSetFinite", "Formalism.UG.Final.HeckeConvMem", "Formalism.UG.Final.ConvCount", "Formalism.UG.Final.LevelAfLStd", "Formalism.UG.Final.HeckeCommGL", "Formalism.UG.Final.SatakeTj", "Formalism.UG.Final.SatakeInert", "Formalism.UG.Final.SatMul", "Formalism.UG.Final.SphericalExistsU", "Formalism.UG.Final.GLintComm", "Formalism.UG.Final.LocInert", "Formalism.UG.Final.DosetIndMem", "Formalism.UG.Final.HeckeUnit", "Formalism.UG.Final.HeckeActOne", "Formalism.UG.Final.HeckeBasis", "Formalism.UG.Final.TjMem", "Formalism.UG.Final.InclInj", "Formalism.UG.Final.SigExists", "Formalism.UG.Final.SigConj", "Formalism.UG.Final.SphericalExists", "Formalism.UG.Final.SplitIso", "Formalism.UG.Final.StabFinite", "Formalism.UG.Final.StabStd", "Formalism.UG.Final.DefSig", "Formalism.UG.Final.StdFormDef", "Formalism.UG.Final.TjCosets", "Formalism.UG.Final.TjEq", "Formalism.UG.Final.TjIndep", "Formalism.UG.Final.UJTransport", "Formalism.UG.Final.SplitPts", "Formalism.UG.Final.KpqSubgroupCompact", "Formalism.UG.Final.DwActMul", "Formalism.UG.Final.WeylGLStableLocal", "Formalism.UG.Final.WeylGLStable"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a2be5f26bf4d4f24ec9bdbbe92b7287e2a7830d1736627a04fb78154730dde60", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 48, "undecided": 0, "verified": 48, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.UG.Final`. It introduces no ambient variables, no notation, and no new definitions, structures, classes, instances, or noncomputable data. Every listed declaration is a theorem with no explicit parameters; each theorem’s type is one of the propositions defined in the reference material under the `Formalism.UG` namespace. Proofs may use the corresponding results in `Formalism.UG.P` and standard Mathlib facts.

Two private auxiliary facts are used in some proofs and are described here because they are referenced below. First, for a group $G$, a subgroup $K$, and $y\in G$, one has $y\in K K K$ with the left factor $1$ precisely when $y\in K$; equivalently, $y\in \operatorname{doubleCoset}(1,K,K)\iff y\in K$. Second, for a coset $x\in G/K$, the chosen representative $x.\mathrm{out}$ belongs to $K$ precisely when $x$ is the identity coset.

---

D1. `Formalism.UG.Final.HeckeActMem`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HeckeActMem`.

Proof: direct invocation of `Formalism.UG.P.hecke_act_mem`.

---

D2. `Formalism.UG.Final.HeckeActMul`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HeckeActMul`.

Proof: direct invocation of `Formalism.UG.P.hecke_act_mul`.

---

D3. `Formalism.UG.Final.AdelicStabFinite`

Statement: no explicit hypotheses; conclusion `Formalism.UG.AdelicStabFinite`.

Proof: direct invocation of `Formalism.UG.P.adelic_stabilizer_finite_holds`.

---

D4. `Formalism.UG.Final.AdelicStabFiniteL`

Statement: no explicit hypotheses; conclusion `Formalism.UG.AdelicStabFiniteL`.

Proof: direct invocation of `Formalism.UG.P.adelic_stabilizer_finite_lattice_holds`.

---

D5. `Formalism.UG.Final.HeckeAssoc`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HeckeAssoc`.

Proof: direct invocation of `Formalism.UG.P.hecke_assoc`.

---

D6. `Formalism.UG.Final.BCMem`

Statement: no explicit hypotheses; conclusion `Formalism.UG.BCMem`. Unfolded, this says: for commutative rings $A,B$, a finite decidable index type $n$, ring endomorphisms $\sigma:A\to A$ and $\sigma':B\to B$, a ring homomorphism $\varphi:A\to B$ satisfying $\varphi\circ\sigma=\sigma'\circ\varphi$, a matrix $J$, and $g\in \mathrm{GL}_n(A)$, if $g\in \mathrm{UJ}(\sigma,J)$, then $bc(\varphi,g)\in \mathrm{UJ}(\sigma',J\text{ mapped by }\varphi)$.

Proof: write the membership hypothesis as the matrix identity
$\mathrm{cT}_\sigma(g)\,J\,g=J$.
The matrix of $bc(\varphi,g)$ is the entrywise image of $g$ under $\varphi$. Using the intertwining hypothesis $\varphi\circ\sigma=\sigma'\circ\varphi$, one shows
$\mathrm{cT}_{\sigma'}(\varphi(g))=\varphi(\mathrm{cT}_\sigma(g))$. Then applying the matrix map to the identity and using multiplicativity of entrywise matrix mapping gives the required identity for the image.

---

D7. `Formalism.UG.Final.RatPtsLe`

Statement: no explicit hypotheses; conclusion `Formalism.UG.RatPtsLe`. Unfolded, for a field $F$, a commutative $F$-algebra $E$, a finite decidable index type $n$, an $F$-algebra endomorphism $\sigma:E\to E$, a matrix $J$, and a commutative $F$-algebra $R$, one has
$\operatorname{ratPts}(\sigma,J,R)\le \operatorname{UPts}(\sigma,J,R)$.

Proof: take an element of the left-hand subgroup. By the definition of `ratPts`, it has the form $bc(\mathrm{incl}_E,g)$ with $g\in \mathrm{UJ}(\sigma,J)$. The desired membership is in
$\mathrm{UJ}(\mathrm{sigR}(\sigma,R), J\text{ mapped by }\mathrm{incl}_E)$.
Apply `BCMem` with $\varphi=\mathrm{incl}_E$ and $\sigma'=\mathrm{sigR}(\sigma,R)$. The required intertwining identity
$\mathrm{incl}_E\circ\sigma=\mathrm{sigR}(\sigma,R)\circ\mathrm{incl}_E$
is checked by ring-homomorphism extensionality on elements of $E$, using the definitions of `inclE` and `sigR`.

---

D8. `Formalism.UG.Final.GlEquivApply`

Statement: no explicit hypotheses; conclusion `Formalism.UG.GlEquivApply`. Unfolded, for a field $K$, a finite decidable index type $n$, $g\in \mathrm{GL}_n(K)$, and $x:n\to K$, one has
$\operatorname{glEquiv}(g)(x)=g\cdot x$, where the right side is matrix-vector multiplication.

Proof: immediate from the definitions of `glEquiv`, the general linear equivalence, and matrix multiplication on the standard vector space; the proof is by definitional reduction or simplification.

---

D9. `Formalism.UG.Final.HformGram`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HformGram`. Unfolded, for a field $K$ with a star-ring structure, a finite decidable index type $n$, a sesquilinear form
$h:(n\to K)\to_{\star K}(n\to K)\to_K K$, and vectors $x,y:n\to K$,

$$
h(x,y)=\operatorname{hform}(\operatorname{starRingEnd}K,\operatorname{gram}h,x,y).
$$

Proof: express $x$ and $y$ as finite sums of the standard basis vectors $\operatorname{Pi.single}(i,1)$. Use semilinearity of $h$ in the first argument and linearity in the second, expand both sides using the definitions of `hform` and `gram`, interchange the finite sums, and normalize the resulting double sum by ring algebra.

---

D10. `Formalism.UG.Final.HermBridge`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HermBridge`. Unfolded, for a field $K$ with star-ring structure, a finite decidable index type $n$, a sesquilinear form $h$ as above, and $g\in\mathrm{GL}_n(K)$,

$$
g\in \mathrm{UJ}(\operatorname{starRingEnd}K,\operatorname{gram}h)
\iff
\operatorname{glEquiv}(g)\in \operatorname{isom}(h).
$$

Proof: use `GlEquivApply` to identify $\operatorname{glEquiv}(g)$ with matrix-vector multiplication, and `HformGram` to identify the values of $h$ with the matrix form given by `gram h`. The matrix identity
$\mathrm{cT}_{\operatorname{starRingEnd}K}(g)\,\operatorname{gram}(h)\,g=\operatorname{gram}(h)$
is shown to be equivalent to the entrywise identities
$h(g e_i,g e_j)=h(e_i,e_j)$ for the standard basis. From those entrywise identities one obtains preservation of $h$ on all vectors by bilinearity, and conversely preservation on all vectors implies the entrywise identities. The proof also uses that a sesquilinear form is determined by its Gram matrix, via `HformGram`.

---

D11. `Formalism.UG.Final.HermBridgeSurj`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HermBridgeSurj`. Unfolded, for a field $K$ with star-ring structure, a finite decidable index type $n$, and a sesquilinear form $h$, every linear equivalence in $\operatorname{isom}(h)$ is of the form $\operatorname{glEquiv}(g)$ for some $g\in\mathrm{GL}_n(K)$.

Proof: use the standard linear equivalence between $\mathrm{GL}_n(K)$ and the general linear group of the vector space $K^n$. Given $u\in\operatorname{isom}(h)$, take the inverse images under the general linear equivalence and the matrix-to-linear-map equivalence to obtain a matrix $g$. The definitions of `glEquiv` and the general linear equivalence show that $\operatorname{glEquiv}(g)=u$.

---

D12. `Formalism.UG.Final.CartanDecomp`

Statement: no explicit hypotheses; conclusion `Formalism.UG.CartanDecomp`.

Proof: direct invocation of `Formalism.UG.P.cartan_decomposition_holds`.

---

D13. `Formalism.UG.Final.CartanUnique`

Statement: no explicit hypotheses; conclusion `Formalism.UG.CartanUnique`.

Proof: direct invocation of `Formalism.UG.P.cartan_decomposition_unique_holds`.

---

D14. `Formalism.UG.Final.ClassSetFiniteL`

Statement: no explicit hypotheses; conclusion `Formalism.UG.ClassSetFiniteL`.

Proof: direct invocation of `Formalism.UG.P.lattice_class_set_finite_local_holds`.

---

D15. `Formalism.UG.Final.ClassSetFinite`

Statement: no explicit hypotheses; conclusion `Formalism.UG.ClassSetFinite`.

Proof: direct invocation of `Formalism.UG.P.lattice_class_set_finite_holds`.

---

D16. `Formalism.UG.Final.HeckeConvMem`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HeckeConvMem`.

Proof: direct invocation of `Formalism.UG.P.hecke_convolution_mem_holds`.

---

D17. `Formalism.UG.Final.ConvCount`

Statement: no explicit hypotheses; conclusion `Formalism.UG.ConvCount`.

Proof: direct invocation of `Formalism.UG.P.convolution_count_holds`.

---

D18. `Formalism.UG.Final.LevelAfLStd`

Statement: no explicit hypotheses; conclusion `Formalism.UG.LevelAfLStd`.

Proof: direct invocation of `Formalism.UG.P.level_subgroup_finite_adelic_standard`.

---

D19. `Formalism.UG.Final.HeckeCommGL`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HeckeCommGL`.

Proof: direct invocation of `Formalism.UG.P.hecke_algebra_GL_commutative`.

---

D20. `Formalism.UG.Final.SatakeTj`

Statement: no explicit hypotheses; conclusion `Formalism.UG.SatakeTj`.

Proof: direct invocation of `Formalism.UG.P.satake_transform_hecke_operator_Tj`.

---

D21. `Formalism.UG.Final.SatakeInert`

Statement: no explicit hypotheses; conclusion `Formalism.UG.SatakeInert`.

Proof: direct invocation of `Formalism.UG.P.satake_inert`.

---

D22. `Formalism.UG.Final.SatMul`

Statement: no explicit hypotheses; conclusion `Formalism.UG.SatMul`.

Proof: direct invocation of `Formalism.UG.P.satake_mul`.

---

D23. `Formalism.UG.Final.SphericalExistsU`

Statement: no explicit hypotheses; conclusion `Formalism.UG.SphericalExistsU`.

Proof: direct invocation of `Formalism.UG.P.exists_spherical_function_unitary`.

---

D24. `Formalism.UG.Final.GLintComm`

Statement: no explicit hypotheses; conclusion `Formalism.UG.GLintComm`.

Proof: direct invocation of `Formalism.UG.P.GL_integral_hecke_commute`.

---

D25. `Formalism.UG.Final.LocInert`

Statement: no explicit hypotheses; conclusion `Formalism.UG.LocInert`.

Proof: direct invocation of `Formalism.UG.P.local_algebra_inert_prime`.

---

D26. `Formalism.UG.Final.DosetIndMem`

Statement: no explicit hypotheses; conclusion `Formalism.UG.DosetIndMem`. Unfolded, for any group $G$, subgroup $K$, commutative ring $k$, and $g\in G$, the double-coset indicator function $\operatorname{dosetInd}(k,K,g)$ belongs to the Hecke module $\operatorname{Hecke}(k,K)$.

Proof: the Hecke module consists of $K$-bi-invariant functions with finite double-coset support. The indicator of the double coset $KgK$ is bi-invariant because left and right multiplication by elements of $K$ permute that double coset and preserve its complement. Its support is contained in the single double coset $KgK$, witnessed by the finite set $\{g\}$: any nonzero point lies in $KgK$, hence has the form $a g b$ with $a,b\in K$.

---

D27. `Formalism.UG.Final.HeckeUnit`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HeckeUnit`. Unfolded, for any group $G$, subgroup $K$, commutative ring $k$, and $f\in\operatorname{Hecke}(k,K)$,

$$
\operatorname{conv}(K,\operatorname{dosetInd}(k,K,1),f)=f
\quad\text{and}\quad
\operatorname{conv}(K,f,\operatorname{dosetInd}(k,K,1))=f.
$$

Proof: use the bi-invariance of $f$. For the left identity, in the defining finite sum over $G/K$, the factor $\operatorname{dosetInd}(k,K,1)$ is nonzero only on the identity coset. The representative of that coset lies in $K$, so bi-invariance of $f$ rewrites the remaining value as $f(g)$. For the right identity, the summand is nonzero only on the coset of $g$; using the representative relation and bi-invariance of $f$ again gives $f(g)$. The private facts about double cosets and quotient representatives are used to identify exactly the contributing coset.

---

D28. `Formalism.UG.Final.HeckeActOne`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HeckeActOne`. Unfolded, for any group $G$, subgroups $\Gamma,K$, commutative ring $k$, $k$-module $W$, representation $\rho$ of $\Gamma$ on $W$, and $\varphi\in\operatorname{AMF}(k,\Gamma,K,\rho)$,

$$
\operatorname{hAct}(K,\operatorname{dosetInd}(k,K,1),\varphi)=\varphi.
$$

Proof: prove equality of functions by evaluating at an arbitrary $g$. In the defining finite sum for `hAct`, the indicator of the identity double coset is nonzero only on the identity coset. The representative of that coset belongs to $K$. The AMF property applied with $\gamma=1$ and $\kappa\in K$ gives $\varphi(g\kappa)=\varphi(g)$. Hence the only surviving summand is $\varphi(g)$.

---

D29. `Formalism.UG.Final.HeckeBasis`

Statement: no explicit hypotheses; conclusion `Formalism.UG.HeckeBasis`. Unfolded, for any group $G$, subgroup $K$, and commutative ring $k$, there exists a $k$-linear equivalence

$$
\operatorname{Hecke}(k,K)\;\simeq_{\mathrm{lin}}\;(\operatorname{ClassSet}(K,K)\to_0 k)
$$

such that for every $f$ and $g$,

$$
e(f)(\operatorname{DoubleCoset.mk}(K,K,g))=f(g).
$$

Proof: define the forward map by sending $f$ to the finitely supported function on double cosets given by evaluating $f$ at a chosen representative of the double coset. This is well-defined because $f$ is $K$-bi-invariant, and has finite support because $f$ has finite double-coset support. Define the inverse map by sending a finitely supported function $\varphi$ on double cosets to the function $g\mapsto\varphi(\operatorname{DoubleCoset.mk}(K,K,g))$. This is bi-invariant because the double coset is unchanged by left and right $K$-multiplication, and has finite support because $\varphi$ does. The two maps are inverse by the representative property and by extensionality on double cosets. The evaluation formula follows from the definition and the fact that the chosen representative represents the same double coset.

---

D30. `Formalism.UG.Final.TjMem`

Statement: no explicit hypotheses; conclusion `Formalism.UG.TjMem`. Unfolded, for a field $L$, subring $O$, element $\varpi\in L$, commutative ring $k$, natural numbers $n,j$, if $\varpi\ne0$, then

$$
\operatorname{Tj}(k,n,O,\varpi,j)\in\operatorname{Hecke}(k,\operatorname{GLint}(n,O)).
$$

Proof: first use a private lemma: if $d\in\mathrm{GL}_n(L)$ has matrix equal to $\operatorname{diagJ}(n,\varpi,j)$, then

$$
\operatorname{Tj}(k,n,O,\varpi,j)=\operatorname{dosetInd}(k,\operatorname{GLint}(n,O),d).
$$

The diagonal matrix $\operatorname{diagJ}(n,\varpi,j)$ has nonzero determinant because $\varpi\ne0$, so such a unit $d$ exists. Then apply `DosetIndMem`.

---

D31. `Formalism.UG.Final.InclInj`

Statement: no explicit hypotheses; conclusion `Formalism.UG.InclInj`. Unfolded, for a field $F$, commutative $F$-algebra $E$, finite decidable index type $n$, and commutative $F$-algebra $R$, if $R$ is nontrivial, then the induced map

$$
bc(\mathrm{incl}_E):\mathrm{GL}_n(E)\to \mathrm{GL}_n(E\otimes_F R)
$$

is injective.

Proof: the algebra map $F\to R$ is injective because $F$ is a field and $R$ is nontrivial, so the left tensor inclusion $\mathrm{incl}_E:E\to E\otimes_F R$ is injective. If two general linear units have equal images, apply equality of their underlying matrices entrywise and then use injectivity of $\mathrm{incl}_E$ on each entry. Extensionality for units then gives equality in $\mathrm{GL}_n(E)$.

---

D32. `Formalism.UG.Final.SigExists`

Statement: no explicit hypotheses; conclusion `Formalism.UG.SigExists`.

Proof: direct invocation of `Formalism.UG.P.signature_exists`.

---

D33. `Formalism.UG.Final.SigConj`

Statement: no explicit hypotheses; conclusion `Formalism.UG.SigConj`. Unfolded, for a finite decidable index type $n$, a Hermitian matrix $J$ over $\mathbb C$, natural numbers $p,q$, an equivalence $e:n\simeq \mathrm{Fin}\,p\oplus\mathrm{Fin}\,q$, and $P\in\mathrm{GL}_{p+q}(\mathbb C)$, if

$$
\mathrm{cT}_{\operatorname{starRingEnd}\mathbb C}(P)\,J_{e}\,P=J_{pq}(p,q),
$$

where $J_e$ is the reindexed matrix $J$, then for every $g\in\mathrm{GL}_{p+q}(\mathbb C)$,

$$
g\in \mathrm{UJ}(\operatorname{starRingEnd}\mathbb C,J_e)
\iff
P^{-1}gP\in \mathrm{Upq}(p,q).
$$

Proof: use multiplicativity of conjugate transpose, the identities $\mathrm{cT}(P)\mathrm{cT}(P^{-1})=1$ and $PP^{-1}=1$, and the given congruence identity. Multiplying the unitary condition for $g$ on the left and right by the appropriate powers of $P$ and their conjugate transposes converts it exactly into the unitary condition for $P^{-1}gP$ with respect to $J_{pq}(p,q)$. Both directions are obtained by applying the same congruence operations to the matrix identity.

---

D34. `Formalism.UG.Final.SphericalExists`

Statement: no explicit hypotheses; conclusion `Formalism.UG.SphericalExists`.

Proof: direct invocation of `Formalism.UG.P.exists_spherical_function`.

---

D35. `Formalism.UG.Final.SplitIso`

Statement: no explicit hypotheses; conclusion `Formalism.UG.SplitIso`.

Proof: direct invocation of `Formalism.UG.P.split_unitary_group_iso`.

---

D36. `Formalism.UG.Final.StabFinite`

Statement: no explicit hypotheses; conclusion `Formalism.UG.StabFinite`.

Proof: direct invocation of `Formalism.UG.P.UG_stabilizer_finite`.

---

D37. `Formalism.UG.Final.StabStd`

Statement: no explicit hypotheses; conclusion `Formalism.UG.StabStd`. Unfolded, for commutative rings $A,R$ with $R$ an $A$-algebra, finite decidable index type $n$, if the algebra map $R\to A$ is injective, then

$$
\operatorname{stabGL}(\operatorname{stdLat}(R))=(bc(\operatorname{algebraMap}R\,A)).\mathrm{range}.
$$

Proof: first show that any $g$ in the stabilizer of the standard lattice has both $g$ and $g^{-1}$ preserving it. Applying preservation to the standard basis vectors $\operatorname{Pi.single}(j,1)$ shows that every entry of the matrix of $g$ lies in the image of $R\to A$. Choose a matrix $M$ over $R$ mapping entrywise to $g$, and similarly a matrix $N$ mapping to $g^{-1}$. Injectivity of $R\to A$ implies that $M$ and $N$ are mutually inverse over $R$, so they form a unit of $\mathrm{GL}_n(R)$. Thus $g$ lies in the range of $bc(\operatorname{algebraMap})$. Conversely, any image of an $R$-linear unit preserves the standard lattice because it sends vectors with entries in the image of $R$ to finite $R$-linear combinations of such entries, which again lie in the image of $R$.

---

D38. `Formalism.UG.Final.DefSig`

Statement: no explicit hypotheses; conclusion `Formalism.UG.DefSig`.

Proof: direct invocation of `Formalism.UG.P.definite_form_signature`.

---

D39. `Formalism.UG.Final.StdFormDef`

Statement: no explicit hypotheses; conclusion `Formalism.UG.StdFormDef`.

Proof: direct invocation of `Formalism.UG.P.standard_hermitian_form_definite`.

---

D40. `Formalism.UG.Final.TjCosets`

Statement: no explicit hypotheses; conclusion `Formalism.UG.TjCosets`.

Proof: direct invocation of `Formalism.UG.P.Tj_double_coset_decomposition`.

---

D41. `Formalism.UG.Final.TjEq`

Statement: no explicit hypotheses; conclusion `Formalism.UG.TjEq`. Unfolded, for a field $L$, subring $O$, element $\varpi\in L$, commutative ring $k$, natural numbers $n,j$, and $d\in\mathrm{GL}_n(L)$, if the underlying matrix of $d$ equals $\operatorname{diagJ}(n,\varpi,j)$, then

$$
\operatorname{Tj}(k,n,O,\varpi,j)=\operatorname{dosetInd}(k,\operatorname{GLint}(n,O),d).
$$

Proof: unfold both `Tj` and `dosetInd`. The `Tj` indicator set consists of all $g$ of the form $a\operatorname{diagJ}(n,\varpi,j)b$ with $a,b\in\operatorname{GLint}(n,O)$. The `dosetInd` set is the double coset $\operatorname{GLint}(n,O)\,d\,\operatorname{GLint}(n,O)$. The assumption on $d$ identifies these two sets. Equality of indicator functions follows by extensionality and the equality of their supporting sets.

---

D42. `Formalism.UG.Final.TjIndep`

Statement: no explicit hypotheses; conclusion `Formalism.UG.TjIndep`. Unfolded, for a field $L$, subring $O$, elements $\varpi,u\in L$, commutative ring $k$, natural numbers $n,j$, if $u\in O$, $u^{-1}\in O$, and $u\ne0$, then

$$
\operatorname{Tj}(k,n,O,u\varpi,j)=\operatorname{Tj}(k,n,O,\varpi,j).
$$

Proof: define a diagonal unit $D$ over $O$ whose diagonal entries are $u$ for indices $i<j$ and $1$ otherwise. Its inverse has entries $u^{-1}$ for $i<j$ and $1$ otherwise; the assumptions $u,u^{-1}\in O$ make both matrices integral. The image $D_L=bc(O\hookrightarrow L,D)$ belongs to $\operatorname{GLint}(n,O)$. One checks the matrix identity

$$
\operatorname{diagJ}(n,u\varpi,j)=\operatorname{diagJ}(n,\varpi,j)\,D_L
$$

(up to the chosen side; the proof uses this identity). Therefore the double coset supporting $\operatorname{Tj}$ for $u\varpi$ is obtained from the one for $\varpi$ by multiplying on the right by an integral unit, and conversely by its inverse. Hence the two indicator sets, and therefore the two functions, are equal.

---

D43. `Formalism.UG.Final.UJTransport`

Statement: no explicit hypotheses; conclusion `Formalism.UG.UJTransport`. Unfolded, for commutative rings $A,B$, finite decidable index type $n$, ring endomorphisms $\sigma:A\to A$ and $\sigma':B\to B$, and a ring equivalence $\varphi:A\simeq B$ satisfying $\varphi\circ\sigma=\sigma'\circ\varphi$, for every matrix $J$ there exists a group isomorphism

$$
e:\mathrm{UJ}(\sigma,J)\simeq \mathrm{UJ}(\sigma',J\text{ mapped by }\varphi)
$$

such that for every $g$, the underlying matrix of $e(g)$ is $bc(\varphi,g)$.

Proof: use `BCMem` with $\varphi$ to show that $bc(\varphi,-)$ maps $\mathrm{UJ}(\sigma,J)$ into $\mathrm{UJ}(\sigma',J\text{ mapped by }\varphi)$. To get the inverse map, verify that $\varphi^{-1}$ intertwines $\sigma'$ with $\sigma$; this follows by applying $\varphi$ and using the given intertwining identity. Apply `BCMem` again with $\varphi^{-1}$. The two maps are mutually inverse because $\varphi$ and $\varphi^{-1}$ are mutually inverse ring equivalences, and the induced maps on general linear groups compose accordingly. The resulting bijection preserves multiplication, hence is a group isomorphism, and its underlying matrix formula is $bc(\varphi,g)$ by construction.

---

D44. `Formalism.UG.Final.SplitPts`

Statement: no explicit hypotheses; conclusion `Formalism.UG.SplitPts`.

Proof: direct invocation of `Formalism.UG.P.split_group_points`.

---

D45. `Formalism.UG.Final.KpqSubgroupCompact`

Statement: no explicit hypotheses; conclusion `Formalism.UG.KpqSubgroupCompact`.

Proof: direct invocation of `Formalism.UG.P.maximal_compact_subgroup_compact`.

---

D46. `Formalism.UG.Final.DwActMul`

Statement: no explicit hypotheses; conclusion `Formalism.UG.DwActMul`. Unfolded, for a commutative ring $R$, natural numbers $r,n$, and $g,h\in\mathrm{GL}_r(R)$,

$$
\operatorname{dwAct}(R,r,n,g h)
=
(\operatorname{dwAct}(R,r,n,g))\circ(\operatorname{dwAct}(R,r,n,h)),
$$

and

$$
\operatorname{dwAct}(R,r,n,1)=\operatorname{id}.
$$

Proof: use algebra-homomorphism extensionality on the polynomial variables. The definition of `dwAct` is `rowAct` with the inverse matrix. For the multiplication identity, substitute using $(gh)^{-1}=h^{-1}g^{-1}$, expand the matrix product in the double sum, and interchange the finite sums. For the identity, use that the inverse of the identity matrix is the identity and simplify the substitution on each variable.

---

D47. `Formalism.UG.Final.WeylGLStableLocal`

Statement: no explicit hypotheses; conclusion `Formalism.UG.WeylGLStableLocal`.

Proof: direct invocation of `Formalism.UG.P.weyl_module_GL_stable_local`.

---

D48. `Formalism.UG.Final.WeylGLStable`

Statement: no explicit hypotheses; conclusion `Formalism.UG.WeylGLStable`.

Proof: direct invocation of `Formalism.UG.P.weyl_module_GL_stable`.
