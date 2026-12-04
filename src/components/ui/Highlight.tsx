/** Met en valeur un fragment d'un titre avec la typographie éditoriale (serif italique verte). */
export default function Highlight({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>
  const [before, after] = text.split(highlight)
  return (
    <>
      {before}
      <span className="serif-accent pr-[0.05em]">{highlight}</span>
      {after}
    </>
  )
}
