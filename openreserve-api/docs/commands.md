# Prisma

npx prisma generate
npx prisma db push
npx prisma migrate dev
npx prisma studio
npx prisma db pull


# Typescript

npm run build
npm run dev

# Git

git checkout -b feature/...
git merge feature/...
git branch -d feature/...

# Docker

docker-compose up
docker-compose down
docker-compose down -v <!-- Para eliminar todos los volúmenes -->
docker volume ls
docker volume rm openreserve_postgres_data
docker compose exec api sh <!-- Para entrar en el contenedor -->