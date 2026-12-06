---
{
  "module": "OAI/Yamabe/Sobolev/HilbertSections.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/HilbertSections.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/HilbertSections.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Hilbert spaces of sections

Shared by the local Fourier sequence spaces and the global Sobolev spaces. The user provides
a membership predicate on E-valued functions. The only data needed are that the predicate is
representable as the image of a Hilbert space by a pointwise continuous linear map. This
determines a Hilbert topology on the space of such functions.

- `OAI.Yamabe.Sobolev.HilbertSections p`: subtype for the predicate `p`
- `[Yamabe.Sobolev.HasHilbertTopology p]`: induces the Hilbert instances
- `Yamabe.Sobolev.HasHilbertTopology.of_range`: constructor from an image
- `Yamabe.Sobolev.HilbertSections.eval`: continuous linear evaluation
- `Yamabe.Sobolev.HilbertSections.lift`: closed graph lifting into the space

Definitional guarantees: pointwise linear operations and projection (`.val` is also CoeFun).
No guarantees about the norm; it is only canonical up to equivalence.


### `HilbertSections`

 Subtype wrapper with its own topology. 

### `HasHilbertTopology`

 Hilbertizable function space predicate. Use `HasHilbertTopology.of_range`. 

### `eval`

 Evaluation as a continuous linear map. 

### `lift`

 Assemble from pointwise continuous linear maps. 
