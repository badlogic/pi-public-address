// This deployment's public host name (p4.mariozechner.at only): p4 admits loopback and the hosts contributed to
// Chord's `Http` registry, so the Caddy relay's requests (Host: p4.mariozechner.at) are refused without it.
import { contribute, defineFacet } from "@earendil-works/p4/v1";
import { Http } from "@earendil-works/p4/v1/server";

export default defineFacet((host) => {
	contribute(host, "public.host.p4", (self) => {
		self.contribute(Http, { hosts: ["p4.mariozechner.at"] });
	});
});
