---
module: "src/Formalism/SatakeDualWeyl/StatementE.lean"
declarations: ["Formalism.UG.qV", "Formalism.UG.IsUnifV", "Formalism.UG.ordV", "Formalism.UG.diagPow", "Formalism.UG.IsUpperB", "Formalism.UG.chiDelta"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8b765f946009aa56f2712ef13bd2f53260f7d4e16f44760183fd32887393aeff", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 6, "verified": 6, "wrong": 2}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.UG`. It opens `NumberField` and `IsDedekindDomain`. The ambient variables declared once are:

- a type $F$ in the lowest universe Type, with a field structure and a number-field structure;
- an element $v$ of `HeightOneSpectrum (𝓞 F)`, i.e. a height-one spectrum of the ring of integers $\mathcal O_F$ of $F$.

For the ambient $F,v$, write:
- $F_v = v.adicCompletion F$, the $v$-adic completion of $F$;
- $O_v = \texttt{Formalism.UG.Ov}(F,v)$, the subring of $v$-adic integers;
- $q_v = \texttt{Formalism.UG.qV}(F,v)$, the absolute norm of the ideal `v.asIdeal`.

Also write $GL_n(F_v)$ for the general linear group of invertible $n\times n$ matrices over $F_v$, and $GL_n(O_v)$ for the subgroup `GLint (Fin n) (Ov F v)` of integral matrices. The reference definitions `Hecke`, `conv`, `hAct`, `Tj`, and `GLint` are used below with their reference meanings.

For D1–D8, the ambient $F$ and $v$ are explicit parameters of the declaration. For D5–D8, the natural number $n$ is an implicit parameter. For D9–D14, the declarations are closed propositions of type `Prop` with no ambient parameters; each quantifies over its own $F$ and $v$ internally. All type parameters appearing below are in the lowest universe Type.

## D1. `Formalism.UG.Ov`

This is an abbreviation. Its explicit parameters are $F$, with field and number-field assumptions, and $v$, a height-one spectrum of $\mathcal O_F$. It defines a subring of $F_v$, namely the subring obtained from the adic completion integers `v.adicCompletionIntegers F` by taking its underlying subring. Thus $O_v \le F_v$ is the ring of $v$-adic integers in the completion.

## D2. `Formalism.UG.qV`

This definition has the same explicit parameters $F$ and $v$, with the same field and number-field assumptions on $F$. It defines a natural number:

$$
q_v = \operatorname{Ideal.absNorm}(v.asIdeal),
$$

the absolute norm of the ideal `v.asIdeal`.

## D3. `Formalism.UG.IsUnifV`

This definition has explicit parameters $F$, $v$, and an element $\varpi \in F_v$. It defines a proposition $\operatorname{IsUnifV}(\varpi)$: the valuation of $\varpi$ under `Valued.v` is equal to the element of $\operatorname{WithZero}(\operatorname{Multiplicative}\mathbb Z)$ corresponding to $-1$. Equivalently, in the multiplicative notation for the valuation, $\varpi$ has valuation the multiplicative version of $-1$.

## D4. `Formalism.UG.ordV`

This definition has explicit parameters $F$, $v$, and $x \in F_v$. It defines an integer $\operatorname{ordV}(x)$. If `Valued.v x = 0`, then $\operatorname{ordV}(x)=0$. Otherwise, remove the `WithZero` zero from `Valued.v x`, convert the resulting multiplicative integer to an additive integer, and take the negative:

$$
\operatorname{ordV}(x)
=
-\operatorname{Multiplicative.toAdd}\bigl(\operatorname{WithZero.unzero}(\operatorname{Valued.v}(x))\bigr).
$$

The branch condition uses the proof that `Valued.v x` is nonzero.

## D5. `Formalism.UG.diagPow`

This definition has explicit parameters $F$, $v$, an element $\varpi \in F_v$, and a function $a:\operatorname{Fin}n\to\mathbb Z$. The natural number $n$ is an implicit parameter. It defines the $n\times n$ matrix over $F_v$

$$
\operatorname{diagPow}(\varpi,a)
=
\operatorname{diag}(\varpi^{a_0},\ldots,\varpi^{a_{n-1}}),
$$

i.e. the diagonal matrix whose $i$-th diagonal entry is $\varpi^{a_i}$. The exponent is an integer power.

## D6. `Formalism.UG.IsUpperB`

This definition has explicit parameters $F$, $v$, and an invertible matrix $b\in GL_n(F_v)$. The natural number $n$ is implicit. It defines the proposition $\operatorname{IsUpperB}(b)$: for all indices $i,j\in\operatorname{Fin}n$, if $j<i$, then the $(i,j)$-entry of the underlying matrix of $b$ is zero. Thus $b$ is upper triangular in the sense that all entries strictly below the diagonal vanish.

## D7. `Formalism.UG.chiDelta`

This definition has explicit parameters $F$, $v$, a complex vector $\alpha:\operatorname{Fin}n\to\mathbb C$, and an invertible matrix $b\in GL_n(F_v)$. The natural number $n$ is implicit. For each $i\in\operatorname{Fin}n$, let

$$
d_i=\operatorname{ordV}\bigl((b)_{ii}\bigr),
$$

where $(b)_{ii}$ is the $i$-th diagonal entry of the underlying matrix of $b$. Then

$$
\chi_\Delta(\alpha,b)
=
\prod_{i\in\operatorname{Fin}n}
\left(
\alpha_i^{d_i}
\cdot
q_v^{\, -d_i\cdot \frac{n-1-2i}{2}}
\right).
$$

Here $\alpha_i^{d_i}$ is an integer power in $\mathbb C$, while the power of $q_v$ is a complex power: $q_v$ is cast to $\mathbb C$, and $n$ and $i$ are cast to $\mathbb C$ in the exponent.

## D8. `Formalism.UG.IsSpherical`

This definition has explicit parameters $F$, $v$, a complex vector $\alpha:\operatorname{Fin}n\to\mathbb C$, and a function $\varphi:GL_n(F_v)\to\mathbb C$. The natural number $n$ is implicit. It defines the proposition $\operatorname{IsSpherical}(\alpha,\varphi)$: for all $b,g,k\in GL_n(F_v)$, if $b$ is upper triangular (`IsUpperB b`) and $k$ belongs to the integral subgroup $GL_n(O_v)$, then

$$
\varphi(bgk)=\chi_\Delta(\alpha,b)\,\varphi(g).
$$

Thus $\varphi$ is left quasi-invariant under upper triangular matrices with character $\chi_\Delta(\alpha,\cdot)$ and right invariant under the integral subgroup.

## D9. `Formalism.UG.CartanDecomp`

This is a closed proposition with no parameters. It states:

For every field $F$ in Type with a number-field structure, every height-one spectrum $v$ of $\mathcal O_F$, every $n\in\mathbb N$, and every $\varpi\in F_v$, if $\varpi\in O_v$ and $\operatorname{IsUnifV}(\varpi)$, then for every $g\in GL_n(F_v)$ there exist:
- an antitone function $a:\operatorname{Fin}n\to\mathbb Z$;
- matrices $k_1,k_2\in GL_n(O_v)$ (i.e. in `GLint (Fin n) (Ov F v)`),

such that, as matrices over $F_v$,

$$
g = k_1\,\operatorname{diagPow}(\varpi,a)\,k_2.
$$

Here “antitone” means nonincreasing on $\operatorname{Fin}n$.

## D10. `Formalism.UG.CartanUnique`

This is a closed proposition with no parameters. It states:

For every field $F$ in Type with a number-field structure, every height-one spectrum $v$ of $\mathcal O_F$, every $n\in\mathbb N$, and every $\varpi\in F_v$, if $\varpi\in O_v$ and $\operatorname{IsUnifV}(\varpi)$, then for all antitone functions $a,a':\operatorname{Fin}n\to\mathbb Z$, and all $k_1,k_2\in GL_n(O_v)$, if

$$
k_1\,\operatorname{diagPow}(\varpi,a)\,k_2
=
\operatorname{diagPow}(\varpi,a')
$$

as matrices over $F_v$, then $a=a'$. Notice that the right-hand side is the pure diagonal matrix for $a'$, with no further integral factors.

## D11. `Formalism.UG.HeckeCommGL`

This is a closed proposition with no parameters. It states:

For every field $F$ in Type with a number-field structure, every height-one spectrum $v$ of $\mathcal O_F$, every $n\in\mathbb N$, and every commutative ring $k$ in Type, for all functions $f_1,f_2$ belonging to the reference-defined Hecke submodule

$$
\operatorname{Hecke}\bigl(k, GL_n(O_v)\bigr),
$$

one has

$$
\operatorname{conv}_{GL_n(O_v)}(f_1,f_2)
=
\operatorname{conv}_{GL_n(O_v)}(f_2,f_1)
$$

as functions $GL_n(F_v)\to k$. Here `conv` is the reference-defined convolution with respect to the subgroup $GL_n(O_v)$.

## D12. `Formalism.UG.SphericalExists`

This is a closed proposition with no parameters. It states:

For every field $F$ in Type with a number-field structure, every height-one spectrum $v$ of $\mathcal O_F$, every $n\in\mathbb N$, and every $\alpha:\operatorname{Fin}n\to\mathbb C$, if $\alpha_i\neq 0$ for every $i$, then there exists a function

$$
\varphi:GL_n(F_v)\to\mathbb C
$$

such that:
1. $\varphi$ is spherical for $\alpha$, i.e. $\operatorname{IsSpherical}(\alpha,\varphi)$;
2. $\varphi(1)=1$, where $1$ on the left is the identity matrix and $1$ on the right is the complex number one;
3. for every $\psi:GL_n(F_v)\to\mathbb C$, if $\psi$ is spherical for $\alpha$, then

$$
\psi(g)=\psi(1)\,\varphi(g)
$$

for all $g\in GL_n(F_v)$. Equivalently, $\psi=\psi(1)\cdot\varphi$ as functions.

## D13. `Formalism.UG.SatakeTj`

This is a closed proposition with no parameters. It states:

For every field $F$ in Type with a number-field structure, every height-one spectrum $v$ of $\mathcal O_F$, every $n\in\mathbb N$, and every $\varpi\in F_v$, if $\varpi\in O_v$ and $\operatorname{IsUnifV}(\varpi)$, then for every $\alpha:\operatorname{Fin}n\to\mathbb C$ with $\alpha_i\neq 0$ for all $i$, for every spherical function $\varphi:GL_n(F_v)\to\mathbb C$ for $\alpha$, and for every $j\in\mathbb N$ with $j\le n$,

$$
\operatorname{hAct}_{GL_n(O_v)}
\bigl(T_j^{\mathbb C,n,O_v,\varpi},\varphi\bigr)
=
\left(
q_v^{\,j(n-j)/2}
\cdot
e_j(\alpha)
\right)\cdot \varphi,
$$

where:
- $T_j^{\mathbb C,n,O_v,\varpi}$ is the reference-defined `Tj` with coefficient ring $\mathbb C$, degree $n$, subring $O_v$, uniformizer $\varpi$, and index $j$;
- `hAct` is the reference-defined Hecke action;
- $q_v$ is cast to $\mathbb C$, and the exponent $j(n-j)/2$ is a complex exponent with $j,n$ cast to $\mathbb C$;
- $e_j(\alpha)$ is the $j$-th elementary symmetric function of the multiset of all values $\alpha_i$, i.e. $\operatorname{Multiset.esymm}$ applied to the multiset $\alpha(\operatorname{Fin}n)$ at index $j$;
- scalar multiplication is pointwise on complex-valued functions.

## D14. `Formalism.UG.TjCosets`

This is a closed proposition with no parameters. It states:

For every field $F$ in Type with a number-field structure, every height-one spectrum $v$ of $\mathcal O_F$, every $n\in\mathbb N$, and every $\varpi\in F_v$, if $\varpi\in O_v$ and $\operatorname{IsUnifV}(\varpi)$, then for every $j\in\mathbb N$ with $j\le n$, let

$$
S=
\left\{
x\in GL_n(F_v)/GL_n(O_v)
\;\middle|\;
T_j^{\mathbb Z,n,O_v,\varpi}(x.\mathrm{out})\neq 0
\right\},
$$

where $x.\mathrm{out}$ is a chosen representative of the quotient class $x$, and $T_j^{\mathbb Z,n,O_v,\varpi}$ is the reference-defined integer-valued `Tj`. Then, in $\mathbb Z$,

$$
|S|\cdot
\prod_{i=0}^{j-1}\bigl(q_v^{i+1}-1\bigr)
=
\prod_{i=0}^{j-1}\bigl(q_v^{n-i}-1\bigr),
$$

where $|S|$ is the natural cardinality of the set $S$, cast to $\mathbb Z$, and $q_v$ is viewed as an integer. The products are over $i\in\operatorname{Finset.range}j$, i.e. $i=0,\ldots,j-1$.
