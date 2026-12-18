// The plugin's texts people read: its kind's title, its tick, and its Settings part.

import { publicAddressPlugin } from "./plugin.ts";

export const messages = publicAddressPlugin.messages({
	en: {
		kindTitle: "Public address",
		tickManage: "Manage",
		hosts: "Host names",
		help: "The host names this Pi answers on besides localhost: the one a reverse proxy or tunnel forwards to it.",
		none: "None yet.",
		others: (hosts: string) => `Other plugins allow: ${hosts}.`,
		onlyLocal: "Requests for other host names are refused; localhost always works.",
		add: "Add",
		newHost: "New host name",
		remove: (host: string) => `Remove ${host}`,
		current: "This page",
		currentKept:
			"This page's own host name can't be removed here: open the settings from another address to remove it.",
		notHost: "Not a host name: letters, digits, dots and dashes, and a port after a colon (example.com:8443).",
		already: "Already in the list.",
	},
	de: {
		kindTitle: "Öffentliche Adresse",
		tickManage: "Verwalten",
		hosts: "Hostnamen",
		help: "Die Hostnamen, auf denen dieser Pi außer localhost antwortet: der, den ein Reverse Proxy oder Tunnel an ihn weiterleitet.",
		none: "Noch keine.",
		others: (hosts: string) => `Andere Plugins erlauben: ${hosts}.`,
		onlyLocal: "Anfragen an andere Hostnamen werden abgelehnt; localhost geht immer.",
		add: "Hinzufügen",
		newHost: "Neuer Hostname",
		remove: (host: string) => `${host} entfernen`,
		current: "Diese Seite",
		currentKept:
			"Den Hostnamen dieser Seite kannst du hier nicht entfernen: Öffne die Einstellungen über eine andere Adresse.",
		notHost:
			"Kein Hostname: Buchstaben, Ziffern, Punkte und Bindestriche, ein Port nach einem Doppelpunkt (example.com:8443).",
		already: "Schon in der Liste.",
	},
});
