---
{
  "module": "OAI/Yamabe/Uhlenbeck/ExtendConfiguration.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/ExtendConfiguration.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/ExtendConfiguration.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Extending monopole fields

Given limiting frames, extend configurations (`extend_config`) and
relative gauges (`extend_iso`). Uses a rotation connection for forming
the combined connection.


 ## Configurations and frames as germs 

### `undo_act`

 Undoing a gauge by the (new) frame. The new bundle needs
only coincide in one row. 

 ## Extending configurations 

### `Chart`

 Components of a limiting frame. 

### `Chart.join`

 In a limiting frame, in addition to the configuration, the
joint connection extends. 

### `Chart.config_ext`

 Local extension on the new bundle. 

 ## Relative gauges 
