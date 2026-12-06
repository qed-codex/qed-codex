---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/QuantumDetHighestWeightHolds.lean"
declarations: ["Formalism.REAL.shiftedGenerator_eq_smul_add", "Formalism.REAL.rttRelation", "Formalism.REAL.quantumMinorRowSkew_holds", "Formalism.REAL.prod_ofFn_apply_eq_zero", "Formalism.REAL.quantumDetHighestWeight_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f8bf0d16812bcdef087b46cff035735eaf8204fb8f9566be4a324b1d458bd79d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 1, "verified": 5, "wrong": 0}
---

# Setting

All declarations are in the namespace `Formalism.REAL`. The module opens `Finset` and is written inside a `noncomputable section`. It introduces no new definitions, structures, classes, or instances; the module consists only of the six theorems listed below. All referenced notions such as `Tm`, `GlRel`, `RTT`, `qminor`, `qdet`, `QSkewRow`, `IsHW`, and `QDetHW` have the meanings given in the reference material.

Universe restrictions in the statements are as follows. In D1 the ring $A$ may lie in an arbitrary universe. In D2 and D3 the quantified ring $A$ is required to lie in `Type` (that is, `Type 0`), because this is how `RTT` and `QSkewRow` are defined. In D4 and D5 the vector space $V$ may lie in an arbitrary universe. In D6 the vector space $V$ is required to lie in `Type` (`Type 0`), because this is how `QDetHW` is defined.

---

## D1. `Formalism.REAL.shiftedGenerator_eq_smul_add`

Let $A$ be a type in an arbitrary universe with a ring structure and an algebra structure over $\mathbb C$. Let $n$ be a natural number, let

$$
E : \operatorname{Fin} n \to \operatorname{Fin} n \to A
$$

be an $n \times n$ matrix over $A$, let $r \in \mathbb C$, and let $p,q \in \operatorname{Fin} n$. Then

$$
\operatorname{Tm}(E,r,p,q)
=
\bigl(\text{if }p=q\text{ then }r\text{ else }0\bigr)\bullet 1_A + E_{p,q},
$$

where $\bullet$ is the scalar action of $\mathbb C$ on $A$ induced by the algebra structure, and $1_A$ is the unit of $A$.

Proof: unfold the definition of `Tm` and split into the two cases $p=q$ and $p\ne q$. In the equal case, the complex scalar $r$ is converted from the algebra map into scalar multiplication of $1_A$; in the unequal case both diagonal terms are zero. This uses the identity `Algebra.algebraMap_eq_smul_one`.

---

## D2. `Formalism.REAL.rttRelation`

The theorem has no explicit parameters; its conclusion is the closed proposition `Formalism.REAL.RTT`. Equivalently, for every type $A$ in `Type` with a ring structure and a $\mathbb C$-algebra structure, every $n$, every matrix

$$
E : \operatorname{Fin} n \to \operatorname{Fin} n \to A
$$

satisfying `GlRel E`, every $x,y \in \mathbb C$, and every $a,b,c,d \in \operatorname{Fin} n$, one has

$$
(x-y)_A\Bigl(T_x(a,b)T_y(c,d)-T_y(c,d)T_x(a,b)\Bigr)
=
T_x(c,b)T_y(a,d)-T_y(c,b)T_x(a,d),
$$

where $(x-y)_A$ denotes the image of $x-y$ under the algebra map $\mathbb C \to A$, and

$$
T_x(a,b):=\operatorname{Tm}(E,x,a,b).
$$

Proof: assume the data and the relation `GlRel E`. From the defining relation for `GlRel`, rewrite the commutator of $E_{a,b}$ and $E_{c,d}$ into the oriented form

$$
E_{a,b}E_{c,d}
=
E_{c,d}E_{a,b}
+
\bigl(\text{if }c=b\text{ then }E_{a,d}\text{ else }0\bigr)
-
\bigl(\text{if }a=d\text{ then }E_{c,b}\text{ else }0\bigr).
$$

Then use D1 to replace every shifted generator `Tm` by its scalar diagonal part plus the corresponding $E$-entry. Expand all sums and products, substitute the oriented relation above, split the finite equality cases among the indices $a,b,c,d$, and simplify the resulting algebra expressions using the $\mathbb C$-module structure.

---

## D3. `Formalism.REAL.quantumMinorRowSkew_holds`

The theorem has no explicit parameters; its conclusion is the closed proposition `Formalism.REAL.QSkewRow`. Equivalently, for every type $A$ in `Type` with a ring structure and a $\mathbb C$-algebra structure, every $n,t$, every matrix

$$
E : \operatorname{Fin} n \to \operatorname{Fin} n \to A,
$$

every pair of maps $a,b:\operatorname{Fin} t\to \operatorname{Fin} n$, every permutation $\tau$ of $\operatorname{Fin} t$, and every $u\in\mathbb C$, one has

$$
\operatorname{qminor}(E,a\circ \tau,b,u)
=
(\operatorname{sgn}\tau)_A\cdot \operatorname{qminor}(E,a,b,u),
$$

where $(\operatorname{sgn}\tau)_A$ is the integer sign of $\tau$ cast into the ring $A$. Here $a\circ\tau$ is the row map $k\mapsto a(\tau(k))$.

Proof: unfold the definition of `qminor` and multiply the sum on the right by the sign of $\tau$. Reindex the permutation sum by left multiplication by $\tau$. The comparison of terms uses multiplicativity of the permutation sign and the fact that the sign of $\tau$ cancels against the sign of $\tau$ composed with the summation variable. After reindexing, the row indices are exactly those appearing in the left-hand quantum minor.

---

## D4. `Formalism.REAL.prod_ofFn_apply_of_eigen`

Let $V$ be a type in an arbitrary universe with an additive commutative group structure and a $\mathbb C$-module structure. For every natural number $m$, every family

$$
F:\operatorname{Fin} m\to \operatorname{End}_{\mathbb C}(V),
$$

every $c:\operatorname{Fin} m\to\mathbb C$, and every $v\in V$, if

$$
F_k(v)=c_k\bullet v
\qquad\text{for all }k\in\operatorname{Fin} m,
$$

then

$$
\left(\prod_{k\in\operatorname{Fin} m} F_k\right)(v)
=
\left(\prod_{k\in\operatorname{Fin} m} c_k\right)\bullet v.
$$

The product of endomorphisms is the product of the list `List.ofFn F` in the endomorphism monoid, i.e. composition in the indicated order. For $m=0$, the empty product is the identity endomorphism.

Proof: induction on $m$. The case $m=0$ is immediate: the empty endomorphism product is the identity and the empty scalar product is $1$. For $m+1$, write the list product as $F_0$ followed by the product of the tail. Apply the induction hypothesis to the tail family $i\mapsto F_{i+1}$ and the tail scalars $i\mapsto c_{i+1}$, obtaining the tail product applied to $v$ as the corresponding scalar multiple of $v$. Then apply $F_0$, use linearity to pass the scalar through, use the hypothesis $F_0(v)=c_0\bullet v$, and finally identify the product over $\operatorname{Fin}(m+1)$ with $c_0$ times the tail product.

---

## D5. `Formalism.REAL.prod_ofFn_apply_eq_zero`

Let $V$ be a type in an arbitrary universe with an additive commutative group structure and a $\mathbb C$-module structure. For every natural number $m$, every family

$$
F:\operatorname{Fin} m\to \operatorname{End}_{\mathbb C}(V),
$$

every $c:\operatorname{Fin} m\to\mathbb C$, every $v\in V$, and every $j\in\operatorname{Fin} m$, if

$$
F_j(v)=0
$$

and

$$
F_k(v)=c_k\bullet v
\qquad\text{for all }k\in\operatorname{Fin} m\text{ with }j<k,
$$

then

$$
\left(\prod_{k\in\operatorname{Fin} m} F_k\right)(v)=0,
$$

where the product is again the list product `List.ofFn F` in the endomorphism monoid.

Proof: induction on $m$. There is no case $m=0$, since no $j:\operatorname{Fin}0$ exists. For $m+1$, split on the index $j$. If $j=0$, use D4 on the tail family $i\mapsto F_{i+1}$ to evaluate the tail product on $v$; the required eigenvector hypotheses hold because every successor index is $>0$. Then apply $F_0$, pass the scalar through, use $F_0(v)=0$, and conclude that the whole product annihilates $v$. If $j$ is a successor $j'+1$, apply the induction hypothesis to the tail family $i\mapsto F_{i+1}$, the tail scalars, and the index $j'$. The tail product annihilates $v$; applying $F_0$ to zero gives zero.

---

## D6. `Formalism.REAL.quantumDetHighestWeight_holds`

The theorem has no explicit parameters; its conclusion is the closed proposition `Formalism.REAL.QDetHW`. Equivalently, for every type $V$ in `Type` with an additive commutative group structure and a $\mathbb C$-module structure, every $n$, every family

$$
E:\operatorname{Fin} n\to \operatorname{Fin} n\to \operatorname{End}_{\mathbb C}(V),
$$

every $\nu:\operatorname{Fin} n\to\mathbb C$, and every $v\in V$, if `GlRel E` holds and `IsHW E ν v` holds, then for every $u\in\mathbb C$,

$$
\operatorname{qdet}(E,u)(v)
=
\left(\prod_{k\in\operatorname{Fin} n}(u-k+\nu_k)\right)\bullet v.
$$

Here `qdet E u` is an element of $\operatorname{End}_{\mathbb C}(V)$, so the left side is its value on $v$. The assumption `GlRel E` is present in the statement but is not used in the proof.

Proof: from `IsHW E ν v`, obtain the diagonal relations

$$
E_{k,k}(v)=\nu_k\bullet v
$$

for all $k$, and the upper-triangular vanishing relations

$$
E_{j,k}(v)=0
\qquad\text{whenever }j<k.
$$

For each $k$, this gives

$$
\operatorname{Tm}(E,u-k,k,k)(v)=(u-k+\nu_k)\bullet v.
$$

For $j<k$, it also gives

$$
\operatorname{Tm}(E,u-k,j,k)(v)=0.
$$

Unfold `qdet` and `qminor`, and apply the resulting sum of endomorphisms to $v$. The sum is over permutations $\sigma$ of $\operatorname{Fin} n$. Use `Finset.sum_eq_single` at the identity permutation. For the identity permutation, the corresponding product is

$$
\prod_{k\in\operatorname{Fin} n}\operatorname{Tm}(E,u-k,k,k),
$$

and D4 evaluates its action on $v$ as

$$
\left(\prod_{k\in\operatorname{Fin} n}(u-k+\nu_k)\right)\bullet v.
$$

The sign of the identity permutation is $1$.

For any non-identity permutation $\sigma$, choose the largest index $j$ such that $\sigma(j)\ne j$. Then $\sigma(j)<j$, and every $k>j$ satisfies $\sigma(k)=k$. Apply D5 to the family

$$
F_k=\operatorname{Tm}(E,u-k,\sigma(k),k)
$$

with the index $j$ and the scalars $c_k=u-k+\nu_k$. The condition $F_j(v)=0$ follows from the off-diagonal vanishing at the pair $(\sigma(j),j)$, since $\sigma(j)<j$. For every $k>j$, the equality $\sigma(k)=k$ reduces $F_k(v)$ to the diagonal eigenvector relation. Therefore D5 shows that the entire product for $\sigma$ annihilates $v$. Hence every non-identity permutation contributes zero, and only the identity term remains, giving the stated formula.
