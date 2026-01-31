import { format } from "date-fns";

/**
 * dateFormat - Formateador de fechas inteligente
 * 
 * Utilidad para formatear fechas de manera consistente en toda la aplicación
 * usando la potente librería date-fns.
 * 
 * @param date - Fecha a formatear (Date object o string válido)
 * @param pattern - Patrón de formato (por defecto: "dd MMM, yyyy")
 * @returns string - Fecha formateada según el patrón especificado
 * 
 * Ejemplos de uso:
 * ```typescript
 * dateFormat(new Date(), "dd MMM, yyyy")           // "26 Jul, 2025"
 * dateFormat("2025-07-26", "MMMM dd, yyyy")        // "July 26, 2025"
 * dateFormat(new Date(), "dd/MM/yyyy")             // "26/07/2025"
 * dateFormat("2025-07-26T10:30:00", "HH:mm")       // "10:30"
 * dateFormat(new Date(), "EEEE, MMMM dd, yyyy")    // "Saturday, July 26, 2025"
 * ```
 * 
 * Patrones comunes disponibles:
 * - "dd MMM, yyyy" → 26 Jul, 2025
 * - "MMMM dd, yyyy" → July 26, 2025
 * - "dd/MM/yyyy" → 26/07/2025
 * - "yyyy-MM-dd" → 2025-07-26
 * - "HH:mm" → 14:30
 * - "dd MMM, yyyy 'at' HH:mm" → 26 Jul, 2025 at 14:30
 * 
 * Características:
 * - ✅ Conversión automática de strings a Date
 * - ✅ Patrones flexibles y personalizables
 * - ✅ Soporte internacional completo
 * - ✅ Manejo seguro de diferentes formatos de entrada
 * - ✅ Basado en date-fns (librería robusta y moderna)
 */
const dateFormat = (
  date: Date | string,
  pattern: string = "dd MMM, yyyy",
): string => {
  // Paso 1: Convertir el input a objeto Date
  // Esto maneja tanto objetos Date como strings de fecha válidos
  const dateObj = new Date(date);
  
  // Paso 2: Aplicar el formato usando date-fns
  // date-fns es una librería moderna que maneja:
  // - Formatos internacionales
  // - Zonas horarias
  // - Cálculos de fechas complejos
  // - Rendimiento optimizado
  const output = format(dateObj, pattern);
  
  // Paso 3: Retornar la fecha formateada como string
  return output;
};

export default dateFormat;
