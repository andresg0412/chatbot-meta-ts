// Arranque en segundo plano de las campañas de recordatorio (48 h) y confirmación (24 h).
//
// Los envíos van uno por uno con pausa y tardan varios minutos, más que el límite de 60 s de nginx: si la respuesta
// esperara al final, el cron siempre vería un 504 aunque todo saliera bien. Por eso se responde 202 al arrancar.
//   - ya hay una corrida de esa campaña .... 409 { estado: 'en_curso' }
//   - arranque ............................. 202 { estado: 'iniciada', campana, fecha }
// El resultado final queda en el log del bot y en los eventos de campaña.

export type CampanaSegundoPlano = 'reminder' | 'execute';

interface ResultadoCampana {
    success: boolean;
    total_procesados?: number;
    exitosos?: number;
    errores?: number;
    detalle?: string;
}

/** Candado en memoria: el bot corre en una sola instancia (PM2 fork). */
const enCurso = new Set<CampanaSegundoPlano>();

function responder(res: any, status: number, cuerpo: Record<string, unknown>) {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(cuerpo));
}

export function iniciarCampanaEnSegundoPlano(
    res: any,
    campana: CampanaSegundoPlano,
    fecha: string,
    ejecutar: () => Promise<ResultadoCampana>
) {
    if (enCurso.has(campana)) {
        console.warn(`[campañas] ${campana}: ya hay una corrida en curso; no se inicia otra.`);
        return responder(res, 409, { estado: 'en_curso', campana });
    }
    enCurso.add(campana);
    ejecutar()
        .then((r) => {
            if (r.success) {
                console.log(`[campañas] Fin ${campana} fecha=${fecha}: total=${r.total_procesados} exitosos=${r.exitosos} errores=${r.errores}`);
            } else {
                console.error(`[campañas] ${campana} fecha=${fecha} falló: ${r.detalle ?? 'sin detalle'}`);
            }
        })
        .catch((error) => console.error(`[campañas] ${campana} fecha=${fecha} terminó con error:`, error?.message ?? error))
        .finally(() => enCurso.delete(campana));
    return responder(res, 202, { estado: 'iniciada', campana, fecha });
}
