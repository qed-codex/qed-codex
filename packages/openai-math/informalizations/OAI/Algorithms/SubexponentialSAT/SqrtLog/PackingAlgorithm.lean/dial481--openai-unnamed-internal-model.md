---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/PackingAlgorithm.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PackingAlgorithm.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PackingAlgorithm.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A deterministic conditional-expectation algorithm with at most four word reads per term. 

### `computedWords`

 Actual finite word search. It evaluates only local completions at each choice. 

### `computedWordsCounted`

 Same search instrumented by the number of local term evaluations. 
