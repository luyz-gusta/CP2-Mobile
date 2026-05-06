# CP2 Mobile

App em React Native (Expo) com autenticação no Firebase, CRUD de produtos no Realtime Database e leitura de códigos de barras pela câmera. Esta versão é a entrega do CP2 com as quatro melhorias propostas em sala já aplicadas.

## Stack

- React Native 0.81 + Expo SDK 54
- React Navigation 7 (native stack)
- Firebase Auth + Realtime Database
- expo-camera para leitura de códigos de barras

## Estrutura

```
src/
  components/        TextField, PrimaryButton, ProductCard
  firebase/          config, authService, productService
  hooks/             useProducts (encapsula o CRUD do Realtime Database)
  navigation/        AppNavigator (stack único)
  screens/           Login, Cadastro, EsqueciSenha, Home, BarcodeScanner
  theme/             paleta de cores, espaçamentos e tipografia
  utils/             currency (Intl.NumberFormat para BRL)
```

## Como rodar

```bash
npm install
cp .env.example .env
# preencha o .env com as chaves do seu projeto Firebase
npx expo start
```

As credenciais do Firebase ficam em variáveis de ambiente prefixadas com `EXPO_PUBLIC_` (lidas automaticamente pelo Expo SDK 54). O arquivo `.env` é ignorado pelo git. Use o `.env.example` como referência das chaves esperadas.

## Melhorias do CP2

| # | Melhoria | Onde está implementada |
|---|----------|------------------------|
| 1 | Formatação do preço em padrão brasileiro (BRL) | `src/utils/currency.js` (`formatBRLFromInput` via `Intl.NumberFormat`) e aplicação em `src/screens/HomeScreen.js` (`handlePriceChange` e `handleEdit`) |
| 2 | Teclado deixa de cobrir os campos em telas pequenas | `KeyboardAvoidingView` em todas as telas com formulário, com `behavior` ajustado por plataforma |
| 3 | Dados do produto preservados ao voltar do leitor | Envio dos campos atuais para o scanner em `HomeScreen.handleOpenScanner`, devolução com o código lido em `BarcodeScannerScreen.handleBarcodeScanned` e restauração no `useEffect` da Home |
| 4 | Rolagem corrigida em telas pequenas | Substituição de `ScrollView` por `FlatList` virtualizada na Home, com `ListHeaderComponent` para o formulário e `ListFooterComponent` para o botão de sair |

## Fluxo de navegação

- Login (entrada)
- Login → Cadastro / EsqueciSenha
- Login → Home (após autenticar, com `navigation.reset` para evitar voltar para o login)
- Home → BarcodeScanner → Home (com o código lido e o formulário preservado)
- Home → Sair (volta ao Login com `navigation.reset`)

## Autor

Entrega do CP2 da disciplina de Mobile, FIAP.
