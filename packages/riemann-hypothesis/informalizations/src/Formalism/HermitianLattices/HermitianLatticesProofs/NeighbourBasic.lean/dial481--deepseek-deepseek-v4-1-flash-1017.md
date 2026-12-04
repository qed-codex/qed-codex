---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/NeighbourBasic.lean"
declarations: ["Formalism.HermitianLatticesTheory.neighbourBasic_ded", "Formalism.HermitianLatticesTheory.neighbourBasic_h_smul_left", "Formalism.HermitianLatticesTheory.neighbourBasic_h_smul_right"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6ed7528ec3825e88c6c273e317fd7677291e7f0194ee9facd7965aa9137fe14e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 5, "verified": 3, "wrong": 0}
---

# Setting

The module is a `noncomputable section` inside the namespace `Formalism.HermitianLatticesTheory`. It contains only theorems, no definitions, structures, or instances. All types appearing in the module are universe-polymorphic; none is restricted to `Type`.

The module uses three ambient variable contexts.

1. In the `Quot` section, $R$ is a commutative ring and $V$ is an additive commutative group with an $R$-module structure. Ideals of $R$ are denoted by $I$, and submodules of $V$ by $L,N$.
2. In the `DedekindLFunctions` section, $R$ is a commutative Dedekind domain, $K$ is a field, $K$ is an $R$-algebra, and $K$ is a fraction ring of $R$.
3. In the `Main` section, $R$ is a commutative ring, $K$ is a field with a star-ring structure, $K$ is an $R$-algebra, $V$ is an additive commutative group with compatible $K$-module and $R$-module structures, and the scalar tower condition `IsScalarTower R K V` holds. The map $h:V\to V\to K$ is a sesquilinear form, conjugate-linear in its first argument and linear in its second. The last theorem additionally assumes that $R$ is a Dedekind domain and that $K$ is a fraction ring of $R$.

Standard notation is used for quotient modules, scalar multiplication, `algebraMap R K`, `star`, and range of the algebra map.

---

## D1. `Formalism.HermitianLatticesTheory.neighbourBasic_smul_mem`

Let $R$ be a commutative ring, $V$ an $R$-module, $I$ an ideal of $R$, and $L,N$ submodules of $V$. Let

$$
e:L/(L\cap N)\xrightarrow{\ \simeq_R\ } R/I
$$

be an $R$-linear equivalence, where $L\cap N$ is viewed as a submodule of $L$ by pullback under the inclusion $L\to V$. If $r\in I$ and $l\in L$, then

$$
r\cdot l\in N.
$$

Proof: choose $a\in R$ such that $e([l])=[a]$ in $R/I$. Then

$$
e([r\cdot l])=r\cdot e([l])=r\cdot [a]=[ra]=0
$$

because $r\in I$. Since $e$ is injective, $[r\cdot l]=0$ in $L/(L\cap N)$, hence $r\cdot l\in N$.

---

## D2. `Formalism.HermitianLatticesTheory.neighbourBasic_gen`

With the same data $R,V,I,L,N$ and an $R$-linear equivalence

$$
e:L/(L\cap N)\xrightarrow{\ \simeq_R\ } R/I,
$$

there exists $l_0\in L$ such that for every $l\in L$ there exists $a\in R$ satisfying

$$
l-a\cdot l_0\in N.
$$

Proof: choose $l_0\in L$ with $e([l_0])=[1]$, equivalently $e^{-1}([1])=[l_0]$. For any $l\in L$, choose $a\in R$ with $e([l])=[a]$. Then

$$
e([l-a\cdot l_0])=e([l])-a\,e([l_0])=[a]-a[1]=0.
$$

By injectivity of $e$, the class of $l-a\cdot l_0$ is zero in $L/(L\cap N)$, so $l-a\cdot l_0\in N$.

---

## D3. `Formalism.HermitianLatticesTheory.neighbourBasic_gen'`

Let $I$ be a maximal ideal of $R$, let $L,N$ be submodules of $V$, and let

$$
e:L/(L\cap N)\xrightarrow{\ \simeq_R\ } R/I
$$

be an $R$-linear equivalence. Suppose $l\in L$ and $l\notin N$. Then for every $l'\in L$ there exists $a\in R$ such that

$$
l'-a\cdot l\in N.
$$

Proof: choose $a,a'\in R$ such that

$$
e([l])=[a],\qquad e([l'])=[a'].
$$

If $a\in I$, then $e([l])=0$, hence $[l]=0$, contradicting $l\notin N$. Thus $a\notin I$. Since $I$ is maximal, there exist $b\in R$ and $i\in I$ with $ab+i=1$. Then

$$
e([l'-(a'b)\cdot l])
=[a']-(a'b)[a]
=[a'-a'ba]
=[a'i]=0.
$$

Therefore $l'-(a'b)\cdot l\in N$.

---

## D4. `Formalism.HermitianLatticesTheory.neighbourBasic_not_le`

Let $I$ be an ideal of $R$ with $I\ne R$, let $L,N$ be submodules of $V$, and let

$$
e:L/(L\cap N)\xrightarrow{\ \simeq_R\ } R/I
$$

be an $R$-linear equivalence. Then there exists $l\in L$ such that $l\notin N$.

Proof: suppose, for contradiction, that every $l\in L$ lies in $N$. Choose $l_0\in L$ with $e^{-1}([1])=[l_0]$. Since $l_0\in N$, its class in $L/(L\cap N)$ is zero, so

$$
[1]=e([l_0])=0
$$

in $R/I$. Hence $1\in I$, so $I=R$, contradicting $I\ne R$.

---

## D5. `Formalism.HermitianLatticesTheory.neighbourBasic_ded`

Let $R$ be a commutative Dedekind domain, let $K$ be a field that is an $R$-algebra and a fraction ring of $R$. Let $P$ be a maximal ideal of $R$, and let $c,c'\in K$. Assume:

$$
\forall p\in P,\quad \operatorname{algebraMap}(p)\,c
\in \operatorname{range}(\operatorname{algebraMap}),
$$

$$
\forall p\in P,\quad \operatorname{algebraMap}(p)\,c'
\in \operatorname{range}(\operatorname{algebraMap}),
$$

and

$$
c'\notin \operatorname{range}(\operatorname{algebraMap}).
$$

Then there exist $a,b\in R$ such that

$$
c=\operatorname{algebraMap}(a)+\operatorname{algebraMap}(b)\,c'.
$$

Proof: first consider the case $P=0$. Since $P$ is maximal, $R$ is a field. Because $K$ is a fraction ring of $R$, the algebra map $R\to K$ is surjective, so $c'$ would lie in its range, contradicting the hypothesis. Thus $P\ne 0$.

Define the ideal

$$
J=\{t\in R\mid \exists p,q\in P,\ 
\operatorname{algebraMap}(t)=\operatorname{algebraMap}(p)
+\operatorname{algebraMap}(q)c'\}.
$$

Then $P\subseteq J$. If $J=R$, then $1\in J$, so there are $p,q\in P$ with

$$
1=\operatorname{algebraMap}(p)+\operatorname{algebraMap}(q)c'.
$$

Using the two hypotheses on $c$ and $c'$, choose $a,b\in R$ with

$$
\operatorname{algebraMap}(p)c=\operatorname{algebraMap}(a),
\qquad
\operatorname{algebraMap}(q)c=\operatorname{algebraMap}(b).
$$

Multiplying the expression for $1$ by $c$ gives

$$
c=\operatorname{algebraMap}(a)+\operatorname{algebraMap}(b)c'.
$$

If $J\ne R$, then by maximality of $P$ and $P\subseteq J$, one has $J=P$. Let $N$ be the image of $P$ in $K$ under the algebra map. Then $N\ne 0$, $N$ is finitely generated, and the hypothesis on $c'$ shows that $c'N\subseteq N$. Hence $c'$ is integral over $R$. Since $R$ is a Dedekind domain, it is integrally closed, so every element of $K$ integral over $R$ lies in the image of $R$. Thus $c'$ lies in the range of the algebra map, contradiction.

---

## D6. `Formalism.HermitianLatticesTheory.neighbourBasic_h_smul_left`

Let $R$ be a commutative ring, $K$ a field with a star-ring structure, $K$ an $R$-algebra, and $V$ a $K$-module and $R$-module satisfying `IsScalarTower R K V`. Let $h:V\to V\to K$ be conjugate-linear in its first argument and linear in its second. Then for every $a\in R$ and $x,y\in V$,

$$
h(a\cdot x,y)=\operatorname{star}\!\bigl(\operatorname{algebraMap}(a)\bigr)\,h(x,y).
$$

Proof: the scalar tower identifies $a\cdot x$ with $\operatorname{algebraMap}(a)\cdot x$. Conjugate-linearity in the first argument gives the factor $\operatorname{star}(\operatorname{algebraMap}(a))$, and scalar multiplication in $K$ is multiplication.

---

## D7. `Formalism.HermitianLatticesTheory.neighbourBasic_h_smul_right`

With the same assumptions as in D6, for every $a\in R$ and $x,y\in V$,

$$
h(x,a\cdot y)=\operatorname{algebraMap}(a)\,h(x,y).
$$

Proof: again the scalar tower identifies $a\cdot y$ with $\operatorname{algebraMap}(a)\cdot y$. Linearity of $h(x,\cdot)$ in the second argument gives the stated factor.

---

## D8. `Formalism.HermitianLatticesTheory.neighbourBasic_unimod`

Let $R$ be a commutative Dedekind domain, $K$ a field with a star-ring structure, $K$ an $R$-algebra and a fraction ring of $R$, and $V$ a $K$-module and $R$-module satisfying `IsScalarTower R K V`. Let $h:V\to V\to K$ be conjugate-linear in its first argument and linear in its second, and assume $h$ satisfies the symmetry predicate `h.IsSymm` (the usual Hermitian symmetry condition). Assume also that for every $r\in R$,

$$
\operatorname{star}\!\bigl(\operatorname{algebraMap}(r)\bigr)
\in \operatorname{range}(\operatorname{algebraMap}).
$$

Let $P$ be a maximal ideal of $R$, and assume that the conjugate ideal `conjIdeal P` is also maximal. Let $L,M$ be $R$-submodules of $V$. Suppose there are $R$-linear equivalences

$$
e_L:L/(L\cap M)\xrightarrow{\ \simeq_R\ } R/\operatorname{conjIdeal}(P),
$$

$$
e_M:M/(L\cap M)\xrightarrow{\ \simeq_R\ } R/P,
$$

where $L\cap M$ is viewed inside $L$ and inside $M$ by pullback under the inclusions. Assume $L$ is unimodular for $h$, i.e. `IsUnimodular h L`, and $M$ is integral for $h$, i.e. `IsIntegralLat h M`. Then $M$ is unimodular for $h$, i.e. `IsUnimodular h M`.

Proof: let

$$
O=\operatorname{range}(\operatorname{algebraMap} R K).
$$

By `dualBasic_mem_dual`, for any submodule $A\subseteq V$, an element $x$ lies in `dual h A` exactly when $h(y,x)\in O$ for all $y\in A$. The hypothesis `IsIntegralLat h M` immediately gives $M\subseteq \operatorname{dual} h M$: if $m\in M$ and $y\in M$, then $h(y,m)\in O$.

Using D2 for $e_L$, choose $l_0\in L$ such that every $l\in L$ can be written as

$$
l=a\cdot l_0+n
$$

with $a\in R$ and $n\in L\cap M$. Using D4 for $e_M$, since $P\ne R$, choose $m_0\in M$ with $m_0\notin L\cap M$; in particular $m_0\notin L$.

First, establish the auxiliary fact: if $y\in V$ satisfies $h(n,y)\in O$ for all $n\in L\cap M$, and also $h(l_0,y)\in O$, then $y\in L$. Indeed, by `IsUnimodular h L`, it suffices to show $y\in \operatorname{dual} h L$. For any $l\in L$, write $l=a\cdot l_0+n$ with $n\in L\cap M$. Then D6 and additivity give

$$
h(l,y)=\operatorname{star}(\operatorname{algebraMap}(a))h(l_0,y)+h(n,y).
$$

The range $O$ is closed under addition, multiplication, and star by the hypotheses, so this lies in $O$. Hence $y\in L$.

Next, if $y\in \operatorname{dual} h M$ and $p\in P$, then

$$
\operatorname{algebraMap}(p)\,h(l_0,y)\in O.
$$

By the star-stability of $O$, choose $t\in R$ with

$$
\operatorname{star}(\operatorname{algebraMap}(p))
=\operatorname{algebraMap}(t).
$$

Then $t\in \operatorname{conjIdeal}(P)$. Applying D1 to $e_L$ gives $t\cdot l_0\in L\cap M$. Since $y\in \operatorname{dual} h M$, we have $h(t\cdot l_0,y)\in O$. By D6 this equals

$$
\operatorname{star}(\operatorname{algebraMap}(t))h(l_0,y)
=\operatorname{algebraMap}(p)h(l_0,y),
$$

so the desired product lies in $O$.

Now prove the auxiliary step: if $y\in L$ and $y\in \operatorname{dual} h M$, then $y\in M$. Suppose $y\notin M$. Then $y\notin L\cap M$. For any $l\in L$, apply D3 to $e_L$, with maximal ideal $\operatorname{conjIdeal}(P)$, element $y\in L\setminus(L\cap M)$, and element $l\in L$. This gives $a\in R$ such that

$$
l-a\cdot y\in L\cap M.
$$

Since $y\in \operatorname{dual} h M$ and $L\cap M\subseteq M\subseteq \operatorname{dual} h M$, it follows that $l\in \operatorname{dual} h M$. Because $m_0\in M$, we get $h(m_0,l)\in O$. By symmetry of $h$ and star-stability of $O$, this implies $h(l,m_0)\in O$. Thus $m_0\in \operatorname{dual} h L$. Since $L$ is unimodular, $m_0\in L$, contradiction. Hence $y\in M$.

Now take $x\in \operatorname{dual} h M$. We show $x\in M$. First, $h(l_0,m_0)\notin O$: otherwise the auxiliary fact above, applied to $y=m_0$, would imply $m_0\in L$, contradiction. For every $p\in P$, the earlier product statement gives

$$
\operatorname{algebraMap}(p)h(l_0,x)\in O,
\qquad
\operatorname{algebraMap}(p)h(l_0,m_0)\in O.
$$

Apply D5 with

$$
c=h(l_0,x),\qquad c'=h(l_0,m_0).
$$

It yields $a,b\in R$ such that

$$
h(l_0,x)=\operatorname{algebraMap}(a)
+\operatorname{algebraMap}(b)h(l_0,m_0).
$$

Let

$$
y=x-b\cdot m_0.
$$

Then $y\in \operatorname{dual} h M$. Using D7,

$$
h(l_0,y)
=h(l_0,x)-\operatorname{algebraMap}(b)h(l_0,m_0)
=\operatorname{algebraMap}(a)\in O.
$$

Together with the fact that $h(n,y)\in O$ for all $n\in L\cap M$ (because $y\in \operatorname{dual} h M$), the auxiliary fact gives $y\in L$. Since also $y\in \operatorname{dual} h M$, the previous auxiliary step gives $y\in M$. Finally,

$$
x=y+b\cdot m_0\in M.
$$

Thus $\operatorname{dual} h M\subseteq M$. Together with $M\subseteq \operatorname{dual} h M$, this gives $\operatorname{dual} h M=M$, i.e. `IsUnimodular h M`.
