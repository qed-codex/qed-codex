---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/Reciprocity.lean"
declarations: ["GlobalTheory.GLm.Recip.toG_coe", "GlobalTheory.GLm.Recip.coe_toG"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "064ef7b2fa83811ee9b5c1be2728e53c3fce349896cb1b996ec6c9608c324204", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 2, "verified": 2, "wrong": 2}
---

# Setting

This module is a noncomputable section in the namespace `GlobalTheory.GLm.Recip`. It opens `Polynomial`, `Formalism.MainNotions.ArithmeticCylinders`, `GlobalTheory.GLq`, and `GlobalTheory.GLm`, and uses classical logic. There are no global variables, notation declarations, definitions, structures, classes, or instances in the module; all six declarations are theorems.

Throughout, for a natural number $g$, the notation `Gn g n` denotes the reference type $\mathrm{GL}_n(\mathbb Z/g\mathbb Z)$, and `Mt g n` denotes the reference type of $n\times n$ matrices over $\mathbb Z/g\mathbb Z$. The names `toG`, `tl`, `br`, `InPar`, `res`, `hcT`, `mean`, and `IsClass` are used as in the reference material. The typeclass assumption `[Fact g.Prime]` means that $g$ is prime.

In D3, D5, and the third conjunct of D6, the groups denoted by `Type` are required to lie in Lean’s `Type`, not in an arbitrary universe. The concrete types `Gn g n` and `Mt g n` also lie in `Type`.

---

## D1. `GlobalTheory.GLm.Recip.toG_coe`

Let $g$ be prime and let $n$ be a natural number. For every element $h\in \mathrm{GL}_n(\mathbb Z/g\mathbb Z)$, viewed as an invertible matrix in `Mt g n`, the reference map `toG`, applied to the underlying matrix of $h$, returns $h$. That is,

$$
\operatorname{toG}(h:\mathrm{Mat}_n)=\,h.
$$

Proof: unfold the definition of `toG`. Since the underlying matrix of a unit $h$ is a unit, the conditional defining `toG` takes its unit branch. The result follows by unit extensionality and the fact that the chosen unit has the given matrix as its underlying matrix (`IsUnit.unit_spec`).

---

## D2. `GlobalTheory.GLm.Recip.coe_toG`

Let $g$ be prime and let $n$ be a natural number. Let $M$ be an $n\times n$ matrix over $\mathbb Z/g\mathbb Z$, and assume $M$ is a unit in the matrix monoid. Then the underlying matrix of $\operatorname{toG}(M)$ is exactly $M$:

$$
(\operatorname{toG}(M):\mathrm{Mat}_n)=M.
$$

Proof: unfold the definition of `toG`. The hypothesis that $M$ is a unit makes the defining conditional choose the unit branch. The chosen unit has underlying matrix $M$ by `IsUnit.unit_spec`.

---

## D3. `GlobalTheory.GLm.Recip.mean_conj`

Let $G$ be a finite group, with $G$ required to lie in Lean’s `Type`. Let $\chi,F:G\to\mathbb C$ be complex-valued functions, let $c\in\mathbb C$, and assume $\chi$ is a class function:

$$
\forall x,y\in G,\quad \chi(yxy^{-1})=\chi(x).
$$

Then

$$
\operatorname{mean}_{x\in G}\left(\chi(x)\left(c\sum_{y\in G}F(y^{-1}xy)\right)\right)
=
c\sum_{x\in G}F(x)\chi(x),
$$

where $\operatorname{mean}(f)=|G|^{-1}\sum_{x\in G}f(x)$.

Proof: unfold the definition of `mean`. For each fixed $y$, the conjugation change of variables $z=y^{-1}xy$ together with the class-function property of $\chi$ gives

$$
\sum_{x\in G}\chi(x)F(y^{-1}xy)
=
\sum_{x\in G}F(x)\chi(x).
$$

Then interchange the sums over $x$ and $y$, factor out $c$, and use that the cardinality of $G$, as a complex number, is nonzero. A final field simplification cancels the factor $|G|$ and gives the stated equality.

---

## D4. `GlobalTheory.GLm.Recip.mean_res`

Let $g$ be prime. Let $c,d,n$ be natural numbers with

$$
n=c+d.
$$

Let

$$
\chi:\mathrm{GL}_n(\mathbb Z/g\mathbb Z)\to\mathbb C,
\qquad
\Lambda:\mathrm{GL}_c(\mathbb Z/g\mathbb Z)\times \mathrm{GL}_d(\mathbb Z/g\mathbb Z)\to\mathbb C.
$$

Then

$$
\operatorname{mean}_{(h_1,h_2)\in \mathrm{GL}_c\times \mathrm{GL}_d}
\left(
\Lambda(h_1,h_2)\operatorname{res}_{c,d}(\chi)(h_1,h_2)
\right)
$$

is equal to

$$
\frac{1}{\left|\{x\in \mathrm{GL}_n:\operatorname{InPar}_c(x)\}\right|}
\sum_{x\in \mathrm{GL}_n}
\begin{cases}
\Lambda\!\left(\operatorname{toG}(\operatorname{tl}_c(x)),\operatorname{toG}(\operatorname{br}_{c,d}(x))\right)\chi(x),
& \operatorname{InPar}_c(x),\\[2mm]
0, & \text{otherwise}.
\end{cases}
$$

Here all matrices are over $\mathbb Z/g\mathbb Z$, and `res` is the reference block-restriction function.

Proof: apply the reference theorem
`GlobalTheory.T.blockParabolic_unitriangular_subgroups_GLnPrimeField` to $g,c,d,n$ and $n=c+d$. It gives in particular that for every $x$ with $\operatorname{InPar}_c(x)$, the top-left block $\operatorname{tl}_c(x)$ and bottom-right block $\operatorname{br}_{c,d}(x)$ are units, and that the cardinality of the parabolic set

$$
P=\{x\in \mathrm{GL}_n:\operatorname{InPar}_c(x)\}
$$

is

$$
|P|=|\mathrm{GL}_c|\cdot |\mathrm{GL}_d|\cdot g^{cd}.
$$

For a fixed $x$, the sum over $(h_1,h_2)\in \mathrm{GL}_c\times\mathrm{GL}_d$ appearing from the definition of `res` collapses to the single pair

$$
h_1=\operatorname{toG}(\operatorname{tl}_c(x)),
\qquad
h_2=\operatorname{toG}(\operatorname{br}_{c,d}(x)),
$$

using D1 and D2 to identify the underlying matrices. If $x\notin P$, the corresponding contribution is zero. After unfolding `mean` and `res`, one rewrites the cardinality of $P$ using the formula above, interchanges the finite sums, uses $|P|=|\mathrm{GL}_c||\mathrm{GL}_d|g^{cd}$ to cancel the factor $g^{-cd}$ appearing in `res`, and finishes by elementary complex arithmetic.

---

## D5. `GlobalTheory.GLm.Recip.eq_of_mean`

Let $G_1$ and $G_2$ be finite groups, both required to lie in Lean’s `Type`. Let

$$
A,B:G_1\to G_2\to\mathbb C.
$$

Assume:

1. For every $y\in G_2$, the function $x\mapsto A(x,y)$ is a class function on $G_1$.
2. For every $x\in G_1$, the function $y\mapsto A(x,y)$ is a class function on $G_2$.
3. For every $y\in G_2$, the function $x\mapsto B(x,y)$ is a class function on $G_1$.
4. For every $x\in G_1$, the function $y\mapsto B(x,y)$ is a class function on $G_2$.

Assume further that for every function

$$
\Lambda:G_1\to G_2\to\mathbb C
$$

which is a class function in each variable separately, one has

$$
\operatorname{mean}_{(x,y)\in G_1\times G_2}
\left(\Lambda(x,y)A(x,y)\right)
=
\operatorname{mean}_{(x,y)\in G_1\times G_2}
\left(\Lambda(x,y)B(x,y)\right).
$$

Then

$$
A=B.
$$

Proof: take the test function

$$
\Lambda(x,y)=\overline{A(x,y)-B(x,y)}.
$$

The four class-function hypotheses on $A$ and $B$ imply that this $\Lambda$ is a class function in each variable. Applying the assumed mean equality to this $\Lambda$, multiplying by the nonzero complex cardinality $|G_1\times G_2|$, and cancelling gives

$$
\sum_{(x,y)\in G_1\times G_2}
\overline{A(x,y)-B(x,y)}\,(A(x,y)-B(x,y))
=0.
$$

The summands are the complex norm squares

$$
\left|A(x,y)-B(x,y)\right|^2,
$$

which are real and nonnegative. Their sum is zero, so each summand is zero. Hence each complex number $A(x,y)-B(x,y)$ is zero, and therefore $A=B$.

---

## D6. `GlobalTheory.GLm.Recip.reciprocity`

For every prime $g$, the following three assertions hold.

### First assertion

For all natural numbers $a,b,n$ with

$$
n=a+b,
$$

for every

$$
\chi:\mathrm{GL}_n(\mathbb Z/g\mathbb Z)\to\mathbb C,
\qquad
\Phi:\mathrm{GL}_a(\mathbb Z/g\mathbb Z)\to \mathrm{GL}_b(\mathbb Z/g\mathbb Z)\to\mathbb C,
$$

if $\chi$ is a class function, then

$$
\operatorname{mean}_{x\in \mathrm{GL}_n}
\left(\chi(x)\,\operatorname{hcT}_{a,b}(\Phi)_n(x)\right)
=
\operatorname{mean}_{(h_1,h_2)\in \mathrm{GL}_a\times \mathrm{GL}_b}
\left(
\operatorname{res}_{a,b}(\chi)(h_1,h_2)\,\Phi(h_1,h_2)
\right).
$$

Here `hcT a b Φ n` is the reference averaging operator on $\mathrm{GL}_n$.

### Second assertion

For all natural numbers $c,d,n$ with

$$
n=c+d,
$$

for every

$$
\chi:\mathrm{GL}_n(\mathbb Z/g\mathbb Z)\to\mathbb C,
\qquad
\Lambda:\mathrm{GL}_c(\mathbb Z/g\mathbb Z)\to \mathrm{GL}_d(\mathbb Z/g\mathbb Z)\to\mathbb C,
$$

one has

$$
\operatorname{mean}_{(h_1,h_2)\in \mathrm{GL}_c\times \mathrm{GL}_d}
\left(
\Lambda(h_1,h_2)\operatorname{res}_{c,d}(\chi)(h_1,h_2)
\right)
$$

equal to

$$
\frac{1}{\left|\{x\in \mathrm{GL}_n:\operatorname{InPar}_c(x)\}\right|}
\sum_{x\in \mathrm{GL}_n}
\begin{cases}
\Lambda\!\left(\operatorname{toG}(\operatorname{tl}_c(x)),\operatorname{toG}(\operatorname{br}_{c,d}(x))\right)\chi(x),
& \operatorname{InPar}_c(x),\\[2mm]
0, & \text{otherwise}.
\end{cases}
$$

### Third assertion

For all finite groups $G_1,G_2$ lying in Lean’s `Type`, and all functions

$$
A,B:G_1\to G_2\to\mathbb C,
$$

if the four class-function conditions from D5 hold for $A$ and $B$, and if for every $\Lambda:G_1\to G_2\to\mathbb C$ that is a class function in each variable separately one has

$$
\operatorname{mean}_{(x,y)\in G_1\times G_2}
\left(\Lambda(x,y)A(x,y)\right)
=
\operatorname{mean}_{(x,y)\in G_1\times G_2}
\left(\Lambda(x,y)B(x,y)\right),
$$

then $A=B$.

Proof: fix a prime $g$. The theorem is proved as a conjunction. The second conjunct is exactly D4 applied at this $g$, with variables $c,d,n,\chi,\Lambda$. The third conjunct is exactly D5. For the first conjunct, fix $a,b,n$ with $n=a+b$, functions $\chi,\Phi$, and the class-function hypothesis on $\chi$. Let

$$
P=\{x\in \mathrm{GL}_n:\operatorname{InPar}_a(x)\}
$$

and define

$$
F(x)=
\begin{cases}
\Phi\!\left(\operatorname{toG}(\operatorname{tl}_a(x)),\operatorname{toG}(\operatorname{br}_{a,b}(x))\right),
& \operatorname{InPar}_a(x),\\
0, & \text{otherwise}.
\end{cases}
$$

By the definition of `hcT`,

$$
\operatorname{hcT}_{a,b}(\Phi)_n(x)
=
|P|^{-1}\sum_{y\in \mathrm{GL}_n}F(y^{-1}xy).
$$

Apply D3 (`mean_conj`) to $\chi$, this $F$, the class-function hypothesis on $\chi$, and the scalar $c=|P|^{-1}$. It gives

$$
\operatorname{mean}_{x\in \mathrm{GL}_n}
\left(\chi(x)\operatorname{hcT}_{a,b}(\Phi)_n(x)\right)
=
|P|^{-1}\sum_{x\in \mathrm{GL}_n}F(x)\chi(x).
$$

On the other hand, D4 (`mean_res`) applied with $c=a$, $d=b$, $\chi$, and $\Lambda=\Phi$ gives

$$
\operatorname{mean}_{(h_1,h_2)\in \mathrm{GL}_a\times \mathrm{GL}_b}
\left(\Phi(h_1,h_2)\operatorname{res}_{a,b}(\chi)(h_1,h_2)\right)
=
|P|^{-1}\sum_{x\in \mathrm{GL}_n}F(x)\chi(x).
$$

Since complex multiplication is commutative, the left-hand side is the same as the mean of $\operatorname{res}_{a,b}(\chi)\Phi$. Combining the two displayed equalities gives the first assertion.
