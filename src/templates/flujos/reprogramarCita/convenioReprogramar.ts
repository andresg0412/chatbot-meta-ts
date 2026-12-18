import { CONVENIOS_ACTIVOS, CONVENIO_PARTICULAR } from '../../../constants/conveniosConstants';

interface CitaConConvenio {
    /** Código de contrato de la cita en Globho. No llega si el backend es anterior a este campo. */
    convenio_id?: string | null;
    convenio_nombre?: string | null;
    /** Convenio guardado en la ficha del paciente: puede ser el nombre de la administradora o el código. */
    convenio?: string | null;
}

const limpio = (valor: unknown): string => (typeof valor === 'string' ? valor.trim() : '');

/**
 * Convenio con el que se crea la cita nueva al reprogramar: el de la cita anterior; si no lo trae, el de la
 * ficha del paciente cuando corresponde a un convenio activo; si no, Particular.
 */
export function convenioParaReprogramar(cita: CitaConConvenio | null | undefined): { id: string; nombre: string } {
    const idCita = limpio(cita?.convenio_id);
    if (idCita) {
        const nombre = limpio(cita?.convenio_nombre) || CONVENIOS_ACTIVOS.find((c) => c.id === idCita)?.nombre || idCita;
        return { id: idCita, nombre };
    }
    const delPaciente = limpio(cita?.convenio).toUpperCase();
    const activo = delPaciente
        ? CONVENIOS_ACTIVOS.find((c) => c.id === delPaciente || c.administradora.toUpperCase() === delPaciente)
        : undefined;
    return activo ? { id: activo.id, nombre: activo.administradora } : { ...CONVENIO_PARTICULAR };
}
