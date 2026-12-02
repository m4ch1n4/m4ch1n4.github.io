export const templates={
  "r01": {
    "duration": "1–3 días",
    "capacity": 120,
    "leads": 30,
    "goal": "Generar conversaciones y demos cualificadas en una cumbre B2B.",
    "journey": "Recepción → portal óptico → demo de control → conversación comercial.",
    "space": "Pabellón modular de 48 m², sujeto a levantamiento y permisos.",
    "tech": "Iluminación integrada; estación interactiva opcional; estructura calculada por proveedor local.",
    "hospitality": "Café de especialidad y zona de consulta ejecutiva."
  },
  "r02": {
    "duration": "4–6 horas",
    "capacity": 40,
    "leads": 12,
    "goal": "Contactar equipos financieros en su entorno corporativo y agendar demos.",
    "journey": "Coffee bar → conversación de diagnóstico → demo express → cita.",
    "space": "Isla desmontable de 18 m², sin bloquear circulación.",
    "tech": "Pantalla vertical y tableta opcional; alimentación eléctrica verificada.",
    "hospitality": "Barra de café de especialidad y atención personalizada."
  },
  "r03": {
    "duration": "4–6 horas",
    "capacity": 50,
    "leads": 15,
    "goal": "Convertir una instalación óptica en un punto de encuentro para líderes financieros.",
    "journey": "Escultura óptica → interacción opcional → conversación → demo.",
    "space": "Instalación modular en atrio, huella y altura según levantamiento.",
    "tech": "Capas translúcidas; iluminación programable; sensores opcionales sujetos a factibilidad.",
    "hospitality": "Café brasileño de especialidad y área de consulta."
  },
  "r04": {
    "duration": "2 horas",
    "capacity": 24,
    "leads": 8,
    "goal": "Presentar el concepto de gestión de gastos internacionales en conversación ejecutiva.",
    "journey": "Recepción → desayuno → conversación financiera → demostración → seguimiento.",
    "space": "Salón privado con mesa de conversación, aforo sujeto al venue.",
    "tech": "Pantalla discreta y demo opcional; evitar afirmar disponibilidad no validada.",
    "hospitality": "Desayuno ejecutivo y servicio local."
  },
  "r06": {
    "duration": "2–3 horas",
    "capacity": 24,
    "leads": 8,
    "goal": "Relacionamiento ABM con líderes financieros de empresas internacionales.",
    "journey": "Recepción → cena privada → conversación entre CFOs → seguimiento comercial.",
    "space": "Salón ejecutivo frente a la bahía; mesa privada según aforo.",
    "tech": "Iluminación ambiental y demo opcional de gestión de gastos; sin pantallas invasivas.",
    "hospitality": "Cena de autor, opciones dietéticas y servicio de bajo perfil."
  }
};
export const humanChecks=[["asset","Identidad oficial","Verificar vector de logo, estrella, proporciones y permisos."],["claim","Copy y producto","Confirmar claims, producto disponible y rotulado de datos ficticios."],["venue","Producción y venue","Confirmar fecha, espacio, estructura, accesibilidad y proveedor."],["review","Aprobación creativa","Documentar revisión del responsable de marca y equipo local."]];
export function evaluate(state,markets){const m=markets[state.market],validMarket=!!m;return [
{key:"format",label:"Formato y render regional",ok:validMarket&&m.events.some(e=>e[0]===state.format&&e[0]!=="r07"),detail:"El formato y su render deben pertenecer al mercado elegido."},
{key:"product",label:"Producto permitido",ok:validMarket&&m.products.includes(state.product),detail:"Matriz de producto propuesta: "+(m?m.products.join(" / "):"mercado inválido")+"."},
{key:"locale",label:"Localización correcta",ok:validMarket&&state.locale===m.locale,detail:"Idioma exigido por la configuración: "+(m?.locale||"—")+"."},
{key:"targets",label:"Metas coherentes",ok:Number.isInteger(state.capacity)&&state.capacity>0&&state.capacity<=10000&&Number.isInteger(state.leads)&&state.leads>=0&&state.leads<=state.capacity,detail:"Asistentes enteros positivos y demos entre 0 y el total de asistentes."}];}
export function statusOf(auto,human){const passed=auto.filter(x=>x.ok).length+Object.values(human).filter(Boolean).length;return {passed,total:auto.length+4,stage:auto.some(x=>!x.ok)?"blocked":passed===auto.length+4?"ready":"review"}}
