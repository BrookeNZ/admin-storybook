import{j as a}from"./jsx-runtime-u17CrQMm.js";import{f as t,F as n}from"./fieldStory-DEnOgTqR.js";import{C as p}from"./CheckboxField-BxacB04K.js";import{F as m}from"./FieldGroup-B1rS_Vht.js";import"./iframe-DttwC-UU.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BYoTlm-X.js";import"./fieldProps-DyLbL8hW.js";import"./Textarea-CdW-swxJ.js";import"./FieldHolder-rZWvDZX7.js";import"./ErrorText-Df6ODFER.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-DAHDVJin.js";import"./FieldHolderParts-DNxcW067.js";import"./Heading-33s2IbqJ.js";import"./Tip-DcSM75h-.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./linkContext-A2A3d-RT.js";import"./children-PqTsRWE8.js";import"./Popover-BNspI00w.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-D-q73R60.js";import"./useMergedRef-CPIhMyKO.js";import"./AnchoredLayer-Q7oerUGa.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-1I2xxCMA.js";import"./Checkbox-Do1gfYqf.js";import"./Group-ChO4wEfW.js";import"./Stack-CsRQMg7M.js";const $={title:"Chrome/Fields/FieldGroup",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `FieldGroup` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Root",title:""},render:e=>a.jsx(n,{component:m,...e})},l=[t({name:"Street",title:"Street"}),t({name:"City",title:"City"}),t({name:"Postcode",title:"Postcode"})],i={args:{name:"Address",fields:l}},o={args:{name:"PageUtilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},r={args:{name:"PageUtilities",title:"Page utilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},s={args:{name:"PageUtilities",title:"Page utilities",description:"Links that show under the content of the page",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},ee=["Default","WithCheckbox","WithTitle","WithDescription"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
