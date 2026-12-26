export type PlatformId = "spotify" | "apple" | "soundcloud" | "youtube" | "deezer" | "tiktok" | "instagram" | "telegram" | "mail";
export type Platform = { id: PlatformId; name: string; href: string; detail: {en: string; uk: string} };
const platform = (id: PlatformId, name: string, href: string, en: string, uk: string): Platform => ({id,name,href,detail:{en,uk}});
export const artistMusic = [
  platform("spotify","Spotify","https://open.spotify.com/artist/3nTuhNtsxzV6yakWQ5rwvX","Official artist profile","Офіційний профіль артиста"),
  platform("apple","Apple Music","https://music.apple.com/artist/evelasting/1634217010","Explore the catalogue","Переглянути каталог"),
  platform("soundcloud","SoundCloud","https://soundcloud.com/evelasting1","Explore the archive","Переглянути архів"),
  platform("youtube","YouTube","https://youtube.com/@evelasting","Official channel","Офіційний канал"),
];
export const artistSocials = [
  platform("tiktok","TikTok","https://www.tiktok.com/@evelasting1","Behind the music","За музикою"),
  platform("instagram","Instagram","https://www.instagram.com/denis_zaitse.v/","Follow the journey","Стежити за історією"),
  platform("telegram","Telegram","https://t.me/evelasting1","Updates & releases","Новини та релізи"),
];
export const releaseMusic = [
  platform("spotify","Spotify","https://open.spotify.com/track/3Wv2bzPSonMY1P0m0cRn5S","Listen to the release","Слухати реліз"),
  platform("apple","Apple Music","https://music.apple.com/us/album/i-never-died/6851077188?i=6851077189","Listen to the release","Слухати реліз"),
  platform("deezer","Deezer","https://www.deezer.com/track/4496205801","Listen to the release","Слухати реліз"),
  platform("youtube","YouTube","https://www.youtube.com/watch?v=UM1Z6hYDSWE","Official audio","Офіційне аудіо"),
];
export const release = { title:"I NEVER DIED", artist:"Evelasting", cover:"/smartlinks/i-never-died.jpg", path:"/listen/i-never-died" };
