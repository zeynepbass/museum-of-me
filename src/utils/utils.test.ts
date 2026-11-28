import { describe, expect, it } from 'vitest'
import { formatMonthYear, formatNumber, formatPeriod } from './format'
import { moveItem, withPositions } from './reorder'
import { toRoman } from './roman'
import { slugify } from './slugify'

describe('toRoman', () => {
  it('salon sıralarını Roma rakamına çevirir', () => {
    expect([1, 2, 3, 4, 5, 9, 14].map(toRoman)).toEqual(['I', 'II', 'III', 'IV', 'V', 'IX', 'XIV'])
  })

  it('geçersiz girdide boş metin döndürür', () => {
    expect(toRoman(0)).toBe('')
    expect(toRoman(1.5)).toBe('')
  })
})

describe('moveItem', () => {
  it('öğeyi ileri ve geri taşır', () => {
    expect(moveItem(['a', 'b', 'c', 'd'], 0, 2)).toEqual(['b', 'c', 'a', 'd'])
    expect(moveItem(['a', 'b', 'c', 'd'], 3, 1)).toEqual(['a', 'd', 'b', 'c'])
  })

  it('kaynak diziyi değiştirmez', () => {
    const source = ['a', 'b']
    moveItem(source, 0, 1)
    expect(source).toEqual(['a', 'b'])
  })

  it('sıra numaralarını yeniden atar', () => {
    expect(withPositions([{ position: 4 }, { position: 1 }])).toEqual([{ position: 0 }, { position: 1 }])
  })
})

describe('slugify', () => {
  it('Türkçe karakterleri dönüştürür', () => {
    expect(slugify('Kıyıdan Kıyıya')).toBe('kiyidan-kiyiya')
    expect(slugify('Çölde Kırk Gün!')).toBe('colde-kirk-gun')
    expect(slugify('İlk Yolculuklar')).toBe('ilk-yolculuklar')
  })
})

describe('biçimlendirme yardımcıları', () => {
  it('ay ve yılı Türkçe biçimlendirir', () => {
    expect(formatMonthYear('2012-10-01')).toBe('Ekim 2012')
  })

  it('sayıları Türkçe basamak ayracıyla biçimlendirir', () => {
    expect(formatNumber(1284)).toBe('1.284')
  })

  it('tarihlerden bir dönem aralığı oluşturur', () => {
    expect(formatPeriod(['2009-05-01', '2019-08-01', '2012-10-01'])).toBe('2009 – 2019')
    expect(formatPeriod([])).toBe('—')
  })
})

describe('Türkçe ekler', async () => {
  const { withDative, withGenitive } = await import('./turkish')

  it('ünlü uyumuna göre ilgi ekini ekler', () => {
    expect(withGenitive('Defne')).toBe("Defne'nin")
    expect(withGenitive('Emre')).toBe("Emre'nin")
    expect(withGenitive('Selin')).toBe("Selin'in")
    expect(withGenitive('Kerem')).toBe("Kerem'in")
    expect(withGenitive('Ada')).toBe("Ada'nın")
    expect(withGenitive('Mert')).toBe("Mert'in")
    expect(withGenitive('Okan')).toBe("Okan'ın")
    expect(withGenitive('Umut')).toBe("Umut'un")
    expect(withGenitive('Gül')).toBe("Gül'ün")
  })

  it('ünlü uyumuna göre yönelme ekini ekler', () => {
    expect(withDative('Defne')).toBe("Defne'ye")
    expect(withDative('Ada')).toBe("Ada'ya")
    expect(withDative('Selin')).toBe("Selin'e")
    expect(withDative('Okan')).toBe("Okan'a")
  })
})
