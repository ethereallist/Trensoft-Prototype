import { useState } from "react";
import { useNavigate } from "react-router";
import { UserCheck, Building2, Package, ArrowRight } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

export function UserSegmentation() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const userTypes = [
    {
      type: "client",
      icon: UserCheck,
      title: "Soy Cliente",
      description: "Acceda a su oficina virtual y gestione sus servicios",
      color: "from-primary to-blue-700",
      action: () => navigate("/oficina-virtual"),
    },
    {
      type: "provider",
      icon: Package,
      title: "Soy Proveedor",
      description: "Portal de proveedores y oportunidades comerciales",
      color: "from-accent to-orange-600",
      action: () => navigate("/proveedores"),
    },
    {
      type: "enterprise",
      icon: Building2,
      title: "Represento una Empresa",
      description: "Solicite información sobre nuestros servicios",
      color: "from-secondary to-slate-700",
      action: () => {
        setSelectedType("enterprise");
        setDialogOpen(true);
      },
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDialogOpen(false);
    alert("Gracias por su interés. Nos pondremos en contacto pronto.");
  };

  return (
    <>
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">¿Cómo podemos ayudarle?</h2>
            <p className="text-lg text-muted-foreground">
              Seleccione su perfil para acceder a servicios personalizados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {userTypes.map((item) => (
              <Card
                key={item.type}
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-primary"
                onClick={item.action}
              >
                <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                <CardContent className="p-6">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${item.color} mb-4`}>
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl mb-2">{item.title}</h3>
                  <p className="text-muted-foreground mb-4">{item.description}</p>
                  <div className="flex items-center text-primary group-hover:gap-2 transition-all">
                    <span>Continuar</span>
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Solicitud de Información Empresarial</DialogTitle>
            <DialogDescription>
              Complete el formulario y nos pondremos en contacto con usted
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="company">Empresa</Label>
              <Input id="company" placeholder="Nombre de su empresa" required />
            </div>
            <div>
              <Label htmlFor="name">Nombre completo</Label>
              <Input id="name" placeholder="Su nombre" required />
            </div>
            <div>
              <Label htmlFor="email">Correo electrónico</Label>
              <Input id="email" type="email" placeholder="correo@empresa.com" required />
            </div>
            <div>
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" type="tel" placeholder="+58 212 555 0000" />
            </div>
            <div>
              <Label htmlFor="message">Mensaje</Label>
              <Textarea id="message" placeholder="¿En qué servicios está interesado?" rows={3} />
            </div>
            <Button type="submit" className="w-full">
              Enviar Solicitud
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
