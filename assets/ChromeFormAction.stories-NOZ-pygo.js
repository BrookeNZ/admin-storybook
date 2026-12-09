import{j as p}from"./jsx-runtime-u17CrQMm.js";import{F as d}from"./fieldStory-DlpAUV58.js";import{C as u}from"./ChromeFormAction-ITbCyC7r.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./TabItem-Ym3CGwx-.js";import"./fieldProps-COVwCESZ.js";import"./Textarea-gZx1Lwxu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";import"./actionIcons-Dew1qfUw.js";const N={title:"Chrome/Fields/FormAction",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `FormAction` adapter, `ChromeFormAction`, rendered from a `FormField` built from the story args. It renders a submit Button, primary when the field sets `primary` and secondary otherwise, and in the danger tone for a destructive action."}}},args:{name:"action_save",title:"Save",disabled:!1,primary:!1,submitting:!1}},r=c=>p.jsx(d,{component:u,...c}),e={render:r},t={args:{icon:"save"},render:r},o={args:{name:"action_publish",title:"Publish",primary:!0,icon:"rocket"},render:r},a={args:{title:"Saved",icon:"tick",stateAction:"Save"},render:r},s={args:{disabled:!0},render:r},i={args:{name:"action_publish",title:"Publish",primary:!0,icon:"rocket",submitting:!0},render:r},n={args:{name:"action_archive",title:"Archive"},render:r},m={args:{name:"action_doSaveAndReturn",title:"Save and return to the list of every page in this section",primary:!0},render:r},Q=["Default","WithIcon","Primary","Saved","Disabled","Submitting","Destructive","LongText"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    icon: 'save'
  },
  render
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'action_publish',
    title: 'Publish',
    primary: true,
    icon: 'rocket'
  },
  render
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Saved',
    icon: 'tick',
    stateAction: 'Save'
  },
  render
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'action_publish',
    title: 'Publish',
    primary: true,
    icon: 'rocket',
    submitting: true
  },
  render
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'action_archive',
    title: 'Archive'
  },
  render
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'action_doSaveAndReturn',
    title: 'Save and return to the list of every page in this section',
    primary: true
  },
  render
}`,...m.parameters?.docs?.source}}};export{e as Default,n as Destructive,s as Disabled,m as LongText,o as Primary,a as Saved,i as Submitting,t as WithIcon,Q as __namedExportsOrder,N as default};
