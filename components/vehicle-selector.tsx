import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, CarFront, MessageCircle } from 'lucide-react'

export type Vehicle = {
  name: string
  tagline: string
  description: string
  image?: string
  href?: string
  available: boolean
}

const contactUrl = 'https://wa.me/551421047005?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20os%20ve%C3%ADculos%20da%20Javep.'

export function VehicleSelector({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" aria-label="Javep Chevrolet, página inicial" className="flex h-20 items-center overflow-hidden">
            <Image src="/logo-dark.png" alt="Javep Chevrolet" width={160} height={80} className="h-24 w-auto object-contain" priority />
          </Link>
          <nav aria-label="Navegação principal" className="flex items-center gap-5 sm:gap-8">
            <a href="#veiculos" className="text-sm font-semibold text-foreground">Veículos</a>
            <a href={contactUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:px-5">
              <MessageCircle size={16} aria-hidden="true" /> <span className="hidden sm:inline">Fale com um consultor</span><span className="sm:hidden">Contato</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 sm:pb-14 sm:pt-20">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-primary"><span className="h-px w-8 bg-primary" /> Javep Chevrolet</p>
              <h1 className="text-balance font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">O próximo caminho <br className="hidden sm:block" /><span className="text-primary">começa aqui.</span></h1>
            </div>
            <div className="max-w-xs md:pb-1">
              <p className="text-base leading-relaxed text-muted-foreground">Encontre o Chevrolet que combina com você e descubra tudo o que ele pode oferecer.</p>
              <a href="#veiculos" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Explore os veículos <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="veiculos" className="scroll-mt-6 bg-secondary py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">Encontre o seu</p><h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">Escolha seu Chevrolet</h2></div>
              <span className="hidden text-sm text-muted-foreground sm:block">Seu próximo capítulo começa aqui.</span>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {vehicles.map((vehicle) => (
                <article key={vehicle.name} className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    {vehicle.image ? <Image src={vehicle.image} alt={vehicle.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="flex h-full flex-col items-center justify-center gap-4 text-muted-foreground"><CarFront size={54} strokeWidth={1} aria-hidden="true" /><span className="text-xs font-semibold uppercase tracking-[0.18em]">Novidade em breve</span></div>}
                    <span className="absolute left-4 top-4 rounded-full bg-background px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-foreground">{vehicle.available ? 'Disponível' : 'Em breve'}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mb-2 text-sm font-semibold text-primary">{vehicle.tagline}</p>
                    <h3 className="font-heading text-2xl font-bold tracking-tight">{vehicle.name}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{vehicle.description}</p>
                    {vehicle.available && vehicle.href ? <Link href={vehicle.href} className="mt-7 inline-flex items-center gap-2 self-start text-sm font-bold text-primary transition-colors hover:text-primary/70">Conhecer o veículo <ArrowRight size={17} aria-hidden="true" /></Link> : <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">Em breve na Javep</span>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">Estamos com você</p><h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">Dúvidas sobre qual escolher?</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Nossa equipe está pronta para ajudar você a encontrar o Chevrolet ideal.</p></div>
          <a href={contactUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-primary px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground md:self-auto">Falar com um consultor <ArrowRight size={16} aria-hidden="true" /></a>
        </section>
      </main>
      <footer className="bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
          <div><Image src="/placeholder-logo.png" alt="Javep Chevrolet" width={160} height={80} className="h-20 w-auto object-contain" /><p className="text-sm text-background/70">Seu próximo caminho começa aqui.</p></div>
          <p className="text-sm text-background/70">© {new Date().getFullYear()} Javep Chevrolet. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
