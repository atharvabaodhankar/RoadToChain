// Tells Bing and other IndexNow search engines which pages are new or changed.
// Google does not use IndexNow. Run this only after a deploy.
//
//   node scripts/indexnow.mjs                 show what would be sent
//   node scripts/indexnow.mjs --send          send every page in the sitemap
//   node scripts/indexnow.mjs --send /faq     send only these paths
//
// The key is public by design: public/bc3043cde43144f1249090b71dcb1b2e.txt proves we own the site.
const HOST = "roadtochain.tech";
const KEY = "bc3043cde43144f1249090b71dcb1b2e";

const args = process.argv.slice(2);
const send = args.includes("--send");
const paths = args.filter((a) => a.startsWith("/"));

const urlList = paths.length
  ? paths.map((p) => `https://${HOST}${p}`)
  : [...(await (await fetch(`https://${HOST}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);

console.log(`${urlList.length} pages`, urlList.slice(0, 5));
if (!send) {
  console.log("Nothing sent. Add --send to submit.");
} else {
  const keyLocation = `https://${HOST}/${KEY}.txt`;
  const live = await fetch(keyLocation);
  if (!live.ok) throw new Error(`Deploy first: ${keyLocation} returned ${live.status}`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
  });
  console.log("IndexNow answered", res.status, "(200 or 202 means accepted)");
}
