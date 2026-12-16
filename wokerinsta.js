export default {
    async fetch(request) {
        const url = new URL(request.url).searchParams.get("url") || "";
        if (!/^https:\/\/[a-z0-9.-]+\.(fbcdn\.net|cdninstagram\.com)\//i.test(url)) {
            return new Response("Bad URL", { status: 400 });
        }
        const range = request.headers.get("Range");
        const r = await fetch(url, { headers: range ? { Range: range } : {} });
        const headers = new Headers();
        ["content-type", "content-length", "content-range", "accept-ranges"].forEach(h => {
            const v = r.headers.get(h);
            if (v) headers.set(h, v);
        });
        headers.set("Access-Control-Allow-Origin", "*");
        headers.set("Cross-Origin-Resource-Policy", "cross-origin");
        return new Response(r.body, { status: r.status, headers });
    }
};