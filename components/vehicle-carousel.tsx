'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CarFront } from 'lucide-react'
import type { Vehicle } from './vehicle-selector'

export function VehicleCarousel({ vehicles }: { vehicles: Vehicle[] }) {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (direction: number) => {
    const card = track.current?.querySelector('article')
    if (track.current && card) track.current.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: 'smooth' })
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Feitos para o seu caminho</p>
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">Escolha seu Chevrolet.</h2>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => scroll(-1)} aria-label="Veículos anteriores" className="flex size-12 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground hover:text-background"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => scroll(1)} aria-label="Próximos veículos" className="flex size-12 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground hover:text-background"><ArrowRight size={18} /></button>
        </div>
      </div>
      <div ref={track} tabIndex={0} aria-label="Vitrine de veículos; role horizontalmente para ver mais" className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 focus-visible:outline-2 focus-visible:outline-primary">
        {vehicles.map((vehicle) => (
          <article key={vehicle.name} className="group flex w-[88%] shrink-0 snap-start flex-col border border-border bg-card text-card-foreground sm:w-[48%] lg:w-[39%]">
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
              {vehicle.image ? <Image src={vehicle.image} alt={vehicle.name} fill sizes="(min-width: 1024px) 39vw, (min-width: 640px) 48vw, 88vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <div className="flex h-full flex-col items-center justify-center gap-4 text-muted-foreground"><CarFront size={48} strokeWidth={1} aria-hidden="true" /><span className="text-xs font-bold uppercase tracking-[0.18em]">Novidade em breve</span></div>}
              <span className="absolute left-5 top-5 bg-background px-3 py-2 text-xs font-bold uppercase tracking-wider text-foreground">{vehicle.available ? 'Disponível' : 'Em breve'}</span>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">{vehicle.tagline}</p>
              <h3 className="font-heading text-2xl font-bold tracking-tight">{vehicle.name}</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{vehicle.description}</p>
              {vehicle.available && vehicle.href ? <Link href={vehicle.href} className="mt-4 inline-flex items-center gap-2 self-start text-sm font-bold text-primary hover:underline">Conhecer o veículo <ArrowRight size={16} aria-hidden="true" /></Link> : <span className="mt-4 text-sm font-semibold text-muted-foreground">Em breve na Javep</span>}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
