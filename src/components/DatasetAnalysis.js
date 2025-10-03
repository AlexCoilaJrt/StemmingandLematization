import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Alert,
  CircularProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material';
import {
  CloudUpload,
  Download,
  CheckCircle,
  Speed,
  Psychology,
  Analytics,
  Description,
} from '@mui/icons-material';
import axios from 'axios';

const DatasetAnalysis = () => {
  const [archivo, setArchivo] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const allowedTypes = [
        'text/csv',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ];
      
      if (allowedTypes.includes(file.type) || file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
        setArchivo(file);
        setError('');
      } else {
        setError('Por favor, selecciona un archivo CSV o Excel válido');
        setArchivo(null);
      }
    }
  };

  const analizarDataset = async () => {
    if (!archivo) {
      setError('Por favor, selecciona un archivo para analizar');
      return;
    }

    setCargando(true);
    setError('');
    setResultado(null);

    try {
      const formData = new FormData();
      formData.append('archivo', archivo);

      const response = await axios.post('http://localhost:5002/api/analizar-dataset', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setResultado(response.data);
      } else {
        setError(response.data.error || 'Error al analizar el dataset');
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('Error de conexión con el servidor. Asegúrate de que el backend esté ejecutándose.');
      }
    } finally {
      setCargando(false);
    }
  };

  const descargarResultados = async () => {
    if (!resultado || !resultado.archivo_procesado) {
      setError('No hay archivo procesado para descargar');
      return;
    }

    try {
      const response = await axios.get(`http://localhost:5002/api/descargar/${resultado.archivo_procesado}`, {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', resultado.archivo_procesado);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Error al descargar el archivo procesado');
    }
  };

  const limpiarResultados = () => {
    setResultado(null);
    setError('');
    setArchivo(null);
    // Limpiar el input de archivo
    const fileInput = document.getElementById('file-input');
    if (fileInput) fileInput.value = '';
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Análisis de Dataset
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Sube un archivo CSV o Excel con una columna "texto" para analizar todo el dataset.
      </Typography>

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <input
            id="file-input"
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          <Button
            variant="outlined"
            component="label"
            startIcon={<CloudUpload />}
            disabled={cargando}
          >
            Seleccionar Archivo
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </Button>
          
          {archivo && (
            <Typography variant="body2" color="text.secondary">
              Archivo seleccionado: {archivo.name}
            </Typography>
          )}
        </Box>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            onClick={analizarDataset}
            disabled={cargando || !archivo}
            startIcon={cargando ? <CircularProgress size={20} /> : <Analytics />}
          >
            {cargando ? 'Analizando...' : 'Analizar Dataset'}
          </Button>
          
          <Button
            variant="outlined"
            onClick={limpiarResultados}
            disabled={cargando}
          >
            Limpiar
          </Button>
        </Box>

        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="body2">
            <strong>Formato requerido:</strong> El archivo debe contener una columna llamada "texto" con los textos a analizar.
            Formatos soportados: CSV, Excel (.xlsx, .xls)
          </Typography>
        </Alert>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {resultado && (
        <Box>
          {/* Estadísticas globales */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Documentos
                  </Typography>
                  <Typography variant="h4">
                    {resultado.estadisticas.num_documentos}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Total Palabras
                  </Typography>
                  <Typography variant="h4">
                    {resultado.estadisticas.total_palabras.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Palabras Únicas
                  </Typography>
                  <Typography variant="h4">
                    {resultado.estadisticas.palabras_unicas.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Diversidad
                  </Typography>
                  <Typography variant="h4">
                    {(resultado.estadisticas.palabras_unicas / resultado.estadisticas.total_palabras * 100).toFixed(1)}%
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Top palabras */}
          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Top 20 Palabras Más Frecuentes
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {resultado.estadisticas.top_palabras.map(([palabra, frecuencia], index) => (
                <Chip
                  key={palabra}
                  label={`${palabra} (${frecuencia})`}
                  color={index < 5 ? 'primary' : index < 10 ? 'secondary' : 'default'}
                  variant={index < 5 ? 'filled' : 'outlined'}
                />
              ))}
            </Box>
          </Paper>

          {/* Recomendación */}
          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom color="primary">
              💡 Recomendación Automática
            </Typography>
            <Alert severity={resultado.recomendacion.metodo_recomendado === 'stemming' ? 'info' : 'success'}>
              <Typography variant="h6" gutterBottom>
                Método Recomendado: {resultado.recomendacion.metodo_recomendado === 'stemming' ? 'Stemming' : 'Lematización'}
              </Typography>
              <Typography paragraph>
                {resultado.recomendacion.razon}
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>
                    <Speed sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Ventajas del Stemming:
                  </Typography>
                  <List dense>
                    {resultado.recomendacion.stemming_ventajas.map((ventaja, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <CheckCircle color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={ventaja} />
                      </ListItem>
                    ))}
                  </List>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>
                    <Psychology sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Ventajas de la Lematización:
                  </Typography>
                  <List dense>
                    {resultado.recomendacion.lematizacion_ventajas.map((ventaja, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <CheckCircle color="success" />
                        </ListItemIcon>
                        <ListItemText primary={ventaja} />
                      </ListItem>
                    ))}
                  </List>
                </Grid>
              </Grid>
            </Alert>
          </Paper>

          {/* Ejemplos de transformaciones */}
          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Ejemplos de Transformaciones
            </Typography>
            {resultado.estadisticas.ejemplos.map((ejemplo, index) => (
              <Box key={index} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="subtitle2">
                    Documento {index + 1}:
                  </Typography>
                  {ejemplo.idioma_nombre && (
                    <Chip 
                      label={`🌍 ${ejemplo.idioma_nombre}`} 
                      size="small" 
                      color="primary" 
                      variant="outlined" 
                    />
                  )}
                </Box>
                <Typography variant="body2" color="text.secondary" paragraph>
                  "{ejemplo.texto_original}"
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2" gutterBottom>
                      Tokens Originales:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {ejemplo.tokens.map((token, i) => (
                        <Chip key={i} label={token} size="small" variant="outlined" />
                      ))}
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2" gutterBottom>
                      Stemming:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {ejemplo.stems.map((stem, i) => (
                        <Chip key={i} label={stem} size="small" color="warning" variant="outlined" />
                      ))}
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2" gutterBottom>
                      Lematización:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {ejemplo.lemas.map((lema, i) => (
                        <Chip key={i} label={lema} size="small" color="info" variant="outlined" />
                      ))}
                    </Box>
                  </Grid>
                </Grid>
                
                {index < resultado.estadisticas.ejemplos.length - 1 && <Divider sx={{ mt: 2 }} />}
              </Box>
            ))}
          </Paper>

          {/* Botón de descarga */}
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Description color="primary" />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  Dataset Procesado
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  El dataset ha sido procesado y está listo para descargar. 
                  Incluye las columnas originales más "texto_stemming" y "texto_lemmatizacion".
                </Typography>
              </Box>
              <Button
                variant="contained"
                startIcon={<Download />}
                onClick={descargarResultados}
                size="large"
              >
                Descargar Resultados
              </Button>
            </Box>
          </Paper>
        </Box>
      )}
    </Box>
  );
};

export default DatasetAnalysis;
