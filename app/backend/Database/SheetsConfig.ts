// Acceso seguro a env: en el cliente Vite existe import.meta.env;
// en Netlify Functions (Node/esbuild) puede no existir y no debe romper el import.
const env: Record<string, string | undefined> =
  (typeof import.meta !== "undefined" &&
    (import.meta as { env?: Record<string, string | undefined> }).env) ||
  {};

export const MODE_DEV = env.MODE === "development";
export const SHEET_NAMES_INVENTARIO = {
  inventario: "inventario",
  fotos: "fotos",
  prestamo: "prestamo",
};
export const SHEET_NAMES_PEDIDOS = {
  pedidos: "pedidos",
  formas_pago: "formas_pago",
  camiones: "camiones",
  carroceria: "carroceria",
  trabajo_chasis: "trabajo_chasis",
  ordenes_trabajo: "ordenes_trabajo",
  documentos: "documentos",
  carroceria_usada: "carroceria_usada",
  control_carrozado_resultado: "control_carrozado_resultado",
};
export const SHEET_NAMES_CONFIGURACIONES = {
  carrozados: "carrozados",
  colores: "colores",
  puertas_traseras: "puertas_traseras",
  tipos_trabajos: "tipos_trabajos",
  personal: "personal",
  items_control: "items_control",
  valores_predefinidos: "valores_predefinidos",
  control_carrozado: "control_carrozado",
};
export const SHEET_NAMES_SOCIOS = {
  socios_comerciales: "socios_comerciales",
};
export const SHEET_NAMES_CTAS_CORRIENTES = {
  movimientos: "movimientos",
  cheques: "cheques",
  documentos: "documentos",
};
export const SHEET_NAMES_USUARIOS = {
  usuarios: "usuarios",
};
export const SHEET_NAMES_SUELDOS = {
  nomina: "nomina",
  premios: "premios",
  mvto_empleados: "mvto_empleados",
  liquidaciones: "liquidaciones",
  fichadas: "fichadas",
  reportes: "reportes",
  historial: "historial"
  
};

export const SHEET_ID_PEDIDO = (MODE_DEV
  ? env.VITE_SHEET_ID_PEDIDOS_DEV
  : env.VITE_SHEET_ID_PEDIDOS) as string;
export const SHEET_ID_CONFIGURACIONES = (MODE_DEV
  ? env.VITE_SHEET_ID_CONFIGURACIONES_DEV
  : env.VITE_SHEET_ID_CONFIGURACIONES) as string;
export const SHEET_ID_SOCIOS = (MODE_DEV
  ? env.VITE_SHEET_ID_SOCIOS_DEV
  : env.VITE_SHEET_ID_SOCIOS) as string;
export const SHEET_ID_CTAS_CORRIENTES = (MODE_DEV
  ? env.VITE_SHEET_ID_CTAS_CORRI_DEV
  : env.VITE_SHEET_ID_CTAS_CORRI) as string;
export const SHEET_ID_INVENTARIO = (MODE_DEV
  ? env.VITE_SHEET_ID_INVENTARIO_DEV
  : env.VITE_SHEET_ID_INVENTARIO) as string;
export const SHEET_ID_USUARIOS = (MODE_DEV
  ? env.VITE_SHEET_ID_USERS_DEV
  : env.VITE_SHEET_ID_USERS) as string;
export const SHEET_ID_SUELDOS = (MODE_DEV
  ? env.VITE_SHEET_ID_SUELDOS_DEV
  : env.VITE_SHEET_ID_SUELDOS) as string;
export const getCompleteSheetRange = (sheetNames: Record<string, string>) =>
  Object.values(sheetNames).map((name) => `${name}!A:ZZZ`);
