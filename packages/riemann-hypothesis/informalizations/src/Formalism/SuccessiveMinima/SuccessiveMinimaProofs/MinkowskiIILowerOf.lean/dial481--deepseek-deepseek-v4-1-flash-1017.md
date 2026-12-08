---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/MinkowskiIILowerOf.lean"
declarations: ["Formalism.FN.LowerVolumeBound.cross_mem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6adc6c030434d58394b835182111cada9f63a1052bfd820417ea0c32bf35a76d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 1, "wrong": 1}
---

# Setting

This module is a `noncomputable` section inside the namespace `Formalism.FN.LowerVolumeBound`. It opens the namespaces `MeasureTheory`, `Module`, `Metric`, `Set`, and `ZSpan`, and opens the scoped notations `Pointwise` and `ENNReal`. There are no global variables, no new notation, and no definitions, structures, or classes. The only declarations are the two theorems below.

Both theorems take the base type $E$ in an arbitrary universe; no type is restricted to `Type` rather than a higher universe. All typeclass arguments are implicit instance arguments. The hypotheses shown explicitly in the statements are explicit arguments. In a measure $\mu$, the notation $\mu_{\mathrm{real}}$ denotes the associated real-valued measure. The expression $\operatorname{parallelepiped}(bv)$ denotes the parallelepiped associated with the basis $bv$, and $\operatorname{covolume}(L,\mu)$ denotes the covolume of the lattice $L$ with respect to $\mu$.

## D1. `Formalism.FN.LowerVolumeBound.cross_mem`

Let $E$ be a type in an arbitrary universe, equipped with an additive commutative group structure and a real vector-space structure. Let $K \subseteq E$. The explicit hypotheses are, in order:

1. $h_K$: $K$ is convex over $\mathbb R$.
2. $h_s$: for every $x \in K$, the negative $-x$ also belongs to $K$.
3. $h_0$: the zero vector $0$ belongs to $K$.

Let $n$ be a natural number, introduced implicitly. Let $w : \mathrm{Fin}(n) \to E$ be an explicit function, and assume explicitly $h_w$: for every $i$, the vector $w_i$ belongs to $K$. Let $c : \mathrm{Fin}(n) \to \mathbb R$ be an explicit function, and assume explicitly $h_c$: the sum over $i$ of $|c_i|$ is at most $1$.

The conclusion is that the finite weighted sum

$$
\sum_{i \in \mathrm{Fin}(n)} c_i\, w_i
$$

belongs to $K$.

Equivalently: if $K$ is a convex, centrally symmetric subset of a real vector space and contains the origin, and if all vectors $w_i$ lie in $K$, then every weighted sum of the $w_i$ whose coefficient absolute values have total at most $1$ again lies in $K$.

Proof description. The proof proceeds by classical logic and sign splitting. Put

$$
s = \sum_i |c_i|.
$$

For each index $i$, define

$$
p_i = \begin{cases}
w_i, & c_i \ge 0,\\
-w_i, & c_i < 0.
\end{cases}
$$

Using $h_w$ in the nonnegative case and $h_s$ in the negative case, one obtains $p_i \in K$ for every $i$. Also, by the defining cases and standard absolute-value and scalar-multiplication identities, one has

$$
c_i w_i = |c_i|\, p_i
$$

for every $i$.

The proof now splits according to whether $s=0$ or $s>0$. If $s=0$, then each $|c_i|$ is zero, because each single nonnegative summand is bounded above by the whole sum and absolute values are nonnegative. Hence every $c_i=0$, and the weighted sum is $0$, which lies in $K$ by $h_0$.

If $s>0$, the numbers $|c_i|/s$ are nonnegative and sum to $1$. Since each $p_i$ lies in $K$, the finite convex-combination property for $K$ gives

$$
x = \sum_i \frac{|c_i|}{s}\, p_i \in K.
$$

The proof uses the finite-sum convexity lemma `Convex.sum_mem` here. Because $0 \in K$, because $s \ge 0$, and because $s \le 1$ by $h_c$, the convex scaling lemma `Convex.smul_mem_of_zero_mem` gives $s x \in K$. Finally, distributivity of scalar multiplication over finite sums and the identity $c_i w_i = |c_i| p_i$ rewrite $s x$ as

$$
\sum_i c_i w_i.
$$

Thus the desired weighted sum belongs to $K$. The proof also uses standard finite-sum facts such as nonnegativity of sums and absolute values, and the fact that a nonnegative sum can be zero only if each summand is zero.

## D2. `Formalism.FN.LowerVolumeBound.covol_le`

Let $E$ be a type in an arbitrary universe, equipped with the following structures and assumptions, in order:

1. a normed additive commutative group structure;
2. a real normed vector-space structure;
3. finite-dimensionality over $\mathbb R$;
4. a measurable-space structure;
5. a Borel-space structure.

Let $\mu$ be an explicit measure on $E$, with the implicit instance assumption that $\mu$ is an additive Haar measure.

Let $L$ be an explicit $\mathbb Z$-submodule of $E$, with the implicit instance assumptions that $L$ has the discrete topology and that $L$ is a $\mathbb Z$-lattice in the real vector space $E$ (the `IsZLattice` condition).

Let

$$
bv : \mathrm{Fin}(\operatorname{finrank}_{\mathbb R} E) \to E
$$

be an explicit real basis of $E$ indexed by the finite type $\mathrm{Fin}(\operatorname{finrank}_{\mathbb R} E)$. Assume explicitly $h_v$: for every index $i$, the basis vector $bv_i$ belongs to $L$.

The conclusion is

$$
\operatorname{covolume}(L,\mu)
\le
\mu_{\mathrm{real}}\bigl(\operatorname{parallelepiped}(bv)\bigr).
$$

Here $\operatorname{parallelepiped}(bv)$ is the parallelepiped associated with the basis $bv$, and the right-hand side is the real-valued measure of that set.

Equivalently: for a finite-dimensional real normed vector space $E$, an additive Haar measure $\mu$, a discrete $\mathbb Z$-lattice $L$, and any real basis $bv$ of $E$ all of whose vectors lie in $L$, the covolume of $L$ with respect to $\mu$ is at most the real $\mu$-measure of the parallelepiped determined by $bv$.

Proof description. The proof is classical and first compares the chosen integer basis of $L$ with the given real basis $bv$.

Let $I$ be the index type of the chosen integer basis `Free.chooseBasis ℤ L` of $L$. The proof first establishes that $I$ has the same cardinality as $\mathrm{Fin}(\operatorname{finrank}_{\mathbb R} E)$. This uses `finrank_eq_card_chooseBasisIndex`, the rank identity for $\mathbb Z$-lattices `ZLattice.rank ℝ L`, and the cardinality of the finite type $\mathrm{Fin}(\operatorname{finrank}_{\mathbb R} E)$.

Using this cardinality equality, the proof chooses an equivalence between $I$ and $\mathrm{Fin}(\operatorname{finrank}_{\mathbb R} E)$ and reindexes the chosen integer basis of $L$ to obtain an integer basis

$$
bz : \mathrm{Fin}(\operatorname{finrank}_{\mathbb R} E) \to L.
$$

It then defines a real basis

$$
b' : \mathrm{Fin}(\operatorname{finrank}_{\mathbb R} E) \to E
$$

obtained from $bz$ by `Basis.ofZLatticeBasis ℝ L`. The proof records that, after coercing $L$ to $E$, the basis $b'$ agrees with $bz$: for every $i$, the vector $b'_i$ is the image of $bz_i$ under the inclusion $L \subseteq E$.

Next the proof shows that the determinant of $b'$ relative to $bv$ is an integer. Since each $bv_j$ lies in $L$ by $h_v$, its coordinates in the integer basis $bz$ are integers. Therefore the change-of-basis matrix from $bv$ to $b'$ has integer entries, and its determinant is an integer $k$. The proof uses `Basis.det_apply`, `Int.cast_det`, `Basis.toMatrix_apply`, and `Basis.ofZLatticeBasis_repr_apply` to identify this determinant with the determinant of an integer matrix. Thus

$$
\det_{bv}(b') = k
$$

for some integer $k$.

By multiplicativity of determinants and the fact that the determinant of a basis relative to itself is $1$, the proof obtains

$$
\det_{b'}(bv)\cdot \det_{bv}(b') = 1.
$$

Since $\det_{bv}(b')=k$, the integer $k$ is nonzero; otherwise the product would be zero. Hence $|k| \ge 1$ by `Int.one_le_abs`. Taking absolute values in the product identity gives

$$
|\det_{b'}(bv)|\cdot |k| = 1.
$$

Because $|k|\ge 1$, elementary arithmetic yields

$$
|\det_{b'}(bv)| \le 1.
$$

The proof then applies the covolume formula `ZLattice.covolume_eq_det_mul_measureReal`. This expresses the covolume of $L$ as the absolute value of the determinant of the real basis obtained from the integer basis, multiplied by the real measure of the fundamental parallelepiped. The proof rewrites the real basis obtained from $bz$ as $b'$, and uses `fundamentalDomain_ae_parallelepiped` together with `measureReal_congr` to replace the measure of the fundamental domain by the measure of $\operatorname{parallelepiped}(bv)$. Consequently the covolume is rewritten as

$$
|\det_{b'}(bv)|\cdot \mu_{\mathrm{real}}\bigl(\operatorname{parallelepiped}(bv)\bigr).
$$

Finally, since the real measure $\mu_{\mathrm{real}}(\operatorname{parallelepiped}(bv))$ is nonnegative and $|\det_{b'}(bv)|\le 1$, multiplying this determinant inequality by that nonnegative measure gives

$$
|\det_{b'}(bv)|\cdot \mu_{\mathrm{real}}\bigl(\operatorname{parallelepiped}(bv)\bigr)
\le
1\cdot \mu_{\mathrm{real}}\bigl(\operatorname{parallelepiped}(bv)\bigr),
$$

and the right-hand side simplifies to $\mu_{\mathrm{real}}(\operatorname{parallelepiped}(bv))$. Combining this with the covolume formula gives the claimed inequality.
