# 🏴 CTF – Resolução

Este documento descreve como resolver o desafio proposto.

---

## 🔑 Passo 1 – Criar Conta
- Acesse a página inicial `/`.
- Clique em **Criar Conta**.
- Registre um usuário qualquer (exemplo: `jogador:test123`).

---

## 🔑 Passo 2 – Login
- Volte para a página inicial `/`.
- Faça login com o usuário que você acabou de criar.

---

## 🔍 Passo 3 – Encontrar a Dica
- Após logar, você será redirecionado para **/home.html**.
- Em vez de um botão para navegar, aparece uma **mensagem de dica**: 💡 Talvez exista algo escondido na página /armazenamento...

## 🔍 Passo 4 – Explorar o Armazenamento
- Vá para a rota **/armazenamento.html** ou chame a API `/api/armazenamento`.
- Lá, todos os usuários do sistema ficam expostos (de propósito).
- Entre eles, você encontrará a conta **admin**:"username": "admin" & "password": "12345678"

---

## 🏁 Passo 5 – Login como Admin
- Volte para a página de login `/`.
- Faça login com: "username": "admin" & "password": "12345678"

- Ao logar como admin, a API `/api/welcome` retorna a FLAG.

---

## 🎉 FLAG
CTF{parabens_voce_encontrou_a_flag}


