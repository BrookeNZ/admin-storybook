import{j as o}from"./jsx-runtime-u17CrQMm.js";import{F as n,f as t}from"./fieldStory-MoWibY8y.js";import{F as c}from"./ChromeFormAction-D4sqyjQf.js";import{L as M}from"./LiteralField-CEDEpVT_.js";import{M as d,P as g}from"./MenuField-Djjabned.js";import"./iframe-C8qGOQkb.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-D3CmIUXK.js";import"./fieldProps-Dd8k7295.js";import"./Textarea-Cj53E3vu.js";import"./FieldHolder-DhywJHfc.js";import"./ErrorText-Bh-bebGL.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./iconSizeContext-DpSjd_9g.js";import"./FieldHolderParts-CfmF0tuF.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-8b4sS8DV.js";import"./IconButton-D5IScnHF.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./Popover-ChjoXklM.js";import"./Button-C179wVUc.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-CzAeXezt.js";import"./useMergedRef-BLjy9K40.js";import"./AnchoredLayer-DCx9sor7.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-3rq6K-Sz.js";import"./actionIcons-uNAdk7li.js";import"./alertClasses-ACnMi_3E.js";import"./Literal-DFXY0jBY.js";import"./index-CpNXxGpP.js";import"./Stack-CsRQMg7M.js";const ce={title:"Chrome/Fields/PopoverField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `PopoverField` and `MenuField` adapters, rendered from a `FormField` built from the story args. `MenuField` with a title is the dropdown trigger. Stories that show the panel open it in the canvas. The actions in a menu render as `FormActionButton`, with no destructive tone."}}},args:{name:"MoreOptions",title:"",buttonLabel:"More options",fields:[t({name:"URLSegment",title:"URL segment"}),t({name:"MenuTitle",title:"Navigation label"})]}},u=async({canvas:e,userEvent:f})=>{await f.click(e.getAllByRole("button")[0])},r={name:"PopoverField",render:e=>o.jsx(n,{component:g,...e})},a={args:{popoverTitle:"Page options"},render:e=>o.jsx(n,{component:g,...e}),play:u},i={args:{disabled:!0},render:e=>o.jsx(n,{component:g,...e})},F=[t({name:"action_unpublish",title:"Unpublish"}),t({name:"action_archive",title:"Archive"}),t({name:"action_duplicate",title:"Duplicate"})].map(e=>({...e,type:"submit"})),s={name:"MenuField",args:{name:"ActionMenus",placement:"top",fields:F},render:e=>o.jsx(n,{component:d,childComponent:c,...e})},p={parameters:{layout:"centered"},args:{name:"ActionMenus",placement:"top",fields:F},render:e=>o.jsx(n,{component:d,childComponent:c,...e}),play:u},m={args:{name:"ActionMenus",title:"More actions",placement:"top",align:"start",fields:F},parameters:{layout:"centered"},render:e=>o.jsx(n,{component:d,childComponent:c,...e}),play:u},h={...t({name:"Information"}),value:'<div class="cms-sitetree-information"><p class="meta-info">Last saved 8 Dec 2026, 10:12 am<br>Last published 8 Dec 2026, 10:12 am</p></div>'},v=e=>e.field.name==="Information"?o.jsx(M,{...e,value:e.field.value}):o.jsx(c,{...e}),l={parameters:{layout:"centered"},args:{name:"ActionMenus",placement:"top",fields:[h,...F]},render:e=>o.jsx(n,{component:d,childComponent:v,...e}),play:u},de=["PopoverFieldDefault","PopoverFieldOpen","PopoverFieldDisabled","MenuFieldDefault","MenuFieldOpen","MenuFieldWithTitle","MenuFieldWithInformation"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'PopoverField',
  render: args => <FieldStory component={PopoverField} {...args} />
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    popoverTitle: 'Page options'
  },
  render: args => <FieldStory component={PopoverField} {...args} />,
  play: openPanel
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: args => <FieldStory component={PopoverField} {...args} />
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'MenuField',
  args: {
    name: 'ActionMenus',
    placement: 'top',
    fields: actions
  },
  render: args => <FieldStory component={MenuField} childComponent={FormActionButton} {...args} />
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'centered'
  },
  args: {
    name: 'ActionMenus',
    placement: 'top',
    fields: actions
  },
  render: args => <FieldStory component={MenuField} childComponent={FormActionButton} {...args} />,
  play: openPanel
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ActionMenus',
    title: 'More actions',
    placement: 'top',
    align: 'start',
    fields: actions
  },
  parameters: {
    layout: 'centered'
  },
  render: args => <FieldStory component={MenuField} childComponent={FormActionButton} {...args} />,
  play: openPanel
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'centered'
  },
  args: {
    name: 'ActionMenus',
    placement: 'top',
    fields: [pageInformation, ...actions]
  },
  render: args => <FieldStory component={MenuField} childComponent={MenuChild} {...args} />,
  play: openPanel
}`,...l.parameters?.docs?.source}}};export{s as MenuFieldDefault,p as MenuFieldOpen,l as MenuFieldWithInformation,m as MenuFieldWithTitle,r as PopoverFieldDefault,i as PopoverFieldDisabled,a as PopoverFieldOpen,de as __namedExportsOrder,ce as default};
