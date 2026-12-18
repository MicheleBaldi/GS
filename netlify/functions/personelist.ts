import { Handler, HandlerEvent } from '@netlify/functions';
import { loadAnagraficaPersone } from './_shared/anagrafica';

const handler: Handler = async (event: HandlerEvent) => {
	try {
		const ruolo = event.queryStringParameters?.['ruolo']?.trim() || '';
		const rows = await loadAnagraficaPersone();

		const persone = rows
			.filter((p) => p.attivo)
			.filter((p) => !ruolo || p.ruolo === ruolo)
			.map((p) => ({
				id: p.id,
				fields: {
					Nome: p.nome,
				},
			}));

		return {
			statusCode: 200,
			body: JSON.stringify({
				persone,
			}),
		};
	} catch (e: any) {
		return {
			statusCode: 500,
			body: e.message,
		};
	}
};

export { handler };
