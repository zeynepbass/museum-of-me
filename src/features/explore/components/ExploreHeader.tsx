import { ChevronDown, Search, SlidersHorizontal } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Chip } from '@/components/atoms/Chip'
import { Input } from '@/components/atoms/Input'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import type { MuseumSort } from '@/services/museumService'
import type { MuseumCategory } from '@/types/domain'
import { formatNumber } from '@/utils/format'
import { SORT_OPTIONS } from '../hooks/useExploreParams'

type ExploreHeaderProps = {
  total: number | undefined
  search: string
  category: MuseumCategory | null
  sort: MuseumSort
  counts: Record<MuseumCategory, number> | undefined
  onSearch: (value: string) => void
  onCategory: (value: MuseumCategory | null) => void
  onSort: (value: MuseumSort) => void
}

export function ExploreHeader({ total, search, category, sort, counts, onSearch, onCategory, onSort }: ExploreHeaderProps) {
  const [draft, setDraft] = useState(search)
  const [syncedSearch, setSyncedSearch] = useState(search)
  if (search !== syncedSearch) {
    setSyncedSearch(search)
    setDraft(search)
  }
  const sortLabel = SORT_OPTIONS.find((option) => option.value === sort)?.label

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (draft !== search) onSearch(draft)
    }, 250)
    return () => window.clearTimeout(timer)
  }, [draft, search, onSearch])

  return (
    <section className="pt-8 pb-4 sm:pt-16 sm:pb-8">
      <div className="shell">
        <h1 className="text-2xl sm:text-4xl">Müzeleri keşfet</h1>
        <p className="mt-3 font-display text-md text-ash sm:text-lg">
          {total === undefined
            ? 'İnsanların hayatlarından kurduğu müzeler. Bir konu seç ya da bir isim ara.'
            : `İnsanların hayatlarından kurduğu ${formatNumber(total)} müze. Bir konu seç ya da bir isim ara.`}
        </p>
        <search>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSearch(draft)
          }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="flex-1 sm:max-w-[560px]">
            <label htmlFor="explore-search" className="sr-only">
              Müze, salon ya da kişi ara
            </label>
            <Input
              id="explore-search"
              type="search"
              icon={<Search />}
              placeholder="Müze, salon ya da kişi ara"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="h-12 text-base sm:h-[54px]"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-[46px] sm:h-[54px]">
                <SlidersHorizontal aria-hidden="true" />
                Sırala: {sortLabel}
                <ChevronDown aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuRadioGroup value={sort} onValueChange={(value) => onSort(value as MuseumSort)}>
                {SORT_OPTIONS.map((option) => (
                  <DropdownMenuRadioItem key={option.value} value={option.value}>
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </form>
        </search>
        <fieldset className="m-0 mt-6 flex min-w-0 gap-2 overflow-x-auto border-0 p-0 scrollbar-none max-sm:-mr-5 sm:flex-wrap">
          <legend className="sr-only">Kategoriler</legend>
          <Chip active={category === null} onClick={() => onCategory(null)}>
            Tümü
          </Chip>
          {CATEGORY_OPTIONS.map((option) => (
            <Chip key={option.value} active={category === option.value} onClick={() => onCategory(option.value)}>
              {option.label}
              {counts ? ` · ${counts[option.value]}` : ''}
            </Chip>
          ))}
        </fieldset>
      </div>
    </section>
  )
}
