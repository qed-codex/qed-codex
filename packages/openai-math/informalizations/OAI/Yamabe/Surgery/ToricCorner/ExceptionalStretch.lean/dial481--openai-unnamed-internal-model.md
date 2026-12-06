---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/ExceptionalStretch.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ExceptionalStretch.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ExceptionalStretch.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Stretching over moving pins

In a pin where the transverse width varies, our calibration is sensitive to one
torsion component (type (1,2)). Slow adjustment of pin widths alone is not
enough: if deepening X to width L, the y-pin must increase by comparable depth,
i.e., traverse an interval of comparable logarithmic length. We increase the metric
along the other direction, making N12 smaller.

Over positive transverse momentum y we pin x with width s=s(y). We increase the
dy² coefficient from 1/y² to k²/y² where k²=1+d b(x/s) and d=d log s/d log y ≥0 is
the speed and b is a bonus supported near the pin. For Kähler angles v, we use
v=V_s(x)+log y *unmodified*, so our weight grows with k. The dangerous
torsion component is governed by the curl of the U matrix. Measured
in the stretched geometry this is

    P² = [ d(2j+z j') / (k j) ]² + [ d b' / (√j k²) ]²

where z=x/s. Taking b huge on compact sets makes the first term uniformly small;
the support may be chosen wide enough to make |b'| arbitrarily small compared
to √j, making the second term small too. There are no d' terms.

All constants fixed here are universal: they are chosen before any other scale.


### `stretchFactor`

 Stretch factor k². 
