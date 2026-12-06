---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/CuttingWindow.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingWindow.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/CuttingWindow.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Describe one side of the cut using a "window" that sees from global Sobolev
fields into the equation germs on the cylinder. A window needn't encode any
global features beyond those fields and their jets. Constructing it on each
piece lets all triangular calculations be done away from bundle internals,
without manipulating changes of chart or reference fields.


### `Frame`

 Data shared by the two windows, including cylinder equation coefficients
and boundary readouts. 

### `JetTraces`

 Readout to the cylinder in the collar trivialization, and its jets. 

### `shift`

 Reindex without changing coefficients. 

### `adjust`

 Infinitesimal Dirichlet gauge adjusting the normal jet at index k and
fixing all lower indices, regardless of the field. 
