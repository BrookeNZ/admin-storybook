import{j as a}from"./jsx-runtime-u17CrQMm.js";import{A as i}from"./ActionMenu-kTu4kvO7.js";import{E as c,A as p}from"./icons-97YzuFHW.js";import"./Button-C179wVUc.js";import"./iframe-C8qGOQkb.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DpSjd_9g.js";import"./classNames-CN4lTu6a.js";import"./Popover-ChjoXklM.js";import"./SearchField-CzAeXezt.js";import"./FieldHolderParts-CfmF0tuF.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./useMergedRef-BLjy9K40.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./InvalidMark-9t_I6EaQ.js";import"./Icon-bMO0nthz.js";const W={title:"ActionMenu",component:i,tags:["autodocs"],parameters:{docs:{description:{component:`The "..." menu of a row's actions, with the small options button as its trigger. Record rows and grid table rows render it.`}}},args:{id:"Grid_Actions_7","aria-label":"Actions for Silverstripe",actions:[{id:"edit",label:"Edit",icon:a.jsx(c,{}),href:"/admin/pages/edit/show/7"},{id:"restore",label:"Restore to draft",onSelect:()=>{}},{id:"archive",label:"Archive",icon:a.jsx(p,{}),tone:"danger",onSelect:()=>{}}]}},t={},e={play:async({canvas:s,userEvent:n})=>{await n.click(s.getByRole("button",{name:"Actions for Silverstripe"}))}},o={args:{choices:{label:"Tabs",options:[{value:"Main",label:"Content"},{value:"Settings",label:"Settings"}],value:"Main",onChange:()=>{}}},play:e.play},r={args:{busy:!0},play:e.play},G=["Default","Open","OpenWithChoices","Busy"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
