import { TrendingUp, DollarSign, FileCheck, Users, Package, Target, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";

export function ProvidersPage() {
  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-accent to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-4xl lg:text-5xl mb-4">Portal de Proveedores</h1>
          <p className="text-xl text-orange-100 max-w-3xl">
            Únase a nuestro ecosistema de proveedores estratégicos y acceda a oportunidades de negocio en el sector energético e industrial
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">¿Por qué trabajar con Trensoft?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Beneficios de formar parte de nuestra red de proveedores certificados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <Card className="border-t-4 border-t-accent">
              <CardHeader>
                <TrendingUp className="h-10 w-10 text-accent mb-2" />
                <CardTitle>Crecimiento Sostenible</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Acceso a proyectos de gran escala en el sector energético con contratos a largo plazo
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-primary">
              <CardHeader>
                <DollarSign className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Rentabilidad Garantizada</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Condiciones comerciales competitivas con pagos puntuales y términos transparentes
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-chart-4">
              <CardHeader>
                <FileCheck className="h-10 w-10 text-chart-4 mb-2" />
                <CardTitle>Procesos Claros</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Procedimientos de homologación simplificados y comunicación directa
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-secondary">
              <CardHeader>
                <Users className="h-10 w-10 text-secondary mb-2" />
                <CardTitle>Transferencia Tecnológica</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Capacitación y desarrollo conjunto para mejorar competencias técnicas
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-accent">
              <CardHeader>
                <Package className="h-10 w-10 text-accent mb-2" />
                <CardTitle>Volumen de Negocio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Proyectos con PDVSA, empresas mixtas y sector privado de alto valor
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-primary">
              <CardHeader>
                <Target className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Visibilidad de Mercado</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Exposición a clientes corporativos y networking en eventos del sector
                </p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="requirements" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="requirements">Requisitos</TabsTrigger>
              <TabsTrigger value="process">Proceso</TabsTrigger>
              <TabsTrigger value="application">Solicitud</TabsTrigger>
            </TabsList>

            <TabsContent value="requirements" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Requisitos de Homologación</CardTitle>
                  <CardDescription>
                    Criterios para convertirse en proveedor certificado
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="mb-2 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-chart-4" />
                        Documentación Legal
                      </h4>
                      <ul className="ml-7 space-y-1 text-sm text-muted-foreground">
                        <li>• Registro Mercantil vigente</li>
                        <li>• RIF y documentos fiscales al día</li>
                        <li>• Pólizas de seguro (responsabilidad civil)</li>
                        <li>• Referencias comerciales verificables</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-chart-4" />
                        Capacidad Técnica
                      </h4>
                      <ul className="ml-7 space-y-1 text-sm text-muted-foreground">
                        <li>• Certificaciones de calidad (ISO 9001, ISO 14001, etc.)</li>
                        <li>• Personal técnico calificado</li>
                        <li>• Equipamiento e infraestructura adecuada</li>
                        <li>• Experiencia comprobada en el sector</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-chart-4" />
                        Capacidad Financiera
                      </h4>
                      <ul className="ml-7 space-y-1 text-sm text-muted-foreground">
                        <li>• Estados financieros auditados (últimos 2 años)</li>
                        <li>• Carta de solvencia bancaria</li>
                        <li>• Líneas de crédito disponibles</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-chart-4" />
                        Cumplimiento HSEQ
                      </h4>
                      <ul className="ml-7 space-y-1 text-sm text-muted-foreground">
                        <li>• Política de Seguridad Industrial</li>
                        <li>• Plan de gestión ambiental</li>
                        <li>• Certificaciones de seguridad aplicables</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="process" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Proceso de Homologación</CardTitle>
                  <CardDescription>
                    Pasos para convertirse en proveedor aprobado
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {[
                      {
                        step: 1,
                        title: "Solicitud Inicial",
                        description: "Complete el formulario de solicitud con información básica de su empresa",
                        duration: "1 día",
                      },
                      {
                        step: 2,
                        title: "Evaluación Documental",
                        description: "Nuestro equipo revisa la documentación legal, técnica y financiera",
                        duration: "5-7 días",
                      },
                      {
                        step: 3,
                        title: "Auditoría Técnica",
                        description: "Visita a instalaciones y validación de capacidades operativas",
                        duration: "3-5 días",
                      },
                      {
                        step: 4,
                        title: "Evaluación Comercial",
                        description: "Negociación de términos, condiciones y categorías de productos/servicios",
                        duration: "2-3 días",
                      },
                      {
                        step: 5,
                        title: "Aprobación Final",
                        description: "Incorporación al registro de proveedores y firma de acuerdo marco",
                        duration: "1-2 días",
                      },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center">
                          {item.step}
                        </div>
                        <div className="flex-1">
                          <h4 className="mb-1">{item.title}</h4>
                          <p className="text-sm text-muted-foreground mb-1">{item.description}</p>
                          <p className="text-xs text-accent">Tiempo estimado: {item.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-slate-50 rounded-lg border-l-4 border-l-chart-4">
                    <p className="text-sm">
                      <strong>Tiempo total del proceso:</strong> 15-20 días hábiles aproximadamente
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="application" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Formulario de Solicitud</CardTitle>
                  <CardDescription>
                    Inicie su proceso de homologación como proveedor
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Solicitud enviada correctamente"); }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="company">Razón Social de la Empresa *</Label>
                        <Input id="company" required />
                      </div>
                      <div>
                        <Label htmlFor="rif">RIF *</Label>
                        <Input id="rif" placeholder="J-12345678-9" required />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="contact-name">Persona de Contacto *</Label>
                        <Input id="contact-name" required />
                      </div>
                      <div>
                        <Label htmlFor="position">Cargo</Label>
                        <Input id="position" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email Corporativo *</Label>
                        <Input id="email" type="email" required />
                      </div>
                      <div>
                        <Label htmlFor="phone">Teléfono *</Label>
                        <Input id="phone" type="tel" required />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="category">Categoría de Productos/Servicios *</Label>
                      <Input id="category" placeholder="Ej: Equipos eléctricos, Servicios de mantenimiento, etc." required />
                    </div>

                    <div>
                      <Label htmlFor="experience">Experiencia Relevante</Label>
                      <Textarea
                        id="experience"
                        placeholder="Describa su experiencia en el sector energético/industrial"
                        rows={4}
                      />
                    </div>

                    <div>
                      <Label htmlFor="certifications">Certificaciones</Label>
                      <Input id="certifications" placeholder="Ej: ISO 9001, ISO 14001, OHSAS 18001" />
                    </div>

                    <div className="flex items-start gap-2">
                      <input type="checkbox" id="terms" className="mt-1" required />
                      <label htmlFor="terms" className="text-sm text-muted-foreground">
                        Acepto los términos y condiciones del proceso de homologación y autorizo
                        el tratamiento de datos conforme a la política de privacidad de Trensoft
                      </label>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Enviar Solicitud de Homologación
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
