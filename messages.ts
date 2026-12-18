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
		removeTitle: (host: string) => `Remove ${host}?`,
		removeText: "Requests for it are refused from then on.",
		removeHere:
			"This page uses it: the page stops working as soon as it is removed. Open the Pi on localhost or another host name to go on.",
		removeAct: "Remove",
		editTitle: "Change host name",
		editText: "Requests for the old name are refused from then on.",
		editHere: "This page uses it: the page stops working once it changes. Open the Pi at the new name to go on.",
		hostName: "Host name",
		save: "Save",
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
		removeTitle: (host: string) => `${host} entfernen?`,
		removeText: "Anfragen dafür werden danach abgelehnt.",
		removeHere:
			"Diese Seite nutzt ihn: Sie funktioniert nicht mehr, sobald er entfernt ist. Öffne den Pi über localhost oder einen anderen Hostnamen.",
		removeAct: "Entfernen",
		editTitle: "Hostnamen ändern",
		editText: "Anfragen für den alten Namen werden danach abgelehnt.",
		editHere:
			"Diese Seite nutzt ihn: Sie funktioniert nicht mehr, sobald er sich ändert. Öffne den Pi unter dem neuen Namen.",
		hostName: "Hostname",
		save: "Speichern",
		notHost:
			"Kein Hostname: Buchstaben, Ziffern, Punkte und Bindestriche, ein Port nach einem Doppelpunkt (example.com:8443).",
		already: "Schon in der Liste.",
	},
});
