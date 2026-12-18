/**
 * Diccionario que mapea los IDs de convenios con sus nombres de servicio
 */
export const CONVENIOS_SERVICIOS = {
  'conv_poliza_sura': 'SURA',
  'conv_poliza_allianz': 'ALLIANZ',
  'conv_poliza_axa_colpatria': 'AXA COLPATRIA SEGUROS DE VIDA',
  'conv_poliza_seguros_bolivar': 'BOLIVAR',
  'conv_coomeva_mp': 'COOMEVA PREPAGADA',
  'conv_axa_colpatria_mp': 'AXA COLPATRIA_MP',
  'conv_medplus_mp': 'MEDPLUS',
  'conv_colmedica_mp': 'COLMEDICA',
  'conv_colsanitas_mp': 'COLSANITAS'
};

export const ID_CONVENIOS_SERVICIOS = {
  'conv_poliza_sura': '004',
  'conv_poliza_allianz': '010',
  'conv_poliza_axa_colpatria': '012',
  'conv_poliza_seguros_bolivar': '017',
  'conv_coomeva_mp': '007',
  'conv_axa_colpatria_mp': '011',
  'conv_medplus_mp': '015',
  'conv_colmedica_mp': '020',
  'conv_colsanitas_mp': '030'
};

/**
 * Función para obtener el nombre del servicio a partir del ID del convenio
 * @param convenioId ID del convenio seleccionado
 * @returns Nombre del servicio correspondiente o el ID original si no se encuentra
 */
export const obtenerServicioConvenio = (convenioId: string): string => {
  return CONVENIOS_SERVICIOS[convenioId] || convenioId;
};

export interface ConvenioGlobho {
  /** Código de contrato en Globho: tres dígitos con ceros a la izquierda ('004'), salvo 1787 y 2108. */
  id: string;
  nombre: string;
  administradora: string;
}

/** Convenios ACTIVOS en Globho, según CONVENIOS_ACTIVOS_E_INACTIVOS.xlsx (entregado por la IPS, diciembre de 2026). */
export const CONVENIOS_ACTIVOS: ConvenioGlobho[] = [
  { id: '001', nombre: 'Convenio Beth Shalom', administradora: 'COLEGIO BETH SHALOM' },
  { id: '004', nombre: 'SURA', administradora: 'SEGUROS DE VIDA SURAMERICANA S.A' },
  { id: '005', nombre: 'CONVENIO LA CONSOLATA', administradora: 'INSTITUTO DE LA CONSOLATA PARA MISIONES' },
  { id: '006', nombre: 'UISALUD', administradora: 'UNIVERSIDAD INDUSTRIAL DE SANTANDER' },
  { id: '007', nombre: 'COOMEVA PREPAGADA', administradora: 'COOMEVA MP S.A.' },
  { id: '008', nombre: 'EMERMEDICA', administradora: 'EMERMEDICA' },
  { id: '010', nombre: 'ALLIANZ', administradora: 'ALLIANZ SEGUROS DE VIDA S.A' },
  { id: '011', nombre: 'AXA COLPATRIA_MP', administradora: 'AXA COLPATRIA_MP' },
  { id: '012', nombre: 'AXA COLPATRIA SEGUROS DE VIDA', administradora: 'AXA COLPATRIA_SEGUROS DE VIDA' },
  { id: '013', nombre: 'SURA TH', administradora: 'SEGUROS GENERALES SURAMERICANA S.A' },
  { id: '014', nombre: 'SURA TH', administradora: 'SERVICIOS DE SALUD IPS SURAMERICANA SAS' },
  { id: '015', nombre: 'MEDPLUS', administradora: 'MEDPLUS MEDICINA PREPAGADA SA' },
  { id: '017', nombre: 'BOLIVAR', administradora: 'COMPAÑIA DE SEGUROS BOLIVAR SA' },
  { id: '018', nombre: 'COMFENALCO', administradora: 'CAJA DE COMPENSACION COMFENALCO SANTANDER' },
  { id: '019', nombre: 'PORVENIR', administradora: 'PORVENIR' },
  { id: '020', nombre: 'COLMEDICA', administradora: 'COLMEDICA MEDICINA PREPAGADA' },
  { id: '021', nombre: 'WONEST', administradora: 'ALBENTURE COLOMBIA S.A.S' },
  { id: '023', nombre: 'PALIG', administradora: 'PAN-AMERICAN LIFE DE COLOMBIA COMPAÑÍA DE SEGUROS S.A' },
  { id: '025', nombre: 'COOP. COOMEVA', administradora: 'COOPERATIVA MEDICA DEL VALLE Y PROFESIONALES DE COLOMBIA' },
  { id: '028', nombre: 'KIKES', administradora: 'INCUBADORA DE SANTANDER SA' },
  { id: '030', nombre: 'COLSANITAS', administradora: 'COMPAÑÍA DE MEDICINA PREPAGADA COLSANITAS S.A.' },
  { id: '031', nombre: 'FEMAC', administradora: 'FONDO DE EMPLEADOS AVSA-FEMAC' },
  { id: '032', nombre: 'FONDEKIKES', administradora: 'FONDO DE EMPLEADOS KIKES' },
  { id: '033', nombre: 'FONDEINO', administradora: 'FONDO DE EMPLEADOS INO' },
  { id: '1787', nombre: 'Particular', administradora: 'Particular' },
  { id: '2108', nombre: 'IPS DIANA RODRIGUEZ', administradora: 'CENTRO DE ORIENTACION DIANA RODRIGUEZ' },
];

export const CONVENIO_PARTICULAR = { id: '1787', nombre: 'Particular' };
