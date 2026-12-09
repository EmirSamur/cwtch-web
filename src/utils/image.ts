/**
 * Yüklenen fotoğrafı küçültüp JPEG'e çevirir.
 * LocalStorage yaklaşık 5 MB ile sınırlı olduğu için her fotoğraf en fazla
 * 1280 px genişliğe indirilir (~100–200 KB).
 */
export const compressImage = (file: File, maxSize = 1280, quality = 0.72): Promise<string> =>
  new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error(`${file.name} bir görsel dosyası değil`))
      return
    }
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Dosya okunamadı'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error(`${file.name} açılamadı`))
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('Görsel işlenemedi'))
          return
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  })
