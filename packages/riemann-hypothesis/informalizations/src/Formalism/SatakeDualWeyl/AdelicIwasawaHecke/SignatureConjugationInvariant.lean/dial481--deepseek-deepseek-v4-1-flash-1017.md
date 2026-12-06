---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SignatureConjugationInvariant.lean"
declarations: ["Formalism.UG.P.cT_conj_eq", "Formalism.UG.P.signature_unique"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e02af6959d2a7eb19ea3cbc18a55416e5d44e9449a6cc3d45755a113329479af", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 3, "verified": 2, "wrong": 0}
---

# Setting

This module lies in the namespace `Formalism.UG.P`, and it opens `Matrix` and `Formalism.UG`. All listed declarations are theorems; there are no definitions, structures, classes, or instances in the list. None is marked noncomputable.

Throughout, $\mathbb C$ denotes the complex numbers, $\overline z$ denotes complex conjugation, and $M^{\mathsf H}$ denotes the conjugate transpose of a complex matrix $M$. The operation $cT_\sigma(M)$ is the transpose of the matrix obtained by applying the ring homomorphism $\sigma$ entrywise; in particular, $cT_{\overline{\phantom z}}(M)=M^{\mathsf H}$.

The symbol $J_{p,q}$ denotes the $(p+q)\times(p+q)$ block matrix

$$
J_{p,q}=\begin{pmatrix}1_p&0\\0&-1_q\end{pmatrix}
$$

on the index set $\operatorname{Fin}p\oplus\operatorname{Fin}q$.

For D2–D4, there is an ambient implicit type $n$ lying in `Type`, assumed finite and with decidable equality. For D1, the index types $m,k$ lie in `Type` but need not be finite. D5 quantifies its own finite type $n$ with decidable equality.

## D1. `Formalism.UG.P.cT_conj_eq`

For implicit types $m,k$ in `Type` and an explicit complex matrix $M$ with rows indexed by $m$ and columns indexed by $k$, the theorem states

$$
cT_{\overline{\phantom z}}(M)=M^{\mathsf H}.
$$

Thus, applying $cT$ with complex conjugation gives the conjugate transpose.

Proof: the proof compares entries after applying matrix extensionality. The $(i,j)$-entry of $cT_{\overline{\phantom z}}(M)$ is the conjugate of $M_{j,i}$, which is exactly the $(i,j)$-entry of the conjugate transpose. The proof is completed by simplification using the definitions of $cT$ and conjugate transpose.

## D2. `Formalism.UG.P.sig_data`

Let $n$ be the ambient finite type with decidable equality. The explicit parameters are a complex $n\times n$ matrix $J$, natural numbers $p,q$, and a hypothesis $h$ asserting that $J$ has signature $(p,q)$. Recall that `HasSignature J p q` means that there exist an equivalence

$$
e:n\simeq \operatorname{Fin}p\oplus\operatorname{Fin}q
$$

and an invertible complex matrix $P$ of size $(p+q)\times(p+q)$ such that

$$
P^{\mathsf H}(J\text{ reindexed by }e,e)P=J_{p,q}.
$$

Under this hypothesis, the theorem concludes two things:

$$
\#n=p+q
$$

and there exists a complex matrix

$$
Q:n\times(\operatorname{Fin}p\oplus\operatorname{Fin}q)
$$

such that

$$
Q^{\mathsf H}JQ=J_{p,q}.
$$

Here $\#n$ denotes the cardinality of $n$.

Proof: unpack $h$ as data $e$, $P$, and the equation involving $P$. The cardinal equality follows from the equivalence $n\simeq \operatorname{Fin}p\oplus\operatorname{Fin}q$, using that $\#(\operatorname{Fin}p)=p$ and $\#(\operatorname{Fin}q)=q$. Construct $Q$ from $P$ by reindexing its rows along $e$: the row indexed by $i:n$ is the row of $P$ indexed by $e(i)$. The proof rewrites the given equation using D1, replacing $cT_{\overline{\phantom z}}(P)$ by $P^{\mathsf H}$. It also uses the identity expressing $J$ as a submatrix of its reindexing along $e$, and then rewrites $Q^{\mathsf H}JQ$ by standard submatrix and multiplication identities so that it becomes precisely the given equation for $P$. This yields $Q^{\mathsf H}JQ=J_{p,q}$.

## D3. `Formalism.UG.P.sig_quad`

Let $n$ be the ambient finite type with decidable equality. The implicit parameters are $p,q:\mathbb N$; the explicit parameters are a complex $n\times n$ matrix $J$, a complex matrix

$$
Q:n\times(\operatorname{Fin}p\oplus\operatorname{Fin}q),
$$

a hypothesis

$$
h_Q:\quad Q^{\mathsf H}JQ=J_{p,q},
$$

and a vector $x:\operatorname{Fin}p\oplus\operatorname{Fin}q\to\mathbb C$.

The theorem states the quadratic-form identity

$$
\sum_{a\in n}\overline{(Qx)_a}\,(J(Qx))_a
=
\sum_{i\in\operatorname{Fin}p}\overline{x_{\mathrm{inl}(i)}}x_{\mathrm{inl}(i)}
-
\sum_{j\in\operatorname{Fin}q}\overline{x_{\mathrm{inr}(j)}}x_{\mathrm{inr}(j)}.
$$

Equivalently, in matrix notation, the left side is

$$
\overline{Qx}^{\,\mathsf T}J(Qx).
$$

Proof: the left side is rewritten using matrix identities for conjugate transpose, matrix-vector multiplication, and dot products, moving the factor $Q^{\mathsf H}JQ$ into the middle. The hypothesis $h_Q$ replaces that middle factor by $J_{p,q}$. Then the block form of $J_{p,q}$ is used to split the resulting sum over the disjoint union $\operatorname{Fin}p\oplus\operatorname{Fin}q$ into the positive contribution from the left summand and the negative contribution from the right summand.

## D4. `Formalism.UG.P.sig_dim`

Let $n$ be the ambient finite type with decidable equality. The implicit parameters are natural numbers $p,q,p',q'$. The explicit parameters are:
- a complex $n\times n$ matrix $J$;
- a matrix $Q:n\times(\operatorname{Fin}p\oplus\operatorname{Fin}q)$;
- a hypothesis $h_Q:Q^{\mathsf H}JQ=J_{p,q}$;
- a matrix $Q':n\times(\operatorname{Fin}p'\oplus\operatorname{Fin}q')$;
- a hypothesis $h_{Q'}:(Q')^{\mathsf H}JQ'=J_{p',q'}$.

The theorem concludes

$$
p+q'\le \#n.
$$

Proof: the proof works classically and defines a linear map

$$
\varphi:(\operatorname{Fin}p\to\mathbb C)\times(\operatorname{Fin}q'\to\mathbb C)
\longrightarrow (n\to\mathbb C)
$$

by

$$
\varphi(a,b)
=
Q\bigl(a,0_{\operatorname{Fin}q}\bigr)
+
Q'\bigl(0_{\operatorname{Fin}p'},b\bigr),
$$

where the vectors in parentheses are extended by zero on the other summand.

The proof shows that $\varphi$ is injective. If $\varphi(a,b)=0$, then

$$
Q(a,0)=-Q'(0,b).
$$

Apply D3 (`sig_quad`) to $Q$ with vector $(a,0)$, and apply D3 to $Q'$ with vector $-(0,b)$. Comparing the two identities gives

$$
\sum_i \overline{a_i}a_i+\sum_j \overline{b_j}b_j=0.
$$

An auxiliary calculation rewrites $\overline{z}z$ as the nonnegative real number $|z|^2$, so all $a_i$ and $b_j$ must be zero. Hence $a=0$ and $b=0$, proving injectivity.

Finally, an injective linear map from a vector space of dimension $p+q'$ to a vector space of dimension $\#n$ gives

$$
p+q'\le \#n.
$$

## D5. `Formalism.UG.P.signature_unique`

The theorem has no explicit parameters. It proves the proposition `Formalism.UG.SigUnique`, which states:

For every finite type $n$ with decidable equality, every complex $n\times n$ matrix $J$, and every quadruple of natural numbers $p,q,p',q'$, if

$$
\operatorname{HasSignature}(J,p,q)
\quad\text{and}\quad
\operatorname{HasSignature}(J,p',q'),
$$

then

$$
p=p'\quad\text{and}\quad q=q'.
$$

Proof: apply D2 (`sig_data`) to the first signature hypothesis, obtaining

$$
\#n=p+q
$$

and a matrix $Q$ with $Q^{\mathsf H}JQ=J_{p,q}$. Apply D2 again to the second signature hypothesis, obtaining

$$
\#n=p'+q'
$$

and a matrix $Q'$ with $(Q')^{\mathsf H}JQ'=J_{p',q'}$.

Then apply D4 (`sig_dim`) to $Q,Q'$, giving

$$
p+q'\le \#n.
$$

Apply D4 again with the roles reversed, giving

$$
p'+q\le \#n.
$$

Using $\#n=p+q=p'+q'$, these inequalities imply $q'\le q$ and $q\le q'$, hence $q=q'$. Substituting back into the cardinal equality gives $p=p'$. Thus $p=p'$ and $q=q'$.
