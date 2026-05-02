import { Link } from "react-router";
import { Zap, Building, Shield, Package, Users, FileText, CheckCircle, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function ServicesPage() {
  const services = [
    {
      id: "energy",
      icon: Zap,
      title: "Consultoría en Petróleo y Gas",
      description: "Optimización de procesos de exploración, producción y refinamiento",
      color: "text-primary",
      features: [
        "Análisis de yacimientos y reservas",
        "Optimización de producción",
        "Gestión de integridad de activos",
        "Estudios de impacto ambiental",
        "Cumplimiento normativo PDVSA",
        "Planes de contingencia operacional",
      ],
    },
    {
      id: "industry40",
      icon: Building,
      title: "Industria 4.0 & IoT",
      description: "Transformación digital e integración de tecnologías inteligentes",
      color: "text-accent",
      features: [
        "Sensores IIoT para monitoreo en tiempo real",
        "Plataformas de analítica predictiva",
        "Gemelos digitales de procesos",
        "Integración con sistemas SCADA",
        "Dashboards ejecutivos",
        "Machine Learning aplicado",
      ],
    },
    {
      id: "plm",
      icon: Shield,
      title: "Gestión PLM",
      description: "Product Lifecycle Management para operaciones complejas",
      color: "text-chart-4",
      features: [
        "Implementación SAP PLM",
        "Trazabilidad completa de activos",
        "Gestión documental técnica",
        "Control de cambios de ingeniería",
        "Integración ERP/MES",
        "Workflow de aprobaciones",
      ],
    },
    {
      id: "hardware",
      icon: Package,
      title: "Provisión de Hardware Industrial",
      description: "Equipamiento certificado para ambientes críticos",
      color: "text-secondary",
      features: [
        "Servidores industriales ruggedized",
        "Switches y routers certificados",
        "Equipos ATEX para zonas clasificadas",
        "UPS y sistemas de respaldo",
        "Estaciones de trabajo especializadas",
        "Garantía extendida y soporte",
      ],
    },
    {
      id: "support",
      icon: Users,
      title: "Soporte Técnico 24/7",
      description: "Asistencia continua para sistemas de misión crítica",
      color: "text-primary",
      features: [
        "SLA de respuesta garantizado",
        "Equipo técnico certificado",
        "Centro de operaciones NOC",
        "Monitoreo proactivo",
        "Mantenimiento preventivo",
        "Escalamiento con fabricantes",
      ],
    },
    {
      id: "training",
      icon: FileText,
      title: "Transferencia Tecnológica",
      description: "Capacitación y desarrollo de capacidades locales",
      color: "text-accent",
      features: [
        "Programas de capacitación técnica",
        "Certificaciones internacionales",
        "Documentación especializada",
        "Desarrollo de competencias",
        "Know-how transfer",
        "Soporte post-capacitación",
      ],
    },
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-primary to-slate-800 text-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-4xl lg:text-5xl mb-4">Nuestros Servicios</h1>
          <p className="text-xl text-slate-200 max-w-3xl">
            Soluciones integrales de ingeniería para el sector energético e industrial,
            respaldadas por alianzas tecnológicas globales
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="border-t-4 border-t-primary hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-slate-100 ${service.color}`}>
                      <service.icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                      <CardDescription className="text-base">{service.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-chart-4 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl mb-8 text-center">Proceso de Trabajo</h2>

            <Tabs defaultValue="discovery" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="discovery">Diagnóstico</TabsTrigger>
                <TabsTrigger value="planning">Planificación</TabsTrigger>
                <TabsTrigger value="implementation">Implementación</TabsTrigger>
                <TabsTrigger value="support">Soporte</TabsTrigger>
              </TabsList>

              <TabsContent value="discovery" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>1. Diagnóstico y Análisis</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p>Evaluación exhaustiva de sus necesidades y sistemas actuales:</p>
                    <ul className="space-y-2 ml-4">
                      <li>• Auditoría técnica de infraestructura</li>
                      <li>• Análisis de riesgos operacionales</li>
                      <li>• Identificación de oportunidades de mejora</li>
                      <li>• Evaluación de compliance normativo</li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="planning" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>2. Planificación Estratégica</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p>Diseño de solución personalizada:</p>
                    <ul className="space-y-2 ml-4">
                      <li>• Arquitectura técnica detallada</li>
                      <li>• Plan de proyecto con hitos</li>
                      <li>• Estimación de ROI</li>
                      <li>• Gestión de riesgos y contingencias</li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="implementation" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>3. Implementación Controlada</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p>Ejecución profesional con mínima disrupción:</p>
                    <ul className="space-y-2 ml-4">
                      <li>• Despliegue en fases controladas</li>
                      <li>• Pruebas de aceptación rigurosas</li>
                      <li>• Capacitación del personal</li>
                      <li>• Documentación completa</li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="support" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>4. Soporte Continuo</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p>Acompañamiento post-implementación:</p>
                    <ul className="space-y-2 ml-4">
                      <li>• Soporte técnico 24/7</li>
                      <li>• Mantenimiento preventivo</li>
                      <li>• Actualizaciones y mejoras</li>
                      <li>• Optimización continua</li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-slate-800 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">
            ¿Listo para optimizar sus operaciones?
          </h2>
          <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
            Solicite una consulta sin compromiso con nuestros expertos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white" asChild>
              <Link to="/contacto">
                Solicitar Consulta
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20" asChild>
              <Link to="/">Volver al Inicio</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
