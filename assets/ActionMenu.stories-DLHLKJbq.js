import{j as e}from"./jsx-runtime-u17CrQMm.js";import{A as i}from"./ActionMenu-D3cBAU86.js";import{E as n,A as p}from"./icons-C4GFF_io.js";import"./Button-BinR433a.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CEAqKKiq.js";import"./classNames-CN4lTu6a.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./SearchField-RvR-AcGZ.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./useMergedRef-CNYubuiX.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./Icon-Biz6ZUIZ.js";const G={title:"ActionMenu",component:i,tags:["autodocs"],parameters:{docs:{description:{component:`The "..." menu of a row's actions, with the small options button as its trigger. Record rows and grid table rows render it.`}}},args:{id:"Grid_Actions_7","aria-label":"Actions for Silverstripe",actions:[{id:"edit",label:"Edit",icon:e.jsx(n,{}),href:"/admin/pages/edit/show/7"},{id:"restore",label:"Restore to draft",onSelect:()=>{}},{id:"archive",label:"Archive",icon:e.jsx(p,{}),tone:"danger",onSelect:()=>{}}]}},o={},r={play:async({canvas:a,userEvent:s})=>{await s.click(a.getByRole("button",{name:"Actions for Silverstripe"}))}},t={args:{busy:!0},play:r.play},T=["Default","Open","Busy"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};export{t as Busy,o as Default,r as Open,T as __namedExportsOrder,G as default};
