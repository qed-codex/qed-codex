---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/IndefiniteUnitaryPreservesForm.lean"
declarations: ["Formalism.REAL.isUnit_signature_matrix", "Formalism.REAL.signature_matrix_inv_self", "Formalism.REAL.exp_signature_conj", "Formalism.REAL.isSelfAdjoint_of_conjTranspose_eq", "Formalism.REAL.exp_injective_hermitian", "Formalism.REAL.exp_conjTranspose_of_hermitian", "Formalism.REAL.matrix_exp_neg_mul_exp", "Formalism.REAL.matrix_exp_mul_exp_neg", "Formalism.REAL.exp_add_self", "Formalism.REAL.eq_of_add_self_eq_add_self", "Formalism.REAL.indefinite_unitary_preserves_form", "Formalism.REAL.conjTranspose_mul_self_pos_facts", "Formalism.REAL.hermitian_of_mem_hermitian_part", "Formalism.REAL.polar_decomposition_unique", "Formalism.REAL.polar_decomposition_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cc50d7a0521a248e1ff20bb9bcc2100111533d4bdede2d5a116315931240cbfe", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 8, "verified": 15, "wrong": 3}
---

# Setting

Throughout, $n:\mathbb N$ is an implicit natural-number variable, and all matrices are square matrices over $\mathbb C$ indexed by $\operatorname{Fin} n$. Write $M_n=\operatorname{Mat}_{n}(\mathbb C)$, $1$ for the identity matrix, $A^H$ for `Aᴴ`, $\exp(A)$ for `NormedSpace.exp A`, and $\log(P)$ for `CFC.log P`. The predicates `inUJ`, `inG`, `inP`, `Kset`, and `Polar`, and the matrix `Jm ε`, are those from the reference material. All declarations are in the namespace `Formalism.REAL`. The module is a `noncomputable section`; in particular `polarLog` is noncomputable. The matrix type $M_n$ lies in `Type` (universe 0); no universe-polymorphic variables occur.

## D1. `Formalism.REAL.isUnit_signature_matrix`

For every $n$ and every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, the matrix `Jm ε` is a unit in $M_n$, i.e.

$$
\operatorname{IsUnit}(\mathtt{Jm}\,\varepsilon).
$$

The proof shows `Jm ε * Jm ε = 1` by a diagonal calculation: `Jm ε` is diagonal with entries $1$ and $-1$, so its square is the identity. Hence `Jm ε` is its own inverse, giving the unit structure.

## D2. `Formalism.REAL.signature_matrix_inv_self`

For every $n$ and every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$,

$$
(\mathtt{Jm}\,\varepsilon)^{-1}=\mathtt{Jm}\,\varepsilon.
$$

The proof applies the criterion that a left inverse is the inverse to the identity `Jm ε * Jm ε = 1`.

## D3. `Formalism.REAL.exp_signature_conj`

For every $n$, every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, and every $A\in M_n$,

$$
\exp(\mathtt{Jm}\,\varepsilon * A * \mathtt{Jm}\,\varepsilon)
=
\mathtt{Jm}\,\varepsilon * \exp(A) * \mathtt{Jm}\,\varepsilon.
$$

The proof uses the conjugation formula for the matrix exponential by a unit, applied to the unit `Jm ε` from D1, and then replaces the inverse of `Jm ε` by `Jm ε` using D2.

## D4. `Formalism.REAL.isSelfAdjoint_of_conjTranspose_eq`

For every $A\in M_n$, if

$$
A^H=A,
$$

then

$$
\operatorname{IsSelfAdjoint} A.
$$

The proof is immediate: for matrices the star operation is conjugate transpose, so the hypothesis is exactly the defining equality for self-adjointness.

## D5. `Formalism.REAL.exp_injective_hermitian`

For every $A,B\in M_n$, if

$$
A^H=A,\qquad B^H=B,\qquad \exp(A)=\exp(B),
$$

then

$$
A=B.
$$

The proof applies the continuous functional calculus logarithm `CFC.log` to the equality $\exp(A)=\exp(B)$. Using D4, the hypotheses $A^H=A$ and $B^H=B$ identify $A$ and $B$ as self-adjoint, so `CFC.log_exp` gives $\log(\exp A)=A$ and $\log(\exp B)=B$. The equality of logarithms therefore yields $A=B$.

## D6. `Formalism.REAL.exp_conjTranspose_of_hermitian`

For every $A\in M_n$, if $A^H=A$, then

$$
(\exp A)^H=\exp A.
$$

The proof rewrites $(\exp A)^H$ using the identity for the conjugate transpose of a matrix exponential, and then substitutes $A^H=A$.

## D7. `Formalism.REAL.matrix_exp_neg_mul_exp`

For every $A\in M_n$,

$$
\exp(-A)*\exp(A)=1.
$$

The proof uses the addition formula for the exponential for commuting matrices, applied to $-A$ and $A$, which commute. Their sum is $0$, and $\exp(0)=1$.

## D8. `Formalism.REAL.matrix_exp_mul_exp_neg`

For every $A\in M_n$,

$$
\exp(A)*\exp(-A)=1.
$$

This is the same argument as D7, using that $A$ and $-A$ commute and $A+(-A)=0$.

## D9. `Formalism.REAL.exp_add_self`

For every $A\in M_n$,

$$
\exp(A+A)=\exp(A)*\exp(A).
$$

The proof applies the addition formula for the exponential to the two commuting matrices $A$ and $A$.

## D10. `Formalism.REAL.eq_of_add_self_eq_add_self`

For every $A,B\in M_n$, if

$$
A+A=B+B,
$$

then

$$
A=B.
$$

The proof works entrywise. From the equality of entries of $A+A$ and $B+B$, it takes the linear combination with coefficient $1/2$ to obtain equality of the corresponding entries of $A$ and $B$.

## D11. `Formalism.REAL.spectrum_pos_of_posSemidef_unit`

For every $P\in M_n$, if $P$ is positive semidefinite and $P$ is a unit, then every real number $x$ in the real spectrum of $P$ satisfies

$$
0<x.
$$

The proof first obtains $0\le x$ from positive semidefiniteness of $P$. It then shows $x\ne0$: if $x=0$ were in the spectrum, then $P$ would not be a unit. Combining $0\le x$ and $x\ne0$ gives $0<x$.

## D12. `Formalism.REAL.exp_log_of_pos_spectrum`

For every $P\in M_n$, if $P$ is self-adjoint and every real spectral value of $P$ is positive,

$$
\forall x\in \operatorname{spectrum}_{\mathbb R}(P),\quad 0<x,
$$

then

$$
\exp(\log(P))=P,
$$

where $\log(P)$ is `CFC.log P`.
The proof shows that `CFC.log P` is self-adjoint, identifies the functional-calculus exponential with the matrix exponential on self-adjoint elements, and composes the functional calculus with the real functions $\exp$ and $\log$. On the positive real spectrum, $\exp(\log x)=x$ by `Real.exp_log`; the functional-calculus congruence then gives the result.

## D13. `Formalism.REAL.indefinite_unitary_preserves_form`

For every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and every $g\in M_n$, if

$$
\mathtt{inUJ}\,\varepsilon\,g,
$$

i.e. $g^H * \mathtt{Jm}\,\varepsilon * g=\mathtt{Jm}\,\varepsilon$, then

$$
g*\mathtt{Jm}\,\varepsilon*g^H=\mathtt{Jm}\,\varepsilon
$$

and

$$
\operatorname{IsUnit} g.
$$

The proof uses the hypothesis to compute

$$
(\mathtt{Jm}\,\varepsilon*g^H*\mathtt{Jm}\,\varepsilon)*g=1.
$$

It then obtains the reverse product identity by commutativity of the two-sided inverse condition, so $g$ is a unit. Finally, multiplying the inverse identity on the left and right by $\mathtt{Jm}\,\varepsilon$ and using $\mathtt{Jm}\,\varepsilon^2=1$ gives $g*\mathtt{Jm}\,\varepsilon*g^H=\mathtt{Jm}\,\varepsilon$.

## D14. `Formalism.REAL.polarLog`

This is a noncomputable definition. For an implicit $n:\mathbb N$ and an explicit matrix $g\in M_n$, it defines

$$
\mathtt{polarLog}(g)
=
\left(\frac12:\mathbb R\right)\bullet \log(g^H*g),
$$

where $\log$ is `CFC.log`, and the scalar multiplication is real scalar multiplication on complex matrices. Thus `polarLog g` is one half of the functional-calculus logarithm of $g^H*g$.

## D15. `Formalism.REAL.polar_log_hermitian`

For every $g\in M_n$,

$$
(\mathtt{polarLog}(g))^H=\mathtt{polarLog}(g).
$$

The proof notes that `CFC.log (g^H*g)` is self-adjoint, and that a real scalar multiple of a self-adjoint element is self-adjoint. Hence `polarLog g` is self-adjoint.

## D16. `Formalism.REAL.polarLog_add_self_eq_log`

For every $g\in M_n$,

$$
\mathtt{polarLog}(g)+\mathtt{polarLog}(g)
=
\log(g^H*g).
$$

The proof unfolds `polarLog` and combines the two scalar multiplications: $\frac12+\frac12=1$.

## D17. `Formalism.REAL.conjTranspose_mul_self_pos_facts`

For every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and every $g\in M_n$, if

$$
\mathtt{inUJ}\,\varepsilon\,g,
$$

then

$$
\operatorname{IsSelfAdjoint}(g^H*g)
$$

and

$$
\operatorname{IsUnit}(g^H*g)
$$

and

$$
\forall x\in \operatorname{spectrum}_{\mathbb R}(g^H*g),\quad 0<x.
$$

The proof first applies D13 to get that $g$ is a unit. Hence $g^H$ is a unit and $g^H*g$ is a unit. It also uses the standard facts that $g^H*g$ is self-adjoint and positive semidefinite. Applying D11 to $g^H*g$ gives the strict positivity of all real spectral values.

## D18. `Formalism.REAL.exp_polarLog_double`

For every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and every $g\in M_n$, if

$$
\mathtt{inUJ}\,\varepsilon\,g,
$$

then

$$
\exp(\mathtt{polarLog}(g)+\mathtt{polarLog}(g))=g^H*g.
$$

The proof rewrites the left side using D16 to $\exp(\log(g^H*g))$. By D17, $g^H*g$ is self-adjoint and has positive real spectrum, so D12 gives $\exp(\log(g^H*g))=g^H*g$.

## D19. `Formalism.REAL.polar_log_anticommutes_signature`

For every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and every $g\in M_n$, if

$$
\mathtt{inUJ}\,\varepsilon\,g,
$$

then

$$
\mathtt{Jm}\,\varepsilon * \mathtt{polarLog}(g) * \mathtt{Jm}\,\varepsilon
=
-\mathtt{polarLog}(g).
$$

The proof sets $L=\mathtt{polarLog}(g)$. It uses D15 for $L^H=L$, D18 for $\exp(L+L)=g^H*g$, and D13 for $g*\mathtt{Jm}\,\varepsilon*g^H=\mathtt{Jm}\,\varepsilon$, together with the defining equality $g^H*\mathtt{Jm}\,\varepsilon*g=\mathtt{Jm}\,\varepsilon$. From these it obtains the inverse identity

$$
(\mathtt{Jm}\,\varepsilon*(g^H*g)*\mathtt{Jm}\,\varepsilon)*(g^H*g)=1.
$$

Using D7, this gives

$$
\exp(-(L+L))=\mathtt{Jm}\,\varepsilon*(g^H*g)*\mathtt{Jm}\,\varepsilon.
$$

On the other hand, D3 gives

$$
\exp(\mathtt{Jm}\,\varepsilon*(L+L)*\mathtt{Jm}\,\varepsilon)
=
\mathtt{Jm}\,\varepsilon*\exp(L+L)*\mathtt{Jm}\,\varepsilon,
$$

which equals the same matrix. Both $\mathtt{Jm}\,\varepsilon*(L+L)*\mathtt{Jm}\,\varepsilon$ and $-(L+L)$ are self-adjoint, so D5 gives

$$
\mathtt{Jm}\,\varepsilon*(L+L)*\mathtt{Jm}\,\varepsilon=-(L+L).
$$

Finally, D10 is used to halve this equality and obtain

$$
\mathtt{Jm}\,\varepsilon*L*\mathtt{Jm}\,\varepsilon=-L.
$$

## D20. `Formalism.REAL.polarLog_mem_hermitian_part`

For every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and every $g\in M_n$, if

$$
\mathtt{inUJ}\,\varepsilon\,g,
$$

then

$$
\mathtt{inP}\,\varepsilon\,(\mathtt{polarLog}(g)).
$$

The proof uses D19 to get the anticommutation

$$
\mathtt{Jm}\,\varepsilon*L*\mathtt{Jm}\,\varepsilon=-L,
$$

where $L=\mathtt{polarLog}(g)$. From this it derives

$$
L*\mathtt{Jm}\,\varepsilon
=
-(\mathtt{Jm}\,\varepsilon*L)
$$

by inserting $\mathtt{Jm}\,\varepsilon^2=1$. D15 gives $L^H=L$, so

$$
L^H*\mathtt{Jm}\,\varepsilon+\mathtt{Jm}\,\varepsilon*L
=
L*\mathtt{Jm}\,\varepsilon+\mathtt{Jm}\,\varepsilon*L
=0.
$$

Thus the `inG` condition holds, and together with the anticommutation this gives `inP ε L`.

## D21. `Formalism.REAL.mul_exp_neg_polarLog_mem_compact`

For every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and every $g\in M_n$, if

$$
\mathtt{inUJ}\,\varepsilon\,g,
$$

then

$$
g*\exp(-\mathtt{polarLog}(g))\in \mathtt{Kset}\,\varepsilon.
$$

The proof sets $L=\mathtt{polarLog}(g)$. D18 and D9 give

$$
\exp(L)*\exp(L)=g^H*g.
$$

D7 and D8 give the inverse identities

$$
\exp(-L)*\exp(L)=1,\qquad \exp(L)*\exp(-L)=1.
$$

D6, using that $-L$ is self-adjoint by D15, gives $(\exp(-L))^H=\exp(-L)$. D3 and D19 give

$$
\exp(-L)=\mathtt{Jm}\,\varepsilon*\exp(L)*\mathtt{Jm}\,\varepsilon.
$$

These identities show first that $g*\exp(-L)$ is unitary:

$$
(g*\exp(-L))^H*(g*\exp(-L))=1.
$$

Second, using D13 and $\exp(L)*\exp(L)=g^H*g$, one checks

$$
(g*\exp(-L))*\mathtt{Jm}\,\varepsilon
=
\mathtt{Jm}\,\varepsilon*(g*\exp(-L)).
$$

Thus $g*\exp(-L)$ is unitary and commutes with $\mathtt{Jm}\,\varepsilon$, which is exactly membership in `Kset ε`.

## D22. `Formalism.REAL.polar_decomposition_eq`

For every $g\in M_n$,

$$
g
=
g*\exp(-\mathtt{polarLog}(g))*\exp(\mathtt{polarLog}(g)).
$$

The proof uses associativity of matrix multiplication and D7, which gives

$$
\exp(-\mathtt{polarLog}(g))*\exp(\mathtt{polarLog}(g))=1.
$$

Hence the right side reduces to $g$.

## D23. `Formalism.REAL.hermitian_of_mem_hermitian_part`

For every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and every $X\in M_n$, if

$$
\mathtt{inP}\,\varepsilon\,X,
$$

then

$$
X^H=X.
$$

The proof uses the two defining parts of `inP ε X`: the `inG` condition

$$
X^H*\mathtt{Jm}\,\varepsilon+\mathtt{Jm}\,\varepsilon*X=0
$$

and the anticommutation

$$
X*\mathtt{Jm}\,\varepsilon=-(\mathtt{Jm}\,\varepsilon*X).
$$

These imply $X^H*\mathtt{Jm}\,\varepsilon=X*\mathtt{Jm}\,\varepsilon$. Multiplying on the right by $\mathtt{Jm}\,\varepsilon$ and using $\mathtt{Jm}\,\varepsilon^2=1$ gives $X^H=X$.

## D24. `Formalism.REAL.polar_decomposition_unique`

For every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$ and matrices $k,k',X,X'\in M_n$, if

$$
k\in \mathtt{Kset}\,\varepsilon,\qquad
k'\in \mathtt{Kset}\,\varepsilon,\qquad
\mathtt{inP}\,\varepsilon\,X,\qquad
\mathtt{inP}\,\varepsilon\,X',
$$

and

$$
k*\exp(X)=k'*\exp(X'),
$$

then

$$
k=k'\quad\text{and}\quad X=X'.
$$

The proof first uses D23 to get $X^H=X$ and $X'^H=X'$. Since $k,k'$ lie in `Kset ε`, they are unitary. For any unitary $c$ and self-adjoint $Y$, one has

$$
(c*\exp(Y))^H*(c*\exp(Y))=\exp(Y+Y),
$$

using D6, D9, and $c^H*c=1$. Applying this to both sides of the equality $k*\exp(X)=k'*\exp(X')$ yields

$$
\exp(X+X)=\exp(X'+X').
$$

D5, using that $X+X$ and $X'+X'$ are self-adjoint, gives $X+X=X'+X'$, and D10 gives $X=X'$. Substituting this into the original equality, and multiplying on the right by $\exp(-X)$, gives $k=k'$ by D8.

## D25. `Formalism.REAL.continuousOn_polarLog`

For every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, the function

$$
g\longmapsto \mathtt{polarLog}(g)
$$

is continuous on the set

$$
\{g\in M_n\mid \mathtt{inUJ}\,\varepsilon\,g\}.
$$

The proof notes that $g\mapsto g^H*g$ is continuous. On the set where `inUJ ε g` holds, D17 shows that $g^H*g$ is self-adjoint and a unit, so the continuous-on-log theorem for the continuous functional calculus applies to the composition $g\mapsto \log(g^H*g)$. Multiplying by the constant scalar $1/2$ preserves continuity, giving continuity of `polarLog`.

## D26. `Formalism.REAL.polar_decomposition_holds`

The theorem has conclusion

$$
\mathtt{Polar}.
$$

It proves the proposition `Formalism.REAL.Polar` for every $n$ and every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$. The proof has three parts, corresponding to the three conjuncts in the reference definition of `Polar`.

First, for every $g$ with `inUJ ε g`, choose

$$
k=g*\exp(-\mathtt{polarLog}(g)),\qquad X=\mathtt{polarLog}(g).
$$

D21 gives $k\in\mathtt{Kset}\,\varepsilon$, D20 gives $\mathtt{inP}\,\varepsilon\,X$, and D22 gives $g=k*\exp(X)$. This proves existence of the polar decomposition.

Second, uniqueness of such decompositions is exactly D24.

Third, choose $L=\mathtt{polarLog}$. D25 gives continuity of $L$ on $\{g\mid \mathtt{inUJ}\,\varepsilon\,g\}$. For every $g$ in that set, D20 gives $\mathtt{inP}\,\varepsilon\,(L\,g)$, and D21 gives $g*\exp(-L\,g)\in\mathtt{Kset}\,\varepsilon$. These are precisely the required properties of the continuous logarithm map in `Polar`.
