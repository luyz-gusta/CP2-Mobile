import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { PrimaryButton } from './PrimaryButton';

export function ProductCard({ product, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price}</Text>
      <Text style={styles.barcode}>
        Código de barras: {product.barcode || 'não informado'}
      </Text>

      <View style={styles.actions}>
        <PrimaryButton
          title="Editar"
          variant="ghost"
          style={styles.actionButton}
          onPress={() => onEdit(product)}
        />
        <PrimaryButton
          title="Excluir"
          variant="danger"
          style={styles.actionButton}
          onPress={() => onDelete(product)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
  name: {
    ...typography.subtitle,
    marginBottom: spacing.xs,
  },
  price: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  barcode: {
    ...typography.caption,
    marginBottom: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
});
