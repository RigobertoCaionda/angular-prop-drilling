# 🔄 Angular – Demonstração de Prop Drilling

Este projeto tem como objetivo **ilustrar o problema do Prop Drilling** em aplicações Angular.  
O exemplo mostra como o compartilhamento de estado através de múltiplos componentes pode se tornar **confuso e difícil de manter** quando dependemos apenas de `@Input()` e `@Output()`.

---

## 🚨 O que é Prop Drilling?
Prop Drilling é quando um dado precisa ser passado de um componente "pai" até um componente "neto" (ou ainda mais profundo), **atravessando vários níveis de componentes intermediários** que não utilizam diretamente esse dado, mas são obrigados a repassá-lo.

Isso cria:
- 🔧 **Código verboso** (muitos `@Input` e `@Output` desnecessários)
- 🔍 **Dificuldade de manutenção** (pequenas mudanças exigem alterações em vários componentes)
- 🧩 **Acoplamento excessivo** (componentes perdem a independência)

---

## 🛠 Tecnologias
- [Angular](https://angular.io/)
- Comunicação com `@Input()` e `@Output()`
