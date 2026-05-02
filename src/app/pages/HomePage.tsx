import { Link } from "react-router";
import { ArrowRight, Users, Building, Package, Award, Zap, Shield } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { UserSegmentation } from "../components/home/UserSegmentation";
import { AllianceEcosystem } from "../components/home/AllianceEcosystem";

export function HomePage() {
  return (
    <div className="w-full">
      <section className="relative bg-gradient-to-br from-primary to-slate-800 text-white py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-6">
              <Award className="h-4 w-4 text-accent" />
              <span className="text-sm">Certificados en Industria 4.0</span>
            </div>
            <h1 className="text-4xl lg:text-6xl mb-6">
              Transformación Digital para el Sector Energético
            </h1>
            <p className="text-xl lg:text-2xl text-slate-200 mb-8 max-w-2xl">
              Soluciones de ingeniería avanzada, gestión PLM e integración tecnológica para sistemas de misión crítica
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90 text-white" asChild>
                <Link to="/oficina-virtual">
                  Acceder a Oficina Virtual
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20" asChild>
                <Link to="/servicios">Explorar Servicios</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <UserSegmentation />

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Servicios Especializados</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Soluciones integrales para la transformación digital del sector industrial
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-t-4 border-t-primary">
              <CardHeader>
                <Zap className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Consultoría Energética</CardTitle>
                <CardDescription>
                  Optimización de procesos petroleros y gasíferos con tecnología avanzada
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Análisis de rendimiento</li>
                  <li>• Gestión de activos</li>
                  <li>• Compliance normativo</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-accent">
              <CardHeader>
                <Building className="h-10 w-10 text-accent mb-2" />
                <CardTitle>Industria 4.0</CardTitle>
                <CardDescription>
                  Integración IoT, automatización y transformación digital
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Sensores inteligentes</li>
                  <li>• Analítica predictiva</li>
                  <li>• Gemelos digitales</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-chart-4">
              <CardHeader>
                <Shield className="h-10 w-10 text-chart-4 mb-2" />
                <CardTitle>Gestión PLM</CardTitle>
                <CardDescription>
                  Product Lifecycle Management para operaciones complejas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Ciclo de vida completo</li>
                  <li>• Integración SAP/ERP</li>
                  <li>• Trazabilidad total</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-secondary">
              <CardHeader>
                <Package className="h-10 w-10 text-secondary mb-2" />
                <CardTitle>Hardware Industrial</CardTitle>
                <CardDescription>
                  Provisión de equipamiento certificado para ambientes críticos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Servidores industriales</li>
                  <li>• Equipos de red</li>
                  <li>• Componentes ATEX</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-primary">
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Soporte Técnico</CardTitle>
                <CardDescription>
                  Asistencia 24/7 para sistemas de misión crítica
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• SLA garantizado</li>
                  <li>• Equipo certificado</li>
                  <li>• Respuesta inmediata</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary to-slate-800 text-white border-0">
              <CardHeader>
                <CardTitle>Transferencia Tecnológica</CardTitle>
                <CardDescription className="text-slate-200">
                  Capacitación y desarrollo de capacidades locales
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" size="sm" asChild>
                  <Link to="/servicios">Ver más detalles</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <AllianceEcosystem />

      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-slate-800 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">
            ¿Listo para transformar su operación?
          </h2>
          <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
            Únase a empresas líderes que confían en Trensoft para su transformación digital
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white" asChild>
              <Link to="/contacto">Solicitar Consulta</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20" asChild>
              <Link to="/oficina-virtual">Portal de Clientes</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
