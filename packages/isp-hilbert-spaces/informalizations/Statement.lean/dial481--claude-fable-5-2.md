---
module: "Statement.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e53ec67e46d96bb67feeb979d0fc581684322b5e831add6b255c21c8d27f9718", "reformalizer": "gpt-6.2-sol", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

This short module only records statements; it contains four definitions and no theorems. It fixes the precise formal meaning of the invariant subspace problem for separable Hilbert spaces and of two forms of its negative answer. All of Mathlib is imported. The declarations live in the namespace `Statement`; no other namespaces are opened and nothing is marked noncomputable.

Notation. For a complex normed space $H$, $\mathcal{L}(H)$ is the type of continuous $\mathbb{C}$-linear maps from $H$ to itself. A *subspace* of $H$ is a term of `Submodule ℂ H`; $\bot$ is the zero subspace and $\top$ the whole space. A subspace $M$ is *closed* when its coercion to a subset of $H$ satisfies `IsClosed`. A subspace $M$ is *invariant* under $T$ when $\forall x\in M,\ Tx\in M$ (a universal quantifier bounded by membership in $M$). All types are in the lowest universe `Type`.

# The four definitions

**D1.** `Statement.L2` is a reducible abbreviation with no arguments, a term of `Type`: the type of elements of the Mathlib additive subgroup `lp` with exponent $2$ for the constant family, indexed by $\mathbb{N}$, all of whose members are $\mathbb{C}$. The coercion from the subgroup to its type of elements is written explicitly. This is the space $\ell^2$ of square summable complex sequences, with the normed group, inner product space and completeness structures that Mathlib provides.

**D2.** `Statement.OnL2` is a proposition (no arguments):
$$\exists\,T\in\mathcal{L}(\ell^2),\ \forall\,M\ \text{a subspace of}\ \ell^2,\quad M\ \text{closed}\ \to\ \big(\forall x\in M,\ Tx\in M\big)\ \to\ M=\bot\ \vee\ M=\top,$$
where $\ell^2$ is the type D1. The two hypotheses are curried implications in this order: closedness of the underlying set of $M$, then invariance. In words: some bounded operator on $\ell^2$ has only the two trivial closed invariant subspaces.

**D3.** `Statement.ISP` is a proposition (no arguments), the invariant subspace problem stated as a positive claim. It is a universal statement over: a type $H$ (an explicit binder), and then four instance binders in this order, namely a normed additive commutative group structure on $H$, a complex inner product space structure on $H$, completeness of $H$, and separability of $H$ as a topological space (`TopologicalSpace.SeparableSpace`). Under these, it asserts
$$\neg\,\text{FiniteDimensional}_{\mathbb{C}}(H)\ \to\ \forall\,T\in\mathcal{L}(H),\ \exists\,M\ \text{a subspace of}\ H,\quad M\ \text{closed}\ \wedge\ M\neq\bot\ \wedge\ M\neq\top\ \wedge\ \big(\forall x\in M,\ Tx\in M\big).$$
The four conjuncts are right nested in the displayed order. In words: every bounded operator on every infinite dimensional separable complex Hilbert space has a closed invariant subspace different from zero and from the whole space.

**D4.** `Statement.HilbertSpaceForm` is a proposition (no arguments), the negative answer in abstract form. It is a four-fold existential: there exist a type $H$, then an anonymous witness of a normed additive commutative group structure on $H$, then an anonymous witness of a complex inner product space structure on $H$, then an anonymous witness that $H$ is complete (in this order), such that
$$\text{SeparableSpace}(H)\ \wedge\ \neg\,\text{FiniteDimensional}_{\mathbb{C}}(H)\ \wedge\ \exists\,T\in\mathcal{L}(H),\ \forall\,M\ \text{a subspace of}\ H,\ M\ \text{closed}\to\big(\forall x\in M,\ Tx\in M\big)\to M=\bot\vee M=\top .$$
The conjunction is right nested, and its last member has exactly the shape of D2 with $H$ in place of $\ell^2$. In words: there is an infinite dimensional separable complex Hilbert space carrying a bounded operator whose only closed invariant subspaces are the two trivial ones.
