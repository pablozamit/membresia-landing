import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function MembershipLanding() {
  return (
    <div className="min-h-screen">
      {/* Promotional Banner */}
      <div className="bg-accent text-center text-sm font-bold text-accent-foreground">
        <div className="container mx-auto px-4 py-3">
          ¡OFERTA ESPECIAL! Tu matrícula de 6 o 12 meses incluye una llamada de 45 minutos conmigo. Solo hasta el 1 de
          diciembre.
        </div>
      </div>

      {/* Hero Section - Solution Introduction */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-accent/5" />

        <div className="container relative mx-auto px-4 py-24 md:py-40">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 border border-primary/30 bg-primary/10 px-4 py-2 font-mono text-xs uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              NUEVA MEMBRESÍA PABLO ZAMIT
            </div>

            <h1 className="mb-8 text-balance font-sans text-5xl font-bold uppercase leading-[0.95] tracking-tighter text-foreground md:text-7xl lg:text-8xl">
              Transmutación Sexual,
              <br />
              Biohacking y
              <br />
              <span className="text-primary">Productividad Extrema</span>
            </h1>


            <div className="flex flex-wrap justify-center gap-4">
              <Link href="https://forms.gle/E4W9oeSfsgQb599YA">
                <Button
                  size="lg"
                  className="group h-14 bg-accent px-8 text-base font-bold uppercase tracking-wide text-accent-foreground hover:bg-accent/90"
                >
                  Empezar Ahora
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Three Pillars Section */}
      <section className="border-b border-border py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl space-y-24">
            {/* Pillar 1 */}
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <div className="mb-6 inline-flex items-center gap-3 border-2 border-primary bg-primary/10 px-4 py-2 font-mono text-sm font-bold uppercase tracking-wider text-primary">
                  <span className="font-mono">01</span>
                  <span className="h-4 w-px bg-primary/50" />
                  Pilar 1
                </div>
                <h3 className="mb-4 text-4xl font-bold uppercase leading-tight tracking-tight md:text-5xl">
                  Transmutación
                  <br />
                  <span className="text-primary">Sexual</span>
                </h3>
                <p className="mb-6 text-xl font-bold text-muted-foreground">
                  Deja la pornografía y la masturbación y usa la retención seminal para aumentar tu energía
                </p>
              </div>
              <Card className="border-2 border-border bg-card p-8">
                <ul className="space-y-5">
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">Acceso a todos los cursos</strong> de Pablo Zamit sobre
                      retención seminal y sexo sin eyaculación
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      Desde cómo <strong className="text-foreground">abandonar la pornografía y la masturbación</strong>{" "}
                      hasta técnicas avanzadas
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      Pablo Zamit responderá el <strong className="text-foreground">100% de las dudas</strong>{" "}
                      publicadas en el grupo de WhatsApp de la membresía.
                    </span>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Pillar 2 */}
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div className="md:order-2">
                <div className="mb-6 inline-flex items-center gap-3 border-2 border-primary bg-primary/10 px-4 py-2 font-mono text-sm font-bold uppercase tracking-wider text-primary">
                  <span className="font-mono">02</span>
                  <span className="h-4 w-px bg-primary/50" />
                  Pilar 2
                </div>
                <h3 className="mb-4 text-4xl font-bold uppercase leading-tight tracking-tight md:text-5xl">
                  Bio
                  <span className="text-primary">hacking</span>
                </h3>
                <p className="mb-6 text-xl font-bold text-muted-foreground">El Manual de tu Biología</p>
              </div>
              <Card className="border-2 border-border bg-card p-8 md:order-1">
                <ul className="space-y-5">
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      Acceso a la <strong className="text-foreground">&quot;Enciclopedia de Biohacking&quot;</strong> personal de
                      Pablo
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      Más de <strong className="text-foreground">400 notas detalladas</strong> sobre biohacking para
                      hombres
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">Alimentación, suplementación, optimización hormonal</strong>{" "}
                      (testosterona, dopamina)
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">Ejercicios, sueño y recuperación</strong> optimizados
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      También incluye <strong className="text-foreground">notas sobre marketing, ventas e IA</strong>
                    </span>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Pillar 3 */}
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <div className="mb-6 inline-flex items-center gap-3 border-2 border-accent bg-accent/10 px-4 py-2 font-mono text-sm font-bold uppercase tracking-wider text-accent">
                  <span className="font-mono">03</span>
                  <span className="h-4 w-px bg-accent/50" />
                  Pilar 3
                </div>
                <h3 className="mb-4 text-4xl font-bold uppercase leading-tight tracking-tight md:text-5xl">
                  Productividad
                  <br />
                  <span className="text-accent">Extrema</span>
                </h3>
                <p className="mb-6 text-xl font-bold text-muted-foreground">El Sistema para Conquistar Metas</p>
              </div>
              <Card className="border-2 border-border bg-card p-8">
                <ul className="space-y-5">
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-accent" />
                    <span className="leading-relaxed">
                      Acceso al <strong className="text-foreground">&quot;Club de Productividad Extrema&quot;</strong>
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-accent" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">Encuentros grupales en vivo</strong> cada domingo a las 2:00
                      PM (hora de España)
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-accent" />
                    <span className="leading-relaxed">
                      Repaso de metas semanales en <strong className="text-foreground">4 áreas clave:</strong> Salud,
                      Finanzas, Relaciones y Aprendizaje
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-accent" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">&quot;Parejas de armas&quot;</strong> (accountability partners) para
                      máximo compromiso
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-accent" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">(Próximamente)</strong> Si no puedes asistir a la reunión,
                      además de las grabaciones, podrás establecer tus metas con nuestro chatbot
                    </span>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Pillar 4 */}
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div className="md:order-2">
                <div className="mb-6 inline-flex items-center gap-3">
                  <div className="inline-flex items-center gap-3 border-2 border-primary bg-primary/10 px-4 py-2 font-mono text-sm font-bold uppercase tracking-wider text-primary">
                    <span className="font-mono">04</span>
                    <span className="h-4 w-px bg-primary/50" />
                    Pilar 4
                  </div>
                  <div className="inline-flex items-center gap-3 border-2 border-accent bg-accent/10 px-4 py-2 font-mono text-sm font-bold uppercase tracking-wider text-accent">
                    NUEVO
                  </div>
                </div>

                <h3 className="mb-4 text-4xl font-bold uppercase leading-tight tracking-tight md:text-5xl">
                  Sistema de
                  <br />
                  <span className="text-primary">Clanes</span>
                </h3>
                <p className="mb-6 text-xl font-bold text-muted-foreground">Compite. Gana. Conquista.</p>
              </div>
              <Card className="border-2 border-border bg-card p-8 md:order-1">
                <ul className="space-y-5">
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      Únete hasta a <strong className="text-foreground">3 clanes</strong>, grupos reducidos de hombres
                      con objetivos específicos.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">Ejercicios de potencia, emprendimiento digital, meditación</strong>{" "}
                      y mucho más.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      Participa en <strong className="text-foreground">retos mensuales</strong> y compite con otros
                      clanes.
                    </span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative overflow-hidden border-b border-border py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <div className="mb-4 inline-block border-l-4 border-accent pl-4 font-mono text-sm uppercase tracking-widest text-accent">
                Inversión
              </div>
              <h2 className="mb-4 text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl">
                Planes de acceso
              </h2>
              <p className="text-lg text-muted-foreground">
                Elige el plan que mejor se adapte a ti
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* 1 Month */}
              <Card className="relative border-2 border-border bg-card p-6 transition-all hover:border-primary/50">
                <div className="mb-6">
                  <div className="mb-2 font-mono text-sm uppercase tracking-wider text-muted-foreground">1 Mes</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">9,90€</span>
                  </div>
                </div>
                <Link href="https://forms.gle/E4W9oeSfsgQb599YA" className="w-full">
                  <Button className="w-full border-2 border-primary bg-transparent font-bold uppercase tracking-wide text-primary hover:bg-primary hover:text-primary-foreground">
                    Comenzar
                  </Button>
                </Link>
              </Card>

              {/* 3 Months */}
              <Card className="relative border-2 border-border bg-card p-6 transition-all hover:border-primary/50">
                <div className="mb-6">
                  <div className="mb-2 font-mono text-sm uppercase tracking-wider text-muted-foreground">3 Meses</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">24€</span>
                  </div>
                  <p className="mt-2 font-mono text-sm text-muted-foreground">8€/mes</p>
                </div>
                <Link href="https://forms.gle/E4W9oeSfsgQb599YA" className="w-full">
                  <Button className="w-full border-2 border-primary bg-transparent font-bold uppercase tracking-wide text-primary hover:bg-primary hover:text-primary-foreground">
                    Comenzar
                  </Button>
                </Link>
              </Card>

              {/* 6 Months */}
              <Card className="relative border-2 border-border bg-card p-6 transition-all hover:border-primary/50">
                <div className="mb-6">
                  <div className="mb-2 font-mono text-sm uppercase tracking-wider text-muted-foreground">6 Meses</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">45€</span>
                  </div>
                  <p className="mt-2 font-mono text-sm text-muted-foreground">7,50€/mes</p>
                </div>
                <div className="mb-4 text-center text-sm">
                  <p className="font-bold text-accent">Llamada de 45min incluida</p>
                </div>
                <Link href="https://forms.gle/E4W9oeSfsgQb599YA" className="w-full">
                  <Button className="w-full border-2 border-primary bg-transparent font-bold uppercase tracking-wide text-primary hover:bg-primary hover:text-primary-foreground">
                    Comenzar
                  </Button>
                </Link>
              </Card>

              {/* 12 Months - Recommended */}
              <Card className="relative border-2 border-accent bg-card p-6 shadow-lg shadow-accent/20">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="border border-accent bg-accent px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-accent-foreground">
                    MEJOR VALOR
                  </span>
                </div>
                <div className="mb-6">
                  <div className="mb-2 font-mono text-sm uppercase tracking-wider text-muted-foreground">12 Meses</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">60€</span>
                  </div>
                  <p className="mt-2 font-mono text-sm font-bold text-accent">Solo 5€/mes</p>
                </div>
                <div className="mb-4 text-center text-sm">
                  <p className="font-bold text-accent">Llamada de 45min incluida</p>
                </div>
                <Link href="https://forms.gle/E4W9oeSfsgQb599YA" className="w-full">
                  <Button className="w-full bg-accent font-bold uppercase tracking-wide text-accent-foreground hover:bg-accent/90">
                    Comenzar
                  </Button>
                </Link>
              </Card>
            </div>
            <div className="mt-8 text-center text-sm text-muted-foreground">
              <p>
                * La llamada de 45 minutos con Pablo Zamit está incluida en los planes de 6 y 12 meses. Oferta válida
                hasta el 1 de diciembre.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
