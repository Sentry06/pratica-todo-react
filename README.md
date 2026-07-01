# Prática 4 – Todo App com React e Node.js

## Descrição

Este projeto consiste no desenvolvimento de uma aplicação Full Stack para gerenciamento de tarefas (To-Do List), utilizando uma arquitetura cliente-servidor.

O backend foi desenvolvido em **Node.js** com **Express**, responsável por disponibilizar uma API REST para gerenciamento das tarefas.

O frontend foi desenvolvido em **React**, consumindo essa API através de requisições HTTP e oferecendo uma interface moderna, responsiva e intuitiva para o usuário.

O projeto demonstra conceitos fundamentais de desenvolvimento Full Stack, componentização, consumo de APIs, gerenciamento de estado e boas práticas de organização de código.

---

# Tecnologias Utilizadas

## Backend

- Node.js
- Express
- CORS

## Frontend

- React
- Vite
- Bootstrap 5
- React Icons
- JavaScript

## Ferramentas

- Git
- GitHub
- Postman

---

# Funcionalidades Implementadas

## CRUD Completo

A aplicação permite realizar todas as operações de um sistema de gerenciamento de tarefas:

- Criar tarefas
- Listar tarefas
- Editar tarefas
- Excluir tarefas

---

## Dashboard

A aplicação apresenta indicadores em tempo real contendo:

- Total de tarefas
- Quantidade de tarefas pendentes
- Quantidade de tarefas concluídas

Os indicadores são atualizados automaticamente sempre que uma tarefa é criada, editada ou removida.

---

## Pesquisa

O usuário pode localizar tarefas rapidamente através de uma barra de pesquisa por título.

---

## Filtros

É possível visualizar apenas:

- Todas as tarefas
- Pendentes
- Concluídas

---

## Ordenação

As tarefas podem ser organizadas por diferentes critérios, facilitando a visualização das informações.

---

## Alteração de Status

Cada tarefa pode ser marcada como:

- Pendente
- Concluída

O status é atualizado dinamicamente na interface.

---

## Edição

As tarefas podem ser editadas diretamente pelo formulário principal.

Ao selecionar uma tarefa para edição:

- o formulário é preenchido automaticamente;
- o botão passa para modo de edição;
- é possível cancelar a edição a qualquer momento.

---

## Exclusão

As tarefas podem ser removidas individualmente.

---

## Interface Moderna

A interface foi desenvolvida utilizando Bootstrap 5 e React Icons, proporcionando:

- Layout responsivo
- Cards organizados
- Dashboard visual
- Ícones ilustrativos
- Melhor experiência de usuário (UX)

---

## Tema Escuro

Foi implementado um modo escuro (Dark Mode), permitindo alternar entre os temas claro e escuro através de um botão no cabeçalho da aplicação.

---

# Estrutura do Projeto

```
todo-app
│
├── backend
│   ├── server.js
│   ├── package.json
│   └── node_modules
│
├── frontend
│   ├── public
│   │   └── favicon.ico
│   │
│   ├── src
│   │   ├── components
│   │   │
│   │   ├── Dashboard.jsx
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   ├── FilterBar.jsx
│   │   └── SortBar.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
└── README.md
```

---

# Endpoints da API

## Listar tarefas

```
GET /api/tasks
```

---

## Buscar tarefa por ID

```
GET /api/tasks/:id
```

---

## Criar tarefa

```
POST /api/tasks
```

Body:

```json
{
  "title": "Estudar React"
}
```

---

## Atualizar tarefa

```
PUT /api/tasks/:id
```

Body:

```json
{
  "title": "Estudar React",
  "completed": true
}
```

---

## Excluir tarefa

```
DELETE /api/tasks/:id
```

---

# Conceitos Aplicados

Durante o desenvolvimento foram aplicados diversos conceitos estudados na disciplina:

- Componentização
- Props
- Hooks (useState e useEffect)
- Renderização Condicional
- Consumo de API REST
- Comunicação Cliente-Servidor
- Organização em Componentes
- Responsividade
- Design Centrado no Usuário
- CRUD
- Arquitetura Cliente-Servidor

---

# Como Executar

## Backend

Entrar na pasta:

```
cd backend
```

Instalar dependências:

```
npm install
```

Executar servidor:

```
npm run dev
```

Servidor:

```
http://localhost:3000
```

---

## Frontend

Entrar na pasta:

```
cd frontend
```

Instalar dependências:

```
npm install
```

Executar:

```
npm run dev
```

Aplicação:

```
http://localhost:5173
```

---

# Melhorias Implementadas

Além dos requisitos propostos em sala de aula, foram implementadas diversas melhorias:

- Interface totalmente remodelada;
- Dashboard com indicadores;
- Pesquisa dinâmica;
- Sistema de filtros;
- Ordenação de tarefas;
- Cards modernos;
- Ícones ilustrativos;
- Tema escuro;
- Favicon personalizado;
- Layout responsivo;
- Melhor organização dos componentes;
- Código modularizado;
- Melhor experiência do usuário.

---

# Melhorias Futuras

O projeto foi desenvolvido de forma a permitir futuras evoluções, como:

- Integração com MongoDB
- Cadastro de usuários
- Sistema de autenticação
- Categorias de tarefas
- Prioridades
- Datas limite
- Links úteis
- Upload de arquivos
- Persistência em banco de dados
- Deploy na nuvem

---

# Resultado

A aplicação demonstra a construção de um sistema Full Stack utilizando React no frontend e Node.js com Express no backend.

Além da implementação do CRUD completo, foram adicionadas diversas melhorias de interface e usabilidade, proporcionando uma aplicação moderna, organizada, responsiva e preparada para futuras evoluções, atendendo aos objetivos propostos pela disciplina de Desenvolvimento Full Stack.
