---
module: "src/Formalism/LogVandermondeBounds/GaussOperatorProductFormula.lean"
declarations: ["Formalism.LogVandermondeBounds.product_first_zeroth_parts.opGs", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.opGsStar", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.opFF", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.GaussOperatorProductFormula", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierEqDownGauss", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierIsometryNormKernel", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.GaussOperatorAdjoint", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierIntertwinesDiagonal", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierMapsNormKernel"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "40c00b7aa12d1f4088796bc09a90b7286f3e8078354b30621dbfc1617312ac64", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

This module lies in the namespace `Formalism.LogVandermondeBounds.product_first_zeroth_parts` and opens the finite-set notation of `Finset`. All sums below are finite sums over the indicated finite types.

For D1–D3, the ambient variables are a universe-polymorphic type $k$ equipped with a field structure, a finite type structure, and decidable equality, together with a natural number $r$. The type $k$ is not restricted to lie in Type 0. We write $k^r$ for the type $\operatorname{Fin} r \to k$ of $r$-tuples from $k$. The scalar action of $k$ on $k^r$ is componentwise. The group of units of $k$ is denoted $k^\times$, and an element of $k^\times$ is coerced to $k$ when used as a scalar. The complex numbers are denoted $\mathbb C$, and `starRingEnd ℂ` is complex conjugation, written $\overline{\,\cdot\,}$.

For D4–D9, the quantified type $k$ is explicitly restricted to Type 0, and the proposition includes the assumptions that $k$ is a field, finite, and has decidable equality. The symbol $1$ in conditions $\psi \ne 1$ denotes the trivial additive character. No `noncomputable` modifier appears in the module; all listed definitions are ordinary definitions. D4–D9 are definitions of closed propositions, not theorem declarations, so they have no proofs in this module.

## D1. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.opGs`

For an implicit universe-polymorphic field $k$ with finite type and decidable equality, and an implicit natural number $r$, this defines a complex-valued function

$$
\operatorname{opGs}(\psi,\varphi,f)
=
\sum_{c\in k^\times} \psi(c)\,\varphi(c\cdot f),
$$

where:

- $\psi$ is an explicit additive character $\psi : \operatorname{AddChar}(k,\mathbb C)$;
- $\varphi$ is an explicit complex-valued function on $r$-tuples, $\varphi : k^r \to \mathbb C$;
- $f$ is an explicit $r$-tuple, $f : k^r$.

The sum is over all units $c\in k^\times$. The term $c\cdot f$ means componentwise multiplication of the tuple $f$ by the scalar $c\in k$. The result is a complex number.

## D2. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.opGsStar`

For the same implicit assumptions on $k$ and $r$, this defines

$$
\operatorname{opGsStar}(\psi,\varphi,f)
=
\sum_{c\in k^\times}
\overline{\psi(c)}\,
\varphi(c^{-1}\cdot f),
$$

where:

- $\psi : \operatorname{AddChar}(k,\mathbb C)$ is explicit;
- $\varphi : k^r \to \mathbb C$ is explicit;
- $f : k^r$ is explicit.

The inverse $c^{-1}$ is taken in the unit group $k^\times$, then coerced to $k$ and used as a scalar. The bar denotes complex conjugation of $\psi(c)$. The sum is over all units $c\in k^\times$, and the result is a complex number.

## D3. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.opFF`

For the same implicit assumptions on $k$ and $r$, this defines

$$
\operatorname{opFF}(\psi,\varphi,x)
=
\sum_{\substack{f\in k^r\\ f\ne 0}}
\psi\bigl(\operatorname{pair}(f,x)\bigr)\,\varphi(f),
$$

where:

- $\psi : \operatorname{AddChar}(k,\mathbb C)$ is explicit;
- $\varphi : k^r \to \mathbb C$ is explicit;
- $x : k^r$ is explicit.

The sum is over all nonzero $r$-tuples $f$. The expression `pair(f,x)` is the previously defined reference function `pair`. The result is a complex number.

## D4. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.GaussOperatorProductFormula`

This defines the closed proposition

$$
\forall k\ \text{(field, finite, decidable equality)},\ 
\forall r:\mathbb N,\ 
\forall \psi:\operatorname{AddChar}(k,\mathbb C),\ 
\psi\ne 1 \to
$$

$$
\forall \varphi:k^r\to\mathbb C,\ 
\forall f:k^r,\ 
\operatorname{opGs}\bigl(\psi,\operatorname{opGsStar}(\psi,\varphi),f\bigr)
=
|k|\,\varphi(f)-\operatorname{nmP}(\varphi,f).
$$

Here $k$ is quantified over Type 0. The cardinality $|k|$ is the natural number `Fintype.card k`, coerced to $\mathbb C$. The notation $\operatorname{nmP}$ is the previously defined reference operator. The definition itself has no external parameters; all variables are bound inside the displayed proposition.

## D5. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierEqDownGauss`

This defines the closed proposition

$$
\forall k\ \text{(field, finite, decidable equality)},\ 
\forall r:\mathbb N,\ 
\forall \psi:\operatorname{AddChar}(k,\mathbb C),
$$

$$
\forall \varphi:k^r\to\mathbb C,\ 
\bigl(\forall f:k^r,\ f\ne 0 \to \operatorname{nmP}(\varphi,f)=0\bigr)
\to
$$

$$
\forall x:k^r,\ 
\operatorname{opFF}(\psi,\varphi,x)
=
\operatorname{opD}\bigl(\operatorname{opGs}(\psi,\varphi),x\bigr).
$$

Thus: if the reference operator `nmP` applied to $\varphi$ vanishes at every nonzero tuple $f$, then for every tuple $x$, the value of `opFF` at $x$ equals the value at $x$ of the reference operator `opD` applied to the function $\operatorname{opGs}(\psi,\varphi)$. There is no nontriviality assumption on $\psi$. The definition has no external parameters.

## D6. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierIsometryNormKernel`

This defines the closed proposition

$$
\forall k\ \text{(field, finite, decidable equality)},\ 
\forall r:\mathbb N,\ 
\forall \psi:\operatorname{AddChar}(k,\mathbb C),\ 
\psi\ne 1 \to
$$

$$
\forall \varphi,\varphi':k^r\to\mathbb C,\ 
\bigl(\forall f:k^r,\ f\ne 0 \to \operatorname{nmP}(\varphi,f)=0\bigr)
\to
$$

$$
\bigl(\forall f:k^r,\ f\ne 0 \to \operatorname{nmP}(\varphi',f)=0\bigr)
\to
$$

$$
\sum_{\substack{x\in k^r\\ x\ne 0}}
\overline{\operatorname{opFF}(\psi,\varphi,x)}\,
\operatorname{opFF}(\psi,\varphi',x)
=
|k|^r
\sum_{\substack{f\in k^r\\ f\ne 0}}
\overline{\varphi(f)}\,\varphi'(f).
$$

Both sums are finite sums over the nonzero tuples. The first sum uses complex conjugation in the first factor. The scalar factor is $|k|^r$, where $|k|$ is coerced to $\mathbb C$. The definition has no external parameters.

## D7. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.GaussOperatorAdjoint`

This defines the closed proposition

$$
\forall k\ \text{(field, finite, decidable equality)},\ 
\forall r:\mathbb N,\ 
\forall \psi:\operatorname{AddChar}(k,\mathbb C),\ 
\forall \varphi,\varphi':k^r\to\mathbb C,
$$

$$
\sum_{f\in k^r}
\overline{\operatorname{opGs}(\psi,\varphi,f)}\,
\varphi'(f)
=
\sum_{f\in k^r}
\overline{\varphi(f)}\,
\operatorname{opGsStar}(\psi,\varphi',f).
$$

Both sums are over all $r$-tuples $f$, with no nonzero restriction. Complex conjugation is applied to the first factor in each product. The definition has no external parameters.

## D8. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierIntertwinesDiagonal`

This defines the closed proposition

$$
\forall k\ \text{(field, finite, decidable equality)},\ 
\forall r:\mathbb N,\ 
\forall \psi:\operatorname{AddChar}(k,\mathbb C),
$$

$$
\forall \varphi:k^r\to\mathbb C,\ 
\forall c\in k^\times,\ 
\operatorname{opFF}\bigl(\psi,\operatorname{diaP}(c,\varphi)\bigr)
=
\operatorname{diaV}\bigl(c,\operatorname{opFF}(\psi,\varphi)\bigr).
$$

This is an equality of complex-valued functions on $k^r$. The symbols `diaP` and `diaV` are the previously defined reference operators. There is no nontriviality assumption on $\psi$. The definition has no external parameters.

## D9. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.FourierMapsNormKernel`

This defines the closed proposition

$$
\forall k\ \text{(field, finite, decidable equality)},\ 
\forall r:\mathbb N,\ 
\forall \psi:\operatorname{AddChar}(k,\mathbb C),
$$

$$
\forall \varphi:k^r\to\mathbb C,\ 
\bigl(\forall f:k^r,\ f\ne 0 \to \operatorname{nmP}(\varphi,f)=0\bigr)
\to
$$

$$
\forall x:k^r,\ 
x\ne 0 \to
\operatorname{nmV}\bigl(\operatorname{opFF}(\psi,\varphi),x\bigr)=0.
$$

Thus: if `nmP` applied to $\varphi$ vanishes at every nonzero tuple, then the reference operator `nmV` applied to the function $\operatorname{opFF}(\psi,\varphi)$ vanishes at every nonzero tuple $x$. There is no nontriviality assumption on $\psi$. The definition has no external parameters.
