---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/SumOfSquaresIdentityHolds.lean"
declarations: ["Formalism.REAL.WDA_sgn_symm", "Formalism.REAL.WDA_norm", "Formalism.REAL.WDA_op", "Formalism.REAL.sumOfSquaresIdentity_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "55c70e67552c833d5e8540a495dd006cbbc330f06c59a34f7ea0b40ebdc859d9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.REAL` and in a `noncomputable` section. It opens the scoped notation `InnerProductSpace` and opens `Finset`. All sums written below are finite sums over the indicated indices in `Fin n`, i.e. over the whole finite type.

For D1–D3, the ambient variables are:

- $V$ is an arbitrary type in any universe (`Type*`, not forced to be `Type`), equipped with a normed additive commutative group structure and a complex inner-product-space structure over $\mathbb C$;
- $n$ is a natural number;
- $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$;
- $E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{End}_{\mathbb C}(V)$.

These parameters are implicit except where explicitly redeclared in a declaration. The reference definitions `sgn`, `IsUnitary`, `Cas`, `CasK`, and `SumSq` are used.

D4 has no ambient parameters: it proves the closed proposition `Formalism.REAL.SumSq`. In the definition of `SumSq`, the quantified space $V$ lies in `Type` (Type 0), not in an arbitrary universe.

---

## D1. `Formalism.REAL.WDA_sgn_symm`

This is a lemma/theorem with no dependence on $V$ or $E$. Its parameters are: $n$ implicit; $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, $a : \mathrm{Fin}\,n$, and $b : \mathrm{Fin}\,n$ explicit.

Statement: for every natural number $n$, every $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, and all $a,b : \mathrm{Fin}\,n$,

$$
\operatorname{sgn}_\varepsilon(a,b)=\operatorname{sgn}_\varepsilon(b,a).
$$

Proof: unfold the definition of `sgn`. The condition $\varepsilon(a)=\varepsilon(b)$ is equivalent to $\varepsilon(b)=\varepsilon(a)$, so the two if-then-else expressions have the same value. The only ingredient is symmetry of equality.

---

## D2. `Formalism.REAL.WDA_norm`

This theorem uses the ambient $V,n,\varepsilon,E$. The implicit parameters are $V$, its normed additive group and complex inner-product-space structures, $n$, $\varepsilon$, and $E$. The explicit arguments, in order, are:

1. $hU : \mathrm{IsUnitary}(\varepsilon,E)$;
2. $a : \mathrm{Fin}\,n$;
3. $b : \mathrm{Fin}\,n$;
4. $x : V$.

Statement: assuming $hU$, for all $a,b : \mathrm{Fin}\,n$ and $x : V$,

$$
\bigl(\|E_{a b}(x)\|^2 : \mathbb R\bigr)_{\mathbb C}
  =
  \bigl(\operatorname{sgn}_\varepsilon(a,b) : \mathbb C\bigr)
  \cdot
  \bigl\langle x,\; E_{b a}\bigl(E_{a b}(x)\bigr)\bigr\rangle_{\mathbb C}.
$$

Here the left side is the real squared norm, coerced to $\mathbb C$.

Proof: apply the defining property of `IsUnitary` to the pair $(a,b)$ and to the vectors $x$ and $E_{a b}(x)$. This gives

$$
\langle E_{a b}(x),E_{a b}(x)\rangle_{\mathbb C}
  =
  (\operatorname{sgn}_\varepsilon(a,b):\mathbb C)
  \cdot
  \langle x, E_{b a}(E_{a b}(x))\rangle_{\mathbb C}.
$$

Also, the self-inner-product of a vector equals the complexification of its squared norm. Combining these two identities gives the stated equality.

---

## D3. `Formalism.REAL.WDA_op`

This theorem uses the ambient $V$ and $n$. The implicit parameters are $V$, its normed additive group and complex inner-product-space structures, and $n$. The explicit arguments are:

1. $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$;
2. $E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{End}_{\mathbb C}(V)$.

Statement:

$$
2\,\mathrm{CasK}_\varepsilon(E)-\mathrm{Cas}(E)
  =
  \sum_{a,b}
    \bigl(\operatorname{sgn}_\varepsilon(a,b):\mathbb C\bigr)
    \cdot
    \bigl(E_{a b}\circ E_{b a}\bigr),
$$

where the product of endomorphisms is composition, and $2\,\mathrm{CasK}_\varepsilon(E)$ means repeated addition of the endomorphism $\mathrm{CasK}_\varepsilon(E)$. There is no unitarity hypothesis.

Proof: unfold the reference definitions of `CasK` and `Cas`. Distribute the scalar multiplication and subtraction over the finite double sum. For each fixed pair $(a,b)$, split into two cases:

- if $\varepsilon(a)=\varepsilon(b)$, then $\operatorname{sgn}_\varepsilon(a,b)=1$, and the summand is $2X-X=X$, i.e. $1\cdot X$;
- if $\varepsilon(a)\ne\varepsilon(b)$, then $\operatorname{sgn}_\varepsilon(a,b)=-1$, and the summand is $2\cdot 0-X=-X$, i.e. $(-1)\cdot X$.

Thus the double sum agrees summand-by-summand with the expression on the right.

---

## D4. `Formalism.REAL.sumOfSquaresIdentity_holds`

This theorem has no explicit parameters. Its statement is exactly the closed proposition

$$
\texttt{Formalism.REAL.SumSq}.
$$

Equivalently, using the reference definition of `SumSq`, it asserts: for every type $V$ in `Type` (Type 0) with a normed additive commutative group and complex inner-product-space structure, every natural number $n$, every $\varepsilon : \mathrm{Fin}\,n \to \mathrm{Bool}$, every $E : \mathrm{Fin}\,n \to \mathrm{Fin}\,n \to \mathrm{End}_{\mathbb C}(V)$, and every $w : V$, if $\mathrm{IsUnitary}(\varepsilon,E)$ holds, then

$$
\left(\sum_{a,b} \|E_{a b}(w)\|^2 : \mathbb R\right)_{\mathbb C}
  =
  \left\langle
    w,\;
    \bigl(2\,\mathrm{CasK}_\varepsilon(E)-\mathrm{Cas}(E)\bigr)(w)
  \right\rangle_{\mathbb C}.
$$

Proof: introduce arbitrary $V,n,\varepsilon,E,w$ and the unitarity hypothesis $hU : \mathrm{IsUnitary}(\varepsilon,E)$. Use `WDA_op` to replace

$$
2\,\mathrm{CasK}_\varepsilon(E)-\mathrm{Cas}(E)
$$

by the double sum

$$
\sum_{a,b} \operatorname{sgn}_\varepsilon(a,b)\cdot (E_{a b}\circ E_{b a}).
$$

Apply the resulting endomorphism to $w$, and move it through the inner product using additivity and complex homogeneity of the inner product in the second variable. On the left side, use that complexification commutes with finite sums, so the complexification of the sum of real squared norms is the sum of the complexified summands. Then use `WDA_norm hU` for each pair $(a,b)$ to rewrite every complexified squared norm as

$$
\operatorname{sgn}_\varepsilon(a,b)\cdot
  \langle w, E_{b a}(E_{a b}(w))\rangle_{\mathbb C}.
$$

Finally interchange the order of the two finite sums and use `WDA_sgn_symm` to identify the signs after swapping the summation indices $a,b$. This makes the two sides identical, proving `SumSq`.
