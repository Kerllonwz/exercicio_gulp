# 🚀 Gulp - Automatização de Tarefas

## Descrição

Projeto que demonstra o uso de **Gulp** para automatizar tarefas comuns de desenvolvimento:
- ✅ Compilação de SASS para CSS
- ✅ Compressão de imagens
- ✅ Minificação de JavaScript

## 📁 Estrutura do Projeto

```
15_Automatize_tarefas_com_Gulp/
├── index.html              # Arquivo principal HTML
├── gulpfile.js             # Configuração do Gulp
├── package.json            # Dependências do projeto
├── scss/
│   └── styles.scss         # Estilos em SASS
├── js/
│   └── scripts.js          # JavaScript original
├── images/                 # Imagens originais (não comprimidas)
│   ├── bird-*.jpg
│   ├── birds-*.jpg
│   ├── butterfly-*.jpg
│   ├── hands-*.png
│   ├── lilies-*.jpg
│   └── street-*.jpg
└── dist/                   # Pasta de saída (gerada pelo Gulp)
    ├── css/
    │   └── styles.css      # CSS compilado e minificado
    ├── js/
    │   └── scripts.min.js  # JavaScript minificado
    └── images/             # Imagens comprimidas
```

## 🛠️ Tarefas Gulp

### 1. **Compilar SASS**
```bash
gulp sass
```
Compila `scss/styles.scss` e gera CSS minificado em `dist/css/styles.css`

### 2. **Comprimir Imagens**
```bash
gulp images
```
Otimiza e comprime imagens em `dist/images/`

### 3. **Minificar JavaScript**
```bash
gulp js
```
Minifica `js/scripts.js` e gera `dist/js/scripts.min.js`

### 4. **Build Completo**
```bash
gulp build
```
Executa todas as tarefas uma única vez

### 5. **Watch (Modo Desenvolvimento)**
```bash
gulp
```
Monitora mudanças e executa tarefas automaticamente

## 📦 Instalação

### 1. Instalar Node.js
Baixe em: https://nodejs.org/

### 2. Instalar Gulp Globalmente (opcional)
```bash
npm install -g gulp-cli
```

### 3. Instalar Dependências
Na pasta do projeto:
```bash
npm install
```

## 🚀 Como Usar

### Desenvolvimento (com watch)
```bash
npm start
```

### Build de Produção
```bash
npm run build
```

### Tarefas Individuais
```bash
gulp sass        # Apenas SASS
gulp images      # Apenas imagens
gulp js          # Apenas JavaScript
```

## 📊 Tecnologias Utilizadas

- **Gulp 4** - Task runner
- **SASS** - Pré-processador CSS
- **Imagemin** - Compressão de imagens
- **Uglify** - Minificação de JavaScript
- **Node.js** - Ambiente de execução

## ✨ Recursos Implementados

### SASS
- Variáveis de cores e espaçamento
- Nesting para melhor organização
- Animações CSS
- Media queries responsivas

### Imagens
- Compressão JPEG (qualidade: 75%)
- Otimização PNG
- Otimização SVG

### JavaScript
- Minificação de código
- Funções úteis para validação
- Console logging para debug

## 🎯 Requisitos Atendidos

- [x] Compilação de SASS
- [x] Compressão de imagens
- [x] Minificação de JavaScript
- [x] Arquivo Gulpfile.js configurado
- [x] Package.json com dependências
- [x] Branch exercicio_gulp criada
- [x] Código armazenado no repositório

## 📝 Estrutura do Gulpfile

O `gulpfile.js` contém:
1. **compileSass()** - Compila SASS com compressão
2. **compressImages()** - Otimiza imagens
3. **minifyJs()** - Minifica JavaScript
4. **watch()** - Monitora mudanças
5. **build()** - Executa todas as tarefas

## 🔄 Workflow Recomendado

```bash
# 1. Clonar/Navegar para o projeto
cd 15_Automatize_tarefas_com_Gulp

# 2. Instalar dependências
npm install

# 3. Iniciar desenvolvimento
npm start

# 4. Fazer mudanças nos arquivos...
# Gulp vai compilar automaticamente

# 5. Build final
npm run build
```

---

**Desenvolvido como exercício do Módulo 15 - Gulp - EBAC**
