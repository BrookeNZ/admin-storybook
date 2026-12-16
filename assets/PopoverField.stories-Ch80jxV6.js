import{j as o}from"./jsx-runtime-u17CrQMm.js";import{F as n,f as t}from"./fieldStory-CJZNXEIv.js";import{F as c}from"./ChromeFormAction-BIwvDUpX.js";import{L as M}from"./LiteralField-B8qwOJwM.js";import{M as d,P as g}from"./MenuField-C4Heentu.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BCYR6jHJ.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-jW3hxIia.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-DOYmpj5P.js";import"./actionIcons-BtTjvhcc.js";import"./Literal-D4B4awFi.js";import"./index-ByweVtnW.js";import"./Stack-CsRQMg7M.js";const le={title:"Chrome/Fields/PopoverField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `PopoverField` and `MenuField` adapters, rendered from a `FormField` built from the story args. `MenuField` with a title is the dropdown trigger. Stories that show the panel open it in the canvas. The actions in a menu render as `FormActionButton`, with no destructive tone."}}},args:{name:"MoreOptions",title:"",buttonLabel:"More options",fields:[t({name:"URLSegment",title:"URL segment"}),t({name:"MenuTitle",title:"Navigation label"})]}},u=async({canvas:e,userEvent:f})=>{await f.click(e.getAllByRole("button")[0])},r={name:"PopoverField",render:e=>o.jsx(n,{component:g,...e})},a={args:{popoverTitle:"Page options"},render:e=>o.jsx(n,{component:g,...e}),play:u},i={args:{disabled:!0},render:e=>o.jsx(n,{component:g,...e})},F=[t({name:"action_unpublish",title:"Unpublish"}),t({name:"action_archive",title:"Archive"}),t({name:"action_duplicate",title:"Duplicate"})].map(e=>({...e,type:"submit"})),s={name:"MenuField",args:{name:"ActionMenus",placement:"top",fields:F},render:e=>o.jsx(n,{component:d,childComponent:c,...e})},p={parameters:{layout:"centered"},args:{name:"ActionMenus",placement:"top",fields:F},render:e=>o.jsx(n,{component:d,childComponent:c,...e}),play:u},m={args:{name:"ActionMenus",title:"More actions",placement:"top",align:"start",fields:F},parameters:{layout:"centered"},render:e=>o.jsx(n,{component:d,childComponent:c,...e}),play:u},h={...t({name:"Information"}),value:'<div class="cms-sitetree-information"><p class="meta-info">Last saved 8 Dec 2026, 10:12 am<br>Last published 8 Dec 2026, 10:12 am</p></div>'},v=e=>e.field.name==="Information"?o.jsx(M,{...e,value:e.field.value}):o.jsx(c,{...e}),l={parameters:{layout:"centered"},args:{name:"ActionMenus",placement:"top",fields:[h,...F]},render:e=>o.jsx(n,{component:d,childComponent:v,...e}),play:u},ce=["PopoverFieldDefault","PopoverFieldOpen","PopoverFieldDisabled","MenuFieldDefault","MenuFieldOpen","MenuFieldWithTitle","MenuFieldWithInformation"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};export{s as MenuFieldDefault,p as MenuFieldOpen,l as MenuFieldWithInformation,m as MenuFieldWithTitle,r as PopoverFieldDefault,i as PopoverFieldDisabled,a as PopoverFieldOpen,ce as __namedExportsOrder,le as default};
