---
module: "Minimal/Slots.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d93c6832cb16f89c24fda42dd772acaaf801948fa3a2d215adaf10f9596511c0", "reformalizer": "gpt-6.2-sol", "total": 68, "undecided": 50, "verified": 18, "wrong": 0}
---

# Setting

This module builds the elementary "slot" calculus on a finite Hilbert direct sum of copies of one complex inner product space. All of Mathlib may be assumed imported; what is actually used is the $L^2$ product type `PiLp`, continuous linear maps, complex inner product spaces, the square root on the reals, polynomial evaluation in an algebra (`Polynomial.aeval`), and `Module.finrank`. Everything is declared in the namespace `IspMinimal`, inside a noncomputable section, with the namespaces `Polynomial` and `Module` opened and the scoped notation of `InnerProductSpace` switched on. So $\mathbb{C}[X]$ is the polynomial ring written with the usual bracket notation, `finrank` and `aeval` are used unqualified, and $\langle x, y\rangle$ always means the complex inner product `inner ℂ x y` in Mathlib's convention (conjugate linear in the first slot, linear in the second).

Notation used below. For a natural number $d$ put $I_d = \mathrm{Fin}(d+1)$, the index type with $d+1$ elements; $0 \in I_d$ is its zero and $\ell \in I_d$ is its last element, which in Lean is `Fin.last d`. For normed complex spaces $X, Y$ the symbol $\mathcal{L}(X, Y)$ denotes the type of continuous $\mathbb{C}$-linear maps from $X$ to $Y$ (Lean's arrow decorated with L and the scalar field $\mathbb{C}$). On $\mathcal{L}(X, X)$ the product is composition, $1$ is the identity and powers are iterates, i.e. the Mathlib ring and $\mathbb{C}$-algebra structure. Norms of maps are operator norms. The real number $\sqrt 2$ is `Real.sqrt 2`.

Standing variables. The first declaration D1 is stated before any variables are introduced. Immediately after it a section opens that fixes, for every later declaration D2 to D68: an implicit type $K$ living in the lowest universe (plain `Type`), instance arguments making $K$ a normed additive commutative group and a complex inner product space (`NormedAddCommGroup K` and then `InnerProductSpace ℂ K`), and an implicit natural number $d$. Unless a declaration says otherwise, $K$ and $d$ are these implicit variables and the two instances are present. As usual a declaration only receives those variables that occur in it. Several definitions restate $d$ and $K$ as explicit arguments together with fresh copies of the two instances; this is pointed out each time. I write $P_d(K)$ for the space defined in D1.

# The definitions D1 to D15

**D1.** `IspMinimal.Pw` is a reducible abbreviation. It takes two explicit arguments, a natural number $d$ and a type $K$ in `Type`, with no instance hypotheses at all, and returns a `Type`: the $L^2$ product `PiLp` with exponent $2$ of the constant family indexed by $I_d$ whose every fibre is $K$. Thus $P_d(K) = \bigoplus_{t \in I_d} K$ with the Hilbert norm, and an element $\xi$ has components $\xi_t = \xi\,t \in K$.

**D2.** `IspMinimal.prj` is the coordinate projection. Explicit argument $t \in I_d$; value in $\mathcal{L}(P_d(K), K)$. It is defined to be Mathlib's `PiLp.proj` at exponent $2$, for the constant family with fibre $K$ over $I_d$, evaluated at the index $t$. So $\mathrm{prj}_t\,\xi = \xi_t$.

**D3.** `IspMinimal.mkPi` assembles a map into the direct sum from its components. It has an additional implicit type $E$ in `Type` with instances making $E$ a normed additive commutative group and a normed space over $\mathbb{C}$, and one explicit argument $B$, a family assigning to each $t \in I_d$ a map $B_t \in \mathcal{L}(E, K)$. The value lies in $\mathcal{L}(E, P_d(K))$. It is defined as a composition of two continuous linear maps: first `ContinuousLinearMap.pi` applied to $B$, which lands in the plain function space $I_d \to K$; then the inverse of the continuous linear equivalence `PiLp.continuousLinearEquiv` (taken at exponent $2$, scalars $\mathbb{C}$, constant family with fibre $K$), coerced to a continuous linear map from the function space $I_d \to K$ into $P_d(K)$. Hence $(\mathrm{mkPi}\,B\,x)_t = B_t\,x$.

**D4.** `IspMinimal.sing` is the injection of $K$ into one slot. Explicit argument $t \in I_d$; value in $\mathcal{L}(K, P_d(K))$. It is the D3 construction applied to the family that sends an index $s$ to the identity map of $K$ when $s = t$ and to the zero map otherwise (an if-then-else on the decidable proposition $s = t$, with $s$ on the left).

**D5.** `IspMinimal.coord` is the slotwise, i.e. block diagonal, operator. Explicit argument $A$, a family with $A_t \in \mathcal{L}(K, K)$ for $t \in I_d$; value in $\mathcal{L}(P_d(K), P_d(K))$. It is the D3 construction applied to the family $t \mapsto A_t \circ \mathrm{prj}_t$, the composition of continuous linear maps. So $(\mathrm{coord}\,A\,\xi)_t = A_t(\xi_t)$.

**D6.** `IspMinimal.lift` takes $d$ as an explicit natural number argument, then an explicit $A \in \mathcal{L}(K, K)$ ($K$ stays implicit), and returns the element of $\mathcal{L}(P_d(K), P_d(K))$ given by D5 applied to the constant family equal to $A$ at every index. This is the amplification $A \oplus \dots \oplus A$.

**D7.** `IspMinimal.shift` takes both $d$ and $K$ as explicit arguments, followed by the two instance arguments on $K$ (normed additive commutative group, complex inner product space), and returns an element of $\mathcal{L}(P_d(K), P_d(K))$. It is the D3 construction applied to the family defined by case analysis on the index with `Fin.cases`: at the index $0$ the component is the zero map, and at a successor index $s{+}1$ (that is `s.succ` for $s \in \mathrm{Fin}(d)$) the component is $\mathrm{prj}$ at the index `s.castSucc`, the same number $s$ viewed in $I_d$. So the shift moves slot $s$ to slot $s+1$, puts $0$ in slot $0$ and forgets the last slot.

**D8.** `IspMinimal.isq2` is a complex number with no arguments: the image in $\mathbb{C}$ of the real number $(\sqrt 2)^{-1}$, the inverse being taken in $\mathbb{R}$ before the coercion.

**D9.** `IspMinimal.sq2` is a complex number with no arguments: the image in $\mathbb{C}$ of the real number $\sqrt 2$.

**D10.** `IspMinimal.Vminus` takes explicit $d$ and explicit $K$ with the two instances, exactly as in D7, and returns the element of $\mathcal{L}(P_d(K), K)$ equal to the scalar multiple of $\mathrm{prj}_0$ by the constant of D9: $V_- = \sqrt2\cdot \mathrm{prj}_0$.

**D11.** `IspMinimal.Vplus` has the same arguments and target as D10 and is the scalar multiple of $\mathrm{prj}_\ell$ by the constant of D9: $V_+ = \sqrt2\cdot \mathrm{prj}_\ell$, with $\ell$ the last index.

**D12.** `IspMinimal.Eminus` takes explicit $d$ and explicit $K$ with the two instances and returns an element of $\mathcal{L}(P_d(K), P_d(K))$: the D5 operator of the family that is $1$ (the identity of $K$) at an index $t$ with $t = 0$ and $0$ at every other index. It is the projection onto slot $0$.

**D13.** `IspMinimal.Eplus` has the same arguments and target as D12 and is the D5 operator of the family that is $1$ at an index $t$ with $t = \ell$ and $0$ otherwise: the projection onto the last slot.

**D14.** `IspMinimal.Vmap` takes explicit $d$ and explicit $K$ with the two instances and returns an element of $\mathcal{L}(K, P_d(K))$: the scalar multiple, by the constant of D8, of the sum of the two D4 injections at the indices $0$ and $\ell$. In symbols $V = \tfrac{1}{\sqrt2}\,(\mathrm{sing}_0 + \mathrm{sing}_\ell)$.

**D15.** `IspMinimal.sepOp` takes $d$ as an explicit natural number and then two explicit operators $A_p, A_m \in \mathcal{L}(K, K)$, in this order ($K$ implicit), and returns an element of $\mathcal{L}(P_d(K), P_d(K))$: the D5 operator of the family whose value at $t$ is $A_p$ when $t = \ell$, and otherwise is $A_m$ when $t = 0$, and otherwise is $0$. The test against the last index comes first, nested if-then-else. So it acts by $A_p$ on the last slot, by $A_m$ on slot $0$ and kills the remaining slots.

# Evaluation rules D16 to D27

Each of these holds by unfolding definitions (reflexivity) unless a hint is given.

**D16.** `IspMinimal.prj_apply`, a simp lemma. For explicit $t \in I_d$ and $\xi \in P_d(K)$: $\mathrm{prj}_t\,\xi = \xi_t$.

**D17.** `IspMinimal.mkPi_apply`, a simp lemma. With $E$ implicit and carrying the instances of D3, for explicit $B$ (a family of maps $B_t \in \mathcal{L}(E, K)$), $x \in E$ and $t \in I_d$: the $t$-th component of $\mathrm{mkPi}\,B\,x$ equals $B_t\,x$.

**D18.** `IspMinimal.sing_apply`, not a simp lemma. For explicit $t, s \in I_d$ (in this order) and $v \in K$: the component $(\mathrm{sing}_t\,v)_s$ equals $v$ if $s = t$ and $0$ otherwise, written as an if-then-else on $s = t$. Proof: unfold D4, rewrite with D17, split the conditional, both branches are reflexivity.

**D19.** `IspMinimal.sing_apply_self`, a simp lemma. For explicit $t$ and $v$: $(\mathrm{sing}_t\,v)_t = v$. Simplify with D18.

**D20.** `IspMinimal.sing_apply_ne`. Here $t$ and $s$ are implicit elements of $I_d$; given explicit $h : s \neq t$ and explicit $v \in K$, the conclusion is $(\mathrm{sing}_t\,v)_s = 0$. Simplify with D18 and $h$.

**D21.** `IspMinimal.coord_apply`, a simp lemma. For explicit $A$ (family in $\mathcal{L}(K,K)$ over $I_d$), $\xi \in P_d(K)$ and $t$: $(\mathrm{coord}\,A\,\xi)_t = A_t(\xi_t)$.

**D22.** `IspMinimal.lift_apply`, a simp lemma. For explicit $A \in \mathcal{L}(K,K)$, $\xi$ and $t$: $(\mathrm{lift}_d A\,\xi)_t = A(\xi_t)$.

**D23.** `IspMinimal.shift_apply_zero`, a simp lemma. For explicit $\xi \in P_d(K)$: the component of $\mathrm{shift}\,\xi$ at index $0$ is $0$.

**D24.** `IspMinimal.shift_apply_succ`, a simp lemma. For explicit $\xi \in P_d(K)$ and $s \in \mathrm{Fin}(d)$: the component of $\mathrm{shift}\,\xi$ at the successor index of $s$ equals the component of $\xi$ at the cast of $s$ into $I_d$; informally $(\mathrm{shift}\,\xi)_{s+1} = \xi_s$.

**D25.** `IspMinimal.Vmap_apply`, not simp. For explicit $v \in K$ and $t \in I_d$: $(V v)_t$ equals the D8 constant acting by scalar multiplication on the sum $(\mathrm{sing}_0 v)_t + (\mathrm{sing}_\ell v)_t$.

**D26.** `IspMinimal.Vminus_apply`, a simp lemma. For explicit $\xi$: $V_-\,\xi$ is the D9 constant times $\xi_0$ (scalar multiplication in $K$).

**D27.** `IspMinimal.Vplus_apply`, a simp lemma. For explicit $\xi$: $V_+\,\xi$ is the D9 constant times $\xi_\ell$.

# Algebra of slotwise operators D28 to D38

In D28 to D31 the families $A, B$ are explicit, of type $I_d \to \mathcal{L}(K,K)$, and each statement is true by reflexivity.

**D28.** `IspMinimal.coord_mul`: $\mathrm{coord}\,A \cdot \mathrm{coord}\,B = \mathrm{coord}\,(t \mapsto A_t \cdot B_t)$, products being compositions.

**D29.** `IspMinimal.coord_add`: $\mathrm{coord}\,A + \mathrm{coord}\,B = \mathrm{coord}\,(t \mapsto A_t + B_t)$.

**D30.** `IspMinimal.coord_sub`: $\mathrm{coord}\,A - \mathrm{coord}\,B = \mathrm{coord}\,(t \mapsto A_t - B_t)$.

**D31.** `IspMinimal.coord_smul`: for explicit $a \in \mathbb{C}$ first and then explicit $A$, the scalar multiple $a \cdot \mathrm{coord}\,A$ equals $\mathrm{coord}\,(t \mapsto a \cdot A_t)$.

**D32.** `IspMinimal.coord_congr`: with $A, B$ implicit families and an explicit hypothesis $h$ that $A_t = B_t$ for all $t$, conclude $\mathrm{coord}\,A = \mathrm{coord}\,B$. Function extensionality turns $h$ into $A = B$.

**D33.** `IspMinimal.lift_mul`: for explicit $A, B \in \mathcal{L}(K,K)$, $\mathrm{lift}_d(A \cdot B) = \mathrm{lift}_d A \cdot \mathrm{lift}_d B$. Reflexivity.

**D34.** `IspMinimal.lift_one`: no explicit arguments; $\mathrm{lift}_d$ of the identity $1 \in \mathcal{L}(K,K)$ (the type of this $1$ is ascribed) equals $1$. Reflexivity.

**D35.** `IspMinimal.lift_zero`: no explicit arguments; $\mathrm{lift}_d$ of $0 \in \mathcal{L}(K,K)$ (type ascribed) equals $0$. Reflexivity.

**D36.** `IspMinimal.lift_sub`: for explicit $A, B$, $\mathrm{lift}_d(A - B) = \mathrm{lift}_d A - \mathrm{lift}_d B$. Reflexivity.

**D37.** `IspMinimal.lift_pow`: for explicit $A \in \mathcal{L}(K,K)$ and natural number $n$, $(\mathrm{lift}_d A)^n = \mathrm{lift}_d(A^n)$, the power of the lift on the left. Induction on $n$: the base case is D34 after simplification, the step uses `pow_succ` twice, the induction hypothesis and D33.

**D38.** `IspMinimal.aeval_lift`: for explicit $A \in \mathcal{L}(K,K)$ and a polynomial $p \in \mathbb{C}[X]$, evaluating $p$ at $\mathrm{lift}_d A$ gives the lift of $p$ evaluated at $A$: $p(\mathrm{lift}_d A) = \mathrm{lift}_d(p(A))$, both evaluations being `aeval` in the $\mathbb{C}$-algebra of continuous endomorphisms. Proof by `Polynomial.induction_on'`: sums follow from additivity of evaluation and D29 style reflexivity; for a monomial rewrite with `aeval_monomial`, D37, and `Algebra.smul_def` backwards, then reflexivity.

# Scalars, indices and dimension D39 to D46

**D39.** `IspMinimal.zero_ne_last`: for implicit $d$ and an explicit hypothesis $1 \le d$, the elements $0$ and $\ell$ of $I_d$ are different, stated as $0 \neq \ell$ with $0$ on the left and its type $\mathrm{Fin}(d+1)$ ascribed. Compare underlying natural numbers and use linear arithmetic.

**D40.** `IspMinimal.norm_sq_Pw`: this statement drops the inner product instance, so $K$ is only a normed additive commutative group. For explicit $\xi \in P_d(K)$: $\lVert \xi\rVert^2 = \sum_{t \in I_d} \lVert \xi_t\rVert^2$, with squares as natural powers of real numbers and the sum over the whole finite index type. It is `PiLp.norm_sq_eq_of_L2`.

**D41.** `IspMinimal.le_of_sq_le`: for implicit real numbers $a, b$, explicit $h_b : 0 \le b$ and explicit $h : a^2 \le b^2$, conclude $a \le b$. Use $a \le |a|$ and `abs_le_of_sq_le_sq`.

**D42.** `IspMinimal.norm_isq2_sq`: the squared norm of the D8 constant is one half, $\lVert \mathrm{isq2}\rVert^2 = 1/2$, a real equation with right side the quotient of $1$ by $2$.

**D43.** `IspMinimal.norm_sq2`: the norm of the D9 constant is $\sqrt2$.

**D44.** `IspMinimal.norm_sq2_sq`: the squared norm of the D9 constant is $2$.

**D45.** `IspMinimal.sq2_mul_isq2`: in $\mathbb{C}$ the product of the D9 constant with the D8 constant, in that order, is $1$.

Hints for D42 to D45: unfold, use `Complex.norm_real`, `Real.sq_sqrt`, and push the product through the real-to-complex coercion.

**D46.** `IspMinimal.finrank_Pw`: with the standing variables and one further instance argument that $K$ is finite dimensional over $\mathbb{C}$, the dimension of the direct sum is $\mathrm{finrank}_{\mathbb{C}}\,P_d(K) = \mathrm{finrank}_{\mathbb{C}}\,K \cdot (d+1)$, an equation of natural numbers with the dimension of $K$ as the left factor. Transport along `WithLp.linearEquiv` to the plain function space and apply `Module.finrank_pi_fintype`, then commute the product.

# Norm bounds and inner products D47 to D53

**D47.** `IspMinimal.norm_apply_le`: again without the inner product instance ($K$ only a normed additive commutative group). For explicit $\xi \in P_d(K)$ and $t \in I_d$: $\lVert \xi_t\rVert \le \lVert \xi\rVert$. It is `PiLp.norm_apply_le`.

**D48.** `IspMinimal.norm_coord_le`: for an explicit family $A : I_d \to \mathcal{L}(K,K)$, an explicit real $C$ and an explicit hypothesis $h_A$ that $\lVert A_t\rVert \le C$ for every $t$, the operator norm satisfies $\lVert \mathrm{coord}\,A\rVert \le C$. Proof: $C \ge 0$ from the index $0$; bound the operator norm pointwise, compare squares via D41 and D40, and estimate termwise using $\lVert A_t \xi_t\rVert \le C \lVert \xi_t\rVert$.

**D49.** `IspMinimal.norm_lift_le`: for explicit $A \in \mathcal{L}(K,K)$, $\lVert \mathrm{lift}_d A\rVert \le \lVert A\rVert$. Immediate from D48.

**D50.** `IspMinimal.norm_shift_le`: no explicit arguments; the operator norm of the shift on $P_d(K)$ is at most $1$. Pointwise bound, squares via D41 and D40, split the sums at the first and at the last index and drop the nonnegative last term.

**D51.** `IspMinimal.norm_prj_le`: for explicit $t \in I_d$, the operator norm of $\mathrm{prj}_t$, regarded as an element of $\mathcal{L}(P_d(K), K)$ by a type ascription, is at most $1$. From D47.

**D52.** `IspMinimal.inner_sing`: for explicit $\zeta \in P_d(K)$, $t \in I_d$ and $v \in K$: $\langle \zeta, \mathrm{sing}_t\,v\rangle = \langle \zeta_t, v\rangle$, the left inner product in $P_d(K)$ and the right one in $K$. Expand with `PiLp.inner_apply`; only the term at $t$ survives by D19 and D20.

**D53.** `IspMinimal.norm_sing`: for explicit $t$ and $v$: $\lVert \mathrm{sing}_t\,v\rVert = \lVert v\rVert$, the left side being the norm in $P_d(K)$ (type ascribed). Compare squares using D40; only the term at $t$ is nonzero.

# The isometry and the two corner maps D54 to D62

**D54.** `IspMinimal.Vmap_apply_zero`: for explicit $h_d : 1 \le d$ and $v \in K$, the component of $V v$ at the index $0$ is the D8 constant times $v$. From D25, D19, D20 with D39.

**D55.** `IspMinimal.Vmap_apply_last`: for explicit $h_d : 1 \le d$ and $v \in K$, the component of $V v$ at the last index $\ell$ is the D8 constant times $v$.

**D56.** `IspMinimal.Vmap_apply_ne`: with $t \in I_d$ implicit, explicit hypotheses $h_0 : t \neq 0$ and $h_l : t \neq \ell$, and explicit $v \in K$: the component $(V v)_t$ is $0$. No assumption on $d$.

**D57.** `IspMinimal.norm_Vmap`: for explicit $h_d : 1 \le d$ and $v \in K$: $\lVert V v\rVert = \lVert v\rVert$, so $V$ is an isometry. Compare squares with D40; the two surviving terms at $0$ and $\ell$ each contribute $\tfrac12\lVert v\rVert^2$ by D54, D55 and D42, the others vanish by D56.

**D58.** `IspMinimal.Vminus_Vmap`: for explicit $h_d : 1 \le d$ and $v \in K$: $V_-(V v) = v$. From D26, D54 and D45.

**D59.** `IspMinimal.Vplus_Vmap`: for explicit $h_d : 1 \le d$ and $v \in K$: $V_+(V v) = v$. From D27, D55 and D45.

**D60.** `IspMinimal.lift_Vmap`: for explicit $A \in \mathcal{L}(K,K)$ and $v \in K$, with no assumption on $d$: $\mathrm{lift}_d A\,(V v) = V(A v)$. Extensionality in the slot (`PiLp.ext`), then D22, D25, D18 and linearity of $A$, splitting the conditionals.

**D61.** `IspMinimal.pyth_last_zero`: without the inner product instance ($K$ only a normed additive commutative group). For explicit $h_d : 1 \le d$ and $\xi \in P_d(K)$: $\lVert \xi_\ell\rVert^2 + \lVert \xi_0\rVert^2 \le \lVert \xi\rVert^2$, with the last slot as the first summand. By D40 the right side is a sum of nonnegative terms containing the two distinct ones on the left.

**D62.** `IspMinimal.pyth_V`: for explicit $h_d : 1 \le d$ and $\xi \in P_d(K)$: $\big(\lVert V_-\xi\rVert^2 + \lVert V_+\xi\rVert^2\big)/2 \le \lVert \xi\rVert^2$, minus term first, division by the real number $2$. From D26, D27, D44 and D61.

# The two-corner operator D63 to D68

**D63.** `IspMinimal.norm_sepOp_le`: for explicit $S_p, S_m \in \mathcal{L}(K,K)$, an explicit real $M$, and explicit hypotheses $h_p : \lVert S_p\rVert \le M$ and $h_m : \lVert S_m\rVert \le M$: $\lVert \mathrm{sepOp}_d\,S_p\,S_m\rVert \le M$. Apply D48 and split the conditionals; $M \ge 0$ follows from $h_p$.

**D64.** `IspMinimal.inner_sepOp`: for explicit $h_d : 1 \le d$, operators $S_p, S_m \in \mathcal{L}(K,K)$, and vectors $\xi$ then $\zeta$ in $P_d(K)$ (binder order $\xi$, $\zeta$):
$$\langle \zeta, \mathrm{sepOp}_d\,S_p\,S_m\,\xi\rangle = \langle \zeta_\ell, S_p(\xi_\ell)\rangle + \langle \zeta_0, S_m(\xi_0)\rangle .$$
Expand the inner product on the direct sum with `PiLp.inner_apply`; the terms at $\ell$ and at $0$ are distinct by D39 and all other terms vanish.

**D65.** `IspMinimal.inner_sepOp_V`: same binders as D64 ($h_d$, $S_p$, $S_m$, $\xi$, $\zeta$), and
$$\langle \zeta, \mathrm{sepOp}_d\,S_p\,S_m\,\xi\rangle = \frac{\langle V_+\zeta, S_p(V_+\xi)\rangle + \langle V_-\zeta, S_m(V_-\xi)\rangle}{2},$$
a quotient by $2$ in $\mathbb{C}$ with the plus term first. From D64, D26, D27, pulling the real scalar $\sqrt2$ out of both slots (it is fixed by conjugation) and $\sqrt2\cdot\sqrt2 = 2$.

**D66.** `IspMinimal.sepOp_add`: for explicit $A_p, A_m, B_p, B_m \in \mathcal{L}(K,K)$ in this order: $\mathrm{sepOp}_d\,(A_p + B_p)\,(A_m + B_m) = \mathrm{sepOp}_d\,A_p\,A_m + \mathrm{sepOp}_d\,B_p\,B_m$.

**D67.** `IspMinimal.sepOp_sub`: for explicit $A_p, A_m, B_p, B_m$ in this order: $\mathrm{sepOp}_d\,(A_p - B_p)\,(A_m - B_m) = \mathrm{sepOp}_d\,A_p\,A_m - \mathrm{sepOp}_d\,B_p\,B_m$.

**D68.** `IspMinimal.sepOp_smul`: for explicit $a \in \mathbb{C}$ and then $A_p, A_m \in \mathcal{L}(K,K)$: $\mathrm{sepOp}_d\,(a \cdot A_p)\,(a \cdot A_m) = a \cdot \mathrm{sepOp}_d\,A_p\,A_m$.

Hints for D66 to D68: unfold D15, rewrite the right side with D29, D30 or D31 respectively, reduce to a slotwise identity with D32, split the conditionals and simplify.
