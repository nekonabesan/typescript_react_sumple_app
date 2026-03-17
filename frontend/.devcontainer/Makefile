COMPOSE_FILE ?= docker-compose.yml
SERVICE ?= dev
API_SERVICE ?= api
DOCKER_COMPOSE := docker compose -f $(COMPOSE_FILE)

.RECIPEPREFIX := >

.PHONY: help build up down stop restart ps logs logs-f logs-api sh sh-api clean post-create

help:
> @echo "Usage:"
> @echo "  make build       - Dev Container用イメージをビルド"
> @echo "  make up          - dev/api サービスを起動"
> @echo "  make down        - サービス停止・削除"
> @echo "  make stop        - サービス停止のみ"
> @echo "  make restart     - サービス再起動"
> @echo "  make ps          - サービス状態表示"
> @echo "  make logs        - dev ログ表示"
> @echo "  make logs-f      - dev ログ追従"
> @echo "  make logs-api    - api ログ追従"
> @echo "  make sh          - dev コンテナにシェル接続"
> @echo "  make sh-api      - api コンテナにシェル接続"
> @echo "  make post-create - frontend依存とPlaywrightブラウザを導入"
> @echo "  make clean       - down + volume削除"

build:
> $(DOCKER_COMPOSE) build

up:
> $(DOCKER_COMPOSE) up -d --build $(SERVICE) $(API_SERVICE)

down:
> $(DOCKER_COMPOSE) down

stop:
> $(DOCKER_COMPOSE) stop

restart:
> $(DOCKER_COMPOSE) restart $(SERVICE) $(API_SERVICE)

ps:
> $(DOCKER_COMPOSE) ps

logs:
> $(DOCKER_COMPOSE) logs $(SERVICE)

logs-f:
> $(DOCKER_COMPOSE) logs -f $(SERVICE)

logs-api:
> $(DOCKER_COMPOSE) logs -f $(API_SERVICE)

sh:
> $(DOCKER_COMPOSE) exec $(SERVICE) /bin/sh

sh-api:
> $(DOCKER_COMPOSE) exec $(API_SERVICE) /bin/sh

post-create:
> $(DOCKER_COMPOSE) exec $(SERVICE) sh -lc "cd /workspaces/typescript_react_sumple_app/frontend && npm install && npx playwright install --with-deps"

clean:
> $(DOCKER_COMPOSE) down --volumes --remove-orphans