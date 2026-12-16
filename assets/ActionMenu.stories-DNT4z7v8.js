import{j as a}from"./jsx-runtime-u17CrQMm.js";import{A as i}from"./ActionMenu-C1gIhOxn.js";import{E as c,A as p}from"./icons-Bu-mBxjM.js";import"./Button-CdgXuAB5.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DGmnkSTz.js";import"./classNames-CN4lTu6a.js";import"./Popover-DolNIVHu.js";import"./SearchField-7MyBOxfD.js";import"./FieldHolderParts-BcMHbRsv.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./useMergedRef-Sq_-37Z2.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./InvalidMark-RZXAb6dB.js";import"./Icon-xjKScHUR.js";const W={title:"ActionMenu",component:i,tags:["autodocs"],parameters:{docs:{description:{component:`The "..." menu of a row's actions, with the small options button as its trigger. Record rows and grid table rows render it.`}}},args:{id:"Grid_Actions_7","aria-label":"Actions for Silverstripe",actions:[{id:"edit",label:"Edit",icon:a.jsx(c,{}),href:"/admin/pages/edit/show/7"},{id:"restore",label:"Restore to draft",onSelect:()=>{}},{id:"archive",label:"Archive",icon:a.jsx(p,{}),tone:"danger",onSelect:()=>{}}]}},t={},e={play:async({canvas:s,userEvent:n})=>{await n.click(s.getByRole("button",{name:"Actions for Silverstripe"}))}},o={args:{choices:{label:"Tabs",options:[{value:"Main",label:"Content"},{value:"Settings",label:"Settings"}],value:"Main",onChange:()=>{}}},play:e.play},r={args:{busy:!0},play:e.play},G=["Default","Open","OpenWithChoices","Busy"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Actions for Silverstripe'
    }));
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    choices: {
      label: 'Tabs',
      options: [{
        value: 'Main',
        label: 'Content'
      }, {
        value: 'Settings',
        label: 'Settings'
      }],
      value: 'Main',
      onChange: () => undefined
    }
  },
  play: Open.play
}`,...o.parameters?.docs?.source},description:{story:"Tabs as choices before the actions, the shown tab checked.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    busy: true
  },
  play: Open.play
}`,...r.parameters?.docs?.source}}};export{r as Busy,t as Default,e as Open,o as OpenWithChoices,G as __namedExportsOrder,W as default};
