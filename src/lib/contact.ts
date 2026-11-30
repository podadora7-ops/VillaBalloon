// Datos de contacto de la tienda. Cambia aquí el número si alguna vez atiendes desde otro.
export const WHATSAPP_NUMBER = "51989021596";
export const WHATSAPP_DISPLAY = "+51 989 021 596";

export const whatsappUrl = (
  message = "Hola, me gustaría hacer un pedido en Villa Balloon.",
) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
