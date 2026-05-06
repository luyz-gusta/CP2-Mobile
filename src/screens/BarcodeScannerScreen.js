import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, spacing, typography } from '../theme';

export default function BarcodeScannerScreen({ navigation, route }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  function handleBarcodeScanned({ data }) {
    if (scanned) return;
    setScanned(true);

    Alert.alert('Código lido', data, [
      {
        text: 'OK',
        onPress: () => {
          // Melhoria 3: devolve o código lido junto com os dados
          // que o usuário já tinha digitado no formulário da Home.
          navigation.navigate('Home', {
            scannedBarcode: data,
            preservedName: route.params?.preservedName,
            preservedPrice: route.params?.preservedPrice,
            preservedEditingId: route.params?.preservedEditingId,
          });
        },
      },
    ]);
  }

  if (!permission) {
    return (
      <View style={styles.centered}>
        <Text style={styles.message}>Carregando permissões da câmera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Text style={styles.message}>
          Precisamos da permissão da câmera para ler o código de barras.
        </Text>
        <PrimaryButton
          title="Permitir acesso à câmera"
          onPress={requestPermission}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />

      <View style={styles.footer}>
        <Text style={styles.title}>Leitor de código de barras</Text>
        <Text style={styles.helper}>
          Aponte a câmera para um código para capturá-lo.
        </Text>

        {scanned ? (
          <PrimaryButton
            title="Ler novamente"
            variant="ghost"
            onPress={() => setScanned(false)}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  camera: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  message: {
    ...typography.body,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  footer: {
    padding: spacing.xl,
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    gap: spacing.sm,
  },
  title: {
    ...typography.subtitle,
  },
  helper: {
    ...typography.caption,
    marginBottom: spacing.sm,
  },
});
