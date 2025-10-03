// This is a Web Worker script
self.onmessage = (event) => {
    const url = event.data;

    const fetchAndPost = async () => {
        console.log("fetchAndPost");
        try {
            const res = await fetch(url);
            const json = await res.json();
            const a = new Map();
            Object.entries(json).forEach(([key, value]) => {
                a.set(key, value);
            })
            postMessage(a);
        } catch (err) {
            postMessage({ error: err.message });
        }
    };

    // poll every second
    setInterval(fetchAndPost, 1000);
};
