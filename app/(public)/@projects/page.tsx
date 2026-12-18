import { CarouselProject } from "@/components/carrousel-projects";
import { Badge } from "@/components/ui/badge";
import { SquareArrowOutUpRight } from "lucide-react";
import Link from "next/link";
import { BsGithub } from "react-icons/bs";
import {
    FaAws,
    FaCode,
    FaNodeJs,
    FaReact,
} from "react-icons/fa";
import {
    RiNextjsFill,
    RiTailwindCssFill,
} from "react-icons/ri";
import {
    SiAngular,
    SiBetterauth,
    SiCloudflare,
    SiExpo,
    SiFirebase,
    SiMercadopago,
    SiMui,
    SiNestjs,
    SiPostgresql,
    SiPrisma,
    SiShadcnui,
    SiStripe,
    SiTypescript,
    SiVite,
    SiDrizzle,
    SiReactquery
} from "react-icons/si";

const projects = [

    {
        id: "usemana",
        name: "Use Mana — E-commerce",
        category: "E-commerce",
        description:
            "E-commerce em produção, desenvolvido de ponta a ponta, com experiência de compra, gestão de pedidos e operação integrada ao painel administrativo e PDV.",
        features: [
            "Catálogo de produtos com variantes, tamanhos e controle de estoque.",
            "Carrinho, checkout e acompanhamento de pedidos.",
            "Painel administrativo e ponto de venda (PDV).",
            "Busca de produtos e variantes por código de barras.",
            "Integração de pagamentos e fluxo de pedidos.",
        ],
        technologies: [
            { name: "Next.js", icon: RiNextjsFill },
            { name: "React", icon: FaReact },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Node.js", icon: FaNodeJs },
            { name: "Drizzle", icon: SiDrizzle },
            { name: "ReactQuery", icon: SiReactquery },
            { name: "Better Auth", icon: SiBetterauth },
            { name: "Mercado Pago", icon: SiMercadopago },
            { name: "Cloudflare R2", icon: SiCloudflare },
            { name: "Tailwind CSS", icon: RiTailwindCssFill },
        ],
        images: [
            "/assets/use-mana1.png",
            "/assets/use-mana2.png",
            "/assets/use-mana3.png",
            "/assets/use-mana4.png",
        ],
        demo: "https://use-mana-ecommerce.vercel.app",
        repository: "https://github.com/Augusto9237/use-mana-ecommerce",
    },
    {
        id: "dg-notas",
        name: "DG Redação — Plataforma de Mentoria e Redação",
        category: "SaaS / EdTech",
        description:
            "Plataforma educacional que conecta professores e alunos em um ambiente de aprendizagem, correção de redações e acompanhamento de desempenho.",
        features: [
            "Correção de redações organizada pelas cinco competências do ENEM.",
            "Dashboards específicos para alunos e professores.",
            "Agendamento de mentorias e gestão de alunos.",
            "Área de membros com videoaulas e acesso protegido.",
            "PWA e notificações para engajamento dos usuários.",
        ],
        technologies: [
            { name: "Next.js 16", icon: RiNextjsFill },
            { name: "React 19", icon: FaReact },
            { name: "TypeScript", icon: SiTypescript },
            { name: "PostgreSQL", icon: SiPostgresql },
            { name: "Prisma", icon: SiPrisma },
            { name: "Better Auth", icon: SiBetterauth },
            { name: "Cloudflare R2", icon: SiCloudflare },
            { name: "Tailwind CSS", icon: RiTailwindCssFill },
        ],
        images: [
            "/assets/dg1.png",
            "/assets/dg2.png",
            "/assets/dg3.png",
            "/assets/dg4.png",
            "/assets/dg5.png"
        ],
        demo: "https://dg-redacao.vercel.app",
        repository: "https://github.com/Augusto9237/dg-notas",
    },
    {
        id: "orcafacil",
        name: "OrçaFácil",
        category: "SaaS / Gestão",
        description:
            "Aplicação de gestão comercial para estruturar o fluxo de orçamentos e ordens de serviço, com foco em uma operação simples e centralizada.",
        features: [
            "Cadastro e organização de clientes.",
            "Criação e acompanhamento de orçamentos.",
            "Fluxo de ordens de serviço.",
            "Interface responsiva para rotinas comerciais.",
        ],
        technologies: [
            { name: "Next.js", icon: RiNextjsFill },
            { name: "React", icon: FaReact },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Node.js", icon: FaNodeJs },
            { name: "Prisma", icon: SiPrisma },
            { name: "Tailwind CSS", icon: RiTailwindCssFill },
        ],
        images: [
            "/assets/orca1.png",
            "/assets/orca2.png",
            "/assets/orca3.png",
            "/assets/orca4.png",
        ],
        demo: null,
        repository: "https://github.com/Augusto9237/orcafacil",
    },
    {
        id: "portfoliogah",
        name: "Portfólio Alexssandra Gaetana — Consultoria Comercial",
        category: "Website / Portfólio",
        description:
            "Website institucional desenvolvido para apresentar a trajetória, as competências e o portfólio de um consultor comercial, com páginas dedicadas à apresentação profissional e ao contato.",
        features: [
            "Página inicial de apresentação profissional.",
            "Seções de perfil, áreas de expertise e portfólio.",
            "Página de contato para facilitar novas oportunidades.",
            "Layout responsivo com navegação entre seções.",
        ],
        technologies: [
            { name: "React", icon: FaReact },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Vite", icon: SiVite },
            { name: "Tailwind CSS", icon: RiTailwindCssFill },
            { name: "Shadcnui", icon: SiShadcnui },
            { name: "Cloudflare", icon: SiCloudflare },
        ],
        images: [
            "/assets/ale1.png",
            "/assets/ale2.png",
            "/assets/ale3.png",
            "/assets/ale4.png",
        ],
        demo: "https://alexssandragah.as-code-dev25.workers.dev",
        repository: "https://github.com/Augusto9237/Portfoliogah",
    },
    {
        id: "auto-tech",
        name: "Auto Tech",
        category: "E-commerce",
        description:
            "E-commerce especializado em acessórios, som e eletrônicos automotivos, com catálogo, jornada de compra e ferramentas de administração.",
        features: [
            "Catálogo de produtos organizado por categorias.",
            "Carrinho de compras com cálculo de frete.",
            "Checkout integrado ao Mercado Pago.",
            "Painel administrativo para produtos e pedidos.",
        ],
        technologies: [
            { name: "React", icon: FaReact },
            { name: "Next.js", icon: RiNextjsFill },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Node.js", icon: FaNodeJs },
            { name: "Prisma", icon: SiPrisma },
            { name: "Tailwind CSS", icon: RiTailwindCssFill },
            { name: "shadcn/ui", icon: SiShadcnui },
            { name: "Mercado Pago", icon: SiMercadopago },
            { name: "S3", icon: FaAws },
        ],
        images: [],
        demo: "https://auto-tech-store.vercel.app",
        repository: "https://github.com/Augusto9237/auto-tech-store",
    },
    {
        id: "amazon-food",
        name: "Amazon Food",
        category: "SaaS / Food Service",
        description:
            "Sistema para gestão da operação de restaurantes, reunindo pedidos, produtos, mesas, atendentes e ferramentas de venda em um único ambiente.",
        features: [
            "Gestão de pedidos e acompanhamento do fluxo de atendimento.",
            "Cadastro e organização de produtos e categorias.",
            "Gestão de mesas e atendimento por mesa.",
            "PDV para registrar e gerenciar vendas.",
            "Painel de cozinha (KDS) e gestão de atendentes.",
        ],
        technologies: [
            { name: "Next.js 15", icon: RiNextjsFill },
            { name: "React 19", icon: FaReact },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Firebase", icon: SiFirebase },
            { name: "NextAuth", icon: RiNextjsFill },
            { name: "Tailwind CSS", icon: RiTailwindCssFill },
            { name: "Zod", icon: SiTypescript },
        ],
        images: [
            "/assets/food2.png",
            "/assets/food1.png",
            "/assets/food3.png"
        ],
        demo: null,
        repository: "https://github.com/Augusto9237/amazon-food",
    },
    {
        id: "project-buzzfeed",
        name: "Project BuzzFeed — Quiz Interativo",
        category: "Curso / Bootcamp · Angular",
        description:
            "Aplicação de quiz interativo inspirada no formato BuzzFeed, desenvolvida com Angular para praticar componentes, ciclo de vida, templates e gerenciamento do estado das perguntas e respostas.",
        features: [
            "Carregamento de perguntas e alternativas a partir de um arquivo JSON.",
            "Navegação sequencial entre perguntas.",
            "Registro das respostas selecionadas pelo usuário.",
            "Apuração da resposta predominante para gerar o resultado.",
            "Componentes standalone e renderização condicional dos estados do quiz.",
        ],
        technologies: [
            { name: "Angular 17", icon: SiAngular },
            { name: "TypeScript 5", icon: SiTypescript },
            { name: "RxJS 7", icon: FaCode },
        ],
        images: [],
        demo: null,
        repository: "https://github.com/Augusto9237/project-buzzfeed",
    },
    {
        id: "gam3r-store",
        name: "gam3r.store — E-commerce Gamer",
        category: "Curso / Bootcamp · Full Stack",
        description:
            "Projeto de e-commerce para o segmento gamer, organizado em monorepo e com aplicações web, mobile e backend, explorando compartilhamento de lógica de negócio entre diferentes plataformas.",
        features: [
            "Catálogo de produtos com avaliações e especificações técnicas.",
            "Página de detalhes de produtos e informações de preço.",
            "Carrinho de compras e fluxo de checkout.",
            "Formulário de entrega, seleção de pagamento e cálculo de parcelamento.",
            "Aplicação mobile com navegação e fluxos de compra.",
            "Módulos compartilhados para carrinho, pedidos, produtos e parcelamento.",
        ],
        technologies: [
            { name: "Next.js 14", icon: RiNextjsFill },
            { name: "React 18", icon: FaReact },
            { name: "React Native", icon: FaReact },
            { name: "Expo", icon: SiExpo },
            { name: "NestJS 10", icon: SiNestjs },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Prisma", icon: SiPrisma },
            { name: "PostgreSQL", icon: SiPostgresql },
            { name: "Turborepo", icon: SiTypescript },
        ],
        images: [],
        demo: null,
        repository: "https://github.com/Augusto9237/gam3r.store",
    },
];

export default function Projects() {
    return (
        <section
            id="projects"
            className="min-h-screen text-white flex flex-col w-full max-w-screen-lg mx-auto max-xl:px-5 max-md:mt-5 overflow-x-hidden"
        >
            <header className="flex flex-col gap-2 justify-center max-sm:mt-20 mt-28">
                <h1 className="font-bold max-md:text-2xl text-3xl uppercase">
                    Principais projetos
                </h1>
            </header>

            <main className="flex flex-col w-full py-8 gap-12">
                {projects.map((project) => (
                    <article
                        key={project.id}
                        className="flex max-md:flex-col w-full gap-8"
                    >
                        <div className="p-4 flex-1 flex flex-col bg-zinc-900 overflow-hidden justify-center gap-4 max-md:gap-2 rounded-md min-w-0">
                            <Badge>{project.category}</Badge>

                            <div className="max-md:px-2 px-3.5">
                                {project.images.length > 0 ? (
                                    <CarouselProject
                                        images={project.images}
                                        projectName={project.name}
                                    />
                                ) : (
                                    <div className="aspect-video w-full rounded-md border border-white/10 bg-zinc-900 flex items-center justify-center">
                                        <span className="text-zinc-500 text-sm">
                                            Imagens do projeto em breve
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col justify-center min-w-0">
                            <h2 className="font-semibold text-lg mb-2">
                                {project.name}
                            </h2>

                            <p className="text-zinc-400 text-justify mb-4">
                                {project.description}
                            </p>

                            <div className="mb-5">
                                <h3 className="font-semibold text-white mb-2">
                                    Funcionalidades
                                </h3>
                                <ul className="list-disc pl-5 space-y-1 text-zinc-400 text-sm">
                                    {project.features.map((feature) => (
                                        <li key={feature}>{feature}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="text-zinc-400">
                                <h3 className="font-semibold text-white mb-2">
                                    Tecnologias utilizadas
                                </h3>
                                <div className="flex gap-x-3 gap-y-2 flex-wrap text-sm">
                                    {project.technologies.map(({ name, icon: Icon }) => (
                                        <span
                                            key={name}
                                            className="flex gap-1 items-center"
                                        >
                                            <Icon />
                                            {name}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-5 items-center mt-5 flex-wrap">
                                {project.demo && (
                                    <Link
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex gap-2 items-center text-primary"
                                    >
                                        <span className="leading-tight mt-[2px]">
                                            DEMO
                                        </span>
                                        <SquareArrowOutUpRight size={17} />
                                    </Link>
                                )}

                                {project.repository && (
                                    <Link
                                        href={project.repository}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex gap-2 items-center text-primary"
                                    >
                                        <span className="leading-tight mt-[2px]">
                                            REPOSITÓRIO
                                        </span>
                                        <BsGithub size={17} />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </main>
        </section>
    );
}
