import{j as o}from"./jsx-runtime-u17CrQMm.js";import{F as n,f as t}from"./fieldStory-CILLuz9x.js";import{F as c}from"./ChromeFormAction-KwhFX7ds.js";import{L as M}from"./LiteralField-Ajnh_DUP.js";import{M as d,P as g}from"./MenuField-C1KO8Abt.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-CGSlqa2h.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-UfF6e7NO.js";import"./FieldHolder-BAIccFL0.js";import"./ErrorText-C1kFiAgr.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";import"./FieldHolderParts-C-CmIEvP.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-D0LzvzIX.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./Popover-DtVf0UuB.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./Button-CbTCdts7.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-vi8BseNf.js";import"./useMergedRef-BlCVbb33.js";import"./AnchoredLayer-6FJVHbS0.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-ibR_00l6.js";import"./actionIcons-d9Wd7fe4.js";import"./Literal-BYfcLRCq.js";import"./index-DU4edMo8.js";import"./Stack-CsRQMg7M.js";const le={title:"Chrome/Fields/PopoverField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `PopoverField` and `MenuField` adapters, rendered from a `FormField` built from the story args. `MenuField` with a title is the dropdown trigger. Stories that show the panel open it in the canvas. The actions in a menu render as `FormActionButton`, with no destructive tone."}}},args:{name:"MoreOptions",title:"",buttonLabel:"More options",fields:[t({name:"URLSegment",title:"URL segment"}),t({name:"MenuTitle",title:"Navigation label"})]}},u=async({canvas:e,userEvent:f})=>{await f.click(e.getAllByRole("button")[0])},r={name:"PopoverField",render:e=>o.jsx(n,{component:g,...e})},a={args:{popoverTitle:"Page options"},render:e=>o.jsx(n,{component:g,...e}),play:u},i={args:{disabled:!0},render:e=>o.jsx(n,{component:g,...e})},F=[t({name:"action_unpublish",title:"Unpublish"}),t({name:"action_archive",title:"Archive"}),t({name:"action_duplicate",title:"Duplicate"})].map(e=>({...e,type:"submit"})),s={name:"MenuField",args:{name:"ActionMenus",placement:"top",fields:F},render:e=>o.jsx(n,{component:d,childComponent:c,...e})},p={parameters:{layout:"centered"},args:{name:"ActionMenus",placement:"top",fields:F},render:e=>o.jsx(n,{component:d,childComponent:c,...e}),play:u},m={args:{name:"ActionMenus",title:"More actions",placement:"top",align:"start",fields:F},parameters:{layout:"centered"},render:e=>o.jsx(n,{component:d,childComponent:c,...e}),play:u},h={...t({name:"Information"}),value:'<div class="cms-sitetree-information"><p class="meta-info">Last saved 8 Dec 2026, 10:12 am<br>Last published 8 Dec 2026, 10:12 am</p></div>'},v=e=>e.field.name==="Information"?o.jsx(M,{...e,value:e.field.value}):o.jsx(c,{...e}),l={parameters:{layout:"centered"},args:{name:"ActionMenus",placement:"top",fields:[h,...F]},render:e=>o.jsx(n,{component:d,childComponent:v,...e}),play:u},ce=["PopoverFieldDefault","PopoverFieldOpen","PopoverFieldDisabled","MenuFieldDefault","MenuFieldOpen","MenuFieldWithTitle","MenuFieldWithInformation"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
