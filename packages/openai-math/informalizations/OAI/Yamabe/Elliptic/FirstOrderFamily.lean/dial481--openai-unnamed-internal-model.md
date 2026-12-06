---
{
  "module": "OAI/Yamabe/Elliptic/FirstOrderFamily.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/FirstOrderFamily.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/FirstOrderFamily.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Regularity of differential operators

A smoothly varying operator has smooth symbol, as a section of a vector
bundle; and it takes C^(n+1) families to C^n families.
Both are local statements. We work in frames, applying `leibniz_clm`.

We also show an operator with zero symbol is given by a bundle morphism.


 ### Smoothness of the symbol 

### `symbolLift_smooth`

 Smoothness of the lifted symbol as a bundle morphism. 

### `sym_regular`

 The symbol on sections preserves regularity. 

 ### Regularity 

### `regular`

 Joint regularity. 

### `pre`

 Precompose with a smoothly varying bundle morphism. 

### `regular`

 An operator takes C^(n+1) germs to C^n germs. 

 ### Zero symbol 

### `pointMap`

 Fiber map realizing an operator of zero symbol. 

 ### Example 

### `firstOrder_diff`

 The differential on vector-valued functions is a first-order operator. 
