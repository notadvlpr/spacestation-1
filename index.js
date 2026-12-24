// SpaceStation 1 — Cmajor Custom View (index.js)
// Styled after the PlayStation 1 console chassis & vertical fader mockup

const PRESET_NAMES = [
    "ROOM",
    "STUDIO S",
    "STUDIO M",
    "STUDIO L",
    "HALL",
    "HALF ECHO",
    "SPACE ECHO",
    "CHAOS ECHO",
    "DELAY"
];

const HW_MODES = [
    "22.05k Q15",
    "22.05k FLT",
    "HOST CLEAN"
];

const FADERS = [
    {
        id: "preset",
        label: "PRESET",
        min: 0,
        max: 8,
        step: 1,
        defaultVal: 4,
        format: (v) => PRESET_NAMES[Math.round(v)] || "HALL"
    },
    {
        id: "mix",
        label: "MIX",
        min: 0,
        max: 100,
        step: 0.1,
        defaultVal: 35,
        format: (v) => `${Math.round(v)}%`
    },
    {
        id: "inputGain",
        label: "DRIVE",
        min: -12,
        max: 12,
        step: 0.1,
        defaultVal: 0,
        format: (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}dB`
    },
    {
        id: "wallScale",
        label: "DECAY",
        min: 0,
        max: 1.25,
        step: 0.01,
        defaultVal: 1.0,
        format: (v) => `${Math.round(v * 100)}%`
    },
    {
        id: "dampScale",
        label: "DAMP",
        min: 0.25,
        max: 2.5,
        step: 0.01,
        defaultVal: 1.0,
        format: (v) => `${v.toFixed(2)}x`
    },
    {
        id: "stereoWidth",
        label: "WIDTH",
        min: 0,
        max: 100,
        step: 1,
        defaultVal: 100,
        format: (v) => `${Math.round(v)}%`
    }
];

export default function createPatchView(patchConnection) {
    const root = document.createElement("div");
    root.style.cssText = `
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        user-select: none;
        -webkit-user-select: none;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        box-sizing: border-box;
        padding: 8px;
    `;

    // Outer PS1 Light-Grey Rounded Chassis
    const chassis = document.createElement("div");
    chassis.style.cssText = `
        width: 100%;
        max-width: 960px;
        height: 196px;
        background: #cecece;
        border-radius: 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 18px 34px;
        box-sizing: border-box;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), 0 4px 14px rgba(0,0,0,0.18);
    `;
    root.appendChild(chassis);

    // Left Medium-Grey Disc / Power Circle Button (cycles Hardware Mode on click)
    const circleBtn = document.createElement("div");
    circleBtn.title = "Click to cycle PS1 SPU Hardware Clock / Bit-Depth Mode";
    circleBtn.style.cssText = `
        width: 136px;
        height: 136px;
        min-width: 136px;
        border-radius: 50%;
        background: #979797;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        cursor: pointer;
        transition: transform 0.08s ease, background 0.15s ease;
        padding: 10px;
        box-sizing: border-box;
    `;
    circleBtn.addEventListener("mouseenter", () => {
        circleBtn.style.background = "#9e9e9e";
    });
    circleBtn.addEventListener("mouseleave", () => {
        circleBtn.style.background = "#979797";
    });
    circleBtn.addEventListener("mousedown", () => {
        circleBtn.style.transform = "scale(0.97)";
    });
    circleBtn.addEventListener("mouseup", () => {
        circleBtn.style.transform = "scale(1)";
    });

    const logoText = document.createElement("div");
    logoText.textContent = "SpaceStation 1";
    logoText.style.cssText = `
        color: #9bf5d0;
        font-weight: 800;
        font-size: 14px;
        letter-spacing: 0.4px;
        line-height: 1.15;
    `;

    const hwModeBadge = document.createElement("div");
    hwModeBadge.textContent = HW_MODES[0];
    hwModeBadge.style.cssText = `
        color: #9bf5d0;
        opacity: 0.85;
        font-weight: 700;
        font-size: 9.5px;
        letter-spacing: 0.6px;
        margin-top: 5px;
    `;

    circleBtn.appendChild(logoText);
    circleBtn.appendChild(hwModeBadge);
    chassis.appendChild(circleBtn);

    let currentHwMode = 0;
    circleBtn.addEventListener("click", () => {
        currentHwMode = (currentHwMode + 1) % 3;
        hwModeBadge.textContent = HW_MODES[currentHwMode];
        patchConnection?.sendEventOrValue("hwMode", currentHwMode);
    });

    // Fader Bank Container (6 Vertical Sliders)
    const faderBank = document.createElement("div");
    faderBank.style.cssText = `
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: space-evenly;
        margin-left: 24px;
        height: 100%;
    `;
    chassis.appendChild(faderBank);

    const faderControllers = {};

    FADERS.forEach((cfg) => {
        const col = document.createElement("div");
        col.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            width: 96px;
        `;

        // Interactive Track Wrapper
        const trackArea = document.createElement("div");
        trackArea.style.cssText = `
            position: relative;
            width: 82px;
            height: 132px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: ns-resize;
            touch-action: none;
        `;

        // Dark Vertical Slot Track
        const track = document.createElement("div");
        track.style.cssText = `
            width: 34px;
            height: 132px;
            background: #222222;
            border-radius: 6px;
            pointer-events: none;
        `;

        // Wide Dark-Charcoal Fader Thumb Cap
        const thumb = document.createElement("div");
        thumb.style.cssText = `
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            width: 80px;
            height: 22px;
            background: #333333;
            border-radius: 5px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 5px rgba(0,0,0,0.35);
            pointer-events: none;
        `;

        // Bright Sky-Blue Horizontal Indicator Line inside Cap
        const capLine = document.createElement("div");
        capLine.style.cssText = `
            width: 32px;
            height: 4px;
            background: #9ce2ff;
            border-radius: 2px;
        `;
        thumb.appendChild(capLine);

        // Compact Label & Value Readout below Fader
        const readout = document.createElement("div");
        readout.style.cssText = `
            margin-top: 6px;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.4px;
            color: #3a3a3a;
            text-align: center;
            white-space: nowrap;
        `;

        trackArea.appendChild(track);
        trackArea.appendChild(thumb);
        col.appendChild(trackArea);
        col.appendChild(readout);
        faderBank.appendChild(col);

        let currentValue = cfg.defaultVal;
        const trackHeight = 132;
        const thumbHeight = 22;
        const travel = trackHeight - thumbHeight;

        function renderValue(val) {
            currentValue = Math.max(cfg.min, Math.min(cfg.max, val));
            const norm = (currentValue - cfg.min) / (cfg.max - cfg.min);
            const topPx = (1 - norm) * travel;
            thumb.style.top = `${topPx}px`;
            readout.textContent = `${cfg.label}: ${cfg.format(currentValue)}`;
        }

        function setFromClientY(clientY) {
            const rect = trackArea.getBoundingClientRect();
            const relY = clientY - rect.top - thumbHeight * 0.5;
            const norm = 1 - Math.max(0, Math.min(1, relY / travel));
            let raw = cfg.min + norm * (cfg.max - cfg.min);
            if (cfg.step) {
                raw = Math.round(raw / cfg.step) * cfg.step;
            }
            raw = Number(raw.toFixed(4));
            renderValue(raw);
            patchConnection?.sendEventOrValue(cfg.id, currentValue);
        }

        let dragging = false;

        trackArea.addEventListener("pointerdown", (e) => {
            dragging = true;
            trackArea.setPointerCapture(e.pointerId);
            setFromClientY(e.clientY);
        });

        trackArea.addEventListener("pointermove", (e) => {
            if (!dragging) return;
            setFromClientY(e.clientY);
        });

        trackArea.addEventListener("pointerup", (e) => {
            if (!dragging) return;
            dragging = false;
            trackArea.releasePointerCapture(e.pointerId);
        });

        trackArea.addEventListener("dblclick", () => {
            renderValue(cfg.defaultVal);
            patchConnection?.sendEventOrValue(cfg.id, currentValue);
        });

        renderValue(cfg.defaultVal);
        faderControllers[cfg.id] = renderValue;
    });

    // Listen to parameter updates from host / DAW automation
    const listeners = {};
    FADERS.forEach((cfg) => {
        const fn = (value) => {
            if (faderControllers[cfg.id]) {
                faderControllers[cfg.id](value);
            }
        };
        listeners[cfg.id] = fn;
        patchConnection?.addParameterListener(cfg.id, fn);
        patchConnection?.requestParameterValue(cfg.id);
    });

    const hwListener = (value) => {
        currentHwMode = Math.max(0, Math.min(2, Math.round(value)));
        hwModeBadge.textContent = HW_MODES[currentHwMode];
    };
    patchConnection?.addParameterListener("hwMode", hwListener);
    patchConnection?.requestParameterValue("hwMode");

    return root;
}
