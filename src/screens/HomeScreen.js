import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { ProductCard } from '../components/ProductCard';
import { TextField } from '../components/TextField';
import { useProducts } from '../hooks/useProducts';
import { colors, spacing, typography } from '../theme';
import { formatBRLFromInput, toCentavos } from '../utils/currency';

const EMPTY_FORM = { name: '', price: '', barcode: '', editingId: null };

export default function HomeScreen({ navigation, route }) {
  const { products, save, remove } = useProducts();
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  // Melhoria 3: ao retornar do leitor, restaura todo o formulário,
  // incluindo o item em edição.
  useEffect(() => {
    const params = route.params;
    if (!params?.scannedBarcode) return;

    setForm({
      name: params.preservedName ?? '',
      price: params.preservedPrice ?? '',
      barcode: String(params.scannedBarcode),
      editingId: params.preservedEditingId ?? null,
    });

    navigation.setParams({
      scannedBarcode: undefined,
      preservedName: undefined,
      preservedPrice: undefined,
      preservedEditingId: undefined,
    });
  }, [route.params, navigation]);

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function resetForm() {
    setForm(EMPTY_FORM);
  }

  // Melhoria 1: campo de preço sempre exibido como moeda BRL
  // (uso de Intl.NumberFormat dentro de utils/currency.js).
  function handlePriceChange(text) {
    updateField('price', formatBRLFromInput(text));
  }

  async function handleSave() {
    if (!form.name.trim() || toCentavos(form.price) === 0) {
      Alert.alert('Atenção', 'Informe o nome e um preço maior que zero.');
      return;
    }

    setSaving(true);
    try {
      await save(form.editingId, {
        name: form.name.trim(),
        price: form.price.trim(),
        barcode: form.barcode ? String(form.barcode).trim() : '',
      });
      Alert.alert(
        'Sucesso',
        form.editingId
          ? 'Produto atualizado com sucesso.'
          : 'Produto cadastrado com sucesso.',
      );
      resetForm();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível salvar o produto.');
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(product) {
    setForm({
      name: product.name ?? '',
      price: formatBRLFromInput(product.price ?? ''),
      barcode: product.barcode ?? '',
      editingId: product.id,
    });
  }

  function handleDelete(product) {
    Alert.alert(
      'Confirmar exclusão',
      `Excluir o produto "${product.name}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await remove(product.id);
              if (form.editingId === product.id) resetForm();
              Alert.alert('Sucesso', 'Produto excluído com sucesso.');
            } catch (error) {
              console.error(error);
              Alert.alert('Erro', 'Não foi possível excluir o produto.');
            }
          },
        },
      ],
    );
  }

  // Melhoria 3: leva os dados atuais do form para o scanner preservar.
  function handleOpenScanner() {
    navigation.navigate('BarcodeScanner', {
      preservedName: form.name,
      preservedPrice: form.price,
      preservedEditingId: form.editingId,
    });
  }

  function handleSignOut() {
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  const formHeader = (
    <View style={styles.formContainer}>
      <Text style={styles.heading}>Bem-vindo</Text>
      <Text style={styles.subheading}>
        {form.editingId
          ? 'Editando um produto existente.'
          : 'Cadastre um novo produto abaixo.'}
      </Text>

      <PrimaryButton
        title="Ler código de barras"
        variant="ghost"
        style={styles.scannerButton}
        onPress={handleOpenScanner}
      />

      <TextField
        label="Nome do produto"
        placeholder="Ex.: Café especial 250g"
        value={form.name}
        onChangeText={(value) => updateField('name', value)}
      />

      <TextField
        label="Preço"
        placeholder="R$ 0,00"
        value={form.price}
        onChangeText={handlePriceChange}
        keyboardType="numeric"
      />

      <TextField
        label="Código de barras"
        placeholder="Opcional"
        value={form.barcode}
        onChangeText={(value) => updateField('barcode', value)}
        keyboardType="numeric"
      />

      <PrimaryButton
        title={form.editingId ? 'Atualizar produto' : 'Cadastrar produto'}
        onPress={handleSave}
        loading={saving}
      />

      {form.editingId ? (
        <PrimaryButton
          title="Cancelar edição"
          variant="ghost"
          style={styles.cancelButton}
          onPress={resetForm}
        />
      ) : null}

      <Text style={styles.listHeading}>Produtos cadastrados</Text>
    </View>
  );

  const footer = (
    <View style={styles.footer}>
      <PrimaryButton title="Sair" variant="ghost" onPress={handleSignOut} />
    </View>
  );

  // Melhoria 2 e 4: KeyboardAvoidingView + FlatList virtualizada
  // resolvem o teclado cobrindo os campos e a rolagem em telas pequenas.
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={formHeader}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum produto cadastrado.</Text>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        ListFooterComponent={footer}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingBottom: spacing.xxl,
  },
  formContainer: {
    padding: spacing.xl,
    gap: spacing.xs,
  },
  heading: {
    ...typography.title,
    marginTop: spacing.sm,
  },
  subheading: {
    ...typography.caption,
    marginBottom: spacing.lg,
  },
  scannerButton: {
    marginBottom: spacing.lg,
  },
  cancelButton: {
    marginTop: spacing.sm,
  },
  listHeading: {
    ...typography.subtitle,
    marginTop: spacing.xxl,
    marginBottom: spacing.sm,
  },
  empty: {
    ...typography.caption,
    paddingHorizontal: spacing.xl,
  },
  footer: {
    padding: spacing.xl,
  },
});
