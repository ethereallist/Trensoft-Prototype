import { Card } from "../ui/card";

export function AllianceEcosystem() {
  const alliances = [
    { name: "SAP", category: "ERP & PLM" },
    { name: "AWS", category: "Cloud Infrastructure" },
    { name: "Microsoft Azure", category: "Cloud Services" },
    { name: "Siemens", category: "Industrial Automation" },
    { name: "Cisco", category: "Networking" },
    { name: "Rockwell Automation", category: "Control Systems" },
    { name: "Schneider Electric", category: "Energy Management" },
    { name: "ABB", category: "Power & Automation" },
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">Ecosistema de Alianzas Tecnológicas</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Integramos las mejores tecnologías del mercado para ofrecer soluciones robustas y escalables
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {alliances.map((alliance, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-shadow bg-white group cursor-pointer border-2 hover:border-primary"
            >
              <div className="text-center">
                <div className="h-16 flex items-center justify-center mb-3">
                  <div className="w-full h-12 bg-gradient-to-r from-slate-200 to-slate-100 rounded flex items-center justify-center">
                    <span className="text-lg text-primary group-hover:scale-110 transition-transform">
                      {alliance.name}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{alliance.category}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-6 bg-slate-50 rounded-lg border-l-4 border-l-accent max-w-3xl mx-auto">
          <h3 className="mb-2">Interoperabilidad Garantizada</h3>
          <p className="text-muted-foreground">
            Nuestras soluciones están diseñadas para integrarse perfectamente con su infraestructura existente,
            maximizando el retorno de inversión y minimizando el tiempo de implementación.
          </p>
        </div>
      </div>
    </section>
  );
}
