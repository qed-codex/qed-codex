---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/Mirabolic.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.exists_gl_of_isUniU", "Formalism.EigenvalueLevelCeiling.pairU", "Formalism.EigenvalueLevelCeiling.pairV", "Formalism.EigenvalueLevelCeiling.pairU_apply", "Formalism.EigenvalueLevelCeiling.pairV_apply", "Formalism.EigenvalueLevelCeiling.pair_comm", "Formalism.EigenvalueLevelCeiling.one_castSucc_succ", "Formalism.EigenvalueLevelCeiling.supd_pairU", "Formalism.EigenvalueLevelCeiling.supd_pairV", "Formalism.EigenvalueLevelCeiling.exists_bad", "Formalism.EigenvalueLevelCeiling.mirabolic_mackey_pair", "Formalism.EigenvalueLevelCeiling.supd_one", "Formalism.EigenvalueLevelCeiling.supd_mul", "Formalism.EigenvalueLevelCeiling.isMirab_of_isUniU", "Formalism.EigenvalueLevelCeiling.mirabolic_is_mackey"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7446ba3f982d64ab0f9bc69e5acc142b474116d0b2d494d2bd8b6b64975a3c1f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 2, "verified": 15, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.EigenvalueLevelCeiling` and has `open Matrix` in force. Throughout the module, `k` is an implicit type lying in `Type` with a field structure, and `n` is an implicit natural number. Matrices are square of size $n+1$, with rows and columns indexed by $\operatorname{Fin}(n+1)$, and entries in $k$. For $a:\operatorname{Fin}n$, write $a^\#=a.\mathrm{castSucc}\in\operatorname{Fin}(n+1)$ for the same value and $a^+=a.\mathrm{succ}\in\operatorname{Fin}(n+1)$ for the value increased by one; write $\ell$ for the last element of $\operatorname{Fin}(n+1)$. The identity matrix is denoted $1$, with entries $\delta_{ij}$. The group $\mathrm{GL}(n+1,k)$ is the group of invertible matrices, coerced to matrices. The definitions `pairU` and `pairV` are computable, not noncomputable. The closed propositions in D13 and D17 do not use the ambient $k,n$.

D1. `Formalism.EigenvalueLevelCeiling.exists_gl_of_isUniU`

For an explicit matrix $M$ of size $n+1$ over $k$, and an explicit proof $h_M:\mathrm{IsUniU}(M)$, there exists an invertible matrix $g\in \mathrm{GL}(n+1,k)$ whose underlying matrix is exactly $M$.

Proof: The predicate $h_M$ gives that $M$ is upper triangular, since all entries below the diagonal vanish, and it also gives that all diagonal entries are $1$. Hence, using `Matrix.det_of_upperTriangular`, the determinant of $M$ is the product of the diagonal entries, so $\det M=1$. Thus $\det M$ is a unit, and `Matrix.nonsingInvUnit` produces an invertible matrix $g$ with underlying matrix $M$. The final equality is immediate from that construction.

D2. `Formalism.EigenvalueLevelCeiling.pairU`

For explicit parameters $h$ a square matrix of size $n+1$, $s,l:\operatorname{Fin}n$, and $t:k$, the definition `pairU h s l t` is the matrix

$$
U=1+t\,\operatorname{vecMulVec}\bigl(a\mapsto h_{a,l^\#}\bigr)\bigl(\operatorname{Pi.single}(s^+,1)\bigr).
$$

Equivalently, its $(a,b)$-entry is

$$
U_{a,b}=\delta_{a,b}+t\,h_{a,l^\#}\,\delta_{b,s^+}.
$$

Here $1$ is the identity matrix, $s^+=s.\mathrm{succ}$, and $l^\#=l.\mathrm{castSucc}$.

D3. `Formalism.EigenvalueLevelCeiling.pairV`

For explicit parameters $h$, $s,l:\operatorname{Fin}n$, and $t:k$, the definition `pairV h s l t` is the matrix

$$
V=1+t\,\operatorname{vecMulVec}\bigl(\operatorname{Pi.single}(l^\#,1)\bigr)\bigl(b\mapsto h_{s^+,b}\bigr).
$$

Equivalently, its $(a,b)$-entry is

$$
V_{a,b}=\delta_{a,b}+t\,\delta_{a,l^\#}\,h_{s^+,b}.
$$

Here $s^+=s.\mathrm{succ}$ and $l^\#=l.\mathrm{castSucc}$.

D4. `Formalism.EigenvalueLevelCeiling.pairU_apply`

For all $h$, $s,l:\operatorname{Fin}n$, $t:k$, and all $a,b:\operatorname{Fin}(n+1)$,

$$
(\operatorname{pairU} h s l t)_{a,b}
=
(1)_{a,b}+t\,\bigl(h_{a,l^\#}\cdot \delta_{b,s^+}\bigr),
$$

where $l^\#=l.\mathrm{castSucc}$, $s^+=s.\mathrm{succ}$, and $\delta_{b,s^+}$ is $1$ if $b=s^+$ and $0$ otherwise.

Proof: Unfold the definition of `pairU` and the definition of `vecMulVec`, then simplify the standard basis vector `Pi.single`. No earlier declaration from this module is used.

D5. `Formalism.EigenvalueLevelCeiling.pairV_apply`

For all $h$, $s,l:\operatorname{Fin}n$, $t:k$, and all $a,b:\operatorname{Fin}(n+1)$,

$$
(\operatorname{pairV} h s l t)_{a,b}
=
(1)_{a,b}+t\,\bigl(\delta_{a,l^\#}\cdot h_{s^+,b}\bigr),
$$

where $l^\#=l.\mathrm{castSucc}$, $s^+=s.\mathrm{succ}$, and $\delta_{a,l^\#}$ is $1$ if $a=l^\#$ and $0$ otherwise.

Proof: Unfold the definition of `pairV` and the definition of `vecMulVec`, then simplify the standard basis vector `Pi.single`. No earlier declaration from this module is used.

D6. `Formalism.EigenvalueLevelCeiling.pair_comm`

For all $h$, $s,l:\operatorname{Fin}n$, and $t:k$,

$$
(\operatorname{pairU} h s l t)\,h
=
h\,(\operatorname{pairV} h s l t).
$$

Proof: Compare entries. Using D4 and D5, both sides at $(a,b)$ are written as sums over $c$. The identity-matrix summands contribute $h_{a,b}$ on both sides. The remaining summands contribute $t\,h_{a,l^\#}\,h_{s^+,b}$ on both sides: on the left the standard-basis condition selects $c=s^+$, and on the right it selects $c=l^\#$. Simplifying the conditional factors and expanding the resulting expression gives equality. The proof uses D4 and D5.

D7. `Formalism.EigenvalueLevelCeiling.pairU_isUniU`

For all $h$, $s,l:\operatorname{Fin}n$, $t:k$, and all hypotheses

$$
l\le s,
\qquad
\forall j:\operatorname{Fin}(n+1),\quad
s^\#<j\Rightarrow \forall b:\operatorname{Fin}(n+1),\quad b<j\Rightarrow h_{j,b}=0,
$$

where $s^\#=s.\mathrm{castSucc}$, the matrix $\operatorname{pairU} h s l t$ is `IsUniU`.

Proof: Let $l^\#=l.\mathrm{castSucc}$ and $s^+=s.\mathrm{succ}$. The inequality $l\le s$ gives $l^\#<s^+$. Applying the row-vanishing hypothesis to $j=s^+$ and $b=l^\#$ gives $h_{s^+,l^\#}=0$. To prove the diagonal entries are $1$, use D4. The identity part is $1$, and the extra term is zero: if the row index is not $s^+$, the standard-basis factor is zero; if it is $s^+$, the factor $h_{s^+,l^\#}$ is zero. To prove entries below the diagonal vanish, use D4 again. The identity part is zero because the two indices differ. If the column index is not $s^+$, the standard-basis factor is zero; if the column index is $s^+$, then the row index $i$ satisfies $s^\#<s^+<i$, and the row-vanishing hypothesis applied to $j=i$ and $b=l^\#$ gives $h_{i,l^\#}=0$. Thus `IsUniU` holds. The proof uses D4.

D8. `Formalism.EigenvalueLevelCeiling.pairV_isUniU`

For all $h$, $s,l:\operatorname{Fin}n$, $t:k$, and all hypotheses

$$
l\le s,
\qquad
\forall j:\operatorname{Fin}(n+1),\quad
s^\#<j\Rightarrow \forall b:\operatorname{Fin}(n+1),\quad b<j\Rightarrow h_{j,b}=0,
$$

where $s^\#=s.\mathrm{castSucc}$, the matrix $\operatorname{pairV} h s l t$ is `IsUniU`.

Proof: Again let $l^\#=l.\mathrm{castSucc}$ and $s^+=s.\mathrm{succ}$. The inequality $l\le s$ gives $l^\#<s^+$, and the row-vanishing hypothesis gives $h_{s^+,l^\#}=0$. Use D5. For diagonal entries, the extra term is zero: if the index is $l^\#$, it is $h_{s^+,l^\#}=0$; otherwise the standard-basis factor is zero. For an entry below the diagonal, the identity part is zero. If the row index is not $l^\#$, the standard-basis factor is zero. If the row index is $l^\#$, then the column index $j$ satisfies $j<l^\#<s^+$, so the row-vanishing hypothesis applied to $j=s^+$ and that column gives $h_{s^+,j}=0$. Thus `IsUniU` holds. The proof uses D5.

D9. `Formalism.EigenvalueLevelCeiling.one_castSucc_succ`

For every $a:\operatorname{Fin}n$,

$$
(1)_{\,a^\#,\,a^+}=0,
$$

where $a^\#=a.\mathrm{castSucc}$ and $a^+=a.\mathrm{succ}$.

Proof: The two indices are distinct; indeed $a^\#<a^+$. Hence the identity matrix entry is zero by `Matrix.one_apply_ne`.

D10. `Formalism.EigenvalueLevelCeiling.supd_pairU`

For all $h$, $s,l:\operatorname{Fin}n$, and $t:k$,

$$
\operatorname{supd}(\operatorname{pairU} h s l t)
=
t\,h_{s^\#,\,l^\#},
$$

where $s^\#=s.\mathrm{castSucc}$ and $l^\#=l.\mathrm{castSucc}$.

Proof: Unfold the definition of `supd` as the sum over $i:\operatorname{Fin}n$ of the entry in row $i^\#$ and column $i^+$. By D4, this entry is the identity entry plus

$$
t\,h_{i^\#,\,l^\#}\,\delta_{i^+,s^+}.
$$

The identity entry is zero by D9. The remaining term is nonzero only when $i^+=s^+$, which is equivalent to $i=s$ by injectivity of `succ`. Thus the sum reduces to $t\,h_{s^\#,\,l^\#}$. The proof uses D4 and D9.

D11. `Formalism.EigenvalueLevelCeiling.supd_pairV`

For all $h$, $s,l:\operatorname{Fin}n$, and $t:k$,

$$
\operatorname{supd}(\operatorname{pairV} h s l t)
=
t\,h_{s^+,\,l^+},
$$

where $s^+=s.\mathrm{succ}$ and $l^+=l.\mathrm{succ}$.

Proof: Unfold `supd` as the sum over $i:\operatorname{Fin}n$ of the entry in row $i^\#$ and column $i^+$. By D5, this entry is the identity entry plus

$$
t\,\delta_{i^\#,\,l^\#}\,h_{s^+,\,i^+}.
$$

The identity entry is zero by D9. The remaining term is nonzero only when $i^\#=l^\#$, which is equivalent to $i=l$ by injectivity of `castSucc`. Thus the sum reduces to $t\,h_{s^+,\,l^+}$. The proof uses D5 and D9.

D12. `Formalism.EigenvalueLevelCeiling.exists_bad`

For an explicit matrix $h$, an explicit proof $h_m:\mathrm{IsMirab}(h)$, and an explicit proof $h_u:\neg \mathrm{IsUniU}(h)$, there exist $s,l:\operatorname{Fin}n$ such that

$$
l\le s,
$$

$$
\forall j:\operatorname{Fin}(n+1),\quad
s^\#<j\Rightarrow \bigl(h_{j,j}=1\ \wedge\ \forall b:\operatorname{Fin}(n+1),\ b<j\Rightarrow h_{j,b}=0\bigr),
$$

and

$$
h_{s^\#,\,l^\#}\ne
\begin{cases}
1,& l=s,\\
0,& l\ne s,
\end{cases}
$$

where $s^\#=s.\mathrm{castSucc}$ and $l^\#=l.\mathrm{castSucc}$.

Proof: From `IsMirab(h)`, the last row is the standard row: its last entry is $1$, and all earlier entries in that row are $0$. Since $h$ is not `IsUniU`, there is a row $j$ that fails the condition “diagonal entry $1$ and all earlier entries zero.” Let $S$ be the nonempty finite set of such bad rows, and let $j_0$ be its maximum. By maximality, every row strictly after $j_0$ is good. The last row is good, so $j_0$ is not the last index. Let $s$ be the predecessor of $j_0$ in $\operatorname{Fin}n$, so $s^\#=j_0$. Then all rows after $s^\#$ satisfy the stated diagonal-and-vanishing property.

If $h_{j_0,j_0}=1$, then because $j_0$ is bad there is some $b<j_0$ with $h_{j_0,b}\ne0$. Let $l$ be the predecessor of $b$ in $\operatorname{Fin}n$. Then $l\le s$, and since $b<j_0=s^\#$, the index $l$ is not $s$. The entry $h_{s^\#,l^\#}=h_{j_0,b}$ is nonzero, while the conditional value is $0$. If $h_{j_0,j_0}\ne1$, take $l=s$. Then $l\le s$, the conditional value is $1$, and $h_{s^\#,s^\#}=h_{j_0,j_0}\ne1$. This proves the claim. The proof uses only the reference definitions of `IsMirab` and `IsUniU`.

D13. `Formalism.EigenvalueLevelCeiling.mirabolic_mackey_pair`

The proposition `Formalism.EigenvalueLevelCeiling.MirabolicMackey` holds.

Proof: The proof unfolds the quantified situation of `MirabolicMackey`. Take a finite field $k$, a commutative monoid $A$, a natural number $n$, a nontrivial additive character $\psi:k\to A$, and an invertible matrix $h\in \mathrm{GL}(n+1,k)$ whose underlying matrix is `IsMirab` and not `IsUniU`.

Apply D12 to the underlying matrix of $h$. This gives $s,l:\operatorname{Fin}n$, $l\le s$, the row-goodness property for all $j$ with $s^\#<j$, and

$$
h_{s^\#,\,l^\#}\ne \delta_{l,s},
$$

where $s^\#=s.\mathrm{castSucc}$, $l^\#=l.\mathrm{castSucc}$, and $\delta_{l,s}$ is $1$ if $l=s$ and $0$ otherwise. From the row-goodness property define the vanishing hypothesis

$$
\forall j,\ s^\#<j\Rightarrow \forall b,\ b<j\Rightarrow h_{j,b}=0.
$$

Also derive

$$
h_{s^+,\,l^+}=\delta_{l,s}
$$

where $s^+=s.\mathrm{succ}$ and $l^+=l.\mathrm{succ}$: if $l=s$, this is the diagonal entry $1$ from row-goodness at $s^+$; if $l\ne s$, then $l<s$, so $l^+<s^+$ and row-goodness gives entry $0$.

Set

$$
c=\delta_{l,s}-h_{s^\#,\,l^\#}.
$$

The inequality above gives $c\ne0$. Since $\psi$ is nontrivial, choose $x:k$ with $\psi(x)\ne1$. Let $t=x/c$, so $t c=x$. Apply D7 to see that $\operatorname{pairU} h s l t$ is `IsUniU`. Then D1 gives an invertible matrix $g\in\mathrm{GL}(n+1,k)$ whose underlying matrix is $\operatorname{pairU} h s l t$.

Using D6, compute the underlying matrix of $h^{-1} g h$ as

$$
h^{-1}(\operatorname{pairU} h s l t)h
=
\operatorname{pairV} h s l t.
$$

Then D8 shows that this conjugate is also `IsUniU`.

Now D11 gives

$$
\operatorname{supd}(\operatorname{pairV} h s l t)
=
t\,h_{s^+,\,l^+}
=
t\,\delta_{l,s},
$$

and D10 gives

$$
\operatorname{supd}(\operatorname{pairU} h s l t)
=
t\,h_{s^\#,\,l^\#}.
$$

From $c=\delta_{l,s}-h_{s^\#,\,l^\#}$ and $t c=x$, one has

$$
t\,\delta_{l,s}
=
t\,h_{s^\#,\,l^\#}+x.
$$

If the two $\psi$-values of these superdiagonal sums were equal, then the additivity of the character would give

$$
\psi(t h_{s^\#,\,l^\#})\,\psi(x)
=
\psi(t h_{s^\#,\,l^\#}).
$$

The value $\psi(t h_{s^\#,\,l^\#})$ is a unit, with inverse $\psi(-t h_{s^\#,\,l^\#})$, so cancelling it would give $\psi(x)=1$, a contradiction. Therefore the two $\psi$-values differ. The chosen $g$ has the required properties. The proof uses D12, D7, D1, D6, D8, D11, and D10 in that order.

D14. `Formalism.EigenvalueLevelCeiling.supd_one`

The superdiagonal sum of the identity matrix is zero:

$$
\operatorname{supd}(1)=0.
$$

Proof: Unfold `supd`. Each summand is the identity entry $(1)_{i^\#,\,i^+}$, which is zero by D9. The sum of zeros is zero.

D15. `Formalism.EigenvalueLevelCeiling.supd_mul`

For all matrices $u,u'$ of size $n+1$, if $u$ is `IsUniU` and $u'$ is `IsUniU`, then

$$
\operatorname{supd}(u u')
=
\operatorname{supd}(u)+\operatorname{supd}(u').
$$

Proof: For each $i:\operatorname{Fin}n$, compute the superdiagonal entry of the product:

$$
(u u')_{i^\#,\,i^+}
=
\sum_{c} u_{i^\#,\,c}\,u'_{c,\,i^+}.
$$

Because $u$ is lower-triangular with diagonal $1$, every summand with $c<i^\#$ vanishes. Because $u'$ is lower-triangular with diagonal $1$, every summand with $i^+<c$ vanishes. The only indices not eliminated by these two conditions are $c=i^\#$ and $c=i^+$. Their contributions are

$$
u_{i^\#,\,i^\#}\,u'_{i^\#,\,i^+}
+
u_{i^\#,\,i^+}\,u'_{i^+,\,i^+}
=
u'_{i^\#,\,i^+}+u_{i^\#,\,i^+}.
$$

Summing over $i$ gives $\operatorname{supd}(u')+\operatorname{supd}(u)$. The proof uses the defining properties of `IsUniU` and the definition of `supd`.

D16. `Formalism.EigenvalueLevelCeiling.isMirab_of_isUniU`

For every matrix $u$ of size $n+1$, if $u$ is `IsUniU`, then $u$ is `IsMirab`.

Proof: The `IsMirab` condition concerns only the last row. Let $j$ be a column. If $j$ is the last index, then the last-row entry in that column is the diagonal entry $u_{\ell,\ell}$, which equals $1$ by the diagonal part of `IsUniU`. If $j$ is not the last index, then $j<\ell$, so the lower-triangular part of `IsUniU` gives $u_{\ell,j}=0$. This is exactly the last-row condition required by `IsMirab`.

D17. `Formalism.EigenvalueLevelCeiling.mirabolic_is_mackey`

The proposition `Formalism.EigenvalueLevelCeiling.MirabolicIsMackey` holds.

Proof: The proof unfolds the quantified situation of `MirabolicIsMackey`. Take a finite field $k$, a commutative monoid $A$, a natural number $n$, a nontrivial additive character $\psi:k\to A$, a subgroup $P\le \mathrm{GL}(n+1,k)$, and a subgroup $U\le P$. Assume that membership in $P$ is equivalent to the underlying matrix being `IsMirab`, and that membership in $U$ is equivalent to the underlying matrix being `IsUniU`. One must show that the function

$$
f(h)=\psi(\operatorname{supd}(h))
$$

on $P$ satisfies the `IsMackey` condition for $U$. The proof verifies the three required components in order.

First, $f(1)=1$. The underlying matrix of the identity element of $P$ is the identity matrix. By D14, its `supd` is $0$, and additive characters send $0$ to $1$.

Second, $f$ is multiplicative on $U$. If $u,u'\in U$, then their underlying matrices are `IsUniU` by the hypothesis on $U$. The underlying matrix of the product $u u'$ is the product of the underlying matrices. D15 gives

$$
\operatorname{supd}(u u')=\operatorname{supd}(u)+\operatorname{supd}(u').
$$

The additive character turns this sum into the product $\psi(\operatorname{supd}u)\psi(\operatorname{supd}u')$.

Third, the Mackey condition holds. Let $h\in P$ with $h\notin U$. By the hypothesis on $P$, the underlying matrix of $h$ is `IsMirab`. By the hypothesis on $U$, it is not `IsUniU`; otherwise $h$ would belong to $U$. Apply D13 to the underlying matrix of $h$. This gives an invertible matrix $u$ such that $u$ is `IsUniU`, the conjugate $h^{-1} u h$ is `IsUniU`, and

$$
\psi(\operatorname{supd}(h^{-1} u h))
\ne
\psi(\operatorname{supd}u).
$$

By D16, $u$ is `IsMirab`, so the hypothesis on $P$ puts $u$ in $P$. Let $u_P$ be this element of $P$. The hypothesis on $U$ then puts $u_P$ in $U$, and also puts $h^{-1}u_P h$ in $U$, because its underlying matrix is `IsUniU`. The displayed inequality is exactly the required nontriviality condition for the Mackey condition. Thus `MirabolicIsMackey` holds. The proof uses D14, D15, D13, and D16 in that order.
