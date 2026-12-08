---
module: "src/Development/AbelianVarietyTheory/Proofs/DivisorProofs/ExistsColReduced.lean"
declarations: ["GlobalTheory.FinGL.Bruhat.perm_eq_of_le", "GlobalTheory.FinGL.Bruhat.mono", "GlobalTheory.FinGL.Bruhat.mul_mono", "GlobalTheory.FinGL.Bruhat.mono_mul", "GlobalTheory.FinGL.Bruhat.mono_unique", "GlobalTheory.FinGL.Bruhat.mem_unip_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8231bd033e099e6c2b86112230916e607e3918eeb049a80c7ac0eb01e307b1fa", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 3, "verified": 6, "wrong": 0}
---

# Setting

The module is in the namespace `GlobalTheory.FinGL.Bruhat` and opens `GlobalTheory.FinGL`, `Formalism.L2.DIV`, and `Module`. Its ambient section variables are `{F : Type} [Field F]` and `{n : ℕ}`. Here `F` is a type in `Type` (not an arbitrary higher universe), and `n` is a natural number. The declarations use matrices over `F` indexed by `Fin n`, the unit group `Fˣ`, the general linear group `GL (Fin n) F`, and the subgroup `unip F n` from `Formalism.L2.DIV.unip`. No definition in the module is marked noncomputable; the proof of `exists_col_reduced` uses classical reasoning locally. No special notation is introduced beyond standard matrix and group notation. The final theorem `bruhat` explicitly rebinds `F` and `n` in its own statement.

---

## D1. `GlobalTheory.FinGL.Bruhat.perm_eq_of_le`

Let $n$ be a natural number and let $\tau$ be a permutation of `Fin n`. Suppose that for every $b:\mathrm{Fin}\,n$,

$$
\tau(b)\le b
$$

with respect to the natural-value order on `Fin n`. Then for every $b:\mathrm{Fin}\,n$,

$$
\tau(b)=b.
$$

Thus the only permutation of `Fin n` satisfying $\tau(b)\le b$ pointwise is the identity. This statement does not depend on the field $F$.

Proof: Since $\tau$ is a permutation, the sum of the underlying natural values of $\tau(i)$ over all $i$ equals the sum of the underlying natural values of $i$. Together with the pointwise inequality $\tau(i)\le i$, the lemma `Finset.sum_eq_sum_iff_of_le` forces equality of the underlying natural values termwise. For a given $b$, this gives $(\tau(b)).\mathrm{val}=b.\mathrm{val}$, and hence $\tau(b)=b$ by extensionality for `Fin n`.

---

## D2. `GlobalTheory.FinGL.Bruhat.mono`

For a field $F$ and natural number $n$, let

$$
m=(\sigma,d)
$$

where $\sigma:\mathrm{Equiv.Perm}(\mathrm{Fin}\,n)$ is a permutation and $d:\mathrm{Fin}\,n\to F^\times$ assigns a nonzero scalar to each column. The definition associates to $m$ the $n\times n$ matrix $\mathrm{mono}(m)$ over $F$ whose $(a,c)$-entry is

$$
(\mathrm{mono}(m))_{a,c}=
\begin{cases}
d(c), & \text{if }a=\sigma(c),\\
0, & \text{otherwise}.
\end{cases}
$$

Here $d(c)\in F^\times$ is coerced to $F$. Thus each column $c$ has exactly one possibly nonzero entry, namely $d(c)$ in row $\sigma(c)$. The parameters $F$ and $n$ are implicit, while $m$ is explicit.

---

## D3. `GlobalTheory.FinGL.Bruhat.mul_mono`

Let $A$ be an $n\times n$ matrix over $F$, let $m=(\sigma,d)$ be a permutation-times-units pair, and let $a,c:\mathrm{Fin}\,n$. Then

$$
(A\cdot \mathrm{mono}(m))_{a,c}
=
A_{a,\sigma(c)}\,d(c).
$$

No additional hypotheses are needed.

Proof: Expand the matrix product as a sum over intermediate indices $k$. In column $c$, the matrix $\mathrm{mono}(m)$ has only the entry $d(c)$ in row $\sigma(c)$, so all summands vanish except $k=\sigma(c)$. This gives the displayed formula.

---

## D4. `GlobalTheory.FinGL.Bruhat.mono_mul`

Let $A$ be an $n\times n$ matrix over $F$, let $m=(\sigma,d)$, and let $a,c:\mathrm{Fin}\,n$. Then

$$
(\mathrm{mono}(m)\cdot A)_{a,c}
=
d(\sigma^{-1}(a))\,A_{\sigma^{-1}(a),c}.
$$

No additional hypotheses are needed.

Proof: Expand the matrix product as a sum over $k$. In row $a$, the matrix $\mathrm{mono}(m)$ has only the entry $d(\sigma^{-1}(a))$ in column $\sigma^{-1}(a)$. Hence the sum reduces to that single term.

---

## D5. `GlobalTheory.FinGL.Bruhat.mono_unique`

Let $m,m'$ be two permutation-times-units pairs, and let $u,u'$ be invertible $n\times n$ matrices over $F$. Suppose:
1. $u\in \mathrm{unip}(F,n)$;
2. $u'\in \mathrm{unip}(F,n)$;
3. as matrices,

$$
u\cdot \mathrm{mono}(m)=\mathrm{mono}(m')\cdot u'.
$$

Then

$$
m=m'.
$$

Proof: Write $m=(\sigma,d)$ and $m'=(\tau,e)$. Consider the $(\sigma(b),b)$-entry of the matrix equality. Using `mul_mono`, `mono_mul`, and the fact that $u$ has diagonal entries $1$, one obtains

$$
d(b)
=
e(\tau^{-1}(\sigma(b)))\cdot (u')_{\tau^{-1}(\sigma(b)),b}.
$$

From this, the proof shows

$$
\tau^{-1}(\sigma(b))\le b
$$

for all $b$. If not, then $b<\tau^{-1}(\sigma(b))$, and `unip_lower` for $u'$ says the corresponding entry of $u'$ is zero, forcing $d(b)=0$, impossible since $d(b)$ is a unit. Applying D1 to the permutation $b\mapsto \tau^{-1}(\sigma(b))$ gives

$$
\tau^{-1}(\sigma(b))=b
$$

for all $b$, hence $\sigma=\tau$. Substituting this back into the displayed formula and using `unip_diag` for $u'$ gives $d(b)=e(b)$ for all $b$. Therefore the permutation and unit-valued components agree, so $m=m'$.

---

## D6. `GlobalTheory.FinGL.Bruhat.mem_unip_of`

Let $A$ be an $n\times n$ matrix over $F$. Suppose:
1. $A$ is upper triangular with zero strictly below the diagonal:

$$
A_{i,j}=0 \quad\text{whenever }j<i;
$$

2. every diagonal entry is $1$:

$$
A_{i,i}=1 \quad\text{for all }i.
$$

Then there exists $u\in \mathrm{unip}(F,n)$ such that the underlying matrix of $u$ is exactly $A$:

$$
(u:\mathrm{Matrix}(\mathrm{Fin}\,n,\mathrm{Fin}\,n,F))=A.
$$

Proof: Since $A$ is upper triangular, its determinant is the product of its diagonal entries, hence equals $1$, so in particular it is nonzero. The matrix $A$ therefore defines an element of `GL (Fin n) F` via `Matrix.GeneralLinearGroup.mkOfDetNeZero`. The two hypotheses say exactly that this element lies in `unip F n` and has underlying matrix $A$.

---

## D7. `GlobalTheory.FinGL.Bruhat.exists_col_reduced`

Let $g\in GL(\mathrm{Fin}\,n,F)$. Then there exist:
- an element $u\in \mathrm{unip}(F,n)$;
- a permutation $\sigma:\mathrm{Equiv.Perm}(\mathrm{Fin}\,n)$;
such that, writing $H=g u$ as an $n\times n$ matrix,
1. for every column $c:\mathrm{Fin}\,n$,

$$
H_{\sigma(c),c}\ne 0;
$$

2. for every $a,c:\mathrm{Fin}\,n$, if

$$
\sigma(c)<a
$$

with respect to the underlying natural values, then

$$
H_{a,c}=0.
$$

Thus right multiplication by an upper unitriangular matrix reduces each column so that its lowest nonzero row is the pivot row $\sigma(c)$, and all entries strictly below that pivot vanish; moreover the pivot rows form a permutation.

Proof: The proof is classical and proceeds by minimizing a column-height function. For $N\in\mathbb N$, consider the property $P(N)$: there exist $u\in \mathrm{unip}(F,n)$ and a function $f:\mathrm{Fin}\,n\to\mathbb N$ with $\sum_c f(c)=N$ such that

$$
(g u)_{a,c}=0 \quad\text{whenever }f(c)\le a.
$$

Such a pair exists, for example with $u=1$ and $f(c)=n$ for all $c$. Choose a minimal $N$ and witnesses $u,f$.

First, every $f(c)>0$. If $f(c)=0$, then the whole column $c$ of $g u$ vanishes, contradicting invertibility of $g u$ (look at the $(c,c)$-entry of $(g u)^{-1}(g u)$).

Second, minimality implies that for any $v\in\mathrm{unip}(F,n)$ satisfying the same zero condition with the same $f$, each column $c$ has a sharp threshold: there is a row $a$ with

$$
a.\mathrm{val}+1=f(c)
$$

and

$$
(g v)_{a,c}\ne 0.
$$

Otherwise, if all entries in row $f(c)-1$ of column $c$ vanished, replacing $f(c)$ by $f(c)-1$ would still satisfy the zero condition and would strictly decrease the total sum, contradicting minimality.

Applying this sharp-threshold statement to the chosen $u$ gives a function $s(c)$ with

$$
s(c).\mathrm{val}+1=f(c)
$$

and $H_{s(c),c}\ne 0$, where $H=g u$.

The next step is to prove that $s$ is injective. Suppose $k<c$ but $s(k)=s(c)$. Then $f(k)=f(c)$, and the row $s(c)$ has nonzero entries in both columns $k$ and $c$. The proof constructs a transvection matrix that adds a suitable multiple of column $k$ to column $c$, chosen so that the $(s(c),c)$-entry becomes zero. This transvection lies in `unip F n` by D6 because $k<c$, so it is upper unitriangular. Multiplying $u$ by this transvection preserves the zero condition with respect to $f$: in column $c$ both relevant entries vanish above the threshold, and other columns are unchanged. But the sharp-threshold property for the new unitriangular factor would require a nonzero entry in row $s(c)$ of column $c$, a contradiction. Hence $s(k)\ne s(c)$ for $k<c$. By trichotomy, $s$ is injective.

Since `Fin n` is finite, an injective map $s:\mathrm{Fin}\,n\to\mathrm{Fin}\,n$ is bijective, so it determines a permutation $\sigma$. The nonzero pivot condition gives $H_{\sigma(c),c}\ne 0$. Since $f(c)=\sigma(c).\mathrm{val}+1$, the zero condition $f(c)\le a$ holds whenever $\sigma(c)<a$, giving $H_{a,c}=0$ below the pivot.

---

## D8. `GlobalTheory.FinGL.Bruhat.exists_decomp`

Let $g\in GL(\mathrm{Fin}\,n,F)$. Then there exist:
- a pair $m=(\sigma,d)$ with $\sigma:\mathrm{Equiv.Perm}(\mathrm{Fin}\,n)$ and $d:\mathrm{Fin}\,n\to F^\times$;
- elements $u,u'\in \mathrm{unip}(F,n)$;
such that, as matrices,

$$
g = u\cdot \mathrm{mono}(m)\cdot u'.
$$

Proof: Apply D7 to $g$. This gives $v\in\mathrm{unip}(F,n)$ and a permutation $\sigma$ such that, for $H=g v$,

$$
H_{\sigma(c),c}\ne 0
$$

and $H_{a,c}=0$ whenever $\sigma(c)<a$. Define a matrix $u$ by

$$
u_{a,b}=\frac{H_{a,\sigma^{-1}(b)}}{H_{b,\sigma^{-1}(b)}}.
$$

Using D6, the proof shows $u\in\mathrm{unip}(F,n)$: for $b<a$, the numerator $H_{a,\sigma^{-1}(b)}$ vanishes because $\sigma(\sigma^{-1}(b))=b<a$, and the diagonal entries are $1$ because the denominator $H_{b,\sigma^{-1}(b)}$ is nonzero. Let $d(c)=H_{\sigma(c),c}$, regarded as a unit of $F$. Then D3 gives, entrywise,

$$
(u\cdot \mathrm{mono}(\sigma,d))_{a,c}=H_{a,c},
$$

so $u\cdot \mathrm{mono}(m)=H=g v$. Therefore

$$
g=u\cdot \mathrm{mono}(m)\cdot v^{-1}.
$$

Since $v^{-1}\in\mathrm{unip}(F,n)$, take $u'=v^{-1}$.

---

## D9. `GlobalTheory.FinGL.Bruhat.bruhat`

For every field $F$ (with $F$ a type in `Type`), every natural number $n$, and every $g\in GL(\mathrm{Fin}\,n,F)$, there exists a unique pair

$$
m=(\sigma,d):\mathrm{Equiv.Perm}(\mathrm{Fin}\,n)\times(\mathrm{Fin}\,n\to F^\times)
$$

such that there exist $u,u'\in \mathrm{unip}(F,n)$ satisfying, as matrices,

$$
g
=
u\cdot M_m\cdot u',
$$

where $M_m$ is the matrix whose $(a,c)$-entry is

$$
(M_m)_{a,c}=
\begin{cases}
d(c), & \text{if }a=\sigma(c),\\
0, & \text{otherwise}.
\end{cases}
$$

This is the Bruhat decomposition uniqueness statement for $GL(\mathrm{Fin}\,n,F)$ relative to the upper unitriangular subgroup and monomial matrices. Only the monomial parameter $m$ is asserted to be unique; the unitriangular factors need not be unique.

Proof: Existence is exactly D8, using the fact that the displayed matrix $M_m$ is $\mathrm{mono}(m)$. For uniqueness, suppose $m,u,u'$ and $m',v,v'$ both give decompositions of the same $g$. Thus

$$
g=u\cdot \mathrm{mono}(m)\cdot u'
=v\cdot \mathrm{mono}(m')\cdot v'.
$$

Multiplying on the left by $u^{-1}$ and on the right by $v'^{-1}$ gives a matrix equality of the form

$$
(u^{-1}v)\cdot \mathrm{mono}(m')
=
\mathrm{mono}(m)\cdot (u'v'^{-1}).
$$

Both $u^{-1}v$ and $u'v'^{-1}$ lie in `unip F n`, since `unip F n` is a subgroup and is closed under multiplication and inversion. Applying D5 (`mono_unique`) to this equality yields the required equality of the monomial parameters, proving uniqueness.
