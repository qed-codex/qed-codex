---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/RealCyclotomicTwoPower.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(\Omega\) be a fixed algebraic closure of \(\mathbb Q\). The module works with intermediate fields \(\mathbb Q\subseteq \mathcal K\subseteq \Omega\) and constructs the compositum
\[
E_{e,q,d}=B_{q,d}R_e,
\]
where \(B_{q,d}=\mathbb Q(\sqrt{-q},\sqrt{-d})\) is a biquadratic field and \(R_e\) is the maximal real subfield of the \(2^{e+2}\)-th cyclotomic field. The central object is the candidate conductor
\[
N_{e,q,d}=2^{e+2}qd
\]
and an Artin-type symbol from units modulo \(N_{e,q,d}\) to
\[
G_e=(\mathbb Z^\times)^2\times H_e,\qquad
H_e=(\mathbb Z/2^{e+2}\mathbb Z)^\times/\{\pm1\}.
\]
The unconditional results are the restriction formula and the three divisibility facts \(q\mid N_{e,q,d}\), \(d\mid N_{e,q,d}\), and \(2^{e+2}\mid N_{e,q,d}\). The module then states two properties, one describing \(N_{e,q,d}\) as a cyclotomic conductor of \(E_{e,q,d}\), and one asserting compatibility of the Artin symbol with the Galois action on \(E_{e,q,d}\).

## Fields and roots of unity

For an integer \(m\), let
\[
S_m=\{z\in\Omega:z^2=m\}.
\]
The field generated over \(\mathbb Q\) by these square roots is denoted \(\mathbb Q(\sqrt m)=\mathbb Q(S_m)\). For a natural number \(N\), let
\[
\mu_N=\{z\in\Omega:z^N=1\}
\]
be the group of \(N\)-th roots of unity. The cyclotomic field is
\[
C_N=\mathbb Q(\mu_N),
\]
and its maximal real subfield is
\[
C_N^+=\mathbb Q\bigl(\{\zeta+\zeta^{-1}:\zeta\in\mu_N\}\bigr).
\]

The module uses these constructions to define the following fields:

- \(K_d=\mathbb Q(\sqrt{-d})\) for a natural number \(d\).
- \(B_{q,d}=\mathbb Q(\sqrt{-q},\sqrt{-d})\), the compositum of \(K_q\) and \(K_d\).
- \(R_e=C^+_{2^{e+2}}\), the real \(2^{e+2}\)-th cyclotomic field.
- \(E_{e,q,d}=B_{q,d}R_e\).
- \(F_{e,q,d}=\mathbb Q(\sqrt{qd})R_e\).
- \(L_{e,q,d}=B_{q,d}C_{2^{e+2}}\), the compositum of the biquadratic field with the full \(2^{e+2}\)-th cyclotomic field.

Thus \(E_{e,q,d}\) is the compositum of two imaginary quadratic fields and the real \(2\)-power cyclotomic field, while \(L_{e,q,d}\) is the corresponding compositum with the full cyclotomic field.

## Galois fixing subgroups and restriction

For an intermediate field \(\mathcal K\subseteq\Omega\), let
\[
\operatorname{Gal}(\Omega/\mathcal K)
\]
be the subgroup of \(\operatorname{Aut}(\Omega/\mathbb Q)\) consisting of automorphisms fixing \(\mathcal K\) pointwise. This is the fixing subgroup associated to \(\mathcal K\).

If \(\sigma\in\operatorname{Aut}(\Omega/\mathbb Q)\), its restriction to \(\mathcal K\) is the \(\mathbb Q\)-algebra homomorphism
\[
\rho_{\mathcal K}(\sigma):\mathcal K\longrightarrow\Omega,
\qquad
\rho_{\mathcal K}(\sigma)(x)=\sigma(x).
\]
The restriction formula is exactly this evaluation rule: for every \(x\in\mathcal K\),
\[
\rho_{\mathcal K}(\sigma)(x)=\sigma(x),
\]
which is immediate from the definition of restriction.

## The group action property

Let
\[
H_e=(\mathbb Z/2^{e+2}\mathbb Z)^\times/\{\pm1\}
\]
and let \(h_e\) denote the quotient map from units modulo \(2^{e+2}\) to \(H_e\). Set
\[
G_e=(\mathbb Z^\times)^2\times H_e.
\]
The first two factors are the sign characters attached to the two quadratic fields \(\mathbb Q(\sqrt{-q})\) and \(\mathbb Q(\sqrt{-d})\); the third factor records the action on the real \(2\)-power cyclotomic part, modulo the sign ambiguity coming from \(\zeta\mapsto\zeta^{-1}\).

For a \(\mathbb Q\)-algebra homomorphism
\[
\phi:E_{e,q,d}\longrightarrow\Omega
\]
and an element
\[
g=(a,b,\bar v)\in G_e,
\]
the property \(\operatorname{ActsAs}(e,q,d,\phi,g)\) means the following three conditions hold:

1. For every \(x\in E_{e,q,d}\) whose underlying element of \(\Omega\) lies in \(S_{-q}\), i.e. \(x^2=-q\), one has
   \[
   \phi(x)=a x.
   \]
2. For every \(x\in E_{e,q,d}\) whose underlying element of \(\Omega\) lies in \(S_{-d}\), i.e. \(x^2=-d\), one has
   \[
   \phi(x)=b x.
   \]
3. There exists a unit \(v\in(\mathbb Z/2^{e+2}\mathbb Z)^\times\) lifting \(\bar v\in H_e\), i.e. \(h_e(v)=\bar v\), such that for every \(x\in E_{e,q,d}\) and every \(z\in\mu_{2^{e+2}}\), if
   \[
   x=z+z^{-1},
   \]
   then
   \[
   \phi(x)=z^{v}+z^{-v}.
   \]
   Here \(a,b\in\mathbb Z^\times=\{\pm1\}\) are identified with scalars in \(\Omega\). The third condition is well posed because replacing \(v\) by \(-v\) does not change \(z^v+z^{-v}\).

## The conductor condition

Define the candidate modulus
\[
N_{e,q,d}=2^{e+2}qd.
\]
For an intermediate field \(\mathcal K\) and a natural number \(N\), the cyclotomic conductor condition \(\operatorname{IsCond}(\mathcal K,N)\) is:
\[
\mathcal K\subseteq C_N
\]
and, for every positive integer \(M\),
\[
\mathcal K\subseteq C_M\quad\Longrightarrow\quad N\mid M.
\]
For positive \(N\), this says that \(N\) is the conductor of \(\mathcal K\) in the cyclotomic tower: \(N\) is a cyclotomic order for \(\mathcal K\), and it divides every other positive cyclotomic order for \(\mathcal K\).

The candidate modulus satisfies the three elementary divisibility facts used below.

**Lemma.** For all natural numbers \(e,q,d\),
\[
q\mid N_{e,q,d}.
\]
Indeed, \(N_{e,q,d}=2^{e+2}qd\) contains \(q\) as a factor.

**Lemma.** For all natural numbers \(e,q,d\),
\[
d\mid N_{e,q,d}.
\]
Indeed, \(N_{e,q,d}=2^{e+2}qd\) contains \(d\) as a factor.

**Lemma.** For all natural numbers \(e,q,d\),
\[
2^{e+2}\mid N_{e,q,d}.
\]
Indeed, \(N_{e,q,d}=2^{e+2}qd\) contains \(2^{e+2}\) as a factor.

## Square signs and the Artin symbol

For a natural number \(p\) and a unit \(r\in(\mathbb Z/p\mathbb Z)^\times\), define the square sign
\[
\varepsilon_p(r)=
\begin{cases}
+1,& r \text{ is a square in } \mathbb Z/p\mathbb Z,\\
-1,& r \text{ is not a square in } \mathbb Z/p\mathbb Z.
\end{cases}
\]
This is the quadratic character sign of the unit \(r\).

Now let \(T\) be a natural number satisfying
\[
q\mid T,\qquad d\mid T,\qquad 2^{e+2}\mid T.
\]
Given a unit \(w\in(\mathbb Z/T\mathbb Z)^\times\), reduce it to units \(w_q\bmod q\), \(w_d\bmod d\), and \(w_2\bmod 2^{e+2}\). The general Artin symbol is
\[
\alpha_{e,T}(w)=
\bigl(\varepsilon_q(w_q),\ \varepsilon_d(w_d),\ h_e(w_2)\bigr)
\in G_e.
\]
The three divisibility hypotheses are used precisely to make the reductions of \(w\) to the moduli \(q\), \(d\), and \(2^{e+2}\) well defined.

For the particular modulus \(N_{e,q,d}\), the three divisibility lemmas above give
\[
q\mid N_{e,q,d},\qquad
d\mid N_{e,q,d},\qquad
2^{e+2}\mid N_{e,q,d}.
\]
Thus the specialized Artin symbol is
\[
\alpha_{e,q,d}(u)=\alpha_{e,N_{e,q,d}}(u)\in G_e
\]
for every unit \(u\in(\mathbb Z/N_{e,q,d}\mathbb Z)^\times\).

## Conductor and Artin compatibility properties

The module defines two propositions.

First,
\[
\operatorname{CondEQ}(e,q,d)
\]
is the assertion that the field \(E_{e,q,d}\) satisfies the cyclotomic conductor condition with respect to \(N_{e,q,d}\):
\[
\operatorname{IsCond}(E_{e,q,d},N_{e,q,d}).
\]
Equivalently, \(E_{e,q,d}\subseteq C_{N_{e,q,d}}\), and \(N_{e,q,d}\) divides every positive cyclotomic order \(M\) for which \(E_{e,q,d}\subseteq C_M\).

Second,
\[
\operatorname{ArtinEQ}(e,q,d)
\]
is the following compatibility statement. For every automorphism
\[
\sigma\in\operatorname{Aut}(\Omega/\mathbb Q)
\]
and every unit
\[
u\in(\mathbb Z/N_{e,q,d}\mathbb Z)^\times,
\]
if \(\sigma\) acts on all \(N_{e,q,d}\)-th roots of unity by the exponent \(u\), i.e.
\[
\sigma(z)=z^u
\qquad
\text{for all } z\in\mu_{N_{e,q,d}},
\]
then the restricted map
\[
\rho_{E_{e,q,d}}(\sigma):E_{e,q,d}\longrightarrow\Omega
\]
satisfies
\[
\operatorname{ActsAs}\bigl(e,q,d,\rho_{E_{e,q,d}}(\sigma),\alpha_{e,q,d}(u)\bigr).
\]
In words, whenever \(\sigma\) realizes the cyclotomic Artin symbol \(u\) on the \(N_{e,q,d}\)-th roots of unity, its restriction to \(E_{e,q,d}\) acts by the prescribed sign characters on the two quadratic generators and by the corresponding \(2\)-power cyclotomic action modulo \(\pm1\).

The module states these two properties but does not assert either as a theorem. Its proved results are the restriction formula and the three divisibility lemmas for the candidate modulus.
