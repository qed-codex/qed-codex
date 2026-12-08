---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraFrobeniusReciprocity.lean"
declarations: ["GlobalTheory.GLq.FrobRecHC.inPar_inv", "GlobalTheory.GLq.FrobRecHC.inPar_inv_iff", "GlobalTheory.GLq.FrobRecHC.tl_one", "GlobalTheory.GLq.FrobRecHC.br_one", "GlobalTheory.GLq.FrobRecHC.toG_inv", "GlobalTheory.GLq.FrobRecHC.hcT_adjoint"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0a572864be2634a179e3838f333b7821c91c265608c8515674b142c7556d6abc", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 2, "verified": 6, "wrong": 3}
---

# Setting

This module lies in the namespace `GlobalTheory.GLq.FrobRecHC`. It is a `noncomputable` section using classical logic. The ambient variables are $g:\mathbb N$, an implicit typeclass assumption that $g$ is prime (`Fact g.Prime`), and implicit natural numbers $a,b$. Unless explicitly rebound, $g,a,b$ are implicit in every declaration below.

For readability, write

$$
G_n=\operatorname{GL}_n(\mathbb Z/g\mathbb Z),\qquad
M_n=M_n(\mathbb Z/g\mathbb Z).
$$

Thus `Gn g n` is $G_n$, `Mt g n` is $M_n$, and the notation $\operatorname{InPar}_a$, $\operatorname{tl}_a$, $\operatorname{br}_{a,b}$, $\operatorname{toG}$, $\operatorname{hcT}$, $\operatorname{res}$, $\operatorname{ip}$, and `IsClass` is as in the referenced declarations. All types occurring here, including $G_n$, $M_n$, $\mathbb C$, and the relevant function spaces, lie in `Type`; no universe variables are introduced.

## D1. `GlobalTheory.GLq.FrobRecHC.inPar_inv`

Let $x\in G_{a+b}$. If

$$
h:\operatorname{InPar}_a(x:M_{a+b}),
$$

then

$$
\operatorname{InPar}_a\bigl((x^{-1}:G_{a+b}):M_{a+b}\bigr).
$$

The parameters $g,a,b$ are implicit; $x$ and $h$ are explicit.

Proof: use the parabolic-subgroup existence statement `par_basic` for $G_{a+b}$, which gives a subgroup $P$ whose membership is exactly $\operatorname{InPar}_a$. The hypothesis $h$ puts $x$ in $P$. Since $P$ is closed under inverses, $x^{-1}\in P$, and the same membership equivalence gives $\operatorname{InPar}_a(x^{-1})$.

## D2. `GlobalTheory.GLq.FrobRecHC.inPar_inv_iff`

For every $x\in G_{a+b}$,

$$
\operatorname{InPar}_a\bigl((x^{-1}:G_{a+b}):M_{a+b}\bigr)
\iff
\operatorname{InPar}_a(x:M_{a+b}).
$$

The parameters $g,a,b$ are implicit; $x$ is explicit.

Proof: the forward direction applies D1 to $x^{-1}$ and simplifies $(x^{-1})^{-1}=x$. The reverse direction is exactly D1 applied to $x$.

## D3. `GlobalTheory.GLq.FrobRecHC.tl_one`

The top-left block of the identity matrix is the identity:

$$
\operatorname{tl}_a(1:M_{a+b})=1\in M_a.
$$

The parameters $g,a,b$ are implicit; there are no explicit arguments.

Proof: prove equality of matrices by entrywise extensionality. Use `tl_apply` to identify an entry of $\operatorname{tl}_a(1)$ with the corresponding entry of the identity matrix on $M_{a+b}$, then simplify using the characterization of entries of the identity matrix.

## D4. `GlobalTheory.GLq.FrobRecHC.br_one`

The bottom-right block of the identity matrix is the identity:

$$
\operatorname{br}_{a,b}(1:M_{a+b})=1\in M_b.
$$

The parameters $g,a,b$ are implicit; there are no explicit arguments.

Proof: as in D3, use matrix extensionality, `br_apply` to identify entries of $\operatorname{br}_{a,b}(1)$ with entries of the identity matrix on $M_{a+b}$, and simplify.

## D5. `GlobalTheory.GLq.FrobRecHC.toG_inv`

Let $x\in G_{a+b}$ and suppose

$$
h:\operatorname{InPar}_a(x:M_{a+b}).
$$

Then both equalities hold in the respective general linear groups:

$$
\bigl(\operatorname{toG}(\operatorname{tl}_a(x:M_{a+b}))\bigr)^{-1}
=
\operatorname{toG}\bigl(\operatorname{tl}_a((x^{-1}:G_{a+b}):M_{a+b})\bigr),
$$

and

$$
\bigl(\operatorname{toG}(\operatorname{br}_{a,b}(x:M_{a+b}))\bigr)^{-1}
=
\operatorname{toG}\bigl(\operatorname{br}_{a,b}((x^{-1}:G_{a+b}):M_{a+b})\bigr).
$$

The parameters $g,a,b$ are implicit; $x$ and $h$ are explicit.

Proof: first use D1 to get $\operatorname{InPar}_a(x^{-1})$. Apply `blocks_mul` to the matrices $x$ and $x^{-1}$ under these two parabolic hypotheses. Since their product is the identity in $G_{a+b}$, and since D3 and D4 identify the top-left and bottom-right blocks of the identity matrix, one obtains

$$
\operatorname{tl}_a(x)\operatorname{tl}_a(x^{-1})=1,
\qquad
\operatorname{br}_{a,b}(x)\operatorname{br}_{a,b}(x^{-1})=1.
$$

Use `isUnit_blocks` for $x$ and for $x^{-1}$ to know the relevant block matrices are units. Then `toG_val` identifies `toG` of each block with the corresponding unit matrix, and uniqueness of inverses gives the two claimed equalities.

## D6. `GlobalTheory.GLq.FrobRecHC.fz`

This defines a function

$$
\operatorname{fz}: (G_{a+b}\to\mathbb C)\to
(G_a\to G_b\to\mathbb C)\to G_{a+b}\to\mathbb C.
$$

The parameters $g,a,b$ are implicit, with $g$ prime. The explicit parameters are:

$$
\chi:G_{a+b}\to\mathbb C,\qquad
\Phi:G_a\to G_b\to\mathbb C,\qquad
z:G_{a+b}.
$$

The value is

$$
\operatorname{fz}(\chi,\Phi,z)
=
\chi(z)\cdot
\begin{cases}
\Phi\!\left(
\operatorname{toG}\bigl(\operatorname{tl}_a((z^{-1}:G_{a+b}):M_{a+b})\bigr),
\operatorname{toG}\bigl(\operatorname{br}_{a,b}((z^{-1}:G_{a+b}):M_{a+b})\bigr)
\right),&
\text{if }\operatorname{InPar}_a\bigl((z^{-1}:G_{a+b}):M_{a+b}\bigr),\\
0,&\text{otherwise.}
\end{cases}
$$

Here $\Phi$ is curried, so the displayed pair is applied as $\Phi(u)(v)$.

## D7. `GlobalTheory.GLq.FrobRecHC.lhs_eq`

Let

$$
\chi:G_{a+b}\to\mathbb C,\qquad
\Phi:G_a\to G_b\to\mathbb C,
$$

and suppose $h_\chi:\operatorname{IsClass}(\chi)$. Put

$$
N=\left|\{p\in G_{a+b}:\operatorname{InPar}_a(p:M_{a+b})\}\right|.
$$

Then

$$
\operatorname{ip}\bigl(\chi,\operatorname{hcT}_{a,b}(\Phi,a+b)\bigr)
=
N^{-1}\sum_{z\in G_{a+b}}\operatorname{fz}(\chi,\Phi,z),
$$

where the cardinal $N$ is regarded as a complex number. The parameters $g,a,b$ are implicit; $\chi,\Phi,h_\chi$ are explicit.

Proof: unfold the definitions of `ip` and `hcT`. For each fixed $y\in G_{a+b}$, the sum over $x$ of

$$
\chi(x)\cdot
\Phi\!\left(\operatorname{toG}\operatorname{tl}_a(y^{-1}x^{-1}y),
\operatorname{toG}\operatorname{br}_{a,b}(y^{-1}x^{-1}y)\right)
$$

(with the evident indicator condition) is changed by the conjugating permutation $z\mapsto yzy^{-1}$ into $\sum_z \operatorname{fz}(\chi,\Phi,z)$. The class-function hypothesis is used here to replace $\chi(yzy^{-1})$ by $\chi(z)$. After summing over $y$, all inner sums are independent of $y$, so the sum over $y$ contributes the cardinality of $G_{a+b}$. Finally cancel the factor $|G_{a+b}|^{-1}$ using nonzeroness of the cardinality of a finite type.

## D8. `GlobalTheory.GLq.FrobRecHC.fz_eq`

For every $\chi:G_{a+b}\to\mathbb C$, $\Phi:G_a\to G_b\to\mathbb C$, and $x\in G_{a+b}$,

$$
\operatorname{fz}(\chi,\Phi,x)
=
\begin{cases}
\chi(x)\cdot
\Phi\!\left(
\bigl(\operatorname{toG}(\operatorname{tl}_a(x:M_{a+b}))\bigr)^{-1},
\bigl(\operatorname{toG}(\operatorname{br}_{a,b}(x:M_{a+b}))\bigr)^{-1}
\right),&
\text{if }\operatorname{InPar}_a(x:M_{a+b}),\\
0,&\text{otherwise.}
\end{cases}
$$

The parameters $g,a,b$ are implicit; $\chi,\Phi,x$ are explicit.

Proof: rewrite the definition of `fz`, then use D2 to replace the condition $\operatorname{InPar}_a(x^{-1})$ by $\operatorname{InPar}_a(x)$. Split on this condition. In the true case, use D5 to rewrite the inverses of the top-left and bottom-right units of $x$ as the corresponding `toG` values for $x^{-1}$. In the false case, the extra factor is zero.

## D9. `GlobalTheory.GLq.FrobRecHC.fibre_sum`

For every $\chi:G_{a+b}\to\mathbb C$, $\Phi:G_a\to G_b\to\mathbb C$, and $x\in G_{a+b}$,

$$
\sum_{p\in G_a\times G_b}
\begin{cases}
\chi(x)\Phi(p_1^{-1},p_2^{-1}),&
\text{if }\operatorname{InPar}_a(x:M_{a+b})
\land \operatorname{tl}_a(x:M_{a+b})=p_1
\land \operatorname{br}_{a,b}(x:M_{a+b})=p_2,\\
0,&\text{otherwise}
\end{cases}
=
\operatorname{fz}(\chi,\Phi,x).
$$

Here $p=(p_1,p_2)$, and the equalities $\operatorname{tl}_a(x)=p_1$, $\operatorname{br}_{a,b}(x)=p_2$ are equalities of matrices after coercing $p_1,p_2$ to $M_a,M_b$. The parameters $g,a,b$ are implicit; $\chi,\Phi,x$ are explicit.

Proof: first use D8 to rewrite $\operatorname{fz}$. If $x$ is not in the parabolic, both sides are zero. If $x$ is in the parabolic, use `isUnit_blocks` to know that $\operatorname{tl}_a(x)$ and $\operatorname{br}_{a,b}(x)$ are units, and use `toG_val` to identify them with their images under `toG`. Then exactly one pair $p\in G_a\times G_b$ satisfies the three conditions, namely

$$
p=\bigl(\operatorname{toG}(\operatorname{tl}_a(x)),\operatorname{toG}(\operatorname{br}_{a,b}(x))\bigr).
$$

The finite sum over all pairs therefore collapses to the single corresponding term, which is the right-hand side from D8.

## D10. `GlobalTheory.GLq.FrobRecHC.rhs_eq`

For every $\chi:G_{a+b}\to\mathbb C$ and $\Phi:G_a\to G_b\to\mathbb C$,

$$
\operatorname{ip}_{G_a\times G_b}\!\left(
p\mapsto \operatorname{res}_{a,b}(\chi)(p_1,p_2),
p\mapsto \Phi(p_1,p_2)
\right)
=
\left(|G_a|\cdot |G_b|\cdot g^{ab}\right)^{-1}
\sum_{z\in G_{a+b}}\operatorname{fz}(\chi,\Phi,z),
$$

where the cardinal product is regarded as a complex number. The parameters $g,a,b$ are implicit; $\chi,\Phi$ are explicit.

Proof: unfold `ip` and `res`, and use that the inverse and cardinality on the product group are componentwise:

$$
|G_a\times G_b|=|G_a|\cdot |G_b|.
$$

After substituting the definition of `res`, the expression becomes a double sum over $p\in G_a\times G_b$ and $x\in G_{a+b}$. For each fixed $x$, the sum over $p$ of the indicator condition times $\Phi(p_1^{-1},p_2^{-1})$ is identified, using D9 in reverse, with $\operatorname{fz}(\chi,\Phi,x)$. Then interchange the finite sums, collect the scalar factor $g^{-ab}$, and simplify the resulting complex cardinal factors by ring operations.

## D11. `GlobalTheory.GLq.FrobRecHC.hcT_adjoint`

For every natural number $g$ with $g$ prime, every $a,b,n:\mathbb N$, every proof $h_n:n=a+b$, every

$$
\chi:G_n\to\mathbb C,\qquad
\Phi:G_a\to G_b\to\mathbb C,
$$

and every $h_\chi:\operatorname{IsClass}(\chi)$,

$$
\operatorname{ip}_{G_n}\bigl(\chi,\operatorname{hcT}_{a,b}(\Phi,n)\bigr)
=
\operatorname{ip}_{G_a\times G_b}\!\left(
p\mapsto \operatorname{res}_{a,b}(\chi)(p_1,p_2),
p\mapsto \Phi(p_1,p_2)
\right).
$$

The parameters $g,a,b,n,h_n,\chi,\Phi,h_\chi$ are all explicit in this theorem (with the prime assumption on $g$ an implicit typeclass assumption).

Proof: substitute $n=a+b$ using $h_n$. Apply D7 to the left-hand side, giving

$$
N^{-1}\sum_z\operatorname{fz}(\chi,\Phi,z),
$$

where $N=|\{p\in G_{a+b}:\operatorname{InPar}_a(p)\}|$. Apply D10 to the right-hand side, giving

$$
\left(|G_a|\cdot |G_b|\cdot g^{ab}\right)^{-1}
\sum_z\operatorname{fz}(\chi,\Phi,z).
$$

Finally use `card_par`, which states

$$
N=|G_a|\cdot |G_b|\cdot g^{ab},
$$

so the two scalar factors agree and the two expressions are equal.
