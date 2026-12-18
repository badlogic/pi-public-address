# Public address

A [Pi Roam](https://pi.dev) plugin: the host names this Pi answers on besides localhost.

Pi's HTTP server refuses every request whose `Host` header is neither a loopback name nor a host name a plugin
contributes (a guard against DNS rebinding). A Pi behind a reverse proxy or tunnel (Caddy, nginx, Cloudflare Tunnel)
receives `Host: p4.example.com` and needs that name allowed. This plugin seeds one thing at Pi, **Public address**,
whose Settings list the allowed host names; the owner (Admin of Pi) adds and removes them, agents can't. A change
applies from the next request on. The host name the page is open on can't be removed from that page, so it never cuts
itself off.

It is not tied to any proxy: it only says which names Pi answers on. TLS, DNS and the forwarding are the proxy's.

## Install

```sh
git clone https://github.com/badlogic/pi-public-address.git
pi-roam plugin install /path/to/pi-public-address
```

Then open **Public address** at Pi and add the host name, from `http://localhost:<port>` or an address already allowed.

## Develop

Edit, then apply (`pi-roam apply`, or Apply on the Plugins page): a folder source is watched.
