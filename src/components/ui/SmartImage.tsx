import { useState, type ImgHTMLAttributes } from 'react'
import { asset, cx } from '../../lib/utils'

/** Image à chargement différé, décodage asynchrone et apparition en fondu. */
export default function SmartImage({
  src,
  className,
  priority = false,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { src: string; priority?: boolean }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      // Une image déjà en cache peut être prête avant que React n'écoute onLoad.
      ref={(el) => {
        if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true)
      }}
      src={asset(src)}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      className={cx('transition-[opacity,filter] duration-700', loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm', className)}
      {...rest}
    />
  )
}
