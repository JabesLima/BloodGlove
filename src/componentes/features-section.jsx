import { Dumbbell, Target, Users, Trophy, Clock, Shield } from "lucide-react";

const features = [
  {
    icon: Dumbbell,
    title: "Treinos Personalizados",
    description: "Cada treino é planejado para o seu corpo e seus objetivos, usando técnicas simples e eficazes.",
  },
  {
    icon: Target,
    title: "Resultados Sob Medida",
    description: "O foco é você. Cada treino é ajustado para o seu ritmo e evolução, garantindo progresso real.",
  },
  {
    icon: Users,
    title: "Acompanhamento Direto",
    description: "Treine com orientação próxima e atenção total em cada movimento, sempre com foco em segurança e performance.",
  },
  {
    icon: Trophy,
    title: "Transformações Reais",
    description: "Através de disciplina, técnica e constância, cada aluno alcança resultados que mudam corpo e mente.",
  },
  {
    icon: Clock,
    title: "Horários Flexíveis",
    description: "Aulas disponíveis das 14h às 20h, com liberdade para escolher o melhor horário pra você.",
  },
  {
    icon: Shield,
    title: "Treinos Seguros e Eficientes",
    description: "Cada exercício é feito com supervisão e correção constante, garantindo segurança e evolução sólida.",
  },
]


export default function Featuressection() {

  return (
    <section className="py-20">

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center space-y-4 mb-16">
                <h2 className="text-3xl lg:text-5xl font-bold text-balance">
                    Por que escolher a <span className="text-red-600">Blood Glove</span>?
                </h2>
                <p className="text-xl text-pretty max-w-3x1 mx-auto">
                    Oferecemos muito mais que treinos. É uma experiência completa de transformação física e mental.
                </p>
            </div>



            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => {
                    const Icon = feature.icon
                    return(
                        <div className="text-center p-7 hover:shadow-lg transition-shadow pt-5 cursor-pointer  rounded-2xl border sm:w-auto">
                            

                            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                                <Icon className="h-8 w-8 text-red-600"/>
                            </div>

                            <h1 className="text-xl font-bold">{feature.title}</h1>

                            <p className="text-base leading-relaxed pt-4">{feature.description}</p>
                        </div>
                    )
                })}
            </div>

        </div>

    </section>
  )
}