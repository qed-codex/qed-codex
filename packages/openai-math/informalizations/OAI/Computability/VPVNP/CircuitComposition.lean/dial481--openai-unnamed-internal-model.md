---
{
  "module": "OAI/Computability/VPVNP/CircuitComposition.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CircuitComposition.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CircuitComposition.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Composition of exact arithmetic circuits

Concatenating two topologically ordered programs preserves their internal wires. A final
binary gate then computes the chosen operation on the two designated outputs.


### `Ref.reindex`

 Renumber the gate references while preserving scalar and variable inputs. 

### `Program.append`

 Append the gates of the second program after those of the first program. 

### `Circuit.combine`

 Combine the outputs of two circuits using one additional binary gate. 
