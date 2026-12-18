import { Handler, HandlerEvent } from '@netlify/functions';
import { findAnagraficaPersona } from './_shared/anagrafica';

const handler: Handler = async (event: HandlerEvent) => {
	try {
		const data = JSON.parse(event.body || '');
		const row = await findAnagraficaPersona(data.personaid);

		if (!row) {
			return {
				statusCode: 404,
				body: 'Persona non trovata',
			};
		}

		const persona = {
			id: row.id,
			fields: {
				Nome: row.nome,
				Ruolo: row.ruolo,
			},
		};

		return {
			statusCode: 200,
			body: JSON.stringify({
				persona,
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
