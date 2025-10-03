# 🌍 Sistema Multilingüe de Análisis de Texto
## Stemming y Lematización con Detección Automática de Idioma

Un sistema web completo para analizar texto y aplicar técnicas de normalización (stemming y lematización) con **detección automática de idioma** y soporte para **inglés y español**. Incluye backend en Python con spaCy y frontend en React con Material-UI.

---

## 🚀 Características Principales

### 🌍 **Detección Automática de Idioma**
- **Inglés**: Procesamiento nativo con `en_core_web_sm` + PorterStemmer
- **Español**: Procesamiento nativo con `es_core_news_sm` + SnowballStemmer
- **Otros idiomas**: Fallback automático a inglés con procesamiento básico

### 📝 **Análisis de Texto Manual**
- Tokenización automática del texto
- Aplicación de stemming y lematización según el idioma detectado
- Comparación visual de resultados
- Estadísticas de frecuencia de palabras
- Información del idioma detectado y método usado
- Recomendación automática del mejor método

### 📊 **Análisis de Dataset Multilingüe**
- Procesamiento de archivos CSV y Excel (hasta 100MB)
- Soporte para datasets con múltiples idiomas
- Estadísticas globales del dataset
- Top 20 palabras más frecuentes
- Ejemplos de transformaciones con información de idioma
- Descarga del dataset procesado
- Optimizado para archivos grandes (100,000+ registros)

---

## 🛠️ Tecnologías Utilizadas

### Backend
- **Python 3.8+** - Lenguaje principal
- **Flask** - Framework web
- **spaCy** - Procesamiento avanzado de lenguaje natural
- **NLTK** - Stemming y lematización multilingüe
- **langdetect** - Detección automática de idioma
- **pandas** - Manipulación de datos
- **Flask-CORS** - Manejo de CORS

### Frontend
- **React 18** - Framework de interfaz
- **Material-UI** - Componentes de interfaz modernos
- **Axios** - Cliente HTTP
- **React Scripts** - Herramientas de desarrollo

---

## 📦 Instalación

### Prerrequisitos
- Python 3.8 o superior
- Node.js 16 o superior
- npm o yarn

### 1. Clonar el Repositorio
```bash
git clone <url-del-repositorio>
cd stemmingandlemmatization
```

### 2. Configurar el Backend

```bash
# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# En Windows:
venv\Scripts\activate
# En macOS/Linux:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt
```

### 3. Configurar el Frontend

```bash
# Instalar dependencias de Node.js
npm install
```

---

## 🚀 Ejecución

### Opción 1: Script Automático (Recomendado)
```bash
# Dar permisos de ejecución
chmod +x start.sh

# Ejecutar el sistema completo
./start.sh
```

### Opción 2: Manual

#### Terminal 1 - Backend
```bash
source venv/bin/activate
python app.py
```

#### Terminal 2 - Frontend
```bash
PORT=3001 npm start
```

### URLs del Sistema
- **Frontend**: http://localhost:3001
- **Backend**: http://localhost:5002
- **Health Check**: http://localhost:5002/api/health

---

## 📖 Manual de Usuario

### 🎯 **Acceso al Sistema**

1. **Abre tu navegador** y ve a: http://localhost:3001
2. **Verás la interfaz principal** con dos pestañas:
   - 📝 **Análisis de Texto Manual**
   - 📊 **Análisis de Dataset**

---

### 📝 **Análisis de Texto Manual**

#### **Paso 1: Escribir el Texto**
1. Ve a la pestaña **"📝 Análisis de Texto Manual"**
2. En el área de texto, escribe cualquier texto en **inglés o español**
3. Ejemplos de texto:
   - **Español**: "Los estudiantes están aprendiendo sobre procesamiento de lenguaje natural"
   - **Inglés**: "The students are learning about natural language processing"

#### **Paso 2: Analizar**
1. Haz clic en **"Analizar Texto"**
2. El sistema detectará automáticamente el idioma
3. Verás los resultados en segundos

#### **Paso 3: Interpretar Resultados**

**🌍 Información del Idioma**
- **Idioma detectado**: Muestra si es "Inglés" o "Español"
- **Método de procesamiento**: Indica si usa "spaCy + NLTK" o "NLTK básico"

**📊 Estadísticas Generales**
- **Total de Palabras**: Número total de palabras procesadas
- **Palabras Únicas**: Número de palabras diferentes
- **Diversidad Léxica**: Porcentaje de palabras únicas

**🔤 Palabras Más Frecuentes**
- Muestra las 10 palabras más comunes con su frecuencia

**💡 Recomendación Automática**
- **Método Recomendado**: Stemming o Lematización
- **Razón**: Explicación del por qué se recomienda ese método
- **Ventajas**: Lista de ventajas de cada método

**📋 Tabla de Comparación**
- **Palabra Original**: La palabra tal como aparece en el texto
- **Stemming**: Resultado del stemming (raíz de la palabra)
- **Lematización**: Resultado de la lematización (forma canónica)
- **Diferencias**: Chips que muestran si hubo cambios

---

### 📊 **Análisis de Dataset**

#### **Paso 1: Preparar el Dataset**
1. Ve a la pestaña **"📊 Análisis de Dataset"**
2. Asegúrate de que tu archivo CSV/Excel tenga una columna llamada **"texto"**
3. El archivo puede contener textos en **inglés, español o ambos idiomas**

#### **Paso 2: Subir el Archivo**
1. Haz clic en **"Seleccionar Archivo"**
2. Elige tu archivo CSV o Excel
3. Verás el nombre del archivo seleccionado

#### **Paso 3: Analizar**
1. Haz clic en **"Analizar Dataset"**
2. El sistema procesará cada texto con su idioma correspondiente
3. Para archivos grandes, el proceso puede tomar varios minutos

#### **Paso 4: Interpretar Resultados**

**📈 Estadísticas Globales**
- **Documentos**: Número total de textos procesados
- **Total Palabras**: Suma de todas las palabras
- **Palabras Únicas**: Vocabulario único del dataset
- **Diversidad**: Porcentaje de diversidad léxica

**🔤 Top 20 Palabras Más Frecuentes**
- Lista de las palabras más comunes en todo el dataset
- Chips de colores según la frecuencia

**💡 Recomendación Automática**
- Basada en el volumen y características del dataset
- Explicación detallada de por qué se recomienda cada método

**📋 Ejemplos de Transformaciones**
- **5 ejemplos** de textos procesados
- **Etiqueta de idioma** en cada ejemplo
- **Tokens originales, stemming y lematización** para cada ejemplo
- **Texto original** (truncado si es muy largo)

**💾 Descarga de Resultados**
- Botón **"Descargar Resultados"** para obtener el dataset procesado
- El archivo incluye:
  - Columnas originales
  - `texto_stemming`: Versión con stemming
  - `texto_lemmatizacion`: Versión con lematización

---

## 🔧 **Configuración Avanzada**

### **Límites del Sistema**
- **Tamaño máximo de archivo**: 100MB
- **Límite recomendado**: 50MB para mejor rendimiento
- **Registros máximos**: Sin límite (optimizado para 100,000+ registros)

### **Idiomas Soportados**
- **Inglés**: Procesamiento nativo con spaCy
- **Español**: Procesamiento nativo con spaCy
- **Otros idiomas**: Fallback a inglés con NLTK básico

### **Formatos de Archivo Soportados**
- **CSV**: Archivos separados por comas
- **Excel**: Archivos .xlsx y .xls
- **Columna requerida**: "texto" (case-sensitive)

---

## 🎯 **Casos de Uso Comunes**

### **1. Análisis de Comentarios de Usuarios**
- Sube un CSV con comentarios en inglés y español
- El sistema detectará automáticamente el idioma de cada comentario
- Obtén insights sobre las palabras más frecuentes en cada idioma

### **2. Procesamiento de Documentos Técnicos**
- Analiza documentación técnica en múltiples idiomas
- Compara la terminología entre idiomas
- Normaliza el vocabulario para análisis posterior

### **3. Análisis de Redes Sociales**
- Procesa tweets o posts en diferentes idiomas
- Identifica patrones de lenguaje por idioma
- Prepara datos para análisis de sentimientos

### **4. Investigación Académica**
- Analiza corpus de textos multilingües
- Compara técnicas de normalización
- Genera datasets procesados para machine learning

---

## 🚨 **Solución de Problemas**

### **Error: "El archivo es muy grande"**
- **Solución**: Divide tu dataset en archivos más pequeños (máximo 50MB)
- **Alternativa**: Usa el procesamiento por lotes

### **Error: "Columna 'texto' no encontrada"**
- **Solución**: Asegúrate de que tu archivo tenga una columna llamada exactamente "texto"
- **Verificación**: Abre el archivo y confirma el nombre de la columna

### **Error: "Idioma no soportado"**
- **Solución**: El sistema usará inglés como fallback
- **Nota**: Los resultados serán menos precisos pero funcionales

### **Error de Conexión**
- **Verifica**: Que el backend esté ejecutándose en http://localhost:5002
- **Reinicia**: El backend si es necesario

---

## 📁 **Estructura del Proyecto**

```
stemmingandlemmatization/
├── app.py                          # Backend Flask multilingüe
├── requirements.txt                # Dependencias Python
├── package.json                    # Dependencias Node.js
├── start.sh                       # Script de inicio automático
├── run_backend.py                 # Script de backend
├── run_frontend.py                # Script de frontend
├── README.md                      # Este archivo
├── uploads/                       # Archivos subidos (auto-creado)
├── ejemplo_dataset.csv            # Dataset de ejemplo (español)
├── ejemplo_multilingue.csv        # Dataset de ejemplo (bilingüe)
├── public/
│   └── index.html                 # HTML principal
└── src/
    ├── index.js                   # Punto de entrada React
    ├── App.js                     # Componente principal
    └── components/
        ├── TextAnalysis.js        # Análisis de texto manual
        └── DatasetAnalysis.js     # Análisis de dataset
```

---

## 🔧 **API Endpoints**

### **Backend Endpoints**

- `GET /api/health` - Verificar estado del servidor
- `POST /api/analizar-texto` - Analizar texto manual
- `POST /api/analizar-dataset` - Analizar dataset
- `GET /api/descargar/<filename>` - Descargar archivo procesado

### **Ejemplo de Uso de la API**

```javascript
// Analizar texto
const response = await axios.post('http://localhost:5002/api/analizar-texto', {
  texto: "El texto a analizar"
});

// Analizar dataset
const formData = new FormData();
formData.append('archivo', archivo);
const response = await axios.post('http://localhost:5002/api/analizar-dataset', formData);
```

---

## 🔍 **Diferencias entre Stemming y Lematización**

### **Stemming**
- **Ventajas**: 
  - Procesamiento más rápido
  - Mejor para grandes volúmenes de datos
  - Reduce significativamente el vocabulario
- **Desventajas**: 
  - Puede perder información semántica
  - Resultados menos precisos
- **Uso recomendado**: Búsquedas rápidas, grandes volúmenes

### **Lematización**
- **Ventajas**: 
  - Mayor precisión semántica
  - Mejor para análisis de significado
  - Mantiene la raíz semántica de las palabras
- **Desventajas**: 
  - Procesamiento más lento
  - Requiere más recursos
- **Uso recomendado**: Análisis de significado, procesamiento preciso

---

## 🚀 **Despliegue**

### **Despliegue Local**
El sistema está configurado para ejecutarse localmente. Asegúrate de que ambos servicios estén ejecutándose.

### **Despliegue en la Nube**
Para desplegar en la nube, puedes usar:
- **Heroku** - Para el backend
- **Vercel** o **Netlify** - Para el frontend
- **Docker** - Para contenedorización

---

## 🤝 **Contribuciones**

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

## 📄 **Licencia**

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

## 🆘 **Soporte**

Si encuentras algún problema o tienes preguntas:
1. Revisa la documentación
2. Verifica que todas las dependencias estén instaladas
3. Asegúrate de que ambos servicios estén ejecutándose
4. Revisa los logs del backend para errores específicos

---

## 🔄 **Actualizaciones Futuras**

- [ ] Soporte para más idiomas (francés, alemán, italiano)
- [ ] Análisis de sentimientos multilingüe
- [ ] Visualizaciones avanzadas de resultados
- [ ] API de autenticación
- [ ] Procesamiento en lote mejorado
- [ ] Integración con bases de datos
- [ ] Análisis de entidades nombradas
- [ ] Clasificación automática de documentos

---

## 📞 **Contacto**

Para soporte técnico o consultas sobre el sistema, por favor abre un issue en el repositorio del proyecto.

---

**¡Disfruta analizando texto con detección automática de idioma! 🌍📊**
