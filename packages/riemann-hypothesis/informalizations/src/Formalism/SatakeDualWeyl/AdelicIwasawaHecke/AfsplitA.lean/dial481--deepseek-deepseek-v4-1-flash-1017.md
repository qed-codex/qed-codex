---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/AfsplitA.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(F\) be a number field, let \(\mathcal O_F\) be its ring of integers, and let \(\mathbb A_F\) be the finite adele ring of \(F\). For each height-one prime \(\mathfrak p\) of \(\mathcal O_F\), let \(F_{\mathfrak p}\) be the adic completion of \(F\) at \(\mathfrak p\), and let \(\mathcal O_{F,\mathfrak p}\subseteq F_{\mathfrak p}\) be the subring of integral elements in that completion. Thus \(\mathbb A_F\) is the restricted product of the local fields \(F_{\mathfrak p}\) with respect to the integral subrings \(\mathcal O_{F,\mathfrak p}\). For \(a\in \mathbb A_F\), write \(a_{\mathfrak p}\in F_{\mathfrak p}\) for its component at \(\mathfrak p\). The integral adele subring \(\mathbb A_F^{\mathrm{int}}\subseteq \mathbb A_F\) consists of those finite adeles all of whose local components are integral.

This module develops the elementary structure of finite adeles as a restricted product and constructs, for each height-one prime \(\mathfrak p\), the split map \(s_{\mathfrak p}:F_{\mathfrak p}\to \mathbb A_F\), which places a local element in the \(\mathfrak p\)-component and zero in every other component. The main results are that \(s_{\mathfrak p}\) is \(F\)-linear, has support exactly at \(\mathfrak p\), is multiplicative on its own local field, satisfies the projection formula \(s_{\mathfrak p}(a_{\mathfrak p})=s_{\mathfrak p}(1_{F_{\mathfrak p}})a\), and sends integral local elements into the integral adele subring.

<!-- lean: Formalism.UG.P.afsplit_add_apply -->
**Lemma 1 (Pointwise addition of finite adeles).** For \(a,b\in \mathbb A_F\) and every height-one prime \(\mathfrak p\) of \(\mathcal O_F\),
\[
(a+b)_{\mathfrak p}=a_{\mathfrak p}+b_{\mathfrak p}.
\]

Indeed, the finite adele ring is defined as a restricted subring of the product \(\prod_{\mathfrak p}F_{\mathfrak p}\), so addition is inherited componentwise.

<!-- lean: Formalism.UG.P.afsplit_mul_apply -->
**Lemma 2 (Pointwise multiplication of finite adeles).** For \(a,b\in \mathbb A_F\) and every height-one prime \(\mathfrak p\) of \(\mathcal O_F\),
\[
(ab)_{\mathfrak p}=a_{\mathfrak p}b_{\mathfrak p}.
\]

Multiplication is likewise inherited from the product of the local fields.

<!-- lean: Formalism.UG.P.afsplit_sub_apply -->
**Lemma 3 (Pointwise subtraction of finite adeles).** For \(a,b\in \mathbb A_F\) and every height-one prime \(\mathfrak p\) of \(\mathcal O_F\),
\[
(a-b)_{\mathfrak p}=a_{\mathfrak p}-b_{\mathfrak p}.
\]

This follows from the componentwise definition of subtraction in the product.

<!-- lean: Formalism.UG.P.afsplit_one_apply -->
**Lemma 4 (Unit component of the finite adele ring).** For every height-one prime \(\mathfrak p\) of \(\mathcal O_F\), the unit \(1_{\mathbb A_F}\) has component
\[
(1_{\mathbb A_F})_{\mathfrak p}=1_{F_{\mathfrak p}}.
\]

The identity of the restricted product is the tuple of local identities.

<!-- lean: Formalism.UG.P.afsplit_zero_apply -->
**Lemma 5 (Zero component of the finite adele ring).** For every height-one prime \(\mathfrak p\) of \(\mathcal O_F\), the zero adele has component
\[
(0_{\mathbb A_F})_{\mathfrak p}=0_{F_{\mathfrak p}}.
\]

The zero of the restricted product is the tuple of local zeros.

<!-- lean: Formalism.UG.P.afsplit_smul_apply -->
**Lemma 6 (Pointwise scalar multiplication of finite adeles).** Let \(c\in F\), let \(a\in \mathbb A_F\), and let \(\mathfrak p\) be a height-one prime of \(\mathcal O_F\). Then
\[
(c\cdot a)_{\mathfrak p}=c\cdot a_{\mathfrak p}.
\]

Here \(F\) acts on \(\mathbb A_F\) through the algebra structure, and at each component this action is the usual \(F\)-scalar action on \(F_{\mathfrak p}\). The identity follows from the componentwise multiplication formula together with the fact that the diagonal image of \(c\) has component \(c\) at every prime.

<!-- lean: Formalism.UG.P.afsplitF -->
**Definition 1 (Split function at a height-one prime).** For a height-one prime \(\mathfrak p\) of \(\mathcal O_F\), define the split function
\[
s_{\mathfrak p}:F_{\mathfrak p}\to \mathbb A_F
\]
by setting \(s_{\mathfrak p}(x)\) to be the finite adele whose \(\mathfrak p\)-component is \(x\) and whose \(\mathfrak q\)-component is \(0\) for every height-one prime \(\mathfrak q\neq \mathfrak p\). This tuple lies in \(\mathbb A_F\) because all but the \(\mathfrak p\)-component are zero, and zero is integral in every local completion.

<!-- lean: Formalism.UG.P.afsplitF_self -->
**Lemma 7 (Value of the split function at its own prime).** For every height-one prime \(\mathfrak p\) and every \(x\in F_{\mathfrak p}\),
\[
s_{\mathfrak p}(x)_{\mathfrak p}=x.
\]

This is immediate from the definition of \(s_{\mathfrak p}\).

<!-- lean: Formalism.UG.P.afsplitF_ne -->
**Lemma 8 (Value of the split function away from its prime).** Let \(\mathfrak p,\mathfrak q\) be height-one primes with \(\mathfrak q\neq \mathfrak p\). For every \(x\in F_{\mathfrak p}\),
\[
s_{\mathfrak p}(x)_{\mathfrak q}=0.
\]

Again this is immediate from the definition: the split adele has zero component at every prime different from \(\mathfrak p\).

<!-- lean: Formalism.UG.P.afsplitI -->
**Definition 2 (Split map as an \(F\)-linear map).** For each height-one prime \(\mathfrak p\), the split function \(s_{\mathfrak p}\) is \(F\)-linear. It therefore defines an \(F\)-linear map
\[
s_{\mathfrak p}:F_{\mathfrak p}\to \mathbb A_F.
\]

To see additivity, let \(x,y\in F_{\mathfrak p}\). At the prime \(\mathfrak p\), both \(s_{\mathfrak p}(x+y)\) and \(s_{\mathfrak p}(x)+s_{\mathfrak p}(y)\) have component \(x+y\). At every \(\mathfrak q\neq \mathfrak p\), both have component \(0\). Thus the maps agree componentwise. For \(F\)-linearity, at \(\mathfrak p\) both sides have component \(c\cdot x\), while at every other prime both sides have component \(0\).

<!-- lean: Formalism.UG.P.afsplitI_self -->
**Lemma 9 (The linear split map evaluated at its own prime).** For every height-one prime \(\mathfrak p\) and every \(x\in F_{\mathfrak p}\),
\[
s_{\mathfrak p}(x)_{\mathfrak p}=x.
\]

This is the same evaluation formula as Lemma 7, now read for the \(F\)-linear map \(s_{\mathfrak p}\).

<!-- lean: Formalism.UG.P.afsplitI_ne -->
**Lemma 10 (The linear split map evaluated away from its prime).** Let \(\mathfrak p,\mathfrak q\) be height-one primes with \(\mathfrak q\neq \mathfrak p\). For every \(x\in F_{\mathfrak p}\),
\[
s_{\mathfrak p}(x)_{\mathfrak q}=0.
\]

This is the same support statement as Lemma 8, now read for the \(F\)-linear map \(s_{\mathfrak p}\).

<!-- lean: Formalism.UG.P.afsplitI_mul -->
**Lemma 11 (Multiplicativity of the split map at its own prime).** For every height-one prime \(\mathfrak p\) and all \(x,y\in F_{\mathfrak p}\),
\[
s_{\mathfrak p}(xy)=s_{\mathfrak p}(x)s_{\mathfrak p}(y).
\]

Indeed, at the prime \(\mathfrak p\), the left-hand side has component \(xy\), while the right-hand side has component \(x\cdot y\). At every \(\mathfrak q\neq \mathfrak p\), both \(s_{\mathfrak p}(x)\) and \(s_{\mathfrak p}(y)\) have zero \(\mathfrak q\)-component, hence so does their product, and \(s_{\mathfrak p}(xy)\) also has zero \(\mathfrak q\)-component. Thus the two adeles agree componentwise.

<!-- lean: Formalism.UG.P.afsplitI_eval -->
**Lemma 12 (Projection formula for the split map).** For every height-one prime \(\mathfrak p\) and every finite adele \(a\in \mathbb A_F\),
\[
s_{\mathfrak p}(a_{\mathfrak p})=s_{\mathfrak p}(1_{F_{\mathfrak p}})\,a.
\]

At the prime \(\mathfrak p\), the left-hand side has component \(a_{\mathfrak p}\), while the right-hand side has component \(1_{F_{\mathfrak p}}\cdot a_{\mathfrak p}=a_{\mathfrak p}\). At every \(\mathfrak q\neq \mathfrak p\), the left-hand side has component \(0\), and the right-hand side has component \(0\cdot a_{\mathfrak q}=0\) because \(s_{\mathfrak p}(1_{F_{\mathfrak p}})\) vanishes at \(\mathfrak q\). Hence the two finite adeles coincide.

<!-- lean: Formalism.UG.P.afsplitI_mem_intAd -->
**Lemma 13 (Integral local elements split into integral adeles).** Let \(\mathfrak p\) be a height-one prime and let \(x\in \mathcal O_{F,\mathfrak p}\). Then
\[
s_{\mathfrak p}(x)\in \mathbb A_F^{\mathrm{int}}.
\]

At the prime \(\mathfrak p\), the component of \(s_{\mathfrak p}(x)\) is \(x\), which is integral by hypothesis. At every \(\mathfrak q\neq \mathfrak p\), the component is \(0\), which is integral in \(F_{\mathfrak q}\). Therefore every component of \(s_{\mathfrak p}(x)\) is integral, so \(s_{\mathfrak p}(x)\) lies in the integral adele subring.
