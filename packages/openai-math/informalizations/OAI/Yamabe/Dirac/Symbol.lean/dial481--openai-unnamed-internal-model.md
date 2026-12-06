---
{
  "module": "OAI/Yamabe/Dirac/Symbol.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Dirac/Symbol.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Dirac/Symbol.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Equivariant chiral symbols

This file defines **algebraic data only** on model fibers: two representations
and an equivariant symbol. Optional metric adjoint data and Clifford relations
lead to `CliffordAction` and `CliffordPair`, convenient for equivariant elliptic operators.
Intended setting: finite-dimensional spaces throughout (but not required
for these definitions).


### `EquivariantSymbol`

 The rotation action is orthogonal and the symbol σ is equivariant.
Here `rot`, `ρ`, `τ` are representations on rotation space E (frame or
solder space), source S and target T, respectively. 

### `Clifford`

 One side of the Clifford identity (useful also for nonsquare σ). 

### `AdjointSymbols`

 Adjoint symbol package, without Clifford law. 

### `CliffordAction`

 Possibly nonsquare Clifford symbol package. 

### `CliffordPair`

 Two-sided Clifford symbol package. 

### `CliffordPair.flip`

 The other chirality. 

### `contractSymbol`

 Symbol-trace contraction, e.g. `cntr σ a = ∑ i, σ (b i) (a (b i))`
in an orthonormal basis of E. 

### `contract`

 Symbol contraction on forms on a different space F, precomposing
with the inverse solder. 
