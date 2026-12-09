# Testes de API

Leia [a referência do ServeRest](docs/serverest.md) antes de criar ou alterar testes de API. Use somente o contrato oficial indicado nessa referência para definir rotas, autenticação, dados de entrada e respostas esperadas. Comente cada linha de código nova ou alterada em português.

## AI review
Follow docs/ai-assisted-testing.md. Preserve human review and distinguish proposed from executed tests.

### Revisão com OCR antes do push

Antes de cada `git push`, identifique os commits que serão enviados e rode `ocr review --from <base> --to <ref-local> --background-file docs/ai-assisted-testing.md`. Use a referência remota atualizada do destino como base. Para uma branch nova, use a referência da branch de origem. Repita a revisão para cada branch enviada.

Confira os apontamentos do OCR antes de fazer o push. Corrija os problemas confirmados e revise novamente se o código mudar. Se o OCR falhar ou a revisão ficar incompleta, informe o resultado antes de prosseguir. A decisão final continua com a revisão humana.
