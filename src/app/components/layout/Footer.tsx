import { Building2, Mail, Phone, MapPin, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-6 w-6 text-accent" />
              <span className="text-lg text-white">Trensoft</span>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              Asociación Cooperativa especializada en ingeniería para el sector energético, petrolero e industrial.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded bg-slate-800 hover:bg-accent transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded bg-slate-800 hover:bg-accent transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-white">Servicios</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/servicios" className="hover:text-accent transition-colors">Consultoría Energética</Link></li>
              <li><Link to="/servicios" className="hover:text-accent transition-colors">Industria 4.0</Link></li>
              <li><Link to="/servicios" className="hover:text-accent transition-colors">Gestión PLM</Link></li>
              <li><Link to="/servicios" className="hover:text-accent transition-colors">Soporte Técnico</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-white">Accesos</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/oficina-virtual" className="hover:text-accent transition-colors">Oficina Virtual</Link></li>
              <li><Link to="/proveedores" className="hover:text-accent transition-colors">Portal Proveedores</Link></li>
              <li><Link to="/contacto" className="hover:text-accent transition-colors">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-white">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-accent flex-shrink-0" />
                <span>info@trensoft.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-accent flex-shrink-0" />
                <span>+58 (212) 555-0100</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-accent flex-shrink-0" />
                <span>Caracas, Venezuela</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Asociación Cooperativa Trensoft. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
