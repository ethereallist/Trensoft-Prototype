import { Link } from "react-router";
import { Home, Search } from "lucide-react";
import { Button } from "../components/ui/button";

export function NotFoundPage() {
  return (
    <div className="w-full min-h-[70vh] flex items-center justify-center bg-slate-50">
      <div className="text-center px-4">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-6">
          <Search className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-6xl mb-4 text-primary">404</h1>
        <h2 className="text-3xl mb-4">Página no encontrada</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
          Lo sentimos, la página que está buscando no existe o ha sido movida.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link to="/">
              <Home className="mr-2 h-5 w-5" />
              Volver al Inicio
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/contacto">Contactar Soporte</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
