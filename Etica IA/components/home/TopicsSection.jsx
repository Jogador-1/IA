import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Eye, Scale, Users, Lock, Lightbulb } from "lucide-react";

const topics = [
  {
    icon: ShieldCheck,
    title: "Viés e Discriminação",
    description:
      "Algoritmos podem perpetuar preconceitos presentes nos dados de treino, resultando em decisões injustas contra grupos vulneráveis.",
    color: "from-red-500 to-rose-600",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
  },
  {
    icon: Eye,
    title: "Transparência",
    description:
      "A 'caixa-preta' dos modelos de IA levanta questões sobre a explicabilidade das decisões automatizadas.",
    color: "from-amber-500 to-orange-600",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: Lock,
    title: "Privacidade",
    description:
      "O uso massivo de dados pessoais para treinar modelos gera preocupações sobre vigilância e consentimento.",
    color: "from-indigo-500 to-blue-600",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },
  {
    icon: Scale,
    title: "Responsabilidade",
    description:
      "Quando a IA erra, quem é responsável? Definir accountability é um dos maiores desafios éticos atuais.",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: Users,
    title: "Impacto Social",
    description:
      "Automação e IA afetam empregos, desigualdade e dinâmicas sociais de formas profundas e nem sempre previsíveis.",
    color: "from-emerald-500 to-green-600",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: Lightbulb,
    title: "IA para o Bem",
    description:
      "Quando desenvolvida com ética, a IA pode resolver problemas em saúde, educação, meio ambiente e muito mais.",
    color: "from-cyan-500 to-teal-600",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
];

export default function TopicsSection() {
  return (
    <section id="topicos" className="py-24 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-indigo-400 tracking-widest uppercase">
            Tópicos Essenciais
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 tracking-tight">
            Pilares da Ética em IA
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
            Conheça os principais temas que norteiam o debate sobre o uso
            responsável da inteligência artificial.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div
                className={`group relative h-full p-8 rounded-3xl border ${topic.border} ${topic.bg} backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${topic.color} flex items-center justify-center mb-5 shadow-lg`}
                >
                  <topic.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {topic.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {topic.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}