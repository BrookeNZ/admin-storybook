import{j as n}from"./jsx-runtime-u17CrQMm.js";import{r as u}from"./iframe-BMSGWWAs.js";import{C as c}from"./ChoiceMenu-B9-OvJEi.js";import{E as d,b as v,c as h}from"./icons-VwmzGSJJ.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-BzBhpIhy.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CL3YO5Ka.js";import"./classNames-CN4lTu6a.js";import"./Popover-DgB9ut_9.js";import"./SearchField-BCxRv_AE.js";import"./FieldHolderParts-NJwfit9o.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./useMergedRef-DqgUDf9q.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-C5hzaDO8.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./Icon-7mP_XtHC.js";const b=e=>{const[a,l]=u.useState(e.value),p=e.options.find(m=>m.value===a);return n.jsx(c,{...e,title:e.title===void 0?void 0:p?.label??e.title,value:a,onChange:l})},F={title:"ChoiceMenu",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"A menu button that picks one value. Each option is a radio item, and the checked one takes the checked background."}}},render:e=>n.jsx(b,{...e}),args:{id:"Sort","aria-label":"Sort files",title:"Choose a sort",variant:"tertiary",align:"start",options:[{value:"title",label:"Title"},{value:"created",label:"Date created"},{value:"size",label:"Size",disabled:!0}],value:"created",onChange:()=>{}}},o={},r={play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Date created"}))}},t={args:{id:"Mode","aria-label":"View",title:"Split",options:[{value:"edit",label:"Edit",icon:n.jsx(d,{})},{value:"split",label:"Split",icon:n.jsx(v,{})},{value:"preview",label:"Preview",icon:n.jsx(h,{})}],value:"split"},play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Split"}))}},s={args:{...t.args,checkedTone:"accent"},play:t.play},i={args:{value:null},play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Choose a sort"}))}},G=["Default","Open","WithIcons","CheckedTone","NoneChosen"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Date created'
    }));
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Mode',
    'aria-label': 'View',
    title: 'Split',
    options: [{
      value: 'edit',
      label: 'Edit',
      icon: <EditIcon />
    }, {
      value: 'split',
      label: 'Split',
      icon: <SplitViewIcon />
    }, {
      value: 'preview',
      label: 'Preview',
      icon: <PreviewIcon />
    }],
    value: 'split'
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Split'
    }));
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithIcons.args,
    checkedTone: 'accent'
  },
  play: WithIcons.play
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: null
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Choose a sort'
    }));
  }
}`,...i.parameters?.docs?.source}}};export{s as CheckedTone,o as Default,i as NoneChosen,r as Open,t as WithIcons,G as __namedExportsOrder,F as default};
