import { useEffect, useState } from 'react'
import { FDROID_ADD_URL } from '../site'

/**
 * "Add to F-Droid": on an Android phone it opens F-Droid (or Droid-ify, Neo Store) straight at
 * "add repository" for Lumen's repo. Elsewhere that link does nothing, so it goes to the download
 * page's F-Droid section, with the QR code to scan. `place` tells the Umami event which button.
 */
export function FdroidButton({ place, ghost = false }: { place: string; ghost?: boolean }) {
  const [href, setHref] = useState('/download#fdroid')
  useEffect(() => {
    if (/Android/i.test(navigator.userAgent)) setHref(FDROID_ADD_URL)
  }, [])
  return (
    <a className={ghost ? 'button button--ghost' : 'button'} href={href} data-umami-event="fdroid-add" data-umami-event-place={place}>
      Add to F-Droid
    </a>
  )
}
