# Web estática com Docker Compose + Apache (httpd)

Projeto do desafio: servidor **Apache** em container, com página **HTML/CSS/JS** servida por volume.

## Pré-requisitos

- [Docker](https://docs.docker.com/get-docker/) e Docker Compose v2

## Como executar

Na pasta do projeto:

```bash
docker compose up -d
```

Abra no navegador: **http://localhost:8080**

Para parar:

```bash
docker compose down
```

## Estrutura

| Caminho | Descrição |
|--------|-----------|
| `docker-compose.yml` | Serviço `httpd`, porta **8080**, volume `./app` → `/usr/local/apache2/htdocs` |
| `app/` | Site (HTML, CSS, JS) |

## Publicar no GitHub

1. Crie um repositório vazio no GitHub.
2. Na pasta do projeto:

```bash
git init
git add .
git commit -m "feat: Apache httpd com Docker Compose e app estática"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
git push -u origin main
```

Substitua `SEU_USUARIO` e `SEU_REPO` pelos seus dados.

## Licença

Uso educacional / portfólio.
# docker-componets
# docker-componets
