import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, ArrowRight } from "lucide-react"

export default function MembershipLanding() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Solution Introduction */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-accent/5" />

        <div className="container relative mx-auto px-4 py-24 md:py-40">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 border border-primary/30 bg-primary/10 px-4 py-2 font-mono text-xs uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Sistema de Transformación v2.0
            </div>

            <h1 className="mb-8 text-balance font-sans text-5xl font-bold uppercase leading-[0.95] tracking-tighter text-foreground md:text-7xl lg:text-8xl">
              Transmutación Sexual,
              <br />
              Biohacking y
              <br />
              <span className="text-primary">Productividad Extrema</span>
            </h1>

            <p className="mb-12 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              No es un curso más. Es un{" "}
              <span className="font-bold text-foreground">ecosistema completo de transformación</span> basado en 3
              pilares fundamentales que reconstruyen al hombre desde dentro hacia afuera.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="group h-14 bg-accent px-8 text-base font-bold uppercase tracking-wide text-accent-foreground hover:bg-accent/90"
              >
                Empezar Ahora
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 border-2 border-primary/30 bg-transparent px-8 text-base font-bold uppercase tracking-wide text-primary hover:bg-primary/10"
              >
                Ver Sistema
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Introduction */}
      <section className="relative overflow-hidden border-b border-border py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-block border-l-4 border-accent pl-4 font-mono text-sm uppercase tracking-widest text-accent">
              NUEVA MEMBRESÍA DE PABLO ZAMIT
            </div>
            <h2 className="mb-8 text-4xl font-bold uppercase leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Sistema integral de transformación masculina
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
              Sin rodeos. Sin excusas. <span className="font-bold text-foreground">Solo resultados reales</span> basados
              en ciencia, disciplina y acción.
            </p>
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
                <p className="mb-6 text-xl font-bold text-muted-foreground">El Motor de tu Poder</p>
              </div>
              <Card className="border-2 border-border bg-card p-8">
                <ul className="space-y-5">
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">Acceso completo</strong> a más de 11 cursos de Pablo Zamit
                      sobre Retención Seminal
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
                      <strong className="text-foreground">Sexo tántrico sin eyaculación</strong> y multiorgasmia
                      masculina
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">Sesiones semanales de Q&A</strong> con audios privados donde
                      Pablo responde todas tus dudas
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
                      Acceso a la <strong className="text-foreground">"Enciclopedia de Biohacking"</strong> personal de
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
                      <strong className="text-foreground">Bonus:</strong> Arsenal Mental con notas sobre marketing,
                      ventas e IA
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
                      Acceso al <strong className="text-foreground">"Club de Productividad Extrema"</strong>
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
                      <strong className="text-foreground">"Parejas de armas"</strong> (accountability partners) para
                      máximo compromiso
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <Check className="mt-1 h-6 w-6 shrink-0 text-accent" />
                    <span className="leading-relaxed">
                      <strong className="text-foreground">Sin excusas.</strong> Solo resultados medibles semana tras
                      semana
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
                Tu Plan de Acceso
              </h2>
              <p className="text-lg text-muted-foreground">
                Elige el plan que mejor se adapte a tu compromiso con la transformación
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
                <Button className="w-full border-2 border-primary bg-transparent font-bold uppercase tracking-wide text-primary hover:bg-primary hover:text-primary-foreground">
                  Comenzar
                </Button>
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
                <Button className="w-full border-2 border-primary bg-transparent font-bold uppercase tracking-wide text-primary hover:bg-primary hover:text-primary-foreground">
                  Comenzar
                </Button>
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
                <Button className="w-full border-2 border-primary bg-transparent font-bold uppercase tracking-wide text-primary hover:bg-primary hover:text-primary-foreground">
                  Comenzar
                </Button>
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
                <Button className="w-full bg-accent font-bold uppercase tracking-wide text-accent-foreground hover:bg-accent/90">
                  Comenzar
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden py-24 md:py-40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-accent/10 via-transparent to-primary/10" />

        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-8 text-4xl font-bold uppercase leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Es Momento
              <br />
              de <span className="text-accent">Actuar</span>
            </h2>
            <p className="mb-12 text-lg leading-relaxed text-muted-foreground md:text-xl">
              Cada día que pasa sin tomar acción es un día más lejos del hombre que sabes que puedes ser.{" "}
              <span className="font-bold text-foreground">La transformación no espera.</span> Tu mejor versión te está
              esperando.
            </p>
            <Button
              size="lg"
              className="group h-16 bg-accent px-12 text-lg font-bold uppercase tracking-wide text-accent-foreground hover:bg-accent/90"
            >
              Unirme a la Hermandad
              <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
