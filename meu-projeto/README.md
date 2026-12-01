CRIAR O PROJETO:
npx @angular/cli@21 new meu-projeto

cd meu-projeto

code .

--------------
DEPOIS DE CRIAR O PROJETO:

git add .

git commit -m "base do projeto."

git branch

git push -u origin 6-angular-api

--------------
INSTALAR NO PROJETO:

npm i -D json-server

-------------
NO ARQUIVO PACKAGE.JSON:
"api": "json-server db.json --port 3001"

------------
COMANDOS ANGULAR:
npx ng g c components/cabecalho
npx ng g c components/rodape
npx ng g c pages/home
npx ng g c pages/clientes
npx ng g c pages/cadastar

npx ng g s services/cliente --type=service
npx ng g interface models/cliente

EXECUTAR O PROJETO:
npm run api
npm run start