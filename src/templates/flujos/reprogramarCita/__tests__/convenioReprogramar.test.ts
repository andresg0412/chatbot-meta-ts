import { CONVENIOS_ACTIVOS, ID_CONVENIOS_SERVICIOS } from '../../../../constants/conveniosConstants';
import { convenioParaReprogramar } from '../convenioReprogramar';

describe('convenioParaReprogramar', () => {
    it('conserva el convenio de la cita anterior', () => {
        expect(convenioParaReprogramar({ convenio_id: '030', convenio_nombre: 'COLSANITAS S.A.', convenio: 'PORVENIR' }))
            .toEqual({ id: '030', nombre: 'COLSANITAS S.A.' });
    });
    it('completa el nombre desde el catálogo', () => {
        expect(convenioParaReprogramar({ convenio_id: '004', convenio_nombre: '' })).toEqual({ id: '004', nombre: 'SURA' });
    });
    it.each(['COLMEDICA MEDICINA PREPAGADA', ' colmedica medicina prepagada ', '020'])(
        'sin convenio en la cita usa el del paciente (%s)', (convenio) => {
            expect(convenioParaReprogramar({ convenio_id: '', convenio }).id).toBe('020');
        }
    );
    it.each([undefined, null, {}, { convenio: 'FAMISANAR EPS' }, { convenio_id: null, convenio: null }])(
        'sin convenio reconocible usa Particular (%p)', (cita) => {
            expect(convenioParaReprogramar(cita)).toEqual({ id: '1787', nombre: 'Particular' });
        }
    );
});

describe('catálogo de convenios', () => {
    it.each([['conv_poliza_sura', '004'], ['conv_coomeva_mp', '007'], ['conv_colsanitas_mp', '030']])(
        'la opción %s del menú envía el código confirmado por la IPS (%s)', (opcion, id) => {
            expect(ID_CONVENIOS_SERVICIOS[opcion as keyof typeof ID_CONVENIOS_SERVICIOS]).toBe(id);
        }
    );
    it('no repite códigos', () => {
        expect(new Set(CONVENIOS_ACTIVOS.map((c) => c.id)).size).toBe(CONVENIOS_ACTIVOS.length);
    });
    it.each(Object.entries(ID_CONVENIOS_SERVICIOS))('la opción %s del menú usa un código activo (%s)', (_opcion, id) => {
        expect(CONVENIOS_ACTIVOS.some((c) => c.id === id)).toBe(true);
    });
});
