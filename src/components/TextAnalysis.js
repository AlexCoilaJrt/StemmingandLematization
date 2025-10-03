import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  CheckCircle,
  Speed,
  Psychology,
  Analytics,
} from '@mui/icons-material';
import axios from 'axios';

const TextAnalysis = () => {
  const [texto, setTexto] = useState('');
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const analizarTexto = async () => {
    if (!texto.trim()) {
      setError('Por favor, ingresa un texto para analizar');
      return;
    }

    setCargando(true);
    setError('');
    setResultado(null);

    try {
      const response = await axios.post('http://localhost:5002/api/analizar-texto', {
        texto: texto
      });

      if (response.data.success) {
        setResultado(response.data);
      } else {
        setError('Error al analizar el texto');
      }
    } catch (err) {
      setError('Error de conexión con el servidor. Asegúrate de que el backend esté ejecutándose.');
    } finally {
      setCargando(false);
    }
  };

  const limpiarResultados = () => {
    setResultado(null);
    setError('');
    setTexto('');
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Análisis de Texto Manual
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Ingresa un texto para analizar las diferencias entre stemming y lematización.
      </Typography>

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Texto a analizar"
          placeholder="Escribe aquí tu texto para analizar..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          variant="outlined"
          sx={{ mb: 2 }}
        />
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            onClick={analizarTexto}
            disabled={cargando || !texto.trim()}
            startIcon={cargando ? <CircularProgress size={20} /> : <Analytics />}
          >
            {cargando ? 'Analizando...' : 'Analizar Texto'}
          </Button>
          
          <Button
            variant="outlined"
            onClick={limpiarResultados}
            disabled={cargando}
          >
            Limpiar
          </Button>
        </Box>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {resultado && (
        <Box>
          {/* Información del idioma */}
          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom color="primary">
              🌍 Información del Idioma
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="body1">
                  <strong>Idioma detectado:</strong> {resultado.resultado.idioma_nombre}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Código: {resultado.resultado.idioma}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body1">
                  <strong>Método de procesamiento:</strong> {resultado.resultado.metodo}
                </Typography>
              </Grid>
            </Grid>
          </Paper>

          {/* Estadísticas generales */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Total de Palabras
                  </Typography>
                  <Typography variant="h4">
                    {resultado.resultado.total_palabras}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Palabras Únicas
                  </Typography>
                  <Typography variant="h4">
                    {resultado.resultado.palabras_unicas}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Diversidad Léxica
                  </Typography>
                  <Typography variant="h4">
                    {(resultado.resultado.palabras_unicas / resultado.resultado.total_palabras * 100).toFixed(1)}%
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Palabras más frecuentes */}
          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Palabras Más Frecuentes
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {Object.entries(resultado.resultado.frecuencia_palabras).map(([palabra, frecuencia]) => (
                <Chip
                  key={palabra}
                  label={`${palabra} (${frecuencia})`}
                  color="primary"
                  variant="outlined"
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

          {/* Tabla de comparación */}
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Comparación de Resultados
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell><strong>Palabra Original</strong></TableCell>
                    <TableCell><strong>Stemming</strong></TableCell>
                    <TableCell><strong>Lematización</strong></TableCell>
                    <TableCell><strong>Diferencias</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {resultado.resultado.comparacion.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{item.palabra_original}</TableCell>
                      <TableCell>
                        <Chip
                          label={item.stemming}
                          color={item.palabra_original !== item.stemming ? 'warning' : 'default'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={item.lematizacion}
                          color={item.palabra_original !== item.lematizacion ? 'info' : 'default'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        {item.palabra_original !== item.stemming && (
                          <Chip label="Stem" color="warning" size="small" sx={{ mr: 1 }} />
                        )}
                        {item.palabra_original !== item.lematizacion && (
                          <Chip label="Lemma" color="info" size="small" />
                        )}
                        {item.palabra_original === item.stemming && item.palabra_original === item.lematizacion && (
                          <Chip label="Sin cambio" color="default" size="small" />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      )}
    </Box>
  );
};

export default TextAnalysis;
