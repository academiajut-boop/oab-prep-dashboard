# 🎓 OAB Prep Dashboard

Um dashboard moderno e completo para preparação para o exame da OAB (Ordem dos Advogados do Brasil).

## ✨ Características

### 📊 Dashboard Principal
- **Estatísticas em tempo real**: matérias estudadas, horas de estudo, taxa de acerto, questões resolvidas
- **Motivational Banner**: citações inspiradoras e contagem regressiva para o exame
- **Seção "Hoje"**: resumo diário de metas e progresso
- **Materiais em Foco**: rastreamento de progresso por disciplina
- **Sistema de Gamificação**: níveis, XP e streak de dias consecutivos
- **Fila de Revisão**: priorização automática de tópicos para revisar

### ⏱️ Cronômetro Pomodoro
- Seleção de matéria e duração
- Display em tempo real com formatação MM:SS:HH
- Controles de play, pausa e reset
- Atalhos de teclado (espaço para play/pausa, ESC para pausa)
- Histórico automático de sessões

### 📚 Página de Estudo
- Histórico de sessões com timestamps
- Informações de duração e questões resolvidas
- Status visual com códigos de cores

### 📅 Cronograma
- Gráfico interativo com Chart.js
- Visualização semanal de horas estudadas
- Indicação de metas vs. realidade

### 📈 Progresso
- Gráfico de linha com evolução de taxa de acerto
- Visualização dos últimos 7 dias
- Pontos interativos com hover

### ⚙️ Configurações
- Gerenciamento de perfil (nome, email)
- Data personalizável do exame
- Salvar/resetar dados com localStorage
- Sincronização automática de countdown

## 🎨 Design

### Paleta de Cores
- **Ouro** (#C9A96E): Cor primária, destaque
- **Rosa** (#F2C4CE): Cor secundária, urgência
- **Céu** (#C5DCF0): Informação, calmaria
- **Lilás** (#D4C5E8): Estude, criatividade
- **Sage** (#C8DDD0): Sucesso, completude
- **Tinta** (#1A1A2E): Texto principal

### Tipografia
- **Playfair Display**: Títulos e display
- **DM Sans**: Corpo de texto
- **DM Mono**: Dados técnicos (timer, monoespacados)

### Layout
- Sidebar fixa com navegação
- Main content com topbar sticky
- Responsivo para mobile
- Animações suaves (fade in, hover, transições)

## 🚀 Como Usar

### 1. Clone ou Abra os Arquivos
```bash
git clone https://github.com/seu-usuario/oab-prep-dashboard.git
cd oab-prep-dashboard
```

### 2. Abra em um Navegador
```bash
# Simplesmente abra o index.html
open index.html
# ou
xdg-open index.html  # Linux
start index.html     # Windows
```

### 3. Inicie um Servidor Local (Recomendado)
```bash
# Com Python 3
python -m http.server 8000

# Com Python 2
python -m SimpleHTTPServer 8000

# Com Node.js
npx http-server
```

Acesse `http://localhost:8000`

## 📁 Estrutura de Arquivos

```
├── index.html          # Estrutura HTML
├── styles.css          # Estilos CSS (completo e responsivo)
├── script.js           # Lógica JavaScript (timer, navegação, gráficos)
├── README.md           # Este arquivo
└── package.json        # (Opcional) Dependências npm
```

## 🛠️ Funcionalidades Técnicas

### State Management
```javascript
const state = {
  currentPage: 'dashboard',
  timerRunning: false,
  timerSeconds: 0,
  examDate: new Date('2026-11-15'),
  userData: { ... }
}
```

### Persistência de Dados
- **localStorage**: Salva user data e exam date
- **Sessão**: Timer e página atual

### Gráficos
- **Chart.js 4.4.0**: Gráficos de barras e linhas
- Temas customizados com cores do design

### Responsividade
- Breakpoints: 768px (tablet), 480px (mobile)
- Sidebar colapsável em mobile
- Grid layouts adaptativos

## ⌨️ Atalhos de Teclado

| Tecla | Ação |
|-------|------|
| `Espaço` | Play/Pausa no Timer |
| `ESC` | Pausa o Timer |

## 🔄 Funcionalidades de Dados

### Salvar Configurações
```javascript
// Automaticamente salvo em localStorage
localStorage.setItem('oabPrepData', JSON.stringify(userData));
```

### Resetar Dados
```javascript
// Limpa localStorage e volta ao padrão
localStorage.clear();
```

## 🎯 Próximas Melhorias Sugeridas

- [ ] Backend com autenticação (Firebase ou Node.js)
- [ ] Banco de dados de questões OAB
- [ ] Integração com calendário (Google Calendar)
- [ ] Relatórios PDF exportáveis
- [ ] Sistema de metas e lembretes
- [ ] Dark mode
- [ ] Modo offline com Service Worker
- [ ] App mobile (React Native ou Flutter)
- [ ] Gamificação avançada (achievements, badges)
- [ ] Comunidade e rankings

## 📱 Compatibilidade

- ✅ Chrome/Edge (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Mobile browsers
- ⚠️ IE11 (não suportado)

## 📄 Licença

MIT License - Libre para uso pessoal e comercial.

## 👨‍💻 Autor

Criado com ❤️ para estudantes de Direito

---

**Boa sorte na sua preparação para a OAB! 🎓⚖️**
