import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, MapPin, MessageCircle } from 'lucide-react'
import { VehicleCarousel } from './vehicle-carousel'
import { InstagramIcon } from './icons'

export type Vehicle = {
  name: string
  tagline: string
  description: string
  image?: string
  href?: string
  available: boolean
}

type Homepage = {
  heroImage: string
  heroImageAlt: string
  facadeImage?: string
  showroomImage?: string
  teamImage?: string
  courtyardImage?: string
}

const contactUrl = 'https://wa.me/551421047005?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20os%20ve%C3%ADculos%20da%20Javep.'
const units = [
  { name: 'Jaú', address: 'Av. Antônio Henrique G. Pelegrina, 55 - Vila Industrial, Jaú - SP' },
  { name: 'Marília', address: 'Av. Tiradentes, 1360 - Fragata, Marília - SP' },
  { name: 'São Carlos', address: 'Av. Comendador Alfredo Maffei, 200 - São Carlos - SP' },
  { name: 'Ribeirão Preto', address: 'Av. Bráz Olaia Acosta, 2040 - Jd. Nova Aliança - Ribeirão Preto - SP' },
  { name: 'Araçatuba', address: 'Av. Joaquim Pompeu de Toledo, 333 - Parque Baguaçu - Araçatuba - SP' },
  { name: 'São José do Rio Preto', address: 'Av. José Munia, 6400 - Jd. Francisco Fernandes - São José do Rio Preto - SP' },
]

function HomeHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 text-foreground backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="Javep Chevrolet, página inicial" className="flex h-20 items-center overflow-hidden"><Image src="/logo-dark.png" alt="Javep Chevrolet" width={160} height={80} className="h-36 w-auto object-contain" priority /></Link>
        <nav aria-label="Navegação principal" className="flex items-center gap-5 sm:gap-8">
          <a href="#veiculos" className="text-sm font-semibold transition-colors hover:text-primary">Veículos</a>
          <a href="#sobre" className="hidden text-sm font-semibold transition-colors hover:text-primary md:block">A Javep</a>
          <a href="#unidades" className="hidden text-sm font-semibold transition-colors hover:text-primary md:block">Unidades</a>
          <a href={contactUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:px-5"><MessageCircle size={16} aria-hidden="true" /><span className="hidden sm:inline">Fale com um consultor</span><span className="sm:hidden">Contato</span></a>
        </nav>
      </div>
    </header>
  )
}

function HomeFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-14 sm:px-8 lg:flex-row lg:justify-between">
        <div className="flex max-w-xs flex-col items-start gap-4"><Image src="/placeholder-logo.png" alt="Javep Chevrolet" width={160} height={80} className="h-20 w-auto object-contain" /><p className="text-sm leading-relaxed text-background/70">Seu próximo Chevrolet começa aqui.</p></div>
        <div className="flex flex-wrap gap-12 sm:gap-20">
          <div className="flex flex-col gap-4"><h2 className="text-xs font-bold uppercase tracking-[0.18em] text-background/60">Explore</h2><a href="#veiculos" className="text-sm hover:underline">Veículos</a><a href="#sobre" className="text-sm hover:underline">A Javep</a><a href="#unidades" className="text-sm hover:underline">Unidades</a></div>
          <div className="flex flex-col gap-4"><h2 className="text-xs font-bold uppercase tracking-[0.18em] text-background/60">Conecte-se</h2><a href={contactUrl} target="_blank" rel="noopener noreferrer" className="text-sm hover:underline">Fale com um consultor</a><a href="https://www.instagram.com/chevroletjavep" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:underline"><InstagramIcon size={16} /> @chevroletjavep</a></div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-background/20 px-5 py-6 text-sm text-background/60 sm:px-8">© {new Date().getFullYear()} Javep Chevrolet. Todos os direitos reservados.</div>
    </footer>
  )
}

export function VehicleSelector({ vehicles, homepage }: { vehicles: Vehicle[]; homepage?: Homepage }) {
  const institutionalImages = [
    { src: homepage?.facadeImage, alt: 'Fachada da Javep Chevrolet' },
    { src: homepage?.showroomImage, alt: 'Showroom da Javep Chevrolet' },
    { src: homepage?.teamImage, alt: 'Equipe de atendimento da Javep Chevrolet' },
    { src: homepage?.courtyardImage, alt: 'Veículos no pátio da Javep Chevrolet' },
  ].filter((image): image is { src: string; alt: string } => Boolean(image.src))

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HomeHeader />
      <main>
        <section className="relative flex min-h-[565px] items-end overflow-hidden bg-foreground text-background sm:min-h-[565px]">
          <Image src={homepage?.heroImage || '/images/sonic-front.png'} alt={homepage?.heroImageAlt || 'Chevrolet Sonic em movimento na estrada'} fill priority sizes="100vw" className="object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/55 to-foreground/10" />
          <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-5 pb-16 pt-32 sm:px-8 sm:pb-20">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-background/80">Bem-vindo à Javep Chevrolet</p>
            <h1 className="max-w-3xl text-balance font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">Seu próximo Chevrolet está aqui.</h1>
            <p className="max-w-md text-base leading-relaxed text-background/85 sm:text-lg">Encontre o Chevrolet que combina com você e descubra tudo o que ele pode oferecer.</p>
            <a href="#veiculos" className="inline-flex items-center gap-4 bg-primary px-6 py-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">Conheça nossos veículos <ArrowRight size={18} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="veiculos" className="scroll-mt-20 bg-secondary px-5 py-20 sm:px-8 sm:py-28"><div className="home-reveal mx-auto max-w-7xl"><VehicleCarousel vehicles={vehicles} /></div></section>

        <section id="sobre" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
          <div className="home-reveal mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><div className="flex max-w-2xl flex-col gap-4"><p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Conheça a Javep</p><h2 className="text-balance font-heading text-3xl font-bold tracking-tight sm:text-5xl">Mais do que um carro. Seu próximo caminho.</h2></div><div className="flex max-w-sm flex-col gap-5"><p className="text-base leading-relaxed text-muted-foreground">Na Javep Chevrolet, você encontra atendimento para descobrir o veículo que combina com você.</p><a href="#unidades" className="inline-flex items-center gap-2 self-start text-sm font-bold text-primary hover:underline">Encontre nossas unidades <ArrowDown size={16} aria-hidden="true" /></a></div></div>
            {institutionalImages.length > 0 ? <div className="mt-12 grid gap-4 sm:grid-cols-2">{institutionalImages.map((image) => <div key={image.alt} className="relative aspect-[16/10] overflow-hidden bg-muted"><Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" /></div>)}</div> : <div className="mt-12 grid gap-4 md:grid-cols-5"><div className="relative aspect-[16/10] overflow-hidden bg-muted md:col-span-3"><Image src="/images/sonic-rear.png" alt="Chevrolet Sonic visto de cima" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" /></div><div className="relative aspect-[16/10] overflow-hidden bg-muted md:col-span-2"><Image src="/images/sonic-side.png" alt="Interior do Chevrolet Sonic" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" /></div></div>}
          </div>
        </section>

        <section className="bg-foreground text-background"><div className="mx-auto flex max-w-7xl flex-col lg:flex-row"><div className="relative min-h-[350px] flex-1 overflow-hidden lg:min-h-[520px]"><Image src="/images/sonic-interior.png" alt="Traseira do Chevrolet Sonic" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" /></div><div className="flex flex-1 flex-col items-start justify-center gap-6 px-5 py-16 sm:px-12 lg:px-16"><p className="text-xs font-bold uppercase tracking-[0.22em] text-background/70">Experiência Chevrolet</p><h2 className="text-balance font-heading text-3xl font-bold tracking-tight sm:text-5xl">Cada detalhe faz parte do caminho.</h2><p className="max-w-sm text-base leading-relaxed text-background/75">Descubra o design e os detalhes do Chevrolet Sonic.</p><Link href="/sonic" className="inline-flex items-center gap-3 border border-background/60 px-6 py-4 text-sm font-bold transition-colors hover:bg-background hover:text-foreground">Conheça o Sonic <ArrowRight size={17} aria-hidden="true" /></Link></div></div></section>

        <section id="unidades" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"><div className="home-reveal mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div className="flex max-w-2xl flex-col gap-4"><p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Atendimento Javep</p><h2 className="text-balance font-heading text-3xl font-bold tracking-tight sm:text-5xl">Estamos prontos para encontrar seu próximo carro.</h2></div><a href={contactUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 self-start bg-primary px-6 py-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 md:self-auto"><MessageCircle size={18} aria-hidden="true" /> Fale com um consultor</a></div><div className="mt-14 grid gap-x-8 gap-y-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-3">{units.map((unit) => <div key={unit.name} className="flex items-start gap-3"><MapPin className="mt-1 shrink-0 text-primary" size={18} aria-hidden="true" /><div className="flex flex-col gap-2"><h3 className="font-heading text-lg font-bold">{unit.name}</h3><p className="text-sm leading-relaxed text-muted-foreground">{unit.address}</p></div></div>)}</div></div></section>
      </main>
      <HomeFooter />
    </div>
  )
}
