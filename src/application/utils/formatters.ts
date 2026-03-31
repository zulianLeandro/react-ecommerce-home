/**
 * Formata um valor numérico para o padrão de moeda brasileiro (BRL).
 * Encapsular isso previne a repetição de lógica de Intl.NumberFormat pela aplicação.
 */
export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}