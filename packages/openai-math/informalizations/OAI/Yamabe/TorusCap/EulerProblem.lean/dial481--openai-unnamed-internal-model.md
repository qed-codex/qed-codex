---
{
  "module": "OAI/Yamabe/TorusCap/EulerProblem.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerProblem.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerProblem.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Euler number data

Suppose `η : H → G` is a closed embedding of Lie groups, with
finite-dimensional compact quotient `H\G`. A representation `σ`
of H on V gives an associated vector bundle over `H\G`.

This file defines the Euler data used to relate a pair of counts:
a flag problem with an additional row with values in V, and
the unflagged problem. We use **relative orientations** of the
base `H\G` and the vector bundle. These follow from identifying
Lie(G)/Lie(H) with V as real vector spaces in such a way that
the two H-actions there are elementwise orientation-compatible.

The Euler number we need will always come equipped with a
*certificate*: an explicit section, transverse to zero, and with
a list of its zeros, each with positive relative orientation.


### `FlagSplit`

 Lie(H) embeds in Lie(G) with quotient V. 

### `EulerProblem`

 Data certifying Euler number N (for V finite dimensional). 

### `EulerProblem.cocompact`

 The quotient is compact. 

### `EulerProblem.components`

 Every component of G comes from H. 

### `EulerProblem.sign`

 The adjoint/representation actions have the same determinant sign. 

### `EulerProblem.s`

 A section. 

### `EulerProblem.ds`

 Root derivative: nonsingular, preserving orientation. 
