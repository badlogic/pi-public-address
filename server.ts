// The public address on the server: the host names, one document of the plugin's own; the seeded thing that shows and
// sets them; and the HTTP server's admission, which follows them. Pi admits loopback and the hosts contributed to
// `Http`: a reverse proxy's request (`Host: p4.example.com`) is refused unless its host name is here.

import { contribute, defineFacet, type FacetHost, method, obj, type P4Principal } from "@earendil-works/p4/v1";
import { Http, thingServer } from "@earendil-works/p4/v1/server";
import { Hosts, PublicAddressKind } from "./contract.ts";
import { publicAddressPlugin } from "./plugin.ts";

export default defineFacet((host) => {
	serveStore(host);
	thingServer(host, PublicAddressKind, {
		implement: ({ self }) => {
			const store = self.get(PublicAddressStore, {});
			return {
				hosts: () => store.hosts,
				// Built only for a holder who reads it: the router's allowed hosts, ours left out.
				others: () =>
					self.derive([self.registry(Http), store.hosts], ([router, own]) =>
						[...router.hosts].filter((host) => !own.includes(host)).sort(),
					),
				setHosts: (hosts, ctx) => store.set(hosts, ctx),
			};
		},
	});
	// A host-lifetime object: its contribution follows the stored names, so a change admits from the next request on.
	contribute(host, publicAddressPlugin.id("admission"), (self) => {
		const store = self.get(PublicAddressStore, {});
		self.contribute(
			Http,
			self.derive([store.hosts], ([hosts]) => ({ hosts })),
		);
	});
});

/** The stored host names, the store object's own document: none until the owner adds one. */
const Stored = publicAddressPlugin.document("hosts", {
	schema: obj({ hosts: Hosts }),
	version: 1,
	persist: true,
	// One small value: a checkpoint each time keeps it a single row.
	checkpointWhen: () => true,
	initial: () => ({ hosts: [] }),
});

/** The host names and their write: what the thing and the admission share. Server only, never held from a page. */
const PublicAddressStore = publicAddressPlugin.local("store", {
	version: 1,
	params: {},
	members: {
		/** The host names, in the order added. */
		hosts: Hosts,
		/** Replaces the host names, each once. */
		set: method(Hosts),
	},
});

/** Serves `PublicAddressStore` on `host`. */
function serveStore(host: FacetHost<P4Principal>): void {
	host.serve(PublicAddressStore, (_params, self) => {
		const stored = self.document(Stored);
		return {
			hosts: self.derive([stored], ([{ hosts }]) => hosts),
			set: async (hosts, ctx) => {
				await stored.change((draft) => {
					draft.hosts = [...new Set(hosts)];
				}, ctx);
				return null;
			},
		};
	});
}
