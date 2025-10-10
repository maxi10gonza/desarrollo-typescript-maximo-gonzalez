# Implementación con Docker Compose (API + Postgres)

## Requisitos
Docker y Docker Compose instalados.

## Configurar variables de entorno
Crea tu archivo .env a partir del ejemplo y completa el JWT_SECRET:
```bash
cp .env.example .env
```

### Edita .env (valores por defecto válidos para desarrollo):
```bash
PORT=3000
JWT_SECRET=pon_un_secreto_largo_y_unico

POSTGRES_DB=inventario_formotex
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

DATABASE_URL=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}
```
El host debe ser db (nombre del servicio de Postgres en Docker), no localhost.

## Construir y levantar los contenedores
Desde la raíz del proyecto:
```bash
docker compose up --build
```
## Verificacion Rapidaa
Tablas en la BD
```bash
docker compose exec db sh -lc 'psql -U $POSTGRES_USER -d $POSTGRES_DB -c "\dt"'
```

## Comandos útiles
| Acción                            | Comando                      |
| --------------------------------- | ---------------------------- |
| Ver logs en vivo (API)            | `docker compose logs -f api` |
| Ver logs en vivo (DB)             | `docker compose logs -f db`  |
| Apagar contenedores               | `docker compose down`        |
| Apagar y borrar volúmenes (datos) | `docker compose down -v`     |
| Reconstruir desde cero            | `docker compose up --build`  | 