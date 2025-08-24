"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Phone, MessageCircle, Users, Leaf, Clock, MapPin, Eye, Plus } from "lucide-react"
import { MenuDetailModal } from "@/components/menu-detail-modal"

export default function DelinutHomePage() {
  const [selectedMenuItem, setSelectedMenuItem] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const menuSemanal = [
    {
      dia: "Lunes",
      plato: "Quinoa con Pollo y Verduras",
      descripcion: "Quinoa boliviana, pechuga de pollo a la plancha, brócoli, zanahoria y espinaca",
      calorias: "450 kcal",
      proteinas: "35g",
      precio: "35 Bs",
      imagen: "/quinoa-con-pollo-y-verduras-coloridas-plato-saluda.png",
      ingredientes: [
        "Quinoa real boliviana",
        "Pechuga de pollo",
        "Brócoli fresco",
        "Zanahoria",
        "Espinaca",
        "Aceite de oliva",
      ],
      postre: "Yogurt griego con fresas y granola casera",
      preparacion:
        "Pollo marinado con hierbas andinas, quinoa cocida al vapor, verduras salteadas conservando sus nutrientes",
      beneficios: [
        "Alto contenido de proteína completa",
        "Quinoa rica en aminoácidos esenciales",
        "Antioxidantes naturales de las verduras",
        "Bajo en grasas saturadas",
      ],
    },
    {
      dia: "Martes",
      plato: "Salmón con Arroz Integral",
      descripcion: "Filete de salmón al horno, arroz integral, espárragos y tomate cherry",
      calorias: "480 kcal",
      proteinas: "40g",
      precio: "42 Bs",
      imagen: "/salmon-al-horno-con-arroz-integral-y-esparragos-pl.png",
      ingredientes: ["Salmón fresco", "Arroz integral", "Espárragos", "Tomate cherry", "Limón", "Hierbas finas"],
      postre: "Compota de manzana y canela sin azúcar añadida",
      preparacion:
        "Salmón horneado con costra de hierbas, arroz integral cocido con caldo de verduras, espárragos al vapor",
      beneficios: [
        "Omega-3 para la salud cardiovascular",
        "Fibra del arroz integral",
        "Vitaminas del complejo B",
        "Antioxidantes naturales",
      ],
    },
    {
      dia: "Miércoles",
      plato: "Lenteja con Carne Magra",
      descripcion: "Guiso de lentejas, carne de res magra, acelga y calabaza",
      calorias: "420 kcal",
      proteinas: "32g",
      precio: "38 Bs",
      imagen: "/guiso-de-lentejas-con-carne-magra-y-verduras-plato.png",
      ingredientes: ["Lentejas", "Carne de res magra", "Acelga", "Calabaza", "Cebolla", "Ajo", "Comino"],
      postre: "Gelatina de frutas naturales con trozos de mango",
      preparacion: "Lentejas cocidas lentamente con sofrito de verduras, carne sellada y cocida a fuego bajo",
      beneficios: [
        "Proteína vegetal y animal combinada",
        "Alto contenido de hierro",
        "Fibra para la digestión",
        "Vitamina A de la calabaza",
      ],
    },
    {
      dia: "Jueves",
      plato: "Pavo con Camote",
      descripcion: "Pechuga de pavo marinada, camote al horno, vainitas y pimiento",
      calorias: "440 kcal",
      proteinas: "38g",
      precio: "40 Bs",
      imagen: "/pechuga-de-pavo-con-camote-al-horno-y-verduras-col.png",
      ingredientes: ["Pechuga de pavo", "Camote", "Vainitas", "Pimiento rojo", "Pimiento amarillo", "Romero"],
      postre: "Mousse de chocolate amargo con aguacate (sin lácteos)",
      preparacion: "Pavo marinado con especias, camote horneado con romero, verduras salteadas al wok",
      beneficios: [
        "Proteína magra de alta calidad",
        "Betacarotenos del camote",
        "Vitamina C de los pimientos",
        "Bajo en grasas saturadas",
      ],
    },
    {
      dia: "Viernes",
      plato: "Pescado con Quinoa Tricolor",
      descripcion: "Trucha a la plancha, quinoa tricolor, coliflor y remolacha",
      calorias: "460 kcal",
      proteinas: "36g",
      precio: "44 Bs",
      imagen: "/trucha-a-la-plancha-con-quinoa-tricolor-y-verduras.png",
      ingredientes: [
        "Trucha fresca",
        "Quinoa tricolor",
        "Coliflor",
        "Remolacha",
        "Perejil",
        "Aceite de oliva extra virgen",
      ],
      postre: "Parfait de yogurt con granola y frutos rojos",
      preparacion: "Trucha a la plancha con hierbas frescas, quinoa tricolor al vapor, verduras rostizadas",
      beneficios: [
        "Ácidos grasos esenciales",
        "Antioxidantes de la quinoa tricolor",
        "Folatos de la remolacha",
        "Digestión saludable",
      ],
    },
  ]

  const bebidasOpcionales = [
    { nombre: "Limonada natural con menta", precio: "8 Bs" },
    { nombre: "Jugo de piña natural con jengibre", precio: "10 Bs" },
    { nombre: "Limonada de maracuyá con chía", precio: "12 Bs" },
    { nombre: "Agua de coco natural con menta", precio: "15 Bs" },
    { nombre: "Agua saborizada con pepino y limón", precio: "6 Bs" },
    { nombre: "Jugo de naranja natural", precio: "9 Bs" },
    { nombre: "Té helado de hierbas", precio: "7 Bs" },
  ]

  const handleVerMas = (item: any) => {
    setSelectedMenuItem(item)
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-serif font-bold text-primary">Delinut</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#menu" className="text-foreground hover:text-primary transition-colors">
              Menú
            </a>
            <a href="#contacto" className="text-foreground hover:text-primary transition-colors">
              Contacto
            </a>
            <a href="#empresas" className="text-foreground hover:text-primary transition-colors">
              Empresas
            </a>
          </nav>
          <Button className="bg-primary hover:bg-primary/90">
            <MessageCircle className="h-4 w-4 mr-2" />
            WhatsApp
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto text-center">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Leaf className="h-3 w-3 mr-1" />
            Nutrición Profesional
          </Badge>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
            Almuerzos Nutritivos
            <span className="text-primary block">Directo a tu Oficina</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Comida balanceada y deliciosa creada por profesionales de la nutrición. Delivery en La Paz, Bolivia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <MessageCircle className="h-5 w-5 mr-2" />
              Hacer Pedido por WhatsApp
            </Button>
            <Button size="lg" variant="outline">
              Ver Menú Semanal
            </Button>
          </div>
          <div className="mt-12">
            <img
              src="/plato-de-comida-saludable-colorido-con-quinoa-poll.png"
              alt="Almuerzo nutritivo Delinut"
              className="mx-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Leaf className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="font-serif">Nutrición Profesional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Menús diseñados por nutricionistas certificados para una alimentación balanceada
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="font-serif">Entrega Puntual</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Delivery directo a tu oficina u hogar en horarios establecidos</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="font-serif">La Paz, Bolivia</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Cobertura en toda la ciudad de La Paz con ingredientes locales frescos
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Menú Semanal */}
      <section id="menu" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Menú de Esta Semana</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Cada plato está cuidadosamente balanceado con los nutrientes que tu cuerpo necesita.
              <strong> Incluye postre saludable.</strong> Las bebidas son opcionales con costo adicional.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuSemanal.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative">
                  <img src={item.imagen || "/placeholder.svg"} alt={item.plato} className="w-full h-48 object-cover" />
                  <Badge className="absolute top-3 left-3 bg-primary/90 text-white">{item.dia}</Badge>
                  <Badge className="absolute top-3 right-3 bg-secondary/90 text-white font-bold">{item.precio}</Badge>
                </div>
                <CardHeader>
                  <CardTitle className="font-serif text-lg">{item.plato}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm line-clamp-2">{item.descripcion}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-foreground bg-green-50 p-2 rounded">
                      <span className="mr-2">✅</span>
                      <span className="font-medium">Incluye:</span>
                      <span className="ml-1 truncate">{item.postre}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-2 text-sm">
                      <span className="text-primary font-medium">{item.calorias}</span>
                      <span className="text-secondary font-medium">{item.proteinas}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-transparent"
                    onClick={() => handleVerMas(item)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Ver Más Detalles
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12">
            <div className="text-center mb-8">
              <h4 className="text-2xl font-serif font-bold text-foreground mb-2">Bebidas Saludables</h4>
              <p className="text-muted-foreground">
                Complementa tu almuerzo con nuestras bebidas naturales (costo adicional)
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {bebidasOpcionales.map((bebida, index) => (
                <Card key={index} className="text-center hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-center mb-2">
                      <span className="text-2xl mr-2">🥤</span>
                      <Plus className="h-4 w-4 text-primary" />
                    </div>
                    <h5 className="font-medium text-sm mb-2 line-clamp-2">{bebida.nombre}</h5>
                    <Badge variant="secondary" className="font-bold">
                      {bebida.precio}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center mt-8">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <MessageCircle className="h-5 w-5 mr-2" />
              Reservar mi Almuerzo
            </Button>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section id="contacto" className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-serif font-bold text-foreground mb-6">Recibe el Menú Semanal</h3>
              <p className="text-muted-foreground mb-8">
                Déjanos tu número de WhatsApp y te enviaremos el menú completo cada semana
              </p>
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Suscríbete al Menú</CardTitle>
                  <CardDescription>Te contactaremos por WhatsApp con el menú semanal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="nombre">Nombre Completo</Label>
                    <Input id="nombre" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <Label htmlFor="whatsapp">Número de WhatsApp</Label>
                    <Input id="whatsapp" placeholder="+591 7XXXXXXX" />
                  </div>
                  <div>
                    <Label htmlFor="empresa">Empresa (opcional)</Label>
                    <Input id="empresa" placeholder="Nombre de tu empresa" />
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90">Suscribirme al Menú</Button>
                </CardContent>
              </Card>
            </div>
            <div>
              <h3 className="text-3xl font-serif font-bold text-foreground mb-6">Contáctanos</h3>
              <p className="text-muted-foreground mb-8">
                ¿Tienes alguna pregunta? Escríbenos y te responderemos pronto
              </p>
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Envíanos un Mensaje</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="tu@email.com" />
                  </div>
                  <div>
                    <Label htmlFor="asunto">Asunto</Label>
                    <Input id="asunto" placeholder="¿En qué podemos ayudarte?" />
                  </div>
                  <div>
                    <Label htmlFor="mensaje">Mensaje</Label>
                    <Textarea id="mensaje" placeholder="Escribe tu mensaje aquí..." rows={4} />
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90">Enviar Mensaje</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Sección Empresarial */}
      <section id="empresas" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Soluciones Empresariales</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ofrecemos planes mensuales para empresas que quieren cuidar la alimentación de sus colaboradores
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="font-serif">Plan Empresarial</CardTitle>
                <CardDescription>Alimentación saludable para tu equipo de trabajo</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Menús personalizados según necesidades</li>
                  <li>• Descuentos por volumen</li>
                  <li>• Entrega coordinada en horarios fijos</li>
                  <li>• Facturación mensual</li>
                  <li>• Seguimiento nutricional del equipo</li>
                </ul>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <Phone className="h-4 w-4 mr-2" />
                  Solicitar Cotización
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Leaf className="h-12 w-12 text-secondary mb-4" />
                <CardTitle className="font-serif">Beneficios</CardTitle>
                <CardDescription>Por qué elegir Delinut para tu empresa</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Mejora la productividad del equipo</li>
                  <li>• Reduce el tiempo de almuerzo</li>
                  <li>• Promueve hábitos saludables</li>
                  <li>• Beneficio valorado por empleados</li>
                  <li>• Respaldo nutricional profesional</li>
                </ul>
                <Button variant="outline" className="w-full bg-transparent">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Consultar por WhatsApp
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="text-xl font-serif font-bold text-primary">Delinut</span>
              </div>
              <p className="text-muted-foreground">
                Almuerzos nutritivos y balanceados creados por profesionales de la nutrición en La Paz, Bolivia.
              </p>
            </div>
            <div>
              <h4 className="font-serif font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Delivery Individual</li>
                <li>Planes Empresariales</li>
                <li>Menús Personalizados</li>
                <li>Asesoría Nutricional</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>La Paz, Bolivia</li>
                <li>WhatsApp: +591 7XXXXXXX</li>
                <li>Email: info@delinut.bo</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-semibold mb-4">Horarios</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Lun - Vie: 11:30 - 14:30</li>
                <li>Pedidos hasta: 10:00 AM</li>
                <li>Delivery: 12:00 - 14:00</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Delinut. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button size="lg" className="rounded-full bg-green-500 hover:bg-green-600 shadow-lg">
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Menu Detail Modal */}
      <MenuDetailModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} menuItem={selectedMenuItem} />
    </div>
  )
}
