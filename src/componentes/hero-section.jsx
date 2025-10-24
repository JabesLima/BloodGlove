import Fitness from "./../photos/Fitness.jpg";


export default function Herosection() {

  return (
    <section className="relative bg-gradient-to-br from-background to-muted py-20 lg:py-32">

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid lg:grid-cols-2 gap-12 items-center">

                <div className="space-y-8 ">

                    <div className="space-y-4">
                        <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">Transforme seu <span className="text-red-600">corpo</span> com treinos{" "} <span className="text-red-600">profissionais</span> </h1>
                        <p className="text-xl text-black-100 text-pretty mx-w-2x1">
                          Acesse conteúdo exclusivo de boxe, musculação e programas especializados. Seja diferente dos demais 🥊
                        </p>
                    </div>

                </div>

                <div className="relative">

                    <div className="aspect-square bg-gradient-to-br from-primary/20 rounded-2xl flex items-center justify-center">
                        <img src={Fitness}
                        alt="Equipamentos de treino - luvas de boxe e halteres"
                        className="w-full h-full object-cover rounded-2xl" />
                    </div>

                </div>

            </div>

        </div>

    </section>
  )
}

