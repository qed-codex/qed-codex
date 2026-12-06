---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SubexpSetupFrames.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpSetupFrames.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpSetupFrames.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Frame and value rules for the actual setup copy/cleanup routines. 

### `copyMany_value`

 Distinct empty destinations receive the original source words. The source
locations are disjoint from every destination, so earlier copies preserve them. 
