---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Satake.lean"
declarations: ["Formalism.UG.P.satake_prodD_ne", "Formalism.UG.P.prod_pow_sub_one_ne_zero", "Formalism.UG.P.SatakeIdx", "Formalism.UG.P.satakeB", "Formalism.UG.P.satakeB_upper", "Formalism.UG.P.satakeB_inj", "Formalism.UG.P.satake_res_finite", "Formalism.UG.P.satake_chiDelta_one", "Formalism.UG.P.satake_upper_one", "Formalism.UG.P.satake_T_mul_right", "Formalism.UG.P.satake_T_mul_left", "Formalism.UG.P.satake_sum_chi", "Formalism.UG.P.satake_value_one", "Formalism.UG.P.satake_hAct_spherical", "Formalism.UG.P.satake_Tj_of_spherical_cosets"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "62f7fa4b7ae4c663e62235b22dab11cc734ebbf391f477a7b954bc55ce14eb96", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 27, "undecided": 7, "verified": 15, "wrong": 5}
---

# Setting

This is a noncomputable module in the namespace `Formalism.UG.P`, with `Formalism.UG` open. Throughout, $F$ is a field and a number field, in `Type`; $v$ is a height-one spectrum of the ring of integers $\mathcal O_F$; $F_v$ is the $v$-adic completion; and

$$
O_v=\mathrm{Ov}(F,v)\subseteq F_v
$$

is the corresponding valuation ring. Write $q_v=\mathrm{qV}(F,v)\in\mathbb N$, and

$$
GL_n(F_v)=GL(\mathrm{Fin}\,n,F_v),\qquad
GL_n(O_v)=\mathrm{GLint}(\mathrm{Fin}\,n,O_v).
$$

For $\varpi\in F_v$, let $D_j(\varpi)=\mathrm{diagJ}(n,\varpi,j)$, the diagonal matrix whose $(i,i)$-entry is $\varpi$ when $i<j$ and $1$ otherwise. For a commutative ring $k$, write

$$
T_j^k(\varpi)=\mathrm{Tj}(k,n,O_v,\varpi,j),
\qquad
T_j(\varpi)=T_j^{\mathbb C}(\varpi).
$$

For $\alpha:\mathrm{Fin}\,n\to\mathbb C$ and $b\in GL_n(F_v)$, write

$$
\chi_\alpha(b)=\mathrm{chiDelta}(F,v,\alpha,b).
$$

The declarations below are in `Formalism.UG.P`. The type parameters $F$, $k$, and $\iota$ lie in `Type`; the abbreviation `SatakeIdx` also returns a type in `Type`. The module is noncomputable.

## D1. `Formalism.UG.P.satakeTset`

This is an abbreviation with implicit $F$, field and number-field instances for $F$, explicit $v$, implicit $n:\mathbb N$, explicit $\varpi:F_v$, and explicit $j:\mathbb N$. It defines the subset

$$
\mathrm{satakeTset}_{v,\varpi,j}\subseteq GL_n(F_v)
$$

consisting of all $g$ for which there exist $a,b\in GL_n(O_v)$ such that

$$
g=a\,D_j(\varpi)\,b
$$

as matrices over $F_v$.

## D2. `Formalism.UG.P.satake_Tset_right`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi:F_v$, implicit $j:\mathbb N$, implicit $g,k\in GL_n(F_v)$, and explicit hypotheses

$$
h_g:g\in \mathrm{satakeTset}_{v,\varpi,j},
\qquad
h_k:k\in GL_n(O_v).
$$

The conclusion is

$$
g k\in \mathrm{satakeTset}_{v,\varpi,j}.
$$

Proof: from $g=aD_j(\varpi)b$, take witnesses $a$ and $b k$. Since $b,k\in GL_n(O_v)$, also $b k\in GL_n(O_v)$, and associativity gives $g k=aD_j(\varpi)(b k)$.

## D3. `Formalism.UG.P.satake_Tset_left`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi$, implicit $j$, implicit $g,k\in GL_n(F_v)$, and explicit hypotheses

$$
h_g:g\in \mathrm{satakeTset}_{v,\varpi,j},
\qquad
h_k:k\in GL_n(O_v).
$$

The conclusion is

$$
k g\in \mathrm{satakeTset}_{v,\varpi,j}.
$$

Proof: from $g=aD_j(\varpi)b$, take witnesses $k a$ and $b$. Since $k,a\in GL_n(O_v)$, also $k a\in GL_n(O_v)$, and associativity gives $k g=(k a)D_j(\varpi)b$.

## D4. `Formalism.UG.P.satake_Tj_eq`

Parameters: implicit $F$, explicit $v$, implicit $n$, explicit $k$ in `Type` with a commutative-ring structure, explicit $\varpi:F_v$, explicit $j:\mathbb N$, and explicit $g\in GL_n(F_v)$. The statement is

$$
T_j^k(\varpi)(g)
=
\mathbf 1_{\mathrm{satakeTset}_{v,\varpi,j}}(g),
$$

where the right side is the indicator of $\mathrm{satakeTset}_{v,\varpi,j}$, with value $1$ on the set and $0$ outside it, valued in $k$.

Proof: this is definitional; the reference definition of `Tj` is already the indicator of the same existential set.

## D5. `Formalism.UG.P.satake_Tj_ne_zero_iff`

Parameters: implicit $F$, explicit $v$, implicit $n$, explicit $k$ in `Type` with commutative-ring and nontriviality instances, explicit $\varpi$, explicit $j$, and explicit $g\in GL_n(F_v)$. The statement is

$$
T_j^k(\varpi)(g)\ne 0
\iff
g\in \mathrm{satakeTset}_{v,\varpi,j}.
$$

Proof: rewrite $T_j^k(\varpi)(g)$ using D4. If $g$ lies in the set, the indicator is $1$, which is nonzero because $k$ is nontrivial. If $g$ is outside, the indicator is $0$.

## D6. `Formalism.UG.P.satake_prodD_ne`

Parameters: implicit $q:\mathbb Z$, explicit $h_q:2\le q$, and explicit $j:\mathbb N$. The statement is

$$
\prod_{i\in \mathrm{range}(j)} \bigl(q^{i+1}-1\bigr)\ne 0.
$$

Proof: a finite product is nonzero exactly when every factor is nonzero. For $i<j$, one has $i+1\ge 1$; since $q\ge 2$, $q^{i+1}>1$, so $q^{i+1}-1\ne 0$.

## D7. `Formalism.UG.P.prod_pow_sub_one_ne_zero`

Parameters: implicit $q:\mathbb Z$, explicit $h_q:2\le q$, implicit $j,n:\mathbb N$, and explicit $h_j:j\le n$. The statement is

$$
\prod_{i\in \mathrm{range}(j)} \bigl(q^{n-i}-1\bigr)\ne 0.
$$

Proof: again every factor is nonzero. For $i<j$, the hypothesis $j\le n$ gives $n-i>0$, hence $q^{n-i}>1$, so $q^{n-i}-1\ne 0$.

## D8. `Formalism.UG.P.satake_cosets_card`

Parameters: implicit $F$, explicit $v$, implicit $n$, explicit $h_{\mathrm{TjCosets}}:\mathrm{TjCosets}$, implicit $\varpi:F_v$, explicit $h_\varpi:\varpi\in O_v$, explicit $h_u:\mathrm{IsUnifV}(F,v,\varpi)$, implicit $j:\mathbb N$, and explicit $h_j:j\le n$.

Let

$$
X=\left\{\,x\in GL_n(F_v)/GL_n(O_v)\;\middle|\; x.\mathrm{out}\in \mathrm{satakeTset}_{v,\varpi,j}\,\right\}.
$$

The conclusion is

$$
X\text{ is finite}
\quad\text{and}\quad
\operatorname{ncard}(X)
=
\sum_{S\in \operatorname{powersetCard}(j,\mathrm{univ})}
q_v^{\,\mathrm{satakeInv}(\mathrm{univ},S)}.
$$

Here $\mathrm{univ}$ is the finite set $\mathrm{Fin}\,n$.

Proof: first use `satake_two_le_qV` to get $2\le q_v$ as an integer. Instantiate $h_{\mathrm{TjCosets}}$ to the given $F,v,n,\varpi,h_\varpi,h_u,j,h_j$. Rewrite the nonzero condition for $T_j$ using D5, replacing the set where $T_j\ne0$ by $X$. Apply the reference identity `satake_qbinom` with $q=q_v$ and the full finite set $\mathrm{Fin}\,n$. After rewriting the cardinality of `univ` as $n$, cancel the nonzero product from D6. This gives the integer equality between the cardinality of $X$ and the displayed sum. The nonzero product from D7 shows that this cardinality is nonzero, hence $X$ is finite; finally convert the integer cardinality to the set cardinality `ncard`.

## D9. `Formalism.UG.P.satake_cpow_prod`

Parameters: implicit $\iota$ in `Type`, explicit $x:\mathbb C$, explicit $h_x:x\ne0$, explicit $s:\mathrm{Finset}(\iota)$, and explicit $f:\iota\to\mathbb C$. The statement is

$$
\prod_{i\in s} x^{f(i)}
=
x^{\sum_{i\in s} f(i)}.
$$

The exponents are complex powers. Proof: induction on the finite set $s$. The empty case is immediate. In the insertion step, split off the inserted factor, use the induction hypothesis on the remaining set, and combine the two complex powers using additivity of complex power for nonzero base $x$.

## D10. `Formalism.UG.P.satake_exponent`

Parameters: implicit $F$, explicit $v$, implicit $n$, explicit $\alpha:\mathrm{Fin}\,n\to\mathbb C$, and explicit $S:\mathrm{Finset}(\mathrm{Fin}\,n)$. The statement is

$$
(q_v)^{\mathrm{satakeInv}(\mathrm{univ},S)}
\prod_{a\in S}
\left(
\alpha(a)\,
(q_v)^{-\frac{n-1-2a}{2}}
\right)
=
(q_v)^{\frac{|S|(n-|S|)}{2}}
\prod_{a\in S}\alpha(a),
$$

where $q_v$ is viewed in $\mathbb C$, all displayed exponents are complex exponents, and $a$ is coerced to $\mathbb C$ in the exponent.

Proof: `satake_two_le_qV` gives $q_v\ne0$ in $\mathbb C$. Rewrite the product of products, use D9 to combine the powers of $q_v$, and then combine powers using additivity of complex exponentiation. The needed exponent identity is the reference identity `satakeInv_two_mul`, which states

$$
2\,\mathrm{satakeInv}(\mathrm{univ},S)
=
\sum_{a\in S}(n-1-2a)+|S|(n-|S|).
$$

After casting this identity to $\mathbb C$ and rearranging, the claimed equality follows.

## D11. `Formalism.UG.P.SatakeIdx`

This is an abbreviation. Parameters: implicit $F$, explicit $v$, implicit $n:\mathbb N$, implicit $\varpi:F_v$, explicit $h_\varpi:\varpi\in O_v$, and explicit $j:\mathbb N$. It defines the type

$$
\mathrm{SatakeIdx}_{v,h_\varpi,j}
=
\sum_{S:\{S:\mathrm{Finset}(\mathrm{Fin}\,n)\mid |S|=j\}}
\bigl(\mathrm{satakePairs}(S.1)\to \mathrm{satakeRes}(O_v,\langle\varpi,h_\varpi\rangle)\bigr).
$$

Thus an element consists of a finite subset $S\subseteq \mathrm{Fin}\,n$ with $|S|=j$, together with a function from the reference pair type `satakePairs S` to the quotient of $O_v$ by the ideal generated by the element $\varpi$ of $O_v$. The parameter $h_u$ is not part of this abbreviation.

## D12. `Formalism.UG.P.satakeB`

This is an abbreviation. Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi$, explicit $h_\varpi:\varpi\in O_v$, explicit $h_u:\mathrm{IsUnifV}(F,v,\varpi)$, implicit $j:\mathbb N$, and explicit $i:\mathrm{SatakeIdx}_{v,h_\varpi,j}$. It defines

$$
B_i=\mathrm{satakeB}_{v,h_\varpi,h_u}(i)\in GL_n(F_v)
$$

by applying the reference construction `satakeRep` to $O_v$, the element $\langle\varpi,h_\varpi\rangle$, the nonzero proof `satake_unif_ne_zero v h_u`, the index $j$, and $i$.

## D13. `Formalism.UG.P.satakeB_mem`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi$, explicit $h_\varpi$, explicit $h_u$, implicit $j$, and explicit $i:\mathrm{SatakeIdx}_{v,h_\varpi,j}$. The conclusion is

$$
B_i\in \mathrm{satakeTset}_{v,\varpi,j}.
$$

Proof: apply the reference theorem `satakeGL_mem_doset` to the subset $S=i.1.1$ and the section function $p\mapsto \mathrm{satakeSec}(O_v,\langle\varpi,h_\varpi\rangle,i.2(p))$. This gives $B_i=aD_{|S|}(\varpi)b$ with $a,b\in GL_n(O_v)$. Since the second component of the index includes the proof $i.1.2:|S|=j$, rewrite $|S|$ as $j$ and obtain the required existential statement.

## D14. `Formalism.UG.P.satakeB_upper`

Parameters: same as D13. The conclusion is

$$
\mathrm{IsUpperB}(F,v,B_i),
$$

i.e. for all $a,l\in\mathrm{Fin}\,n$ with $l<a$, the $(a,l)$-entry of $B_i$ is zero.

Proof: unfold $B_i$ as the corresponding `satakeGL` and apply the reference theorem `satakeGL_lower`, which says precisely that all entries below the diagonal of that matrix vanish.

## D15. `Formalism.UG.P.satakeB_inj`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi$, explicit $h_\varpi$, explicit $h_u$, and implicit $j$. The statement is that the map

$$
i\longmapsto [B_i]\in GL_n(F_v)/GL_n(O_v)
$$

is injective, where $[B_i]$ denotes the quotient class of $B_i$ modulo $GL_n(O_v)$.

Proof: suppose two indices $i,i'$ have equal quotient classes. The equality in the quotient gives

$$
B_i^{-1}B_{i'}\in GL_n(O_v).
$$

Apply the reference theorem `satakeRep_inj` with $\pi=\langle\varpi,h_\varpi\rangle$, the nonzero proof `satake_unif_ne_zero v h_u`, the proof that $\varpi^{-1}\notin O_v$ from `satake_unif_inv_not_mem v h_u`, and the same $j$. It yields $i=i'$.

## D16. `Formalism.UG.P.satake_res_finite`

Parameters: implicit $F$, explicit $v$, implicit $\varpi:F_v$, explicit $h_\varpi:\varpi\in O_v$, and explicit $h_u:\mathrm{IsUnifV}(F,v,\varpi)$. The parameter $n$ is not used. The conclusion is

$$
\mathrm{Finite}\bigl(\mathrm{satakeRes}(O_v,\langle\varpi,h_\varpi\rangle)\bigr).
$$

Proof: apply `Nat.finite_of_card_ne_zero`. The cardinality of the residue quotient is computed by the reference theorem `satake_card_res`, which gives it as $q_v$. Since `satake_two_le_qV` gives $2\le q_v$, this cardinality is nonzero.

## D17. `Formalism.UG.P.satake_idx_card`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi$, explicit $h_\varpi$, explicit $h_u$, an instance argument for a finite type structure on `satakeRes (Ov F v) ⟨ϖ,hϖ⟩`, and explicit $j:\mathbb N$. The statement is

$$
\operatorname{Nat.card}\bigl(\mathrm{SatakeIdx}_{v,h_\varpi,j}\bigr)
=
\sum_{S\in \operatorname{powersetCard}(j,\mathrm{univ})}
q_v^{\,\mathrm{satakeInv}(\mathrm{univ},S)}.
$$

Proof: rewrite the cardinality of the dependent sum as a sum over the first component $S$. For each $S$, the second component is a function from `satakePairs S` to the finite residue quotient, so its cardinality is

$$
|\mathrm{satakeRes}(O_v,\langle\varpi,h_\varpi\rangle)|^{\,|\mathrm{satakePairs}\,S|}.
$$

Use `satake_card_res` to replace the residue cardinality by $q_v$, and `satakePairs_card` to replace $|\mathrm{satakePairs}\,S|$ by $\mathrm{satakeInv}(\mathrm{univ},S)$. Finally rewrite the sum over subsets with cardinality $j$ as the sum over the powerset-cardinality finset.

## D18. `Formalism.UG.P.satake_range_eq`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi$, explicit $h_\varpi$, explicit $h_u$, an instance argument for a finite type structure on the residue quotient, explicit $h_{\mathrm{TjCosets}}:\mathrm{TjCosets}$, implicit $j:\mathbb N$, and explicit $h_j:j\le n$. The statement is

$$
\operatorname{range}\bigl(i\mapsto [B_i]\bigr)
=
\left\{\,x\in GL_n(F_v)/GL_n(O_v)\;\middle|\; x.\mathrm{out}\in \mathrm{satakeTset}_{v,\varpi,j}\,\right\}.
$$

Proof: use D8 to obtain finiteness and the cardinality of the right-hand set. For the inclusion from the range, take a quotient representative $\mathrm{out}([B_i])$. The quotient identity gives $\mathrm{out}([B_i])=B_i\kappa$ for some $\kappa\in GL_n(O_v)$. By D13, $B_i\in\mathrm{satakeTset}_{v,\varpi,j}$, and by D2 right multiplication by $\kappa$ keeps it in the set. For the reverse inclusion, compare cardinalities: the target is finite by D8; the cardinality of the range is the cardinality of the index type by injectivity D15 and the count D17; and D8 says this equals the cardinality of the target set. Therefore the inclusion is an equality.

## D19. `Formalism.UG.P.satake_chiDelta_one`

Parameters: implicit $F$, explicit $v$, implicit $n$, and explicit $\alpha:\mathrm{Fin}\,n\to\mathbb C$. The statement is

$$
\chi_\alpha(1)=1.
$$

Proof: unfold `chiDelta`. The diagonal entries of the identity matrix are all $1$. By the reference theorem `satake_ordV_one`, $\mathrm{ordV}(1)=0$. Hence every factor in the product is $1$.

## D20. `Formalism.UG.P.satake_upper_one`

Parameters: implicit $F$, explicit $v$, and implicit $n$. The statement is

$$
\mathrm{IsUpperB}\bigl(F,v,(1:GL_n(F_v))\bigr).
$$

Proof: for indices $a,l$ with $l<a$, the $(a,l)$-entry of the identity matrix is zero because $a\ne l$.

## D21. `Formalism.UG.P.satake_T_mul_right`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi:F_v$, explicit $j:\mathbb N$, explicit $z,c\in GL_n(F_v)$, and explicit $h_c:c\in GL_n(O_v)$. The statement is

$$
T_j(\varpi)(z c)=T_j(\varpi)(z),
$$

with values in $\mathbb C$. The hypotheses $h_\varpi$ and $h_u$ are not part of this declaration.

Proof: rewrite both sides using D4 as indicators of $\mathrm{satakeTset}_{v,\varpi,j}$. If $z$ lies in the set, D2 gives $z c\in\mathrm{satakeTset}_{v,\varpi,j}$, so both indicators are $1$. If $z$ is outside, suppose $z c$ were inside; applying D2 with $c^{-1}\in GL_n(O_v)$ gives $z=(z c)c^{-1}$ inside, a contradiction. Thus both indicators are $0$.

## D22. `Formalism.UG.P.satake_T_mul_left`

Parameters: same as D21. The statement is

$$
T_j(\varpi)(c z)=T_j(\varpi)(z),
$$

with values in $\mathbb C$. The hypotheses $h_\varpi$ and $h_u$ are not part of this declaration.

Proof: identical to D21, but using the left-stability D3 and $c^{-1}\in GL_n(O_v)$.

## D23. `Formalism.UG.P.satake_chiDelta_B`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi$, explicit $h_\varpi$, explicit $h_u$, explicit $\alpha:\mathrm{Fin}\,n\to\mathbb C$, implicit $j:\mathbb N$, and explicit $i:\mathrm{SatakeIdx}_{v,h_\varpi,j}$. Writing $S=i.1.1$ for the underlying finite set, the statement is

$$
\chi_\alpha(B_i)
=
\prod_{a\in S}
\left(
\alpha(a)\,
(q_v)^{-\frac{n-1-2a}{2}}
\right),
$$

with complex exponents.

Proof: unfold `chiDelta`. The diagonal entries of $B_i$ are known from the reference theorem `satakeGL_diag`: the $(a,a)$-entry is $\varpi$ when $a\in S$, and $1$ otherwise. Use `satake_ordV_unif` to get $\mathrm{ordV}(\varpi)=1$, and `satake_ordV_one` to get $\mathrm{ordV}(1)=0$. Thus the factor at $a$ is the displayed one when $a\in S$, and is $1$ otherwise. Rewriting the full product as a product over $S$ gives the formula.

## D24. `Formalism.UG.P.satake_sum_chi`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi$, explicit $h_\varpi$, explicit $h_u$, an instance argument for a finite type structure on the residue quotient, explicit $\alpha:\mathrm{Fin}\,n\to\mathbb C$, and explicit $j:\mathbb N$. The statement is

$$
\sum_{i:\mathrm{SatakeIdx}_{v,h_\varpi,j}}
\chi_\alpha(B_i)
=
(q_v)^{\frac{j(n-j)}{2}}\,
\operatorname{esymm}_j(\alpha),
$$

where $\operatorname{esymm}_j(\alpha)$ means `Multiset.esymm` applied to the multiset of all values $\alpha(a)$ for $a\in\mathrm{Fin}\,n$, and the exponent is a complex exponent.

Proof: write the sum over the dependent pair type as a double sum over $S$ and over functions $c:\mathrm{satakePairs}(S)\to\mathrm{satakeRes}$. By D23, the summand depends only on $S$, not on $c$. The number of functions is the residue cardinality raised to the cardinality of `satakePairs S`; use `satake_card_res` and `satakePairs_card` to rewrite this as $q_v^{\mathrm{satakeInv}(\mathrm{univ},S)}$. Then sum over all $S$ with $|S|=j$. Rewrite the elementary symmetric expression as a sum over $j$-element subsets, and apply D10 to each subset to combine the powers of $q_v$ and obtain the factor $q_v^{j(n-j)/2}$.

## D25. `Formalism.UG.P.satake_value_one`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi$, explicit $h_\varpi$, explicit $h_u$, an instance argument for a finite type structure on the residue quotient, explicit $h_{\mathrm{TjCosets}}:\mathrm{TjCosets}$, implicit $j:\mathbb N$, explicit $h_j:j\le n$, explicit $\alpha:\mathrm{Fin}\,n\to\mathbb C$, explicit $\varphi:GL_n(F_v)\to\mathbb C$, and explicit $h_\varphi:\mathrm{IsSpherical}(F,v,\alpha,\varphi)$. The statement is

$$
\mathrm{hAct}\bigl(GL_n(O_v),T_j(\varpi),\varphi\bigr)(1)
=
\left(
\sum_{i:\mathrm{SatakeIdx}_{v,h_\varpi,j}}
\chi_\alpha(B_i)
\right)\varphi(1).
$$

Proof: unfold `hAct` as the finite sum over the quotient by $GL_n(O_v)$. Use D18 to replace the support of $T_j$ by the range of the map $i\mapsto[B_i]$. By D15 this map is injective, so the sum over its image becomes a sum over `SatakeIdx`. For each index $i$, choose $\kappa\in GL_n(O_v)$ with $\mathrm{out}([B_i])=B_i\kappa$. By D13 and D2, the value of $T_j$ at this representative is $1$. The sphericality of $\varphi$, applied to the upper-triangular matrix $B_i$ (D14) and to $\kappa\in GL_n(O_v)$, gives

$$
\varphi(B_i\kappa)=\chi_\alpha(B_i)\varphi(1).
$$

Summing over $i$ gives the result.

## D26. `Formalism.UG.P.satake_hAct_spherical`

Parameters: implicit $F$, explicit $v$, implicit $n$, implicit $\varpi:F_v$, explicit $j:\mathbb N$, explicit $\alpha:\mathrm{Fin}\,n\to\mathbb C$, explicit $\varphi:GL_n(F_v)\to\mathbb C$, and explicit $h_\varphi:\mathrm{IsSpherical}(F,v,\alpha,\varphi)$. The statement is that the function

$$
g\longmapsto \mathrm{hAct}\bigl(GL_n(O_v),T_j(\varpi),\varphi\bigr)(g)
$$

is spherical with character $\alpha$:

$$
\mathrm{IsSpherical}\Bigl(F,v,\alpha,
g\mapsto \mathrm{hAct}(GL_n(O_v),T_j(\varpi),\varphi)(g)\Bigr).
$$

The hypotheses $h_\varpi$ and $h_u$ are not part of this declaration.

Proof: let $b,g,k\in GL_n(F_v)$ with $b$ upper triangular and $k\in GL_n(O_v)$. Unfold `hAct`. For each coset $x$, use the sphericality of $\varphi$ with the upper-triangular $b$, argument $g k x.\mathrm{out}$, and the identity right factor, to obtain

$$
\varphi(b g k x.\mathrm{out})
=
\chi_\alpha(b)\varphi(g k x.\mathrm{out}).
$$

After summing, factor $\chi_\alpha(b)$ out of the finite sum. It remains to compare the sums with $g k x.\mathrm{out}$ and with $g x.\mathrm{out}$. Reindex the quotient by right multiplication by $k$, using the reference identity `finsum_out_mul`. For each term, use D21 to move the $GL_n(O_v)$-factor out of $T_j$, and use sphericality of $\varphi$ with the identity upper-triangular factor to remove the same $GL_n(O_v)$-factor from $\varphi$. The identities D19 and D20 give $\chi_\alpha(1)=1$ and that the identity matrix is upper triangular. Finally use D22 with $k^{-1}\in GL_n(O_v)$ to restore the original $T_j$-sum. This proves the required transformation law.

## D27. `Formalism.UG.P.satake_Tj_of_spherical_cosets`

Parameters: explicit $h_{\mathrm{SphericalExists}}:\mathrm{SphericalExists}$ and explicit $h_{\mathrm{TjCosets}}:\mathrm{TjCosets}$. The conclusion is

$$
\mathrm{SatakeTj}.
$$

Here `SatakeTj` is the reference proposition.

Proof: fix all data $F,v,n,\varpi,h_\varpi,h_u,\alpha,h_\alpha,\varphi,h_\varphi,j,h_j$ appearing in the definition of `SatakeTj`. Use D16 to know that the residue quotient is finite, and choose a finite-type instance for it. Apply `h_{\mathrm{SphericalExists}}` to obtain a spherical function $\varphi_0$ with $\varphi_0(1)=1$, together with the uniqueness property that every spherical function $\psi$ for the same character satisfies $\psi(g)=\psi(1)\varphi_0(g)$ for all $g$.

By D26, the function

$$
\Psi(g)=\mathrm{hAct}(GL_n(O_v),T_j(\varpi),\varphi)(g)
$$

is spherical with character $\alpha$. By D25 evaluated at the identity,

$$
\Psi(1)
=
\left(\sum_i \chi_\alpha(B_i)\right)\varphi(1).
$$

D24 rewrites the sum as

$$
(q_v)^{j(n-j)/2}\operatorname{esymm}_j(\alpha).
$$

Thus

$$
\Psi(1)
=
(q_v)^{j(n-j)/2}\operatorname{esymm}_j(\alpha)\,\varphi(1).
$$

Now use the uniqueness part of `h_{\mathrm{SphericalExists}}` for both $\Psi$ and $\varphi$. It gives

$$
\Psi(g)=\Psi(1)\varphi_0(g),
\qquad
\varphi(g)=\varphi(1)\varphi_0(g)
$$

for every $g$. Combining these equalities yields

$$
\Psi(g)
=
(q_v)^{j(n-j)/2}\operatorname{esymm}_j(\alpha)\,\varphi(g).
$$

Therefore the action of $T_j$ on the spherical function $\varphi$ is scalar multiplication by $q_v^{j(n-j)/2}\operatorname{esymm}_j(\alpha)$, which is exactly the proposition `SatakeTj`.
