---
module: "src/Lemmata/HermitianVanishing/KeyZero.lean"
declarations: ["Bl.HermitianVanishing.goal1"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0e8832e019b807eefd873cdb999ab3c7d8ab4257b3acd22b31e3c774f7efb71c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Bl.HermitianVanishing`. It declares no ambient variables, typeclass assumptions, definitions, or instances. The only public declaration listed is the theorem `Bl.HermitianVanishing.goal1`, which is a closed proposition with no parameters. The module also contains two private auxiliary lemmas used in the proof of that theorem.

The theorem’s conclusion is the proposition `Formalism.DivisionValues.OrthProjExists`. In that proposition, the quantified field type `K` is required to lie in `Type` (not in an arbitrary universe). The matrix dimensions are natural numbers. Notation used in the statement includes conjugate transpose `Hᴴ` and `Eᴴ`, the star operation `star` on `K`, complex conjugation `starRingEnd ℂ`, and the embedding `v0.embedding` of an infinite place into `ℂ`. The private auxiliary lemmas use scoped `ComplexOrder` to speak about positivity of complex matrices; the public theorem itself has no additional scoped hypotheses.

## D1. `Bl.HermitianVanishing.goal1`

The theorem has no explicit hypotheses. Its statement is exactly

$$
\texttt{Formalism.DivisionValues.OrthProjExists}.
$$

Unfolding that proposition, the theorem asserts the following. For every type $K$ in `Type` equipped with field, number field, and star-ring structures, for every infinite place $v_0$ of $K$ satisfying `IsConjAt v0`, for every $n,d:\mathbb N$, for every $n\times n$ matrix $H$ over $K$, if the entrywise image $H$ under $v_0.\mathrm{embedding}$ is positive definite, then for every $n\times d$ matrix $E$ over $K$ whose multiplication map $x\mapsto E x$ is injective, one has

$$
H^{\mathrm H}=H,
$$

$$
\operatorname{IsUnit}(\det H),
$$

$$
\operatorname{IsUnit}\bigl(\det(E^{\mathrm H} H E)\bigr),
$$

$$
\operatorname{IsOrthProj}\bigl(H,E,(E^{\mathrm H} H E)^{-1}(E^{\mathrm H} H)\bigr),
$$

and

$$
\forall\, \Pr,\quad \operatorname{IsOrthProj}(H,E,\Pr)\implies
\Pr=(E^{\mathrm H} H E)^{-1}(E^{\mathrm H} H).
$$

Here $H^{\mathrm H}$ and $E^{\mathrm H}$ denote conjugate transpose, and the inverse is the matrix inverse. The predicate `IsOrthProj H E Pr` means, in matrix terms, that

$$
\Pr E = I_d
$$

and

$$
E^{\mathrm H} H (I_n-E\Pr)=0.
$$

The proof first establishes two private auxiliary facts. Let $\varphi:K\to\mathbb C$ be a ring homomorphism satisfying $\varphi(\star a)=\overline{\varphi(a)}$ for all $a$. First, if the entrywise image of $H$ under $\varphi$ is positive definite, then any vector $y$ satisfying

$$
\sum_i \overline{y_i}(H y)_i=0
$$

must be zero. Second, under the same positivity hypothesis, $H$ is Hermitian: $H^{\mathrm H}=H$.

In the proof of `goal1`, one unfolds `OrthProjExists` and introduces the quantified data $K,v_0,n,d,H,E$ and the hypotheses that $v_0$ is star-compatible, that the image of $H$ is positive definite, and that $E$ has injective multiplication. Taking $\varphi=v_0.\mathrm{embedding}$, the star-compatibility hypothesis gives the required relation between $\varphi$ and complex conjugation. Applying the second auxiliary fact yields $H^{\mathrm H}=H$.

Next, the proof shows that $H$ has unit determinant. It suffices to prove that the multiplication map $x\mapsto Hx$ is injective. If $Hx=Hy$, then $H(x-y)=0$, so the Hermitian form $\sum_i \overline{(x-y)_i}(H(x-y))_i$ is zero. The first auxiliary fact gives $x-y=0$. Hence $x=y$. Using the matrix criterion relating unit determinant, invertibility, and injectivity of the multiplication map, one obtains $\operatorname{IsUnit}(\det H)$.

Similarly, the proof shows that $\det(E^{\mathrm H} H E)$ is a unit by proving that the multiplication map of $E^{\mathrm H} H E$ is injective. If $(E^{\mathrm H} H E)z=0$, then

$$
\sum_i \overline{z_i}\bigl((E^{\mathrm H} H E)z\bigr)_i=0.
$$

Using associativity of matrix multiplication and the adjoint identity for dot products, this is rewritten as

$$
\sum_i \overline{(Ez)_i}(H(Ez))_i=0.
$$

The first auxiliary fact gives $Ez=0$, and injectivity of $E$ gives $z=0$. Thus $\det(E^{\mathrm H} H E)$ is a unit.

Define

$$
\Pr_0=(E^{\mathrm H} H E)^{-1}(E^{\mathrm H} H).
$$

The first condition for `IsOrthProj` follows from associativity and the inverse-cancellation identity:

$$
\Pr_0 E=(E^{\mathrm H} H E)^{-1}(E^{\mathrm H} H E)=I_d.
$$

For the second condition, associativity and inverse cancellation give

$$
(E^{\mathrm H} H E)\Pr_0=E^{\mathrm H} H,
$$

so

$$
E^{\mathrm H} H(I_n-E\Pr_0)
=E^{\mathrm H}H-(E^{\mathrm H} H E)\Pr_0
=0.
$$

Thus $\Pr_0$ is an orthogonal projection in the sense of `IsOrthProj`.

Finally, for uniqueness, suppose $\Pr$ satisfies `IsOrthProj H E Pr`. The second condition gives

$$
E^{\mathrm H} H(I_n-E\Pr)=0,
$$

hence after distributing and rearranging,

$$
E^{\mathrm H} H=(E^{\mathrm H} H E)\Pr.
$$

Since $E^{\mathrm H} H E$ is invertible, multiplying on the left by its inverse gives

$$
\Pr=(E^{\mathrm H} H E)^{-1}(E^{\mathrm H} H)=\Pr_0.
$$

Combining these facts proves all conjuncts of `Formalism.DivisionValues.OrthProjExists`, and therefore proves `Bl.HermitianVanishing.goal1`.
