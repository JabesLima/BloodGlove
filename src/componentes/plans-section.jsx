import { faL } from "@fortawesome/free-solid-svg-icons"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Funcional",
    price: 40,
    description: "Programa especializado para homens e mulheres.",
    features: [
      "Treino voltado ao emagrecimento saudável",
      "Resultados seguros e sustentáveis",
      "Melhora da mobilidade e resistência física",
      "Elevação da autoestima",
      "Prevenção de lesões",
    ],
    zap: "https://wa.me/5575992251548?text=Ol%C3%A1,%20vi%20o%20plano%20funcional%20e%20fiquei%20interessado(a).%20Quando%20podemos%20come%C3%A7ar?",
    popular: false,
  },
  {
    name: "Boxe",
    price: 40,
    description: "Treinos completos de boxe para todos os níveis",
    features: [
      "Técnicas fundamentais",
      "Aumenta a resistência e a saúde cardiovascular",
      "Combos e sequências",
      "Fortalece toda a musculatura corporal",
      "Auxilia na perda de peso e definição",
    ],
    zap: "https://wa.me/5575992251548?text=Ol%C3%A1,%20vi%20o%20plano%20de%20boxe%20e%20fiquei%20interessado.%20Quando%20podemos%20come%C3%A7ar?",
    popular: true,
  },
  {
    name: "Musculação",
    price: 40,
    description: "Programa especializado para homens e mulheres",
    features: [
      "Treinos personalizados",
      "Foco nos seus objetivos de corpo",
      "Exercícios enviados online",
      "Respostas rápidas via WhatsApp",
      "Acompanhamento mensal de evolução",
    ],
    zap: "https://wa.me/5575992251548?text=Ol%C3%A1,%20vi%20o%20plano%20de%20musculação%20e%20fiquei%20interessado.%20Quando%20podemos%20come%C3%A7ar?",
    popular: false,
  },
]




export default function PlanssSection() {

  return (
    <section id="planos" className="py-20 bg-muted/30">

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center space-y-4 mb-16">
                <h2 className="text-3xl lg:text-5xl font-bold text-balance">
                    Escolha seu <span className="text-primary">plano ideal</span>
                </h2>

                <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
                    Planos mensais flexíveis com conteúdo de alta qualidade. Cancele quando quiser, sem compromisso.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

                {plans.map((plan, index) => (
                    <div key={index} className={`relative ${plan.popular ? "border border-red-600 shadow-lg scale-105 rounded-2xl p-5" : "border rounded-2xl p-5"}`}>

                        {plan.popular && (
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-600 text-white text-[12px] p-1 rounded-[10px] font-bold">Mais Popular</div>
                        )}

                        <div className="text-center pb-8">
                            <h1 className="text-2xl font-bold ">{plan.name}</h1>
                            <p className="text-[13px]">{plan.description}</p>
                            <div className="pt-4">
                                <span className="text-4xl font-bold text-red-600">R${plan.price}</span>
                                <span className="text-muted-foreground">/mês</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                                {plan.features.map((feature, featureIndex) => (
                                    <div key={featureIndex} className="flex items-center space-x-3">
                                        <Check className="h-5 w-5 text-red-600 shrink-0" />
                                        <span className="text-sm">{feature}</span>
                                    </div>
                                ))}
                        </div>


                        <div className="pt-10">
                            <button className="w-full bg-red-600 text-white p-1 rounded-[6px]" variant={plan.popular ? "default" : "outline"} size="lg" asChild>
                                <a href={plan.zap} className="text-[15px]" target="_blank">Entrar em contato</a>
                            </button>
                        </div>

                    </div>
                ))}
            </div>

        </div>

    </section>
  )
}


