import { describe, it, expect } from 'vitest'
import { remainingOf } from './finance'

describe('remainingOf — o "quanto ainda falta" de um título', () => {
  it('desconta a taxa e o que já entrou', () => {
    expect(remainingOf({ grossAmount: 1000, fee: 0, receivedAmount: undefined })).toBe(1000)
    expect(remainingOf({ grossAmount: 1000, fee: 55, receivedAmount: undefined })).toBe(945)
    expect(remainingOf({ grossAmount: 1000, fee: 55, receivedAmount: 445 })).toBe(500)
  })

  it('título quitado zera', () => {
    expect(remainingOf({ grossAmount: 300, fee: 0, receivedAmount: 300 })).toBe(0)
  })

  it('pagamento com juros NÃO vira saldo negativo', () => {
    // Sem o piso, esta parcela devolveria −50 e abateria a dívida das OUTRAS
    // parcelas no total do devedor — o paciente apareceria devendo menos por
    // ter pago multa. Mesmo piso da coluna gerada `receivable.open_amount`.
    expect(remainingOf({ grossAmount: 300, fee: 0, receivedAmount: 350 })).toBe(0)
  })
})
