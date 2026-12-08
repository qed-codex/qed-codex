---
module: "src/Formalism/CMTypeGalois/CMTypeFrobenius/MQGalois.lean"
declarations: ["Formalism.Q3.exists_square_roots_closure", "Formalism.Q3.mqGalois", "Formalism.Q3.mqExists"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5c057d05c651786a26767d33eaffc36c9c214741e0a5760937230f88da6c8730", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 7, "verified": 3, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.Q3`, with `Polynomial` opened. No new notation is introduced.

In the first part, covering D1–D6, the ambient variables are:

- $k:\mathbb N$;
- $E$ is a type in `Type` (not a universe-polymorphic type), with a field structure and a number-field structure over $\mathbb Q$;
- $a:\operatorname{Fin} k\to\mathbb Z$;
- $\alpha:\operatorname{Fin} k\to E$.

These variables $k,E,a,\alpha$ are implicit. The notation $\operatorname{Gal}(E/\mathbb Q)$ means the group of $\mathbb Q$-algebra automorphisms of $E$. The predicate `Formalism.Q3.IsMQ` and the map `Formalism.Q3.galSign` are used as in the reference material.

For D7, $k:\mathbb N$ is implicit and $a:\operatorname{Fin}k\to\mathbb Z$ is an explicit parameter. For D8, $L$ is a type in `Type` with field and $\mathbb Q$-algebra structures, $K$ is an intermediate field of $L$, $k:\mathbb N$, $\beta:\operatorname{Fin}k\to L$, and $\alpha':\operatorname{Fin}k\to K$. D9 and D10 are closed propositions.

## D1. `Formalism.Q3.mq_alpha_ne_zero`

Let $k,E,a,\alpha$ be as above. If $h:\operatorname{IsMQ}(a,\alpha)$, if $\forall i,\ a_i\ne 0$, and if $i:\operatorname{Fin}k$, then

$$
\alpha_i\ne 0.
$$

The parameters $h$, the nonzero hypothesis, and $i$ are explicit.

Proof: suppose $\alpha_i=0$. The first component of $h$ gives $\alpha_i^2=a_i$ inside $E$. Substituting $\alpha_i=0$ gives $0=a_i$, hence $a_i=0$ after coercion, contradicting the hypothesis.

## D2. `Formalism.Q3.mq_sigma`

Let $h:\operatorname{IsMQ}(a,\alpha)$, let $\sigma:\operatorname{Gal}(E/\mathbb Q)$, and let $i:\operatorname{Fin}k$. Then

$$
\sigma(\alpha_i)
=
\left(\left((\operatorname{galSign}\alpha\,\sigma)_i:\mathbb Z^\times\right):\mathbb Z\right)\alpha_i
$$

where the final integer is coerced into $E$.

Proof: first show $(\sigma(\alpha_i))^2=(\alpha_i)^2$, using compatibility of $\sigma$ with powers, the first component of $h$, and compatibility with integer casts. Unfold the definition of `galSign`. If $\sigma(\alpha_i)=\alpha_i$, the sign is $1$ and the claim is immediate. Otherwise, the difference of squares gives

$$
(\sigma(\alpha_i)-\alpha_i)(\sigma(\alpha_i)+\alpha_i)=0.
$$

The first factor cannot vanish by the current case, so the second factor vanishes, giving $\sigma(\alpha_i)=-\alpha_i$. Since the sign is then $-1$, the desired formula follows.

## D3. `Formalism.Q3.mq_galSign_mul`

Let $h:\operatorname{IsMQ}(a,\alpha)$, assume $\forall i,\ a_i\ne 0$, and let $\sigma,\tau:\operatorname{Gal}(E/\mathbb Q)$. Then

$$
\operatorname{galSign}\alpha\,(\sigma\tau)
=
(\operatorname{galSign}\alpha\,\sigma)(\operatorname{galSign}\alpha\,\tau),
$$

where the product on the right is pointwise multiplication in the monoid of functions $\operatorname{Fin}k\to\mathbb Z^\times$.

Proof: apply function extensionality in the index $i$. Use D1 to know $\alpha_i\ne0$. Write the formula of D2 for $\sigma\tau$, then rewrite $(\sigma\tau)(\alpha_i)=\sigma(\tau(\alpha_i))$, use D2 for $\tau$, use multiplicativity and integer casts of $\sigma$, and use D2 for $\sigma$. This gives an equality in $E$ between

$$
\left((\operatorname{galSign}\alpha\,(\sigma\tau))_i\right)\alpha_i
$$

and

$$
\left((\operatorname{galSign}\alpha\,\sigma)_i(\operatorname{galSign}\alpha\,\tau)_i\right)\alpha_i.
$$

Cancel the nonzero factor $\alpha_i$, then apply injectivity of the integer cast into $E$, and finally use extensionality for units.

## D4. `Formalism.Q3.mq_algAdjoin`

Let $h:\operatorname{IsMQ}(a,\alpha)$. Then

$$
\operatorname{Algebra.adjoin}_{\mathbb Q}(\operatorname{Set.range}\alpha)=\top
$$

as a subalgebra of $E$.

Proof: every element of $\operatorname{Set.range}\alpha$ is algebraic over $\mathbb Q$. Rewrite the intermediate-field adjoin as a subalgebra adjoin using the algebraic hypothesis. The second component of $h$ says that the intermediate-field adjoin of $\operatorname{Set.range}\alpha$ is top, so the corresponding subalgebra is top.

## D5. `Formalism.Q3.mq_injective`

Let $h:\operatorname{IsMQ}(a,\alpha)$. Then

$$
\operatorname{galSign}\alpha:\operatorname{Gal}(E/\mathbb Q)\to(\operatorname{Fin}k\to\mathbb Z^\times)
$$

is injective.

Proof: suppose $\sigma,\tau:\operatorname{Gal}(E/\mathbb Q)$ have the same image under `galSign`. For each $i$, D2 applied to $\sigma$ and to $\tau$ shows that $\sigma(\alpha_i)=\tau(\alpha_i)$. Thus $\sigma$ and $\tau$ agree on the range of $\alpha$. By D4, the subalgebra generated by this range is all of $E$, so equality on the range implies equality as $\mathbb Q$-algebra homomorphisms. Extensionality then gives $\sigma=\tau$.

## D6. `Formalism.Q3.mq_isGalois`

Let $h:\operatorname{IsMQ}(a,\alpha)$. Then

$$
\operatorname{IsGalois}(\mathbb Q,E).
$$

Proof: consider the polynomial

$$
p(X)=\prod_{i:\operatorname{Fin}k}\left(X^2-C(a_i)\right)\in\mathbb Q[X].
$$

It is monic. Each $\alpha_i$ is a root of $p$ in $E$, because $\alpha_i^2=a_i$. After mapping $p$ to $E$, it splits: each quadratic factor $X^2-C(a_i)$ maps to

$$
(X-C(\alpha_i))(X-C(-\alpha_i)).
$$

Thus $p$ is a splitting polynomial over $E$. The roots of $p$ generate $E$: the root set contains every $\alpha_i$, so the field generated by the roots contains the range of $\alpha$, and D4 says the adjoin of that range is top. Hence $E$ is a splitting field of $p$. It follows that $E$ is normal over $\mathbb Q$, and therefore Galois over $\mathbb Q$.

## D7. `Formalism.Q3.exists_square_roots_closure`

For every $k:\mathbb N$ and every $a:\operatorname{Fin}k\to\mathbb Z$, there exists

$$
\beta:\operatorname{Fin}k\to\overline{\mathbb Q}
$$

such that for every $i:\operatorname{Fin}k$,

$$
\beta_i^2=(a_i:\overline{\mathbb Q}).
$$

Here $\overline{\mathbb Q}$ denotes the algebraic closure of $\mathbb Q$.

Proof: for each $i$, apply the fact that the algebraic closure of $\mathbb Q$ is algebraically closed and contains a square root of every element, using the positive natural number $2$, to obtain a square root of $a_i$. Choose these roots simultaneously to obtain $\beta$.

## D8. `Formalism.Q3.adjoin_subtype_top`

Let $L$ be a type in `Type` with field and $\mathbb Q$-algebra structures. Let $K$ be an intermediate field of $L$. Let $k:\mathbb N$, let $\beta:\operatorname{Fin}k\to L$, and assume

$$
K=\operatorname{IntermediateField.adjoin}_{\mathbb Q}(\operatorname{Set.range}\beta).
$$

Let $\alpha':\operatorname{Fin}k\to K$, and assume that for every $i$,

$$
(\alpha'_i:L)=\beta_i.
$$

Finally, let $K$ be equipped with an arbitrary $\mathbb Q$-algebra structure. Then

$$
\operatorname{IntermediateField.adjoin}_{\mathbb Q}(\operatorname{Set.range}\alpha')=\top
$$

inside $K$.

Proof: first, any two $\mathbb Q$-algebra structures on the intermediate field $K$ are equal, so it suffices to use the canonical intermediate-field algebra structure. With that structure, the image of $\operatorname{Set.range}\alpha'$ under the inclusion $K\hookrightarrow L$ is exactly $\operatorname{Set.range}\beta$. Applying compatibility of intermediate-field adjoin with mapping along the inclusion $K\hookrightarrow L$, the image in $L$ of the adjoin of $\operatorname{Set.range}\alpha'$ is the adjoin of $\operatorname{Set.range}\beta$, which is $K$ by hypothesis. Therefore every element of $K$ lies in that adjoin, so the adjoin is top.

## D9. `Formalism.Q3.mqGalois`

The proposition

$$
\texttt{Formalism.Q3.MQGalois}
$$

holds.

Proof: unfold `MQGalois`. Given $k,E,a,\alpha$ satisfying `IsMQ a α` and given the hypothesis $\forall i,\ a_i\ne0$, the required four assertions are supplied respectively by D6 (`mq_isGalois`), D2 (`mq_sigma`), D3 (`mq_galSign_mul`), and D5 (`mq_injective`).

## D10. `Formalism.Q3.mqExists`

The proposition

$$
\texttt{Formalism.Q3.MQExists}
$$

holds.

Proof: unfold `MQExists`. Given $k:\mathbb N$ and $a:\operatorname{Fin}k\to\mathbb Z$, use D7 to choose $\beta:\operatorname{Fin}k\to\overline{\mathbb Q}$ with $\beta_i^2=a_i$ for all $i$. Let

$$
K=\operatorname{IntermediateField.adjoin}_{\mathbb Q}(\operatorname{Set.range}\beta)
$$

inside $\overline{\mathbb Q}$. Each $\beta_i$ is integral over $\mathbb Q$, since it is a root of the monic polynomial $X^2-C(a_i)$. Hence $K$ is finite-dimensional over $\mathbb Q$, and therefore has a number-field structure. Define $\alpha':\operatorname{Fin}k\to K$ by taking $\alpha'_i$ to be $\beta_i$ viewed as an element of $K$. Then $\alpha'_i{}^2=a_i$ in $K$, by the defining property of $\beta$ and subtype extensionality. Also, applying D8 with this $K$, this $\beta$, the defining equality for $K$, and the equality of coercions of $\alpha'_i$, gives

$$
\operatorname{IntermediateField.adjoin}_{\mathbb Q}(\operatorname{Set.range}\alpha')=\top.
$$

Thus `IsMQ a α'` holds, so the required field $K$, its field and number-field structures, and the map $\alpha'$ give a witness for `MQExists`.
