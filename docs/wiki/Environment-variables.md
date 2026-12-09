# Environment variables

Put these in `.env` next to `compose.yaml`. Every variable in `.env` reaches the app. On/off settings are written `true` or `false`.

| Variable | Default | What it does |
|---|---|---|
| `APP_IMAGE` | `ghcr.io/__owner__/__app__:latest` | The image to run. Pin a release (`…:1.2.3`) to choose when you upgrade. |
| `APP_BIND_ADDRESS` | `127.0.0.1` | Where the port is published. `0.0.0.0` reaches it from other devices; turn sign-in on first. |
| `APP_PORT` | `3000` | The port on this machine. |
| `TZ` | `Etc/UTC` | Time zone, for times in logs and schedules. |
| `APP_SECRET_KEY` | empty | Encrypts every API key, secret and token the app stores. Generate one with `openssl rand -hex 32` and keep it here, **outside the data volume**, so a copy of the data alone cannot read the secrets. Empty: a random key is made on first start and kept in the data volume. Never in the env export, a backup or a log. |
| `TRUST_PROXY` | `false` | `true` behind a reverse proxy, so each visitor's own address is used for rate limits and blocking. |
