export async function onRequest(context) {
    // আপনার গোপন তথ্য এখানে (ইউজার এটা দেখতে পাবে না)
    const BIN_ID = "695d2a03d0ea881f40589201";
    const ACCESS_KEY = "$2a$10$mi7CRIHk6d.cqDfHdu5SKuoFP4qlnt3Vzb4DhO44jhwIt7XCx/thG";

    try {
        const response = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
            headers: {
                'X-Access-Key': ACCESS_KEY
            }
        });

        if (!response.ok) {
            return new Response(JSON.stringify({ error: "Failed to fetch data" }), { status: 500 });
        }

        const data = await response.json();

        return new Response(JSON.stringify(data), {
            headers: {
                "content-type": "application/json;charset=UTF-8",
                "Cache-Control": "no-store" // ডাটা যেন সবসময় ফ্রেশ থাকে
            },
        });

    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), { status: 500 });
    }

}
