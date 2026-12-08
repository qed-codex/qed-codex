---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/WeightShiftProduct.lean"
declarations: ["Formalism.HermitianLattices.GenusMassVolumes.weight_shift_product", "Formalism.HermitianLattices.GenusMassVolumes.cumulant_expansion", "Formalism.HermitianLattices.GenusMassVolumes.rank_formula", "Formalism.HermitianLattices.GenusMassVolumes.weighted_sum_eq_quadratic_form"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "60741cbb6e75d071da082dc15911e96998bd8f3a633606ed4385007ff59a469d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.HermitianLattices.GenusMassVolumes` and opens the finite-set and measure-theory namespaces. It introduces no ambient variables, no global hypotheses, and no new definitions, structures, classes, or instances. The four listed declarations are all theorems with no explicit parameters; each theorem’s type is one of the named propositions from the reference material. There is no `noncomputable` definition in the module. In the reference proposition used by D2, the finite index type is required to lie in `Type` (universe 0); the other listed statements use only finite ordinal index types and complex matrices.

## D1. `Formalism.HermitianLattices.GenusMassVolumes.weight_shift_product`

**Statement.** The theorem has conclusion exactly the proposition `Formalism.HermitianLattices.GenusMassVolumes.OppositeSignRhoDifferenceEqCard`. Thus it proves the statement described by that proposition, with no additional hypotheses beyond the quantifiers and assumptions inside that proposition.

**Proof.** The proof fixes $N$, a two-valued sign function $sg$ on the standard $N$-element index set, the associated function $\rho$, and indices $a<b$ with $sg(a)=sg(b)$. Let

$$
S_a^+=\{c\mid a<c,\ sg(c)\ne sg(a)\},\qquad
S_a^-=\{c\mid c<a,\ sg(c)\ne sg(a)\}.
$$

First it proves the cardinality identity

$$
|S_a^+|
=
|\{e\mid a<e<b,\ sg(e)\ne sg(a)\}|
+
|\{c\mid b<c,\ sg(c)\ne sg(b)\}|.
$$

This is obtained by showing that $S_a^+$ is the disjoint union of the two sets on the right. The only point needing the assumption $sg(a)=sg(b)$ is the exclusion of $c=b$, where opposite-sign membership would contradict equality of signs.

Second it proves

$$
|\{c\mid c<b,\ sg(c)\ne sg(b)\}|
=
|\{e\mid a<e<b,\ sg(e)\ne sg(a)\}|
+
|S_a^-|.
$$

Again this is a disjoint-union cardinality identity, splitting $\{c\mid c<b,\ sg(c)\ne sg(b)\}$ according as $c<a$, $c=a$, or $a<c<b$, and using $sg(a)=sg(b)$ to exclude $c=a$.

Finally, substituting these two identities into

$$
\rho(a)-\rho(b)
=
\frac{|S_a^+|-|S_a^-|}{2}
-
\frac{|\{c\mid b<c,\ sg(c)\ne sg(b)\}|-|\{c\mid c<b,\ sg(c)\ne sg(b)\}|}{2},
$$

the two “outside” cardinalities cancel, leaving exactly

$$
|\{e\mid a<e<b,\ sg(e)\ne sg(a)\}|.
$$

The last step is arithmetic simplification.

## D2. `Formalism.HermitianLattices.GenusMassVolumes.cumulant_expansion`

**Statement.** The theorem has conclusion exactly the proposition `Formalism.HermitianLattices.GenusMassVolumes.CumulantLowerBound`. Thus it proves the inequality stated there, with no additional hypotheses beyond the finite index type, the probability weights, the centering condition, and the bound on the variables appearing in that proposition.

**Proof.** The proof first establishes a private real-variable estimate: if $\varepsilon\le 1$ and $|y|\le \varepsilon$, then

$$
1+y+\frac{y^2}{2}\left(1-\frac{4\varepsilon}{9}\right)\le e^y.
$$

It obtains this from the Taylor estimate for $\exp$ at order $3$,

$$
\left|e^y-\left(1+y+\frac{y^2}{2}\right)\right|
\le \frac{2}{9}|y|^3,
$$

together with $|y|^3\le \varepsilon y^2$, which follows from $|y|\le\varepsilon$.

Now let the finite index set, weights $P_j\ge0$, centered variables $y_j$, and $\varepsilon$ be as in the proposition, so $\sum_j P_j=1$, $\sum_j P_jy_j=0$, $0\le\varepsilon\le1$, and $|y_j|\le\varepsilon$. Define

$$
V=\sum_j P_jy_j^2.
$$

Then $V\ge0$. Also, since $y_j^2\le\varepsilon^2$ for every $j$, one has $V\le\varepsilon^2$. Put

$$
z=\frac{V}{2}\left(1-\frac{4\varepsilon}{9}\right).
$$

Because $0\le\varepsilon\le1$, this gives $z\ge0$. Summing the private pointwise inequality with weights $P_j$, and using $\sum P_j=1$ and $\sum P_jy_j=0$, gives

$$
1+z
=
\sum_j P_j\left(1+y_j+\frac{y_j^2}{2}\left(1-\frac{4\varepsilon}{9}\right)\right)
\le
\sum_j P_j e^{y_j}.
$$

Taking logarithms yields

$$
\log(1+z)\le \log\!\left(\sum_j P_j e^{y_j}\right).
$$

The proof then compares $z$ with $\varepsilon$. Since $z\le V/2$ and $V\le\varepsilon^2\le\varepsilon$, one has $z\le\varepsilon/2$. It uses the elementary lower bound

$$
1-\frac{1}{1+z}\le \log(1+z)
$$

for $1+z>0$, and the inequality

$$
z(1-z)\le 1-\frac{1}{1+z},
$$

which follows by multiplying through by $1+z>0$ and using $z\ge0$. It also proves

$$
\frac{V}{2}(1-\varepsilon)\le z(1-z)
$$

by combining $z\le\varepsilon/2$, $z\ge0$, and the definition of $z$. Chaining these inequalities gives

$$
\frac{V}{2}(1-\varepsilon)
\le z(1-z)
\le 1-\frac{1}{1+z}
\le \log(1+z)
\le \log\!\left(\sum_j P_j e^{y_j}\right),
$$

which is exactly the required lower bound.

## D3. `Formalism.HermitianLattices.GenusMassVolumes.rank_formula`

**Statement.** The theorem has conclusion exactly the proposition `Formalism.HermitianLattices.GenusMassVolumes.RankLeTwiceMin`. Thus it proves the stated rank bound for a complex matrix whose entries vanish between equal signs, with no additional hypotheses beyond those in that proposition.

**Proof.** The proof first uses a private rank inequality for complex square matrices $A,B$ of the same finite size:

$$
\operatorname{rank}(A+B)\le \operatorname{rank}(A)+\operatorname{rank}(B).
$$

This is proved by identifying matrix rank with the dimension of the image of the associated linear map, using that the image of $A+B$ is contained in the sum of the images of $A$ and $B$, and then applying the dimension bound for sums of subspaces.

For the main argument, fix $N$, a sign function $sg$, and a complex $N\times N$ matrix $X$ satisfying $X_{ab}=0$ whenever $sg(a)=sg(b)$. Define diagonal matrices $D_+$ and $D_-$, where $D_+$ has entry $1$ at positions of sign true and $0$ elsewhere, and $D_-$ has entry $1$ at positions of sign false and $0$ elsewhere. Then

$$
\operatorname{rank}(D_+)=|\{a\mid sg(a)=\text{true}\}|,
\qquad
\operatorname{rank}(D_-)=|\{a\mid sg(a)=\text{false}\}|.
$$

The vanishing condition on $X$ implies

$$
X=D_+XD_-+D_-XD_+.
$$

Indeed, entries between equal signs are zero by hypothesis, while an entry from a true row to a false column is selected by the first summand, and an entry from a false row to a true column is selected by the second.

Each product $D_+XD_-$ and $D_-XD_+$ has rank at most both $\operatorname{rank}(D_+)$ and $\operatorname{rank}(D_-)$, because multiplication on either side cannot increase rank. Hence each has rank at most

$$
\min\{\operatorname{rank}(D_+),\operatorname{rank}(D_-)\}.
$$

Applying the private rank inequality for the sum of these two matrices gives

$$
\operatorname{rank}(X)
\le
2\min\{|\{a\mid sg(a)=\text{true}\}|,\ |\{a\mid sg(a)=\text{false}\}|\},
$$

as required.

## D4. `Formalism.HermitianLattices.GenusMassVolumes.weighted_sum_eq_quadratic_form`

**Statement.** The theorem has conclusion exactly the proposition `Formalism.HermitianLattices.GenusMassVolumes.WeightedSumEqQuadraticForm`. Thus it proves the stated equality between the weighted sum of the quantities $V_i$ and the filtered quadratic-form expression, with no additional hypotheses beyond those in that proposition.

**Proof.** The proof fixes $N$, real numbers $\lambda_i$, a sign function $sg$, and a complex $N\times N$ matrix $X$ satisfying $X_{ab}=0$ whenever $sg(a)=sg(b)$. For each natural $i$, let $P_i$ be the diagonal matrix whose diagonal entry at $a$ is $1$ if $a<i$ and $0$ otherwise, and define

$$
V_i=\sum_{a,b}\left\|\bigl((1-P_i)XP_i\bigr)_{ab}\right\|^2.
$$

The proof first computes the entries of $(1-P_i)XP_i$: they are

$$
\bigl((1-P_i)XP_i\bigr)_{ab}
=
\begin{cases}
X_{ab},& i\le a\text{ and }b<i,\\
0,&\text{otherwise}.
\end{cases}
$$

Consequently,

$$
V_i=\sum_{a,b} \mathbf 1_{\,i\le a\text{ and }b<i}\,\|X_{ab}\|^2.
$$

Next the proof introduces a function $L$ on natural numbers by setting $L(n)=\lambda_n$ when $n<N$, and $L(n)=0$ otherwise. Thus $L(a)=\lambda_a$ for every index $a$. For each $i$ with $i+1<N$, the term

$$
(\lambda_i-\lambda_{i+1}+1)V_{i+1}
$$

is rewritten as

$$
\sum_{a,b}
\mathbf 1_{\,i\in [b,a)}
\bigl(L(i)-L(i+1)+1\bigr)\|X_{ab}\|^2,
$$

where $[b,a)$ means the natural interval $b\le i<a$. If $i+1\ge N$, the left-hand term is zero, and also the interval contribution is empty because every $a<N$. Summing over $i$ and interchanging the finite sums reduces the left side to a double sum over $a,b$, with inner sum

$$
\sum_{i=b}^{a-1}\bigl(L(i)-L(i+1)+1\bigr)
$$

over the natural interval $[b,a)$, interpreted as empty when $b\ge a$.

The proof establishes the telescoping identity, for $b\le a$,

$$
\sum_{i=b}^{a-1}\bigl(L(i)-L(i+1)+1\bigr)
=
L(b)-L(a)+(a-b),
$$

by induction on $a\ge b$. Therefore, for $b<a$, the coefficient becomes

$$
\lambda_b-\lambda_a+(a-b),
$$

and for $b\ge a$ the contribution is zero. Finally, if $sg(a)=sg(b)$, the hypothesis on $X$ gives $X_{ab}=0$, so all same-sign terms vanish. The remaining terms are exactly those with $b<a$ and $sg(a)\ne sg(b)$, yielding

$$
\sum_{a}\sum_{\substack{b<a\\ sg(a)\ne sg(b)}}
\bigl(\lambda_b-\lambda_a+(a-b)\bigr)\|X_{ab}\|^2,
$$

which is the right-hand side required by `Formalism.HermitianLattices.GenusMassVolumes.WeightedSumEqQuadraticForm`.
