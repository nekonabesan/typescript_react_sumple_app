COMPOSE_FILE ?= docker-compose.yml
SERVICE ?= api
DOCKER_COMPOSE := docker compose -f $(COMPOSE_FILE)
TEST ?= tests

# Tabの代わりに ">" をレシピプレフィックスとして使う
.RECIPEPREFIX := >

.PHONY: help build up down stop restart ps logs logs-f sh test clean

help:
> @echo "Usage:"
> @echo "  make build    - コンテナをビルド"
> @echo "  make up       - コンテナをバックグラウンド起動"
> @echo "  make down     - コンテナ停止・削除"
> @echo "  make stop     - コンテナ停止のみ"
> @echo "  make restart  - 再起動"
> @echo "  make ps       - コンテナ状態表示"
> @echo "  make logs     - ログ表示"
> @echo "  make logs-f   - ログ追従表示"
> @echo "  make sh       - apiコンテナにシェル接続"
> @echo "  make test     - pytest実行 (例: make test TEST='tests/api/test_x.py tests/services/test_y.py')"
> @echo "  make clean    - down + volume削除"

build:
> $(DOCKER_COMPOSE) build

up:
> $(DOCKER_COMPOSE) up -d --build

down:
> $(DOCKER_COMPOSE) down

stop:
> $(DOCKER_COMPOSE) stop

restart:
> $(DOCKER_COMPOSE) restart

ps:
> $(DOCKER_COMPOSE) ps

logs:
> $(DOCKER_COMPOSE) logs $(SERVICE)

logs-f:
> $(DOCKER_COMPOSE) logs -f $(SERVICE)

sh:
> $(DOCKER_COMPOSE) exec $(SERVICE) /bin/sh

test:
> $(DOCKER_COMPOSE) run --rm -e PYTHONPATH=/app $(SERVICE) pytest -q $(TEST)

clean:
> $(DOCKER_COMPOSE) down --volumes --remove-orphans