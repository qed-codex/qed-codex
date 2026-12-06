---
{
  "module": "OAI/Yamabe/MomentMap/StabilizerDimension.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/StabilizerDimension.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/MomentMap/StabilizerDimension.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Infinitesimal identities for the companion coefficient representation

These are the commutator and symplectic identities used in the orbit arguments
of the companion paper. All actions and forms refer to the weight coordinates
of `MomentMap`.


### `adj`

 The adjoint of a complexified generator. 

### `bracket`

 Complex matrix commutator in the defining representations. 

### `bracket_act`

 The Lie algebra algebra action preserves commutators. 

### `pairingLinear`

 The Hermitian pairing as a functional of its second argument. 


# Isotropy at a zero of the companion moment

At a common zero of the moment the radial vector and all Hermitian orbit
tangent vectors have real Hermitian pairings and zero symplectic pairings.
This gives an alternative route to nonvanishing of the companion moment.


### `vanish_generators`

 Vanishing on the Hermitian basis implies vanishing on the complexification. 

### `moment_zero_iff`

 Express the concrete moment equations against arbitrary complex generators. 

### `radial_pairing`

 Pairing on the radial extension of the orbit tangent. 


# Dimension of a totally real isotropic subspace

If the Hermitian form is real and the symplectic form vanishes on a real
subspace W, the four real subspaces W, iW, JW, iJW form a direct sum.
We apply this inside the weights fixed by a diagonal Lie subalgebra.


### `extendFour`

 Scalar extension in the explicit quaternionic structure. 

### `isotropic_bound`

 Real dimension bound inside the fixed weight subspace. 
