const fs = require('fs');
async function getEdition(e) {
  const r = await fetch('https://api.alquran.cloud/v1/quran/' + e);
  const j = await r.json();
  return j.data.surahs;
}
(async () => {
  const u = await getEdition('quran-uthmani');
  const s = await getEdition('quran-simple');
  const surahs = u.map((surah, k) => ({
    n: surah.number,
    name: surah.name.replace('سورة ', ''),
    ayahs: surah.ayahs.map(a => a.text),
    simple: s[k].ayahs.map(a => a.text),
    pages: surah.ayahs.map(a => a.page),
    juzs: surah.ayahs.map(a => a.juz)
  }));
  fs.writeFileSync('www/quran.json', JSON.stringify({ surahs }));
  console.log('done', surahs.length);
})();
