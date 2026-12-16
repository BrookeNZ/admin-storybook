import{j as o}from"./jsx-runtime-u17CrQMm.js";import{F as n,f as t}from"./fieldStory-B4-dOvyO.js";import{F as c}from"./ChromeFormAction-BRMETlf8.js";import{L as M}from"./LiteralField-ByeNqWcM.js";import{M as d,P as g}from"./MenuField-BMPnn-p5.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-DYnJav9I.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-DXrhbx71.js";import"./FieldHolder-BLXIj-E4.js";import"./ErrorText-DNvNbdv_.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./FieldHolderParts-BcMHbRsv.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./Popover-DolNIVHu.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-7MyBOxfD.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-qQUueTPz.js";import"./actionIcons-Dryi3mvj.js";import"./Literal-CVdPwyWB.js";import"./index-8EX0xr4S.js";import"./Stack-CsRQMg7M.js";const le={title:"Chrome/Fields/PopoverField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `PopoverField` and `MenuField` adapters, rendered from a `FormField` built from the story args. `MenuField` with a title is the dropdown trigger. Stories that show the panel open it in the canvas. The actions in a menu render as `FormActionButton`, with no destructive tone."}}},args:{name:"MoreOptions",title:"",buttonLabel:"More options",fields:[t({name:"URLSegment",title:"URL segment"}),t({name:"MenuTitle",title:"Navigation label"})]}},u=async({canvas:e,userEvent:f})=>{await f.click(e.getAllByRole("button")[0])},r={name:"PopoverField",render:e=>o.jsx(n,{component:g,...e})},a={args:{popoverTitle:"Page options"},render:e=>o.jsx(n,{component:g,...e}),play:u},i={args:{disabled:!0},render:e=>o.jsx(n,{component:g,...e})},F=[t({name:"action_unpublish",title:"Unpublish"}),t({name:"action_archive",title:"Archive"}),t({name:"action_duplicate",title:"Duplicate"})].map(e=>({...e,type:"submit"})),s={name:"MenuField",args:{name:"ActionMenus",placement:"top",fields:F},render:e=>o.jsx(n,{component:d,childComponent:c,...e})},p={parameters:{layout:"centered"},args:{name:"ActionMenus",placement:"top",fields:F},render:e=>o.jsx(n,{component:d,childComponent:c,...e}),play:u},m={args:{name:"ActionMenus",title:"More actions",placement:"top",align:"start",fields:F},parameters:{layout:"centered"},render:e=>o.jsx(n,{component:d,childComponent:c,...e}),play:u},h={...t({name:"Information"}),value:'<div class="cms-sitetree-information"><p class="meta-info">Last saved 8 Dec 2026, 10:12 am<br>Last published 8 Dec 2026, 10:12 am</p></div>'},v=e=>e.field.name==="Information"?o.jsx(M,{...e,value:e.field.value}):o.jsx(c,{...e}),l={parameters:{layout:"centered"},args:{name:"ActionMenus",placement:"top",fields:[h,...F]},render:e=>o.jsx(n,{component:d,childComponent:v,...e}),play:u},ce=["PopoverFieldDefault","PopoverFieldOpen","PopoverFieldDisabled","MenuFieldDefault","MenuFieldOpen","MenuFieldWithTitle","MenuFieldWithInformation"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
