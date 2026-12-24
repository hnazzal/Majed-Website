// يُشغَّل يدوياً بعد النشر على الإنتاج: node scripts/indexnow.mjs
// بلا --send يعرض الروابط فقط ولا يرسل شيئاً.
const SITE = "https://nuncera.tech";
const KEY = "55770c20c587661cd6e1d13b02c0b216";

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("sitemap is empty");

if (!process.argv.includes("--send")) {
  console.log(urlList.join("\n"));
  console.log(`${urlList.length} URLs. Add --send to submit.`);
} else {
  const res = await fetch("https://www.bing.com/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  console.log(res.status, res.statusText);
}
