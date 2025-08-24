"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MessageCircle, Clock, Plus } from "lucide-react"

interface MenuDetailModalProps {
  isOpen: boolean
  onClose: () => void
  menuItem: {
    dia: string
    plato: string
    descripcion: string
    calorias: string
    proteinas: string
    precio: string
    imagen: string
    ingredientes: string[]
    postre: string
    preparacion: string
    beneficios: string[]
  } | null
}

export function MenuDetailModal({ isOpen, onClose, menuItem }: MenuDetailModalProps) {
  if (!menuItem) return null

  const bebidasOpcionales = [
    { nombre: "Limonada natural con menta", precio: "8 Bs" },
    { nombre: "Jugo de piña natural con jengibre", precio: "10 Bs" },
    { nombre: "Limonada de maracuyá con chía", precio: "12 Bs" },
    { nombre: "Agua de coco natural con menta", precio: "15 Bs" },
    { nombre: "Agua saborizada con pepino y limón", precio: "6 Bs" },
    { nombre: "Jugo de naranja natural", precio: "9 Bs" },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-primary">
            {menuItem.dia} - {menuItem.plato}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Imagen del plato */}
          <div className="relative">
            <img
              src={menuItem.imagen || "/placeholder.svg"}
              alt={menuItem.plato}
              className="w-full h-64 object-cover rounded-lg"
            />
            <div className="absolute top-4 right-4 flex gap-2">
              <Badge className="bg-primary/90 text-white font-bold text-lg">{menuItem.precio}</Badge>
              <Badge className="bg-secondary/90 text-white">{menuItem.calorias}</Badge>
              <Badge className="bg-accent/90 text-white">{menuItem.proteinas}</Badge>
            </div>
          </div>

          {/* Descripción */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-2">Descripción</h4>
            <p className="text-muted-foreground">{menuItem.descripcion}</p>
          </div>

          {/* Ingredientes */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-2">Ingredientes Principales</h4>
            <div className="flex flex-wrap gap-2">
              {menuItem.ingredientes.map((ingrediente, index) => (
                <Badge key={index} variant="outline" className="text-sm">
                  {ingrediente}
                </Badge>
              ))}
            </div>
          </div>

          {/* Postre Incluido */}
          <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
            <h5 className="font-semibold text-green-700 mb-2 flex items-center">
              ✅ <span className="ml-2">Postre Incluido</span>
            </h5>
            <p className="text-sm text-green-600">{menuItem.postre}</p>
            <p className="text-xs text-green-500 mt-1">Sin costo adicional</p>
          </div>

          {/* Bebidas Opcionales */}
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <h5 className="font-semibold text-blue-700 mb-3 flex items-center">
              <Plus className="h-4 w-4 mr-2" />
              Bebidas Saludables (Opcionales)
            </h5>
            <div className="grid grid-cols-2 gap-2">
              {bebidasOpcionales.map((bebida, index) => (
                <div key={index} className="flex justify-between items-center text-sm bg-white p-2 rounded border">
                  <span className="text-blue-600 text-xs">{bebida.nombre}</span>
                  <Badge variant="secondary" className="text-xs">
                    {bebida.precio}
                  </Badge>
                </div>
              ))}
            </div>
            <p className="text-xs text-blue-500 mt-2">Agrega cualquier bebida a tu pedido por WhatsApp</p>
          </div>

          {/* Preparación */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-2">Método de Preparación</h4>
            <p className="text-muted-foreground text-sm">{menuItem.preparacion}</p>
          </div>

          {/* Beneficios */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-2">Beneficios Nutricionales</h4>
            <ul className="space-y-1">
              {menuItem.beneficios.map((beneficio, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start">
                  <span className="text-primary mr-2">•</span>
                  {beneficio}
                </li>
              ))}
            </ul>
          </div>

          {/* Botones de acción */}
          <div className="flex gap-3 pt-4">
            <Button className="flex-1 bg-primary hover:bg-primary/90">
              <MessageCircle className="h-4 w-4 mr-2" />
              Pedir por WhatsApp
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              <Clock className="h-4 w-4 mr-2" />
              Programar Pedido
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
