---
module: "Minimal/Slots.lean"
declarations: []
author: "dial481"
writer: "gpt-6.2-astra"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3209b6acc954b9e3e114a73f4c27887df9e217cc514ac546fdf5234fe4821ef7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 68, "undecided": 0, "verified": 8, "wrong": 60}
---

# Setting

Work in the namespace IspMinimal, using finite Euclidean products, continuous linear maps, polynomials and the complex inner product (linear in its second entry). Write $I=\mathrm{Fin}(d+1)$ for the slots, $l=\mathrm{Fin.last}(d)$, and $P$ for the product defined below. Unless explicitly bound, $d$ is an implicit natural number and $K$ an implicit small type carrying a normed additive commutative group and a complex inner product space structure. No completeness assumption is needed. Write $L(E,F)$ for complex continuous linear maps and $L(K)$ for endomorphisms, with multiplication given by composition. The shorthand $x_t$ denotes evaluation. Below $J_t,C(A),L_d(A),S,P_t,U_-,U_+,V,D_d(B,H)$ denote respectively the single-slot injection, coordinate operator, lift, shift, projection, two scaled endpoint projections, endpoint embedding and separated operator introduced here. The supplied context has no additional local declarations.

**D1.** `IspMinimal.Pw` abbreviates, for explicit $d$ and an arbitrary explicit small type $K$ without instances, the exponent-two PiLp space of the constant family with fiber $K$ indexed by $I$.

**D2.** `IspMinimal.prj` defines $P_t\in L(P,K)$ for $t\in I$ as the PiLp projection of exponent two onto slot $t$.

**D3.** `IspMinimal.mkPi` takes an implicit small normed additive commutative group $E$ with complex normed-space instance and an explicit family $B_t\in L(E,K)$. Assemble $B$ by the continuous linear map into the ordinary function product, then compose on the left with the inverse of the canonical exponent-two continuous linear equivalence from PiLp to the ordinary product. The result belongs to $L(E,P)$.

**D4.** `IspMinimal.sing` defines $J_t\in L(K,P)$ for $t\in I$ by the preceding assembly applied to the family whose $s$ component is the complex continuous linear identity if $s=t$, and zero otherwise.

**D5.** `IspMinimal.coord` takes an explicit family $A:I\to L(K)$ to $C(A)\in L(P,P)$ by assembling the family of composites $A_t\circ P_t$.

**D6.** `IspMinimal.lift` takes $d$ explicitly and then $A\in L(K)$, returning $L_d(A)=C(t\mapsto A)$.

**D7.** `IspMinimal.shift` takes $d,K$ explicitly with the ambient instances. Assemble the family by finite-index recursion with zero map at zero and projection at the upper-bound widening of $s$ for index $s+1$, $s\in\mathrm{Fin}(d)$. This gives $S\in L(P,P)$.

**D8.** `IspMinimal.isq2` is the complex scalar $b$ obtained by taking the reciprocal of the positive real square root of two in the reals and then embedding in the complex numbers.

**D9.** `IspMinimal.sq2` is the complex scalar $a$ obtained by embedding the real square root of two.

**D10.** `IspMinimal.Vminus` takes $d,K$ explicitly with instances and defines $U_-=a\,P_0$ in $L(P,K)$ by scalar multiplication.

**D11.** `IspMinimal.Vplus` takes the same explicit parameters and defines $U_+=a\,P_l$ in $L(P,K)$.

**D12.** `IspMinimal.Eminus` takes $d,K$ explicitly with instances. Form $C$ of the family equal to the identity endomorphism at zero and the zero operator elsewhere.

**D13.** `IspMinimal.Eplus` takes $d,K$ explicitly with instances. Form $C$ of the family equal to the identity at $l$ and zero elsewhere.

**D14.** `IspMinimal.Vmap` takes $d,K$ explicitly with instances and defines $V\in L(K,P)$ by scalar multiplication of the sum $J_0+J_l$ by $b$.

**D15.** `IspMinimal.sepOp` takes explicit $d$ and then $B,H\in L(K)$ in that order. Define $D_d(B,H)$ by applying $C$ to the family that first tests $t=l$ and returns $B$, then tests $t=0$ and returns $H$, otherwise returning zero. The first test takes precedence when $d=0$.

**D16.** `IspMinimal.prj_apply` For $t\in I$ and $x\in P$, $P_t(x)=x_t$ by evaluation.

**D17.** `IspMinimal.mkPi_apply` For $E$ and $B$ as in D3, $x\in E$ and $t\in I$, evaluation of the assembled map on $x$ at $t$ gives $B_t(x)$ by construction.

**D18.** `IspMinimal.sing_apply` For $t,s\in I$ and $v\in K$, the $s$ slot of $J_t v$ is $v$ when $s=t$ and zero otherwise. Evaluate the assembled map in the two cases.

**D19.** `IspMinimal.sing_apply_self` For $t\in I$ and $v\in K$, $(J_t v)_t=v$ by the equality case.

**D20.** `IspMinimal.sing_apply_ne` For implicit $t,s\in I$, given $s\ne t$ and $v\in K$, $(J_t v)_s=0$ by the other case.

**D21.** `IspMinimal.coord_apply` For a family $A:I\to L(K)$, $x\in P$ and $t\in I$, $(C(A)x)_t=A_t(x_t)$ by construction.

**D22.** `IspMinimal.lift_apply` For $A\in L(K)$, $x\in P$ and $t\in I$, $(L_d(A)x)_t=A(x_t)$.

**D23.** `IspMinimal.shift_apply_zero` For $x\in P$ the zeroth entry of $Sx$ vanishes by the initial case of the finite recursion.

**D24.** `IspMinimal.shift_apply_succ` For $x\in P$, $s\in\mathrm{Fin}(d)$, the successor entry of $Sx$ is $x$ evaluated at $s$ widened into $I$ without changing its value.

**D25.** `IspMinimal.Vmap_apply` For $v\in K$, $t\in I$, $(Vv)_t=b\big((J_0v)_t+(J_lv)_t\big)$ even if the endpoints coincide.

**D26.** `IspMinimal.Vminus_apply` For $x\in P$, $U_-x=a\,x_0$.

**D27.** `IspMinimal.Vplus_apply` For $x\in P$, $U_+x=a\,x_l$.

**D28.** `IspMinimal.coord_mul` For families $A,B:I\to L(K)$, $C(A)C(B)=C(t\mapsto A_tB_t)$ by coordinate evaluation.

**D29.** `IspMinimal.coord_add` For the same explicit families, $C(A)+C(B)=C(t\mapsto A_t+B_t)$.

**D30.** `IspMinimal.coord_sub` For the same explicit families, $C(A)-C(B)=C(t\mapsto A_t-B_t)$.

**D31.** `IspMinimal.coord_smul` For a complex scalar $z$ and a family $A:I\to L(K)$, $zC(A)=C(t\mapsto zA_t)$.

**D32.** `IspMinimal.coord_congr` For implicit families $A,B:I\to L(K)$, assume $A_t=B_t$ for every $t$. Then $C(A)=C(B)$ by function extensionality.

**D33.** `IspMinimal.lift_mul` For $A,B\in L(K)$, $L_d(AB)=L_d(A)L_d(B)$ by construction.

**D34.** `IspMinimal.lift_one` The lift of the identity on $K$ is the identity on $P$.

**D35.** `IspMinimal.lift_zero` The lift of the zero endomorphism of $K$ is zero on $P$.

**D36.** `IspMinimal.lift_sub` For $A,B\in L(K)$, $L_d(A-B)=L_d(A)-L_d(B)$.

**D37.** `IspMinimal.lift_pow` For $A\in L(K)$ and a natural $n$, $L_d(A)^n=L_d(A^n)$. Induct using preservation of identity and multiplication.

**D38.** `IspMinimal.aeval_lift` For $A\in L(K)$ and a complex polynomial $p$, algebraic evaluation of $p$ at $L_d(A)$ equals $L_d$ applied to its evaluation at $A$. Polynomial induction reduces sums to componentwise addition, and monomials to a scalar multiple of a power. Use the preceding power formula.

**D39.** `IspMinimal.zero_ne_last` Given $1\le d$, the elements $0$ and $l$ of $I$ are unequal. Equality of their natural values would give $0=d$.

**D40.** `IspMinimal.norm_sq_Pw` For $x\in P$, $\|x\|^2=\sum_{t\in I}\|x_t\|^2$ by the norm formula for exponent two. Only the normed additive commutative group instance on $K$ is used.

**D41.** `IspMinimal.le_of_sq_le` For implicit reals $u,v$, given $0\le v$ and $u^2\le v^2$, one has $u\le v$ since $u\le |u|\le v$.

**D42.** `IspMinimal.norm_isq2_sq` The real number $\|b\|^2$ equals $1/2$. Norm of a real scalar embedded in the complex numbers is its absolute value, and squaring the reciprocal gives the reciprocal square.

**D43.** `IspMinimal.norm_sq2` The real norm $\|a\|$ equals $\sqrt 2$ by nonnegativity of the real square root.

**D44.** `IspMinimal.norm_sq2_sq` The real square $\|a\|^2$ equals two by the previous identity.

**D45.** `IspMinimal.sq2_mul_isq2` In the complex numbers $ab=1$, since the positive square root is nonzero and the real embedding preserves products.

**D46.** `IspMinimal.finrank_Pw` With the additional finite-dimensional complex instance on $K$, the complex finrank of $P$ equals the complex finrank of $K$ multiplied on the right by $d+1$. Transport across the linear equivalence to the ordinary function product and sum the constant fiber rank.

**D47.** `IspMinimal.norm_apply_le` For $x\in P$ and $t\in I$, $\|x_t\|\le\|x\|$ by the PiLp coordinate estimate. Only the normed additive commutative group on $K$ is required.

**D48.** `IspMinimal.norm_coord_le` For $A:I\to L(K)$, a real $M$, and a bound $\|A_t\|\le M$ at every slot, $\|C(A)\|\le M$. Slot zero witnesses $M\ge0$. Bound each squared output norm by $M^2\|x_t\|^2$, sum, and take nonnegative square roots to obtain the operator bound.

**D49.** `IspMinimal.norm_lift_le` For $A\in L(K)$, $\|L_d(A)\|\le\|A\|$ by the constant-family bound.

**D50.** `IspMinimal.norm_shift_le` The operator norm of $S$ is at most one. Split the output squared-norm sum at zero and the input sum at the last slot. The difference is the nonnegative last squared norm.

**D51.** `IspMinimal.norm_prj_le` For $t\in I$, $\|P_t\|\le1$ as an operator from $P$ to $K$, by the estimate on a single coordinate.

**D52.** `IspMinimal.inner_sing` For $y\in P$, $t\in I$, $v\in K$, the complex inner product $\langle y,J_t v\rangle$ equals $\langle y_t,v\rangle$. In the product inner sum only slot $t$ contributes.

**D53.** `IspMinimal.norm_sing` For $t\in I$ and $v\in K$, $\|J_t v\|=\|v\|$. The squared norm is a sum with only the $t$ term surviving, and both norms are nonnegative.

**D54.** `IspMinimal.Vmap_apply_zero` Given $1\le d$ and $v\in K$, $(Vv)_0=bv$ since the injection at the last slot has zero first entry.

**D55.** `IspMinimal.Vmap_apply_last` Given $1\le d$ and $v\in K$, $(Vv)_l=bv$ since the injection at zero has vanishing last entry.

**D56.** `IspMinimal.Vmap_apply_ne` For implicit $t\in I$, assume $t\ne0$ and $t\ne l$, in that order. For $v\in K$, $(Vv)_t=0$ since both injections vanish there.

**D57.** `IspMinimal.norm_Vmap` Given $1\le d$ and $v\in K$, $\|Vv\|=\|v\|$. The two distinct endpoint terms each contribute half the squared input norm and the other terms vanish.

**D58.** `IspMinimal.Vminus_Vmap` Given $1\le d$ and $v\in K$, $U_-(Vv)=v$. Substitute the first entry and use $ab=1$.

**D59.** `IspMinimal.Vplus_Vmap` Given $1\le d$ and $v\in K$, $U_+(Vv)=v$. Use the last entry and the same scalar identity.

**D60.** `IspMinimal.lift_Vmap` For $A\in L(K)$ and $v\in K$, $L_d(A)(Vv)=V(Av)$. Check every coordinate using linearity across the scalar and sum of injections, including the case of coincident ends.

**D61.** `IspMinimal.pyth_last_zero` Given $1\le d$ and $x\in P$, $\|x_l\|^2+\|x_0\|^2\le\|x\|^2$. The pair of distinct slots is a subset of the full index set and the other summands are nonnegative. Only the normed additive commutative group on $K$ is required.

**D62.** `IspMinimal.pyth_V` Given $1\le d$ and $x\in P$, $(\|U_-x\|^2+\|U_+x\|^2)/2\le\|x\|^2$. Substitute the endpoint formulas and $\|a\|^2=2$ and apply the preceding inequality.

**D63.** `IspMinimal.norm_sepOp_le` For $B,H\in L(K)$, $M\in\mathbb R$, given $\|B\|\le M$ and $\|H\|\le M$, $\|D_d(B,H)\|\le M$. The family bound applies since $M$ also bounds the zero operator.

**D64.** `IspMinimal.inner_sepOp` Given $1\le d$, $B,H\in L(K)$ and $x,y\in P$ in that order, $\langle y,D_d(B,H)x\rangle=\langle y_l,Bx_l\rangle+\langle y_0,Hx_0\rangle$. Separate the two endpoint terms in the product inner sum. Every other slot contributes zero.

**D65.** `IspMinimal.inner_sepOp_V` With the same explicit dimension bound, operators and vectors in the same order, $\langle y,D_d(B,H)x\rangle=(\langle U_+y,B(U_+x)\rangle+\langle U_-y,H(U_-x)\rangle)/2$. Pull the complex scalar through each operator and out of both inner arguments. Its conjugate times itself is two, which cancels the denominator.

**D66.** `IspMinimal.sepOp_add` For $B,H,F,G\in L(K)$ in order, $D_d(B+F,H+G)=D_d(B,H)+D_d(F,G)$. Apply coordinate additivity and split by the two endpoint tests.

**D67.** `IspMinimal.sepOp_sub` For the same four explicit operators, $D_d(B-F,H-G)=D_d(B,H)-D_d(F,G)$ by coordinate subtraction and the endpoint tests.

**D68.** `IspMinimal.sepOp_smul` For $z\in\mathbb C$ and $B,H\in L(K)$, $D_d(zB,zH)=zD_d(B,H)$ by coordinate scalar multiplication in each branch.
