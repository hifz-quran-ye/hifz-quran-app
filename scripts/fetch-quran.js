const fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getSurah(n, edition) {
  for (let t = 1; t <= 8; t++) {
    try {
      const r = await fetch(`https://api.alquran.cloud/v1/surah/${n}/${edition}`);
      const j = await r.json();
      if (j.data && j.data.ayahs) return j.data;
    } catch (e) {}
    console.log('retry', n, edition, t);
    await sleep(3000 * t);
  }
  throw new Error('failed surah ' + n + ' ' + edition);
}
(async () => {
  const surahs = [];
  for (let n = 1; n <= 114; n++) {
    const u = await getSurah(n, 'quran-uthmani');
    await sleep(400);
    const s = await getSurah(n, 'quran-simple');
    await sleep(400);
    surahs.push({
      n,
      name: u.name.replace('سورة ', ''),
      ayahs: u.ayahs.map(a => a.text),
      simple: s.ayahs.map(a => a.text)
    });
    console.log('surah', n);
  }
  fs.writeFileSync('www/quran.json', JSON.stringify({ surahs }));
  console.log('done');
})();
