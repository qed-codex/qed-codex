---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/MackeyCellTermOfBlockSizes.lean"
declarations: ["GlobalTheory.GLm.Cell.entN_fun", "GlobalTheory.GLm.Cell.entN_fin", "GlobalTheory.GLm.Cell.mt_ext", "GlobalTheory.GLm.Cell.inPar_iff", "GlobalTheory.GLm.Cell.entN_tl", "GlobalTheory.GLm.Cell.entN_br", "GlobalTheory.GLm.Cell.coe_toG", "GlobalTheory.GLm.Cell.toG_coe", "GlobalTheory.GLm.Cell.isUnit_of_blocks", "GlobalTheory.GLm.Cell.cj", "GlobalTheory.GLm.Cell.entN_cj", "GlobalTheory.GLm.Cell.bld", "GlobalTheory.GLm.Cell.entR", "GlobalTheory.GLm.Cell.Ov", "GlobalTheory.GLm.Cell.Ov.z", "GlobalTheory.GLm.Cell.bM", "GlobalTheory.GLm.Cell.cor", "GlobalTheory.GLm.Cell.entN_bM", "GlobalTheory.GLm.Cell.sig_cases", "GlobalTheory.GLm.Cell.bM_spec", "GlobalTheory.GLm.Cell.blocks_spec", "GlobalTheory.GLm.Cell.Tup", "GlobalTheory.GLm.Cell.Good", "GlobalTheory.GLm.Cell.asm", "GlobalTheory.GLm.Cell.res_one"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "052f7c7f110c59805ce38183cd4f292b499d9da24c600a3fa03d8570e038f1af", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 6, "verified": 25, "wrong": 2}
---

# Setting

All declarations are in a noncomputable section. The declarations D1–D32 live in the namespace `GlobalTheory.GLm.Cell`; D33 lives in `GlobalTheory.GLm`. Throughout, $g$ is a natural number with a `Fact` instance asserting that $g$ is prime; this $g$ is implicit except in D33, where it is explicitly quantified.

We use the reference abbreviations $Mt_g(n)$ for `GlobalTheory.GLq.Mt g n` and $Gn_g(n)$ for `GlobalTheory.GLq.Gn g n`. A unit $x:Gg_n(n)$ will also denote its underlying matrix in $Mt_g(n)$. We write $\operatorname{entN}(M,u,v)$ for the reference `entN`, and use the reference operations $\operatorname{tl}_a$, $\operatorname{br}_{a,b}$, $\operatorname{InPar}_a$, $\operatorname{toG}$, $\operatorname{sigI}$, `wI`, $\operatorname{res}$, and $\operatorname{mean}$. The coefficient type $R$ in D13 is a type in `Type` (universe $0$), with a zero element. All finite sums are over the displayed finite types.

## D1. `GlobalTheory.GLm.Cell.entN_fun`

Let $n$ be a natural number (implicit), let $f:\mathbb N\to\mathbb N\to \mathbb Z/g\mathbb Z$, let $u,v:\mathbb N$ (implicit), and assume $u<n$, $v<n$. Then

$$
\operatorname{entN}\Bigl((i,j)\mapsto f(i,j),u,v\Bigr)=f(u,v),
$$

where the matrix is the $n\times n$ matrix with entries $f(i,j)$ for $i,j:\operatorname{Fin} n$.

Proof: unfold `entN`; the assumptions $u<n$ and $v<n$ put the expression in the first branch, and the coercions from $\operatorname{Fin} n$ to $\mathbb N$ are definitional.

## D2. `GlobalTheory.GLm.Cell.entN_fin`

Let $n$ be natural (implicit), let $M:Mt_g(n)$, and let $u,v:\operatorname{Fin} n$. Then

$$
\operatorname{entN}(M,u,v)=M(u,v).
$$

Proof: unfold `entN`; both bounds $u<n$, $v<n$ hold by the proofs carried by $u$ and $v$.

## D3. `GlobalTheory.GLm.Cell.mt_ext`

Let $n$ be natural (implicit), and let $M,N:Mt_g(n)$. If for all $u,v:\mathbb N$ with $u<n$ and $v<n$,

$$
\operatorname{entN}(M,u,v)=\operatorname{entN}(N,u,v),
$$

then $M=N$.

Proof: use matrix extensionality. For entries $i,j:\operatorname{Fin} n$, rewrite both sides using D2 and apply the hypothesis with $u=i$, $v=j$ and the proofs $i<n$, $j<n$.

## D4. `GlobalTheory.GLm.Cell.inPar_iff`

Let $a,n$ be natural numbers (implicit), and let $M:Mt_g(n)$. Then

$$
\operatorname{InPar}_a(M)
\iff
\forall u,v:\mathbb N,\ v<a \to a\le u \to u<n \to \operatorname{entN}(M,u,v)=0.
$$

Proof: for the forward direction, apply $\operatorname{InPar}_a(M)$ to the $\operatorname{Fin} n$ indices corresponding to $u$ and $v$; the condition $v<n$ follows from $v<a\le u<n$. For the reverse direction, given $i,j:\operatorname{Fin} n$ with $j<a$ and $a\le i$, apply the stated entry condition with $u=i$, $v=j$, using D2.

## D5. `GlobalTheory.GLm.Cell.entN_tl`

Let $a,n:\mathbb N$ be implicit, let $M:Mt_g(n)$, let $u,v:\mathbb N$ be implicit, and assume $u<a$, $v<a$. Then

$$
\operatorname{entN}(\operatorname{tl}_a(M),u,v)=\operatorname{entN}(M,u,v).
$$

Proof: apply D1 to the function $(i,j)\mapsto \operatorname{entN}(M,i,j)$, which is exactly the entry function of $\operatorname{tl}_a(M)$.

## D6. `GlobalTheory.GLm.Cell.entN_br`

Let $a,b,n:\mathbb N$ be implicit, let $M:Mt_g(n)$, let $u,v:\mathbb N$ be implicit, and assume $u<b$, $v<b$. Then

$$
\operatorname{entN}(\operatorname{br}_{a,b}(M),u,v)
=
\operatorname{entN}(M,a+u,a+v).
$$

Proof: apply D1 to the function $(i,j)\mapsto \operatorname{entN}(M,a+i,a+j)$, which is the entry function of $\operatorname{br}_{a,b}(M)$.

## D7. `GlobalTheory.GLm.Cell.coe_toG`

Let $n$ be implicit, let $M:Mt_g(n)$, and assume $M$ is a unit. Then

$$
\bigl(\operatorname{toG}(M):Mt_g(n)\bigr)=M.
$$

Proof: unfold `toG`; since $M$ is a unit, the positive branch of the defining `if` is used, and the underlying matrix of the chosen unit is $M$.

## D8. `GlobalTheory.GLm.Cell.toG_coe`

Let $n$ be implicit and let $x:Gn_g(n)$. Then

$$
\operatorname{toG}(x:Mt_g(n))=x.
$$

Proof: apply unit extensionality; the underlying matrix equality is D7 applied to $x$, whose underlying matrix is a unit.

## D9. `GlobalTheory.GLm.Cell.isUnit_of_blocks`

Let $a,b:\mathbb N$ be implicit, let $M:Mt_g(a+b)$, assume $\operatorname{InPar}_a(M)$, assume $\operatorname{tl}_a(M)$ is a unit, and assume $\operatorname{br}_{a,b}(M)$ is a unit. Then $M$ is a unit.

Proof: reindex $\operatorname{Fin}(a+b)$ by $\operatorname{Fin}a\oplus\operatorname{Fin}b$. The reindexed matrix is block upper triangular with lower-left block zero, by $\operatorname{InPar}_a(M)$; its diagonal blocks are $\operatorname{tl}_a(M)$ and $\operatorname{br}_{a,b}(M)$. Its determinant is therefore the product of the determinants of the diagonal blocks. The hypotheses say those two determinants are units, so the determinant of $M$ is a unit. Using `Matrix.isUnit_iff_isUnit_det`, $M$ is a unit.

## D10. `GlobalTheory.GLm.Cell.cj`

For natural numbers $a,c,i$ (explicit), a natural $n$ (implicit), and $M:Mt_g(n)$, define

$$
\operatorname{cj}_{a,c,i}(M):Mt_g(n)
$$

by, for $u,v:\operatorname{Fin} n$,

$$
\bigl(\operatorname{cj}_{a,c,i}(M)\bigr)_{u,v}
=
\operatorname{entN}\bigl(M,\operatorname{sigI}(a,c,i,u),\operatorname{sigI}(a,c,i,v)\bigr).
$$

Here $u,v$ are coerced to natural numbers in $\operatorname{sigI}$. This is a noncomputable definition.

## D11. `GlobalTheory.GLm.Cell.entN_cj`

Let $a,c,i:\mathbb N$ be explicit, $n$ implicit, $M:Mt_g(n)$, and $u,v:\mathbb N$ implicit with $u<n$, $v<n$. Then

$$
\operatorname{entN}(\operatorname{cj}_{a,c,i}(M),u,v)
=
\operatorname{entN}\bigl(M,\operatorname{sigI}(a,c,i,u),\operatorname{sigI}(a,c,i,v)\bigr).
$$

Proof: apply D1 to the function $(u,v)\mapsto \operatorname{entN}(M,\operatorname{sigI}(a,c,i,u),\operatorname{sigI}(a,c,i,v))$, which is the entry function of $\operatorname{cj}_{a,c,i}(M)$.

## D12. `GlobalTheory.GLm.Cell.coe_conj`

Let $a,c,i,n:\mathbb N$ be explicit, assume $i\le a$, $i\le c$, and $a+c\le n+i$, and let $x:Gn_g(n)$. Then, as matrices,

$$
\Bigl((\operatorname{wI}_{g,a,c,i,n})^{-1}\,x\,\operatorname{wI}_{g,a,c,i,n}\Bigr)
=
\operatorname{cj}_{a,c,i}(x).
$$

Proof: the inequalities imply that $\operatorname{sigI}(a,c,i,j)<n$ for every $j:\operatorname{Fin}n$, so it defines a map $f:\operatorname{Fin}n\to\operatorname{Fin}n$ by $f(j)=\operatorname{sigI}(a,c,i,j)$. The same inequalities imply $f$ is injective. Let $W$ be the matrix with $W_{r,j}=1$ if $r=f(j)$ and $0$ otherwise. Direct matrix multiplication gives $W^T W=1$ and $W^T M W=\operatorname{cj}_{a,c,i}(M)$ for every matrix $M$. The matrix $W$ is exactly the underlying matrix of `wI`, and $W^T$ is the underlying matrix of its inverse. Applying this to the underlying matrix of $x$ gives the claim.

## D13. `GlobalTheory.GLm.Cell.bld`

Let $R$ be a type in `Type` with a zero element (both implicit), let $p,q,r:\mathbb N$ be explicit, let

$$
Z,Z',T,T',E:\mathbb N\to\mathbb N\to R
$$

be explicit, and let $u,v:\mathbb N$ be explicit. Define

$$
\operatorname{bld}(p,q,r,Z,Z',T,T',E,u,v):R
$$

by the following case distinction.

If $u<p+q$, then:
- if $v<p+q$, the value is $Z(u,v)$;
- if $v\ge p+q$ and $u<p$, then:
  - if $v<p+q+r$, the value is $T(u,v-q)$;
  - otherwise the value is $E(u,v-(p+q+r))$;
- if $v\ge p+q$ and $u\ge p$, then:
  - if $v<p+q+r$, the value is $0$;
  - otherwise the value is $T'(u-p,v-(p+r))$.

If $u\ge p+q$, then:
- if $v<p+q$, the value is $0$;
- otherwise the value is $Z'(u-(p+q),v-(p+q))$.

All subtractions are natural-number subtraction. This is a noncomputable definition.

## D14. `GlobalTheory.GLm.Cell.entR`

Let $p,s:\mathbb N$ be implicit, let $E:\operatorname{Fin}p\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z$, and let $u,v:\mathbb N$. Define

$$
\operatorname{entR}(E,u,v)=
\begin{cases}
E(u,v), & \text{if }u<p\text{ and }v<s,\\
0, & \text{otherwise}.
\end{cases}
$$

More precisely, in the first case the arguments are the $\operatorname{Fin}p$ and $\operatorname{Fin}s$ elements determined by the proofs $u<p$, $v<s$. This is a noncomputable definition.

## D15. `GlobalTheory.GLm.Cell.Ov`

Let $a,b:\mathbb N$ be explicit, $n$ implicit, $x:Mt_g(n)$, $h_1:Mt_g(a)$, and $h_2:Mt_g(b)$. Define

$$
\operatorname{Ov}(a,b,x,h_1,h_2)
$$

to mean

$$
\operatorname{InPar}_a(x)\ \wedge\ \operatorname{tl}_a(x)=h_1\ \wedge\ \operatorname{br}_{a,b}(x)=h_2.
$$

This is a predicate.

## D16. `GlobalTheory.GLm.Cell.Ov.z`

Let $h:\operatorname{Ov}(a,b,x,h_1,h_2)$, let $u,v:\mathbb N$, and assume $v<a$, $a\le u$, and $u<n$. Then

$$
\operatorname{entN}(x,u,v)=0.
$$

Proof: apply D4 to the first component $h.1:\operatorname{InPar}_a(x)$, using $v<a$, $a\le u$, and $u<n$.

## D17. `GlobalTheory.GLm.Cell.Ov.tt`

Let

$$
h:\operatorname{Ov}(a,b,x,h_1,h_2),
\qquad
h':\operatorname{Ov}(a,b',x',h_1,h_2').
$$

Let $u,v,u',v':\mathbb N$, assume $v<a$, $u<a$, $u=u'$, and $v=v'$. Then

$$
\operatorname{entN}(x,u,v)=\operatorname{entN}(x',u',v').
$$

Proof: substitute $u=u'$ and $v=v'$. Rewrite both sides using D5 (`entN_tl`), and then use the first-block equalities $h.2.1:\operatorname{tl}_a(x)=h_1$ and $h'.2.1:\operatorname{tl}_a(x')=h_1$.

## D18. `GlobalTheory.GLm.Cell.Ov.bt`

Let

$$
h:\operatorname{Ov}(a,b,x,h_1,h_2),
\qquad
h':\operatorname{Ov}(b,b',x',h_2,h_2').
$$

Let $u,v,u',v':\mathbb N$, assume $v'<b$, $u'<b$, $u=a+u'$, and $v=a+v'$. Then

$$
\operatorname{entN}(x,u,v)=\operatorname{entN}(x',u',v').
$$

Proof: substitute $u=a+u'$, $v=a+v'$. Rewrite the left side using D6 (`entN_br`) and the right side using D5 (`entN_tl`). The needed equalities are $h.2.2:\operatorname{br}_{a,b}(x)=h_2$ and $h'.2.1:\operatorname{tl}_b(x')=h_2$.

## D19. `GlobalTheory.GLm.Cell.Ov.bb`

Let

$$
h:\operatorname{Ov}(a,b,x,h_1,h_2),
\qquad
h':\operatorname{Ov}(a',b,x',h_1',h_2).
$$

Let $u,v,u',v':\mathbb N$, assume

$$
v<a+b,\quad u<a+b,\quad a\le v,\quad a\le u,
$$

and also

$$
u'+a=a'+u,\qquad v'+a=a'+v.
$$

Then

$$
\operatorname{entN}(x,u,v)=\operatorname{entN}(x',u',v').
$$

Proof: from $a\le u$ and $a\le v$, write $u=a+k$ and $v=a+\ell$. The equalities then give $u'=a'+k$ and $v'=a'+\ell$. Rewrite both sides using D6 (`entN_br`) with the bottom-right blocks, and use $h.2.2:\operatorname{br}_{a,b}(x)=h_2$ and $h'.2.2:\operatorname{br}_{a',b}(x')=h_2$.

## D20. `GlobalTheory.GLm.Cell.bM`

Let $p,q,r,s:\mathbb N$, let

$$
z:Mt_g(p+q),\quad z':Mt_g(r+s),\quad t:Mt_g(p+r),\quad t':Mt_g(q+s),
$$

and let $E:\operatorname{Fin}p\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z$. Define

$$
\operatorname{bM}(p,q,r,s,z,z',t,t',E):Mt_g\bigl(p+q+(r+s)\bigr)
$$

by

$$
\bigl(\operatorname{bM}(p,q,r,s,z,z',t,t',E)\bigr)_{u,v}
=
\operatorname{bld}\bigl(p,q,r,\operatorname{entN}(z),\operatorname{entN}(z'),
\operatorname{entN}(t),\operatorname{entN}(t'),\operatorname{entR}(E),u,v\bigr).
$$

All displayed parameters except the ambient $g$ are explicit. This is a noncomputable definition.

## D21. `GlobalTheory.GLm.Cell.cor`

Let $p,q,r,s:\mathbb N$, let $n$ be implicit, and let $M:Mt_g(n)$. Define

$$
\operatorname{cor}(p,q,r,s,M):\operatorname{Fin}p\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z
$$

by

$$
\bigl(\operatorname{cor}(p,q,r,s,M)\bigr)(u,v)
=
\operatorname{entN}(M,u,p+q+r+v),
$$

where $u:\operatorname{Fin}p$, $v:\operatorname{Fin}s$, and the first argument $u$ is coerced to $\mathbb N$. This is a noncomputable definition.

## D22. `GlobalTheory.GLm.Cell.entN_bM`

Let $p,q,r,s:\mathbb N$ be implicit, let

$$
z:Mt_g(p+q),\quad z':Mt_g(r+s),\quad t:Mt_g(p+r),\quad t':Mt_g(q+s),
$$

let $E:\operatorname{Fin}p\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z$, let $u,v:\mathbb N$ be implicit, and assume

$$
u<p+q+(r+s),\qquad v<p+q+(r+s).
$$

Then

$$
\operatorname{entN}(\operatorname{bM}(p,q,r,s,z,z',t,t',E),u,v)
=
\operatorname{bld}\bigl(p,q,r,\operatorname{entN}(z),\operatorname{entN}(z'),
\operatorname{entN}(t),\operatorname{entN}(t'),\operatorname{entR}(E),u,v\bigr).
$$

Proof: apply D1 to the entry function of the displayed `bM`.

## D23. `GlobalTheory.GLm.Cell.sig_cases`

For all $p,q,r,j:\mathbb N$, there exists $k:\mathbb N$ such that

$$
\operatorname{sigI}(p+r,p+q,p,j)=k
$$

and at least one of the following four alternatives holds:
1. $j<p$ and $k=j$;
2. $p\le j$, $j<p+r$, and $k=j+q$;
3. $p+r\le j$, $j<p+r+q$, and $k+r=j$;
4. $p+r+q\le j$ and $k=j$.

Proof: unfold the definition of `sigI` and split on its successive `if` conditions. In each case choose the indicated value of $k$; the inequalities are checked by arithmetic.

## D24. `GlobalTheory.GLm.Cell.bM_spec`

Let $p,q,r,s:\mathbb N$ be implicit, let

$$
z:Mt_g(p+q),\quad z':Mt_g(r+s),\quad t:Mt_g(p+r),\quad t':Mt_g(q+s),
$$

let $E:\operatorname{Fin}p\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z$, let

$$
y_1:Mt_g(p),\quad y_2:Mt_g(r),\quad y_3:Mt_g(q),\quad y_4:Mt_g(s),
$$

and assume

$$
\operatorname{Ov}(p,q,z,y_1,y_3),\quad
\operatorname{Ov}(r,s,z',y_2,y_4),
$$

$$
\operatorname{Ov}(p,r,t,y_1,y_2),\quad
\operatorname{Ov}(q,s,t',y_3,y_4).
$$

Then

$$
\operatorname{Ov}(p+q,r+s,\operatorname{bM}(p,q,r,s,z,z',t,t',E),z,z')
$$

and

$$
\operatorname{Ov}\bigl(p+r,q+s,
\operatorname{cj}_{p+r,p+q,p}(\operatorname{bM}(p,q,r,s,z,z',t,t',E)),t,t'\bigr)
$$

and

$$
\operatorname{cor}(p,q,r,s,\operatorname{bM}(p,q,r,s,z,z',t,t',E))=E.
$$

Proof: use D23 to split every index under $\operatorname{sigI}$. For the first `Ov`, use the piecewise definition of `bld` to prove the `InPar` condition and compute the top-left and bottom-right blocks via D5 and D6. For the second `Ov`, compute entries of `cj` using D11, rewrite with D22 and the definition of `bld`, and use D23 together with the four given `Ov` hypotheses and the entry lemmas D16–D19 to match the blocks $t,t'$. For the final equality, use function extensionality: compute `cor` of the `bM` via D22, unfold `bld`, and in the rectangular region defining `cor` the value reduces to `entR(E,u,v)`.

## D25. `GlobalTheory.GLm.Cell.blocks_spec`

Let $p,q,r,s:\mathbb N$ be implicit, let $M:Mt_g(p+q+(r+s))$, assume

$$
\operatorname{InPar}_{p+q}(M)
$$

and

$$
\operatorname{InPar}_{p+r}\bigl(\operatorname{cj}_{p+r,p+q,p}(M)\bigr).
$$

Then all of the following hold:

$$
\operatorname{Ov}\bigl(p,q,\operatorname{tl}_{p+q}(M),\operatorname{tl}_p(M),\operatorname{br}_{p,q}(M)\bigr),
$$

$$
\operatorname{Ov}\bigl(r,s,\operatorname{br}_{p+q,r+s}(M),
\operatorname{br}_{p+q,r}(M),\operatorname{br}_{p+q+r,s}(M)\bigr),
$$

$$
\operatorname{Ov}\bigl(p,r,\operatorname{tl}_{p+r}(\operatorname{cj}_{p+r,p+q,p}(M)),
\operatorname{tl}_p(M),\operatorname{br}_{p+q,r}(M)\bigr),
$$

$$
\operatorname{Ov}\bigl(q,s,\operatorname{br}_{p+r,q+s}(\operatorname{cj}_{p+r,p+q,p}(M)),
\operatorname{br}_{p,q}(M),\operatorname{br}_{p+q+r,s}(M)\bigr),
$$

and

$$
\operatorname{bM}\Bigl(
p,q,r,s,
\operatorname{tl}_{p+q}(M),
\operatorname{br}_{p+q,r+s}(M),
\operatorname{tl}_{p+r}(\operatorname{cj}_{p+r,p+q,p}(M)),
\operatorname{br}_{p+r,q+s}(\operatorname{cj}_{p+r,p+q,p}(M)),
\operatorname{cor}(p,q,r,s,M)
\Bigr)=M.
$$

Proof: first use D11 and D23 to prove a general entry-translation statement comparing entries of $\operatorname{cj}_{p+r,p+q,p}(M)$ with entries of $M$. From the two `InPar` hypotheses and D4, derive the three zero regions needed for the block structure. Each of the first four `Ov` assertions is then proved by checking the `InPar` condition from those zero regions and by proving equality of the relevant `tl` and `br` blocks using D5, D6, D11, and D23. The final matrix equality is proved by extensionality: for each entry $u,v$, use D22, unfold `bld`, split into the defining cases, and use the previously established block identities and the translation statement.

## D26. `GlobalTheory.GLm.Cell.Tup`

For natural numbers $g,p,q,r,s$ (all explicit), `Tup g p q r s` is the abbreviation for the right-associated product type

$$
(\operatorname{Fin}p\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z)
\times\Bigl(
((Gn_g(p)\times Gn_g(r))\times(Gn_g(q)\times Gn_g(s)))
\times(
Gn_g(p+q)\times(
Gn_g(r+s)\times(
Gn_g(p+r)\times Gn_g(q+s)))\Bigr).
$$

Thus an element has components: a function $E:\operatorname{Fin}p\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z$; four units $y_1:Gn_g(p)$, $y_2:Gn_g(r)$, $y_3:Gn_g(q)$, $y_4:Gn_g(s)$; and four units $z:Gn_g(p+q)$, $z':Gn_g(r+s)$, $t:Gn_g(p+r)$, $t':Gn_g(q+s)$. This is a `Type`.

## D27. `GlobalTheory.GLm.Cell.Good`

Let $p,q,r,s:\mathbb N$ be implicit and let $\tau:\operatorname{Tup}_{g,p,q,r,s}$. Write its components as in D26:

$$
E,\ y_1,y_2,y_3,y_4,\ z,z',t,t'.
$$

Define $\operatorname{Good}(\tau)$ to mean the conjunction

$$
\operatorname{Ov}\bigl(p,q,z,y_1,y_3\bigr)
\wedge
\operatorname{Ov}\bigl(r,s,z',y_2,y_4\bigr)
\wedge
\operatorname{Ov}\bigl(p,r,t,y_1,y_2\bigr)
\wedge
\operatorname{Ov}\bigl(q,s,t',y_3,y_4\bigr),
$$

where the units $z,z',t,t',y_i$ are coerced to their underlying matrices. This is a predicate.

## D28. `GlobalTheory.GLm.Cell.asm`

Let $p,q,r,s:\mathbb N$ be implicit and let $\tau:\operatorname{Tup}_{g,p,q,r,s}$, with components as in D26. Define

$$
\operatorname{asm}(\tau)
=
\operatorname{bM}(p,q,r,s,z,z',t,t',E)
\in Mt_g(p+q+(r+s)).
$$

This is a noncomputable definition.

## D29. `GlobalTheory.GLm.Cell.sum_cell`

Let $p,q,r,s:\mathbb N$, let

$$
\Lambda:Gn_g(p+q)\to Gn_g(r+s)\to\mathbb C,
\qquad
\Phi:Gn_g(p+r)\to Gn_g(q+s)\to\mathbb C.
$$

Then

$$
\sum_{\tau:\operatorname{Tup}_{g,p,q,r,s}}
\begin{cases}
\Lambda(z)\Phi(t), & \text{if }\operatorname{Good}(\tau),\\
0, & \text{otherwise},
\end{cases}
$$

where $z=\tau.2.2.1$ and $t=\tau.2.2.2.2.1$, is equal to

$$
\sum_{x:Gn_g(p+q+(r+s))}
\begin{cases}
\Lambda(\operatorname{toG}(\operatorname{tl}_{p+q}(x)))\,
\Phi(\operatorname{toG}(\operatorname{tl}_{p+r}(\operatorname{cj}_{p+r,p+q,p}(x)))),
& \text{if }\operatorname{InPar}_{p+q}(x)\text{ and }
\operatorname{InPar}_{p+r}(\operatorname{cj}_{p+r,p+q,p}(x)),\\
0, & \text{otherwise}.
\end{cases}
$$

Here the second argument of $\Lambda$ is
$\operatorname{toG}(\operatorname{br}_{p+q,r+s}(x))$, and the second argument of $\Phi$ is
$\operatorname{toG}(\operatorname{br}_{p+r,q+s}(\operatorname{cj}_{p+r,p+q,p}(x)))$.

Proof: for each $\tau$ with $\operatorname{Good}(\tau)$, set $x=\operatorname{toG}(\operatorname{asm}(\tau))$. D24 and D9 show that the underlying matrix of $x$ is $\operatorname{asm}(\tau)$, that $x$ satisfies the two displayed `InPar` conditions, and that the blocks of $x$ and of its conjugate recover the components of $\tau$. Conversely, for $x$ satisfying the two `InPar` conditions, D25 gives the four block `Ov` decompositions; the reference `par_basic` is used to lift the four block matrices to units and to obtain the middle blocks. D12 identifies the conjugate. This constructs a $\tau$ with $\operatorname{Good}(\tau)$ and $\operatorname{toG}(\operatorname{asm}(\tau))=x$. Finally apply `Finset.sum_bij` between the filtered `Tup` type and the filtered $Gn_g(p+q+(r+s))$ type; the summands agree by the recovered components.

## D30. `GlobalTheory.GLm.Cell.sum_tup`

Let $p,q,r,s:\mathbb N$, let

$$
\Lambda:Gn_g(p+q)\to Gn_g(r+s)\to\mathbb C,
\qquad
\Phi:Gn_g(p+r)\to Gn_g(q+s)\to\mathbb C.
$$

Then

$$
\sum_{\tau:\operatorname{Tup}_{g,p,q,r,s}}
\begin{cases}
\Lambda(z)\Phi(t), & \text{if }\operatorname{Good}(\tau),\\
0, & \text{otherwise},
\end{cases}
$$

where $z=\tau.2.2.1$ and $t=\tau.2.2.2.2.1$, is equal to

$$
\#(\operatorname{Fin}p\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z)\cdot
(g^{pq}g^{rs}g^{pr}g^{qs})\cdot
\sum_{y:(Gn_g(p)\times Gn_g(r))\times(Gn_g(q)\times Gn_g(s))}
R_1(y)\,R_2(y),
$$

with all displayed powers of $g$ interpreted in $\mathbb C$, and where, writing $y=((u_1,u_2),(u_3,u_4))$,

$$
R_1(y)=\operatorname{res}_{p,q}\bigl(z\mapsto \operatorname{res}_{r,s}(\Lambda(z),u_2,u_4),u_1,u_3\bigr),
$$

$$
R_2(y)=\operatorname{res}_{p,r}\bigl(x\mapsto \operatorname{res}_{q,s}(\Phi(x),u_3,u_4),u_1,u_2\bigr).
$$

Proof: first prove the identity

$$
g^{ab}\operatorname{res}_{a,b}(\chi,h_1,h_2)
=
\sum_{x:Gn_g(n)}
\begin{cases}
\chi(x), & \text{if }\operatorname{Ov}(a,b,x,h_1,h_2),\\
0, & \text{otherwise}.
\end{cases}
$$

This follows by unfolding `res` and cancelling $g^{ab}$. Apply this identity twice to obtain a double-sum identity for a two-variable $\chi$. Then rewrite the left side as a sum over the product components of `Tup`, expand $\operatorname{Good}$ as the conjunction of four `Ov` conditions, and apply the double-sum identity to the $\Lambda$-factor and to the $\Phi$-factor. The sum over the $E$-component contributes the cardinal factor $\#(\operatorname{Fin}p\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z)$, and the four $g$-factors combine as displayed.

## D31. `GlobalTheory.GLm.Cell.res_one`

Let $a,b:\mathbb N$, $h_1:Gn_g(a)$, $h_2:Gn_g(b)$, and let the function $Gn_g(a+b)\to\mathbb C$ be constantly $1$. Then

$$
\operatorname{res}_{a,b}(1,h_1,h_2)=1.
$$

Proof: unfold `res`. The summand is the indicator of the set of $x:Gn_g(a+b)$ with $\operatorname{InPar}_a(x)$, $\operatorname{tl}_a(x)=h_1$, and $\operatorname{br}_{a,b}(x)=h_2$. By the reference theorem `GlobalTheory.GLm.ParBasic.par_basic`, this fiber has cardinal $g^{ab}$. Thus the sum is $g^{ab}$, and multiplying by its inverse gives $1$, since $g$ is nonzero as $g$ is prime.

## D32. `GlobalTheory.GLm.Cell.mackey_cell_term_of_block_sizes`

Let $a,b,c,d,n,i,q,r,s:\mathbb N$ (in that order), and assume

$$
a=i+r,\qquad b=q+s,\qquad c=i+q,\qquad d=r+s,\qquad n=c+d.
$$

Let

$$
\Lambda:Gn_g(c)\to Gn_g(d)\to\mathbb C,
\qquad
\Phi:Gn_g(a)\to Gn_g(b)\to\mathbb C.
$$

Then

$$
\frac{1}{
\#\{x:Gn_g(n)\mid
\operatorname{InPar}_c(x)\ \wedge\
\operatorname{InPar}_a\bigl((\operatorname{wI}_{g,a,c,i,n})^{-1}x\,\operatorname{wI}_{g,a,c,i,n}\bigr)
\}}
$$

times

$$
\sum_{\substack{x:Gn_g(n)\\
\operatorname{InPar}_c(x)\ \wedge\
\operatorname{InPar}_a((\operatorname{wI}_{g,a,c,i,n})^{-1}x\,\operatorname{wI}_{g,a,c,i,n})}}
\Lambda\bigl(\operatorname{toG}(\operatorname{tl}_c(x))\bigr)
\bigl(\operatorname{toG}(\operatorname{br}_{c,d}(x))\bigr)
\,
\Phi\bigl(\operatorname{toG}(\operatorname{tl}_a((\operatorname{wI}_{g,a,c,i,n})^{-1}x\,\operatorname{wI}_{g,a,c,i,n}))\bigr)
\bigl(\operatorname{toG}(\operatorname{br}_{a,b}((\operatorname{wI}_{g,a,c,i,n})^{-1}x\,\operatorname{wI}_{g,a,c,i,n}))\bigr)
$$

is equal to

$$
\operatorname{mean}_{y:(Gn_g(i)\times Gn_g(r))\times(Gn_g(q)\times Gn_g(s))}
\bigl(
R_1(y)\,R_2(y)
\bigr),
$$

where, writing $y=((u_1,u_2),(u_3,u_4))$,

$$
R_1(y)=\operatorname{res}_{i,q}\bigl(z\mapsto \operatorname{res}_{r,s}(\Lambda(z),u_2,u_4),u_1,u_3\bigr),
$$

$$
R_2(y)=\operatorname{res}_{i,r}\bigl(x\mapsto \operatorname{res}_{q,s}(\Phi(x),u_3,u_4),u_1,u_2\bigr).
$$

The cardinal in the denominator is regarded as a complex number.

Proof: substitute the five block-size equalities and use D12 (`coe_conj`) to replace the conjugated matrix by $\operatorname{cj}_{i+r,i+q,i}$. Let $h_1$ be the equality obtained by composing D29 for constant functions $1$ backwards with D30 for constant functions $1$. After simplifying with D31, $h_1$ gives the equality between the sum over the filtered $x$-set of $1$ and the cardinal factor times the corresponding sum over $y$. Rewrite the desired left side using this equality, then use D29 in the forward direction and D30 to express the result as the stated mean of the product of `res` terms. Finally unfold `mean` and cancel the nonzero cardinal factor $\#(\operatorname{Fin}i\to\operatorname{Fin}s\to\mathbb Z/g\mathbb Z)$ with field simplification.

## D33. `GlobalTheory.GLm.mackey_cell_term`

For every natural number $g$ with a `Fact` instance that $g$ is prime, for all $a,b,c,d,n,i:\mathbb N$ (in that order), assume

$$
n=a+b,\qquad n=c+d,\qquad i\le a,\qquad i\le c,\qquad c-i\le b.
$$

Let

$$
\Lambda:Gn_g(c)\to Gn_g(d)\to\mathbb C,
\qquad
\Phi:Gn_g(a)\to Gn_g(b)\to\mathbb C.
$$

Then the same left-hand side as in D32, with $a,b,c,d,n,i$ as here, is equal to

$$
\operatorname{mean}_{y:(Gn_g(i)\times Gn_g(a-i))\times(Gn_g(c-i)\times Gn_g(b-(c-i)))}
\bigl(
R_1(y)\,R_2(y)
\bigr),
$$

where, writing $y=((u_1,u_2),(u_3,u_4))$,

$$
R_1(y)=\operatorname{res}_{i,c-i}\bigl(z\mapsto
\operatorname{res}_{a-i,b-(c-i)}(\Lambda(z),u_2,u_4),u_1,u_3\bigr),
$$

$$
R_2(y)=\operatorname{res}_{i,a-i}\bigl(x\mapsto
\operatorname{res}_{c-i,b-(c-i)}(\Phi(x),u_3,u_4),u_1,u_2\bigr).
$$

The displayed left-hand side is:

$$
\frac{1}{
\#\{x:Gn_g(n)\mid
\operatorname{InPar}_c(x)\ \wedge\
\operatorname{InPar}_a((\operatorname{wI}_{g,a,c,i,n})^{-1}x\,\operatorname{wI}_{g,a,c,i,n})
\}}
$$

times

$$
\sum_{\substack{x:Gn_g(n)\\
\operatorname{InPar}_c(x)\ \wedge\
\operatorname{InPar}_a((\operatorname{wI}_{g,a,c,i,n})^{-1}x\,\operatorname{wI}_{g,a,c,i,n})}}
\Lambda\bigl(\operatorname{toG}(\operatorname{tl}_c(x))\bigr)
\bigl(\operatorname{toG}(\operatorname{br}_{c,d}(x))\bigr)
\,
\Phi\bigl(\operatorname{toG}(\operatorname{tl}_a((\operatorname{wI}_{g,a,c,i,n})^{-1}x\,\operatorname{wI}_{g,a,c,i,n}))\bigr)
\bigl(\operatorname{toG}(\operatorname{br}_{a,b}((\operatorname{wI}_{g,a,c,i,n})^{-1}x\,\operatorname{wI}_{g,a,c,i,n}))\bigr).
$$

Proof: apply D32 with

$$
q=c-i,\qquad r=a-i,\qquad s=b-(c-i).
$$

The required equalities

$$
a=i+(a-i),\quad b=(c-i)+(b-(c-i)),\quad c=i+(c-i),\quad
d=(a-i)+(b-(c-i)),
$$

and $n=c+d$ follow from the hypotheses by arithmetic. The conclusion is exactly the specialization of D32.
