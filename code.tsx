"use client";
import { useState } from "react";
import { Button } from "/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "/components/ui/card";
import { Input } from "/components/ui/input";
import {
  Menu,
  X,
  ArrowRight,
  Users,
  Shield,
  MessageSquare,
  Radio,
  Smartphone,
  Globe,
  Eye,
  Vote,
  Megaphone,
  HeartHandshake,
  Check,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
} from "lucide-react";

export default function InterVoxLandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      icon: MessageSquare,
      title: "Linguagem Acessível",
      description: "Traduzimos projetos de lei e votações para uma linguagem simples, sem jargões jurídicos."
    },
    {
      icon: Vote,
      title: "Participação Direta",
      description: "Participe de enquetes e consultas públicas sobre temas que afetam sua comunidade."
    },
    {
      icon: Eye,
      title: "Transparência Total",
      description: "Acompanhe todos os passos do processo legislativo de forma clara e objetiva."
    },
    {
      icon: Megaphone,
      title: "Multiplataforma",
      description: "Acesse pelo app, site, WhatsApp ou rádios comunitárias - escolha o canal que preferir."
    }
  ];

  const accessChannels = [
    {
      icon: Smartphone,
      title: "Aplicativo Mobile",
      description: "Baixe nosso app e tenha acesso rápido às informações."
    },
    {
      icon: Globe,
      title: "Site Responsivo",
      description: "Acesse de qualquer dispositivo com internet."
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      description: "Receba informações e participe diretamente pelo WhatsApp."
    },
    {
      icon: Radio,
      title: "Rádios Comunitárias",
      description: "Ouça nossos programas em rádios locais parceiras."
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-primary">Inter<span className="text-blue-600">Vox</span></h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#problema" className="text-foreground transition-colors hover:text-primary">Problema</a>
                <a href="#solucao" className="text-foreground transition-colors hover:text-primary">Solução</a>
                <a href="#recursos" className="text-foreground transition-colors hover:text-primary">Como Funciona</a>
                <a href="#impacto" className="text-foreground transition-colors hover:text-primary">Impacto</a>
                <a href="#contato" className="text-foreground transition-colors hover:text-primary">Contato</a>
              </div>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button className="bg-blue-600 text-primary-foreground hover:bg-blue-700">
                Acessar Plataforma
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-foreground hover:text-primary"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="space-y-1 border-t border-border px-2 pb-3 pt-2 sm:px-3">
                <a href="#problema" className="block px-3 py-2 text-foreground hover:text-primary">Problema</a>
                <a href="#solucao" className="block px-3 py-2 text-foreground hover:text-primary">Solução</a>
                <a href="#recursos" className="block px-3 py-2 text-foreground hover:text-primary">Como Funciona</a>
                <a href="#impacto" className="block px-3 py-2 text-foreground hover:text-primary">Impacto</a>
                <a href="#contato" className="block px-3 py-2 text-foreground hover:text-primary">Contato</a>
                <div className="px-3 py-2">
                  <Button className="w-full bg-blue-600 text-primary-foreground hover:bg-blue-700">
                    Acessar Plataforma
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-to-b from-blue-50 to-background">
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-black leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Dando <span className="text-green-600">Voz</span> ao <span className="text-yellow-500">Povo</span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Transformamos a complexidade legislativa em informações acessíveis e promovemos a participação cidadã no processo democrático.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="bg-blue-600 px-8 py-3 text-primary-foreground hover:bg-blue-700">
                Participar Agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="border-blue-600 bg-transparent px-8 py-3 text-blue-600 hover:bg-blue-600 hover:text-primary-foreground">
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problema" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="mb-4 text-3xl font-black text-foreground sm:text-4xl">
              O Problema que Enfrentamos
            </h2>
            <p className="mx-auto text-xl text-muted-foreground">
              A desconexão entre a população e o processo político precisa de soluções urgentes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-border">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                  <Users className="h-8 w-8 text-red-600" />
                </div>
                <CardTitle className="text-xl">Distância Democrática</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Projetos de lei são discutidos sem transparência suficiente e sem debate público qualificado.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-border">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                  <Shield className="h-8 w-8 text-red-600" />
                </div>
                <CardTitle className="text-xl">Linguagem Inacessível</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Jargões jurídicos e textos complexos impedem o entendimento da população comum.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-border">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                  <MessageSquare className="h-8 w-8 text-red-600" />
                </div>
                <CardTitle className="text-xl">Falta de Participação</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Canais limitados para o cidadão comum se envolver ativamente nas decisões políticas.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solucao" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="mb-4 text-3xl font-black text-foreground sm:text-4xl">
              A Solução InterVox
            </h2>
            <p className="mx-auto text-xl text-muted-foreground">
              Uma plataforma que une informação clara e participação popular
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://placeholder-image-service.onrender.com/image/500x400?prompt=Digital platform showing legislative information in simple language with citizen participation options&id=bce309e6-9a98-4662-a6d7-639d8a4df540" 
                alt="Plataforma digital mostrando informações legislativas em linguagem simples com opções de participação cidadã" 
                className="rounded-lg shadow-lg"
              />
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <MessageSquare className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Tradução Legislativa</h3>
                  <p className="text-muted-foreground">
                    Transformamos projetos de lei complexos em linguagem simples e acessível para todos.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                  <Vote className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Participação Ativa</h3>
                  <p className="text-muted-foreground">
                    Enquetes, consultas públicas e canais diretos para você opinar sobre decisões importantes.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100">
                  <Megaphone className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Multiplataforma</h3>
                  <p className="text-muted-foreground">
                    Acesse pelo app, site, WhatsApp ou rádios comunitárias - onde você estiver.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="mb-4 text-3xl font-black text-foreground sm:text-4xl">
              Recursos da Plataforma
            </h2>
            <p className="mx-auto text-xl text-muted-foreground">
              Tudo que você precisa para participar ativamente da democracia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-border hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Access Channels */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="mb-4 text-3xl font-black text-foreground sm:text-4xl">
              Acesse de Diversas Formas
            </h2>
            <p className="mx-auto text-xl text-muted-foreground">
              Escolha o canal que melhor se adapta à sua realidade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {accessChannels.map((channel, index) => (
              <Card key={index} className="text-center border-border hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                    <channel.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{channel.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {channel.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impacto" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 className="mb-4 text-3xl font-black text-foreground sm:text-4xl">
              Impacto Esperado
            </h2>
            <p className="mx-auto text-xl text-muted-foreground">
            Transformando a relação entre cidadãos e o processo legislativo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-background rounded-lg border border-border">
              <div className="text-4xl font-bold text-green-600 mb-2">1M+</div>
              <h3 className="text-xl font-semibold mb-2">Pessoas Impactadas</h3>
              <p className="text-muted-foreground">Meta de alcance no primeiro ano de operação</p>
            </div>

            <div className="text-center p-6 bg-background rounded-lg border border-border">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <h3 className="text-xl font-semibold mb-2">Projetos Traduzidos</h3>
              <p className="text-muted-foreground">Leis e proposições legislativas em linguagem acessível</p>
            </div>

            <div className="text-center p-6 bg-background rounded-lg border border-border">
              <div className="text-4xl font-bold text-yellow-600 mb-2">50+</div>
              <h3 className="text-xl font-semibold mb-2">Comunidades Atendidas</h3>
              <p className="text-muted-foreground">Incluindo áreas de baixa conectividade digital</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-4 text-3xl font-black sm:text-4xl">
              Faça Parte Desta Transformação
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl opacity-90">
              Junte-se à InterVox e participe ativamente da construção de uma democracia mais transparente e inclusiva.
            </p>

            <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-4 sm:flex-row">
              <Input
                type="email"
                placeholder="Digite seu melhor email"
                className="flex-1 border-white bg-white/20 text-white placeholder:text-white/70"
              />
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-6">
                Quero Participar
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <p className="mt-4 text-sm opacity-80">
              Não compartilharemos seus dados. Foco total na transparência e privacidade.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <h3 className="mb-4 text-2xl font-bold text-primary">Inter<span className="text-blue-600">Vox</span></h3>
              <p className="mb-4 max-w-md text-muted-foreground">
                Dando voz ao povo através da transparência legislativa e participação cidadã.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="mb-4 font-semibold text-foreground">InterVox</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Como Funciona</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Perguntas Frequentes</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Transparência</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-4 font-semibold text-foreground">Contato</h4>
              <ul className="space-y-2">
                <li className="flex items-center text-muted-foreground">
                  <Mail className="mr-2 h-4 w-4" />
                  contato@intervox.org.br
                </li>
                <li className="flex items-center text-muted-foreground">
                  <Phone className="mr-2 h-4 w-4" />
                  0800 123 4567
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between border-t border-border pt-8 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © 2025 InterVox. Um projeto para fortalecer a democracia brasileira.
            </p>
            <div className="mt-4 flex space-x-6 sm:mt-0">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacidade
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
