import{j as a}from"./jsx-runtime-u17CrQMm.js";import{f as t,F as n}from"./fieldStory-B4-dOvyO.js";import{C as p}from"./CheckboxField-CLQDBI8C.js";import{F as m}from"./FieldGroup-DlUIBUWe.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-DYnJav9I.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-DXrhbx71.js";import"./FieldHolder-BLXIj-E4.js";import"./ErrorText-DNvNbdv_.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./FieldHolderParts-BcMHbRsv.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./Popover-DolNIVHu.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-7MyBOxfD.js";import"./useMergedRef-Sq_-37Z2.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-qQUueTPz.js";import"./Checkbox-CAlaWl19.js";import"./Group-D9gpIs2C.js";import"./Stack-CsRQMg7M.js";const $={title:"Chrome/Fields/FieldGroup",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `FieldGroup` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Root",title:""},render:e=>a.jsx(n,{component:m,...e})},l=[t({name:"Street",title:"Street"}),t({name:"City",title:"City"}),t({name:"Postcode",title:"Postcode"})],i={args:{name:"Address",fields:l}},o={args:{name:"PageUtilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},r={args:{name:"PageUtilities",title:"Page utilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},s={args:{name:"PageUtilities",title:"Page utilities",description:"Links that show under the content of the page",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},ee=["Default","WithCheckbox","WithTitle","WithDescription"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Address',
    fields: address
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'PageUtilities',
    fields: [formField({
      name: 'ShowPageUtilities',
      title: 'Show page utilities'
    })]
  },
  render: args => <FieldStory component={FieldGroup} childComponent={CheckboxField} {...args} />
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'PageUtilities',
    title: 'Page utilities',
    fields: [formField({
      name: 'ShowPageUtilities',
      title: 'Show page utilities'
    })]
  },
  render: args => <FieldStory component={FieldGroup} childComponent={CheckboxField} {...args} />
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'PageUtilities',
    title: 'Page utilities',
    description: 'Links that show under the content of the page',
    fields: [formField({
      name: 'ShowPageUtilities',
      title: 'Show page utilities'
    })]
  },
  render: args => <FieldStory component={FieldGroup} childComponent={CheckboxField} {...args} />
}`,...s.parameters?.docs?.source}}};export{i as Default,o as WithCheckbox,s as WithDescription,r as WithTitle,ee as __namedExportsOrder,$ as default};
