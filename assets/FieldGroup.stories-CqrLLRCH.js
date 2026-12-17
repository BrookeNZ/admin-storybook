import{j as a}from"./jsx-runtime-u17CrQMm.js";import{f as t,F as n}from"./fieldStory-LL9u_DtE.js";import{C as p}from"./CheckboxField-BCJKd1Ou.js";import{F as m}from"./FieldGroup-ByDwoxsG.js";import"./iframe-BMSGWWAs.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-CCf8N86o.js";import"./fieldProps-DsfWdgO9.js";import"./Textarea-CPguamlk.js";import"./FieldHolder-BPWh7xzu.js";import"./ErrorText-Cx78Md8a.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./iconSizeContext-CL3YO5Ka.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-HKAJgvuD.js";import"./FieldHolderParts-NJwfit9o.js";import"./Heading-33s2IbqJ.js";import"./Tip-NblT_GNs.js";import"./IconButton-xNvoL6JL.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./Popover-DgB9ut_9.js";import"./Button-BzBhpIhy.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BCxRv_AE.js";import"./useMergedRef-DqgUDf9q.js";import"./AnchoredLayer-C5hzaDO8.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-Bgmk6MpU.js";import"./Checkbox-Ds9fkTmb.js";import"./Group-tSr3iMMj.js";import"./Stack-CsRQMg7M.js";const $={title:"Chrome/Fields/FieldGroup",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `FieldGroup` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Root",title:""},render:e=>a.jsx(n,{component:m,...e})},l=[t({name:"Street",title:"Street"}),t({name:"City",title:"City"}),t({name:"Postcode",title:"Postcode"})],i={args:{name:"Address",fields:l}},o={args:{name:"PageUtilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},r={args:{name:"PageUtilities",title:"Page utilities",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},s={args:{name:"PageUtilities",title:"Page utilities",description:"Links that show under the content of the page",fields:[t({name:"ShowPageUtilities",title:"Show page utilities"})]},render:e=>a.jsx(n,{component:m,childComponent:p,...e})},ee=["Default","WithCheckbox","WithTitle","WithDescription"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
