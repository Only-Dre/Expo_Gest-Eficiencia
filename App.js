import { useState } from 'react';
import {
  View,
  Text,
  Switch,
  StyleSheet,
  ImageBackground
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';

// Estado e Intensidade
export default function App() {
  const [ligado, setLigado] = useState(false);
  const [intensidade, setIntensidade] = useState(50);

  return (
    // Importação da Imagem
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800' }}
      style={styles.background}
    >
      <SafeAreaProvider style={styles.safe}>
        <View style={styles.card}>

          <Text style={styles.titulo}>Controle de Iluminação</Text>
          <Text style={styles.subtitulo}>HSC — Setor de Expedição</Text>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.label}>Disjuntor de Iluminação</Text>
            {/* Disjuntor */}
            <Switch
              // Value e onValue ligam direto ao estado 'ligado'
              value={ligado} 
              onValueChange={setLigado}
              // Alteração de cor via interação
              trackColor={{ false: '#ccc', true: '#4ade80' }}
              thumbColor={ligado ? '#16a34a' : '#f4f3f4'}
            />
          </View>

          <View style={styles.divider} />

          <Text style={styles.label}>Ajuste de Intensidade</Text>

          {/* Barra de Slide para intensidade */}
          <Slider
            style={styles.slider}
            // Valores - máximo e mínimo
            minimumValue={0}
            maximumValue={100}
            step={1}
            // Relação de intensidade de luz
            value={intensidade}
            onValueChange={setIntensidade}
            // Alteração por mudança posicional do Slide
            minimumTrackTintColor={ligado ? '#facc15' : '#ccc'}
            maximumTrackTintColor="#e5e7eb"
            thumbTintColor={ligado ? '#ca8a04' : '#d1d5db'}
            // Marcação de estado desligado
            disabled={!ligado}
          />

          <View style={styles.divider} />

          <View style={[styles.statusBox, ligado ? styles.statusOn : styles.statusOff]}>
            <Text style={[styles.statusTexto, ligado ? styles.statusTextoOn : styles.statusTextoOff]}>
              {ligado ? `Intensidade Atual: ${Math.round(intensidade)}%` : 'Sistema Desconectado'}
            </Text>
          </View>

        </View>
      </SafeAreaProvider>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safe: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 16,
    padding: 24,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 4,
  },
  divider: {
    height: 0.5,
    backgroundColor: '#e5e7eb',
    marginVertical: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 15,
    color: '#374151',
    fontWeight: '500',
    marginBottom: 8,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  statusBox: {
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  statusOn: {
    backgroundColor: '#fefce8',
  },
  statusOff: {
    backgroundColor: '#f3f4f6',
  },
  statusTexto: {
    fontSize: 14,
    fontWeight: '500',
  },
  statusTextoOn: {
    color: '#854d0e',
  },
  statusTextoOff: {
    color: '#6b7280',
  },
});