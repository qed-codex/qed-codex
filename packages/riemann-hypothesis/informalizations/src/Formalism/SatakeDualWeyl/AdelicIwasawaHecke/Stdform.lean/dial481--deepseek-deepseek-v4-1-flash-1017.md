---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Stdform.lean"
declarations: ["Formalism.UG.P.stdform_normSq", "Formalism.UG.P.stdform_ext", "Formalism.UG.P.stdform_sig_one", "Formalism.UG.P.stdform_sig_neg_one", "Formalism.UG.P.definite_form_signature", "Formalism.UG.P.standard_hermitian_form_definite"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d4a15ef9d8d0c1ae3d076991a39d1aa488da1000cba3c31d1f58be33bea4fd35", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 14, "verified": 6, "wrong": 0}
---

# Setting

The module is in a `noncomputable section`, opens `Matrix` and `Formalism.UG`, and works in the namespace `Formalism.UG.P`. All types appearing in the declarations are ordinary types in `Type` (universe 0), not universe-polymorphic. The symbols $\mathbb C$, $\mathbb R$, and $\mathbb Q$ denote the complex, real, and rational numbers. The notation $\overline z$ denotes complex conjugation, implemented by `starRingEnd ℂ` (or `star` on $\mathbb C$). For a finite type $n$, $\#n$ denotes its cardinality, `Fintype.card n`. Matrices are written as $n\times n$ matrices over the indicated ring. The notation $P^H$ denotes conjugate transpose. The matrix $J_{p,q}$ is the block diagonal matrix with identity on $\operatorname{Fin}p$ and negative identity on $\operatorname{Fin}q$. The symbol $GL$ denotes the general linear group of invertible matrices. All sums are finite sums over the indicated finite types.

The ambient section variables are as follows. In the main “Stdform” section, $n$ is a finite type with decidable equality. In its “Emb” subsection, $E$ is a field. In the “Inv” section, $n$ is finite with decidable equality, $F$ and $E$ are fields, and $E$ is an $F$-algebra. In the “Sign” section, $n$ is finite with decidable equality. The definitions in the module are noncomputable.

---

## D1. `Formalism.UG.P.stdformQ`

Let $n$ be a finite type with decidable equality. This definition takes an $n\times n$ complex matrix $M$ and a vector $y:n\to\mathbb C$. It returns the real number

$$
\operatorname{stdformQ}(M,y)
=
\operatorname{Re}\left(\sum_{i\in n}\sum_{j\in n}\overline{y_i}\,M_{ij}\,y_j\right).
$$

The type $n$ and its instances are implicit; the parameters $M$ and $y$ are explicit. The definition is noncomputable.

---

## D2. `Formalism.UG.P.stdform_continuous_Q`

For every $n\times n$ complex matrix $M$, the function

$$
y\mapsto \operatorname{stdformQ}(M,y)
$$

is continuous from $\mathbb C^n$ (with the product topology) to $\mathbb R$.

Proof: unfold the definition of `stdformQ`. A finite sum of continuous functions is continuous. Each summand is built from coordinate projections, constant functions, complex conjugation, multiplication, and the real-part map; each of these is continuous. Thus the whole expression is continuous.

---

## D3. `Formalism.UG.P.stdform_Q_dot`

For every $n\times n$ complex matrix $M$ and vector $y:n\to\mathbb C$,

$$
\operatorname{stdformQ}(M,y)
=
\operatorname{Re}\bigl(\langle y, M y\rangle\bigr),
$$

where the dot product is $\langle y,z\rangle=\sum_i \overline{y_i}z_i$.

Proof: expand the matrix-vector product and the dot product, then rearrange the finite sums and multiplication. This gives exactly the double sum from the definition of `stdformQ`, followed by taking the real part.

---

## D4. `Formalism.UG.P.stdform_Q_reindex`

Let $m$ be another finite type with decidable equality, let $M$ be an $n\times n$ complex matrix, let $e:n\simeq m$ be an equivalence, and let $y:n\to\mathbb C$. Then

$$
\operatorname{stdformQ}\bigl(M.\mathrm{reindex}(e,e),\, y\circ e^{-1}\bigr)
=
\operatorname{stdformQ}(M,y).
$$

Here $(M.\mathrm{reindex}(e,e))_{k,\ell}=M_{e^{-1}(k),e^{-1}(\ell)}$, and $y\circ e^{-1}$ is the vector $k\mapsto y(e^{-1}(k))$.

Proof: unfold `stdformQ`. Use finite-sum reindexing along the equivalence $e^{-1}$ twice, once for the outer sum and once for the inner sum. The entries of the reindexed matrix are exactly the corresponding entries of $M$.

---

## D5. `Formalism.UG.P.stdform_Q_real`

Let $M$ be an $n\times n$ complex matrix whose entries are all real, in the sense that $(M_{ij})_{\mathrm{im}}=0$ for all $i,j$. Then for every $y:n\to\mathbb C$,

$$
\operatorname{stdformQ}(M,y)
=
\operatorname{stdformQ}(M,\operatorname{Re}\circ y)
+
\operatorname{stdformQ}(M,\operatorname{Im}\circ y),
$$

where $\operatorname{Re}\circ y$ maps $i$ to $(\operatorname{Re} y_i:\mathbb C)$, and similarly for the imaginary part.

Proof: unfold `stdformQ` and take the real part of the double sum. Use the identities for the real and imaginary parts of a product in $\mathbb C$, together with the assumption that the imaginary part of every $M_{ij}$ is zero. Distribute the finite sum and identify the two resulting sums with the two `stdformQ` terms.

---

## D6. `Formalism.UG.P.stdform_normSq`

For every complex number $z$,

$$
\operatorname{Re}(\overline z\,z)=\|z\|^2,
$$

where $\|z\|^2$ is `Complex.normSq z`.

Proof: expand $z=a+bi$, use $\overline z=a-bi$, compute the real part of $(a-bi)(a+bi)$, and compare with the defining formula for `Complex.normSq`. This is finished by elementary ring manipulation.

---

## D7. `Formalism.UG.P.stdform_psd`

Let $E$ be a field, let $n$ be finite with decidable equality, let $\tau:E\to\mathbb C$ be a ring homomorphism, let $M$ be an $n\times n$ complex matrix, and suppose every entry of $M$ lies in the image of $\tau$: for all $i,j$, there exists $e\in E$ with $\tau(e)=M_{ij}$. Let $c\in\mathbb R$. Assume

$$
\forall x:n\to E,\quad x\neq 0\implies 0<c\cdot \operatorname{stdformQ}(M,\tau\circ x),
$$

where $(\tau\circ x)_i=\tau(x_i)$. Then

$$
\forall y:n\to\mathbb C,\quad 0\le c\cdot \operatorname{stdformQ}(M,y).
$$

Proof: define $f(y)=c\cdot\operatorname{stdformQ}(M,y)$. By D2, $f$ is continuous. The set $S=\{y:0\le f(y)\}$ is closed. The hypothesis gives $f(\tau(x))\ge 0$ for every $x\neq 0$, and $x=0$ gives $f(0)=0$, so $S$ contains all vectors of the form $(\tau(x_i))$. One shows that these vectors are dense in $\mathbb C^n$. If $\tau(E)$ contains a non-real element $e_0$, then the map $(a,b)\in\mathbb R^2\mapsto a+b e_0$ is surjective onto $\mathbb C$, and rational pairs give a dense subset; taking products over $n$ gives a dense set of vectors of the form $\tau(x)$. If all $\tau(E)$ are real, then all entries of $M$ are real, and one uses D5 to reduce to real and imaginary parts; rational vectors in $\mathbb R^n$ are dense. Since $S$ is closed and contains a dense subset, it contains all of $\mathbb C^n$, which is the desired inequality.

---

## D8. `Formalism.UG.P.stdform_ext`

Let $F$ and $E$ be fields, let $F$ and $E$ be number fields, and let $E$ be an $F$-algebra. For every ring homomorphism $\iota:F\to\mathbb R$, there exists a ring homomorphism $\tau:E\to\mathbb C$ such that

$$
\tau\circ(\operatorname{algebraMap}F E)
=
(\operatorname{algebraMap}\mathbb R\mathbb C)\circ\iota.
$$

Proof: regard $\mathbb C$ as an $F$-algebra via the composite $F\xrightarrow{\iota}\mathbb R\to\mathbb C$. Since $E$ is a number field, it is algebraic over $\mathbb Q$, hence algebraic over $F$. Because $\mathbb C$ is algebraically closed, the chosen algebraic closure lift `IsAlgClosed.lift` gives an $F$-algebra homomorphism $E\to\mathbb C$. Its underlying ring homomorphism is $\tau$. The commutativity of the $F$-algebra structure gives exactly the stated equality with $\iota$.

---

## D9. `Formalism.UG.P.stdform_conj`

Let $n$ be finite with decidable equality, let $F,E$ be fields with $E$ an $F$-algebra, let $\sigma:E\to_{\mathbb A[F]}E$ be an $F$-algebra endomorphism, let $\tau:E\to\mathbb C$ be a ring homomorphism, and assume

$$
\tau\circ\sigma=\overline{\ \cdot\ }\circ\tau,
$$

i.e. $\tau(\sigma(e))=\overline{\tau(e)}$ for all $e$. Then for every $e\in E$,

$$
\tau(\sigma(e))=\overline{\tau(e)}.
$$

Proof: apply the assumed equality of ring homomorphisms to $e$.

---

## D10. `Formalism.UG.P.stdform_invol`

With the same hypotheses as D9, for every $e\in E$,

$$
\sigma(\sigma(e))=e.
$$

Proof: the ring homomorphism $\tau$ is injective. Compute

$$
\tau(\sigma(\sigma(e)))
=
\overline{\tau(\sigma(e))}
=
\overline{\overline{\tau(e)}}
=
\tau(e),
$$

using D9 twice. Injectivity of $\tau$ then gives $\sigma(\sigma(e))=e$.

---

## D11. `Formalism.UG.P.stdform_hform_map`

With the same hypotheses as D9, let $J$ be an $n\times n$ matrix over $E$, let $x:n\to E$, and let

$$
\operatorname{hform}(\sigma,J,x,x)
=
\sum_{i,j}\sigma(x_i)J_{ij}x_j.
$$

Then

$$
\tau\bigl(\operatorname{hform}(\sigma,J,x,x)\bigr)
=
\sum_{i,j}\overline{\tau(x_i)}\,(J.\mathrm{map}\,\tau)_{ij}\,\tau(x_j),
$$

where $J.\mathrm{map}\,\tau$ is the matrix with entries $\tau(J_{ij})$.

Proof: expand `hform`, apply $\tau$ to the finite sum and to each product, and use D9 to replace $\tau(\sigma(x_i))$ by $\overline{\tau(x_i)}$. The entry $\tau(J_{ij})$ is exactly $(J.\mathrm{map}\,\tau)_{ij}$.

---

## D12. `Formalism.UG.P.stdform_hform_fixed`

With the same hypotheses as D9, let $J$ be an $n\times n$ matrix over $E$, and assume $J$ is Hermitian with respect to $\sigma$:

$$
\operatorname{IsHerm}(\sigma,J),
$$

equivalently $\sigma(J_{ij})=J_{ji}$ for all $i,j$. Then for every $x:n\to E$,

$$
\sigma\bigl(\operatorname{hform}(\sigma,J,x,x)\bigr)
=
\operatorname{hform}(\sigma,J,x,x).
$$

Proof: expand $\sigma(\operatorname{hform})$. Apply $\sigma$ to the sum and product, use D10 to replace $\sigma(\sigma(x_i))$ by $x_i$, and use the Hermitian condition $\sigma(J_{ij})=J_{ji}$. After swapping the two finite summation indices, the resulting expression is the same as the original `hform`.

---

## D13. `Formalism.UG.P.stdform_Q_eq`

With the same hypotheses as D9, let $J$ be an $n\times n$ matrix over $E$, let $\iota:F\to\mathbb R$ be a ring homomorphism, and assume

$$
\tau\circ(\operatorname{algebraMap}F E)
=
(\operatorname{algebraMap}\mathbb R\mathbb C)\circ\iota.
$$

Let $x:n\to E$, $a\in F$, and assume

$$
\operatorname{algebraMap}F E(a)=\operatorname{hform}(\sigma,J,x,x).
$$

Then

$$
\operatorname{stdformQ}(J.\mathrm{map}\,\tau,\tau\circ x)=\iota(a).
$$

Proof: by D11, the left-hand side is the real part of

$$
\tau(\operatorname{hform}(\sigma,J,x,x)).
$$

Using the assumed equality $\operatorname{hform}(\sigma,J,x,x)=\operatorname{algebraMap}F E(a)$ and the compatibility of $\tau$ with $\iota$, this real part is $\iota(a)$.

---

## D14. `Formalism.UG.P.stdform_sig_diag`

Let $n$ be finite with decidable equality, let $p,q\in\mathbb N$, let $M$ be an $n\times n$ complex matrix, let $e:n\simeq \operatorname{Fin}p\oplus\operatorname{Fin}q$, let $P\in GL(\operatorname{Fin}p\oplus\operatorname{Fin}q,\mathbb C)$, and assume

$$
P^H\,(M.\mathrm{reindex}(e,e))\,P=J_{p,q}.
$$

Then for every $y:n\to\mathbb C$, there exists $x:\operatorname{Fin}p\oplus\operatorname{Fin}q\to\mathbb C$ such that:
1. if $y\neq 0$, then $x\neq 0$;
2. 

$$
\operatorname{stdformQ}(M,y)
=
\sum_{i\in\operatorname{Fin}p}\|x_{\mathrm{inl}(i)}\|^2
-
\sum_{j\in\operatorname{Fin}q}\|x_{\mathrm{inr}(j)}\|^2.
$$

Here $\|z\|^2$ is `Complex.normSq z`.

Proof: put $y'=y\circ e^{-1}$. Since $P$ is invertible, choose $x$ with $y'=P x$. Then use D4 to replace $M,y$ by the reindexed matrix and $y'$. Use D3 to write `stdformQ` as the real part of a dot product. Substitute $y'=P x$, use the assumed equality $P^H(M.\mathrm{reindex}(e,e))P=J_{p,q}$, and expand the block diagonal matrix $J_{p,q}$. The diagonal entries contribute $+1$ on the $\operatorname{Fin}p$ block and $-1$ on the $\operatorname{Fin}q$ block; D6 converts $\operatorname{Re}(\overline z z)$ to `Complex.normSq z`. The implication $y\neq0\Rightarrow x\neq0$ follows from invertibility of $P$ and the bijection $e$.

---

## D15. `Formalism.UG.P.stdform_sig_pos`

Let $p\in\mathbb N$, let $M$ be an $n\times n$ complex matrix, and assume $M$ has signature $(p,0)$, i.e. `HasSignature M p 0`. Then for every nonzero $y:n\to\mathbb C$,

$$
0<\operatorname{stdformQ}(M,y).
$$

Proof: unfold `HasSignature M p 0` to obtain $e$ and $P$ as in D14. Apply D14 to get $x$ with $y\neq0\Rightarrow x\neq0$ and the diagonal formula. Since $q=0$, the negative sum is empty. Because $x\neq0$, some coordinate in the $\operatorname{Fin}p$ block is nonzero; its squared norm is positive, all other squared norms are nonnegative, so the whole sum is positive.

---

## D16. `Formalism.UG.P.stdform_sig_neg`

Let $q\in\mathbb N$, let $M$ be an $n\times n$ complex matrix, and assume $M$ has signature $(0,q)$, i.e. `HasSignature M 0 q`. Then for every nonzero $y:n\to\mathbb C$,

$$
\operatorname{stdformQ}(M,y)<0.
$$

Proof: unfold `HasSignature M 0 q` to obtain $e$ and $P$ as in D14. Apply D14 to get $x$ with $y\neq0\Rightarrow x\neq0$ and the diagonal formula. Since $p=0$, the positive sum is empty. Because $x\neq0$, some coordinate in the $\operatorname{Fin}q$ block is nonzero, so the negative sum is strictly negative. Hence `stdformQ` is negative.

---

## D17. `Formalism.UG.P.stdform_sig_one`

The identity matrix has signature $(\#n,0)$:

$$
\operatorname{HasSignature}(1_n,\#n,0).
$$

Proof: choose an equivalence $e:n\simeq \operatorname{Fin}(\#n)\oplus\operatorname{Fin}0$ and take $P=1$. After reindexing, the identity matrix is the identity matrix on $\operatorname{Fin}(\#n)\oplus\operatorname{Fin}0$. Its conjugate transpose times itself is again the identity, which is exactly $J_{\#n,0}$. This is checked entrywise on the two summands.

---

## D18. `Formalism.UG.P.stdform_sig_neg_one`

The negative identity matrix has signature $(0,\#n)$:

$$
\operatorname{HasSignature}(-1_n,0,\#n).
$$

Proof: choose an equivalence $e:n\simeq \operatorname{Fin}0\oplus\operatorname{Fin}(\#n)$ and take $P=1$. After reindexing, the negative identity matrix is the negative identity on $\operatorname{Fin}0\oplus\operatorname{Fin}(\#n)$, which is exactly $J_{0,\#n}$. This is checked entrywise.

---

## D19. `Formalism.UG.P.definite_form_signature`

This theorem has type `Formalism.UG.DefSig`. Explicitly, it states the following.

Let $F,E$ be fields, let $E$ be an $F$-algebra, let $n$ be finite with decidable equality, let $\sigma:E\to_{\mathbb A[F]}E$ be an $F$-algebra endomorphism, let $J$ be an $n\times n$ matrix over $E$, let $\iota:F\to\mathbb R$ be a ring homomorphism, and let $\tau:E\to\mathbb C$ be a ring homomorphism. Assume:
1. $\tau\circ\sigma=\overline{\ \cdot\ }\circ\tau$;
2. $\tau\circ(\operatorname{algebraMap}F E)=(\operatorname{algebraMap}\mathbb R\mathbb C)\circ\iota$;
3. every fixed point of $\sigma$ lies in the image of $F$: for all $e\in E$, if $\sigma(e)=e$, then there exists $a\in F$ with $\operatorname{algebraMap}F E(a)=e$;
4. $J$ is Hermitian with respect to $\sigma$, i.e. `IsHerm σ J`;
5. the determinant of $J$ is a unit.

Then

$$
\operatorname{IsDefiniteAt}(\sigma,J,\iota)
\iff
\Bigl(
\operatorname{HasSignature}(J.\mathrm{map}\,\tau,\#n,0)
\ \lor\
\operatorname{HasSignature}(J.\mathrm{map}\,\tau,0,\#n)
\Bigr).
$$

Here `IsDefiniteAt` is the disjunction: either the quadratic form $x\mapsto \operatorname{hform}(\sigma,J,x,x)$ is positive at every nonzero $x$, with values in $F$ whose image under $\iota$ is positive, or it is negative at every nonzero $x$, with values whose image under $\iota$ is negative.

Proof.

First, from Hermitianness of $J$, one obtains the entrywise relation $\sigma(J_{ij})=J_{ji}$. For every $x:n\to E$, D12 shows that $\operatorname{hform}(\sigma,J,x,x)$ is fixed by $\sigma$. By assumption 3, it therefore lies in the image of $F$: there exists $a\in F$ with

$$
\operatorname{algebraMap}F E(a)=\operatorname{hform}(\sigma,J,x,x).
$$

Also, if $x\neq0$, then $\tau\circ x\neq0$ because $\tau$ is injective.

Assume first that the form is positive definite. For every nonzero $x$, choose $a$ as above with $\iota(a)>0$. By D13,

$$
\operatorname{stdformQ}(J.\mathrm{map}\,\tau,\tau\circ x)=\iota(a)>0.
$$

Thus the hypothesis of D7 holds with $c=1$. D7 gives that $y\mapsto \operatorname{stdformQ}(J.\mathrm{map}\,\tau,y)$ is nonnegative for all $y$. The matrix $J.\mathrm{map}\,\tau$ is Hermitian with respect to complex conjugation, and its determinant is a unit because $\tau$ preserves determinants and $J$ has unit determinant. Apply `signature_exists` to obtain a signature $(p,q)$ of $J.\mathrm{map}\,\tau$. Apply `sig_data` to get $\#n=p+q$ and a matrix $Q$ with

$$
Q^H (J.\mathrm{map}\,\tau) Q=J_{p,q}.
$$

If $q>0$, take the standard basis vector at the first negative coordinate and let $z=Qz_0$. Then `sig_quad` gives $z^H (J.\mathrm{map}\,\tau) z=-1$, so its real part is $-1$, contradicting nonnegativity from D7. Hence $q=0$. Then $p=\#n$, so $J.\mathrm{map}\,\tau$ has signature $(\#n,0)$. This gives the left disjunct.

The negative definite case is analogous. For nonzero $x$, D13 gives $\operatorname{stdformQ}(J.\mathrm{map}\,\tau,\tau\circ x)=\iota(a)<0$. Apply D7 with $c=-1$ to get $\operatorname{stdformQ}(J.\mathrm{map}\,\tau,y)\le0$ for all $y$. Obtain a signature $(p,q)$ and $Q$ as above. If $p>0$, take the first positive standard basis vector and let $z=Qz_0$. Then `sig_quad` gives $z^H (J.\mathrm{map}\,\tau) z=1$, so its real part is $1$, contradicting nonpositivity. Hence $p=0$, so $q=\#n$, giving the right disjunct.

Conversely, suppose $J.\mathrm{map}\,\tau$ has signature $(\#n,0)$. For any nonzero $x$, choose $a$ with $\operatorname{hform}(\sigma,J,x,x)=\operatorname{algebraMap}F E(a)$. By D13,

$$
\operatorname{stdformQ}(J.\mathrm{map}\,\tau,\tau\circ x)=\iota(a).
$$

Since $x\neq0$, $\tau\circ x\neq0$. By D15, the left-hand side is positive. Hence $\iota(a)>0$, so the form is positive definite. If instead the signature is $(0,\#n)$, D16 gives that the left-hand side is negative, so $\iota(a)<0$, and the form is negative definite. Thus `IsDefiniteAt` holds.

---

## D20. `Formalism.UG.P.standard_hermitian_form_definite`

This theorem has type `Formalism.UG.StdFormDef`. Explicitly, it states the following.

Let $F,E$ be number fields, let $E$ be an $F$-algebra, let $n$ be finite with decidable equality, and let $\sigma:E\to_{\mathbb A[F]}E$ be an $F$-algebra endomorphism. Assume:
1. for every ring homomorphism $\tau:E\to\mathbb C$,
   

$$
\tau\circ\sigma=\overline{\ \cdot\ }\circ\tau;
$$

2. every fixed point of $\sigma$ lies in the image of $F$;
3. $F$ is totally real, i.e. `NumberField.IsTotallyReal F`.

Then

$$
\operatorname{IsHerm}(\sigma,1_n)
\ \land\
\operatorname{IsTotDef}(\sigma,1_n)
\ \land\
\operatorname{IsTotDef}(\sigma,-1_n).
$$

Here `IsTotDef` means that $F$ is totally real and that for every $\iota:F\to\mathbb R$, the form is definite at $\iota$ (either positive definite or negative definite).

Proof.

The identity matrix is Hermitian with respect to $\sigma$: this is exactly `cT_one`.

The negative identity matrix is also Hermitian with respect to $\sigma$. Indeed, `cT σ (-1)` has entries $\sigma((-1)_{ji})$. If $i=j$, this is $\sigma(-1)=-1$; if $i\neq j$, this is $\sigma(0)=0$. Thus `cT σ (-1) = -1`.

Now fix a real embedding $\iota:F\to\mathbb R$. By D8, choose $\tau:E\to\mathbb C$ with

$$
\tau\circ(\operatorname{algebraMap}F E)
=
(\operatorname{algebraMap}\mathbb R\mathbb C)\circ\iota.
$$

For the identity matrix, apply D19 with $J=1$. The Hermitian condition holds as above, and the determinant of $1$ is a unit. The signature condition needed is

$$
\operatorname{HasSignature}((1_n).\mathrm{map}\,\tau,\#n,0).
$$

Since $\tau(1)=1$, $(1_n).\mathrm{map}\,\tau=1_n$, and D17 gives exactly this signature. Hence D19 yields that the form for $1_n$ is positive definite at $\iota$. Since $\iota$ was arbitrary, $\operatorname{IsTotDef}(\sigma,1_n)$ holds, using the assumed total reality of $F$.

For the negative identity matrix, apply D19 with $J=-1_n$. The Hermitian condition holds as above. The determinant of $-1_n$ is a unit, since it is a nonzero element of a field. We need

$$
\operatorname{HasSignature}((-1_n).\mathrm{map}\,\tau,0,\#n).
$$

Because $\tau(-1)=-1$, $(-1_n).\mathrm{map}\,\tau=-1_n$, and D18 gives this signature. Therefore D19 yields that the form for $-1_n$ is negative definite at $\iota$. Since $\iota$ was arbitrary, $\operatorname{IsTotDef}(\sigma,-1_n)$ holds, again using the assumed total reality of $F$.

Combining the Hermitian identity, the total definiteness of $1_n$, and the total definiteness of $-1_n$, gives the stated conjunction.
