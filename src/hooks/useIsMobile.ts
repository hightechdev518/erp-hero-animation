import { useEffect, useState } from 'react'

export default function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  )

  useEffect(() => {
    if (typeof window === 'undefined') return

    let timeoutId: ReturnType<typeof setTimeout> | undefined

    const update = () => {
      setIsMobile(window.innerWidth < 768)
    }

    const onResize = () => {
      if (timeoutId !== undefined) clearTimeout(timeoutId)
      timeoutId = setTimeout(update, 150)
    }

    update()

    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      if (timeoutId !== undefined) clearTimeout(timeoutId)
    }
  }, [])

  return isMobile
}
