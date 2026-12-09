import{A as s}from"./ActionMenu-DiVAyEfW.js";import"./jsx-runtime-u17CrQMm.js";import"./Button-DHgBO9qn.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-dDnTHWTD.js";import"./classNames-CN4lTu6a.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./SearchField-BdDCoEBa.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./i18n-gcXbswCU.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";const _={title:"ActionMenu",component:s,tags:["autodocs"],parameters:{docs:{description:{component:`The "..." menu of a row's actions, with the small options button as its trigger. Record rows and grid table rows render it.`}}},args:{id:"Grid_Actions_7","aria-label":"Actions for Silverstripe",actions:[{id:"view",label:"View",href:"/admin/pages/edit/show/7"},{id:"restore",label:"Restore to draft",onSelect:()=>{}},{id:"archive",label:"Archive",tone:"danger",onSelect:()=>{}}]}},e={},r={play:async({canvas:o,userEvent:a})=>{await a.click(o.getByRole("button",{name:"Actions for Silverstripe"}))}},t={args:{busy:!0},play:r.play},E=["Default","Open","Busy"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Actions for Silverstripe'
    }));
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    busy: true
  },
  play: Open.play
}`,...t.parameters?.docs?.source}}};export{t as Busy,e as Default,r as Open,E as __namedExportsOrder,_ as default};
