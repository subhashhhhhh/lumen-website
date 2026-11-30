export const GITHUB_URL = 'https://github.com/subhashhhhhh/Lumen'
export const DOWNLOAD_URL = `${GITHUB_URL}/releases/latest`
export const DISCORD_URL = 'https://discord.gg/peT62dhsNy'

/**
 * Adds Lumen to Obtainium with its settings filled in: the APK matching the phone's processor
 * (arm64 or x86_64, the two Lumen is released for). Obtainium's app-config link
 * (wiki.obtainium.imranr.dev/deep_links), straight to the app with no redirect through a
 * third-party page; it does nothing where Obtainium isn't installed.
 */
const obtainiumConfig = {
  id: 'com.subhashh.lumen',
  url: GITHUB_URL,
  author: 'subhashhhhhh',
  name: 'Lumen',
  additionalSettings: JSON.stringify({ autoApkFilterByArch: true }),
}
export const OBTAINIUM_URL = `obtainium://app/${encodeURIComponent(JSON.stringify(obtainiumConfig))}`

/** Lumen's own F-Droid repo (fdroid/publish.sh) and the fingerprint of the key that signs its index. */
export const FDROID_REPO = 'https://lumen-photos.app/fdroid/repo'
export const FDROID_FINGERPRINT = '82E180C3FC21FF6AF4B004CB492EAF9BA1661000B0325D794C42584058B8D729'
/** Opens "add repository" in F-Droid, Droid-ify and Neo Store. */
export const FDROID_ADD_URL = `fdroidrepos://lumen-photos.app/fdroid/repo?fingerprint=${FDROID_FINGERPRINT}`
