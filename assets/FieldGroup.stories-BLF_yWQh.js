import{j as a}from"./jsx-runtime-u17CrQMm.js";import{f as t,F as n}from"./fieldStory-CJZNXEIv.js";import{C as p}from"./CheckboxField-PvG349ig.js";import{F as m}from"./FieldGroup-CTbyXlEv.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BCYR6jHJ.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-jW3hxIia.js";import"./FieldHolder-Uw2ud699.js";import"./ErrorText-D80LWAnd.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-Cfd5AjTX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";import"./useMergedRef-CNYubuiX.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-DOYmpj5P.js";import"./Checkbox-CQ6WlG8K.js";import"./Group-D8ZwFFSG.js";import"./Stack-CsRQMg7M.js";const $={title:"Chrome/Fields/FieldGroup",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `FieldGroup` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Root",title:""},render:e=>a.jsx(n,{component:m,...e})},l=[t({name:"Street",title:"Street"}),t({name:"City",title:"City"}),t({name:"Postcode",title:"Postcode"})],i={args:{name:"Address",fields:l}},o={args:{name:"PageUtilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},r={args:{name:"PageUtilities",title:"Page utilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},s={args:{name:"PageUtilities",title:"Page utilities",description:"Links that show under the content of the page",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},ee=["Default","WithCheckbox","WithTitle","WithDescription"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
