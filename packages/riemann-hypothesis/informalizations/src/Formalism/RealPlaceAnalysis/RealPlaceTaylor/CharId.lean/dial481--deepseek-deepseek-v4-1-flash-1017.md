---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CharId.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(V\) be a complex vector space and let \(n\ge 0\). Write \(J_n=\{0,\ldots,n-1\}\), and for \(t\in J_n\) also write \(t\) for its natural-number value. All sums are over \(J_n\) unless indicated otherwise, and \(\delta_{ab}\) is the Kronecker delta.

The main result is the **characteristic identity**: for a matrix \(E=(E_{ab})_{a,b\in J_n}\) of complex-linear endomorphisms of \(V\) satisfying a bracket relation, and for a highest-weight vector \(v\) with weights \(\nu=(\nu_s)_{s\in J_n}\) (defined in Section 4), the polynomial
\[
\Phi(X)=\prod_{s\in J_n}\bigl(X-\eta_s\bigr)=\sum_{i=0}^{n}\phi_i X^i,
\qquad
\eta_s=\nu_s+(n-1-s),
\]
evaluated via the iterated coefficients \(E^{(i)}_{ab}\) (i.e., each entry operator \(P_{ab}=\sum_{i=0}^{n}\phi_i E^{(i)}_{ab}\) of \(\Phi(M)\), where \(M\) and \(E^{(i)}_{ab}\) are defined in Section 1) annihilates the cyclic submodule \(\mathrm{cyc}(E,v)\), defined as the smallest \(\mathbb C\)-submodule of \(V\) containing \(v\) and stable under every \(E_{ab}\). The proof reduces the statement to a finite tail filtration \(F_j\), proves an annihilation lemma on \(F_j\) by induction, and then uses a commutator identity for the coefficient endomorphisms \(P_{ab}\).

## 1. The matrix operator and its powers

For \(E=(E_{ab})_{a,b\in J_n}\), define a complex-linear endomorphism \(M\) of \(V^n\) by
\[
(M y)_a=\sum_{b\in J_n} E_{ab}(y_b),
\qquad y\in V^n,\ a\in J_n.
\]
This is the matrix operator of \(E\).

Define iterated coefficients \(E^{(k)}_{ab}\) by
\[
E^{(0)}_{ab}=\delta_{ab}\,\mathrm{id}_V,
\qquad
E^{(k+1)}_{ab}(w)=\sum_{c\in J_n} E^{(k)}_{ac}\bigl(E_{cb}(w)\bigr).
\]
Then \(M^k\) is represented by these iterated coefficients:
\[
(M^k y)_a=\sum_{b\in J_n} E^{(k)}_{ab}(y_b).
\]
This follows by induction on \(k\): the case \(k=0\) is the Kronecker-delta definition, and the successor step uses linearity and interchanges the two finite sums.

For \(c,d\in J_n\), define the twisted action \(\Theta_{cd}\) on \(V^n\) by
\[
(\Theta_{cd}y)_x
=
E_{cd}(y_x)-\delta_{xd}\,y_c,
\qquad x\in J_n.
\]
Thus \(\Theta_{cd}\) applies \(E_{cd}\) coordinatewise and then subtracts, in coordinate \(d\), the vector \(y_c\). It is complex-linear.

## 2. The bracket relation and commutation

We say that \(E\) satisfies the **bracket relation** if
\[
E_{ab}E_{cd}-E_{cd}E_{ab}
=
\delta_{bc}E_{ad}-\delta_{da}E_{cb}
\]
for all \(a,b,c,d\in J_n\).

Assume \(E\) satisfies the bracket relation. Then every twisted action commutes with the matrix operator:
\[
\Theta_{cd}M=M\Theta_{cd}
\qquad\text{for all }c,d\in J_n.
\]
Indeed, comparing the two sides in coordinate \(x\) and applying the bracket relation to move \(E_{cd}\) past \(E_{xb}\) produces the two delta terms
\[
\delta_{dx}E_{cb}-\delta_{bc}E_{xd},
\]
which exactly account for the subtraction in the definition of \(\Theta_{cd}\). This is the only place where the bracket relation is used in this commutation statement.

Consequently, if \(q\in\mathbb C[X]\), then every twisted action commutes with the polynomial evaluation \(q(M)\):
\[
\Theta_{cd}\,q(M)=q(M)\,\Theta_{cd}.
\]
This follows because \(M\) commutes with \(\Theta_{cd}\), hence so do all powers of \(M\), and then linear combinations.

## 3. The tail filtration \(F_j\)

For \(t\in J_n\) and \(v\in V\), let \(\iota_t(v)\in V^n\) be the vector with \(v\) in coordinate \(t\) and \(0\) elsewhere. For any family of endomorphisms \(f_c\) of \(V\),
\[
\sum_{c\in J_n} f_c\bigl((\iota_b(v))_c\bigr)=f_b(v).
\]
Indeed, only the summand \(c=b\) is nonzero.

For \(j\ge 0\), define \(F_j\subseteq V^n\) to be the intersection of all complex submodules \(W\subseteq V^n\) such that:

1. \(\iota_t(v)\in W\) whenever \(t\in J_n\) and \(j\le t\);
2. \(\Theta_{cd}W\subseteq W\) for all \(c,d\in J_n\).

Thus \(F_j\) is the smallest complex submodule of \(V^n\) containing the generators \(\iota_t(v)\) with \(t\ge j\) and stable under all twisted actions. Two immediate consequences are:

- If \(j\le t\), then \(\iota_t(v)\in F_j\).
- If \(y\in F_j\), then \(\Theta_{cd}y\in F_j\) for all \(c,d\).

Assume the bracket relation. Let \(q\in\mathbb C[X]\). If
\[
q(M)\iota_t(v)=0
\qquad\text{for every }t\in J_n\text{ with }j\le t,
\]
then
\[
q(M)y=0
\qquad\text{for every }y\in F_j.
\]
Indeed, the kernel of \(q(M)\) is a complex submodule containing all the generators \(\iota_t(v)\) with \(t\ge j\). Since every twisted action commutes with \(q(M)\), this kernel is stable under all \(\Theta_{cd}\). By the minimality of \(F_j\), it contains \(F_j\). The bracket relation is used through the commutation of \(\Theta_{cd}\) with \(q(M)\).

We also record the elementary cardinality identity
\[
\#\{a\in J_n:t<a\}=n-1-t,
\qquad t\in J_n,
\]
equivalently, as a complex number,
\[
\#\{a\in J_n:t<a\}=n-1-t.
\]
This is just the count of indices greater than \(t\) in \(\{0,\ldots,n-1\}\).

## 4. Highest-weight vectors and annihilation

A vector \(v\in V\) is called a **highest-weight vector** with weights \(\nu=(\nu_a)_{a\in J_n}\) if
\[
E_{aa}v=\nu_a v\quad\text{for all }a\in J_n,
\qquad
E_{ab}v=0\quad\text{whenever }a<b.
\]
Set
\[
\eta_t=\nu_t+(n-1-t).
\]

Assume \(v\) is highest-weight. Then for every \(t\in J_n\),
\[
(M-\eta_t I)(\iota_t(v))
=
\sum_{a>t}\Theta_{at}(\iota_a(v)).
\]
This is checked coordinatewise. If \(x<t\), both sides vanish because \(E_{xt}v=0\) by the highest-weight condition. If \(x=t\), the left side is
\[
E_{tt}v-\eta_t v=\nu_t v-\bigl(\nu_t+n-1-t\bigr)v=-(n-1-t)v,
\]
while the right side is \(-\#\{a>t\}v\), which equals the same thing by the cardinality identity. If \(x>t\), the left side is \(E_{xt}v\), and the right side has the single contributing term \(E_{xt}v\). Thus the highest-weight condition is used for the vanishing above the diagonal and for the diagonal action; the cardinality identity is used at the diagonal coordinate.

Now assume both the bracket relation and the highest-weight condition. Let \(k,j\ge 0\) with
\[
n\le j+k.
\]
Let \(q\in\mathbb C[X]\) be divisible by
\[
\prod_{\substack{s\in J_n\\ s\ge j}}\bigl(X-\eta_s\bigr).
\]
Then
\[
q(M)y=0
\qquad\text{for every }y\in F_j.
\]
This is proved by induction on \(k\). For \(k=0\), the inequality \(n\le j\) means that there are no indices \(t\in J_n\) with \(t\ge j\). Hence the generator hypothesis in the kernel criterion is vacuous, and \(q(M)\) kills \(F_j\). For the successor step, fix \(t\in J_n\) with \(t\ge j\). The divisibility of \(q\) by the product over \(s\ge j\) allows us to write
\[
q=r\,(X-\eta_t)
\]
for some polynomial \(r\) still divisible by the product over \(s\ge t+1\). By the single-generator identity,
\[
(M-\eta_t I)(\iota_t(v))
=
\sum_{a>t}\Theta_{at}(\iota_a(v)).
\]
For \(a>t\), we have \(a\ge t+1\), so \(\iota_a(v)\in F_{t+1}\); stability of \(F_{t+1}\) under twisted actions gives
\[
\Theta_{at}(\iota_a(v))\in F_{t+1}.
\]
The induction hypothesis applies with \(j'=t+1\) and the same \(k\), because
\[
n\le j+k+1\le t+k+1.
\]
Hence \(r(M)\) kills each \(\Theta_{at}(\iota_a(v))\), so \(q(M)\iota_t(v)=0\). Since this holds for every \(t\ge j\), the kernel criterion gives \(q(M)y=0\) for all \(y\in F_j\). The bracket relation is used in the kernel criterion; the highest-weight condition is used in the single-generator identity; divisibility and \(n\le j+k\) are used to make the induction applicable.

## 5. The endomorphisms \(P_{ab}\)

Let
\[
\Phi(X)=\prod_{s\in J_n}(X-\eta_s)=\sum_{i=0}^{n}\phi_i X^i.
\]
For \(a,b\in J_n\), define the complex-linear endomorphism \(P_{ab}\) of \(V\) by
\[
P_{ab}=\sum_{i=0}^{n}\phi_i E^{(i)}_{ab}.
\]
Thus
\[
P_{ab}(x)=\sum_{i=0}^{n}\phi_i E^{(i)}_{ab}(x),
\qquad x\in V.
\]

Assume the bracket relation. Then for all \(a,b,c,d\in J_n\),
\[
E_{cd}P_{ab}-P_{ab}E_{cd}
=
\delta_{da}P_{cb}-\delta_{bc}P_{ad}.
\]
Indeed, the bracket relation gives, by induction on \(i\),
\[
E_{cd}E^{(i)}_{ab}-E^{(i)}_{ab}E_{cd}
=
\delta_{da}E^{(i)}_{cb}-\delta_{bc}E^{(i)}_{ad}.
\]
Multiplying by \(\phi_i\) and summing over \(i\) gives the displayed commutator identity.

## 6. The characteristic identity

Assume the bracket relation and that \(v\) is a highest-weight vector with weights \(\nu\). Let
\[
\Phi(X)=\prod_{s\in J_n}(X-\eta_s)=\sum_{i=0}^{n}\phi_i X^i.
\]
Then for every \(x\in \mathrm{cyc}(E,v)\) and all \(a,b\in J_n\),
\[
\sum_{i=0}^{n}\phi_i E^{(i)}_{ab}(x)=0.
\]
Equivalently,
\[
P_{ab}(x)=0
\qquad\text{for all }a,b\in J_n.
\]

The proof is as follows. First apply the annihilation lemma with \(j=0\), \(k=n\), and \(q=\Phi\). Since \(n\le 0+n\) and \(\Phi\) is divisible by the full product over \(s\ge 0\), we get
\[
\Phi(M)\iota_b(v)=0.
\]
Evaluating at coordinate \(a\), using the formula for powers of \(M\) and the single-vector identity, gives
\[
\sum_{i=0}^{n}\phi_i E^{(i)}_{ab}(v)=0.
\]
Thus \(P_{ab}(v)=0\) for all \(a,b\).

Now let
\[
W=\bigcap_{a,b\in J_n}\ker P_{ab}\subseteq V.
\]
We have just shown that \(v\in W\). We claim that \(W\) is stable under every \(E_{cd}\). Let \(y\in W\). Then \(P_{ab}(y)=0\) for all \(a,b\). Using the commutator identity,
\[
E_{cd}P_{ab}(y)-P_{ab}E_{cd}(y)
=
\delta_{da}P_{cb}(y)-\delta_{bc}P_{ad}(y).
\]
The left-hand first term is \(0\), and the right-hand side is \(0\) because \(y\in W\). Hence \(P_{ab}(E_{cd}y)=0\) for all \(a,b\), so \(E_{cd}y\in W\). Therefore \(W\) contains \(v\) and is stable under all \(E_{cd}\). By the definition of \(\mathrm{cyc}(E,v)\) as the smallest such submodule, \(\mathrm{cyc}(E,v)\subseteq W\). Hence every \(x\in \mathrm{cyc}(E,v)\) lies in \(W\), which means \(P_{ab}(x)=0\) for all \(a,b\). This is exactly the displayed characteristic identity.

This completes the proof of the main theorem.
