/** CWTCH logosundaki iki kol. Ebeveyni `position: relative` olmalı. Dekoratiftir. */
export function Arms() {
  return (
    <>
      <span aria-hidden="true" className="arm arm-l" />
      <span aria-hidden="true" className="arm arm-r" />
    </>
  )
}

/** Butonlarda metnin yukarı kayıp alttan geri gelmesi için (hover "roll") */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}
