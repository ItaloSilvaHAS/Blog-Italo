# Blog Acadêmico - Ítalo Silva dos Santos

## Visão Geral
Blog estático para documentação de pesquisas acadêmicas, criado com HTML, CSS e JavaScript puro. O objetivo é construir um portfólio de pesquisas científicas em preparação para o mestrado.

## Estrutura do Projeto
```
/
├── index.html          # Página inicial (Home)
├── perfil.html         # Página de perfil com bio e timeline
├── pesquisas.html      # Lista de todas as pesquisas
├── css/
│   └── style.css       # Estilos globais
├── js/
│   └── main.js         # JavaScript principal
└── pesquisas/
    ├── _template.html  # Template para novas pesquisas
    └── *.html          # Arquivos de pesquisas individuais
```

## Como Adicionar Novas Pesquisas

### Passo 1: Criar o arquivo da pesquisa
1. Copie o arquivo `pesquisas/_template.html`
2. Renomeie para algo descritivo (ex: `analise-redes-sociais.html`)
3. Preencha os campos marcados com [PREENCHER]
4. Escreva o conteúdo da sua pesquisa

### Passo 2: Adicionar na lista
1. Abra o arquivo `pesquisas.html`
2. Localize o comentário "ADICIONE NOVAS PESQUISAS AQUI"
3. Copie um card existente e modifique os dados
4. Mantenha as pesquisas mais recentes no topo

## Servidor de Desenvolvimento
O projeto usa um servidor HTTP Python simples na porta 5000.

Comando: `python -m http.server 5000 --bind 0.0.0.0`

## Tese de Mestrado
"O Paradoxo da Resposta Instantânea: Como a Comodidade Tecnológica Compromete o Processo de Aprendizagem e a Busca por Propósito"

## Preferências do Usuário
- Apenas HTML, CSS e JavaScript puro
- Sem frameworks ou bibliotecas externas
- Gerenciamento de conteúdo via código (sem CMS)
- Design acadêmico e profissional
