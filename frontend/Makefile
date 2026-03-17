COMPOSE_FILE ?= docker-compose.yml
SERVICE ?= web
DOCKER_COMPOSE := docker compose -f $(COMPOSE_FILE)

.RECIPEPREFIX := >

.PHONY: help build up down stop restart ps logs logs-f sh clean install test-unit test-e2e

help:
> @echo "Usage:"
> @echo "  make build      - コンテナをビルド"
> @echo "  make up         - コンテナをバックグラウンド起動"
> @echo "  make down       - コンテナ停止・削除"
> @echo "  make stop       - コンテナ停止のみ"
> @echo "  make restart    - 再起動"
> @echo "  make ps         - コンテナ状態表示"
> @echo "  make logs       - ログ表示"
> @echo "  make logs-f     - ログ追従表示"
> @echo "  make sh         - webコンテナにシェル接続"
> @echo "  make install    - npm install 実行"
> @echo "  make test-unit  - Vitest 実行"
> @echo "  make test-e2e   - Playwright 実行"
> @echo "  make clean      - down + volume削除"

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

install:
> $(DOCKER_COMPOSE) run --rm $(SERVICE) npm install

test-unit:
> $(DOCKER_COMPOSE) run --rm $(SERVICE) npm run test

test-e2e:
> $(DOCKER_COMPOSE) run --rm $(SERVICE) npx playwright test

clean:
> $(DOCKER_COMPOSE) down --volumes --remove-orphans