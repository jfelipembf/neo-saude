import type { Receivable } from '@/types/domain'

/**
 * Restante a receber de um título: líquido (bruto − taxa) menos o que já
 * entrou, aceitando baixa parcial. É a definição 3 do docs/modelo-contabil.md
 * ("A receber"), e o espelho EXATO da coluna gerada `receivable.open_amount`.
 *
 * O piso em zero é a regra, não uma defesa: não existe teto em
 * `received_amount` (a constraint só exige >= 0, de propósito — juros e multa
 * fazem o recebido passar do líquido, e recusar isso travaria a recepção às
 * 18h de uma sexta). Sem o piso, um título pago com juros devolveria saldo
 * NEGATIVO e abateria a dívida das outras parcelas no total do devedor: quem
 * pagou a mais numa parcela apareceria devendo menos no balcão e na
 * Inadimplência. O banco decidiu isso na definição de `open_amount`; o front
 * repete a mesma decisão aqui, num lugar só.
 *
 * Fonte única — PaymentsTable (perfil do paciente), Contas a Receber e
 * Inadimplência somam este mesmo número.
 */
export function remainingOf(r: Pick<Receivable, 'grossAmount' | 'fee' | 'receivedAmount'>): number {
  return Math.max(r.grossAmount - r.fee - (r.receivedAmount ?? 0), 0)
}
