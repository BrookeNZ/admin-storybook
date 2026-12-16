import{j as a}from"./jsx-runtime-u17CrQMm.js";import{f as t,F as n}from"./fieldStory-CILLuz9x.js";import{C as p}from"./CheckboxField-D909kxYt.js";import{F as m}from"./FieldGroup-sS2Gb3XJ.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-CGSlqa2h.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-UfF6e7NO.js";import"./FieldHolder-BAIccFL0.js";import"./ErrorText-C1kFiAgr.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";import"./FieldHolderParts-C-CmIEvP.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-D0LzvzIX.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./Popover-DtVf0UuB.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./Button-CbTCdts7.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-vi8BseNf.js";import"./useMergedRef-BlCVbb33.js";import"./AnchoredLayer-6FJVHbS0.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-ibR_00l6.js";import"./Checkbox-DSJxByT2.js";import"./Group-CWcEbdzH.js";import"./Stack-CsRQMg7M.js";const $={title:"Chrome/Fields/FieldGroup",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `FieldGroup` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Root",title:""},render:e=>a.jsx(n,{component:m,...e})},l=[t({name:"Street",title:"Street"}),t({name:"City",title:"City"}),t({name:"Postcode",title:"Postcode"})],i={args:{name:"Address",fields:l}},o={args:{name:"PageUtilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},r={args:{name:"PageUtilities",title:"Page utilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},s={args:{name:"PageUtilities",title:"Page utilities",description:"Links that show under the content of the page",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},ee=["Default","WithCheckbox","WithTitle","WithDescription"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
