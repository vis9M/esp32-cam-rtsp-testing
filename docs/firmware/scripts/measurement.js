
(() => {
    const ws = temp1;
    const startAt = Date.parse("REPLACE_WITH_START_TIME");
    const duration = 300000;
    const stream = new URL(ws.url).searchParams.get("src");
    const delay = startAt - Date.now();

    if (!Number.isFinite(startAt) || delay <= 0) {
        console.error("Set a valid future start time.");
        return;
    }

    if (ws.readyState !== 1) {
        console.error("WebSocket is not open.");
        return;
    }

    console.log("Scheduled:", stream);
    console.log("Start time:", new Date(startAt).toISOString());
    console.log("Starting in", (delay / 1000).toFixed(1), "seconds");

    setTimeout(() => {
        if (ws.readyState !== 1) {
            console.error("WebSocket closed before measurement.");
            return;
        }

        const start = performance.now();
        const actualStart = new Date().toISOString();
        const frames = [];
        let invalid = 0;
        let interrupted = false;

        function onClose() {
            interrupted = true;
        }

        function onMessage(e) {
            const elapsed = performance.now() - start;

            if (elapsed >= duration) return;
            if (!(e.data instanceof ArrayBuffer)) return;

            const data = new Uint8Array(e.data);
            const n = data.length;

            if (
                n >= 4 &&
                data[0] === 255 &&
                data[1] === 216 &&
                data[n - 2] === 255 &&
                data[n - 1] === 217
            ) {
                frames.push({
                    time: elapsed,
                    bytes: n
                });
            } else {
                invalid++;
            }
        }

        ws.addEventListener("message", onMessage);
        ws.addEventListener("close", onClose);

        console.log("Measurement started:", stream);

        setTimeout(() => {
            ws.removeEventListener("message", onMessage);
            ws.removeEventListener("close", onClose);

            const gaps = frames.slice(1).map(
                (f, i) => f.time - frames[i].time
            );

            const mean = gaps.length
                ? gaps.reduce((a, b) => a + b, 0) / gaps.length
                : 0;

            const sd = gaps.length > 1
                ? Math.sqrt(gaps.reduce(
                    (a, b) => a + (b - mean) ** 2, 0
                ) / (gaps.length - 1))
                : 0;

            const bytes = frames.reduce(
                (a, f) => a + f.bytes, 0
            );

            const allGaps = frames.length
                ? [
                    frames[0].time,
                    ...gaps,
                    duration - frames[frames.length - 1].time
                ]
                : [duration];

            window.measurementSummary = {
                "Stream": stream,
                "Scheduled start (UTC)": new Date(startAt).toISOString(),
                "Actual start (UTC)": actualStart,
                "Duration (s)": duration / 1000,
                "Received JPEG frames": frames.length,
                "Average FPS":
                    (frames.length / (duration / 1000)).toFixed(3),
                "Average interval (ms)": gaps.length
                    ? mean.toFixed(2) : "N/A",
                "Minimum interval (ms)": gaps.length
                    ? Math.min(...gaps).toFixed(2) : "N/A",
                "Maximum interval (ms)": gaps.length
                    ? Math.max(...gaps).toFixed(2) : "N/A",
                "Interval standard deviation (ms)": gaps.length > 1
                    ? sd.toFixed(2) : "N/A",
                "Gaps over 1 second": gaps.filter(
                    g => g > 1000
                ).length,
                "Longest gap including boundaries (ms)":
                    Math.max(...allGaps).toFixed(2),
                "Total JPEG bytes": bytes,
                "Total JPEG data (MB)": (bytes / 1000000).toFixed(3),
                "Average JPEG data rate (kbps)":
                    (bytes * 8 / duration).toFixed(2),
                "Unrecognized binary messages": invalid,
                "Connection interrupted":
                    interrupted || ws.readyState !== 1
            };

            window.measurementRawCSV = [
                "frame_number,arrival_time_ms,interval_ms,bytes",
                ...frames.map((f, i) => [
                    i + 1,
                    f.time.toFixed(3),
                    i ? gaps[i - 1].toFixed(3) : "",
                    f.bytes
                ].join(","))
            ].join("\n");

            console.table(measurementSummary);
            console.log("Measurement completed.");
            console.log("Summary and raw data ready for export.");
        }, duration);
    }, delay);
})();

