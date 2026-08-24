# Como subir no GitHub

## Recomendação

Crie um repositório **privado** primeiro para validar o desafio. Depois, para cada candidato, você pode criar uma cópia privada ou conceder acesso temporário.

Nunca envie ao candidato o arquivo `GABARITO_AVALIADOR.md`.

## Pela interface do GitHub

1. Entre no GitHub e clique em **New repository**.
2. Nome sugerido: `supersign-desafio-junior`.
3. Marque como **Private**.
4. Não crie README, `.gitignore` ou licença, pois estes arquivos já existem no projeto.
5. Após criar, siga os comandos que o próprio GitHub mostrará para um repositório existente.

## Pelo terminal

Dentro da pasta do projeto destinada ao candidato:

```bash
git init
git add .
git commit -m "chore: estrutura inicial do desafio técnico"
git branch -M main
git remote add origin URL_DO_REPOSITORIO
git push -u origin main
```

## Organização recomendada

- Repositório do candidato: use o pacote `supersign-desafio-junior-candidato.zip`.
- Material interno: mantenha `GABARITO_AVALIADOR.md` e `ROTEIRO_AVALIACAO.md` apenas com a equipe avaliadora.
