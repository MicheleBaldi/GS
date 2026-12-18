const { google } = require('googleapis');

const { JSONKEY } = process.env;
const SPREADSHEET_ID = '10km3Xk8paNpDjUAXkaAHyib8C1QjZGzNA9a5XzvVdvU';
const SHEET_RANGE = 'AnagraficaPersone!A:D';

export type AnagraficaPersona = {
	id: string;
	nome: string;
	ruolo: string;
	attivo: boolean;
};

const ATTIVO_VALUES = new Set(['si', 'sì', '1', 'true', 'yes', 'x']);

function isAttivo(value: string): boolean {
	return ATTIVO_VALUES.has(value.trim().toLowerCase());
}

async function authSheets() {
	const credentials = JSON.parse(JSONKEY!);
	const auth = new google.auth.GoogleAuth({
		credentials,
		scopes: ['https://www.googleapis.com/auth/spreadsheets'],
	});
	const authClient = await auth.getClient();
	return google.sheets({ version: 'v4', auth: authClient });
}

export async function loadAnagraficaPersone(): Promise<AnagraficaPersona[]> {
	const sheets = await authSheets();
	const result = await sheets.spreadsheets.values.get({
		spreadsheetId: SPREADSHEET_ID,
		range: SHEET_RANGE,
	});
	const rows: any[][] = result.data.values || [];
	return rows
		.slice(1)
		.map((row) => ({
			id: String(row[0] || '').trim(),
			nome: String(row[1] || '').trim(),
			ruolo: String(row[2] || '').trim(),
			attivo: isAttivo(String(row[3] || '')),
		}))
		.filter((p) => p.id);
}

export async function findAnagraficaPersona(personaid: string): Promise<AnagraficaPersona | undefined> {
	const persone = await loadAnagraficaPersone();
	return persone.find((p) => p.id === personaid);
}
