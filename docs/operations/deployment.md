# Deployment

[Documentation index](../README.md) - [CI/CD](ci-cd.md) - [Configuration](../reference/configuration.md)

Two targets are documented: a VPS running Bun under systemd, and Vercel running the Bun runtime in beta. The application code is the same; only the frontend adapter and the API entry point change.

No deployment method is imposed. The section below defines a small contract that any reverse proxy can satisfy, then gives Caddy as the default example and other proxies as alternatives.

## Deployment contract

| Rule | Detail |
|---|---|
| Fixed local ports | API on `127.0.0.1:3000`, web on `127.0.0.1:4173` |
| No proxy knowledge in the app | No service mentions a public hostname, proxy name or dedicated Docker network |
| Proxy responsibilities | TLS, public domain, forwarded headers, and optional stripping of the `/api` prefix |
| API base URL | `PUBLIC_API_URL` is static and set at build time; see below |
| Cross-origin calls | Allowed through the CORS plugin in `app.ts`; needed on Vercel |

`PUBLIC_API_URL` has three documented values:

| Target | Value | Reason |
|---|---|---|
| Local development | `http://localhost:3000` | Browser reaches the API directly |
| VPS same-origin | `/api` | The proxy forwards `/api/*` to the API |
| Vercel | Public URL of the API project | API and web live on different origins |

Because the variable is static, changing it requires rebuilding the frontend.

## Environment variables

| Variable | Where | Role |
|---|---|---|
| `DATABASE_URL` | `apps/api/.env` on VPS, project environment on Vercel | PostgreSQL connection |
| `PUBLIC_API_URL` | Web build | Base URL used by the Eden client |
| `DEPLOY_TARGET` | Web build | `vercel` selects `adapter-vercel`, otherwise `adapter-bun` |
| `PORT` | Web service on VPS | Bun adapter port, 4173 to avoid the API's 3000 |
| `DOMAIN` | Caddy example | Public hostname |
| `API_UPSTREAM`, `WEB_UPSTREAM` | Caddy example | Backend addresses, with local defaults |

## VPS

Prerequisites: Bun 1.4 or newer, Docker, an optional reverse proxy, a system user named `rankedbolt`, and the repository cloned into `/srv/rankedbolt`.

```bash
cd /srv/rankedbolt
cp .env.example apps/api/.env
# edit apps/api/.env and set DATABASE_URL
bun install
bun run db:up
bun run db:generate
PUBLIC_API_URL=/api bun run --filter @rankedbolt/web build
bun run --filter @rankedbolt/api build
```

Copy `deploy/rankedbolt-api.service` and `deploy/rankedbolt-web.service` into `/etc/systemd/system/`, adjust the Bun path if it is not `/usr/local/bin/bun`, then:

```bash
systemctl daemon-reload
systemctl enable --now rankedbolt-api rankedbolt-web
```

The units contain no proxy-specific settings, so the proxy can be replaced without touching them. The local PostgreSQL container is published on port 5433 because 5432 was occupied during development; adapt the compose file and the connection string if needed.

## Caddy as the default example

`deploy/Caddyfile` is provided as the default, not as a requirement. It strips `/api` before forwarding to the API and sends everything else to the web service.

```caddyfile
{$DOMAIN:localhost} {
	encode zstd gzip

	handle /api/* {
		uri strip_prefix /api
		reverse_proxy {$API_UPSTREAM:127.0.0.1:3000}
	}

	handle {
		reverse_proxy {$WEB_UPSTREAM:127.0.0.1:4173}
	}
}
```

The three placeholders have working defaults, so the file can be copied as-is for a local test. Copy `deploy/caddy.env.example` to `/etc/caddy/caddy.env`, set the real domain, and expose the variables to Caddy with a systemd drop-in:

```bash
sudo mkdir -p /etc/systemd/system/caddy.service.d
sudo tee /etc/systemd/system/caddy.service.d/override.conf <<'EOF'
[Service]
EnvironmentFile=/etc/caddy/caddy.env
EOF
sudo systemctl daemon-reload
sudo systemctl restart caddy
```

Verify with:

```bash
curl https://<domain>/api/health
# {"status":"ok"}
```

> **Note** - Caddy terminates TLS. The services behind it keep listening on loopback only and never handle public certificates.

## Alternatives

Any proxy that follows the contract above works. No application file needs to change; only the `PUBLIC_API_URL` build value and the proxy configuration differ.

### Nginx

```nginx
server {
    listen 443 ssl http2;
    server_name example.com;

    ssl_certificate     /etc/ssl/certs/example.com.pem;
    ssl_certificate_key /etc/ssl/private/example.com.key;

    location /api/ {
        proxy_pass http://127.0.0.1:3000/;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        proxy_pass http://127.0.0.1:4173;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Traefik

```yaml
http:
  routers:
    web:
      rule: "Host(`example.com`) && !PathPrefix(`/api`)"
      service: web
      entryPoints: [websecure]
      tls: {}
    api:
      rule: "Host(`example.com`) && PathPrefix(`/api`)"
      service: api
      entryPoints: [websecure]
      tls: {}
      middlewares: [strip-api]
  middlewares:
    strip-api:
      stripPrefix:
        prefixes: [/api]
  services:
    web:
      loadBalancer:
        servers: [{ url: "http://127.0.0.1:4173" }]
    api:
      loadBalancer:
        servers: [{ url: "http://127.0.0.1:3000" }]
```

> **Note** - If Traefik runs in a container, `127.0.0.1` refers to the container itself. Use the host gateway address instead, for example `host.docker.internal:4173`.

### HAProxy

```haproxy
frontend public
    bind *:443 ssl crt /etc/haproxy/certs/example.com.pem
    acl api path_beg /api
    http-request replace-path /api(.*) \1 if api
    use_backend api if api
    default_backend web

backend api
    server api 127.0.0.1:3000 check

backend web
    server web 127.0.0.1:4173 check
```

### Without a local reverse proxy

Cloudflare Tunnel or Tailscale can expose the two loopback services without running a local proxy. The contract is unchanged: the public edge forwards to the same ports, and `PUBLIC_API_URL` must match the resulting URL rather than `/api`.

## Vercel

The Bun runtime is in beta on Vercel: both `vercel.json` files set `bunVersion: "1.4.x"`. The API is detected through `src/app.ts`; `app.listen()` remains reserved for local and VPS use via `src/main.ts`.

1. Create a managed PostgreSQL database with a pooler, such as Prisma Postgres, Neon or Supabase. The local Compose database is not available on Vercel.
2. Create two Vercel projects from the same repository:
   - API: Root Directory `apps/api`, Elysia preset, the provided `vercel.json`.
   - Web: Root Directory `apps/web`, SvelteKit preset, the provided `vercel.json` with `DEPLOY_TARGET=vercel` and `runtime: 'bun1.x'`.
3. Set the environment variables:
   - API project: `DATABASE_URL` using the pooled URL.
   - Web project: `PUBLIC_API_URL` set to the public URL of the API project. Related Projects can inject it automatically.
4. Deploy the API first, then the web app. The API build runs `prisma generate` because the generated client is gitignored.

On Vercel, browser calls to the API are cross-origin, so the `@elysia/cors` plugin in `app.ts` is required. On a VPS with the Caddy example, the call is same-origin under `/api`.

## Verification

```bash
bun run check
bun run test
bun run build
DEPLOY_TARGET=vercel bun run --filter @rankedbolt/web build
```

For a VPS, confirm both services and the proxy:

```bash
systemctl status rankedbolt-api rankedbolt-web
curl http://127.0.0.1:3000/health
curl http://127.0.0.1:4173
curl https://<domain>/api/health
```
