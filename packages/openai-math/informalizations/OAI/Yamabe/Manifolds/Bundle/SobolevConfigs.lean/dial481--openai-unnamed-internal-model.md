---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/SobolevConfigs.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/SobolevConfigs.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/SobolevConfigs.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sobolev configuration calculus

The local predicate on families, MixedConfigWithin, is accessible entirely through
connection and vector bundle APIs. In particular one can replace it by MixedSectionWithin
of the configuration difference from a fixed sufficiently smooth reference
field. This applies to our smooth default connection capped with zero spinor,
so on compact base we get the local/global criterion: a smooth family of
Sobolev configurations is the same as a family that is locally mixed around
each spatial point. See `sw_iff_xMixW`.

Ordinary joint smoothness implies mixed regularity, so we can smoothly load
any jointly smooth family into the Sobolev setting. Conversely the identity
family of Sobolev configurations is locally mixed, hence jointly smooth up
to (Sobolev order − 3).

