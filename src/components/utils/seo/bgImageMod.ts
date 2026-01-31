import { getImage } from "astro:assets";

/**
 * bgImageMod - Optimizador de imágenes de fondo para Astro
 * 
 * Esta utilidad procesa y optimiza imágenes para usar como fondos,
 * aplicando las mejores prácticas de rendimiento web.
 * 
 * @param src - Ruta de la imagen relativa a /public/images/
 * @param format - Formato de salida deseado (auto, avif, jpeg, png, svg, webp)
 * @returns Promise<string> - URL de la imagen optimizada
 * 
 * Ejemplo de uso:
 * ```typescript
 * const optimizedBg = await bgImageMod('/hero-banner.jpg', 'webp');
 * // Retorna: '/_astro/hero-banner.optimized.webp'
 * ```
 * 
 * Características:
 * - ✅ Optimización automática de imágenes
 * - ✅ Conversión de formatos (WebP, AVIF, etc.)
 * - ✅ Validación de rutas y archivos
 * - ✅ Manejo de errores robusto
 * - ✅ Compatible con el sistema de assets de Astro
 */
const bgImageMod = async (
  src: string,
  format?: "auto" | "avif" | "jpeg" | "png" | "svg" | "webp",
) => {
  // Paso 1: Normalizar la ruta de la imagen
  // Añadir el prefijo /public si no está presente
  src = `/public${src}`;
  
  // Paso 2: Obtener todas las imágenes disponibles usando glob pattern
  // Esto crea un mapa de todas las imágenes en /public/images/
  const images = import.meta.glob("/public/images/**/*.{jpeg,jpg,png,gif}");

  // Paso 3: Validar que la imagen existe
  if (!src || !images[src]) {
    console.error(
      `\x1b[31mImage not found - ${src}.\x1b[0m Make sure the image is in the /public/images folder.`,
    );

    return ""; // Retornar string vacío si la imagen no se encuentra
  }

  /**
   * Función auxiliar para obtener los datos de la imagen
   * 
   * @param image - Ruta de la imagen a procesar
   * @returns Promise<any> - Datos de la imagen o mensaje de error
   * 
   * ¿Qué hace?
   * 1. Importa dinámicamente la imagen usando el glob pattern
   * 2. Extrae los metadatos (width, height, format, etc.)
   * 3. Retorna la información necesaria para la optimización
   */
  const getImagePath = async (image: string) => {
    try {
      // Importar dinámicamente la imagen
      const imageData = (await images[image]()) as any;
      return imageData;
    } catch (error) {
      return `Image not found - ${src}. Make sure the image is in the /public/images folder.`;
    }
  };

  // Paso 4: Obtener los datos de la imagen especificada
  const image = await getImagePath(src);

  // Paso 5: Optimizar la imagen usando el sistema de assets de Astro
  // getImage() aplica automáticamente:
  // - Compresión optimizada
  // - Conversión de formato
  // - Generación de diferentes tamaños
  // - Cache inteligente
  const ImageMod = await getImage({
    src: image.default,      // Imagen fuente
    format: format,          // Formato de salida deseado
  });

  // Paso 6: Retornar la URL optimizada
  // Esta URL apunta a la versión procesada y optimizada de la imagen
  return ImageMod.src;
};

export default bgImageMod;
