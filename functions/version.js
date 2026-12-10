// เวอร์ชันของเว็บที่ deploy อยู่ตอนนี้ (commit ที่ Cloudflare Pages build) หน้าเว็บที่เปิดค้างไว้ใช้เช็กว่ามีของใหม่ไหม
// ห้าม cache เด็ดขาด ไม่งั้นจะไม่รู้ว่ามีเวอร์ชันใหม่
export function onRequest({ env }) {
  const v = env.CF_PAGES_COMMIT_SHA || env.CF_PAGES_DEPLOYMENT_ID || null;
  return new Response(JSON.stringify({ v, k: Object.keys(env).filter(k => k.startsWith('CF_')) }), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
