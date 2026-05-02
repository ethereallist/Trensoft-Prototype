import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";

export function ContactPage() {
  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-primary to-slate-800 text-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-4xl lg:text-5xl mb-4">Contáctenos</h1>
          <p className="text-xl text-slate-200 max-w-3xl">
            Estamos aquí para atender sus consultas y desarrollar soluciones a la medida de sus necesidades
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Envíenos un Mensaje</CardTitle>
                  <CardDescription>
                    Complete el formulario y nos pondremos en contacto a la brevedad
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Mensaje enviado correctamente"); }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">Nombre *</Label>
                        <Input id="firstName" required />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Apellido *</Label>
                        <Input id="lastName" required />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" type="email" required />
                      </div>
                      <div>
                        <Label htmlFor="phone">Teléfono</Label>
                        <Input id="phone" type="tel" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="company">Empresa</Label>
                      <Input id="company" />
                    </div>

                    <div>
                      <Label htmlFor="subject">Asunto *</Label>
                      <select
                        id="subject"
                        className="w-full px-4 py-2 rounded-md border bg-input-background"
                        required
                      >
                        <option value="">Seleccione una opción</option>
                        <option value="consulta">Consulta General</option>
                        <option value="cotizacion">Solicitud de Cotización</option>
                        <option value="soporte">Soporte Técnico</option>
                        <option value="alianza">Alianza Comercial</option>
                        <option value="empleo">Oportunidades de Empleo</option>
                        <option value="otro">Otro</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message">Mensaje *</Label>
                      <Textarea
                        id="message"
                        placeholder="Describa su consulta o requerimiento"
                        rows={6}
                        required
                      />
                    </div>

                    <div className="flex items-start gap-2">
                      <input type="checkbox" id="privacy" className="mt-1" required />
                      <label htmlFor="privacy" className="text-sm text-muted-foreground">
                        Acepto la política de privacidad y el tratamiento de mis datos personales
                      </label>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      <Send className="mr-2 h-5 w-5" />
                      Enviar Mensaje
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Información de Contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <a href="mailto:info@trensoft.com" className="hover:text-primary transition-colors">
                        info@trensoft.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Teléfono</p>
                      <p>+58 (212) 555-0100</p>
                      <p className="text-sm text-muted-foreground">+58 (212) 555-0101</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Dirección</p>
                      <p>Av. Francisco de Miranda</p>
                      <p>Torre Parque Cristal, Piso 12</p>
                      <p>Caracas 1060, Venezuela</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Horario</p>
                      <p>Lunes a Viernes</p>
                      <p>8:00 AM - 5:00 PM</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Soporte técnico 24/7 para clientes
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-primary to-slate-800 text-white border-0">
                <CardHeader>
                  <CardTitle>¿Necesita Soporte Urgente?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-slate-200">
                    Nuestro equipo de soporte técnico está disponible 24/7 para clientes activos
                  </p>
                  <Button variant="secondary" className="w-full">
                    Acceder a Oficina Virtual
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ubicación</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-slate-200 rounded-lg flex items-center justify-center">
                    <MapPin className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">
                    Estacionamiento disponible en el edificio
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl mb-4">Oficinas Regionales</h2>
            <p className="text-muted-foreground mb-8">
              Presencia en las principales zonas industriales y petroleras del país
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Región Central</CardTitle>
                  <CardDescription>Valencia, Carabobo</CardDescription>
                </CardHeader>
                <CardContent className="text-sm">
                  <p className="text-muted-foreground">Zona Industrial</p>
                  <p>+58 (241) 555-0200</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Región Oriental</CardTitle>
                  <CardDescription>Puerto La Cruz, Anzoátegui</CardDescription>
                </CardHeader>
                <CardContent className="text-sm">
                  <p className="text-muted-foreground">Complejo Petroquímico</p>
                  <p>+58 (281) 555-0300</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Región Occidental</CardTitle>
                  <CardDescription>Maracaibo, Zulia</CardDescription>
                </CardHeader>
                <CardContent className="text-sm">
                  <p className="text-muted-foreground">Costa Oriental del Lago</p>
                  <p>+58 (261) 555-0400</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
