---
module: "src/Formalism/CMTypeGalois/StatementField.lean"
declarations: ["Formalism.Q3.galSign"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "795940f7b7718dec976bbc2aa8dad7d1b6a125d56c1ae74a34e64a1bb0a8557b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 18, "verified": 1, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.Q3`. It uses the usual number-field notation: for a number field $E$, $\mathcal O_E$ is its ring of integers; $\operatorname{Gal}(E/\mathbb Q)$ is its group of $\mathbb Q$-algebra automorphisms; $\mathbb Z^\times$ is the group $\{1,-1\}$; and $\mathbb C$ is the complex field. The module opens `NumberField`, `Ideal`, and `Finset`, and opens the scoped `Pointwise` notation. The definitions `Formalism.Q3.galSign` and `Formalism.Q3.HostEmb` are made in a classical context.

All declarations in the module are definitions. There are no theorems or instances in the module itself. The field $E$ in `Formalism.Q3.IsMQ`, `Formalism.Q3.IsHost`, and `Formalism.Q3.galSign` may lie in an arbitrary universe. The field $K$ in `Formalism.Q3.IsCMTypeEmb` may also lie in an arbitrary universe. In every later declaration that quantifies over a field $E$, the field $E$ is required to lie in `Type 0`, i.e. in the usual universe of small types; this is stated again in the relevant declarations below.

## D1. `Formalism.Q3.IsMQ`

This definition has an implicit natural number $k$, an implicit field $E$ lying in an arbitrary universe, implicit assumptions that $E$ is a field and a $\mathbb Q$-algebra, and explicit parameters $a : \mathrm{Fin}\,k \to \mathbb Z$ and $\alpha : \mathrm{Fin}\,k \to E$.

It defines the proposition `Formalism.Q3.IsMQ a α` to mean:

1. for every index $i$, $\alpha_i^2 = a_i$ in $E$, where $a_i$ is regarded in $E$ through the canonical maps $\mathbb Z \to \mathbb Q \to E$;
2. the intermediate field of $E$ generated over $\mathbb Q$ by the set of all values $\alpha_i$ is the whole field $E$.

## D2. `Formalism.Q3.IsHost`

This definition has an explicit parameter $q : \mathrm{Fin}\,3 \to \mathbb N$, an implicit field $E$ lying in an arbitrary universe, implicit assumptions that $E$ is a field and a $\mathbb Q$-algebra, and an explicit parameter $\alpha : \mathrm{Fin}\,3 \to E$.

It defines `Formalism.Q3.IsHost q α` to be the proposition `Formalism.Q3.IsMQ a α` for the integer sequence $a_i = -q_i$. Thus it says that each $\alpha_i^2 = -q_i$ in $E$, and that the three elements $\alpha_0,\alpha_1,\alpha_2$ generate $E$ over $\mathbb Q$.

## D3. `Formalism.Q3.galSign`

This definition has an implicit natural number $k$, an implicit field $E$ lying in an arbitrary universe, implicit assumptions that $E$ is a field and a $\mathbb Q$-algebra, and explicit parameters $\alpha : \mathrm{Fin}\,k \to E$ and $\sigma \in \operatorname{Gal}(E/\mathbb Q)$.

It defines a function $\mathrm{Fin}\,k \to \mathbb Z^\times$. Its $i$-th coordinate is $1$ if $\sigma(\alpha_i)=\alpha_i$, and is $-1$ otherwise. Thus it records, for each generator $\alpha_i$, whether $\sigma$ fixes it or sends it to its negative. The definition uses classical decidability of equality.

## D4. `Formalism.Q3.IsCMTypeEmb`

This definition has an implicit field $K$ lying in an arbitrary universe, an implicit assumption that $K$ is a field, and an explicit parameter $S$, a finite set of ring homomorphisms $K \to \mathbb C$.

It defines the proposition `Formalism.Q3.IsCMTypeEmb S` to mean: for every ring homomorphism $\psi : K \to \mathbb C$, one has $\psi \in S$ if and only if the complex-conjugate embedding $x \mapsto \overline{\psi(x)}$ is not in $S$.

## D5. `Formalism.Q3.MQGalois`

This is a proposition with no top-level parameters.

It asserts that for every natural number $k$, every field $E$ lying in `Type 0` with a number-field structure, every $a : \mathrm{Fin}\,k \to \mathbb Z$, and every $\alpha : \mathrm{Fin}\,k \to E$, if `Formalism.Q3.IsMQ a α` holds and every $a_i$ is nonzero, then all of the following hold:

1. $E$ is Galois over $\mathbb Q$;
2. for every $\sigma \in \operatorname{Gal}(E/\mathbb Q)$ and every $i$, $\sigma(\alpha_i)$ equals the product of the sign in `Formalism.Q3.galSign α σ` at $i$, regarded as an integer, with $\alpha_i$;
3. the map $\sigma \mapsto$ `Formalism.Q3.galSign α σ` is multiplicative;
4. that map is injective.

## D6. `Formalism.Q3.MQKummer`

This is a proposition with no top-level parameters.

It asserts that for every natural number $k$, every field $E$ lying in `Type 0` with a number-field structure, every $a : \mathrm{Fin}\,k \to \mathbb Z$, and every $\alpha : \mathrm{Fin}\,k \to E$, if `Formalism.Q3.IsMQ a α` holds and, for every nonempty finite subset $S$ of the index set, the product $\prod_{i\in S} a_i$ is not a square in $\mathbb Q$, then:

1. the degree $[E:\mathbb Q]$ is $2^k$;
2. the map $\sigma \mapsto$ `Formalism.Q3.galSign α σ` is bijective;
3. for every $d \in \mathbb Q$, the image of $d$ in $E$ is a square in $E$ if and only if there exists a finite subset $S$ of the index set such that $d \cdot \prod_{i\in S} a_i$ is a square in $\mathbb Q$.

## D7. `Formalism.Q3.MQFrob`

This is a proposition with no top-level parameters.

It asserts that for every natural number $k$, every field $E$ lying in `Type 0` with a number-field structure, every $a : \mathrm{Fin}\,k \to \mathbb Z$, and every $\alpha : \mathrm{Fin}\,k \to E$, if `Formalism.Q3.IsMQ a α` holds and every $a_i$ is nonzero, then for every prime $p$, every prime ideal $P$ of $\mathcal O_E$ lying over $(p)$, and every $\sigma \in \operatorname{Gal}(E/\mathbb Q)$, if $\sigma$ is an arithmetic Frobenius at $P$ over $\mathbb Z$, then for every $i$:

1. if $p$ does not divide $2a_i$, then the integer value of `Formalism.Q3.galSign α σ` at $i$ equals the Jacobi symbol $(a_i/p)$;
2. if $p=2$ and $a_i \equiv 1 \pmod 4$, then the sign at $i$ is $1$ if and only if $a_i \equiv 1 \pmod 8$.

## D8. `Formalism.Q3.MQExists`

This is a proposition with no top-level parameters.

It asserts that for every natural number $k$ and every $a : \mathrm{Fin}\,k \to \mathbb Z$, there exists a field $E$ lying in `Type 0` with a number-field structure, together with $\alpha : \mathrm{Fin}\,k \to E$, such that `Formalism.Q3.IsMQ a α` holds.

## D9. `Formalism.Q3.HostGalois`

This is a proposition with no top-level parameters.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.Hyp3 q`, for every field $E$ lying in `Type 0` with a number-field structure, and for every $\alpha : \mathrm{Fin}\,3 \to E$, if `Formalism.Q3.IsHost q α` holds, then:

1. $E$ is Galois over $\mathbb Q$;
2. $[E:\mathbb Q]=8$;
3. the map $\sigma \mapsto$ `Formalism.Q3.galSign α σ` is bijective;
4. that map is multiplicative.

## D10. `Formalism.Q3.HostFrob`

This is a proposition with no top-level parameters.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.Hyp3 q`, for every field $E$ lying in `Type 0` with a number-field structure, and for every $\alpha : \mathrm{Fin}\,3 \to E$ with `Formalism.Q3.IsHost q α`, for every prime $p$ such that $p\neq q_i$ for all $i$, and for every prime ideal $P$ of $\mathcal O_E$ lying over $(p)$, the following hold:

1. there exists $\sigma \in \operatorname{Gal}(E/\mathbb Q)$ which is an arithmetic Frobenius at $P$ over $\mathbb Z$;
2. for every $\sigma \in \operatorname{Gal}(E/\mathbb Q)$, $\sigma$ is an arithmetic Frobenius at $P$ over $\mathbb Z$ if and only if for every $i$, the integer value of `Formalism.Q3.galSign α σ` at $i$ equals `Formalism.Q3.chiQ (q i) p`, where $p$ is regarded as an integer.

## D11. `Formalism.Q3.HostConj`

This is a proposition with no top-level parameters.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.Hyp3 q`, for every field $E$ lying in `Type 0` with a number-field structure, and for every $\alpha : \mathrm{Fin}\,3 \to E$ with `Formalism.Q3.IsHost q α`, all of the following hold:

1. for every ring homomorphism $\varphi : E \to \mathbb C$ and every $\sigma \in \operatorname{Gal}(E/\mathbb Q)$, the condition that $\varphi(\sigma x)=\overline{\varphi(x)}$ for all $x\in E$ is equivalent to `Formalism.Q3.galSign α σ = Formalism.Q3.cc`;
2. $E$ is a CM field;
3. for every CM-field structure on $E$, the complex conjugation of $E$, restricted to a $\mathbb Q$-algebra automorphism, has sign vector `Formalism.Q3.cc`;
4. the degree of the maximal real subfield of $E$ over $\mathbb Q$ is $4$;
5. for every $x\in E$, $x$ lies in the maximal real subfield of $E$ if and only if every $\sigma \in \operatorname{Gal}(E/\mathbb Q)$ with `Formalism.Q3.galSign α σ = Formalism.Q3.cc` fixes $x$;
6. the intermediate field generated over $\mathbb Q$ by $\alpha_0\alpha_1$ and $\alpha_1\alpha_2$, viewed as a subfield of $E$, equals the maximal real subfield of $E$.

## D12. `Formalism.Q3.HostQuad`

This is a proposition with no top-level parameters.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.Hyp3 q`, for every field $E$ lying in `Type 0` with a number-field structure, and for every $\alpha : \mathrm{Fin}\,3 \to E$ with `Formalism.Q3.IsHost q α`, the following hold:

1. for every intermediate field $K$ of $E$ over $\mathbb Q$, the degree $[K:\mathbb Q]$ is $2$ if and only if there exists a nonempty finite subset $S$ of the index set such that $K$ is generated over $\mathbb Q$ by $\prod_{i\in S}\alpha_i$.

2. for every nonempty finite subset $S$ of the index set:
   - $(\prod_{i\in S}\alpha_i)^2$ equals the image in $E$ of the integer $\prod_{i\in S}(-q_i)$;
   - the degree over $\mathbb Q$ of the intermediate field generated by $\prod_{i\in S}\alpha_i$ is $2$;
   - for every $\sigma \in \operatorname{Gal}(E/\mathbb Q)$, $\sigma$ fixes every element of that intermediate field if and only if `Formalism.Q3.chiS S` applied to `Formalism.Q3.galSign α σ` is $1$;
   - every ring homomorphism from that intermediate field to $\mathbb C$ is real in the sense of `ComplexEmbedding.IsReal` if and only if the cardinality of $S$ is even.

## D13. `Formalism.Q3.HostUnram`

This is a proposition with no top-level parameters.

It asserts that for every natural number $k$ and every $q : \mathrm{Fin}\,k \to \mathbb N$, if $2\le k$, every $q_i$ is prime and congruent to $3$ modulo $4$, and $q$ is injective, then for every field $E$ lying in `Type 0` with a number-field structure, every $\alpha : \mathrm{Fin}\,k \to E$ with `Formalism.Q3.IsMQ` applied to the integer sequence $-q_i$, and every nonzero prime ideal $P$ of $\mathcal O_E$, the following hold:

1. for every $\sigma \in \operatorname{Gal}(E/\mathbb Q)$, if `Formalism.Q3.galSign α σ` is the constant vector with value $-1$, then there exists $x\in \mathcal O_E$ such that $\sigma(x)-x$ is not in $P$;
2. the ramification index of $P$ over the ring of integers of the maximal real subfield of $E$ is $1$.

## D14. `Formalism.Q3.HostInertia`

This is a proposition with no top-level parameters.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.Hyp3 q`, for every field $E$ lying in `Type 0` with a number-field structure, and for every $\alpha : \mathrm{Fin}\,3 \to E$ with `Formalism.Q3.IsHost q α`, for every $i$, every prime ideal $P$ of $\mathcal O_E$ lying over $(q_i)$, and every $\sigma \in \operatorname{Gal}(E/\mathbb Q)$, one has:

$$
\sigma(x)-x\in P \text{ for every }x\in \mathcal O_E
$$

if and only if

$$
\text{the sign vector of }\sigma\text{ is }1
\quad\text{or}\quad
\text{the sign vector of }\sigma\text{ is }\texttt{Formalism.Q3.e3}\; i.
$$

Here $1$ denotes the identity vector of the group $\mathrm{Fin}\,3 \to \mathbb Z^\times$.

## D15. `Formalism.Q3.HostDecompSub`

This is a proposition with no top-level parameters.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.HostPrimes q`, for every field $E$ lying in `Type 0` with a number-field structure, and for every $\alpha : \mathrm{Fin}\,3 \to E$ with `Formalism.Q3.IsHost q α`, for every $i$, and every prime ideal $P$ of $\mathcal O_E$ lying over $(q_i)$, the following hold:

1. for every $\sigma$ in the stabilizer of $P$ under the natural action of $\operatorname{Gal}(E/\mathbb Q)$, the sign vector `Formalism.Q3.galSign α σ` belongs to `Formalism.Q3.modelDecomp q i`;
2. for every $\sigma \in \operatorname{Gal}(E/\mathbb Q)$, if `Formalism.Q3.galSign α σ = Formalism.Q3.cc`, then $\sigma$ is not in the stabilizer of $P$.

## D16. `Formalism.Q3.HostDecompEq`

This is a proposition with no top-level parameters.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.HostPrimes q`, for every field $E$ lying in `Type 0` with a number-field structure, and for every $\alpha : \mathrm{Fin}\,3 \to E$ with `Formalism.Q3.IsHost q α`, for every $i$, and every prime ideal $P$ of $\mathcal O_E$ lying over $(q_i)$, every element $g$ of `Formalism.Q3.modelDecomp q i` is realized as `Formalism.Q3.galSign α σ` for some $\sigma$ in the stabilizer of $P$ under $\operatorname{Gal}(E/\mathbb Q)$.

## D17. `Formalism.Q3.HostUnramOutside`

This is a proposition with no top-level parameters.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.Hyp3 q`, for every field $E$ lying in `Type 0` with a number-field structure, and for every $\alpha : \mathrm{Fin}\,3 \to E$ with `Formalism.Q3.IsHost q α`, for every prime $p$ such that $p\neq q_i$ for all $i$, and every prime ideal $P$ of $\mathcal O_E$ lying over $(p)$, the ramification index of $P$ over $\mathbb Z$ is $1$.

## D18. `Formalism.Q3.HostMu`

This is a proposition with no top-level parameters.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.Hyp3 q` and such that $q_i\neq 3$ for every $i$, for every field $E$ lying in `Type 0` with a number-field structure, and for every $\alpha : \mathrm{Fin}\,3 \to E$ with `Formalism.Q3.IsHost q α`, every $\zeta\in E$ that is a root of unity—meaning there exists a positive natural number $n$ with $\zeta^n=1$—satisfies $\zeta=1$ or $\zeta=-1$.

## D19. `Formalism.Q3.HostEmb`

This is a proposition with no top-level parameters. It is stated in a classical context.

It asserts that for every $q : \mathrm{Fin}\,3 \to \mathbb N$ satisfying `Formalism.Q3.Hyp3 q`, for every field $E$ lying in `Type 0` with a number-field structure, for every $\alpha : \mathrm{Fin}\,3 \to E$ with `Formalism.Q3.IsHost q α`, and for every ring homomorphism $\varphi_0 : E \to \mathbb C$, the following hold:

1. the map sending $\sigma \in \operatorname{Gal}(E/\mathbb Q)$ to the composite $\varphi_0\circ\sigma$ is a bijection from the Galois group onto the set of ring homomorphisms $E\to\mathbb C$;

2. for every $\sigma,\tau \in \operatorname{Gal}(E/\mathbb Q)$, if `Formalism.Q3.galSign α τ = Formalism.Q3.cc`, then
   

$$
\varphi_0\circ(\tau\sigma)
   =
   \overline{\varphi_0\circ\sigma},
$$

   where the conjugation is pointwise complex conjugation on the values in $\mathbb C$;

3. for every finite set $\Phi$ of elements of `Formalism.Q3.Gal3`, the proposition `Formalism.Q3.IsCMTypeG Formalism.Q3.cc Φ` holds if and only if `Formalism.Q3.IsCMTypeEmb` holds for the finite set of embeddings obtained by taking those $\sigma\in \operatorname{Gal}(E/\mathbb Q)$ whose sign vector `Formalism.Q3.galSign α σ` lies in $\Phi$, and then composing $\varphi_0$ with each such $\sigma$.
