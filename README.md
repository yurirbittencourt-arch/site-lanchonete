Link do site via vercel: https://site-lanchonete-kappa.vercel.app

# 🍔 Site da Lanchonete Sabor da Ilha

Projeto desenvolvido para a prática SAEP do curso Técnico em Informática para Internet (SENAI Florianópolis). O site foi criado para a **Lanchonete Sabor da Ilha**, de São José, com tema de histórias em quadrinhos e super-heróis, permitindo que os clientes vejam o cardápio no celular, calculem o valor do pedido e peçam orçamento para festas.

🔗 **Link do site no ar:** https://site-lanchonete-kappa.vercel.app

---

## 📌 O que o site tem

- **Topo e Menu:** Logo da lanchonete e links que levam direto para as seções (*Cardápio*, *Bonecos Brinde*, *Pedido* e *Festas*).
- **Cardápio:** Os 5 itens pedidos (X-Salada, X-Bacon, Batata frita, Refrigerante lata e Suco natural) com nome, descrição, preço e imagem.
- **Monte seu Pedido:** Calculadora onde o cliente escolhe a quantidade de cada item e vê o **Subtotal**, o **Desconto** e o **Total**.
  - **Regra do desconto:** Se o subtotal passar de **R$ 50,00** (`subtotal > 50`), ganha **10% de desconto**. Se der R$ 50,00 exatos ou menos, não tem desconto. Quando tudo está zerado, mostra `R$ 0,00` (sem erro de `NaN`).
- **Orçamento para Festas:** Formulário com nome, e-mail, data do evento e mensagem. Não deixa enviar se nome, e-mail ou data estiverem em branco, nem se o e-mail estiver inválido.
- **Rodapé:** Endereço da lanchonete, horário de funcionamento e créditos das imagens.
- **Responsivo (Celular):** Funciona em tela de celular (`375px`) sem precisar rolar para os lados.

---

## 💻 Como abrir o site

**Pelo navegador (online):**
Só clicar no link: https://site-lanchonete-kappa.vercel.app

**No computador (local):**
1. Baixar ou clonar a pasta `site-lanchonete`.
2. Abrir a pasta no **VS Code**.
3. Abrir o arquivo `index.html` com o **Live Server** (ou rodar `npm install` e `npm run dev` no terminal, caso use Vite, e abrir o link `localhost` que aparecer).

---

## 🧮 Como funciona o cálculo do pedido

1. O código pega a quantidade de cada item multiplicada pelo preço e soma tudo para achar o **Subtotal** (se algum campo estiver vazio, ele considera `0` para não dar `NaN`).
2. Depois verifica: `if (subtotal > 50)`.
   - Exemplo: 2 X-Salada + 2 Refrigerantes + 1 Batata = **R$ 60,00** -> passa de 50, então aplica 10% (`R$ 6,00`) e o total fica **R$ 54,00**.
   - Exemplo: 2 X-Bacon + 1 Refrigerante = **R$ 50,00** -> não é maior que 50, então o desconto é **R$ 0,00** e o total fica **R$ 50,00**.
3. Por fim, faz `total = subtotal - desconto` e mostra os valores formatados em Real.

---

## 🤖 IAs usadas e 3 prompts principais

### Ferramentas de IA utilizadas
- **Figma Make:** Para montar o layout visual do site no estilo quadrinhos e gerar a base das seções.
- **Google Gemini:** Para ajudar a ajustar a lógica do cálculo do desconto, a validação do formulário e escrever este README.

### Os 3 prompts mais importantes

1. **Para criar o layout e as seções do site:**
   > "Crie um site de uma página para a Lanchonete Sabor da Ilha de São José com tema de super-heróis e quadrinhos (azul escuro, amarelo e vermelho). Coloque menu no topo, cardápio com X-Salada (R$ 18), X-Bacon (R$ 22), Batata frita (R$ 12), Refrigerante lata (R$ 6) e Suco natural (R$ 8), uma área para montar pedido, formulário de orçamento para festas e rodapé. Tem que funcionar bem no celular em 375px sem barra de rolagem horizontal."

2. **Para acertar a regra dos 10% de desconto e evitar NaN:**
   > "Faça a calculadora da seção Monte seu pedido somar os itens escolhidos e mostrar subtotal, desconto e total em R$. Aplique 10% de desconto apenas se o subtotal for maior que R$ 50,00 (se der exatamente R$ 50,00 o desconto deve ser R$ 0,00). Se os campos estiverem vazios ou zerados, mostre R$ 0,00 e nunca NaN."

3. **Para bloquear o formulário vazio e validar o e-mail:**
   > "Valide o formulário de orçamento para festas para não deixar enviar se nome, e-mail ou data do evento estiverem vazios, e verifique se o e-mail digitado tem formato válido antes de confirmar o envio."

---

## 🖼️ Créditos das imagens

- Imagens e ilustrações geradas por IA (Figma Make e também imagens da internet) e ícones de bibliotecas gratuitas (Lucide Icons) para uso educacional na atividade do SENAI.
