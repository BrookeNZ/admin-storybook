import{j as a}from"./jsx-runtime-u17CrQMm.js";import{A as i}from"./ActionMenu-H3ewFo5j.js";import{E as c,A as p}from"./icons-BiFyY8KX.js";import"./Button-CbTCdts7.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-VsZGM_cU.js";import"./classNames-CN4lTu6a.js";import"./Popover-DtVf0UuB.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./SearchField-vi8BseNf.js";import"./FieldHolderParts-C-CmIEvP.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./useMergedRef-BlCVbb33.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-6FJVHbS0.js";import"./Icon-6TeTkeb-.js";const I={title:"ActionMenu",component:i,tags:["autodocs"],parameters:{docs:{description:{component:`The "..." menu of a row's actions, with the small options button as its trigger. Record rows and grid table rows render it.`}}},args:{id:"Grid_Actions_7","aria-label":"Actions for Silverstripe",actions:[{id:"edit",label:"Edit",icon:a.jsx(c,{}),href:"/admin/pages/edit/show/7"},{id:"restore",label:"Restore to draft",onSelect:()=>{}},{id:"archive",label:"Archive",icon:a.jsx(p,{}),tone:"danger",onSelect:()=>{}}]}},t={},e={play:async({canvas:s,userEvent:n})=>{await n.click(s.getByRole("button",{name:"Actions for Silverstripe"}))}},o={args:{choices:{label:"Tabs",options:[{value:"Main",label:"Content"},{value:"Settings",label:"Settings"}],value:"Main",onChange:()=>{}}},play:e.play},r={args:{busy:!0},play:e.play},W=["Default","Open","OpenWithChoices","Busy"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};export{r as Busy,t as Default,e as Open,o as OpenWithChoices,W as __namedExportsOrder,I as default};
