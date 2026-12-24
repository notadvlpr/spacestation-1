# SpaceStation 1

A **Cmajor** effect plugin emulating the **PlayStation 1 SPU hardware reverb** (Nocash PSX-SPX accurate), featuring 9 original Sony SDK presets, a 39-tap half-band FIR resampler, 16-bit Q15 fixed-point processing, and a custom **PS1-styled WebView UI** (`980×220`, resizable).

## Features

* **9 Authentic Sony SDK Presets:** `Room`, `Studio Small`, `Studio Medium`, `Studio Large`, `Hall`, `Half Echo`, `Space Echo`, `Chaos Echo`, and `Delay` — using the original `mBASE` buffer sizes and 32 SPU register values.
* **3 Hardware Modes (click the left disc button):**
  * **22.05 kHz + 16-Bit Q15 (`22.05k Q15`):** Authentic PS1 core rate with 39-tap half-band FIR down/upsampling and Q15 quantization.
  * **22.05 kHz Floating-Point (`22.05k FLT`):** Same 22.05 kHz FIR-resampled timing without Q15 quantization.
  * **Full-Rate Clean (`HOST CLEAN`):** Runs directly at the host sample rate with scaled delay offsets and IIR damping.
* **SPU Signal Chain:** 1-pole IIR-damped same-side and cross-channel wall reflections, 4-tap parallel early-echo comb filters, 2 cascaded all-pass filters, 0.25x internal headroom with soft-knee peak shaping, and a stereo-linked wet peak limiter (`-1.4 dBFS` ceiling).
* **Anti-Aliased Host Resampling:** 4-point Cubic Hermite interpolation between the host sample rate and 44.1 kHz, plus a 2-pole Butterworth 20 kHz pre-filter when the host rate exceeds 44.1 kHz.
* **Custom PS1 Fader UI:**
  * **Disc Button (left):** Cycles through the 3 hardware clock / bit-depth modes.
  * **6 Vertical Faders:** `PRESET`, `MIX` (`0–100%`), `DRIVE` (`-12` to `+12 dB`), `DECAY` (`0–125%` wall feedback scale), `DAMP` (`0.25–2.50x` damping scale), and `WIDTH` (`0–100%` Mid/Side stereo width). Double-click any fader to reset it to its default value.

## How to Use

1. **In a DAW:** Load the `.cmajorpatch` file inside the **Cmajor VST3/AU plugin** (or any Cmajor-compatible host).
2. **From the CLI:** Run `cmaj play <patch-name>.cmajorpatch` using the Cmajor command-line tools.
3. **Export as a native plugin or web bundle:**
   * VST3/AU/AAX via JUCE: `cmaj generate --target=juce <patch-name>.cmajorpatch`
   * CLAP: `cmaj generate --target=clap <patch-name>.cmajorpatch`
   * WebAudio HTML/JS/WASM: `cmaj generate --target=webaudio-html <patch-name>.cmajorpatch`

## Project Files

* `SpaceStation1.cmajor` — Main DSP processor (`SpaceStation1`)
* `index.js` — Custom PS1-styled WebView UI
* `*.cmajorpatch` — Cmajor v1 patch manifest (`com.spacestation.spacestation1`)

## License

MIT