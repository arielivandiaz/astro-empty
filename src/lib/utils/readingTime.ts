/**
 * readingTime - Calculadora de tiempo de lectura inteligente
 * 
 * Estima el tiempo de lectura de un contenido basándose en el promedio
 * de velocidad de lectura humana y ajustando por elementos visuales.
 * 
 * @param content - Contenido de texto (puede incluir HTML/Markdown)
 * @returns string - Tiempo estimado de lectura formateado
 * 
 * Ejemplos de uso:
 * ```typescript
 * readingTime("Este es un texto corto")              // "01 Min read"
 * readingTime(blogPost.content)                      // "05 Mins read"
 * readingTime(longArticle)                          // "12 Mins read"
 * ```
 * 
 * Algoritmo basado en investigación:
 * - ✅ Velocidad promedio: 275 palabras por minuto
 * - ✅ Ajuste por imágenes (tiempo adicional para procesarlas)
 * - ✅ Factor decreciente para múltiples imágenes
 * - ✅ Formato consistente con ceros iniciales
 * 
 * Cálculos específicos:
 * - Cada imagen añade ~4 segundos base
 * - Primera imagen: +12 segundos
 * - Imágenes adicionales: tiempo decreciente (11, 10, 9... hasta 3 segundos)
 * - Justificación: primera imagen capta más atención, las siguientes menos
 */
const readingTime = (content: string): string => {
  // Configuración: Palabras Por Segundo (WPS)
  // 275 palabras/minuto ÷ 60 segundos = ~4.58 palabras/segundo
  // Basado en el promedio de velocidad de lectura adulta
  const WPS = 275 / 60;

  // Contadores para análisis del contenido
  let images = 0;              // Número de imágenes encontradas
  const regex = /\w/;          // Regex para identificar palabras válidas

  // Paso 1: Contar palabras válidas e imágenes
  let words = content.split(" ").filter((word) => {
    // Detectar imágenes en el contenido (tags <img>)
    if (word.includes("<img")) {
      images += 1;
    }
    // Solo contar palabras que contengan caracteres alfanuméricos
    return regex.test(word);
  }).length;

  // Paso 2: Ajustar el conteo de palabras por presencia de imágenes
  // Cada imagen "reemplaza" ~4 palabras en términos de tiempo de procesamiento
  let imageAdjust = images * 4;
  
  // Paso 3: Calcular tiempo adicional por imágenes
  let imageSecs = 0;           // Segundos adicionales por imágenes
  let imageFactor = 12;        // Factor inicial para la primera imagen
  
  // Algoritmo de tiempo decreciente para imágenes múltiples
  // Primera imagen: 12 segundos, segunda: 11s, tercera: 10s, etc.
  // Mínimo de 3 segundos por imagen adicional
  while (images) {
    imageSecs += imageFactor;
    if (imageFactor > 3) {
      imageFactor -= 1;      // Decrementar factor hasta mínimo de 3
    }
    images -= 1;
  }

  // Paso 4: Calcular tiempo total de lectura
  // Fórmula: ((palabras_ajustadas / WPS) + tiempo_imágenes) / 60
  const minutes = Math.ceil(((words - imageAdjust) / WPS + imageSecs) / 60);

  // Paso 5: Formatear la salida con formato consistente
  if (minutes < 10) {
    if (minutes < 2) {
      // Singular para 1 minuto, con cero inicial
      return "0" + minutes + ` Min read`;
    } else {
      // Plural para 2-9 minutos, con cero inicial
      return "0" + minutes + ` Mins read`;
    }
  } else {
    // Para 10+ minutos, sin cero inicial
    return minutes + ` Mins read`;
  }
};

export default readingTime;
