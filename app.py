from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import pandas as pd
import nltk
import os
import tempfile
from collections import Counter
import re
from werkzeug.utils import secure_filename
import spacy
from langdetect import detect
from nltk.stem import PorterStemmer, SnowballStemmer, WordNetLemmatizer

# Descargar recursos de NLTK
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

# punkt_tab no es necesario para la versión actual

try:
    nltk.data.find('corpora/wordnet')
except LookupError:
    nltk.download('wordnet')

try:
    nltk.data.find('corpora/omw-1.4')
except LookupError:
    nltk.download('omw-1.4')

from nltk.tokenize import word_tokenize

app = Flask(__name__)
CORS(app)

# Configuración de archivos
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'csv', 'xlsx', 'xls'}

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 100 * 1024 * 1024  # 100MB max file size

# Cargar modelos spaCy multilingües
try:
    nlp_en = spacy.load("en_core_web_sm")
    nlp_es = spacy.load("es_core_news_sm")
    print("✅ Modelos spaCy cargados correctamente")
except Exception as e:
    print(f"⚠️ Error cargando modelos spaCy: {e}")
    nlp_en = None
    nlp_es = None

# Inicializar stemmers multilingües
stemmer_en = PorterStemmer()
stemmer_es = SnowballStemmer("spanish")
lemmatizer = WordNetLemmatizer()

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def procesar_texto_multilingue(texto):
    """
    Procesa texto con detección automática de idioma y técnicas multilingües
    """
    try:
        # Detectar idioma
        idioma = detect(texto)
        print(f"🌍 Idioma detectado: {idioma}")
        
        # Seleccionar modelo spaCy según el idioma
        if idioma == "en" and nlp_en:
            nlp = nlp_en
            stemmer = stemmer_en
            idioma_nombre = "Inglés"
        elif idioma == "es" and nlp_es:
            nlp = nlp_es
            stemmer = stemmer_es
            idioma_nombre = "Español"
        else:
            # Fallback a inglés
            nlp = nlp_en if nlp_en else None
            stemmer = stemmer_en
            idioma_nombre = f"Idioma no soportado ({idioma}), usando inglés como fallback"
        
        if not nlp:
            # Si no hay modelo spaCy, usar NLTK básico
            tokens = word_tokenize(texto.lower())
            tokens = [token for token in tokens if token.isalpha()]
            stems = [stemmer.stem(token) for token in tokens]
            lemas = [lemmatizer.lemmatize(token) for token in tokens]
            
            return {
                'idioma': idioma,
                'idioma_nombre': idioma_nombre,
                'tokens': tokens,
                'stems': stems,
                'lemas': lemas,
                'metodo': 'NLTK básico'
            }
        
        # Procesar con spaCy
        doc = nlp(texto)
        tokens = [token.text for token in doc if token.is_alpha]
        
        # Aplicar stemming y lematización
        stems = []
        lemas = []
        
        for token in doc:
            if not token.is_alpha:
                continue
            stems.append(stemmer.stem(token.text.lower()))
            lemas.append(token.lemma_)
        
        return {
            'idioma': idioma,
            'idioma_nombre': idioma_nombre,
            'tokens': tokens,
            'stems': stems,
            'lemas': lemas,
            'metodo': 'spaCy + NLTK'
        }
        
    except Exception as e:
        print(f"⚠️ Error en procesamiento multilingüe: {e}")
        # Fallback a procesamiento básico
        tokens = word_tokenize(texto.lower())
        tokens = [token for token in tokens if token.isalpha()]
        stems = [stemmer_en.stem(token) for token in tokens]
        lemas = [lemmatizer.lemmatize(token) for token in tokens]
        
        return {
            'idioma': 'unknown',
            'idioma_nombre': 'Desconocido (fallback)',
            'tokens': tokens,
            'stems': stems,
            'lemas': lemas,
            'metodo': 'NLTK fallback'
        }

def analizar_texto(texto):
    """
    Analiza un texto individual con procesamiento multilingüe
    """
    # Procesar con detección automática de idioma
    resultado = procesar_texto_multilingue(texto)
    
    tokens = resultado['tokens']
    stems = resultado['stems']
    lemas = resultado['lemas']
    
    # Estadísticas
    total_palabras = len(tokens)
    palabras_unicas = len(set(tokens))
    frecuencia_palabras = Counter(tokens)
    
    # Crear tabla de comparación
    comparacion = []
    for i, token in enumerate(tokens):
        comparacion.append({
            'palabra_original': token,
            'stemming': stems[i],
            'lematizacion': lemas[i]
        })
    
    return {
        'total_palabras': total_palabras,
        'palabras_unicas': palabras_unicas,
        'frecuencia_palabras': dict(frecuencia_palabras.most_common(10)),
        'comparacion': comparacion,
        'tokens': tokens,
        'stems': stems,
        'lemas': lemas,
        'idioma': resultado['idioma'],
        'idioma_nombre': resultado['idioma_nombre'],
        'metodo': resultado['metodo']
    }

def aplicar_stemming(tokens):
    """Aplica stemming a una lista de tokens"""
    return [stemmer.stem(token) for token in tokens]

def aplicar_lemmatizacion(tokens):
    """Aplica lematización a una lista de tokens"""
    return [lemmatizer.lemmatize(token) for token in tokens]

def comparar_resultados(tokens, stems, lemas):
    """Compara los resultados de stemming y lematización"""
    comparacion = []
    for i, token in enumerate(tokens):
        comparacion.append({
            'palabra_original': token,
            'stemming': stems[i],
            'lematizacion': lemas[i],
            'diferencia_stemming': token != stems[i],
            'diferencia_lematizacion': token != lemas[i]
        })
    return comparacion

def analizar_dataset(ruta_archivo):
    """
    Analiza un dataset completo - optimizado para archivos grandes
    """
    try:
        # Leer el archivo con chunks para archivos grandes
        if ruta_archivo.endswith('.csv'):
            # Para CSV, usar chunks si es muy grande
            try:
                df = pd.read_csv(ruta_archivo)
            except MemoryError:
                # Si es muy grande, procesar por chunks
                chunk_list = []
                chunk_size = 1000
                for chunk in pd.read_csv(ruta_archivo, chunksize=chunk_size):
                    chunk_list.append(chunk)
                df = pd.concat(chunk_list, ignore_index=True)
        else:
            df = pd.read_excel(ruta_archivo)
        
        # Verificar que existe la columna 'texto'
        if 'texto' not in df.columns:
            return {'error': 'El dataset debe contener una columna llamada "texto"'}, None
        
        # Estadísticas globales
        num_documentos = len(df)
        total_palabras = 0
        todas_las_palabras = []
        
        # Procesar en lotes para optimizar memoria
        batch_size = 100
        textos_stemming = []
        textos_lemmatizacion = []
        
        # Procesar por lotes
        for i in range(0, len(df), batch_size):
            batch = df.iloc[i:i+batch_size]
            
            for idx, row in batch.iterrows():
                texto = row['texto']
                if pd.isna(texto) or texto == '':
                    textos_stemming.append('')
                    textos_lemmatizacion.append('')
                    continue
                
                try:
                    # Usar procesamiento multilingüe
                    resultado = procesar_texto_multilingue(str(texto))
                    tokens = resultado['tokens']
                    stems = resultado['stems']
                    lemas = resultado['lemas']
                    
                    total_palabras += len(tokens)
                    todas_las_palabras.extend(tokens)
                    
                    textos_stemming.append(' '.join(stems))
                    textos_lemmatizacion.append(' '.join(lemas))
                    
                except Exception as e:
                    # Si hay error en un texto específico, continuar
                    textos_stemming.append('')
                    textos_lemmatizacion.append('')
                    continue
        
        # Top 20 palabras más frecuentes (muestreo si es muy grande)
        if len(todas_las_palabras) > 100000:
            # Para datasets muy grandes, tomar una muestra
            import random
            muestra_palabras = random.sample(todas_las_palabras, min(50000, len(todas_las_palabras)))
            frecuencia_global = Counter(muestra_palabras)
        else:
            frecuencia_global = Counter(todas_las_palabras)
        
        top_palabras = frecuencia_global.most_common(20)
        
        # Crear nuevo dataset
        df_resultado = df.copy()
        df_resultado['texto_stemming'] = textos_stemming
        df_resultado['texto_lemmatizacion'] = textos_lemmatizacion
        
        # Ejemplos de transformaciones (primeros 5 textos no vacíos)
        ejemplos = []
        ejemplos_encontrados = 0
        for i in range(len(df)):
            if ejemplos_encontrados >= 5:
                break
            if pd.notna(df.iloc[i]['texto']) and df.iloc[i]['texto'] != '':
                try:
                    # Usar procesamiento multilingüe para ejemplos
                    resultado = procesar_texto_multilingue(str(df.iloc[i]['texto']))
                    tokens = resultado['tokens']
                    stems = resultado['stems']
                    lemas = resultado['lemas']
                    
                    if tokens:
                        ejemplos.append({
                            'texto_original': df.iloc[i]['texto'][:100] + '...' if len(str(df.iloc[i]['texto'])) > 100 else df.iloc[i]['texto'],
                            'tokens': tokens[:10],  # Primeros 10 tokens
                            'stems': stems[:10],
                            'lemas': lemas[:10],
                            'idioma': resultado['idioma'],
                            'idioma_nombre': resultado['idioma_nombre']
                        })
                        ejemplos_encontrados += 1
                except:
                    continue
        
        estadisticas = {
            'num_documentos': num_documentos,
            'total_palabras': total_palabras,
            'palabras_unicas': len(set(todas_las_palabras)),
            'top_palabras': top_palabras,
            'ejemplos': ejemplos
        }
        
        return estadisticas, df_resultado
        
    except Exception as e:
        return {'error': f'Error al procesar el dataset: {str(e)}'}, None

def guardar_resultados(df, nombre_archivo):
    """Guarda los resultados en un archivo"""
    ruta_salida = os.path.join(UPLOAD_FOLDER, nombre_archivo)
    if nombre_archivo.endswith('.csv'):
        df.to_csv(ruta_salida, index=False)
    else:
        df.to_excel(ruta_salida, index=False)
    return ruta_salida

def recomendar_metodo(estadisticas=None):
    """
    Recomienda el mejor método basado en las características del texto
    """
    if estadisticas:
        total_palabras = estadisticas.get('total_palabras', 0)
        palabras_unicas = estadisticas.get('palabras_unicas', 0)
        
        # Si hay muchas palabras únicas, recomendar stemming para velocidad
        if palabras_unicas > 1000:
            return {
                'metodo_recomendado': 'stemming',
                'razon': 'Para grandes volúmenes de texto con muchas palabras únicas, el stemming es más rápido y eficiente.',
                'stemming_ventajas': [
                    'Procesamiento más rápido',
                    'Mejor para grandes volúmenes de datos',
                    'Reduce significativamente el vocabulario'
                ],
                'lematizacion_ventajas': [
                    'Mayor precisión semántica',
                    'Mejor para análisis de significado',
                    'Mantiene la raíz semántica de las palabras'
                ]
            }
        else:
            return {
                'metodo_recomendado': 'lematizacion',
                'razon': 'Para textos con vocabulario moderado, la lematización ofrece mayor precisión semántica.',
                'stemming_ventajas': [
                    'Procesamiento más rápido',
                    'Mejor para grandes volúmenes de datos',
                    'Reduce significativamente el vocabulario'
                ],
                'lematizacion_ventajas': [
                    'Mayor precisión semántica',
                    'Mejor para análisis de significado',
                    'Mantiene la raíz semántica de las palabras'
                ]
            }
    else:
        return {
            'metodo_recomendado': 'lematizacion',
            'razon': 'Para análisis de texto general, la lematización ofrece mayor precisión semántica.',
            'stemming_ventajas': [
                'Procesamiento más rápido',
                'Mejor para grandes volúmenes de datos',
                'Reduce significativamente el vocabulario'
            ],
            'lematizacion_ventajas': [
                'Mayor precisión semántica',
                'Mejor para análisis de significado',
                'Mantiene la raíz semántica de las palabras'
            ]
        }

# Rutas de la API
@app.route('/api/analizar-texto', methods=['POST'])
def analizar_texto_endpoint():
    """Endpoint para analizar texto manual"""
    try:
        data = request.get_json()
        texto = data.get('texto', '')
        
        if not texto.strip():
            return jsonify({'error': 'El texto no puede estar vacío'}), 400
        
        resultado = analizar_texto(texto)
        recomendacion = recomendar_metodo(resultado)
        
        return jsonify({
            'success': True,
            'resultado': resultado,
            'recomendacion': recomendacion
        })
        
    except Exception as e:
        return jsonify({'error': f'Error al analizar el texto: {str(e)}'}), 500

@app.route('/api/analizar-dataset', methods=['POST'])
def analizar_dataset_endpoint():
    """Endpoint para analizar dataset - optimizado para archivos grandes"""
    try:
        if 'archivo' not in request.files:
            return jsonify({'error': 'No se ha subido ningún archivo'}), 400
        
        archivo = request.files['archivo']
        if archivo.filename == '':
            return jsonify({'error': 'No se ha seleccionado ningún archivo'}), 400
        
        if archivo and allowed_file(archivo.filename):
            filename = secure_filename(archivo.filename)
            ruta_archivo = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            archivo.save(ruta_archivo)
            
            # Verificar el tamaño del archivo
            file_size = os.path.getsize(ruta_archivo)
            if file_size > 50 * 1024 * 1024:  # 50MB
                return jsonify({
                    'error': f'El archivo es muy grande ({file_size / (1024*1024):.1f}MB). Para archivos grandes, considera dividir el dataset en partes más pequeñas.'
                }), 413
            
            print(f"Procesando archivo: {filename} ({file_size / (1024*1024):.1f}MB)")
            
            estadisticas, df_resultado = analizar_dataset(ruta_archivo)
            
            if 'error' in estadisticas:
                return jsonify(estadisticas), 400
            
            print(f"Dataset procesado: {estadisticas['num_documentos']} documentos, {estadisticas['total_palabras']} palabras")
            
            # Guardar resultados
            nombre_salida = f"procesado_{filename}"
            ruta_salida = guardar_resultados(df_resultado, nombre_salida)
            
            recomendacion = recomendar_metodo(estadisticas)
            
            return jsonify({
                'success': True,
                'estadisticas': estadisticas,
                'recomendacion': recomendacion,
                'archivo_procesado': nombre_salida,
                'tamaño_archivo': f"{file_size / (1024*1024):.1f}MB"
            })
        
        return jsonify({'error': 'Tipo de archivo no permitido'}), 400
        
    except Exception as e:
        print(f"Error en analizar_dataset_endpoint: {str(e)}")
        return jsonify({'error': f'Error al procesar el dataset: {str(e)}'}), 500

@app.route('/api/descargar/<filename>')
def descargar_archivo(filename):
    """Endpoint para descargar archivos procesados"""
    try:
        ruta_archivo = os.path.join(UPLOAD_FOLDER, filename)
        if os.path.exists(ruta_archivo):
            return send_file(ruta_archivo, as_attachment=True)
        else:
            return jsonify({'error': 'Archivo no encontrado'}), 404
    except Exception as e:
        return jsonify({'error': f'Error al descargar el archivo: {str(e)}'}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Endpoint de salud del servidor"""
    return jsonify({'status': 'OK', 'message': 'Servidor funcionando correctamente'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5002)
