---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/GeneratorCommutatorQuantumDet.lean"
declarations: ["Formalism.REAL.prod_ofFn_update_eq_mul", "Formalism.REAL.prod_ofFn_update_sub", "Formalism.REAL.prod_ofFn_update_ite", "Formalism.REAL.shiftedGenerator_commutator", "Formalism.REAL.eq_zero_of_eq_neg_self_of_algebra_complex", "Formalism.REAL.comp_swap_of_eq", "Formalism.REAL.generator_commutator_quantumDet", "Formalism.REAL.qDetCentral_of", "Formalism.REAL.cycleToLast", "Formalism.REAL.cycleToLast_castSucc", "Formalism.REAL.cycleToLast_last", "Formalism.REAL.sign_cycleToLast", "Formalism.REAL.quantumMinor_expand_last", "Formalism.REAL.qComatrix_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4e70b0f7c6d056c0c37f216ebdfb17927660fe96686e35c98537d08771543f70", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 8, "verified": 14, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.REAL`, and it opens `Finset`. All definitions below are therefore treated as noncomputable where Lean requires this.

Unless otherwise stated, $A$ is a type in a universe with a ring structure `[Ring A]`, not assumed commutative; when `[Algebra ℂ A]` appears, $A$ is a $\mathbb C$-algebra. Declarations D1–D7, D10, and D22 use universe-polymorphic type parameters. Declarations D8 and D9 use $A:\mathrm{Type}$ (Type 0), and the propositions `QDetCentral` and `QComatrix` also quantify over $A:\mathrm{Type}$; hence D11 and D23 prove Type-0 statements.

For a natural $t$ and a function $F:\mathrm{Fin}(t)\to A$, let $P(F)$ denote the ordered product of the list $F(0),F(1),\ldots,F(t-1)$ in that order; the empty product is $1$. For $k:\mathrm{Fin}(t)$ and $x\in A$, let $\mathrm{update}(F,k,x)$ be $F$ with the $k$-th value replaced by $x$.

The names `qminor`, `qdet`, `Tm`, `GlRel`, `QSkewRow`, `QSkewCol`, `QDetCentral`, and `QComatrix` have the meanings given in the reference material. Also, $\mathrm{Fin}(m+1)$ is the type of natural numbers less than $m+1$; `Fin.last m` is the element $m$; $k.\mathrm{castSucc}$ embeds $k:\mathrm{Fin}(m)$ into $\mathrm{Fin}(m+1)$; and $\mathrm{succAbove}(j):\mathrm{Fin}(m)\to\mathrm{Fin}(m+1)$ is the increasing embedding omitting $j$.

## D1. `Formalism.REAL.prod_ofFn_update_eq_mul` (theorem)

Let $A$ be a ring. For every natural $t$, every $F:\mathrm{Fin}(t)\to A$, and every $k:\mathrm{Fin}(t)$, there exist $L,R\in A$ such that for every $x\in A$,

$$
P(\mathrm{update}(F,k,x))=L\,x\,R.
$$

Proof: by induction on $t$. For $t=0$ there is no index $k$. For $t+1$, split on whether $k=0$ or $k$ is a successor $j+1$. In the first case take $L=1$ and $R=P(F\circ\mathrm{succ})$; in the second case use the induction hypothesis on the tail $F\circ\mathrm{succ}$ and multiply the resulting left factor by $F(0)$. The proof uses the decomposition of the ordered product of a length-$(t+1)$ list as its first entry times the product of its tail.

## D2. `Formalism.REAL.prod_ofFn_update_sub` (theorem)

Let $A$ be a ring, $t$ a natural, $F:\mathrm{Fin}(t)\to A$, $k:\mathrm{Fin}(t)$, and $x,y\in A$. Then

$$
P(\mathrm{update}(F,k,x-y))
=
P(\mathrm{update}(F,k,x))-P(\mathrm{update}(F,k,y)).
$$

Proof: apply D1 to obtain $L,R$ with $P(\mathrm{update}(F,k,z))=LzR$ for all $z$. Then both sides become $L(x-y)R$ and $LxR-LyR$, which are equal by distributivity.

## D3. `Formalism.REAL.prod_ofFn_update_ite` (theorem)

Let $A$ be a ring, $t$ a natural, $F:\mathrm{Fin}(t)\to A$, $k:\mathrm{Fin}(t)$, $p$ a proposition with a decidable instance, and $x\in A$. Then

$$
P(\mathrm{update}(F,k,\text{if }p\text{ then }x\text{ else }0))
=
\text{if }p\text{ then }P(\mathrm{update}(F,k,x))\text{ else }0.
$$

Proof: split on $p$. If $p$ holds, both sides are the same. If not, the updated value is $0$; using D1 the product is $L\,0\,R=0$.

## D4. `Formalism.REAL.commutator_prod_ofFn_eq_sum_update` (theorem)

Let $A$ be a ring and $X\in A$. For every natural $t$ and every $F:\mathrm{Fin}(t)\to A$,

$$
X\,P(F)-P(F)\,X
=
\sum_{k:\mathrm{Fin}(t)}
P\bigl(\mathrm{update}(F,k,XF(k)-F(k)X)\bigr).
$$

Proof: by induction on $t$. For $t=0$, both sides are $0$. For $t+1$, write $P(F)=F(0)\,P(F_{\mathrm{tail}})$, expand the commutator with $X$, and use the induction hypothesis on the tail. The $k=0$ term gives the update at $0$, while the remaining terms correspond to updates in the tail, transported by multiplication by $F(0)$. The final rearrangements use only noncommutative ring identities.

## D5. `Formalism.REAL.shiftedGenerator_commutator` (theorem)

Let $A$ be a ring and a $\mathbb C$-algebra, $n$ a natural, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, $hE:\mathrm{GlRel}(E)$, $v\in\mathbb C$, and $a,b,c,d:\mathrm{Fin}(n)$. Then

$$
E(c,d)\,Tm(E,v,a,b)-Tm(E,v,a,b)\,E(c,d)
=
\begin{cases}
Tm(E,v,c,b),& d=a,\\
0,& d\ne a,
\end{cases}
-
\begin{cases}
Tm(E,v,a,d),& b=c,\\
0,& b\ne c.
\end{cases}
$$

Equivalently,

$$
E(c,d)Tm(E,v,a,b)-Tm(E,v,a,b)E(c,d)
=
(\text{if }d=a\text{ then }Tm(E,v,c,b)\text{ else }0)
-
(\text{if }b=c\text{ then }Tm(E,v,a,d)\text{ else }0).
$$

Proof: the scalar diagonal part of $Tm$ is central because $A$ is a $\mathbb C$-algebra, so the commutator with $Tm(E,v,a,b)$ equals the commutator with $E(a,b)$. Apply `GlRel` to $(c,d,a,b)$. Then unfold $Tm$ and split into the four cases according to $d=a$ and $b=c$, simplifying indicators and central scalar terms.

## D6. `Formalism.REAL.eq_zero_of_eq_neg_self_of_algebra_complex` (theorem)

Let $A$ be a ring and a $\mathbb C$-algebra. If $x\in A$ satisfies $x=-x$, then $x=0$.

Proof: from $x=-x$ obtain $x+x=0$. Since $x+x=2\cdot x$ and $2$ is invertible in $\mathbb C$, one has

$$
x=\frac12\cdot(2\cdot x)=0.
$$

## D7. `Formalism.REAL.comp_swap_of_eq` (theorem)

Let $\alpha,\beta$ be types, with decidable equality on $\alpha$. Let $f:\alpha\to\beta$, $p,q:\alpha$, and suppose $f(p)=f(q)$. Then

$$
f\circ \mathrm{swap}(p,q)=f.
$$

Proof: by function extensionality. At $p$, the swap sends $p$ to $q$, and the equality $f(p)=f(q)$ gives agreement. At $q$, the swap sends $q$ to $p$, again using the same equality. All other elements are fixed by the swap.

## D8. `Formalism.REAL.quantumMinor_eq_zero_of_row_eq` (theorem)

Assume `QSkewRow`. Let $A$ be a ring in Type 0 with a $\mathbb C$-algebra structure, $n,t$ naturals, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, $a,b:\mathrm{Fin}(t)\to\mathrm{Fin}(n)$, $u\in\mathbb C$, and $p,q:\mathrm{Fin}(t)$ with $p\ne q$ and $a(p)=a(q)$. Then

$$
qminor(E,a,b,u)=0.
$$

Proof: apply `QSkewRow` to the transposition $\tau=(p\,q)$. This gives

$$
qminor(E,a\circ\tau,b,u)=\operatorname{sign}(\tau)\,qminor(E,a,b,u)
=-qminor(E,a,b,u).
$$

By D7, the equality $a(p)=a(q)$ implies $a\circ\tau=a$. Hence $qminor(E,a,b,u)=-qminor(E,a,b,u)$, and D6 gives $qminor(E,a,b,u)=0$.

## D9. `Formalism.REAL.quantumMinor_eq_zero_of_col_eq` (theorem)

Assume `QSkewCol`. Let $A$ be a Type-0 ring with a $\mathbb C$-algebra structure, $n,t$ naturals, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, $hE:\mathrm{GlRel}(E)$, $a,b:\mathrm{Fin}(t)\to\mathrm{Fin}(n)$, $u\in\mathbb C$, and $p,q:\mathrm{Fin}(t)$ with $p\ne q$ and $b(p)=b(q)$. Then

$$
qminor(E,a,b,u)=0.
$$

Proof: apply `QSkewCol` to the column transposition $\tau=(p\,q)$. This gives

$$
qminor(E,a,b\circ\tau,u)=-qminor(E,a,b,u).
$$

By D7, the equality $b(p)=b(q)$ implies $b\circ\tau=b$. Thus $qminor(E,a,b,u)=-qminor(E,a,b,u)$, and D6 gives zero.

## D10. `Formalism.REAL.generator_commutator_quantumDet` (theorem)

Let $A$ be a ring and a $\mathbb C$-algebra, $n$ a natural, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, $hE:\mathrm{GlRel}(E)$, $u\in\mathbb C$, and $c,d:\mathrm{Fin}(n)$. Let $id_{d\mapsto c}$ be the identity function on $\mathrm{Fin}(n)$ except that $d$ is sent to $c$, and let $id_{c\mapsto d}$ be the identity function except that $c$ is sent to $d$. Then

$$
E(c,d)\,qdet(E,u)-qdet(E,u)\,E(c,d)
=
qminor(E,id_{d\mapsto c},id,u)
-
qminor(E,id,id_{c\mapsto d},u).
$$

Proof: unfold $qdet$ and $qminor$ as sums over permutations. For each permutation $\sigma$, the sign is central. The problem reduces to the commutator of $E(c,d)$ with the ordered product of the factors $Tm(E,u-k,\sigma(k),k)$. D4 expands this commutator as a sum over $k$ of the product with the $k$-th factor replaced by

$$
E(c,d)Tm(E,u-k,\sigma(k),k)-Tm(E,u-k,\sigma(k),k)E(c,d).
$$

D5 rewrites each such commutator as an indicator difference. D2 and D3 split the resulting sum. The first nonzero contribution occurs only for $k=\sigma^{-1}(d)$ and produces the row-updated minor $qminor(E,id_{d\mapsto c},id,u)$. The second occurs only for $k=c$ and produces the column-updated minor $qminor(E,id,id_{c\mapsto d},u)$. Summing over $\sigma$ gives the stated formula.

## D11. `Formalism.REAL.qDetCentral_of` (theorem)

Assume `QSkewRow` and `QSkewCol`. Then `QDetCentral` holds: for every Type-0 ring $A$ with a $\mathbb C$-algebra structure, every $n$, every $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$ with $\mathrm{GlRel}(E)$, every $u\in\mathbb C$, and every $c,d:\mathrm{Fin}(n)$,

$$
qdet(E,u)\,E(c,d)=E(c,d)\,qdet(E,u).
$$

Proof: D10 expresses $E(c,d)qdet(E,u)-qdet(E,u)E(c,d)$ as a difference of two qminors. If $c=d$, both updated identity functions are the identity, so the difference is zero. If $c\ne d$, the first qminor has two equal rows at $c$ and $d$, so it is zero by D8. The second qminor has two equal columns at $c$ and $d$, so it is zero by D9. Hence $E(c,d)qdet(E,u)-qdet(E,u)E(c,d)=0$, which rearranges to the stated commutation relation.

## D12. `Formalism.REAL.cycleToLast` (def)

For $m:\mathbb N$ and $j:\mathrm{Fin}(m+1)$, `cycleToLast m j` is the permutation of $\mathrm{Fin}(m+1)$ obtained by composing `Fin.revPerm`, the inverse of `Fin.cycleRange j.rev`, and `Fin.revPerm` again, in the order specified by the two `Equiv.trans` operations in the source: first apply `Fin.revPerm`, then the inverse of `Fin.cycleRange j.rev`, then `Fin.revPerm` again. Both parameters $m$ and $j$ are explicit. Its action is recorded in D13 and D14.

## D13. `Formalism.REAL.cycleToLast_castSucc` (theorem)

For $m:\mathbb N$, $j:\mathrm{Fin}(m+1)$, and $k:\mathrm{Fin}(m)$,

$$
cycleToLast(m,j)(k.\mathrm{castSucc})=j.\mathrm{succAbove}(k).
$$

Proof: unfold the definition of `cycleToLast` and simplify using the standard lemmas for reversal, castSucc, the inverse cycle-range permutation on successors, succAbove under reversal, and double reversal.

## D14. `Formalism.REAL.cycleToLast_last` (theorem)

For $m:\mathbb N$ and $j:\mathrm{Fin}(m+1)$,

$$
cycleToLast(m,j)(\mathrm{Fin.last}\,m)=j.
$$

Proof: unfold `cycleToLast` and use the standard identities `Fin.rev_last`, `Fin.cycleRange_symm_zero`, and `Fin.rev_rev`.

## D15. `Formalism.REAL.sign_cycleToLast` (theorem)

For $m:\mathbb N$ and $j:\mathrm{Fin}(m+1)$,

$$
\operatorname{sign}(cycleToLast(m,j))=(-1)^{\,m-(j:\mathbb N)}
$$

as an integer unit.

Proof: write `cycleToLast` as the conjugation of the inverse cycle-range permutation by reversal. Sign is multiplicative. The signs of the two reversal permutations cancel, and the sign of the inverse cycle-range permutation equals the sign of the cycle-range permutation. Apply the standard formula for the sign of `Fin.cycleRange`, then use `Fin.val_rev`; a parity argument converts the exponent to $m-j$.

## D16. `Formalism.REAL.extendLast` (def)

For $m:\mathbb N$ (implicit) and $\tau:\operatorname{Perm}(\mathrm{Fin}(m))$ (explicit), `extendLast τ` is the permutation of $\mathrm{Fin}(m+1)$ obtained by conjugating the option extension of $\tau$ through the canonical equivalence

$$
\mathrm{Fin}(m+1)\simeq \mathrm{Option}(\mathrm{Fin}(m)).
$$

The option extension `Equiv.optionCongr τ` fixes `none` and sends `some k` to `some (τ k)`. Thus `extendLast τ` fixes the last element and acts as $\tau$ on the `castSucc` entries.

## D17. `Formalism.REAL.extendLast_castSucc` (theorem)

For $m:\mathbb N$, $\tau:\operatorname{Perm}(\mathrm{Fin}(m))$, and $k:\mathrm{Fin}(m)$,

$$
extendLast(\tau)(k.\mathrm{castSucc})=(\tau(k)).\mathrm{castSucc}.
$$

Proof: unfold `extendLast` and simplify using the lemmas `finSuccEquivLast_castSucc` and `finSuccEquivLast_symm_some`.

## D18. `Formalism.REAL.extendLast_last` (theorem)

For $m:\mathbb N$ and $\tau:\operatorname{Perm}(\mathrm{Fin}(m))$,

$$
extendLast(\tau)(\mathrm{Fin.last}\,m)=\mathrm{Fin.last}\,m.
$$

Proof: unfold `extendLast` and use `finSuccEquivLast_last` and `finSuccEquivLast_symm_none`.

## D19. `Formalism.REAL.sign_extendLast` (theorem)

For $m:\mathbb N$ and $\tau:\operatorname{Perm}(\mathrm{Fin}(m))$,

$$
\operatorname{sign}(extendLast(\tau))=\operatorname{sign}(\tau).
$$

Proof: unfold `extendLast` as conjugation by `finSuccEquivLast`. The sign of a permutation is invariant under conjugation (`Equiv.Perm.sign_trans_trans_symm`), leaving the sign of `Equiv.optionCongr τ`, which equals the sign of $\tau$ by `Equiv.optionCongr_sign`.

## D20. `Formalism.REAL.lastColumnSplit` (def)

For $m:\mathbb N$ and $p=(j,\tau)$ in $\mathrm{Fin}(m+1)\times\operatorname{Perm}(\mathrm{Fin}(m))$, `lastColumnSplit m p` is the permutation

$$
cycleToLast(m,j)\cdot extendLast(\tau)
$$

in the permutation group of $\mathrm{Fin}(m+1)$. Both $m$ and $p$ are explicit.

## D21. `Formalism.REAL.lastColumnSplit_bijective` (theorem)

For every $m:\mathbb N$, the map

$$
lastColumnSplit(m):\mathrm{Fin}(m+1)\times\operatorname{Perm}(\mathrm{Fin}(m))
\to \operatorname{Perm}(\mathrm{Fin}(m+1))
$$

is bijective.

Proof: use the criterion that a map between finite types is bijective iff it is injective and the cardinalities agree. For injectivity, suppose

$$
cycleToLast(m,j)\,extendLast(\tau)=cycleToLast(m,j')\,extendLast(\tau').
$$

Apply both sides to $\mathrm{Fin.last}\,m$. By D18 and D14, this gives $j=j'$. Cancel the left factor to obtain $extendLast(\tau)=extendLast(\tau')$. Applying both sides to $k.\mathrm{castSucc}$ and using D17 gives $\tau(k)=\tau'(k)$ for all $k$, hence $\tau=\tau'$. For cardinalities, the left side has $(m+1)\cdot m!$ elements and the right side has $(m+1)!$, equal by the factorial successor identity.

## D22. `Formalism.REAL.quantumMinor_expand_last` (theorem)

Let $A$ be a ring and a $\mathbb C$-algebra, $n,m$ naturals, $E:\mathrm{Fin}(n)\to\mathrm{Fin}(n)\to A$, $a,b:\mathrm{Fin}(m+1)\to\mathrm{Fin}(n)$, and $u\in\mathbb C$. Let $\iota:\mathbb Z\to A$ be the canonical integer cast. Then

$$
qminor(E,a,b,u)
=
\sum_{j:\mathrm{Fin}(m+1)}
\iota\bigl((-1)^{m-(j:\mathbb N)}\bigr)\,
qminor(E,\;a\circ\mathrm{succAbove}(j),\;
b\circ\mathrm{castSucc},\;u)\,
Tm\bigl(E,u-m,a(j),b(\mathrm{Fin.last}\,m)\bigr).
$$

Here the inner qminor has size $m$, and $u-m$ means $u-(m:\mathbb C)$.

Proof: unfold $qminor$ as a sum over permutations of $\mathrm{Fin}(m+1)$. Use the bijection D21 to reindex each permutation $\sigma$ as

$$
\sigma=cycleToLast(m,j)\,extendLast(\tau)
$$

with $j:\mathrm{Fin}(m+1)$ and $\tau:\operatorname{Perm}(\mathrm{Fin}(m))$. The sign factorizes using D15 and D19. The ordered product over all $m+1$ entries splits into the first $m$ entries and the last entry. On the first $m$ entries, D17 and D13 show that the row index becomes $j.\mathrm{succAbove}(\tau(k))$, while the column index remains $k.\mathrm{castSucc}$; this produces the inner qminor over $\tau$. The last entry is at $\mathrm{Fin.last}\,m$; D18 and D14 show it contributes $Tm(E,u-m,a(j),b(\mathrm{Fin.last}\,m))$. Summing over $j$ and $\tau$ gives the displayed formula.

## D23. `Formalism.REAL.qComatrix_of` (theorem)

Assume `QSkewRow` and `QSkewCol`. Then `QComatrix` holds: for every Type-0 ring $A$ with a $\mathbb C$-algebra structure, every $m:\mathbb N$, every $E:\mathrm{Fin}(m+1)\to\mathrm{Fin}(m+1)\to A$ with $\mathrm{GlRel}(E)$, every $u\in\mathbb C$, and every $i,l:\mathrm{Fin}(m+1)$,

$$
\sum_{j:\mathrm{Fin}(m+1)}
\iota\bigl((-1)^{(i:\mathbb N)+(j:\mathbb N)}\bigr)\,
qminor\bigl(E,\mathrm{succAbove}(j),\mathrm{succAbove}(i),u\bigr)\,
Tm(E,u-m,j,l)
=
\begin{cases}
qdet(E,u),& i=l,\\
0,& i\ne l,
\end{cases}
$$

where $\iota:\mathbb Z\to A$ is the canonical integer cast and $u-m$ means $u-(m:\mathbb C)$.

Proof: fix $i,l$. Choose a function $b':\mathrm{Fin}(m+1)\to\mathrm{Fin}(m+1)$ such that

$$
b'(k.\mathrm{castSucc})=i.\mathrm{succAbove}(k)
\quad(k:\mathrm{Fin}(m)),
\qquad
b'(\mathrm{Fin.last}\,m)=l.
$$

Apply D22 to $qminor(E,id,b',u)$. Since $b'\circ\mathrm{castSucc}=\mathrm{succAbove}(i)$ and $b'(\mathrm{Fin.last}\,m)=l$, D22 gives

$$
qminor(E,id,b',u)
=
\sum_{j:\mathrm{Fin}(m+1)}
\iota\bigl((-1)^{m-(j:\mathbb N)}\bigr)\,
qminor(E,\mathrm{succAbove}(j),\mathrm{succAbove}(i),u)\,
Tm(E,u-m,j,l).
$$

The parity identity

$$
(-1)^{(i:\mathbb N)+(j:\mathbb N)}
=
(-1)^{m-(i:\mathbb N)}(-1)^{m-(j:\mathbb N)}
$$

then rewrites the desired sum as

$$
\iota\bigl((-1)^{m-(i:\mathbb N)}\bigr)\,
qminor(E,id,b',u).
$$

If $i=l$, then $b'=id\circ cycleToLast(m,i)$. Applying `QSkewCol` to the column permutation $cycleToLast(m,i)$ gives

$$
qminor(E,id,b',u)
=
\operatorname{sign}(cycleToLast(m,i))\,qdet(E,u)
=
(-1)^{m-(i:\mathbb N)}qdet(E,u).
$$

Multiplying by $(-1)^{m-(i:\mathbb N)}$ gives $qdet(E,u)$. If $i\ne l$, choose $z:\mathrm{Fin}(m)$ with $i.\mathrm{succAbove}(z)=l$. Then

$$
b'(z.\mathrm{castSucc})=l=b'(\mathrm{Fin.last}\,m),
$$

so the qminor $qminor(E,id,b',u)$ has two equal columns. By D9, using `QSkewCol` and $\mathrm{GlRel}(E)$, it is zero. Hence the desired sum is zero. This proves both branches of the if-then-else. The hypothesis `QSkewRow` is present in the statement but is not used in the written proof.
