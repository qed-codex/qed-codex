---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/GeneratorPowUpperVanishHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** This note proves three purely algebraic facts for a matrix \(M=(M_{ab})_{a,b\in I}\) over a possibly noncommutative ring \(A\) whose entries satisfy the matrix-unit commutation relation. The central result is a commutator formula for every power \(M^{(k)}\) against an entry \(M_{cd}\). From it, summing diagonal entries gives centrality of the trace of each power. Finally, over a complex vector space, if a matrix of endomorphisms has a vector on which diagonal entries act by weights and entries above the diagonal annihilate that vector, then every entry above the diagonal of every power annihilates the vector. The main tool is the power covariance formula, proved by induction from the defining commutation relation; trace centrality follows by summation, and upper vanishing follows by a second induction using covariance.

Let \(I\) be a finite ordered set of indices, and let \(\delta_{xy}\) denote \(1\) if \(x=y\) and \(0\) otherwise. Let \(A\) be a ring with identity \(1_A\), not assumed commutative. For a matrix \(M=(M_{ab})_{a,b\in I}\) with entries in \(A\), define the \(k\)-th power \(M^{(k)}\) by
\[
M^{(0)}_{ab}=\delta_{ab}1_A,
\qquad
M^{(k+1)}_{ab}=\sum_{e\in I} M^{(k)}_{ae}M_{eb}.
\]
Thus \(M^{(1)}=M\), and the order of factors is the ring multiplication in \(A\). The trace of the \(k\)-th power is
\[
\tau_k(M)=\sum_{a\in I} M^{(k)}_{aa}\in A.
\]
Say that \(M\) satisfies the matrix-unit commutation relation if, for all \(a,b,c,d\in I\),
\[
M_{ab}M_{cd}-M_{cd}M_{ab}
=
\delta_{bc}M_{ad}-\delta_{da}M_{cb}.
\]

<!-- lean: Formalism.REAL.generatorPowCovariance_holds -->
**Theorem 1 (Power covariance).** Let \(A\) be a ring and let \(M=(M_{ab})_{a,b\in I}\) be a matrix over \(A\) satisfying the matrix-unit commutation relation. Then for every \(k\ge 0\) and all \(a,b,c,d\in I\),
\[
M_{cd}M^{(k)}_{ab}-M^{(k)}_{ab}M_{cd}
=
\delta_{da}M^{(k)}_{cb}-\delta_{bc}M^{(k)}_{ad}.
\]

*Proof.* Induct on \(k\). For \(k=0\), the left side is \(\delta_{ab}(M_{cd}-M_{cd})=0\). The right side is \(\delta_{da}\delta_{cb}-\delta_{bc}\delta_{ad}\), which also vanishes: it is nonzero only when simultaneously \(d=a\) and \(b=c\), in which case both terms are \(1\).

Assume the formula for \(k\). Using the recursion,
\[
M^{(k+1)}_{ab}=\sum_{e\in I}M^{(k)}_{ae}M_{eb},
\]
we need to sum over \(e\) the expression
\[
M_{cd}M^{(k)}_{ae}M_{eb}-M^{(k)}_{ae}M_{eb}M_{cd}.
\]
For each \(e\), insert the two commutators:
\[
M_{cd}M^{(k)}_{ae}M_{eb}-M^{(k)}_{ae}M_{eb}M_{cd}
=
\bigl(M_{cd}M^{(k)}_{ae}-M^{(k)}_{ae}M_{cd}\bigr)M_{eb}
+
M^{(k)}_{ae}\bigl(M_{cd}M_{eb}-M_{eb}M_{cd}\bigr).
\]
By the induction hypothesis, the first commutator is
\[
\delta_{da}M^{(k)}_{ce}-\delta_{ec}M^{(k)}_{ad}.
\]
By the matrix-unit commutation relation, the second commutator is
\[
\delta_{de}M_{cb}-\delta_{bc}M_{ed}.
\]
Summing over \(e\), the two middle terms cancel: the term with \(e=c\) contributes \(-M^{(k)}_{ad}M_{cb}\), and the term with \(e=d\) contributes \(+M^{(k)}_{ad}M_{cb}\). The remaining terms are
\[
\delta_{da}\sum_{e\in I}M^{(k)}_{ce}M_{eb}
-
\delta_{bc}\sum_{e\in I}M^{(k)}_{ae}M_{ed}
=
\delta_{da}M^{(k+1)}_{cb}
-
\delta_{bc}M^{(k+1)}_{ad}.
\]
This is the desired formula for \(k+1\). \(\square\)

<!-- lean: Formalism.REAL.generatorTraceCentral_holds -->
**Theorem 2 (Centrality of the trace of powers).** Let \(A\) be a ring and let \(M=(M_{ab})_{a,b\in I}\) satisfy the matrix-unit commutation relation. Then for every \(k\ge 0\) and all \(c,d\in I\),
\[
\tau_k(M)M_{cd}=M_{cd}\tau_k(M).
\]

*Proof.* Apply Theorem 1 with \(b=a\):
\[
M_{cd}M^{(k)}_{aa}-M^{(k)}_{aa}M_{cd}
=
\delta_{da}M^{(k)}_{ca}-\delta_{ac}M^{(k)}_{ad}.
\]
Equivalently,
\[
M^{(k)}_{aa}M_{cd}-M_{cd}M^{(k)}_{aa}
=
-\bigl(\delta_{da}M^{(k)}_{ca}-\delta_{ac}M^{(k)}_{ad}\bigr).
\]
Summing over \(a\in I\) gives
\[
\tau_k(M)M_{cd}-M_{cd}\tau_k(M)
=
-\sum_{a\in I}\bigl(\delta_{da}M^{(k)}_{ca}-\delta_{ac}M^{(k)}_{ad}\bigr).
\]
The first sum collapses to \(M^{(k)}_{cd}\), and the second also collapses to \(M^{(k)}_{cd}\). Hence the right side is zero, so \(\tau_k(M)\) commutes with \(M_{cd}\). \(\square\)

Now let \(V\) be a complex vector space, and let \(\mathrm{End}_{\mathbb C}(V)\) be the ring of complex-linear endomorphisms of \(V\). For \(S,R\in\mathrm{End}_{\mathbb C}(V)\), the product \(SR\) means \(S\circ R\), so \((SR)(w)=S(R(w))\). Let \(T=(T_{ab})_{a,b\in I}\) be a matrix of complex-linear endomorphisms satisfying the same matrix-unit commutation relation in the ring \(\mathrm{End}_{\mathbb C}(V)\). Let \(\lambda:I\to\mathbb C\) and \(w\in V\). Say that \(w\) is an upper-weight vector for \(T\) with weights \(\lambda\) if
\[
T_{aa}(w)=\lambda_a w\quad\text{for all }a\in I,
\qquad
T_{ab}(w)=0\quad\text{whenever }a<b.
\]
The powers \(T^{(k)}\) are defined by the same recursion as above, with multiplication in \(\mathrm{End}_{\mathbb C}(V)\); explicitly,
\[
T^{(k+1)}_{ab}(w)=\sum_{c\in I}T^{(k)}_{ac}\bigl(T_{cb}(w)\bigr).
\]

<!-- lean: Formalism.REAL.generatorPowUpperVanish_holds -->
**Theorem 3 (Upper vanishing of powers on an upper-weight vector).** Let \(V\) be a complex vector space, let \(T=(T_{ab})_{a,b\in I}\) be a matrix of complex-linear endomorphisms satisfying the matrix-unit commutation relation, let \(\lambda:I\to\mathbb C\), and let \(w\in V\). If \(w\) is an upper-weight vector for \(T\) with weights \(\lambda\), then for every \(k\ge 0\) and all \(a,b\in I\) with \(a<b\),
\[
T^{(k)}_{ab}(w)=0.
\]

*Proof.* Induct on \(k\). For \(k=0\), \(T^{(0)}_{ab}=\delta_{ab}\mathrm{id}_V\). Since \(a<b\), we have \(a\ne b\), so \(T^{(0)}_{ab}(w)=0\).

Assume the claim for \(k\). Fix \(a<b\). Using the recursion and the composition order,
\[
T^{(k+1)}_{ab}(w)
=
\sum_{c\in I}T^{(k)}_{ac}\bigl(T_{cb}(w)\bigr).
\]
We show that every summand is zero. There are three cases.

If \(c<b\), the upper-weight condition gives \(T_{cb}(w)=0\), so \(T^{(k)}_{ac}(T_{cb}(w))=0\).

If \(c=b\), then \(T_{bb}(w)=\lambda_b w\). By complex linearity,
\[
T^{(k)}_{ab}\bigl(T_{bb}(w)\bigr)
=
\lambda_b T^{(k)}_{ab}(w)
=
0
\]
by the induction hypothesis applied to \(a<b\).

If \(c>b\), then \(a<b<c\), so in particular \(a<c\). Apply Theorem 1 to the matrix \(T\) with indices \((a,c,c,b)\). Since \(a\ne b\) and \(\delta_{cc}=1\), we get
\[
T_{cb}T^{(k)}_{ac}-T^{(k)}_{ac}T_{cb}
=
\delta_{ba}T^{(k)}_{cc}-\delta_{cc}T^{(k)}_{ab}
=
-T^{(k)}_{ab}.
\]
Hence
\[
T^{(k)}_{ac}T_{cb}
=
T_{cb}T^{(k)}_{ac}+T^{(k)}_{ab}.
\]
Applying both sides to \(w\),
\[
T^{(k)}_{ac}\bigl(T_{cb}(w)\bigr)
=
T_{cb}\bigl(T^{(k)}_{ac}(w)\bigr)+T^{(k)}_{ab}(w).
\]
The induction hypothesis gives \(T^{(k)}_{ac}(w)=0\) because \(a<c\), and gives \(T^{(k)}_{ab}(w)=0\) because \(a<b\). Therefore the summand is zero.

All summands vanish, so \(T^{(k+1)}_{ab}(w)=0\). This completes the induction. \(\square\)
