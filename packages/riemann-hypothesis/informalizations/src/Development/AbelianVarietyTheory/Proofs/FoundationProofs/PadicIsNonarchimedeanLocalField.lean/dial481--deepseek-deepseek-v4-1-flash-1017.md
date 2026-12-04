---
module: "src/Development/AbelianVarietyTheory/Proofs/FoundationProofs/PadicIsNonarchimedeanLocalField.lean"
declarations: ["GlobalTheory.SplitWeil.padic_isValuativeTopology", "GlobalTheory.SplitWeil.padic_isNonarchimedeanLocalField", "GlobalTheory.SplitWeil.secondCountable", "GlobalTheory.SplitWeil.t2Space", "GlobalTheory.SplitWeil.nabs_mul", "GlobalTheory.SplitWeil.nabs_one", "GlobalTheory.SplitWeil.nabs_pos", "GlobalTheory.SplitWeil.om_one", "GlobalTheory.SplitWeil.om_mul", "GlobalTheory.SplitWeil.sideMul", "GlobalTheory.SplitWeil.om_mem_SB", "GlobalTheory.SplitWeil.exists_hasConductor_one", "GlobalTheory.SplitWeil.HasConductor.ne_one", "GlobalTheory.SplitWeil.HasConductor.isLocallyConstant", "GlobalTheory.SplitWeil.HasConductor.continuous"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "671392e057aa048e50adf6bdee73eb29b9f9848bcd83f4826e821fab777fec28", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 41, "undecided": 13, "verified": 15, "wrong": 13}
---

# Setting

The module is noncomputable and lives in the namespace `GlobalTheory.SplitWeil`. It uses the standard measure-theory, valuation, and matrix conventions, with scoped notation for nonnegative reals, extended nonnegative reals, pointwise operations, and topology. The declarations are universe-polymorphic; none is restricted to a particular universe such as `Type 0`.

There are two ambient contexts.

First, a $p$-adic context: $p$ is a natural number with the hypothesis that $p$ is prime, and the field is $\mathbb Q_p$.

Second, a general nonarchimedean local field context: $k$ is a field with a valuation relation, a topology, and the structure of a nonarchimedean local field. We write $v(x)$ for the valuation of $x$, $k^\times$ for the unit group, $\mathcal O_k$ for the ring of integers inside $k$, $\mathfrak m_k$ for its maximal ideal, and $\Bbbk_k$ for its residue field. The module uses the already available notions `nabs`, `resCard`, `SB`, `HasConductor`, `IsUnitVol`, and `IsSelfDual`.

Later sections add assumptions. A measurable section assumes that $k$ has a measurable-space structure compatible with its Borel structure. An “Om” section assumes finite index types $a,b$ with decidable equality and a multiplicative character $\mu:k^\times\to\mathbb C^\times$. A “Char” section assumes an additive character $\psi:k\to\mathrm{Circle}$ and a unit $c:k^\times$. From D38 onward, it also assumes that $k$ is measurable and Borel, and that $\nu$ is an additive Haar measure on $k$. D41 does not assume Haar measure separately, because its hypothesis `IsUnitVol ν` already includes that.

## D1. `GlobalTheory.SplitWeil.padic_valuation_lt_iff`

For a prime $p$ and $x,y\in\mathbb Q_p$,

$$
v(x)<v(y)\quad\Longleftrightarrow\quad \|x\|<\|y\|,
$$

where $v$ is the valuation on $\mathbb Q_p$ and $\|\cdot\|$ is the $p$-adic norm.

Proof: compare the given valuation with the standard multiplicative valuation on $\mathbb Q_p$. The cases $y=0$ and $x=0$ are handled separately. For nonzero $x,y$, rewrite both norms using the standard formula relating the $p$-adic norm to the logarithm of the multiplicative valuation. Since $p>1$, real exponentiation with base $p$ is strictly monotone, and strict monotonicity of the logarithm on nonzero elements gives the equivalence.

## D2. `GlobalTheory.SplitWeil.padic_isValuativeTopology`

Instance: the topology on $\mathbb Q_p$ is a valuative topology.

Proof: use the criterion that it suffices to compare neighborhoods of zero with valuation inequalities. Given a metric ball around zero, choose a nonzero element $y$ with sufficiently small norm; then the valuation inequality $v(z)<v(y)$ implies the metric inequality, by D1. Conversely, given a valuation ball $v(z)<\gamma$, use surjectivity of the valuation to choose $y$ with $v(y)=\gamma$; then the metric ball of radius $\|y\|$ lies inside the valuation ball, again by D1. This uses existence of small norms in a normed field and surjectivity of the valuation.

## D3. `GlobalTheory.SplitWeil.padic_isNonarchimedeanLocalField`

Instance: $\mathbb Q_p$ is a nonarchimedean local field.

The instance is constructed with no additional data; all required structure comes from the existing $p$-adic field instances.

## D4. `GlobalTheory.SplitWeil.secondCountable`

For the ambient $k$, the topology is second countable.

Proof: equip $k$ with the right uniform structure coming from its additive topological group, and use that $k$ is a uniform additive group. Construct a rank-one structure for the valuation from a chosen rank-at-most-one embedding composed with the embedding of the value group. Then obtain that $k$ is a proper space from the general theorem that a nontrivially normed field that is weakly locally compact is proper. A proper space is second countable, giving the conclusion.

## D5. `GlobalTheory.SplitWeil.t2Space`

For the ambient $k$, the topology is Hausdorff.

Proof: again use the right uniform structure from the additive topological group and the uniform additive group structure. The standard separation instance for uniform additive groups gives the $T_2$ property.

## D6. `GlobalTheory.SplitWeil.isOpen_int`

The ring of integers $\mathcal O_k$ is open as a subset of $k$.

Proof: this is the standard openness of the valuation ring.

## D7. `GlobalTheory.SplitWeil.isCompact_int`

The ring of integers $\mathcal O_k$ is compact as a subset of $k$.

Proof: apply the general compactness of closed balls of radius $1$ in a nonarchimedean local field. The ring of integers is exactly the closed ball of radius $1$.

## D8. `GlobalTheory.SplitWeil.nabs_mul`

For $x,y\in k^\times$,

$$
\operatorname{nabs}_k(xy)=\operatorname{nabs}_k(x)\,\operatorname{nabs}_k(y).
$$

Proof: unfold the definition of `nabs` and use multiplicativity of the distribution character.

## D9. `GlobalTheory.SplitWeil.nabs_one`

$$
\operatorname{nabs}_k(1)=1.
$$

Proof: simplification from the definition.

## D10. `GlobalTheory.SplitWeil.nabs_pos`

For every $x\in k^\times$,

$$
0<\operatorname{nabs}_k(x).
$$

Proof: unfold `nabs` and use positivity of the distribution character on nonzero units.

## D11. `GlobalTheory.SplitWeil.cball`

For $s\in k^\times$, define

$$
\operatorname{cball}(s)=\{x\in k: v(x)\le v(s)\}.
$$

Here $k$ is implicit and $s$ is explicit. This is a noncomputable definition depending on the valuation.

## D12. `GlobalTheory.SplitWeil.cball_eq_smul`

For $s\in k^\times$,

$$
\operatorname{cball}(s)=s\cdot\mathcal O_k
$$

as subsets of $k$, where $k^\times$ acts on $k$ by multiplication.

Proof: extend over $x\in k$. Membership in $s\cdot\mathcal O_k$ is equivalent to $s^{-1}x\in\mathcal O_k$. By the valuation-ring membership criterion, this is $v(s^{-1}x)\le1$. Using multiplicativity and $v(s)>0$, this is equivalent to $v(x)\le v(s)$, which is precisely $x\in\operatorname{cball}(s)$.

## D13. `GlobalTheory.SplitWeil.isOpen_cball`

For $s\in k^\times$, the set $\operatorname{cball}(s)$ is open in $k$.

Proof: rewrite $\operatorname{cball}(s)=s\cdot\mathcal O_k$ using D12. The ring of integers is open by D6, and multiplication by a unit is a homeomorphism, so the translate is open.

## D14. `GlobalTheory.SplitWeil.isCompact_cball`

For $s\in k^\times$, the set $\operatorname{cball}(s)$ is compact.

Proof: apply the compactness of closed balls in a nonarchimedean local field; $\operatorname{cball}(s)$ is the closed ball of radius $v(s)$.

## D15. `GlobalTheory.SplitWeil.cball_mem_nhds`

For $s\in k^\times$,

$$
\operatorname{cball}(s)\in\mathcal N(0).
$$

Proof: by D13 it is open, and it contains $0$ because $v(0)\le v(s)$.

## D16. `GlobalTheory.SplitWeil.exists_cball_subset`

If $U$ is a neighborhood of $0$ in $k$, then there exists $s\in k^\times$ such that

$$
\operatorname{cball}(s)\subseteq U.
$$

Proof: use the characterization of neighborhoods of zero in a valuative topology to obtain a value $\gamma$ such that every element with valuation less than $\gamma$ lies in $U$. Use surjectivity of the valuation to choose $y$ with $v(y)=\gamma$, so $y\ne0$. Choose a nonzero $r$ with $v(r)<1$. Let $s=ry\in k^\times$. If $z\in\operatorname{cball}(s)$, then

$$
v(z)\le v(ry)=v(r)v(y)<v(y)=\gamma,
$$

so $z\in U$.

## D17. `GlobalTheory.SplitWeil.exists_isUnitVol`

In the measurable Borel context, there exists a measure $\nu$ on $k$ such that

$$
\operatorname{IsUnitVol}(\nu).
$$

Proof: take the positive compact set whose underlying set is $\mathcal O_k$. It is compact by D7, open by D6, and contains $0$. The Haar measure associated to this positive compact set is an additive Haar measure, and its value on $\mathcal O_k$ is $1$ by the standard self-normalization property. Hence it satisfies `IsUnitVol`.

## D18. `GlobalTheory.SplitWeil.measure_cball`

Let $\nu$ be an additive Haar measure on $k$, and let $s\in k^\times$. Then

$$
\nu(\operatorname{cball}(s))
=
\operatorname{distribHaarChar}_k(s)\cdot\nu(\mathcal O_k).
$$

Proof: first obtain the second-countable and Hausdorff instances from D4 and D5. Rewrite $\operatorname{cball}(s)=s\cdot\mathcal O_k$ using D12, then apply the Haar scaling formula for the distribution character.

## D19. `GlobalTheory.SplitWeil.measureReal_cball`

Let $\nu$ be an additive Haar measure on $k$, and let $s\in k^\times$. Then

$$
\nu_{\mathbb R}(\operatorname{cball}(s))
=
\operatorname{nabs}_k(s)\cdot\nu_{\mathbb R}(\mathcal O_k),
$$

where $\nu_{\mathbb R}$ denotes the real-valued measure associated to $\nu$.

Proof: unfold the real-valued measure and `nabs`, and apply D18.

## D20. `GlobalTheory.SplitWeil.nabs_eq_one_of_valuation_eq_one`

If $x\in k^\times$ satisfies $v(x)=1$, then

$$
\operatorname{nabs}_k(x)=1.
$$

Proof: locally put a Borel structure on $k$. Use D17 to choose a unit-volume additive Haar measure $\nu$. Apply D19 to $x$. Since $v(x)=1$, the ball $\operatorname{cball}(x)$ equals $\mathcal O_k$. Thus D19 gives

$$
\nu_{\mathbb R}(\mathcal O_k)
=
\operatorname{nabs}_k(x)\nu_{\mathbb R}(\mathcal O_k).
$$

Because $\nu$ has unit volume, $\nu_{\mathbb R}(\mathcal O_k)=1$, so $\operatorname{nabs}_k(x)=1$.

## D21. `GlobalTheory.SplitWeil.mem_cball_uniformiser`

Let $\varpi\in\mathcal O_k$ be irreducible, let $x\in k^\times$ satisfy $x=\varpi$ in $k$, and let $y\in\mathcal O_k$. Then

$$
(y:k)\in\operatorname{cball}(x)
\quad\Longleftrightarrow\quad
y\in\mathfrak m_k.
$$

Proof: use that the maximal ideal is generated by the irreducible element $\varpi$. Rewrite the cball condition as $v(y)\le v(\varpi)$ and apply the valuation-ring divisibility criterion.

## D22. `GlobalTheory.SplitWeil.nabs_uniformiser`

Let $\varpi\in\mathcal O_k$ be irreducible, and let $x\in k^\times$ satisfy $x=\varpi$ in $k$. Then

$$
\operatorname{nabs}_k(x)
=
(\operatorname{resCard}_k:\mathbb R)^{-1}.
$$

Proof: put a Borel structure on $k$ and choose a unit-volume Haar measure $\nu$ by D17. Choose a section of the residue map $\mathcal O_k\to\Bbbk_k$. For each residue $r$, let

$$
S_r=\{z\in k: -(l(r):k)+z\in\operatorname{cball}(x)\}.
$$

Using D21, one shows that each $S_r$ lies in $\mathcal O_k$, that the sets $S_r$ are pairwise disjoint, and that their union is $\mathcal O_k$. Each $S_r$ is measurable. Therefore

$$
\nu(\mathcal O_k)=\sum_r\nu(S_r).
$$

Each $S_r$ is a translate of $\operatorname{cball}(x)$, so by translation invariance and D18,

$$
\nu(S_r)=\nu(\operatorname{cball}(x))
=
\operatorname{distribHaarChar}_k(x).
$$

The sum has $\operatorname{resCard}_k$ terms. Since $\nu(\mathcal O_k)=1$, we get

$$
1=\operatorname{resCard}_k\cdot\operatorname{distribHaarChar}_k(x),
$$

hence $\operatorname{nabs}_k(x)=(\operatorname{resCard}_k)^{-1}$.

## D23. `GlobalTheory.SplitWeil.om_one`

In the Om context, for every $\Phi:\mathrm{Matrix}(b,a;k)\to\mathbb C$,

$$
\operatorname{om}_\mu(1,1,\Phi)=\Phi.
$$

Proof: extend over matrices $x$. Unfold the definition of `om`. The determinant of the identity is $1$, and `nabs` of the identity is $1$ by D9, so every scalar factor is $1$.

## D24. `GlobalTheory.SplitWeil.om_mul`

For $g,g'\in GL_a(k)$, $h,h'\in GL_b(k)$, and $\Phi:\mathrm{Matrix}(b,a;k)\to\mathbb C$,

$$
\operatorname{om}_\mu(gg',hh',\Phi)
=
\operatorname{om}_\mu(g,h,\operatorname{om}_\mu(g',h',\Phi)).
$$

Proof: extend over matrices $x$. Unfold `om`. Use multiplicativity of determinants and of $\mu$, the identity `nabs_mul` from D8, the real power law for products, inversion of a product, and associativity of matrix multiplication. A final ring calculation finishes the identity.

## D25. `GlobalTheory.SplitWeil.sideMul`

For $g\in GL_a(k)$ and $h\in GL_b(k)$, define a homeomorphism

$$
\operatorname{sideMul}(g,h):
\mathrm{Matrix}(b,a;k)\to\mathrm{Matrix}(b,a;k)
$$

by

$$
x\mapsto h^{-1}xg,
$$

with inverse

$$
x\mapsto hxg^{-1}.
$$

Here $k,a,b$ are implicit, while $g$ and $h$ are explicit. Both maps are continuous because they are given by multiplication by constant matrices.

## D26. `GlobalTheory.SplitWeil.om_mem_SB`

In the Om context, let $g\in GL_a(k)$, $h\in GL_b(k)$, and $\Phi:\mathrm{Matrix}(b,a;k)\to\mathbb C$. If

$$
\Phi\in SB(\mathrm{Matrix}(b,a;k)),
$$

then

$$
\operatorname{om}_\mu(g,h,\Phi)\in SB(\mathrm{Matrix}(b,a;k)).
$$

Proof: compose $\Phi$ with the homeomorphism `sideMul(g,h)` from D25. The composition is locally constant because $\Phi$ is locally constant and the homeomorphism is continuous; it has compact support because compact support is preserved under homeomorphisms. Hence the composition lies in $SB$. The function $\operatorname{om}_\mu(g,h,\Phi)$ is a constant scalar multiple of this composition, and $SB$ is a submodule, so it is closed under scalar multiplication.

## D27. `GlobalTheory.SplitWeil.ratCircle`

Define an additive homomorphism

$$
\operatorname{ratCircle}:
\mathrm{AddCircle}(1:\mathbb Q)\to\mathrm{AddCircle}(1:\mathbb R)
$$

induced by the rational cast $\mathbb Q\to\mathbb R$. It sends the class of a rational $r$ modulo $1$ to the class of the same real number modulo $1$. It is well defined because integers map to integers.

## D28. `GlobalTheory.SplitWeil.ratCircle_eq_zero`

For $x\in\mathrm{AddCircle}(1:\mathbb Q)$, if

$$
\operatorname{ratCircle}(x)=0,
$$

then $x=0$.

Proof: use quotient induction on $x$, writing $x$ as the class of $r\in\mathbb Q$. The hypothesis says that the real class of $r$ is zero, so there is an integer $n$ with $r=n$ in $\mathbb R$. Casting back gives $r=n$ in $\mathbb Q$, hence the rational class of $r$ is zero. Thus $x=0$.

## D29. `GlobalTheory.SplitWeil.exists_hasConductor_one`

For the ambient $k$, there exists an additive character

$$
\psi:k\to\mathrm{Circle}
$$

such that

$$
\operatorname{HasConductor}(\psi,1).
$$

Here $1$ is the unit of $k^\times$.

Proof: choose an irreducible $\varpi\in\mathcal O_k$. Let $A=\mathcal O_k$ as an additive subgroup of $k$. The class of $\varpi^{-1}$ in $k/A$ is nonzero; otherwise $\varpi^{-1}\in\mathcal O_k$, forcing $v(\varpi)\ge1$, contradicting $v(\varpi)<1$ for an irreducible uniformiser. Choose a character $c$ on $k/A$ whose value at this class is nonzero. Compose the quotient map $k\to k/A$, then $c$, then `ratCircle`, and finally the standard map from the additive circle to the circle group. This gives an additive character $\psi$.

To prove $\operatorname{HasConductor}(\psi,1)$: first suppose all $y$ with $v(y)\le v(x)$ satisfy $\psi(y)=1$. If $v(x)>0$, then $x\ne0$, $v(x^{-1})<1$, and D21 gives $v(x^{-1})\le v(\varpi)$. Hence $v(\varpi^{-1})\le v(x)$, so the hypothesis applies to $y=\varpi^{-1}$, giving $\psi(\varpi^{-1})=1$. By construction this forces the chosen character value to be zero, contradicting its nonzero choice via D28. Thus $v(x)\le0$. Conversely, if $v(x)\le0$, then $x\in\mathcal O_k$. For any $y$ with $v(y)\le v(x)$, also $y\in\mathcal O_k$, so the class of $y$ in $k/A$ is zero; hence $\psi(y)=1$. Therefore the conductor of $\psi$ is $1$.

## D30. `GlobalTheory.SplitWeil.HasConductor.eq_one`

If $h:\operatorname{HasConductor}(\psi,c)$ and $y\in\operatorname{cball}(c)$, then

$$
\psi(y)=1.
$$

Proof: apply the defining equivalence of `HasConductor` with $x=c$. The condition $v(c)\le v(c)$ is reflexive, so every $y\in\operatorname{cball}(c)$ satisfies $\psi(y)=1$.

## D31. `GlobalTheory.SplitWeil.HasConductor.ne_one`

If $h:\operatorname{HasConductor}(\psi,c)$, then

$$
\psi\ne 1
$$

as an additive character.

Proof: suppose $\psi$ is identically $1$. Choose a nonzero $r$ with $v(r)<1$. Apply the conductor condition to $x=r^{-1}c$. Since $\psi$ is identically $1$, the left-hand condition holds, so

$$
v(r^{-1}c)\le v(c).
$$

Rewriting $v(r^{-1}c)=v(r)^{-1}v(c)$ and using $v(r)<1$ gives $v(r^{-1}c)>v(c)$, a contradiction.

## D32. `GlobalTheory.SplitWeil.HasConductor.isLocallyConstant`

If $h:\operatorname{HasConductor}(\psi,c)$, then $\psi$ is locally constant.

Proof: use the criterion that a function is locally constant iff it is eventually equal to its value at each point. For a point $x$, the set

$$
\{z: -x+z\in\operatorname{cball}(c)\}=x+\operatorname{cball}(c)
$$

is an open neighborhood of $x$, because $\operatorname{cball}(c)$ is open by D13 and contains $0$. If $z=x+t$ with $t\in\operatorname{cball}(c)$, then D30 gives $\psi(t)=1$. Hence

$$
\psi(z)=\psi(x+t)=\psi(x)\psi(t)=\psi(x).
$$

Thus $\psi$ is eventually equal to $\psi(x)$ near $x$.

## D33. `GlobalTheory.SplitWeil.HasConductor.continuous`

If $h:\operatorname{HasConductor}(\psi,c)$, then $\psi$ is continuous.

Proof: by D32, $\psi$ is locally constant; locally constant maps are continuous.

## D34. `GlobalTheory.SplitWeil.HasConductor.exists_ne_one`

Let $h:\operatorname{HasConductor}(\psi,c)$, let $s\in k^\times$, and let $x\in k$ satisfy

$$
x\notin\operatorname{cball}(c s^{-1}).
$$

Then there exists $t\in\operatorname{cball}(s)$ such that

$$
\psi(tx)\ne1.
$$

Proof: suppose for contradiction that $\psi(tx)=1$ for all $t\in\operatorname{cball}(s)$. First $x\ne0$, since otherwise $x\in\operatorname{cball}(c s^{-1})$. For any $y$ with $v(y)\le v(sx)$, put $t=yx^{-1}$. Then

$$
v(t)=v(y)v(x)^{-1}\le v(sx)v(x)^{-1}=v(s),
$$

so $t\in\operatorname{cball}(s)$. The supposition gives $\psi(y)=\psi(tx)=1$. Applying the conductor condition at $sx$ yields

$$
v(sx)\le v(c).
$$

Rearranging gives $v(x)\le v(c s^{-1})$, i.e. $x\in\operatorname{cball}(c s^{-1})$, contradiction.

## D35. `GlobalTheory.SplitWeil.add_mem_cball`

If $x,y\in\operatorname{cball}(s)$, then

$$
x+y\in\operatorname{cball}(s).
$$

Proof: by the nonarchimedean inequality,

$$
v(x+y)\le\max(v(x),v(y))\le v(s).
$$

Thus $x+y\in\operatorname{cball}(s)$.

## D36. `GlobalTheory.SplitWeil.neg_mem_cball`

If $x\in\operatorname{cball}(s)$, then

$$
-x\in\operatorname{cball}(s).
$$

Proof: $v(-x)=v(x)$, so the defining inequality is unchanged.

## D37. `GlobalTheory.SplitWeil.exists_cball_invariant`

For $f\in SB(k)$, there exists $s\in k^\times$ such that

$$
\forall t\in\operatorname{cball}(s),\ \forall x\in k,\quad f(x+t)=f(x).
$$

Proof: since $f$ is locally constant and compactly supported, for each point $x$ in the support of $f$ there is a neighborhood of $0$ on which translating by $t$ fixes $f(x)$. Using compactness of the support, obtain a neighborhood $U$ of $0$ such that for all $t\in U$ and all $x$ in the support, $f(x+t)=f(x)$. By D16 choose $s\in k^\times$ with $\operatorname{cball}(s)\subseteq U$. For $t\in\operatorname{cball}(s)$:
- if $x$ is in the support, then $f(x+t)=f(x)$;
- if $x$ is not in the support but $x+t$ is, then applying the previous case to $x+t$ and $-t$ gives $f(x)=f(x+t)$;
- if neither $x$ nor $x+t$ is in the support, both sides are zero.
Hence $f(x+t)=f(x)$ for all $x$.

## D38. `GlobalTheory.SplitWeil.fourier_eq_zero`

In the measurable Haar context, let $h:\operatorname{HasConductor}(\psi,c)$, let $s\in k^\times$, let $f:k\to\mathbb C$, and suppose

$$
\forall t\in\operatorname{cball}(s),\ \forall x\in k,\quad f(x+t)=f(x).
$$

If $y\notin\operatorname{cball}(c s^{-1})$, then

$$
\int_x f(x)\,\psi(xy)\,d\nu(x)=0.
$$

Proof: by D34, choose $t\in\operatorname{cball}(s)$ with $\psi(ty)\ne1$. Let

$$
g(x)=f(x)\psi(xy).
$$

Using translation invariance of the Haar measure,

$$
\int_x g(x)\,d\nu(x)=\int_x g(x+t)\,d\nu(x).
$$

But the translation hypothesis on $f$ and additivity of $\psi$ give

$$
g(x+t)=f(x+t)\psi((x+t)y)
=f(x)\psi(xy)\psi(ty)
=\psi(ty)g(x).
$$

Thus the integral $I$ satisfies $I=\psi(ty)I$. Since $\psi(ty)\ne1$, $I=0$.

## D39. `GlobalTheory.SplitWeil.fourier_indicator`

In the measurable Haar context, let $h:\operatorname{HasConductor}(\psi,c)$, $s\in k^\times$, and $x\in k$. Then

$$
\int_y \mathbf 1_{\operatorname{cball}(c s^{-1})}(y)\,\psi(yx)\,d\nu(y)
=
\mathbf 1_{\operatorname{cball}(s)}(x)\,
\nu_{\mathbb R}(\operatorname{cball}(c s^{-1})),
$$

where the real number on the right is regarded as a complex number.

Proof: if $x\in\operatorname{cball}(s)$ and $y\in\operatorname{cball}(c s^{-1})$, then

$$
v(yx)\le v(c s^{-1})v(s)=v(c),
$$

so $yx\in\operatorname{cball}(c)$. By D30, $\psi(yx)=1$. Hence the integrand is just the indicator of $\operatorname{cball}(c s^{-1})$, and its integral is the measure of that set.

If $x\notin\operatorname{cball}(s)$, the indicator of $\operatorname{cball}(c s^{-1})$ is invariant under translations by elements of $\operatorname{cball}(c s^{-1})$, because this cball is closed under addition and negation by D35 and D36. Applying D38 with $s'=c s^{-1}$, with $f$ the indicator of $\operatorname{cball}(c s^{-1})$, and with $y=x$, gives integral $0$, since the required exclusion $x\notin\operatorname{cball}(c (s')^{-1})=\operatorname{cball}(s)$ holds.

## D40. `GlobalTheory.SplitWeil.fourier_inversion`

In the measurable Haar context, let $h:\operatorname{HasConductor}(\psi,c)$ and let $f\in SB(k)$. Then

$$
\int_y\left(\int_x f(x)\,\psi(xy)\,d\nu(x)\right)d\nu(y)
=
\left(\nu_{\mathbb R}(\mathcal O_k)^2\cdot\operatorname{nabs}_k(c)\right)\cdot f(0),
$$

with the real coefficient embedded into $\mathbb C$.

Proof: by D37 choose $s\in k^\times$ such that $f(x+t)=f(x)$ for all $t\in\operatorname{cball}(s)$ and all $x$. Let

$$
e=\mathbf 1_{\operatorname{cball}(c s^{-1})}.
$$

For each $y$, D38 shows that the inner integral equals

$$
\int_x f(x)\,e(y)\,\psi(yx)\,d\nu(x):
$$

if $y\in\operatorname{cball}(c s^{-1})$, then $e(y)=1$; if not, D38 and $e(y)=0$ both give zero.

Swap the two integrals using Fubini. The integrability hypotheses hold because $e$ is the indicator of a compact set, $f$ is locally constant with compact support, and the character has norm one. After swapping, D39 gives

$$
\int_y e(y)\psi(yx)\,d\nu(y)
=
\mathbf 1_{\operatorname{cball}(s)}(x)\,
\nu_{\mathbb R}(\operatorname{cball}(c s^{-1})).
$$

Thus the double integral becomes

$$
\int_x f(x)\,\mathbf 1_{\operatorname{cball}(s)}(x)\,
\nu_{\mathbb R}(\operatorname{cball}(c s^{-1}))\,d\nu(x).
$$

If $x\in\operatorname{cball}(s)$, the translation-invariance hypothesis with $t=x$ and base point $0$ gives $f(x)=f(0)$. Therefore the value is

$$
\nu_{\mathbb R}(\operatorname{cball}(c s^{-1}))\,
\nu_{\mathbb R}(\operatorname{cball}(s))\, f(0).
$$

Apply D19 twice:

$$
\nu_{\mathbb R}(\operatorname{cball}(c s^{-1}))
=
\operatorname{nabs}_k(c s^{-1})\,\nu_{\mathbb R}(\mathcal O_k),
$$

$$
\nu_{\mathbb R}(\operatorname{cball}(s))
=
\operatorname{nabs}_k(s)\,\nu_{\mathbb R}(\mathcal O_k).
$$

Using multiplicativity from D8 and $s\cdot s^{-1}=1$,

$$
\operatorname{nabs}_k(c s^{-1})\,\operatorname{nabs}_k(s)
=
\operatorname{nabs}_k(c).
$$

Hence the coefficient is

$$
\nu_{\mathbb R}(\mathcal O_k)^2\,\operatorname{nabs}_k(c),
$$

as claimed.

## D41. `GlobalTheory.SplitWeil.isSelfDual_of_isUnitVol`

Let $\psi$ be an additive character and $\nu$ a measure. Suppose

$$
h:\operatorname{HasConductor}(\psi,1)
$$

and

$$
h_\nu:\operatorname{IsUnitVol}(\nu).
$$

Then

$$
\operatorname{IsSelfDual}(\psi,\nu).
$$

In this declaration the separate Haar-measure assumption is omitted; the hypothesis `IsUnitVol ν` supplies that $\nu$ is an additive Haar measure.

Proof: from `IsUnitVol ν` obtain that $\nu$ is an additive Haar measure. Let $f\in SB(k)$. Apply D40 with $c=1$. The right-hand side is

$$
\left(\nu_{\mathbb R}(\mathcal O_k)^2\cdot\operatorname{nabs}_k(1)\right)f(0).
$$

Since `IsUnitVol ν` gives $\nu_{\mathbb R}(\mathcal O_k)=1$, and D9 gives $\operatorname{nabs}_k(1)=1$, the coefficient is $1$. Thus

$$
\int_y\left(\int_x f(x)\psi(xy)\,d\nu(x)\right)d\nu(y)=f(0)
$$

for every $f\in SB(k)$. Together with the additive Haar property of $\nu$, this is exactly the definition of `IsSelfDual ψ ν`.
