jest.mock('../../templates/flujos/campahna/campahnaRecordatorio', () => ({ ejecutarCampahnaRecordatorioPorFecha: jest.fn() }));
jest.mock('../../templates/flujos/campahna/ejecutarCampahna', () => ({ ejecutarCampahnaConfirmacionPorFecha: jest.fn() }));

import { ejecutarCampahnaRecordatorioPorFecha } from '../../templates/flujos/campahna/campahnaRecordatorio';
import { ejecutarCampahnaConfirmacionPorFecha } from '../../templates/flujos/campahna/ejecutarCampahna';
import { executeReminderCampaign } from '../reminderCampaignController';
import { executeConfirmationCampaign } from '../executeCampaignController';

const ok = { success: true, total_procesados: 2, exitosos: 2, errores: 0 };
const vaciar = () => new Promise((r) => setImmediate(r));

async function llamar(controlador: (req: any, res: any) => Promise<any>, body: any = { fecha: '21/12/2026' }) {
    const res = { writeHead: jest.fn(), end: jest.fn() };
    await controlador({ body }, res);
    return { status: res.writeHead.mock.calls[0][0], cuerpo: JSON.parse(res.end.mock.calls[0][0]) };
}

beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

describe.each([
    ['reminder', executeReminderCampaign, ejecutarCampahnaRecordatorioPorFecha as jest.Mock],
    ['execute', executeConfirmationCampaign, ejecutarCampahnaConfirmacionPorFecha as jest.Mock],
])('campaña %s', (campana, controlador, ejecutar) => {
    beforeEach(() => ejecutar.mockReset());

    it('responde 202 sin esperar los envíos, rechaza otra a la vez y se libera al terminar', async () => {
        let terminar: (r: unknown) => void = () => undefined;
        ejecutar.mockReturnValueOnce(new Promise((r) => { terminar = r; }));
        expect(await llamar(controlador)).toEqual({ status: 202, cuerpo: { estado: 'iniciada', campana, fecha: '2026-12-21' } });
        expect(ejecutar).toHaveBeenCalledWith('2026-12-21', 'endpoint');

        expect((await llamar(controlador)).status).toBe(409);
        expect(ejecutar).toHaveBeenCalledTimes(1);

        terminar(ok);
        await vaciar();
        ejecutar.mockResolvedValueOnce(ok);
        expect((await llamar(controlador)).status).toBe(202);
        await vaciar();
    });

    it.each([
        ['devuelve error', () => Promise.resolve({ success: false, detalle: 'sin backend' })],
        ['lanza', () => Promise.reject(new Error('boom'))],
    ])('si la campaña %s queda en el log y no bloquea la siguiente', async (_caso, fallo) => {
        ejecutar.mockImplementationOnce(fallo);
        expect((await llamar(controlador)).status).toBe(202);
        await vaciar();
        expect(console.error).toHaveBeenCalled();
        ejecutar.mockResolvedValueOnce(ok);
        expect((await llamar(controlador)).status).toBe(202);
        await vaciar();
    });

    it('una fecha inválida sigue respondiendo 400 y no envía nada', async () => {
        expect((await llamar(controlador, { fecha: 'mañana' })).status).toBe(400);
        expect(ejecutar).not.toHaveBeenCalled();
    });
});
