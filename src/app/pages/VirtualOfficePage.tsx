import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Video,
  Settings,
  Bell,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";

export function VirtualOfficePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="w-full min-h-[80vh] flex items-center justify-center bg-slate-50">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary flex items-center justify-center">
              <LayoutDashboard className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl">Oficina Virtual Trensoft</CardTitle>
            <CardDescription>
              Acceda a su panel de gestión personalizado
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e) => { e.preventDefault(); setIsAuthenticated(true); }} className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Usuario o Email</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-md border bg-input-background"
                  placeholder="usuario@empresa.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Contraseña</label>
                <input
                  type="password"
                  className="w-full px-4 py-2 rounded-md border bg-input-background"
                  placeholder="••••••••"
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Iniciar Sesión
              </Button>
              <div className="text-center text-sm text-muted-foreground">
                <a href="#" className="hover:text-primary">¿Olvidó su contraseña?</a>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-primary to-slate-800 text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl lg:text-4xl mb-2">Oficina Virtual</h1>
              <p className="text-slate-200">Bienvenido, Empresa Demo S.A.</p>
            </div>
            <Button variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
              <Bell className="h-5 w-5 mr-2" />
              Notificaciones (3)
            </Button>
          </div>
        </div>
      </section>

      <section className="py-8 lg:py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Proyectos Activos</span>
                  <TrendingUp className="h-4 w-4 text-chart-4" />
                </div>
                <div className="text-3xl mb-1">5</div>
                <p className="text-xs text-muted-foreground">2 próximos a entrega</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Tickets Abiertos</span>
                  <Clock className="h-4 w-4 text-accent" />
                </div>
                <div className="text-3xl mb-1">3</div>
                <p className="text-xs text-muted-foreground">Tiempo promedio: 2.5h</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Documentos</span>
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                <div className="text-3xl mb-1">28</div>
                <p className="text-xs text-muted-foreground">4 actualizados hoy</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">SLA Compliance</span>
                  <CheckCircle2 className="h-4 w-4 text-chart-4" />
                </div>
                <div className="text-3xl mb-1">98%</div>
                <p className="text-xs text-muted-foreground">Este trimestre</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="dashboard" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="dashboard">
                <LayoutDashboard className="h-4 w-4 mr-2" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="projects">
                <FileText className="h-4 w-4 mr-2" />
                Proyectos
              </TabsTrigger>
              <TabsTrigger value="support">
                <MessageSquare className="h-4 w-4 mr-2" />
                Soporte
              </TabsTrigger>
              <TabsTrigger value="meetings">
                <Video className="h-4 w-4 mr-2" />
                Reuniones
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Actividad Reciente</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { action: "Documento actualizado", item: "Manual de Operaciones PLM", time: "Hace 2 horas", status: "success" },
                        { action: "Ticket resuelto", item: "#TKT-2845", time: "Hace 5 horas", status: "success" },
                        { action: "Nuevo mensaje", item: "Ing. Ramírez - Proyecto Monagas", time: "Hace 1 día", status: "info" },
                        { action: "Hito completado", item: "Fase 2 - Implementación SCADA", time: "Hace 2 días", status: "success" },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3 pb-3 border-b last:border-0">
                          <div className={`p-1.5 rounded-full ${item.status === 'success' ? 'bg-chart-4/10' : 'bg-primary/10'}`}>
                            <CheckCircle2 className={`h-4 w-4 ${item.status === 'success' ? 'text-chart-4' : 'text-primary'}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm">{item.action}</p>
                            <p className="text-xs text-muted-foreground truncate">{item.item}</p>
                          </div>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Acciones Rápidas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="h-24 flex flex-col gap-2">
                        <MessageSquare className="h-6 w-6" />
                        <span className="text-sm">Chat en Vivo</span>
                      </Button>
                      <Button variant="outline" className="h-24 flex flex-col gap-2">
                        <Video className="h-6 w-6" />
                        <span className="text-sm">Videollamada</span>
                      </Button>
                      <Button variant="outline" className="h-24 flex flex-col gap-2">
                        <FileText className="h-6 w-6" />
                        <span className="text-sm">Documentos</span>
                      </Button>
                      <Button variant="outline" className="h-24 flex flex-col gap-2">
                        <Settings className="h-6 w-6" />
                        <span className="text-sm">Configuración</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="projects">
              <Card>
                <CardHeader>
                  <CardTitle>Proyectos en Curso</CardTitle>
                  <CardDescription>Gestione el progreso de sus iniciativas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Implementación PLM - Refinería El Palito", progress: 75, status: "En curso", deadline: "15 May 2026" },
                      { name: "Actualización SCADA - Campo Monagas", progress: 40, status: "En curso", deadline: "30 Jun 2026" },
                      { name: "Migración Cloud - Sistemas Administrativos", progress: 90, status: "Por completar", deadline: "10 May 2026" },
                      { name: "Auditoría de Seguridad Industrial", progress: 25, status: "Iniciado", deadline: "20 Jul 2026" },
                      { name: "Capacitación Industria 4.0", progress: 60, status: "En curso", deadline: "05 Jun 2026" },
                    ].map((project, idx) => (
                      <div key={idx} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="mb-1">{project.name}</h4>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span>Entrega: {project.deadline}</span>
                              <Badge variant="secondary">{project.status}</Badge>
                            </div>
                          </div>
                          <span className="text-sm">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="support">
              <Card>
                <CardHeader>
                  <CardTitle>Tickets de Soporte</CardTitle>
                  <CardDescription>Centro de atención al cliente</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <Button className="w-full sm:w-auto">
                      + Crear Nuevo Ticket
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {[
                      { id: "TKT-2901", subject: "Error en conexión VPN", priority: "Alta", status: "En progreso", updated: "Hace 1h" },
                      { id: "TKT-2898", subject: "Solicitud de acceso a módulo PLM", priority: "Media", status: "Asignado", updated: "Hace 3h" },
                      { id: "TKT-2890", subject: "Actualización de firmware sensores", priority: "Baja", status: "Pendiente", updated: "Hace 1 día" },
                    ].map((ticket, idx) => (
                      <div key={idx} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs text-muted-foreground">{ticket.id}</span>
                              <Badge variant={ticket.priority === "Alta" ? "destructive" : "secondary"}>
                                {ticket.priority}
                              </Badge>
                            </div>
                            <p className="mb-1">{ticket.subject}</p>
                            <p className="text-xs text-muted-foreground">
                              {ticket.status} • Actualizado {ticket.updated}
                            </p>
                          </div>
                          <AlertCircle className={`h-5 w-5 flex-shrink-0 ${
                            ticket.priority === "Alta" ? "text-destructive" : "text-muted-foreground"
                          }`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="meetings">
              <Card>
                <CardHeader>
                  <CardTitle>Reuniones y Videollamadas</CardTitle>
                  <CardDescription>Coordine sesiones con el equipo técnico</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-6 border-2 border-dashed rounded-lg text-center">
                      <Video className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                      <h4 className="mb-2">Inicie una Videollamada</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Conéctese instantáneamente con nuestros ingenieros
                      </p>
                      <Button>
                        <Video className="h-4 w-4 mr-2" />
                        Iniciar Llamada (Google Meet)
                      </Button>
                    </div>

                    <div>
                      <h4 className="mb-3">Reuniones Programadas</h4>
                      <div className="space-y-2">
                        {[
                          { title: "Revisión Mensual - Proyecto PLM", date: "25 Abr 2026", time: "10:00 AM", platform: "Google Meet" },
                          { title: "Capacitación SCADA Avanzado", date: "28 Abr 2026", time: "2:00 PM", platform: "Google Meet" },
                        ].map((meeting, idx) => (
                          <div key={idx} className="p-3 border rounded-lg flex items-center justify-between hover:bg-slate-50">
                            <div>
                              <p className="mb-1">{meeting.title}</p>
                              <p className="text-xs text-muted-foreground">
                                {meeting.date} • {meeting.time} • {meeting.platform}
                              </p>
                            </div>
                            <Button size="sm" variant="outline">Unirse</Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
