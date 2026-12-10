// เวอร์ชันของเว็บที่ deploy อยู่ตอนนี้ (commit ที่ Cloudflare Pages build)
// หน้าเว็บที่เปิดค้างไว้ใช้เช็กว่ามีของใหม่ไหม (js/update.js) ห้าม cache ไม่งั้นจะไม่รู้ว่ามีเวอร์ชันใหม่
export function onRequest({ env }) {
  return new Response(JSON.stringify({ v: env.CF_PAGES_COMMIT_SHA || null }), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
