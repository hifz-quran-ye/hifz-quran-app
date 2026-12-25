const fs = require('fs');
async function getSurah(n, edition) {
  const r = await fetch(`https://api.alquran.cloud/v1/surah/${n}/${edition}`);
  const j = await r.json();
  return j.data;
}
(async () => {
  const surahs = [];
  for (let n = 1; n <= 114; n++) {
    const u = await getSurah(n, 'quran-uthmani');
    const s = await getSurah(n, 'quran-simple');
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
