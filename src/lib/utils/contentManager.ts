/**
 * contentManager - Gestor simple de contenido JSON
 * 
 * Función genérica para cargar cualquier archivo JSON desde la carpeta config/
 * Sin tipos TypeScript complejos, más simple y flexible.
 * 
 * @param fileName - Nombre del archivo JSON (sin extensión)
 * @returns Datos del JSON como objeto JavaScript
 */

/**
 * Carga cualquier archivo JSON desde la carpeta config/
 * 
 * @param fileName - Nombre del archivo JSON (sin extensión)
 * @returns Promise<any> - Contenido del archivo JSON
 * 
 * Ejemplos de uso:
 * ```javascript
 * const homepage = await getContent("homepage");
 * const services = await getContent("services");
 * const config = await getContent("config");
 * const aboutUs = await getContent("about-us");
 * ```
 */
export async function getContent(fileName: string) {
  try {
    // Intentar con diferentes rutas
    let contentData;
    
    try {
      // Primero intentar con @/config/
      contentData = await import(/* @vite-ignore */ `@/config/${fileName}.json`);
    } catch (firstError) {
      try {
        // Si falla, intentar con ruta relativa
        contentData = await import(/* @vite-ignore */ `../../config/${fileName}.json`);
      } catch (secondError) {
        try {
          // Último intento con ruta desde src
          contentData = await import(/* @vite-ignore */ `/src/config/${fileName}.json`);
        } catch (thirdError) {
          throw new Error(`No se pudo cargar ${fileName}.json con ninguna ruta: ${firstError}, ${secondError}, ${thirdError}`);
        }
      }
    }
    
    if (!contentData || !contentData.default) {
      console.warn(`No content found in ${fileName}.json or file has no default export`);
      return {};
    }
    
    console.log(`✅ Successfully loaded ${fileName}.json`);
    return contentData.default;
  } catch (error) {
    console.error(`❌ Error loading ${fileName}.json:`, error);
    
    // Devolver un objeto vacío con las propiedades básicas esperadas si es homepage
    if (fileName === 'homepage') {
      return {
        banner: {
          title: "Cargando contenido...",
          content: "Contenido en proceso de carga",
          image: "/images/placeholder.jpg",
          button: { enable: false, label: "", link: "" }
        },
        service: {
          title: "Servicios",
          services: []
        }
      };
    }
    
    return {};
  }
}

/**
 * Función de conveniencia para la homepage (mantiene compatibilidad)
 */
export async function getHomepageContent() {
  return await getContent("homepage");
}

/**
 * Función de conveniencia para servicios (mantiene compatibilidad)
 */
export async function getServicesContent() {
  return await getContent("services");
}

/**
 * Función de conveniencia para contacto (mantiene compatibilidad)
 */
export async function getContactContent() {
  return await getContent("contact");
}
