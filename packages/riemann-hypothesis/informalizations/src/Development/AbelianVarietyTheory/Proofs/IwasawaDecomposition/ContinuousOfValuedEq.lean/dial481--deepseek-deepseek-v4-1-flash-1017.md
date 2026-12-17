---
module: "src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ContinuousOfValuedEq.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module constructs, for every automorphism of a number field, a continuous homomorphism of the idele group that realizes the automorphism on diagonal, finite-local, and infinite-local idele components. The central theorem is the existence of such an idele homomorphism together with a precise list of local compatibility, local range, and valuation-preservation properties. The proof first establishes a general continuity criterion for valuation-preserving ring homomorphisms, then extends the automorphism to finite and infinite completions, glues these local maps into a map on finite and infinite adeles, and finally passes to idele units. A separate coordinate-update lemma is used to compute the effect of the glued map on ideles supported at a single place. The finite-place conjugation relation is also shown to be stable under passing from an automorphism to its inverse.

Throughout, for a number field $L$, a finite place $v$ of $L$ is a height-one prime of the ring of integers, and $L_v$ denotes the corresponding adic completion. For an infinite place $w$, $L_w$ denotes its completion. For an automorphism $c$ of $L$, write $R_c(v,v')$ for the assertion that

$$
|cx|_{v'}=|x|_v
$$

for every $x\in L$. Equivalently, $v'$ is the pushforward $c_*v$ of $v$ by $c$. Also write $\iota_v:L\to L_v$ and $\iota_w:L\to L_w$ for the completion embeddings.

<!-- lean: GlobalTheory.Mem.Chr.continuous_of_valued_eq -->
**Lemma 1 (Continuity from valuation preservation).** Let $A$ and $B$ be rings, let $\Gamma$ be a linearly ordered commutative monoid with zero in which every nonzero element is invertible, and let $V_A:A\to\Gamma$ and $V_B:B\to\Gamma$ be valuations inducing the topologies on $A$ and $B$. Suppose that $V_A$ is surjective onto $\Gamma$. If $f:A\to B$ is a ring homomorphism such that

$$
V_B(f(r))=V_A(r)
$$

for every $r\in A$, then $f$ is continuous.

**Proof.** The valuation topologies have bases of neighborhoods of zero indexed by value-group elements. To prove continuity it suffices to prove continuity at zero. For each basic neighborhood of zero in $B$, choose an element $r\in A$ whose valuation matches the corresponding value parameter; this is possible because $V_A$ is surjective. The equality $V_B(f(s))=V_A(s)$ identifies the preimage under $f$ of that basic neighborhood of zero in $B$ with a basic neighborhood of zero in $A$. Hence $f$ is continuous at zero. Since a ring homomorphism is additive, continuity at zero implies continuity everywhere.

<!-- lean: GlobalTheory.Mem.Chr.exists_finCompl_map -->
**Lemma 2 (Extension to finite completions).** Let $L$ be a number field, let $c$ be an automorphism of $L$, and let $v,v'$ be finite places of $L$ with $R_c(v,v')$. Then there exists a continuous ring homomorphism

$$
\alpha_{v,v'}:L_v\longrightarrow L_{v'}
$$

such that

$$
\alpha_{v,v'}(\iota_v(k))=\iota_{v'}(c(k))
$$

for every $k\in L$, and such that

$$
|\alpha_{v,v'}(z)|_{v'}=|z|_v
$$

for every $z\in L_v$.

**Proof.** The hypothesis $R_c(v,v')$ says precisely that $c$ preserves the two finite-place valuations. The valuation on $L$ at a finite place of a number field is surjective onto its value group, so Lemma 1 applies to $c$, viewed as a map from $L$ with the $v$-adic valuation to $L$ with the $v'$-adic valuation. Thus $c$ is continuous, indeed an isometry with respect to these valuations. Since $L$ is dense in its completion and the target completion is complete, $c$ extends uniquely to a continuous ring homomorphism $\alpha_{v,v'}:L_v\to L_{v'}$. The compatibility with $c$ on $L$ is immediate from the extension property.

It remains to check valuation preservation on the whole completion. The functions $z\mapsto |\alpha_{v,v'}(z)|_{v'}$ and $z\mapsto |z|_v$ are continuous on $L_v$, and they agree on the dense copy $\iota_v(L)$ of $L$, where the equality is exactly $R_c(v,v')$. Hence they agree on all of $L_v$. This uses the continuity of the valuation maps on the completions.

<!-- lean: GlobalTheory.Mem.Chr.exists_infCompl_map -->
**Lemma 3 (Extension to infinite completions).** Let $L$ be a field, let $c$ be an automorphism of $L$, and let $w$ be an infinite place of $L$. Then there exists a continuous ring homomorphism

$$
\beta_w:L_{w\circ c}\longrightarrow L_w
$$

such that

$$
\beta_w(\iota_{w\circ c}(k))=\iota_w(c(k))
$$

for every $k\in L$.

**Proof.** By the definition of the pulled-back place $w\circ c$, one has

$$
|c(k)|_w=|k|_{w\circ c}
$$

for every $k\in L$. Thus $c$ is an isometry from the place $w\circ c$ to the place $w$, and in particular is continuous. Since $L$ is dense in its completion and the completion at $w$ is complete, this continuous ring homomorphism extends uniquely to a continuous ring homomorphism $L_{w\circ c}\to L_w$. The stated compatibility on $L$ is the defining property of the extension.

<!-- lean: GlobalTheory.Mem.Chr.conjPl_symm_iff -->
**Lemma 4 (Inverse symmetry of conjugate places).** Let $L$ be a number field, let $c$ be an automorphism of $L$, and let $v,v'$ be finite places of $L$. Then $R_{c^{-1}}(v',v)$ holds if and only if $R_c(v,v')$ holds.

**Proof.** The relation $R_{c^{-1}}(v',v)$ says that

$$
|c^{-1}(u)|_v=|u|_{v'}
$$

for every $u\in L$. Replacing $u$ by $c(x)$ gives

$$
|x|_v=|c(x)|_{v'},
$$

which is exactly $R_c(v,v')$. The converse is obtained by replacing $x$ by $c^{-1}(u)$.

<!-- lean: GlobalTheory.Mem.Chr.map_update_one -->
**Lemma 5 (Coordinate update for an injective index map).** Let $J$ be an index set with decidable equality, let $M_j$ be a ring for each $j\in J$, and let $g:J\to J$ be injective. For each $j\in J$, let $\varphi_j:M_{g(j)}\to M_j$ be a ring homomorphism. Fix $j\in J$ and $y\in M_{g(j)}$. Let $u$ be the vector with $u_{g(j)}=y$ and $u_i=1$ for $i\neq g(j)$. Then the coordinatewise image

$$
\bigl(\varphi_i(u_{g(i)})\bigr)_{i\in J}
$$

is the vector equal to $\varphi_j(y)$ in coordinate $j$ and equal to $1$ in every other coordinate.

**Proof.** If $i=j$, then $u_{g(i)}=u_{g(j)}=y$, so the $j$-th coordinate is $\varphi_j(y)$. If $i\neq j$, injectivity of $g$ gives $g(i)\neq g(j)$, hence $u_{g(i)}=1$, and therefore the $i$-th coordinate is $\varphi_i(1)=1$, since $\varphi_i$ is a ring homomorphism.

<!-- lean: GlobalTheory.Mem.Chr.exists_isConjI -->
**Theorem 6 (Existence of a continuous idele homomorphism realizing an automorphism).** Let $L$ be a number field and let $c$ be an automorphism of $L$. Then there exists a continuous monoid homomorphism

$$
C:I_L\longrightarrow I_L
$$

of the idele group $I_L$ of $L$ satisfying the following properties. Here, for $k\in L^\times$, $\operatorname{diag}(k)\in I_L$ denotes the diagonal idele induced by the diagonal embedding $L\to\mathbb A_L$, while $\operatorname{at}_w(k)\in L_w^\times$ and $\operatorname{at}_v(k)\in L_v^\times$ denote the unit images of $k$ under the completion embeddings $\iota_w:L\to L_w$ and $\iota_v:L\to L_v$. For an infinite place $w$ and $y\in L_w^\times$, $\operatorname{inf}(w,y)\in I_L$ denotes the idele equal to $y$ at $w$ and $1$ at every other place; similarly, for a finite place $v$ and $x\in L_v^\times$, $\operatorname{loc}(v,x)\in I_L$ denotes the idele equal to $x$ at $v$ and $1$ at every other place.

1. For every $k\in L^\times$,

$$
C(\operatorname{diag}(k))=\operatorname{diag}(c(k)).
$$

2. For every infinite place $w$ and every $k\in L^\times$,

$$
C\bigl(\operatorname{inf}(w,\operatorname{at}_w(k))\bigr)
=
\operatorname{inf}\bigl(c_*w,\operatorname{at}_{c_*w}(c(k))\bigr),
$$

where $c_*w=w\circ c^{-1}$.

3. For every infinite place $w$ and every unit $y\in L_w^\times$, there exists a unit $y'\in L_{c_*w}^\times$ such that

$$
C(\operatorname{inf}(w,y))=\operatorname{inf}(c_*w,y').
$$

4. For every pair of finite places $v,v'$ with $R_c(v,v')$ and every $k\in L^\times$,

$$
C\bigl(\operatorname{loc}(v,\operatorname{at}_v(k))\bigr)
=
\operatorname{loc}\bigl(v',\operatorname{at}_{v'}(c(k))\bigr).
$$

5. For every pair of finite places $v,v'$ with $R_c(v,v')$ and every unit $x\in L_v^\times$, there exists a unit $x'\in L_{v'}^\times$ such that

$$
C(\operatorname{loc}(v,x))=\operatorname{loc}(v',x').
$$

6. For every pair of finite places $v,v'$ with $R_c(v,v')$ and every idele $a\in I_L$,

$$
|(C(a))_{v'}|_{v'}=|a_v|_v,
\qquad
|(C(a))_{v'}-1|_{v'}=|a_v-1|_v,
$$

where $a_v$ denotes the finite component of $a$ at $v$.

**Proof.** For each finite place $v$, choose the unique place $g(v)$ such that $R_c(g(v),v)$. The inverse symmetry lemma shows that this is the same as choosing the unique place $g(v)$ with $R_{c^{-1}}(v,g(v))$. Because $c$ is an automorphism, the assignment $v\mapsto g(v)$ is a permutation of the finite places; in particular it is injective. By Lemma 2, for each finite place $v$ there is a continuous valuation-preserving ring homomorphism

$$
\alpha_v:L_{g(v)}\longrightarrow L_v
$$

compatible with $c$ on $L$.

For each infinite place $w$, Lemma 3 gives a continuous ring homomorphism

$$
\beta_w:L_{w\circ c}\longrightarrow L_w
$$

compatible with $c$ on $L$.

Define a map on finite adeles by sending a finite adele $x=(x_v)$ to the finite adele whose $v$-th component is $\alpha_v(x_{g(v)})$. This is well defined on the restricted product for two reasons: first, $g$ is injective, so the set of places $v$ where $x_{g(v)}$ fails to be integral is finite whenever $x$ is integral at all but finitely many places; second, each $\alpha_v$ preserves valuations, so it sends the adic integer ring at $g(v)$ into the adic integer ring at $v$. Since each $\alpha_v$ is continuous, this defines a continuous ring homomorphism of the finite adele ring.

Define a map on infinite adeles by sending $y=(y_w)$ to the infinite adele whose $w$-th component is $\beta_w(y_{w\circ c})$. This is a product of continuous ring homomorphisms, hence a continuous ring homomorphism.

Taking the product of the infinite and finite adele maps gives a continuous ring homomorphism of the adele ring. Restricting to units gives a continuous monoid homomorphism

$$
C:I_L\longrightarrow I_L.
$$

The listed properties now follow by coordinate computation. The coordinate-update lemma is used to isolate the single nontrivial component of an idele supported at one place. For diagonal ideles, the finite and infinite local maps send $k$ to $c(k)$, so the diagonal idele of $k$ is sent to the diagonal idele of $c(k)$. For an infinite-place idele supported at $w$, only the component at $c_*w$ survives, and its value is obtained by applying $\beta_{c_*w}$ to the original unit; compatibility with $c$ gives the stated formula when the unit comes from $k\in L^\times$. For a finite-place idele supported at $v$, if $R_c(v,v')$, then $g(v')=v$, so only the $v'$-component survives, with value $\alpha_{v'}(x)$; compatibility with $c$ gives the stated formula on elements coming from $L^\times$. The local range assertions follow from the same coordinate computations, since the local maps send units to units.

Finally, for matched finite places $v,v'$, the $v'$-component of $C(a)$ is $\alpha_{v'}(a_v)$. Since $\alpha_{v'}$ preserves valuations, we obtain

$$
|(C(a))_{v'}|_{v'}=|a_v|_v.
$$

Because $\alpha_{v'}$ is a ring homomorphism, it satisfies $\alpha_{v'}(a_v)-1=\alpha_{v'}(a_v-1)$. Applying valuation preservation to $a_v-1$ gives the second equality

$$
|(C(a))_{v'}-1|_{v'}=|a_v-1|_v.
$$

Thus all required properties hold.
