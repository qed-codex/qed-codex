---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/Example.lean"
declarations: ["Formalism.HN.PolygonExample.E2", "Formalism.HN.PolygonExample.e₀", "Formalism.HN.PolygonExample.e₁", "Formalism.HN.PolygonExample.Lx", "Formalism.HN.PolygonExample.Px", "Formalism.HN.PolygonExample.zl_id", "Formalism.HN.PolygonExample.coord0", "Formalism.HN.PolygonExample.coord1", "Formalism.HN.PolygonExample.one_le_norm", "Formalism.HN.PolygonExample.discrete_of_le", "Formalism.HN.PolygonExample.vx", "Formalism.HN.PolygonExample.vx_li", "Formalism.HN.PolygonExample.Lx_eq", "Formalism.HN.PolygonExample.rk_Lx", "Formalism.HN.PolygonExample.covol_Lx", "Formalism.HN.PolygonExample.Px_le", "Formalism.HN.PolygonExample.e₀_ne", "Formalism.HN.PolygonExample.covol_Px", "Formalism.HN.PolygonExample.rk_Px", "Formalism.HN.ex_deg", "Formalism.HN.ex_rk", "Formalism.HN.ex_slope", "Formalism.HN.ex_isLat", "Formalism.HN.ex_bounds", "Formalism.HN.ex_Psat", "Formalism.HN.ex_slopes", "Formalism.HN.example_of", "Formalism.HN.polygon_worked_example"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4f02b8720c917913283647c8824a29544646a3008868555c63514220c150c894", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 28, "undecided": 0, "verified": 28, "wrong": 0}
---

# Setting

The module is written in a `noncomputable` section. It opens the namespaces `Module` and `Submodule`. The declarations D1–D19 live in the namespace `Formalism.HN.PolygonExample`; D20–D28 live in the namespace `Formalism.HN` after opening `Formalism.HN.PolygonExample`. In D20–D28 there is a local notation $\rho_x$ for the identity additive monoid homomorphism of $E_2$.

There are no ambient variables beyond those appearing in each declaration. The type $E_2$ is a concrete type in `Type` (universe level 0), not a universe-polymorphic parameter. All submodules in the polygon example are $\mathbb Z$-submodules of $E_2$. In D27 the hypotheses are the universe-level-0 versions of the reference propositions `Formalism.HN.MuChar`, `Formalism.HN.HNStep`, and `Formalism.HN.HNSlopes`, so the types quantified inside those propositions lie in `Type`.

## D1. `Formalism.HN.PolygonExample.E2`

This is an abbreviation defining $E_2$ to be the Euclidean space

$$
E_2 := \mathbb R^{\mathrm{Fin}(2)}
$$

with its usual Euclidean inner product and norm. It is a concrete type in `Type`.

## D2. `Formalism.HN.PolygonExample.e₀`

The element $e_0 \in E_2$ is the first standard coordinate vector, defined by `EuclideanSpace.single 0 1`. Thus its coordinate at $0$ is $1$, and its other coordinate is $0$.

## D3. `Formalism.HN.PolygonExample.e₁`

The element $e_1 \in E_2$ is the second standard coordinate vector, defined by `EuclideanSpace.single 1 1`. Thus its coordinate at $1$ is $1$, and its other coordinate is $0$.

## D4. `Formalism.HN.PolygonExample.Lx`

The $\mathbb Z$-submodule $L_x \subseteq E_2$ is

$$
L_x := \operatorname{span}_{\mathbb Z}\{e_0,\; 2e_1\},
$$

where $2e_1$ means the real scalar multiple $(2:\mathbb R)\cdot e_1$. Equivalently, $L_x$ consists of integer combinations $m e_0+n(2e_1)$ with $m,n\in\mathbb Z$.

## D5. `Formalism.HN.PolygonExample.Px`

The $\mathbb Z$-submodule $P_x \subseteq E_2$ is

$$
P_x := \operatorname{span}_{\mathbb Z}\{e_0\}.
$$

Thus $P_x=\mathbb Z e_0$.

## D6. `Formalism.HN.PolygonExample.zl_id`

For every $\mathbb Z$-submodule $N\subseteq E_2$,

$$
\operatorname{zl}(\operatorname{id}_{E_2},N)=N.
$$

Here `zl` is the image of an additive subgroup under an additive homomorphism, regarded as a $\mathbb Z$-submodule. The proof is by extensionality and simplification using the definition of `zl`: membership on both sides reduces to membership in $N$.

## D7. `Formalism.HN.PolygonExample.coord0`

For all integers $m,n$,

$$
\bigl(m e_0+n(2e_1)\bigr)(0)=m,
$$

where the right-hand side is regarded as a real number via the canonical coercion $\mathbb Z\to\mathbb R$. The proof is by simplification using the coordinate definitions of $e_0$ and $e_1$.

## D8. `Formalism.HN.PolygonExample.coord1`

For all integers $m,n$,

$$
\bigl(m e_0+n(2e_1)\bigr)(1)=2n,
$$

again with $n$ coerced to $\mathbb R$. The proof simplifies the coordinates of $e_0,e_1$, then uses ring normalization.

## D9. `Formalism.HN.PolygonExample.one_le_norm`

If $x\in L_x$ and $x\neq 0$, then

$$
1\le \|x\|.
$$

The proof first proves that every coordinate of a vector $y\in E_2$ satisfies $|y_i|\le \|y\|$. Since $x\in L_x$, write $x=m e_0+n(2e_1)$ with $m,n\in\mathbb Z$. If $m=0$, then $n\neq 0$, and the coordinate at $1$ gives $|2n|\le \|x\|$, hence $\|x\|\ge 1$. If $m\neq 0$, the coordinate at $0$ gives $|m|\le \|x\|$, hence $\|x\|\ge 1$. This uses `coord0` and `coord1`.

## D10. `Formalism.HN.PolygonExample.discrete_of_le`

For every $\mathbb Z$-submodule $N\subseteq E_2$ with $N\le L_x$, the subtype $N$ has the discrete topology. The proof shows that the singleton $\{0\}$ is open in $N$: if $y\in N$ has distance $<1$ from $0$ and $y\neq 0$, then $y$ is a nonzero element of $L_x$, so `one_le_norm` gives $\|y\|\ge 1$, contradicting the distance bound. Hence zero is isolated, so $N$ is discrete.

## D11. `Formalism.HN.PolygonExample.vx`

The family $v_x:\mathrm{Fin}(2)\to E_2$ is defined by

$$
v_x(0)=e_0,\qquad v_x(1)=2e_1.
$$

Thus its range is the generating set $\{e_0,2e_1\}$ of $L_x$.

## D12. `Formalism.HN.PolygonExample.vx_li`

The family $v_x$ is linearly independent over $\mathbb Z$. The proof applies the pair criterion for linear independence. If $s e_0+t(2e_1)=0$ with $s,t\in\mathbb Z$, then evaluating at coordinate $0$ gives $s=0$, and evaluating at coordinate $1$ gives $2t=0$, hence $t=0$. This uses `coord0` and `coord1`.

## D13. `Formalism.HN.PolygonExample.Lx_eq`

The equality

$$
L_x=\operatorname{span}_{\mathbb Z}(\operatorname{range} v_x)
$$

holds. The proof compares the generating sets $\{e_0,2e_1\}$ and the range of $v_x$, using the definition of $v_x$ and the two-element structure of $\mathrm{Fin}(2)$.

## D14. `Formalism.HN.PolygonExample.rk_Lx`

The $\mathbb Z$-rank of $L_x$ is

$$
\operatorname{rk}(L_x)=2.
$$

The proof rewrites $L_x$ using `Lx_eq`, then uses that the finrank of the span of a linearly independent family is its cardinality. It applies `vx_li` and the fact that $\mathrm{Fin}(2)$ has cardinality $2$.

## D15. `Formalism.HN.PolygonExample.covol_Lx`

The covolume of $L_x$ is

$$
\operatorname{covol}(L_x)=2.
$$

The proof first obtains the discrete topology on $L_x$ from `discrete_of_le`. It constructs a $\mathbb Z$-basis $b$ of $L_x$ whose underlying vectors are $v_x(0)=e_0$ and $v_x(1)=2e_1$, using `vx_li` and `Lx_eq`. Then it applies `Formalism.F.covolEqGram`: the covolume is the square root of the determinant of the Gram matrix. The Gram matrix of $e_0,2e_1$ is

$$
\begin{pmatrix}1&0\\0&4\end{pmatrix},
$$

whose determinant is $4$. Hence the covolume is $\sqrt4=2$.

## D16. `Formalism.HN.PolygonExample.Px_le`

The inclusion

$$
P_x\le L_x
$$

holds. The proof uses monotonicity of the span: the singleton generating set $\{e_0\}$ is contained in the two-element set $\{e_0,2e_1\}$, so its span is contained in the span of the larger set.

## D17. `Formalism.HN.PolygonExample.e₀_ne`

The vector $e_0$ is nonzero:

$$
e_0\neq 0.
$$

The proof evaluates the first coordinate: $e_0(0)=1$, whereas $0(0)=0$, giving a contradiction if $e_0=0$.

## D18. `Formalism.HN.PolygonExample.covol_Px`

The covolume of $P_x$ is

$$
\operatorname{covol}(P_x)=1.
$$

The proof applies the second part of `Formalism.F.covolBasic` to the nonzero vector $e_0$: for $v\neq 0$,

$$
\operatorname{covol}(\operatorname{span}_{\mathbb Z}\{v\})=\|v\|.
$$

Since $P_x=\operatorname{span}_{\mathbb Z}\{e_0\}$ and $\|e_0\|=1$, the result follows. It uses `e₀_ne`.

## D19. `Formalism.HN.PolygonExample.rk_Px`

The $\mathbb Z$-rank of $P_x$ is

$$
\operatorname{rk}(P_x)=1.
$$

The proof shows that the one-element family $[e_0]$ is linearly independent over $\mathbb Z$: if $g e_0=0$, evaluating at coordinate $0$ gives $g=0$. Since $P_x$ is the span of the range of this family, the finrank equals the cardinality $1$.

## D20. `Formalism.HN.ex_deg`

For every $\mathbb Z$-submodule $N\subseteq E_2$,

$$
\deg_{\mathrm{HN}}(\rho_x,N)=\operatorname{deg}(N),
$$

where $\rho_x$ is the identity additive homomorphism of $E_2$. The proof unfolds `Formalism.HN.deg` and uses `zl_id`, so the degree of the image under the identity is the degree of $N$ itself.

## D21. `Formalism.HN.ex_rk`

For every $\mathbb Z$-submodule $N\subseteq E_2$,

$$
\operatorname{rk}_{\mathrm{HN}}(\rho_x,N)=\operatorname{rk}(N).
$$

The proof unfolds `Formalism.HN.rk` and uses `zl_id`.

## D22. `Formalism.HN.ex_slope`

For every $\mathbb Z$-submodule $N\subseteq E_2$,

$$
\operatorname{slope}_{\mathrm{HN}}(\rho_x,N)=\operatorname{slope}(N).
$$

The proof unfolds `Formalism.HN.slope` and uses `zl_id`.

## D23. `Formalism.HN.ex_isLat`

For every $\mathbb Z$-submodule $N\subseteq E_2$ with $N\le L_x$,

$$
\operatorname{IsLat}(\rho_x,N)
$$

holds. By definition this means that $\rho_x$ is injective on $N$ and that `zl` of $N$ under $\rho_x$ has the discrete topology. The first part is immediate because $\rho_x$ is the identity. The second part uses `zl_id` to identify the image with $N$, then applies `discrete_of_le` with the hypothesis $N\le L_x$.

## D24. `Formalism.HN.ex_bounds`

For every $\mathbb Z$-submodule $N\subseteq E_2$ with $N\le L_x$,

$$
\operatorname{rk}(N)\le 2
$$

and

$$
\operatorname{deg}(N)\le 0,
$$

and moreover

$$
\operatorname{rk}(N)=2 \implies \operatorname{deg}(N)\le -\log 2.
$$

The proof first obtains the discrete topology on $N$ and on $L_x$, and the finite $\mathbb Z$-module structure on $L_x$. The rank bound follows from monotonicity of finrank and `rk_Lx`. For the degree bounds, the proof establishes lower bounds for the covolume of $N$. If $\operatorname{rk}(N)=2$, it uses `Formalism.F.covolAntiSameRank` together with $N\le L_x$ and `covol_Lx` to get $2\le \operatorname{covol}(N)$. It also proves $1\le \operatorname{covol}(N)$: if $N=\bot$, this is `Formalism.F.covolBasic`; otherwise `Formalism.F.shortVector` supplies a nonzero vector in $N$, and `one_le_norm` combined with a rank split into $0,1,2$ yields the bound. Since $\operatorname{deg}(N)=-\log(\operatorname{covol}(N))$, these covolume bounds give the stated degree bounds.

## D25. `Formalism.HN.ex_Psat`

The submodule $P_x$ is saturated in $L_x$ with respect to $\rho_x$:

$$
\operatorname{IsSat}(\rho_x,L_x,P_x).
$$

By definition this means $P_x\le L_x$ and the $\mathbb Z$-submodule $P_x$ is saturated in $L_x$ in the real-span sense. The inclusion is `Px_le`. For saturation, take $x\in L_x$ and suppose $x$ lies in the real span of $P_x$. Write $x=m e_0+n(2e_1)$ using the definition of $L_x$. The real span of $P_x$ is the real span of $e_0$, so $x=c e_0$ for some real $c$. Evaluating the second coordinate gives $2n=0$, hence $n=0$. Then $x=m e_0\in P_x$. This uses `coord1` and the description of the real span of an integer span.

## D26. `Formalism.HN.ex_slopes`

Let $n$ be a natural number, let $s:\mathrm{Fin}(n)\to\mathbb R$, and assume:
1. $n=2$;
2. $s$ is antitone;
3. for every real $\theta>0$, the cardinality of
   

$$
\{j:\mathrm{Fin}(n)\mid \theta\le s(j)\}
$$

   is $0$;
4. the cardinality of
   

$$
\{j:\mathrm{Fin}(n)\mid 0\le s(j)\}
$$

   is $1$;
5. the sum of all values of $s$ is $-\log 2$.

Then for every $j:\mathrm{Fin}(n)$,

$$
s(j)=
\begin{cases}
0,& (j:\mathbb N)=0,\\
-\log 2,& (j:\mathbb N)\ne 0.
\end{cases}
$$

The proof substitutes $n=2$. Condition 3 implies every value is $\le 0$. Antitonicity gives $s(1)\le s(0)$. If $s(1)\ge 0$, then both entries are $\ge 0$, contradicting condition 4; hence $s(1)<0$. If $s(0)\neq 0$, then since $s(0)\le 0$ we get $s(0)<0$, and then both entries are negative, again contradicting condition 4; hence $s(0)=0$. The sum condition then gives $s(1)=-\log2$.

## D27. `Formalism.HN.example_of`

Assume the universe-level-0 versions of the propositions:

$$
\text{MuChar},\qquad \text{HNStep},\qquad \text{HNSlopes}.
$$

Then the proposition `Formalism.HN.Example` holds. The proof unfolds `Formalism.HN.Example` and proves its conjuncts.

It first records the facts $e_0\in L_x$, $e_0\in P_x$, $L_x\neq\bot$, $P_x\neq\bot$, $\operatorname{rk}(L_x)=2$, $\operatorname{rk}(P_x)=1$, $\deg(L_x)=-\log2$, $\deg(P_x)=0$, and $\operatorname{rk}(\bot)=0$, using the earlier polygon calculations and D20–D23. It also derives the uniform bounds from D24 for all submodules of $L_x$.

Using `MuChar` for $L_x$, it proves $\operatorname{muMax}(L_x)=0$: the upper bound follows from $\deg(N)\le 0$ for all $N\le L_x$, and the lower bound follows by testing $N=P_x$, which has degree $0$ and rank $1$. It proves $\operatorname{muMin}(L_x)=-\log2$: the upper bound comes from testing $P_x$ in the second characterization, and the lower bound is checked for all $N\le L_x$ by splitting according to $\operatorname{rk}(N)\in\{0,1,2\}$ and using the bounds from D24.

Using `HNStep` for $L_x$, it shows that for every positive $\theta$, the step $\operatorname{hnStep}(L_x,\theta)$ is $\bot$: if it were nonzero, then $\theta\le \operatorname{muMin}$ of the step, while the step has nonpositive degree and nonnegative rank, forcing a contradiction. It then shows $0\le\operatorname{muMin}(P_x)$ using the second characterization for $P_x$. From this and the minimality property of `HNStep`, it proves

$$
\operatorname{hnStep}(L_x,0)=P_x.
$$

For the reverse inclusion, any element of the step has the form $m e_0+n(2e_1)$. If $n\neq0$, then $e_0$ and that element are linearly independent over $\mathbb Z$ inside the step, so the step has rank at least $2$. Since it is contained in $L_x$, its rank is exactly $2$. But the `HNStep` properties and the degree bound for rank $2$ contradict $0\le\operatorname{muMin}$ of the step. Hence $n=0$, so the element lies in $P_x$. It also proves

$$
\operatorname{hnStep}(L_x,-\log2)=L_x
$$

using saturation for the upper inclusion and the minimality property together with $-\log2\le\operatorname{muMin}(L_x)$ for the lower inclusion.

Finally, using `HNSlopes` for $L_x$, it applies D26 to the slope list of $L_x$. The antitone property is part of `HNSlopes`; the positive-$\theta$ filter cardinalities vanish because the corresponding steps are $\bot$; the zero filter cardinality is $1$ because the step at $0$ is $P_x$, of rank $1$; and the sum of the slope list is $\deg(L_x)=-\log2$. This gives the slope-list description in `Formalism.HN.Example`. Combining all conjuncts proves `Formalism.HN.Example`.

## D28. `Formalism.HN.polygon_worked_example`

The proposition `Formalism.HN.Example` holds unconditionally. The proof applies D27 with:
- the first hypothesis supplied by `Formalism.HN.slope_characterization`;
- the third hypothesis supplied by `Formalism.HN.polygon_slopes_characterization`;
- the second hypothesis supplied by `Formalism.HN.hnStep_of` applied to
  `Formalism.HN.degree_supermodular`,
  `Formalism.HN.slope_characterization`,
  `Formalism.HN.maximal_slope_ratio`,
  `Formalism.HN.finite_supremum_slopes`,
  `Formalism.HN.real_saturation_property`, and
  `Formalism.HN.saturation_basic_properties`.
