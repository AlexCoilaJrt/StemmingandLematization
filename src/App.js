import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Tabs,
  Tab,
  AppBar,
  Toolbar,
} from '@mui/material';
import TextAnalysis from './components/TextAnalysis';
import DatasetAnalysis from './components/DatasetAnalysis';

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function App() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Sistema de Análisis de Texto
          </Typography>
          <Typography variant="subtitle1">
            Stemming y Lematización
          </Typography>
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 2 }}>
          <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
            Análisis de Texto con Técnicas de Normalización
          </Typography>
          
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabValue} onChange={handleTabChange} aria-label="tabs de análisis">
              <Tab label="📝 Análisis de Texto Manual" />
              <Tab label="📊 Análisis de Dataset" />
            </Tabs>
          </Box>
          
          <TabPanel value={tabValue} index={0}>
            <TextAnalysis />
          </TabPanel>
          
          <TabPanel value={tabValue} index={1}>
            <DatasetAnalysis />
          </TabPanel>
        </Paper>
      </Container>
    </Box>
  );
}

export default App;
