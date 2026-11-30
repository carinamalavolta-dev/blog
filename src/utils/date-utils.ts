const MONTHS_ES = [
	"enero",
	"febrero",
	"marzo",
	"abril",
	"mayo",
	"junio",
	"julio",
	"agosto",
	"septiembre",
	"octubre",
	"noviembre",
	"diciembre",
];

export function formatDateToYYYYMMDD(date: Date): string {
	return date.toISOString().substring(0, 10);
}

export function formatDateLongEs(date: Date): string {
	const iso = date.toISOString().substring(0, 10);
	const [y, m, d] = iso.split("-");
	return `${Number(d)} de ${MONTHS_ES[Number(m) - 1]} de ${y}`;
}
