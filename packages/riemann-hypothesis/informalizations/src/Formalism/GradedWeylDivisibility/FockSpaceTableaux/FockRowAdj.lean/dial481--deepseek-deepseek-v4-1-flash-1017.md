---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockRowAdj.lean"
declarations: ["Formalism.GradedWeylDivisibility.LFocks_rowMat", "Formalism.GradedWeylDivisibility.LFocks_rowAct_eq_sub", "Formalism.GradedWeylDivisibility.LFocks_rowMat_conjTranspose", "Formalism.GradedWeylDivisibility.fischerInnerRowActionAdjoint"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6b1cb218338e358073c1850aa829b0e04c62e834b43958e83112ead50b37fca7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is placed in a `noncomputable section`. It opens the namespaces `MvPolynomial` and `Formalism.REAL`, and all declarations below live in the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or global assumptions. Each declaration introduces its own natural numbers $r,n$, and a matrix $g$ over $\mathbb C$ where applicable.

All types appearing in the declarations are ordinary data types in `Type`: the matrix types and polynomial types over $\mathbb C$ are not universe-polymorphic here. The proposition `FockRowAdj` is a `Prop`, so the theorem D4 is a proof of a proposition.

### D1. `Formalism.GradedWeylDivisibility.LFocks_rowMat`

This defines a matrix indexed by pairs $(a,i)$ and $(b,j)$, where $a,b\in \operatorname{Fin} r$ and $i,j\in \operatorname{Fin} n$.

Parameters:
- implicit: $r:\mathbb N$, $n:\mathbb N$;
- explicit: $g:\operatorname{Matrix}(\operatorname{Fin} r)(\operatorname{Fin} r)\,\mathbb C$.

There are no additional assumptions. The result is a matrix

$$
M : \operatorname{Matrix}(\operatorname{Fin} r\times \operatorname{Fin} n)(\operatorname{Fin} r\times \operatorname{Fin} n)\,\mathbb C.
$$

Its entry at row $v=(a,i)$ and column $w=(b,j)$ is

$$
M_{v,w} =
\begin{cases}
g_{a b}, & i=j,\\
0, & i\ne j.
\end{cases}
$$

Thus it is the block matrix obtained by placing the matrix $g$ in the row-index direction and using the identity condition in the column-index direction.

### D2. `Formalism.GradedWeylDivisibility.LFocks_rowAct_eq_sub`

For natural numbers $r,n$ and a matrix $g:\operatorname{Matrix}(\operatorname{Fin} r)(\operatorname{Fin} r)\,\mathbb C$, the theorem states the equality of $\mathbb C$-algebra endomorphisms of $\operatorname{MvPolynomial}(\operatorname{Fin} r\times \operatorname{Fin} n)\,\mathbb C$:

$$
\operatorname{rowAct}_{\mathbb C,n}(g)
=
\operatorname{sub}\bigl(\operatorname{LFocks\_rowMat}_n(g)\bigr).
$$

Here `rowAct` is the algebra homomorphism induced by the row action of $g$, and `sub` is applied to the enlarged matrix `LFocks_rowMat` built from $g$. There are no additional hypotheses.

Proof: the equality is checked on polynomial variables using `MvPolynomial.algHom_ext`. For a variable indexed by $v=(a,i)$, the `rowAct` side sends it to

$$
\sum_{b:\operatorname{Fin} r} g_{a b}\,X_{(b,i)}.
$$

The `sub` side sends it to a sum over all pairs $(b,j)\in \operatorname{Fin} r\times \operatorname{Fin} n$. Rewriting the product sum using `Fintype.sum_prod_type`, and then using `Finset.sum_eq_single` on the second coordinate, only the term with $j=i$ survives, because the enlarged matrix entry vanishes unless the column coordinates agree. The resulting sum is exactly the same as the `rowAct` image.

### D3. `Formalism.GradedWeylDivisibility.LFocks_rowMat_conjTranspose`

For natural numbers $r,n$ and a matrix $g:\operatorname{Matrix}(\operatorname{Fin} r)(\operatorname{Fin} r)\,\mathbb C$, the theorem states

$$
\bigl(\operatorname{LFocks\_rowMat}_n(g)\bigr)^*
=
\operatorname{LFocks\_rowMat}_n(g^*),
$$

where ${}^*$ denotes conjugate transpose. Both sides are matrices indexed by $\operatorname{Fin} r\times \operatorname{Fin} n$. There are no additional hypotheses.

Proof: the proof uses matrix extensionality on entries. For rows $v=(a,i)$ and $w=(b,j)$, the $(v,w)$-entry of the conjugate transpose of `LFocks_rowMat g` is the conjugate of the $(w,v)$-entry of `LFocks_rowMat g`. If $i=j$, this is $\overline{g_{b a}}$; if $i\ne j$, it is $0$. The right side is the `LFocks_rowMat` construction applied to $g^*$, whose $(a,b)$-entry is $\overline{g_{b a}}$. A case split on $i=j$ gives the same entries on both sides; in the unequal case both sides reduce to zero.

### D4. `Formalism.GradedWeylDivisibility.fischerInnerRowActionAdjoint`

The theorem has no parameters and its conclusion is the proposition

$$
\texttt{FockRowAdj}.
$$

Equivalently, it proves the adjointness property of the row action with respect to the Fischer inner product, as encoded by `FockRowAdj`.

Proof: the proof expands the defining universal statement of `FockRowAdj` and introduces natural numbers $r,n$, a matrix $g$, and polynomials $f,h$. It first rewrites both occurrences of `rowAct` using D2: the left occurrence for $g$ and the right occurrence for $g^*$. Then it applies the reference theorem `Formalism.GradedWeylDivisibility.LFocks_subAdj` with the matrix `LFocks_rowMat g`, converting the left Fischer inner product against the substitution by `LFocks_rowMat g` into the right Fischer inner product against substitution by its conjugate transpose. Finally, it applies D3 to identify that conjugate transpose with `LFocks_rowMat g.conjTranspose`. These rewrites match the two sides and prove the required adjointness statement.
