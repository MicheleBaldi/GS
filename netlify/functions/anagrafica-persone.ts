import { Handler } from '@netlify/functions';
import { loadAnagraficaPersone } from './_shared/anagrafica';

const handler: Handler = async () => {
	try {
		const persone = await loadAnagraficaPersone();

		return {
			statusCode: 200,
			body: JSON.stringify({ persone }),
		};
	} catch (e: any) {
		return {
			statusCode: 500,
			body: e.message,
		};
	}
};

export { handler };
