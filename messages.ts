// The plugin's texts people read: its kind's title, its tick, and its Settings part.

import { publicAddressPlugin } from "./plugin.ts";

export const messages = publicAddressPlugin.messages({
	en: {
		kindTitle: "Public address",
		tickManage: "Manage",
		hosts: "Host names",
		help: "Besides localhost, this Pi answers only requests for these host names: add the one a reverse proxy or tunnel forwards to it (p4.example.com).",
		none: "None set here.",
		others: (hosts: string) => `Other plugins allow: ${hosts}.`,
		onlyLocal: "Requests for any other host name are refused; localhost always works.",
		add: "Add",
		newHost: "New host name",
		remove: (host: string) => `Remove ${host}`,
		current: "This page",
		currentKept: "You are using this address: remove it from another one.",
		notHost: "Not a host name: letters, digits, dots and dashes, and a port after a colon (example.com:8443).",
		already: "Already in the list.",
	},
	de: {
		kindTitle: "Öffentliche Adresse",
		tickManage: "Verwalten",
		hosts: "Hostnamen",
		help: "Außer auf localhost beantwortet dieser Pi nur Anfragen an diese Hostnamen: Füge den hinzu, den ein Reverse Proxy oder Tunnel an ihn weiterleitet (p4.example.com).",
		none: "Hier keine.",
		others: (hosts: string) => `Andere Plugins erlauben: ${hosts}.`,
		onlyLocal: "Anfragen an andere Hostnamen werden abgelehnt; localhost geht immer.",
		add: "Hinzufügen",
		newHost: "Neuer Hostname",
		remove: (host: string) => `${host} entfernen`,
		current: "Diese Seite",
		currentKept: "Du nutzt diese Adresse: Entferne sie über eine andere.",
		notHost:
			"Kein Hostname: Buchstaben, Ziffern, Punkte und Bindestriche, ein Port nach einem Doppelpunkt (example.com:8443).",
		already: "Schon in der Liste.",
	},
});
