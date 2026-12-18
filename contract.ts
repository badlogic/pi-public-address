// The public address kind (`badlogic.public-address.address`): the host names this Pi answers on besides localhost.
// One in Pi, seeded when the plugin loads, fixed there; people at Admin of Pi (the owner) manage it, agents never.
// Data only: every facet imports it.

import { arr, method, obj, str } from "@earendil-works/p4/v1";
import { messages } from "./messages.ts";
import { publicAddressPlugin } from "./plugin.ts";

/**
 * A host name as a request's `Host` header names it, lowercase, with an optional port: `p4.example.com`,
 * `pi.local:8443`. The page normalizes what is typed (`hostOf`); the schema is the server's check.
 */
export const Host = str({
	min: 1,
	max: 260,
	pattern: "^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*(:[0-9]{1,5})?$",
});

/** The host names, in the order added. */
export const Hosts = arr(Host, { max: 32 });

/**
 * The public address: its host names, the host names other plugins allow (`others`: what the HTTP server admits beside
 * these, sorted), and the method replacing its own.
 */
export const PublicAddressKind = publicAddressPlugin.thing("address", {
	version: 1,
	seed: { name: "Public address", input: {} },
	input: obj({}),
	state: { hosts: Hosts, others: arr(str()) },
	methods: {
		/** Replaces the host names: the HTTP server admits exactly these (and localhost) from the next request on. */
		setHosts: method(Hosts),
	},
	ticks: {
		// No rung: Admin of Pi, people only. An agent that could add a host name could expose the Pi.
		manage: { label: messages.message("tickManage"), for: "people", gives: ["hosts", "others", "setHosts"] },
	},
});

/**
 * `typed` as a host name (lowercase, scheme, path and trailing dot dropped: `https://P4.example.com/x` is
 * `p4.example.com`), or `undefined` when it names none.
 */
export function hostOf(typed: string): string | undefined {
	const text = typed.trim().toLowerCase();
	if (text === "") return undefined;
	let host: string;
	try {
		host = new URL(text.includes("://") ? text : `http://${text}`).host;
	} catch {
		return undefined;
	}
	host = host.replace(/\.(?=:|$)/, "");
	return HOST.test(host) ? host : undefined;
}

/** `Host`'s pattern, for the page's check before a write. */
const HOST = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*(:[0-9]{1,5})?$/;
